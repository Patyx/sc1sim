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


# ---------------------------------------------------------------- phase 11: noise (Friis)
CIRC_LINEAR_LOSS_DB = 10.0 * math.log10(2.0)   # ideal circular antenna receiving a linear wave: half the power


def db_to_lin(x_db: float) -> float:
    return 10.0 ** (x_db / 10.0)


def nf_to_temp(nf_db: float) -> float:
    """Noise temperature (K) of a stage with noise figure ``nf_db``: T0 (F - 1)."""
    return T0 * (db_to_lin(nf_db) - 1.0)


def temp_to_nf(t_e: float) -> float:
    """Noise figure (dB) of an equivalent input noise temperature ``t_e`` (K)."""
    return 10.0 * math.log10(1.0 + max(t_e, 0.0) / T0)


def loss_temp(loss_db: float, t_phys: float = T0) -> float:
    """Input noise temperature of a passive loss L at physical temperature t_phys: (L - 1) T."""
    return (db_to_lin(loss_db) - 1.0) * t_phys


def antenna_temp(t_sky: float, fa_db: float) -> float:
    """Antenna noise temperature (K): sky / galactic part plus man-made (or Earth)
    noise given as Fa, dB above kT0B (ITU-R P.372: T = T0 10^(Fa/10))."""
    return t_sky + T0 * db_to_lin(fa_db)


def cascade_temp(stages: list[tuple[float, float]]) -> float:
    """Friis: input-referred noise temperature of a chain of (gain_dB, T_e) stages,
    T = T1 + T2 / G1 + T3 / (G1 G2) + ... (a loss is a stage with negative gain)."""
    t, g = 0.0, 1.0
    for gain_db, t_e in stages:
        t += t_e / g
        g *= db_to_lin(gain_db)
    return t


def rx_noise(t_ant: float, feed_db: float, stages: list[tuple[float, float]], bw: float) -> tuple[float, float, float]:
    """Receive chain noise referenced at the first active stage input (after the
    ``feed_db`` of passive loss between the antenna and that stage; the signal chain
    subtracts the same feed loss). Returns (T_sys K, noise power dBm, system noise
    figure dB of everything behind the antenna terminals).
    T_sys = T_ant / L + (1 - 1/L) T0 + T_e(stages)."""
    L = db_to_lin(feed_db)
    t_chain = cascade_temp(stages)
    t_sys = t_ant / L + (1.0 - 1.0 / L) * T0 + t_chain
    n_dbm = 10.0 * math.log10(K_BOLTZMANN * t_sys * bw * 1e3)
    nf_sys = temp_to_nf((L - 1.0) * T0 + L * t_chain)     # chain referred to the antenna terminals
    return t_sys, n_dbm, nf_sys


def pol_loss_angle_db(psi: float, iso_db: float) -> float:
    """Linear/linear polarization loss for a mismatch angle ``psi`` (rad) between the
    two (projected) polarization directions; same as pol_loss_db(cos psi)."""
    return pol_loss_db(math.cos(psi), iso_db)


def wrap_pol(psi: float) -> float:
    """Linear polarization is axial: wrap an angle to [-90, 90) deg (rad)."""
    return (psi + 0.5 * math.pi) % math.pi - 0.5 * math.pi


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
