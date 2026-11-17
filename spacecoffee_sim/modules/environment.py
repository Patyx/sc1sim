"""Environment: Sun position, Earth rotation, eclipse, beta angle, density."""
from __future__ import annotations

import math

from ..core.module import SimModule
from ..physics import astro
from ..physics.orbit import density

ECLIPSE_STATES = ["sunlit", "penumbra", "umbra"]


class EnvironmentModule(SimModule):
    name = "env"
    rate = 1.0
    order = 20
    params_used = ("env.*",)

    def declare(self, tm):
        E, G = "env", "environment"
        self.o_sun = tm.add("env.sun_eci", unit="-", size=3, desc="Sun unit vector, ECI", group=G, entity=E, labels=["x", "y", "z"])
        self.o_sund = tm.add("env.sun_dist", unit="km", desc="Earth-Sun distance", group=G, entity=E)
        self.o_frac = tm.add("env.sun_fraction", unit="%", desc="Visible fraction of solar disc (100 = full Sun)", group=G, entity=E, init=1.0)
        self.o_ecl = tm.add("env.eclipse", unit="-", desc="Illumination state", group=G, entity=E, kind="enum", enum=ECLIPSE_STATES)
        self.o_flux = tm.add("env.solar_flux", unit="W/m^2", desc="Solar irradiance at the satellite, unshadowed", group=G, entity=E)
        self.o_beta = tm.add("env.beta", unit="deg", desc="Beta angle (Sun vs orbit plane)", group=G, entity=E)
        self.o_gmst = tm.add("env.gmst", unit="deg", desc="Greenwich mean sidereal time", group=G, entity=E)
        self.o_rho = tm.add("env.density", unit="kg/m^3", desc="Atmospheric density at satellite", group=G, entity=E)
        self.o_lst = tm.add("env.lst", unit="h", desc="Mean local solar time at sub-satellite point", group=G, entity=E)
        tm_ = self.ctx.tm
        self.i_r = tm_.offset("orbit.r_eci")
        self.i_v = tm_.offset("orbit.v_eci")
        self.i_alt = tm_.offset("orbit.alt")

    def configure(self):
        self.s0 = self.p("env.solar_constant")
        self.rho_scale = self.p("env.density_scale")
        self.penumbra_lo = 1e-6

    def reset(self):
        self.state = -1
        self._compute(self.ctx.clock.t, log=False)

    def step(self, t, dt):
        self._compute(t + dt, log=True)

    def _compute(self, t, log):
        v = self.ctx.tm.v
        sx, sy, sz, d = astro.sun_eci(t)
        rx, ry, rz = v[self.i_r], v[self.i_r + 1], v[self.i_r + 2]
        frac = astro.sun_visible_fraction(rx, ry, rz, sx, sy, sz, d)
        v[self.o_sun], v[self.o_sun + 1], v[self.o_sun + 2] = sx, sy, sz
        v[self.o_sund] = d
        v[self.o_frac] = frac
        st = 0 if frac >= 1.0 - 1e-9 else (2 if frac <= self.penumbra_lo else 1)
        v[self.o_ecl] = st
        v[self.o_flux] = self.s0 * (astro.AU / d) ** 2
        vx, vy, vz = v[self.i_v], v[self.i_v + 1], v[self.i_v + 2]
        hx, hy, hz = ry * vz - rz * vy, rz * vx - rx * vz, rx * vy - ry * vx
        hn = math.sqrt(hx * hx + hy * hy + hz * hz) or 1.0
        v[self.o_beta] = math.asin(max(-1.0, min(1.0, (hx * sx + hy * sy + hz * sz) / hn)))
        th = astro.gmst(t)
        v[self.o_gmst] = th
        v[self.o_rho] = density(v[self.i_alt]) * self.rho_scale
        # mean local solar time: angle between satellite RA and Sun RA
        dra = math.atan2(ry, rx) - math.atan2(sy, sx)
        v[self.o_lst] = ((dra / math.pi * 12.0 + 12.0) % 24.0) * 3600.0
        if log and st != self.state and self.state >= 0:
            self.ctx.events.log("eclipse", f"{ECLIPSE_STATES[self.state]} -> {ECLIPSE_STATES[st]}",
                                source=self.name, data={"state": st})
        self.state = st
