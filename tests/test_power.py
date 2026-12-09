"""Hand-checkable cases for illumination, EPS and thermal. Run:
``python tests/test_power.py`` (prints the numbers) or ``python -m pytest -q tests``."""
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
from spacecoffee_sim.physics.illumination import SURFACES, IllumTable  # noqa: E402
from spacecoffee_sim.physics.thermal_net import NODES, SIGMA, ThermalNetwork  # noqa: E402
from spacecoffee_sim.modules.illum import geometry_from_params  # noqa: E402

RESULTS: dict[str, str] = {}
S = {n: i for i, n in enumerate(SURFACES)}


def _unit(*a):
    a = np.array(a, float)
    return a / np.linalg.norm(a)


def _geom():
    sim = Simulation(module_classes=PHASE2)
    return sim, geometry_from_params(sim.params.get)


def test_face_normal_to_sun_gives_flux_area_eff_mppt():
    # +Y held at the Sun (ideal model, detumble = hold still), no albedo, no temperature coefficient
    from spacecoffee_sim.physics.attmath import dcm_to_q, triad
    sim = Simulation(module_classes=PHASE2)
    sim.start_mission({"att.model": "ideal", "adcs.mode": "detumble", "thermal.albedo": 0.0,
                       "eps.cell_eff_tcoef": 0.0, "eps.mppt_tcoef": 0.0, "battery.soc_init": 0.5})
    r = sim.tm.get("orbit.r_eci")
    sim.module("attitude").q = dcm_to_q(triad((0.0, 1.0, 0.0), (0.0, 0.0, 1.0),
                                              tuple(sim.tm.get("env.sun_eci")), tuple(-r / np.linalg.norm(r))))
    sim.run_for(10.0)
    tm = sim.tm
    assert tm.get("env.sun_fraction") == 1.0
    il = tm.get("illum.yp")
    expect = tm.get("env.solar_flux") * 2000e-6 * 0.25 * 0.9
    got = tm.get("eps.mppt_yp.p_out")
    RESULTS["normal"] = (f"Y+ to Sun: illum {il:.4f}, MPPT Y+ {got*1e3:.1f} mW vs flux*A*eff*0.9 "
                         f"{expect*1e3:.1f} mW")
    assert il > 0.999
    assert abs(got / expect - 1) < 1e-3


def test_body_shadowed_surface_is_zero():
    # Sun from the left and below the wing: wing X+ outer side faces it (cos 0.32) but the body blocks it
    sim, g = _geom()
    s = _unit(-1, -0.5, 0)
    cos = float(g.normal[S["wing_xp_outer"]] @ s)
    direct = g.illum_direct(s, 20)[S["wing_xp_outer"]]
    lut = sim.module("illum").table.lookup(*s)[S["wing_xp_outer"]]
    # and a face turned away gets nothing
    RESULTS["shadow"] = f"wing X+ outer: cos {cos:.3f}, direct {direct:.3f}, table {lut:.3f}"
    assert cos > 0.3 and direct == 0.0 and lut < 1e-9
    assert g.illum_direct(s, 20)[S["xp"]] == 0.0


def test_lookup_matches_direct_and_analytic_wing_shadow():
    sim, g = _geom()
    tab: IllumTable = sim.module("illum").table
    n = int(sim.params.get("thermal.illum_samples"))
    dirs = [_unit(1, 0.5, 0), _unit(0.3, 0.8, 0.5), _unit(-0.6, 0.2, -0.77), _unit(0.1, -0.9, 0.4),
            _unit(-0.7, 0.6, 0.2)]
    err = max(float(np.abs(tab.lookup(*d) - g.illum_direct(d, n)).max()) for d in dirs)
    # analytic: Sun in the XY plane at (1, 0.5, 0); X+ wing (45 mm span at 135 deg, 50 mm hinge)
    # shadows a strip of Y+ of length span*sin45*(sx-sy)/sy over |z| < 25 mm of the face (body_size)
    s = dirs[0]
    hx = sim.params.get("sc.body_size")[0] / 2
    strip = min(2 * hx, 0.045 * math.sin(math.radians(45)) * (s[0] - s[1]) / s[1])
    analytic = s[1] * (1 - strip / (2 * hx) * (0.050 / (2 * hx)))
    fine = g.illum_direct(s, 110)[S["yp"]]
    lut = tab.lookup(*s)[S["yp"]]
    RESULTS["lookup"] = (f"max |table - direct| over 5 directions {err:.4f}; Y+ under wing shadow: "
                         f"analytic {analytic:.4f}, direct(110x110) {fine:.4f}, table {lut:.4f}")
    assert err < 0.04
    assert abs(fine - analytic) < 0.005
    assert abs(lut - analytic) < 0.04


def _run_orbit_bookkeeping(overrides):
    sim = Simulation(module_classes=PHASE2)
    sim.start_mission(overrides)
    tm = sim.tm
    T = sim.module("orbit").period()
    E0 = tm.get("eps.e_batt")
    est0 = tm.get("thermal.e_stored")
    ins = outs = 0.0
    th_in = th_out = 0.0
    heat_expect = 0.0
    sat = False
    for k in range(int(T)):
        p_rf_used = tm.get("comms.p_rf")      # comms (order 70) runs after eps: eps uses this value
        sim.run_ticks(10)                     # one eps step (1 s)
        g = tm.get
        ins += g("eps.p_solar")
        outs += g("eps.p_delivered") + g("eps.p_conv_loss") + g("eps.p_batt_loss")
        qabs = sum(g(f"eps.panel_{s}.q_abs") for s in SURFACES)
        heat_expect += (qabs - g("eps.p_solar") + g("eps.p_delivered") - min(p_rf_used, g("eps.load_comms.p_batt"))
                        + g("eps.p_conv_loss") + g("eps.p_batt_loss"))
        sat |= g("eps.p_curtailed") > 1e-6
        if (k + 1) % 5 == 0:                  # thermal step (5 s)
            th_in += g("thermal.q_in") * 5
            th_out += g("thermal.q_rad") * 5
    dE = tm.get("eps.e_batt") - E0
    cum = float(tm.get("eps.heat_cum").sum())
    dest = tm.get("thermal.e_stored") - est0
    return ins, outs, dE, heat_expect, cum, th_in, th_out, dest, sat


def test_energy_bookkeeping_closes_over_an_orbit():
    # battery starts nearly full so the orbit covers charging, curtailment (full) and discharge;
    # camera and thruster duty to have more loads; nadir attitude
    ins, outs, dE, hx, cum, th_in, th_out, dest, sat = _run_orbit_bookkeeping(
        {"battery.soc_init": 0.97, "camera.capture_duty": 0.1, "vat.duty": 0.05})
    RESULTS["energy"] = (f"orbit: solar in {ins:.1f} J = loads+losses {outs:.1f} J + dE {dE:.1f} J "
                         f"(residual {ins - outs - dE:.2e} J, curtailment seen: {sat}); "
                         f"heat handed to thermal {cum:.1f} J vs expected {hx:.1f} J")
    assert sat
    assert abs(ins - outs - dE) < 1e-6 * max(1.0, ins)
    assert abs(cum - hx) < 1e-6 * max(1.0, abs(hx))
    RESULTS["thermal_energy"] = (f"orbit: heat in {th_in:.1f} J - radiated {th_out:.1f} J = "
                                 f"{th_in - th_out:.2f} J vs stored change {dest:.2f} J")
    assert abs((th_in - th_out) - dest) < 1e-6 * max(1.0, th_in)


def test_isothermal_limit_radiative_equilibrium():
    # single node: alpha S A_p = eps sigma A T^4
    a, e, S, Ap, A = 0.75, 0.8, 1361.0, 0.003025, 0.01815
    net = ThermalNetwork([250.0], [], [e * SIGMA * A], 3.0)
    T = np.array([293.15])
    for _ in range(20000):
        T = net.step(T, np.array([a * S * Ap]), 5.0)
    Teq = (a * S * Ap / (e * SIGMA * A) + 3.0 ** 4) ** 0.25
    # the full 14-node network with stiff (100 W/K) links, constant heat on the faces
    sim = Simulation(module_classes=PHASE2)
    th = sim.module("thermal")
    k = th.net.k
    links = [(i, len(NODES) - 1, 100.0) for i in range(len(NODES) - 1)]
    net14 = ThermalNetwork(th.C, links, k, 3.0)
    Q = np.zeros(len(NODES))
    Q[:8] = 0.5
    T14 = np.full(len(NODES), 273.15)
    for _ in range(20000):
        T14 = net14.step(T14, Q, 5.0)
    T14eq = (Q.sum() / k.sum() + 3.0 ** 4) ** 0.25
    RESULTS["isothermal"] = (f"1 node {T[0]-273.15:.2f} degC vs analytic {Teq-273.15:.2f} degC; "
                             f"14 nodes stiff links {T14.min()-273.15:.2f}..{T14.max()-273.15:.2f} degC "
                             f"vs analytic {T14eq-273.15:.2f} degC")
    assert abs(T[0] - Teq) < 0.1
    assert abs(T14.mean() - T14eq) < 1.0 and T14.max() - T14.min() < 1.0


def _old_model_swing(period, sunlit=0.63):
    """Old crude lumped model: 250 J/K, eps 0.80, alpha 0.75, 0.8 W internal, 63 % sunlit.
    Areas (not given for the old model, assumed): 55 mm cube, radiating 6 faces,
    Sun on 1/4 of the total area (average projected area of a tumbling convex body)."""
    A = 6 * 0.055 ** 2
    net = ThermalNetwork([250.0], [], [0.8 * SIGMA * A], 3.0)
    T = np.array([273.15])
    n = int(period)
    hist = []
    for orb in range(8):
        for i in range(n):
            q = 0.8 + (0.75 * 1361.0 * A / 4 if i < sunlit * n else 0.0)
            T = net.step(T, np.array([q]), 1.0)
            if orb == 7:
                hist.append(T[0])
    return min(hist) - 273.15, max(hist) - 273.15


def _headline(preset):
    sim = Simulation(module_classes=PHASE2)
    sim.start_mission({"att.model": "ideal", "adcs.mode": preset})
    tm = sim.tm
    T = sim.module("orbit").period()
    sim.run_for(3 * round(T))                     # settle
    names = ["battery", "frame", "zp", "zm", "yp", "ym", "xp", "xm", "wing_xp", "wing_xm"]
    off = tm.offset("thermal.t.zp")
    idx = {n: off + NODES.index(n) for n in names}
    lo = {n: 1e9 for n in names}
    hi = {n: -1e9 for n in names}
    soc_min = 1.0
    for _ in range(int(T) // 5):
        sim.run_ticks(50)
        for n in names:
            x = tm.v[idx[n]] - 273.15
            lo[n], hi[n] = min(lo[n], x), max(hi[n], x)
        soc_min = min(soc_min, tm.get("eps.soc"))
    hot = max(("zp", "zm", "yp", "ym", "xp", "xm"), key=lambda f: hi[f])
    return dict(gen=tm.get("eps.p_gen_avg") * 1e3, cons=tm.get("eps.p_cons_avg") * 1e3,
                pos=bool(tm.get("eps.energy_positive")), soc_min=soc_min, lo=lo, hi=hi, hot=hot,
                period=T, heater=None)


def test_headline_and_old_model_comparison():
    period = None
    for preset in ("level_hold", "prograde"):
        h = _headline(preset)
        period = h["period"]
        lo, hi = h["lo"], h["hi"]
        RESULTS[f"head_{preset}"] = (
            f"gen {h['gen']:.0f} mW, cons {h['cons']:.0f} mW, energy positive {h['pos']}, SOC min "
            f"{h['soc_min']*100:.1f} %; battery {lo['battery']:.1f}..{hi['battery']:.1f}, frame "
            f"{lo['frame']:.1f}..{hi['frame']:.1f}, hottest face {h['hot']} {lo[h['hot']]:.1f}.."
            f"{hi[h['hot']]:.1f}, wing X+ {lo['wing_xp']:.1f}..{hi['wing_xp']:.1f}, wing X- "
            f"{lo['wing_xm']:.1f}..{hi['wing_xm']:.1f} degC")
        assert h["pos"]
        assert -60 < lo["battery"] and hi["battery"] < 60
    olo, ohi = _old_model_swing(period)
    RESULTS["old_model"] = f"old 1-node model body {olo:.1f}..{ohi:.1f} degC (swing {ohi-olo:.1f} K)"


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print(f"PASS {name}")
    for k, v in RESULTS.items():
        print(f"  {k:16s} {v}")
