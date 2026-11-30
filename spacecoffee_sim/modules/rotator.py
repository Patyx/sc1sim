"""Phase 20: ground-station rotator (Yagi azimuth / elevation), stepped at 5 Hz.

Split out of the comms module (1 Hz) so the Yagi moves in finer steps. Each step it
slews both axes toward a target at most ``gs.rotator.az_rate`` / ``el_rate`` x dt:
* park position when tracking is off, or between passes;
* pre-positioned at the next pass's AOS azimuth (at the minimum elevation) from
  ``gs.rotator.preposition`` seconds before AOS;
* the satellite while it is in view. The ground-station module publishes the
  satellite's azimuth / elevation once a second; between those samples the target is
  extrapolated linearly from the last two, so the 5 Hz steps follow a moving target.

Publishes ``comms.rot_az``, ``comms.rot_el``, their signed speeds and ``comms.rot_state``
(same ids as before the split); comms reads them for the pointing loss and the Yagi
polarization. With the coarse tick (high warp, skips) it steps once per second.
"""
from __future__ import annotations

import math

from ..core.module import SimModule
from ..physics.link import slew_axis

ROT_STATES = ["park", "preposition", "track"]
TWO_PI = 2.0 * math.pi


class RotatorModule(SimModule):
    name = "rotator"
    rate = 0.2
    order = 32          # after the ground station (30), before comms (70)
    params_used = ("gs.rotator.*", "gs.min_elev")

    def declare(self, tm):
        G, RO = "comms", "gs.rotator"
        a = tm.add
        self.o_raz = a("comms.rot_az", unit="deg", desc="Rotator azimuth", group=G, entity=RO, truth_only=False)
        self.o_rel = a("comms.rot_el", unit="deg", desc="Rotator elevation", group=G, entity=RO, truth_only=False)
        self.o_raz_rate = a("comms.rot_az_rate", unit="deg/s", desc="Rotator azimuth speed (signed)", group=G, entity=RO, truth_only=False)
        self.o_rel_rate = a("comms.rot_el_rate", unit="deg/s", desc="Rotator elevation speed (signed)", group=G, entity=RO, truth_only=False)
        self.o_rstate = a("comms.rot_state", unit="-", desc="Rotator state", group=G, entity=RO, kind="enum", enum=ROT_STATES, truth_only=False)
        self.i_az = None

    def configure(self):
        p = self.p
        if self.i_az is None:
            o = self.ctx.tm.offset
            self.i_az, self.i_el = o("gs.az"), o("gs.el")
            self.i_vis, self.i_naos = o("gs.in_view"), o("gs.next_aos_in")
        self.min_elev = p("gs.min_elev")
        self.rot_on = bool(p("gs.rotator.tracking"))
        self.az_rate, self.el_rate = p("gs.rotator.az_rate"), p("gs.rotator.el_rate")
        self.el_lo, self.el_hi = p("gs.rotator.el_min"), p("gs.rotator.el_max")
        self.park = (p("gs.rotator.park_az"), min(max(p("gs.rotator.park_el"), self.el_lo), self.el_hi))
        self.prepos = p("gs.rotator.preposition")

    def reset(self):
        self.rot_az, self.rot_el = self.park
        self.rot_state = 0
        self.s1 = self.s0 = None        # last two (t, az, el) samples of the satellite direction
        v = self.ctx.tm.v
        v[self.o_raz], v[self.o_rel], v[self.o_rstate] = self.rot_az, self.rot_el, 0.0
        v[self.o_raz_rate] = v[self.o_rel_rate] = 0.0

    def _target_sat(self, t, v):
        az, el = float(v[self.i_az]), float(v[self.i_el])
        if self.s1 is None or (az, el) != (self.s1[1], self.s1[2]):
            self.s0, self.s1 = self.s1, (t, az, el)
        if self.s0 is None or self.s1[0] - self.s0[0] <= 0.0 or self.s1[0] - self.s0[0] > 2.5:
            return az, el
        t0, az0, el0 = self.s0
        t1, az1, el1 = self.s1
        k = min(t - t1, 1.0) / (t1 - t0)           # extrapolate at most one sample ahead
        daz = (az1 - az0 + math.pi) % TWO_PI - math.pi
        return (az1 + k * daz) % TWO_PI, el1 + k * (el1 - el0)

    def step(self, t, dt):
        v = self.ctx.tm.v
        vis = v[self.i_vis] > 0.5
        if not self.rot_on:
            taz, tel, st = self.park[0], self.park[1], 0
        elif vis:
            taz, tel = self._target_sat(t, v)
            st = 2
        else:
            self.s1 = self.s0 = None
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
        if dt > 0:   # axis speeds over this step (azimuth the short way round)
            v[self.o_raz_rate] = ((self.rot_az - az0 + math.pi) % TWO_PI - math.pi) / dt
            v[self.o_rel_rate] = (self.rot_el - el0) / dt
        self.rot_state = st
        v[self.o_raz], v[self.o_rel], v[self.o_rstate] = self.rot_az, self.rot_el, float(st)
