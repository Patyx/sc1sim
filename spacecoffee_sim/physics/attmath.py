"""Scalar attitude helpers (no numpy, no allocation beyond tuples).

Conventions (docs/CONTRACTS.md): quaternions scalar-first [w,x,y,z]; ``q_bi``
rotates body vectors into ECI. A DCM is a row-major 9-tuple ``m`` with
``v_eci = m v_body`` (columns = body axes in ECI).

Pointing targets shared by the ADCS controller and the ``ideal`` attitude
model live here too (``Pointing``), so both use exactly the same definition.
"""
from __future__ import annotations

import math

MODES = ["off", "detumble", "level_hold", "prograde", "retrograde", "manual",
         "field_point", "cartwheel", "sun_spin", "auto"]  # phase 25: modes appended (indices of the old ones kept)
M_OFF, M_DETUMBLE, M_LEVEL, M_PRO, M_RETRO, M_MANUAL, M_FIELD, M_CART, M_SUNSPIN, M_AUTO = range(10)
HOLD_MODES = (M_LEVEL, M_PRO, M_RETRO)
AXIS_MODES = (M_FIELD, M_CART, M_SUNSPIN)   # phase 25: one body axis pointed (plus a spin); roll free or spinning

AXES = {"+X": (1.0, 0.0, 0.0), "-X": (-1.0, 0.0, 0.0), "+Y": (0.0, 1.0, 0.0),
        "-Y": (0.0, -1.0, 0.0), "+Z": (0.0, 0.0, 1.0), "-Z": (0.0, 0.0, -1.0)}


def norm(a):
    n = math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2])
    if n < 1e-15:
        return None
    return a[0] / n, a[1] / n, a[2] / n


def cross(a, b):
    return a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]


def dot(a, b):
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]


def angle(a, b):
    """Angle between two unit vectors, rad (robust near 0 and pi)."""
    c = cross(a, b)
    return math.atan2(math.sqrt(dot(c, c)), dot(a, b))


def mxv(m, a):
    return (m[0] * a[0] + m[1] * a[1] + m[2] * a[2],
            m[3] * a[0] + m[4] * a[1] + m[5] * a[2],
            m[6] * a[0] + m[7] * a[1] + m[8] * a[2])


def mtxv(m, a):
    """m^T a (ECI -> body for a body->ECI DCM)."""
    return (m[0] * a[0] + m[3] * a[1] + m[6] * a[2],
            m[1] * a[0] + m[4] * a[1] + m[7] * a[2],
            m[2] * a[0] + m[5] * a[1] + m[8] * a[2])


def mxm(a, b):
    return tuple(sum(a[3 * i + k] * b[3 * k + j] for k in range(3)) for i in range(3) for j in range(3))


def from_columns(c0, c1, c2):
    return (c0[0], c1[0], c2[0], c0[1], c1[1], c2[1], c0[2], c1[2], c2[2])


def triad(a_b, b_b, a_i, b_i):
    """DCM mapping body a_b -> a_i exactly and b_b as close as possible to b_i."""
    t2b = norm(cross(a_b, b_b))
    t2i = norm(cross(a_i, b_i))
    if t2i is None:   # degenerate: secondary parallel to primary
        alt = (0.0, 0.0, 1.0) if abs(a_i[2]) < 0.9 else (1.0, 0.0, 0.0)
        t2i = norm(cross(a_i, alt))
    if t2b is None:
        alt = (0.0, 0.0, 1.0) if abs(a_b[2]) < 0.9 else (1.0, 0.0, 0.0)
        t2b = norm(cross(a_b, alt))
    t3b, t3i = cross(a_b, t2b), cross(a_i, t2i)
    ti = from_columns(a_i, t2i, t3i)
    tb = from_columns(a_b, t2b, t3b)
    # R = Ti Tb^T
    return tuple(sum(ti[3 * i + k] * tb[3 * j + k] for k in range(3)) for i in range(3) for j in range(3))


def dcm_to_q(m):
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
    if q[0] < 0:
        n = -n
    return (q[0] * n, q[1] * n, q[2] * n, q[3] * n)


def q_to_dcm(q):
    w, x, y, z = q
    return (1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y),
            2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x),
            2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y))


def qmul(a, b):
    aw, ax, ay, az = a
    bw, bx, by, bz = b
    return (aw * bw - ax * bx - ay * by - az * bz, aw * bx + ax * bw + ay * bz - az * by,
            aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw)


def qconj(q):
    return (q[0], -q[1], -q[2], -q[3])


def q_axis_angle(axis, ang):
    s = math.sin(0.5 * ang)
    return (math.cos(0.5 * ang), axis[0] * s, axis[1] * s, axis[2] * s)


def q_angle(q):
    """Rotation angle of a unit quaternion, rad in [0, pi]."""
    v = math.sqrt(q[1] * q[1] + q[2] * q[2] + q[3] * q[3])
    return 2.0 * math.atan2(v, abs(q[0]))


def euler321_dcm(roll, pitch, yaw):
    """Body -> frame DCM for a yaw (z), pitch (y), roll (x) sequence: R = Rz Ry Rx."""
    cr, sr = math.cos(roll), math.sin(roll)
    cp, sp = math.cos(pitch), math.sin(pitch)
    cy, sy = math.cos(yaw), math.sin(yaw)
    return (cy * cp, cy * sp * sr - sy * cr, cy * sp * cr + sy * sr,
            sy * cp, sy * sp * sr + cy * cr, sy * sp * cr - cy * sr,
            -sp, cp * sr, cp * cr)


def lvlh_dcm(r, v):
    """LVLH -> ECI DCM. x = along-track (velocity orthogonalised to r),
    z = nadir, y = z x x (= -orbit normal)."""
    z = norm((-r[0], -r[1], -r[2]))
    hn = norm(cross(r, v))
    y = (-hn[0], -hn[1], -hn[2])
    x = cross(y, z)
    return from_columns(x, y, z)


class Pointing:
    """Targets of the hold family (level_hold, prograde, retrograde), built from
    ``adcs.*`` parameters. All three put body X (antenna) on the orbit normal
    (side ``adcs.x_side``) and pitch the camera/thruster axis +Z about X, in the
    orbit plane: angle ``th`` from nadir towards the velocity side.
    level_hold: th = ``adcs.level_pitch``; prograde: +Z along-track (th = +90);
    retrograde: +Z against the track (th = -90). ``target_dcm`` returns the
    body->ECI DCM, or None for off / detumble / manual."""

    def __init__(self):
        self.x_sign = 1.0
        self.c = {}
        self.fp_dir, self.cw_side, self.cw_rate, self.ss_face, self.ss_rate = "down", 1.0, 0.0, -1.0, 0.0

    @classmethod
    def from_params(cls, p):
        s = cls()
        s.x_sign = 1.0 if p("adcs.x_side") == "+normal" else -1.0
        s.th = {}
        for mode, th in ((M_LEVEL, p("adcs.level_pitch")), (M_PRO, 0.5 * math.pi), (M_RETRO, -0.5 * math.pi)):
            # LVLH coordinates (x along-track, y = -orbit normal, z nadir)
            xb = (0.0, -s.x_sign, 0.0)
            zb = (math.sin(th), 0.0, math.cos(th))
            s.c[mode] = from_columns(xb, cross(zb, xb), zb)
            s.th[mode] = th
        # phase 25: axis modes
        s.fp_dir = p("adcs.fp_direction")
        s.cw_side = 1.0 if p("adcs.cw_side") == "+normal" else -1.0
        s.cw_rate = p("adcs.cw_rate")
        s.ss_face = 1.0 if p("adcs.ss_face") == "+Z" else -1.0
        s.ss_rate = p("adcs.ss_rate")
        return s

    def target_dcm(self, mode, r, v, sun=None, b=None, t=0.0):
        c = self.c.get(mode)
        if c is not None:
            return mxm(lvlh_dcm(r, v), c)
        if mode in AXIS_MODES:          # phase 25 (the ideal attitude model and displays)
            a, ref, phase = self.axis_target(mode, r, v, sun, b, t)
            if a is None:
                return None
            if mode == M_CART:          # body Y on the axis, +Z turning through nadir
                L = lvlh_dcm(r, v)
                nad, trk = (L[2], L[5], L[8]), (L[0], L[3], L[6])
                z = tuple(math.cos(phase) * nad[k] + math.sin(phase) * trk[k] for k in range(3))
                return from_columns(cross(a, z), a, z)
            # field_point / sun_spin: body Z on the axis, X towards ref turned by phase about Z
            x0 = norm(cross(cross(a, ref), a)) or norm(cross(a, (0.0, 0.0, 1.0))) or (1.0, 0.0, 0.0)
            y0 = cross(a, x0)
            cp, sp = math.cos(phase), math.sin(phase)
            x = tuple(cp * x0[k] + sp * y0[k] for k in range(3))
            return from_columns(x, cross(a, x), a)
        return None

    def axis_target(self, mode, r, v, sun, b, t=0.0, prev_sign=None):
        """Phase 25: (pointed axis direction in ECI, reference for the free roll, spin phase rad).
        field_point: body Z along the field line (fp_direction: along / against B, or down =
        the sense that looks below the horizon, kept within 10 deg of horizontal by prev_sign);
        cartwheel: body Y on the orbit normal (cw_side), spinning at cw_rate relative to LVLH;
        sun_spin: body Z with ss_face toward the Sun, spinning at ss_rate."""
        h = norm(cross(r, v))
        if mode == M_FIELD:
            bu = norm(b) if b is not None else None
            if bu is None or h is None:
                return None, None, 0.0
            sg = self.field_sign(bu, r, prev_sign)
            return (sg * bu[0], sg * bu[1], sg * bu[2]), (self.x_sign * h[0], self.x_sign * h[1], self.x_sign * h[2]), 0.0
        if mode == M_CART:
            if h is None:
                return None, None, 0.0
            return (self.cw_side * h[0], self.cw_side * h[1], self.cw_side * h[2]), None, self.cw_rate * t
        if mode == M_SUNSPIN:
            su = norm(sun) if sun is not None else None
            if su is None:
                return None, None, 0.0
            f = self.ss_face            # body Z toward the Sun (+Z face) or away from it (-Z face)
            return (f * su[0], f * su[1], f * su[2]), (0.0, 0.0, 1.0), self.ss_rate * t
        return None, None, 0.0

    def field_sign(self, bu, r, prev=None):
        """Phase 25: +1 = body Z along B, -1 = against. 'down' picks the sense below the local
        horizontal, with a 10 deg hysteresis band around horizontal when prev is given."""
        if self.fp_dir == "along":
            return 1.0
        if self.fp_dir == "against":
            return -1.0
        ru = norm(r)
        d = -dot(bu, ru) if ru is not None else 0.0     # > 0: B points below the horizon
        if prev is not None and abs(d) < math.sin(math.radians(10.0)):
            return prev
        return 1.0 if d >= 0 else -1.0

    def target_rate_eci(self, mode, r, v):
        """Angular velocity of the target frame (= LVLH rate for the hold family), ECI."""
        if mode in HOLD_MODES:
            r2 = dot(r, r)
            h = cross(r, v)
            return (h[0] / r2, h[1] / r2, h[2] / r2)
        return (0.0, 0.0, 0.0)
