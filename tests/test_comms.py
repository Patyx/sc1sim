"""Hand-checkable comms cases. Run: ``python tests/test_comms.py`` (prints the
numbers) or ``python -m pytest -q tests/test_comms.py``."""
from __future__ import annotations

import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from spacecoffee_sim.core.sim import Simulation  # noqa: E402
from spacecoffee_sim.physics.link import (dipole_gain_dbi, fspl_db, lora_bitrate,  # noqa: E402
                                          noise_floor_dbm, pointing_loss_db, slew_axis,
                                          loss_temp, nf_to_temp, pol_loss_angle_db, rx_noise)
from spacecoffee_sim.physics.iono import TECU, faraday_angle, mapping_function, vtec_tecu  # noqa: E402
from spacecoffee_sim.physics.lora import (DATA_BYTES_PER_PACKET, airtime, ldro_needed,  # noqa: E402
                                          packet_airtime, per_from_margin)
from spacecoffee_sim.modules.comms import DataQueue, atm_slant  # noqa: E402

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
    P = sim.params.get
    checked = 0
    while c.last_pass is None and sim.clock.met < 30 * 3600:
        sim.run_ticks(10)
        if tm.get("gs.el") > math.radians(15) and checked < 5:
            # phase 11: assemble the downlink budget by hand from parameters and live terms
            el = tm.get("gs.el")            # phase 12: atmosphere and scintillation scale with elevation
            atm = P("gs.rf.atm_loss") * atm_slant(el, P("gs.rf.atm_height"), 6378137.0)
            sci = P("iono.scint_margin") * mapping_function(el, P("iono.shell_height"), 6378137.0) ** P("iono.scint_exp")
            path = fspl_db(tm.get("gs.range"), F) + atm + P("iono.absorption") + sci
            pr = (P("radio.tx_power") - P("radio.cable_loss") + tm.get("comms.ant_gain") - tm.get("comms.pol_loss") - path
                  + P("gs.antenna_gain") - tm.get("comms.point_loss") - P("gs.rf.feed_loss"))
            assert abs(pr - tm.get("comms.dl_prx")) < 1e-6
            # the waterfall terms add up to the margin, both directions
            for d in ("dl", "ul"):
                g = lambda k: tm.get(f"comms.{d}.{k}")  # noqa: E731
                chain = (g("tx_power") - g("tx_feed") + g("tx_gain") - g("tx_point") - g("pol") - g("fspl") - g("atm")
                         - g("iono") - g("scint") + g("rx_gain") - g("rx_point") - g("rx_feed"))
                assert abs(chain - g("prx")) < 1e-9
                assert abs(g("prx") - g("noise") - g("snr_req") - g("impl") - g("margin")) < 1e-9
            assert abs(tm.get("comms.dl.margin") - tm.get("comms.margin")) < 1e-12
            checked += 1
    d = c.last_pass
    assert d is not None and checked
    fr = d["fast_sf_time"] / max(d["link_up"], 1)
    RESULTS["pass"] = (f"max el {math.degrees(d['max_el']):.1f} deg, link up {d['link_up']:.0f}/{d['duration']:.0f} s, "
                       f"SF7 {fr * 100:.0f} %, capacity {d['capacity_kB']:.0f} kB, best margin {d['best_margin']:.1f} dB, "
                       f"packets {d['packets_sent']} sent / {d['packets_lost']} lost, max Faraday {math.degrees(d['max_faraday']):.0f} deg")
    # bounds (packets, no losses): all at SF10 (251 B per 2.296 s x 80 % = 87.5 B/s) .. all at SF7 (502.7 B/s)
    assert d["link_up"] > 0.5 * d["duration"]
    assert 0.0874 * d["link_up"] <= d["capacity_kB"] <= 0.503 * d["link_up"]
    assert d["packets_sent"] > 0 and d["downlinked_kB"] <= d["capacity_kB"] + 0.3


# ---------------------------------------------------------------- phase 11 hand checks
def test_faraday_hand():
    # Omega = 2.36e4 * B_par * STEC / f^2: 30 uT along the path, 20 TECU, 435 MHz
    om = faraday_angle(30e-6, 20 * TECU, 435e6)
    hand = 2.36e4 * 30e-6 * 20e16 / 435e6 ** 2          # 0.7483 rad
    RESULTS["faraday"] = f"{om:.4f} rad = {math.degrees(om):.2f} deg for 30 uT, 20 TECU at 435 MHz (hand 0.7483 rad, 42.87 deg)"
    assert abs(om - 0.7483) < 5e-4 and abs(om - hand) < 1e-12
    # 145 MHz sees (435/145)^2 = 9x the rotation
    assert abs(faraday_angle(30e-6, 20 * TECU, 145e6) / om - 9.0) < 1e-9


def test_iono_shape():
    lat = math.radians(49.0)
    kw = dict(day_peak=30.0, night=5.0, peak_hour=14.0, day_width_h=14.0, solar=1.0)
    assert abs(vtec_tecu(14.0, lat, lat, **kw) - 30.0) < 1e-12          # peak over the ground station
    assert abs(vtec_tecu(2.0, lat, lat, **kw) - 5.0) < 1e-12            # night floor
    assert abs(vtec_tecu(14.0 + 3.5, lat, lat, **kw) - (5 + 25 * math.cos(math.pi / 4))) < 1e-9
    assert abs(mapping_function(math.pi / 2, 350e3, 6378137.0) - 1.0) < 1e-12
    m5 = mapping_function(math.radians(5), 350e3, 6378137.0)
    RESULTS["iono"] = f"VTEC peak 30 / night 5 TECU; mapping at 5 deg elevation {m5:.2f}"
    assert 2.5 < m5 < 3.2


def test_friis_cable_before_lna():
    # 290 K antenna, 2 dB coax, LNA NF 2 dB / 20 dB gain, receiver NF 6 dB, 125 kHz
    t_lna, t_rx, L = nf_to_temp(2.0), nf_to_temp(6.0), 10 ** 0.2
    # coax BEFORE the LNA (LNA in the shack): referenced at the LNA input
    t_sys, n, nf_sys = rx_noise(290.0, 2.0, [(20.0, t_lna), (0.0, t_rx)], 125e3)
    hand_t = 290.0 / L + (1 - 1 / L) * 290.0 + t_lna + t_rx / 100.0
    hand_nf = 10 * math.log10(1 + ((L - 1) * 290.0 + L * (t_lna + t_rx / 100.0)) / 290.0)
    # LNA at the antenna, coax after it
    t2, n2, nf2 = rx_noise(290.0, 0.0, [(20.0, t_lna), (-2.0, loss_temp(2.0)), (0.0, t_rx)], 125e3)
    RESULTS["friis"] = (f"coax before LNA: NF_sys {nf_sys:.2f} dB (hand {hand_nf:.2f}; ~ 2 dB cable + 2 dB LNA), "
                        f"T_sys {t_sys:.0f} K; LNA at the antenna: NF_sys {nf2:.2f} dB")
    assert abs(t_sys - hand_t) < 1e-9 and abs(nf_sys - hand_nf) < 1e-9
    assert 4.0 < nf_sys < 4.2 and 2.0 < nf2 < 2.15
    # same physical chain, same SNR whichever reference point: signal also loses 2 dB before the LNA
    snr_shack = -100.0 - 2.0 - n
    snr_mast = -100.0 - n2
    assert snr_mast - snr_shack > 1.9          # ~ the 2 dB the coax costs before the LNA
    # 290 K antenna, lossless, plain receiver: old kTB + NF form
    _, n3, _ = rx_noise(290.0, 0.0, [(0.0, nf_to_temp(6.0))], 125e3)
    assert abs(n3 - noise_floor_dbm(125e3, 6.0)) < 1e-9


def test_dual_linear_diversity():
    # selection diversity: the better of H and V is never worse than either single branch, <= 3 dB
    worst = 0.0
    for k in range(0, 360):
        psi = math.radians(k)
        lh, lv = pol_loss_angle_db(psi, 20.0), pol_loss_angle_db(psi - math.pi / 2, 20.0)
        sel = min(lh, lv)
        assert sel <= lh + 1e-12 and sel <= lv + 1e-12
        worst = max(worst, sel)
    assert abs(worst - 10 * math.log10(2) + 10 * math.log10(1 + 0.01)) < 1e-6   # 45 deg: half power + iso leak
    # packets: two receivers, either may decode -> P_ok >= the better single branch
    for mh in (-3.0, -1.0, 0.0, 1.0, 3.0):
        for mv in (-3.0, 0.0, 2.0):
            ph, pv = per_from_margin(mh, 1.5), per_from_margin(mv, 1.5)
            assert 1 - ph * pv >= max(1 - ph, 1 - pv) - 1e-12
    # live: in dual mode the received power is the stronger branch
    sim = Simulation()
    sim.set_param("gs.rf.pol_rx", "dual_linear")
    tm = sim.tm
    n = 0
    while sim.clock.met < 30 * 3600 and n < 50:
        sim.run_ticks(10)
        if tm.get("gs.in_view") > 0.5:
            h, v_ = tm.get("comms.dl.prx_h"), tm.get("comms.dl.prx_v")
            assert abs(tm.get("comms.dl.prx") - max(h, v_)) < 1e-9
            assert tm.get("comms.pol_loss") <= 10 * math.log10(2) + 1e-6
            n += 1
    RESULTS["diversity"] = f"worst selected loss {worst:.2f} dB (45 deg); {n} live samples, dual prx = max(H, V)"
    assert n == 50


def test_packet_airtime():
    # Semtech formula: 10-byte payload, BW 125 kHz, CR 4/5, 8-symbol preamble, explicit header, CRC
    a7, a10 = airtime(7, 125e3, 1, 10), airtime(10, 125e3, 1, 10)
    # full 255-byte frames as used for the downlink
    f7, f10 = airtime(7, 125e3, 1, 255), airtime(10, 125e3, 1, 255)
    RESULTS["airtime"] = (f"10 B: SF7 {a7 * 1e3:.3f} ms (hand 41.216), SF10 {a10 * 1e3:.3f} ms (hand 288.768); "
                          f"255 B: SF7 {f7 * 1e3:.3f} ms (hand 399.616), SF10 {f10 * 1e3:.3f} ms (hand 2295.808)")
    assert abs(a7 - 0.041216) < 1e-9 and abs(a10 - 0.288768) < 1e-9
    assert abs(f7 - 0.399616) < 1e-9 and abs(f10 - 2.295808) < 1e-9
    # SF12 at 125 kHz needs low-data-rate optimisation (32.8 ms symbols)
    assert ldro_needed(12, 125e3) and not ldro_needed(10, 125e3)
    assert packet_airtime(10, 125e3, 1, DATA_BYTES_PER_PACKET) == f10


def test_retransmit_queue():
    q = DataQueue()
    q.add("log", 1.0)                       # 1000 B -> 4 fragments (251, 251, 251, 247)
    it = q.items[0]
    order, delivered = [], 0.0
    while q.items:
        nf = q.next_fragment()
        assert nf is not None
        _, i = nf
        ok = not (i == 1 and 1 not in order)   # fragment 1 is lost the first time only
        order.append(i)
        delivered += q.result(it, i, ok)
    assert order == [0, 1, 2, 3, 1]          # lost fragment re-sent after the rest of the item
    assert abs(delivered - 1.0) < 1e-12 and q.completed[0][0] == "log-001" and q.total == 0.0


if __name__ == "__main__":
    for name, fn in list(globals().items()):
        if name.startswith("test_"):
            fn()
            print(f"PASS {name}")
    for k, v in RESULTS.items():
        print(f"  {k:10s} {v}")
