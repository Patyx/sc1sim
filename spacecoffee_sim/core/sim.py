"""Simulation: owns clock, registries, event log, modules and the scheduler.

Headless and deterministic: ``Simulation.run_ticks(n)`` advances exactly n base
ticks. Real-time pacing / warp lives in server/runner.py, not here.
"""
from __future__ import annotations

import math
import time
import zlib
from typing import Any, Iterable

import numpy as np

from .clock import SimClock, iso_to_j2000s, j2000s_to_iso
from .config import LoadedConfig, load_config
from .events import EventLog
from .module import SimModule
from .params import Parameter, ParamRegistry
from .telemetry import TelemetryRegistry


class SimContext:
    """What a module can see. Passed to every module constructor."""

    def __init__(self, sim: "Simulation") -> None:
        self.sim = sim
        self.params: ParamRegistry = sim.params
        self.tm: TelemetryRegistry = sim.tm
        self.events: EventLog = sim.events
        self.clock: SimClock = sim.clock

    @property
    def seed(self) -> int:
        return int(self.params.get("mission.seed"))


class Ephemeris:
    """Predicted trajectory table (for passes, orbit path, ground track).

    Propagated from the current truth state with the same force model and a
    coarser step. Recomputed lazily when invalidated (restart, orbit/env
    parameter edit) or when the horizon runs short.
    """

    STEP = 20.0          # s
    HORIZON = 86400.0    # s forward
    REFRESH_MARGIN = 43200.0

    def __init__(self, sim: "Simulation") -> None:
        self.sim = sim
        self.ts: np.ndarray | None = None
        self.rs: np.ndarray | None = None
        self.passes: list[dict] = []
        self.passes_valid = False
        self.rev = 0          # bumps whenever the table or passes change
        self.compute_ms = 0.0

    def invalidate(self, passes_only: bool = False) -> None:
        if not passes_only:
            self.ts = None
        self.passes_valid = False

    def ensure(self) -> None:
        from ..physics.orbit import propagate_table
        from ..physics.ground import predict_passes
        sim = self.sim
        t = sim.clock.t
        if self.ts is None or t > self.ts[-1] - self.REFRESH_MARGIN or t < self.ts[0]:
            t0 = time.perf_counter()
            orb = sim.module("orbit")
            y0, period = orb.state_vector(), orb.period()
            self.ts, ys = propagate_table(y0, t, 0.5 * period, self.HORIZON, self.STEP,
                                          orb.inv_bc, orb.rho_scale)
            self.rs = ys[:, :3].copy()
            self.passes_valid = False
            self.compute_ms = (time.perf_counter() - t0) * 1e3
            self.rev += 1
        if not self.passes_valid:
            p = sim.params
            self.passes = predict_passes(self.ts, self.rs, self.ts[0],
                                         p.get("gs.lat"), p.get("gs.lon"), p.get("gs.alt"),
                                         p.get("gs.min_elev"))
            self.passes_valid = True
            self.rev += 1

    def upcoming(self, t: float, limit: int = 12) -> list[dict]:
        self.ensure()
        return [p for p in self.passes if p["los"] >= t][:limit]

    def window(self, t0: float, t1: float, max_points: int = 400) -> tuple[np.ndarray, np.ndarray]:
        self.ensure()
        m = (self.ts >= t0) & (self.ts <= t1)
        ts, rs = self.ts[m], self.rs[m]
        if ts.size > max_points:
            k = int(math.ceil(ts.size / max_points))
            ts, rs = ts[::k], rs[::k]
        return ts, rs


class Simulation:
    def __init__(self, config_dir=None, module_classes: Iterable[type[SimModule]] | None = None,
                 cfg: LoadedConfig | None = None) -> None:
        self.cfg = cfg or load_config(config_dir)
        self.params = self.cfg.params
        self.entities = self.cfg.entities
        self.clock = SimClock(dt=float(self.params.get("mission.base_tick")))
        self.events = EventLog(self.clock)
        self.tm = TelemetryRegistry()
        self.ctx = SimContext(self)
        self.ephemeris = Ephemeris(self)
        if module_classes is None:
            from ..modules import DEFAULT_MODULES
            module_classes = DEFAULT_MODULES
        self.modules: list[SimModule] = sorted((c(self.ctx) for c in module_classes),
                                               key=lambda m: m.order)
        rates = self.cfg.sim.get("module_rates", {}) or {}
        for m in self.modules:
            if m.name in rates:
                m.rate = float(rates[m.name])
            for pid in m.params_used:
                if not pid.endswith("*") and pid not in self.params:
                    raise KeyError(f"module {m.name} uses undefined parameter {pid}")
            m.declare(self.tm)
        self.tm.frozen = True
        self._sched: list[tuple[int, SimModule]] = []
        self.params.add_listener(self._on_param)
        self.mission_id = 0
        self.start_mission()

    # ------------------------------------------------------------ helpers
    def module(self, name: str) -> SimModule:
        for m in self.modules:
            if m.name == name:
                return m
        raise KeyError(name)

    def _build_schedule(self) -> None:
        dt = self.clock.dt
        self._sched = []
        for m in self.modules:
            k = max(1, int(round(m.rate / dt)))
            self._sched.append((k, m))

    # ------------------------------------------------------------ mission
    def start_mission(self, overrides: dict[str, Any] | None = None) -> None:
        """(Re)start the mission: apply param overrides (SI values), reset the
        clock to ``mission.epoch``, re-seed, configure and reset all modules."""
        for pid, v in (overrides or {}).items():
            self.params.set(pid, v, notify=False)
        epoch = iso_to_j2000s(str(self.params.get("mission.epoch")))
        self.clock.reset(epoch, float(self.params.get("mission.base_tick")))
        self.events.clear()
        self.tm.v[:] = 0.0
        seed = self.ctx.seed
        self.ephemeris.invalidate()
        for m in self.modules:
            m.rng = np.random.default_rng([seed, zlib.crc32(m.name.encode())])
            m.configure()
        self._build_schedule()          # phase 13: after configure (module rates may come from parameters)
        for m in self.modules:
            m.reset()
        self.mission_id += 1
        self.events.log("mission", f"Mission start, epoch {j2000s_to_iso(epoch)}, seed {seed}",
                        data={"epoch": epoch, "seed": seed, "mission_id": self.mission_id})

    # ------------------------------------------------------------ params
    def set_param(self, pid: str, value: Any, source: str = "api") -> Parameter:
        return self.params.set(pid, value)

    def _on_param(self, p: Parameter, old: Any) -> None:
        disp = _fmt_param(p, p.value)
        olds = _fmt_param(p, old)
        note = " (applies on mission restart)" if p.restart_required else ""
        self.events.log("param", f"{p.id}: {olds} -> {disp}{note}", source="api",
                        data={"id": p.id, "old": old, "value": p.value})
        if p.restart_required:
            return
        for m in self.modules:
            if m.uses(p.id):
                m.configure()
        if p.entity in ("orbit", "env"):
            self.ephemeris.invalidate()
        elif p.entity == "gs":
            self.ephemeris.invalidate(passes_only=True)

    # ------------------------------------------------------------ stepping
    def tick(self) -> None:
        """Advance one base tick. Modules whose period divides the new tick
        count step over their period and end valid at the new clock time."""
        clk = self.clock
        clk.n += 1
        n = clk.n
        dt = clk.dt
        t_new = clk.epoch + n * dt
        for k, m in self._sched:
            if n % k == 0:
                h = k * dt
                m.step(t_new - h, h)

    def run_ticks(self, count: int) -> None:
        tick = self.tick
        for _ in range(count):
            tick()

    def run_for(self, seconds: float) -> None:
        self.run_ticks(int(round(seconds / self.clock.dt)))

    # ------------------------------------------------------------ export
    def schema(self) -> dict:
        return {
            "mission_id": self.mission_id,
            "tick": self.clock.dt,
            "entities": [e.to_json() for e in self.entities],
            "params": [p.to_json() for p in self.params.all()],
            "channels": [c.to_json() for c in self.tm.channels()],
            "tm_length": self.tm.length,
            "modules": [{"name": m.name, "rate": k * self.clock.dt, "order": m.order}
                        for k, m in self._sched],
        }


def _fmt_param(p: Parameter, v: Any) -> str:
    if p.type == "float" and isinstance(v, (int, float)):
        return f"{v * p.scale + p.offset:.6g} {p.display_unit}"
    if p.type == "vec" and isinstance(v, list):
        return "[" + ", ".join(f"{x * p.scale + p.offset:.4g}" for x in v) + f"] {p.display_unit}"
    return str(v)


def benchmark(sim_seconds: float = 600.0, config_dir=None) -> dict:
    """Run a throwaway simulation flat-out and report ticks/s."""
    sim = Simulation(config_dir)
    sim.ephemeris.ensure()
    n = int(sim_seconds / sim.clock.dt)
    t0 = time.perf_counter()
    sim.run_ticks(n)
    el = time.perf_counter() - t0
    tps = n / el
    return {"ticks": n, "seconds": el, "ticks_per_s": tps, "max_warp": tps * sim.clock.dt,
            "ephemeris_ms": sim.ephemeris.compute_ms}
