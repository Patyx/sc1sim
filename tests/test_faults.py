"""Phase 11 C: one check per fault class (torquers, sensors, deployment, power, radio,
thermal, OBC reboot) plus timed inject / clear. Run: ``python -m pytest -q tests/test_faults.py``
or ``python tests/test_faults.py`` (prints the numbers)."""
from __future__ import annotations

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from spacecoffee_sim.core.sim import Simulation  # noqa: E402

RESULTS: dict[str, str] = {}
DEPLOYED = {"ops.start_deployed": True, "ops.auto": False}


def _pair(**over):
    """Two identical simulations (same seed): A without, B with the fault."""
    a, b = Simulation(), Simulation()
    for s in (a, b):
        s.start_mission(dict(DEPLOYED, **over))
    return a, b


def _run(sims, seconds):
    for s in sims:
        s.run_for(seconds)


def _msgs(sim, kind=None):
    return [e.msg for e in sim.events.since(0) if kind is None or e.kind == kind]


def test_torquer_faults():
    a, b = _pair()
    for s in (a, b):
        for k, v in (("adcs.mode", "manual"), ("adcs.manual_kind", "torque"), ("adcs.manual_y", "positive")):
            s.set_param(k, v)
    _run((a, b), 3)
    m_max = a.params.get("adcs.mtq_dipole")
    out = {}
    for fault in ("reversed", "stuck_zero", "stuck_on"):
        b.set_param("faults.mtq_x", fault)
        _run((a, b), 1)
        ma, mb = a.tm.get("adcs.mtq_dipole"), b.tm.get("adcs.mtq_dipole")
        out[fault] = (ma[0], mb[0])
        assert np.allclose(ma[1:], mb[1:])                     # other axes untouched this step
        b.set_param("faults.mtq_x", "none")
        _run((a, b), 1)
        b.start_mission(dict(DEPLOYED))                       # re-align B with A for the next case
        a.start_mission(dict(DEPLOYED))
        for s in (a, b):
            for k, v in (("adcs.mode", "manual"), ("adcs.manual_kind", "torque"), ("adcs.manual_y", "positive")):
                s.set_param(k, v)
        _run((a, b), 3)
    assert abs(out["reversed"][1] + out["reversed"][0]) < 1e-15 and abs(out["reversed"][0]) > 1e-4
    assert out["stuck_zero"][1] == 0.0
    assert out["stuck_on"][1] == m_max
    RESULTS["torquers"] = ", ".join(f"{k}: X {x[0] * 1e3:+.1f} -> {x[1] * 1e3:+.1f} mA*m^2" for k, x in out.items())


def test_sensor_faults():
    sim = Simulation()
    # batch 2: no torquer remanence / magnetometer drift here, so the jump is checked against white noise
    sim.start_mission(dict(DEPLOYED, **{"adcs.mtq_remanence": 0.0, "adcs.mtq_rem_sys": 0.0, "adcs.mag_bias_tc": 0.0,
                                        "adcs.loop_k_solar": 0.0, "adcs.loop_k_batt": 0.0, "adcs.loop_k_radio": 0.0}))
    sim.set_param("adcs.mode", "detumble")
    tm = sim.tm
    sim.run_for(3)
    sim.set_param("faults.mag", "dropout")
    sim.set_param("faults.gyro", "bias_jump")
    sim.run_for(2)
    assert np.all(tm.get("adcs.mag_b") == 0.0)
    gb = tm.get("faults.gyro_bias")
    assert abs(np.linalg.norm(gb) - sim.params.get("faults.gyro_bias_jump")) < 1e-12
    base = sim.module("adcs").bias_now       # batch 2: turn-on bias + temperature drift
    err = tm.get("adcs.gyro_b") - tm.get("att.w_b") - gb - np.array(base)
    assert np.linalg.norm(err) < 6 * sim.params.get("adcs.gyro_noise") + 1e-6   # within the white noise
    sim.set_param("faults.mag", "bias_jump")
    sim.run_for(2)
    mb = tm.get("faults.mag_bias")
    d = tm.get("adcs.mag_b") - tm.get("att.b_b") - mb
    assert abs(np.linalg.norm(mb) - 5e-6) < 1e-12 and np.linalg.norm(d) < 6 * 0.1e-6
    # sun sensors dead: no valid sun vector even in sunlight
    t_end = sim.clock.met + 6000
    while tm.get("adcs.sun_valid") < 0.5 and sim.clock.met < t_end:   # wait for a valid sun vector
        sim.run_for(5)
    ok_before = tm.get("adcs.sun_valid")
    assert ok_before == 1.0
    sim.set_param("faults.css_dead", True)
    sim.run_for(2)
    assert tm.get("adcs.sun_valid") == 0.0 and np.all(tm.get("adcs.css") == 0.0)
    RESULTS["sensors"] = (f"mag dropout reads 0; gyro bias jump |b| = {math.degrees(np.linalg.norm(gb)):.2f} deg/s; "
                          f"mag bias jump 5 uT; CSS dead: sun valid {ok_before:.0f} -> 0")


def test_deploy_fault():
    sim = Simulation()
    sim.start_mission({"sc.deploy_timer": 20.0, "ops.deploy_p_success": 1.0, "antenna.burn_retries": 2,
                       "ops.deploy_retry_gap": 5.0, "faults.release_stuck": True, "att.model": "ideal"})
    sim.run_for(80)
    dep = sim.tm.get("ops.deployed")
    msgs = _msgs(sim)
    assert list(dep) == [0.0, 0.0, 0.0] and sim.params.get("sc.deployed") is False
    assert sum("Release not achieved" in m for m in msgs) == 3
    assert any("Fault active at mission start: faults.release_stuck" in m for m in msgs)
    RESULTS["deploy"] = "release burn failed 3 times, everything stays stowed, sc.deployed stays false"


def test_power_faults():
    # batch 2b: no current-loop torque, so the faulted and the healthy satellite keep the same attitude
    over = {"battery.soc_init": 0.5, "adcs.loop_a_solar": 0.0, "adcs.loop_a_batt": 0.0, "adcs.loop_a_radio": 0.0}
    a = Simulation()
    a.start_mission(dict(DEPLOYED, **over))
    a.run_for(600)
    outs = {k: a.tm.get(f"eps.mppt_{k}.p_out") for k in ("zm", "ym", "yp", "xp", "xm")}
    kd = max(outs, key=outs.get)                                     # the MPPT that delivers most now
    a, b = _pair(**over)
    b.set_param("faults.mppt_dead", kd)
    panels = {k: a.tm.get(f"eps.panel_{k}.p_out") for k in ("zm", "ym", "yp", "xp", "xm")}
    _run((a, b), 600)
    pa = {k: a.tm.get(f"eps.panel_{k}.p_out") for k in panels}
    kp = max((k for k in pa if k != kd), key=pa.get)                 # a lit panel on another MPPT
    assert b.tm.get(f"eps.mppt_{kd}.p_out") == 0.0 and a.tm.get(f"eps.mppt_{kd}.p_out") > 0.01
    assert any(f"MPPT {kd}: no output" in m for m in _msgs(b, "eps"))
    a2, b2 = _pair(**over)
    b2.set_param("faults.panel_degraded", kp)
    _run((a2, b2), 600)
    r = b2.tm.get(f"eps.panel_{kp}.p_out") / a2.tm.get(f"eps.panel_{kp}.p_out")
    # not exactly the factor: the degraded panel extracts less, runs a little warmer, and the cell
    # efficiency's temperature coefficient takes a bit more (physics, not a bug)
    assert abs(r - b2.params.get("faults.panel_factor")) < 0.01
    RESULTS["power"] = f"MPPT {kd} dead: {outs[kd] * 1e3:.0f} -> 0 mW; panel {kp} degraded: output x {r:.2f}"


def test_radio_faults():
    over = {"mission.base_tick": 1.0, "att.model": "ideal"}
    a, b = _pair(**over)
    while a.tm.get("comms.link_up") < 0.5:
        _run((a, b), 10)
    b.set_param("faults.tx_degrade", 6.0)
    _run((a, b), 1)
    d = a.tm.get("comms.dl.prx") - b.tm.get("comms.dl.prx")
    assert abs(d - 6.0) < 1e-9 and b.tm.get("comms.dl.tx_power") == a.tm.get("comms.dl.tx_power") - 6.0
    assert abs(a.tm.get("comms.ul.prx") - b.tm.get("comms.ul.prx")) < 1e-12      # uplink unaffected
    b.set_param("faults.tx_degrade", 0.0)
    b.set_param("faults.radio_silent", True)
    _run((a, b), 2)
    assert b.tm.get("comms.link_up") == 0.0 and b.tm.get("comms.tx_frac") == 0.0 and b.tm.get("comms.ul_ok") == 0.0
    assert a.tm.get("comms.link_up") == 1.0
    b.set_param("faults.radio_silent", False)
    ops = b.module("ops")
    ops.submit("inject_fault", {"fault": "radio_reset"}, None, "uplink")          # sim-side: always direct
    t0 = b.clock.met
    silent = []
    for _ in range(40):
        _run((b,), 1)
        silent.append(b.tm.get("faults.radio_silent"))
    n = int(sum(silent))
    assert abs(n - b.params.get("faults.radio_reset_time")) <= 1
    assert any("Radio transmitting again" in m for m in _msgs(b, "comms"))
    assert b.params.get("faults.radio_reset") is False
    RESULTS["radio"] = f"TX degraded 6 dB -> Prx -{d:.1f} dB; silent: link down; reset silent {n} s from MET {t0:.0f}"


def test_thermal_faults():
    sim = Simulation()
    sim.start_mission(dict(DEPLOYED))
    tm = sim.tm
    sim.run_for(10)
    assert tm.get("thermal.heater_on") == 0.0                     # 20 degC, thermostat 3.5 degC: off
    sim.set_param("faults.heater", "stuck_on")
    sim.run_for(10)
    assert tm.get("thermal.heater_on") == 1.0
    assert any("heater stuck ON" in m for m in _msgs(sim, "thermal"))
    sim.set_param("faults.heater", "none")
    sim.set_param("battery.heater_setpoint", 25.0 + 273.15)       # thermostat wants heat now
    sim.run_for(10)
    assert tm.get("thermal.heater_on") == 1.0
    sim.set_param("faults.thermistor_offset", 10.0)               # reads 10 K warm -> thermostat off
    sim.run_for(10)
    off = tm.get("thermal.t_batt") - tm.get("thermal.t.battery")
    assert abs(off - 10.0) < 1e-9 and tm.get("thermal.heater_on") == 0.0
    sim.set_param("faults.thermistor_offset", 0.0)
    sim.set_param("faults.heater", "stuck_off")
    sim.run_for(10)
    assert tm.get("thermal.heater_on") == 0.0
    RESULTS["thermal"] = "heater stuck on / off overrides the thermostat; thermistor +10 K switches the heater off"


def test_obc_reboot():
    sim = Simulation()
    sim.start_mission({"ops.start_deployed": True, "att.model": "ideal"})
    ops = sim.module("ops")
    sim.run_for(5)
    later = ops.submit("add_log", {"text": "x"}, sim.clock.met + 600, "direct")
    ops.submit("inject_fault", {"fault": "obc_reboot"}, None, "direct")
    sim.run_for(2)
    st = {c["id"]: c for c in ops.snapshot()["schedule"]}
    # phase 12: all but the EPS down for obc_reboot_time (ADCS off, radio silent), then detumble
    assert ops.snapshot()["mode"] == "safe" and sim.params.get("adcs.mode") == "off"
    assert sim.tm.get("faults.obc_down") == 1.0 and sim.tm.get("faults.radio_silent") == 1.0
    assert st[later]["state"] == "failed" and "reboot" in st[later]["error"]
    assert sim.params.get("faults.obc_reboot") is False and sim.tm.get("faults.obc_reboots") == 1
    sim.run_for(30)
    assert sim.params.get("adcs.mode") == "detumble" and sim.tm.get("faults.obc_down") == 0.0
    assert ops.snapshot()["mode"] == "safe"                       # stays in safe although the SOC is high
    ops.submit("set_mode", {"mode": "nominal"}, None, "direct")
    sim.run_for(2)
    assert ops.snapshot()["mode"] in ("nominal", "comms")
    RESULTS["reboot"] = "safe mode held until commanded, ADCS detumble, timed command lost"


def test_timed_inject_and_duration():
    sim = Simulation()
    sim.start_mission(dict(DEPLOYED, **{"att.model": "ideal"}))
    ops = sim.module("ops")
    t0 = sim.clock.met
    ops.submit("inject_fault", {"fault": "css_dead", "duration": 20}, t0 + 10, "direct")
    sim.run_for(5)
    assert sim.params.get("faults.css_dead") is False
    sim.run_for(10)
    assert sim.params.get("faults.css_dead") is True and sim.tm.get("faults.active") == 1
    f = ops.snapshot()["faults"]
    assert f and f[0]["fault"] == "css_dead" and f[0]["until_met"] is not None
    sim.run_for(20)
    assert sim.params.get("faults.css_dead") is False and sim.tm.get("faults.active") == 0
    msgs = _msgs(sim, "fault")
    assert any("Fault injected: faults.css_dead" in m for m in msgs) and any("Fault cleared: faults.css_dead" in m for m in msgs)
    with_value_needed = False
    try:
        sim.module("faults").inject("tx_degrade")
    except ValueError:
        with_value_needed = True
    assert with_value_needed
    RESULTS["timing"] = f"inject at MET {t0 + 10:.0f} for 20 s: active 10..30 s, then cleared"


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print(f"PASS {name}")
    for k, v in RESULTS.items():
        print(f"  {k:10s} {v}")
