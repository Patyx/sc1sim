"""Phase 12: cheap camera check at the moment of capture (IMX462 + 6 mm lens on +Z).

* Where the boresight (+Z body) meets the Earth (sphere), the Sun elevation there, and
  whether the Sun is inside the field of view.
* Scene luminance L (cd/m^2) = E_sun sin(sun_el) albedo / pi (night floor below the
  horizon, 0 when the boresight misses the Earth).
* Exposure: L S t / (N^2 K) = 1 is a correct exposure (K = 12.5, reflected-light meter).
  Auto: base ISO, shutter up to ae_shutter_max, then ISO up to iso_max, then shutter up to
  shutter_max. Manual: the given ISO and shutter.
* Smear (px) = image-motion rate across the sensor x shutter / IFOV, IFOV = pitch / f.
  Image motion = angular rate of the line of sight to the scene (ground point moving
  with the Earth's rotation relative to the satellite; stars: 0) minus the body rate,
  the component across the boresight.
SI in, SI out (angles rad, times s), except the returned dict which is for display.
"""
from __future__ import annotations

import math

from .astro import OMEGA_E, RE, gmst

K_METER = 12.5


def _dot(a, b):
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]


def _cross(a, b):
    return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])


def _norm(a):
    return math.sqrt(_dot(a, a))


def _unit(a):
    n = _norm(a)
    return (a[0] / n, a[1] / n, a[2] / n) if n > 0 else (0.0, 0.0, 0.0)


def boresight_ground(r, b):
    """First intersection of the ray r + s b (s > 0) with the Earth sphere, or None."""
    rb = _dot(r, b)
    disc = rb * rb - (_dot(r, r) - RE * RE)
    if disc < 0:
        return None
    s = -rb - math.sqrt(disc)
    if s <= 0:
        return None
    return (r[0] + s * b[0], r[1] + s * b[1], r[2] + s * b[2]), s


def auto_exposure(L, c):
    """(ISO, shutter s, exposure ratio) for scene luminance ``L``; ``c`` = settings dict."""
    N2 = c["f_number"] ** 2
    if c["mode"] == "manual":
        S, t = c["iso"], c["shutter"]
    elif L <= 0:
        S, t = c["iso_max"], c["shutter_max"]
    else:
        S = c["iso_min"]
        t = N2 * K_METER / (L * S)
        if t > c["ae_shutter_max"]:
            t = c["ae_shutter_max"]
            S = min(c["iso_max"], N2 * K_METER / (L * t))
            if S >= c["iso_max"]:
                t = min(c["shutter_max"], N2 * K_METER / (L * S))
        t = max(t, c["shutter_min"])
    ratio = L * S * t / (N2 * K_METER)
    return S, t, ratio


def check(c, r, v, R, w_b, sun, t_j2000):
    """Camera check. c: settings; r, v: satellite ECI (m, m/s); R: body->ECI DCM (row-major
    9-tuple); w_b: body rate (rad/s); sun: unit Sun vector ECI. Returns a display dict."""
    b = (R[2], R[5], R[8])                               # +Z body in ECI
    w_i = (R[0] * w_b[0] + R[1] * w_b[1] + R[2] * w_b[2],
           R[3] * w_b[0] + R[4] * w_b[1] + R[5] * w_b[2],
           R[6] * w_b[0] + R[7] * w_b[1] + R[8] * w_b[2])
    hit = boresight_ground(r, b)
    sun_off = math.degrees(math.acos(max(-1.0, min(1.0, _dot(b, sun)))))
    out = {"on_earth": hit is not None, "sun_off_boresight_deg": round(sun_off, 1),
           "sun_in_fov": sun_off < 0.5 * c["fov_diag"], "target_lat": None, "target_lon": None,
           "sun_el_deg": None, "range_km": None}
    if hit is not None:
        g, rng = hit
        up = _unit(g)
        sun_el = math.asin(max(-1.0, min(1.0, _dot(up, sun))))
        lat = math.degrees(math.asin(up[2]))
        lon = math.degrees(math.atan2(up[1], up[0]) - gmst(t_j2000))
        lon = (lon + 180.0) % 360.0 - 180.0
        e = c["e_sun"] * math.sin(sun_el) if sun_el > 0 else 0.0
        L = max(e * c["albedo"] / math.pi, c["l_night"])
        vg = (-OMEGA_E * g[1], OMEGA_E * g[0], 0.0)
        u = _unit((g[0] - r[0], g[1] - r[1], g[2] - r[2]))
        vr = (vg[0] - v[0], vg[1] - v[1], vg[2] - v[2])
        w_los = tuple(x / rng for x in _cross(u, vr))
        out.update(target_lat=round(lat, 3), target_lon=round(lon, 3), sun_el_deg=round(math.degrees(sun_el), 1),
                   range_km=round(rng / 1e3, 1))
    else:
        L = 0.0
        w_los = (0.0, 0.0, 0.0)
    wm = (w_los[0] - w_i[0], w_los[1] - w_i[1], w_los[2] - w_i[2])
    along = _dot(wm, b)
    w_perp = _norm((wm[0] - along * b[0], wm[1] - along * b[1], wm[2] - along * b[2]))
    S, t, ratio = auto_exposure(L, c)
    # phase 26F: manual exposure against what auto would give for the same scene (the Camera view draws the
    # render this much brighter / darker); None when there is no light to compare (keep the last value)
    vs_auto = 1.0
    if c["mode"] == "manual":
        ra = auto_exposure(L, {**c, "mode": "auto"})[2]
        vs_auto = ratio / ra if L > 0 and ra > 0 else None
    ifov = c["pitch"] / c["focal"]
    smear = w_perp * t / ifov
    problems = []
    if hit is None:
        problems.append("no Earth in view")
    elif out["sun_el_deg"] < 0:
        problems.append(f"night at target (Sun {out['sun_el_deg']:.0f} deg)")
    if ratio < c["under"]:
        problems.append(f"underexposed x{ratio:.2g}")
    elif ratio > c["over"]:
        problems.append(f"overexposed x{ratio:.2g}")
    if smear > c["smear_max"]:
        problems.append(f"smear {smear:.1f} px")
    if out["sun_in_fov"]:
        problems.append("Sun in the field of view")
    out.update(luminance=round(L, 3), iso=round(S), shutter_ms=round(t * 1e3, 4), exposure=round(ratio, 3),
               vs_auto=None if vs_auto is None else round(vs_auto, 4),
               image_rate_deg_s=round(math.degrees(w_perp), 3), smear_px=round(smear, 2),
               verdict="ok" if not problems else "; ".join(problems), ok=not problems)
    return out
