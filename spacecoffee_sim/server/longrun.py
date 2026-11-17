"""Long-run research worker (Phase 3 UI, item H).

Runs a SEPARATE Simulation headless at full speed in a child process (so the
live simulation's thread and GIL are untouched), records down-sampled time
series (interval means) and computes a summary. Writes, under ``runs/<id>/``:

* ``run.json``     meta (name, duration, attitude model, parameter overrides),
                   summary, per-pass table, series (column arrays)
* ``series.csv``   the down-sampled series
* ``summary.csv``  metric, value, unit

This module must not import the web stack: it is the target of a ``spawn``
process. The metrics are plain bookkeeping on recorded channels; no physics.
"""
from __future__ import annotations

import csv
import json
import math
import time
import traceback
from pathlib import Path

import numpy as np

NODES = ("zp", "zm", "yp", "ym", "xp", "xm", "wing_xp", "wing_xm",
         "battery", "obc", "radio", "camera", "vat", "frame", "antenna")

# (column, channel, component, scale to display, unit)
SERIES = [
    ("gen_mW", "eps.p_bus_in", 0, 1e3, "mW"),
    ("cons_mW", "eps.p_load", 0, 1e3, "mW"),
    ("net_mW", "eps.p_net", 0, 1e3, "mW"),
    ("soc_pct", "eps.soc", 0, 100.0, "%"),
    *[(f"t_{n}_C", f"thermal.t.{n}", 0, 1.0, "degC") for n in NODES],
    ("heater_frac", "thermal.heater_on", 0, 1.0, "-"),
    ("margin_dB", "comms.margin", 0, 1.0, "dB"),
    ("in_view_frac", "gs.in_view", 0, 1.0, "-"),
    ("link_up_frac", "comms.link_up", 0, 1.0, "-"),
    ("point_err_deg", "adcs.point_err", 0, 180 / math.pi, "deg"),
    ("rate_deg_s", "att.rate", 0, 180 / math.pi, "deg/s"),
    ("sun_frac", "env.sun_fraction", 0, 1.0, "-"),
    ("down_kB", "comms.down_kB", 0, 1.0, "kB"),
]
POINTING_MODES = ("level_hold", "prograde", "retrograde")   # phase 6 ADCS mode set


def _ch(sim, cid):
    return sim.tm._ch[cid]


def run_long(cfg_dir, overrides: dict, duration: float, att_model: str, out_dir: str,
             name: str, progress, cancel, result_q) -> None:
    try:
        _run(cfg_dir, overrides, duration, att_model, Path(out_dir), name, progress, cancel, result_q)
    except Exception as e:  # report to the parent
        result_q.put({"state": "error", "error": f"{e}\n{traceback.format_exc()}"})


def _run(cfg_dir, overrides, duration, att_model, out: Path, name, progress, cancel, result_q):
    from ..core.sim import Simulation

    t_wall0 = time.time()
    sim = Simulation(cfg_dir)
    ov = dict(overrides)
    ov["att.model"] = att_model
    sim.start_mission(ov)
    sim.ephemeris.ensure()
    p = sim.params
    tm = sim.tm
    v = tm.v
    tps = int(round(1.0 / sim.clock.dt))           # ticks per second
    n_sec = int(round(duration))
    sample = max(10, int(math.ceil(n_sec / 4000.0)))  # seconds per recorded row
    period = float(sim.module("orbit").period())

    # indices
    sidx = np.array([_ch(sim, c).offset + k for _, c, k, _, _ in SERIES])
    sscale = np.array([s for _, _, _, s, _ in SERIES])
    soff = np.array([-273.15 if c.startswith("thermal.t.") else 0.0 for _, c, _, _, _ in SERIES])
    o = {c: _ch(sim, c).offset for c in (
        "eps.p_bus_in", "eps.p_load", "eps.p_net", "eps.soc", "thermal.heater_on", "eps.load_heater.p_batt",
        "eps.load_adcs.p_batt", "adcs.p_demand", "gs.in_view", "gs.el", "comms.link_up", "comms.bitrate",
        "comms.margin", "comms.sf", "adcs.point_err", "adcs.mode", "adcs.detumbled", "att.rate",
        "env.sun_fraction", "env.beta", "env.eclipse")}
    t_idx = np.array([_ch(sim, f"thermal.t.{n}").offset for n in NODES])
    t_lo = np.array([p.get(f"limits.t_{n}_min") for n in NODES]) if "limits.t_battery_min" in p else None
    t_hi = np.array([p.get(f"limits.t_{n}_max") for n in NODES]) if t_lo is not None else None
    mode_enum = _ch(sim, "adcs.mode").enum or []
    point_codes = {i for i, m in enumerate(mode_enum) if m in POINTING_MODES}
    p_sensors = float(p.get("adcs.p_sensors"))

    # accumulators
    rows: list[np.ndarray] = []
    row_t: list[float] = []
    acc = np.zeros(len(SERIES))
    acc_n = 0
    E = dict(gen=0.0, cons=0.0, net=0.0, heater_J=0.0, adcs_J=0.0, mtq_J=0.0)
    heater_s = batt_cold_s = 0.0
    soc_min, soc_max = 1e9, -1e9
    t_min = np.full(len(NODES), 1e9)
    t_max = np.full(len(NODES), -1e9)
    t_sum = np.zeros(len(NODES))
    t_out = np.zeros(len(NODES))
    sun_sum = umbra_s = 0.0
    beta = []
    link_s = cap_kB = sf7_s = 0.0
    margin_min_view = math.inf
    pt = np.full(n_sec, np.nan, dtype=np.float32)
    detumble_met = None
    orbit_rows: dict[int, list[float]] = {}   # k -> [neg_s, net_J, soc_min, soc_max]
    passes: list[dict] = []
    cur = None
    was_view = False

    for sec in range(n_sec):
        sim.run_ticks(tps)
        met = sim.clock.met
        gen, cons, net = v[o["eps.p_bus_in"]], v[o["eps.p_load"]], v[o["eps.p_net"]]
        soc = v[o["eps.soc"]]
        E["gen"] += gen; E["cons"] += cons; E["net"] += net
        soc_min = min(soc_min, soc); soc_max = max(soc_max, soc)
        k = int(met // period)
        orow = orbit_rows.setdefault(k, [0.0, 0.0, soc, soc])
        if gen - cons < 0:
            orow[0] += 1.0
        orow[1] += gen - cons
        orow[2] = min(orow[2], soc); orow[3] = max(orow[3], soc)
        T = v[t_idx]
        np.minimum(t_min, T, out=t_min); np.maximum(t_max, T, out=t_max); t_sum += T
        if t_lo is not None:
            t_out += (T < t_lo) | (T > t_hi)
        if T[8] < 273.15:
            batt_cold_s += 1
        if v[o["thermal.heater_on"]] > 0.5:
            heater_s += 1
        E["heater_J"] += v[o["eps.load_heater.p_batt"]]
        E["adcs_J"] += v[o["eps.load_adcs.p_batt"]]
        E["mtq_J"] += max(0.0, v[o["adcs.p_demand"]] - p_sensors)
        sf = v[o["env.sun_fraction"]]
        sun_sum += sf
        if v[o["env.eclipse"]] > 1.5:
            umbra_s += 1
        if sec % 600 == 0:
            beta.append(v[o["env.beta"]])
        if detumble_met is None and v[o["adcs.detumbled"]] > 0.5:
            detumble_met = met
        if int(round(v[o["adcs.mode"]])) in point_codes:
            pt[sec] = v[o["adcs.point_err"]]
        # passes
        view = v[o["gs.in_view"]] > 0.5
        up = v[o["comms.link_up"]] > 0.5
        m = v[o["comms.margin"]]
        if view and not was_view:
            cur = {"aos_met": met, "duration_s": 0.0, "max_el_deg": -90.0, "link_up_s": 0.0, "capacity_kB": 0.0,
                   "min_margin_dB": math.inf, "max_margin_dB": -math.inf, "sf7_s": 0.0}
        if view and cur is not None:
            cur["duration_s"] += 1
            cur["max_el_deg"] = max(cur["max_el_deg"], math.degrees(v[o["gs.el"]]))
            cur["min_margin_dB"] = min(cur["min_margin_dB"], m)
            cur["max_margin_dB"] = max(cur["max_margin_dB"], m)
            margin_min_view = min(margin_min_view, m)
            if up:
                cur["link_up_s"] += 1
                cur["capacity_kB"] += v[o["comms.bitrate"]] / 8000.0
                if round(v[o["comms.sf"]]) == 7:
                    cur["sf7_s"] += 1
        if was_view and not view and cur is not None:
            passes.append(cur)
            cur = None
        was_view = view
        # series (interval means)
        acc += v[sidx]
        acc_n += 1
        if acc_n == sample or sec == n_sec - 1:
            rows.append(acc / acc_n * sscale + soff)
            row_t.append(met - (acc_n - 1) / 2.0)
            acc[:] = 0.0
            acc_n = 0
        if sec % 300 == 0:
            progress.value = sec / n_sec
            if cancel.is_set():
                result_q.put({"state": "cancelled"})
                return
    if cur is not None:
        passes.append(cur)
    progress.value = 1.0

    # ---------------------------------------------------------------- summary
    days = n_sec / 86400.0
    norb = n_sec / period
    full_orbits = [r for kk, r in orbit_rows.items() if (kk + 1) * period <= n_sec]
    ptv = pt[np.isfinite(pt)]
    for ps in passes:
        for kk in ("min_margin_dB", "max_margin_dB"):
            if not math.isfinite(ps[kk]):
                ps[kk] = None
    S = []   # (key, label, value, unit, group)

    def add(key, label, val, unit, group):
        S.append({"key": key, "label": label, "value": None if val is None or (isinstance(val, float) and not math.isfinite(val)) else float(val),
                  "unit": unit, "group": group})

    add("gen_avg", "Generation, average", E["gen"] / n_sec * 1e3, "mW", "power")
    add("cons_avg", "Consumption, average", E["cons"] / n_sec * 1e3, "mW", "power")
    add("net_avg", "Net (generation - consumption), average", (E["gen"] - E["cons"]) / n_sec * 1e3, "mW", "power")
    add("batt_net_avg", "Battery terminal power, average", E["net"] / n_sec * 1e3, "mW", "power")
    add("soc_min", "State of charge, minimum", soc_min * 100, "%", "power")
    add("dod_max", "Depth of discharge, maximum (100 - min SOC)", (1 - soc_min) * 100, "%", "power")
    add("soc_swing_max", "SOC swing within one orbit, maximum",
        max((r[3] - r[2] for r in full_orbits), default=float("nan")) * 100, "%", "power")
    add("neg_min_per_orbit", "Time with negative net power, per orbit",
        (np.mean([r[0] for r in full_orbits]) / 60.0) if full_orbits else float("nan"), "min", "power")
    add("neg_orbits", "Orbits with negative net energy",
        sum(1 for r in full_orbits if r[1] < 0), "-", "power")
    add("heater_duty", "Battery heater duty", heater_s / n_sec * 100, "%", "thermal")
    add("heater_Wh", "Battery heater energy (battery side)", E["heater_J"] / 3600, "Wh", "thermal")
    add("heater_Wh_day", "Battery heater energy per day", E["heater_J"] / 3600 / days, "Wh/day", "thermal")
    add("batt_cold_h", "Battery below 0 degC", batt_cold_s / 3600, "h", "thermal")
    for i, n in enumerate(NODES):
        add(f"t_{n}_min", f"{n} temperature, min", t_min[i] - 273.15, "degC", "temperatures")
        add(f"t_{n}_mean", f"{n} temperature, mean", t_sum[i] / n_sec - 273.15, "degC", "temperatures")
        add(f"t_{n}_max", f"{n} temperature, max", t_max[i] - 273.15, "degC", "temperatures")
        add(f"t_{n}_out_h", f"{n} time outside limits", t_out[i] / 3600, "h", "temperatures")
    add("passes_day", "Passes per day", len(passes) / days, "1/day", "comms")
    link_s = sum(ps["link_up_s"] for ps in passes)
    cap_kB = sum(ps["capacity_kB"] for ps in passes)
    sf7_s = sum(ps["sf7_s"] for ps in passes)
    add("link_min_day", "Link-up time per day", link_s / 60 / days, "min/day", "comms")
    add("capacity_kB_day", "Link capacity per day", cap_kB / days, "kB/day", "comms")
    add("sf7_frac", "Fraction of link-up time at SF7", (sf7_s / link_s * 100) if link_s else float("nan"), "%", "comms")
    add("margin_min", "Downlink margin in view, minimum", margin_min_view, "dB", "comms")
    add("point_err_med", "Pointing error, median (pointing modes)", float(np.median(ptv)) * 180 / math.pi if ptv.size else float("nan"), "deg", "adcs")
    add("point_err_p90", "Pointing error, 90th percentile", float(np.percentile(ptv, 90)) * 180 / math.pi if ptv.size else float("nan"), "deg", "adcs")
    add("detumble_min", "Time to detumble", detumble_met / 60 if detumble_met is not None else float("nan"), "min", "adcs")
    add("adcs_Wh", "ADCS energy (battery side)", E["adcs_J"] / 3600, "Wh", "adcs")
    add("mtq_Wh", "Magnetorquer energy (at the load)", E["mtq_J"] / 3600, "Wh", "adcs")
    add("eclipse_frac", "Eclipse fraction (1 - mean Sun fraction)", (1 - sun_sum / n_sec) * 100, "%", "orbit")
    add("umbra_frac", "Time in umbra", umbra_s / n_sec * 100, "%", "orbit")
    add("beta_mean", "Beta angle, mean", float(np.mean(beta)) * 180 / math.pi if beta else float("nan"), "deg", "orbit")
    add("beta_min", "Beta angle, min", float(np.min(beta)) * 180 / math.pi if beta else float("nan"), "deg", "orbit")
    add("beta_max", "Beta angle, max", float(np.max(beta)) * 180 / math.pi if beta else float("nan"), "deg", "orbit")
    add("orbits", "Orbits simulated", norb, "-", "orbit")

    arr = np.array(rows) if rows else np.zeros((0, len(SERIES)))
    series = {"met_s": [round(x, 1) for x in row_t]}
    for j, (col, *_rest) in enumerate(SERIES):
        series[col] = [None if not np.isfinite(x) else round(float(x), 4) for x in arr[:, j]]
    units = {col: u for col, _, _, _, u in SERIES}
    limits = {}
    if t_lo is not None:
        for i, n in enumerate(NODES):
            limits[f"t_{n}_C"] = [float(t_lo[i] - 273.15), float(t_hi[i] - 273.15)]
        if "limits.t_battery_chg_min" in p:
            limits["t_battery_chg_C"] = [p.get("limits.t_battery_chg_min") - 273.15, p.get("limits.t_battery_chg_max") - 273.15]
        limits["soc_min_pct"] = p.get("limits.soc_min") * 100
        limits["margin_min_dB"] = p.get("limits.margin_min")
    doc = {
        "version": 1, "name": name, "id": out.name,
        "created_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(t_wall0)),
        "duration_s": n_sec, "att_model": att_model, "sample_s": sample, "orbit_period_s": period,
        "epoch": str(p.get("mission.epoch")), "seed": int(p.get("mission.seed")),
        "overrides": overrides, "wall_s": time.time() - t_wall0,
        "summary": S, "passes": passes, "units": units, "limits": limits, "series": series,
    }
    out.mkdir(parents=True, exist_ok=True)
    (out / "run.json").write_text(json.dumps(doc, allow_nan=False, default=_nan_none), encoding="utf-8")
    with (out / "series.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["met_s"] + [f"{c} [{u}]" for c, _, _, _, u in SERIES])
        for i, t in enumerate(row_t):
            w.writerow([f"{t:.1f}"] + [("" if not np.isfinite(x) else f"{x:.6g}") for x in arr[i]])
    with (out / "summary.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["group", "metric", "key", "value", "unit"])
        for s in S:
            w.writerow([s["group"], s["label"], s["key"], "" if s["value"] is None else f"{s['value']:.6g}", s["unit"]])
    result_q.put({"state": "done", "wall_s": doc["wall_s"]})


def _nan_none(o):
    if isinstance(o, (np.floating, np.integer)):
        x = o.item()
        return None if isinstance(x, float) and not math.isfinite(x) else x
    raise TypeError(type(o))
