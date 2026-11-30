"""ADCS test bench worker (phase 9).

Runs short headless ADCS trials so the user can tune the controller himself:
one trial = one start condition (mode, controller, tip-off rate) run for a set
duration on 1..N seeds (the seed sets the random initial attitude, the tip-off
direction and sensor noise). The current live parameter set applies, so the
user tunes on the PARAMS page and re-runs here.

Writes ``runs/adcs/<id>/run.json`` (meta, per-seed and median summary, series
per seed) and ``summary.csv``. Spawn target: must not import the web stack.
No physics here, only bookkeeping on recorded channels.
"""
from __future__ import annotations

import csv
import json
import math
import time
import traceback
from pathlib import Path

import numpy as np

DEG = 180.0 / math.pi
# (column, channel, component or None for vector magnitude / max-abs, scale, unit)
SERIES = [
    ("rate", "att.rate", 0, DEG, "deg/s"),
    ("rate_along_b", "adcs.rate_along_b", 0, DEG, "deg/s"),
    ("att_err", "adcs.att_err", 0, DEG, "deg"),
    ("pitch_err", "adcs.pitch_err", 0, DEG, "deg"),
    ("x_level", "adcs.x_horizon_angle", 0, DEG, "deg"),
    ("cam_off_nadir", "adcs.cam_off_nadir", 0, DEG, "deg"),
    ("err_field", "adcs.err_field_angle", 0, DEG, "deg"),
    ("ctrl_frac", "adcs.ctrl_frac", 0, 100.0, "%"),
    ("dipole", "adcs.mtq_dipole", "maxabs", None, "%"),
    ("adcs_mW", "adcs.p_demand", 0, 1e3, "mW"),
    ("stage", "adcs.stage", 0, 1.0, "-"),
]
SETUPS = ("detumble", "detumble_then_hold", "level_hold", "prograde", "retrograde")


def run_bench(cfg_dir, cfg: dict, out_dir: str, name: str, progress, cancel, result_q) -> None:
    try:
        _run(cfg_dir, cfg, Path(out_dir), name, progress, cancel, result_q)
    except Exception as e:
        result_q.put({"state": "error", "error": f"{e}\n{traceback.format_exc()}"})


def trial(cfg_dir, cfg: dict, seed: int, progress=None, cancel=None, frac0=0.0, frac1=1.0):
    """One seed. Returns (series dict, metric dict, stage names, sample_s) or None if cancelled."""
    from ..core.sim import Simulation
    from ..modules import DEFAULT_MODULES

    mods = [m for m in DEFAULT_MODULES if m.name != "ops"]      # no sequencer: the bench sets the mode
    sim = Simulation(cfg_dir, module_classes=mods)
    setup = cfg["setup"]
    ov = dict(cfg.get("overrides", {}))
    ov.update({"mission.seed": int(seed), "att.model": "dynamic", "sc.deployed": True,
               "att.tipoff_rate": math.radians(float(cfg["tipoff_deg_s"]))})
    if cfg.get("controller") in ("cone", "classic", "field_aware"):
        ov["adcs.controller"] = cfg["controller"]
    if setup.startswith("detumble"):
        ov["adcs.mode"] = "detumble"
        ov["adcs.detumble_next"] = "level_hold" if setup == "detumble_then_hold" else "stay"
    else:
        ov["adcs.mode"] = setup
    sim.start_mission(ov)
    p, tm = sim.params, sim.tm
    v = tm.v
    tps = int(round(1.0 / sim.clock.dt))
    n_sec = int(round(float(cfg["duration_s"])))
    sample = max(1, int(math.ceil(n_sec / 3000.0)))
    m_max = float(p.get("adcs.mtq_dipole"))
    off = {c: tm._ch[c].offset for _, c, *_ in SERIES}
    o_inband = {c: tm._ch[c].offset for c in ("adcs.x_horizon_angle", "adcs.pitch_err", "adcs.att_err",
                                              "adcs.in_deadzone", "adcs.mode", "adcs.detumbled",
                                              "adcs.p_demand", "att.rate", "adcs.mtq_dipole",
                                              "adcs.est_err", "adcs.est_status", "env.sun_fraction")}   # phase 11 D
    st_names = list(tm._ch["adcs.est_status"].enum or [])
    st_init, st_sun = st_names.index("init"), st_names.index("sun-aided")
    est_sun: list[float] = []
    est_ecl: list[float] = []
    n_sun_aided = n_est = 0
    hold_modes = {i for i, mname in enumerate(tm._ch["adcs.mode"].enum or []) if mname in ("level_hold", "prograde", "retrograde")}
    stage_names = list(tm._ch["adcs.stage"].enum or [])
    cone = float(p.get("adcs.capture_cone"))
    rate_ok = math.radians(float(cfg.get("rate_ok_deg_s", 0.5)))
    band_x = math.radians(float(cfg.get("band_x_deg", 30)))
    band_p = math.radians(float(cfg.get("band_pitch_deg", 20)))
    p_sens = float(p.get("adcs.p_sensors"))

    cols = {c: [] for c, *_ in SERIES}
    ts: list[float] = []
    t_rate_ok = t_detumbled = t_capture = None
    n_hold = n_band = n_dz = 0
    errs: list[float] = []
    rates_late: list[float] = []
    e_mtq = e_adcs = 0.0
    peak_m = 0.0
    for sec in range(n_sec):
        sim.run_ticks(tps)
        t = sec + 1.0
        rate = v[o_inband["att.rate"]]
        if t_rate_ok is None and rate < rate_ok:
            t_rate_ok = t
        if t_detumbled is None and v[o_inband["adcs.detumbled"]] > 0.5:
            t_detumbled = t
        mode = int(round(v[o_inband["adcs.mode"]]))
        k = o_inband["adcs.mtq_dipole"]
        mm = max(abs(v[k]), abs(v[k + 1]), abs(v[k + 2]))
        peak_m = max(peak_m, mm)
        pd = v[o_inband["adcs.p_demand"]]
        e_adcs += pd
        e_mtq += max(0.0, pd - p_sens)
        if mode in hold_modes:
            ae = v[o_inband["adcs.att_err"]]
            if t_capture is None and ae < cone:
                t_capture = t
            if t_capture is not None:
                n_hold += 1
                errs.append(ae)
                if v[o_inband["adcs.x_horizon_angle"]] < band_x and abs(v[o_inband["adcs.pitch_err"]]) < band_p:
                    n_band += 1
                if v[o_inband["adcs.in_deadzone"]] > 0.5:
                    n_dz += 1
        st = int(round(v[o_inband["adcs.est_status"]]))           # phase 11 D: knowledge error once fixed
        if st != st_init:
            n_est += 1
            n_sun_aided += st == st_sun
            fr = v[o_inband["env.sun_fraction"]]
            if fr > 0.99:
                est_sun.append(v[o_inband["adcs.est_err"]])
            elif fr < 0.01:
                est_ecl.append(v[o_inband["adcs.est_err"]])
        if sec >= n_sec // 2:
            rates_late.append(rate)
        if sec % sample == 0:
            ts.append(t)
            for col, ch, comp, sc, _u in SERIES:
                o = off[ch]
                if comp == "maxabs":
                    cols[col].append(round(max(abs(v[o]), abs(v[o + 1]), abs(v[o + 2])) / m_max * 100.0, 3) if m_max > 0 else 0.0)
                else:
                    cols[col].append(round(float(v[o + comp]) * sc, 4))
        if progress is not None and sec % 200 == 0:
            progress.value = frac0 + (frac1 - frac0) * sec / n_sec
            if cancel is not None and cancel.is_set():
                return None
    ea = np.array(errs) * DEG if errs else np.array([])
    rl = np.array(rates_late) * DEG if rates_late else np.array([])
    met = {
        "t_rate_ok": None if t_rate_ok is None else t_rate_ok / 60.0,
        "t_detumbled": None if t_detumbled is None else t_detumbled / 60.0,
        "t_capture": None if t_capture is None else t_capture / 60.0,
        "in_band": n_band / n_hold * 100.0 if n_hold else None,
        "err_med": float(np.median(ea)) if ea.size else None,
        "err_p90": float(np.percentile(ea, 90)) if ea.size else None,
        "deadzone": n_dz / n_hold * 100.0 if n_hold else None,
        "rate_late_med": float(np.median(rl)) if rl.size else None,
        "peak_dipole": peak_m / m_max * 100.0 if m_max > 0 else None,
        "adcs_mW": e_adcs / n_sec * 1e3,
        "mtq_Wh": e_mtq / 3600.0,
        # phase 11 D: attitude knowledge (adcs.estimator); truth_noise gives the knowledge-noise error
        "est_sun_med": float(np.median(est_sun)) * DEG if est_sun else None,
        "est_ecl_med": float(np.median(est_ecl)) * DEG if est_ecl else None,
        "est_ecl_max": float(np.max(est_ecl)) * DEG if est_ecl else None,
        "sun_aided": n_sun_aided / n_est * 100.0 if n_est else None,
    }
    series = {"t_s": ts, **cols}
    return series, met, stage_names, sample


METRICS = [  # key, label, unit
    ("t_rate_ok", "Time until body rate first below the 'rate OK' threshold", "min"),
    ("t_detumbled", "Time until detumble declared complete", "min"),
    ("t_capture", "Time until attitude error first inside the capture cone", "min"),
    ("in_band", "After capture: time with antenna level AND pitch within the bands", "%"),
    ("err_med", "After capture: attitude error, median", "deg"),
    ("err_p90", "After capture: attitude error, 90th percentile", "deg"),
    ("deadzone", "After capture: time with the needed rotation inside the deadzone", "%"),
    ("rate_late_med", "Second half: body rate, median", "deg/s"),
    ("peak_dipole", "Peak commanded dipole (of mtq_dipole)", "%"),
    ("adcs_mW", "ADCS power, average (at the load)", "mW"),
    ("mtq_Wh", "Magnetorquer energy (at the load)", "Wh"),
    ("est_sun_med", "Attitude knowledge error in sunlight, median (after the first fix)", "deg"),
    ("est_ecl_med", "Attitude knowledge error in eclipse, median", "deg"),
    ("est_ecl_max", "Attitude knowledge error in eclipse, max", "deg"),
    ("sun_aided", "Estimator: time sun-aided (field + Sun), after the first fix", "%"),
]


def _run(cfg_dir, cfg, out: Path, name, progress, cancel, result_q):
    t_wall0 = time.time()
    seeds = [int(s) for s in cfg["seeds"]]
    per_seed, series = [], []
    stage_names, sample = [], 1
    for i, s in enumerate(seeds):
        r = trial(cfg_dir, cfg, s, progress, cancel, i / len(seeds), (i + 1) / len(seeds))
        if r is None:
            result_q.put({"state": "cancelled"})
            return
        ser, met, stage_names, sample = r
        per_seed.append({"seed": s, **met})
        series.append({"seed": s, **ser})
    progress.value = 1.0
    summary = []
    for key, label, unit in METRICS:
        vals = [r[key] for r in per_seed]
        ok = [x for x in vals if x is not None]
        summary.append({"key": key, "label": label, "unit": unit,
                        "median": float(np.median(ok)) if ok else None,
                        "n_missing": len(vals) - len(ok),
                        "per_seed": vals, "group": "adcs"})
    doc = {
        "version": 1, "kind": "adcs", "name": name, "id": out.name,
        "created_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(t_wall0)),
        "setup": cfg["setup"], "controller": cfg.get("controller"), "tipoff_deg_s": cfg["tipoff_deg_s"],
        "duration_s": float(cfg["duration_s"]), "seeds": seeds, "sample_s": sample,
        "bands": {"x_deg": cfg.get("band_x_deg", 30), "pitch_deg": cfg.get("band_pitch_deg", 20),
                  "rate_ok_deg_s": cfg.get("rate_ok_deg_s", 0.5)},
        "overrides": cfg.get("overrides", {}), "wall_s": time.time() - t_wall0,
        "units": {c: u for c, _, _, _, u in SERIES}, "stage_names": stage_names,
        "summary": summary, "series": series,
    }
    out.mkdir(parents=True, exist_ok=True)
    (out / "run.json").write_text(json.dumps(doc, allow_nan=False, default=_nan_none), encoding="utf-8")
    with (out / "summary.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["metric", "key", "unit", "median"] + [f"seed {s}" for s in seeds])
        for m in summary:
            w.writerow([m["label"], m["key"], m["unit"], _f(m["median"])] + [_f(x) for x in m["per_seed"]])
    result_q.put({"state": "done", "wall_s": doc["wall_s"]})


def _f(x):
    return "" if x is None else f"{x:.6g}"


def _nan_none(o):
    if isinstance(o, (np.floating, np.integer)):
        x = o.item()
        return None if isinstance(x, float) and not math.isfinite(x) else x
    raise TypeError(type(o))
