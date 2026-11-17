"""Light checks of the ops sequencer and commands (they check that the
machinery runs, not the satellite). Run: ``python -m pytest -q tests/test_ops.py``."""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from spacecoffee_sim.core.sim import Simulation  # noqa: E402

FAST = {"att.model": "ideal", "sc.deploy_timer": 20.0}


def _sim(**over):
    sim = Simulation()
    sim.start_mission(dict(FAST, **over))
    return sim, sim.module("ops")


def _force_uplink(sim):
    """Pretend the link is up for the next ops step (ops runs first in the tick)."""
    sim.tm.v[sim.tm.offset("comms.ul_ok")] = 1.0
    sim.tm.v[sim.tm.offset("comms.dl_ok")] = 1.0


def test_starts_stowed_then_deploys():
    sim, ops = _sim(**{"ops.deploy_p_success": 1.0})
    assert ops.snapshot()["mode"] == "predeploy" and sim.params.get("sc.deployed") is False
    sim.run_for(30)
    assert sim.params.get("sc.deployed") is True
    assert ops.snapshot()["mode"] in ("detumble", "nominal", "comms")
    assert any("Deployment complete" in e.msg for e in sim.events.since(0))


def test_deploy_fails_after_retries():
    sim, ops = _sim(**{"ops.deploy_p_success": 0.0, "antenna.burn_retries": 2, "ops.deploy_retry_gap": 5.0})
    sim.run_for(80)
    assert ops.attempt == 3
    assert sim.params.get("sc.deployed") is False
    assert ops.snapshot()["mode"] != "deploy"


def test_uplink_direct_and_timed_commands():
    sim, ops = _sim(**{"ops.start_deployed": True, "ops.auto": False})
    up = ops.submit("tx_power", {"power": 20}, None, "uplink")
    direct = ops.submit("set_mode", {"mode": "safe"}, None, "direct")
    timed = ops.submit("add_log", {"text": "hello"}, sim.clock.met + 5, "direct")
    st = {c["id"]: c["state"] for c in ops.snapshot()["schedule"]}
    assert st[up] == "pending_uplink" and st[direct] == "executed" and st[timed] == "uplinked"
    assert ops.snapshot()["mode"] == "safe"
    sim.run_for(10)
    st = {c["id"]: c["state"] for c in ops.snapshot()["schedule"]}
    assert st[up] == "pending_uplink" and st[timed] == "executed"
    _force_uplink(sim)
    sim.run_for(1)
    assert sim.params.get("radio.tx_power") == 20
    g = ops.ground()
    assert g["met"] is not None and "ops.mode" in g["values"] and "orbit.r_eci" not in g["values"]
    c = ops.submit("add_log", {"text": "x"}, None, "uplink")
    ops.cancel(c)
    assert [s["state"] for s in ops.snapshot()["schedule"] if s["id"] == c] == ["cancelled"]


def test_thruster_bookkeeping_and_image():
    sim, ops = _sim(**{"ops.start_deployed": True, "ops.auto": False})
    n0 = len(ops.snapshot()["queue"])
    ops.submit("fire_thruster", {"pulses": 5}, None, "direct")
    assert ops.snapshot()["mode"] == "thrusting"
    sim.run_for(10)
    p = sim.params
    assert ops.pulses == 5 and ops.snapshot()["mode"] == "nominal"
    assert abs(ops.dv - 5 * p.get("vat.impulse_bit") / p.get("sc.mass")) < 1e-15
    ops.submit("take_image", {"kind": "large"}, None, "direct")   # 1 s capture + 20 s compression
    assert ops.snapshot()["mode"] == "imaging"
    sim.run_for(1)
    assert sim.tm.get("ops.capturing") == 1.0 and sim.tm.get("ops.compressing") == 0.0
    sim.run_for(2)
    assert sim.tm.get("ops.capturing") == 0.0 and sim.tm.get("ops.compressing") == 1.0
    assert sim.params.get("obc.mode") == "full"
    sim.run_for(20)      # 1 s capture + 20 s compression
    assert ops.snapshot()["mode"] == "nominal" and sim.tm.get("ops.compressing") == 0.0
    q = ops.snapshot()["queue"]
    assert len(q) >= n0 + 1 and q[-1]["kind"] == "image_large" and ops.images[0]["state"] == "stored"


def test_safe_mode_on_low_soc():
    sim, ops = _sim(**{"ops.start_deployed": True, "ops.safe_soc": 0.99, "ops.safe_recover_soc": 1.0})
    sim.set_param("adcs.mode", "prograde")
    sim.run_for(3)
    assert ops.snapshot()["mode"] == "safe"
    assert sim.params.get("adcs.mode") == "prograde"   # safe mode does not change attitude


if __name__ == "__main__":
    for k, f in list(globals().items()):
        if k.startswith("test_"):
            f()
            print("ok", k)
