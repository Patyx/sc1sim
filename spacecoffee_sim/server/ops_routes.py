"""Phase 7 ops endpoints: sessions (save/load/autosave/resume), new mission with
orbit by LTAN or beta angle, skip-to-time, onboard images, power report,
calibration store. Contract: docs/contracts/ops.md. Registered from app.py.

Everything touching the simulation runs in the sim thread (``runner.submit``).
"""
from __future__ import annotations

import asyncio
import json
import math
import re
import time
from pathlib import Path

from fastapi import Body, FastAPI, HTTPException, Request
from fastapi.responses import FileResponse

from ..core.clock import iso_to_j2000s, j2000s_to_iso
from ..core.config import PACKAGE_ROOT
from ..core.params import ParamError
from ..ops import calib, state
from ..ops.beta import ltan_for_beta
from ..ops.images import IMAGE_DIR
from ..ops.report import power_report
from ..physics import astro

SAVE_DIR = PACKAGE_ROOT / "saves"
_NAME = re.compile(r"[A-Za-z0-9][A-Za-z0-9_. -]{0,63}")


# ------------------------------------------------------------------ sessions
def _save_path(name: str) -> Path:
    if not _NAME.fullmatch(name or "") or name.endswith("."):
        raise ValueError("save name: 1-64 characters, letters, digits, space, _ . - (not starting with a symbol)")
    return SAVE_DIR / f"{name}.sav"


def _meta_path(p: Path) -> Path:
    return p.with_suffix(".json")


def save_now(runner, sim, name: str, auto: bool = False) -> dict:
    """Runs in the sim thread."""
    p = _save_path(name)
    if runner.skip is not None:
        raise ValueError("cannot save while skipping")
    blob = state.dumps(sim)
    SAVE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(".tmp")
    tmp.write_bytes(blob)
    tmp.replace(p)
    try:
        mode = sim.module("ops").snapshot()["mode"]
    except KeyError:
        mode = None
    meta = {"name": name, "saved_wall": time.strftime("%Y-%m-%dT%H:%M:%S%z"), "saved_unix": time.time(),
            "met": sim.clock.met, "utc": j2000s_to_iso(sim.clock.t), "mode": mode, "auto": auto,
            "size_bytes": len(blob)}
    _meta_path(p).write_text(json.dumps(meta), encoding="utf-8")
    sim.events.log("mission", f"Saved session '{name}'" + (" (autosave)" if auto else ""), source="api", data=meta)
    return meta


def list_saves() -> list[dict]:
    if not SAVE_DIR.exists():
        return []
    out = []
    for f in SAVE_DIR.glob("*.json"):
        if f.with_suffix(".sav").exists():
            try:
                out.append(json.loads(f.read_text(encoding="utf-8")))
            except (OSError, ValueError):
                pass
    return sorted(out, key=lambda m: m.get("saved_unix", 0), reverse=True)


def load_now(runner, sim, name: str) -> dict:
    """Runs in the sim thread: replaces the whole state, keeps pause/warp."""
    p = _save_path(name)
    if not p.exists():
        raise KeyError(f"no save '{name}'")
    blob = p.read_bytes()
    paused, warp = sim.clock.paused, sim.clock.warp
    mid, seq = sim.mission_id, sim.events.seq
    runner.skip = None
    state.loads(sim, blob)
    sim.clock.paused, sim.clock.warp = paused, warp
    sim.mission_id = max(mid, sim.mission_id) + 1          # clients reset their views
    ev = sim.events                                          # keep event numbers increasing for clients
    with ev._lock:
        for e in ev._buf:
            e.seq += seq
        ev.seq += seq
    ev.log("mission", f"Loaded session '{name}' at MET {sim.clock.met:.0f} s", source="api")
    runner._publish_schema()
    runner._publish_state(force=True)
    return {"name": name, "mission_id": sim.mission_id, "met": sim.clock.met}


def _prune_autosaves(keep: int) -> None:
    autos = [m for m in list_saves() if m.get("auto")]
    for m in autos[keep:]:
        try:
            p = _save_path(m["name"])
            p.unlink(missing_ok=True)
            _meta_path(p).unlink(missing_ok=True)
        except (OSError, ValueError):
            pass


# ------------------------------------------------------------------ new mission
def new_mission_overrides(sim, o: dict) -> tuple[dict, dict]:
    P = sim.params
    ov: dict = {}
    info: dict = {}
    epoch = o.get("epoch") or P.get("mission.epoch")
    t_ep = iso_to_j2000s(str(epoch))
    ov["mission.epoch"] = str(epoch)
    if o.get("seed") is not None:
        ov["mission.seed"] = int(o["seed"])
    if o.get("deployed") is not None:
        ov["ops.start_deployed"] = bool(o["deployed"])
    mode = o.get("orbit_mode") or "ltan"
    if mode not in ("ltan", "beta"):
        raise ValueError("orbit_mode must be 'ltan' or 'beta'")
    alt = float(o["altitude_km"]) * 1e3 if o.get("altitude_km") is not None else P.get("orbit.altitude")
    ov["orbit.init_mode"] = "ltan"
    ov["orbit.altitude"] = alt
    if o.get("inclination_deg") is not None:
        inc = math.radians(float(o["inclination_deg"]))
        ov["orbit.sso_auto"], ov["orbit.inclination"] = False, inc
    elif "inclination_deg" in o or P.get("orbit.sso_auto"):
        inc = astro.sso_inclination(astro.RE + alt)
        ov["orbit.sso_auto"] = True
    else:
        inc = P.get("orbit.inclination")
    if mode == "beta":
        if o.get("beta_deg") is None:
            raise ValueError("orbit_mode 'beta' needs beta_deg")
        side = o.get("beta_side") or "day"
        if side not in ("day", "night"):
            raise ValueError("beta_side must be 'day' or 'night'")
        ltan_h = ltan_for_beta(t_ep, math.radians(float(o["beta_deg"])), inc, side)
        info["beta_target_deg"] = float(o["beta_deg"])
    else:
        ltan_h = float(o["ltan_h"]) if o.get("ltan_h") is not None else P.get("orbit.ltan") / 3600.0
    ov["orbit.ltan"] = ltan_h * 3600.0
    for k, x in (o.get("overrides") or {}).items():
        ov[k] = x
    for k, x in ov.items():                       # validate before restarting
        P.validate(k, x)
    info.update(ltan_h=ltan_h, inclination_deg=math.degrees(inc), altitude_km=alt / 1e3, epoch=str(epoch))
    return ov, info


# ------------------------------------------------------------------ routes
def register(app: FastAPI, runner) -> None:
    sim = runner.sim

    async def run(fn):
        try:
            return await asyncio.wrap_future(runner.submit(fn))
        except (ParamError, ValueError, KeyError) as e:
            raise HTTPException(400, str(e).strip("'\""))

    # ---- phase 12: PASS report (comms keeps the last passes with 1 s rows)
    @app.get("/api/passes")
    async def passes():
        return await run(lambda s: s.module("comms").pass_list())

    @app.get("/api/passes/{n}")
    async def pass_rows(n: int):
        return await run(lambda s: s.module("comms").pass_rows(n))

    # ---- sessions
    @app.get("/api/saves")
    def get_saves():
        return list_saves()

    @app.post("/api/saves")
    async def post_save(body: dict = Body(...)):
        return await run(lambda s: save_now(runner, s, str(body.get("name") or "")))

    @app.post("/api/saves/resume")
    async def resume():
        autos = [m for m in list_saves() if m.get("auto")]
        if not autos:
            raise HTTPException(400, "no autosave to resume")
        return await run(lambda s: load_now(runner, s, autos[0]["name"]))

    @app.post("/api/saves/{name}/load")
    async def load(name: str):
        return await run(lambda s: load_now(runner, s, name))

    @app.delete("/api/saves/{name}")
    def delete_save(name: str):
        try:
            p = _save_path(name)
        except ValueError as e:
            raise HTTPException(400, str(e))
        if not p.exists():
            raise HTTPException(400, f"no save '{name}'")
        p.unlink()
        _meta_path(p).unlink(missing_ok=True)
        return {"deleted": name}

    # ---- new mission
    @app.post("/api/mission/new")
    async def mission_new(body: dict = Body(default={})):
        def fn(s):
            ov, info = new_mission_overrides(s, body)
            res = runner.cmd_restart(ov)(s)
            v = s.tm.v
            return {**res, **info, "beta_deg": math.degrees(float(v[s.tm.offset("env.beta")])),
                    "overrides": ov}
        return await run(fn)

    # ---- skip to time
    @app.post("/api/time/skip_to")
    async def skip_to(body: dict = Body(...)):
        def fn(s):
            if body.get("met") is None:
                raise ValueError("met required")
            met = float(body["met"])
            bt = float(s.params.get("mission.base_tick"))
            n = int(math.ceil(met / bt - 1e-9))
            if n * bt <= s.clock.met + 1e-9:
                raise ValueError(f"MET {met:.1f} s is not in the future (now {s.clock.met:.1f} s)")
            prev = runner.skip
            runner.skip = {"paused": prev["paused"] if prev else s.clock.paused,
                           "from_met": s.clock.met, "to_met": n * bt,
                           "warp_after": float(body["warp_after"]) if body.get("warp_after") else None}   # phase 15
            s.clock.paused = False
            s.events.log("control", f"Skip to MET {met:.0f} s (from {s.clock.met:.0f} s)", source="api")
            return {"skipping": True, "from_met": runner.skip["from_met"], "to_met": runner.skip["to_met"]}
        return await run(fn)

    @app.post("/api/time/skip_cancel")
    async def skip_cancel():
        def fn(s):
            if runner.skip is not None:
                s.clock.paused = runner.skip["paused"]
                runner.skip = None
                s.events.log("control", f"Skip cancelled at MET {s.clock.met:.0f} s", source="api")
            return {"skipping": False, "met": s.clock.met}
        return await run(fn)

    @app.get("/api/time/skip")
    def skip_state():
        sk = runner.skip
        return {"skipping": sk is not None, "from_met": sk["from_met"] if sk else None,
                "to_met": sk["to_met"] if sk else None, "met": sim.clock.met}

    # ---- images
    @app.get("/api/camera/now")          # phase 18: live camera check (exposure, smear, target)
    async def camera_now():
        return await run(lambda s: s.module("ops").camera_now())

    @app.get("/api/images")
    async def images():
        return await run(lambda s: s.module("ops").image_list())

    @app.get("/api/images/{iid}/frame")
    async def image_frame(iid: int):
        def fn(s):
            for r in s.module("ops").images:
                if r["id"] == iid and r.get("frame_file"):
                    return r["frame_file"]
            raise KeyError(f"image {iid} has no frame")
        name = await run(fn)
        f = IMAGE_DIR / name
        if not f.is_file():
            raise HTTPException(404, "frame file missing")
        return FileResponse(f, media_type="image/jpeg")

    # ---- power report
    @app.get("/api/report/power")
    async def report_power():
        return await run(power_report)

    # ---- calibration
    @app.get("/api/calibration")
    def cal_list():
        return calib.list_all()

    @app.post("/api/calibration")
    async def cal_upload(request: Request, name: str | None = None):
        raw = await request.body()
        if "json" in request.headers.get("content-type", ""):
            try:
                doc = json.loads(raw)
            except ValueError:
                raise HTTPException(400, "bad JSON")
            name, text = doc.get("name") or name, doc.get("csv") or ""
        else:
            text = raw.decode("utf-8-sig", errors="replace")
        try:
            return calib.store(name or "dataset", text)
        except ValueError as e:
            raise HTTPException(400, str(e))

    @app.get("/api/calibration/{cid}")
    def cal_get(cid: str):
        try:
            return calib.get(cid, iso_to_j2000s(str(sim.params.get("mission.epoch"))))
        except (KeyError, ValueError) as e:
            raise HTTPException(400, str(e).strip("'\""))

    @app.delete("/api/calibration/{cid}")
    def cal_delete(cid: str):
        try:
            return calib.delete(cid)
        except KeyError as e:
            raise HTTPException(400, str(e).strip("'\""))

    # ---- autosave (wall clock) and save on shutdown
    def _autosave():
        def fn(s):
            if runner.skip is not None:
                return None
            meta = save_now(runner, s, "autosave-" + time.strftime("%Y%m%d-%H%M%S"), auto=True)
            _prune_autosaves(max(1, int(s.params.get("session.autosave_keep"))))
            return meta
        return runner.submit(fn)

    async def _autosave_loop():
        last = time.monotonic()
        while True:
            await asyncio.sleep(10)
            try:
                per = float(sim.params.get("session.autosave_min"))   # SI: seconds
            except Exception:  # noqa: BLE001
                continue
            if per > 0 and time.monotonic() - last >= per:
                last = time.monotonic()
                try:
                    await asyncio.wrap_future(_autosave())
                except Exception as e:  # noqa: BLE001
                    sim.events.log("warn", f"autosave failed: {e}", level="warn")

    async def _startup():
        app.state.ops_autosave = asyncio.create_task(_autosave_loop())

    async def _shutdown():
        t = getattr(app.state, "ops_autosave", None)
        if t:
            t.cancel()
        if getattr(app.state, "ops_quit_saved", False):
            return
        try:
            _autosave().result(timeout=10)
        except Exception as e:  # noqa: BLE001
            print(f"[session] shutdown autosave failed: {e}")

    # ---- phase 8: quit (autosave, answer, then stop uvicorn as on Ctrl+C)
    @app.post("/api/quit")
    async def quit_server():
        meta = None
        try:
            meta = await asyncio.wrap_future(_autosave())
            app.state.ops_quit_saved = True
        except Exception as e:  # noqa: BLE001 - quit anyway
            sim.events.log("warn", f"quit autosave failed: {e}", level="warn")
        import signal
        asyncio.get_running_loop().call_later(0.5, signal.raise_signal, signal.SIGINT)
        return {"quitting": True, "autosave": meta}

    app.router.on_startup.append(_startup)      # default lifespan runs these lists
    app.router.on_shutdown.append(_shutdown)
