"""PLACEHOLDER kinematic attitude (no dynamics). A later phase replaces this
module with rigid-body dynamics + magnetorquer control; keep the output
channel ids (att.q_bi, att.w_b, att.*_b) so the UI keeps working.

Presets (param ``adcs.attitude_preset``):
* nadir         +Z body -> nadir, +X body -> along velocity (orthogonalised)
* sun-pointing  ``adcs.sun_axis`` -> Sun, +Z (or +Y if the Sun axis is +-Z)
                as close as possible to nadir
* inertial      holds the attitude it had when selected
* slow-spin     spins about ``adcs.spin_axis`` at ``adcs.spin_rate``,
                starting from the attitude it had when selected

Quaternion convention: scalar-first [w,x,y,z], body -> ECI.
Written with scalar math (no per-tick numpy allocation).
"""
from __future__ import annotations

import math

from ..core.module import SimModule

PRESETS = ["nadir", "sun-pointing", "inertial", "slow-spin"]
AXES = {"+X": (1.0, 0.0, 0.0), "-X": (-1.0, 0.0, 0.0), "+Y": (0.0, 1.0, 0.0),
        "-Y": (0.0, -1.0, 0.0), "+Z": (0.0, 0.0, 1.0), "-Z": (0.0, 0.0, -1.0)}


def _norm(a):
    n = math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
    if n < 1e-12:
        return None
    return a[0] / n, a[1] / n, a[2] / n


def _cross(a, b):
    return a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]


def _triad(a_b, b_b, a_i, b_i):
    """Rotation (row-major 9-tuple, v_i = R v_b) that maps body a_b -> a_i
    exactly and b_b as close as possible to b_i."""
    t2b = _norm(_cross(a_b, b_b))
    t2i = _norm(_cross(a_i, b_i))
    if t2i is None:   # degenerate: secondary parallel to primary
        alt = (0.0, 0.0, 1.0) if abs(a_i[2]) < 0.9 else (1.0, 0.0, 0.0)
        t2i = _norm(_cross(a_i, alt))
    t3b, t3i = _cross(a_b, t2b), _cross(a_i, t2i)
    # R = Ti Tb^T with columns t1, t2, t3 (unrolled)
    a0, a1, a2 = a_i
    b0, b1, b2 = t2i
    c0, c1, c2 = t3i
    p0, p1, p2 = a_b
    q0, q1, q2 = t2b
    r0, r1, r2 = t3b
    return (a0 * p0 + b0 * q0 + c0 * r0, a0 * p1 + b0 * q1 + c0 * r1, a0 * p2 + b0 * q2 + c0 * r2,
            a1 * p0 + b1 * q0 + c1 * r0, a1 * p1 + b1 * q1 + c1 * r1, a1 * p2 + b1 * q2 + c1 * r2,
            a2 * p0 + b2 * q0 + c2 * r0, a2 * p1 + b2 * q1 + c2 * r1, a2 * p2 + b2 * q2 + c2 * r2)


def _dcm_to_q(m):
    m00, m01, m02, m10, m11, m12, m20, m21, m22 = m
    tr = m00 + m11 + m22
    if tr > 0:
        s = 2.0 * math.sqrt(tr + 1.0)
        q = (0.25 * s, (m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s)
    elif m00 > m11 and m00 > m22:
        s = 2.0 * math.sqrt(1.0 + m00 - m11 - m22)
        q = ((m21 - m12) / s, 0.25 * s, (m01 + m10) / s, (m02 + m20) / s)
    elif m11 > m22:
        s = 2.0 * math.sqrt(1.0 + m11 - m00 - m22)
        q = ((m02 - m20) / s, (m01 + m10) / s, 0.25 * s, (m12 + m21) / s)
    else:
        s = 2.0 * math.sqrt(1.0 + m22 - m00 - m11)
        q = ((m10 - m01) / s, (m02 + m20) / s, (m12 + m21) / s, 0.25 * s)
    n = 1.0 / math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3])
    return (q[0] * n, q[1] * n, q[2] * n, q[3] * n)


def _q_to_dcm(q):
    w, x, y, z = q
    return (1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y),
            2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x),
            2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y))


def _qmul(a, b):
    aw, ax, ay, az = a
    bw, bx, by, bz = b
    return (aw * bw - ax * bx - ay * by - az * bz, aw * bx + ax * bw + ay * bz - az * by,
            aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw)


class KinematicAttitude(SimModule):
    name = "attitude"
    rate = 0.1
    order = 40
    params_used = ("adcs.attitude_preset", "adcs.sun_axis", "adcs.spin_axis", "adcs.spin_rate")

    def declare(self, tm):
        E, G = "adcs", "attitude"
        L3 = ["x", "y", "z"]
        self.o_q = tm.add("att.q_bi", unit="-", size=4, desc="Attitude quaternion body->ECI, scalar first", group=G, entity=E, labels=["w", "x", "y", "z"])
        self.o_w = tm.add("att.w_b", unit="deg/s", size=3, desc="Body angular rate wrt ECI, body frame", group=G, entity=E, labels=L3)
        self.o_sun = tm.add("att.sun_b", unit="-", size=3, desc="Sun unit vector, body frame", group=G, entity=E, labels=L3)
        self.o_nad = tm.add("att.nadir_b", unit="-", size=3, desc="Nadir unit vector, body frame", group=G, entity=E, labels=L3)
        self.o_vel = tm.add("att.vel_b", unit="-", size=3, desc="Velocity unit vector, body frame", group=G, entity=E, labels=L3)
        self.o_pre = tm.add("att.preset", unit="-", desc="Active kinematic preset", group=G, entity=E, kind="enum", enum=PRESETS)
        tm_ = self.ctx.tm
        self.i_r, self.i_v = tm_.offset("orbit.r_eci"), tm_.offset("orbit.v_eci")
        self.i_ts, self.i_sun = tm_.offset("orbit.t_state"), tm_.offset("env.sun_eci")
        self.q = (1.0, 0.0, 0.0, 0.0)

    def configure(self):
        preset = self.p("adcs.attitude_preset")
        self.sun_axis = AXES[self.p("adcs.sun_axis")]
        self.spin_axis = AXES[self.p("adcs.spin_axis")]
        self.spin_rate = self.p("adcs.spin_rate")
        changed = getattr(self, "preset", None) != preset
        self.preset = preset
        self.preset_idx = PRESETS.index(preset)
        if changed or preset == "slow-spin":
            self.q0 = self.q          # hold / spin from the current attitude
            self.t0 = self.ctx.clock.t

    def reset(self):
        self.preset = None
        self.q = (1.0, 0.0, 0.0, 0.0)
        self.configure()
        t = self.ctx.clock.t
        self.q = self._target(t)
        self.q0, self.t0 = self.q, t
        self._publish(t, self.q, (0.0, 0.0, 0.0))

    def step(self, t, dt):
        t1 = t + dt
        q = self._target(t1)
        qp = self.q
        if qp[0] * q[0] + qp[1] * q[1] + qp[2] * q[2] + qp[3] * q[3] < 0:
            q = (-q[0], -q[1], -q[2], -q[3])
        # body rate from finite difference: dq = qp* (x) q ; w = 2 vec(dq)/dt
        dq = _qmul((qp[0], -qp[1], -qp[2], -qp[3]), q)
        k = 2.0 / dt
        self.q = q
        self._publish(t1, q, (k * dq[1], k * dq[2], k * dq[3]))

    # ------------------------------------------------------------------
    def _rv(self, t):
        g = self.ctx.tm.v.item
        age = t - g(self.i_ts)          # extrapolate orbit state to now
        i, j = self.i_r, self.i_v
        vx, vy, vz = g(j), g(j + 1), g(j + 2)
        return (g(i) + vx * age, g(i + 1) + vy * age, g(i + 2) + vz * age), (vx, vy, vz)

    def _target(self, t):
        p = self.preset
        if p == "inertial":
            return self.q0
        if p == "slow-spin":
            ang = 0.5 * self.spin_rate * (t - self.t0)
            s = math.sin(ang)
            a = self.spin_axis
            return _qmul(self.q0, (math.cos(ang), a[0] * s, a[1] * s, a[2] * s))
        r, vel = self._rv(t)
        nadir = _norm((-r[0], -r[1], -r[2]))
        if p == "sun-pointing":
            g = self.ctx.tm.v.item
            sun = (g(self.i_sun), g(self.i_sun + 1), g(self.i_sun + 2))
            sec = (0.0, 0.0, 1.0) if abs(self.sun_axis[2]) < 0.5 else (0.0, 1.0, 0.0)
            m = _triad(self.sun_axis, sec, sun, nadir)
        else:  # nadir
            m = _triad((0.0, 0.0, 1.0), (1.0, 0.0, 0.0), nadir, _norm(vel))
        return _dcm_to_q(m)

    def _publish(self, t, q, w):
        v = self.ctx.tm.v
        o = self.o_q
        v[o], v[o + 1], v[o + 2], v[o + 3] = q
        v[self.o_w], v[self.o_w + 1], v[self.o_w + 2] = w
        m = _q_to_dcm(q)
        r, vel = self._rv(t)
        nadir = _norm((-r[0], -r[1], -r[2]))
        vhat = _norm(vel)
        s = self.i_sun
        g = v.item
        sun = (g(s), g(s + 1), g(s + 2))
        for off, a in ((self.o_sun, sun), (self.o_nad, nadir), (self.o_vel, vhat)):
            # body = R^T eci
            v[off] = m[0] * a[0] + m[3] * a[1] + m[6] * a[2]
            v[off + 1] = m[1] * a[0] + m[4] * a[1] + m[7] * a[2]
            v[off + 2] = m[2] * a[0] + m[5] * a[1] + m[8] * a[2]
        v[self.o_pre] = self.preset_idx
