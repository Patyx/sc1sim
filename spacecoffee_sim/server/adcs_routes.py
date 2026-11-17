"""ADCS tools (phase 9): torque-authority forecast and the ADCS test bench.

Endpoints::

  GET    /api/adcs/forecast              authority about the target axes over the next orbit
  POST   /api/adcsbench/start            {name, setup, controller, tipoff_deg_s, duration_s, seeds, band_x_deg, band_pitch_deg, rate_ok_deg_s}
  GET    /api/adcsbench/status
  POST   /api/adcsbench/cancel
  GET    /api/adcsbench/runs
  GET    /api/adcsbench/runs/{id}        run.json
  GET    /api/adcsbench/runs/{id}/summary.csv
  DELETE /api/adcsbench/runs/{id}

The bench runs ``adcsbench.run_bench`` in a spawned process with the live
parameter values that differ from default, like the research mode.
"""
from __future__ import annotations

import asyncio
import json
import math
import re
import shutil
import threading
import time

import numpy as np
from fastapi import Body, FastAPI, HTTPException
from fastapi.responses import FileResponse

from .adcsbench import SETUPS, run_bench
from .research import ID_RE, ResearchManager


class BenchManager(ResearchManager):
    def __init__(self, runner) -> None:
        super().__init__(runner)
        self.dir = self.dir / "adcs"

    def start_bench(self, name: str, cfg: dict) -> dict:
        with self.lock:
            if self.job is not None:
                raise ValueError("an ADCS bench run is already in progress")
            slug = re.sub(r"[^A-Za-z0-9_\-]+", "-", name).strip("-")[:40] or "run"
            rid = time.strftime("%Y%m%d-%H%M%S") + "-" + slug
            out = self.dir / rid
            progress = self.ctx.Value("d", 0.0)
            cancel = self.ctx.Event()
            q = self.ctx.Queue()
            proc = self.ctx.Process(target=run_bench, name=f"adcsbench-{rid}", daemon=True,
                                    args=(str(self.runner.sim.cfg.config_dir), cfg, str(out), name, progress, cancel, q))
            proc.start()
            self.job = {"id": rid, "name": name, "proc": proc, "progress": progress, "cancel": cancel, "q": q,
                        "t0": time.time(), "duration": cfg["duration_s"] * len(cfg["seeds"]),
                        "att_model": "dynamic", "out": out}
            threading.Thread(target=self._watch, args=(self.job,), daemon=True, name="adcsbench-watch").start()
            return {"id": rid}

    def runs(self) -> list[dict]:
        out = []
        if not self.dir.exists():
            return out
        for d in sorted(self.dir.iterdir(), reverse=True):
            f = d / "run.json"
            if not f.exists():
                continue
            try:
                doc = json.loads(f.read_text(encoding="utf-8"))
            except Exception:
                continue
            head = {s["key"]: s["median"] for s in doc.get("summary", []) if s["key"] in ("t_rate_ok", "t_capture", "in_band", "err_med")}
            out.append({"id": d.name, "name": doc.get("name"), "created_utc": doc.get("created_utc"),
                        "setup": doc.get("setup"), "controller": doc.get("controller"),
                        "duration_s": doc.get("duration_s"), "seeds": doc.get("seeds"),
                        "n_overrides": len(doc.get("overrides", {})), "head": head})
        return out


def _forecast(sim) -> dict:
    """Torque authority about the three target axes along the next orbit (from the
    ephemeris and the onboard field model). Authority about an axis = sin(angle between
    the axis and the field): 0 = the axis lies along the field (deadzone)."""
    from ..physics import astro
    from ..physics.attmath import HOLD_MODES, MODES, M_LEVEL, cross, dot
    from ..physics.magfield import dipole_ecef

    eph = sim.ephemeris
    eph.ensure()
    adcs = sim.module("adcs")
    mf = sim.module("magfield")
    p = sim.params
    mode = MODES.index(p.get("adcs.mode"))
    tmode = mode if mode in HOLD_MODES else M_LEVEL
    period = float(sim.module("orbit").period())
    t0 = sim.clock.t
    ts, rs = eph.ts, eph.rs
    step = 30.0
    n = int(period // step) + 1
    out = {"t_met": [], "auth_x": [], "auth_y": [], "auth_z": [], "field_normal_deg": []}
    cone = float(p.get("adcs.deadzone_cone"))
    epoch_met0 = sim.clock.met
    for k in range(n):
        t = t0 + k * step
        if t > ts[-1] - step:
            break
        r = tuple(float(np.interp(t, ts, rs[:, j])) for j in range(3))
        r1 = tuple(float(np.interp(t + 1.0, ts, rs[:, j])) for j in range(3))
        r0 = tuple(float(np.interp(t - 1.0, ts, rs[:, j])) for j in range(3))
        v = tuple((r1[j] - r0[j]) / 2.0 for j in range(3))
        th = astro.gmst(t)
        x, y, z = astro.eci_to_ecef(r[0], r[1], r[2], th)
        b = dipole_ecef(mf.igrf.dipole_vector(), x, y, z) if mf.dipole else mf.igrf.field_ecef(x, y, z)
        b = astro.ecef_to_eci(b[0], b[1], b[2], th)
        bn = math.sqrt(dot(b, b))
        if bn <= 0:
            continue
        bh = (b[0] / bn, b[1] / bn, b[2] / bn)
        D = adcs.pt.target_dcm(tmode, r, v)
        axes = [(D[0], D[3], D[6]), (D[1], D[4], D[7]), (D[2], D[5], D[8])]
        a = [math.sqrt(max(0.0, 1.0 - dot(ax, bh) ** 2)) for ax in axes]
        h = cross(r, v)
        hn = math.sqrt(dot(h, h))
        out["t_met"].append(epoch_met0 + k * step)
        out["auth_x"].append(round(a[0], 4))
        out["auth_y"].append(round(a[1], 4))
        out["auth_z"].append(round(a[2], 4))
        out["field_normal_deg"].append(round(math.degrees(math.acos(min(1.0, abs(dot(h, bh)) / hn))), 2))
    out.update({"mode": MODES[tmode], "cone_deg": math.degrees(cone), "deadzone_auth": math.sin(cone),
                "period_s": period, "step_s": step})
    return out


def register(app: FastAPI, runner) -> None:
    mgr = BenchManager(runner)
    app.state.adcsbench = mgr

    @app.get("/api/adcs/forecast")
    async def forecast():
        return await asyncio.wrap_future(runner.submit(_forecast))

    @app.post("/api/adcsbench/start")
    async def start(body: dict = Body(...)):
        name = str(body.get("name") or "adcs trial").strip()[:64]
        setup = str(body.get("setup", "level_hold"))
        if setup not in SETUPS:
            raise HTTPException(400, f"setup must be one of {', '.join(SETUPS)}")
        ctl = str(body.get("controller", "current"))
        if ctl not in ("current", "classic", "field_aware"):
            raise HTTPException(400, "controller must be current, classic or field_aware")
        try:
            dur = float(body.get("duration_s", 3600))
            tip = float(body.get("tipoff_deg_s", 2.0))
            seeds = [int(s) for s in body.get("seeds", [1])]
            bx, bp, rk = (float(body.get("band_x_deg", 30)), float(body.get("band_pitch_deg", 20)),
                          float(body.get("rate_ok_deg_s", 0.5)))
        except (TypeError, ValueError):
            raise HTTPException(400, "duration_s, tipoff_deg_s, seeds and the bands must be numbers")
        if not (60 <= dur <= 6 * 3600):
            raise HTTPException(400, "duration must be 1 min .. 6 h")
        if not (1 <= len(seeds) <= 8):
            raise HTTPException(400, "1 to 8 seeds")
        if not (0 <= tip <= 60):
            raise HTTPException(400, "tip-off rate must be 0 .. 60 deg/s")

        # parameters the bench sets itself for every trial are not part of the tuning snapshot
        bench_set = {"adcs.mode", "adcs.detumble_next", "adcs.controller", "sc.deployed", "att.model",
                     "att.tipoff_rate", "mission.seed"}

        def snapshot(sim):
            return {p.id: p.value for p in sim.params.all() if p.value != p.default and p.id not in bench_set}
        live_ctl = await asyncio.wrap_future(runner.submit(lambda sim: sim.params.get("adcs.controller")))
        overrides = await asyncio.wrap_future(runner.submit(snapshot))
        cfg = {"setup": setup, "controller": None if ctl == "current" else ctl, "tipoff_deg_s": tip,
               "duration_s": dur, "seeds": seeds, "band_x_deg": bx, "band_pitch_deg": bp,
               "rate_ok_deg_s": rk, "overrides": overrides}
        if cfg["controller"] is None:
            cfg["controller"] = live_ctl
        try:
            return mgr.start_bench(name, cfg)
        except ValueError as e:
            raise HTTPException(409, str(e))

    @app.get("/api/adcsbench/status")
    def status():
        return mgr.status()

    @app.post("/api/adcsbench/cancel")
    def cancel():
        return mgr.cancel()

    @app.get("/api/adcsbench/runs")
    def runs():
        return mgr.runs()

    @app.get("/api/adcsbench/runs/{rid}")
    def run(rid: str):
        return FileResponse(mgr.path(rid), media_type="application/json")

    @app.get("/api/adcsbench/runs/{rid}/summary.csv")
    def run_csv(rid: str):
        return FileResponse(mgr.path(rid, "summary.csv"), media_type="text/csv", filename=f"{rid}_summary.csv")

    @app.delete("/api/adcsbench/runs/{rid}")
    def delete(rid: str):
        if not ID_RE.match(rid):
            raise HTTPException(404, "bad run id")
        f = mgr.path(rid)
        shutil.rmtree(f.parent)
        return {"deleted": rid}
