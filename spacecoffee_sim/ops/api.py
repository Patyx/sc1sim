"""Ops REST routes (docs/contracts/ops.md). Registered from server/app.py.

All reads and writes run in the sim thread through ``run`` (runner.submit)."""
from __future__ import annotations

from fastapi import Body, FastAPI


def add_ops_routes(app: FastAPI, run) -> None:
    @app.get("/api/ops")
    async def get_ops():
        return await run(lambda sim: sim.module("ops").snapshot())

    @app.post("/api/ops/command")
    async def post_command(body: dict = Body(...)):
        def fn(sim):
            cid = sim.module("ops").submit(body.get("command"), body.get("args") or {},
                                           body.get("exec_met"), body.get("via") or "uplink")
            return {"id": cid}
        return await run(fn)

    @app.delete("/api/ops/command/{cid}")
    async def delete_command(cid: int):
        return await run(lambda sim: sim.module("ops").cancel(cid))

    @app.get("/api/ops/ground")
    async def get_ground():
        return await run(lambda sim: sim.module("ops").ground())
