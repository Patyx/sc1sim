"""Lumped-parameter thermal network, backward Euler with the T^4 term
linearised about the start-of-step temperature (one Newton step):

    C/dt (T1 - T0) = Q - L T1 - k (4 T0^3 T1 - 3 T0^4 - Ts^4)

L = conductance Laplacian (W/K), k_i = sigma * sum(eps * A) of node i's
exposed surfaces (W/K^4), Q = heat input (W).
Phase 15: radiative links between nodes (internal radiation), q = a (Ti^4 - Tj^4) with
a = sigma eps_eff A (W/K^4), are exact: each step their conductance is
a (Ti^2 + Tj^2)(Ti + Tj) from the start-of-step temperatures (the exact factorisation of
Ti^4 - Tj^4), added to L for that step; symmetric, so the energy balance stays closed. Unconditionally stable; the
linearised radiation used in the solve is also what is reported as heat out,
so  sum(C dT) = (sum Q - q_rad) dt  holds to round-off.
"""
from __future__ import annotations

import numpy as np

SIGMA = 5.670374419e-8

# Thermal nodes, fixed order.
NODES = ("zp", "zm", "yp", "ym", "xp", "xm", "wing_xp", "wing_xm",
         "battery", "obc", "radio", "camera", "vat", "frame",
         "antenna")   # phase 4: tape antenna node, appended (environment heat computed in modules/thermal.py)
N_NODES = len(NODES)
NODE = {n: i for i, n in enumerate(NODES)}
# surface index (illumination.SURFACES order) -> node index
SURF_NODE = (0, 1, 2, 3, 4, 5, 6, 6, 7, 7)


class ThermalNetwork:
    def __init__(self, C, links, k, t_space, rad_links=()):
        """C: (N,) J/K; links: list of (i, j, G W/K); k: (N,) W/K^4;
        rad_links: list of (i, j, a W/K^4) radiative node-to-node links (phase 15)."""
        self.C = np.asarray(C, float)
        n = self.C.size
        L = np.zeros((n, n))
        for i, j, g in links:
            L[i, i] += g
            L[j, j] += g
            L[i, j] -= g
            L[j, i] -= g
        self.L = L
        self.k = np.asarray(k, float)
        self.ks4 = self.k * t_space ** 4
        self._dt = None
        self._A0 = None
        self._A = np.zeros((n, n))
        self._diag = np.arange(n)
        self.q_rad = 0.0          # W, heat radiated in the last step
        rl = list(rad_links)
        self.ri = np.array([i for i, _, _ in rl], int)
        self.rj = np.array([j for _, j, _ in rl], int)
        self.ra = np.array([a for _, _, a in rl], float)

    def step(self, T, Q, dt):
        """Advance temperatures T (K, (N,)) by dt with heat input Q (W).
        Returns the new temperature array."""
        if dt != self._dt:
            self._dt = dt
            self._A0 = self.L + np.diag(self.C / dt)
        T3 = T * T * T
        A = self._A
        A[:] = self._A0
        A[self._diag, self._diag] += 4.0 * self.k * T3
        if self.ra.size:                       # phase 15: exact T^4 exchange between nodes
            ti, tj = T[self.ri], T[self.rj]
            g = self.ra * (ti * ti + tj * tj) * (ti + tj)
            np.add.at(A, (self.ri, self.ri), g)
            np.add.at(A, (self.rj, self.rj), g)
            np.add.at(A, (self.ri, self.rj), -g)
            np.add.at(A, (self.rj, self.ri), -g)
        b = self.C / dt * T + Q + self.k * (3.0 * T3 * T) + self.ks4
        T1 = np.linalg.solve(A, b)
        self.q_rad = float(np.dot(self.k, 4.0 * T3 * T1 - 3.0 * T3 * T) - self.ks4.sum())
        return T1
