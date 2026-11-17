"""ADCS: sensors, mode logic, controllers and magnetorquers (1 Hz by default).

Each control period (``dt``, the module rate):
1. Sample sensors from truth (magnetometer, gyro, 3 coarse sun photodiodes).
   The magnetometer is sampled at the end of the period, when the torquers
   are off (they run only for the first ``adcs.mtq_on_frac`` of the period).
2. Controller for the active mode -> commanded torque tau. Hold family
   (level_hold, prograde, retrograde): PD on the attitude error vs the LVLH-fixed
   target, rate error relative to the rotating target frame. manual: fixed
   per-axis dipoles from ``adcs.manual_*``, nothing else.
3. Magnetorquer allocation m = B x tau / |B|^2 (measured B), scaled down
   uniformly so no axis exceeds ``adcs.mtq_dipole``.  B-dot commands m directly.
4. Publish m, the on-window end (read by the attitude module), power.

Attitude determination is NOT modelled: the pointing controllers use the
true attitude rotated by a random knowledge error (``adcs.att_knowledge_err``,
re-drawn every period) and the gyro (bias + noise) for rates.
"""
from __future__ import annotations

import math

from ..core.module import SimModule
from ..physics.attmath import (AXES, HOLD_MODES, MODES, M_DETUMBLE, M_MANUAL, M_OFF, Pointing, angle,
                               cross, dcm_to_q, dot, mtxv, q_angle, q_axis_angle, q_to_dcm, qconj, qmul)

MANUAL = {"negative": -1.0, "off": 0.0, "positive": 1.0}


class AdcsModule(SimModule):
    name = "adcs"
    rate = 1.0
    order = 35
    params_used = ("adcs.*", "att.model", "att.res_dipole", "sc.inertia_stowed", "sc.inertia_deployed", "sc.deployed")

    def declare(self, tm):
        E, G = "adcs", "adcs"
        L3 = ["x", "y", "z"]
        self.o_mode = tm.add("adcs.mode", unit="-", desc="Active ADCS mode", group=G, entity=E,
                             kind="enum", enum=MODES, truth_only=False)
        self.o_m = tm.add("adcs.mtq_dipole", unit="A*m^2", size=3, desc="Commanded magnetorquer dipole",
                          group=G, entity=E, labels=L3, truth_only=False)
        self.o_on = tm.add("adcs.mtq_on_until", unit="s", desc="End of the current torquer on-window (s J2000)",
                           group="internal", entity=E, truth_only=False)
        # Cross-module contract (docs/PHASE2_BRIEF.md): consumed by eps / thermal.
        self.o_pdem = tm.add("adcs.p_demand", unit="mW", desc="ADCS electrical demand at the load: sensors + magnetorquers",
                             group=G, entity=E, truth_only=False)
        self.o_mag = tm.add("adcs.mag_b", unit="uT", size=3, desc="Magnetometer reading, body (measured)", group=G, entity=E, labels=L3, truth_only=False)
        self.o_gyro = tm.add("adcs.gyro_b", unit="deg/s", size=3, desc="Gyro reading, body (measured)", group=G, entity=E, labels=L3, truth_only=False)
        self.o_css = tm.add("adcs.css", unit="%", size=3, desc="Coarse sun sensor photodiodes, fraction of full scale (measured)", group=G, entity=E, labels=["d1", "d2", "d3"], truth_only=False)
        self.o_sun = tm.add("adcs.sun_b", unit="-", size=3, desc="Sun vector estimate from CSS, body (measured; 0 when invalid)", group=G, entity=E, labels=L3, truth_only=False)
        self.o_sunok = tm.add("adcs.sun_valid", unit="-", desc="CSS sun vector valid", group=G, entity=E, kind="bool", truth_only=False)
        self.o_tau = tm.add("adcs.tau_cmd", unit="uN*m", size=3, desc="Torque requested by the controller, body", group=G, entity=E, labels=L3, truth_only=False)
        self.o_perr = tm.add("adcs.point_err", unit="deg", desc="Pointing error of the mode's primary axis (truth; 0 in off/detumble; spin: angle of w from the spin axis)", group=G, entity=E)
        self.o_aerr = tm.add("adcs.att_err", unit="deg", desc="Full 3-axis attitude error vs mode target (truth)", group=G, entity=E)
        self.o_rate = tm.add("adcs.rate", unit="deg/s", desc="Body rate magnitude from gyro (measured)", group=G, entity=E, truth_only=False)
        # geometry channels (truth, every mode)
        self.o_xh = tm.add("adcs.x_horizon_angle", unit="deg", desc="Antenna axis X tilt from the local horizontal (0 = antenna level with the ground)", group=G, entity=E)
        self.o_xn = tm.add("adcs.x_normal_angle", unit="deg", desc="Antenna axis X angle from the orbit normal (either direction; 0 = X across the track)", group=G, entity=E)
        self.o_cn = tm.add("adcs.cam_off_nadir", unit="deg", desc="Camera axis Z+ angle from straight down (horizon is at ~67.5 deg from 525 km)", group=G, entity=E)
        self.o_cs = tm.add("adcs.cam_sun_angle", unit="deg", desc="Camera axis Z+ angle from the Sun direction (small = Sun in view)", group=G, entity=E)
        self.o_auth = tm.add("adcs.auth", unit="%", size=3, desc="Torque authority about body X, Y, Z with the current field (fraction of the maximum; 0 = axis along the field)", group=G, entity=E, labels=L3, truth_only=False)
        self.o_rerr = tm.add("adcs.rate_err", unit="deg/s", size=3, desc="Commanded minus actual body rate (manual rate: vs manual_rate_*; hold modes: vs the rotating target)", group=G, entity=E, labels=L3, truth_only=False)
        self.o_eax = tm.add("adcs.att_err_axis", unit="deg", size=3, desc="Hold modes: attitude error about each body axis (rotation vector; 0 in other modes)", group=G, entity=E, labels=L3, truth_only=False)
        self.o_tach = tm.add("adcs.tau_ach", unit="uN*m", size=3, desc="Torque the commanded dipole actually gives with the measured field (m x B, while the torquers are on), body", group=G, entity=E, labels=L3, truth_only=False)
        self.o_stage = tm.add("adcs.stage", unit="-", desc="Hold modes: controller stage. classic: damp / slew X / slew pitch / hold. field_aware: damp, drive (correcting the part of the error the field allows), wait field (the needed rotation axis is inside the deadzone cone: coasting until the field turns), hold (inside the deadband)", group=G, entity=E, kind="enum", enum=["-", "damp", "slew X", "hold", "slew pitch", "drive", "wait field", "manoeuvre"], truth_only=False)
        # deadzone (phase 9): where the magnetic field leaves no torque
        self.o_efa = tm.add("adcs.err_field_angle", unit="deg", desc="Angle between the rotation the hold modes need (attitude error axis) and the magnetic field; below adcs.deadzone_cone that rotation cannot be produced now", group=G, entity=E, truth_only=False)
        self.o_cfr = tm.add("adcs.ctrl_frac", unit="%", desc="Share of the needed correction the field allows right now (100 = needed rotation axis across the field, 0 = along it)", group=G, entity=E, truth_only=False)
        self.o_wpar = tm.add("adcs.rate_along_b", unit="deg/s", desc="Body rotation rate about the field line (relative to the target in hold modes): the part no torque can remove until the field turns", group=G, entity=E, truth_only=False)
        self.o_indz = tm.add("adcs.in_deadzone", unit="-", desc="The needed rotation axis is inside the deadzone cone around the field", group=G, entity=E, kind="bool", truth_only=False)
        self.o_pe = tm.add("adcs.pitch_err", unit="deg", desc="Hold modes: camera Z+ angle from nadir minus its target (pitch error; a turn about the vertical does not change it)", group=G, entity=E)
        self.o_ze = tm.add("adcs.cam_axis_err", unit="deg", desc="Hold modes: angle between the camera axis Z+ and its target (pitch + out-of-plane)", group=G, entity=E)
        self.o_done = tm.add("adcs.detumbled", unit="-", desc="Detumble completed since the last detumble start", group=G, entity=E, kind="bool", truth_only=False)

    def configure(self):
        p = self.p
        self.m_max = p("adcs.mtq_dipole")
        self.p_mtq = p("adcs.mtq_power")
        self.p_sens = p("adcs.p_sensors")
        self.on_frac = p("adcs.mtq_on_frac")
        I = p("sc.inertia_deployed") if p("sc.deployed") else p("sc.inertia_stowed")
        Im = (I[0] + I[4] + I[8]) / 3.0
        self.k_bdot = Im / p("adcs.bdot_tau")
        wn = 2.0 * math.pi / p("adcs.hold_period")
        self.kp = Im * wn * wn
        self.kd = 2.0 * p("adcs.hold_zeta") * Im * wn
        self.rate_slow, self.rate_fast = p("adcs.rate_slow"), p("adcs.rate_fast")
        self.cone = p("adcs.capture_cone")
        self.damp_rate = p("adcs.damp_rate")
        self.slew_rate, self.slew_band = p("adcs.slew_rate"), p("adcs.slew_band")
        wl = 2.0 * math.pi / p("adcs.level_period")
        self.kp_l = Im * wl * wl
        self.kd_l = 2.0 * p("adcs.level_zeta") * Im * wl
        self.det_rate = p("adcs.detumble_rate")
        self.det_hold = p("adcs.detumble_hold")
        self.det_next = p("adcs.detumble_next")
        self.sig_mag = p("adcs.mag_noise")
        self.sig_gyro = p("adcs.gyro_noise")
        self.sig_bias = p("adcs.gyro_bias")
        self.sig_css = p("adcs.css_noise")
        self.css_min = p("adcs.css_min")
        self.sig_att = p("adcs.att_knowledge_err")
        self.ideal = p("att.model") == "ideal"
        self.pt = Pointing.from_params(p)
        f = p("adcs.res_dipole_comp")
        # torquers are on only mtq_on_frac of the time: scale so the time average cancels f
        self.m_ff = tuple(-f * x / self.on_frac for x in p("att.res_dipole"))
        self.man_drive = p("adcs.manual_drive")
        self.man_kind = p("adcs.manual_kind")
        self.man_tau = tuple(MANUAL[p(f"adcs.manual_{a}")] for a in "xyz")
        self.man_rate = tuple(p(f"adcs.manual_rate_{a}") for a in "xyz")
        self.auth_strong, self.auth_soft = p("adcs.auth_strong"), p("adcs.auth_soft")
        self.deadband = p("adcs.deadband")
        self.controller = p("adcs.controller")
        self.dz_cone = p("adcs.deadzone_cone")
        self.fa_rate, self.fa_gain, self.fa_band = p("adcs.fa_rate"), p("adcs.fa_gain"), p("adcs.fa_band")
        self.fa_auth, self.fa_db = p("adcs.fa_auth"), p("adcs.fa_att_deadband")
        self.fa_bleed = p("adcs.fa_bleed")
        self.sas_tau, self.sas_db = p("adcs.sas_tau"), p("adcs.sas_deadband")
        self.hold_gain = p("adcs.hold_gain")
        self.fa_ratio = p("adcs.fa_plan_ratio")
        self.fa_wdb = p("adcs.fa_rate_deadband")
        self.I = tuple(I)
        axes = [s.strip().upper() for s in str(p("adcs.css_axes")).split(",")]
        if len(axes) == 3 and all(a in AXES for a in axes):
            self.css_n = [AXES[a] for a in axes]
        elif not hasattr(self, "css_n"):
            self.css_n = [AXES["+X"], AXES["+Y"], AXES["+Z"]]
        cmd = MODES.index(p("adcs.mode"))
        if getattr(self, "mode_cmd", None) is not None and cmd != self.mode_cmd and hasattr(self, "mode"):
            self._set_mode(cmd, "commanded")
        self.mode_cmd = cmd

    def reset(self):
        tm = self.ctx.tm
        g = tm.offset
        self.i_bb, self.i_w, self.i_q = g("att.b_b"), g("att.w_b"), g("att.q_bi")
        self.i_sunb, self.i_frac = g("att.sun_b"), g("env.sun_fraction")
        self.i_r, self.i_v, self.i_ts = g("orbit.r_eci"), g("orbit.v_eci"), g("orbit.t_state")
        self.i_sun = g("env.sun_eci")
        self.i_beci = g("env.b_eci")
        b = self.rng.normal(size=3) * self.sig_bias
        self.bias = (float(b[0]), float(b[1]), float(b[2]))
        self.mode = self.mode_cmd
        self._enter(self.mode)
        v = tm.v
        v[self.o_mode] = self.mode
        v[self.o_perr] = v[self.o_aerr] = 0.0

    def _enter(self, mode):
        self.mode = mode
        self.t_mode = self.ctx.clock.t
        self.b_prev = None
        self.t_low = None
        self.done = False

    def _set_mode(self, mode, why):
        if mode == self.mode:
            return
        old = MODES[self.mode]
        self._enter(mode)
        self.ctx.tm.v[self.o_mode] = mode
        self.ctx.events.log("adcs", f"ADCS mode {old} -> {MODES[mode]} ({why})", source=self.name,
                            data={"mode": MODES[mode], "from": old})

    def _command_mode(self, name, why):
        """Automatic mode change that also updates the ``adcs.mode`` parameter (so the
        commanded and the active mode never differ)."""
        P = self.ctx.params
        P.set("adcs.mode", name, notify=False)
        self.ctx.events.log("param", f"adcs.mode -> {name} ({why})", source=self.name)
        for mod in self.ctx.sim.modules:
            if mod.uses("adcs.mode"):
                mod.configure()

    # ------------------------------------------------------------------
    def step(self, t, dt):
        v = self.ctx.tm.v
        g = v.item
        rng = self.rng
        t1 = t + dt
        mode = self.mode
        # ---- sensors (truth sampled now, torquers off) ----
        ib, iw = self.i_bb, self.i_w
        n = rng.normal(size=9)
        sm, sg = self.sig_mag, self.sig_gyro
        mag = (g(ib) + sm * n[0], g(ib + 1) + sm * n[1], g(ib + 2) + sm * n[2])
        wt = (g(iw), g(iw + 1), g(iw + 2))
        bi = self.bias
        gyro = (wt[0] + bi[0] + sg * n[3], wt[1] + bi[1] + sg * n[4], wt[2] + bi[2] + sg * n[5])
        frac = g(self.i_frac)
        s = self.i_sunb
        sb = (g(s), g(s + 1), g(s + 2))
        css = [max(0.0, frac * dot(nn, sb) + self.sig_css * n[6 + k]) for k, nn in enumerate(self.css_n)]
        ex = sum(css[k] * self.css_n[k][0] for k in range(3))
        ey = sum(css[k] * self.css_n[k][1] for k in range(3))
        ez = sum(css[k] * self.css_n[k][2] for k in range(3))
        en = math.sqrt(ex * ex + ey * ey + ez * ez)
        sun_ok = frac > 0.5 and sum(css) >= self.css_min and en > 0
        rate_meas = math.sqrt(gyro[0] ** 2 + gyro[1] ** 2 + gyro[2] ** 2)

        # ---- controller ----
        tau = (0.0, 0.0, 0.0)
        m = (0.0, 0.0, 0.0)
        perr = aerr = 0.0
        self.stage = 0
        rerr = (0.0, 0.0, 0.0)          # commanded minus actual body rate
        eax = (0.0, 0.0, 0.0)           # attitude error about each body axis
        q_true = (g(self.i_q), g(self.i_q + 1), g(self.i_q + 2), g(self.i_q + 3))
        b2 = dot(mag, mag)
        ok = not self.ideal and b2 > 1e-18
        if mode == M_DETUMBLE:
            if ok and self.controller == "field_aware":
                bd = self._bdot_inertial(q_to_dcm(self._estimate(q_true)))
                m, tau = self._field_aware((0.0, 0.0, 0.0), gyro, mag, b2, ok, bd)
                rerr = (-gyro[0], -gyro[1], -gyro[2])
            elif ok:
                m = self._damp(gyro, mag, b2)
            if rate_meas < self.det_rate:
                if self.t_low is None:
                    self.t_low = t1
                if not self.done and t1 - self.t_low >= self.det_hold:
                    self.done = True
                    self.ctx.events.log("adcs", f"Detumble complete after {t1 - self.t_mode:.0f} s "
                                        f"(|w| = {math.degrees(rate_meas):.3f} deg/s)", source=self.name,
                                        data={"duration": t1 - self.t_mode, "rate": rate_meas})
                    if self.det_next != "stay":
                        self._command_mode(self.det_next, "detumble complete")
                        self.done = True
            else:
                self.t_low = None
        elif mode == M_MANUAL:
            if self.man_kind == "rate":
                wc = self.man_rate
                rerr = (wc[0] - gyro[0], wc[1] - gyro[1], wc[2] - gyro[2])
                if b2 > 1e-18:
                    m, tau = self._sas(rerr, mag, b2, self.man_drive)
            else:
                tau = self.man_tau
                if b2 > 1e-18 and dot(tau, tau) > 0:
                    m = self._full(cross(mag, tau), self.man_drive)
        elif mode in HOLD_MODES:
            r, vel = self._rv(t1)
            tgt = self.pt.target_dcm(mode, r, vel)
            q_t = dcm_to_q(tgt)
            q_est = self._estimate(q_true)
            R_est = q_to_dcm(q_est)
            # rate error relative to the rotating target frame (orbit-rate feed-forward)
            w_t = mtxv(R_est, self.pt.target_rate_eci(mode, r, vel))
            werr = (gyro[0] - w_t[0], gyro[1] - w_t[1], gyro[2] - w_t[2])
            rerr = (-werr[0], -werr[1], -werr[2])
            qe = qmul(qconj(q_t), q_est)
            sgn = 2.0 if qe[0] >= 0 else -2.0
            ang_est = q_angle(qe)
            vn = math.sqrt(qe[1] * qe[1] + qe[2] * qe[2] + qe[3] * qe[3])
            if vn > 1e-12:
                k = 0.5 * sgn * ang_est / vn
                eax = (k * qe[1], k * qe[2], k * qe[3])
            if self.controller == "field_aware":
                m, tau = self._field_aware(eax, werr, mag, b2, ok, self._bdot_inertial(R_est), R_est, tgt)
            else:
                # classic hold (phase 10): SAS-style short-term tracking. Commanded rate =
                # -hold_gain x attitude error (capped at slew_rate) plus the bleed term for spin
                # along the field; tracked with the same proportional law as manual SAS.
                # Above damp_rate it damps first (the rate command is zero).
                wn_ = math.sqrt(dot(werr, werr))
                if wn_ > self.damp_rate:
                    wd = (0.0, 0.0, 0.0)
                    self.stage = 1
                else:
                    en_ = math.sqrt(dot(eax, eax))
                    sp = min(self.slew_rate, self.hold_gain * en_)
                    k = -sp / en_ if en_ > 1e-9 else 0.0
                    wd = (k * eax[0], k * eax[1], k * eax[2])
                    self.stage = 3 if ang_est <= self.cone else 5
                if b2 > 1e-18 and self.fa_bleed > 0:
                    bn_ = math.sqrt(b2)
                    bh_ = (mag[0] / bn_, mag[1] / bn_, mag[2] / bn_)
                    bd = self._bdot_inertial(R_est)
                    bd = (bd[0] - dot(bd, bh_) * bh_[0], bd[1] - dot(bd, bh_) * bh_[1], bd[2] - dot(bd, bh_) * bh_[2])
                    bdn = math.sqrt(dot(bd, bd))
                    if bdn > 1e-9:
                        kb = -self.fa_bleed * dot(werr, bh_) / bdn
                        wd = (wd[0] + kb * bd[0], wd[1] + kb * bd[1], wd[2] + kb * bd[2])
                rerr = (wd[0] - werr[0], wd[1] - werr[1], wd[2] - werr[2])
                if ok:
                    m, tau = self._sas(rerr, mag, b2, 1.0)
            if self.ideal:
                tau = (0.0, 0.0, 0.0)
                m = (0.0, 0.0, 0.0)
            # truth errors
            R = q_to_dcm(q_true)
            zt = (tgt[2], tgt[5], tgt[8])
            perr = angle((R[2], R[5], R[8]), zt)
            aerr = q_angle(qmul(qconj(q_t), q_true))
        # residual-dipole compensation (in-orbit calibration), whenever the controller runs
        if mode in HOLD_MODES or mode == M_DETUMBLE:
            if not self.ideal:
                f = self.m_ff
                m = (m[0] + f[0], m[1] + f[1], m[2] + f[2])
        # ---- saturation (uniform scaling keeps the direction) ----
        mm = max(abs(m[0]), abs(m[1]), abs(m[2]))
        if mm > self.m_max and mode != M_MANUAL:
            k = self.m_max / mm
            m = (m[0] * k, m[1] * k, m[2] * k)
            mm = self.m_max
        duty = (abs(m[0]) + abs(m[1]) + abs(m[2])) / self.m_max if self.m_max > 0 else 0.0
        # ---- publish ----
        o = self.o_m
        v[o], v[o + 1], v[o + 2] = m
        v[self.o_on] = t1 - self.ctx.clock.dt + self.on_frac * dt   # attitude steps from t1 - tick
        v[self.o_pdem] = 0.0 if self.mode == M_OFF else self.p_sens + self.p_mtq * duty * self.on_frac
        o = self.o_mag
        v[o], v[o + 1], v[o + 2] = mag
        o = self.o_gyro
        v[o], v[o + 1], v[o + 2] = gyro
        o = self.o_css
        v[o], v[o + 1], v[o + 2] = css
        o = self.o_sun
        if sun_ok:
            v[o], v[o + 1], v[o + 2] = ex / en, ey / en, ez / en
        else:
            v[o] = v[o + 1] = v[o + 2] = 0.0
        v[self.o_sunok] = 1.0 if sun_ok else 0.0
        o = self.o_tau
        v[o], v[o + 1], v[o + 2] = tau
        v[self.o_perr] = perr
        v[self.o_stage] = self.stage
        o = self.o_rerr
        v[o], v[o + 1], v[o + 2] = rerr
        o = self.o_eax
        v[o], v[o + 1], v[o + 2] = eax
        o = self.o_auth
        if b2 > 1e-18:
            v[o], v[o + 1], v[o + 2] = (math.sqrt(max(0.0, 1.0 - mag[k] * mag[k] / b2)) for k in range(3))
        o = self.o_tach
        v[o], v[o + 1], v[o + 2] = cross(m, mag)
        # deadzone channels: needed rotation axis (attitude error in hold modes, rate error
        # otherwise) against the field direction
        efa, cfr, wpar = 0.5 * math.pi, 1.0, 0.0
        if b2 > 1e-18:
            bn = math.sqrt(b2)
            need = eax if dot(eax, eax) > 1e-12 else rerr
            nn = math.sqrt(dot(need, need))
            if nn > 1e-9:
                c = abs(dot(need, mag)) / (nn * bn)
                efa = math.acos(min(1.0, c))
                cfr = math.sqrt(max(0.0, 1.0 - c * c))
            wref = rerr if mode in HOLD_MODES else gyro
            wpar = abs(dot(wref, mag)) / bn
        v[self.o_efa] = efa
        v[self.o_cfr] = cfr
        v[self.o_wpar] = wpar
        v[self.o_indz] = 1.0 if (mode in HOLD_MODES and efa < self.dz_cone and dot(eax, eax) > self.fa_db ** 2) else 0.0
        v[self.o_ze] = perr
        v[self.o_aerr] = aerr
        v[self.o_rate] = rate_meas
        v[self.o_done] = 1.0 if self.done else 0.0
        self._geometry(v, q_true, t1)
        v[self.o_mode] = self.mode

    def _sas(self, rerr, mag, b2, drive):
        """Short-term rate tracking (SAS): torque = I * rerr / sas_tau, only the part across
        the field is produced; dipole saturated uniformly at drive x mtq_dipole. Errors below
        sas_deadband are ignored. The time constant sets how hard it pushes: each 1 s control
        step corrects about mtq_on_frac / sas_tau of the error, so it does not overshoot."""
        c = cross(rerr, mag)
        if math.sqrt(dot(c, c) / b2) <= self.sas_db:
            return (0.0, 0.0, 0.0), (0.0, 0.0, 0.0)
        I = self.I
        k = 1.0 / self.sas_tau
        tau = (k * (I[0] * rerr[0] + I[1] * rerr[1] + I[2] * rerr[2]),
               k * (I[3] * rerr[0] + I[4] * rerr[1] + I[5] * rerr[2]),
               k * (I[6] * rerr[0] + I[7] * rerr[1] + I[8] * rerr[2]))
        cm = cross(mag, tau)
        m = (cm[0] / b2, cm[1] / b2, cm[2] / b2)
        mx = max(abs(m[0]), abs(m[1]), abs(m[2]))
        lim = drive * self.m_max
        if mx > lim > 0.0:
            m = (m[0] * lim / mx, m[1] * lim / mx, m[2] * lim / mx)
        return m, tau

    def _bdot_inertial(self, R):
        """Rate of turn of the field direction in inertial space (from the onboard field
        model, i.e. env.b_eci), expressed in the body frame with attitude R. rad/s."""
        g = self.ctx.tm.v.item
        i = self.i_beci
        b = (g(i), g(i + 1), g(i + 2))
        t = self.ctx.clock.t
        prev, tp = getattr(self, "_beci_prev", None), getattr(self, "_beci_t", None)
        self._beci_prev, self._beci_t = b, t
        bn = math.sqrt(dot(b, b))
        if prev is None or bn <= 0 or t - tp <= 0 or t - tp > 30:
            return (0.0, 0.0, 0.0)
        pn = math.sqrt(dot(prev, prev))
        if pn <= 0:
            return (0.0, 0.0, 0.0)
        u = (b[0] / bn, b[1] / bn, b[2] / bn)
        up = (prev[0] / pn, prev[1] / pn, prev[2] / pn)
        dt = t - tp
        d = ((u[0] - up[0]) / dt, (u[1] - up[1]) / dt, (u[2] - up[2]) / dt)
        return mtxv(R, d)

    def _plan_uvu(self, R, tgt, bh):
        """Decompose the attitude error into three rotations about inertial axes that are
        all perpendicular to the field: about u by a, about v by b, about u by c (proper
        Euler u-v-u). The u/v pair is chosen (12 candidates, with hysteresis) for the least
        total turning. Returns (inertial axis, angle) of the first step still to do, or None
        when the remaining steps are all inside fa_att_deadband. Also returns the plan's total
        turning divided by the error angle (1 = a single rotation across the field)."""
        # Q (inertial) takes the estimated attitude onto the target: Q R = R_t
        Q = [[sum(tgt[3 * i + k] * R[3 * j + k] for k in range(3)) for j in range(3)] for i in range(3)]
        bi = (R[0] * bh[0] + R[1] * bh[1] + R[2] * bh[2], R[3] * bh[0] + R[4] * bh[1] + R[5] * bh[2],
              R[6] * bh[0] + R[7] * bh[1] + R[8] * bh[2])
        ref = (1.0, 0.0, 0.0) if abs(bi[0]) < 0.9 else (0.0, 1.0, 0.0)
        u0 = _unit(cross(bi, ref))
        v0 = cross(bi, u0)

        def solve(th):
            c, s = math.cos(th), math.sin(th)
            u = (c * u0[0] + s * v0[0], c * u0[1] + s * v0[1], c * u0[2] + s * v0[2])
            v = cross(bi, u)
            P = (u, v, bi)
            M = [[sum(P[r][i] * Q[i][j] * P[q][j] for i in range(3) for j in range(3)) for q in range(3)] for r in range(3)]
            b = math.acos(max(-1.0, min(1.0, M[0][0])))
            if abs(math.sin(b)) < 1e-6:
                a, g = math.atan2(M[2][1], M[1][1]), 0.0
            else:
                a, g = math.atan2(M[0][1], M[0][2]), math.atan2(M[1][0], -M[2][0])
            return abs(a) + abs(b) + abs(g), u, v, (a, b, g)

        best = min((solve(k * math.pi / 12.0) for k in range(12)), key=lambda x: x[0])
        prev = getattr(self, "_uvu_u", None)
        if prev is not None:
            pu = (prev[0] - dot(prev, bi) * bi[0], prev[1] - dot(prev, bi) * bi[1], prev[2] - dot(prev, bi) * bi[2])
            if dot(pu, pu) > 0.25:
                pu = _unit(pu)
                th = math.atan2(dot(pu, v0), dot(pu, u0))
                kept = solve(th)
                if kept[0] <= 1.25 * best[0]:
                    best = kept
        cost, u, v, (a, b, g) = best
        self._uvu_u = u
        err = max(math.acos(max(-1.0, min(1.0, 0.5 * (Q[0][0] + Q[1][1] + Q[2][2] - 1.0)))), 1e-6)
        if abs(b) <= self.fa_db:
            # middle rotation negligible: the two u rotations are one (only their sum matters;
            # replanning would otherwise re-split it and never finish)
            ab = math.atan2(math.sin(a + g), math.cos(a + g))
            return ((u, ab, cost / err) if abs(ab) > self.fa_db else None)
        for axis, ang in ((u, a), (v, b), (u, g)):
            if abs(ang) > self.fa_db:
                return axis, ang, cost / err
        return None

    def _field_aware(self, e, werr, mag, b2, ok, bdot=(0.0, 0.0, 0.0), R=None, tgt=None):
        """Field-aware control: torque only exists across the field, so
        * never command rotation about the field line;
        * bleed: angular momentum along the field cannot be changed by the torquers; it only
          drains as the field turns (bdot, inertial). Holding a cross-field rate of
          -fa_bleed * w_par along the field's turning direction drains it at fa_bleed x the
          field's turn rate. Plain strong damping instead locks the spin onto the field line;
        * attitude: no continuous correction of the cross-field error (that drags the error
          axis along with the field, the same lock for attitude). Instead a planned manoeuvre
          of up to three rotations about axes across the field (u, v, u) runs when its total
          turning is at most fa_plan_ratio x the error; otherwise wait for the field to turn
          away from the error axis.
        e: attitude error rotation vector (body; zero in detumble); werr: rate relative to the
        rotating target. Returns (m, tau)."""
        if b2 <= 1e-18:
            self.stage = 6
            return (0.0, 0.0, 0.0), (0.0, 0.0, 0.0)
        bn = math.sqrt(b2)
        bh = (mag[0] / bn, mag[1] / bn, mag[2] / bn)
        wp_ = dot(werr, bh)
        w_p = (werr[0] - wp_ * bh[0], werr[1] - wp_ * bh[1], werr[2] - wp_ * bh[2])
        e_all = math.sqrt(dot(e, e))
        wn = math.sqrt(dot(werr, werr))
        # bleed direction: the field's turning, made perpendicular to the field
        bd = (bdot[0] - dot(bdot, bh) * bh[0], bdot[1] - dot(bdot, bh) * bh[1], bdot[2] - dot(bdot, bh) * bh[2])
        bdn = math.sqrt(dot(bd, bd))
        wb = (0.0, 0.0, 0.0)
        if bdn > 1e-9:                      # no deadband: the bleed is proportional to w_par anyway
            k = -self.fa_bleed * wp_ / bdn
            wb = (k * bd[0], k * bd[1], k * bd[2])
        wa = (0.0, 0.0, 0.0)
        damp_lim = max(self.damp_rate, 1.5 * self.fa_rate)   # above any rate the controller itself commands
        plan = None
        budget = getattr(self, "_man_budget", 0.0)
        if budget > 0.0:
            budget -= wn * self.ctx.clock.dt * round(self.rate / self.ctx.clock.dt)   # turning done this period
        if wn <= damp_lim and R is not None and e_all > self.fa_db:
            plan = self._plan_uvu(R, tgt, bh)
            if plan is not None and budget <= 0.0:
                # start a manoeuvre only if cheap enough; once started it runs to the end
                # (or until 1.5x its planned turning is spent), since the cost ratio rises
                # as the easy part of the error is removed
                if plan[2] > self.fa_ratio:
                    plan = None
                else:
                    budget = 1.5 * plan[2] * e_all
        if plan is None:
            budget = 0.0
        self._man_budget = budget
        if wn > damp_lim:
            self.stage = 1                           # damping (with bleed), no attitude correction
        elif plan is not None:
            axis_i, ang, _ratio = plan
            ax = mtxv(R, axis_i)
            Ia = (self.I[0] + self.I[4] + self.I[8]) / 3.0
            acc = 0.5 * self.on_frac * self.m_max * bn / Ia          # half the available deceleration
            sp = math.copysign(min(self.fa_rate, math.sqrt(2.0 * acc * abs(ang)), self.fa_gain * abs(ang)), ang)
            wa = (sp * ax[0], sp * ax[1], sp * ax[2])
            self.stage = 7
        else:
            # waiting: the error lies mostly about the field line (or is inside the deadband)
            self.stage = 6 if e_all > self.fa_db else 3
        wd = (wa[0] + wb[0], wa[1] + wb[1], wa[2] + wb[2])
        wdn = math.sqrt(dot(wd, wd))
        if wdn > self.fa_rate:
            s = self.fa_rate / wdn
            wd = (wd[0] * s, wd[1] * s, wd[2] * s)
        dw = (w_p[0] - wd[0], w_p[1] - wd[1], w_p[2] - wd[2])
        tau = (-dw[0], -dw[1], -dw[2])
        dn = math.sqrt(dot(dw, dw))
        if not ok or dn <= self.fa_wdb:
            return (0.0, 0.0, 0.0), tau
        frac = self.fa_auth * min(1.0, dn / self.fa_band)
        return self._full(cross(mag, tau), frac), tau

    def _fast_frac(self, rate):
        """0 below rate_slow, 1 above rate_fast, linear between."""
        lo, hi = self.rate_slow, self.rate_fast
        return 0.0 if rate <= lo else (1.0 if rate >= hi else (rate - lo) / (hi - lo))

    def _damp(self, w, mag, b2):
        """Rate damping scheduled on the rate across the field (w x B): nothing below the
        deadband, a soft B-dot (capped at auth_soft) below rate_slow, strong (auth_strong,
        saturating) above rate_fast, linear taper between."""
        c = cross(w, mag)
        wp = math.sqrt(dot(c, c) / b2)
        if wp <= self.deadband:
            return (0.0, 0.0, 0.0)
        k = self.k_bdot / b2
        ms = (k * c[0], k * c[1], k * c[2])
        cap = self.auth_soft * self.m_max
        mx = max(abs(ms[0]), abs(ms[1]), abs(ms[2]))
        if mx > cap > 0.0:
            ms = tuple(x * cap / mx for x in ms)
        f = self._fast_frac(wp)
        if f <= 0.0:
            return ms
        mf = self._full(c, self.auth_strong)
        return tuple((1.0 - f) * a + f * b for a, b in zip(ms, mf))

    def _full(self, d, frac=1.0):
        """Dipole along d scaled so its largest axis is frac * mtq_dipole (bang-bang)."""
        mx = max(abs(d[0]), abs(d[1]), abs(d[2]))
        if mx <= 0.0:
            return (0.0, 0.0, 0.0)
        k = frac * self.m_max / mx
        return (d[0] * k, d[1] * k, d[2] * k)

    def _estimate(self, q_true):
        """Estimated attitude: truth rotated by a random knowledge error (no estimator modelled)."""
        if self.sig_att <= 0:
            return q_true
        e = self.rng.normal(size=3) * self.sig_att
        ang = math.sqrt(float((e * e).sum()))
        if ang <= 0:
            return q_true
        return qmul(q_true, q_axis_angle((e[0] / ang, e[1] / ang, e[2] / ang), ang))

    def _geometry(self, v, q, t):
        g = v.item
        R = q_to_dcm(q)
        r, vel = self._rv(t)
        rh = _unit(r)
        hh = _unit(cross(r, vel))
        X = (R[0], R[3], R[6])
        Z = (R[2], R[5], R[8])
        s = self.i_sun
        sun = (g(s), g(s + 1), g(s + 2))
        v[self.o_xh] = math.asin(min(1.0, abs(dot(X, rh))))
        v[self.o_xn] = math.acos(min(1.0, abs(dot(X, hh))))
        v[self.o_cn] = angle(Z, (-rh[0], -rh[1], -rh[2]))
        v[self.o_cs] = angle(Z, sun)
        th = self.pt.th.get(self.mode)
        v[self.o_pe] = v[self.o_cn] - abs(th) if th is not None else 0.0

    def _rv(self, t):
        g = self.ctx.tm.v.item
        age = t - g(self.i_ts)
        i, j = self.i_r, self.i_v
        vx, vy, vz = g(j), g(j + 1), g(j + 2)
        return (g(i) + vx * age, g(i + 1) + vy * age, g(i + 2) + vz * age), (vx, vy, vz)


def _rot_angle(n, a, b):
    """Signed rotation angle about unit axis n taking the projection of a onto that of b."""
    u = (a[0] - dot(a, n) * n[0], a[1] - dot(a, n) * n[1], a[2] - dot(a, n) * n[2])
    w = (b[0] - dot(b, n) * n[0], b[1] - dot(b, n) * n[1], b[2] - dot(b, n) * n[2])
    return math.atan2(dot(n, cross(u, w)), dot(u, w))


def _unit(a):
    n = math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
    return (a[0] / n, a[1] / n, a[2] / n)
