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
New on `antenna`: `null_floor, wrap, stowed_loss` (`antenna.gain` = peak gain).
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
  wrap loss (`antenna.wrap`: spiral 10 dB, belt 20 dB, custom `stowed_loss`), no pattern.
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
* **Power**: P_tx,dc = max(0, p_tx - 1 W / eta) + P_rf / eta with
  eta = max(pa_eff, 1 W / p_tx) (exactly `p_tx` at 30 dBm; 1.0 W at 20 dBm with
  pa_eff 30 %; batch 2: a p_tx below 1 W / pa_eff means a better PA instead of
  clamping to the same draw). `off`: p_sleep, tx 0.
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

# Phase 11: full link budget, ionosphere, polarization options, packets

Files: `modules/comms.py`, `physics/link.py` (Friis noise, polarization helpers),
`physics/iono.py` (TEC, pierce point, Faraday), `physics/lora.py` (fixed framing,
airtime, PER). Rate and order unchanged (1 s, 70). New inputs: `att.w_b` (packet
samples), parameters `iono.*`, `env.mag.degree` (IGRF at the pierce point).

## Budget chain (both directions)
One contiguous channel block per direction, entity `link` ("Link budget"), groups
`downlink` / `uplink`. Losses are stored as positive dB.

| term | downlink (sat -> gs) | uplink (gs -> sat) |
|---|---|---|
| `tx_power` dBm | `radio.tx_power` | `gs.tx_power` |
| `tx_feed` dB | `radio.cable_loss` | `gs.rf.feed_loss + gs.rf.cable_loss` |
| `tx_gain` dBi | dipole pattern toward the gs (stowed: peak - wrap loss: spiral 10 dB, belt 20 dB, custom `stowed_loss`) | `gs.antenna_gain` |
| `tx_point` dB | 0 (pattern is in the gain) | Yagi pointing loss |
| `pol` dB | see Polarization | see Polarization |
| `fspl`, `atm`, `iono`, `scint` dB | FSPL, `gs.rf.atm_loss`, `iono.absorption` (0 when iono off), `iono.scint_margin` | same |
| `rx_gain` dBi | `gs.antenna_gain` | dipole pattern |
| `rx_point` dB | Yagi pointing loss | 0 |
| `rx_feed` dB | `feed_loss` (+ `cable_loss` when `lna_at_antenna` is off) | `radio.cable_loss` |
| `prx` dBm | sum of the above (= `comms.dl_prx`) | (= `comms.ul_prx`) |
| `t_sys` K, `nf_sys` dB, `noise` dBm | ground chain | satellite chain |
| `snr`, `snr_req`, `impl`, `margin` dB | `gs.rf.impl_loss` | `radio.impl_loss` |

`margin = snr - snr_req[SF] - impl`; `comms.margin` = `comms.dl.margin`,
`comms.ul_margin` = `comms.ul.margin`. The SF switch uses the downlink margin at
`sf_fast` including the implementation loss.

## Noise (Friis)
Referenced at the first active stage input (after `rx_feed`, which the signal chain
also subtracts): `T_sys = T_ant / L + (1 - 1/L) T0 + T_e(stages)`, N = k T_sys B.
`T_ant = t_sky + T0 10^(Fa/10)` (Fa = `ext_noise`, ITU-R P.372).
Ground, `lna_at_antenna` on: L = feed_loss; stages LNA (`nf`, `lna_gain`), coax
(`cable_loss` at T0), receiver (`rx_nf`). Off: L = feed_loss + cable_loss; stages
LNA, receiver. Satellite: T_ant = T0 10^(radio.ext_noise/10), L = `radio.cable_loss`,
stage receiver (`radio.nf`). `nf_sys` = noise figure of everything behind the antenna
terminals, so a lossy cable before the LNA shows up dB for dB.
Change vs phase 10: the old model took the 2 dB ground cable off the signal but not the
noise; with the default masthead LNA the downlink margin is ~1.7 dB higher before the
new implementation loss (1 dB) and scintillation margin (1 dB).

## Ionosphere (`iono.*`, switch `iono.enabled`)
Pierce point of the gs -> sat line at `shell_height` (spherical Earth),
local solar time there (Sun right ascension and GMST), geomagnetic latitude from the
IGRF dipole terms. VTEC = solar_activity [vtec_night + (vtec_day_peak - vtec_night) D]
cos(lat_m) / cos(lat_m,gs), D = cos(pi (lst - peak_hour) / day_width) inside the bulge,
0 outside. STEC = VTEC x single-layer mapping 1/sqrt(1 - (R cos el / (R + h))^2)
x `frac_below_sat`. Faraday: Omega = 2.36e4 B_par STEC / f^2 with B_par = IGRF field
(degree `env.mag.degree`) at the pierce point along the gs -> sat direction. Computed
while in view; out of view `comms.vtec` is the gs-zenith value and STEC, Omega are 0.
Channels (entity `gs.rf`, group ionosphere): `comms.vtec`, `comms.stec` (TECU),
`comms.faraday_deg` (deg), `comms.b_par` (uT), `comms.pol_angle_deg` (downlink
mismatch, geometry + Faraday, -90..90), `comms.pol_geom_deg`.

## Polarization (`gs.rf.pol_rx`, `gs.rf.pol_tx`)
Signed geometric angle psi from the ground H element (horizontal, normal to the
boresight, rolled by `roll`) to the dipole axis, both projected on the plane normal to
the line of sight, right-handed about gs -> sat. Faraday rotation is right-handed about
the field, so about that line it is the same for both directions (non-reciprocal):
downlink mismatch psi + Omega, uplink psi - Omega. PLF = cos^2 + 10^(-pol_iso/10) sin^2.
* `single_linear`: one Yagi, both directions on it.
* `dual_linear`: H and V (= H + 90 deg) Yagis, separate receivers. `comms.dl.prx_h/_v`,
  `comms.dl.branch` (stronger, used for the 1 s budget). Packets: either receiver may
  decode, P_ok = 1 - PER_H PER_V with independent draws. Uplink on `pol_tx` H, V or
  circular (both Yagis through a hybrid: 3 dB + `ar_loss`).
* `circular`: 3.01 dB + `ar_loss` both ways, no Faraday or geometry effect.
* `pol_mode = fixed` still overrides everything with `pol_fixed`.

## Packets (`radio.packet_link`, default on)
Framing is fixed in `physics/lora.py` (owner's decision): 255-byte payload (4-byte
fragment address + 251 bytes of item data), explicit header, CRC on, 8-symbol
preamble, LDRO by `radio.ldro_auto`. Airtime from the Semtech formula
(SF7 full packet 399.6 ms, SF10 2295.8 ms at 125 kHz, CR 4/5).
* While `radio.mode = downlink`, the link is up and data is queued, packets go back to
  back with a listen gap of airtime (1 - tx_duty) / tx_duty after each one; beacons are
  suspended. A packet started keeps its SF and is always completed (also across
  LOS or a mode change).
* Inside each packet the dipole gain and polarization are re-evaluated every
  `radio.link_sample` (first sample half an interval after the start; at least one per
  packet). The attitude at a sample is propagated back from the step end with the
  body rate `att.w_b`; the other terms are this step's values. Out of view every sample
  fails. The packet is lost with PER(worst margin), PER = logistic centred at 0 dB,
  90 % -> 10 % over `radio.per_width_db`, drawn from the seeded `comms` RNG.
* Queue items are split into 251-byte fragments. Order: new fragments of the head
  item, then its lost ones (re-sent after the rest of the item), then the next item.
  An item is complete when every fragment arrived. Radio off or packet model switched
  off mid-packet: that fragment goes back for a re-send.
* `comms.bitrate` = item data per airtime x tx_duty at the active SF (no losses);
  `comms.throughput` = data actually received over the step. `pass_kB` integrates
  `bitrate` while the link is up (capacity, as before).
* Off: the phase-10 bit-rate model (raw rate x `radio.efficiency`, drained in bytes).
Channels (entity radio, group packets): `comms.pk_sent`, `pk_lost`, `pk_retried`
(totals), `comms.pass_pk_sent/_lost/_retried`, `comms.per` (pass so far),
`comms.per_model` (PER curve at the current margin), `comms.throughput`,
`comms.pk_margin` (worst margin of the last packet), `comms.pk_airtime`.
Events (kind comms): "Drop burst: N packets lost in a row ..." (level warn) when at
least `radio.drop_burst` consecutive packets were lost; the pass summary adds
`packets_sent, packets_lost, packets_retried, per, throughput, max_faraday`.
`list_items()` adds `packets_total, packets_done, packets_lost` (waiting for a re-send),
`packets_resent` and `cells` (grid string, <= 400 cells: `.` pending, `o` received,
`x` lost and waiting, `r` received after a re-send).

## Performance
Bench 25,500 ticks/s (phase 10: 26,400); while in view and sending packets ~17,500 ticks/s.

## Phase 11 assumptions (`# ASSUMED` in YAML)
Implementation loss 1 dB each end; PER width 1.5 dB; link sample 0.1 s; drop burst 3;
ground feed loss 0.3 dB, LNA gain 20 dB, receiver NF 6 dB, sky 100 K, masthead LNA;
circular axial-ratio penalty 0.5 dB; ionosphere: day peak 30 TECU, night 5 TECU,
peak 14 h, bulge width 14 h, activity 1.0, shell 350 km, 60 % of the column below the
satellite, absorption 0.1 dB, scintillation margin 1 dB; atmospheric loss now tropospheric only.

## Phase 11 not handled
* The pierce-point field and TEC use a spherical Earth and a thin shell; no plasmasphere
  above the satellite, no storms, no latitude structure beyond cos(lat_m).
* Inside a 1 s step only the attitude changes between samples (range, pointing, Faraday
  and SF are the step's values).
* No uplink packets: commands still arrive instantly while `comms.ul_ok`.
* No ACK protocol or ground request traffic (the ground is assumed to report missing
  fragments); a fragment lost at the very end of a pass waits for the next pass.
* Branch switching for the 1 s budget picks the stronger branch; no combining gain (MRC).
* Satellite receiver noise uses T0 for the physical temperature of its feed.

# Phase 12: elevation-dependent losses, PASS report

* `comms.dl.atm` / `ul.atm` = `gs.rf.atm_loss` (zenith) x slant factor of a layer of
  `gs.rf.atm_height`: (sqrt((R+h)^2 - (R cos el)^2) - R sin el) / h (`atm_slant`).
* `scint` = `iono.scint_margin` (zenith) x `iono.mapping_function(el, shell_height)` ^
  `iono.scint_exp`. Both use max(el, 0).
* PASS report: while in view one row per comms step (`PASS_COLS`: met, el, margin,
  ul_margin, sf, snr, pol_angle, pol_geom, faraday, pol_loss, branch, pass packet counts,
  per_model, throughput, point_loss, dipole_gain, atm, scint, link_up; angles in deg);
  at LOS the pass summary + rows go to `pass_log` (last `PASS_KEEP` = 30). `GET
  /api/passes` (summaries, incl. the pass in progress), `GET /api/passes/{n}` (rows).
