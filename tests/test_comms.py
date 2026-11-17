"""Hand-checkable comms cases. Run: ``python tests/test_comms.py`` (prints the
numbers) or ``python -m pytest -q tests/test_comms.py``."""
from __future__ import annotations

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from spacecoffee_sim.core.sim import Simulation  # noqa: E402
from spacecoffee_sim.physics.link import (dipole_gain_dbi, fspl_db, lora_bitrate,  # noqa: E402
                                          noise_floor_dbm, pointing_loss_db, slew_axis)

RESULTS: dict[str, str] = {}
F = 435e6


def test_fspl_2000km():
    L = fspl_db(2000e3, F)
    RESULTS["fspl"] = f"{L:.2f} dB at 2000 km, 435 MHz (hand: 151.2)"
    assert abs(L - 151.2) < 0.05


def test_received_power_hand():
    # 30 dBm - 0.5 sat cable + 2.15 dipole - 151.21 FSPL - 0.5 atm + 12 Yagi - 2 gs cable
    g = dipole_gain_dbi(0.0, 2.15, -20.0)
    pr = 30 - 0.5 + g - fspl_db(2000e3, F) - 0.5 + 12 - 2
    RESULTS["prx"] = f"broadside gain {g:.2f} dBi, Prx {pr:.2f} dBm (hand: -110.06)"
    assert abs(g - 2.15) < 1e-9
    assert abs(pr - (-110.06)) < 0.05


def test_noise_floor():
    n = noise_floor_dbm(125e3, 6.0)
    n0 = noise_floor_dbm(125e3, 6.0, 0.0)          # 290 K antenna: same as kTB + NF
    n_city = noise_floor_dbm(125e3, 2.0, 10.0)
    # kT0B = -173.98 dBm/Hz + 50.97 dB(125 kHz) = -123.01 dBm
    RESULTS["noise"] = f"kTB+NF6 {n:.2f} dBm (hand -117.01); NF2 + city 10 dB: {n_city:.2f} dBm"
    assert abs(n - (-117.01)) < 0.02
    assert abs(n0 - n) < 1e-9
    assert abs(n_city - (-123.01 + 10 * math.log10(10 + 10 ** 0.2 - 1))) < 0.02


def test_lora_bitrate():
    r7 = lora_bitrate(7, 125e3, 1)
    r10 = lora_bitrate(10, 125e3, 1)
    RESULTS["bitrate"] = f"SF7 {r7:.1f} bit/s (hand 5469), SF10 {r10:.1f} bit/s (hand 977)"
    assert abs(r7 - 5468.75) < 0.1 and abs(r10 - 976.56) < 0.1


def test_dipole_null_floor():
    g_null = dipole_gain_dbi(1.0, 2.15, -20.0)
    g_near = dipole_gain_dbi(math.cos(math.radians(1.0)), 2.15, -20.0)
    g_45 = dipole_gain_dbi(math.cos(math.radians(45.0)), 2.15, -20.0)
    RESULTS["dipole"] = f"along X {g_null:.1f} dBi, 1 deg off {g_near:.1f} dBi, 45 deg {g_45:.2f} dBi"
    assert g_null == -20.0 and g_near == -20.0
    assert abs(g_45 - (2.15 + 10 * math.log10(math.cos(math.pi / 2 * math.cos(math.pi / 4)) ** 2 / 0.5))) < 1e-9


def test_rotator_keyhole():
    # Straight overhead pass: h = 525 km, v_ground = 7 km/s, 10 km cross-track
    # offset (max el ~89 deg). Flat Earth is enough for the geometry near zenith.
    def track(rate_az, rate_el):
        az_r = el_r = None
        worst = 0.0
        for k in range(-300, 301):
            x, y, h = 7.0 * k, 10.0, 525.0
            az, el = math.atan2(y, x) % (2 * math.pi), math.atan2(h, math.hypot(x, y))
            if el < math.radians(5):
                continue
            if az_r is None:                     # pre-positioned at AOS
                az_r, el_r = az, el
            az_r = slew_axis(az_r, az, math.radians(rate_az), True)
            el_r = slew_axis(el_r, el, math.radians(rate_el), False)
            c = (math.cos(el) * math.cos(el_r) * math.cos(az - az_r) + math.sin(el) * math.sin(el_r))
            worst = max(worst, math.acos(min(1.0, c)))
        return math.degrees(worst)
    slow, fast = track(6, 3), track(600, 300)
    loss = pointing_loss_db(math.radians(slow), math.radians(36), 25)
    RESULTS["keyhole"] = f"89 deg pass: worst pointing error {slow:.1f} deg at 6/3 deg/s ({loss:.1f} dB), {fast:.2f} deg at 600 deg/s"
    assert slow > 5.0 and fast < 0.5


def test_gliwice_pass():
    sim = Simulation()
    c = sim.module("comms")
    tm = sim.tm
    checked = False
    while c.last_pass is None and sim.clock.met < 30 * 3600:
        sim.run_ticks(10)
        if not checked and tm.get("gs.el") > math.radians(15):
            # assemble the downlink budget by hand from the published terms
            pr = (30 - 0.5 + tm.get("comms.ant_gain") - fspl_db(tm.get("gs.range"), F) - 0.5
                  - tm.get("comms.pol_loss") - tm.get("comms.point_loss") + 12 - 2)
            assert abs(pr - tm.get("comms.dl_prx")) < 1e-6
            checked = True
    d = c.last_pass
    assert d is not None and checked
    fr = d["fast_sf_time"] / max(d["link_up"], 1)
    RESULTS["pass"] = (f"max el {math.degrees(d['max_el']):.1f} deg, link up {d['link_up']:.0f}/{d['duration']:.0f} s, "
                       f"SF7 {fr * 100:.0f} %, capacity {d['capacity_kB']:.0f} kB, best margin {d['best_margin']:.1f} dB")
    # bounds: all at SF10 (977*0.6/8 = 73 B/s) .. all at SF7 (410 B/s) over the link-up time
    assert d["link_up"] > 0.5 * d["duration"]
    assert 0.073 * d["link_up"] <= d["capacity_kB"] <= 0.411 * d["link_up"]


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print(f"PASS {name}")
    for k, v in RESULTS.items():
        print(f"  {k:10s} {v}")
