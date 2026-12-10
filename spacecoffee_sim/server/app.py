"""FastAPI app: REST commands, WebSocket stream, static frontend.

See docs/CONTRACTS.md for the message schema.
"""
from __future__ import annotations

import asyncio
import json
import math
from pathlib import Path
from typing import Any

from fastapi import Body, FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from ..core.config import PACKAGE_ROOT
from ..core.params import ParamError
from .runner import SimRunner

DIST = PACKAGE_ROOT / "frontend" / "dist"
# phase 6: index.html must not be cached (it names the hashed bundles); /assets/* stay cacheable
NO_CACHE = {"Cache-Control": "no-cache, no-store, must-revalidate"}
MODEL_DIR = PACKAGE_ROOT / "assets" / "model"


def _dumps(msg: dict) -> str:
    return json.dumps(msg, separators=(",", ":"), allow_nan=False, default=_default)


def _default(o):
    if isinstance(o, float) and not math.isfinite(o):
        return None
    try:
        return o.tolist()
    except AttributeError:
        return str(o)


def create_app(runner: SimRunner) -> FastAPI:
    app = FastAPI(title="SpaceCoffee-1 simulator", version="0.1.0")
    sim = runner.sim

    async def run(fn):
        try:
            return await asyncio.wrap_future(runner.submit(fn))
        except (ParamError, ValueError, KeyError) as e:
            raise HTTPException(400, str(e).strip("'\""))

    # ------------------------------------------------------------ REST
    @app.get("/api/schema")
    def get_schema():
        return JSONResponse(runner.schema_msg)

    @app.get("/api/state")
    def get_state():
        return JSONResponse(runner.state_msg)

    @app.get("/api/slow")
    def get_slow():
        return JSONResponse(runner.slow_msg)

    @app.get("/api/params")
    def get_params():
        return [p.to_json() for p in sim.params.all()]

    @app.post("/api/params/{pid}")
    async def set_param(pid: str, body: dict = Body(...)):
        return await run(runner.cmd_set_param(pid, body.get("value")))

    @app.post("/api/control")
    async def control(body: dict = Body(...)):
        return await run(runner.cmd_control(body.get("paused"), body.get("warp")))

    @app.post("/api/mission/start")
    async def mission_start(body: dict = Body(default={})):
        return await run(runner.cmd_restart(body.get("overrides") or {}))

    @app.get("/api/events")
    def events(since: int = 0, limit: int = 500):
        return [e.to_json() for e in sim.events.since(since, limit)]

    # UI settings kept next to the app (saves/ui_settings.json), not only in the browser: browser
    # storage belongs to one address, and the launcher moves to the next free port when 8000 is busy,
    # which used to start the app with fresh defaults
    UI_FILE = PACKAGE_ROOT / "saves" / "ui_settings.json"

    @app.get("/api/ui-settings")
    def get_ui_settings():
        try:
            return JSONResponse(json.loads(UI_FILE.read_text("utf-8")))
        except (OSError, ValueError):
            return JSONResponse(None)

    @app.put("/api/ui-settings")
    def put_ui_settings(body: dict = Body(...)):
        UI_FILE.parent.mkdir(exist_ok=True)
        tmp = UI_FILE.with_suffix(".tmp")
        tmp.write_text(json.dumps(body, indent=1), "utf-8")
        tmp.replace(UI_FILE)
        return {"ok": True}

    @app.get("/api/model")
    def model():
        files = sorted(p.name for p in MODEL_DIR.glob("*.obj")) if MODEL_DIR.exists() else []
        return {"files": [f"/model/{f}" for f in files], "map": sim.cfg.model_map}

    # ------------------------------------------------------------ WebSocket
    @app.websocket("/ws")
    async def ws_endpoint(ws: WebSocket):
        await ws.accept()
        ctx = {"schema": -1, "state": -1, "slow": -1, "events": 0, "params_rev": sim.params.rev}

        async def sender():
            while True:
                if runner.schema_seq != ctx["schema"]:
                    ctx["schema"] = runner.schema_seq
                    ctx["params_rev"] = sim.params.rev
                    # current parameter values (the cached schema holds those at mission start)
                    await ws.send_text(_dumps({**runner.schema_msg, "params": [p.to_json() for p in sim.params.all()]}))
                if runner.state_seq != ctx["state"]:
                    ctx["state"] = runner.state_seq
                    await ws.send_text(_dumps(runner.state_msg))
                if runner.slow_seq != ctx["slow"]:
                    ctx["slow"] = runner.slow_seq
                    await ws.send_text(_dumps(runner.slow_msg))
                if sim.events.seq != ctx["events"]:
                    evs = sim.events.since(ctx["events"], 500)
                    if evs:
                        ctx["events"] = evs[-1].seq
                        await ws.send_text(_dumps({"type": "events", "events": [e.to_json() for e in evs]}))
                if sim.params.rev != ctx["params_rev"]:
                    rev = ctx["params_rev"]
                    ctx["params_rev"] = sim.params.rev
                    ch = sim.params.changed_since(rev)
                    if ch:
                        await ws.send_text(_dumps({"type": "params", "params": [p.to_json() for p in ch]}))
                await asyncio.sleep(runner.stream_dt)

        async def receiver():
            while True:
                raw = await ws.receive_text()
                try:
                    msg = json.loads(raw)
                except json.JSONDecodeError:
                    continue
                req = msg.get("req")
                kind = msg.get("type")
                try:
                    if kind == "set_param":
                        fn = runner.cmd_set_param(msg["id"], msg.get("value"))
                    elif kind == "control":
                        fn = runner.cmd_control(msg.get("paused"), msg.get("warp"))
                    elif kind == "restart":
                        fn = runner.cmd_restart(msg.get("overrides") or {})
                    else:
                        raise ValueError(f"unknown message type {kind!r}")
                    res = await asyncio.wrap_future(runner.submit(fn))
                    await ws.send_text(_dumps({"type": "ack", "req": req, "ok": True, "result": res}))
                except Exception as e:
                    await ws.send_text(_dumps({"type": "ack", "req": req, "ok": False, "error": str(e).strip("'\"")}))

        tasks = [asyncio.create_task(sender()), asyncio.create_task(receiver())]
        try:
            await asyncio.wait(tasks, return_when=asyncio.FIRST_EXCEPTION)
        except WebSocketDisconnect:
            pass
        finally:
            for t in tasks:
                t.cancel()

    # ------------------------------------------------------------ ops (phase 3)
    from ..ops.api import add_ops_routes
    add_ops_routes(app, run)
    # ops (phase 7): sessions, new mission, skip-to, images, power report, calibration
    from .ops_routes import register as register_ops7
    register_ops7(app, runner)
    # Phase 9: ADCS authority forecast and ADCS test bench
    from .adcs_routes import register as register_adcs
    register_adcs(app, runner)
    # Phase 25: parameter sweeps
    from .sweep import register as register_sweep
    register_sweep(app, runner)
    # Phase 36: sweep plans from a file (batches of sweeps, e.g. overnight)
    from .plan import register as register_plan
    register_plan(app, runner)
    # Phase 3 UI endpoints (sky, field, presets, research); before the static catch-all
    from .ui_api import register as register_ui
    register_ui(app, runner)

    # ------------------------------------------------------------ static
    if MODEL_DIR.exists():
        app.mount("/model", StaticFiles(directory=str(MODEL_DIR)), name="model")
    if DIST.exists():
        if (DIST / "assets").exists():
            app.mount("/assets", StaticFiles(directory=str(DIST / "assets")), name="assets")

        @app.get("/")
        def index():
            return FileResponse(DIST / "index.html", headers=NO_CACHE)

        @app.get("/{path:path}")
        def static_files(path: str):
            f = (DIST / path).resolve()
            if f.is_file() and DIST.resolve() in f.parents:
                return FileResponse(f)
            return FileResponse(DIST / "index.html", headers=NO_CACHE)
    else:
        @app.get("/")
        def no_frontend():
            return JSONResponse({"error": "frontend/dist missing; run `npm run build` in frontend/"}, 404)

    return app
