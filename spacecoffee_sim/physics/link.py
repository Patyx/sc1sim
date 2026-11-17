"""RF link-budget helpers (scalar math, no allocation).

All powers in dBm, gains/losses in dB(i), angles in rad, frequencies in Hz.
"""
from __future__ import annotations

import math

from .astro import C_LIGHT

K_BOLTZMANN = 1.380649e-23
T0 = 290.0   # K, reference temperature for noise figure / external noise factor


def fspl_db(d: float, f: float) -> float:
    """Free-space path loss 20 log10(4 pi d f / c)."""
    return 20.0 * math.log10(4.0 * math.pi * d * f / C_LIGHT)


def dipole_gain_dbi(cos_th: float, peak_dbi: float, floor_dbi: float) -> float:
    """Half-wave dipole pattern; ``cos_th`` = cosine of the angle between the
    dipole axis and the direction of interest. Relative field
    cos(pi/2 cos th) / sin th; the result never drops below ``floor_dbi``."""
    s2 = 1.0 - cos_th * cos_th
    if s2 <= 1e-12:
        return floor_dbi
    f = math.cos(0.5 * math.pi * cos_th)
    rel = f * f / s2                       # power pattern, 1 broadside
    if rel <= 1e-30:
        return floor_dbi
    return max(peak_dbi + 10.0 * math.log10(rel), floor_dbi)


def noise_floor_dbm(bw: float, nf_db: float, fa_db: float | None = None) -> float:
    """Receiver noise power in dBm. ``nf_db`` = receiver noise figure;
    ``fa_db`` = external noise factor in dB above kT0B (ITU-R P.372 style,
    0 dB = a 290 K antenna). System noise factor F = Fa + (F_rx - 1) (linear).
    With ``fa_db=None`` returns plain kT0B + NF."""
    ktb = 10.0 * math.log10(K_BOLTZMANN * T0 * bw * 1e3)
    if fa_db is None:
        return ktb + nf_db
    f = 10.0 ** (fa_db / 10.0) + 10.0 ** (nf_db / 10.0) - 1.0
    return ktb + 10.0 * math.log10(f)


def lora_bitrate(sf: int, bw: float, cr: int, ldro: bool = False) -> float:
    """LoRa raw bit rate, bit/s: SF * BW / 2^SF * 4 / (4 + CR), CR = 1..4
    for 4/5..4/8. With low-data-rate optimisation, SF-2 bits per symbol."""
    bits = sf - 2 if ldro else sf
    return bits * bw / (1 << sf) * 4.0 / (4.0 + cr)


def pointing_loss_db(err: float, bw3db: float, max_loss: float) -> float:
    """Gaussian main beam: 12 (err / theta_3dB)^2 dB, capped at ``max_loss``."""
    x = err / bw3db
    return min(12.0 * x * x, max_loss)


def pol_loss_db(c: float, iso_db: float) -> float:
    """Linear/linear polarization loss for cos(angle) ``c`` between the two
    polarization vectors (both projected on the plane normal to the line of
    sight). PLF = cos^2 + 10^(-iso/10) sin^2, so the loss never exceeds iso."""
    c2 = c * c
    plf = c2 + 10.0 ** (-iso_db / 10.0) * (1.0 - c2)
    return -10.0 * math.log10(plf)


def duty_overlap(t0: float, t1: float, period: float, length: float) -> float:
    """Seconds of [t0, t1] that fall in windows [k P, k P + L)."""
    def F(x):
        k = math.floor(x / period)
        return k * length + min(x - k * period, length)
    return F(t1) - F(t0)


def slew_axis(pos: float, target: float, max_step: float, wrap: bool) -> float:
    """Move one rotator axis toward ``target`` by at most ``max_step`` (rad).
    ``wrap``: azimuth, shortest way round, result in [0, 2 pi)."""
    d = target - pos
    if wrap:
        d = (d + math.pi) % (2.0 * math.pi) - math.pi
    if d > max_step:
        d = max_step
    elif d < -max_step:
        d = -max_step
    pos += d
    return pos % (2.0 * math.pi) if wrap else pos
