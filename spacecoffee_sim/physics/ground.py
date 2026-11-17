"""Ground-station geometry and pass prediction."""
from __future__ import annotations

import math

import numpy as np

from .astro import OMEGA_E, RE, ecef_to_geodetic_np, gmst, geodetic_to_ecef


def enu_matrix(lat: float, lon: float) -> np.ndarray:
    """Rows are East, North, Up unit vectors expressed in ECEF."""
    sl, cl, so, co = math.sin(lat), math.cos(lat), math.sin(lon), math.cos(lon)
    return np.array([[-so, co, 0.0],
                     [-sl * co, -sl * so, cl],
                     [cl * co, cl * so, sl]])


def look_angles(r_eci, v_eci, t: float, gs_ecef, enu) -> tuple[float, float, float, float]:
    """Azimuth (rad, from North through East), elevation (rad), slant range (m)
    and range rate (m/s, positive = receding) of a satellite seen from a site."""
    th = gmst(t)
    c, s = math.cos(th), math.sin(th)
    x, y, z = c * r_eci[0] + s * r_eci[1], -s * r_eci[0] + c * r_eci[1], r_eci[2]
    vx, vy, vz = c * v_eci[0] + s * v_eci[1], -s * v_eci[0] + c * v_eci[1], v_eci[2]
    vx += OMEGA_E * y            # v_ecef = R v_eci - w x r_ecef
    vy -= OMEGA_E * x
    dx, dy, dz = x - gs_ecef[0], y - gs_ecef[1], z - gs_ecef[2]
    rng = math.sqrt(dx * dx + dy * dy + dz * dz)
    e = enu[0, 0] * dx + enu[0, 1] * dy + enu[0, 2] * dz
    n = enu[1, 0] * dx + enu[1, 1] * dy + enu[1, 2] * dz
    u = enu[2, 0] * dx + enu[2, 1] * dy + enu[2, 2] * dz
    az = math.atan2(e, n) % (2 * math.pi)
    el = math.asin(max(-1.0, min(1.0, u / rng)))
    rr = (dx * vx + dy * vy + dz * vz) / rng
    return az, el, rng, rr


def footprint_half_angle(alt: float, min_el: float) -> float:
    """Earth-central half-angle (rad) of the region where a satellite at
    altitude ``alt`` is seen above ``min_el`` (spherical Earth)."""
    return math.acos(RE * math.cos(min_el) / (RE + alt)) - min_el


def eci_table_to_ecef(ts: np.ndarray, rs: np.ndarray) -> np.ndarray:
    d = ts / 86400.0
    T = d / 36525.0
    th = np.radians((280.46061837 + 360.98564736629 * d + 0.000387933 * T * T
                     - T ** 3 / 38710000.0) % 360.0)
    c, s = np.cos(th), np.sin(th)
    out = np.empty_like(rs)
    out[:, 0] = c * rs[:, 0] + s * rs[:, 1]
    out[:, 1] = -s * rs[:, 0] + c * rs[:, 1]
    out[:, 2] = rs[:, 2]
    return out


def ground_track(ts: np.ndarray, rs: np.ndarray) -> np.ndarray:
    """(N,2) array of [lat, lon] in radians."""
    lat, lon, _ = ecef_to_geodetic_np(eci_table_to_ecef(ts, rs))
    return np.stack([lat, lon], axis=1)


def predict_passes(ts: np.ndarray, rs: np.ndarray, t_now: float, lat: float, lon: float,
                   alt: float, min_el: float) -> list[dict]:
    """Find passes above ``min_el`` in a sampled ECI trajectory.

    AOS/LOS are linearly interpolated between samples; max elevation uses a
    parabola through the three samples around the peak. Passes already in
    progress at t_now are included with ``in_progress = True``.
    """
    mask = ts >= t_now - 1e-6
    ts, rs = ts[mask], rs[mask]
    if ts.size < 3:
        return []
    gs = np.array(geodetic_to_ecef(lat, lon, alt))
    enu = enu_matrix(lat, lon)
    d = eci_table_to_ecef(ts, rs) - gs
    rng = np.linalg.norm(d, axis=1)
    u = d @ enu[2]
    el = np.arcsin(np.clip(u / rng, -1, 1))
    az = np.mod(np.arctan2(d @ enu[0], d @ enu[1]), 2 * np.pi)
    above = el >= min_el
    passes = []
    k = 0
    n = ts.size
    while k < n:
        if not above[k]:
            k += 1
            continue
        start = k
        while k < n and above[k]:
            k += 1
        end = k - 1  # last sample above
        if start == 0:
            aos, in_prog = ts[0], True
        else:
            f = (min_el - el[start - 1]) / (el[start] - el[start - 1])
            aos, in_prog = ts[start - 1] + f * (ts[start] - ts[start - 1]), False
        if end == n - 1:
            los, complete = ts[end], False
        else:
            f = (min_el - el[end]) / (el[end + 1] - el[end])
            los, complete = ts[end] + f * (ts[end + 1] - ts[end]), True
        j = start + int(np.argmax(el[start:end + 1]))
        tca, maxel = ts[j], el[j]
        if 0 < j < n - 1:
            y0, y1, y2 = el[j - 1], el[j], el[j + 1]
            den = y0 - 2 * y1 + y2
            if den < 0:
                off = 0.5 * (y0 - y2) / den
                h = ts[j + 1] - ts[j]
                tca = ts[j] + off * h
                maxel = y1 - 0.25 * (y0 - y2) * off
        passes.append({
            "aos": float(aos), "los": float(los), "tca": float(tca),
            "max_el": float(maxel), "aos_az": float(az[start]), "los_az": float(az[end]),
            "tca_az": float(az[j]), "duration": float(los - aos),
            "in_progress": bool(in_prog), "complete": bool(complete),
        })
    return passes
