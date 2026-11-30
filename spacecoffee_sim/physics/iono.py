"""Ionosphere for the 435 MHz link (phase 11): a diurnal vertical TEC model,
single-layer slant TEC and Faraday rotation. Pure functions, SI unless noted.

Model (all knobs are ``iono.*`` parameters):
* VTEC(lst, lat_m) = S [V_night + (V_day - V_night) D(lst)] cos(lat_m) / cos(lat_m,gs)
  with D = cos(pi (lst - peak) / W) inside the daytime bulge |lst - peak| < W/2, else 0.
  S = solar activity scale, lst = local solar time at the pierce point, lat_m =
  geomagnetic latitude of the pierce point. V_day / V_night are therefore the values
  over the ground station's geomagnetic latitude.
* Single-layer (thin shell at height h) mapping: STEC = VTEC / sqrt(1 - (R cos el / (R + h))^2).
  The satellite (~525 km) sits near the F2 peak, so only a fraction of the column lies
  below it: STEC is multiplied by ``frac_below_sat``.
* Faraday rotation of a linear wave: Omega = K B_par STEC / f^2, K = 2.36e4 (SI:
  rad, T, electrons/m^2, Hz). B_par = field component along the line of sight at the
  pierce point. Rotation is right-handed about the field direction, so about the
  ground->satellite line of sight it is the same for uplink and downlink (non-reciprocal).
"""
from __future__ import annotations

import math

TECU = 1e16                # electrons / m^2 per TEC unit
FARADAY_K = 2.36e4         # rad Hz^2 / (T el m^-2): e^3 / (8 pi^2 eps0 m_e^2 c)
HOUR = 3600.0
DAY_H = 24.0


def vtec_tecu(lst_h: float, lat_m: float, lat_m_gs: float, day_peak: float, night: float,
              peak_hour: float, day_width_h: float, solar: float) -> float:
    """Vertical TEC (TECU) at local solar time ``lst_h`` (hours) and geomagnetic
    latitude ``lat_m`` (rad). See the module docstring."""
    d = (lst_h - peak_hour + 0.5 * DAY_H) % DAY_H - 0.5 * DAY_H      # hours from the peak, -12..12
    bulge = math.cos(math.pi * d / day_width_h) if abs(d) < 0.5 * day_width_h else 0.0
    lat_f = math.cos(lat_m) / max(math.cos(lat_m_gs), 1e-3)
    return max(0.0, solar * (night + (day_peak - night) * bulge) * lat_f)


def mapping_function(el: float, h_shell: float, r_earth: float) -> float:
    """Single-layer slant factor STEC / VTEC at elevation ``el`` (rad)."""
    x = r_earth * math.cos(el) / (r_earth + h_shell)
    return 1.0 / math.sqrt(max(1e-6, 1.0 - x * x))


def pierce_point(lat: float, lon: float, az: float, el: float, h_shell: float,
                 r_earth: float) -> tuple[float, float]:
    """Latitude, longitude (rad) where the line of sight from (lat, lon) at az/el
    crosses the shell at height ``h_shell`` (spherical Earth)."""
    psi = 0.5 * math.pi - el - math.asin(r_earth * math.cos(el) / (r_earth + h_shell))
    sl, cl = math.sin(lat), math.cos(lat)
    lat_p = math.asin(max(-1.0, min(1.0, sl * math.cos(psi) + cl * math.sin(psi) * math.cos(az))))
    lon_p = lon + math.atan2(math.sin(az) * math.sin(psi) * cl, math.cos(psi) - sl * math.sin(lat_p))
    return lat_p, lon_p


def geomagnetic_latitude(lat: float, lon: float, dipole: tuple[float, float, float]) -> float:
    """Geomagnetic (centred-dipole) latitude of a geocentric (lat, lon); ``dipole`` =
    IGRF (g11, h11, g10). The geomagnetic north pole lies along -dipole."""
    gx, gy, gz = dipole
    n = math.sqrt(gx * gx + gy * gy + gz * gz) or 1.0
    px, py, pz = -gx / n, -gy / n, -gz / n
    cl = math.cos(lat)
    return math.asin(max(-1.0, min(1.0, cl * math.cos(lon) * px + cl * math.sin(lon) * py + math.sin(lat) * pz)))


def local_solar_time_h(lon: float, gmst: float, sun_ra: float) -> float:
    """Local (apparent) solar time in hours at east longitude ``lon`` (rad)."""
    return (12.0 + math.degrees(lon + gmst - sun_ra) / 15.0) % DAY_H


def faraday_angle(b_par: float, stec: float, freq: float) -> float:
    """Faraday rotation (rad) for field ``b_par`` (T) along the path, slant TEC
    ``stec`` (electrons/m^2) and frequency ``freq`` (Hz). Signed: right-handed about
    the line of sight when the field points along it."""
    return FARADAY_K * b_par * stec / (freq * freq)
