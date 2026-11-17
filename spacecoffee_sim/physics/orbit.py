"""Orbit dynamics: two-body + J2 + exponential-atmosphere drag, RK4.

State y = [x, y, z, vx, vy, vz] in ECI (m, m/s). Written with scalar float
math so it can be wrapped by Numba later without changes in structure.
"""
from __future__ import annotations

import math

import numpy as np

from .astro import J2, MU, OMEGA_E, RE

# Piecewise exponential atmosphere (Vallado, Table 8-4): base alt km, rho0 kg/m^3, H km
_ATM = np.array([
    [0, 1.225, 7.249], [25, 3.899e-2, 6.349], [30, 1.774e-2, 6.682],
    [40, 3.972e-3, 7.554], [50, 1.057e-3, 8.382], [60, 3.206e-4, 7.714],
    [70, 8.770e-5, 6.549], [80, 1.905e-5, 5.799], [90, 3.396e-6, 5.382],
    [100, 5.297e-7, 5.877], [110, 9.661e-8, 7.263], [120, 2.438e-8, 9.473],
    [130, 8.484e-9, 12.636], [140, 3.845e-9, 16.149], [150, 2.070e-9, 22.523],
    [180, 5.464e-10, 29.740], [200, 2.789e-10, 37.105], [250, 7.248e-11, 45.546],
    [300, 2.418e-11, 53.628], [350, 9.518e-12, 53.298], [400, 3.725e-12, 58.515],
    [450, 1.585e-12, 60.828], [500, 6.967e-13, 63.822], [600, 1.454e-13, 71.835],
    [700, 3.614e-14, 88.667], [800, 1.170e-14, 124.64], [900, 5.245e-15, 181.05],
    [1000, 3.019e-15, 268.00],
])
_ATM_H = [float(x) for x in _ATM[:, 0] * 1e3]
_ATM_R = [float(x) for x in _ATM[:, 1]]
_ATM_S = [float(x) for x in _ATM[:, 2] * 1e3]


def density(h: float) -> float:
    """Atmospheric density (kg/m^3) at geometric altitude h (m)."""
    if h < 0.0:
        h = 0.0
    k = len(_ATM_H) - 1
    while k > 0 and h < _ATM_H[k]:
        k -= 1
    return _ATM_R[k] * math.exp(-(h - _ATM_H[k]) / _ATM_S[k])


def deriv(t, y, out, inv_bc: float, rho_scale: float) -> None:
    """dy/dt into ``out``. inv_bc = Cd*A/m (m^2/kg); 0 disables drag."""
    x, yy, z, vx, vy, vz = y[0], y[1], y[2], y[3], y[4], y[5]
    r2 = x * x + yy * yy + z * z
    r = math.sqrt(r2)
    mur3 = MU / (r2 * r)
    # J2
    k = 1.5 * J2 * MU * RE * RE / (r2 * r2 * r)
    zr2 = 5.0 * z * z / r2
    ax = -mur3 * x + k * x * (zr2 - 1.0)
    ay = -mur3 * yy + k * yy * (zr2 - 1.0)
    az = -mur3 * z + k * z * (zr2 - 3.0)
    if inv_bc > 0.0:
        # spherical-Earth altitude is adequate for drag
        rho = density(r - RE) * rho_scale
        wx, wy = vx + OMEGA_E * yy, vy - OMEGA_E * x   # v_rel = v - w x r
        wz = vz
        vr = math.sqrt(wx * wx + wy * wy + wz * wz)
        f = -0.5 * rho * inv_bc * vr
        ax += f * wx
        ay += f * wy
        az += f * wz
    out[0], out[1], out[2], out[3], out[4], out[5] = vx, vy, vz, ax, ay, az


class RK4:
    """Fixed-step RK4 with preallocated work arrays (no per-step allocation)."""

    def __init__(self) -> None:
        self.k1 = np.zeros(6)
        self.k2 = np.zeros(6)
        self.k3 = np.zeros(6)
        self.k4 = np.zeros(6)
        self.tmp = np.zeros(6)

    def step(self, t: float, y: np.ndarray, h: float, inv_bc: float, rho_scale: float) -> None:
        """Advance y in place by h seconds."""
        k1, k2, k3, k4, tmp = self.k1, self.k2, self.k3, self.k4, self.tmp
        deriv(t, y, k1, inv_bc, rho_scale)
        np.multiply(k1, 0.5 * h, out=tmp); tmp += y
        deriv(t + 0.5 * h, tmp, k2, inv_bc, rho_scale)
        np.multiply(k2, 0.5 * h, out=tmp); tmp += y
        deriv(t + 0.5 * h, tmp, k3, inv_bc, rho_scale)
        np.multiply(k3, h, out=tmp); tmp += y
        deriv(t + h, tmp, k4, inv_bc, rho_scale)
        # y += h/6 (k1 + 2k2 + 2k3 + k4)
        k2 += k3
        k2 *= 2.0
        k1 += k2
        k1 += k4
        k1 *= h / 6.0
        y += k1


def propagate_table(y0: np.ndarray, t0: float, t_back: float, t_fwd: float, h: float,
                    inv_bc: float, rho_scale: float) -> tuple[np.ndarray, np.ndarray]:
    """Propagate from (t0, y0) backward t_back seconds and forward t_fwd
    seconds with step h. Returns times (N,) and states (N,6), ascending."""
    rk = RK4()
    nb = int(math.ceil(t_back / h))
    nf = int(math.ceil(t_fwd / h))
    ts = t0 + h * np.arange(-nb, nf + 1, dtype=np.float64)
    ys = np.empty((nb + nf + 1, 6))
    ys[nb] = y0
    y = y0.copy()
    for k in range(nb):          # backward
        rk.step(t0 - k * h, y, -h, inv_bc, rho_scale)
        ys[nb - k - 1] = y
    y = y0.copy()
    for k in range(nf):          # forward
        rk.step(t0 + k * h, y, h, inv_bc, rho_scale)
        ys[nb + k + 1] = y
    return ts, ys
