"""Hand-checkable ADCS cases. Run: ``python tests/test_adcs.py`` (prints numbers)."""
from __future__ import annotations

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from spacecoffee_sim.core.sim import Simulation  # noqa: E402
from spacecoffee_sim.modules import DEFAULT_MODULES  # noqa: E402

# Phase 3: these cases check Phase 2 physics with its defaults, so they run without
# the ops sequencer (which starts stowed and drives modes).
PHASE2 = [m for m in DEFAULT_MODULES if m.name != "ops"]
from spacecoffee_sim.physics.magfield import Igrf, dipole_ecef  # noqa: E402

RESULTS: dict[str, str] = {}
QUIET = {"att.res_dipole": [0.0, 0.0, 0.0], "att.aero": False, "att.gravity_gradient": False,
         "adcs.mode": "off",
         # batch 2b: the current loops are a residual dipole too
         "adcs.loop_a_solar": 0.0, "adcs.loop_a_batt": 0.0, "adcs.loop_a_radio": 0.0}


def test_torque_free_conserves_h_and_energy():
    sim = Simulation(module_classes=PHASE2)
    sim.start_mission(dict(QUIET, **{"att.tipoff_rate": math.radians(10)}))
    h0, e0 = sim.tm.get("att.h"), sim.tm.get("att.e_kin")
    sim.run_for(sim.module("orbit").period())
    dh = sim.tm.get("att.h") / h0 - 1
    de = sim.tm.get("att.e_kin") / e0 - 1
    RESULTS["torque-free"] = f"one orbit, 10 deg/s, full inertia: |h| rel. change {dh:.2e}, energy {de:.2e}"
    assert abs(dh) < 1e-6 and abs(de) < 1e-6


def test_field_magnitude_and_poles():
    g = Igrf(8, 2027.0)
    r = 6378137.0 + 525e3
    mags = {}
    for lat in (0, 30, 60, 85):
        la = math.radians(lat)
        b = [g.field_ecef(r * math.cos(la) * math.cos(lo), r * math.cos(la) * math.sin(lo), r * math.sin(la))
             for lo in np.radians(np.arange(0, 360, 30))]
        mags[lat] = float(np.mean([math.sqrt(sum(x * x for x in v)) for v in b])) * 1e6
    # degree-1 IGRF equals the closed-form tilted dipole
    g1 = Igrf(1, 2027.0)
    p = (3.1e6, -4.2e6, 4.9e6)
    d = max(abs(a - b) for a, b in zip(g1.field_ecef(*p), dipole_ecef(g1.dipole_vector(), *p)))
    RESULTS["field"] = ("mean |B| at 525 km: " + ", ".join(f"lat {k}: {v:.1f} uT" for k, v in mags.items())
                        + f"; IGRF n=1 vs dipole {d:.1e} T")
    assert all(18 < v < 52 for v in mags.values())
    assert mags[85] > 1.5 * mags[0]
    assert d < 1e-15


def test_bdot_detumbles_default_tipoff():
    sim = Simulation(module_classes=PHASE2)            # 5 deg/s tip-off, detumble from MET 0
    sim.start_mission({"adcs.mode": "detumble", "adcs.detumble_next": "stay"})
    rates = []
    done = None
    for _ in range(int(2 * 5700 / 60)):
        sim.run_for(60)
        rates.append(math.degrees(sim.tm.get("att.rate")))
        if done is None and sim.tm.get("adcs.detumbled"):
            done = sim.clock.met
    m10 = [float(np.mean(rates[k:k + 10])) for k in range(0, 60, 10)]
    RESULTS["b-dot"] = (f"|w| 10-min means {', '.join(f'{x:.2f}' for x in m10)} deg/s; "
                        f"detumble complete at MET {done/60:.1f} min" if done else "not complete")
    assert done is not None and done < 2 * 5700
    assert all(b <= a * 1.05 or b < 0.3 for a, b in zip(m10, m10[1:]))   # decreasing on average down to the ~2x orbit-rate floor
    assert rates[-1] < 0.5


def test_ideal_reproduces_targets():
    sim = Simulation(module_classes=PHASE2)
    sim.start_mission({"att.model": "ideal", "adcs.mode": "level_hold"})
    D = math.degrees
    out = []
    for mode, pitch in (("level_hold", 60.0), ("prograde", 90.0), ("retrograde", 90.0)):
        sim.set_param("adcs.mode", mode)
        sim.run_for(30)
        nad, vel = sim.tm.get("att.nadir_b"), sim.tm.get("att.vel_b")
        xh, cn = D(sim.tm.get("adcs.x_horizon_angle")), D(math.acos(nad[2]))
        out.append(f"{mode}: X tilt {xh:.1e} deg, Z off-nadir {cn:.3f} deg, Z.v {vel[2]:+.3f}")
        assert xh < 1e-3 and abs(cn - pitch) < 0.01
        assert (vel[2] > 0.85) if mode != "retrograde" else (vel[2] < -0.99)
    p = sim.tm.get("adcs.p_demand")
    RESULTS["ideal"] = "; ".join(out) + f"; ADCS power {p*1e3:.1f} mW"
    assert abs(p - 0.005) < 1e-9


def test_manual_and_modes():
    sim = Simulation(module_classes=PHASE2)
    sim.start_mission({"adcs.mode": "manual", "adcs.manual_x": "positive", "adcs.manual_z": "negative",
                       "adcs.manual_drive": 0.5})
    sim.run_for(2)
    m = sim.tm.get("adcs.mtq_dipole")
    ta, tc = sim.tm.get("adcs.tau_ach"), np.array([1.0, 0.0, -1.0])
    # largest axis at the drive level; achieved torque has a positive component along +X -Z
    assert abs(np.max(np.abs(m)) - 0.025) < 1e-12 and ta @ tc > 0
    sim.set_param("adcs.mode", "level_hold")
    sim.run_for(2)
    assert sim.tm.get("adcs.mode") == 2.0
    RESULTS["manual"] = f"manual torque +X/-Z at 50 %: dipole {np.round(m, 4)} A*m^2, achieved torque {np.round(ta * 1e6, 3)} uN*m"


def test_determinism_with_seed():
    a, b = Simulation(module_classes=PHASE2), Simulation(module_classes=PHASE2)
    a.run_ticks(6000)
    b.run_ticks(2500); b.run_ticks(3500)
    assert np.array_equal(a.tm.v, b.tm.v)
    c = Simulation(module_classes=PHASE2)
    c.start_mission({"mission.seed": 2})
    c.run_ticks(6000)
    assert not np.array_equal(a.tm.get("att.q_bi"), c.tm.get("att.q_bi"))
    RESULTS["determinism"] = "identical after 6000 ticks (chunked), different with another seed"


def _est_run(over, max_s=3 * 3600, need=600):
    """Run with the estimator until ``need`` sun-aided seconds; returns (errors while sun-aided, sim)."""
    sim = Simulation(module_classes=PHASE2)
    sim.start_mission(dict({"adcs.estimator": "estimator", "sc.deployed": True, "att.model": "dynamic",
                            "adcs.mode": "detumble", "adcs.detumble_next": "stay",
                            "att.tipoff_rate": math.radians(1.0)}, **over))
    tm = sim.tm
    sun = tm._ch["adcs.est_status"].enum.index("sun-aided")
    errs = []
    sim.run_ticks(2)                    # phase 12-13: mag + Sun from the first step (5 Hz), so read the error after one ADCS step
    first = tm.get("adcs.est_err")
    while len(errs) < need and sim.clock.met < max_s:
        sim.run_ticks(10)
        if round(tm.get("adcs.est_status")) == sun:
            errs.append(tm.get("adcs.est_err"))
    return first, errs, sim


def test_estimator_converges_from_wrong_attitude():
    """phase 11 D: from a 40 deg wrong start (no TRIAD), the MEKF converges once the Sun is visible."""
    first, errs, sim = _est_run({"adcs.est_triad_init": False, "adcs.est_init_err": math.radians(40)})
    assert len(errs) == 600
    final = float(np.median(errs[-100:]))
    berr = sim.tm.get("adcs.bias_err")
    RESULTS["estimator"] = (f"start error {math.degrees(first):.1f} deg -> {math.degrees(final):.2f} deg after "
                            f"600 s sun-aided; gyro bias error {math.degrees(berr):.4f} deg/s "
                            f"(true bias {math.degrees(np.linalg.norm(sim.module('adcs').bias)):.4f})")
    assert math.degrees(first) > 25 and math.degrees(final) < 2.0   # phase 12: one step of mag + Sun already pulls 40 -> ~31 deg
    assert berr < np.linalg.norm(sim.module("adcs").bias)          # the bias estimate is closer than zero
    # with TRIAD start, even a 120 deg wrong guess is replaced at the first sun fix
    first2, errs2, _ = _est_run({"adcs.est_init_err": math.radians(120)}, need=60)
    assert math.degrees(first2) > 50 and math.degrees(max(errs2)) < 5.0   # phase 12: mag updates already act before the fix


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print(f"PASS {name}")
    for k, v in RESULTS.items():
        print(f"  {k:12s} {v}")
