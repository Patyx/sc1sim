"""Ground station: live look angles, Doppler, in-view flag, next pass."""
from __future__ import annotations

import math

import numpy as np

from ..core.module import SimModule
from ..physics import astro
from ..physics.ground import enu_matrix, footprint_half_angle, look_angles


class GroundStationModule(SimModule):
    name = "gs"
    rate = 1.0
    order = 30
    params_used = ("gs.*", "radio.freq")

    def declare(self, tm):
        E, G = "gs", "ground"
        self.o_az = tm.add("gs.az", unit="deg", desc="Azimuth of satellite (from N, through E)", group=G, entity=E)
        self.o_el = tm.add("gs.el", unit="deg", desc="Elevation of satellite", group=G, entity=E)
        self.o_rng = tm.add("gs.range", unit="km", desc="Slant range", group=G, entity=E)
        self.o_rr = tm.add("gs.range_rate", unit="km/s", desc="Range rate (+ receding)", group=G, entity=E)
        self.o_dop = tm.add("gs.doppler", unit="kHz", desc="Doppler shift at radio.freq (received - nominal)", group=G, entity=E)
        self.o_vis = tm.add("gs.in_view", unit="-", desc="Above minimum elevation", group=G, entity=E, kind="bool")
        self.o_naos = tm.add("gs.next_aos_in", unit="min", desc="Time to next AOS (0 while in view)", group=G, entity=E)
        self.o_nmax = tm.add("gs.next_max_el", unit="deg", desc="Max elevation of current/next pass", group=G, entity=E)
        self.o_fp = tm.add("gs.footprint", unit="deg", desc="Earth-central half-angle of visibility circle at current altitude", group=G, entity=E)
        tm_ = self.ctx.tm
        self.i_r, self.i_v, self.i_alt = tm_.offset("orbit.r_eci"), tm_.offset("orbit.v_eci"), tm_.offset("orbit.alt")

    def configure(self):
        lat, lon, h = self.p("gs.lat"), self.p("gs.lon"), self.p("gs.alt")
        self.gs_ecef = np.array(astro.geodetic_to_ecef(lat, lon, h))
        self.enu = enu_matrix(lat, lon)
        self.min_el = self.p("gs.min_elev")
        self.freq = self.p("radio.freq")

    def reset(self):
        self.in_view = None
        self._compute(self.ctx.clock.t)

    def step(self, t, dt):
        self._compute(t + dt)

    def _compute(self, t):
        v = self.ctx.tm.v
        r = v[self.i_r:self.i_r + 3]
        vel = v[self.i_v:self.i_v + 3]
        az, el, rng, rr = look_angles(r, vel, t, self.gs_ecef, self.enu)
        v[self.o_az], v[self.o_el], v[self.o_rng], v[self.o_rr] = az, el, rng, rr
        v[self.o_dop] = -self.freq * rr / astro.C_LIGHT
        vis = el >= self.min_el
        v[self.o_vis] = 1.0 if vis else 0.0
        v[self.o_fp] = footprint_half_angle(max(v[self.i_alt], 1.0), self.min_el)
        if self.in_view is not None and vis != self.in_view:
            self.ctx.events.log("pass", ("AOS" if vis else "LOS") + f" az {math.degrees(az):.0f} deg",
                                source=self.name, data={"aos": vis, "az": az})
        self.in_view = vis
        nxt = self.ctx.sim.ephemeris.upcoming(t, 1)
        if nxt:
            p = nxt[0]
            v[self.o_naos] = 0.0 if vis else max(0.0, p["aos"] - t)
            v[self.o_nmax] = p["max_el"]
        else:
            v[self.o_naos] = math.nan
            v[self.o_nmax] = math.nan
