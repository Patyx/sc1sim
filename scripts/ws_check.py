"""Connect to a running server, confirm snapshots flow and a parameter edit
round-trips over the WebSocket. Usage:

    python -m spacecoffee_sim          # in one terminal
    python scripts/ws_check.py [ws://localhost:8000/ws]
"""
from __future__ import annotations

import asyncio
import json
import math
import sys
import time

import websockets


async def main(url: str) -> int:
    async with websockets.connect(url, max_size=2 ** 24) as ws:
        counts: dict[str, int] = {}
        schema = None
        t0 = time.perf_counter()
        first_met = last_met = None
        while time.perf_counter() - t0 < 3.0:
            m = json.loads(await ws.recv())
            counts[m["type"]] = counts.get(m["type"], 0) + 1
            if m["type"] == "schema":
                schema = m
            elif m["type"] == "state":
                first_met = m["met"] if first_met is None else first_met
                last_met = m["met"]
        el = time.perf_counter() - t0
        print(f"messages in {el:.1f} s: {counts}")
        print(f"state rate {counts.get('state', 0)/el:.1f} Hz, MET advanced {last_met - first_met:.1f} s")
        assert schema and counts.get("state", 0) > 20, "snapshots not flowing"
        print(f"schema: {len(schema['channels'])} channels, {len(schema['params'])} params, "
              f"{len(schema['entities'])} entities")

        # parameter round trip: min elevation 5 -> 10 deg
        new = math.radians(10.0)
        await ws.send(json.dumps({"type": "set_param", "id": "gs.min_elev", "value": new, "req": 1}))
        got_ack = got_param = got_event = False
        t0 = time.perf_counter()
        while time.perf_counter() - t0 < 3.0 and not (got_ack and got_param and got_event):
            m = json.loads(await ws.recv())
            if m["type"] == "ack" and m["req"] == 1:
                assert m["ok"], m
                got_ack = True
            elif m["type"] == "params":
                for p in m["params"]:
                    if p["id"] == "gs.min_elev" and abs(p["value"] - new) < 1e-12:
                        got_param = True
            elif m["type"] == "events":
                got_event |= any(e["kind"] == "param" and "gs.min_elev" in e["msg"] for e in m["events"])
        print(f"param edit: ack={got_ack} broadcast={got_param} event_logged={got_event}")
        # bad value is rejected with an error ack
        await ws.send(json.dumps({"type": "set_param", "id": "gs.min_elev", "value": 3.0, "req": 2}))
        while True:
            m = json.loads(await ws.recv())
            if m["type"] == "ack" and m["req"] == 2:
                print(f"out-of-range edit rejected: {m['error']}")
                assert not m["ok"]
                break
        # restore
        await ws.send(json.dumps({"type": "set_param", "id": "gs.min_elev", "value": math.radians(5), "req": 3}))
        assert got_ack and got_param and got_event
        print("OK")
        return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else "ws://localhost:8000/ws")))
