"""Real-time runner: drives a Simulation in a background thread with pause and
time warp, and publishes snapshots for the WebSocket layer.

* All mutations of the simulation (param edits, control, restart) are queued
  as commands and executed in the sim thread BETWEEN ticks, so the simulation
  never needs locks and stays deterministic for a given command sequence.
* If the requested warp cannot be met, the runner drops the backlog instead of
  freezing and reports the achieved warp (sliding 1 s window).
"""
from __future__ import annotations

import concurrent.futures as cf
import math
import queue
import threading
import time
from collections import deque
from typing import Any, Callable

import numpy as np

from ..core.clock import j2000s_to_iso
from ..core.sim import Simulation
from ..ops.coarse import update as coarse_update   # phase 8
from ..physics.ground import ground_track

FRAME_BUDGET = 0.025     # s of wall time per loop iteration spent ticking at most


class SimRunner:
    def __init__(self, sim: Simulation, stream_hz: float = 25.0, slow_hz: float = 1.0,
                 warp_max: float = 10000.0) -> None:
        self.sim = sim
        self.stream_dt = 1.0 / stream_hz
        self.slow_dt = 1.0 / slow_hz
        self.warp_max = warp_max
        self._cmds: queue.Queue[tuple[Callable[[Simulation], Any], cf.Future]] = queue.Queue()
        self._stop = threading.Event()
        self._thread = threading.Thread(target=self._run, name="sim", daemon=True)
        self.lagging = False
        self.achieved = 0.0
        self.skip: dict | None = None    # phase 7 skip-to: {"n": target tick, "paused": state to restore, ...}
        self.tick_rate = 0.0
        # published (read by asyncio side; replaced atomically)
        self.state_msg: dict = {}
        self.state_seq = 0
        self.slow_msg: dict = {}
        self.slow_seq = 0
        self.schema_msg: dict = {}
        self.schema_seq = 0

    # ------------------------------------------------------------ public API
    def start(self) -> None:
        self._publish_schema()
        self._publish_state(force=True)
        self._publish_slow()
        self._thread.start()

    def stop(self) -> None:
        self._stop.set()
        self._thread.join(timeout=2)

    def submit(self, fn: Callable[[Simulation], Any]) -> cf.Future:
        fut: cf.Future = cf.Future()
        self._cmds.put((fn, fut))
        return fut

    # commands (each returns a callable executed in the sim thread)
    def cmd_control(self, paused: bool | None = None, warp: float | None = None):
        def fn(sim: Simulation):
            c = sim.clock
            if warp is not None:
                w = float(warp)
                if not (0 < w <= self.warp_max):
                    raise ValueError(f"warp must be in (0, {self.warp_max}]")
                if w != c.warp:
                    sim.events.log("control", f"Warp {c.warp:g}x -> {w:g}x", source="api")
                c.warp = w
            if paused is not None and bool(paused) != c.paused:
                c.paused = bool(paused)
                sim.events.log("control", "Paused" if c.paused else "Resumed", source="api")
            return {"paused": c.paused, "warp": c.warp}
        return fn

    def cmd_set_param(self, pid: str, value: Any):
        def fn(sim: Simulation):
            p = sim.set_param(pid, value)
            return p.to_json()
        return fn

    def cmd_restart(self, overrides: dict | None = None):
        def fn(sim: Simulation):
            paused, warp = sim.clock.paused, sim.clock.warp
            sim.start_mission(overrides)
            sim.clock.paused, sim.clock.warp = paused, warp
            self._publish_schema()
            return {"mission_id": sim.mission_id}
        return fn

    # ------------------------------------------------------------ thread
    def _run(self) -> None:
        sim = self.sim
        clk = sim.clock
        last = time.perf_counter()
        debt = 0.0
        hist: deque[tuple[float, float]] = deque()
        last_pub = 0.0
        last_slow = 0.0
        while not self._stop.is_set():
            # 1. commands
            while True:
                try:
                    fn, fut = self._cmds.get_nowait()
                except queue.Empty:
                    break
                try:
                    fut.set_result(fn(sim))
                except Exception as e:  # report to caller, keep running
                    fut.set_exception(e)
                self._publish_state(force=True)
            now = time.perf_counter()
            wall = now - last
            last = now
            # 2. ticks
            coarse_update(self)                    # phase 8: coarse step while skipping / high warp
            ticks_done = 0
            if clk.paused:
                debt = 0.0
                self.lagging = False
            else:
                debt += clk.warp * wall
                due = int(debt / clk.dt)
                if self.skip is not None:          # phase 7 skip-to: as fast as possible, stop on the target tick
                    due = max(0, int((self.skip["to_met"] - clk.met) / clk.dt + 1e-9))
                deadline = now + FRAME_BUDGET
                while ticks_done < due:
                    chunk = min(due - ticks_done, 64)
                    sim.run_ticks(chunk)
                    ticks_done += chunk
                    if time.perf_counter() > deadline:
                        break
                debt -= ticks_done * clk.dt
                self.lagging = ticks_done < due
                if self.lagging:
                    debt = 0.0           # drop backlog, never spiral
                if self.skip is not None and clk.met >= self.skip["to_met"] - 1e-9:   # phase 7 skip-to reached
                    wa = self.skip.get("warp_after")      # phase 15: e.g. 1x after a skip to AOS
                    if wa:
                        clk.warp = wa
                    clk.paused, debt, self.skip = self.skip["paused"], 0.0, None
                    sim.events.log("control", f"Skip to MET {clk.met:.0f} s done", source="api")
            # 3. achieved warp over ~1 s
            now = time.perf_counter()
            hist.append((now, clk.met))
            while len(hist) > 2 and now - hist[0][0] > 1.0:
                hist.popleft()
            span = hist[-1][0] - hist[0][0]
            self.achieved = 0.0 if clk.paused or span <= 0 else (hist[-1][1] - hist[0][1]) / span
            # 4. publish
            if now - last_pub >= self.stream_dt:
                self._publish_state()
                last_pub = now
            if now - last_slow >= self.slow_dt:
                self._publish_slow()
                last_slow = now
            # 5. yield
            if not self.lagging:
                time.sleep(0.002 if not clk.paused else 0.01)
            else:
                time.sleep(0.001)   # let the WebSocket thread breathe

    # ------------------------------------------------------------ messages
    def _publish_schema(self) -> None:
        s = self.sim.schema()
        s["type"] = "schema"
        s["warp_steps"] = self.sim.cfg.server.get("warp_steps", [1, 10, 100, 1000])
        s["model_map"] = self.sim.cfg.model_map
        s["inspector"] = self.sim.cfg.inspector or {}      # phase 11: Inspector layout (config/inspector.yaml)
        self.schema_msg = s
        self.schema_seq += 1

    def _publish_state(self, force: bool = False) -> None:
        sim = self.sim
        c = sim.clock
        self.state_msg = {
            "type": "state", "mission_id": sim.mission_id, "n": c.n, "t": c.t,
            "utc": j2000s_to_iso(c.t), "met": c.met, "paused": c.paused,
            "warp": c.warp, "warp_achieved": self.achieved, "lagging": self.lagging,
            "params_rev": sim.params.rev, "events_seq": sim.events.seq,
            "skipping": self.skip is not None,                       # phase 7
            "v": sim.tm.snapshot(),
        }
        self.state_seq += 1

    def _publish_slow(self) -> None:
        sim = self.sim
        t = sim.clock.t
        eph = sim.ephemeris
        try:
            eph.ensure()
        except Exception as e:  # pragma: no cover
            sim.events.log("warn", f"ephemeris failed: {e}", level="warn")
            return
        orb = sim.module("orbit")
        T = orb.period()
        ts, rs = eph.window(t, t + T, 240)
        tg, rg = eph.window(t - 0.5 * T, t + 1.5 * T, 400)
        gt = ground_track(tg, rg) if tg.size else np.zeros((0, 2))
        # phase 14: sunlit (1) / Earth's shadow (0) per ground-track point (cylindrical shadow, Sun at t)
        if tg.size:
            from ..physics import astro as _astro
            sx, sy, sz, _ = _astro.sun_eci(t)
            sv = np.array([sx, sy, sz])
            d = rg @ sv
            perp = np.linalg.norm(rg - np.outer(d, sv), axis=1)
            lit = ~((d < 0) & (perp < _astro.RE))
        else:
            lit = np.zeros(0, bool)
        p = sim.params
        self.slow_msg = {
            "type": "slow", "mission_id": sim.mission_id, "t": t,
            # orbit path: ECI positions (m) over the next period
            "orbit_path": {"t": ts.tolist(), "r": np.round(rs, 1).tolist()},
            # ground track: [lat, lon] rad from -0.5 to +1.5 periods
            "ground_track": {"t": tg.tolist(), "latlon": np.round(gt, 6).tolist(), "lit": lit.astype(int).tolist()},
            "passes": eph.upcoming(t, 12),
            "gs": {"lat": p.get("gs.lat"), "lon": p.get("gs.lon"), "alt": p.get("gs.alt"),
                   "min_elev": p.get("gs.min_elev")},
            "ephemeris": {"start": float(eph.ts[0]), "end": float(eph.ts[-1]),
                          "step": eph.STEP, "compute_ms": eph.compute_ms},
        }
        try:                                              # ops (phase 3)
            self.slow_msg["ops"] = sim.module("ops").snapshot()
        except KeyError:
            pass
        self.slow_seq += 1
