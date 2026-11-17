"""Orbit module: numerical propagation (two-body + J2 + drag, RK4).

Initial orbit (read at mission start, see ``orbit.*`` in mission.yaml):
* ``init_mode = ltan``: circular orbit at ``altitude``; inclination is the
  sun-synchronous one when ``sso_auto`` is true (else ``inclination``); RAAN
  from ``ltan``; position ``arg_lat`` past the ascending node.
* ``init_mode = keplerian``: ``sma, ecc, inc, raan, argp, ta``.
"""
from __future__ import annotations

import math

import numpy as np

from ..core.module import SimModule
from ..physics import astro
from ..physics.orbit import RK4


class OrbitModule(SimModule):
    name = "orbit"
    rate = 1.0
    order = 10
    params_used = ("orbit.*", "env.density_scale")

    def declare(self, tm):
        E, G = "orbit", "orbit"
        self.o_r = tm.add("orbit.r_eci", unit="km", size=3, desc="Position, ECI", group=G, entity=E, labels=["x", "y", "z"])
        self.o_v = tm.add("orbit.v_eci", unit="km/s", size=3, desc="Velocity, ECI", group=G, entity=E, labels=["x", "y", "z"])
        self.o_ts = tm.add("orbit.t_state", unit="s", desc="Epoch of r/v (s since J2000)", group="internal", entity=E)
        self.o_lat = tm.add("orbit.lat", unit="deg", desc="Geodetic latitude", group=G, entity=E)
        self.o_lon = tm.add("orbit.lon", unit="deg", desc="Longitude", group=G, entity=E)
        self.o_alt = tm.add("orbit.alt", unit="km", desc="Geodetic altitude", group=G, entity=E)
        self.o_spd = tm.add("orbit.speed", unit="km/s", desc="Inertial speed", group=G, entity=E)
        self.o_a = tm.add("orbit.sma", unit="km", desc="Osculating semi-major axis", group=G, entity=E)
        self.o_e = tm.add("orbit.ecc", unit="-", desc="Osculating eccentricity", group=G, entity=E)
        self.o_i = tm.add("orbit.inc", unit="deg", desc="Osculating inclination", group=G, entity=E)
        self.o_raan = tm.add("orbit.raan", unit="deg", desc="Osculating RAAN", group=G, entity=E)
        self.o_u = tm.add("orbit.arg_lat", unit="deg", desc="Argument of latitude", group=G, entity=E)
        self.o_per = tm.add("orbit.period", unit="min", desc="Keplerian period from osculating a", group=G, entity=E)

    def configure(self):
        bc = self.p("orbit.ballistic_coeff")
        self.inv_bc = (1.0 / bc) if (self.p("orbit.drag_enabled") and bc > 0) else 0.0
        self.rho_scale = self.p("env.density_scale")

    def reset(self):
        t = self.ctx.clock.t
        if self.p("orbit.init_mode") == "keplerian":
            a, e = self.p("orbit.sma"), self.p("orbit.ecc")
            r, v = astro.kep_to_cart(a, e, self.p("orbit.inc"), self.p("orbit.raan"),
                                     self.p("orbit.argp"), self.p("orbit.ta"))
        else:
            a = astro.RE + self.p("orbit.altitude")
            inc = astro.sso_inclination(a) if self.p("orbit.sso_auto") else self.p("orbit.inclination")
            raan = astro.raan_from_ltan(t, self.p("orbit.ltan") / 3600.0)
            r, v = astro.kep_to_cart(a, 0.0, inc, raan, 0.0, self.p("orbit.arg_lat"))
        self.y = np.concatenate([r, v])
        self.rk = RK4()
        self.t_state = t
        self._publish()
        _, _, i, raan, _, _ = astro.cart_to_kep(r, v)
        self.ctx.events.log("mission", f"Orbit initialised: a={a/1e3:.1f} km, i={math.degrees(i):.3f} deg, "
                                       f"RAAN={math.degrees(raan):.2f} deg", source=self.name)

    def step(self, t, dt):
        self.rk.step(t, self.y, dt, self.inv_bc, self.rho_scale)
        self.t_state = t + dt
        self._publish()

    # ---- ops (phase 3): thruster delta-V, applied by modules/ops.py -----
    def add_dv(self, dv) -> None:
        """Add an ECI velocity change (m/s) to the current state."""
        self.y[3] += dv[0]
        self.y[4] += dv[1]
        self.y[5] += dv[2]

    # ---- used by Ephemeris and other modules
    def state_vector(self) -> np.ndarray:
        return self.y.copy()

    def period(self) -> float:
        r = math.sqrt(self.y[0] ** 2 + self.y[1] ** 2 + self.y[2] ** 2)
        v2 = self.y[3] ** 2 + self.y[4] ** 2 + self.y[5] ** 2
        a = 1.0 / (2.0 / r - v2 / astro.MU)
        return 2 * math.pi * math.sqrt(a ** 3 / astro.MU)

    def _publish(self):
        v = self.ctx.tm.v
        y = self.y
        v[self.o_r:self.o_r + 3] = y[:3]
        v[self.o_v:self.o_v + 3] = y[3:]
        v[self.o_ts] = self.t_state
        th = astro.gmst(self.t_state)
        lat, lon, h = astro.ecef_to_geodetic(*astro.eci_to_ecef(y[0], y[1], y[2], th))
        v[self.o_lat], v[self.o_lon], v[self.o_alt] = lat, lon, h
        v[self.o_spd] = math.sqrt(y[3] ** 2 + y[4] ** 2 + y[5] ** 2)
        a, e, i, raan, argp, nu = astro.cart_to_kep(y[:3], y[3:])
        v[self.o_a], v[self.o_e], v[self.o_i], v[self.o_raan] = a, e, i, raan
        v[self.o_u] = (argp + nu) % astro.TWO_PI
        v[self.o_per] = 2 * math.pi * math.sqrt(abs(a) ** 3 / astro.MU)
