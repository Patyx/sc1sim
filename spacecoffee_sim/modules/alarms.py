"""Limit alarms (Phase 3 UI). Not physics: watches channels against the
``limits.*`` parameters and logs an ``alarm`` event when a value enters or
leaves its alarm (red) state. The UI applies the same rules for amber/red
colours (frontend/src/lib/alarms.ts).

Watched: every thermal node temperature (``limits.t_<node>_min/max``), battery
state of charge (``limits.soc_min``) and the downlink margin while the
satellite is in view (``limits.margin_min``).
"""
from __future__ import annotations

from ..core.module import SimModule

NODES = ("zp", "zm", "yp", "ym", "xp", "xm", "wing_xp", "wing_xm",
         "battery", "obc", "radio", "camera", "vat", "frame", "antenna")


class AlarmModule(SimModule):
    name = "alarms"
    rate = 1.0
    order = 95
    params_used = ("limits.*",)

    def declare(self, tm):
        self.o_count = tm.add("alarm.count", unit="-", desc="Number of values currently outside their limits",
                              group="alarms", entity="limits", truth_only=False)
        self.i_t = [tm.offset(f"thermal.t.{n}") for n in NODES]
        self.i_soc = tm.offset("eps.soc")
        self.i_margin = tm.offset("comms.margin")
        self.i_view = tm.offset("gs.in_view")

    def configure(self):
        p = self.p
        self.t_lo = [p(f"limits.t_{n}_min") for n in NODES]
        self.t_hi = [p(f"limits.t_{n}_max") for n in NODES]
        self.soc_min = p("limits.soc_min")
        self.margin_min = p("limits.margin_min")

    def reset(self):
        self.state = [False] * (len(NODES) + 2)

    def _set(self, k: int, on: bool, name: str, text: str) -> None:
        if on == self.state[k]:
            return
        self.state[k] = on
        if on:
            self.ctx.events.log("alarm", f"{name}: {text}", source=self.name, level="warn",
                                data={"id": name, "active": True})
        else:
            self.ctx.events.log("alarm", f"{name}: back within limits", source=self.name,
                                data={"id": name, "active": False})

    def step(self, t, dt):
        v = self.ctx.tm.v
        for k, n in enumerate(NODES):
            T = v[self.i_t[k]]
            lo, hi = self.t_lo[k], self.t_hi[k]
            out = T < lo or T > hi
            self._set(k, out, f"thermal.t.{n}",
                      f"{T - 273.15:.1f} degC outside {lo - 273.15:.0f}..{hi - 273.15:.0f} degC")
        k = len(NODES)
        soc = v[self.i_soc]
        self._set(k, soc < self.soc_min, "eps.soc", f"{soc * 100:.1f} % below {self.soc_min * 100:.0f} %")
        m = v[self.i_margin]
        self._set(k + 1, v[self.i_view] > 0.5 and m < self.margin_min, "comms.margin",
                  f"{m:.1f} dB below {self.margin_min:.1f} dB in view")
        v[self.o_count] = float(sum(self.state))
