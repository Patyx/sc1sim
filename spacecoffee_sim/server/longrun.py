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
    # phase 12
    ("curtailed_mW", "eps.p_curtailed", 0, 1e3, "mW"),
    ("est_err_deg", "adcs.est_err", 0, 180 / math.pi, "deg"),
    ("beta_deg", "env.beta", 0, 180 / math.pi, "deg"),
]
POINTING_MODES = ("level_hold", "prograde", "retrograde", "field_point", "cartwheel", "sun_spin", "auto")   # phase 6 ADCS mode set (+ phase 25)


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
        "env.sun_fraction", "env.beta", "env.eclipse",
        # phase 12
        "eps.p_curtailed", "comms.pol_loss", "comms.faraday_deg", "comms.dl.branch", "comms.pk_sent", "comms.pk_lost",
        "comms.pk_retried", "adcs.est_err", "adcs.est_status", "adcs.auto_task", "att.nadir_b",
        "ops.vat_state", "ops.vat_impulse", "eps.load_vat.p_batt", "ops.deployed", "ops.mode",
        "adcs.roll_flips", "adcs.est_resets", "eps.batt_cycles", "eps.batt_capacity", "eps.batt_cold_lock", "eps.batt_r")}
    br_enum = _ch(sim, "comms.dl.branch").enum or []
    st_enum = _ch(sim, "adcs.est_status").enum or []
    st_sun = st_enum.index("sun-aided") if "sun-aided" in st_enum else -1
    st_init = st_enum.index("init") if "init" in st_enum else -1
    est_on = p.get("adcs.estimator") == "estimator"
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
    yz: list[float] = []
    vat_s = vat_J = 0.0
    # batch 2b: per-orbit error integrals, filter flips, release time, 30 s trace
    pt_int: dict[int, float] = {}      # orbit -> integral of pointing error over pointing time [rad s]
    est_int: dict[int, float] = {}     # orbit -> integral of the knowledge error [rad s]
    flips, flip_on = 0, False
    release_met = None
    lock_max = r_max = 0.0
    cyc0 = None
    TR = 30
    trace = {"t_min": [], "point_deg": [], "est_deg": [], "sun": [], "task": [], "mode": []}
    tr_acc = [0.0, 0, 0.0, 0, 0.0]     # point sum, point n, est sum, est n, sun sum
    orbit_rows: dict[int, list[float]] = {}   # k -> [neg_s, net_J, soc_min, soc_max, curtailed_J]
    # phase 12: link and estimator bookkeeping
    L = dict(view_s=0.0, pol_sum=0.0, far_sum=0.0, far_max=0.0, up_s=0.0)
    br_s = [0.0] * max(1, len(br_enum))
    est_sun: list[float] = []
    est_ecl: list[float] = []
    sun_aided_s = 0.0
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
        orow = orbit_rows.setdefault(k, [0.0, 0.0, soc, soc, 0.0])
        if gen - cons < 0:
            orow[0] += 1.0
        orow[1] += gen - cons
        orow[4] += v[o["eps.p_curtailed"]]
        if v[o["ops.vat_state"]] == 1:          # batch 2b: thruster charging / firing
            vat_s += 1.0
        vat_J += v[o["eps.load_vat.p_batt"]]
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
        if sec % 10 == 0 and int(round(v[o["adcs.est_status"]])) != st_init:   # phase 12: knowledge error after the first fix
            (est_sun if sf > 0.5 else est_ecl).append(v[o["adcs.est_err"]])
        if int(round(v[o["adcs.est_status"]])) == st_sun:
            sun_aided_s += 1
        if v[o["env.eclipse"]] > 1.5:
            umbra_s += 1
        if sec % 600 == 0:
            beta.append(v[o["env.beta"]])
        if detumble_met is None and v[o["adcs.detumbled"]] > 0.5:
            detumble_met = met
        if int(round(v[o["adcs.mode"]])) in point_codes:
            pt[sec] = v[o["adcs.point_err"]]
            pt_int[k] = pt_int.get(k, 0.0) + v[o["adcs.point_err"]]
            tr_acc[0] += v[o["adcs.point_err"]]; tr_acc[1] += 1
        est_ok = int(round(v[o["adcs.est_status"]])) != st_init
        if est_ok:
            ee = v[o["adcs.est_err"]]
            est_int[k] = est_int.get(k, 0.0) + ee
            tr_acc[2] += ee; tr_acc[3] += 1
            if ee > math.pi / 2 and not flip_on:     # a flip: the estimate more than 90 deg off
                flips += 1
            flip_on = ee > math.pi / 2 if not flip_on else ee > math.pi / 4
        tr_acc[4] += sf
        if (sec + 1) % TR == 0:
            trace["t_min"].append(round((met - TR / 2) / 60.0, 2))
            trace["point_deg"].append(round(math.degrees(tr_acc[0] / tr_acc[1]), 1) if tr_acc[1] else None)
            trace["est_deg"].append(round(math.degrees(tr_acc[2] / tr_acc[3]), 1) if tr_acc[3] else None)
            trace["sun"].append(round(tr_acc[4] / TR, 2))
            trace["task"].append(int(round(v[o["adcs.auto_task"]])))
            trace["mode"].append(int(round(v[o["adcs.mode"]])))
            tr_acc[:] = [0.0, 0, 0.0, 0, 0.0]
        if sec % 10 == 0:
            lock_max = max(lock_max, v[o["eps.batt_cold_lock"]]); r_max = max(r_max, v[o["eps.batt_r"]])
            if cyc0 is None:
                cyc0 = v[o["eps.batt_cycles"]]
        if release_met is None and min(v[o["ops.deployed"]:o["ops.deployed"] + 3]) > 0.5:
            release_met = met
        if v[o["adcs.auto_task"]] == 3:      # batch 2: wings (+Y) vs zenith while thrusting
            yz.append(math.degrees(math.acos(max(-1.0, min(1.0, -v[o["att.nadir_b"] + 1])))))
        # passes
        view = v[o["gs.in_view"]] > 0.5
        up = v[o["comms.link_up"]] > 0.5
        m = v[o["comms.margin"]]
        if view and not was_view:
            cur = {"aos_met": met, "duration_s": 0.0, "max_el_deg": -90.0, "link_up_s": 0.0, "capacity_kB": 0.0,
                   "min_margin_dB": math.inf, "max_margin_dB": -math.inf, "sf7_s": 0.0}
        if view:                                       # phase 12: polarization / Faraday / branch in view
            L["view_s"] += 1
            L["pol_sum"] += v[o["comms.pol_loss"]]
            fd = abs(math.degrees(v[o["comms.faraday_deg"]]))   # channel is SI (rad)
            L["far_sum"] += fd
            L["far_max"] = max(L["far_max"], fd)
            if up:
                L["up_s"] += 1
                bi = int(round(v[o["comms.dl.branch"]]))
                if 0 <= bi < len(br_s):
                    br_s[bi] += 1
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
    late_orbits = [r for kk, r in orbit_rows.items() if (kk + 1) * period <= n_sec and kk * period >= 86400.0]   # batch 2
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
    add("avail_avg", "Available power: generation + curtailed (what the cells could deliver), average",
        (E["gen"] + sum(r[4] for r in orbit_rows.values())) / n_sec * 1e3, "mW", "power")
    add("net_avg", "Net (generation - consumption), average", (E["gen"] - E["cons"]) / n_sec * 1e3, "mW", "power")
    add("batt_net_avg", "Battery terminal power, average", E["net"] / n_sec * 1e3, "mW", "power")
    add("soc_min", "State of charge, minimum", soc_min * 100, "%", "power")
    add("dod_max", "Depth of discharge, maximum (100 - min SOC)", (1 - soc_min) * 100, "%", "power")
    add("soc_swing_max", "SOC swing within one orbit, maximum",
        max((r[3] - r[2] for r in full_orbits), default=float("nan")) * 100, "%", "power")
    add("soc_swing_after_day1", "SOC swing within one orbit, maximum after the first day (skips release and detumble)",
        max((r[3] - r[2] for r in late_orbits), default=float("nan")) * 100, "%", "power")
    add("neg_min_per_orbit", "Time with negative net power, per orbit",
        (np.mean([r[0] for r in full_orbits]) / 60.0) if full_orbits else float("nan"), "min", "power")
    add("neg_orbits", "Orbits with negative net energy (below -0.01 Wh, battery never full in that orbit)",
        sum(1 for r in full_orbits if r[1] < -36.0 and r[4] <= 0.0), "-", "power")
    # phase 12: power margin per orbit (full orbits only)
    add("surplus_Wh_orbit", "Excess energy per orbit: harvested - consumed, mean",
        np.mean([r[1] for r in full_orbits]) / 3600 if full_orbits else float("nan"), "Wh", "power")
    add("surplus_Wh_orbit_min", "Excess energy per orbit: harvested - consumed, worst orbit",
        min((r[1] for r in full_orbits), default=float("nan")) / 3600, "Wh", "power")
    add("curtailed_Wh_orbit", "Curtailed (battery full) energy per orbit, at the cells, mean",
        np.mean([r[4] for r in full_orbits]) / 3600 if full_orbits else float("nan"), "Wh", "power")
    add("curtailed_Wh_orbit_max", "Curtailed energy per orbit, at the cells, most",
        max((r[4] for r in full_orbits), default=float("nan")) / 3600, "Wh", "power")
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
    # phase 12: link quality (phase 11 radio model)
    pk_s, pk_l, pk_r = v[o["comms.pk_sent"]], v[o["comms.pk_lost"]], v[o["comms.pk_retried"]]
    add("pk_sent", "Packets sent", pk_s, "-", "comms")
    add("pk_lost", "Packets lost", pk_l, "-", "comms")
    add("pk_retried", "Packets re-sent", pk_r, "-", "comms")
    add("per", "Packet error rate (lost / sent)", pk_l / pk_s * 100 if pk_s else float("nan"), "%", "comms")
    add("pol_loss_mean", "Polarization loss in view, mean", L["pol_sum"] / L["view_s"] if L["view_s"] else float("nan"), "dB", "comms")
    add("faraday_mean", "Faraday rotation in view, mean |angle|", L["far_sum"] / L["view_s"] if L["view_s"] else float("nan"), "deg", "comms")
    add("faraday_max", "Faraday rotation in view, max |angle|", L["far_max"] if L["view_s"] else float("nan"), "deg", "comms")
    for i, b in enumerate(br_enum):
        if br_s[i] > 0 or b in ("H", "V"):
            add(f"branch_{b}", f"Receive branch {b}, share of link-up time",
                br_s[i] / L["up_s"] * 100 if L["up_s"] else float("nan"), "%", "comms")
    # phase 12: attitude knowledge
    lbl = "estimator" if est_on else "truth_noise"
    add("est_err_sun_med", f"Attitude knowledge error in sunlight, median ({lbl})",
        np.degrees(np.median(est_sun)) if est_sun else float("nan"), "deg", "adcs")
    add("est_err_ecl_med", f"Attitude knowledge error in eclipse, median ({lbl})",
        np.degrees(np.median(est_ecl)) if est_ecl else float("nan"), "deg", "adcs")
    allk = est_sun + est_ecl
    add("est_err_p90", "Attitude knowledge error, 90th percentile (after the first fix)", np.degrees(np.percentile(allk, 90)) if allk else float("nan"), "deg", "adcs")
    add("est_err_max", "Attitude knowledge error, max (after the first fix)", np.degrees(np.max(allk)) if allk else float("nan"), "deg", "adcs")
    add("sun_aided", "Estimator sun-aided time", sun_aided_s / n_sec * 100 if est_on else float("nan"), "%", "adcs")
    add("point_err_med", "Pointing error, median (pointing modes)", float(np.median(ptv)) * 180 / math.pi if ptv.size else float("nan"), "deg", "adcs")
    add("vat_impulse_day", "Thruster impulse per day", v[o["ops.vat_impulse"]] / days * 1e3, "mN*s", "vat")
    add("vat_fire_h_day", "Thruster charging / firing time per day", vat_s / 3600.0 / days, "h", "vat")
    add("vat_Wh_day", "Thruster battery-side energy per day", vat_J / 3600.0 / days, "Wh", "vat")
    add("thrust_y_zenith_med", "Wing side +Y from zenith while thrusting (auto thrust task), median",
        float(np.median(yz)) if yz else float("nan"), "deg", "adcs")
    add("thrust_wings_up_frac", "Share of thrust-task time with +Y within 60 deg of zenith",
        (sum(1 for x in yz if x < 60.0) / len(yz) * 100) if yz else float("nan"), "%", "adcs")
    add("point_err_p90", "Pointing error, 90th percentile", float(np.percentile(ptv, 90)) * 180 / math.pi if ptv.size else float("nan"), "deg", "adcs")
    # phase 36: time within 15 deg and losses of the target beyond 45 deg (pointing modes)
    D45, D15 = math.radians(45), math.radians(15)
    add("point_lt15_frac", "Pointing within 15 deg, share of pointing time", float(np.mean(ptv < D15)) * 100 if ptv.size else float("nan"), "%", "adcs")
    add("point_gt45_frac", "Pointing off by more than 45 deg, share of pointing time", float(np.mean(ptv > D45)) * 100 if ptv.size else float("nan"), "%", "adcs")
    fin = np.isfinite(pt)
    up = fin[1:] & fin[:-1] & (pt[1:] > D45) & (pt[:-1] <= D45)
    add("point_losses_day", "Losses of the target (> 45 deg), per day", float(up.sum()) / days if ptv.size else float("nan"), "1/day", "adcs")
    add("detumble_min", "Time to detumble, from ejection", detumble_met / 60 if detumble_met is not None else float("nan"), "min", "adcs")
    add("detumble_after_release_min", "Time to detumble, from the release (0 if already detumbled; from ejection if never released)",
        (max(0.0, detumble_met - (release_met or 0.0)) / 60) if detumble_met is not None else float("nan"), "min", "adcs")
    add("release_min", "Release (antenna and wings) after ejection", release_met / 60 if release_met is not None else float("nan"), "min", "ops")
    # batch 2b: errors integrated over each full orbit (pointing: over pointing time only)
    fo = [kk for kk in range(int(n_sec // period))]
    add("point_err_int_orbit", "Pointing error integrated over an orbit, mean of full orbits",
        float(np.mean([pt_int.get(kk, 0.0) for kk in fo])) * 180 / math.pi / 60 if fo and pt_int else float("nan"), "deg*min", "adcs")
    add("point_err_int_orbit_max", "Pointing error integrated over an orbit, worst full orbit",
        max((pt_int.get(kk, 0.0) for kk in fo), default=float("nan")) * 180 / math.pi / 60 if pt_int else float("nan"), "deg*min", "adcs")
    add("est_err_int_orbit", "Knowledge error integrated over an orbit, mean of full orbits",
        float(np.mean([est_int.get(kk, 0.0) for kk in fo])) * 180 / math.pi / 60 if fo and est_int else float("nan"), "deg*min", "adcs")
    add("est_resets", "Estimator flip corrections (flip check)", v[o["adcs.est_resets"]], "-", "adcs")
    add("roll_flips", "Roll flips completed in auto thrusting", v[o["adcs.roll_flips"]], "-", "adcs")
    add("batt_cycles_day", "Battery equivalent full cycles per day", (v[o["eps.batt_cycles"]] - (cyc0 or 0.0)) / days, "1/day", "power")
    add("batt_capacity_end", "Battery capacity at the end (after cycle fade)", v[o["eps.batt_capacity"]] / 3600, "Wh", "power")
    add("batt_cold_lock_max", "Battery charge locked by cold, most", lock_max * 100, "%", "power")
    add("batt_r_max", "Battery internal resistance, highest", r_max * 1e3, "mOhm", "power")
    add("est_flips", "Filter flips: times the estimate went more than 90 deg wrong", flips, "-", "adcs")
    add("est_flips_day", "Filter flips per day", flips / days, "1/day", "adcs")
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
        "trace": trace, "trace_modes": mode_enum, "trace_tasks": _ch(sim, "adcs.auto_task").enum or [],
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
