"""Attitude estimator (phase 11 D): a small multiplicative EKF on attitude + gyro bias,
fed by the magnetometer (always) and the coarse sun sensors (when sunlit, each photodiode
as a scalar measurement, so a single lit diode helps too), propagated on the gyro.

Conventions as in physics/attmath.py: q = body -> ECI, scalar first; body rate w (rad/s);
a body vector v_b = R(q)^T v_i.

State: q (estimate), b (gyro bias, rad/s). Error state dx = [dtheta (3, body), db (3)],
q_true = q (x) dq(dtheta). Covariance P (6 x 6).
* Propagate over dt with w = gyro - b:  q <- q (x) dq(w dt),
  Phi = I + F dt + (F dt)^2 / 2, F = [[-[w x], -I], [0, 0]],
  Q = [[(sv^2 dt + su^2 dt^3 / 3) I, -su^2 dt^2 / 2 I], [-su^2 dt^2 / 2 I, su^2 dt I]]
  (sv = gyro white noise, su = bias random walk).
* Update with a measured unit vector m (body) of a known reference r (ECI):
  h = R(q)^T r, y = m - h, H = [[h x], 0] (since R_true^T r = h + h x dtheta),
  S = H P H^T + s^2 I, K = P H^T S^-1, Joseph form for P; q <- q (x) dq(dtheta), b += db.
* TRIAD (attmath.triad) gives a full attitude from two vectors, used to start the filter.
"""
from __future__ import annotations

import math

import numpy as np

from .attmath import dcm_to_q, dot, q_angle, q_to_dcm, qconj, qmul, triad

STATUS = ["truth_noise", "init", "sun-aided", "mag+gyro", "gyro-only"]
ST_TRUTH, ST_INIT, ST_SUN, ST_MAG, ST_GYRO = range(5)


def dq_small(theta) -> tuple[float, float, float, float]:
    """Quaternion of the rotation vector ``theta`` (rad), exact for any size."""
    a = math.sqrt(theta[0] * theta[0] + theta[1] * theta[1] + theta[2] * theta[2])
    if a < 1e-12:
        return (1.0, 0.5 * theta[0], 0.5 * theta[1], 0.5 * theta[2])
    s = math.sin(0.5 * a) / a
    return (math.cos(0.5 * a), s * theta[0], s * theta[1], s * theta[2])


def _skew(v) -> np.ndarray:
    return np.array([[0.0, -v[2], v[1]], [v[2], 0.0, -v[0]], [-v[1], v[0], 0.0]])


def _unit(v):
    n = math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2])
    return None if n < 1e-12 else (v[0] / n, v[1] / n, v[2] / n)


def css_sun_vector(css, normals, lit_min: float):
    """Full sun unit vector (body) from cosine photodiodes, or None (phase 12: any number
    and any set of normals). Each lit diode (reading > lit_min, readings are fractions of
    full scale in full sunlight) gives the sun component along its normal. Lit normals
    spanning 3D: least squares. Spanning a plane: the in-plane part by least squares, the
    out-of-plane part from the unit length, its sign from the dark diodes (they must read
    ~0, i.e. face away). Fewer than two lit diodes, or an unresolved sign: None."""
    lit = [k for k in range(len(normals)) if css[k] > lit_min]
    if len(lit) < 2:
        return None
    A = np.array([normals[k] for k in lit], dtype=float)
    y = np.array([css[k] for k in lit], dtype=float)
    _, sv, vt = np.linalg.svd(A)
    rank = int((sv > 1e-6 * sv[0]).sum())
    s0 = np.linalg.lstsq(A, y, rcond=None)[0]
    if rank >= 3:
        return _unit(tuple(s0))
    if rank < 2:
        return None
    nvec = vt[2]
    t = math.sqrt(max(0.0, 1.0 - float(s0 @ s0)))
    dark = [k for k in range(len(normals)) if k not in lit]
    best = []
    for sgn in (1.0, -1.0):
        c = s0 + sgn * t * nvec
        bad = sum(max(0.0, float(np.dot(normals[k], c)) - lit_min) for k in dark)
        best.append((bad, sgn))
    if t > 0.05 and abs(best[0][0] - best[1][0]) < 1e-9:
        return None                       # nothing tells the two solutions apart
    sgn = min(best)[1]
    return _unit(tuple(s0 + sgn * t * nvec))


class Mekf:
    """Multiplicative EKF on attitude + gyro bias (see the module docstring)."""

    def __init__(self, q0, b0, sig_att: float, sig_bias: float) -> None:
        self.q = tuple(q0)
        self.b = np.array(b0, dtype=float)
        self.P = np.diag([sig_att ** 2] * 3 + [sig_bias ** 2] * 3)

    # ------------------------------------------------------------------
    def propagate(self, w_meas, dt: float, sig_v: float, sig_u: float) -> None:
        w = np.array(w_meas, dtype=float) - self.b
        self.q = _norm_q(qmul(self.q, dq_small(w * dt)))
        F = np.zeros((6, 6))
        F[:3, :3] = -_skew(w)
        F[:3, 3:] = -np.eye(3)
        Fd = F * dt
        Phi = np.eye(6) + Fd + 0.5 * Fd @ Fd
        I3 = np.eye(3)
        Q = np.zeros((6, 6))
        Q[:3, :3] = (sig_v ** 2 * dt + sig_u ** 2 * dt ** 3 / 3.0) * I3
        Q[:3, 3:] = Q[3:, :3] = -(sig_u ** 2 * dt ** 2 / 2.0) * I3
        Q[3:, 3:] = sig_u ** 2 * dt * I3
        self.P = Phi @ self.P @ Phi.T + Q

    def update(self, m_body, r_eci, sigma: float) -> float:
        """One unit-vector measurement. Returns the innovation angle (rad)."""
        R = q_to_dcm(self.q)
        h = (R[0] * r_eci[0] + R[3] * r_eci[1] + R[6] * r_eci[2],
             R[1] * r_eci[0] + R[4] * r_eci[1] + R[7] * r_eci[2],
             R[2] * r_eci[0] + R[5] * r_eci[1] + R[8] * r_eci[2])
        y = np.array([m_body[0] - h[0], m_body[1] - h[1], m_body[2] - h[2]])
        H = np.zeros((3, 6))
        H[:, :3] = _skew(h)
        S = H @ self.P @ H.T + sigma ** 2 * np.eye(3)
        K = self.P @ H.T @ np.linalg.inv(S)
        dx = K @ y
        IKH = np.eye(6) - K @ H
        self.P = IKH @ self.P @ IKH.T + K @ (sigma ** 2 * np.eye(3)) @ K.T
        self.q = _norm_q(qmul(self.q, dq_small(dx[:3])))
        self.b = self.b + dx[3:]
        return math.acos(max(-1.0, min(1.0, dot(m_body, h))))

    def update_scalar(self, n_body, r_eci, y_meas: float, sigma: float) -> float:
        """Phase 12: one photodiode as a scalar measurement y = n . R(q)^T r (the sun
        component along the diode normal). H = n^T [h x]. Returns the innovation."""
        R = q_to_dcm(self.q)
        h = (R[0] * r_eci[0] + R[3] * r_eci[1] + R[6] * r_eci[2],
             R[1] * r_eci[0] + R[4] * r_eci[1] + R[7] * r_eci[2],
             R[2] * r_eci[0] + R[5] * r_eci[1] + R[8] * r_eci[2])
        n = np.array(n_body, dtype=float)
        H = np.zeros((1, 6))
        H[0, :3] = n @ _skew(h)
        S = float((H @ self.P @ H.T)[0, 0]) + sigma ** 2
        K = (self.P @ H.T) / S
        inn = y_meas - float(n @ np.array(h))
        dx = K[:, 0] * inn
        IKH = np.eye(6) - K @ H
        self.P = IKH @ self.P @ IKH.T + (sigma ** 2) * (K @ K.T)
        self.q = _norm_q(qmul(self.q, dq_small(dx[:3])))
        self.b = self.b + dx[3:]
        return inn

    def reset_triad(self, m1_b, m2_b, r1_i, r2_i, sig_att: float) -> None:
        """Restart the attitude from TRIAD (primary vector 1); keeps the bias estimate."""
        self.q = dcm_to_q(triad(m1_b, m2_b, r1_i, r2_i))
        self.P[:3, :] = 0.0
        self.P[:, :3] = 0.0
        self.P[:3, :3] = sig_att ** 2 * np.eye(3)

    def sigma_att(self) -> float:
        """1-sigma attitude uncertainty (rad): the largest axis."""
        return math.sqrt(max(0.0, float(np.max(np.diag(self.P)[:3]))))


def attitude_error(q_est, q_true) -> float:
    """Angle (rad) of the rotation between estimate and truth."""
    return q_angle(qmul(qconj(q_true), q_est))


def _norm_q(q):
    n = math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3])
    s = 1.0 / n if q[0] >= 0 else -1.0 / n
    return (q[0] * s, q[1] * s, q[2] * s, q[3] * s)


def unit(v):
    return _unit(v)




class FieldKf:
    """Batch 2b: gyro + magnetometer fusion for the field vector (body frame).

    The magnetometer reads the Earth field plus an offset that the torquers leave behind
    after each firing (remanence after the degauss, per coil along its own axis). The gyro
    says how the Earth field turns in the body, so a change of the reading that the rotation
    does not explain is a change of the offset.

    State x = [B (3), d (3)] in T: Earth field in the body and the magnetometer offset.
    * Predict over dt with the measured rate w: B <- B - (w x B) dt (the field's own turning
      in inertial space is process noise, sig_b per sqrt(s)); d constant.
    * After a coil fires, its offset is new: d_k <- the known systematic part, its variance
      reset to the expected spread (fire()).
    * Magnetometer: z = B + d (sig_m). Field strength: |B| = the field model's strength at the
      orbit position (needs no attitude; sig_mod), which separates the offset from the field.
    """

    def __init__(self, b0, sig_b0: float, sig_d0: float) -> None:
        self.x = np.zeros(6)
        self.x[:3] = b0
        self.P = np.diag([sig_b0 ** 2] * 3 + [sig_d0 ** 2] * 3)

    def predict(self, w, dt: float, sig_b: float) -> None:
        B = self.x[:3]
        wv = np.asarray(w, dtype=float)
        self.x[:3] = B - np.cross(wv, B) * dt
        F = np.eye(6)
        F[:3, :3] -= _skew(wv) * dt
        self.P = F @ self.P @ F.T
        self.P[0, 0] += sig_b ** 2 * dt
        self.P[1, 1] += sig_b ** 2 * dt
        self.P[2, 2] += sig_b ** 2 * dt

    def fire(self, k: int, mean: float, sig: float) -> None:
        """Coil k fired: its offset is redrawn (known mean, spread sig)."""
        j = 3 + k
        self.x[j] = mean
        self.P[j, :] = 0.0
        self.P[:, j] = 0.0
        self.P[j, j] = sig ** 2

    def _upd(self, y, H, R):
        S = H @ self.P @ H.T + R
        K = self.P @ H.T @ np.linalg.inv(S)
        self.x = self.x + K @ y
        IKH = np.eye(6) - K @ H
        self.P = IKH @ self.P @ IKH.T + K @ R @ K.T

    def update_mag(self, z, sig_m: float) -> None:
        H = np.hstack([np.eye(3), np.eye(3)])
        y = np.asarray(z, dtype=float) - H @ self.x
        self._upd(y, H, sig_m ** 2 * np.eye(3))

    def update_norm(self, b_model: float, sig_mod: float) -> None:
        B = self.x[:3]
        n = float(np.linalg.norm(B))
        if n <= 0.0:
            return
        H = np.zeros((1, 6))
        H[0, :3] = B / n
        self._upd(np.array([b_model - n]), H, np.array([[sig_mod ** 2]]))

    @property
    def b(self):
        return (float(self.x[0]), float(self.x[1]), float(self.x[2]))

    @property
    def d(self):
        return (float(self.x[3]), float(self.x[4]), float(self.x[5]))
