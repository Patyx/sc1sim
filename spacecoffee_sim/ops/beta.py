"""Phase 7: beta angle helpers (pure geometry, no propagation).

beta = angle between the Sun direction and the orbit plane:
sin(beta) = sin(i) cos(dec) sin(RAAN - RA_sun) + cos(i) sin(dec).
LTAN relation as in the orbit module (astro.raan_from_ltan):
RAAN = RA_sun + (LTAN - 12 h) * 15 deg/h.
"""
from __future__ import annotations

import math

from ..physics import astro


def ltan_for_beta(t: float, beta: float, inc: float, side: str = "day") -> float:
    """LTAN (hours) giving beta angle ``beta`` (rad) at time ``t`` (s J2000) for
    inclination ``inc`` (rad). Two nodes give the same beta: ``side = day``
    returns LTAN in 6..18 h, ``night`` the other one. Raises ValueError when
    the beta is not reachable with this inclination at this date."""
    ux, uy, uz, _ = astro.sun_eci(t)
    dec = math.asin(max(-1.0, min(1.0, uz)))
    den = math.sin(inc) * math.cos(dec)
    if abs(den) < 1e-12:
        raise ValueError("beta cannot be chosen for an equatorial orbit")
    x = (math.sin(beta) - math.cos(inc) * math.sin(dec)) / den
    if abs(x) > 1.0:
        lo = math.degrees(math.asin(max(-1.0, min(1.0, math.cos(inc) * math.sin(dec) - abs(den)))))
        hi = math.degrees(math.asin(max(-1.0, min(1.0, math.cos(inc) * math.sin(dec) + abs(den)))))
        raise ValueError(f"beta {math.degrees(beta):.2f} deg not reachable at this epoch and inclination "
                         f"(range {lo:.2f} .. {hi:.2f} deg)")
    d = math.asin(x)                     # RAAN - RA_sun
    if side == "night":
        d = math.pi - d
    return (12.0 + d * 12.0 / math.pi) % 24.0


def eclipse_fraction(beta: float, a: float) -> float:
    """Fraction of a circular orbit (radius ``a``, m) in Earth's cylindrical shadow."""
    h = a - astro.RE
    if h <= 0:
        return 0.0
    c = math.sqrt(h * h + 2.0 * astro.RE * h) / (a * math.cos(beta)) if math.cos(beta) > 1e-12 else 2.0
    return math.acos(c) / math.pi if c < 1.0 else 0.0


def eclipse_fraction_now(sim) -> float:
    tm = sim.tm
    v = tm.v
    return eclipse_fraction(float(v[tm.offset("env.beta")]), float(v[tm.offset("orbit.sma")]))


def day_night(sim) -> tuple[float, float]:
    """Phase 8: sunlit and eclipse duration (s) over the next orbit, from the
    ephemeris table (20 s samples, crossings interpolated on the visible solar
    fraction; penumbra split at 50 %)."""
    import numpy as np
    t = sim.clock.t
    per = sim.module("orbit").period()
    ts, rs = sim.ephemeris.window(t, t + per, 100000)
    if ts.size < 2:
        return float("nan"), float("nan")
    f = np.empty(ts.size)
    for k in range(ts.size):
        ux, uy, uz, d = astro.sun_eci(float(ts[k]))
        f[k] = astro.sun_visible_fraction(rs[k, 0], rs[k, 1], rs[k, 2], ux, uy, uz, d)
    lit = 0.0
    for k in range(ts.size - 1):
        a, b, h = f[k] - 0.5, f[k + 1] - 0.5, ts[k + 1] - ts[k]
        if a >= 0 and b >= 0:
            lit += h
        elif a >= 0 or b >= 0:
            x = a / (a - b)                     # crossing at fraction x of the step
            lit += h * (x if a >= 0 else 1.0 - x)
    span = float(ts[-1] - ts[0])
    return lit * per / span, (span - lit) * per / span
