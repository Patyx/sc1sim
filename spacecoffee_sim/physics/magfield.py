"""Geomagnetic field: IGRF-14 spherical-harmonic model (degree <= 8) and a
tilted centred dipole (the degree-1 terms of the same model).

Coefficients: IGRF-14 (IAGA Working Group V-MOD, 2024,
doi:10.5281/zenodo.14012302), main field 2025.0 and the 2030.0 column
(= 2025.0 + 5 years of secular variation), truncated at degree 8. Values in nT,
Schmidt semi-normalised. Time dependence: linear between the two columns
(extrapolated outside 2025-2030; fine for a few years).

Frames: the model is evaluated in ECEF (geocentric spherical coordinates,
reference radius 6371.2 km). Output in tesla. Pure scalar Python; meant to be
called at ~1 Hz, not in the 0.1 s loop.
"""
from __future__ import annotations

import math

A_REF = 6371200.0          # m, IGRF reference radius
NMAX = 8
EPOCH0, EPOCH1 = 2025.0, 2030.0

# (n, m, value_2025, value_2030); m < 0 means h(n, |m|), else g(n, m). nT.
_COEFFS = (
    (1, 0, -29350.00, -29287.00),
    (1, 1, -1410.30, -1360.30),
    (1, -1, 4545.50, 4438.00),
    (2, 0, -2556.20, -2612.20),
    (2, 1, 2950.90, 2924.40),
    (2, -1, -3133.60, -3270.10),
    (2, 2, 1648.70, 1607.20),
    (2, -2, -814.20, -869.70),
    (3, 0, 1360.90, 1353.40),
    (3, 1, -2404.20, -2426.20),
    (3, -1, -56.90, -37.90),
    (3, 2, 1243.80, 1245.80),
    (3, -2, 237.60, 236.60),
    (3, 3, 453.40, 375.40),
    (3, -3, -549.60, -569.10),
    (4, 0, 894.70, 886.20),
    (4, 1, 799.60, 788.10),
    (4, -1, 278.60, 272.10),
    (4, 2, 55.80, 26.80),
    (4, -2, -134.00, -113.50),
    (4, 3, -281.10, -254.10),
    (4, -3, 212.00, 220.00),
    (4, 4, 12.00, -22.00),
    (4, -4, -375.40, -395.90),
    (5, 0, -232.90, -229.90),
    (5, 1, 369.00, 375.50),
    (5, -1, 45.30, 42.80),
    (5, 2, 187.20, 187.20),
    (5, -2, 220.00, 230.50),
    (5, 3, -138.70, -135.20),
    (5, -3, -122.90, -120.40),
    (5, 4, -141.90, -130.40),
    (5, -4, 42.90, 51.40),
    (5, 5, 20.90, 25.90),
    (5, -5, 106.20, 115.70),
    (6, 0, 64.30, 63.30),
    (6, 1, 63.80, 62.30),
    (6, -1, -18.40, -16.90),
    (6, 2, 76.70, 80.70),
    (6, -2, 16.80, 8.80),
    (6, 3, -115.70, -109.70),
    (6, -3, 48.90, 46.90),
    (6, 4, -40.90, -44.90),
    (6, -4, -59.80, -55.80),
    (6, 5, 14.90, 16.90),
    (6, -5, 10.90, 14.40),
    (6, 6, -60.80, -56.30),
    (6, -6, 72.80, 77.30),
    (7, 0, 79.60, 79.10),
    (7, 1, -76.90, -77.40),
    (7, -1, -48.90, -45.90),
    (7, 2, -8.80, -9.30),
    (7, -2, -14.40, -11.90),
    (7, 3, 59.30, 61.80),
    (7, -3, -1.00, -4.50),
    (7, 4, 15.80, 15.30),
    (7, -4, 23.50, 23.50),
    (7, 5, 2.50, -1.50),
    (7, -5, -7.40, -11.90),
    (7, 6, -11.20, -15.20),
    (7, -6, -25.10, -22.60),
    (7, 7, 14.30, 18.80),
    (7, -7, -2.20, -3.70),
    (8, 0, 23.10, 22.60),
    (8, 1, 10.90, 11.90),
    (8, -1, 7.20, 5.70),
    (8, 2, -17.50, -17.50),
    (8, -2, -12.60, -10.60),
    (8, 3, 2.00, 4.00),
    (8, -3, 11.50, 10.00),
    (8, 4, -21.80, -22.30),
    (8, -4, -9.70, -7.70),
    (8, 5, 16.90, 18.40),
    (8, -5, 12.70, 10.20),
    (8, 6, 14.90, 15.40),
    (8, -6, 0.70, -2.30),
    (8, 7, -16.80, -16.80),
    (8, -7, -5.20, -3.70),
    (8, 8, 1.00, 2.50),
    (8, -8, 3.90, 4.90),
)


def decimal_year(t_j2000: float) -> float:
    """Seconds since J2000 (2000-01-01T12:00) -> decimal year (365.25-day years)."""
    return 2000.0 + (t_j2000 / 86400.0 + 0.5) / 365.25


class Igrf:
    """Holds Schmidt-normalised g/h for one decimal year (refresh with set_year)."""

    def __init__(self, nmax: int = NMAX, year: float = EPOCH0) -> None:
        self.nmax = max(1, min(NMAX, int(nmax)))
        n1 = self.nmax + 1
        self.g = [[0.0] * n1 for _ in range(n1)]
        self.h = [[0.0] * n1 for _ in range(n1)]
        self.P = [[0.0] * n1 for _ in range(n1)]
        self.dP = [[0.0] * n1 for _ in range(n1)]
        # Schmidt factors (Gauss-normalised recursion below -> Schmidt)
        S = [[0.0] * n1 for _ in range(n1)]
        S[0][0] = 1.0
        for n in range(1, n1):
            S[n][0] = S[n - 1][0] * (2 * n - 1) / n
            for m in range(1, n + 1):
                S[n][m] = S[n][m - 1] * math.sqrt((n - m + 1) * (2.0 if m == 1 else 1.0) / (n + m))
        self.S = S
        self.K = [[((n - 1) ** 2 - m * m) / ((2 * n - 1) * (2 * n - 3)) if n > 1 else 0.0
                   for m in range(n1)] for n in range(n1)]
        self.year = None
        self.set_year(year)

    def set_year(self, year: float) -> None:
        if self.year is not None and abs(year - self.year) < 1e-3:
            return
        self.year = year
        f = (year - EPOCH0) / (EPOCH1 - EPOCH0)
        for n, m, v0, v1 in _COEFFS:
            if n > self.nmax:
                continue
            val = (v0 + f * (v1 - v0)) * 1e-9 * self.S[n][abs(m)]
            if m >= 0:
                self.g[n][m] = val
            else:
                self.h[n][-m] = val

    def dipole_vector(self) -> tuple[float, float, float]:
        """ECEF vector (g11, h11, g10) in T (Schmidt = Gauss for n=1)."""
        return self.g[1][1], self.h[1][1], self.g[1][0]

    def field_ecef(self, x: float, y: float, z: float) -> tuple[float, float, float]:
        """Field at ECEF position (m) -> ECEF vector (T)."""
        nmax = self.nmax
        r = math.sqrt(x * x + y * y + z * z)
        rho = math.sqrt(x * x + y * y)
        c = z / r                       # cos colatitude
        s = max(rho / r, 1e-12)         # sin colatitude
        phi = math.atan2(y, x)
        P, dP, K, g, h = self.P, self.dP, self.K, self.g, self.h
        P[0][0], dP[0][0] = 1.0, 0.0
        cm = [math.cos(m * phi) for m in range(nmax + 1)]
        sm = [math.sin(m * phi) for m in range(nmax + 1)]
        ar = A_REF / r
        arn = ar * ar                   # (a/r)^(n+2), n = 0
        br = bt = bp = 0.0
        for n in range(1, nmax + 1):
            arn *= ar
            sr = st = sp = 0.0
            for m in range(n + 1):
                if n == m:
                    P[n][m] = s * P[n - 1][m - 1]
                    dP[n][m] = s * dP[n - 1][m - 1] + c * P[n - 1][m - 1]
                elif n == 1:
                    P[n][m] = c * P[0][m]
                    dP[n][m] = c * dP[0][m] - s * P[0][m]
                else:
                    k = K[n][m]
                    P[n][m] = c * P[n - 1][m] - k * P[n - 2][m]
                    dP[n][m] = c * dP[n - 1][m] - s * P[n - 1][m] - k * dP[n - 2][m]
                gc = g[n][m] * cm[m] + h[n][m] * sm[m]
                sr += gc * P[n][m]
                st += gc * dP[n][m]
                sp += m * (g[n][m] * sm[m] - h[n][m] * cm[m]) * P[n][m]
            br += (n + 1) * arn * sr
            bt -= arn * st
            bp += arn * sp
        bp /= s
        # spherical (r, theta, phi) -> ECEF
        cp, spn = (x / rho, y / rho) if rho > 1e-9 else (1.0, 0.0)
        return (br * s * cp + bt * c * cp - bp * spn,
                br * s * spn + bt * c * spn + bp * cp,
                br * c - bt * s)


def dipole_ecef(m: tuple[float, float, float], x: float, y: float, z: float) -> tuple[float, float, float]:
    """Centred tilted dipole from the degree-1 coefficients ``m`` = (g11, h11, g10) [T]:
    B = (a/r)^3 [3 (m.r^) r^ - m]."""
    r = math.sqrt(x * x + y * y + z * z)
    ux, uy, uz = x / r, y / r, z / r
    k = (A_REF / r) ** 3
    d = 3.0 * (m[0] * ux + m[1] * uy + m[2] * uz)
    return k * (d * ux - m[0]), k * (d * uy - m[1]), k * (d * uz - m[2])
