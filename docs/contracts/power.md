# Power, illumination and thermal (Phase 2, `power`)

Three modules replace `EpsStub` and `ThermalStub`. The `eps` and `thermal` names
and all their old channel ids are unchanged.

| module | file | rate | order | role |
|---|---|---|---|---|
| `illum` | `modules/illum.py` (+ `physics/illumination.py`) | 1 s | 45 | Sun incidence x lit fraction and Earth view factor per external surface |
| `eps` | `modules/eps.py` | 1 s | 50 | cells, MPPTs, loads, battery, heat bookkeeping |
| `thermal` | `modules/thermal.py` (+ `physics/thermal_net.py`) | 5 s (`sim.module_rates`) | 60 | 14-node network, heater thermostat |

Data flow inside a tick: attitude -> `illum` -> `eps` (reads the temperatures and
`thermal.heater_on` from the previous thermal step) -> `thermal`. Heat goes from
`eps` to `thermal` through the cumulative-energy vector `eps.heat_cum` (J per
node). `thermal` takes the difference over its own step, so every joule is
handed over exactly once, at any combination of module rates.

## External surfaces

`SURFACES = zp zm yp ym xp xm wing_xp_outer wing_xp_inner wing_xm_outer wing_xm_inner`
("outer" = the wing side that faces outward when stowed; CONTRACTS.md section 1
gives its normal).

Geometry: the body box from `sc.body_size`. The bottom plate box is
`face.ym.plate_x/z/t` below the body, and the Y- surface is its underside. Each
wing is a `hinge_len x span` rectangle hinged along the top edge of its side
face, rotated by `deploy_angle`, or by 0 when `sc.deployed` is false. A stowed
wing covers its side face: that face and the wing's inner side get no Sun, no
Earth view and no radiation to space, and an extra conductance `thermal.g_stowed`
couples the wing to the face.

Lit fraction: an n x n grid of sample points per surface (`thermal.illum_samples`,
default 12). A point counts as lit when its ray to the Sun misses every occluder:
the body box, the plate box and the other wing. For body faces the occluders are
the two wings and the plate (the body is convex). A table over Sun directions
(elevation asin(s_z), azimuth atan2(s_y, s_x), step `thermal.illum_step`, default
4 deg) is built at configure time, about 0.15 to 0.3 s. It is cached per geometry,
so toggling `sc.deployed` again is instant. At run time the lit fraction is
bilinearly interpolated and multiplied by the exact max(0, cos).

Earth view factor (per surface): differential flat plate to a sphere (Howell
catalogue). With `H = (R+h)/R` and `gamma` the angle between the normal and
nadir: `F = cos(gamma)/H^2` when the full disc is visible, 0 when the disc is
fully behind the plate, and the standard partial-view formula in between. It was
checked against Monte Carlo to 1e-3. Wings and body do not block the Earth view.
Albedo factor `cz = max(0, -sun_b . nadir_b)`, the cosine of the Sun zenith angle
at the sub-satellite point.

## Electrical model (W internally, mW displayed)

Shortwave irradiance on surface s: `G_s = S*f*illum_s + a*S*cz*F_s`
(`S = env.solar_flux`, `f = env.sun_fraction`, `a = thermal.albedo`).

* Available cell power: `P_av,s = G_s * A_cell,s * eta(T_s) * enabled_s`, where
  `eta(T) = eps.cell_eff * (1 + eps.cell_eff_tcoef * (T - eps.cell_t_ref))` and
  `T_s` is the temperature of the face or wing node.
* MPPT k (`zm ym yp` alone, `xp`/`xm` = side face + both wing sides, mapped by
  the `.mppt` parameters): `in_k = sum P_s`, `out_k = in_k * mppt.<k>.efficiency`.
* Loads, where battery-side draw = `P / eps.conv_eff^stages`:

| load | P at load | stages | heat node |
|---|---|---|---|
| obc | `obc.mode`: full -> p_active, reduced -> p_reduced, light-sleep -> (1-d) p_sleep + d p_reduced, with d = `obc.reduced_duty` | per-state params | obc |
| housekeeping | `eps.p_housekeeping` (always on) | its stages param | frame |
| adcs | channel `adcs.p_demand` | `eps.adcs_stages` (1) | frame |
| comms | channel `comms.p_demand` | `eps.comms_stages` (0) | radio, heat = P - `comms.p_rf` |
| camera | `camera.p_capture * camera.capture_duty` | `p_capture_stages` | camera |
| vat | `vat.e_pulse * vat.pulse_rate`, while `ops.vat_state` = charging (manual on: always; off: never) | `p_charge_stages` | vat |
| heater | `battery.heater_power` while `thermal.heater_on` | `heater_stages` | battery |
| burn_xp / burn_xm / burn_antenna | `burn_power` while `<entity>.burn_on` | `burn_stages` | face xp / xm / zp |

* Battery: `E_cap = capacity * v_nom` (5920 mWh). With `surplus = sum(out) - sum(draw)`:
  * When surplus >= 0, the battery accepts `min(p_charge_max, room/(eta_c dt))`.
    It accepts 0 when SOC >= `soc_max` or when T_batt < `charge_min_temp`. The
    surplus beyond that is **not extracted**: every cell is curtailed by the same
    factor `c = (draw + accepted)/sum(out)`, and the sunlight stays on the panel
    as heat.
  * A deficit is discharged with `dE = -deficit/eta_d * dt`.
  * Self-discharge is `E * self_discharge / 30 d`. It and the
    charge/discharge inefficiency heat the battery.
  * Below `soc_cutoff` every load is disconnected, the heater included (event,
    level warn). The loads reconnect above `soc_reconnect`.
  * `v_batt` comes from interpolating `battery.ocv_curve` (display only).
* Conversion loss = MPPT loss + (draw - P) over all loads. It heats `eps.loss_node`
  (default frame).
* Orbit averages: running means over the last `round(orbit.period / 1 s)` steps
  (the buffer is sized at mission start). Generation = MPPT output **available**
  (uncurtailed), and consumption = battery-side draw.
  `energy_positive = gen_avg >= cons_avg`.

Closure (tested): `int p_solar = int (p_delivered + p_conv_loss + p_batt_loss) + dE_batt`.

## Thermal model

Nodes: `zp zm yp ym xp xm wing_xp wing_xm battery obc radio camera vat frame`.

* `C_i = m_i * cp_i`. Faces and wings: `face.<f>.mass/cp`, `wing.<w>.mass/cp`.
  Internal nodes: `thermal.m_<n>/cp_<n>`. The default masses sum to `sc.mass`
  (250 g); the module logs a warning when they differ by more than 1 %.
* Links (W/K):
  * each face to the frame: `face.<f>.g_frame`
  * each wing to its side face: `wing.<w>.thermal_link`, plus `thermal.g_stowed` when stowed
  * battery to the frame: `thermal.g_battery` (MLI and standoffs)
  * obc to the frame: `thermal.g_obc`
  * radio to the Z+ face: `thermal.g_radio`
  * camera to the frame: `thermal.g_camera`
  * vat to the Z- face: `thermal.g_vat`
* Surface optics: coverage `f = min(1, A_cell/A)`, `alpha = f*alpha_cell + (1-f)*alpha_finish`,
  and `eps` likewise. The parameters sit on each face and wing entity
  (`alpha_cell, eps_cell, alpha_finish, eps_finish`). Z+ has no cells, so only
  its finish values apply.
* Heat into a surface: `Q_abs,s = G_s*A_s*alpha_s + q_IR*F_s*A_s*eps_s - P_extracted,s`,
  with `q_IR = thermal.earth_ir`. Load dissipation, losses and the heater are
  added as in the table above. RF radiated (`comms.p_rf`) leaves the spacecraft.
* Radiation to space: `k_i = sigma * sum(eps_s * A_s)` over node i's exposed
  surfaces, against a sink at `thermal.t_space`.
* Integration: backward Euler with T^4 linearised about the start of the step.
  This is unconditionally stable at any step. The linearised radiation is what
  `thermal.q_rad` reports, so `sum C dT = (q_in - q_rad) dt` holds to round-off
  (tested).
* Battery heater thermostat: on when T_batt < `heater_setpoint`, off when
  T_batt > setpoint + `heater_hyst`. Disabled by `battery.heater_enabled`. It is
  evaluated at the thermal step.

## Channels (display units)

* `illum.<s>` (-), `illum.vf.<s>` (-), `illum.albedo_cos` (-)
* `eps.p_solar` (extracted from cells), `eps.p_solar_avail`, `eps.p_bus_in`,
  `eps.p_load` (battery side), `eps.p_delivered`, `eps.p_net` (+ charging),
  `eps.p_conv_loss`, `eps.p_batt_loss`, `eps.p_curtailed`, `eps.p_gen_avg`,
  `eps.p_cons_avg`: all mW
* `eps.energy_positive`, `eps.load_cutoff`, `eps.charge_inhibit` (bool)
* `eps.soc` %, `eps.v_batt` V, `eps.e_batt` Wh
* `eps.mppt_<k>.p_out`, `eps.mppt_<k>.p_in`, `eps.panel_<s>.p_out` (electrical),
  `eps.panel_<s>.q_abs` (absorbed environmental heat), `eps.load_<name>.p_batt`:
  all mW
* `eps.heat_cum` [14] J (group internal; the thermal module's input)
* `thermal.t.<node>` degC, `thermal.t_batt`, `thermal.t_body` (= frame),
  `thermal.heater_on`, `thermal.q_in` mW, `thermal.q_rad` mW, `thermal.e_stored` J

Events: kind `eps`. Low-charge cutoff and charging inhibited log at level warn;
reconnect and charging allowed log at level info.

## Assumptions (all `# ASSUMED` in config)

* Cell efficiency is 25 % at 25 degC with a relative coefficient of -0.25 %/K.
  Cells: alpha 0.91, eps 0.85.
* Finishes: PCB solder mask alpha 0.85, eps 0.85. Y- anodised Al plate alpha 0.6,
  eps 0.8.
* Albedo 0.30 and Earth IR 237 W/m^2, both constant over the orbit.
* Masses (g): faces zp 8, zm/yp/xp/xm 10, ym (Al plate) 16; wings 10 each;
  battery 35, obc 15, radio 15, camera 15, vat 20, frame 66. Specific heats are
  700 to 1000 J/kg/K.
* Conductances (W/K): faces to frame 0.1 (plate 0.3), battery 0.01, obc, radio,
  camera and vat 0.1, stowed wing 0.05.
* Battery: charge and discharge efficiency 100 %, p_charge_max 3 W, cutoff 5 %,
  reconnect 15 %, self-discharge 2 %/30 d, OCV curve.
* obc light sleep spends 10 % of the time at reduced clock.
* Curtailment is uniform over all cells (an MPPT moving off its maximum power
  point).
* All MPPT and converter losses, housekeeping and ADCS heat the frame. The VAT's
  input power all becomes heat in the VAT node.

## Not handled

* No radiative exchange between surfaces (wing to body, wing to wing), no
  internal cavity radiation (internal coupling is conductive only), and no wing
  or body blocking of the Earth view or of radiation to space.
* Albedo is a flat-plate `F * cos(zeta)` approximation with no terminator
  geometry. It reaches the cells at any incidence. Earth IR and albedo are
  constant over the globe.
* Lit fraction is uniform over the cell and finish areas of a surface. There is
  no partial-shading string or bypass-diode behaviour: a partly shaded face
  gives proportional power.
* Penumbra scales the direct flux only, through `env.sun_fraction`.
* Intermediate deploy angles are geometrically correct, but a nearly closed wing
  (angle > 0, so not "covered") is treated as radiating freely to space.
* The battery cannot go below empty when `soc_cutoff` = 0. In that case E is
  clamped at 0, and that step's energy closure is not exact.
* Charging inhibit has no hysteresis. It can toggle (and log) when the battery
  hovers at 0 degC with the heater off.
* The orbit-average window is fixed at mission start. Within the first orbit it
  is the mean so far.
* The thermostat and the heater draw have the thermal step's resolution (5 s).

## Batch 2b: temperature and ageing

* Battery: 3.6 V nominal. Internal resistance R = `r_int` x exp(`r_tcoef` x (25 degC - T)) below
  25 degC; loss (P / OCV)^2 R taken from the stored energy and heating the battery node.
  Cold lock: the low-charge cutoff is reached `cap_tcoef` x (25 degC - T) earlier
  (`eps.batt_cold_lock`). Capacity fade: rated energy x (1 - `fade_per_100`/100 x equivalent
  full cycles), cycles counted as |dE| / (2 x rated energy) from `cycles_init`
  (`eps.batt_cycles`, `eps.batt_capacity`, `eps.batt_r`).
* MPPT efficiency x (1 + `eps.mppt_tcoef` x (T - 25 degC)) at the `eps.loss_node` temperature.
* Cells: unchanged, `eps.cell_eff_tcoef` (already in the model).
