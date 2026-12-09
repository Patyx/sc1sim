"""Comms: 435 MHz LoRa link budget (both directions, term by term), ionosphere and
Faraday rotation, ground polarization options, ground rotator tracking, SF
selection, packet-level downlink with drops and a simple retransmit, the
downlink queue and radio power demand. See docs/contracts/comms.md.

Phase 11 (radio and link):
* Budget per direction as an ordered chain of terms (``comms.dl.*``, ``comms.ul.*``),
  noise from the Friis cascade of the receive chain (``physics/link.py``).
* Ionosphere (``physics/iono.py``): slant TEC at the pierce point, Faraday rotation
  added to the geometric polarization angle (downlink psi + Omega, uplink psi - Omega).
* Ground polarization ``gs.rf.pol_rx`` single_linear | dual_linear | circular, uplink
  ``gs.rf.pol_tx``.
* Packets (``radio.packet_link``): back to back at ``radio.tx_duty`` while the link
  is up and data is queued; framing fixed in ``physics/lora.py``. Inside each packet the
  attitude-dependent terms (dipole pattern, polarization) are re-evaluated every
  ``radio.link_sample`` with the attitude propagated back from the step end on the
  body rate; the packet is lost with the PER of its worst margin (seeded RNG). Lost
  fragments are re-sent after the rest of their item.
Doppler (``gs.doppler``) is harmless at 125 kHz bandwidth and is not used.
"""
from __future__ import annotations

import math

from ..core.module import SimModule
from ..physics import iono as ion
from ..physics import lora
from ..physics.astro import RE, gmst, sun_ra
from ..physics.ground import enu_matrix
from ..physics.link import (CIRC_LINEAR_LOSS_DB, antenna_temp, dipole_gain_dbi, duty_overlap, fspl_db,
                            loss_temp, lora_bitrate, nf_to_temp, pointing_loss_db, pol_loss_angle_db,
                            rx_noise, wrap_pol)
from ..physics.magfield import Igrf, decimal_year

SF_MODES = ["auto", "SF7", "SF8", "SF9", "SF10", "SF11", "SF12"]
ROT_STATES = ["park", "preposition", "track"]   # phase 20: owned by modules/rotator.py
QUEUE_KINDS = ("log", "thumb", "hq")
POL_RX = ("single_linear", "dual_linear", "circular")
BRANCHES = ["single", "H", "V", "circular"]
TWO_PI = 2.0 * math.pi
HALF_PI = 0.5 * math.pi
FRAG_B = lora.DATA_BYTES_PER_PACKET
GRID_CELLS_MAX = 400      # presentation: cells per item grid (matches the frontend PacketGrid cap)

# Link budget chain, in order (phase 11). Stored as one contiguous block per direction.
# (key, display unit, description); losses are positive numbers in dB.
TERMS = (
    ("tx_power", "dBm", "Transmit power"),
    ("tx_feed", "dB", "Transmit feed / cable loss"),
    ("tx_gain", "dBi", "Transmit antenna gain toward the other end (live pattern)"),
    ("tx_point", "dB", "Transmit pointing loss (Yagi off the satellite; 0 for the dipole, its pattern is in the gain)"),
    ("pol", "dB", "Polarization loss: geometry + Faraday (dual: better branch; circular: 3 dB + axial ratio)"),
    ("fspl", "dB", "Free-space path loss"),
    ("atm", "dB", "Atmospheric (tropospheric) loss"),
    ("iono", "dB", "Ionospheric absorption"),
    ("scint", "dB", "Scintillation margin"),
    ("rx_gain", "dBi", "Receive antenna gain (live pattern)"),
    ("rx_point", "dB", "Receive pointing loss"),
    ("rx_feed", "dB", "Receive loss before the first active stage (feed; coax too when the LNA is not at the antenna)"),
    ("prx", "dBm", "Received power at the first active stage"),
    ("t_sys", "K", "System noise temperature at the first active stage (antenna + Friis cascade)"),
    ("nf_sys", "dB", "System noise figure of the receive chain behind the antenna terminals (Friis)"),
    ("noise", "dBm", "Noise power k T_sys B"),
    ("snr", "dB", "Signal-to-noise ratio"),
    ("snr_req", "dB", "LoRa demodulation threshold at the active spreading factor"),
    ("impl", "dB", "Receiver implementation loss"),
    ("margin", "dB", "Margin = SNR - threshold - implementation loss"),
)
T = {k: i for i, (k, _, _) in enumerate(TERMS)}
N_TERMS = len(TERMS)


class DataQueue:
    """FIFO of named items (sizes in kB, 1 kB = 1000 bytes), each split into
    fragments of ``lora.DATA_BYTES_PER_PACKET`` (phase 11). Item = [name, kind,
    size_kB, remaining_kB, frag] with frag = {n, next, resend, lost, rx, fly}:
    fragments < next were sent; resend = lost fragments waiting (sent again after the
    rest of the item); lost = every fragment lost at least once; fly = in flight."""

    def __init__(self) -> None:
        self.items: list[list] = []
        self.total = 0.0
        self._count = {k: 0 for k in QUEUE_KINDS}
        self.completed: list[tuple[str, str, float]] = []   # phase 4: items finished (for events)

    @staticmethod
    def frag(it) -> dict:
        if len(it) < 5:          # item from an older save
            n = max(1, math.ceil(it[2] * 1000.0 / FRAG_B - 1e-9))
            sent = int((it[2] - it[3]) * 1000.0 / FRAG_B + 1e-9)
            it.append({"n": n, "next": sent, "resend": [], "lost": set(), "rx": sent, "fly": None})
        return it[4]

    def add(self, kind: str, size_kb: float, name: str | None = None) -> str:
        if name is None:
            self._count[kind] = self._count.get(kind, 0) + 1
            name = f"{kind}-{self._count[kind]:03d}"
        n = max(1, math.ceil(size_kb * 1000.0 / FRAG_B - 1e-9))
        self.items.append([name, kind, float(size_kb), float(size_kb),
                           {"n": n, "next": 0, "resend": [], "lost": set(), "rx": 0, "fly": None}])
        self.total += size_kb
        return name

    @staticmethod
    def frag_kb(it, i: int) -> float:
        n = it[4]["n"]
        if i < n - 1:
            return FRAG_B / 1000.0
        return max(0.0, it[2] - (n - 1) * FRAG_B / 1000.0)

    def next_fragment(self):
        """Next fragment to transmit: new fragments of the head item first, then its lost
        ones, then the next item. Returns (item, index) or None."""
        for it in self.items:
            f = self.frag(it)
            if f["fly"] is not None:
                continue
            if f["next"] < f["n"]:
                i = f["next"]
                f["next"] += 1
            elif f["resend"]:
                i = f["resend"].pop(0)
            else:
                continue
            f["fly"] = i
            return it, i
        return None

    def result(self, it, i: int, ok: bool) -> float:
        """Outcome of the packet carrying fragment ``i`` of ``it``; returns kB delivered."""
        f = self.frag(it)
        f["fly"] = None
        if not ok:
            f["resend"].append(i)
            f["lost"].add(i)
            return 0.0
        kb = self.frag_kb(it, i)
        f["rx"] += 1
        it[3] = max(0.0, it[3] - kb)
        self.total = max(0.0, self.total - kb)
        if f["rx"] >= f["n"]:
            self.total = max(0.0, self.total - it[3])
            it[3] = 0.0
            self.items = [x for x in self.items if x is not it]
            self.completed.append((it[0], it[1], it[2]))
        return kb

    def drain(self, kb: float) -> float:
        """Old bit-rate model: remove up to ``kb`` from the head; return the amount removed."""
        done = 0.0
        while kb > 0.0 and self.items:
            it = self.items[0]
            take = min(kb, it[3])
            it[3] -= take
            kb -= take
            done += take
            f = self.frag(it)
            f["rx"] = f["next"] = min(f["n"], int((it[2] - it[3]) * 1000.0 / FRAG_B + 1e-9))
            if it[3] <= 1e-9:
                self.items.pop(0)
                self.completed.append((it[0], it[1], it[2]))
        self.total = max(0.0, self.total - done)
        return done

    def cells(self, it) -> str:
        """Fragment states for the packet grid, at most GRID_CELLS_MAX cells:
        '.' pending, 'o' received, 'x' lost (waiting for its resend), 'r' received after a loss."""
        f = self.frag(it)
        n = f["n"]
        nc = min(n, GRID_CELLS_MAX)
        waiting = set(f["resend"])
        lost, nxt, fly = f["lost"], f["next"], f["fly"]
        out = []
        for k in range(nc):
            a, b = k * n // nc, max(k * n // nc + 1, (k + 1) * n // nc)
            st = "o"
            for i in range(a, b):
                if i in waiting:
                    st = "x"
                    break
                if i >= nxt or i == fly:
                    st = "."
                elif st == "o" and i in lost:
                    st = "r"
            out.append(st)
        return "".join(out)

    def list(self) -> list[dict]:
        out = []
        for it in self.items:
            f = self.frag(it)
            out.append({"name": it[0], "kind": it[1], "size_kB": it[2], "remaining_kB": it[3],
                        "packets_total": f["n"], "packets_done": f["rx"], "packets_lost": len(f["resend"]),
                        "packets_resent": sum(1 for i in f["lost"] if i not in f["resend"] and i != f["fly"]),
                        "cells": self.cells(it)})
        return out


class CommsModule(SimModule):
    name = "comms"
    rate = 1.0
    order = 70
    params_used = ("radio.*", "antenna.*", "gs.rf.*", "gs.lat", "gs.lon",
                   "gs.tx_power", "gs.antenna_gain", "gs.min_elev", "sc.deployed", "iono.*", "env.mag.degree")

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
        self.o_margin = a("comms.margin", unit="dB", desc="Downlink margin at the active SF (after implementation loss)", group=G, entity=R)
        self.o_sf = a("comms.sf", unit="-", desc="Active LoRa spreading factor", group=G, entity=R, truth_only=False)
        self.o_pdem = a("comms.p_demand", unit="mW", desc="Radio electrical demand at the load (step average)", group=G, entity=R, truth_only=False)
        self.o_prf = a("comms.p_rf", unit="mW", desc="RF power radiated, step average (leaves as radiation, not heat)", group=G, entity=R, truth_only=False)
        # link budget (kept ids)
        self.o_dl_prx = a("comms.dl_prx", unit="dBm", desc="Downlink received power at the ground (first active stage)", group=G, entity=GR)
        self.o_dl_n = a("comms.dl_noise", unit="dBm", desc="Ground receiver noise power (antenna + Friis cascade)", group=G, entity=GR)
        self.o_ul_prx = a("comms.ul_prx", unit="dBm", desc="Uplink received power at the satellite", group=G, entity=R)
        self.o_ul_n = a("comms.ul_noise", unit="dBm", desc="Satellite receiver noise power", group=G, entity=R)
        self.o_ul_snr = a("comms.ul_snr", unit="dB", desc="Uplink SNR at the satellite", group=G, entity=R)
        self.o_ul_margin = a("comms.ul_margin", unit="dB", desc="Uplink margin at the active SF (after implementation loss)", group=G, entity=R)
        self.o_m_fast = a("comms.margin_fast", unit="dB", desc="Downlink margin if radio.sf_fast were used", group=G, entity=R)
        self.o_fspl = a("comms.fspl", unit="dB", desc="Free-space path loss", group=G, entity=R)
        self.o_pol = a("comms.pol_loss", unit="dB", desc="Downlink polarization loss (geometry + Faraday; dual: better branch)", group=G, entity=GR)
        # satellite antenna
        self.o_gdip = a("comms.ant_gain", unit="dBi", desc="Dipole gain toward the ground station (incl. stowed loss)", group=G, entity=A)
        self.o_offax = a("comms.ant_angle", unit="deg", desc="Angle between dipole axis (X) and the line of sight (90 = broadside)", group=G, entity=A)
        self.o_gsb = a("comms.gs_b", unit="-", size=3, desc="Unit vector satellite -> ground station, body frame", group=G, entity=A, labels=["x", "y", "z"])
        self.o_fade = a("comms.fade", unit="dB", desc="Fade from dipole pattern + polarization vs. ideal (peak gain, matched)", group=G, entity=A)
        # rotator (phase 20: its position comes from the rotator module, 5 Hz)
        self.o_perr = a("comms.point_err", unit="deg", desc="Angle between Yagi boresight and the satellite", group=G, entity=RO)
        self.o_ploss = a("comms.point_loss", unit="dB", desc="Yagi pointing loss", group=G, entity=RO)
        # throughput
        self.o_up = a("comms.link_up", unit="-", desc="Link up: in view and margin(s) positive", group=G, entity=R, kind="bool")
        self.o_dl_ok = a("comms.dl_ok", unit="-", desc="Downlink margin positive", group=G, entity=R, kind="bool")
        self.o_ul_ok = a("comms.ul_ok", unit="-", desc="Uplink margin positive", group=G, entity=R, kind="bool")
        self.o_rate = a("comms.bitrate", unit="bit/s", desc="Net data rate while the link is up, no losses (packets: item data per airtime x tx_duty; old model: raw rate x efficiency)", group=G, entity=R)
        self.o_pass_kb = a("comms.pass_kB", unit="kB", desc="Capacity of the current/last pass so far", group=G, entity=R)
        self.o_txf = a("comms.tx_frac", unit="%", desc="Fraction of the step spent transmitting", group=G, entity=R, truth_only=False)
        self.o_qkb = a("comms.queue_kB", unit="kB", desc="Downlink queue depth", group=G, entity=R, truth_only=False)
        self.o_qn = a("comms.queue_n", unit="-", desc="Items in the downlink queue", group=G, entity=R, truth_only=False)
        self.o_down = a("comms.down_kB", unit="kB", desc="Total data downlinked since mission start", group=G, entity=R, truth_only=False)
        # ---- phase 11: the budget chain, both directions (entity link)
        self.o_dl = self.o_ul = None
        for d, word in (("dl", "Downlink"), ("ul", "Uplink")):
            for i, (k, u, desc) in enumerate(TERMS):
                o = a(f"comms.{d}.{k}", unit=u, desc=f"{word}: {desc}", group=word.lower(), entity="link")
                if i == 0:
                    base = o
                assert o == base + i
            if d == "dl":
                self.o_dl = base
            else:
                self.o_ul = base
        self.o_prx_h = a("comms.dl.prx_h", unit="dBm", desc="Downlink received power, H branch (dual_linear; single: the one Yagi)", group="downlink", entity="link")
        self.o_prx_v = a("comms.dl.prx_v", unit="dBm", desc="Downlink received power, V branch (dual_linear only)", group="downlink", entity="link")
        self.o_branch = a("comms.dl.branch", unit="-", desc="Ground receive branch in use (dual_linear: the stronger of H and V)", group="downlink", entity="link", kind="enum", enum=BRANCHES)
        # ionosphere / polarization (entity gs.rf)
        self.o_vtec = a("comms.vtec", unit="TECU", desc="Vertical TEC at the ionospheric pierce point (at the ground station zenith when out of view)", group="ionosphere", entity=GR)
        self.o_stec = a("comms.stec", unit="TECU", desc="Slant TEC below the satellite along the line of sight (x frac_below_sat)", group="ionosphere", entity=GR)
        self.o_far = a("comms.faraday_deg", unit="deg", desc="Faraday rotation of the linear polarization along the path", group="ionosphere", entity=GR)
        self.o_bpar = a("comms.b_par", unit="uT", desc="Geomagnetic field along the line of sight at the pierce point (sets the Faraday sign)", group="ionosphere", entity=GR)
        self.o_pang = a("comms.pol_angle_deg", unit="deg", desc="Downlink polarization mismatch angle, geometry + Faraday (ground H element to dipole, -90..90)", group="ionosphere", entity=GR)
        self.o_pgeo = a("comms.pol_geom_deg", unit="deg", desc="Geometric polarization angle alone (ground H element to the projected dipole)", group="ionosphere", entity=GR)
        # packets (entity radio)
        P = "packets"
        self.o_pk_sent = a("comms.pk_sent", unit="-", desc="Downlink packets sent since mission start", group=P, entity=R, truth_only=False)
        self.o_pk_lost = a("comms.pk_lost", unit="-", desc="Downlink packets lost since mission start", group=P, entity=R)
        self.o_pk_retry = a("comms.pk_retried", unit="-", desc="Packets that were re-sends of a lost fragment, since mission start", group=P, entity=R, truth_only=False)
        self.o_ps_sent = a("comms.pass_pk_sent", unit="-", desc="Packets sent this pass", group=P, entity=R, truth_only=False)
        self.o_ps_lost = a("comms.pass_pk_lost", unit="-", desc="Packets lost this pass", group=P, entity=R)
        self.o_ps_retry = a("comms.pass_pk_retried", unit="-", desc="Re-sent packets this pass", group=P, entity=R, truth_only=False)
        self.o_per = a("comms.per", unit="%", desc="Packet error rate this pass (lost / sent)", group=P, entity=R)
        self.o_per_m = a("comms.per_model", unit="%", desc="Packet error rate the PER curve gives at the current downlink margin", group=P, entity=R)
        self.o_thr = a("comms.throughput", unit="bit/s", desc="Effective throughput: item data received over the last step, after losses", group=P, entity=R)
        self.o_pk_m = a("comms.pk_margin", unit="dB", desc="Worst margin seen during the last completed packet (best branch)", group=P, entity=R)
        self.o_pk_air = a("comms.pk_airtime", unit="s", desc="Airtime of a full packet at the active SF (fixed framing, physics/lora.py)", group=P, entity=R, truth_only=False)
        o = tm.offset
        self.i_az, self.i_el, self.i_rng = o("gs.az"), o("gs.el"), o("gs.range")
        self.i_vis, self.i_naos, self.i_q = o("gs.in_view"), o("gs.next_aos_in"), o("att.q_bi")
        self.i_raz, self.i_rel = o("comms.rot_az"), o("comms.rot_el")          # phase 20: rotator module
        self.i_w = o("att.w_b")
        self.igrf = None
        # phase 11 C: fault channels (None without the faults module)
        ids = {c.id for c in tm.channels()}
        self.i_fsil = o("faults.radio_silent") if "faults.radio_silent" in ids else None
        self.i_ftx = o("faults.tx_degrade") if "faults.tx_degrade" in ids else None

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
        self.rb = {sf: lora_bitrate(sf, self.bw, self.cr, ldro and lora.ldro_needed(sf, self.bw)) for sf in range(7, 13)}
        self.eff = p("radio.efficiency")
        self.dl_only = bool(p("radio.link_dl_only"))
        # satellite RF
        self.tx_sat = p("radio.tx_power")
        self.nf_sat, self.fa_sat, self.cab_sat = p("radio.nf"), p("radio.ext_noise"), p("radio.cable_loss")
        self.impl_sat = p("radio.impl_loss")
        self.g_peak, self.g_floor = p("antenna.gain"), p("antenna.null_floor")
        wrap = str(p("antenna.wrap"))      # batch 2: wrapped-antenna arrangement while stowed
        self.stowed_loss = {"spiral": 10.0, "belt": 20.0}.get(wrap, p("antenna.stowed_loss"))
        self.deployed = bool(p("sc.deployed"))
        # ground RF
        self.tx_gs, self.g_yagi = p("gs.tx_power"), p("gs.antenna_gain")
        self.bw3, self.max_ploss = p("gs.rf.beamwidth"), p("gs.rf.max_point_loss")
        r = p("gs.rf.roll")
        self.c_roll, self.s_roll = math.cos(r), math.sin(r)
        self.pol_fixed = None if p("gs.rf.pol_mode") == "computed" else p("gs.rf.pol_fixed")
        self.pol_iso = p("gs.rf.pol_iso")
        self.pol_rx = POL_RX.index(p("gs.rf.pol_rx"))
        self.pol_tx = p("gs.rf.pol_tx")
        self.circ_loss = CIRC_LINEAR_LOSS_DB + p("gs.rf.ar_loss")
        self.atm_z, self.atm_h = p("gs.rf.atm_loss"), p("gs.rf.atm_height")   # phase 12: zenith value, scaled by elevation
        self.impl_gs = p("gs.rf.impl_loss")
        # ---- phase 11: receive chains (Friis), referenced at the first active stage
        feed, cab = p("gs.rf.feed_loss"), p("gs.rf.cable_loss")
        t_lna, t_rx = nf_to_temp(p("gs.rf.nf")), nf_to_temp(p("gs.rf.rx_nf"))
        g_lna = p("gs.rf.lna_gain")
        if bool(p("gs.rf.lna_at_antenna")):
            self.rxfeed_gs = feed
            stages = [(g_lna, t_lna), (-cab, loss_temp(cab)), (0.0, t_rx)]
        else:
            self.rxfeed_gs = feed + cab
            stages = [(g_lna, t_lna), (0.0, t_rx)]
        self.txfeed_gs = feed + cab
        self.tant_gs = antenna_temp(p("gs.rf.t_sky"), p("gs.rf.ext_noise"))
        self.tsys_gs, self.n_gs, self.nfs_gs = rx_noise(self.tant_gs, self.rxfeed_gs, stages, self.bw)
        self.tant_sat = antenna_temp(0.0, self.fa_sat)
        self.tsys_sat, self.n_sat, self.nfs_sat = rx_noise(self.tant_sat, self.cab_sat, [(0.0, nf_to_temp(self.nf_sat))], self.bw)
        # geometry
        self.gs_lat, self.gs_lon = p("gs.lat"), p("gs.lon")
        self.enu = enu_matrix(self.gs_lat, self.gs_lon).tolist()
        self.min_elev = p("gs.min_elev")
        # ---- phase 11: ionosphere
        self.iono_on = bool(p("iono.enabled"))
        self.vtec_day, self.vtec_night = p("iono.vtec_day_peak"), p("iono.vtec_night")
        self.peak_h, self.width_h = p("iono.peak_hour") / ion.HOUR, p("iono.day_width") / ion.HOUR
        self.solar = p("iono.solar_activity")
        self.h_shell, self.frac_below = p("iono.shell_height"), p("iono.frac_below_sat")
        self.absorb = p("iono.absorption") if self.iono_on else 0.0
        self.pre_aos = p("iono.pre_aos")
        self.scint_z, self.scint_exp = p("iono.scint_margin"), p("iono.scint_exp")   # phase 12: zenith value
        deg = int(p("env.mag.degree"))
        if self.igrf is None or self.igrf.nmax != deg:
            self.igrf = Igrf(deg, decimal_year(self.ctx.clock.t))
        self.lat_m_gs = ion.geomagnetic_latitude(self.gs_lat, self.gs_lon, self.igrf.dipole_vector())
        # power (SI: W)
        self.mode = p("radio.mode")
        self.p_rf_w = 10.0 ** (self.tx_sat / 10.0) * 1e-3
        # radio.p_tx is the draw at 1 W RF: overhead + 1 W / pa_eff. Batch 2 fix: a p_tx below
        # 1 W / pa_eff used to clamp to the same draw; now it means a more efficient PA, no overhead.
        p_tx = p("radio.p_tx")
        eta = max(p("radio.pa_eff"), 1.0 / p_tx) if p_tx > 0 else p("radio.pa_eff")
        self.p_tx_dc = max(0.0, p_tx - 1.0 / eta) + self.p_rf_w / eta
        self.p_rx, self.p_sleep = p("radio.p_rx"), p("radio.p_sleep")
        self.b_len, self.b_per = p("radio.beacon_len"), p("radio.beacon_period")
        self.tx_duty = p("radio.tx_duty")
        # ---- phase 11: packets
        self.pk_on = bool(p("radio.packet_link"))
        self.per_w = p("radio.per_width_db")
        self.sdt = p("radio.link_sample")
        self.burst_n = int(p("radio.drop_burst"))
        self.air = {sf: lora.packet_airtime(sf, self.bw, self.cr, FRAG_B, ldro) for sf in range(7, 13)}
        self.rb_pk = {sf: FRAG_B * 8.0 / self.air[sf] * self.tx_duty for sf in range(7, 13)}
        self.ldro = ldro
        if not self.pk_on:
            self._abort_packet()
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
        self.sf = self.sf_forced or self.sf_slow
        self.t_sf = -math.inf
        self.in_pass = False
        self.last_pass = None
        self.pass_log: list[dict] = []      # phase 12: last PASS_KEEP passes, summary + 1 s rows (PASS report)
        self.pass_n = 0
        # phase 11: packet state
        self.pk = None                # [item, frag, met_start, met_end, next_sample, worst_h, worst_v, sf, retry]
        self.pk_gap = -math.inf       # MET until which the radio listens between packets
        self.pk_sent = self.pk_lost = self.pk_retry = 0
        self.burst, self.burst_worst = 0, math.inf
        self.pk_last_m = 0.0
        self.silent = False             # phase 11 C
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
        self.ps_sent = self.ps_lost = self.ps_retry = 0
        self.ps_far = 0.0
        self.ps_rows: list[tuple] = []     # phase 12

    def step(self, t, dt):
        self._update(t + dt, self.ctx.clock.met, dt)

    # ------------------------------------------------------------ geometry helpers
    def _dipole_enu(self, qw, qx, qy, qz):
        """Body X (dipole axis) in ENU for attitude q (uses this step's GMST)."""
        m00, m10, m20 = 1 - 2 * (qy * qy + qz * qz), 2 * (qx * qy + qw * qz), 2 * (qx * qz - qw * qy)
        c, s, E = self._c, self._s, self.enu
        ex, ey, ez = c * m00 + s * m10, -s * m00 + c * m10, m20
        return (E[0][0] * ex + E[0][1] * ey + E[0][2] * ez,
                E[1][0] * ex + E[1][1] * ey + E[1][2] * ez,
                E[2][0] * ex + E[2][1] * ey + E[2][2] * ez)

    def _gain_psi(self, ax, ay, az_):
        """Dipole gain toward the ground station and the signed geometric polarization
        angle psi (ground H element -> projected dipole, right-handed about gs->sat)."""
        lx, ly, lz = self._l
        cth = ax * lx + ay * ly + az_ * lz
        g = dipole_gain_dbi(cth, self.g_peak, self.g_floor) if self.deployed else self.g_peak - self.stowed_loss
        px, py, pz = ax - cth * lx, ay - cth * ly, az_ - cth * lz
        yx, yy, yz = self._y
        cx, cy, cz = yy * pz - yz * py, yz * px - yx * pz, yx * py - yy * px
        psi = math.atan2(lx * cx + ly * cy + lz * cz, yx * px + yy * py + yz * pz)
        return cth, g, psi

    def _pol(self, psi):
        """Polarization losses for geometric angle psi: (downlink H, downlink V or None,
        uplink). Faraday: downlink psi + Omega, uplink psi - Omega."""
        if self.pol_fixed is not None:
            return self.pol_fixed, (self.pol_fixed if self.pol_rx == 1 else None), self.pol_fixed
        if self.pol_rx == 2:
            return self.circ_loss, None, self.circ_loss
        dl, ul = psi + self._om, psi - self._om
        lh = pol_loss_angle_db(dl, self.pol_iso)
        if self.pol_rx == 0:
            return lh, None, pol_loss_angle_db(ul, self.pol_iso)
        lv = pol_loss_angle_db(dl - HALF_PI, self.pol_iso)
        if self.pol_tx == "circular":
            lu = self.circ_loss
        else:
            lu = pol_loss_angle_db(ul - (HALF_PI if self.pol_tx == "V" else 0.0), self.pol_iso)
        return lh, lv, lu

    def _iono(self, t, az, el, vis):
        """(VTEC, STEC [TECU], Faraday angle [rad], B_par [T]) for the current line of sight."""
        if not self.iono_on:
            return 0.0, 0.0, 0.0, 0.0
        gm, ra = gmst(t), sun_ra(t)
        pre = not vis and 0.0 < self.ctx.tm.v[self.i_naos] <= self.pre_aos    # phase 13: Faraday from pre_aos before AOS
        if not vis and not pre:
            lst = ion.local_solar_time_h(self.gs_lon, gm, ra)
            return (ion.vtec_tecu(lst, self.lat_m_gs, self.lat_m_gs, self.vtec_day, self.vtec_night,
                                  self.peak_h, self.width_h, self.solar), 0.0, 0.0, 0.0)
        h = self.h_shell
        el = max(el, 0.0)                # below the horizon (pre-AOS): along the horizon
        lat_p, lon_p = ion.pierce_point(self.gs_lat, self.gs_lon, az, el, h, RE)
        lst = ion.local_solar_time_h(lon_p, gm, ra)
        lat_m = ion.geomagnetic_latitude(lat_p, lon_p, self.igrf.dipole_vector())
        vtec = ion.vtec_tecu(lst, lat_m, self.lat_m_gs, self.vtec_day, self.vtec_night,
                             self.peak_h, self.width_h, self.solar)
        stec = vtec * ion.mapping_function(el, h, RE) * self.frac_below
        r = RE + h
        cl = math.cos(lat_p)
        self.igrf.set_year(decimal_year(t))
        bx, by, bz = self.igrf.field_ecef(r * cl * math.cos(lon_p), r * cl * math.sin(lon_p), r * math.sin(lat_p))
        E = self.enu
        lx, ly, lz = self._l
        b_par = (bx * (E[0][0] * lx + E[1][0] * ly + E[2][0] * lz) + by * (E[0][1] * lx + E[1][1] * ly + E[2][1] * lz)
                 + bz * (E[0][2] * lx + E[1][2] * ly + E[2][2] * lz))
        return vtec, stec, ion.faraday_angle(b_par, stec * ion.TECU, self.freq), b_par

    # ------------------------------------------------------------ core
    def _update(self, t, met, dt):
        v = self.ctx.tm.v
        az, el, rng = v[self.i_az], v[self.i_el], v[self.i_rng]
        vis = v[self.i_vis] > 0.5
        ce = math.cos(el)
        lx, ly, lz = math.sin(az) * ce, math.cos(az) * ce, math.sin(el)   # gs -> sat, ENU
        self._l = (lx, ly, lz)

        # ---- rotator position (phase 20: stepped by the rotator module at 5 Hz)
        raz, rel = v[self.i_raz], v[self.i_rel]
        sa, ca, sr, cr = math.sin(raz), math.cos(raz), math.sin(rel), math.cos(rel)
        bx, by, bz = sa * cr, ca * cr, sr                                  # boresight, ENU
        perr = math.acos(max(-1.0, min(1.0, bx * lx + by * ly + bz * lz)))
        ploss = pointing_loss_db(perr, self.bw3, self.max_ploss)
        # Yagi (H) element: horizontal, normal to the boresight, rolled; projected on the LOS plane
        hx, hy = ca, -sa
        ux, uy, uz = -sr * sa, -sr * ca, cr
        yx, yy, yz = self.c_roll * hx + self.s_roll * ux, self.c_roll * hy + self.s_roll * uy, self.s_roll * uz
        d = yx * lx + yy * ly + yz * lz
        yx, yy, yz = yx - d * lx, yy - d * ly, yz - d * lz
        yn = math.sqrt(yx * yx + yy * yy + yz * yz) or 1.0
        self._y = (yx / yn, yy / yn, yz / yn)

        # ---- satellite attitude: body axes in ECI (columns of M(q))
        qw, qx, qy, qz = v[self.i_q], v[self.i_q + 1], v[self.i_q + 2], v[self.i_q + 3]
        m00, m01, m02 = 1 - 2 * (qy * qy + qz * qz), 2 * (qx * qy - qw * qz), 2 * (qx * qz + qw * qy)
        m10, m11, m12 = 2 * (qx * qy + qw * qz), 1 - 2 * (qx * qx + qz * qz), 2 * (qy * qz - qw * qx)
        m20, m21, m22 = 2 * (qx * qz - qw * qy), 2 * (qy * qz + qw * qx), 1 - 2 * (qx * qx + qy * qy)
        th = gmst(t)
        c, s = math.cos(th), math.sin(th)
        self._c, self._s = c, s
        E = self.enu
        # sat -> gs direction (-l) in ECEF -> ECI -> body
        fx = -(E[0][0] * lx + E[1][0] * ly + E[2][0] * lz)
        fy = -(E[0][1] * lx + E[1][1] * ly + E[2][1] * lz)
        fz = -(E[0][2] * lx + E[1][2] * ly + E[2][2] * lz)
        gx, gy, gz = c * fx - s * fy, s * fx + c * fy, fz
        o = self.o_gsb
        v[o] = m00 * gx + m10 * gy + m20 * gz
        v[o + 1] = m01 * gx + m11 * gy + m21 * gz
        v[o + 2] = m02 * gx + m12 * gy + m22 * gz

        cth, g_dip, psi = self._gain_psi(*self._dipole_enu(qw, qx, qy, qz))
        v[self.o_offax] = math.acos(max(-1.0, min(1.0, abs(cth))))

        # ---- ionosphere and polarization
        vtec, stec, om, b_par = self._iono(t, az, el, vis)
        self._om = om
        lh, lv, lpol_ul = self._pol(psi)
        lpol = lh if lv is None else min(lh, lv)
        if self.pol_rx == 1:
            branch = 1 if lh <= lv else 2
        else:
            branch = 0 if self.pol_rx == 0 else 3
        fade = (self.g_peak - g_dip) + lpol

        # ---- budgets (geometric: computed below the horizon too, so channels stay
        # finite; the link itself is gated by gs.in_view)
        fspl = fspl_db(max(rng, 1.0), self.freq)
        # phase 12: tropospheric loss and scintillation grow towards the horizon
        el0 = max(el, 0.0)
        self.atm = self.atm_z * atm_slant(el0, self.atm_h, RE)
        self.scint = self.scint_z * ion.mapping_function(el0, self.h_shell, RE) ** self.scint_exp
        path = fspl + self.atm + self.absorb + self.scint
        # phase 11 C: radio faults (silent / reset: no TX, no RX; degraded PA: less RF out)
        tx_sat = self.tx_sat - (v[self.i_ftx] if self.i_ftx is not None else 0.0)
        silent = self.i_fsil is not None and v[self.i_fsil] > 0.5
        if silent != self.silent:
            self.silent = silent
            if not silent:
                self.sf, self.t_sf = self.sf_forced or self.sf_slow, met
                self.ctx.events.log("comms", f"Radio transmitting again (beacons resumed, SF{self.sf})", source=self.name)
        # downlink: satellite -> ground
        dl_prx = (tx_sat - self.cab_sat + g_dip - lpol - path + self.g_yagi - ploss - self.rxfeed_gs)
        snr = dl_prx - self.n_gs
        # uplink: ground -> satellite
        ul_prx = (self.tx_gs - self.txfeed_gs + self.g_yagi - ploss - lpol_ul - path + g_dip - self.cab_sat)
        ul_snr = ul_prx - self.n_sat

        # ---- spreading factor
        m_fast = snr - self.snr_req[self.sf_fast] - self.impl_gs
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
        margin = snr - self.snr_req[sf] - self.impl_gs
        ul_margin = ul_snr - self.snr_req[sf] - self.impl_sat
        dl_ok = vis and margin > 0.0 and not silent
        ul_ok = vis and ul_margin > 0.0 and not silent
        up = dl_ok and (ul_ok or self.dl_only)
        rate = (self.rb_pk[sf] if self.pk_on else self.rb[sf] * self.eff) if up else 0.0

        # ---- queue and radio power
        if met >= self.next_log:
            nm = self.add_item("log")
            self.next_log += self.log_period
            self.ctx.events.log("comms", f"Housekeeping log {nm} queued", source=self.name)   # phase 4
        got = 0.0
        if self.mode == "off":
            txf, pdem = 0.0, self.p_sleep
            self._abort_packet()
        elif silent:                     # phase 11 C: hung / resetting radio: powered, not transmitting
            txf, pdem = 0.0, self.p_rx
            self._abort_packet()
        else:
            sending = self.mode == "downlink" and up and bool(self.queue.items)
            if self.pk_on and dt > 0 and (sending or self.pk is not None):
                # phase 11: packets back to back; margin re-evaluated inside each packet
                m_ref = (margin, lh, lv, g_dip) if vis else None
                on_air, got = self._packets(met - dt, met, dt, sending, m_ref, qw, qx, qy, qz)
                txf = on_air / dt
                if not sending and on_air <= 0.0:
                    txf = duty_overlap(met - dt, met, self.b_per, self.b_len) / dt
            elif self.mode == "downlink" and up and self.queue.items and not self.pk_on:
                txf = self.tx_duty
                got = self.queue.drain(rate * dt / 8000.0)
            else:
                txf = duty_overlap(met - dt, met, self.b_per, self.b_len) / dt if dt > 0 else 0.0
            if got > 0.0:
                self.down_kb += got
                self.ps_down += got
            for nm, kd, sz in self.queue.completed:   # phase 4: one event per item fully sent
                self.ctx.events.log("comms", f"Downlinked {nm} ({kd}, {sz:.4g} kB); {self.down_kb:.4g} kB sent in total",
                                    source=self.name, data={"item": nm, "kind": kd, "size_kB": sz})
            self.queue.completed.clear()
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
            self.ps_far = max(self.ps_far, abs(om))
            if margin > self.ps_best:
                self.ps_best = margin
            if up:
                self.ps_up += dt
                self.ps_kb += rate * dt / 8000.0
                if sf == self.sf_fast:
                    self.ps_fast += dt
            v[self.o_pass_kb] = self.ps_kb
        elif self.in_pass:
            self._burst_end()
            self._pass_summary()
        self.in_pass = vis

        # ---- outputs
        v[self.o_snr], v[self.o_margin], v[self.o_sf] = snr, margin, sf
        v[self.o_pdem], v[self.o_prf] = pdem, txf * self.p_rf_w * 10.0 ** ((tx_sat - self.tx_sat) / 10.0)
        v[self.o_dl_prx], v[self.o_dl_n] = dl_prx, self.n_gs
        v[self.o_ul_prx], v[self.o_ul_n], v[self.o_ul_snr], v[self.o_ul_margin] = ul_prx, self.n_sat, ul_snr, ul_margin
        v[self.o_m_fast], v[self.o_fspl], v[self.o_pol] = m_fast, fspl, lpol
        v[self.o_gdip], v[self.o_fade] = g_dip, fade
        v[self.o_perr], v[self.o_ploss] = perr, ploss
        v[self.o_up], v[self.o_dl_ok], v[self.o_ul_ok] = float(up), float(dl_ok), float(ul_ok)
        v[self.o_rate], v[self.o_txf] = rate, txf
        v[self.o_qkb], v[self.o_qn], v[self.o_down] = self.queue.total, len(self.queue.items), self.down_kb
        # phase 11: chains
        o = self.o_dl
        v[o:o + N_TERMS] = (tx_sat, self.cab_sat, g_dip, 0.0, lpol, fspl, self.atm, self.absorb, self.scint,
                            self.g_yagi, ploss, self.rxfeed_gs, dl_prx, self.tsys_gs, self.nfs_gs, self.n_gs,
                            snr, self.snr_req[sf], self.impl_gs, margin)
        o = self.o_ul
        v[o:o + N_TERMS] = (self.tx_gs, self.txfeed_gs, self.g_yagi, ploss, lpol_ul, fspl, self.atm, self.absorb,
                            self.scint, g_dip, 0.0, self.cab_sat, ul_prx, self.tsys_sat, self.nfs_sat, self.n_sat,
                            ul_snr, self.snr_req[sf], self.impl_sat, ul_margin)
        v[self.o_prx_h] = dl_prx + lpol - lh
        v[self.o_prx_v] = dl_prx + lpol - (lv if lv is not None else lh)     # no V branch: same as H
        v[self.o_branch] = branch
        v[self.o_vtec], v[self.o_stec], v[self.o_far], v[self.o_bpar] = vtec, stec, om, b_par
        v[self.o_pang] = wrap_pol(psi + om)
        v[self.o_pgeo] = wrap_pol(psi)
        v[self.o_pk_sent], v[self.o_pk_lost], v[self.o_pk_retry] = self.pk_sent, self.pk_lost, self.pk_retry
        v[self.o_ps_sent], v[self.o_ps_lost], v[self.o_ps_retry] = self.ps_sent, self.ps_lost, self.ps_retry
        v[self.o_per] = self.ps_lost / self.ps_sent if self.ps_sent else 0.0
        v[self.o_per_m] = lora.per_from_margin(margin, self.per_w) if vis else 1.0
        v[self.o_thr] = got * 8000.0 / dt if dt > 0 else 0.0
        v[self.o_pk_m] = self.pk_last_m
        v[self.o_pk_air] = self.air[sf]
        if vis:                              # phase 12: one row per step for the PASS report
            d = math.degrees
            self.ps_rows.append((round(met, 1), round(d(el), 2), round(margin, 2), round(ul_margin, 2), sf, round(snr, 2),
                                 round(d(wrap_pol(psi + om)), 1), round(d(wrap_pol(psi)), 1), round(d(om), 1),
                                 round(lpol, 2), branch, self.ps_sent, self.ps_lost, self.ps_retry,
                                 round(float(v[self.o_per_m]) * 100, 1), round(float(v[self.o_thr]), 1),
                                 round(ploss, 2), round(g_dip, 2), round(self.atm, 3), round(self.scint, 3), int(up)))

    # ------------------------------------------------------------ PASS report (phase 12)
    def pass_list(self) -> dict:
        """Summaries of the stored passes (oldest first) and the one in progress."""
        def head(p):
            r = p["rows"]
            return {"n": p["n"], "aos_met": p["aos_met"], "los_met": r[-1][0] if r else None,
                    "summary": p["summary"], "in_progress": p.get("in_progress", False)}
        out = [head(p) for p in self.pass_log]
        if self.in_pass and self.ps_rows:
            out.append(head({"n": self.pass_n + 1, "aos_met": self.ps_rows[0][0], "rows": self.ps_rows,
                             "summary": self._pass_dict(), "in_progress": True}))
        return {"columns": list(PASS_COLS), "units": list(PASS_UNITS), "passes": out}

    def pass_rows(self, n: int) -> dict:
        if self.in_pass and n == self.pass_n + 1:
            rows = self.ps_rows
        else:
            p = next((p for p in self.pass_log if p["n"] == n), None)
            if p is None:
                raise KeyError(f"no stored pass {n}")
            rows = p["rows"]
        return {"n": n, "columns": list(PASS_COLS), "units": list(PASS_UNITS), "rows": [list(r) for r in rows]}

    # ------------------------------------------------------------ packets (phase 11)
    def _packets(self, m0, m1, dt, sending, m_ref, qw, qx, qy, qz):
        """Advance the packet engine over MET (m0, m1]. Returns (seconds on air, kB delivered).
        m_ref = (margin, pol loss H, pol loss V or None, dipole gain) at the step end, or None
        out of view (every sample then fails)."""
        w = self.i_w
        g = self.ctx.tm.v
        wx, wy, wz = g[w], g[w + 1], g[w + 2]
        on_air = got = 0.0
        cur = m0
        while cur < m1 - 1e-12:
            if self.pk is None:
                if not sending:
                    break
                if self.pk_gap > cur:
                    cur = min(self.pk_gap, m1)
                    continue
                nf = self.queue.next_fragment()
                if nf is None:
                    break
                it, i = nf
                retry = i in it[4]["lost"]
                nbytes = round(self.queue.frag_kb(it, i) * 1000.0)
                air = lora.packet_airtime(self.sf, self.bw, self.cr, nbytes, self.ldro)
                self.pk = [it, i, cur, cur + air, cur + 0.5 * min(self.sdt, air), math.inf, math.inf, self.sf, retry]
            pk = self.pk
            end = min(pk[3], m1)
            on_air += end - cur
            while pk[4] <= end + 1e-12:
                self._sample(pk, m1 - pk[4], m_ref, qw, qx, qy, qz, wx, wy, wz)
                pk[4] += self.sdt
            if pk[3] <= m1 + 1e-12:
                got += self._finish(pk)
                self.pk = None
                air = pk[3] - pk[2]
                self.pk_gap = pk[3] + air * (1.0 - self.tx_duty) / max(self.tx_duty, 1e-6)
                cur = pk[3]
            else:
                cur = m1
        return on_air, got

    def _sample(self, pk, back, m_ref, qw, qx, qy, qz, wx, wy, wz):
        """Margin at one sample ``back`` seconds before the step end (attitude propagated
        back on the body rate); keeps the worst per branch."""
        if m_ref is None:
            pk[5] = pk[6] = -math.inf
            return
        margin, lh0, lv0, g0 = m_ref
        wn = math.sqrt(wx * wx + wy * wy + wz * wz)
        a = wn * back
        if a > 1e-9:
            h = 0.5 * a
            k = -math.sin(h) / wn
            dw, dx, dy, dz = math.cos(h), k * wx, k * wy, k * wz        # q(t - back) = q(t) (x) dq
            qw, qx, qy, qz = (qw * dw - qx * dx - qy * dy - qz * dz, qw * dx + qx * dw + qy * dz - qz * dy,
                              qw * dy - qx * dz + qy * dw + qz * dx, qw * dz + qx * dy - qy * dx + qz * dw)
        _, g_k, psi_k = self._gain_psi(*self._dipole_enu(qw, qx, qy, qz))
        lh, lv, _ = self._pol(psi_k)
        base = margin + (g_k - g0) + (self.snr_req[self.sf] - self.snr_req[pk[7]])
        mh = base - (lh - min(lh0, lv0) if lv0 is not None else lh - lh0)
        pk[5] = min(pk[5], mh)
        if lv is not None:
            pk[6] = min(pk[6], base - (lv - min(lh0, lv0)))

    def _abort_packet(self):
        """Radio off / packet model switched off mid-packet: the fragment goes back for a re-send."""
        pk = getattr(self, "pk", None)
        if pk is not None:
            self.queue.result(pk[0], pk[1], False)
            self.pk = None

    def _finish(self, pk) -> float:
        it, i, retry = pk[0], pk[1], pk[8]
        if pk[5] == math.inf:            # no sample fell inside: cannot happen with the midpoint rule
            pk[5] = pk[6] = -math.inf
        per_h = lora.per_from_margin(pk[5], self.per_w)
        ok = self.rng.random() >= per_h
        worst = pk[5]
        if pk[6] != math.inf:            # dual_linear: two receivers, either may decode
            per_v = lora.per_from_margin(pk[6], self.per_w)
            ok = self.rng.random() >= per_v or ok
            worst = max(pk[5], pk[6])
        self.pk_last_m = worst
        self.pk_sent += 1
        self.ps_sent += 1
        if retry:
            self.pk_retry += 1
            self.ps_retry += 1
        if ok:
            self._burst_end()
        else:
            self.pk_lost += 1
            self.ps_lost += 1
            self.burst += 1
            self.burst_worst = min(self.burst_worst, worst)
        return self.queue.result(it, i, ok)

    def _burst_end(self):
        if self.burst >= self.burst_n:
            wm = self.burst_worst
            self.ctx.events.log("comms", f"Drop burst: {self.burst} packets lost in a row (worst margin "
                                f"{wm:.1f} dB, polarization loss {self.ctx.tm.v[self.o_pol]:.1f} dB, "
                                f"dipole {self.ctx.tm.v[self.o_gdip]:.1f} dBi)", source=self.name, level="warn",
                                data={"lost": self.burst, "worst_margin": wm if math.isfinite(wm) else None})
        self.burst, self.burst_worst = 0, math.inf

    def _pass_dict(self) -> dict:
        per = self.ps_lost / self.ps_sent if self.ps_sent else 0.0
        thr = self.ps_down * 8000.0 / self.ps_up if self.ps_up > 0 else 0.0
        return {"duration": self.ps_t, "link_up": self.ps_up, "capacity_kB": self.ps_kb,
             "downlinked_kB": self.ps_down, "best_margin": self.ps_best,
             "fast_sf_time": self.ps_fast, "max_el": self.ps_maxel, "worst_fade": self.ps_fade,
             "worst_dipole_loss": self.ps_dip, "worst_pol_loss": self.ps_pol,
             "max_point_err": self.ps_maxerr, "aos": self.ps_t0,
             "packets_sent": self.ps_sent, "packets_lost": self.ps_lost, "packets_retried": self.ps_retry,
             "per": per, "throughput": thr, "max_faraday": self.ps_far}

    def _pass_summary(self):
        d = self._pass_dict()
        per, thr = d["per"], d["throughput"]
        self.last_pass = d
        self.pass_n += 1                     # phase 12: keep the pass for the PASS report
        self.pass_log.append({"n": self.pass_n, "aos_met": self.ps_rows[0][0] if self.ps_rows else None,
                              "summary": dict(d), "rows": self.ps_rows})
        del self.pass_log[:-PASS_KEEP]
        fr = self.ps_fast / self.ps_up if self.ps_up > 0 else 0.0
        pk = (f"; packets {self.ps_sent} sent, {self.ps_lost} lost ({per * 100:.0f} %), {self.ps_retry} re-sent, "
              f"{thr:.0f} bit/s effective" if self.pk_on else "")
        self.ctx.events.log(
            "comms",
            f"Pass summary: max el {math.degrees(self.ps_maxel):.0f} deg, link up {self.ps_up:.0f}/{self.ps_t:.0f} s, "
            f"{self.ps_kb:.0f} kB capacity, {self.ps_down:.0f} kB sent, best margin {self.ps_best:.1f} dB, "
            f"SF{self.sf_fast} {fr * 100:.0f} % of link time, worst fade {self.ps_fade:.1f} dB" + pk,
            source=self.name, data=d)


PASS_KEEP = 30
PASS_COLS = ("met", "el", "margin", "ul_margin", "sf", "snr", "pol_angle", "pol_geom", "faraday", "pol_loss", "branch",
             "pk_sent", "pk_lost", "pk_retried", "per_model", "throughput", "point_loss", "dipole_gain", "atm", "scint", "link_up")
PASS_UNITS = ("s", "deg", "dB", "dB", "-", "dB", "deg", "deg", "deg", "dB", "-", "-", "-", "-", "%", "bit/s", "dB", "dBi",
              "dB", "dB", "-")


def atm_slant(el: float, h: float, r: float) -> float:
    """Phase 12: path length through a spherical layer of equivalent height ``h`` at
    elevation ``el`` (rad), relative to the zenith path (1 at zenith, ~sqrt(2 r / h) at 0)."""
    se = math.sin(el)
    return (math.sqrt((r + h) ** 2 - (r * math.cos(el)) ** 2) - r * se) / h
