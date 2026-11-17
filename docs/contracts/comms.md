# Comms module contract (`modules/comms.py`, `physics/link.py`)

Replaces `CommsStub`. Name `comms`, rate 1 s, order 70 (after gs 30 and
attitude 40, so it sees their values for the end of the step). Models the
physics of the 435 MHz LoRa link and a bit rate only: **no packet protocol**
(no headers, ACKs, fragmentation, retries).

Doppler: `gs.doppler` (phase 1) is reused as-is and not fed into
demodulation. At 125 kHz bandwidth the +-10 kHz shift is harmless.

## Inputs
`gs.az`, `gs.el`, `gs.range`, `gs.in_view`, `gs.next_aos_in`, `att.q_bi`,
`ctx.sim.ephemeris.upcoming()` (AOS azimuth for pre-positioning), parameter
`sc.deployed`.

## Channels (SI storage; display unit in brackets)

Entity `radio`:

| id | unit | meaning |
|---|---|---|
| `comms.snr` | dB | downlink SNR at the ground receiver |
| `comms.margin` | dB | downlink margin at the active SF |
| `comms.sf` | - | active spreading factor |
| `comms.p_demand` | W [mW] | radio demand at the load, average over the step (cross-module) |
| `comms.p_rf` | W [mW] | RF power radiated, average over the step (cross-module; not heat) |
| `comms.ul_prx`, `comms.ul_noise`, `comms.ul_snr`, `comms.ul_margin` | dBm / dB | uplink received power, satellite noise floor, SNR, margin at the active SF |
| `comms.margin_fast` | dB | downlink margin if `radio.sf_fast` were used (drives the SF selection) |
| `comms.fspl` | dB | free-space path loss |
| `comms.link_up`, `comms.dl_ok`, `comms.ul_ok` | bool | link up; each direction's margin > 0 (all false when not `gs.in_view`) |
| `comms.bitrate` | bit/s | net bit rate (0 when the link is down) |
| `comms.pass_kB` | kB | capacity of the current pass so far (reset at AOS, held after LOS) |
| `comms.tx_frac` | - [%] | fraction of the step spent transmitting |
| `comms.queue_kB`, `comms.queue_n` | kB, - | downlink queue depth |
| `comms.down_kB` | kB | total downlinked since mission start |

Entity `gs.rf`: `comms.dl_prx` (dBm), `comms.dl_noise` (dBm), `comms.pol_loss` (dB).
Entity `antenna`: `comms.ant_gain` (dBi toward the ground station, stowed loss
included), `comms.ant_angle` (rad [deg], dipole axis to line of sight, 90 =
broadside), `comms.gs_b[3]` (unit vector sat -> ground station in body frame),
`comms.fade` (dB: peak gain - actual gain + polarization loss).
Entity `gs.rotator`: `comms.rot_az`, `comms.rot_el` (rad [deg]),
`comms.point_err` (rad [deg]), `comms.point_loss` (dB), `comms.rot_state`
(enum park | preposition | track).

The budget channels are computed every step, also with the satellite below
the horizon (geometric values, no Earth blockage), so they stay finite (NaN
would break the determinism check). Use `gs.in_view` / `comms.link_up` to gate.

kB = 1000 bytes. Units `dB`, `dBm`, `dBi`, `kB`, `bit/s` are not in the units
table, so they are stored as-is.

## Events
Kind `comms`: SF changes while in view; a pass summary at LOS with `data =
{duration, link_up, capacity_kB, downlinked_kB, best_margin, fast_sf_time,
max_el, worst_fade, worst_dipole_loss, worst_pol_loss, max_point_err, aos}`
(SI: s, rad, dB). The last summary is also `CommsModule.last_pass`.

## Python API (no server endpoints)
`sim.module("comms").add_item(kind="log"|"thumb"|"hq", size_kb=None, name=None)`
returns the item name; `list_items()` returns `[{name, kind, size_kB,
remaining_kB}]`. FIFO, drained from the head.

## Parameters
`radio.*` (satellite.yaml, existing): `freq, bw, sf` (robust SF, start value),
`sf_fast, tx_power, p_tx, p_rx, p_sleep` (`p_*_stages` are for the EPS).
New on `radio`: `pa_eff, mode, beacon_len, beacon_period, tx_duty, cr,
ldro_auto, sf_mode, sf_up_margin, sf_hyst, sf_dwell, snr_req[6], efficiency,
link_dl_only, nf, ext_noise, cable_loss, q_log_kb, q_thumb_kb, q_hq_kb,
q_init_log, q_init_thumb, q_init_hq, q_log_period`.
New on `antenna`: `null_floor, stowed_loss` (`antenna.gain` = peak gain).
Existing on `gs` (mission.yaml): `tx_power, antenna_gain, min_elev`.
New entities at the end of mission.yaml: `gs.rf` (`beamwidth,
max_point_loss, roll, pol_mode, pol_fixed, pol_iso, cable_loss, nf,
ext_noise, atm_loss`) and `gs.rotator` (`tracking, az_rate, el_rate, el_min,
el_max, park_az, park_el, preposition`).

## Model
* **Geometry**: line of sight from `gs.az/el` as an ENU unit vector. Dipole
  axis = body X, i.e. the first column of M(q_bi), rotated ECI -> ECEF (GMST)
  -> ENU. `gs_b` = M^T (sat -> gs direction in ECI).
* **Dipole**: G = G_peak + 10 log10[cos^2(pi/2 cos th) / sin^2 th], never below
  `antenna.null_floor`. Stowed (`sc.deployed` false): G = G_peak -
  `stowed_loss`, no pattern.
* **Rotator**: target = satellite az/el while `gs.in_view`; (AOS azimuth,
  `gs.min_elev`) when the next AOS is within `preposition`; park otherwise.
  Each axis moves toward the target by at most rate x dt; azimuth the short
  way round, elevation clamped to [el_min, el_max]. The zenith keyhole falls out
  of the azimuth rate limit. Pointing loss = min(12 (err / beamwidth)^2,
  max_point_loss).
* **Polarization** (`pol_mode = computed`): dipole axis and Yagi element axis
  (horizontal, perpendicular to the rotator boresight, rolled by `roll`), both
  projected on the plane normal to the true line of sight, angle psi between
  them. PLF = cos^2 psi + 10^(-pol_iso/10) sin^2 psi, so the loss is at most
  `pol_iso`. `fixed`: constant `pol_fixed`.
* **Budget** (same path both ways, reciprocal antennas):
  common = G_dip + G_yagi - FSPL - atm_loss - L_pol - L_point - cable_sat - cable_gs.
  P_rx,gs = radio.tx_power + common; P_rx,sat = gs.tx_power + common.
  FSPL = 20 log10(4 pi d f / c).
* **Noise**: N = 10 log10(k T0 B) + 10 log10(Fa + F_rx - 1) (linear factors,
  ITU-R P.372 style). `ext_noise` = Fa in dB above kT0B (0 dB = 290 K antenna,
  then N = kTB + NF). The ground station gets 10 dB (city) and the satellite 3 dB.
* **Margin** = SNR - `snr_req[SF - 7]`.
* **SF selection** (`sf_mode = auto`): starts at `sf`. While in view, after at
  least `sf_dwell` since the last change: go to `sf_fast` when margin_fast >
  `sf_up_margin`; go back to `sf` when margin_fast < `sf_up_margin - sf_hyst`.
  Returns to `sf` at LOS. Forced modes hold the given SF.
* **Bit rate**: Rb = SF' * BW / 2^SF * 4 / (4 + CR), with SF' = SF - 2 when
  low-data-rate optimisation applies (symbol > 16 ms, `ldro_auto`). Net = Rb x
  `efficiency`. Link up = in view and downlink margin > 0 and (uplink margin
  > 0 or `link_dl_only`). Capacity integrates the net rate while the link is up,
  whether or not there is data.
* **Queue**: items queued at start (`q_init_*`), plus a log item every
  `q_log_period`. Drained at the net bit rate while the link is up, the queue
  is not empty and `mode = downlink`.
* **Power**: P_tx,dc = max(0, p_tx - 1 W / pa_eff) + P_rf / pa_eff (exactly
  `p_tx` at 30 dBm; 1.0 W at 20 dBm with pa_eff 30 %). `off`: p_sleep, tx 0.
  `beacon`: TX for the overlap of the step with the windows [k P, k P + L) in
  MET, RX otherwise. `downlink`: as beacon, but while downlinking TX fraction =
  `tx_duty` (beacons suspended). p_demand = f_tx P_tx,dc + (1 - f_tx) p_rx;
  p_rf = f_tx P_rf.

## Assumptions (all `# ASSUMED` in YAML)
Antenna null floor -20 dBi; stowed loss 20 dB; Yagi gain 12 dBi (phase 1),
beamwidth 36 deg, max pointing loss 25 dB; cross-polar isolation 20 dB; fixed
pol loss 3 dB; ground cable 2 dB, NF 2 dB (masthead LNA), city noise 10 dB;
atmospheric loss 0.5 dB; satellite NF 6 dB, external noise 3 dB, cable 0.5 dB;
rotator 6 deg/s az, 3 deg/s el, el 0..90 deg, park (0, 0), pre-position 180 s;
SF switch up at 4 dB margin at SF7, hysteresis 3 dB, dwell 30 s; efficiency
60 %; PA efficiency 30 %; beacon 1 s every 60 s; TX duty 80 %; item sizes
log 2 kB, thumbnail 15 kB, HQ image 300 kB; initial queue 1 log, 2 thumbs, 1 HQ;
a log every 90 min.

## Not handled
* Faraday rotation and ionospheric scintillation (linear-linear link: Faraday
  rotation at 435 MHz would add a slowly changing polarization angle).
* Earth blockage / terrain / buildings beyond `gs.min_elev`; multipath.
* Rotator cable-wrap limits, flip mode (el > 90), acceleration, backlash; the
  rotator reaches its target exactly when within one step's slew.
* Cable loss before the ground LNA does not raise the noise figure.
* Antenna pattern near the satellite body/wings (only the null floor), and the
  stowed antenna has no pattern.
* SF changes are assumed to be coordinated instantly between both ends; uplink
  uses the same SF as the downlink.
* `efficiency` and `tx_duty` are independent (the drain rate uses
  `efficiency`, the power uses `tx_duty`).
* Duty cycle within a 1 s step is a fraction, not a switched waveform.
* A partial step after the queue empties is still counted as TX time.
