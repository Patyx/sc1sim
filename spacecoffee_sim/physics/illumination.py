"""Illumination geometry of the external surfaces (body faces + both sides of
each wing): Sun incidence x lit fraction with body/wing/plate shadowing, and
flat-plate view factors to the Earth.

Geometry (body frame, metres, origin = cube centre):
* body box  [-hx,hx] x [-hy,hy] x [-hz,hz]   (``sc.body_size``)
* bottom plate box  x in [-px/2,px/2], y in [-hy-pt,-hy], z in [-pz/2,pz/2];
  the Y- surface is the plate's underside (plate_x * plate_z)
* wing X+: rectangle with corner (hx, hy, -L/2), edges U = (0,0,L) along the
  hinge and V = span * (sin t, -cos t, 0); outer-side normal (cos t, sin t, 0),
  inner side = minus that. Wing X- mirrored in x. t = deploy angle, 0 when
  ``sc.deployed`` is false (stowed: the wing covers its side face, which then
  sees nothing, and the wing's inner side sees nothing).

Lit fraction = share of an n x n grid of sample points on the surface whose
ray towards the Sun misses every occluder (body box, plate box, the wings).
A table over Sun directions (elevation asin(s_z), azimuth atan2(s_y, s_x),
regular grid) is built once per geometry and cached; at run time the lit
fraction is bilinearly interpolated and multiplied by the exact max(0, cos).
"""
from __future__ import annotations

import math

import numpy as np

# External surfaces, fixed order (index used by eps/thermal):
SURFACES = ("zp", "zm", "yp", "ym", "xp", "xm",
            "wing_xp_outer", "wing_xp_inner", "wing_xm_outer", "wing_xm_inner")
N_SURF = len(SURFACES)
# entity that owns each surface (UI grouping)
SURF_ENTITY = ("face.zp", "face.zm", "face.yp", "face.ym", "face.xp", "face.xm",
               "wing.xp", "wing.xp", "wing.xm", "wing.xm")

_EPS = 1e-6          # m, sample-point offset off the surface


class Geometry:
    """Surface rectangles + occluders for one set of geometry parameters."""

    def __init__(self, body_size, plate, wings, deployed):
        hx, hy, hz = (0.5 * float(s) for s in body_size)
        px, pz, pt = (float(s) for s in plate)
        self.key = (hx, hy, hz, px, pz, pt, bool(deployed),
                    tuple(tuple(float(x) for x in w) for w in wings))
        # occluders
        self.body = (np.array([-hx, -hy, -hz]), np.array([hx, hy, hz]))
        self.plate = (np.array([-px / 2, -hy - pt, -pz / 2]), np.array([px / 2, -hy, pz / 2]))
        self.wing_rect = []        # (origin, U, V) per wing (xp, xm)
        self.covered = np.zeros(N_SURF, dtype=bool)
        org, U, V, nrm = [], [], [], []

        def add(o, u, v, n):
            org.append(np.asarray(o, float)), U.append(np.asarray(u, float))
            V.append(np.asarray(v, float)), nrm.append(np.asarray(n, float))

        add((-hx, -hy, hz), (2 * hx, 0, 0), (0, 2 * hy, 0), (0, 0, 1))      # zp
        add((-hx, -hy, -hz), (2 * hx, 0, 0), (0, 2 * hy, 0), (0, 0, -1))    # zm
        add((-hx, hy, -hz), (2 * hx, 0, 0), (0, 0, 2 * hz), (0, 1, 0))      # yp
        add((-px / 2, -hy - pt, -pz / 2), (px, 0, 0), (0, 0, pz), (0, -1, 0))  # ym (plate)
        add((hx, -hy, -hz), (0, 2 * hy, 0), (0, 0, 2 * hz), (1, 0, 0))      # xp
        add((-hx, -hy, -hz), (0, 2 * hy, 0), (0, 0, 2 * hz), (-1, 0, 0))    # xm
        self.theta = []
        for k, (L, span, ang) in enumerate(wings):
            sgn = 1.0 if k == 0 else -1.0
            t = float(ang) if deployed else 0.0
            self.theta.append(t)
            o = (sgn * hx, hy, -L / 2)
            u = (0.0, 0.0, L)
            v = (sgn * span * math.sin(t), -span * math.cos(t), 0.0)
            n_out = (sgn * math.cos(t), math.sin(t), 0.0)
            self.wing_rect.append((np.array(o), np.array(u), np.array(v)))
            add(o, u, v, n_out)
            add(o, u, v, tuple(-x for x in n_out))
            if t <= 1e-6:                     # stowed: side face + inner side covered
                self.covered[4 + k] = True
                self.covered[7 + 2 * k] = True
        self.origin = np.array(org)
        self.U = np.array(U)
        self.V = np.array(V)
        self.normal = np.array(nrm)
        self.area = np.linalg.norm(np.cross(self.U, self.V), axis=1)
        # occluders tested per surface: ("box", lo, hi) / ("rect", o, u, v)
        occ_body = ("box",) + self.body
        occ_plate = ("box",) + self.plate
        occ_w = [("rect",) + w for w in self.wing_rect]
        self.occluders = []
        for s in range(N_SURF):
            if s < 6:     # body is convex: a face can't shadow another face
                lst = [occ_w[0], occ_w[1]] + ([occ_plate] if s != 3 else [])
            else:
                k = (s - 6) // 2
                lst = [occ_body, occ_plate, occ_w[1 - k]]
            self.occluders.append(lst)

    def samples(self, s, n):
        g = (np.arange(n) + 0.5) / n
        a, b = np.meshgrid(g, g, indexing="ij")
        p = (self.origin[s][None, :] + a.reshape(-1, 1) * self.U[s][None, :]
             + b.reshape(-1, 1) * self.V[s][None, :])
        return p + _EPS * self.normal[s][None, :]

    def lit_fraction(self, dirs, n):
        """Lit fraction (ignoring the cos factor) for unit Sun directions
        ``dirs`` (Nd x 3) -> (Nd x N_SURF). Covered surfaces give 0."""
        dirs = np.where(np.abs(dirs) < 1e-12, 1e-12, dirs)
        out = np.zeros((dirs.shape[0], N_SURF))
        for s in range(N_SURF):
            if self.covered[s]:
                continue
            P = self.samples(s, n)
            hit = np.zeros((dirs.shape[0], P.shape[0]), dtype=bool)
            for occ in self.occluders[s]:
                if occ[0] == "box":
                    hit |= _ray_box(P, dirs, occ[1], occ[2])
                else:
                    hit |= _ray_rect(P, dirs, occ[1], occ[2], occ[3])
            out[:, s] = 1.0 - hit.mean(axis=1)
        return out

    def illum_direct(self, sun, n):
        """cos(incidence) x lit fraction for one direction, by direct ray casting."""
        s = np.asarray(sun, float)
        s = s / np.linalg.norm(s)
        cos = np.maximum(self.normal @ s, 0.0)
        return cos * self.lit_fraction(s[None, :], n)[0]


def _ray_box(P, D, lo, hi):
    """(Nd x Ns) bool: ray P + tD (t > 0) intersects the box."""
    tn = np.full((D.shape[0], P.shape[0]), -np.inf)
    tf = np.full((D.shape[0], P.shape[0]), np.inf)
    for a in range(3):
        inv = (1.0 / D[:, a])[:, None]
        t1 = (lo[a] - P[:, a])[None, :] * inv
        t2 = (hi[a] - P[:, a])[None, :] * inv
        np.maximum(tn, np.minimum(t1, t2), out=tn)
        np.minimum(tf, np.maximum(t1, t2), out=tf)
    return (tn <= tf) & (tf > 0.0)


def _ray_rect(P, D, o, u, v):
    """(Nd x Ns) bool: ray P + tD (t > 0) hits the rectangle o + a u + b v."""
    n = np.cross(u, v)
    dn = D @ n
    dn = np.where(np.abs(dn) < 1e-15, 1e-15, dn)
    w = P - o
    t = -(w @ n)[None, :] / dn[:, None]
    uu, vv = u @ u, v @ v
    a = ((w @ u)[None, :] + t * (D @ u)[:, None]) / uu
    b = ((w @ v)[None, :] + t * (D @ v)[:, None]) / vv
    return (t > 0.0) & (a >= 0.0) & (a <= 1.0) & (b >= 0.0) & (b <= 1.0)


class IllumTable:
    """Lit-fraction lookup table over Sun directions for one geometry."""

    def __init__(self, geom: Geometry, step_rad: float, n_samples: int):
        self.geom = geom
        ne = int(round(math.pi / step_rad)) + 1
        na = int(round(2 * math.pi / step_rad)) + 1
        self.el = np.linspace(-math.pi / 2, math.pi / 2, ne)
        self.az = np.linspace(0.0, 2 * math.pi, na)
        self.de = self.el[1] - self.el[0]
        self.da = self.az[1] - self.az[0]
        E, A = np.meshgrid(self.el, self.az[:-1], indexing="ij")
        d = np.stack([np.cos(E) * np.cos(A), np.cos(E) * np.sin(A), np.sin(E)], axis=-1).reshape(-1, 3)
        lit = geom.lit_fraction(d, n_samples).reshape(ne, na - 1, N_SURF)
        self.lit = np.concatenate([lit, lit[:, :1]], axis=1)      # wrap column
        self.ne, self.na = ne, na
        L = self.lit
        # the four corners of every grid cell stored together: one view + one dot per lookup
        self.L4 = np.ascontiguousarray(np.stack([L[:-1, :-1], L[:-1, 1:], L[1:, :-1], L[1:, 1:]], axis=2))
        self.normal = geom.normal.copy()
        self._w = np.zeros(4)
        self._s = np.zeros(3)

    def lookup(self, sx, sy, sz, out=None):
        """cos x lit for a unit Sun vector (body frame), N_SURF array."""
        el = math.asin(max(-1.0, min(1.0, sz)))
        az = math.atan2(sy, sx)
        if az < 0.0:
            az += 2 * math.pi
        fe = (el - self.el[0]) / self.de
        fa = az / self.da
        i = min(int(fe), self.ne - 2)
        j = min(int(fa), self.na - 2)
        we, wa = fe - i, fa - j
        w = self._w
        w[0], w[1], w[2], w[3] = (1 - we) * (1 - wa), (1 - we) * wa, we * (1 - wa), we * wa
        sv = self._s
        sv[0], sv[1], sv[2] = sx, sy, sz
        cos = self.normal @ sv
        np.maximum(cos, 0.0, out=cos)
        lit = w @ self.L4[i, j]
        if out is None:
            return cos * lit
        np.multiply(cos, lit, out=out)
        return out


def earth_view_factor(cos_gamma: float, H: float) -> float:
    """Flat plate (one side) to a sphere, plate normal at angle gamma from
    nadir, H = (R + h) / R (Howell catalogue, differential tilted plate)."""
    cg = max(-1.0, min(1.0, cos_gamma))
    g = math.acos(cg)
    rho = math.asin(1.0 / H)
    if g <= math.pi / 2 - rho:
        return cg / (H * H)
    if g >= math.pi / 2 + rho:
        return 0.0
    x = math.sqrt(H * H - 1.0)
    sg = math.sin(g)
    y = -x * cg / sg
    return (0.5 - math.asin(min(1.0, x / (H * sg))) / math.pi
            + (cg * math.acos(max(-1.0, min(1.0, y)))
               - x * math.sqrt(max(0.0, 1.0 - H * H * cg * cg))) / (math.pi * H * H))
