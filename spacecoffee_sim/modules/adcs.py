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

Attitude knowledge (``adcs.estimator``): ``truth_noise`` = the true attitude rotated by a
random knowledge error (``adcs.att_knowledge_err``, re-drawn every period) and the raw gyro
(bias + noise) for rates; ``estimator`` (phase 11 D) = a MEKF on attitude + gyro bias fed by
the magnetometer and the sun sensors (physics/estimator.py); the controllers then use its
attitude and the bias-corrected gyro.
"""
from __future__ import annotations

import math

import numpy as np

from ..core.module import SimModule
from ..physics.attmath import (AXES, AXIS_MODES, HOLD_MODES, MODES, M_CART, M_DETUMBLE, M_FIELD, M_LEVEL, M_MANUAL, M_OFF,
                               M_AUTO, M_SUNSPIN, Pointing, angle, from_columns,
                               cross, dcm_to_q, dot, mtxv, q_angle, q_axis_angle, q_to_dcm, qconj, qmul)
from ..physics.estimator import FieldKf, attitude_error  # batch 2b: gyro + magnetometer field fusion, flip check
from ..physics.attmath import dcm_to_q, triad  # batch 2b
from ..physics.estimator import (ST_GYRO, ST_INIT, ST_MAG, ST_SUN, ST_TRUTH, STATUS as EST_STATUS, Mekf,  # phase 11 D
                                 attitude_error, css_sun_vector, unit)

CSS_MAX = 12          # phase 12: most photodiodes adcs.css_axes may list (size of adcs.css)
MANUAL = {"negative": -1.0, "off": 0.0, "positive": 1.0}
# batch 2b: gyro presets: (noise density deg/s/sqrt(Hz), bias drift deg/s per K). ISM330IS: no
# density in the datasheet, a WE IMU of the same class gives 3.8 typ / 11 max mdps/sqrt(Hz) and
# +-0.015 dps/K (ASSUMED). ISM330DHCX: 5 mdps/sqrt(Hz), +-0.005 dps/K (datasheet).
GYRO_PRESETS = {"ISM330IS": (0.007, 0.015), "ISM330DHCX": (0.005, 0.005)}
FLIP_STEP = 2.0      # batch 2b: roll flip, largest X-target step as a share of auto_thrust_cone
ROLL_STEP = 0.75     # batch 2: auto thrust roll nudge, largest target step as a share of auto_thrust_cone
ROLL_GATE = 0.5      # batch 2: the roll is nudged only while +Z is within this share of auto_thrust_cone


class AdcsModule(SimModule):
    name = "adcs"
    rate = 1.0
    order = 35
    params_used = ("adcs.*", "env.mag.degree", "gs.lat", "gs.lon", "gs.rf.roll", "att.model", "att.res_dipole", "sc.inertia_stowed", "sc.inertia_deployed", "sc.deployed")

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
        self.o_rem = tm.add("adcs.mtq_rem", unit="A*m^2", size=3, desc="Magnetorquer core remanence left after the last firing and degauss (truth; adds to the residual dipole and biases the magnetometer)",
                            group=G, entity=E, labels=L3)
        self.o_pdem = tm.add("adcs.p_demand", unit="mW", desc="ADCS electrical demand at the load: sensors + magnetorquers",
                             group=G, entity=E, truth_only=False)
        self.o_mag = tm.add("adcs.mag_b", unit="uT", size=3, desc="Magnetometer reading, body (measured)", group=G, entity=E, labels=L3, truth_only=False)
        self.o_gyro = tm.add("adcs.gyro_b", unit="deg/s", size=3, desc="Gyro reading, body (measured)", group=G, entity=E, labels=L3, truth_only=False)
        self.o_css = tm.add("adcs.css", unit="%", size=CSS_MAX, desc=f"Coarse sun sensor photodiodes in adcs.css_axes order, fraction of full scale (measured); entries past the configured diodes read 0 (up to {CSS_MAX})", group=G, entity=E, labels=[f"d{k + 1}" for k in range(CSS_MAX)], truth_only=False)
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
        self.o_stage = tm.add("adcs.stage", unit="-", desc="Controller stage. classic: damp / hold (slew X / slew pitch: older stages). field_aware: damp, drive (correcting the part of the error the field allows), wait field (the needed rotation axis is inside the deadzone cone: coasting until the field turns), manoeuvre, hold (inside the deadband). soft: soft hold. recover: classic / field_aware handed the hold to the soft law after staying outside the capture cone for adcs.recover_time. field_point: point. cartwheel / sun_spin: spin-up (spin rate more than 20 % off), spin. spin escape (any mode): coasting with the torquers off until a spin along the field line has drifted off the field line (see adcs.spin_b_warn)", group=G, entity=E, kind="enum", enum=["-", "damp", "slew X", "hold", "slew pitch", "drive", "wait field", "manoeuvre", "soft hold", "recover", "point", "spin-up", "spin", "spin escape"], truth_only=False)
        # deadzone (phase 9): where the magnetic field leaves no torque
        self.o_efa = tm.add("adcs.err_field_angle", unit="deg", desc="Angle between the rotation the hold modes need (attitude error axis) and the magnetic field; below adcs.deadzone_cone that rotation cannot be produced now", group=G, entity=E, truth_only=False)
        self.o_cfr = tm.add("adcs.ctrl_frac", unit="%", desc="Share of the needed correction the field allows right now (100 = needed rotation axis across the field, 0 = along it)", group=G, entity=E, truth_only=False)
        self.o_wpar = tm.add("adcs.rate_along_b", unit="deg/s", desc="Body rotation rate about the field line (relative to the target in hold modes): the part no torque can remove until the field turns", group=G, entity=E, truth_only=False)
        self.o_indz = tm.add("adcs.in_deadzone", unit="-", desc="The needed rotation axis is inside the deadzone cone around the field", group=G, entity=E, kind="bool", truth_only=False)
        self.o_pe = tm.add("adcs.pitch_err", unit="deg", desc="Hold modes: camera Z+ angle from nadir minus its target (pitch error; a turn about the vertical does not change it)", group=G, entity=E)
        self.o_ze = tm.add("adcs.cam_axis_err", unit="deg", desc="Hold modes: angle between the camera axis Z+ and its target (pitch + out-of-plane)", group=G, entity=E)
        # phase 25: auto mode
        self.o_task = tm.add("adcs.auto_task", unit="-", desc="auto mode: current task. cruise = antenna level, camera tilted down with the horizon at the edge of the view, heading free; pass = antenna along the ground station Yagi's element (square to the line of sight), from auto_pass_lead before AOS to LOS; thrust = thrust axis +Z within auto_thrust_cone of prograde (auto_thrust on, sunlit, charge above auto_thrust_soc)", group=G, entity=E, kind="enum", enum=["-", "cruise", "pass", "thrust"], truth_only=False)
        self.o_qt = tm.add("adcs.q_target", unit="-", size=4, desc="Attitude the controller is steering to (auto mode; 0 otherwise), body->ECI", group="internal", entity=E, labels=["w", "x", "y", "z"], truth_only=False)
        self.o_spinb = tm.add("adcs.spin_along_b", unit="-", desc="Spinning about the magnetic field line (faster than adcs.spin_b_warn, little rotation across it, for adcs.spin_b_time): the torquers cannot stop this directly; it bleeds off only as the field turns", group=G, entity=E, kind="bool", truth_only=False)
        self.o_done = tm.add("adcs.detumbled", unit="-", desc="Detumble completed since the last detumble start", group=G, entity=E, kind="bool", truth_only=False)
        # phase 11 D: attitude estimator
        Ge = "estimator"
        self.o_qest = tm.add("adcs.q_est", unit="-", size=4, desc="Attitude the controllers use (estimator: MEKF estimate; truth_noise: truth + knowledge noise), body->ECI", group=Ge, entity=E, labels=["w", "x", "y", "z"], truth_only=False)
        self.o_eerr = tm.add("adcs.est_err", unit="deg", desc="Attitude knowledge error: angle between the attitude the controllers use and the truth", group=Ge, entity=E)
        self.o_esig = tm.add("adcs.est_sigma", unit="deg", desc="Estimator's own 1-sigma attitude uncertainty (largest axis)", group=Ge, entity=E, truth_only=False)
        self.o_best = tm.add("adcs.bias_est", unit="deg/s", size=3, desc="Estimated gyro bias, body", group=Ge, entity=E, labels=L3, truth_only=False)
        self.o_berr = tm.add("adcs.bias_err", unit="deg/s", desc="Gyro bias estimation error |estimated - true|", group=Ge, entity=E)
        self.o_mfrac = tm.add("adcs.mtq_torque_frac", unit="-", desc="Share of the torquer on-time that torques: the rest is the degauss after the firing", group=G, entity=E)
        self.o_loopd = tm.add("adcs.loop_dipole", unit="A*m^2", size=3, desc="Dipole of the current loops (solar arrays, battery leads, radio TX) (truth; adds to the residual dipole)", group=G, entity=E, labels=L3)
        self.o_loopb = tm.add("adcs.loop_field", unit="uT", size=3, desc="Field of the current loops at the magnetometer (truth; adds to its reading)", group=G, entity=E, labels=L3)
        self.o_flips = tm.add("adcs.roll_flips", unit="-", desc="Roll flips completed in auto thrusting (wings brought back up), since mission start", group=G, entity=E, truth_only=False)
        self.o_resets = tm.add("adcs.est_resets", unit="-", desc="Estimator flip corrections: restarts from the field + Sun (TRIAD) or re-opened attitude uncertainty, since mission start", group=Ge, entity=E, truth_only=False)
        self.o_bf = tm.add("adcs.b_fused", unit="uT", size=3, desc="Field used by the controllers and the estimator: magnetometer fused with the gyro (offset removed), or the raw reading", group=G, entity=E, labels=L3, truth_only=False)
        self.o_doff = tm.add("adcs.mag_offset_est", unit="uT", size=3, desc="Magnetometer offset (torquer remanence) as estimated by the field fusion", group=G, entity=E, labels=L3, truth_only=False)
        self.o_est = tm.add("adcs.est_status", unit="-", desc="Estimator status: sun-aided (field + Sun), mag+gyro, gyro-only (propagating, no field reading), init (no fix yet), truth_noise", group=Ge, entity=E, kind="enum", enum=EST_STATUS, truth_only=False)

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
        # batch 2: temperature drift of the gyro / magnetometer bias, torquer remanence
        self.gyro_tc, self.mag_tc = p("adcs.gyro_bias_tc"), p("adcs.mag_bias_tc")
        # batch 2b: gyro part preset (noise from density x sqrt(bandwidth)), ground calibration of
        # the drift (firmware subtracts a bench-measured curve; the residual is what is left)
        part = str(p("adcs.gyro_part"))
        if part in GYRO_PRESETS:
            nd, tc = GYRO_PRESETS[part]
            self.sig_gyro = math.radians(nd) * math.sqrt(p("adcs.gyro_bw"))
            self.gyro_tc = math.radians(tc)
        self.gyro_tc_true = self.gyro_tc
        self.gyro_cal = bool(p("adcs.gyro_tc_cal"))
        self.gyro_cal_res = p("adcs.gyro_tc_residual") if self.gyro_cal else 1.0
        # batch 2b: gyro + magnetometer field fusion, filter flip check
        self.mag_fusion = str(p("adcs.mag_fusion")) == "fused"
        self.fkf_turn, self.fkf_model = p("adcs.fkf_turn"), p("adcs.fkf_model_err")
        self.flip_on = bool(p("adcs.est_flip_check"))
        self.flip_ang, self.flip_time = p("adcs.est_flip_angle"), p("adcs.est_flip_time")
        self.rem_sys = p("adcs.mtq_rem_sys")
        # batch 2b: current loops: field at the magnetometer per amp, dipole per amp (= loop area)
        self.loop_k = (p("adcs.loop_k_solar"), p("adcs.loop_k_batt"), p("adcs.loop_k_radio"))
        self.loop_a = (p("adcs.loop_a_solar"), p("adcs.loop_a_batt"), p("adcs.loop_a_radio"))
        self.loops_on = any(self.loop_k) or any(self.loop_a)
        self.deg_steps, self.deg_step_t = int(p("adcs.degauss_steps")), p("adcs.degauss_step")
        self.sig_rem = p("adcs.mtq_remanence")
        d = p("adcs.mag_mtq_dist")
        self.k_rem = 2e-7 / (d * d * d) if d > 0 else 0.0      # on-axis dipole field, T per A m^2
        self.sig_css = p("adcs.css_noise")
        self.css_min = p("adcs.css_min")
        self.sig_att = p("adcs.att_knowledge_err")
        # phase 11 D: estimator settings; switching it on (re)starts the filter
        est_on = p("adcs.estimator") == "estimator"
        if est_on != getattr(self, "est_on", None):
            self.mekf = None
        self.est_on = est_on
        self.est_triad = bool(p("adcs.est_triad_init"))   # phase 12: the magnetometer is always used
        self.est_init = p("adcs.est_init_err")
        self.est_sig_m, self.est_sig_s = p("adcs.est_mag_sigma"), p("adcs.est_sun_sigma")
        self.est_walk, self.est_lit = p("adcs.est_bias_walk"), p("adcs.est_css_lit")
        if p("adcs.est_bias_auto"):      # batch 2b: let the bias estimate follow the drift left after calibration
            self.est_walk = max(self.est_walk, self.gyro_tc * self.gyro_cal_res * p("adcs.est_temp_rate") * math.sqrt(600.0))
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
        self.hold_cone = p("adcs.hold_cone")             # phase 26G
        self.dz_cone = p("adcs.deadzone_cone")
        self.fa_rate, self.fa_gain, self.fa_band = p("adcs.fa_rate"), p("adcs.fa_gain"), p("adcs.fa_band")
        self.fa_auth, self.fa_db = p("adcs.fa_auth"), p("adcs.fa_att_deadband")
        self.fa_bleed = p("adcs.fa_bleed")
        self.sas_tau, self.sas_db = p("adcs.sas_tau"), p("adcs.sas_deadband")
        self.hold_gain = p("adcs.hold_gain")
        self.fa_ratio = p("adcs.fa_plan_ratio")
        self.fa_wdb = p("adcs.fa_rate_deadband")
        # phase 25: soft hold (low-gain projection PD + integral), recovery, axis modes
        ws = 2.0 * math.pi / p("adcs.soft_period")
        self.kp_s = Im * ws * ws
        self.kd_s = 2.0 * p("adcs.soft_zeta") * Im * ws
        ti = p("adcs.soft_ti")
        self.ki_s = self.kp_s / ti if ti > 0 else 0.0
        self.i_max = p("adcs.soft_i_max")
        self.recover_time = p("adcs.recover_time")
        self.band = p("adcs.level_heading_band")
        self.spin_warn, self.spin_time = p("adcs.spin_b_warn"), p("adcs.spin_b_time")
        self.soft_ff = bool(p("adcs.soft_ff")) if "adcs.soft_ff" in self.ctx.params else False
        self.ax_gain, self.ax_tau = p("adcs.ax_gain"), p("adcs.ax_tau")
        self.lq = dict(h=p("adcs.lqr_step"), horizon=p("adcs.lqr_horizon"), replan=p("adcs.lqr_replan"),
                       att=p("adcs.lqr_att"), rate=p("adcs.lqr_rate"), dip=p("adcs.lqr_dipole"), ti=p("adcs.lqr_ti"),
                       obs_tau=p("adcs.lqr_obs_tau"))
        self.lqr_plan = None             # re-planned with the new weights
        self.au = dict(thrust=bool(p("adcs.auto_thrust")), lead=p("adcs.auto_pass_lead"), half=p("adcs.auto_view_half"),
                       upside=bool(p("adcs.auto_upside_ok")), c_cruise=p("adcs.auto_cruise_cone"), c_pass=p("adcs.auto_pass_cone"),
                       c_thrust=p("adcs.auto_thrust_cone"), thrust_roll=str(p("adcs.auto_thrust_roll")), flip_auth=p("adcs.flip_authority"), soc=p("adcs.auto_thrust_soc"), keep=p("adcs.auto_sun_keepout"),
                       dwell=p("adcs.auto_sun_dwell"), pass_cam=p("adcs.auto_pass_camera"),
                       pre=p("adcs.auto_pre_align"), gain=p("adcs.auto_gain"), gain_pass=p("adcs.auto_pass_gain"))
        from ..physics.ground import enu_matrix
        self.gs_enu = enu_matrix(p("gs.lat"), p("gs.lon"))
        self.gs_roll = p("gs.rf.roll")
        self.mag_deg = int(p("env.mag.degree")) if "env.mag.degree" in self.ctx.params else 8
        self.I = tuple(I)
        # phase 13: module rate = estimator rate; the control period stays the configured rate
        if not hasattr(self, "ctrl_period"):
            self.ctrl_period = self.rate
        self.rate = min(self.ctrl_period, 1.0 / max(p("adcs.est_rate"), 1e-3))
        # phase 12: any number (1..CSS_MAX) of photodiodes on any signed body axes
        axes = [s.strip().upper() for s in str(p("adcs.css_axes")).split(",") if s.strip()]
        if 1 <= len(axes) <= CSS_MAX and all(a in AXES for a in axes):
            self.css_n = [AXES[a] for a in axes]
        else:
            if hasattr(self, "css_n"):
                self.ctx.events.log("adcs", f"adcs.css_axes {p('adcs.css_axes')!r} not understood "
                                    f"(1-{CSS_MAX} of +X,-X,+Y,-Y,+Z,-Z); keeping the previous diodes",
                                    source=self.name, level="warn")
            else:
                self.css_n = [AXES["+X"], AXES["+Y"], AXES["+Z"]]
        # phase 12: magnetometer errors (hard-iron bias, scale factor, misalignment, resolution)
        self.mag_bias_fix = tuple(p("adcs.mag_bias"))
        self.mag_scale = tuple(1.0 + x for x in p("adcs.mag_scale"))
        self.mag_mis = p("adcs.mag_misalign")
        self.mag_res = p("adcs.mag_res")
        self.sig_mag_rb = p("adcs.mag_bias_rand")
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
        self.i_gaz, self.i_gel, self.i_gvis, self.i_naos = _opt(tm, "gs.az"), _opt(tm, "gs.el"), _opt(tm, "gs.in_view"), _opt(tm, "gs.next_aos_in")
        self.i_soc = _opt(tm, "eps.soc")
        # phase 11 C: fault channels (None when the faults module is not loaded)
        self.i_fmtq, self.i_fmag, self.i_fmagb = _opt(tm, "faults.mtq"), _opt(tm, "faults.mag"), _opt(tm, "faults.mag_bias")
        self.i_fgyro, self.i_fgyrob, self.i_fcss = _opt(tm, "faults.gyro"), _opt(tm, "faults.gyro_bias"), _opt(tm, "faults.css_dead")
        b = self.rng.normal(size=3) * self.sig_bias
        self.bias = (float(b[0]), float(b[1]), float(b[2]))
        # phase 12: magnetometer random bias and misalignment axis (own stream: the sensor noise is unchanged)
        r2 = np.random.default_rng([self.ctx.seed, 0x6D61])
        mb = r2.normal(size=3)
        self.mag_rb_unit = (float(mb[0]), float(mb[1]), float(mb[2]))
        ma = r2.normal(size=3)
        self.mag_mis_axis = _unit((float(ma[0]), float(ma[1]), float(ma[2])))
        # batch 2: bias temperature-drift directions and torquer remanence (own streams)
        r3 = np.random.default_rng([self.ctx.seed, 0x7463])
        self.gyro_tc_unit = _unit(tuple(float(x) for x in r3.normal(size=3)))
        self.mag_tc_unit = _unit(tuple(float(x) for x in r3.normal(size=3)))
        self.rng_rem = np.random.default_rng([self.ctx.seed, 0x726D])
        self.m_rem = (0.0, 0.0, 0.0)
        self.i_tobc = _opt(tm, "thermal.t.obc")
        self.bias_now = self.bias
        tm.v[self.o_rem:self.o_rem + 3] = 0.0
        self.fkf = None                  # batch 2b
        rl = np.random.default_rng([self.ctx.seed, 0x6C70])   # loop directions: fixed by the wiring, own stream
        self.loop_dir_k = [_unit(tuple(float(x) for x in rl.normal(size=3))) for _ in range(7)]   # 5 MPPTs, battery, radio
        self.loop_dir_a = [_unit(tuple(float(x) for x in rl.normal(size=3))) for _ in range(7)]
        self.i_vb, self.i_pnet, self.i_pcom = _opt(tm, "eps.v_batt"), _opt(tm, "eps.p_net"), _opt(tm, "comms.p_demand")
        self.i_mppt = [o for o in (_opt(tm, f"eps.mppt_{k}.p_out") for k in ("zm", "ym", "yp", "xp", "xm")) if o is not None]
        tm.v[self.o_loopd:self.o_loopd + 3] = 0.0
        self.flip_t = 0.0
        self.est_resets = 0
        tm.v[self.o_resets] = 0.0
        tm.v[self.o_flips] = 0.0
        tm.v[self.o_mfrac] = 1.0
        self.flip_active, self.flips_done = False, 0
        self.mekf = None                 # phase 11 D
        self.acc = 0.0                   # phase 13: control steps on whole control periods, as before
        self.est_status = ST_TRUTH
        self.mode = self.mode_cmd
        self._enter(self.mode)
        v = tm.v
        v[self.o_mode] = self.mode
        v[self.o_perr] = v[self.o_aerr] = 0.0

    def _enter(self, mode):
        self.mode = mode
        self.t_mode = self.ctx.clock.t
        self.z_int = (0.0, 0.0, 0.0)     # phase 25: soft hold integral (rad s)
        self.q_sgn = 1.0                 # phase 25: latched quaternion sign (no flipping near 180 deg)
        self.t_out = 0.0                 # phase 25: time outside the capture cone (recovery)
        self.recovering = False
        self.fp_sign = None              # phase 25: field_point sense, latched
        self.auto_task = 0               # phase 25: auto mode state
        self.sun_t = 0.0
        self.sun_off = 0.0
        self.p_prev = None
        self.up_branch = False
        self.hd_sign = 1.0
        self.thrust_sun_block = False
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
        """Phase 13: the module steps at the estimator rate (adcs.est_rate); the controller and
        everything else run once per control period (the configured adcs module rate, 1 s).
        In between, only the sensors are sampled and the estimator updated (estimator mode)."""
        self.acc += dt
        if self.acc + 1e-9 < self.ctrl_period:
            if (self.est_on or self.mag_fusion) and self.mode != M_OFF:
                v = self.ctx.tm.v
                mag, gyro, css, frac = self._sense(v.item)
                mag_ok = t + dt >= v[self.o_on] - 1e-9
                if self.mag_fusion:
                    mag = self._fuse(mag, gyro, dt, mag_ok)
                if self.est_on:
                    self._run_estimator(dt, mag, gyro, css, frac, mag_ok=mag_ok)
                    self._publish_estimate(v, tuple(v[self.i_q:self.i_q + 4]))
            return
        acc, self.acc = self.acc, 0.0
        self._control_step(t + dt - acc, acc, dt)

    def _sense(self, g):
        """Sensor readings from the truth now: magnetometer, gyro, photodiodes, sun fraction."""
        ib, iw = self.i_bb, self.i_w
        n = self.rng.normal(size=9)
        sm, sg = self.sig_mag, self.sig_gyro
        # batch 2: bias drift with the OBC board temperature (sensors sit there) and the field of
        # the torquer remanence at the magnetometer
        bi = self.bias
        ex = [sm * n[0], sm * n[1], sm * n[2]]
        if self.i_tobc is not None and (self.gyro_tc or self.mag_tc):
            dT = g(self.i_tobc) - 298.15
            gu, mu = self.gyro_tc_unit, self.mag_tc_unit
            kg, km = self.gyro_tc * self.gyro_cal_res * dT, self.mag_tc * dT
            bi = (bi[0] + gu[0] * kg, bi[1] + gu[1] * kg, bi[2] + gu[2] * kg)
            ex = [ex[k] + mu[k] * km for k in range(3)]
        if self.k_rem:
            r = self.m_rem
            ex = [ex[k] + self.k_rem * r[k] for k in range(3)]
        if self.loops_on and self.i_vb is not None:   # batch 2b: current loops
            ex = self._loops(g, ex)
        self.bias_now = bi
        mag = self._mag_errors((g(ib), g(ib + 1), g(ib + 2)), (ex[0], ex[1], ex[2]))
        wt = (g(iw), g(iw + 1), g(iw + 2))
        gyro = (wt[0] + bi[0] + sg * n[3], wt[1] + bi[1] + sg * n[4], wt[2] + bi[2] + sg * n[5])
        frac = g(self.i_frac)
        s = self.i_sunb
        sb = (g(s), g(s + 1), g(s + 2))
        css = [max(0.0, frac * dot(nn, sb) + self.sig_css * n[6 + k]) for k, nn in enumerate(self.css_n)]
        if self.i_fmag is not None:      # phase 11 C: sensor faults (dropout = reads zero, bias jump)
            mag, gyro, css = self._sensor_faults(g, mag, gyro, css)
        return mag, gyro, css, frac

    def _control_step(self, t, dt, dt_est):
        v = self.ctx.tm.v
        g = v.item
        t1 = t + dt
        mode = self.mode
        # ---- sensors (truth sampled now, torquers off) ----
        mag, gyro, css, frac = self._sense(g)
        mag_raw = mag
        if self.mag_fusion and mode != M_OFF:   # batch 2b: field from the gyro + magnetometer fusion
            mag = self._fuse(mag, gyro, dt_est, True)
        elif mode == M_OFF:
            self.fkf = None
        nd = len(css)
        ex = sum(css[k] * self.css_n[k][0] for k in range(nd))
        ey = sum(css[k] * self.css_n[k][1] for k in range(nd))
        ez = sum(css[k] * self.css_n[k][2] for k in range(nd))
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
        gyro_raw = gyro
        self._q_used = None
        if self.est_on and mode != M_OFF:   # phase 11 D: MEKF; the controllers use its attitude and corrected rates
            gyro = self._run_estimator(dt_est, mag, gyro, css, frac)
            rate_meas = math.sqrt(gyro[0] ** 2 + gyro[1] ** 2 + gyro[2] ** 2)
        elif self.est_on:
            self.mekf, self.est_status = None, ST_INIT     # ADCS unpowered: the filter restarts when on again
        b2 = dot(mag, mag)
        ok = not self.ideal and b2 > 1e-18
        escape = self._spin_guard(gyro, mag, b2, dt, mode)       # phase 25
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
            # phase 25: large-angle recovery. classic / field_aware hand the hold to the soft law
            # once the error has stayed outside the capture cone for recover_time, until it is
            # back inside half the cone.
            if self.controller in ("classic", "field_aware") and self.recover_time > 0:
                self.t_out = self.t_out + dt if ang_est > self.cone else 0.0
                if self.t_out > self.recover_time and not self.recovering:
                    self.recovering = True
                    self.z_int = (0.0, 0.0, 0.0)
                    self.ctx.events.log("adcs", f"Hold lost for {self.t_out / 60:.0f} min: soft recovery "
                                        f"(error {math.degrees(ang_est):.0f} deg)", source=self.name)
                elif self.recovering and ang_est < 0.5 * self.cone:
                    self.recovering = False
                    self.ctx.events.log("adcs", "Recovered: back inside half the capture cone", source=self.name)
            if self.controller == "cone":
                # phase 26G: the auto-mode law for the hold modes. One rotation is left free (the target
                # follows the satellite in it, so the torquers never fight the rotation the field takes away):
                # level_hold: the heading (rotation about the local vertical); antenna level and camera
                # pitch held. prograde / retrograde: the roll about Z; Z+ along / against the velocity.
                # Tolerance cone hold_cone (corrects only beyond half of it), gain ax_gain, the target's
                # turn fed forward, rate loop ax_tau, projected across the field.
                upv = _unit(r)
                if mode == M_LEVEL:
                    # heading from the antenna X (level in the target, so well defined even with the camera
                    # near nadir, as auto does); the camera only if X is near vertical
                    Xt_, Xb_ = (tgt[0], tgt[3], tgt[6]), (R_est[0], R_est[3], R_est[6])
                    th_ = (tuple(Xt_[k] - dot(Xt_, upv) * upv[k] for k in range(3)), tuple(Xb_[k] - dot(Xb_, upv) * upv[k] for k in range(3)))
                    if dot(th_[1], th_[1]) < 0.09:
                        Ct, Cb = (tgt[2], tgt[5], tgt[8]), (R_est[2], R_est[5], R_est[8])
                        th_ = (cross(upv, Ct), cross(upv, Cb))
                    psi = _rot_angle(upv, th_[0], th_[1])
                    cols = [_rot_vec(upv, psi, (tgt[j], tgt[3 + j], tgt[6 + j])) for j in range(3)]
                    tgt = from_columns(cols[0], cols[1], cols[2])
                else:
                    Zt_ = (tgt[2], tgt[5], tgt[8])
                    Xb_ = (R_est[0], R_est[3], R_est[6])
                    xr_ = tuple(Xb_[k] - dot(Xb_, Zt_) * Zt_[k] for k in range(3))
                    Xt_ = _unit(xr_) if dot(xr_, xr_) > 1e-6 else (tgt[0], tgt[3], tgt[6])
                    tgt = from_columns(Xt_, cross(Zt_, Xt_), Zt_)
                q_t = dcm_to_q(tgt)
                m, tau, rr_, es, ang_b = self._track(R_est, q_est, q_t, self.pt.target_rate_eci(mode, r, vel), self.hold_cone,
                                                     self.ax_gain, gyro, mag, b2, ok)
                eax, rerr = es, rr_
                self.stage = 3 if ang_b <= self.hold_cone else 2
            elif mode == M_LEVEL and self.band > 0 and self.controller == "classic":
                # phase 25: heading band. The target turns about the local vertical to follow the
                # satellite, up to +-level_heading_band from along-track: antenna level and camera
                # pitch are held, the heading floats (the rotation the field takes away over the poles)
                upv = _unit(r)
                Ct = (tgt[2], tgt[5], tgt[8])
                Cb = (R_est[2], R_est[5], R_est[8])
                th_ = (tuple(Ct[k] - dot(Ct, upv) * upv[k] for k in range(3)), tuple(Cb[k] - dot(Cb, upv) * upv[k] for k in range(3)))
                if dot(th_[0], th_[0]) < 1e-6 or dot(th_[1], th_[1]) < 1e-6:     # camera vertical: use X
                    Xt_, Xb_ = (tgt[0], tgt[3], tgt[6]), (R_est[0], R_est[3], R_est[6])
                    th_ = (cross(upv, Xt_), cross(upv, Xb_))
                psi = _rot_angle(upv, th_[0], th_[1])
                psi = max(-self.band, min(self.band, psi))
                cols = [_rot_vec(upv, psi, (tgt[j], tgt[3 + j], tgt[6 + j])) for j in range(3)]
                tgt = from_columns(cols[0], cols[1], cols[2])
                q_t = dcm_to_q(tgt)
                m, tau, rr_, es, ang_b = self._track(R_est, q_est, q_t, self.pt.target_rate_eci(mode, r, vel), self.cone,
                                                     self.ax_gain, gyro, mag, b2, ok)
                eax, rerr = es, rr_
                self.stage = 3 if ang_b <= self.cone else 2
            elif self.controller == "predictive":         # experimental: falls back to the soft law beyond 45 deg
                if ang_est > math.radians(45.0) and not self.recovering:
                    self.recovering = True
                    self.lqr_plan = None
                    self.ctx.events.log("adcs", f"Predictive hold: error {math.degrees(ang_est):.0f} deg, soft recovery", source=self.name)
                elif self.recovering and ang_est < 0.5 * self.cone:
                    self.recovering = False
            if self.controller == "cone":
                pass                                       # phase 26G: done above
            elif self.controller == "predictive" and not self.recovering:
                gc = gyro if self.est_on else (gyro[0] - self.bias[0], gyro[1] - self.bias[1], gyro[2] - self.bias[2])
                ws_ = (gc[0] - w_t[0], gc[1] - w_t[1], gc[2] - w_t[2])
                es = self._latched_error(qe)
                m, tau = self._predictive(mode, t1, r, vel, es, ws_, mag, b2, ok, dt, ang_est, R_est)
                eax = es
                rerr = (-ws_[0], -ws_[1], -ws_[2])
            elif self.controller == "soft" or self.recovering:
                gc = gyro if self.est_on else (gyro[0] - self.bias[0], gyro[1] - self.bias[1], gyro[2] - self.bias[2])
                ws_ = (gc[0] - w_t[0], gc[1] - w_t[1], gc[2] - w_t[2])
                es = self._latched_error(qe)
                m, tau = self._soft(es, ws_, mag, b2, ok, dt, ang_est, self._bdot_inertial(R_est))
                eax = es
                rerr = (-ws_[0], -ws_[1], -ws_[2])
                self.stage = 9 if self.recovering else 8
            elif self.controller == "field_aware":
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
        elif mode == M_AUTO:              # phase 25
            m, tau, rerr, perr, aerr, eax = self._auto(t1, q_true, gyro, mag, b2, ok, dt)
        elif mode in AXIS_MODES:          # phase 25: field_point, cartwheel, sun_spin
            m, tau, rerr, perr = self._axis_mode(mode, t1, q_true, gyro, mag, b2, ok)
            aerr = perr
        if escape:                       # phase 25: coasting out of a spin along the field line
            m, tau = (0.0, 0.0, 0.0), (0.0, 0.0, 0.0)
            self.stage = 13
        # residual-dipole compensation (in-orbit calibration), whenever the controller runs
        if mode in HOLD_MODES or mode in AXIS_MODES or mode == M_AUTO or mode == M_DETUMBLE:
            if not self.ideal:
                f = self.m_ff
                m = (m[0] + f[0], m[1] + f[1], m[2] + f[2])
        # ---- saturation (uniform scaling keeps the direction) ----
        mm = max(abs(m[0]), abs(m[1]), abs(m[2]))
        if mm > self.m_max and mode != M_MANUAL:
            k = self.m_max / mm
            m = (m[0] * k, m[1] * k, m[2] * k)
            mm = self.m_max
        if self.i_fmtq is not None and mode != M_OFF:   # phase 11 C: torquer faults (after saturation: what the coils do)
            m = self._mtq_faults(g, m)
        mc = m
        if (mode in HOLD_MODES or mode in AXIS_MODES or mode == M_AUTO or mode == M_DETUMBLE) and not self.ideal:
            f = self.m_ff                                    # controller part only: the observers estimate the
            mc = (m[0] - f[0], m[1] - f[1], m[2] - f[2])     # disturbance left after the dipole compensation
        cm_ = cross(mc, mag)                                 # phase 25: torque given this step (observers)
        self._tau_applied = (cm_[0] * self.on_frac, cm_[1] * self.on_frac, cm_[2] * self.on_frac)
        duty = (abs(m[0]) + abs(m[1]) + abs(m[2])) / self.m_max if self.m_max > 0 else 0.0
        # ---- publish ----
        o = self.o_m
        v[o], v[o + 1], v[o + 2] = m
        t_on = self.on_frac * dt                 # batch 2b: the degauss steps take part of the on-time
        v[self.o_mfrac] = max(0.0, t_on - self.deg_steps * self.deg_step_t) / t_on if (self.deg_steps > 0 and t_on > 0.0) else 1.0
        v[self.o_on] = t1 - self.ctx.clock.dt + self.on_frac * dt   # attitude steps from t1 - tick
        v[self.o_pdem] = 0.0 if self.mode == M_OFF else self.p_sens + self.p_mtq * duty * self.on_frac
        if (self.sig_rem > 0.0 or self.rem_sys > 0.0) and self.mode != M_OFF and self.on_frac > 0.0 and not self.ideal:
            # batch 2: each coil that fired keeps a remanence after its degauss until it fires again.
            # batch 2b: a systematic part with the sign of the degauss's last step (alternating
            # steps from the drive's polarity: last sign = drive sign x (-1)^steps) plus a random part
            n = self.rng_rem.normal(size=3)
            s_ = self.sig_rem * self.m_max
            r = self.m_rem
            par = -1.0 if self.deg_steps % 2 else 1.0
            self.m_rem = tuple(self.rem_sys * self.m_max * math.copysign(1.0, m[k]) * par + s_ * float(n[k]) if m[k] != 0.0 else r[k]
                               for k in range(3))
            v[self.o_rem:self.o_rem + 3] = self.m_rem
            if self.fkf is not None:
                for k in range(3):
                    if m[k] != 0.0:     # firmware knows which coil fired and the bench-measured remanence
                        self.fkf.fire(k, self.k_rem * self.rem_sys * self.m_max * math.copysign(1.0, m[k]) * par,
                                      max(self.k_rem * s_, 1e-9))
        o = self.o_mag
        v[o], v[o + 1], v[o + 2] = mag_raw
        o = self.o_bf
        v[o], v[o + 1], v[o + 2] = mag
        o = self.o_gyro
        v[o], v[o + 1], v[o + 2] = gyro_raw
        self._publish_estimate(v, q_true)   # phase 11 D
        o = self.o_css
        v[o:o + CSS_MAX] = 0.0
        v[o:o + len(css)] = css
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
        v[self.o_spinb] = 1.0 if getattr(self, "spin_on", False) else 0.0
        v[self.o_indz] = 1.0 if (mode in HOLD_MODES and efa < self.dz_cone and dot(eax, eax) > self.fa_db ** 2) else 0.0
        v[self.o_ze] = perr
        v[self.o_aerr] = aerr
        v[self.o_rate] = rate_meas
        v[self.o_done] = 1.0 if self.done else 0.0
        self._geometry(v, q_true, t1)
        v[self.o_mode] = self.mode
        if mode != M_AUTO:
            v[self.o_task] = 0.0
            v[self.o_qt:self.o_qt + 4] = 0.0

    def _run_estimator(self, dt, mag, gyro, css, frac, mag_ok=True):
        """Phase 11 D: one MEKF step (propagate on the gyro, correct with field + Sun). Returns
        the bias-corrected body rate."""
        g = self.ctx.tm.v.item
        f = self.mekf
        if f is None:                    # (re)start: wrong initial guess of est_init_err, random axis
            e = self.rng.normal(size=3)
            en = math.sqrt(float((e * e).sum()))
            qt = (g(self.i_q), g(self.i_q + 1), g(self.i_q + 2), g(self.i_q + 3))
            q0 = qmul(qt, q_axis_angle((e[0] / en, e[1] / en, e[2] / en), self.est_init)) if self.est_init > 0 else qt
            f = self.mekf = Mekf(q0, (0.0, 0.0, 0.0), max(self.est_init, self.est_sig_m), max(self.sig_bias, 1e-9))
            self.est_fixed = False
        else:
            gp = self._gyro_prev
            f.propagate(((gyro[0] + gp[0]) * 0.5, (gyro[1] + gp[1]) * 0.5, (gyro[2] + gp[2]) * 0.5),
                        dt, self.sig_gyro, self.est_walk)
        self._gyro_prev = gyro
        # phase 12: always the magnetometer (when it reads anything); the sun sensors on top
        # when sunlit, each photodiode a scalar update (a single lit diode counts; a dark
        # diode the filter expects lit corrects too)
        i = self.i_beci
        m_b = unit(mag) if mag_ok and dot(mag, mag) > 1e-18 else None   # phase 13: only in torquer-off windows
        r_m = unit((g(i), g(i + 1), g(i + 2)))
        i = self.i_sun
        r_s = (g(i), g(i + 1), g(i + 2))
        sunlit = frac > 0.99 and any(c > self.est_lit for c in css)
        if self.est_triad and not self.est_fixed:
            s_b = css_sun_vector(css, self.css_n, self.est_lit) if sunlit else None
            if m_b is not None and r_m is not None and s_b is not None:
                f.reset_triad(m_b, s_b, r_m, r_s, self.est_sig_s)
                self.est_fixed, self.est_status = True, ST_SUN
                b = f.b
                return (gyro[0] - b[0], gyro[1] - b[1], gyro[2] - b[2])
        used_mag = m_b is not None and r_m is not None
        inn = 0.0
        if used_mag:
            inn = f.update(m_b, r_m, self.est_sig_m)
        used_sun = False
        if sunlit:
            sig = math.sqrt(math.sin(self.est_sig_s) ** 2 + self.sig_css ** 2)
            for k, nn in enumerate(self.css_n):
                c = css[k]
                if c > self.est_lit:
                    f.update_scalar(nn, r_s, c, sig)
                    used_sun = True
                else:
                    R = q_to_dcm(f.q)
                    pred = (nn[0] * (R[0] * r_s[0] + R[3] * r_s[1] + R[6] * r_s[2])
                            + nn[1] * (R[1] * r_s[0] + R[4] * r_s[1] + R[7] * r_s[2])
                            + nn[2] * (R[2] * r_s[0] + R[5] * r_s[1] + R[8] * r_s[2]))
                    if pred > self.est_lit:          # dark, but the estimate says lit: pull it to the edge
                        f.update_scalar(nn, r_s, max(c, 0.0), sig)
                        used_sun = True
        if self.flip_on and self.est_fixed:          # batch 2b: flip check
            self._flip_check(f, dt, sunlit, m_b, r_m, r_s, css, inn, used_mag)
        if self.est_triad and not self.est_fixed:
            self.est_status = ST_INIT                # waiting for the TRIAD start (needs a full sun vector)
        elif used_sun:
            self.est_fixed = True
            self.est_status = ST_SUN
        elif used_mag:
            self.est_status = ST_MAG if self.est_fixed else ST_INIT
        else:
            self.est_status = ST_GYRO if self.est_fixed else ST_INIT
        b = f.b
        return (gyro[0] - b[0], gyro[1] - b[1], gyro[2] - b[2])

    def _loops(self, g, ex):
        """Batch 2b: currents in the solar arrays (one loop per MPPT), the battery leads and the
        radio make small dipoles: a field at the magnetometer (loop_k, uT per A, fixed random
        direction per source) and a torque (loop_a, dipole per A = loop area)."""
        vb = max(g(self.i_vb), 2.5)
        cur = [g(o) / vb for o in self.i_mppt]
        cur.append(g(self.i_pnet) / vb if self.i_pnet is not None else 0.0)        # + charging
        cur.append(g(self.i_pcom) / vb if self.i_pcom is not None else 0.0)
        kind = [0] * len(self.i_mppt) + [1, 2]
        bf, dp = [0.0, 0.0, 0.0], [0.0, 0.0, 0.0]
        for j, i_ in enumerate(cur):
            kk, aa = self.loop_k[kind[j]] * i_, self.loop_a[kind[j]] * i_
            uk, ua = self.loop_dir_k[j], self.loop_dir_a[j]
            for c in range(3):
                bf[c] += kk * uk[c]
                dp[c] += aa * ua[c]
        v = self.ctx.tm.v
        v[self.o_loopb:self.o_loopb + 3] = bf
        v[self.o_loopd:self.o_loopd + 3] = dp
        return [ex[c] + bf[c] for c in range(3)]

    def _roll_flip(self, Xt, Zt, up, Z, mag, b2, A):
        """Batch 2b: 180 deg roll about the thrust axis to bring the wings (+Y) back up, done only
        while the torquers have authority about that axis: torque about body Z needs field
        across Z, so authority = |B across Z| / |B| (1 when the field is perpendicular to the
        thrust axis). Starts when the wings are more than 90 deg from up, +Z is inside the
        thrust cone and authority >= flip_authority; rolls in steps (FLIP_STEP x cone) while +Z
        stays inside half the cone; pauses (roll left where it is) while authority is below 80 %
        of that or +Z drifts out; ends inside half the cone. Returns the X target."""
        yu = tuple(up[k] - dot(up, Zt) * Zt[k] for k in range(3))
        if dot(yu, yu) <= 1e-6:
            return Xt
        xd = cross(_unit(yu), Zt)                    # X that puts +Y up
        phi = math.atan2(dot(cross(Xt, xd), Zt), dot(Xt, xd))
        auth = math.sqrt(max(0.0, 1.0 - mag[2] * mag[2] / b2))
        act = getattr(self, "flip_active", False)
        if not act and abs(phi) > math.pi / 2 and auth >= A["flip_auth"] and angle(Z, Zt) < A["c_thrust"]:
            act = True
            self.flips_done = getattr(self, "flips_done", 0)
            self.ctx.events.log("adcs", f"Roll flip: wings {math.degrees(abs(phi)):.0f} deg from up, authority {auth:.2f}: rolling over",
                                source=self.name)
        if act and abs(phi) < 0.5 * A["c_thrust"]:
            act = False
            self.flips_done = getattr(self, "flips_done", 0) + 1
            self.ctx.tm.v[self.o_flips] = self.flips_done
        self.flip_active = act
        # roll in steps of at most FLIP_STEP x cone toward wings-up, and only while +Z stays inside
        # half the cone and the authority holds: the thrust axis keeps priority
        if act and auth >= 0.8 * A["flip_auth"] and angle(Z, Zt) < 0.5 * A["c_thrust"]:
            st = min(abs(phi), FLIP_STEP * A["c_thrust"])
            return _rot_vec(Zt, math.copysign(st, phi), Xt)
        return Xt

    def _fuse(self, mag, gyro, dt, mag_ok):
        """Batch 2b: gyro + magnetometer field fusion (physics/estimator.FieldKf). Returns the
        Earth field in the body with the torquer remanence offset taken out."""
        g = self.ctx.tm.v.item
        ok = mag_ok and dot(mag, mag) > 1e-18
        f = self.fkf
        if f is None:
            if not ok:
                return mag
            f = self.fkf = FieldKf(mag, 5e-6, max(self.k_rem * self.sig_rem * self.m_max, 1e-7))
        else:
            b = self.mekf.b if (self.est_on and self.mekf is not None) else (0.0, 0.0, 0.0)
            f.predict((gyro[0] - b[0], gyro[1] - b[1], gyro[2] - b[2]), dt, self.fkf_turn)
        if ok:
            f.update_mag(mag, max(self.sig_mag, 1e-8))
            i = self.i_beci
            bm = math.sqrt(g(i) ** 2 + g(i + 1) ** 2 + g(i + 2) ** 2)
            if bm > 0.0:
                f.update_norm(bm, self.fkf_model)
        v = self.ctx.tm.v
        o = self.o_doff
        d = f.d
        v[o], v[o + 1], v[o + 2] = d
        return f.b

    def _flip_check(self, f, dt, sunlit, m_b, r_m, r_s, css, inn, used_mag):
        """Batch 2b: the filter has flipped when its attitude stays far from what the sensors
        say for est_flip_time. Sunlit: compare with the field + Sun (TRIAD) attitude and restart
        from it. Eclipse: a large field innovation re-opens the attitude uncertainty so the
        magnetometer can pull the estimate back (the Sun finishes the job at the next sunrise)."""
        err, q_tri, s_b = 0.0, None, None
        if sunlit and m_b is not None and r_m is not None:
            s_b = css_sun_vector(css, self.css_n, self.est_lit)
            if s_b is not None:
                q_tri = dcm_to_q(triad(m_b, s_b, r_m, r_s))
                err = attitude_error(f.q, q_tri)
        if q_tri is None and used_mag:
            err = inn
        self.flip_t = self.flip_t + dt if err > self.flip_ang else 0.0
        if self.flip_t < self.flip_time:
            return
        self.flip_t = 0.0
        self.est_resets += 1
        if q_tri is not None:
            f.reset_triad(m_b, s_b, r_m, r_s, self.est_sig_s)
            how = "restarted from field + Sun"
        else:
            P = f.P
            for k in range(3):
                P[k, k] = max(P[k, k], self.flip_ang ** 2)
            how = "attitude uncertainty re-opened (eclipse)"
        self.ctx.tm.v[self.o_resets] = self.est_resets
        if self.est_resets <= 20 or self.est_resets % 50 == 0:
            self.ctx.events.log("adcs", f"Estimator flip detected ({math.degrees(err):.0f} deg off the sensors): {how}",
                                source=self.name, level="warn", data={"resets": self.est_resets})

    def _publish_estimate(self, v, q_true):
        """Phase 11 D: estimate channels (truth_noise: the noisy attitude used this step, if any)."""
        if self.est_on and self.mekf is not None:
            q, sig, b, st = self.mekf.q, self.mekf.sigma_att(), tuple(self.mekf.b), self.est_status
        else:
            q = self._q_used if self._q_used is not None else q_true
            sig, b, st = self.sig_att, (0.0, 0.0, 0.0), (self.est_status if self.est_on else ST_TRUTH)
        o = self.o_qest
        v[o:o + 4] = q
        v[self.o_eerr] = attitude_error(q, q_true)
        v[self.o_esig] = sig
        o = self.o_best
        v[o:o + 3] = b
        bt = self.bias_now
        v[self.o_berr] = math.sqrt((b[0] - bt[0]) ** 2 + (b[1] - bt[1]) ** 2 + (b[2] - bt[2]) ** 2)
        v[self.o_est] = st

    def _mag_errors(self, b, noise):
        """Phase 12: magnetometer reading from the true body field: misalignment (rotation
        by mag_misalign about a fixed random axis), per-axis scale factor, hard-iron bias
        (fixed + random), white noise, then quantisation to mag_res."""
        if self.mag_mis > 0.0:
            b = _rot_vec(self.mag_mis_axis, self.mag_mis, b)
        sc, bf, rb, sr = self.mag_scale, self.mag_bias_fix, self.mag_rb_unit, self.sig_mag_rb
        out = [b[k] * sc[k] + bf[k] + rb[k] * sr + noise[k] for k in range(3)]
        if self.mag_res > 0.0:
            q = self.mag_res
            out = [round(x / q) * q for x in out]
        return (out[0], out[1], out[2])

    def _sensor_faults(self, g, mag, gyro, css):
        """Phase 11 C: magnetometer / gyro dropout (reads zero) or bias jump; dead sun sensors."""
        fm, fg = int(g(self.i_fmag)), int(g(self.i_fgyro))
        if fm == 1:
            mag = (0.0, 0.0, 0.0)
        elif fm == 2:
            o = self.i_fmagb
            mag = (mag[0] + g(o), mag[1] + g(o + 1), mag[2] + g(o + 2))
        if fg == 1:
            gyro = (0.0, 0.0, 0.0)
        elif fg == 2:
            o = self.i_fgyrob
            gyro = (gyro[0] + g(o), gyro[1] + g(o + 1), gyro[2] + g(o + 2))
        if g(self.i_fcss) > 0.5:
            css = [0.0] * len(css)
        return mag, gyro, css

    def _mtq_faults(self, g, m):
        """Phase 11 C: per axis 1 stuck at zero, 2 stuck on (full positive dipole), 3 reversed."""
        out = list(m)
        for i in range(3):
            c = int(g(self.i_fmtq + i))
            if c == 1:
                out[i] = 0.0
            elif c == 2:
                out[i] = self.m_max
            elif c == 3:
                out[i] = -m[i]
        return (out[0], out[1], out[2])

    # ---------------------------------------------------------------- phase 25
    def _latched_error(self, qe):
        """Attitude error rotation vector (body) with a latched quaternion sign: the error axis
        keeps its sense through 180 deg instead of flipping every step (no chatter there)."""
        if qe[0] * self.q_sgn < -0.1:
            self.q_sgn = -self.q_sgn
        sg = self.q_sgn
        vn = math.sqrt(qe[1] * qe[1] + qe[2] * qe[2] + qe[3] * qe[3])
        if vn < 1e-12:
            return (0.0, 0.0, 0.0)
        th = 2.0 * math.atan2(vn, sg * qe[0])          # 0 .. 2 pi along the latched sense
        k = sg * th / vn
        return (k * qe[1], k * qe[2], k * qe[3])

    def _soft(self, e, werr, mag, b2, ok, dt, ang, bd=(0.0, 0.0, 0.0)):
        """Soft hold: low-gain projection PD (period soft_period, damping soft_zeta, both well
        below the orbit rate so it works on the field averaged over the orbit) plus an integral
        of the attitude error (time soft_ti, torque capped at soft_i_max per axis) that learns
        the constant body-frame torques (aero, residual dipole). The integral only runs inside
        the capture cone. Rates must be bias-free (MEKF, or truth_noise's known bias)."""
        if ang < self.cone and self.ki_s > 0:
            z = self.z_int
            zl = self.i_max / self.ki_s
            self.z_int = tuple(max(-zl, min(zl, z[k] + e[k] * dt)) for k in range(3))
        z = self.z_int
        # bleed (as in the classic hold, fa_bleed): spin along the field is traded for a small
        # cross-field rotation on the side where the turning field carries it away
        wb = (0.0, 0.0, 0.0)
        if b2 > 1e-18 and self.fa_bleed > 0:
            bn = math.sqrt(b2)
            bh = (mag[0] / bn, mag[1] / bn, mag[2] / bn)
            bdp = tuple(bd[k] - dot(bd, bh) * bh[k] for k in range(3))
            bdn = math.sqrt(dot(bdp, bdp))
            if bdn > 1e-9:
                kb = -self.fa_bleed * dot(werr, bh) / bdn
                wb = (kb * bdp[0], kb * bdp[1], kb * bdp[2])
        tau = tuple(-self.kp_s * e[k] - self.kd_s * (werr[k] - wb[k]) - self.ki_s * z[k] for k in range(3))
        if self.soft_ff:                                    # cancel the estimated constant body torque
            d = self._dist_observer(werr, dt)
            tau = (tau[0] - d[0], tau[1] - d[1], tau[2] - d[2])
        if not ok:
            return (0.0, 0.0, 0.0), tau
        cm = cross(mag, tau)
        m = (cm[0] / b2, cm[1] / b2, cm[2] / b2)
        mx = max(abs(m[0]), abs(m[1]), abs(m[2]))
        if mx > self.m_max > 0.0:
            m = tuple(x * self.m_max / mx for x in m)
        return m, tau

    def _predictive(self, mode, t, r, vel, e, werr, mag, b2, ok, dt, ang, R_est):
        """Predictive hold (time-varying LQR on the predicted field): every lqr_replan the orbit
        is propagated lqr_horizon ahead (two-body), the onboard field model evaluated along it
        and rotated into the target frame, and a finite-horizon discrete LQR solved backwards
        over that field history (state: attitude error, rate error, integral of the attitude
        error; input: the dipole). The gain at each moment therefore already knows which axes
        the field will make controllable later: it 'points in advance'. Weights (Bryson):
        lqr_att, lqr_rate, lqr_dipole; lqr_ti = integral time (0 = no integral)."""
        P = self.lqr_plan
        if P is None or t - P["t0"] >= self.lq["replan"] or P["mode"] != mode or \
                int((t - P["t0"]) / P["h"]) >= len(P["K"]) - 1:
            P = self.lqr_plan = self._lqr_plan(mode, t, r, vel)
        k = min(len(P["K"]) - 1, max(0, int((t - P["t0"]) / P["h"])))
        if ang < self.cone and self.lq["ti"] > 0:
            z = self.z_int
            self.z_int = tuple(z[j] + e[j] * dt for j in range(3))
        else:
            self.z_int = (0.0, 0.0, 0.0)
        d = self._dist_observer(werr, dt) if self.lq["obs_tau"] > 0 else (0.0, 0.0, 0.0)
        x = np.array([*e, *werr, *self.z_int, *d])
        m = -(P["K"][k] @ x)
        m = (float(m[0]), float(m[1]), float(m[2]))
        mx = max(abs(m[0]), abs(m[1]), abs(m[2]))
        if mx > self.m_max > 0.0:
            m = tuple(v * self.m_max / mx for v in m)
        tau = cross(m, mag)
        self.stage = 8
        if not ok:
            return (0.0, 0.0, 0.0), tau
        return m, tau

    def _dist_observer(self, w, dt):
        """Constant body-torque estimate (aero, uncompensated residual dipole): a small observer on
        the body rate. Predicts the rate from the torque the torquers gave last step plus the
        estimate, and corrects both with the gyro (gains from lqr_obs_tau)."""
        I = self.I
        st = getattr(self, "_obs", None)
        tau_prev = getattr(self, "_tau_applied", (0.0, 0.0, 0.0))
        if st is None or dt <= 0:
            self._obs = {"w": tuple(w), "d": (0.0, 0.0, 0.0)}
            return (0.0, 0.0, 0.0)
        wp, d = st["w"], st["d"]
        Ii = getattr(self, "_Iinv", None)
        if Ii is None:
            Ii = self._Iinv = tuple(np.linalg.inv(np.array(I).reshape(3, 3)).ravel())
        tt = (tau_prev[0] + d[0], tau_prev[1] + d[1], tau_prev[2] + d[2])
        acc = (Ii[0] * tt[0] + Ii[1] * tt[1] + Ii[2] * tt[2], Ii[3] * tt[0] + Ii[4] * tt[1] + Ii[5] * tt[2],
               Ii[6] * tt[0] + Ii[7] * tt[1] + Ii[8] * tt[2])
        wpred = tuple(wp[k] + acc[k] * dt for k in range(3))
        inn = tuple(w[k] - wpred[k] for k in range(3))
        T = self.lq["obs_tau"]                      # observer time constant
        a1 = min(1.0, 2.0 * dt / T)
        a2 = dt / (T * T)
        wn = tuple(wpred[k] + a1 * inn[k] for k in range(3))
        Im = (I[0] + I[4] + I[8]) / 3.0
        dn = tuple(d[k] + Im * a2 / dt * inn[k] * dt for k in range(3))
        self._obs = {"w": wn, "d": dn}
        return dn

    def _lqr_plan(self, mode, t0, r0, v0):
        from ..physics import astro
        from ..physics.magfield import Igrf, decimal_year
        L = self.lq
        h = float(L["h"])
        n = max(2, int(L["horizon"] / h))
        if getattr(self, "_igrf", None) is None or self._igrf.nmax != self.mag_deg:
            self._igrf = Igrf(self.mag_deg, decimal_year(t0))
        ig = self._igrf
        ig.set_year(decimal_year(t0))
        I = np.array(self.I, dtype=float).reshape(3, 3)
        Ii = np.linalg.inv(I)
        # target rate (constant in the target frame) and the linear model about the target
        r0n = math.sqrt(dot(r0, r0))
        hv = cross(r0, v0)
        C0 = self.pt.target_dcm(mode, r0, v0)
        wt = np.array(mtxv(C0, (hv[0] / r0n ** 2, hv[1] / r0n ** 2, hv[2] / r0n ** 2)))

        def sk(a):
            return np.array([[0.0, -a[2], a[1]], [a[2], 0.0, -a[0]], [-a[1], a[0], 0.0]])
        W, IW = sk(wt), sk(I @ wt)
        nz = 3 if L["ti"] > 0 else 0
        N = 6 + nz + 3                       # + the estimated constant body torque (known, uncontrolled)
        A = np.zeros((N, N))
        A[0:3, 3:6] = np.eye(3)
        A[3:6, 0:3] = -Ii @ (-IW @ W + W @ I @ W)
        A[3:6, 3:6] = -Ii @ (-IW + W @ I + I @ W)
        if nz:
            A[6:9, 0:3] = np.eye(3)
        A[3:6, N - 3:N] = Ii                # d(rate)/dt += I^-1 d
        Phi = np.eye(N)
        G = np.eye(N) * h
        term = np.eye(N)
        for j in range(1, 10):                    # series for expm(A h) and its integral
            term = term @ A * (h / j)
            Phi = Phi + term
            G = G + term * (h / (j + 1))
        # field along the predicted orbit, in the target frame (two-body propagation)
        mu = astro.MU
        rr, vv = np.array(r0, dtype=float), np.array(v0, dtype=float)

        def acc(x):
            return -mu * x / np.linalg.norm(x) ** 3
        Bs = []
        for k in range(n):
            tk = t0 + k * h
            th = astro.gmst(tk)
            x, y, z = astro.eci_to_ecef(rr[0], rr[1], rr[2], th)
            b = ig.field_ecef(x, y, z)
            be = astro.ecef_to_eci(b[0], b[1], b[2], th)
            C = self.pt.target_dcm(mode, tuple(rr), tuple(vv))
            bt = mtxv(C, be)
            Bk = np.zeros((N, 3))
            Bk[3:6, :] = -Ii @ sk(bt) * self.on_frac       # tau = m x b = -[b x] m (on mtq_on_frac of the time)
            Bs.append(G @ Bk)
            k1v, k1r = acc(rr), vv                         # RK4 two-body step
            k2v, k2r = acc(rr + 0.5 * h * k1r), vv + 0.5 * h * k1v
            k3v, k3r = acc(rr + 0.5 * h * k2r), vv + 0.5 * h * k2v
            k4v, k4r = acc(rr + h * k3r), vv + h * k3v
            rr = rr + h / 6.0 * (k1r + 2 * k2r + 2 * k3r + k4r)
            vv = vv + h / 6.0 * (k1v + 2 * k2v + 2 * k3v + k4v)
        qa, qw = 1.0 / L["att"] ** 2, 1.0 / L["rate"] ** 2
        q = [qa] * 3 + [qw] * 3 + ([qa / L["ti"] ** 2] * 3 if nz else []) + [0.0] * 3
        Q = np.diag(q)
        R = np.eye(3) / L["dip"] ** 2
        Pm = Q.copy()
        K = [None] * n
        for k in range(n - 1, -1, -1):
            Gk = Bs[k]
            S = R + Gk.T @ Pm @ Gk
            Kk = np.linalg.solve(S, Gk.T @ Pm @ Phi)
            Pm = Q + Phi.T @ Pm @ (Phi - Gk @ Kk)
            Pm = 0.5 * (Pm + Pm.T)
            K[k] = Kk
        if not nz:                                         # keep one state layout for the caller
            K = [np.hstack([Kk[:, 0:6], np.zeros((3, 3)), Kk[:, 6:9]]) for Kk in K]
        return {"t0": t0, "h": h, "K": K, "mode": mode}

    def _auto(self, t1, q_true, gyro, mag, b2, ok, dt):
        """Phase 25 auto mode: one task at a time, each held only within a tolerance cone and with
        one rotation left free (the target follows the satellite in that rotation, so no error
        builds up about it):
          pass   (from auto_pass_lead before AOS to LOS): antenna X along the ground station Yagi's
                 element (horizontal, square to the line of sight, gs.rf.roll), cone auto_pass_cone;
                 free: roll about X;
          thrust (auto_thrust on, not in a pass, sunlit, charge >= auto_thrust_soc): +Z on the
                 velocity, cone auto_thrust_cone; free: roll about Z;
          cruise (otherwise): X level (within auto_pre_align of a pass: its heading turned so X
                 already lies along the Yagi element), camera tilted from nadir so the horizon sits at the edge of a
                 view of +-auto_view_half (or upside down with the horizon at the other edge, if
                 auto_upside_ok and it is already that way), cone auto_cruise_cone; free: heading
                 (the rotation about the vertical, the one the torquers lose over the poles).
        Sun: if the Sun stays within auto_sun_keepout of the camera axis for auto_sun_dwell, the
        target turns away about the free axis (pass / cruise) or thrusting pauses until the
        velocity is clear of the Sun. Law: as the axis modes (auto_gain / auto_pass_gain correction
        outside half the cone, rate loop ax_tau with gyroscopic compensation; the rate about the free axis is
        damped too, only its angle is left alone), projected across the field.
        Returns (m, tau, rate error, pointing error, attitude error, error axis)."""
        g = self.ctx.tm.v.item
        A = self.au
        r, vel = self._rv(t1)
        up = _unit(r)
        nad = (-up[0], -up[1], -up[2])
        q_est = self._estimate(q_true)
        R = q_to_dcm(q_est)
        X, Z = (R[0], R[3], R[6]), (R[2], R[5], R[8])
        i = self.i_sun
        sun = _unit((g(i), g(i + 1), g(i + 2)))
        sunlit = g(self.i_frac) > 0.5
        rn2 = dot(r, r)
        hv = cross(r, vel)
        w_orb = (hv[0] / rn2, hv[1] / rn2, hv[2] / rn2)
        # ---- task
        vis = self.i_gvis is not None and g(self.i_gvis) > 0.5
        naos = g(self.i_naos) if self.i_naos is not None else math.inf
        pass_on = vis or (math.isfinite(naos) and naos <= A["lead"])
        soc = g(self.i_soc) if self.i_soc is not None else 1.0
        vh = _unit(vel)
        if self.thrust_sun_block and angle(vh, sun) > A["keep"] + math.radians(10.0):
            self.thrust_sun_block = False
        thrust = A["thrust"] and not pass_on and sunlit and soc >= A["soc"] and not self.thrust_sun_block
        task = 2 if pass_on else 3 if thrust else 1
        if task != self.auto_task:
            names = {1: "cruise", 2: "pass", 3: "thrust"}
            if self.auto_task:
                self.ctx.events.log("adcs", f"auto: {names.get(self.auto_task)} -> {names[task]}", source=self.name)
            self.auto_task = task
            self.sun_off, self.sun_t, self.p_prev = 0.0, 0.0, None
        # ---- target (body->ECI columns), free axis (ECI), feed-forward rate (ECI), cone
        if task == 1:
            xh = tuple(X[k] - dot(X, up) * up[k] for k in range(3))
            if math.isfinite(naos) and naos <= A["pre"]:     # pass ahead: turn the free heading so the
                pe = self._yagi_e()                          # level antenna already lies along the Yagi
                if pe is not None:
                    ph = tuple(pe[k] - dot(pe, up) * up[k] for k in range(3))
                    if dot(ph, ph) > 0.09:
                        sg = 1.0 if dot(ph, xh) >= 0 else -1.0
                        xh = (sg * ph[0], sg * ph[1], sg * ph[2])
            if dot(xh, xh) < 0.09:                   # X near vertical: take the heading from Z instead
                zh = tuple(Z[k] - dot(Z, up) * up[k] for k in range(3))
                xh = cross(up, zh) if dot(zh, zh) > 1e-6 else cross(up, (1.0, 0.0, 0.0) if abs(up[0]) < 0.9 else (0.0, 1.0, 0.0))
            Xt = _unit(xh)
            c = angle(Z, nad)
            if A["upside"]:
                if self.up_branch and c < math.radians(80.0):
                    self.up_branch = False
                elif not self.up_branch and c > math.radians(100.0):
                    self.up_branch = True
            else:
                self.up_branch = False
            eta = math.asin(min(1.0, 6371008.8 / math.sqrt(rn2)))   # horizon angle from nadir
            th = eta + A["half"] if self.up_branch else eta - A["half"]
            hd = cross(up, Xt)
            d = dot(Z, hd)
            if abs(d) > 0.05:
                self.hd_sign = 1.0 if d > 0 else -1.0
            hd = tuple(self.hd_sign * x for x in hd)
            Zt = tuple(math.cos(th) * nad[k] + math.sin(th) * hd[k] for k in range(3))
            free, wff, cone = up, w_orb, A["c_cruise"]
        elif task == 2:
            p_ = self._yagi_e()
            if p_ is None:
                p_ = Xt = _unit(tuple(X[k] - dot(X, up) * up[k] for k in range(3)))
            sg = 1.0 if dot(X, p_) >= 0 else -1.0
            Xt = (sg * p_[0], sg * p_[1], sg * p_[2])
            if A["pass_cam"] == "down":                                  # roll about X: camera as far down as it goes
                zd = tuple(nad[k] - dot(nad, Xt) * Xt[k] for k in range(3))
                if dot(zd, zd) < 1e-6:
                    zd = tuple(Z[k] - dot(Z, Xt) * Xt[k] for k in range(3))
            else:                                                        # roll about X: left where it is
                zd = tuple(Z[k] - dot(Z, Xt) * Xt[k] for k in range(3))
                if dot(zd, zd) < 1e-6:
                    zd = tuple(nad[k] - dot(nad, Xt) * Xt[k] for k in range(3))
            Zt = _unit(zd)
            wff = (0.0, 0.0, 0.0)
            if self.p_prev is not None and dt > 0:
                pp = self.p_prev
                dp = tuple((p_[k] - pp[k]) / dt for k in range(3))
                wff = cross(p_, dp)
            self.p_prev = p_
            free, cone = Xt, A["c_pass"]
        else:
            Zt = vh
            xr = tuple(X[k] - dot(X, Zt) * Zt[k] for k in range(3))       # roll about Z: left where it is
            Xt = _unit(xr) if dot(xr, xr) > 1e-6 else _unit(hv)
            if A["thrust_roll"] == "wings_up" and angle(Z, Zt) < ROLL_GATE * A["c_thrust"]:
                # batch 2: nudge the roll so +Y (wing cells) faces zenith, plate Y- to nadir. Gravity
                # gradient alone settles either way up. Only while +Z is inside half the cone, and the step
                # is capped, so the thrust axis keeps priority.
                yu = tuple(up[k] - dot(up, Zt) * Zt[k] for k in range(3))
                if dot(yu, yu) > 1e-6:
                    xd = cross(_unit(yu), Zt)                            # X that puts +Y up: X = Y x Z
                    phi = math.atan2(dot(cross(Xt, xd), Zt), dot(Xt, xd))
                    st = min(abs(phi), ROLL_STEP * A["c_thrust"])
                    Xt = _rot_vec(Zt, math.copysign(st, phi), Xt)
            elif A["thrust_roll"] == "flip" and b2 > 1e-18:
                Xt = self._roll_flip(Xt, Zt, up, Z, mag, b2, A)
            free, wff, cone = Zt, w_orb, A["c_thrust"]
        # ---- Sun: do not dwell with it in the camera axis
        if sunlit and angle(Z, sun) < A["keep"]:
            self.sun_t += dt
        else:
            self.sun_t = max(0.0, self.sun_t - dt)
        if self.sun_t > A["dwell"]:
            self.sun_t = 0.0
            if task == 3:
                self.thrust_sun_block = True
                self.ctx.events.log("adcs", "auto: Sun along the thrust / camera axis, thrusting paused", source=self.name)
            else:
                self.sun_off += 2.0 * A["keep"]
                self.ctx.events.log("adcs", "auto: Sun lingering in the camera axis, turning away", source=self.name)
        if self.sun_off and task != 3:
            Xt = _rot_vec(free, self.sun_off, Xt)
            Zt = _rot_vec(free, self.sun_off, Zt)
        Zt = _unit(tuple(Zt[k] - dot(Zt, Xt) * Xt[k] for k in range(3)))
        Rt = from_columns(Xt, cross(Zt, Xt), Zt)
        q_t = dcm_to_q(Rt)
        v = self.ctx.tm.v
        v[self.o_task] = task
        v[self.o_qt:self.o_qt + 4] = q_t
        # ---- control
        m, tau, we, e, ang = self._track(R, q_est, q_t, wff, cone, A["gain_pass"] if task == 2 else A["gain"],
                                         gyro, mag, b2, ok)
        self.stage = 3 if ang <= cone else 2
        aerr = q_angle(qmul(qconj(q_t), q_true))
        Rq = q_to_dcm(q_true)
        prim = (Rq[0], Rq[3], Rq[6]) if task == 2 else (Rq[2], Rq[5], Rq[8])
        perr = angle(prim, Xt if task == 2 else Zt)
        return m, tau, tuple(we), perr, aerr, e

    def _track(self, R, q_est, q_t, wff, cone, gain, gyro, mag, b2, ok):
        """Phase 25: tolerance-cone tracking law shared by auto and the banded level_hold.
        Commanded body rate = feed-forward of the target's turn (wff, ECI) + a correction of
        gain x (error beyond half the cone), capped at slew_rate, + the field-line bleed (spin along
        the field is traded away through the turning field, fa_bleed); tracked with time constant
        ax_tau and gyroscopic compensation, projected across the field.
        Returns (m, tau, rate error, error axis, error angle)."""
        qe = qmul(qconj(q_t), q_est)
        ang = q_angle(qe)
        vn = math.sqrt(qe[1] * qe[1] + qe[2] * qe[2] + qe[3] * qe[3])
        e = (0.0, 0.0, 0.0)
        if vn > 1e-12:
            k = (2.0 if qe[0] >= 0 else -2.0) * 0.5 * ang / vn
            e = (k * qe[1], k * qe[2], k * qe[3])
        over = max(0.0, ang - 0.5 * cone)
        sp = min(self.slew_rate, gain * over)
        kc = -sp / ang if ang > 1e-9 else 0.0
        wff_b = mtxv(R, wff)
        gc = gyro if self.est_on else (gyro[0] - self.bias[0], gyro[1] - self.bias[1], gyro[2] - self.bias[2])
        wd = [wff_b[j] + kc * e[j] for j in range(3)]
        wb = self._bleed((gc[0] - wff_b[0], gc[1] - wff_b[1], gc[2] - wff_b[2]), mag, b2, self._bdot_inertial(R))
        wd = [wd[j] + wb[j] for j in range(3)]
        we = [wd[j] - gc[j] for j in range(3)]
        I = self.I
        Iw = (I[0] * gc[0] + I[1] * gc[1] + I[2] * gc[2], I[3] * gc[0] + I[4] * gc[1] + I[5] * gc[2],
              I[6] * gc[0] + I[7] * gc[1] + I[8] * gc[2])
        gyr = cross(gc, Iw)
        kt = 1.0 / self.ax_tau
        tau = (kt * (I[0] * we[0] + I[1] * we[1] + I[2] * we[2]) + gyr[0],
               kt * (I[3] * we[0] + I[4] * we[1] + I[5] * we[2]) + gyr[1],
               kt * (I[6] * we[0] + I[7] * we[1] + I[8] * we[2]) + gyr[2])
        m = (0.0, 0.0, 0.0)
        if ok and not self.ideal:
            cm = cross(mag, tau)
            m = (cm[0] / b2, cm[1] / b2, cm[2] / b2)
            mx = max(abs(m[0]), abs(m[1]), abs(m[2]))
            if mx > self.m_max > 0.0:
                m = tuple(x * self.m_max / mx for x in m)
        return m, tau, tuple(we), e, ang

    def _spin_guard(self, gyro, mag, b2, dt, mode):
        """Phase 25: spin along the field line. The torquers can only remove rotation across the
        field; if they keep damping that part while the field slowly turns, the spin stays glued
        to the field line and hardly decays (each small turn of the field only trims it by
        cos(turn)). Escape: when the body has spun about the field line faster than spin_b_warn
        (and little across it) for spin_b_time, coast with the torquers off. The angular
        momentum then stays fixed in space while the field keeps turning, so after a while most
        of the spin lies across the field and the normal controller removes it in one go. The
        coast ends when the spin is 45 deg off the field line, has dropped below half of
        spin_b_warn, or after 40 min. Returns True while coasting."""
        if b2 <= 1e-18 or mode in (M_OFF, M_MANUAL):
            self.spin_t, self.spin_on, self.spin_coast = 0.0, False, None
            return False
        bn = math.sqrt(b2)
        gc = gyro if self.est_on else (gyro[0] - self.bias[0], gyro[1] - self.bias[1], gyro[2] - self.bias[2])
        wn = math.sqrt(dot(gc, gc))
        wp_ = dot(gc, mag) / bn
        wx_ = math.sqrt(max(0.0, wn * wn - wp_ * wp_))
        cond = abs(wp_) > self.spin_warn and wx_ < 0.5 * abs(wp_)
        self.spin_t = getattr(self, "spin_t", 0.0) + dt if cond else 0.0
        t = self.ctx.clock.t
        coast = getattr(self, "spin_coast", None)
        if coast is None and self.spin_t >= self.spin_time:
            self.spin_on, self.spin_coast = True, t
            self.ctx.events.log("adcs", f"Spinning about the field line at {math.degrees(abs(wp_)):.2f} deg/s: torquers off, "
                                "coasting until the field turns away from the spin", source=self.name, level="warn")
            return True
        if coast is not None:
            off = math.acos(min(1.0, abs(wp_) / wn)) if wn > 1e-9 else math.pi / 2
            if off > math.radians(45.0) or wn < 0.5 * self.spin_warn or t - coast > 2400.0:
                self.spin_coast, self.spin_t = None, 0.0
                self.ctx.events.log("adcs", f"Spin now {math.degrees(off):.0f} deg off the field line: control resumed", source=self.name)
                return False
            return True
        if getattr(self, "spin_on", False) and wn < 0.5 * self.spin_warn:
            self.spin_on = False
        return False

    def _bleed(self, wrel, mag, b2, bd):
        """Phase 25: field-line bleed. Rotation about the field line cannot be torqued away, but
        the field direction turns in inertial space (bd = d(b_hat)/dt in the body); a small
        commanded rotation across the field, on the side the field is turning to, trades it
        off (same rule as the classic hold's fa_bleed). wrel = body rate relative to the target."""
        if b2 <= 1e-18 or self.fa_bleed <= 0:
            return (0.0, 0.0, 0.0)
        bn = math.sqrt(b2)
        bh = (mag[0] / bn, mag[1] / bn, mag[2] / bn)
        bdp = tuple(bd[k] - dot(bd, bh) * bh[k] for k in range(3))
        bdn = math.sqrt(dot(bdp, bdp))
        if bdn <= 1e-9:
            return (0.0, 0.0, 0.0)
        kb = -self.fa_bleed * dot(wrel, bh) / bdn
        cap = self.slew_rate / bdn                          # never command more than slew_rate across the field
        kb = max(-cap, min(cap, kb))
        return (kb * bdp[0], kb * bdp[1], kb * bdp[2])

    def _yagi_e(self):
        """Phase 25: ECI direction of the ground station Yagi's element (horizontal, square to the
        line of sight; gs.rf.roll about the boresight), as the link model uses; None if unknown."""
        if self.i_gaz is None:
            return None
        g = self.ctx.tm.v.item
        az, el = g(self.i_gaz), g(self.i_gel)
        sa, ca, se, ce = math.sin(az), math.cos(az), math.sin(el), math.cos(el)
        hx, hy, hz = ca, -sa, 0.0                       # ENU: horizontal, normal to the boresight
        ux, uy, uz = -se * sa, -se * ca, ce
        cr, sr = math.cos(self.gs_roll), math.sin(self.gs_roll)
        e = (cr * hx + sr * ux, cr * hy + sr * uy, cr * hz + sr * uz)
        E = self.gs_enu
        f = (E[0][0] * e[0] + E[1][0] * e[1] + E[2][0] * e[2], E[0][1] * e[0] + E[1][1] * e[1] + E[2][1] * e[2],
             E[0][2] * e[0] + E[1][2] * e[1] + E[2][2] * e[2])     # ECEF
        from ..physics.astro import gmst
        th = gmst(self.ctx.clock.t)
        c, s = math.cos(th), math.sin(th)
        return _unit((c * f[0] - s * f[1], s * f[0] + c * f[1], f[2]))

    def _axis_mode(self, mode, t1, q_true, gyro, mag, b2, ok):
        """field_point: body Z along the field line (roll about it left free: that rotation is
        the one the torquers cannot make, and it does not move the camera axis).
        cartwheel: body Y on the orbit normal, spinning at cw_rate relative to the orbit frame
        so the camera Z+ sweeps through nadir once per turn. sun_spin: body Z with ss_face
        toward the Sun, spinning at ss_rate. One law for all three: commanded body rate =
        feed-forward of the target axis' own turn + spin about the axis + ax_gain x pointing
        error (capped at slew_rate), tracked with time constant ax_tau and gyroscopic
        compensation (w x I w), projected across the field.
        Returns (m, tau, rate error, pointing error)."""
        g = self.ctx.tm.v.item
        r, vel = self._rv(t1)
        i = self.i_sun
        sun = (g(i), g(i + 1), g(i + 2))
        i = self.i_beci
        b_eci = (g(i), g(i + 1), g(i + 2))
        q_est = self._estimate(q_true)
        R = q_to_dcm(q_est)
        pt = self.pt
        a_eci, _ref, _ph = pt.axis_target(mode, r, vel, sun, b_eci, t1, self.fp_sign)
        if mode == M_FIELD and a_eci is not None:
            sg = pt.field_sign(_unit(b_eci), r, self.fp_sign)
            if self.fp_sign is not None and sg != self.fp_sign:
                self.ctx.events.log("adcs", f"field_point: camera now {'along' if sg > 0 else 'against'} the field "
                                    "(the field line crossed the horizontal)", source=self.name)
            self.fp_sign = sg
        Rt = q_to_dcm(q_true)
        if mode == M_CART:
            ab = (0.0, 1.0, 0.0)
            a_true = (Rt[1], Rt[4], Rt[7])
            spin = pt.cw_rate
        else:
            ab = (0.0, 0.0, 1.0)
            a_true = (Rt[2], Rt[5], Rt[8])
            spin = pt.ss_rate if mode == M_SUNSPIN else 0.0
        if a_eci is None:
            return (0.0, 0.0, 0.0), (0.0, 0.0, 0.0), (0.0, 0.0, 0.0), 0.0
        perr = angle(a_true, a_eci)
        d = mtxv(R, a_eci)                                  # target axis in the body (estimate)
        # feed-forward: the target axis' own turn rate (ECI), in the body
        if mode == M_CART:
            r2 = dot(r, r)
            h = cross(r, vel)
            wff = mtxv(R, (h[0] / r2, h[1] / r2, h[2] / r2))
        elif mode == M_FIELD:
            bd = self._bdot_inertial(R)                     # d(b_hat)/dt in the body
            dd = (self.fp_sign or 1.0)
            wff = cross(d, (dd * bd[0], dd * bd[1], dd * bd[2]))
        else:
            wff = (0.0, 0.0, 0.0)
        c = cross(ab, d)                                    # rotate ab toward d
        cn = math.sqrt(dot(c, c))
        ang_ = math.atan2(cn, dot(ab, d))
        if cn < 1e-9 and ang_ > 1.0:                       # exactly opposite: any axis across
            c, cn = ((1.0, 0.0, 0.0) if mode != M_CART else (0.0, 0.0, 1.0)), 1.0
        sp = min(self.slew_rate, self.ax_gain * ang_)
        k = sp / cn if cn > 1e-12 else 0.0
        wd = tuple(wff[j] + spin * ab[j] + k * c[j] for j in range(3))
        gc = gyro if self.est_on else (gyro[0] - self.bias[0], gyro[1] - self.bias[1], gyro[2] - self.bias[2])
        we = [wd[j] - gc[j] for j in range(3)]
        if mode == M_FIELD:                                 # roll about the camera axis is left free
            wa = dot(we, ab)
            we = [we[j] - wa * ab[j] for j in range(3)]
        I = self.I
        Iw = (I[0] * gc[0] + I[1] * gc[1] + I[2] * gc[2], I[3] * gc[0] + I[4] * gc[1] + I[5] * gc[2],
              I[6] * gc[0] + I[7] * gc[1] + I[8] * gc[2])
        gyr = cross(gc, Iw)
        kt = 1.0 / self.ax_tau
        tau = (kt * (I[0] * we[0] + I[1] * we[1] + I[2] * we[2]) + gyr[0],
               kt * (I[3] * we[0] + I[4] * we[1] + I[5] * we[2]) + gyr[1],
               kt * (I[6] * we[0] + I[7] * we[1] + I[8] * we[2]) + gyr[2])
        if mode == M_FIELD:
            self.stage = 10
        else:
            ws = dot(gc, ab)
            self.stage = 12 if abs(ws - spin) <= 0.2 * abs(spin) + 1e-4 else 11
        if self.ideal or not ok:
            return (0.0, 0.0, 0.0), tau, tuple(we), perr
        cm = cross(mag, tau)
        m = (cm[0] / b2, cm[1] / b2, cm[2] / b2)
        mx = max(abs(m[0]), abs(m[1]), abs(m[2]))
        if mx > self.m_max > 0.0:
            m = tuple(x * self.m_max / mx for x in m)
        return m, tau, tuple(we), perr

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
        """Attitude the controllers use: the MEKF estimate (adcs.estimator = estimator), else the
        truth rotated by a random knowledge error."""
        if self.est_on and self.mekf is not None:     # phase 11 D
            return self.mekf.q
        q = self._estimate_noise(q_true)
        self._q_used = q
        return q

    def _estimate_noise(self, q_true):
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


def _opt(tm, cid):
    """Offset of a channel that may not exist (module not loaded), else None."""
    try:
        return tm.offset(cid)
    except KeyError:
        return None


def _rot_angle(n, a, b):
    """Signed rotation angle about unit axis n taking the projection of a onto that of b."""
    u = (a[0] - dot(a, n) * n[0], a[1] - dot(a, n) * n[1], a[2] - dot(a, n) * n[2])
    w = (b[0] - dot(b, n) * n[0], b[1] - dot(b, n) * n[1], b[2] - dot(b, n) * n[2])
    return math.atan2(dot(n, cross(u, w)), dot(u, w))


def _unit(a):
    n = math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
    return (a[0] / n, a[1] / n, a[2] / n)


def _rot_vec(axis, ang, v):
    """Rodrigues: v rotated by ``ang`` (rad) about unit ``axis``."""
    c, sn = math.cos(ang), math.sin(ang)
    kx, ky, kz = axis
    d = kx * v[0] + ky * v[1] + kz * v[2]
    cx, cy, cz = ky * v[2] - kz * v[1], kz * v[0] - kx * v[2], kx * v[1] - ky * v[0]
    return (v[0] * c + cx * sn + kx * d * (1 - c), v[1] * c + cy * sn + ky * d * (1 - c),
            v[2] * c + cz * sn + kz * d * (1 - c))
