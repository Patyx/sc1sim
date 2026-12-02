"""Limit alarms (Phase 3 UI). Not physics: watches channels against the
``limits.*`` parameters and logs an ``alarm`` event when a value enters or
leaves its alarm (red) state. The UI applies the same rules for amber/red
colours (frontend/src/lib/alarms.ts).

Phase 35: logs both levels, as the UI colours them: entering the red range is an ``error``-level
ALARM, entering the amber band (near a limit; battery outside its charge range) a ``warn``-level
WARNING, and returning to normal an ``info`` entry.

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
        self.band = p("limits.warn_band")
        self.chg = (p("limits.t_battery_chg_min"), p("limits.t_battery_chg_max"))

    def reset(self):
        self.state = [0] * (len(NODES) + 2)     # 0 ok, 1 amber (warning), 2 red (alarm)

    def _set(self, k: int, lvl: int, name: str, text: str) -> None:
        if lvl == self.state[k]:
            return
        self.state[k] = lvl
        if lvl == 2:
            self.ctx.events.log("alarm", f"ALARM {name}: {text}", source=self.name, level="error",
                                data={"id": name, "active": True, "level": 2})
        elif lvl == 1:
            self.ctx.events.log("alarm", f"WARNING {name}: {text}", source=self.name, level="warn",
                                data={"id": name, "active": True, "level": 1})
        else:
            self.ctx.events.log("alarm", f"{name}: back within limits", source=self.name,
                                data={"id": name, "active": False, "level": 0})

    # hysteresis for leaving a level (no flapping when a value sits on a threshold)
    HYS_T, HYS_SOC, HYS_DB = 1.0, 0.01, 0.5

    def _lvl(self, k: int, f) -> int:
        """f(h) gives the level with thresholds made stricter by h; drop a level only if it also drops with h=1."""
        new = f(0.0)
        if new < self.state[k]:
            new = max(new, min(self.state[k], f(1.0)))
        return new

    def step(self, t, dt):
        v = self.ctx.tm.v
        for k, n in enumerate(NODES):
            T = v[self.i_t[k]]
            lo, hi = self.t_lo[k], self.t_hi[k]
            rng = f"{lo - 273.15:.0f}..{hi - 273.15:.0f} degC"
            def f(h, T=T, lo=lo, hi=hi, n=n):
                d = h * self.HYS_T
                if T < lo + d or T > hi - d:
                    return 2
                if T < lo + self.band + d or T > hi - self.band - d:
                    return 1
                if n == "battery" and not (self.chg[0] + d <= T <= self.chg[1] - d):
                    return 1
                return 0
            lvl = self._lvl(k, f)
            if lvl == 2:
                self._set(k, 2, f"thermal.t.{n}", f"{T - 273.15:.1f} degC outside {rng}")
            elif lvl == 1:
                inside = n == "battery" and lo + self.band <= T <= hi - self.band
                self._set(k, 1, f"thermal.t.{n}", f"{T - 273.15:.1f} degC outside the charging range "
                          f"{self.chg[0] - 273.15:.0f}..{self.chg[1] - 273.15:.0f} degC" if inside
                          else f"{T - 273.15:.1f} degC near the limit ({rng})")
            else:
                self._set(k, 0, f"thermal.t.{n}", "")
        k = len(NODES)
        soc = v[self.i_soc]
        lvl = self._lvl(k, lambda h: 2 if soc < self.soc_min + h * self.HYS_SOC else 1 if soc < self.soc_min + 0.1 + h * self.HYS_SOC else 0)
        self._set(k, lvl, "eps.soc", f"{soc * 100:.1f} % ({'below' if lvl == 2 else 'near'} {self.soc_min * 100:.0f} %)")
        m = v[self.i_margin]
        inview = v[self.i_view] > 0.5
        lvl = 0 if not inview else self._lvl(k + 1, lambda h: 2 if m < self.margin_min + h * self.HYS_DB else 1 if m < self.margin_min + 3 + h * self.HYS_DB else 0)
        self._set(k + 1, lvl, "comms.margin", f"{m:.1f} dB in view ({'below' if lvl == 2 else 'near'} {self.margin_min:.1f} dB)")
        v[self.o_count] = float(sum(1 for x in self.state if x == 2))
