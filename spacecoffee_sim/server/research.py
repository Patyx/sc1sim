"""Long-run research mode: endpoints and the job manager (Phase 3 UI, item H).

One job at a time. The job runs ``longrun.run_long`` in a spawned child process
(a separate Simulation built from the same config plus the live parameter
values that differ from default), so the live simulation is unaffected. A
watcher thread waits for it. Results are stored under ``runs/<id>/``.

Endpoints::

  POST   /api/research/start   {name, duration_s, att_model: "ideal"|"dynamic"}
  GET    /api/research/status  {state: idle|running|done|error|cancelled, id, name, progress, elapsed_s, eta_s, error}
  POST   /api/research/cancel
  GET    /api/research/runs                 list (meta + a few headline metrics)
  GET    /api/research/runs/{id}            run.json (meta, summary, passes, series)
  GET    /api/research/runs/{id}/series.csv | summary.csv
  DELETE /api/research/runs/{id}
"""
from __future__ import annotations

import asyncio
import json
import multiprocessing as mp
import re
import shutil
import threading
import time
from pathlib import Path

from fastapi import Body, FastAPI, HTTPException
from fastapi.responses import FileResponse

from .longrun import run_long

ID_RE = re.compile(r"^[A-Za-z0-9_\-]{1,100}$")
MAX_DURATION = 60 * 86400.0


class ResearchManager:
    def __init__(self, runner) -> None:
        self.runner = runner
        self.dir = Path(runner.sim.cfg.config_dir).resolve().parent / "runs"
        self.ctx = mp.get_context("spawn")
        self.lock = threading.Lock()
        self.job: dict | None = None
        self.last: dict = {"state": "idle"}

    def status(self) -> dict:
        with self.lock:
            j = self.job
            if j is None:
                return dict(self.last)
            prog = float(j["progress"].value)
            el = time.time() - j["t0"]
            eta = el / prog * (1 - prog) if prog > 0.01 else None
            return {"state": "running", "id": j["id"], "name": j["name"], "progress": prog,
                    "elapsed_s": el, "eta_s": eta, "duration_s": j["duration"], "att_model": j["att_model"]}

    def start(self, name: str, duration: float, att_model: str, overrides: dict) -> dict:
        with self.lock:
            if self.job is not None:
                raise ValueError("a research run is already in progress")
            slug = re.sub(r"[^A-Za-z0-9_\-]+", "-", name).strip("-")[:40] or "run"
            rid = time.strftime("%Y%m%d-%H%M%S") + "-" + slug
            out = self.dir / rid
            progress = self.ctx.Value("d", 0.0)
            cancel = self.ctx.Event()
            q = self.ctx.Queue()
            proc = self.ctx.Process(target=run_long, name=f"research-{rid}", daemon=True,
                                    args=(str(self.runner.sim.cfg.config_dir), overrides, duration, att_model,
                                          str(out), name, progress, cancel, q))
            proc.start()
            self.job = {"id": rid, "name": name, "proc": proc, "progress": progress, "cancel": cancel, "q": q,
                        "t0": time.time(), "duration": duration, "att_model": att_model, "out": out}
            threading.Thread(target=self._watch, args=(self.job,), daemon=True, name="research-watch").start()
            return {"id": rid}

    def _watch(self, job: dict) -> None:
        res = None
        while res is None:
            try:
                res = job["q"].get(timeout=0.5)
            except Exception:
                if not job["proc"].is_alive():
                    res = {"state": "error", "error": f"worker exited with code {job['proc'].exitcode}"}
        job["proc"].join(timeout=5)
        if res.get("state") != "done":
            shutil.rmtree(job["out"], ignore_errors=True)
        with self.lock:
            self.last = {"state": res.get("state"), "id": job["id"], "name": job["name"], "progress": 1.0 if res.get("state") == "done" else float(job["progress"].value),
                         "elapsed_s": time.time() - job["t0"], "error": res.get("error")}
            self.job = None

    def cancel(self) -> dict:
        with self.lock:
            if self.job is None:
                return {"state": self.last.get("state", "idle")}
            self.job["cancel"].set()
            return {"state": "cancelling"}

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
            head = {s["key"]: s["value"] for s in doc.get("summary", [])
                    if s["key"] in ("net_avg", "soc_min", "capacity_kB_day", "point_err_med")}
            out.append({"id": d.name, "name": doc.get("name"), "created_utc": doc.get("created_utc"),
                        "duration_s": doc.get("duration_s"), "att_model": doc.get("att_model"),
                        "n_overrides": len(doc.get("overrides", {})), "head": head})
        return out

    def path(self, rid: str, fname: str = "run.json") -> Path:
        if not ID_RE.match(rid):
            raise HTTPException(404, "bad run id")
        f = self.dir / rid / fname
        if not f.exists():
            raise HTTPException(404, f"no run {rid}")
        return f


def register(app: FastAPI, runner) -> None:
    mgr = ResearchManager(runner)
    app.state.research = mgr

    @app.post("/api/research/start")
    async def start(body: dict = Body(...)):
        name = str(body.get("name") or "run").strip()[:64]
        try:
            duration = float(body.get("duration_s", 0))
        except (TypeError, ValueError):
            raise HTTPException(400, "duration_s must be a number")
        if not (60 <= duration <= MAX_DURATION):
            raise HTTPException(400, f"duration must be 60 s .. {MAX_DURATION / 86400:.0f} days")
        att = str(body.get("att_model", "dynamic"))
        if att not in ("ideal", "dynamic"):
            raise HTTPException(400, "att_model must be ideal or dynamic")

        beta = body.get("beta_deg")
        side = str(body.get("beta_side") or "day")

        def snapshot(sim):
            ov = {p.id: p.value for p in sim.params.all() if p.value != p.default}
            if beta is not None:                    # phase 12: orbit chosen by beta angle at the epoch
                ov.update(_beta_orbit(sim, float(beta), side))
            return ov
        try:
            overrides = await asyncio.wrap_future(runner.submit(snapshot))
        except ValueError as e:
            raise HTTPException(400, str(e))
        try:
            return mgr.start(name, duration, att, overrides)
        except ValueError as e:
            raise HTTPException(409, str(e))

    @app.get("/api/research/beta")
    async def beta_preview(beta_deg: float, side: str = "day"):
        """Phase 12: LTAN that gives this beta at the mission epoch (or the reason it can't)."""
        try:
            ov = await asyncio.wrap_future(runner.submit(lambda sim: _beta_orbit(sim, beta_deg, side)))
        except ValueError as e:
            return {"ok": False, "error": str(e)}
        return {"ok": True, "ltan_h": ov["orbit.ltan"] / 3600.0}

    @app.get("/api/research/status")
    def status():
        return mgr.status()

    @app.post("/api/research/cancel")
    def cancel():
        return mgr.cancel()

    @app.get("/api/research/runs")
    def runs():
        return mgr.runs()

    @app.get("/api/research/runs/{rid}")
    def run(rid: str):
        return FileResponse(mgr.path(rid), media_type="application/json")

    @app.get("/api/research/runs/{rid}/{fname}")
    def run_file(rid: str, fname: str):
        if fname not in ("series.csv", "summary.csv", "run.json"):
            raise HTTPException(404, "unknown file")
        return FileResponse(mgr.path(rid, fname), media_type="text/csv" if fname.endswith(".csv") else "application/json",
                            filename=f"{rid}_{fname}")

    @app.delete("/api/research/runs/{rid}")
    def delete(rid: str):
        f = mgr.path(rid)
        shutil.rmtree(f.parent)
        return {"deleted": rid}


def _beta_orbit(sim, beta_deg: float, side: str) -> dict:
    """Phase 12: overrides putting the orbit (LTAN init, current altitude / inclination) at
    beta ``beta_deg`` at the mission epoch; ``side`` day (LTAN 6..18 h) or night."""
    import math
    from ..core.clock import iso_to_j2000s
    from ..ops.beta import ltan_for_beta
    from ..physics import astro
    if side not in ("day", "night"):
        raise ValueError("beta_side must be 'day' or 'night'")
    P = sim.params
    alt = P.get("orbit.altitude")
    inc = astro.sso_inclination(astro.RE + alt) if P.get("orbit.sso_auto") else P.get("orbit.inclination")
    t_ep = iso_to_j2000s(str(P.get("mission.epoch")))
    ltan_h = ltan_for_beta(t_ep, math.radians(beta_deg), inc, side)
    return {"orbit.init_mode": "ltan", "orbit.ltan": ltan_h * 3600.0}
