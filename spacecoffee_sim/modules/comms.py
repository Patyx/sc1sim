"""Comms: 435 MHz LoRa link budget, ground rotator tracking, SF selection,
bit rate / pass throughput, a minimal downlink queue and radio power demand.

No packet protocol is simulated (no headers, ACKs, fragmentation): the link is
a bit rate times an efficiency factor while both margins are positive.
Doppler (``gs.doppler``) is harmless at 125 kHz bandwidth and is not used.
See docs/contracts/comms.md.
"""
from __future__ import annotations

import math

from ..core.module import SimModule
from ..physics.astro import gmst
from ..physics.ground import enu_matrix
from ..physics.link import (dipole_gain_dbi, duty_overlap, fspl_db, lora_bitrate,
                            noise_floor_dbm, pointing_loss_db, pol_loss_db, slew_axis)

SF_MODES = ["auto", "SF7", "SF8", "SF9", "SF10", "SF11", "SF12"]
ROT_STATES = ["park", "preposition", "track"]
QUEUE_KINDS = ("log", "thumb", "hq")
TWO_PI = 2.0 * math.pi


class DataQueue:
    """Minimal FIFO of named items (sizes in kB, 1 kB = 1000 bytes)."""

    def __init__(self) -> None:
        self.items: list[list] = []      # [name, kind, size_kB, remaining_kB]
        self.total = 0.0
        self._count = {k: 0 for k in QUEUE_KINDS}
        self.completed: list[tuple[str, str, float]] = []   # phase 4: items finished by drain() (for events)

    def add(self, kind: str, size_kb: float, name: str | None = None) -> str:
        if name is None:
            self._count[kind] = self._count.get(kind, 0) + 1
            name = f"{kind}-{self._count[kind]:03d}"
        self.items.append([name, kind, float(size_kb), float(size_kb)])
        self.total += size_kb
        return name

    def drain(self, kb: float) -> float:
        """Remove up to ``kb`` from the head; return the amount removed."""
        done = 0.0
        while kb > 0.0 and self.items:
            it = self.items[0]
            take = min(kb, it[3])
            it[3] -= take
            kb -= take
            done += take
            if it[3] <= 1e-9:
                self.items.pop(0)
                self.completed.append((it[0], it[1], it[2]))
        self.total = max(0.0, self.total - done)
        return done

    def list(self) -> list[dict]:
        return [{"name": n, "kind": k, "size_kB": s, "remaining_kB": r} for n, k, s, r in self.items]


class CommsModule(SimModule):
    name = "comms"
    rate = 1.0
    order = 70
    params_used = ("radio.*", "antenna.*", "gs.rf.*", "gs.rotator.*", "gs.lat", "gs.lon",
                   "gs.tx_power", "gs.antenna_gain", "gs.min_elev", "sc.deployed")

    # ------------------------------------------------------------------ API
    def add_item(self, kind: str = "log", size_kb: float | None = None, name: str | None = None) -> str:
        """Queue a downlink item. ``kind`` in log | thumb | hq (size from
        radio.q_<kind>_kb unless ``size_kb`` is given)."""
        if size_kb is None:
            size_kb = self.q_size[kind]
        return self.queue.add(kind, size_kb, name)

    def list_items(self) -> list[dict]:
        return self.queue.list()

    # ------------------------------------------------------------ declare
    def declare(self, tm):
        G, R, A, GR, RO = "comms", "radio", "antenna", "gs.rf", "gs.rotator"
        a = tm.add
        # kept from the stub
        self.o_snr = a("comms.snr", unit="dB", desc="Downlink SNR at the ground receiver", group=G, entity=R)
        self.o_margin = a("comms.margin", unit="dB", desc="Downlink margin at the active SF", group=G, entity=R)
        self.o_sf = a("comms.sf", unit="-", desc="Active LoRa spreading factor", group=G, entity=R, truth_only=False)
        self.o_pdem = a("comms.p_demand", unit="mW", desc="Radio electrical demand at the load (step average)", group=G, entity=R, truth_only=False)
        self.o_prf = a("comms.p_rf", unit="mW", desc="RF power radiated, step average (leaves as radiation, not heat)", group=G, entity=R, truth_only=False)
        # link budget
        self.o_dl_prx = a("comms.dl_prx", unit="dBm", desc="Downlink received power at the ground", group=G, entity=GR)
        self.o_dl_n = a("comms.dl_noise", unit="dBm", desc="Ground receiver noise floor (NF + city noise)", group=G, entity=GR)
        self.o_ul_prx = a("comms.ul_prx", unit="dBm", desc="Uplink received power at the satellite", group=G, entity=R)
        self.o_ul_n = a("comms.ul_noise", unit="dBm", desc="Satellite receiver noise floor", group=G, entity=R)
        self.o_ul_snr = a("comms.ul_snr", unit="dB", desc="Uplink SNR at the satellite", group=G, entity=R)
        self.o_ul_margin = a("comms.ul_margin", unit="dB", desc="Uplink margin at the active SF", group=G, entity=R)
        self.o_m_fast = a("comms.margin_fast", unit="dB", desc="Downlink margin if radio.sf_fast were used", group=G, entity=R)
        self.o_fspl = a("comms.fspl", unit="dB", desc="Free-space path loss", group=G, entity=R)
        self.o_pol = a("comms.pol_loss", unit="dB", desc="Polarization mismatch loss (dipole vs Yagi)", group=G, entity=GR)
        # satellite antenna
        self.o_gdip = a("comms.ant_gain", unit="dBi", desc="Dipole gain toward the ground station (incl. stowed loss)", group=G, entity=A)
        self.o_offax = a("comms.ant_angle", unit="deg", desc="Angle between dipole axis (X) and the line of sight (90 = broadside)", group=G, entity=A)
        self.o_gsb = a("comms.gs_b", unit="-", size=3, desc="Unit vector satellite -> ground station, body frame", group=G, entity=A, labels=["x", "y", "z"])
        self.o_fade = a("comms.fade", unit="dB", desc="Fade from dipole pattern + polarization vs. ideal (peak gain, matched)", group=G, entity=A)
        # rotator
        self.o_raz = a("comms.rot_az", unit="deg", desc="Rotator azimuth", group=G, entity=RO, truth_only=False)
        self.o_rel = a("comms.rot_el", unit="deg", desc="Rotator elevation", group=G, entity=RO, truth_only=False)
        self.o_perr = a("comms.point_err", unit="deg", desc="Angle between Yagi boresight and the satellite", group=G, entity=RO)
        self.o_ploss = a("comms.point_loss", unit="dB", desc="Yagi pointing loss", group=G, entity=RO)
        # phase 4 (UI feedback): rotator axis speeds
        self.o_raz_rate = a("comms.rot_az_rate", unit="deg/s", desc="Rotator azimuth speed (signed)", group=G, entity=RO, truth_only=False)
        self.o_rel_rate = a("comms.rot_el_rate", unit="deg/s", desc="Rotator elevation speed (signed)", group=G, entity=RO, truth_only=False)
        self.o_rstate = a("comms.rot_state", unit="-", desc="Rotator state", group=G, entity=RO, kind="enum", enum=ROT_STATES, truth_only=False)
        # throughput
        self.o_up = a("comms.link_up", unit="-", desc="Link up: in view and margin(s) positive", group=G, entity=R, kind="bool")
        self.o_dl_ok = a("comms.dl_ok", unit="-", desc="Downlink margin positive", group=G, entity=R, kind="bool")
        self.o_ul_ok = a("comms.ul_ok", unit="-", desc="Uplink margin positive", group=G, entity=R, kind="bool")
        self.o_rate = a("comms.bitrate", unit="bit/s", desc="Net bit rate (raw LoRa rate x efficiency) while link is up", group=G, entity=R)
        self.o_pass_kb = a("comms.pass_kB", unit="kB", desc="Capacity of the current/last pass so far", group=G, entity=R)
        self.o_txf = a("comms.tx_frac", unit="%", desc="Fraction of the step spent transmitting", group=G, entity=R, truth_only=False)
        self.o_qkb = a("comms.queue_kB", unit="kB", desc="Downlink queue depth", group=G, entity=R, truth_only=False)
        self.o_qn = a("comms.queue_n", unit="-", desc="Items in the downlink queue", group=G, entity=R, truth_only=False)
        self.o_down = a("comms.down_kB", unit="kB", desc="Total data downlinked since mission start", group=G, entity=R, truth_only=False)
        o = tm.offset
        self.i_az, self.i_el, self.i_rng = o("gs.az"), o("gs.el"), o("gs.range")
        self.i_vis, self.i_naos, self.i_q = o("gs.in_view"), o("gs.next_aos_in"), o("att.q_bi")

    # ------------------------------------------------------------ configure
    def configure(self):
        p = self.p
        self.freq, self.bw, self.cr = p("radio.freq"), p("radio.bw"), int(p("radio.cr"))
        self.sf_slow, self.sf_fast = int(p("radio.sf")), int(p("radio.sf_fast"))
        mode = p("radio.sf_mode")
        self.sf_forced = 0 if mode == "auto" else int(mode[2:])
        self.sf_up, self.sf_hyst, self.sf_dwell = p("radio.sf_up_margin"), p("radio.sf_hyst"), p("radio.sf_dwell")
        req = list(p("radio.snr_req"))
        self.snr_req = {sf: req[sf - 7] for sf in range(7, 13)}
        ldro = bool(p("radio.ldro_auto"))
        self.rb = {sf: lora_bitrate(sf, self.bw, self.cr, ldro and (1 << sf) / self.bw > 0.016)
                   for sf in range(7, 13)}
        self.eff = p("radio.efficiency")
        self.dl_only = bool(p("radio.link_dl_only"))
        # satellite RF
        self.tx_sat = p("radio.tx_power")
        self.nf_sat, self.fa_sat, self.cab_sat = p("radio.nf"), p("radio.ext_noise"), p("radio.cable_loss")
        self.g_peak, self.g_floor = p("antenna.gain"), p("antenna.null_floor")
        self.stowed_loss = p("antenna.stowed_loss")
        self.deployed = bool(p("sc.deployed"))
        # ground RF
        self.tx_gs, self.g_yagi = p("gs.tx_power"), p("gs.antenna_gain")
        self.bw3, self.max_ploss = p("gs.rf.beamwidth"), p("gs.rf.max_point_loss")
        r = p("gs.rf.roll")
        self.c_roll, self.s_roll = math.cos(r), math.sin(r)
        self.pol_fixed = None if p("gs.rf.pol_mode") == "computed" else p("gs.rf.pol_fixed")
        self.pol_iso = p("gs.rf.pol_iso")
        self.cab_gs, self.nf_gs, self.fa_gs = p("gs.rf.cable_loss"), p("gs.rf.nf"), p("gs.rf.ext_noise")
        self.atm = p("gs.rf.atm_loss")
        self.n_gs = noise_floor_dbm(self.bw, self.nf_gs, self.fa_gs)
        self.n_sat = noise_floor_dbm(self.bw, self.nf_sat, self.fa_sat)
        self.enu = enu_matrix(p("gs.lat"), p("gs.lon")).tolist()
        self.min_elev = p("gs.min_elev")
        # rotator
        self.rot_on = bool(p("gs.rotator.tracking"))
        self.az_rate, self.el_rate = p("gs.rotator.az_rate"), p("gs.rotator.el_rate")
        self.el_lo, self.el_hi = p("gs.rotator.el_min"), p("gs.rotator.el_max")
        self.park = (p("gs.rotator.park_az"), min(max(p("gs.rotator.park_el"), self.el_lo), self.el_hi))
        self.prepos = p("gs.rotator.preposition")
        # power (SI: W)
        self.mode = p("radio.mode")
        self.p_rf_w = 10.0 ** (self.tx_sat / 10.0) * 1e-3
        eta = p("radio.pa_eff")
        self.p_tx_dc = max(0.0, p("radio.p_tx") - 1.0 / eta) + self.p_rf_w / eta
        self.p_rx, self.p_sleep = p("radio.p_rx"), p("radio.p_sleep")
        self.b_len, self.b_per = p("radio.beacon_len"), p("radio.beacon_period")
        self.tx_duty = p("radio.tx_duty")
        # queue
        self.q_size = {"log": p("radio.q_log_kb"), "thumb": p("radio.q_thumb_kb"), "hq": p("radio.q_hq_kb")}
        self.q_init = {"log": int(p("radio.q_init_log")), "thumb": int(p("radio.q_init_thumb")),
                       "hq": int(p("radio.q_init_hq"))}
        self.log_period = p("radio.q_log_period")

    # ------------------------------------------------------------ reset
    def reset(self):
        self.queue = DataQueue()
        for k in QUEUE_KINDS:
            for _ in range(self.q_init[k]):
                self.add_item(k)
        self.down_kb = 0.0
        self.next_log = self.log_period if self.log_period > 0 else math.inf
        self.rot_az, self.rot_el = self.park
        self.rot_state = 0
        self.sf = self.sf_forced or self.sf_slow
        self.t_sf = -math.inf
        self.in_pass = False
        self.last_pass = None
        self._pass_reset()
        self.ctx.tm.v[self.o_pass_kb] = 0.0
        self._update(self.ctx.clock.t, self.ctx.clock.met, 0.0)

    def _pass_reset(self):
        self.ps_t = self.ps_up = self.ps_fast = self.ps_kb = self.ps_down = 0.0
        self.ps_best = -math.inf
        self.ps_fade = self.ps_dip = self.ps_pol = 0.0
        self.ps_maxel = -math.inf
        self.ps_maxerr = 0.0
        self.ps_t0 = self.ctx.clock.t

    def step(self, t, dt):
        self._update(t + dt, self.ctx.clock.met, dt)

    # ------------------------------------------------------------ core
    def _update(self, t, met, dt):
        v = self.ctx.tm.v
        az, el, rng = v[self.i_az], v[self.i_el], v[self.i_rng]
        vis = v[self.i_vis] > 0.5
        ce = math.cos(el)
        lx, ly, lz = math.sin(az) * ce, math.cos(az) * ce, math.sin(el)   # gs -> sat, ENU

        # ---- rotator
        if not self.rot_on:
            taz, tel, st = self.park[0], self.park[1], 0
        elif vis:
            taz, tel, st = az, el, 2
        else:
            taz, tel, st = self.park[0], self.park[1], 0
            naos = v[self.i_naos]
            if naos == naos and naos <= self.prepos:
                nxt = self.ctx.sim.ephemeris.upcoming(t, 1)
                if nxt:
                    taz, tel, st = nxt[0]["aos_az"], self.min_elev, 1
        tel = min(max(tel, self.el_lo), self.el_hi)
        az0, el0 = self.rot_az, self.rot_el
        self.rot_az = slew_axis(self.rot_az, taz, self.az_rate * dt, True)
        self.rot_el = slew_axis(self.rot_el, tel, self.el_rate * dt, False)
        if dt > 0:   # phase 4: axis speeds over this step (azimuth the short way round)
            v[self.o_raz_rate] = ((self.rot_az - az0 + math.pi) % (2 * math.pi) - math.pi) / dt
            v[self.o_rel_rate] = (self.rot_el - el0) / dt
        self.rot_state = st
        raz, rel = self.rot_az, self.rot_el
        sa, ca, sr, cr = math.sin(raz), math.cos(raz), math.sin(rel), math.cos(rel)
        bx, by, bz = sa * cr, ca * cr, sr                                  # boresight, ENU
        perr = math.acos(max(-1.0, min(1.0, bx * lx + by * ly + bz * lz)))
        ploss = pointing_loss_db(perr, self.bw3, self.max_ploss)

        # ---- satellite attitude: body axes in ECI (columns of M(q))
        qw, qx, qy, qz = v[self.i_q], v[self.i_q + 1], v[self.i_q + 2], v[self.i_q + 3]
        m00, m01, m02 = 1 - 2 * (qy * qy + qz * qz), 2 * (qx * qy - qw * qz), 2 * (qx * qz + qw * qy)
        m10, m11, m12 = 2 * (qx * qy + qw * qz), 1 - 2 * (qx * qx + qz * qz), 2 * (qy * qz - qw * qx)
        m20, m21, m22 = 2 * (qx * qz - qw * qy), 2 * (qy * qz + qw * qx), 1 - 2 * (qx * qx + qy * qy)
        th = gmst(t)
        c, s = math.cos(th), math.sin(th)
        E = self.enu
        # dipole axis (body X) -> ECEF -> ENU
        ex, ey, ez = c * m00 + s * m10, -s * m00 + c * m10, m20
        ax = E[0][0] * ex + E[0][1] * ey + E[0][2] * ez
        ay = E[1][0] * ex + E[1][1] * ey + E[1][2] * ez
        az_ = E[2][0] * ex + E[2][1] * ey + E[2][2] * ez
        # sat -> gs direction (-l) in ECEF -> ECI -> body
        fx = -(E[0][0] * lx + E[1][0] * ly + E[2][0] * lz)
        fy = -(E[0][1] * lx + E[1][1] * ly + E[2][1] * lz)
        fz = -(E[0][2] * lx + E[1][2] * ly + E[2][2] * lz)
        gx, gy, gz = c * fx - s * fy, s * fx + c * fy, fz
        o = self.o_gsb
        v[o] = m00 * gx + m10 * gy + m20 * gz
        v[o + 1] = m01 * gx + m11 * gy + m21 * gz
        v[o + 2] = m02 * gx + m12 * gy + m22 * gz

        cth = ax * lx + ay * ly + az_ * lz
        v[self.o_offax] = math.acos(max(-1.0, min(1.0, abs(cth))))
        if self.deployed:
            g_dip = dipole_gain_dbi(cth, self.g_peak, self.g_floor)
        else:
            g_dip = self.g_peak - self.stowed_loss

        # ---- polarization: dipole axis and Yagi element axis, both projected
        # on the plane normal to the line of sight
        if self.pol_fixed is not None:
            lpol = self.pol_fixed
        else:
            hx, hy = ca, -sa                                       # horizontal, normal to boresight
            ux, uy, uz = -sr * sa, -sr * ca, cr                    # "up", normal to boresight
            yx, yy, yz = self.c_roll * hx + self.s_roll * ux, self.c_roll * hy + self.s_roll * uy, self.s_roll * uz
            d = yx * lx + yy * ly + yz * lz
            yx, yy, yz = yx - d * lx, yy - d * ly, yz - d * lz
            px, py, pz = ax - cth * lx, ay - cth * ly, az_ - cth * lz
            n = math.sqrt((px * px + py * py + pz * pz) * (yx * yx + yy * yy + yz * yz))
            cpol = (px * yx + py * yy + pz * yz) / n if n > 1e-9 else 1.0
            lpol = pol_loss_db(cpol, self.pol_iso)
        fade = (self.g_peak - g_dip) + lpol

        # ---- budget (geometric: computed below the horizon too, so channels
        # stay finite; the link itself is gated by gs.in_view)
        fspl = fspl_db(max(rng, 1.0), self.freq)
        common = -fspl - self.atm - lpol - ploss + self.g_yagi + g_dip - self.cab_gs - self.cab_sat
        dl_prx = self.tx_sat + common
        ul_prx = self.tx_gs + common
        snr, ul_snr = dl_prx - self.n_gs, ul_prx - self.n_sat

        # ---- spreading factor
        m_fast = snr - self.snr_req[self.sf_fast]
        sf = self.sf
        if self.sf_forced:
            sf = self.sf_forced
        elif not vis:
            sf = self.sf_slow
        elif met - self.t_sf >= self.sf_dwell:
            if sf != self.sf_fast and m_fast > self.sf_up:
                sf = self.sf_fast
            elif sf == self.sf_fast and not (m_fast >= self.sf_up - self.sf_hyst):
                sf = self.sf_slow
        if sf != self.sf:
            if vis:
                self.ctx.events.log("comms", f"SF{self.sf} -> SF{sf} (margin at SF{self.sf_fast} {m_fast:.1f} dB)",
                                    source=self.name, data={"sf": sf, "margin_fast": m_fast})
            self.sf, self.t_sf = sf, met
        margin = snr - self.snr_req[sf]
        ul_margin = ul_snr - self.snr_req[sf]
        dl_ok = vis and margin > 0.0
        ul_ok = vis and ul_margin > 0.0
        up = dl_ok and (ul_ok or self.dl_only)
        rate = self.rb[sf] * self.eff if up else 0.0

        # ---- queue and radio power
        if met >= self.next_log:
            nm = self.add_item("log")
            self.next_log += self.log_period
            self.ctx.events.log("comms", f"Housekeeping log {nm} queued", source=self.name)   # phase 4
        if self.mode == "off":
            txf, pdem = 0.0, self.p_sleep
        else:
            if self.mode == "downlink" and up and self.queue.items:
                txf = self.tx_duty
                got = self.queue.drain(rate * dt / 8000.0)
                self.down_kb += got
                self.ps_down += got
                for nm, kd, sz in self.queue.completed:   # phase 4: one event per item fully sent
                    self.ctx.events.log("comms", f"Downlinked {nm} ({kd}, {sz:.4g} kB); {self.down_kb:.4g} kB sent in total",
                                        source=self.name, data={"item": nm, "kind": kd, "size_kB": sz})
                self.queue.completed.clear()
            else:
                txf = duty_overlap(met - dt, met, self.b_per, self.b_len) / dt if dt > 0 else 0.0
            pdem = txf * self.p_tx_dc + (1.0 - txf) * self.p_rx

        # ---- pass statistics (gs.in_view edges)
        if vis and not self.in_pass:
            self._pass_reset()
        if vis:
            self.ps_t += dt
            self.ps_maxel = max(self.ps_maxel, el)
            self.ps_fade = max(self.ps_fade, fade)
            self.ps_dip = max(self.ps_dip, self.g_peak - g_dip)
            self.ps_pol = max(self.ps_pol, lpol)
            self.ps_maxerr = max(self.ps_maxerr, perr)
            if margin > self.ps_best:
                self.ps_best = margin
            if up:
                self.ps_up += dt
                self.ps_kb += rate * dt / 8000.0
                if sf == self.sf_fast:
                    self.ps_fast += dt
            v[self.o_pass_kb] = self.ps_kb
        elif self.in_pass:
            self._pass_summary()
        self.in_pass = vis

        # ---- outputs
        v[self.o_snr], v[self.o_margin], v[self.o_sf] = snr, margin, sf
        v[self.o_pdem], v[self.o_prf] = pdem, txf * self.p_rf_w
        v[self.o_dl_prx], v[self.o_dl_n] = dl_prx, self.n_gs
        v[self.o_ul_prx], v[self.o_ul_n], v[self.o_ul_snr], v[self.o_ul_margin] = ul_prx, self.n_sat, ul_snr, ul_margin
        v[self.o_m_fast], v[self.o_fspl], v[self.o_pol] = m_fast, fspl, lpol
        v[self.o_gdip], v[self.o_fade] = g_dip, fade
        v[self.o_raz], v[self.o_rel], v[self.o_perr], v[self.o_ploss] = raz, rel, perr, ploss
        v[self.o_rstate] = self.rot_state
        v[self.o_up], v[self.o_dl_ok], v[self.o_ul_ok] = float(up), float(dl_ok), float(ul_ok)
        v[self.o_rate], v[self.o_txf] = rate, txf
        v[self.o_qkb], v[self.o_qn], v[self.o_down] = self.queue.total, len(self.queue.items), self.down_kb

    def _pass_summary(self):
        d = {"duration": self.ps_t, "link_up": self.ps_up, "capacity_kB": self.ps_kb,
             "downlinked_kB": self.ps_down, "best_margin": self.ps_best,
             "fast_sf_time": self.ps_fast, "max_el": self.ps_maxel, "worst_fade": self.ps_fade,
             "worst_dipole_loss": self.ps_dip, "worst_pol_loss": self.ps_pol,
             "max_point_err": self.ps_maxerr, "aos": self.ps_t0}
        self.last_pass = d
        fr = self.ps_fast / self.ps_up if self.ps_up > 0 else 0.0
        self.ctx.events.log(
            "comms",
            f"Pass summary: max el {math.degrees(self.ps_maxel):.0f} deg, link up {self.ps_up:.0f}/{self.ps_t:.0f} s, "
            f"{self.ps_kb:.0f} kB capacity, {self.ps_down:.0f} kB sent, best margin {self.ps_best:.1f} dB, "
            f"SF{self.sf_fast} {fr * 100:.0f} % of link time, worst fade {self.ps_fade:.1f} dB",
            source=self.name, data=d)
