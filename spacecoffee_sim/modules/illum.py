"""Illumination of the external surfaces (shared by eps and thermal).

Publishes, per surface s in ``physics.illumination.SURFACES``:
* ``illum.<s>``     cos(Sun incidence) x lit fraction (body/wing/plate shadowing)
* ``illum.vf.<s>``  view factor to the Earth (flat plate, no self-shadowing)
plus ``illum.albedo_cos`` = max(0, cos of the Sun zenith angle at the
sub-satellite point), the albedo illumination factor.

The lit fraction comes from a lookup table over Sun directions built at
configure time for the current geometry (cached per geometry, so toggling
``sc.deployed`` back and forth is instant after the first time).
"""
from __future__ import annotations

import math

import numpy as np

from ..core.module import SimModule
from ..physics import astro
from ..physics.illumination import (N_SURF, SURF_ENTITY, SURFACES, Geometry, IllumTable,
                                    earth_view_factor)
from ..physics.thermal_net import SURF_NODE

PANELS = ("zm", "ym", "yp", "xp", "xm")        # MPPT order (eps.mppt_<k>)
_FACES = ("zp", "zm", "yp", "ym", "xp", "xm")
_WINGS = ("xp", "xm")


def geometry_from_params(p) -> Geometry:
    wings = [(p(f"wing.{w}.hinge_len"), p(f"wing.{w}.span"), p(f"wing.{w}.deploy_angle")) for w in _WINGS]
    plate = (p("face.ym.plate_x"), p("face.ym.plate_z"), p("face.ym.plate_t"))
    return Geometry(p("sc.body_size"), plate, wings, p("sc.deployed"))


def surface_props(params) -> dict:
    """Per-surface areas, cell areas, effective optical properties, MPPT and
    thermal-node index, enabled flag, covered flag (arrays in SURFACES order).
    ``params`` is the ParamRegistry."""
    p = params.get
    g = geometry_from_params(p)
    area = g.area.copy()
    cell = np.zeros(N_SURF)
    a_c, e_c, a_f, e_f = (np.zeros(N_SURF) for _ in range(4))
    enabled = np.zeros(N_SURF)
    mppt = np.full(N_SURF, -1, dtype=int)
    for s in range(N_SURF):
        if s < 6:
            e = f"face.{_FACES[s]}"
            ca = f"{e}.cell_area"
        else:
            e = f"wing.{_WINGS[(s - 6) // 2]}"
            ca = f"{e}.cell_area_outer" if s % 2 == 0 else f"{e}.cell_area_inner"
        cell[s] = p(ca) if ca in params else 0.0
        a_f[s], e_f[s] = p(f"{e}.alpha_finish"), p(f"{e}.eps_finish")
        if f"{e}.alpha_cell" in params:
            a_c[s], e_c[s] = p(f"{e}.alpha_cell"), p(f"{e}.eps_cell")
        if f"{e}.enabled" in params:
            enabled[s] = 1.0 if p(f"{e}.enabled") else 0.0
        if f"{e}.mppt" in params:
            k = str(p(f"{e}.mppt")).replace("mppt.", "")
            mppt[s] = PANELS.index(k) if k in PANELS else -1
    cell = np.minimum(cell, area)
    f = cell / area
    return {
        "geom": g, "area": area, "cell_area": cell, "coverage": f,
        "alpha": f * a_c + (1 - f) * a_f, "eps": f * e_c + (1 - f) * e_f,
        "enabled": enabled, "mppt": mppt, "node": np.array(SURF_NODE),
        "covered": g.covered.copy(),
    }


class IllumModule(SimModule):
    name = "illum"
    rate = 1.0
    order = 45
    params_used = ("sc.body_size", "sc.deployed", "face.ym.plate_x", "face.ym.plate_z",
                   "face.ym.plate_t", "wing.xp.hinge_len", "wing.xp.span", "wing.xp.deploy_angle",
                   "wing.xm.hinge_len", "wing.xm.span", "wing.xm.deploy_angle",
                   "thermal.illum_step", "thermal.illum_samples")

    def declare(self, tm):
        G = "illumination"
        self.o_il = self.o_vf = None
        for s, name in enumerate(SURFACES):
            o = tm.add(f"illum.{name}", unit="-", desc=f"Sun cos(incidence) x lit fraction, {name}",
                       group=G, entity=SURF_ENTITY[s])
            self.o_il = o if s == 0 else self.o_il
            assert o == self.o_il + s
        for s, name in enumerate(SURFACES):
            o = tm.add(f"illum.vf.{name}", unit="-", desc=f"View factor to the Earth, {name}",
                       group=G, entity=SURF_ENTITY[s])
            self.o_vf = o if s == 0 else self.o_vf
            assert o == self.o_vf + s
        self.o_alb = tm.add("illum.albedo_cos", unit="-", desc="Albedo factor: max(0, cos Sun zenith at sub-satellite point)",
                            group=G, entity="env")
        self.i_sun = tm.offset("att.sun_b")
        self.i_nad = tm.offset("att.nadir_b")
        self.i_alt = tm.offset("orbit.alt")
        self._cache: dict = {}

    def configure(self):
        p = self.p
        g = geometry_from_params(p)
        key = g.key + (p("thermal.illum_step"), p("thermal.illum_samples"))
        tab = self._cache.get(key)
        if tab is None:
            if len(self._cache) > 8:
                self._cache.clear()
            tab = IllumTable(g, p("thermal.illum_step"), int(p("thermal.illum_samples")))
            self._cache[key] = tab
        self.table = tab
        self.normal = g.normal.copy()
        self.exposed = (~g.covered).astype(float)
        self._H = -1.0
        self._cg = np.linspace(-1.0, 1.0, 801)      # view-factor table over cos(gamma)
        self._vf_tab = np.zeros_like(self._cg)
        self._nad = np.zeros(3)

    def reset(self):
        self._compute()

    def step(self, t, dt):
        self._compute()

    def _compute(self):
        v = self.ctx.tm.v
        g = v.item
        s, n = self.i_sun, self.i_nad
        sx, sy, sz = g(s), g(s + 1), g(s + 2)
        nx, ny, nz = g(n), g(n + 1), g(n + 2)
        o = self.o_il
        self.table.lookup(sx, sy, sz, out=v[o:o + N_SURF])
        H = (astro.RE + max(g(self.i_alt), 1.0)) / astro.RE
        if abs(H - self._H) > 5e-4:          # ~3 km of altitude (<0.1 % in F): rebuild the 1-D table
            self._H = H
            self._vf_tab[:] = [earth_view_factor(c, H) for c in self._cg]
        nad = self._nad
        nad[0], nad[1], nad[2] = nx, ny, nz
        o = self.o_vf
        v[o:o + N_SURF] = np.interp(self.normal @ nad, self._cg, self._vf_tab) * self.exposed
        v[self.o_alb] = max(0.0, -(sx * nx + sy * ny + sz * nz))
