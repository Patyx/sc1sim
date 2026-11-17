"""The one interface every physics module implements.

Lifecycle (driven by core.sim.Simulation):

    m = MyModule(ctx)          # construct; keep a reference to ctx
    m.declare(ctx.tm)          # register telemetry channels, store offsets
    m.configure()              # read parameters (again whenever one of
                               #   ``self.params_used`` changes live)
    m.reset()                  # set initial state at mission (re)start
    m.step(t, dt)              # every ``rate`` seconds of sim time

Rules
* ``rate`` is the step period in seconds; it is rounded to a whole number of
  base ticks (base tick = 0.1 s by default). ``order`` sorts modules that run
  on the same tick (lower first). Producers must have lower order than
  consumers (orbit 10 < environment 20 < ground 30 < attitude 40 ...).
* Never hardcode physical values: read them from ``ctx.params`` in
  ``configure()`` and cache them in attributes. Parameter ids are defined in
  config/*.yaml. List every id you read in ``params_used`` so live edits
  re-run ``configure()``. Use the prefix form ``"battery.*"`` to subscribe to
  a whole entity.
* Exchange data with other modules only through telemetry channels
  (``ctx.tm``). Keep ``step()`` free of per-tick allocation of dicts/objects.
* Use ``self.rng`` (a numpy Generator seeded from the mission seed and the
  module name) for any randomness, so runs are reproducible.
* Log notable happenings with ``ctx.events.log(kind, msg, source=self.name)``.
"""
from __future__ import annotations

import zlib
from typing import TYPE_CHECKING

import numpy as np

if TYPE_CHECKING:  # pragma: no cover
    from .sim import SimContext
    from .telemetry import TelemetryRegistry


class SimModule:
    name: str = "module"
    rate: float = 1.0          # seconds between steps
    order: int = 100           # execution order within a tick
    params_used: tuple[str, ...] = ()

    def __init__(self, ctx: "SimContext") -> None:
        self.ctx = ctx
        self.rng = np.random.default_rng([ctx.seed, zlib.crc32(self.name.encode())])

    # --- override these -------------------------------------------------
    def declare(self, tm: "TelemetryRegistry") -> None:
        """Register telemetry channels with ``tm.add(...)``."""

    def configure(self) -> None:
        """(Re)read parameters from ``self.ctx.params``."""

    def reset(self) -> None:
        """Initialise state at mission start (clock already reset)."""

    def step(self, t: float, dt: float) -> None:
        """Advance by ``dt`` seconds; ``t`` is sim time (s since J2000) at the
        START of the step. Write outputs into ``self.ctx.tm.v``."""

    # --- helpers ----------------------------------------------------------
    def p(self, pid: str):
        return self.ctx.params.get(pid)

    def uses(self, pid: str) -> bool:
        for u in self.params_used:
            if u == pid or (u.endswith("*") and pid.startswith(u[:-1])):
                return True
        return False
