# ADCS, attitude dynamics, magnetic field (Phase 2, branch phase2-adcs)

## Modules
| name | file | rate | order | role |
|---|---|---|---|---|
| `magfield` | modules/magfield.py | 1 s | 25 | geomagnetic field at the satellite (ECI), held between steps |
| `adcs` | modules/adcs.py | 1 s | 35 | sensors, mode logic, controllers, magnetorquer command, power |
| `attitude` | modules/attitude_dynamics.py | 0.1 s | 40 | rigid-body dynamics (or `ideal` kinematics), body-frame vectors |

Physics helpers: `physics/magfield.py` (IGRF-14, degree <= 8, and tilted dipole),
`physics/attmath.py` (scalar quaternion/DCM helpers, `Pointing` targets shared
by the controller and the ideal model).

## Channels
Kept ids: `att.q_bi att.w_b att.sun_b att.nadir_b att.vel_b att.preset`
(`att.preset` = mode the attitude follows), `adcs.mode adcs.mtq_dipole adcs.p_demand`.

New, truth (`truth_only`): `env.b_eci[3]`, `env.b_mag` (uT), `att.b_b[3]`,
`att.rate`, `att.tau_mtq[3]`, `att.tau_dist[3]` (uN*m), `att.h` (N*m*s),
`att.e_kin` (internal), `adcs.point_err`, `adcs.att_err` (deg, 0 in off/detumble).

New, measured: `adcs.mag_b[3]` (uT), `adcs.gyro_b[3]`, `adcs.rate` (deg/s),
`adcs.css[3]` (photodiodes, % full scale), `adcs.sun_b[3]`, `adcs.sun_valid`,
`adcs.tau_cmd[3]`, `adcs.detumbled`, `adcs.mtq_on_until` (internal, s J2000).

`adcs.p_demand` (mW at the load) = 0 in `off`, else `p_sensors` +
`mtq_power` * sum_i |m_i|/m_max * `mtq_on_frac`. Stages are applied by EPS.

## Parameters
`env.mag.*` (mission.yaml, new entity): `model` igrf|dipole, `degree` 1..8.
`att.*` (satellite.yaml, new entity): `model` dynamic|ideal, `tipoff_rate`
(restart), `res_dipole`, `cp`, `dist_torque`, `gravity_gradient`, `aero`.
`adcs.*`: `mode` (replaces `attitude_preset`), `detumble_next`, `sun_axis`,
`spin_axis`, `spin_rate`, `mtq_on_frac`, `cam_nadir_angle`, `cam_azimuth`,
`target_frame/repr/euler/q`, `bdot_tau`, `detumble_rate/hold`, `pd_period`,
`pd_zeta`, `att_knowledge_err`, `mag_noise`, `gyro_noise`, `gyro_bias`,
`css_axes`, `css_noise`, `css_min` (plus existing power params).
Inertia from `sc.inertia_deployed|stowed` by `sc.deployed`.

## Models
* Field: IGRF-14 Schmidt coefficients (2025.0 and 2030.0 columns, linear in
  time), Gauss-normalised Legendre recursion, ECEF via GMST. Matches ppigrf
  (full degree 13) within ~60 nT at degree 8. `dipole` = degree-1 closed form.
* Dynamics: I dw/dt = tau - w x Iw, dq/dt = q (x) (0,w)/2, RK4 at 0.1 s with
  torque held over the step, quaternion renormalised. Inertia change keeps
  body angular momentum. Torques: m x B (inside the on-window), 3 mu/r^3 u x Iu,
  m_res x B, (cp - com) x F_drag with F = 1/2 rho v^2 m/BC, constant.
* Sensors: magnetometer = truth + white noise, sampled at the end of the
  period (torquers off); gyro = truth + bias (drawn at start) + noise; 3
  cosine photodiodes, estimate = sum I_k n_k normalised, valid when sunlit and
  sum >= `css_min`.
* Controllers (1 Hz): detumble B-dot m = -(I_mean/bdot_tau) dB/dt / |B|^2
  (torque = -I_mean/tau * w_perp). Pointing PD tau = -Kp 2 q_err,vec - Kd (w_gyro - w_target),
  Kp = I wn^2, Kd = 2 zeta I wn; `sun` uses tau = Kp (a x s) - Kd w (rate damping
  only in eclipse); `spin` tau = -Kd (w - rate*axis). Allocation m = B x tau / |B|^2
  with the measured B, uniformly scaled to `mtq_dipole`. Detumble done when the
  gyro |w| stays < `detumble_rate` for `detumble_hold`; then `detumble_next`.
* Targets: nadir = LVLH (x along-track, z nadir, y = z x x); comms_cam in LVLH:
  Z = (sin a cos p, sin a sin p, cos a), X = (sin p, -cos p, 0), Y = Z x X
  (a = cam_nadir_angle, p = cam_azimuth): X horizontal, Y upward; sun = triad
  (sun_axis to Sun, Z or Y towards nadir); target = Euler 3-2-1 or quaternion in
  LVLH or ECI.
* `att.model = ideal`: pointing modes snap to the target, spin rotates
  kinematically, detumble holds still, off tumbles freely; no magnetorquer power.

## Observed performance (default config, seeds 1-3)
* Detumble from 5 deg/s: complete (|w| < 0.5 deg/s for 60 s) after 16-37 min;
  final rate ~0.13-0.18 deg/s (~2x orbit rate, the B-dot limit). The component
  of w along B can only be removed as B turns, which is why it takes tens of
  minutes rather than the ~10 s torque-limited figure.
* `sun` (+Y): sunlit median error 22-28 deg, p90 64-78 deg; does not settle.
* `comms_cam`: median primary-axis error 52-60 deg, p90 ~130 deg; does not
  converge. The same PD with a fully actuated torque settles to ~2.5 deg, so the
  limit is magnetorquer-only under-actuation (+ residual dipole), not a bug.
  Lower gains (pd_period 1500-3000 s) are worse (disturbance-dominated); higher
  (100-300 s) are not better.

## Assumptions (all `# ASSUMED` in YAML)
tip-off 5 deg/s random direction; residual dipole 1e-4 A*m^2 per axis (0.9e-3 per
axis made the tiny-inertia satellite a compass and prevented detumble);
cp (0, 3, 0) mm; torquer on-fraction 80 %; B-dot tau 240 s (near the
2n(1+sin xi) optimum; 60 s locks the spin onto the field line); PD period
600 s, zeta 0.9; knowledge error 1 deg; magnetometer 0.1 uT; gyro noise
0.01 deg/s, bias 0.02 deg/s; CSS on +X,+Y,+Z, 1 % noise, valid >= 20 %;
cam azimuth 0 (looking forward); detumble_next stay.

## Not handled
* No attitude estimator (TRIAD/EKF): pointing uses truth + white knowledge noise.
  CSS output is not used by the controller.
* 3 photodiodes on +X/+Y/+Z see only one octant; estimate is biased elsewhere.
* Magnetometer not corrupted by torquer field (assumes sampling in the off window).
* No albedo on CSS, no co-rotating atmosphere, no solar-radiation torque,
  no flexible wings, no wing-deploy transient beyond the momentum-conserving
  inertia swap.
* Field held for 1 s (satellite moves ~7.6 km; error << 1 %).
* Pole singularity of the spherical-harmonic evaluation is clamped, not handled.
* `adcs.mode` (param) and the active mode (channel) can differ after an automatic
  `detumble_next` transition.

## Phase 6: mode set, hold family, sequencer (supersedes the mode lists above)
**Modes** (`adcs.mode`): `off` (ADCS unpowered, free tumble), `detumble` (B-dot),
`level_hold` (default), `prograde`, `retrograde`, `manual`. Removed: sun, spin,
nadir, target, comms_cam, field_lock and their parameters (sun_axis, spin_*,
cam_*, target_*, fl_*, pd_*, detumble_x_*) and `adcs.lock_field_angle`.
* **Hold family**: body X (antenna) on the orbit normal, side `adcs.x_side`
  (+normal = r x v); +Z pitched about X in the orbit plane, `th` from nadir towards
  the velocity side: level_hold `adcs.level_pitch` (60 deg), prograde +90 (Z along
  the track, thrust forward), retrograde -90. Target = LVLH frame times a constant
  rotation; the rate error is taken relative to the rotating target (orbit-rate
  feed-forward). PD on the error quaternion with separate gains for pitch (about
  body X: `hold_period`, `hold_zeta`) and body Y/Z (`level_period`, `level_zeta`);
  m = B x tau / |B|^2, uniform saturation.
* **Residual-dipole compensation**: constant command -`res_dipole_comp` x
  `att.res_dipole` / `mtq_on_frac` (time average cancels the fraction; models
  in-orbit calibration), in detumble and the hold modes.
* **manual**: `adcs.manual_x/_y/_z` = negative | off | positive at
  `adcs.manual_drive` x `mtq_dipole`; nothing else runs (no compensation).
* **Detumble**: plain B-dot (the phase-5 X-level bias was removed: it stretched
  detumble from ~20 min to ~4 h on 2 of 3 seeds). On completion the ADCS sets the
  `adcs.mode` parameter itself to `detumble_next` (level_hold | stay), so the
  commanded and active modes no longer differ.
* **Ideal model** follows the same targets exactly (manual: dynamics + commanded
  dipoles).
* Channels: `adcs.pitch_err` (Z+ off-nadir angle minus target; unaffected by a
  turn about the vertical), `adcs.cam_axis_err` (full Z+ pointing error),
  `adcs.point_err` (= cam_axis_err, kept for the UI), `adcs.att_err`,
  `adcs.x_horizon_angle`, `adcs.x_normal_angle`, `adcs.cam_off_nadir`,
  `adcs.cam_sun_angle`.

### What limits the hold family (tuning session, phase 6)
* At each instant only torque perpendicular to B exists. Body-rate error along B
  can only be removed as B turns (~2x orbit rate), and a stiff loop makes it
  worse: killing the perpendicular rate quickly just drags the rate error along
  with B ("parallel transport"), so it never decays. Started exactly on target with
  no noise or disturbances, equal gains with periods of 100-600 s diverge within an
  orbit; 3000-6000 s hold. Stiff pitch (100 s) + slow Y/Z (4000 s) is stable
  without disturbances, but any pitch torque leaks into the along-B direction
  when B is not exactly perpendicular to X, and the slow loop cannot reject the
  remaining ~1e-10..1e-9 N*m (aero pitch torque, 10 % residual dipole, gyro bias).
* Residual-dipole compensation fixed detumble (16-20 min) but not the hold.
* Best found (defaults): equal gains, 400 s, zeta 0.9. Acceptance (seeds 1-3,
  3 orbits level_hold after detumble, then 1.5 orbits each prograde and
  retrograde, 0.5 orbit level_hold again; first 10 min after a switch excluded),
  fraction of time with X within 30 deg of horizontal AND |pitch_err| < 20 deg:
  level_hold 57-59 %, prograde 39-62 %, retrograde 38-48 %, back to level_hold
  49-64 %. X-level alone 67-95 %, pitch alone 49-77 %. The full Z+ error (incl.
  the turn about the vertical) has medians of 40-80 deg. The target ("large majority")
  is NOT met.
* Not tried: an attitude/rate estimator with gyro-bias estimation, time-varying
  (B-dependent) gains or a periodic LQR, scheduling pitch manoeuvres for when B is
  perpendicular to X, a smaller aero lever arm (att.cp is ASSUMED 3 mm).

## Phase 8: slew planner, manual by body axis, "ADCS tuning" group
* **Damping** (detumble, and the hold-mode damp stage): scheduled on the rate ACROSS the
  field |w x B|/|B|: zero below `deadband`; soft B-dot (gain I/`bdot_tau`, capped at
  `auth_soft` x mtq_dipole) below `rate_slow`; strong (dipole along w x B, largest axis at
  `auth_strong` x mtq_dipole) above `rate_fast`; linear taper between.
* **Hold modes**: damp stage while the rate relative to the target exceeds
  max(`damp_rate`, `slew_rate` + `slew_band`); else, outside `capture_cone`, the
  two-rotation planner: (1) "slew X" about n1 = B x (x_target - x_body) until X is within
  half the cone of its target, (2) "slew pitch" about body X. Each: desired rate about the
  axis = sign(angle) min(`slew_rate`, sqrt(a |angle|)), a = torque available about the axis
  / inertia (half the deceleration as braking margin); rate error tracked at full
  authority (proportional within `slew_band`) plus the soft B-dot. Inside the cone: the
  phase-6 soft PD (`hold_period`, `hold_zeta`, `level_period`, `level_zeta`). Stage in
  `adcs.stage` (damp, slew X, hold, slew pitch).
* **Manual** (`adcs.manual_kind`): `torque`: `manual_x/_y/_z` (negative/off/positive) set
  a desired torque about body axes; m = B x tau / |B|^2 scaled so the largest axis is
  `manual_drive` x mtq_dipole. Only the part perpendicular to B exists, so when an axis has
  less than full authority the achieved torque also has components on the other axes.
  `rate`: track `manual_rate_x/_y/_z` (deg/s) with the same projected torque, proportional
  within `slew_band`, nothing within `deadband`; all zero = stop.
* Channels: `adcs.auth[3]` (sqrt(1 - B_i^2/|B|^2)), `adcs.rate_err[3]` (commanded minus
  actual; hold modes vs the rotating target), `adcs.att_err_axis[3]` (rotation vector of
  the hold error), `adcs.tau_cmd[3]` (requested), `adcs.tau_ach[3]` (m x B_measured, while on).
* All tuning parameters are in the group "ADCS tuning": rate_fast 1.0 deg/s,
  rate_slow 0.3 deg/s, auth_strong 100 %, auth_soft 20 %, deadband 0.05 deg/s,
  bdot_tau 240 s, damp_rate 1.0 deg/s, capture_cone 20 deg, slew_rate 0.5 deg/s,
  slew_band 0.3 deg/s, hold/level period 400 s, zeta 0.9.
* Light check (start deployed, seeds 1-3): manual torque +X / +Y / +Z for 20 s from rest:
  rates (6.5, 5.0, -0.5), (4.2, 7.3, 1.4), (0.9, -1.1, 7.9) deg/s, i.e. 79 / 86 / 98 % of
  the rate about the commanded axis. Manual rate 2 deg/s about Z: 1.94 after 10 s,
  1.96-2.01 after; released: falls to 0.43 deg/s within 10 s, then stays (that part is
  along B). Residual 2 deg/s: detumble 2 -> ~1 deg/s in 2 min, < 0.5 after 15 / 28 min;
  level_hold 2 -> ~1.0 deg/s in 2-10 min, then stays ~1.0 for 30 min. Slew from 107-126 deg:
  the capture cone was NOT reached in 1 h on any seed. Default 5 deg/s detumble now takes
  52 min (was 16 min with phase-7 thresholds 5/3 deg/s): strong damping at 1 deg/s
  across the field leaves the rest of the spin along the field line.
* Tabled: the slew planner does not converge (rate along B is left over and the
  planner re-plans every second as B moves); a planner that waits for authority on its
  axis and a hold-down of the along-B rate need more than a light change.

## Phase 7: magnitude scheduling (full torquer authority far from the target)
* **Units check**: `adcs.mtq_dipole` is A*m^2 (SI, scale 1); `adcs.tau_cmd` and
  `att.tau_mtq` are stored in N*m and shown in uN*m. The tiny readings were real:
  the linear 400 s law asked for ~1e-7 N*m at 1.4 deg/s, i.e. ~2e-3 A*m^2.
* **Detumble**: gentle B-dot plus a full-authority term along w x B (gyro rate x
  measured field), scaled so the largest axis is at `mtq_dipole`. Blend weight from
  the rate component PERPENDICULAR to B: 0 below `rate_slow` (3 deg/s), 1 above
  `rate_fast` (5 deg/s). Scheduling on the total rate failed: full authority at a few
  deg/s killed the perpendicular rate at once and locked the remaining spin onto the
  field line (10 -> 4.8 deg/s, then stuck for 3 h).
* **Hold modes**, three stages (`adcs.stage`): `damp` when the rate relative to the
  rotating target exceeds `damp_rate` (1.5 deg/s): the detumble law on that rate;
  `slew` when the attitude error exceeds `capture_cone` (20 deg): track a body rate
  of `slew_rate` (1 deg/s) about the error axis at full authority, scaled down when
  the perpendicular rate error is within `slew_band` (0.3 deg/s), plus the gentle
  B-dot term; `hold` inside the cone: the phase-6 linear law. Set capture_cone to
  180 deg to disable slewing.
* Light check (10 deg/s tumble, seed 1-2, default config, start deployed): peak
  commanded dipole 0.050 A*m^2 (full) in both modes. Detumble: rate < 0.5 deg/s
  after 20 min. level_hold: rate < 0.5 deg/s after 14 / 52 min, capture cone first
  reached after 13 / 22 min, but the slew/hold do not settle: the attitude keeps
  leaving the cone (mostly in `slew`, full Z error 10-150 deg over 3 h). The rate
  along B is the limit, as in phase 6; a fast arrest of a tumble to << 1 deg/s in
  tens of seconds is not possible with torque only perpendicular to B.

## Phase 5 additions (superseded in phase 6; kept for history): `field_lock` mode, detumble X bias
* **`field_lock`** ("Field lock: antenna level, camera to horizon"), `adcs.mode` index 7.
  The lock axis L lies in the body Y-Z plane, `fl_lock_angle` (35 deg) from +Z towards
  `fl_lock_side` (-Y). Per control period:
  m = `fl_lock_strength`*mtq_dipole*L (compass: L aligns with +B)
  - (I_mean/`fl_damp_tau`) dB/dt/|B|^2 (damps the compass swing)
  + B x tau_roll/|B|^2, with tau_roll = Kr (X x h_b) - Kdr (w.B^)B^, h = +orbit normal,
  Kr = I wr^2, Kdr = 1.8 I wr, wr = 2 pi/`fl_roll_period`. The roll term only acts
  through the part of the torque that is perpendicular to B, so it is weak and slow.
  With L on a field ~25 deg off nadir (north) at mid northern latitudes, the camera
  sits ~60 deg off nadir looking north on the northbound half of the orbit; elsewhere
  the camera angle follows the field and varies widely.
  Ideal model: triad with L exactly on B and X as close as possible to +orbit normal.
* **Detumble bias** (`detumble_x_normal`, default on): blended in linearly as the gyro
  rate falls from 2x to 1x `detumble_rate`; adds B x tau/|B|^2 with
  tau = Kp (X x h_b) - Kd (w - n_orb X) (pointing PD gains), so the leftover spin
  tends to be about X with X towards the orbit normal. Plain B-dot above 2x detumble_rate.
* New truth channels (every mode, 1 Hz): `adcs.x_horizon_angle`, `adcs.x_normal_angle`,
  `adcs.cam_off_nadir`, `adcs.cam_sun_angle`, `adcs.lock_field_angle`. In `field_lock`,
  `adcs.point_err` = lock-to-field angle and `adcs.att_err` = error vs the ideal triad.
* Light check (seeds 1-2, ~2 orbits after detumble, PHASE2 module set): lock-to-field
  median ~1 deg, X from orbit normal median ~45 deg (p90 ~80), X from horizontal median
  ~12 deg, rate ~0.5 deg/s, ADCS power ~75 mW mean (lock dipole always on). Ideal: X
  from orbit normal median ~7 deg (B is not perpendicular to the orbit normal
  everywhere). Detumble with the bias: 30-35 min (unchanged); X from orbit normal
  ~50 deg afterwards vs ~65 deg without.
* Assumed: all `fl_*` defaults and `detumble_x_normal` (marked in YAML).
* Not handled: in `ideal` field_lock the field is held for 1 s, so `att.w_b` from the
  finite difference is spiky (0 for 9 ticks, then a jump); the X sign is fixed to
  +orbit normal (no flip to the nearer side); camera looks south on the southbound half.

## Phase 11: attitude estimator (`adcs.estimator`)
* `truth_noise` (default, as before): controllers use the true attitude rotated by
  `att_knowledge_err` noise and the raw gyro.
* `estimator`: `physics/estimator.py` `Mekf`, a multiplicative EKF on attitude + gyro bias,
  run in the ADCS step (1 Hz) before the controllers; they use its attitude and the
  bias-corrected gyro (detumble, SAS, hold, manual rate). Each step: propagate with the
  mean of the previous and current gyro samples (minus the bias estimate); then
  * field + Sun available: TRIAD restart at the first fix (`est_triad_init`), afterwards
    sequential updates magnetometer (`est_mag_sigma`) and Sun (`est_sun_sigma`):
    status `sun-aided`;
  * no sun vector: `est_mag_eclipse` on -> magnetometer-only update (`mag-only`), off
    (default, as the brief asked) -> gyro propagation only (`gyro-only`);
  * before the first fix: `init` (the wrong initial guess, `est_init_err` about a random axis).
  References: `env.b_eci` (onboard field model = the truth model here) and `env.sun_eci`;
  the sun vector needs full sunlight (`env.sun_fraction` > 0.99) and at least two lit
  photodiodes (> `est_css_lit`); with orthonormal diodes the lit ones give their components
  directly and an unlit one is <= 0, so the unit length fixes it (`css_sun_vector`). The old
  `adcs.sun_b` estimate (sum I n) is unchanged and not used by the filter.
  Process noise: `gyro_noise` (white) and `est_bias_walk`; initial bias sigma `gyro_bias`.
  ADCS mode `off` (unpowered) drops the filter; it restarts when powered.
* Channels (group `estimator`): `adcs.q_est[4]` (attitude the controllers use, either mode),
  `adcs.est_err` (truth: angle to the true attitude), `adcs.est_sigma` (filter 1-sigma, largest
  axis), `adcs.bias_est[3]`, `adcs.bias_err` (truth), `adcs.est_status` (truth_noise | init |
  sun-aided | mag-only | gyro-only). `adcs.gyro_b` stays the raw reading.
* ADCS bench summary gains `est_sun_med`, `est_ecl_med`, `est_ecl_max` (knowledge error after the
  first fix, sunlit / eclipse) and `sun_aided` (%).
* Check (bench worker, detumble then level_hold, 2 deg/s tip-off, 1.5 h, seeds 1-3):
  truth_noise 0.8-1.5 deg sunlit / 1.3-1.6 deg eclipse (max 4.6-4.8); estimator 0.4-0.5 deg
  sunlit / 1.0-2.1 deg eclipse median, max 1.9-2.7 deg (gyro-only drift), sun-aided 18-29 % of
  the time; with `est_mag_eclipse` 0.3-0.5 / 0.2-0.3 deg (max 0.6-1.1). Detumble times unchanged;
  the hold error (does not converge) is the same in every setting. Test: 40 deg wrong start,
  no TRIAD -> 0.33 deg after 600 s sun-aided; gyro bias 0.035 -> error 0.0008 deg/s.
  Cost: ~150 us per ADCS step with the filter on (bench ~18 000 ticks/s; default mode unchanged).
* Assumed: initial guess 30 deg off, field 1 deg, Sun 3 deg, bias walk 1e-4 deg/s/sqrt(s),
  photodiode lit above 5 %.
* Not handled: no albedo on the sun sensors, no magnetometer calibration / torquer coupling,
  the field reference equals the truth model (no model error unless injected as a bias
  fault), single 1 Hz rate, no outlier rejection beyond the TRIAD start.

# Phase 12: sensors and estimator

* `adcs.css_axes`: 1..12 comma-separated signed body axes (`+X,-X,+Y,-Y,+Z,-Z`), live;
  `adcs.css` has size 12 (`CSS_MAX`), the configured diodes first, the rest 0. An
  unparseable value is logged and the previous diodes are kept.
* Magnetometer reading = quantise(misalign(B) * (1 + mag_scale) + mag_bias +
  mag_bias_rand * u + noise), u and the misalignment axis drawn at mission start from a
  separate RNG stream (seed, 0x6D61), so the sensor noise sequence is unchanged.
* Estimator: propagate on the gyro every step; magnetometer vector update whenever it
  reads anything (dropout -> gyro-only); when sunlit (sun fraction > 0.99 and any diode
  above `est_css_lit`) each diode is a scalar update y = n . R^T s (H = n^T [h x]); a diode
  below the threshold whose predicted reading is above it is updated towards its reading.
  Scalar sigma = sqrt(sin(est_sun_sigma)^2 + css_noise^2). TRIAD start (`est_triad_init`)
  needs a full sun vector: `css_sun_vector` (least squares on the lit diodes; with lit
  normals in a plane the out-of-plane part from the unit length, sign from the dark
  diodes; None if ambiguous). Until the TRIAD fix the status is `init`.
* Status enum: truth_noise, init, sun-aided, mag+gyro, gyro-only (`mag-only` renamed,
  `est_mag_eclipse` removed).

## Batch 2b additions

* **Field fusion** (`adcs.mag_fusion` = fused | raw). `physics/estimator.FieldKf`: state [Earth
  field in the body, magnetometer offset]. Propagated on the gyro (B <- B - (w x B) dt, the
  field's inertial turning as noise `adcs.fkf_turn`), updated with each torquer-off reading and
  with the field-model strength at the orbit position (`adcs.fkf_model_err`), which separates
  the offset from the field. When a coil fires its offset is reset to the known systematic part
  with the expected random spread. Controllers and the MEKF use the fused field
  (`adcs.b_fused`); `adcs.mag` stays the raw reading; `adcs.mag_offset_est` is the estimate.
  raw = batch 2 behaviour.
* **Flip check** (`adcs.est_flip_check`, `est_flip_angle`, `est_flip_time`): sunlit, the MEKF
  attitude is compared with TRIAD from field + Sun and restarted from it after staying off for
  `est_flip_time`; in eclipse a large field innovation re-opens the attitude covariance.
  Counter `adcs.est_resets`.
* **Gyro preset** (`adcs.gyro_part` = ISM330IS | ISM330DHCX | custom; noise = density x
  sqrt(`gyro_bw`)), **drift calibration** (`gyro_tc_cal`, `gyro_tc_residual`: the drift left
  after firmware subtracts a bench curve) and **bias tracking** (`est_bias_auto`,
  `est_temp_rate`: the filter's bias random walk raised to match the residual drift).
* **Remanence**: systematic part `mtq_rem_sys` with the sign of the degauss's last step (drive
  sign x (-1)^`degauss_steps`) plus the random part `mtq_remanence`. **Degauss time**
  (`degauss_steps` x `degauss_step`) is taken from the torquer on-time: the delivered dipole is
  scaled by (on-time - degauss time) / on-time.
* **Current loops** (`loop_k_*` uT per A at the magnetometer, `loop_a_*` loop area): solar
  array current per MPPT (p_out / v_batt), battery current, radio supply current. Fixed random
  directions per source (seeded). `adcs.loop_field`, `adcs.loop_dipole` (added to the residual
  dipole in attitude_dynamics).
* **Roll flip** (`adcs.auto_thrust_roll` = flip): in the thrust task, when the wings are more
  than 90 deg from up, +Z is inside the thrust cone and the field across body Z is at least
  `flip_authority` of the field, the X target is set to the wings-up roll; paused while the
  authority is below 80 % of that; done inside half the cone. Counter `adcs.roll_flips`.
