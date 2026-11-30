"""Hand-checkable sanity cases. Run: ``python -m pytest -q tests`` or
``python tests/test_sanity.py`` (prints the numbers)."""
from __future__ import annotations

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from spacecoffee_sim.core.sim import Simulation  # noqa: E402
from spacecoffee_sim.physics import astro  # noqa: E402
from spacecoffee_sim.physics.orbit import propagate_table  # noqa: E402

RESULTS: dict[str, str] = {}


def _default_state():
    sim = Simulation()
    orb = sim.module("orbit")
    return sim, orb.state_vector(), sim.clock.t


def test_period_vs_kepler():
    sim, y0, t0 = _default_state()
    a = astro.RE + sim.params.get("orbit.altitude")
    T_kep = 2 * math.pi * math.sqrt(a ** 3 / astro.MU)
    ts, ys = propagate_table(y0, t0, 0, 4 * T_kep, 5.0, 0.0, 1.0)
    z = ys[:, 2]
    up = [ts[k] - z[k] * (ts[k + 1] - ts[k]) / (z[k + 1] - z[k])
          for k in range(len(z) - 1) if z[k] < 0 <= z[k + 1]]
    T_nodal = float(np.mean(np.diff(up)))
    RESULTS["period"] = f"nodal {T_nodal/60:.3f} min vs Kepler {T_kep/60:.3f} min ({(T_nodal/T_kep-1)*100:+.3f} %)"
    assert abs(T_nodal / T_kep - 1) < 0.005


def test_eclipse_fraction_default_orbit():
    sim = Simulation()
    env = sim.tm.offset("env.sun_fraction")
    T = sim.module("orbit").period()
    n = int(T / sim.clock.dt)
    fr = np.empty(n)
    for k in range(n):
        sim.tick()
        fr[k] = sim.tm.v[env]
    ecl = float(np.mean(fr < 0.5))
    pen = float(np.mean((fr > 0.0) & (fr < 1.0)))
    beta = sim.tm.get("env.beta")
    h = sim.tm.get("orbit.alt")
    R = astro.RE
    # cylindrical-shadow estimate
    x = math.sqrt(h * h + 2 * R * h) / ((R + h) * math.cos(beta))
    est = math.acos(x) / math.pi if x < 1 else 0.0
    RESULTS["eclipse"] = (f"eclipse fraction {ecl*100:.2f} % (cylinder estimate {est*100:.2f} %, "
                          f"beta {math.degrees(beta):.1f} deg, penumbra {pen*100:.2f} % of orbit)")
    assert 0.25 < ecl < 0.42
    assert abs(ecl - est) < 0.02


def test_j2_nodal_drift_is_sun_synchronous():
    sim, y0, t0 = _default_state()
    days = 3.0
    ts, ys = propagate_table(y0, t0, 0, days * 86400, 10.0, 0.0, 1.0)
    raan = np.unwrap([astro.cart_to_kep(y[:3], y[3:])[3] for y in ys[::6]])
    tt = ts[::6]
    rate = float(np.polyfit(tt - tt[0], raan, 1)[0])
    RESULTS["nodal"] = (f"RAAN rate {math.degrees(rate)*86400:.4f} deg/day vs sun-synchronous "
                        f"{math.degrees(astro.SSO_RATE)*86400:.4f} deg/day "
                        f"(inc {math.degrees(sim.tm.get('orbit.inc')):.3f} deg)")
    assert abs(rate / astro.SSO_RATE - 1) < 0.03


def test_gliwice_pass_within_24h():
    sim = Simulation()
    passes = sim.ephemeris.upcoming(sim.clock.t, 50)
    full = [p for p in passes if p["complete"] and not p["in_progress"]]
    assert full, "no Gliwice pass in 24 h"
    p = full[0]
    best = max(full, key=lambda q: q["max_el"])
    RESULTS["pass"] = (f"{len(full)} passes/24 h; first AOS MET {(p['aos']-sim.clock.t)/3600:.2f} h, "
                       f"max el {math.degrees(p['max_el']):.1f} deg, duration {p['duration']/60:.1f} min; "
                       f"best {math.degrees(best['max_el']):.1f} deg")
    assert math.radians(5) <= p["max_el"] <= math.radians(90)
    assert 60 < p["duration"] < 16 * 60
    # live geometry agrees with prediction at TCA
    sim.run_for(round(p["tca"] - sim.clock.t))
    el_live = sim.tm.get("gs.el")
    assert sim.tm.get("gs.in_view") == 1.0
    assert abs(el_live - p["max_el"]) < math.radians(1.5)


def test_determinism_seed_and_chunking():
    a, b = Simulation(), Simulation()
    a.run_ticks(3000)
    for chunk in (1, 7, 64, 500, 1000, 1428):   # like different warp settings
        b.run_ticks(chunk)
    assert a.clock.n == b.clock.n
    assert np.array_equal(a.tm.v, b.tm.v)
    ra = [m.rng.random() for m in a.modules]
    rb = [m.rng.random() for m in b.modules]
    assert ra == rb
    # a param edit at the same tick gives the same result
    a.set_param("adcs.mode", "prograde")
    b.set_param("adcs.mode", "prograde")
    a.run_ticks(500)
    b.run_ticks(250); b.run_ticks(250)
    assert np.array_equal(a.tm.v, b.tm.v)
    RESULTS["determinism"] = "identical telemetry after 3500 ticks with different chunking + same param edit"


def test_inspector_layout_ids():
    """phase 11: every parameter key and channel id in config/inspector.yaml exists, colours are known."""
    sim = Simulation()
    lay = sim.cfg.inspector or {}
    colors = {"amber", "cyan", "violet", "green", "red", "blue", "grey"}
    ents = [e.id for e in sim.entities]
    chans = {c.id for c in sim.tm.channels()}
    n = 0
    for pid in lay.get("hidden", []):
        assert pid in sim.params, pid
    for key, sections in (lay.get("entities") or {}).items():
        wild = key.endswith(".*")
        targets = [e for e in ents if e.startswith(key[:-1])] if wild else [key]
        assert targets and all(t in ents for t in targets), key
        for sec in sections:
            assert sec.get("color") in colors, (key, sec.get("section"))
            # an entry must exist on the entity (patterns: on at least one entity they match;
            # the Inspector skips ids an entity does not have, e.g. face.zp has no cells)
            for pk in sec.get("params", []) or []:
                assert any(f"{t}.{pk}" in sim.params for t in targets), f"{key}: {pk}"
                n += 1
            for cid in sec.get("channels", []) or []:
                assert any(cid.replace("{k}", t[len(key) - 1:] if wild else "") in chans for t in targets), f"{key}: {cid}"
                n += 1
    RESULTS["inspector"] = f"{n} inspector.yaml entries resolve"
    assert n > 200


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print(f"PASS {name}")
    for k, v in RESULTS.items():
        print(f"  {k:12s} {v}")
