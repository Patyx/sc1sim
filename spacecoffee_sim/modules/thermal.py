"""Thermal network (replaces ThermalStub): 14 lumped nodes (six faces, two
wings, battery, computer, radio, camera, thruster, frame).

Heat inputs come from ``eps.heat_cum`` (cumulative J per node, written by the
eps module every second: absorbed Sun/albedo/Earth IR minus extracted
electrical power on each surface, load dissipation, conversion and battery
losses). This module differences it over its own step, so energy is passed
over exactly at any step length. Radiation to space and conduction are
integrated implicitly (physics/thermal_net.py). The battery heater thermostat
lives here; the eps module draws its power while ``thermal.heater_on`` is set.
"""
from __future__ import annotations

import numpy as np

from ..core.module import SimModule
from ..physics import astro
from ..physics.illumination import earth_view_factor
from ..physics.illumination import N_SURF
from ..physics.thermal_net import N_NODES, NODE, NODES, SIGMA, ThermalNetwork
from .illum import surface_props

_ENT = {"zp": "face.zp", "zm": "face.zm", "yp": "face.yp", "ym": "face.ym", "xp": "face.xp",
        "xm": "face.xm", "wing_xp": "wing.xp", "wing_xm": "wing.xm", "battery": "battery",
        "obc": "obc", "radio": "radio", "camera": "camera", "vat": "vat", "frame": "thermal",
        "antenna": "antenna"}
_FACES = ("zp", "zm", "yp", "ym", "xp", "xm")
_INTERNAL = ("battery", "obc", "radio", "camera", "vat", "frame")


class ThermalModule(SimModule):
    name = "thermal"
    rate = 5.0
    order = 60
    params_used = ("sc.t_init", "sc.deployed", "sc.body_size", "face.*", "wing.*", "thermal.*", "antenna.*",
                   "battery.heater_setpoint", "battery.heater_hyst", "battery.heater_enabled", "battery.heater_mode")

    def declare(self, tm):
        G = "thermal"
        self.o_t = None
        for i, n in enumerate(NODES):
            o = tm.add(f"thermal.t.{n}", unit="degC", desc=f"Node temperature: {n}", group=G,
                       entity=_ENT[n], truth_only=n not in ("battery", "obc", "radio"))
            self.o_t = o if i == 0 else self.o_t
            assert o == self.o_t + i
        self.o_tb = tm.add("thermal.t_batt", unit="degC", desc="Battery temperature", group=G, entity="battery", truth_only=False)
        self.o_tbody = tm.add("thermal.t_body", unit="degC", desc="Body structure (frame) temperature", group=G, entity="sc", truth_only=False)
        self.o_heat = tm.add("thermal.heater_on", unit="-", desc="Battery heater thermostat state", group=G, entity="battery", kind="bool", truth_only=False)
        self.o_qin = tm.add("thermal.q_in", unit="mW", desc="Total heat input (absorbed environment - extracted electrical + dissipation)", group=G, entity="thermal")
        self.o_qrad = tm.add("thermal.q_rad", unit="mW", desc="Total heat radiated to space", group=G, entity="thermal")
        self.o_est = tm.add("thermal.e_stored", unit="J", desc="Stored thermal energy relative to t_init: sum C (T - t_init)", group=G, entity="thermal")
        self.i_cum = tm.offset("eps.heat_cum")
        # phase 4: inputs for the antenna node's own environment heat
        self.i_sun, self.i_nad = tm.offset("att.sun_b"), tm.offset("att.nadir_b")
        self.i_flux, self.i_frac = tm.offset("env.solar_flux"), tm.offset("env.sun_fraction")
        self.i_alb, self.i_alt = tm.offset("illum.albedo_cos"), tm.offset("orbit.alt")
        self.T = None

    def configure(self):
        p = self.p
        sp = surface_props(self.ctx.params)
        C = np.zeros(N_NODES)
        for f in _FACES:
            C[NODE[f]] = p(f"face.{f}.mass") * p(f"face.{f}.cp")
        for w in ("xp", "xm"):
            C[NODE["wing_" + w]] = p(f"wing.{w}.mass") * p(f"wing.{w}.cp")
        for n in _INTERNAL:
            C[NODE[n]] = p(f"thermal.m_{n}") * p(f"thermal.cp_{n}")
        # phase 4: tape antenna node (two elements, mass from geometry and density)
        ant_area = 2.0 * p("antenna.element_len") * p("antenna.tape_width")       # one side, m^2
        m_ant = ant_area * p("antenna.thickness") * p("antenna.density")
        C[NODE["antenna"]] = m_ant * p("antenna.cp")
        self.ant_area, self.ant_alpha, self.ant_eps = ant_area, p("antenna.alpha"), p("antenna.eps")
        self.albedo, self.q_ir = p("thermal.albedo"), p("thermal.earth_ir")
        self.ant_deployed = bool(p("sc.deployed"))
        fr = NODE["frame"]
        links = [(NODE[f], fr, p(f"face.{f}.g_frame")) for f in _FACES]
        stowed = sp["covered"]
        for k, w in enumerate(("xp", "xm")):
            g = p(f"wing.{w}.thermal_link") + (p("thermal.g_stowed") if stowed[4 + k] else 0.0)
            links.append((NODE["wing_" + w], NODE[w], g))
        links += [(NODE["battery"], fr, p("thermal.g_battery")), (NODE["obc"], fr, p("thermal.g_obc")),
                  (NODE["radio"], NODE["zp"], p("thermal.g_radio")),
                  (NODE["camera"], fr, p("thermal.g_camera")), (NODE["vat"], NODE["zm"], p("thermal.g_vat")),
                  (NODE["antenna"], NODE["zp"], p("antenna.g_face"))]   # phase 4
        # phase 5: internal radiative exchange (simple): each face's inner side exchanges with the
        # internal nodes; its area is split by the internal radiating areas thermal.rad_areas.
        # Linearised about thermal.rad_t_ref: G = 4 sigma eps_eff A T_ref^3, eps_eff = e / (2 - e)
        # (two grey surfaces of emissivity e). Symmetric links keep the energy bookkeeping closed.
        if p("thermal.rad_internal"):
            e = p("thermal.eps_interior")
            e_eff = e / (2.0 - e) if e > 0 else 0.0
            tr = p("thermal.rad_t_ref")
            bx, by, bz = p("sc.body_size")
            a_face = {"zp": bx * by, "zm": bx * by, "yp": bx * bz, "ym": bx * bz, "xp": by * bz, "xm": by * bz}
            a_int = np.array(p("thermal.rad_areas"), float)
            w = a_int / a_int.sum() if a_int.sum() > 0 else a_int
            for f in _FACES:
                for j, n in enumerate(_INTERNAL):
                    g = 4.0 * SIGMA * e_eff * a_face[f] * w[j] * tr ** 3
                    if g > 0:
                        links.append((NODE[f], NODE[n], g))
        k_rad = np.zeros(N_NODES)
        for s in range(N_SURF):
            if not stowed[s]:
                k_rad[sp["node"][s]] += SIGMA * sp["eps"][s] * sp["area"][s]
        if self.ant_deployed:   # phase 4: both tape sides radiate (stowed: wrapped, conduction only)
            k_rad[NODE["antenna"]] += SIGMA * self.ant_eps * 2.0 * ant_area
        self.C = C
        self.net = ThermalNetwork(C, links, k_rad, p("thermal.t_space"))
        self.t_init = p("sc.t_init")
        self.set_on = p("battery.heater_setpoint")
        self.set_off = self.set_on + p("battery.heater_hyst")
        self.heater_enabled = bool(p("battery.heater_enabled"))
        self.heater_mode = str(p("battery.heater_mode"))   # phase 5: auto | on | off
        masses = (sum(p(f"face.{f}.mass") for f in _FACES) + p("wing.xp.mass") + p("wing.xm.mass")
                  + sum(p(f"thermal.m_{n}") for n in _INTERNAL) + m_ant)
        if abs(masses - p("sc.mass")) > 0.01 * p("sc.mass"):
            self.ctx.events.log("warn", f"Thermal node masses sum to {masses*1e3:.1f} g, sc.mass is "
                                f"{p('sc.mass')*1e3:.1f} g", source=self.name, level="warn")

    def reset(self):
        self.T = np.full(N_NODES, self.t_init)
        self.heater = False
        self.cum_last = self.ctx.tm.v[self.i_cum:self.i_cum + N_NODES].copy()
        self.e_stored = 0.0
        self._publish(0.0, 0.0)

    def step(self, t, dt):
        v = self.ctx.tm.v
        cum = v[self.i_cum:self.i_cum + N_NODES]
        Q = (cum - self.cum_last) / dt
        self.cum_last[:] = cum
        Q[NODE["antenna"]] += self._antenna_env(v)   # phase 4
        T0 = self.T
        T1 = self.net.step(T0, Q, dt)
        self.e_stored += float(np.dot(self.C, T1 - T0))
        self.T = T1
        tb = T1[NODE["battery"]]
        was = self.heater
        if self.heater_mode == "on":        # phase 5 manual override
            self.heater = True
        elif self.heater_mode == "off" or not self.heater_enabled:
            self.heater = False
        elif tb < self.set_on:
            self.heater = True
        elif tb > self.set_off:
            self.heater = False
        if self.heater != was:   # phase 4: heater switching is a logged event
            self.ctx.events.log("thermal", f"Battery heater {'ON' if self.heater else 'OFF'} at {tb - 273.15:.1f} degC",
                                source=self.name)
        self._publish(float(Q.sum()), self.net.q_rad)

    def _antenna_env(self, v) -> float:
        """Phase 4: absorbed Sun, albedo and Earth IR on the tape (W). Tape plane
        normals are body +/-Z; no shadowing by the body or wings."""
        if not self.ant_deployed:
            return 0.0
        g = v.item
        sz, nz = g(self.i_sun + 2), g(self.i_nad + 2)
        S, f = g(self.i_flux), g(self.i_frac)
        H = (astro.RE + max(g(self.i_alt), 1.0)) / astro.RE
        F = earth_view_factor(nz, H) + earth_view_factor(-nz, H)     # both sides
        A = self.ant_area
        sw = S * f * abs(sz) * A + self.albedo * S * g(self.i_alb) * F * A
        return self.ant_alpha * sw + self.ant_eps * self.q_ir * F * A

    def _publish(self, q_in, q_rad):
        v = self.ctx.tm.v
        o = self.o_t
        v[o:o + N_NODES] = self.T
        v[self.o_tb] = self.T[NODE["battery"]]
        v[self.o_tbody] = self.T[NODE["frame"]]
        v[self.o_heat] = 1.0 if self.heater else 0.0
        v[self.o_qin] = q_in
        v[self.o_qrad] = q_rad
        v[self.o_est] = self.e_stored
