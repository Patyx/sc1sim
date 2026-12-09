# Ops contract (`modules/ops.py`, `ops/defs.py`, `ops/api.py`)

Phase 3. OBC-level mission sequencer: mission modes driven by a user-editable
mode table, automatic transitions, a command schedule with uplink/direct
delivery, thruster bookkeeping (no per-pulse dynamics) and the ground's
last-known telemetry. Module name `ops`, rate 1 s, **order 5** (before orbit),
so parameter writes and the thruster velocity change apply to the same tick's
physics. It reads other modules' outputs (`eps.soc`, `adcs.rate`,
`gs.in_view`, `comms.ul_ok`, `comms.dl_ok`, `att.q_bi`) from the previous
step (up to 1 s old).

## How to use

* **Modes.** The entity tree has *Mission sequencer* (`ops`, under
  OBC). Its telemetry `ops.mode` shows the mode, `ops.mode_time` the time in it.
  Every transition is an `ops` event in the log, listing what it changed.
* **Mode table.** `ops.mode_<mode>` parameters (group *modes*) are text like
  `obc.mode=full; vat.duty=0; radio.mode=beacon`. Any parameter id
  works; values are in the parameter's **display unit** (as in the YAML /
  inspector, e.g. `%` for duties); parameters not listed are left unchanged.
  Editing the table of the active mode applies it at once. Bad entries are
  skipped and reported as a `warn` event.
* **Start.** By default the mission starts stowed (`sc.deployed` false) in
  pre-deploy wait. Set `ops.start_deployed` and restart to begin deployed in
  nominal instead.
* **Automatic transitions** (`ops.auto` master switch): pre-deploy -> deploy
  after `sc.deploy_timer`; deploy -> detumble when done; detumble -> nominal
  when `adcs.rate` < `ops.detumble_rate` for `ops.detumble_hold`; any of
  detumble/nominal/comms/imaging/thrusting -> safe when SOC < `ops.safe_soc`
  (`ops.safe_auto`), safe -> nominal when SOC > `ops.safe_recover_soc`;
  nominal <-> comms pass on `gs.in_view` (`ops.auto_comms`).
* **Commands** (REST below; the UI's ops panel uses it). Pick `via: "direct"`
  for an immediate "god mode" action, `via: "uplink"` to wait for the next
  pass. Give `exec_met` (mission elapsed seconds) to run it on board at that
  time. Cancel anything not yet executed with DELETE.
  Example: `curl -XPOST localhost:8000/api/ops/command -H 'content-type: application/json'
  -d '{"command":"fire_thruster","args":{"pulses":100},"exec_met":null,"via":"direct"}'`
* **Thruster.** `fire_thruster` enters thrusting mode, fires at
  `vat.pulse_rate` until done, then returns to the previous mode. Telemetry on
  the VAT entity: `ops.vat_pulses`, `ops.vat_pulses_left`, `ops.vat_impulse`,
  `ops.vat_dv`, `ops.vat_budget_left`.
* **Images.** `take_image {kind: small|large, frame?}` enters imaging mode:
  capture then compression (camera parameters per kind), then stored on board and queued
  for downlink; back to the previous mode when no image is pending (phase 7,
  see below).
* **Ground knowledge.** `GET /api/ops/ground` gives the last snapshot the
  ground received and its MET; `ops.last_contact` / `ops.contact_age` are
  telemetry (-1 before the first contact).

## Modes

`predeploy, deploy, detumble, safe, nominal, comms, imaging, thrusting`
(ids; names *Pre-deploy wait, Deploy, Detumble, Safe, Nominal, Comms pass,
Imaging, Thrusting*). Entering a mode applies `ops.mode_<id>`. Leaving deploy
switches all burn resistors off; leaving imaging or thrusting early (manual
mode change, safe) aborts the activity with a `warn` event.

**Deploy sequence** (batch 2: single release): the antenna is wrapped around
both wings and held by one dyneema line on the antenna burn resistor. Each
attempt switches on `antenna.burn_on` for `antenna.burn_time`; at its end one
roll with probability `ops.deploy_p_success` (`self.rng`, seeded) releases the
antenna and both wings together. Up to `1 + antenna.burn_retries` attempts,
separated by `ops.deploy_retry_gap`. Released: `sc.deployed = true`, event,
-> detumble. If attempts run out: `error` event, `sc.deployed` stays false,
-> detumble. While stowed the wrapped antenna covers half of each wing's outer
cells and a third of the Z- cells (`eps.stowed_wing_cover`,
`eps.stowed_zm_cover`), and the radio has `antenna.wrap` loss. Per-element
state: `ops.deployed[3]` (all three change together), attempts:
`ops.deploy_attempt`. A manual `set_mode deploy` re-runs it.

**Attitude (phase 6)**: the sequencer makes only two automatic attitude
changes: `adcs.mode=detumble` when entering detumble (after deployment), then
the ADCS itself sets `adcs.mode` to `adcs.detumble_next` (default level_hold)
when detumble completes. Pre-deploy starts with `adcs.mode=off` (ADCS
unpowered). No other mode table (nominal, comms pass, imaging, safe,
thrusting) touches `adcs.mode`: select prograde / retrograde yourself before
firing the thruster.

**Imaging (phase 6)**: each image = `camera.t_capture_<kind>` of capture
(`camera.capture_duty` driven to 100 % by the sequencer, `ops.capturing`) then
`camera.t_compress_<kind>` of compression (`ops.compressing`; the imaging
table keeps `obc.mode=full`). Several `take_image` commands are taken one after
the other; each image is queued for downlink when its own compression ends
(phase 7).

Mode-table writes are *quiet*: no `param` event per write (one `ops` event per
transition lists them), but modules using the parameter are reconfigured and
clients receive the changed parameters as usual (`rev`). They persist like
any edit; mission restart re-applies the start mode's table.

## Commands

| id | args | effect |
|---|---|---|
| `set_mode` | `mode` (enum of mode ids) | enter that mode |
| `set_param` | `id` (str), `value` (any, **SI**, same as `POST /api/params`) | normal parameter edit (logged) |
| `take_image` | `kind` small\|large (default small), `frame` optional base64 JPEG (arg type `frame`) | see "Phase 7: images"; the old `product` arg is mapped (hq -> large, else small), `count` is gone |
| `fire_thruster` | `pulses` int (default 10) | see above; adds to pulses still pending |
| `add_log` | `text` str (default "") | queues a log item (`radio.q_log_kb`), text in the event log |
| `radio_mode` | `mode` (options of `radio.mode`) | sets `radio.mode` |
| `tx_power` | `power` float dBm | sets `radio.tx_power` |
| `sf_select` | `sf_mode` (options of `radio.sf_mode`) | sets `radio.sf_mode` |

Args are validated on submission (HTTP 400). Execution errors (e.g. a
parameter out of range) set state `failed` with `error`.
Note: the radio settings stay until the next mode change whose table sets
them (the default tables set `radio.mode`).

**Delivery and states**: `pending_uplink` -> `uplinked` -> `executed` |
`failed`; `cancelled` from either of the first two.
* `via: "uplink"`: waits as `pending_uplink` until an ops step sees
  `comms.ul_ok` (uplink margin positive while in view); delivery is instant
  (no bit-rate or packet model).
* `via: "direct"`: `uplinked` at once (operator god mode).
* `uplinked` commands execute when `exec_met` is null or MET >= `exec_met`,
  in or out of contact. Direct commands with no time execute inside the POST.
  Execution happens at the 1 s ops step (a timed command runs up to 1 s late).
* Cancelling an `uplinked` command is allowed (simulator convenience).
* The schedule keeps all open commands and the last 200 finished ones; it is
  cleared on mission restart.

## Thruster bookkeeping

No per-pulse dynamics and no torque. In thrusting mode with pulses pending,
each step fires `n = floor(accumulated vat.pulse_rate x dt)` pulses (limited
by pulses pending and by the impulse budget `ops.prop_budget`). Impulse
`n x vat.impulse_bit`; delta-V `impulse / sc.mass` (constant mass) along body
+Z (exhaust from the Z- face), rotated to ECI by the current `att.q_bi`, and
added to the orbit state through `OrbitModule.add_dv()` before orbit steps.
At the end of a burn the ephemeris (passes, orbit path) is recomputed.

## Ground knowledge

Each ops step with `comms.dl_ok` true copies the whole telemetry array; the
ground view is the channels with `truth_only = false`. `GET /api/ops/ground`
-> `{met, values: {channel_id: value | [values]}}` (SI, non-finite -> null;
`{met: null, values: {}}` before the first contact).

## Downlink queue

Uses `CommsModule.add_item / list_items` (docs/contracts/comms.md); not
reimplemented. Housekeeping logs accumulate at `radio.q_log_period` (the
comms parameter; ops adds no second rate).

## Channels

Entity `ops`: `ops.mode` (enum of mode ids), `ops.mode_time` (s),
`ops.cmd_pending`, `ops.cmd_onboard`, `ops.deployed[3]` (wing.xp, wing.xm,
antenna), `ops.deploy_attempt`, `ops.last_contact` (MET s, -1 none),
`ops.contact_age` (s, -1 none). Entity `vat`: `ops.vat_pulses`,
`ops.vat_pulses_left`, `ops.vat_impulse` (N*s), `ops.vat_dv` (m/s),
`ops.vat_budget_left` (N*s). Entity `camera`: `ops.capturing`,
`ops.compressing` (bool). All except `ops.cmd_pending`,
`ops.last_contact`, `ops.contact_age` are `truth_only = false`.

## Parameters (new entity `ops`, end of satellite.yaml)

`start_deployed` (restart), `auto`, `deploy_p_success`, `deploy_retry_gap`,
`detumble_rate`, `detumble_hold`, `safe_auto`, `safe_soc`,
`safe_recover_soc`, `auto_comms`, `prop_budget`, `mode_predeploy`,
`mode_deploy`, `mode_detumble`, `mode_safe`, `mode_nominal`, `mode_comms`,
`mode_imaging`, `mode_thrusting`. Read, existing: `sc.deploy_timer`,
`sc.mass`, `antenna.burn_retries`, `<element>.burn_time`, `vat.impulse_bit`,
`vat.pulse_rate`, `camera.t_capture`.

## API

* `GET /api/ops` ->
  `{mode, mode_time, modes:[{id,name}], commands:[{id,name,args:[{name,type,unit,options,default}]}],
  schedule:[{id,command,args,exec_met,state,via,created_met,uplinked_met,done_met,error,result}],
  queue:[{id,name,kind,size_kb,sent_kb}], ground:{last_contact_met, age_s}}`
* the same object in the 1 Hz WebSocket `slow` message under key `ops`
* `POST /api/ops/command` `{command, args, exec_met (null = now), via: "uplink" | "direct"}` -> `{id}`
* `DELETE /api/ops/command/{id}` -> the cancelled command object
* `GET /api/ops/ground` -> `{met, values}`

Deviations from the requested shape (all additive): `mode_time`; arg
`default`; schedule fields after `via`; `ground` values are `null` before the
first contact. `via` defaults to `uplink` when omitted. Arg `type` is one of
`enum, int, float, str, any` (`any` = JSON value). Queue `id` = item name.
Errors (unknown command, bad args, unknown or finished command id on DELETE)
-> HTTP 400 `{"detail": msg}`. Event kind added: `ops`.

## Shared-file edits

* `config/satellite.yaml`: new `ops` entity block appended at the end.
* `modules/__init__.py`: `OpsModule` import and list entry.
* `modules/orbit.py`: `add_dv()` method (marked "ops (phase 3)").
* `server/app.py`: two lines registering `ops/api.py` routes before the static routes.
* `server/runner.py`: `ops` key added to the slow message.
* `tests/test_adcs.py`, `tests/test_power.py`: run without the ops module
  (`Simulation(module_classes=PHASE2)`), since they check Phase 2 physics
  against the Phase 2 defaults (deployed, `adcs.mode` from config).

## Assumptions (all `# ASSUMED` in YAML)

Release probability 90 % per element per attempt; 60 s between attempts;
detumble done below 0.5 deg/s for 60 s; safe below 20 % SOC, recover above
40 %; impulse budget 1 N*s; all eight mode tables.

## Not handled

* Uplink is instant and lossless while `comms.ul_ok` (no packets, no bit
  rate, no command acknowledgement downlinked).
* Single release (batch 2): there is no partial deployment; comms,
  illumination, EPS and thermal see one flag, `sc.deployed`.
* Mode timing has the 1 s step granularity (burns shorter than a step last one step).
* Thruster: constant mass, no torque, no thrust misalignment, no
  per-pulse charging dynamics (`vat.duty` only sets the power draw).
* Imaging does not check pointing, lighting or the target; it only spends
  time and power and queues data.
* Ground snapshot = the true values of non-truth-only channels at contact
  time (no packet sampling, no estimation).


# Phase 7 additions

All endpoints below are in `server/ops_routes.py` (registered in `server/app.py`
with one marked block). Errors -> HTTP 400 `{"detail": msg}` unless noted.
Nothing from the Phase 7 request was tabled: every endpoint below exists.

## How to use (Phase 7)

* **Save / load**: `POST /api/saves {"name":"before-pass"}`; list with
  `GET /api/saves`; `POST /api/saves/before-pass/load` restores the running sim
  exactly (pause and warp stay as they are); `POST /api/saves/resume` loads
  the newest autosave. Autosave every `session.autosave_min` minutes of wall
  time and on server shutdown (Ctrl+C); the newest `session.autosave_keep` are kept.
* **New simulation**: `POST /api/mission/new {"orbit_mode":"beta","beta_deg":30,"altitude_km":525,"deployed":true}`.
* **Skip**: `POST /api/time/skip_to {"met": AOS_met - 180}`; the state stream
  shows `skipping: true` until the time is reached.
* **Images**: send `take_image` with `kind` and the camera frame; watch
  `GET /api/images` for `on_ground`; open `url` to see the frame.
* **Power report**: `GET /api/report/power`.
* **Calibration**: `curl -XPOST 'localhost:8000/api/calibration?name=bench' -H 'content-type: text/csv' --data-binary @bench.csv`.

## 1. Sessions

Save = the whole simulation object graph pickled (`ops/state.py`: clock,
parameters, telemetry, events, ephemeris, every module with its state and
RNG), gzip, `saves/<name>.sav` + `saves/<name>.json` (metadata). Load replaces
the state in place (the runner keeps its references), keeps the current
pause/warp, cancels a skip, bumps `mission_id` (clients reset, schema is
re-sent) and renumbers restored events above the current sequence. A loaded run
continues bit-identically to the saved one. Saves are tied to the code version
(module classes and parameter definitions come from the file).

* `GET /api/saves` -> `[{name, saved_wall (ISO local with offset), saved_unix, met, utc, mode, auto, size_bytes}]`, newest first
* `POST /api/saves {name}` -> that object. Name: 1-64 chars `[A-Za-z0-9_. -]`, starting with a letter/digit; an existing name is overwritten. Refused while skipping.
* `POST /api/saves/{name}/load` -> `{name, mission_id, met}`
* `DELETE /api/saves/{name}` -> `{deleted}`
* `POST /api/saves/resume` -> as load, newest save with `auto: true` (400 if none)
* Autosave names: `autosave-YYYYmmdd-HHMMSS`, `auto: true`. Skipped while skipping.
* Parameters (new entity `session`, end of mission.yaml): `session.autosave_min` (10 min, 0 = off), `session.autosave_keep` (5). Being parameters, they are also restored by a load.

## 2. New mission and beta angle

`POST /api/mission/new` (the old `POST /api/mission/start {overrides}` is unchanged):

```
{ "orbit_mode": "ltan" | "beta",      // default ltan
  "altitude_km": 525,                  // default: current orbit.altitude
  "inclination_deg": null,             // null or absent with sso_auto on = sun-synchronous
  "ltan_h": 10.5,                      // orbit_mode ltan (default current)
  "beta_deg": 30, "beta_side": "day" | "night",   // orbit_mode beta; day = LTAN 6..18 h
  "epoch": "2027-01-01T00:00:00Z", "seed": 1, "deployed": false,
  "overrides": {param_id: SI value} }  // optional, applied last
-> { mission_id, ltan_h, inclination_deg, altitude_km, epoch, beta_target_deg?, beta_deg (actual at MET 0), overrides }
```

Beta mode solves the node for the epoch (`ops/beta.py`,
sin b = sin i cos d sin(RAAN - RA_sun) + cos i sin d) and starts an `ltan`
orbit with that LTAN; 400 with the reachable range when the beta cannot be
reached. The beta then drifts with the season and nodal precession.
Beta is published as the existing channel `env.beta`, and in the `ops` object
as `orbit: {beta_deg, eclipse_fraction}` (eclipse fraction from beta and
`orbit.sma`, cylindrical shadow, circular orbit).
**Long-run mode**: not changed (`server/longrun.py` is not an ops file). To add a
beta option there: compute `ltan = ops.beta.ltan_for_beta(t_epoch, beta, inc)`
and pass `orbit.ltan = ltan * 3600` in its overrides.

## 3. Skip to time

* `POST /api/time/skip_to {met}` -> `{skipping: true, from_met, to_met}`; 400 if not in the future.
  The runner integrates as fast as the machine allows (normal ticks, every
  module runs) and stops exactly on the target tick, then restores the pause
  state; warp is never changed. A paused sim is unpaused for the skip.
* `POST /api/time/skip_cancel` -> `{skipping: false, met}`
* `GET /api/time/skip` -> `{skipping, from_met, to_met, met}`
* Flag: `skipping` (bool) in every WebSocket `state` message (and `GET /api/state`).
  Events `control`: skip start / done / cancelled.

## 4. Onboard storage and images

New entity `ops.data` (end of satellite.yaml): `storage_kb` 125000 kB
(125 MB), `delete_after_downlink` true. (`packet_bytes` was removed in phase 11: packets are
real fragments of the fixed framing in `physics/lora.py`, see comms.md.)
Channels (entity obc / camera): `ops.storage_used`, `ops.storage_free` (kB),
`ops.images_onboard`.

Storage used = full size of every item in the downlink queue (logs, images,
the initial items) until fully sent, plus everything fully sent while
`delete_after_downlink` is off (that space never frees again). A capture that
would not fit fails with a `warn` event (a direct command then reports
`failed`, "storage full"). Housekeeping logs are still queued when full.

`take_image {kind, frame}`: `frame` = base64 JPEG (a `data:` URL prefix is
accepted, max 10 MB), saved at submission as `runs/images/<time>-<hex>.jpg`
and removed from the stored command args. Each image: capture
`camera.t_capture_<kind>` then compression `camera.t_compress_<kind>` (phase 8),
then stored and queued as item `img-NNNN` (`radio.q_thumb_kb` small,
`radio.q_hq_kb` large).

Image record states: `queued` (behind another image) -> `capturing` ->
`compressing` -> `stored` -> `downlinking` -> `on_ground`; `failed` (storage
full, or imaging aborted by a mode change). Position and attitude are taken at
the start of capture.

`GET /api/images` ->
```
[{ id, kind: "small"|"large", size_kb, state, met, utc, lat (deg), lon (deg), alt (km),
   attitude: {q_bi: [w,x,y,z], adcs_mode, boresight_off_nadir_deg},
   item (queue item name or null), on_ground, received_fraction (0..1),
   url ("/api/images/{id}/frame" or null) }]
```
`GET /api/images/{id}/frame` -> the JPEG (400 if the image has no frame, 404 if the file is gone).
Records are part of the simulation state (cleared on restart, restored by load).

Queue items in `GET /api/ops` / `slow.ops` now:
`{id, name, kind: "log"|"image_small"|"image_large", size_kb, sent_kb, packets_total, packets_done}`
with packets_total / packets_done from the comms fragment bookkeeping (phase 11; it was
size / packet_bytes before), plus `packets_lost`, `packets_resent` and `cells`
(docs/contracts/comms.md, Phase 11). Before phase 11 this was presentation only: the byte-rate physics was
unchanged. (The initial `thumb`/`hq` items show as image_small/image_large but
have no image record.) The `ops` object also gains
`storage: {capacity_kb, used_kb, free_kb}` and `orbit: {beta_deg, eclipse_fraction}`.

## 5. Power report

`GET /api/report/power` ->
```
{ met, current_mode, generation_avg_mw, generation_full_orbit, generation_note (null when full),
  consumption_avg_mw, period_s, beta_deg, eclipse_fraction,
  modes: [{ mode, name, total_mw, generation_mw, margin_mw, energy_per_orbit_mwh, generation_per_orbit_mwh,
            loads: [{load, entity, p_load_mw, p_battery_mw, basis}] }] }
```
Per mode: current parameters with that mode's table overlaid; battery side =
load x conv_eff^-stages (EPS model). Loads: obc, housekeeping, adcs, comms,
camera, vat, heater, burn_xp, burn_xm, burn_antenna. `basis` says how each
number was obtained: ADCS = current `adcs.p_demand` (attitude modes are not in
the tables); heater = current thermostat state; radio beacon = beacon duty,
downlink = `tx_duty` while downlinking; burn resistors = burn power in deploy
(only during the burn); camera = table `capture_duty` (imaging: only during the
1 s capture). Generation = `eps.p_gen_avg` (running orbit average of what the
satellite is actually doing; same for every mode); margin = generation - total;
energy per orbit = total x `orbit.period`. No simulation is run.

## 6. Calibration data

Files `calibration/<id>.csv` + `.json` (gitignored).
* `POST /api/calibration?name=...` with the CSV as the raw body (any non-JSON
  content type), or JSON `{name, csv}` -> `{id, name, uploaded, time_kind: "met"|"utc", columns[], rows}`.
  First column: seconds (taken as MET) or ISO-8601 UTC; other columns any name;
  non-numeric cells -> null. Max 20 MB.
* `GET /api/calibration` -> list of those objects
* `GET /api/calibration/{id}` -> the object plus `time_column, t_met[], t_j2000[], series: {column: [values]}`
  (UTC times converted with the current `mission.epoch`)
* `DELETE /api/calibration/{id}` -> `{deleted}`

## Phase 7 shared-file edits

* `config/satellite.yaml`: new entity `ops.data` at the end. `config/mission.yaml`: new entity `session` at the end.
* `server/app.py`: 3 lines registering `server/ops_routes.py` (marked "ops (phase 7)").
* `server/runner.py`: `self.skip` attribute, 2-line clamp of the ticks due and 3-line stop in the tick loop, `skipping` in the state message (all marked "phase 7").
* `.gitignore`: `saves/`, `calibration/`.
* `modules/ops.py`, `ops/defs.py`: image jobs/records, storage, queue presentation (ops files).
* `tests/test_ops.py`: the image case uses `kind`.

## Phase 7 not handled

* No per-item delete of stored data; with `delete_after_downlink` off the space is never freed.
* Saves from another code version may fail to load (no migration).
* Calibration data: no units, no interpolation or fitting (the UI overlays).
* Power report uses the live orbit-average generation, not a per-mode prediction.


# Phase 8 additions

## How to use (Phase 8)

* **Image timing**: Camera entity, group *imaging*: `camera.t_capture_small`,
  `camera.t_compress_small`, `camera.t_capture_large`, `camera.t_compress_large`.
* **Quit**: `POST /api/quit` (the UI's Quit button) writes an autosave and stops the server.
* **Fast skip / high warp**: automatic; tune `timing.coarse_warp` and `timing.coarse_tick`.
  The channel `ops.coarse_step` shows when it is active.
* **Thruster**: `ops.vat_state` = charging while pulse cycles run; flash once per `ops.vat_pulses` increment.
* **Day / night**: `ops.sunlit_time`, `ops.eclipse_time`.

## 1. Image timing (camera parameters)

`ops.img_capture_time` and `ops.img_compress_time` are removed (and the unused
`camera.t_capture`). New on `camera` (group `imaging`, all ASSUMED):
`t_capture_small` 1 s, `t_compress_small` 1 s, `t_capture_large` 1 s,
`t_compress_large` 20 s. Each image uses its own kind's times (read when its
capture starts). Live-editable; edits apply to the next image.

## 2. Quit

`POST /api/quit` -> `{quitting: true, autosave: <save metadata or null>}`.
The autosave is written first (in the sim thread), the response is returned,
then 0.5 s later the server raises SIGINT in its own process, i.e. the same
clean shutdown as Ctrl+C (uvicorn stops, the runner thread stops, the process
exits, so the `run.bat` window's Python command ends). The shutdown autosave is
skipped when quit already saved. If the autosave fails the server still quits
(`autosave: null`, warn event).

## 3. Coarse time step (skip and high warp)

New entity `timing` (end of mission.yaml): `timing.coarse_warp` (200, ASSUMED),
`timing.coarse_tick` (1 s, ASSUMED; rounded to a multiple of
`mission.base_tick`). The runner (`ops/coarse.py`, one marked call per loop)
switches the base tick to `coarse_tick` while a skip runs (until less than one
coarse tick remains, then the normal tick finishes exactly on the target) or
while running unpaused with warp > `coarse_warp`; it switches back otherwise.
Switching is between ticks, on a MET that is a whole number of coarse ticks.
Every module whose period is shorter than the coarse tick (the attitude
dynamics, 0.1 s) then steps once per coarse tick; module code is unchanged.
Channel `ops.coarse_step` (bool, entity `ops`). The schema's module list keeps
the nominal rates.

Simplification while coarse: attitude RK4 over 1 s steps, and the
magnetorquers act for the whole step (their 80 % on-window collapses to the
full step), so attitude/ADCS behaviour is approximate. No ADCS or attitude
file was changed.

Speed note (app performance, not a satellite finding): with the default 1 s
coarse tick the gain is about 1.3x on this machine, because the 1 s modules
dominate once attitude is coarse; `coarse_tick` 5 s gave about 8x in a quick
headless check (the ADCS control then runs at 5 s, even more approximate).
Skip `to_met` is now rounded up to the base tick (`mission.base_tick`), and the
runner's skip state uses MET rather than a tick number.

## 4. Thruster state

* `ops.vat_state` (enum `off | charging`, entity `vat`): `charging` while a pulse
  cycle is in progress: sequencer burst (thrusting mode, pulses left, `vat.manual`
  auto) or `vat.manual = on` with impulse budget left. Firing is not a separate
  state because a pulse cycle (charge, then discharge) is shorter than the 1 s
  step: each increment of `ops.vat_pulses` is one firing (the UI flashes per increment).
* Events (kind `ops`): `Thruster charging: pulse cycles started` (data `{state: "charging", pulses}`)
  and `Thruster off: N pulses fired in total` (data `{state: "off", pulses}`),
  distinct from the existing `Thrusting done` / `Manual thruster ON/OFF` events.

## 5. Day and night lengths

Channels (entity `orbit`, display min, SI s): `ops.sunlit_time` ("Day length:
time in sunlight over the next orbit") and `ops.eclipse_time` ("Night length:
time in Earth's shadow over the next orbit"). From the ephemeris table over one
period from now (20 s samples, conical shadow via the visible solar fraction,
penumbra split at 50 %, crossings interpolated), refreshed every 60 s of MET
and whenever the ephemeris changes. Sum = orbital period.

## Phase 8 shared-file edits

* `config/satellite.yaml`: camera timing lines (replace `t_capture`); the two `ops.img_*` lines removed.
* `config/mission.yaml`: new entity `timing` at the end.
* `server/runner.py`: import + one call of `ops.coarse.update` per loop; skip uses `to_met` (marked phase 7/8).
* `server/ops_routes.py`, `modules/ops.py`, `ops/beta.py`, `ops/report.py` (ops files); new `ops/coarse.py`.
* `tests/test_ops.py`: image case uses a large image.

## Phase 8 tabled

Nothing tabled. Not done: a coarser step for the 1 s modules beyond what
`timing.coarse_tick` gives (they all follow the one base tick).


# Phase 11: fault injection

Module `faults` (`modules/faults.py`, rate 1 s, **order 1**: before ops and the physics,
so a fault applies to the same step). Entity `faults` ("Faults", end of
satellite.yaml): one parameter per fault, plus four settings (group `fault settings`).

| fault (param) | values | applied in | effect |
|---|---|---|---|
| `mtq_x/_y/_z` | none, stuck_zero, stuck_on, reversed | adcs, after saturation | axis dipole 0 / +mtq_dipole / -commanded (coils only drive while the ADCS is powered; on-window as usual); power follows the real dipole |
| `mag` | none, dropout, bias_jump | adcs sensors | reads 0 / + `mag_bias_jump` in a random direction (drawn at injection, seeded) |
| `gyro` | none, dropout, bias_jump | adcs sensors | reads 0 / + `gyro_bias_jump` in a random direction |
| `css_dead` | bool | adcs sensors | all photodiodes 0, no sun vector |
| `release_stuck` | bool | ops deploy | batch 2, single release: every burn of the release line fails ("Release not achieved (attempt N)"); antenna stays wrapped, wings stowed |
| `mppt_dead` | none, zm, ym, yp, xp, xm | eps | that MPPT's cells deliver 0 (sunlight stays as heat); eps event "MPPT k: no output with ... mW of sunlight" once |
| `panel_degraded` | none, faces, wing_xp, wing_xm | eps | cell output x `panel_factor` (a wing: both sides) |
| `radio_silent` | bool | comms | no TX, no RX: dl/ul not ok, link down, packet in flight returned for re-send, power = p_rx |
| `radio_reset` | bool (self-clearing) | comms | silent for `radio_reset_time`, then back at the start SF ("Radio transmitting again") |
| `tx_degrade` | dB | comms | downlink TX power (budget and RF out) minus this; DC power unchanged |
| `heater` | none, stuck_on, stuck_off | thermal | relay ignores thermostat and AUTO/ON/OFF; event "Battery heater stuck ON/OFF: commanded ..." once |
| `thermistor_offset` | K | thermal | `thermal.t_batt` (reading, ground-visible) and the thermostat use true + offset |
| `obc_reboot` | bool (one-shot) | ops | uplinked (waiting) commands fail "lost in OBC reboot"; outside pre-deploy/deploy: safe mode, held (no SOC auto-recovery) until a `set_mode` command; `adcs.mode = detumble` |

Channels (entity `faults`, all truth only): `faults.mtq[3]` (codes), `faults.mag`,
`faults.mag_bias[3]`, `faults.gyro`, `faults.gyro_bias[3]`, `faults.css_dead`,
`faults.deploy[1]`, `faults.mppt_dead`, `faults.panel`, `faults.panel_factor`,
`faults.radio_silent` (fault or reset window), `faults.tx_degrade`, `faults.heater`,
`faults.therm_offset`, `faults.obc_reboots` (counter, ops reacts on increments),
`faults.active`. The affected modules read them (marked "phase 11 C"); each hook is
skipped when the faults module is not loaded. Ground knowledge: `thermal.t.battery`
(true node) is now truth only, so the ground sees the battery through its thermistor.

Commands (sim-side; `ops/defs.py`; always delivered directly, `via` is ignored):
`inject_fault {fault, value?, duration?}` (value in the parameter's display unit; empty
= on / first non-none option; float faults need a value; duration s > 0 = auto-clear),
`clear_fault {fault | "all"}`. `exec_met` works as for any command (timed injection).
A plain parameter edit (Inspector, PARAMS, `set_param`) injects / clears too.
Events kind `fault`: "Fault injected: faults.<k> = <v>" (warn), "Fault cleared",
"Fault duration over", "Fault active at mission start". The `ops` object (GET /api/ops,
slow message) gains `faults: [{fault, value, since_met, until_met}]` (active ones).
UI: OPS tab FAULTS panel (active faults, clear / clear all, quick inject with duration),
LOG category *faults*.

Not handled: faults during the coarse time step behave the same but at the coarse
resolution; the stuck-on coil acts in the torquer on-window only; the BMS charge
inhibit still uses the true battery temperature. (Phase 12: an OBC reboot now has a
downtime, see below.)
Assumed: bias jumps 5 uT and 0.5 deg/s, degraded panel 50 %, radio reset 30 s.

# Phase 12: OBC reboot downtime, camera check

* OBC reboot (`faults.obc_reboot`): every system except the EPS is down for
  `faults.obc_reboot_time` (channel `faults.obc_down`): the radio-silent window
  (`faults.radio_silent`) covers it, so comms returns at the start SF; ops enters safe
  mode, sets `adcs.mode = off` (the estimator restarts), rejects commands ("OBC
  rebooting"); when the window ends `adcs.mode = detumble` and "OBC back up" is logged.
  Uplinked on-board commands are lost; stored images and the downlink queue survive. In
  pre-deploy / deploy only the radio window applies.
* Camera check (`physics/camera.py`), run in `_start_capture`, stored as `image.camera`:
  boresight (+Z) ray to the Earth sphere; Sun elevation at that point; scene luminance
  L = sun_illuminance sin(sun_el) scene_albedo / pi (night_luminance below the horizon,
  0 off the Earth); exposure ratio L S t / (N^2 K), K = 12.5; auto exposure: iso_min,
  shutter up to ae_shutter_max, ISO up to iso_max, shutter up to shutter_max, at least
  shutter_min; manual uses camera.iso / camera.shutter. Smear px = |image-motion rate
  across the boresight| x t / (pixel_pitch / focal_length); image motion = LOS rate to the
  ground point (Earth rotation, satellite velocity) minus the body rate. Verdict flags: no
  Earth, night at target, under / overexposed (`under_exposure`, `over_exposure`), smear
  above `smear_max`, Sun inside the diagonal FOV. Logged; never blocks the capture.
