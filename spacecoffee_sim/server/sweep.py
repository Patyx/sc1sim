"""Parameter sweeps (phase 25): one parameter at a time around the current set.

A sweep = one baseline research run with the current (live) parameter set, plus,
for each chosen parameter, ``steps`` runs with only that parameter changed (evenly
from min to max; enum / bool parameters run through their options; a vector
parameter is swept one component at a time, e.g. ``att.cp[1]``). Every run is a
full research run (``longrun.run_long``: power, thermal, comms, ADCS summary
metrics) in its own spawned process; up to ``workers`` run in parallel. With
``pause_live`` the live simulation is paused for the duration and all cores are
used; it resumes afterwards (if it was running before).

When all runs are done the summaries are compared: for every parameter and every
metric, the spread of the metric over the sweep relative to its baseline value
(``impact``). The results list the metrics each parameter moved most, and which
outputs are the most sensitive overall.

Endpoints::

  POST   /api/sweep/estimate   {params, duration_s, att_model, workers?, pause_live?} -> runs, time estimate
  POST   /api/sweep/start      same body + name
  GET    /api/sweep/status
  POST   /api/sweep/cancel
  GET    /api/sweep/list
  GET    /api/sweep/{id}       sweep.json
  GET    /api/sweep/{id}/impacts.csv
  DELETE /api/sweep/{id}
"""
from __future__ import annotations

import asyncio
import csv
import io
import json
import math
import multiprocessing as mp
import os
import re
import shutil
import threading
import time
from pathlib import Path

from fastapi import Body, FastAPI, HTTPException
from fastapi.responses import FileResponse, Response

from .longrun import run_long

ID_RE = re.compile(r"^[A-Za-z0-9_\-]{1,100}$")
MAX_RUNS = 400
SPAWN_OVERHEAD_S = 2.5            # process start + imports + mission start, per run (rough)
# floor of the "relative to baseline" scale per unit, so a metric near zero does not explode
FLOOR = {"%": 1.0, "degC": 1.0, "deg": 0.5, "mW": 1.0, "Wh": 0.001, "Wh/day": 0.01, "min": 0.5, "min/day": 0.5,
         "h": 0.05, "dB": 0.5, "kB/day": 1.0, "1/day": 0.1, "-": 1.0, "deg/s": 0.01}


def _cpu() -> int:
    return max(1, os.cpu_count() or 1)


def expand(sim_params, specs: list[dict]) -> list[dict]:
    """Validate the sweep specs and list the runs: [{'param': key, 'value': display-free SI value,
    'override': (pid, value)} ...]. Raises ValueError with a readable message."""
    runs = []
    seen = set()
    for sp in specs:
        key = str(sp.get("id", "")).strip()
        m = re.fullmatch(r"([A-Za-z0-9_.\-]+)(?:\[(\d|\*)\])?", key)     # [*] = every component the same value
        if not m:
            raise ValueError(f"bad parameter id {key!r}")
        pid, idx = m.group(1), m.group(2)
        if pid not in sim_params:
            raise ValueError(f"unknown parameter {pid}")
        if key in seen:
            raise ValueError(f"{key} listed twice")
        seen.add(key)
        P = sim_params.meta(pid)
        if P.type in ("enum", "bool"):
            vals = list(P.options or []) if P.type == "enum" else [False, True]
        elif P.type in ("float", "int") or (P.type == "vec" and idx is not None):
            try:
                lo, hi, n = float(sp["min"]), float(sp["max"]), int(sp["steps"])
            except (KeyError, TypeError, ValueError):
                raise ValueError(f"{key}: min, max and steps are needed")
            if not (2 <= n <= 50):
                raise ValueError(f"{key}: steps must be 2..50")
            if not (math.isfinite(lo) and math.isfinite(hi)) or hi < lo:
                raise ValueError(f"{key}: max must be >= min")
            vals = [lo + (hi - lo) * k / (n - 1) for k in range(n)]
            if P.type == "int":
                vals = sorted({int(round(v)) for v in vals})
        else:
            raise ValueError(f"{key}: a {P.type} parameter cannot be swept"
                             + (" (give a component, e.g. id[0])" if P.type == "vec" else ""))
        for v in vals:
            if P.type == "vec":
                vec = list(P.value)
                if idx == "*":
                    vec = [v] * len(vec)
                else:
                    k = int(idx)
                    if k >= len(vec):
                        raise ValueError(f"{key}: no component {k}")
                    vec[k] = v
                ov = sim_params.validate(pid, vec)
            else:
                ov = sim_params.validate(pid, v)
            runs.append({"param": key, "value": v, "pid": pid, "override": ov})
    if len(runs) + 1 > MAX_RUNS:
        raise ValueError(f"{len(runs) + 1} runs; at most {MAX_RUNS}")
    return runs


def impacts(base: dict, runs: list[dict], units: dict) -> dict:
    """Per parameter: metrics sorted by spread relative to the baseline. Overall: per metric the
    largest impact of any parameter."""
    by_param: dict[str, list] = {}
    for r in runs:
        by_param.setdefault(r["param"], []).append(r)
    out_params = {}
    overall: dict[str, dict] = {}
    for key, rs in by_param.items():
        rows = []
        for mk, b in base.items():
            vals = [(r["value"], r["summary"].get(mk)) for r in rs]
            ys = [y for _, y in vals if y is not None and math.isfinite(y)]
            if b is not None and math.isfinite(b):
                ys_all = ys + [b]
            else:
                ys_all = ys
            if len(ys) < 2:
                continue
            rng = max(ys_all) - min(ys_all)
            if rng <= 0:
                continue
            scale = max(abs(b) if b is not None and math.isfinite(b) else 0.0, FLOOR.get(units.get(mk, ""), 1e-9))
            score = rng / scale
            # direction: sign of the correlation between parameter value and metric (numeric sweeps)
            xs = [x for x, y in vals if y is not None and isinstance(x, (int, float)) and not isinstance(x, bool)]
            yv = [y for x, y in vals if y is not None and isinstance(x, (int, float)) and not isinstance(x, bool)]
            trend = 0
            if len(xs) >= 2:
                mx, my = sum(xs) / len(xs), sum(yv) / len(yv)
                c = sum((a - mx) * (b2 - my) for a, b2 in zip(xs, yv))
                trend = 1 if c > 0 else (-1 if c < 0 else 0)
            rows.append({"metric": mk, "score": score, "range": rng, "base": b, "min": min(ys_all), "max": max(ys_all),
                         "trend": trend, "values": [[x, y] for x, y in vals]})
            o = overall.get(mk)
            if o is None or score > o["score"]:
                overall[mk] = {"metric": mk, "score": score, "param": key, "range": rng, "base": b}
        rows.sort(key=lambda r: -r["score"])
        out_params[key] = {"rows": rows, "max_score": rows[0]["score"] if rows else 0.0}
    return {"params": out_params, "overall": sorted(overall.values(), key=lambda r: -r["score"])}


class SweepManager:
    def __init__(self, runner) -> None:
        self.runner = runner
        self.dir = Path(runner.sim.cfg.config_dir).resolve().parent / "runs" / "sweeps"
        self.ctx = mp.get_context("spawn")
        self.lock = threading.Lock()
        self.job: dict | None = None
        self.last: dict = {"state": "idle"}
        self.speed: dict = {}            # (att_model, est) -> sim seconds per wall second (one process)

    # ---------------------------------------------------------------- estimate
    def calibrate(self, overrides: dict, att_model: str) -> float:
        """Sim seconds per wall second of one headless research process (measured once per
        attitude model / estimator setting, on a 10-minute stretch after the first 20 minutes,
        so the deployed ADCS is included)."""
        key = (att_model, overrides.get("adcs.estimator"))
        if key in self.speed:
            return self.speed[key]
        from ..core.sim import Simulation
        sim = Simulation(self.runner.sim.cfg.config_dir)
        ov = dict(overrides)
        ov["att.model"] = att_model
        sim.start_mission(ov)
        tps = int(round(1.0 / sim.clock.dt))
        sim.run_ticks(tps * 1200)                    # past deployment (ADCS and estimator running)
        t0 = time.perf_counter()
        n = 600
        sim.run_ticks(tps * n)
        wall = max(1e-3, time.perf_counter() - t0)
        sp = n / wall * 0.85                         # the research worker also books keeping
        self.speed[key] = sp
        return sp

    def estimate(self, n_runs: int, duration: float, workers: int, speed: float) -> dict:
        per = duration / speed + SPAWN_OVERHEAD_S
        waves = math.ceil(n_runs / max(1, workers))
        # a little contention when every core is busy
        eff = 1.0 if workers < _cpu() else 0.9
        return {"runs": n_runs, "per_run_s": per, "total_s": waves * per / eff, "workers": workers, "speed": speed}

    def workers_for(self, req, pause_live: bool) -> int:
        cpu = _cpu()
        if req in (None, "", "auto", 0):
            return cpu if pause_live else max(1, cpu - 1)
        return max(1, min(int(req), cpu))

    # ---------------------------------------------------------------- jobs
    def status(self) -> dict:
        with self.lock:
            j = self.job
            if j is None:
                return dict(self.last)
            done = sum(1 for r in j["runs"] if r.get("state") == "done")
            prog = sum((1.0 if r.get("state") in ("done", "error") else float(r["progress"].value) if r.get("progress") is not None else 0.0)
                       for r in j["runs"]) / len(j["runs"])
            el = time.time() - j["t0"]
            eta = el / prog * (1 - prog) if prog > 0.02 else j["estimate"]["total_s"] - el
            return {"state": "running", "id": j["id"], "name": j["name"], "progress": prog, "done": done,
                    "total": len(j["runs"]), "running": sum(1 for r in j["runs"] if r.get("state") == "running"),
                    "errors": sum(1 for r in j["runs"] if r.get("state") == "error"),
                    "elapsed_s": el, "eta_s": max(0.0, eta), "workers": j["workers"], "paused_live": j["paused_live"]}

    def start(self, name, duration, att_model, base_overrides, runs, workers, pause_live, estimate, specs) -> dict:
        with self.lock:
            if self.job is not None:
                raise ValueError("a sweep is already running")
            if getattr(self, "other_busy", lambda: False)():
                raise ValueError("a sweep plan is running; wait for it or cancel it")
            slug = re.sub(r"[^A-Za-z0-9_\-]+", "-", name).strip("-")[:40] or "sweep"
            sid = time.strftime("%Y%m%d-%H%M%S") + "-" + slug
            out = self.dir / sid
            all_runs = [{"k": 0, "param": None, "value": None, "overrides": dict(base_overrides)}]
            for k, r in enumerate(runs, 1):
                ov = dict(base_overrides)
                ov[r["pid"]] = r["override"]
                all_runs.append({"k": k, "param": r["param"], "value": r["value"], "overrides": ov})
            for r in all_runs:
                r["state"] = "queued"
                r["progress"] = None
            job = {"id": sid, "name": name, "out": out, "runs": all_runs, "t0": time.time(), "duration": duration,
                   "att_model": att_model, "workers": workers, "paused_live": False, "cancel": self.ctx.Event(),
                   "estimate": estimate, "specs": specs, "base_overrides": base_overrides}
            self.job = job
        if pause_live:
            try:
                st = self.runner.submit(lambda sim: sim.clock.paused).result(timeout=5)
                if not st:
                    self.runner.submit(self.runner.cmd_control(paused=True)).result(timeout=5)
                    job["paused_live"] = True
            except Exception:
                pass
        threading.Thread(target=self._drive, args=(job,), daemon=True, name="sweep-drive").start()
        return {"id": sid}

    def _drive(self, job: dict) -> None:
        cfg_dir = str(self.runner.sim.cfg.config_dir)
        active: list[dict] = []
        queue = list(job["runs"])
        try:
            while queue or active:
                if job["cancel"].is_set():
                    break
                while queue and len(active) < job["workers"]:
                    r = queue.pop(0)
                    r["progress"] = self.ctx.Value("d", 0.0)
                    r["cancel"] = self.ctx.Event()
                    r["q"] = self.ctx.Queue()
                    r["dir"] = job["out"] / f"{r['k']:03d}"
                    label = "baseline" if r["param"] is None else f"{r['param']} = {r['value']}"
                    r["proc"] = self.ctx.Process(target=run_long, daemon=True, name=f"sweep-{job['id']}-{r['k']}",
                                                 args=(cfg_dir, r["overrides"], job["duration"], job["att_model"],
                                                       str(r["dir"]), label, r["progress"], r["cancel"], r["q"]))
                    r["proc"].start()
                    r["state"] = "running"
                    active.append(r)
                for r in list(active):
                    res = None
                    try:
                        res = r["q"].get_nowait()
                    except Exception:
                        if not r["proc"].is_alive():
                            res = {"state": "error", "error": f"worker exited with code {r['proc'].exitcode}"}
                    if res is not None:
                        r["proc"].join(timeout=5)
                        r["state"] = "done" if res.get("state") == "done" else "error"
                        r["error"] = res.get("error")
                        active.remove(r)
                time.sleep(0.3)
        finally:
            if job["cancel"].is_set():
                for r in active:
                    r["cancel"].set()
                for r in active:
                    r["proc"].join(timeout=10)
                    if r["proc"].is_alive():
                        r["proc"].terminate()
        state = "cancelled" if job["cancel"].is_set() else "done"
        err = None
        if state == "done":
            try:
                self._finish(job)
            except Exception as e:      # keep the runs; report
                state, err = "error", str(e)
        else:
            shutil.rmtree(job["out"], ignore_errors=True)
        if job["paused_live"]:
            try:
                self.runner.submit(self.runner.cmd_control(paused=False)).result(timeout=5)
            except Exception:
                pass
        with self.lock:
            nerr = sum(1 for r in job["runs"] if r.get("state") == "error")
            self.last = {"state": state, "id": job["id"], "name": job["name"], "progress": 1.0 if state == "done" else 0.0,
                         "elapsed_s": time.time() - job["t0"], "error": err or (f"{nerr} run(s) failed" if nerr else None)}
            self.job = None

    def _finish(self, job: dict) -> None:
        summaries, labels, units, groups = [], {}, {}, {}
        for r in job["runs"]:
            s = {}
            f = r["dir"] / "run.json"
            if r.get("state") == "done" and f.exists():
                doc = json.loads(f.read_text(encoding="utf-8"))
                for m in doc.get("summary", []):
                    s[m["key"]] = m["value"]
                    labels[m["key"]], units[m["key"]], groups[m["key"]] = m["label"], m["unit"], m["group"]
                r["wall_s"] = doc.get("wall_s")
                # keep the summary and passes only: the series would fill the disk on big sweeps
                doc.pop("series", None)
                f.write_text(json.dumps(doc, default=_nan_none, allow_nan=False), encoding="utf-8")
                try:
                    (r["dir"] / "series.csv").unlink()
                except OSError:
                    pass
            summaries.append(s)
        base = summaries[0]
        rows = [{"param": r["param"], "value": r["value"], "summary": summaries[i], "state": r.get("state"), "wall_s": r.get("wall_s")}
                for i, r in enumerate(job["runs"]) if i > 0]
        imp = impacts(base, rows, units)
        doc = {"version": 1, "id": job["id"], "name": job["name"],
               "created_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(job["t0"])),
               "duration_s": job["duration"], "att_model": job["att_model"], "workers": job["workers"],
               "wall_s": time.time() - job["t0"], "specs": job["specs"], "base_overrides": job["base_overrides"],
               "metrics": {k: {"label": labels[k], "unit": units[k], "group": groups[k]} for k in labels},
               "baseline": base, "runs": rows, "impacts": imp}
        job["out"].mkdir(parents=True, exist_ok=True)
        (job["out"] / "sweep.json").write_text(json.dumps(doc, default=_nan_none, allow_nan=False), encoding="utf-8")

    def cancel(self) -> dict:
        with self.lock:
            if self.job is None:
                return {"state": self.last.get("state", "idle")}
            self.job["cancel"].set()
            return {"state": "cancelling"}

    def list(self) -> list[dict]:
        out = []
        if not self.dir.exists():
            return out
        for d in sorted(self.dir.iterdir(), reverse=True):
            f = d / "sweep.json"
            if not f.exists():
                continue
            try:
                doc = json.loads(f.read_text(encoding="utf-8"))
            except Exception:
                continue
            out.append({"id": d.name, "name": doc.get("name"), "created_utc": doc.get("created_utc"),
                        "duration_s": doc.get("duration_s"), "att_model": doc.get("att_model"),
                        "n_runs": len(doc.get("runs", [])) + 1, "params": [s.get("id") for s in doc.get("specs", [])],
                        "wall_s": doc.get("wall_s")})
        return out

    def path(self, sid: str) -> Path:
        if not ID_RE.match(sid):
            raise HTTPException(404, "bad sweep id")
        f = self.dir / sid / "sweep.json"
        if not f.exists():
            raise HTTPException(404, f"no sweep {sid}")
        return f


def _nan_none(o):
    return None


def register(app: FastAPI, runner) -> None:
    mgr = SweepManager(runner)
    app.state.sweep = mgr

    async def prepare(body: dict):
        try:
            duration = float(body.get("duration_s", 0))
        except (TypeError, ValueError):
            raise HTTPException(400, "duration_s must be a number")
        if not (60 <= duration <= 30 * 86400):
            raise HTTPException(400, "duration must be 60 s .. 30 days")
        att = str(body.get("att_model", "dynamic"))
        if att not in ("ideal", "dynamic"):
            raise HTTPException(400, "att_model must be ideal or dynamic")
        specs = body.get("params") or []
        if not isinstance(specs, list) or not specs:
            raise HTTPException(400, "pick at least one parameter")

        def snap(sim):
            ov = {p.id: p.value for p in sim.params.all() if p.value != p.default}
            return ov, expand(sim.params, specs)
        try:
            ov, runs = await asyncio.wrap_future(runner.submit(snap))
        except ValueError as e:
            raise HTTPException(400, str(e))
        pause = bool(body.get("pause_live"))
        workers = mgr.workers_for(body.get("workers"), pause)
        speed = await asyncio.get_running_loop().run_in_executor(None, mgr.calibrate, ov, att)
        est = mgr.estimate(len(runs) + 1, duration, workers, speed)
        est["cpu"] = _cpu()
        return duration, att, specs, ov, runs, workers, pause, est

    @app.post("/api/sweep/estimate")
    async def estimate(body: dict = Body(...)):
        *_, est = await prepare(body)
        return est

    @app.post("/api/sweep/start")
    async def start(body: dict = Body(...)):
        duration, att, specs, ov, runs, workers, pause, est = await prepare(body)
        name = str(body.get("name") or "sweep").strip()[:64]
        try:
            return {**mgr.start(name, duration, att, ov, runs, workers, pause, est, specs), "estimate": est}
        except ValueError as e:
            raise HTTPException(409, str(e))

    @app.get("/api/sweep/status")
    def status():
        return mgr.status()

    @app.post("/api/sweep/cancel")
    def cancel():
        return mgr.cancel()

    @app.get("/api/sweep/list")
    def lst():
        return mgr.list()

    @app.get("/api/sweep/{sid}")
    def get(sid: str):
        return FileResponse(mgr.path(sid), media_type="application/json")

    @app.get("/api/sweep/{sid}/impacts.csv")
    def impacts_csv(sid: str):
        doc = json.loads(mgr.path(sid).read_text(encoding="utf-8"))
        buf = io.StringIO()
        w = csv.writer(buf)
        w.writerow(["parameter", "metric", "label", "unit", "impact (spread / baseline)", "baseline", "min", "max", "trend"])
        M = doc.get("metrics", {})
        for key, p in doc["impacts"]["params"].items():
            for r in p["rows"]:
                m = M.get(r["metric"], {})
                w.writerow([key, r["metric"], m.get("label", ""), m.get("unit", ""), f"{r['score']:.4g}",
                            r["base"], r["min"], r["max"], r["trend"]])
        return Response(buf.getvalue(), media_type="text/csv",
                        headers={"Content-Disposition": f'attachment; filename="{sid}_impacts.csv"'})

    @app.delete("/api/sweep/{sid}")
    def delete(sid: str):
        f = mgr.path(sid)
        shutil.rmtree(f.parent)
        return {"deleted": sid}
