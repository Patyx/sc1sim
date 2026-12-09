"""Electrical power system (replaces EpsStub). Power in W internally, shown in mW.

Per step (1 s):
1. Cell power available per surface s (W):
     P_av = (S*f_sun*illum_s + a*S*cz*vf_s) * A_cell_s * eta(T_s) * enabled_s
   S = env.solar_flux, f_sun = env.sun_fraction, a = albedo, cz = illum.albedo_cos,
   eta(T) = cell_eff * (1 + tcoef*(T - t_ref)), T_s = thermal node temperature.
2. MPPT k: in_k = sum of its surfaces, out_k = in_k * efficiency_k.
3. Loads: battery-side draw = P_load / conv_eff^stages. Disconnected below the
   low-charge cutoff until SOC recovers above soc_reconnect.
4. Battery (energy E): surplus = sum(out) - sum(draw). If >= 0 the battery
   accepts up to p_charge_max (0 when full or below charge_min_temp); the rest
   is not extracted: all cells are curtailed by the same factor c, and that
   sunlight stays on the panels as heat. Deficit is discharged.
   Charge/discharge efficiency and self-discharge losses heat the battery.
5. Heat bookkeeping for the thermal module: per thermal node, absorbed
   environmental heat (Sun, albedo, Earth IR on each surface) minus the
   electrical power extracted there, plus dissipation of every load at its node
   (radio: demand - comms.p_rf), conversion losses at ``eps.loss_node``, battery
   losses at the battery. Accumulated as energy in ``eps.heat_cum`` (J, vector
   over thermal nodes), so the thermal module gets exactly the same energy
   whatever its own step.

Energy closure (checked in tests/test_power.py):
  int p_solar = int (p_delivered + p_conv_loss + p_batt_loss) + dE
"""
from __future__ import annotations

import math

import numpy as np

from ..core.module import SimModule
from ..physics.illumination import N_SURF, SURF_ENTITY, SURFACES
from ..physics.thermal_net import N_NODES, NODE, NODES
from .illum import PANELS, surface_props

# loads: (name, entity, heat node)
LOADS = (("obc", "obc", "obc"), ("housekeeping", "eps", "frame"), ("adcs", "adcs", "frame"),
         ("comms", "radio", "radio"), ("camera", "camera", "camera"), ("vat", "vat", "vat"),
         ("heater", "battery", "battery"), ("burn_xp", "wing.xp", "xp"),
         ("burn_xm", "wing.xm", "xm"), ("burn_antenna", "antenna", "zp"),
         ("obc_heater", "obc", "obc"))                       # phase 13: heating resistor on the OBC
N_LOADS = len(LOADS)
L_OBC, L_HK, L_ADCS, L_COMMS, L_CAM, L_VAT, L_HEAT, L_BXP, L_BXM, L_BANT, L_OBCH = range(N_LOADS)
OBC_MODES = ("full", "reduced", "light-sleep")
_MONTH = 30 * 86400.0


class EpsModule(SimModule):
    name = "eps"
    rate = 1.0
    order = 50
    params_used = ("battery.*", "eps.*", "mppt.*", "face.*", "wing.*", "obc.*", "camera.*",
                   "vat.*", "antenna.burn_*", "thermal.albedo", "thermal.earth_ir",
                   "sc.deployed", "sc.body_size")

    # ------------------------------------------------------------ declare
    def declare(self, tm):
        G = "power"
        add = tm.add
        self.o_psol = add("eps.p_solar", unit="mW", desc="Electrical power extracted from all cells (MPPT input)", group=G, entity="eps", truth_only=False)
        self.o_pav = add("eps.p_solar_avail", unit="mW", desc="Cell power available before curtailment (battery full / charge inhibited)", group=G, entity="eps")
        self.o_pbus = add("eps.p_bus_in", unit="mW", desc="Total MPPT output onto the bus", group=G, entity="eps", truth_only=False)
        self.o_pload = add("eps.p_load", unit="mW", desc="Total load draw on the battery bus (battery side, incl. converter losses)", group=G, entity="eps", truth_only=False)
        self.o_pdel = add("eps.p_delivered", unit="mW", desc="Total power delivered at the loads", group=G, entity="eps")
        self.o_pnet = add("eps.p_net", unit="mW", desc="Battery terminal power, + charging", group=G, entity="eps", truth_only=False)
        self.o_ploss = add("eps.p_conv_loss", unit="mW", desc="Total conversion loss (MPPTs + load converters)", group=G, entity="eps")
        self.o_pbl = add("eps.p_batt_loss", unit="mW", desc="Battery charge/discharge inefficiency + self-discharge", group=G, entity="battery")
        self.o_psur = add("eps.p_surplus", unit="mW", desc="Power surplus: available MPPT output (uncurtailed) minus the loads, not counting the OBC heater (drives its bleed mode)", group=G, entity="eps")
        self.o_pcur = add("eps.p_curtailed", unit="mW", desc="Cell power not extracted (battery full or charge inhibited)", group=G, entity="eps")
        self.o_gen = add("eps.p_gen_avg", unit="mW", desc="Orbit-average available generation (MPPT output, uncurtailed), running over one period", group=G, entity="eps")
        self.o_cons = add("eps.p_cons_avg", unit="mW", desc="Orbit-average consumption (battery side), running over one period", group=G, entity="eps")
        self.o_epos = add("eps.energy_positive", unit="-", desc="Orbit-average generation >= consumption", group=G, entity="eps", kind="bool")
        self.o_soc = add("eps.soc", unit="%", desc="Battery state of charge", group=G, entity="battery", truth_only=False)
        self.o_vb = add("eps.v_batt", unit="V", desc="Battery voltage (open-circuit curve, display only)", group=G, entity="battery", truth_only=False)
        self.o_eb = add("eps.e_batt", unit="Wh", desc="Battery stored energy", group=G, entity="battery")
        self.o_cut = add("eps.load_cutoff", unit="-", desc="Low-charge cutoff active (loads disconnected)", group=G, entity="battery", kind="bool", truth_only=False)
        self.o_efc = add("eps.batt_cycles", unit="-", desc="Battery equivalent full cycles (charge + discharge energy / twice the rated energy), including batt cycles_init", group=G, entity="battery", truth_only=False)
        self.o_ecap = add("eps.batt_capacity", unit="Wh", desc="Battery capacity after cycle fade", group=G, entity="battery", truth_only=False)
        self.o_rint = add("eps.batt_r", unit="mOhm", desc="Battery internal resistance at its temperature", group=G, entity="battery")
        self.o_lock = add("eps.batt_cold_lock", unit="%", desc="Share of the charge not usable because the battery is cold (the cutoff is reached earlier)", group=G, entity="battery")
        self.o_inh = add("eps.charge_inhibit", unit="-", desc="Charging inhibited (battery too cold)", group=G, entity="battery", kind="bool", truth_only=False)
        self.o_mppt = [add(f"eps.mppt_{k}.p_out", unit="mW", desc="MPPT output power", group=G, entity=f"mppt.{k}", truth_only=False) for k in PANELS]
        self.o_mppt_in = [add(f"eps.mppt_{k}.p_in", unit="mW", desc="MPPT input power (sum of its cells)", group=G, entity=f"mppt.{k}") for k in PANELS]
        self.o_panel = [add(f"eps.panel_{s}.p_out", unit="mW", desc=f"Electrical power extracted from the cells, {s}", group=G, entity=SURF_ENTITY[i]) for i, s in enumerate(SURFACES)]
        # phase 25: what the cells could give (before curtailment), so orientation tests work at full charge
        self.o_panel_av = [add(f"eps.panel_{s}.p_avail", unit="mW", desc=f"Electrical power the cells could give, {s} (before curtailment when the battery is full / charging inhibited)", group=G, entity=SURF_ENTITY[i], truth_only=False) for i, s in enumerate(SURFACES)]
        self.o_mppt_av = [add(f"eps.mppt_{k}.p_avail", unit="mW", desc="MPPT output available (before curtailment)", group=G, entity=f"mppt.{k}", truth_only=False) for k in PANELS]
        self.o_busav = add("eps.p_bus_avail", unit="mW", desc="Total MPPT output available onto the bus (before curtailment): the solar power the orientation gives", group=G, entity="eps", truth_only=False)
        self.o_qabs = [add(f"eps.panel_{s}.q_abs", unit="mW", desc=f"Absorbed Sun + albedo + Earth IR, {s} (heat before electrical extraction)", group="thermal", entity=SURF_ENTITY[i]) for i, s in enumerate(SURFACES)]
        self.o_load = [add(f"eps.load_{n}.p_batt", unit="mW", desc=f"Battery-side draw of load '{n}'", group=G, entity=e, truth_only=False) for n, e, _ in LOADS]
        # phase 16: energy each load drew / each surface's cells delivered over the last orbit (running window)
        self.o_eload = add("eps.e_orbit_load", unit="mWh", size=N_LOADS, desc="Energy drawn by each load (battery side) over the last orbit, running window of one period",
                           group=G, entity="eps", labels=[n for n, _, _ in LOADS])
        self.o_epanel = add("eps.e_orbit_panel", unit="mWh", size=N_SURF, desc="Energy extracted from the cells of each surface over the last orbit, running window of one period",
                            group=G, entity="eps", labels=list(SURFACES))
        self.o_epanel_av = add("eps.e_orbit_panel_avail", unit="mWh", size=N_SURF, desc="Energy the cells of each surface could have given over the last orbit (before curtailment), running window of one period",
                               group=G, entity="eps", labels=list(SURFACES))
        self.o_ebatt = add("eps.e_orbit_batt", unit="mWh", desc="Net battery energy over the last orbit (+ charged), running window of one period", group=G, entity="battery")
        self.o_cum = add("eps.heat_cum", unit="J", size=N_NODES, desc="Cumulative heat into each thermal node since mission start (for the thermal module)",
                         group="internal", entity="thermal", labels=list(NODES))
        for lst in (self.o_mppt, self.o_mppt_in, self.o_panel, self.o_qabs, self.o_load, self.o_panel_av, self.o_mppt_av):
            assert lst == list(range(lst[0], lst[0] + len(lst)))
        tm_ = self.ctx.tm
        self.i_flux, self.i_frac = tm_.offset("env.solar_flux"), tm_.offset("env.sun_fraction")
        self.i_il, self.i_vf = tm_.offset("illum.zp"), tm_.offset("illum.vf.zp")
        self.i_alb = tm_.offset("illum.albedo_cos")
        self.i_adcs = tm_.offset("adcs.p_demand")
        self.i_per = tm_.offset("orbit.period")
        self.i_T = None            # thermal and comms channels are declared after eps
        # phase 11 C: fault channels (declared earlier by the faults module; None without it)
        self.i_fmppt = tm_.offset("faults.mppt_dead") if "faults.mppt_dead" in {c.id for c in tm_.channels()} else None
        if self.i_fmppt is not None:
            self.i_fpanel, self.i_fpfac = tm_.offset("faults.panel"), tm_.offset("faults.panel_factor")
        self.mppt_warned = False

    # ------------------------------------------------------------ configure
    def configure(self):
        p = self.p
        tm = self.ctx.tm
        if self.i_T is None:
            self.i_T = tm.offset("thermal.t.zp")
            assert tm.offset(f"thermal.t.{NODES[-1]}") == self.i_T + N_NODES - 1
            self.i_heat = tm.offset("thermal.heater_on")
            self.i_oheat = tm.offset("thermal.obc_heater_on")       # phase 13
            self.i_comms, self.i_rf = tm.offset("comms.p_demand"), tm.offset("comms.p_rf")
        sp = surface_props(self.ctx.params)
        self.area = sp["area"]
        self.cell_area = sp["cell_area"]
        self.alpha, self.eps_ir = sp["alpha"], sp["eps"]
        self.enabled = sp["enabled"]
        if not p("sc.deployed"):   # batch 2: the wrapped antenna shades part of the cells while stowed
            en = np.array(self.enabled, dtype=float)
            for k in ("wing_xp_outer", "wing_xm_outer"):
                en[SURFACES.index(k)] *= 1.0 - p("eps.stowed_wing_cover")
            en[SURFACES.index("zm")] *= 1.0 - p("eps.stowed_zm_cover")
            self.enabled = en
        self.surf_node = sp["node"]
        # surface -> MPPT matrix (5 x 10), surface -> node (14 x 10)
        self.M_mppt = np.zeros((len(PANELS), N_SURF))
        for s, k in enumerate(sp["mppt"]):
            if k >= 0:
                self.M_mppt[k, s] = 1.0
        self.M_node = np.zeros((N_NODES, N_SURF))
        self.M_node[sp["node"], np.arange(N_SURF)] = 1.0
        self.mppt_eff = np.array([p(f"mppt.{k}.efficiency") for k in PANELS])
        # phase 11 C: surfaces of each panel option of faults.panel_degraded (faults.PANEL_OPTS[1:])
        self.panel_surf = [[SURFACES.index(x) for x in ((k,) if not k.startswith("wing") else (k + "_outer", k + "_inner"))]
                           for k in ("zm", "ym", "yp", "xp", "xm", "wing_xp", "wing_xm")]
        self.mppt_min = p("eps.mppt_min_input")   # phase 4: MPPT start-up minimum
        self.eta0, self.tco, self.tref = p("eps.cell_eff"), p("eps.cell_eff_tcoef"), p("eps.cell_t_ref")
        self.albedo, self.q_ir = p("thermal.albedo"), p("thermal.earth_ir")
        ce = p("eps.conv_eff")
        f = lambda s: ce ** -int(s)          # battery-side multiplier  # noqa: E731
        # loads: P at load (W) and battery-side multiplier
        self.obc_mode = OBC_MODES.index(p("obc.mode"))
        self.obc = [(p("obc.p_active"), f(p("obc.p_active_stages"))),
                    (p("obc.p_reduced"), f(p("obc.p_reduced_stages"))),
                    (p("obc.p_sleep"), f(p("obc.p_sleep_stages")))]
        self.obc_duty = p("obc.reduced_duty")
        self.hk = (p("eps.p_housekeeping"), f(p("eps.p_housekeeping_stages")))
        self.m_adcs, self.m_comms = f(p("eps.adcs_stages")), f(p("eps.comms_stages"))
        self.cam = (p("camera.p_capture") * p("camera.capture_duty"), f(p("camera.p_capture_stages")))
        man = str(p("vat.manual"))   # phase 5: manual override of the thruster duty
        duty = 1.0 if man in ("on", "prograde") else 0.0 if man == "off" else p("vat.duty")
        # batch 2b: the charging draw follows the pulse rate: energy per pulse x pulses per second.
        # All of it is dissipated in the VAT node (load heat), so heat follows the rate too.
        p_fire = p("vat.e_pulse") * p("vat.pulse_rate")
        self.vat = (p_fire * duty, f(p("vat.p_charge_stages")))
        self.vat_gated = man == "prograde"    # phase 21: draws only while a charge cycle runs (ops.vat_state)
        if man == "auto":                      # batch 2b: auto (sequencer or auto thrust task): draw while ops says charging
            self.vat, self.vat_gated = (p_fire, f(p("vat.p_charge_stages"))), True
        if getattr(self, "i_vst", None) is None:   # -1: no ops module (no gating)
            self.i_vst = self.ctx.tm.offset("ops.vat_state") if "ops.vat_state" in {c.id for c in self.ctx.tm.channels()} else -1
        self.heater = (p("battery.heater_power"), f(p("battery.heater_stages")))
        self.obc_heater = (p("obc.heater_power"), f(p("obc.heater_stages")))     # phase 13
        self.burn = [(p(f"{e}.burn_power") if p(f"{e}.burn_on") else 0.0, f(p(f"{e}.burn_stages")))
                     for e in ("wing.xp", "wing.xm", "antenna")]
        # batch 2: passive draw per subsystem (battery side, every mode) added to its load
        q = np.zeros(N_LOADS)
        q[L_HK], q[L_ADCS], q[L_OBC] = p("eps.q_eps"), p("eps.q_adcs"), p("eps.q_obc")
        q[L_COMMS], q[L_CAM], q[L_VAT] = p("eps.q_radio"), p("eps.q_camera"), p("eps.q_vat")
        self.q_load = q
        self.M_load = np.zeros((N_NODES, N_LOADS))
        self.M_load[[NODE[n] for _, _, n in LOADS], np.arange(N_LOADS)] = 1.0
        self.loss_node = NODE[p("eps.loss_node")]
        # battery
        self.e_cap0 = p("battery.capacity") * p("battery.v_nom")     # C * V = J, rated
        self.fade = p("battery.fade_per_100") / 100.0                 # capacity lost per equivalent full cycle
        self.efc = p("battery.cycles_init")
        self.e_cap = self.e_cap0 * max(0.3, 1.0 - self.fade * self.efc)
        self.cap_tc, self.r0, self.r_tc = p("battery.cap_tcoef"), p("battery.r_int"), p("battery.r_tcoef")
        self.mppt_tc = p("eps.mppt_tcoef")
        self.eta_c, self.eta_d = p("battery.charge_eff"), p("battery.discharge_eff")
        self.p_chg_max = p("battery.p_charge_max")
        self.soc_max = p("battery.soc_max")
        self.t_chg_min = p("battery.charge_min_temp")
        self.soc_cut, self.soc_rec = p("battery.soc_cutoff"), p("battery.soc_reconnect")
        self.k_sd = p("battery.self_discharge") / _MONTH
        self.ocv = [float(x) for x in p("battery.ocv_curve")]
        self.soc0 = p("battery.soc_init")
        # work arrays
        self.P_load = np.zeros(N_LOADS)
        self.m_load = np.ones(N_LOADS)
        self.heat_load = np.zeros(N_LOADS)

    # ------------------------------------------------------------ reset
    def reset(self):
        self.E = self.soc0 * self.e_cap
        self.cutoff = self.E <= self.soc_cut * self.e_cap
        self.inhibit = False
        per = self.ctx.tm.v[self.i_per]
        n = int(round(per / self.rate)) if per > 0 else 5700
        self.avg_n = max(1, n)
        self.buf_gen = np.zeros(self.avg_n)
        self.buf_cons = np.zeros(self.avg_n)
        self.avg_i = self.avg_cnt = 0
        self.sum_gen = self.sum_cons = 0.0
        self.buf_e = np.zeros((self.avg_n, N_LOADS + N_SURF + 1 + N_SURF))    # phase 16: per-step energy (J); phase 25: + available per surface
        self.sum_e = np.zeros(N_LOADS + N_SURF + 1 + N_SURF)
        v = self.ctx.tm.v
        v[self.o_cum:self.o_cum + N_NODES] = 0.0
        self._publish_batt()

    # ------------------------------------------------------------ step
    def step(self, t, dt):
        v = self.ctx.tm.v
        g = v.item
        S = g(self.i_flux)
        direct = S * g(self.i_frac) * v[self.i_il:self.i_il + N_SURF]
        vf = v[self.i_vf:self.i_vf + N_SURF]
        alb = (self.albedo * S * g(self.i_alb)) * vf
        sw = direct + alb                                     # W/m^2 shortwave on surface
        T = v[self.i_T:self.i_T + N_NODES]
        eta = self.eta0 * (1.0 + self.tco * (T[self.surf_node] - self.tref))
        np.maximum(eta, 0.0, out=eta)
        p_av = sw * self.cell_area * eta * self.enabled      # W per surface
        q_abs = sw * self.area * self.alpha + (self.q_ir * self.area * self.eps_ir) * vf
        if self.i_fmppt is not None:     # phase 11 C: dead MPPT, degraded panel
            p_av = self._panel_faults(g, p_av)
        in_av = self.M_mppt @ p_av
        if self.mppt_min > 0.0:   # phase 4: an MPPT below its start-up input delivers nothing
            on = (in_av >= self.mppt_min).astype(float)
            p_av = p_av * (on @ self.M_mppt)
            in_av = in_av * on
        eff_k = self.mppt_eff * (1.0 + self.mppt_tc * (T[self.loss_node] - 298.15)) if self.mppt_tc else self.mppt_eff
        bus_av = float(eff_k @ in_av)

        # ---- loads
        P, m = self.P_load, self.m_load
        if self.cutoff:
            P[:] = 0.0
            p_rf = 0.0
        else:
            mode = self.obc_mode
            if mode == 2:   # light sleep with a duty of reduced-clock activity
                d = self.obc_duty
                (pr, mr), (ps, ms) = self.obc[1], self.obc[2]
                P[L_OBC] = (1 - d) * ps + d * pr
                m[L_OBC] = ((1 - d) * ps * ms + d * pr * mr) / P[L_OBC] if P[L_OBC] > 0 else 1.0
            else:
                P[L_OBC], m[L_OBC] = self.obc[mode]
            P[L_HK], m[L_HK] = self.hk
            P[L_ADCS], m[L_ADCS] = max(0.0, g(self.i_adcs)), self.m_adcs
            P[L_COMMS], m[L_COMMS] = max(0.0, g(self.i_comms)), self.m_comms
            P[L_CAM], m[L_CAM] = self.cam
            P[L_VAT], m[L_VAT] = self.vat
            if self.vat_gated and self.i_vst >= 0 and round(g(self.i_vst)) != 1:
                P[L_VAT] = 0.0
            P[L_HEAT], m[L_HEAT] = (self.heater if g(self.i_heat) > 0.5 else (0.0, 1.0))
            P[L_BXP], m[L_BXP] = self.burn[0]
            P[L_BXM], m[L_BXM] = self.burn[1]
            P[L_BANT], m[L_BANT] = self.burn[2]
            P[L_OBCH], m[L_OBCH] = (self.obc_heater if g(self.i_oheat) > 0.5 else (0.0, 1.0))
            p_rf = min(max(0.0, g(self.i_rf)), P[L_COMMS])
            P += self.q_load / m      # batch 2: passive draw, battery side
        draw = P * m
        p_out = float(draw.sum())
        p_del = float(P.sum())

        # ---- battery
        E, Ecap = self.E, self.e_cap
        T_b = T[NODE["battery"]]
        inhibit = T_b < self.t_chg_min
        surplus = bus_av - p_out
        if surplus >= 0.0:
            room = self.soc_max * Ecap - E
            acc = 0.0 if (inhibit or room <= 0.0) else min(self.p_chg_max, room / (self.eta_c * dt))
            p_chg = min(surplus, acc)
            bus_in = p_out + p_chg
            c = bus_in / bus_av if bus_av > 0.0 else 0.0
            dE = self.eta_c * p_chg * dt
            p_bl = (1.0 - self.eta_c) * p_chg
        else:
            c = 1.0
            bus_in = bus_av
            p_dis = -surplus
            dE = -p_dis / self.eta_d * dt
            p_bl = p_dis * (1.0 / self.eta_d - 1.0)
        # batch 2b: internal resistance, higher when cold (I = P / OCV); its loss heats the battery
        dTb = 298.15 - T_b
        r_b = self.r0 * math.exp(self.r_tc * dTb) if dTb > 0.0 else self.r0
        p_b = p_chg if surplus >= 0.0 else p_dis
        vo = self._ocv(E / Ecap)
        p_r = (p_b / vo) ** 2 * r_b if vo > 0.0 else 0.0
        dE -= p_r * dt
        p_bl += p_r
        self.r_b = r_b
        # batch 2b: capacity fade with equivalent full cycles
        self.efc += abs(dE) / (2.0 * self.e_cap0)
        self.e_cap = Ecap = self.e_cap0 * max(0.3, 1.0 - self.fade * self.efc)
        p_sd = self.k_sd * E
        E = E + dE - p_sd * dt
        if E < 0.0:
            E = 0.0          # only reachable with soc_cutoff = 0 (listed as not handled)
        E = min(E, Ecap)
        self.E = E
        p_bl += p_sd

        p_ext = p_av * c
        in_k = in_av * c
        out_k = in_k * eff_k
        p_mppt_loss = float((in_k - out_k).sum())
        p_conv = p_mppt_loss + (p_out - p_del)

        # ---- heat into thermal nodes (W) -> cumulative energy
        hl = self.heat_load
        hl[:] = P
        hl[L_COMMS] -= p_rf
        heat = self.M_node @ (q_abs - p_ext) + self.M_load @ hl
        heat[self.loss_node] += p_conv
        heat[NODE["battery"]] += p_bl
        o = self.o_cum
        v[o:o + N_NODES] += heat * dt

        # ---- events: cutoff / reconnect / charge inhibit
        soc = E / Ecap
        ev = self.ctx.events
        self.lock = min(0.9, max(0.0, self.cap_tc * (298.15 - T_b)))   # batch 2b: cold battery: cutoff reached earlier
        if not self.cutoff and soc <= self.soc_cut + self.lock:
            self.cutoff = True
            ev.log("eps", f"Low-charge cutoff at SOC {soc*100:.1f} %: all loads disconnected",
                   source=self.name, level="warn")
        elif self.cutoff and soc >= self.soc_rec:
            self.cutoff = False
            ev.log("eps", f"SOC {soc*100:.1f} %: loads reconnected", source=self.name)
        if inhibit != self.inhibit:
            self.inhibit = inhibit
            ev.log("eps", (f"Charging inhibited, battery {T_b-273.15:.1f} degC" if inhibit
                           else f"Charging allowed again, battery {T_b-273.15:.1f} degC"), source=self.name,
                   level="warn" if inhibit else "info")

        # ---- orbit averages
        i = self.avg_i
        self.sum_gen += bus_av - self.buf_gen[i]
        self.sum_cons += p_out - self.buf_cons[i]
        self.buf_gen[i], self.buf_cons[i] = bus_av, p_out
        self.avg_i = (i + 1) % self.avg_n
        if self.avg_cnt < self.avg_n:
            self.avg_cnt += 1
        gen, cons = self.sum_gen / self.avg_cnt, self.sum_cons / self.avg_cnt
        e = np.concatenate((draw, p_ext, [bus_in - p_out], p_av)) * dt         # phase 16: orbit energy per load / surface (25: + available)
        self.sum_e += e - self.buf_e[i]
        self.buf_e[i] = e

        # ---- publish
        v[self.o_psol] = float(p_ext.sum())
        v[self.o_pav] = float(p_av.sum())
        v[self.o_pbus] = bus_in
        v[self.o_pload] = p_out
        v[self.o_pdel] = p_del
        v[self.o_pnet] = bus_in - p_out
        v[self.o_ploss] = p_conv
        v[self.o_pbl] = p_bl
        v[self.o_pcur] = float(p_av.sum()) - float(p_ext.sum())
        v[self.o_psur] = bus_av - (p_out - float(draw[L_OBCH]))     # phase 13: for the OBC heater bleed mode
        v[self.o_gen], v[self.o_cons] = gen, cons
        v[self.o_epos] = 1.0 if gen >= cons else 0.0
        nk = len(PANELS)
        v[self.o_mppt[0]:self.o_mppt[0] + nk] = out_k          # contiguous blocks (asserted in declare)
        v[self.o_mppt_in[0]:self.o_mppt_in[0] + nk] = in_k
        v[self.o_panel[0]:self.o_panel[0] + N_SURF] = p_ext
        v[self.o_qabs[0]:self.o_qabs[0] + N_SURF] = q_abs
        v[self.o_load[0]:self.o_load[0] + N_LOADS] = draw
        v[self.o_eload:self.o_eload + N_LOADS] = np.maximum(self.sum_e[:N_LOADS], 0.0)
        v[self.o_epanel:self.o_epanel + N_SURF] = np.maximum(self.sum_e[N_LOADS:N_LOADS + N_SURF], 0.0)
        v[self.o_ebatt] = float(self.sum_e[N_LOADS + N_SURF])
        b = N_LOADS + N_SURF + 1
        v[self.o_epanel_av:self.o_epanel_av + N_SURF] = np.maximum(self.sum_e[b:b + N_SURF], 0.0)
        v[self.o_panel_av[0]:self.o_panel_av[0] + N_SURF] = p_av
        v[self.o_mppt_av[0]:self.o_mppt_av[0] + nk] = in_av * self.mppt_eff
        v[self.o_busav] = bus_av
        self._publish_batt()

    def _panel_faults(self, g, p_av):
        """Phase 11 C: a degraded panel delivers panel_factor of its output; a dead MPPT's cells
        deliver nothing (that sunlight stays on the panel as heat, like an MPPT below its minimum)."""
        kp = int(g(self.i_fpanel))
        if kp > 0:
            p_av = p_av.copy()
            p_av[self.panel_surf[kp - 1]] *= g(self.i_fpfac)
        km = int(g(self.i_fmppt)) - 1
        if km >= 0:
            would = float(self.M_mppt[km] @ p_av)
            p_av = p_av * (1.0 - self.M_mppt[km])
            if not self.mppt_warned and would >= max(self.mppt_min, 1e-6):
                self.mppt_warned = True     # observable consequence: no output with its cells in the Sun
                self.ctx.events.log("eps", f"MPPT {PANELS[km]}: no output with {would * 1e3:.0f} mW of sunlight on its cells",
                                    source=self.name, level="warn", data={"mppt": PANELS[km]})
        else:
            self.mppt_warned = False
        return p_av

    def _ocv(self, soc):
        x = min(max(soc, 0.0), 1.0) * (len(self.ocv) - 1)
        i = min(int(x), len(self.ocv) - 2)
        return self.ocv[i] + (x - i) * (self.ocv[i + 1] - self.ocv[i])

    def _publish_batt(self):
        v = self.ctx.tm.v
        v[self.o_efc] = self.efc
        v[self.o_ecap] = self.e_cap
        v[self.o_rint] = getattr(self, "r_b", self.r0)
        v[self.o_lock] = getattr(self, "lock", 0.0)
        soc = self.E / self.e_cap
        v[self.o_soc] = soc
        v[self.o_eb] = self.E
        x = min(max(soc, 0.0), 1.0) * (len(self.ocv) - 1)
        i = min(int(x), len(self.ocv) - 2)
        v[self.o_vb] = self.ocv[i] + (x - i) * (self.ocv[i + 1] - self.ocv[i])
        v[self.o_cut] = 1.0 if self.cutoff else 0.0
        v[self.o_inh] = 1.0 if self.inhibit else 0.0
