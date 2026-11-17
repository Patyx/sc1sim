"""Astrodynamics helpers: constants, time/rotation, Sun, frames, elements,
eclipse. Pure functions on floats / small numpy arrays (Numba-friendly style).

Frames
* ECI: Earth-centred inertial, treated as mean-of-date ~ J2000 (precession and
  nutation are ignored). +Z north pole, +X vernal equinox.
* ECEF: Earth-fixed; ECEF = Rz(-GMST) * ECI (polar motion ignored).
* Geodetic: WGS-84 latitude/longitude (rad), height above ellipsoid (m).
Time arguments ``t`` are seconds since J2000 (UTC treated as UT1 and TT).
"""
from __future__ import annotations

import math

import numpy as np

MU = 3.986004418e14          # m^3/s^2
RE = 6378137.0               # m, WGS-84 equatorial radius
J2 = 1.08262668e-3
F_WGS = 1.0 / 298.257223563
E2_WGS = F_WGS * (2.0 - F_WGS)
OMEGA_E = 7.2921150e-5       # rad/s
AU = 1.495978707e11          # m
R_SUN = 6.957e8              # m
C_LIGHT = 299792458.0
SSO_RATE = 2.0 * math.pi / (365.2421897 * 86400.0)  # rad/s, required nodal rate
TWO_PI = 2.0 * math.pi


# ---------------------------------------------------------------- time
def gmst(t: float) -> float:
    """Greenwich mean sidereal time (rad) at t (s since J2000), IAU-82 form."""
    d = t / 86400.0
    T = d / 36525.0
    g = 280.46061837 + 360.98564736629 * d + 0.000387933 * T * T - T * T * T / 38710000.0
    return math.radians(g % 360.0)


# ---------------------------------------------------------------- Sun
def sun_eci(t: float) -> tuple[float, float, float, float]:
    """Low-precision Sun position (Astronomical Almanac, ~0.01 deg).

    Returns (ux, uy, uz, dist_m): unit vector ECI and distance.
    """
    n = t / 86400.0
    L = math.radians((280.460 + 0.9856474 * n) % 360.0)
    g = math.radians((357.528 + 0.9856003 * n) % 360.0)
    lam = L + math.radians(1.915) * math.sin(g) + math.radians(0.020) * math.sin(2 * g)
    eps = math.radians(23.439 - 0.0000004 * n)
    r = (1.00014 - 0.01671 * math.cos(g) - 0.00014 * math.cos(2 * g)) * AU
    cl, sl = math.cos(lam), math.sin(lam)
    return cl, math.cos(eps) * sl, math.sin(eps) * sl, r


def sun_ra(t: float) -> float:
    ux, uy, _, _ = sun_eci(t)
    return math.atan2(uy, ux)


# ---------------------------------------------------------------- frames
def eci_to_ecef(x: float, y: float, z: float, theta: float) -> tuple[float, float, float]:
    c, s = math.cos(theta), math.sin(theta)
    return c * x + s * y, -s * x + c * y, z


def ecef_to_eci(x: float, y: float, z: float, theta: float) -> tuple[float, float, float]:
    c, s = math.cos(theta), math.sin(theta)
    return c * x - s * y, s * x + c * y, z


def geodetic_to_ecef(lat: float, lon: float, h: float) -> tuple[float, float, float]:
    sl = math.sin(lat)
    N = RE / math.sqrt(1.0 - E2_WGS * sl * sl)
    cl = math.cos(lat)
    return ((N + h) * cl * math.cos(lon), (N + h) * cl * math.sin(lon),
            (N * (1.0 - E2_WGS) + h) * sl)


def ecef_to_geodetic(x: float, y: float, z: float) -> tuple[float, float, float]:
    """Bowring-style iteration; 3 iterations is sub-mm for LEO."""
    lon = math.atan2(y, x)
    p = math.hypot(x, y)
    lat = math.atan2(z, p * (1.0 - E2_WGS))
    h = 0.0
    for _ in range(4):
        sl = math.sin(lat)
        N = RE / math.sqrt(1.0 - E2_WGS * sl * sl)
        h = p / max(math.cos(lat), 1e-12) - N
        lat = math.atan2(z, p * (1.0 - E2_WGS * N / (N + h)))
    return lat, lon, h


def ecef_to_geodetic_np(r: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Vectorised version for (N,3) arrays."""
    x, y, z = r[:, 0], r[:, 1], r[:, 2]
    lon = np.arctan2(y, x)
    p = np.hypot(x, y)
    lat = np.arctan2(z, p * (1.0 - E2_WGS))
    h = np.zeros_like(p)
    for _ in range(4):
        sl = np.sin(lat)
        N = RE / np.sqrt(1.0 - E2_WGS * sl * sl)
        h = p / np.maximum(np.cos(lat), 1e-12) - N
        lat = np.arctan2(z, p * (1.0 - E2_WGS * N / (N + h)))
    return lat, lon, h


# ---------------------------------------------------------------- elements
def kep_to_cart(a: float, e: float, i: float, raan: float, argp: float, nu: float,
                mu: float = MU) -> tuple[np.ndarray, np.ndarray]:
    p = a * (1.0 - e * e)
    r = p / (1.0 + e * math.cos(nu))
    rp = np.array([r * math.cos(nu), r * math.sin(nu), 0.0])
    vp = np.array([-math.sqrt(mu / p) * math.sin(nu), math.sqrt(mu / p) * (e + math.cos(nu)), 0.0])
    cO, sO = math.cos(raan), math.sin(raan)
    cw, sw = math.cos(argp), math.sin(argp)
    ci, si = math.cos(i), math.sin(i)
    R = np.array([
        [cO * cw - sO * sw * ci, -cO * sw - sO * cw * ci, sO * si],
        [sO * cw + cO * sw * ci, -sO * sw + cO * cw * ci, -cO * si],
        [sw * si, cw * si, ci],
    ])
    return R @ rp, R @ vp


def cart_to_kep(r: np.ndarray, v: np.ndarray, mu: float = MU) -> tuple[float, float, float, float, float, float]:
    """Return osculating (a, e, i, raan, argp, nu)."""
    rn = float(np.linalg.norm(r))
    vn2 = float(v @ v)
    h = np.cross(r, v)
    hn = float(np.linalg.norm(h))
    i = math.acos(max(-1.0, min(1.0, h[2] / hn)))
    nvec = np.array([-h[1], h[0], 0.0])
    nn = float(np.linalg.norm(nvec))
    evec = ((vn2 - mu / rn) * r - float(r @ v) * v) / mu
    e = float(np.linalg.norm(evec))
    a = 1.0 / (2.0 / rn - vn2 / mu)
    raan = math.atan2(nvec[1], nvec[0]) % TWO_PI if nn > 1e-9 else 0.0
    if e > 1e-9 and nn > 1e-9:
        argp = math.acos(max(-1.0, min(1.0, float(nvec @ evec) / (nn * e))))
        if evec[2] < 0:
            argp = TWO_PI - argp
        nu = math.acos(max(-1.0, min(1.0, float(evec @ r) / (e * rn))))
        if float(r @ v) < 0:
            nu = TWO_PI - nu
    else:  # circular: argp = 0, nu = argument of latitude
        argp = 0.0
        if nn > 1e-9:
            nu = math.acos(max(-1.0, min(1.0, float(nvec @ r) / (nn * rn))))
            if r[2] < 0:
                nu = TWO_PI - nu
        else:
            nu = math.atan2(r[1], r[0]) % TWO_PI
    return a, e, i, raan, argp, nu


def sso_inclination(a: float, e: float = 0.0) -> float:
    """Inclination giving a J2 nodal rate equal to the mean Sun's motion."""
    n = math.sqrt(MU / a ** 3)
    p = a * (1.0 - e * e)
    cosi = -SSO_RATE / (1.5 * J2 * (RE / p) ** 2 * n)
    return math.acos(max(-1.0, min(1.0, cosi)))


def j2_nodal_rate(a: float, e: float, i: float) -> float:
    n = math.sqrt(MU / a ** 3)
    p = a * (1.0 - e * e)
    return -1.5 * J2 * (RE / p) ** 2 * n * math.cos(i)


def raan_from_ltan(t: float, ltan_hours: float) -> float:
    """RAAN for a given local time of ascending node (mean-Sun approximation
    applied to the apparent Sun RA; error < equation of time, ~4 deg max)."""
    return (sun_ra(t) + (ltan_hours - 12.0) * math.pi / 12.0) % TWO_PI


# ---------------------------------------------------------------- eclipse
def sun_visible_fraction(rx: float, ry: float, rz: float,
                         sx: float, sy: float, sz: float, sdist: float) -> float:
    """Fraction of the solar disc visible from the satellite (1 = full Sun,
    0 = umbra), conical shadow with a spherical Earth of radius RE.
    (s*) is the Sun unit vector from Earth's centre, sdist its distance."""
    # vector sat -> sun
    px, py, pz = sx * sdist - rx, sy * sdist - ry, sz * sdist - rz
    dps = math.sqrt(px * px + py * py + pz * pz)
    rn = math.sqrt(rx * rx + ry * ry + rz * rz)
    if rn <= RE:
        return 0.0
    a = math.asin(min(1.0, R_SUN / dps))      # apparent Sun radius
    b = math.asin(min(1.0, RE / rn))          # apparent Earth radius
    # angle between sat->sun and sat->earth centre
    cosc = (-(rx * px + ry * py + rz * pz)) / (rn * dps)
    c = math.acos(max(-1.0, min(1.0, cosc)))
    if c >= a + b:
        return 1.0
    if c <= b - a:
        return 0.0                             # umbra
    if c <= a - b:                             # annular (not possible in LEO)
        return 1.0 - (b * b) / (a * a)
    # partial overlap area of two circles radii a,b distance c
    x = (c * c + a * a - b * b) / (2.0 * c)
    y = math.sqrt(max(0.0, a * a - x * x))
    area = (a * a * math.acos(max(-1.0, min(1.0, x / a)))
            + b * b * math.acos(max(-1.0, min(1.0, (c - x) / b))) - c * y)
    return max(0.0, min(1.0, 1.0 - area / (math.pi * a * a)))


# ---------------------------------------------------------------- quaternions
# Scalar-first [w, x, y, z]. q_bi maps BODY vectors to ECI: v_i = q (x) v_b (x) q*.
def dcm_to_quat(m: np.ndarray) -> tuple[float, float, float, float]:
    """m: 3x3 rotation matrix whose COLUMNS are the body axes in ECI
    (i.e. v_eci = m @ v_body). Returns scalar-first quaternion, w >= 0."""
    m00, m01, m02 = m[0, 0], m[0, 1], m[0, 2]
    m10, m11, m12 = m[1, 0], m[1, 1], m[1, 2]
    m20, m21, m22 = m[2, 0], m[2, 1], m[2, 2]
    tr = m00 + m11 + m22
    if tr > 0:
        s = 2.0 * math.sqrt(tr + 1.0)
        w, x, y, z = 0.25 * s, (m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s
    elif m00 > m11 and m00 > m22:
        s = 2.0 * math.sqrt(1.0 + m00 - m11 - m22)
        w, x, y, z = (m21 - m12) / s, 0.25 * s, (m01 + m10) / s, (m02 + m20) / s
    elif m11 > m22:
        s = 2.0 * math.sqrt(1.0 + m11 - m00 - m22)
        w, x, y, z = (m02 - m20) / s, (m01 + m10) / s, 0.25 * s, (m12 + m21) / s
    else:
        s = 2.0 * math.sqrt(1.0 + m22 - m00 - m11)
        w, x, y, z = (m10 - m01) / s, (m02 + m20) / s, (m12 + m21) / s, 0.25 * s
    if w < 0:
        w, x, y, z = -w, -x, -y, -z
    n = math.sqrt(w * w + x * x + y * y + z * z)
    return w / n, x / n, y / n, z / n


def quat_to_dcm(w: float, x: float, y: float, z: float) -> np.ndarray:
    """Rotation matrix with v_eci = M @ v_body for q_bi."""
    return np.array([
        [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
        [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
        [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
    ])


def quat_mul(a, b) -> tuple[float, float, float, float]:
    aw, ax, ay, az = a
    bw, bx, by, bz = b
    return (aw * bw - ax * bx - ay * by - az * bz,
            aw * bx + ax * bw + ay * bz - az * by,
            aw * by - ax * bz + ay * bw + az * bx,
            aw * bz + ax * by - ay * bx + az * bw)
