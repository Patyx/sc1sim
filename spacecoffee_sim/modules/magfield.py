"""Geomagnetic field at the satellite (``env.b_eci``), evaluated at ~1 Hz and
held; the attitude module rotates it into the body frame every base tick.

Model (``env.mag.model``): ``igrf`` = IGRF-14 truncated at ``env.mag.degree``
(<= 8), or ``dipole`` = tilted centred dipole (IGRF degree-1 terms).
"""
from __future__ import annotations

import math

from ..core.module import SimModule
from ..physics import astro
from ..physics.magfield import Igrf, decimal_year, dipole_ecef


class MagFieldModule(SimModule):
    name = "magfield"
    rate = 1.0
    order = 25          # after env (gmst), before adcs / attitude
    params_used = ("env.mag.*",)

    def declare(self, tm):
        E, G = "env.mag", "environment"
        self.o_b = tm.add("env.b_eci", unit="uT", size=3, desc="Geomagnetic field at the satellite, ECI",
                          group=G, entity=E, labels=["x", "y", "z"])
        self.o_bm = tm.add("env.b_mag", unit="uT", desc="Geomagnetic field magnitude", group=G, entity=E)
        self.i_r = tm.offset("orbit.r_eci")
        self.i_ts = tm.offset("orbit.t_state")
        self.i_v = tm.offset("orbit.v_eci")
        self.igrf = None

    def configure(self):
        self.dipole = self.p("env.mag.model") == "dipole"
        deg = int(self.p("env.mag.degree"))
        if self.igrf is None or self.igrf.nmax != deg:
            self.igrf = Igrf(deg, decimal_year(self.ctx.clock.t))

    def reset(self):
        self._compute(self.ctx.clock.t)

    def step(self, t, dt):
        self._compute(t + dt)

    def _compute(self, t):
        g = self.ctx.tm.v.item
        age = t - g(self.i_ts)
        i, j = self.i_r, self.i_v
        rx, ry, rz = g(i) + g(j) * age, g(i + 1) + g(j + 1) * age, g(i + 2) + g(j + 2) * age
        th = astro.gmst(t)
        x, y, z = astro.eci_to_ecef(rx, ry, rz, th)
        self.igrf.set_year(decimal_year(t))
        if self.dipole:
            b = dipole_ecef(self.igrf.dipole_vector(), x, y, z)
        else:
            b = self.igrf.field_ecef(x, y, z)
        bx, by, bz = astro.ecef_to_eci(b[0], b[1], b[2], th)
        v = self.ctx.tm.v
        o = self.o_b
        v[o], v[o + 1], v[o + 2] = bx, by, bz
        v[self.o_bm] = math.sqrt(bx * bx + by * by + bz * bz)
