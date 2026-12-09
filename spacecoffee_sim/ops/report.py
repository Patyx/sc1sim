"""Phase 7: power budget report (GET /api/report/power). Bookkeeping only:
current parameter values with each mode's table overlaid, the EPS load model
(battery side = load / conv_eff^stages), and the running orbit averages the
EPS module already publishes. No simulation is run."""
from __future__ import annotations

import math

from ..ops.beta import eclipse_fraction_now
from ..ops.defs import MODE_IDS, MODE_NAME


def _mw(x):
    return round(x * 1e3, 3)


def power_report(sim) -> dict:
    P = sim.params
    tm = sim.tm
    v = tm.v
    ops = sim.module("ops")
    eps = sim.module("eps")
    ce = P.get("eps.conv_eff")
    mult = lambda pid: ce ** -int(P.get(pid))          # noqa: E731
    ch = lambda cid: float(v[tm.offset(cid)])          # noqa: E731
    period = ch("orbit.period")
    modes = []
    for m in MODE_IDS:
        over = dict(ops.tables[m].entries)
        g = lambda pid: over.get(pid, P.get(pid))      # noqa: E731
        loads = []

        def add(name, entity, p_load, m_bat, basis):
            loads.append({"load": name, "entity": entity, "p_load_mw": _mw(p_load),
                          "p_battery_mw": _mw(p_load * m_bat), "basis": basis})

        # OBC
        om = g("obc.mode")
        if om == "light-sleep":
            d = g("obc.reduced_duty")
            pr, mr = g("obc.p_reduced"), mult("obc.p_reduced_stages")
            ps, ms = g("obc.p_sleep"), mult("obc.p_sleep_stages")
            pl = (1 - d) * ps + d * pr
            add("obc", "obc", pl, ((1 - d) * ps * ms + d * pr * mr) / pl if pl > 0 else 1.0,
                f"light-sleep, {d * 100:.0f} % reduced")
        else:
            k = "active" if om == "full" else "reduced"
            add("obc", "obc", g(f"obc.p_{k}"), mult(f"obc.p_{k}_stages"), om)
        add("housekeeping", "eps", g("eps.p_housekeeping"), mult("eps.p_housekeeping_stages"), "always on")
        add("adcs", "adcs", max(0.0, ch("adcs.p_demand")), mult("eps.adcs_stages"),
            "current value (attitude modes are set by the ADCS, not by the mode tables)")
        # radio (same formula as the comms module)
        rm = g("radio.mode")
        eta = g("radio.pa_eff")
        p_rf = 10.0 ** (g("radio.tx_power") / 10.0) * 1e-3
        p_tx = max(0.0, g("radio.p_tx") - 1.0 / eta) + p_rf / eta
        p_rx = g("radio.p_rx")
        if rm == "off":
            add("comms", "radio", g("radio.p_sleep"), mult("eps.comms_stages"), "off (sleep)")
        else:
            f = min(1.0, g("radio.beacon_len") / g("radio.beacon_period"))
            if rm == "downlink":
                f, basis = g("radio.tx_duty"), "while downlinking (tx_duty); beacon otherwise"
            else:
                basis = "beacon duty, RX otherwise"
            add("comms", "radio", f * p_tx + (1 - f) * p_rx, mult("eps.comms_stages"), basis)
        add("camera", "camera", g("camera.p_capture") * g("camera.capture_duty"), mult("camera.p_capture_stages"),
            "capture_duty from the table" if m != "imaging" else
            f"imaging: capture {P.get('camera.t_capture_small'):g} s (small) / {P.get('camera.t_capture_large'):g} s (large) per image; table value otherwise")
        man = str(g("vat.manual"))
        duty = 1.0 if man == "on" else 0.0 if man == "off" else g("vat.duty")
        add("vat", "vat", g("vat.e_pulse") * g("vat.pulse_rate") * duty, mult("vat.p_charge_stages"), f"duty {duty * 100:.0f} %")
        heat_on = ch("thermal.heater_on") > 0.5
        add("heater", "battery", g("battery.heater_power") if heat_on else 0.0, mult("battery.heater_stages"),
            "current thermostat state (" + ("on" if heat_on else "off") + ")")
        for e, nm in (("wing.xp", "burn_xp"), ("wing.xm", "burn_xm"), ("antenna", "burn_antenna")):
            on = (m == "deploy") or bool(g(f"{e}.burn_on"))
            add(nm, e, g(f"{e}.burn_power") if on else 0.0, mult(f"{e}.burn_stages"),
                f"while burning ({g(f'{e}.burn_time'):g} s per attempt)" if m == "deploy" else "off")
        total = sum(x["p_battery_mw"] for x in loads)
        modes.append({"mode": m, "name": MODE_NAME[m], "loads": loads, "total_mw": round(total, 3)})
    gen = ch("eps.p_gen_avg")
    full = getattr(eps, "avg_cnt", 0) >= getattr(eps, "avg_n", 1)
    for d in modes:
        d["generation_mw"] = _mw(gen)
        d["margin_mw"] = round(_mw(gen) - d["total_mw"], 3)
        d["energy_per_orbit_mwh"] = round(d["total_mw"] * period / 3600.0, 3)
        d["generation_per_orbit_mwh"] = round(_mw(gen) * period / 3600.0, 3)
    return {
        "met": sim.clock.met,
        "current_mode": MODE_IDS[ops.mode],
        "generation_avg_mw": _mw(gen),
        "generation_full_orbit": bool(full),
        "generation_note": None if full else
        f"orbit average not complete yet: {getattr(eps, 'avg_cnt', 0)} of {getattr(eps, 'avg_n', 0)} s averaged",
        "consumption_avg_mw": _mw(ch("eps.p_cons_avg")),
        "period_s": period,
        "beta_deg": math.degrees(ch("env.beta")),
        "eclipse_fraction": eclipse_fraction_now(sim),
        "modes": modes,
    }
