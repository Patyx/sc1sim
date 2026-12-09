"""Rigid-body attitude dynamics (replaces the Phase-1 kinematic placeholder).

State: q (body->ECI, scalar first) and w (body rate wrt ECI, body frame).
Every base tick (0.1 s): torques evaluated at the start of the step and held,
then one RK4 step of

    I dw/dt = tau - w x (I w)          (full inertia tensor)
    dq/dt   = 1/2 q (x) (0, w)

and the quaternion is renormalised.

Torques: magnetorquers m x B (dipole from ``adcs.mtq_dipole`` while
``t < adcs.mtq_on_until``), gravity gradient 3 mu/r^3 (u x I u), residual
dipole m_res x B, aerodynamic r_cp x F_drag (F = 1/2 rho v^2 m/BC, same
ballistic coefficient as the orbit), constant disturbance.

Inertia: ``sc.inertia_deployed`` or ``sc.inertia_stowed`` by ``sc.deployed``;
a live change keeps the body angular momentum (w' = I'^-1 I w).

``att.model = ideal``: the attitude follows the active ADCS mode's target
exactly (no actuators): hold modes snap to their target, detumble holds still,
off tumbles freely, manual applies the commanded dipoles (dynamics as usual).
"""
from __future__ import annotations

import math

from ..core.module import SimModule
from ..physics import astro
from ..physics.attmath import (AXIS_MODES, HOLD_MODES, MODES, M_AUTO, M_DETUMBLE, M_MANUAL, Pointing, dcm_to_q,
                               q_to_dcm, qmul)


def _inv3(m):
    a, b, c, d, e, f, g, h, i = m
    A, B, C = e * i - f * h, -(d * i - f * g), d * h - e * g
    det = a * A + b * B + c * C
    if abs(det) < 1e-30:
        raise ValueError("singular inertia tensor")
    k = 1.0 / det
    return (A * k, -(b * i - c * h) * k, (b * f - c * e) * k,
            B * k, (a * i - c * g) * k, -(a * f - c * d) * k,
            C * k, -(a * h - b * g) * k, (a * e - b * d) * k)


class AttitudeDynamics(SimModule):
    name = "attitude"
    rate = 0.1
    order = 40
    params_used = ("att.*", "adcs.*", "sc.inertia_stowed", "sc.inertia_deployed", "sc.deployed",
                   "sc.com", "sc.mass", "orbit.ballistic_coeff")

    def declare(self, tm):
        E, G = "att", "attitude"
        L3 = ["x", "y", "z"]
        self.o_q = tm.add("att.q_bi", unit="-", size=4, desc="Attitude quaternion body->ECI, scalar first (truth)", group=G, entity=E, labels=["w", "x", "y", "z"])
        self.o_w = tm.add("att.w_b", unit="deg/s", size=3, desc="Body angular rate wrt ECI, body frame (truth)", group=G, entity=E, labels=L3)
        self.o_rate = tm.add("att.rate", unit="deg/s", desc="Body rate magnitude (truth)", group=G, entity=E)
        self.o_sun = tm.add("att.sun_b", unit="-", size=3, desc="Sun unit vector, body frame (truth)", group=G, entity=E, labels=L3)
        self.o_nad = tm.add("att.nadir_b", unit="-", size=3, desc="Nadir unit vector, body frame (truth)", group=G, entity=E, labels=L3)
        self.o_vel = tm.add("att.vel_b", unit="-", size=3, desc="Velocity unit vector, body frame (truth)", group=G, entity=E, labels=L3)
        self.o_bb = tm.add("att.b_b", unit="uT", size=3, desc="Geomagnetic field, body frame (truth)", group=G, entity=E, labels=L3)
        self.o_pre = tm.add("att.preset", unit="-", desc="ADCS mode the attitude currently follows", group=G, entity=E, kind="enum", enum=MODES)
        self.o_tm = tm.add("att.tau_mtq", unit="uN*m", size=3, desc="Magnetorquer torque, body frame (truth)", group=G, entity=E, labels=L3)
        self.o_td = tm.add("att.tau_dist", unit="uN*m", size=3, desc="Disturbance torque (gravity gradient + aero + residual dipole + constant), body (truth)", group=G, entity=E, labels=L3)
        self.o_h = tm.add("att.h", unit="N*m*s", desc="Angular momentum magnitude (truth)", group=G, entity=E)
        self.o_ek = tm.add("att.e_kin", unit="J", desc="Rotational kinetic energy (truth)", group="internal", entity=E)
        g = tm.offset
        self.i_r, self.i_v, self.i_ts = g("orbit.r_eci"), g("orbit.v_eci"), g("orbit.t_state")
        self.i_sun, self.i_rho, self.i_b = g("env.sun_eci"), g("env.density"), g("env.b_eci")
        self.i_m, self.i_mode = g("adcs.mtq_dipole"), g("adcs.mode")
        self.i_mfrac = g("adcs.mtq_torque_frac")   # batch 2b: degauss time
        self.i_on = g("adcs.mtq_on_until")
        self.i_rem = g("adcs.mtq_rem")      # batch 2: torquer remanence (adds to the residual dipole)
        self.i_loop = g("adcs.loop_dipole")  # batch 2b: current loops (add to the residual dipole)
        self.I = None
        self.q = (1.0, 0.0, 0.0, 0.0)
        self.w = (0.0, 0.0, 0.0)

    # ------------------------------------------------------------------
    def configure(self):
        p = self.p
        self.ideal = p("att.model") == "ideal"
        I = tuple(p("sc.inertia_deployed") if p("sc.deployed") else p("sc.inertia_stowed"))
        Iinv = _inv3(I)
        if self.I is not None and I != self.I:
            # keep body angular momentum across a deploy / inertia edit
            h = _mv(self.I, self.w)
            self.w = _mv(Iinv, h)
        self.I, self.Iinv = I, Iinv
        self.tipoff = p("att.tipoff_rate")
        self.m_res = tuple(p("att.res_dipole"))
        com = p("sc.com")
        cp = p("att.cp")
        self.r_cp = (cp[0] - com[0], cp[1] - com[1], cp[2] - com[2])
        self.tau_c = tuple(p("att.dist_torque"))
        self.gg_on = bool(p("att.gravity_gradient"))
        self.aero_on = bool(p("att.aero"))
        self.m_over_bc = p("sc.mass") / p("orbit.ballistic_coeff")
        self.pt = Pointing.from_params(p)

    def reset(self):
        rng = self.rng
        a = rng.normal(size=4)
        a /= math.sqrt(float((a * a).sum()))
        self.q = (float(a[0]), float(a[1]), float(a[2]), float(a[3]))
        d = rng.normal(size=3)
        d *= self.tipoff / math.sqrt(float((d * d).sum()))
        self.w = (float(d[0]), float(d[1]), float(d[2]))
        self.last_mode = -1
        t = self.ctx.clock.t
        self._publish(t, (0.0, 0.0, 0.0), (0.0, 0.0, 0.0))

    # ------------------------------------------------------------------
    def _rv(self, t):
        g = self.ctx.tm.v.item
        age = t - g(self.i_ts)
        i, j = self.i_r, self.i_v
        vx, vy, vz = g(j), g(j + 1), g(j + 2)
        return (g(i) + vx * age, g(i + 1) + vy * age, g(i + 2) + vz * age), (vx, vy, vz)

    def step(self, t, dt):
        g = self.ctx.tm.v.item
        mode = int(g(self.i_mode))
        t1 = t + dt
        if self.ideal and (mode in HOLD_MODES or mode in AXIS_MODES or mode == M_AUTO or mode == M_DETUMBLE):
            self._step_ideal(mode, t1, dt)
            return
        q, w = self.q, self.w
        qw, qx, qy, qz = q
        # body->ECI DCM at step start; ECI vectors -> body via m^T
        m00 = 1 - 2 * (qy * qy + qz * qz); m01 = 2 * (qx * qy - qw * qz); m02 = 2 * (qx * qz + qw * qy)
        m10 = 2 * (qx * qy + qw * qz); m11 = 1 - 2 * (qx * qx + qz * qz); m12 = 2 * (qy * qz - qw * qx)
        m20 = 2 * (qx * qz - qw * qy); m21 = 2 * (qy * qz + qw * qx); m22 = 1 - 2 * (qx * qx + qy * qy)
        ib = self.i_b
        ex, ey, ez = g(ib), g(ib + 1), g(ib + 2)
        bx = m00 * ex + m10 * ey + m20 * ez
        by = m01 * ex + m11 * ey + m21 * ez
        bz = m02 * ex + m12 * ey + m22 * ez
        # magnetorquers (commanded dipole while inside the on-window)
        if (not self.ideal or mode == M_MANUAL) and t + 0.5 * dt < g(self.i_on):
            im = self.i_m
            kf = g(self.i_mfrac)
            mx, my, mz = g(im) * kf, g(im + 1) * kf, g(im + 2) * kf
            tmx, tmy, tmz = my * bz - mz * by, mz * bx - mx * bz, mx * by - my * bx
        else:
            tmx = tmy = tmz = 0.0
        # residual dipole + constant
        rx_, ry_, rz_ = self.m_res
        ir = self.i_rem
        rx_, ry_, rz_ = rx_ + g(ir), ry_ + g(ir + 1), rz_ + g(ir + 2)
        il = self.i_loop
        rx_, ry_, rz_ = rx_ + g(il), ry_ + g(il + 1), rz_ + g(il + 2)
        cx, cy, cz = self.tau_c
        tdx = ry_ * bz - rz_ * by + cx
        tdy = rz_ * bx - rx_ * bz + cy
        tdz = rx_ * by - ry_ * bx + cz
        I = self.I
        if self.gg_on or self.aero_on:
            r, v = self._rv(t)
            if self.gg_on:
                rn = math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2])
                ux, uy, uz = r[0] / rn, r[1] / rn, r[2] / rn
                ux, uy, uz = (m00 * ux + m10 * uy + m20 * uz, m01 * ux + m11 * uy + m21 * uz,
                              m02 * ux + m12 * uy + m22 * uz)
                k = 3.0 * astro.MU / (rn * rn * rn)
                Iux = I[0] * ux + I[1] * uy + I[2] * uz
                Iuy = I[3] * ux + I[4] * uy + I[5] * uz
                Iuz = I[6] * ux + I[7] * uy + I[8] * uz
                tdx += k * (uy * Iuz - uz * Iuy)
                tdy += k * (uz * Iux - ux * Iuz)
                tdz += k * (ux * Iuy - uy * Iux)
            if self.aero_on:
                vn = math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2])
                f = 0.5 * g(self.i_rho) * vn * self.m_over_bc     # |F| / |v|
                fx = -f * (m00 * v[0] + m10 * v[1] + m20 * v[2])
                fy = -f * (m01 * v[0] + m11 * v[1] + m21 * v[2])
                fz = -f * (m02 * v[0] + m12 * v[1] + m22 * v[2])
                ax, ay, az = self.r_cp
                tdx += ay * fz - az * fy
                tdy += az * fx - ax * fz
                tdz += ax * fy - ay * fx
        tx, ty, tz = tmx + tdx, tmy + tdy, tmz + tdz
        self.q, self.w = _rk4(q, w, tx, ty, tz, I, self.Iinv, dt)
        if mode != self.last_mode:
            self.last_mode = mode
        self._publish(t1, (tmx, tmy, tmz), (tdx, tdy, tdz))

    def _step_ideal(self, mode, t1, dt):
        qp = self.q
        if mode == M_DETUMBLE:
            q, w = qp, (0.0, 0.0, 0.0)
        elif mode == M_AUTO:            # phase 25: follow the ADCS auto target (adcs.q_target)
            i = getattr(self, "i_qt", None)
            if i is None:
                try:
                    i = self.i_qt = self.ctx.tm.offset("adcs.q_target")
                except KeyError:
                    i = self.i_qt = -1
            g = self.ctx.tm.v.item
            qt = (g(i), g(i + 1), g(i + 2), g(i + 3)) if i >= 0 else (0.0, 0.0, 0.0, 0.0)
            q = qt if qt[0] * qt[0] + qt[1] * qt[1] + qt[2] * qt[2] + qt[3] * qt[3] > 0.5 else qp
            if qp[0] * q[0] + qp[1] * q[1] + qp[2] * q[2] + qp[3] * q[3] < 0:
                q = (-q[0], -q[1], -q[2], -q[3])
            dq = qmul((qp[0], -qp[1], -qp[2], -qp[3]), q)
            k = 2.0 / dt
            w = (k * dq[1], k * dq[2], k * dq[3]) if mode == self.last_mode else (0.0, 0.0, 0.0)
        else:
            r, v = self._rv(t1)
            g = self.ctx.tm.v.item
            s = self.i_sun
            b = self.i_b
            tgt = self.pt.target_dcm(mode, r, v, (g(s), g(s + 1), g(s + 2)), (g(b), g(b + 1), g(b + 2)), t1)
            q = dcm_to_q(tgt) if tgt is not None else qp
            if qp[0] * q[0] + qp[1] * q[1] + qp[2] * q[2] + qp[3] * q[3] < 0:
                q = (-q[0], -q[1], -q[2], -q[3])
            if mode == self.last_mode:
                dq = qmul((qp[0], -qp[1], -qp[2], -qp[3]), q)
                k = 2.0 / dt
                w = (k * dq[1], k * dq[2], k * dq[3])
            else:
                w = (0.0, 0.0, 0.0)    # snapped to a new target
        self.last_mode = mode
        self.q, self.w = q, w
        self._publish(t1, (0.0, 0.0, 0.0), (0.0, 0.0, 0.0))

    def _publish(self, t, tau_m, tau_d):
        v = self.ctx.tm.v
        g = v.item
        q, w = self.q, self.w
        o = self.o_q
        v[o], v[o + 1], v[o + 2], v[o + 3] = q
        o = self.o_w
        v[o], v[o + 1], v[o + 2] = w
        wx, wy, wz = w
        v[self.o_rate] = math.sqrt(wx * wx + wy * wy + wz * wz)
        m = q_to_dcm(q)
        r, vel = self._rv(t)
        rn = math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]) or 1.0
        vn = math.sqrt(vel[0] * vel[0] + vel[1] * vel[1] + vel[2] * vel[2]) or 1.0
        s, b = self.i_sun, self.i_b
        for off, a0, a1, a2 in ((self.o_sun, g(s), g(s + 1), g(s + 2)),
                                (self.o_nad, -r[0] / rn, -r[1] / rn, -r[2] / rn),
                                (self.o_vel, vel[0] / vn, vel[1] / vn, vel[2] / vn),
                                (self.o_bb, g(b), g(b + 1), g(b + 2))):
            v[off] = m[0] * a0 + m[3] * a1 + m[6] * a2
            v[off + 1] = m[1] * a0 + m[4] * a1 + m[7] * a2
            v[off + 2] = m[2] * a0 + m[5] * a1 + m[8] * a2
        o = self.o_tm
        v[o], v[o + 1], v[o + 2] = tau_m
        o = self.o_td
        v[o], v[o + 1], v[o + 2] = tau_d
        h = _mv(self.I, w)
        v[self.o_h] = math.sqrt(h[0] * h[0] + h[1] * h[1] + h[2] * h[2])
        v[self.o_ek] = 0.5 * (wx * h[0] + wy * h[1] + wz * h[2])
        v[self.o_pre] = g(self.i_mode)


def _mv(m, a):
    return (m[0] * a[0] + m[1] * a[1] + m[2] * a[2],
            m[3] * a[0] + m[4] * a[1] + m[5] * a[2],
            m[6] * a[0] + m[7] * a[1] + m[8] * a[2])


def _rk4(q, w, tx, ty, tz, I, Ii, dt):
    """One RK4 step of Euler's equations + quaternion kinematics, torque held."""
    I0, I1, I2, I3, I4, I5, I6, I7, I8 = I
    J0, J1, J2, J3, J4, J5, J6, J7, J8 = Ii

    def f(qw, qx, qy, qz, wx, wy, wz):
        hx = I0 * wx + I1 * wy + I2 * wz
        hy = I3 * wx + I4 * wy + I5 * wz
        hz = I6 * wx + I7 * wy + I8 * wz
        rx = tx - (wy * hz - wz * hy)
        ry = ty - (wz * hx - wx * hz)
        rz = tz - (wx * hy - wy * hx)
        return (-0.5 * (qx * wx + qy * wy + qz * wz),
                0.5 * (qw * wx + qy * wz - qz * wy),
                0.5 * (qw * wy - qx * wz + qz * wx),
                0.5 * (qw * wz + qx * wy - qy * wx),
                J0 * rx + J1 * ry + J2 * rz,
                J3 * rx + J4 * ry + J5 * rz,
                J6 * rx + J7 * ry + J8 * rz)

    a0, a1, a2, a3 = q
    b0, b1, b2 = w
    h = 0.5 * dt
    k1 = f(a0, a1, a2, a3, b0, b1, b2)
    k2 = f(a0 + h * k1[0], a1 + h * k1[1], a2 + h * k1[2], a3 + h * k1[3],
           b0 + h * k1[4], b1 + h * k1[5], b2 + h * k1[6])
    k3 = f(a0 + h * k2[0], a1 + h * k2[1], a2 + h * k2[2], a3 + h * k2[3],
           b0 + h * k2[4], b1 + h * k2[5], b2 + h * k2[6])
    k4 = f(a0 + dt * k3[0], a1 + dt * k3[1], a2 + dt * k3[2], a3 + dt * k3[3],
           b0 + dt * k3[4], b1 + dt * k3[5], b2 + dt * k3[6])
    c = dt / 6.0
    n0 = a0 + c * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
    n1 = a1 + c * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
    n2 = a2 + c * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2])
    n3 = a3 + c * (k1[3] + 2 * k2[3] + 2 * k3[3] + k4[3])
    s = 1.0 / math.sqrt(n0 * n0 + n1 * n1 + n2 * n2 + n3 * n3)
    if n0 < 0:
        s = -s
    return ((n0 * s, n1 * s, n2 * s, n3 * s),
            (b0 + c * (k1[4] + 2 * k2[4] + 2 * k3[4] + k4[4]),
             b1 + c * (k1[5] + 2 * k2[5] + 2 * k3[5] + k4[5]),
             b2 + c * (k1[6] + 2 * k2[6] + 2 * k3[6] + k4[6])))
