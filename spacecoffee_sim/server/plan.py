"""Sweep plans (phase 36): a batch of sweeps described in a file, run unattended (e.g. overnight).

The plan is a JSON (or YAML) document. Values are in SI units, as stored in the parameter registry
(angles in rad, temperatures in K, times in s, LTAN in s); ``label`` and ``note`` fields are free text::

  {
    "name": "batch-1",
    "workers": 6,                          # optional default for the UI
    "defaults": {"att_model": "dynamic", "duration_days": 1, "overrides": {"ops.auto": true}},
    "sweeps": [
      {"name": "LTAN x season", "kind": "grid", "duration_days": 2,
       "params": [{"id": "orbit.ltan", "values": [21600, 37800, 43200]},
                  {"id": "mission.epoch", "values": ["2027-03-20T00:00:00Z", "2027-06-21T00:00:00Z"]}]},
      {"name": "Battery link", "kind": "oat", "seeds": [1, 2, 3],
       "params": [{"id": "thermal.g_battery", "min": 0.003, "max": 0.1, "steps": 5, "log": true},
                  {"ids": ["face.xp.alpha_finish", "face.xm.alpha_finish"], "label": "face absorptivity",
                   "values": [0.3, 0.6, 0.9]}]}
    ]
  }

Sweep kinds: ``oat`` (one at a time: a baseline run plus each value of each parameter, the others at
the base set) and ``grid`` (every combination of the listed parameters). ``seeds`` repeats every run
with ``mission.seed`` set to each value. A parameter is ``id`` (``x``, a vector component ``x[1]`` or
all components ``x[*]``) or ``ids`` (several parameters set to the same value). Values come from
``values`` (any type) or ``min``/``max``/``steps`` (optionally ``log``); enum and bool parameters
without values run through all their options. Durations: ``duration_s``, ``duration_h``,
``duration_days`` or ``duration_orbits``. The base set is the configuration defaults plus the
plan's and the sweep's ``overrides`` (not the live parameter set), so a plan gives the same result
on any computer.

Every run is a research run (``longrun.run_long``) in its own process; the live simulation is paused
meanwhile. Each finished run is kept in ``runs/plans/<plan id>/``; loading the same plan file again
skips them (resume after a crash or a cancel). Cancelling keeps the finished runs and writes the
results so far. Results: ``results.json`` (every run's summary metrics), ``results.csv`` (one row
per run) and, for each sweep, a normal sweep document in ``runs/sweeps`` (seen on the RESEARCH page).

Endpoints::

  POST /api/plan/estimate   {plan, workers?} -> sweeps, runs, already done, time estimate
  POST /api/plan/start      {plan, workers?}
  GET  /api/plan/status
  POST /api/plan/cancel
  GET  /api/plan/list
  GET  /api/plan/{id}/results.json | results.csv
"""
from __future__ import annotations

import asyncio
import csv
import hashlib
import itertools
import json
import math
import multiprocessing as mp
import re
import shutil
import threading
import time
from pathlib import Path

from fastapi import Body, FastAPI, HTTPException
from fastapi.responses import FileResponse

from .longrun import run_long
from .sweep import SPAWN_OVERHEAD_S, _cpu, _nan_none, impacts

MAX_RUNS = 5000
NOMINAL_PERIOD_S = 5676.0
ID_RE = re.compile(r"^[A-Za-z0-9_\-]{1,120}$")
KEY_RE = re.compile(r"([A-Za-z0-9_.\-]+)(?:\[(\d|\*)\])?")
SERIES_KEEP = 300            # rows of the time series kept per run (the rest is dropped to save disk)


class PlanError(ValueError):
    pass


def _slug(s: str, n: int = 40) -> str:
    return re.sub(r"[^A-Za-z0-9_\-]+", "-", s).strip("-")[:n] or "x"


def _duration(d: dict, base: float | None) -> float:
    for k, f in (("duration_s", 1.0), ("duration_h", 3600.0), ("duration_days", 86400.0), ("duration_orbits", NOMINAL_PERIOD_S)):
        if k in d:
            try:
                return float(d[k]) * f
            except (TypeError, ValueError):
                raise PlanError(f"{k} must be a number")
    if base is None:
        raise PlanError("no duration (duration_s / _h / _days / _orbits)")
    return base


def _assign(P, key: str, value):
    """(pid, validated SI value) for one parameter key (x, x[k], x[*]) and one value."""
    m = KEY_RE.fullmatch(key)
    if not m:
        raise PlanError(f"bad parameter id {key!r}")
    pid, idx = m.group(1), m.group(2)
    if pid not in P:
        raise PlanError(f"unknown parameter {pid}")
    meta = P.meta(pid)
    try:
        if meta.type == "vec" and idx is not None:
            vec = list(meta.value)
            if idx == "*":
                vec = [float(value)] * len(vec)
            else:
                k = int(idx)
                if k >= len(vec):
                    raise PlanError(f"{key}: no component {k}")
                vec[k] = float(value)
            return pid, P.validate(pid, vec)
        return pid, P.validate(pid, value)
    except PlanError:
        raise
    except Exception as e:      # ParamError and friends
        raise PlanError(str(e))


def _values(P, spec: dict, ids: list[str]) -> list:
    if "values" in spec:
        vals = spec["values"]
        if not isinstance(vals, list) or not vals:
            raise PlanError(f"{ids[0]}: values must be a non-empty list")
        return list(vals)
    if "min" in spec or "max" in spec:
        try:
            lo, hi, n = float(spec["min"]), float(spec["max"]), int(spec["steps"])
        except (KeyError, TypeError, ValueError):
            raise PlanError(f"{ids[0]}: min, max and steps are needed")
        if not (2 <= n <= 100) or hi < lo:
            raise PlanError(f"{ids[0]}: steps 2..100 and max >= min")
        if spec.get("log"):
            if lo <= 0:
                raise PlanError(f"{ids[0]}: log steps need min > 0")
            return [lo * (hi / lo) ** (k / (n - 1)) for k in range(n)]
        return [lo + (hi - lo) * k / (n - 1) for k in range(n)]
    pid = KEY_RE.fullmatch(ids[0]).group(1) if KEY_RE.fullmatch(ids[0]) else ids[0]
    if pid in P:
        meta = P.meta(pid)
        if meta.type == "bool":
            return [False, True]
        if meta.type == "enum":
            return list(meta.options or [])
    raise PlanError(f"{ids[0]}: give values, or min / max / steps")


def _spec(P, spec: dict) -> dict:
    """-> {label, ids, values: [(value, {pid: SI value})]}"""
    if not isinstance(spec, dict):
        raise PlanError("each parameter must be an object")
    ids = spec.get("ids") or ([spec["id"]] if "id" in spec else None)
    if not ids or not all(isinstance(x, str) for x in ids):
        raise PlanError("a parameter needs id or ids")
    label = str(spec.get("label") or (ids[0] if len(ids) == 1 else f"{ids[0]} (+{len(ids) - 1})"))
    out = []
    for v in _values(P, spec, ids):
        ov = {}
        for key in ids:
            pid, sv = _assign(P, key, v)
            if pid in ov and KEY_RE.fullmatch(key).group(2) is not None:   # two components of one vector
                vec = list(ov[pid])
                k = KEY_RE.fullmatch(key).group(2)
                vec[int(k)] = sv[int(k)]
                ov[pid] = vec
            else:
                ov[pid] = sv
        out.append((v, ov))
    return {"label": label, "ids": ids, "values": out}


def expand_plan(P, plan: dict) -> dict:
    """Validate a plan and list its sweeps and runs (raises PlanError with a readable message)."""
    if not isinstance(plan, dict):
        raise PlanError("the plan must be a JSON object")
    name = str(plan.get("name") or "plan").strip()[:64]
    dflt = plan.get("defaults") or {}
    base_dur = _duration(dflt, None) if any(k.startswith("duration") for k in dflt) else 86400.0
    base_att = str(dflt.get("att_model", "dynamic"))
    base_ov = {}
    for k, v in (dflt.get("overrides") or {}).items():
        pid, sv = _assign(P, k, v)
        base_ov[pid] = sv
    sweeps = plan.get("sweeps")
    if not isinstance(sweeps, list) or not sweeps:
        raise PlanError("the plan has no sweeps")
    out, total, names = [], 0, set()
    for i, sw in enumerate(sweeps):
        sname = str(sw.get("name") or f"sweep {i + 1}").strip()[:64]
        if sname in names:
            raise PlanError(f"sweep name {sname!r} used twice")
        names.add(sname)
        try:
            kind = str(sw.get("kind", "oat"))
            if kind not in ("oat", "grid"):
                raise PlanError("kind must be oat or grid")
            dur = _duration(sw, base_dur)
            if not (60 <= dur <= 30 * 86400):
                raise PlanError("duration must be 60 s .. 30 days")
            att = str(sw.get("att_model", base_att))
            if att not in ("ideal", "dynamic"):
                raise PlanError("att_model must be ideal or dynamic")
            ov = dict(base_ov)
            for k, v in (sw.get("overrides") or {}).items():
                pid, sv = _assign(P, k, v)
                ov[pid] = sv
            specs = [_spec(P, s) for s in (sw.get("params") or [])]
            if not specs:
                raise PlanError("no params")
            seeds = sw.get("seeds")
            if seeds is not None:
                if not isinstance(seeds, list) or not seeds:
                    raise PlanError("seeds must be a non-empty list")
                seeds = [int(s) for s in seeds]
            runs = []        # {assign: {label: value}, overrides}
            if kind == "oat":
                runs.append({"assign": {}, "overrides": {}})
                for s in specs:
                    for v, o in s["values"]:
                        runs.append({"assign": {s["label"]: v}, "overrides": o})
            else:
                for combo in itertools.product(*[s["values"] for s in specs]):
                    a, o = {}, {}
                    for s, (v, oo) in zip(specs, combo):
                        a[s["label"]] = v
                        o.update(oo)
                    runs.append({"assign": a, "overrides": o})
            full = []
            for r in runs:
                for sd in (seeds or [None]):
                    o = dict(ov)
                    o.update(r["overrides"])
                    if sd is not None:
                        o["mission.seed"] = sd
                    full.append({"assign": r["assign"], "seed": sd, "overrides": o})
        except PlanError as e:
            raise PlanError(f"sweep '{sname}': {e}")
        for k, r in enumerate(full):
            r["k"] = k
        total += len(full)
        out.append({"i": i, "name": sname, "kind": kind, "duration_s": dur, "att_model": att, "seeds": seeds,
                    "labels": [s["label"] for s in specs], "note": str(sw.get("note", ""))[:400],
                    "dir": f"{i:02d}-{_slug(sname)}", "runs": full})
    if total > MAX_RUNS:
        raise PlanError(f"{total} runs; at most {MAX_RUNS}")
    canon = json.dumps(plan, sort_keys=True, separators=(",", ":"), default=str)
    pid = f"{_slug(name)}-{hashlib.sha1(canon.encode()).hexdigest()[:8]}"
    return {"id": pid, "name": name, "sweeps": out, "runs": total, "workers": plan.get("workers"),
            "note": str(plan.get("note", ""))[:2000], "plan": plan}


def _done(d: Path) -> bool:
    f = d / "run.json"
    if not f.exists():
        return False
    try:
        return "summary" in json.loads(f.read_text(encoding="utf-8"))
    except Exception:
        return False


class PlanManager:
    def __init__(self, runner, sweeps) -> None:
        self.runner = runner
        self.sweeps = sweeps                     # the SweepManager (shares its speed calibration and folder)
        root = Path(runner.sim.cfg.config_dir).resolve().parent / "runs"
        self.dir = root / "plans"
        self.ctx = mp.get_context("spawn")
        self.lock = threading.Lock()
        self.job: dict | None = None
        self.last: dict = {"state": "idle"}

    # ---------------------------------------------------------------- estimate
    def estimate(self, ex: dict, workers: int) -> dict:
        speeds = {att: self.sweeps.calibrate({}, att) for att in {s["att_model"] for s in ex["sweeps"]}}
        out = self.dir / ex["id"]
        cost, done, sim_days, per_sweep = 0.0, 0, 0.0, []
        for s in ex["sweeps"]:
            n_done = sum(1 for r in s["runs"] if _done(out / s["dir"] / f"{r['k']:03d}"))
            n_todo = len(s["runs"]) - n_done
            per = s["duration_s"] / speeds[s["att_model"]] + SPAWN_OVERHEAD_S
            cost += n_todo * per
            done += n_done
            sim_days += len(s["runs"]) * s["duration_s"] / 86400
            per_sweep.append({"name": s["name"], "kind": s["kind"], "runs": len(s["runs"]), "done": n_done,
                              "duration_s": s["duration_s"], "att_model": s["att_model"], "labels": s["labels"],
                              "seeds": len(s["seeds"] or [1]), "est_s": n_todo * per / max(1, workers)})
        eff = 1.0 if workers < _cpu() else 0.9
        return {"id": ex["id"], "name": ex["name"], "note": ex["note"], "runs": ex["runs"], "done": done,
                "sim_days": sim_days, "workers": workers, "cpu": _cpu(), "total_s": cost / max(1, workers) / eff,
                "speed": speeds, "sweeps": per_sweep}

    # ---------------------------------------------------------------- run
    def status(self) -> dict:
        with self.lock:
            j = self.job
            if j is None:
                return dict(self.last)
            q = j["queue_all"]
            fin = sum(1 for r in q if r["state"] in ("done", "error", "skipped"))
            prog = sum(1.0 if r["state"] in ("done", "error", "skipped") else float(r["progress"].value)
                       if r.get("progress") is not None else 0.0 for r in q) / max(1, len(q))
            el = time.time() - j["t0"]
            new = [r for r in q if r["state"] != "skipped"]
            work_done = sum((1.0 if r["state"] in ("done", "error") else float(r["progress"].value) if r.get("progress") is not None else 0.0) * r["cost"] for r in new)
            work_all = sum(r["cost"] for r in new) or 1.0
            eta = el / work_done * (work_all - work_done) if work_done > 0.02 * work_all else j["estimate"]["total_s"] - el
            act = [r for r in q if r["state"] == "running"]
            cur = act[0]["sweep"] if act else None
            return {"state": "cancelling" if j["cancel"].is_set() else "running", "id": j["id"], "name": j["name"],
                    "progress": prog, "done": fin, "total": len(q), "errors": sum(1 for r in q if r["state"] == "error"),
                    "skipped": sum(1 for r in q if r["state"] == "skipped"),
                    "sweep": cur["name"] if cur else None, "sweep_i": cur["i"] + 1 if cur else None, "sweeps": len(j["ex"]["sweeps"]),
                    "running_runs": [f"{r['sweep']['name']}: {r['label']}" for r in act],
                    "elapsed_s": el, "eta_s": max(0.0, eta), "workers": j["workers"]}

    def start(self, ex: dict, workers: int, estimate: dict) -> dict:
        with self.lock:
            if self.job is not None:
                raise ValueError("a plan is already running")
            if self.sweeps.job is not None:
                raise ValueError("a sweep is running; wait for it or cancel it")
            out = self.dir / ex["id"]
            out.mkdir(parents=True, exist_ok=True)
            (out / "plan.json").write_text(json.dumps(ex["plan"], indent=1, default=str), encoding="utf-8")
            q = []
            for s in ex["sweeps"]:
                for r in s["runs"]:
                    d = out / s["dir"] / f"{r['k']:03d}"
                    lab = ", ".join(f"{k} = {_fmt(v)}" for k, v in r["assign"].items()) or "baseline"
                    if r["seed"] is not None:
                        lab += f" (seed {r['seed']})"
                    q.append({"sweep": s, "run": r, "dir": d, "label": lab, "progress": None,
                              "state": "skipped" if _done(d) else "queued", "cost": s["duration_s"]})
            job = {"id": ex["id"], "name": ex["name"], "ex": ex, "out": out, "queue_all": q, "t0": time.time(),
                   "workers": workers, "cancel": threading.Event(), "estimate": estimate, "paused_live": False}
            self.job = job
        try:
            st = self.runner.submit(lambda sim: sim.clock.paused).result(timeout=5)
            if not st:
                self.runner.submit(self.runner.cmd_control(paused=True)).result(timeout=5)
                job["paused_live"] = True
        except Exception:
            pass
        threading.Thread(target=self._drive, args=(job,), daemon=True, name="plan-drive").start()
        return {"id": ex["id"]}

    def _drive(self, job: dict) -> None:
        cfg_dir = str(self.runner.sim.cfg.config_dir)
        queue = [r for r in job["queue_all"] if r["state"] == "queued"]
        active: list[dict] = []
        try:
            while queue or active:
                if job["cancel"].is_set():
                    break
                while queue and len(active) < job["workers"]:
                    r = queue.pop(0)
                    r["progress"] = self.ctx.Value("d", 0.0)
                    r["cancel"] = self.ctx.Event()
                    r["q"] = self.ctx.Queue()
                    shutil.rmtree(r["dir"], ignore_errors=True)
                    r["proc"] = self.ctx.Process(target=run_long, daemon=True, name=f"plan-{r['sweep']['i']}-{r['run']['k']}",
                                                 args=(cfg_dir, r["run"]["overrides"], r["sweep"]["duration_s"], r["sweep"]["att_model"],
                                                       str(r["dir"]), r["label"], r["progress"], r["cancel"], r["q"]))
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
                        if r["state"] == "done":
                            _trim(r["dir"])
                        else:
                            r["dir"].mkdir(parents=True, exist_ok=True)
                            (r["dir"] / "error.txt").write_text(str(r["error"]), encoding="utf-8")
                        active.remove(r)
                time.sleep(0.3)
        finally:
            if active:
                for r in active:
                    r["cancel"].set()
                for r in active:
                    r["proc"].join(timeout=10)
                    if r["proc"].is_alive():
                        r["proc"].terminate()
                    r["state"] = "cancelled"
                    shutil.rmtree(r["dir"], ignore_errors=True)
        state = "cancelled" if job["cancel"].is_set() else "done"
        err = None
        try:
            self._finish(job, state)
        except Exception as e:
            err = f"writing the results failed: {e}"
        if job["paused_live"]:
            try:
                self.runner.submit(self.runner.cmd_control(paused=False)).result(timeout=5)
            except Exception:
                pass
        with self.lock:
            q = job["queue_all"]
            nerr = sum(1 for r in q if r["state"] == "error")
            self.last = {"state": state, "id": job["id"], "name": job["name"], "elapsed_s": time.time() - job["t0"],
                         "done": sum(1 for r in q if r["state"] in ("done", "skipped")), "total": len(q),
                         "errors": nerr, "error": err or (f"{nerr} run(s) failed (error.txt in their folders)" if nerr else None)}
            self.job = None

    # ---------------------------------------------------------------- results
    def _finish(self, job: dict, state: str) -> None:
        out, ex = job["out"], job["ex"]
        metrics, all_rows, sweeps_doc = {}, [], []
        for s in ex["sweeps"]:
            rows = []
            for r in s["runs"]:
                d = out / s["dir"] / f"{r['k']:03d}"
                row = {"sweep": s["name"], "k": r["k"], "assign": r["assign"], "seed": r["seed"], "state": "missing", "summary": {}}
                f = d / "run.json"
                if f.exists():
                    try:
                        doc = json.loads(f.read_text(encoding="utf-8"))
                        for m in doc.get("summary", []):
                            row["summary"][m["key"]] = m["value"]
                            metrics.setdefault(m["key"], {"label": m["label"], "unit": m["unit"], "group": m["group"]})
                        row["state"] = "done"
                        row["wall_s"] = doc.get("wall_s")
                        row["passes"] = len(doc.get("passes", []))
                        if doc.get("trace"):              # batch 2b: 30 s error trace of every run
                            row["trace"] = doc["trace"]
                    except Exception:
                        row["state"] = "error"
                elif (d / "error.txt").exists():
                    row["state"] = "error"
                    row["error"] = (d / "error.txt").read_text(encoding="utf-8")[-600:]
                rows.append(row)
            all_rows.extend(rows)
            sweeps_doc.append({k: s[k] for k in ("name", "kind", "duration_s", "att_model", "seeds", "labels", "note")}
                              | {"runs": len(s["runs"]), "done": sum(1 for r in rows if r["state"] == "done")})
            try:
                self._sweep_doc(job, s, rows, metrics)
            except Exception:
                pass
        doc = {"version": 1, "id": ex["id"], "name": ex["name"], "note": ex["note"], "state": state,
               "created_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(job["t0"])),
               "finished_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "wall_s": time.time() - job["t0"],
               "workers": job["workers"], "cpu": _cpu(), "metrics": metrics, "sweeps": sweeps_doc, "runs": all_rows,
               "trace_info": _trace_info(out, ex),
               "plan": ex["plan"]}
        (out / "results.json").write_text(json.dumps(doc, default=_nan_none, allow_nan=False), encoding="utf-8")
        keys = list(metrics)
        nmax = max([len(r["assign"]) for r in all_rows] + [1])
        with (out / "results.csv").open("w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            head = ["sweep", "run", "seed", "state"]
            for i in range(nmax):
                head += [f"param{i + 1}", f"value{i + 1}"]
            w.writerow(head + [f"{k} [{metrics[k]['unit']}]" for k in keys])
            for r in all_rows:
                a = list(r["assign"].items())
                cells = [r["sweep"], r["k"], "" if r["seed"] is None else r["seed"], r["state"]]
                for i in range(nmax):
                    cells += [a[i][0], _fmt(a[i][1])] if i < len(a) else ["", ""]
                w.writerow(cells + ["" if r["summary"].get(k) is None else f"{r['summary'][k]:.6g}" for k in keys])

    def _sweep_doc(self, job: dict, s: dict, rows: list[dict], metrics: dict) -> None:
        """One normal sweep document per plan sweep, for the RESEARCH page: every (parameter, value)
        is the mean over seeds and, in a grid, over the other parameters."""
        done = [r for r in rows if r["state"] == "done"]
        if not done:
            return

        def mean(rs):
            out = {}
            for k in metrics:
                xs = [r["summary"].get(k) for r in rs if r["summary"].get(k) is not None]
                out[k] = sum(xs) / len(xs) if xs else None
            return out
        if s["kind"] == "oat":
            base = mean([r for r in done if not r["assign"]])
        else:
            base = mean(done)
        groups: dict = {}
        for r in done:
            for lab, v in r["assign"].items():
                groups.setdefault((lab, json.dumps(v, default=str)), (lab, v, []))[2].append(r)
        rws = [{"param": lab, "value": v if isinstance(v, (int, float, bool)) else str(v), "summary": mean(rs), "state": "done", "wall_s": None}
               for (lab, _), (_, v, rs) in groups.items()]
        units = {k: m["unit"] for k, m in metrics.items()}
        sid = f"plan-{job['id']}-{s['dir']}"[:100]
        d = self.sweeps.dir / sid
        d.mkdir(parents=True, exist_ok=True)
        doc = {"version": 1, "id": sid, "name": f"{job['name']}: {s['name']}",
               "created_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(job["t0"])),
               "duration_s": s["duration_s"], "att_model": s["att_model"], "workers": job["workers"],
               "wall_s": sum((r.get("wall_s") or 0) for r in done), "specs": [{"id": lab} for lab in s["labels"]],
               "base_overrides": {}, "metrics": metrics, "baseline": base, "runs": rws, "impacts": impacts(base, rws, units)}
        (d / "sweep.json").write_text(json.dumps(doc, default=_nan_none, allow_nan=False), encoding="utf-8")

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
        for d in sorted(self.dir.iterdir(), key=lambda p: p.stat().st_mtime, reverse=True):
            f = d / "results.json"
            if not f.exists():
                continue
            try:
                doc = json.loads(f.read_text(encoding="utf-8"))
            except Exception:
                continue
            out.append({"id": d.name, "name": doc.get("name"), "state": doc.get("state"), "finished_utc": doc.get("finished_utc"),
                        "runs": len(doc.get("runs", [])), "done": sum(1 for r in doc.get("runs", []) if r.get("state") == "done"),
                        "wall_s": doc.get("wall_s")})
        return out

    def path(self, pid: str, name: str) -> Path:
        if not ID_RE.match(pid):
            raise HTTPException(404, "bad plan id")
        f = self.dir / pid / name
        if not f.exists():
            raise HTTPException(404, f"no {name} for {pid}")
        return f


def _trace_info(out: Path, ex: dict) -> dict:
    """Mode and task names for the traces (from the first run that has them)."""
    for s in ex["sweeps"]:
        for r in s["runs"]:
            f = out / s["dir"] / f"{r['k']:03d}" / "run.json"
            if f.exists():
                try:
                    d = json.loads(f.read_text(encoding="utf-8"))
                    return {"step_s": 30, "modes": d.get("trace_modes", []), "tasks": d.get("trace_tasks", []),
                            "fields": {"t_min": "minutes since start (centre of the 30 s step)", "point_deg": "pointing error, mean over pointing time in the step",
                                       "est_deg": "knowledge error, mean", "sun": "sun fraction (0 = eclipse)", "task": "auto task index", "mode": "ADCS mode index"}}
                except Exception:
                    pass
    return {}


def _fmt(v) -> str:
    if isinstance(v, float):
        return f"{v:.6g}"
    return str(v)


def _trim(d: Path) -> None:
    """Keep the summary, passes and a thinned time series (SERIES_KEEP rows); drop series.csv."""
    f = d / "run.json"
    try:
        doc = json.loads(f.read_text(encoding="utf-8"))
        ser = doc.get("series") or {}
        n = len(ser.get("met_s", []))
        if n > SERIES_KEEP:
            step = math.ceil(n / SERIES_KEEP)
            doc["series"] = {k: v[::step] for k, v in ser.items()}
        f.write_text(json.dumps(doc, default=_nan_none, allow_nan=False), encoding="utf-8")
        (d / "series.csv").unlink(missing_ok=True)
    except Exception:
        pass


def _parse(body: dict) -> dict:
    plan = body.get("plan")
    if isinstance(plan, str):
        try:
            plan = json.loads(plan)
        except json.JSONDecodeError:
            import yaml
            try:
                plan = yaml.safe_load(plan)
            except Exception as e:
                raise HTTPException(400, f"the plan is neither JSON nor YAML: {e}")
    if not isinstance(plan, dict):
        raise HTTPException(400, "send {plan: {...}}")
    return plan


def register(app: FastAPI, runner) -> None:
    mgr = PlanManager(runner, app.state.sweep)
    app.state.plan = mgr
    app.state.sweep.other_busy = lambda: mgr.job is not None

    async def prepare(body: dict):
        plan = _parse(body)
        try:
            ex = await asyncio.wrap_future(runner.submit(lambda sim: expand_plan(sim.params, plan)))
        except PlanError as e:
            raise HTTPException(400, str(e))
        req = body.get("workers") or plan.get("workers") or "auto"
        workers = _cpu() if req in ("auto", 0) else max(1, min(int(req), _cpu()))
        est = await asyncio.get_running_loop().run_in_executor(None, mgr.estimate, ex, workers)
        return ex, workers, est

    @app.post("/api/plan/estimate")
    async def estimate(body: dict = Body(...)):
        *_, est = await prepare(body)
        return est

    @app.post("/api/plan/start")
    async def start(body: dict = Body(...)):
        ex, workers, est = await prepare(body)
        try:
            return {**mgr.start(ex, workers, est), "estimate": est}
        except ValueError as e:
            raise HTTPException(409, str(e))

    @app.get("/api/plan/status")
    def status():
        return mgr.status()

    @app.post("/api/plan/cancel")
    def cancel():
        return mgr.cancel()

    @app.get("/api/plan/list")
    def lst():
        return mgr.list()

    @app.get("/api/plan/{pid}/results.json")
    def results_json(pid: str):
        return FileResponse(mgr.path(pid, "results.json"), media_type="application/json",
                            headers={"Content-Disposition": f'attachment; filename="{pid}_results.json"'})

    @app.get("/api/plan/{pid}/results.csv")
    def results_csv(pid: str):
        return FileResponse(mgr.path(pid, "results.csv"), media_type="text/csv",
                            headers={"Content-Disposition": f'attachment; filename="{pid}_results.csv"'})
