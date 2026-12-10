# SpaceCoffee-1 Mission Simulator: handoff

Written 2026-11-17, updated 2026-11-25 after phase 10, for an Opus agent (for example Claude Code run locally) taking over from the orchestrated multi-agent setup. Read this first, then `README.md`, `docs/CONTRACTS.md` and `docs/contracts/*.md`.

## 1. What this is

A mission simulator for **SpaceCoffee-1**, a PocketQube 1P student nanosatellite from Politechnika Śląska (ground station in Gliwice, Poland). It is a **good-looking ops and design tool**, styled after heavily modded Kerbal Space Program, that the owner runs himself to refine the satellite design. It is not NASA-grade.

Main goals, in the owner's words: energy budget, thermals, ADCS dynamics, link budget, visualization. Every setting must be tweakable live and results must be visible and presentable.

## 2. How the owner wants you to work

- **You write the app; he does the engineering.** Do not run extensive algorithm simulation studies, sweeps or tuning campaigns.
- **Verify what you build**: keep `pytest tests` green, add tests for new physics with hand-checkable numbers, start the server and look at the changed views (screenshots with a headless browser if available).
- **Ask with AskUserQuestion** before non-trivial or ambiguous work (new dependency, schema/API change, two readings that give visibly different results). He says "AUQ" when he wants questions.
-  Every numeric value is a live parameter in YAML config, never a magic number in code; placeholders are marked `# ASSUMED`.
- **Power is in mW everywhere**, with a flat 10 % loss per conversion stage. No currents/voltages beyond a display-only battery voltage.
- He reports feedback as long bullet lists after using the app. Implement each item, keep a per-item status, and tell him plainly what was not done.
- After delivering, tell him **how to use** the new things (where the control is), not what the code does exactly. You can explain the physics behind the features.

## 3. Running it

Windows machine; the code lives in `C:\Obsidian\Projects\a_SATELLITE\Claude\Simulator App\Code`.

- Phase 27: `setup.bat` / `setup.sh` / `Setup.command` (install.bat merged in) fetch uv if needed, which provides Python 3.12 and `.venv` from `uv.lock`; logic in `launcher.py`. (Before: install.bat with pip, to avoid the wrong-Python pip problem he hit early on.)
- `run.bat` starts the server and opens http://localhost:8000. (`python -m spacecoffee_sim` underneath; `--bench` prints ticks/s.)
- The frontend is prebuilt in `frontend/dist` and committed, so only Python is needed to run. Rebuild with `cd frontend && npm install && npm run build` and commit `dist` after any frontend change.
- `index.html` is served with no-cache headers so a normal refresh picks up a new build (stale builds were a past problem).
- Assets he supplies and that are gitignored, not committed: `assets/Daylight_topo_10800x5400.jpg`, `assets/BlackMarble_3600x1800.jpg`, `assets/cloud_combined_2048x1024.jpg`, `assets/Front texture.JPG`.
- Gitignored runtime folders: `saves/`, `runs/` (research runs and image frames), `calibration/`, `presets/` content.
- The repo used during orchestration has history on branch `master`. If you work locally, `git init` his folder if it is not a repo yet.

## 4. Architecture

- **Python core** (`spacecoffee_sim/`), headless and deterministic: 0.1 s base tick, multi-rate modules (attitude 0.1 s, orbit/eps/comms/ops ~1 s, thermal 5 s), seeded RNG, event log, parameter registry (live-editable, loaded from `config/satellite.yaml` and `config/mission.yaml`, SI internally with display units), telemetry registry (flat float64 array of named channels with entity ids and a truth-only flag).
- **FastAPI + uvicorn** server: WebSocket state stream (~20–30 Hz state, 1 Hz slow message with ephemeris, passes, events and the `ops` object), REST endpoints (`server/app.py`, `server/ui_api.py`, `server/ops_routes.py`, `ops/api.py`).
- **Frontend**: Vite + TypeScript + React for panels, plain Three.js scene classes for the 3D views (`frontend/src/viewer/`).
- Module order per tick: orbit → env/magfield → attitude dynamics + ADCS → illum → eps → thermal → comms → ops → alarms.

### Modules (one file each under `spacecoffee_sim/modules/`, physics helpers under `physics/`)
| Module | Contents |
|---|---|
| orbit | RK4, two-body + J2 + exponential drag; start by altitude/inclination/LTAN or by target beta angle; `add_dv()` for the thruster |
| environment, magfield | Sun, eclipse with penumbra, beta angle, GMST; IGRF-14 truncated to degree 8 |
| groundstation | Gliwice 50.294 N 18.671 E, az/el/range/Doppler, 24 h pass prediction |
| attitude_dynamics, adcs | rigid body (stowed/deployed inertia), gravity gradient, aero, residual dipole with compensation; sensors; modes below; `att.model = ideal | dynamic` |
| illum | per-surface sun/shadow lookup table (wing shadowing), Earth view factors |
| eps | per-panel solar, 5 MPPTs (5 mW start-up minimum per MPPT input), loads table with conversion stages, energy-based battery 1600 mAh / 5920 mWh, heater auto/on/off, manual thruster auto/on/off |
| thermal | 15-node network (6 faces, 2 wings, battery, OBC, radio, camera, thruster, frame, antenna tape), conduction links + linearised internal radiation, albedo + Earth IR |
| comms | link budget both ways, dipole pattern, polarization, Yagi + rotator with slew limits, SF10 ⇄ SF7 switching, bit rate, downlink queue |
| ops (+ `ops/`) | mission modes and sequencer, commands (direct or uplink, timed), images and 125 MB storage, packets, thruster bookkeeping, ground snapshot, sessions (save/load via pickle), skip-to, power report, calibration store |
| alarms | limit alarms and events |

### Frontend pages and views
LIVE (Orbit / Satellite / Ground / Camera tabs), PARAMS (search, presets), RESEARCH (headless long runs with A/B compare), POWER (power budget report), CALIB (overlay measured CSV on simulated channels), start menu (☰: new / resume / save / load), Settings (UI scale, bars, transparency, graphics incl. Moon/Earthshine), bottom bar (strip chart, passes, OPS, LOG, events).

## 4b. Code map: where to look when adding a feature

**Backend (`spacecoffee_sim/`)**
- `core/` — the engine, rarely changed. `module.py` defines `SimModule` (attributes `name`, `rate` in seconds, `order` within a tick; methods `declare(tm)` to add telemetry channels, `configure()` to read parameters via `self.p("entity.param")` (called again when a parameter changes), `reset()`, `step(t, dt)`). `params.py` / `telemetry.py` are the registries (parameters from YAML, channels as one flat float64 array with offsets), `sim.py` runs the multi-rate loop and holds `sim.ephemeris` (pass prediction table), `clock.py`, `events.py` (event log), `units.py` (display units: SI internally, `display = si·scale + offset`), `config.py` (YAML loader).
- `modules/` — one physics/ops module per file; the list and order are in `modules/__init__.py` (`DEFAULT_MODULES`). Modules talk to each other **only through channels** (read another module's channel offset in `configure`, read `tm.v[offset]` in `step`). Radio work is in `comms.py`; attitude in `attitude_dynamics.py` (rigid body, sensors' truth) and `adcs.py` (sensors, controllers, manual/SAS, field-aware); power `eps.py`; thermal `thermal.py`; orbit `orbit.py`; Sun/eclipse `environment.py`; field `magfield.py`; ground geometry `groundstation.py`; per-surface sunlight `illum.py`; sequencer/commands/images/thruster bookkeeping `ops.py`; limit alarms `alarms.py`.
- `physics/` — pure functions without sim state, easy to unit-test: `link.py` (path loss, dipole gain, noise, LoRa bit rate, pointing and polarization loss), `magfield.py` (IGRF), `astro.py` (Sun, GMST, frames), `orbit.py` (propagator), `attmath.py` (quaternions, mode targets), `illumination.py`, `thermal_net.py`, `ground.py`. **Put new formulas here** (e.g. ionosphere/Faraday, packet airtime, estimator maths) and call them from the module.
- `ops/` — mission operations helpers: `defs.py` (command definitions and argument validation; **add new commands here**, e.g. fault inject/clear), `api.py` (REST for ops), `images.py`, `report.py` (power report), `calib.py`, `state.py` (save/load), `beta.py`, `coarse.py`.
- `server/` — FastAPI. `app.py` builds the app and registers route files; `runner.py` owns the sim thread, the WebSocket stream (`schema` on connect, `state` ~20–30 Hz, `slow` 1 Hz with ephemeris/passes/events/`ops`) and `runner.submit(fn)` to run code on the sim thread; route files follow `register(app, runner)`: `ui_api.py`, `ops_routes.py`, `adcs_routes.py` (+ `adcsbench.py` worker), `research.py` (+ `longrun.py` worker, spawned processes). **New endpoints**: a new `*_routes.py` with `register(app, runner)`, registered in `app.py` before the static-file catch-all.
- `config/satellite.yaml`, `config/mission.yaml` — every parameter, one line each: `name: {value, unit, min, max, options, group, desc}` under an entity; `# ASSUMED` comments on placeholders. **Adding a parameter here makes it appear in the Inspector, the PARAMS page and presets automatically.**
- `tests/` — `test_sanity.py`, `test_adcs.py`, `test_power.py`, `test_comms.py`, `test_ops.py`; add hand-check tests next to the physics you add.

**Frontend (`frontend/src/`)**
- `lib/store.ts` — the single client store: WebSocket handling, `store.params` / `store.channels`, `tm(id)` / `tm1(id)` to read live channels, `api.setParam(id, value)`, `rest(method, url, body)`, `useVersion()` to re-render on updates, UI state (`setUi`, `setSettings`, page switch `Page` type). Other helpers: `labels.ts` (plain names), `format.ts`, `plot.ts` (canvas charts with traces/limits), `alarms.ts`, `states.ts` (subsystem state icons), `manual.ts` (manual ADCS commands), `pose.ts` (interpolated attitude/position for smooth motion).
- `components/` — React panels: `App.tsx` (layout and pages), `TopBar.tsx` (page switch list `PAGES`), `Overview.tsx` (left bar SYSTEMS), `EntityTree.tsx`, `Inspector.tsx` (right bar: title, telemetry, parameters via `ParamRow`, sliders, ADCS help; **entity-specific inspector extras go here**, e.g. the link-budget waterfall for the radio and ground station), `BottomBar.tsx` (tabs: passes, LOG, event log, strip chart, OPS), `OpsPanel.tsx` (commands, schedule; **fault panel goes here**), `Downlink.tsx` (packet grids, gallery), `StripChart.tsx`, `Viewer.tsx` (3D view tabs plus HUD boxes, manual panels), pages `ParamsPage.tsx`, `ResearchPage.tsx` (exports `Plot`), `AdcsBench.tsx`, `PowerReport.tsx`, `Calibration.tsx`, `StartMenu.tsx`, `Settings.tsx`.
- `viewer/` — Three.js scene classes: `SceneManager.ts` (renderer, view switching), `OrbitView.ts`, `SatelliteView.ts` (model, vectors, overlays, deadzone cone), `CameraView.ts`, `sky.ts` (Earth/stars/Sun/Moon around the satellite), `earth.ts` (map and realistic Earth shaders), `satModel.ts` (placeholder satellite model with entity ids on meshes), `arcs.ts`, `linkBeam.ts`, `icons.ts`, `moon.ts`.
- **New page**: component in `components/`, add the key to `Page` in `store.ts`, to `PAGES` in `TopBar.tsx` and a route line in `App.tsx`.

**Docs**: `docs/CONTRACTS.md` (frames, units, entity ids, message schema) and `docs/contracts/*.md` per area (comms, adcs, power, ops, ui). Update the relevant one when you change behaviour.

## 5. Satellite facts (from the owner)

- PocketQube 1P, 250 g total (constant), body ~55 mm cube, bottom plate (Y−) 58 × 64 mm doubles as rail mount.
- Body axes: **Z+ front** (logos, camera lens cutout, radio 26×16×3 mm, 2 g, soldered to the inside of the front PCB; no cells), **Z− back** (vacuum arc thruster in the centre, thermally part of the face; 8 cells, 1408 mm², one MPPT), **Y+ top** (2 cells, 2000 mm²), **Y− bottom** (9 cells, 1584 mm², rail endstops), **X± sides** (2 cells, 2000 mm² each; each side's two-sided wing is wired in parallel on that side's MPPT).
- Wings hinged at the top edge of the side faces, deployed 135° to the side plate; thermally mostly decoupled.
- Antenna: tape dipole along X, 2 × 162 mm, 8 mm wide, 0.5 mm stainless steel, each element held by 2 bolts; stowed it wraps around the body and holds the wings. Deployment by burn resistors after a 15 min timer.
- Internals: OBC, EPS and a third board stacked horizontally; battery (18350, 1600 mAh) top centre just under the top face, in MLI with a 500 mW heater (thermostat 3.5 °C).
- Thruster: vacuum arc thruster, copper anode, ceramic insulator, zinc cathode ring, electrode assembly ~12 g Ø16 × 8 mm; 300 mJ/pulse, 600 mW charging, 1 Hz, impulse bit 3–50 µN·s. No per-pulse dynamics: delta-V is accumulated and applied to the orbit.
- Radio: 435 MHz LoRa, 125 kHz, SF10 start, SF7 when margin allows, 30 dBm satellite, 33 dBm ground (E22-400M33S), 11-element linear Yagi on a 2-axis rotator.
- Camera IMX462, 6 mm lens, FOV settable. Image capture/compression times are camera parameters (small 1 s + 1 s; large 1 s + 20 s placeholder).
- Magnetorquers: 3 axes, 0.05 A·m² each, ~200 mW per axis at full drive.
- Load table (mW at the load, conversion stages): ESP32-P4 full 300 (2), reduced 140 (2), light sleep 35 (2); housekeeping 17 (0); radio TX 4000 (0), RX 40 (0); camera 500 (1); ADCS sensors 5 (1, assumed); torquer 200/axis (1); heater 500 (0); VAT charging 600 (1); burn resistors 1000 (0).
- A companion load table lives in a Claude Sheet artifact ("SpaceCoffee-1 Power Load Table": tabs Consumers, Modes, Converters, Power (mW), VAT). The config is the source of truth for the sim.

## 6. ADCS: state and lessons (read before touching it)

- Modes: `off`, `detumble`, `level_hold` (default: antenna X on the orbit normal so it stays level, camera +Z pitched 60° from nadir toward velocity), `prograde`, `retrograde`, `manual`. Six earlier modes (sun, spin, nadir, target, comms_cam, field_lock) were deleted on request.
- The sequencer changes attitude only twice: detumble after deployment, then `adcs.detumble_next` (`level_hold` or `stay`). Passes, imaging and thrusting do not touch attitude.
- Hold stages (`adcs.stage`): damp (full authority above a rate threshold) → slew (outside a capture cone) → hold (gentle PD).
- **Physics lesson**: magnetorquer torque is always perpendicular to B, so rotation about the field line cannot be touched at any instant. Stiff linear loops drag that leftover rotation around and never settle; full-authority B-dot on the total rate locks the spin onto the field line. Scheduling on the rate component perpendicular to B fixed detumble (~20 min from 10°/s, ~16–20 min from tip-off with 90 % residual-dipole compensation).
- **Open problem**: the hold modes still wander in and out of the capture cone (antenna level and pitch both in band only ~40–60 % of the time). The owner can slew by hand in ~15 s with manual torque, and finds the automatic modes far too weak at 1–3°/s and too strong near standstill.
- **Phase 8 (merged)** added: manual control about body axes with torquer mixing (`adcs.manual_kind` torque|rate, `adcs.manual_x/_y/_z`, `adcs.manual_rate_x/_y/_z`, `adcs.manual_drive`); per-axis channels `adcs.auth`, `adcs.rate_err`, `adcs.att_err_axis`, `adcs.tau_cmd`, `adcs.tau_ach`; `adcs.stage` (damp / slew X / slew pitch / hold); an "ADCS tuning" parameter group (`rate_fast` 1.0, `rate_slow` 0.3 deg/s, `auth_strong`, `auth_soft`, `deadband`, `bdot_tau`, `damp_rate`, `capture_cone`, `slew_rate` 0.5 deg/s, `slew_band`, hold/level period and zeta).
- **Phase 8 light-check results**: manual torque gives 79–98 % of the rotation about the commanded axis; manual rate tracks 2 deg/s, but after release ~0.4 deg/s along B remains. The two-rotation slew planner (rotate about B × (x_target − x_body), then about X) **does not converge**: from 107–126° error it never reached the 20° cone in 1 h (3 seeds). level_hold damps a 2 deg/s residual only to ~1 deg/s. With damping strong from 1 deg/s, detumble from 5 deg/s takes 52 min (was 16); setting `rate_fast`/`rate_slow` back to 5/3 restores 16 min but weakens 1–3 deg/s response.
- **Phase 9 (done by the orchestrator directly, no agents)**: `adcs.controller` = `classic` (default) | `field_aware`. Field-aware (in `adcs.py`, `_field_aware` / `_plan_uvu` / `_bdot_inertial`): never commands rotation about B; bleeds spin along B using the inertial field turn rate from the onboard field model (`fa_bleed`); corrects attitude only with a planned u-v-u manoeuvre about inertial axes across the field when its total turning <= `fa_plan_ratio` x error (with a 1.5x turning budget once started), else waits. Lessons: (1) magnetic torque cannot change angular momentum along B; strong damping across B *locks* that spin and continuous cross-field attitude correction *locks* the error axis onto B (dragging); (2) bleeding works (clean detumble 3 -> 0.01 deg/s in ~6 min; noisy 10 deg/s in 34-48 min vs classic not finishing in 1 h); (3) the old 0.05 deg/s rate deadband turned into 3 deg/min attitude drift; (4) the hold still does not converge (light check, level_hold, 3 seeds, 90 min: error median 70-110 deg, in band 2-18 %, 70-170 mW) — the owner tunes it himself on the ADCS page. New channels: `adcs.err_field_angle`, `adcs.ctrl_frac`, `adcs.rate_along_b`, `adcs.in_deadzone`; stage values `manoeuvre`, `wait field`. Deadzone cone in the Satellite view (B FIELD), FIELD/DEADZONE HUD in the Camera view, ADCS page (`/api/adcs/forecast`, `/api/adcsbench/*`, `server/adcs_routes.py`, `server/adcsbench.py`, `frontend/src/components/AdcsBench.tsx`).
- **Phase 10**: manual SAS (`manual_kind = rate`, shown as SAS) and the classic hold now use one proportional rate loop `_sas` (torque = I x rate error / `sas_tau`, default 4 s, deadband `sas_deadband`); the old classic damp/slew/PD stages were removed (they caused a steady ~1 deg/s spin). Classic hold commands rate = -`hold_gain` x attitude error (capped at `slew_rate`) plus the bleed term. Light check: spin gone (~0.2 deg/s, ~10 mW); attitude does not converge over 30 min. The owner said: do NOT work on whole-orbit / multi-orbit pointing behaviour; the team will define it. The short-term manual control is what they like.
- **ADCS next**: the attitude estimator is part of phase 11 (§11 D). Whole-orbit pointing (a planner timed to the field geometry) is on hold until the owner's team defines the desired behaviour.

## 7. Working locally and delivering

- Until now an orchestrator ran agents in a cloud workspace and copied changed files into the owner's folder. From phase 11 on, **you work directly in his folder** `C:\Obsidian\Projects\a_SATELLITE\Claude\Simulator App\Code` (Windows).
- If the folder is not a git repository yet: `git init`, commit everything as the baseline ("phase 10 baseline") before changing anything, then work on a branch `phase11` and commit after each finished item.
- Python: use `.venv\Scripts\python.exe` (created by `install.bat`). Tests: `.venv\Scripts\python.exe -m pytest -q tests` (~29 tests, ~90 s). Speed check: `.venv\Scripts\python.exe -m spacecoffee_sim --bench` (must stay above ~10 000 ticks/s).
- Frontend: `cd frontend && npm install && npm run build`; commit `frontend/dist`. Old hashed bundles in `frontend/dist/assets` can be deleted (keep the ones `index.html` references and `countries-50m-*.js`).
- Tell the owner to restart `run.bat` and refresh after a change. Saves (pickled sessions) may not load after code changes; warn him.

## 8. State at handoff (phases 8–10, all on `master`)

- **Phase 8**: manual ADCS about body axes with torquer mixing (TORQUE and SAS kinds; keys W/S pitch, A/D yaw, Q/E roll in the Satellite and Camera views); per-axis authority and error indicators; subsystem state pictograms with hover boxes; Ground view status box and minute dots; long link line to a GLIWICE marker; day/night lengths in the top bar; red Quit (`POST /api/quit`); camera capture/compression times per image kind on the camera entity; coarse time step above `timing.coarse_warp` (200×) or while skipping (`timing.coarse_tick` 1 s gives ~1.3×, 5 s ~8× at the cost of attitude accuracy); thruster `ops.vat_state` charging/off with `ops.vat_pulses`.
- **Phase 9**: `adcs.controller` classic | field_aware; deadzone cone in the Satellite view (B FIELD), FIELD/DEADZONE HUD in the Camera view; ADCS page (top bar) with authority forecast for the next orbit, ADCS test bench (headless trials on seeds, A/B compare, tuning parameters editable in place); see §6.
- **Phase 10**: SAS proportional rate loop (`adcs.sas_tau`, `adcs.sas_deadband`), classic hold rewritten on it (`adcs.hold_gain`, capped at `slew_rate`), sliders for numeric ADCS/attitude parameters, "How the ADCS settings work" at the bottom of the ADCS inspector, Settings menu rendered at the page root (a CSS filter on the header used to clip it), bar hide buttons on the bars with edge tabs to bring them back, logo and connection dot at the bottom of the left bar, realistic Earth fixed (output colour-space conversion in the shader; Sun direction rotated into world frame under the rotated satellite scene).
- The owner likes the short-term manual control. **Do not work on whole-orbit or multi-orbit pointing behaviour**; his team will define it.
- **Phase 11** (2026-11-25, one agent in a cloud workspace; git history there only, changed files copied into the owner's folder per part; **`frontend/dist` NOT rebuilt**: that workspace had no npm access, so the UI parts below are in `frontend/src` only, type-checked with stubs and rendered through an esbuild/React harness, and need `cd frontend && npm install && npm run build`):
  - **A radio/link**: budget chain both ways as channels `comms.dl.*` / `comms.ul.*` (entity *Link budget*), Friis noise (`gs.rf.lna_at_antenna`, `lna_gain`, `rx_nf`, `feed_loss`, `t_sky`), implementation loss both ends, ionosphere (`iono.*`: diurnal VTEC, pierce point, mapping, `frac_below_sat`, Faraday from IGRF at the pierce point; on by default), `gs.rf.pol_rx` single / dual (selection diversity, two receivers) / circular, `pol_tx`; packet downlink (`radio.packet_link`, fixed framing constants in `physics/lora.py` at the owner's request: 255 B payload incl. 4 B fragment address, explicit header, CRC, 8-symbol preamble), link re-evaluated every `radio.link_sample` inside a packet with the attitude propagated back on the body rate, PER logistic (`per_width_db`), lost fragments re-sent after the rest of their item; `ops.data.packet_bytes` removed; `radio.efficiency` only for the old model and hidden. UI source: `LinkBudget.tsx` waterfall in the radio / ground-station inspectors, lost / re-sent packet cells. Default downlink margins moved about -0.4 dB (Friis +1.7, implementation + scintillation -2, absorption -0.1) plus Faraday swings.
  - **B inspector**: `config/inspector.yaml` (sections, colours, order, `face.*` / `wing.*` patterns, `hidden`), sent with the schema; `lib/inspectorLayout.ts`, `Inspector.tsx`; test that every entry resolves.
  - **C faults**: `modules/faults.py` (order 1) + entity `faults` (torquer stuck / reversed, magnetometer / gyro dropout or bias jump, sun sensors dead, deploy element never releases, dead MPPT, degraded panel, radio silent / reset, TX degraded, heater stuck, thermistor offset, OBC reboot); marked hooks in adcs, eps, comms, thermal, ops; commands `inject_fault` / `clear_fault` (always direct, optional MET and duration); FAULTS panel source in `OpsPanel.tsx`; `thermal.t.battery` is now truth only (ground sees the thermistor); after an OBC reboot safe mode is held until a `set_mode`.
  - **D estimator**: `physics/estimator.py` MEKF (attitude + gyro bias, TRIAD start, sun vector from two or more lit photodiodes); `adcs.estimator` truth_noise (default) | estimator; gyro-only in eclipse unless `est_mag_eclipse`; channels `adcs.q_est`, `est_err`, `est_sigma`, `bias_est`, `bias_err`, `est_status`; ADCS bench summary gains knowledge error in sun / eclipse. Bench check: 0.4-0.5 deg sunlit, 1-2 deg eclipse median (max ~2.7), 0.2-0.3 deg with the magnetometer in eclipse; the hold still does not converge in any setting.
  - Tests 45 (was 29; `tests/test_faults.py` new), bench ~24 000 ticks/s (17 500 in a pass with packets, ~18 000 with the estimator on).
- **Phase 12** (2026-11-25, orchestrator session; phase 11 imported from the owner's folder and its frontend built here):
  - Owner's rule: **no instructor / training framing**. Faults are just sim-side faults (`SIM_COMMANDS`, "Inject fault (sim)").
  - Estimator: gyro + magnetometer always, each sunlit photodiode a scalar update (`Mekf.update_scalar`; single lit diode counts, dark-but-expected-lit diode corrects), `css_sun_vector` generalised to any diode set (TRIAD start); `est_mag_eclipse` removed; status `mag+gyro`. `adcs.css_axes` any 1-12 signed axes (`adcs.css` size 12). Magnetometer errors `mag_bias`, `mag_bias_rand`, `mag_scale`, `mag_misalign`, `mag_res` (`AdcsModule._mag_errors`, own RNG stream).
  - Link: atmosphere and scintillation depend on elevation (`comms.atm_slant`, `iono.mapping_function ** scint_exp`). Comms keeps the last 30 passes with 1 s rows (`pass_list`, `pass_rows`; `GET /api/passes`, `/api/passes/{n}`) for the PASSES page.
  - OBC reboot: `faults.obc_reboot_time` window (`faults.obc_down`): radio silent (start SF after), ADCS off, commands fail, then detumble.
  - Camera check `physics/camera.py`, called from `ops._start_capture`; record field `camera`.
  - Research: `beta_deg` / `beta_side` on `/api/research/start`, `GET /api/research/beta`; summary metrics for excess / curtailed energy per orbit, link quality and knowledge error; series `curtailed_mW`, `est_err_deg`, `beta_deg`.
  - UI: PassReport, PowerFlow (POWER page), PolDial (GroundView), ghost + 3-sigma cone + estimator chip (SatelliteView / SatHud), Navball (manual mode), COARSE badge, inspector fold / pin (`lib/prefs.ts`, localStorage), pages lazy-loaded and three / react split into their own chunks.

- **Phase 13** (2026-11-25): inspector bar (search, compact, reset / save defaults: `POST /api/entity/{id}/reset`, `/save_defaults`, `core/yaml_edit.py` edits the value token in place and re-parses before writing), colour-coded foldable categories (`lib/prefs.ts` TOGGLED), sliders only for ADCS control / manual / tuning; time control (0 = pause, coarse colour, WARP), day / night orbit bar, red borders while paused; SAT LOG / SIM LOG split (`isSatEvent` in `MissionLog.tsx`); OBC heater (thermal `_obc_heater`, eps load `obc_heater`, `eps.p_surplus`); ADCS module steps at `adcs.est_rate` with the controller every control period (`AdcsModule.step` / `_control_step`; the schedule is now built after configure); no initial queue items; Faraday from `iono.pre_aos`; auroras and cloud detail (`viewer/earth.ts`, visual only, dipole pole hardcoded there).

- **Phase 14** (2026-11-26, visuals): start menu rewrite (`StartMenu.tsx`, own WebGL renderer for the hero scene); orbit view: `colourTrack` (slow message `ground_track.lit`, cylindrical shadow in `runner._publish_slow`), `updateFootprint`, `pollImages`, SAA shell (`lib/saa.ts`); satellite view: plume particles, `glintMap` roughness / metalness maps on cell faces (`satModel.ts`), camera-space lens flare; `/api/sky` `next.track`; Systems sparklines (`lib/spark.ts`, sampled while the list renders).

- **Phase 15** (2026-11-26): exact internal radiation (`ThermalNetwork(..., rad_links)`), save fingerprint (`ops/state.py schema_key`), `skip_to` `warp_after`, Settings regroup + `TimeWatch.tsx` (AOS action, pause on alarm), map atmosphere fix and vector borders (`earth.ts borderGeometry`), navball placement and rate / acceleration vectors.
- **Phase 16** (2026-11-26): orbit energy per load / surface / battery in the EPS (`eps.e_orbit_*`, mWh unit added), two-line Systems rows with fault flags (`Overview.tsx FAULT_ROWS`), twilight in `earth.ts` and penumbra sunlight colour, camera picture box (`TakePicture` → `.cam-box`), ID/NAME in the inspector, left bar edge tab (`App.tsx`), VAT pulse-only plume.

## 9. Known model limitations (structure, not parameter values)

- Thermal: one temperature per node, no view-factor geometry, flat-plate albedo, constant albedo/IR, internal radiation exact T^4 but with a simple area split (no view factors), thermostat at 5 s resolution.
- Power: energy bookkeeping only, proportional shading, flat 10 % per stage, no battery ageing or temperature-dependent capacity.
- Attitude: torquers don't disturb the magnetometer, no solar pressure torque, no flexible wings/tape, no thruster torque.
- Orbit/environment: static atmosphere, spherical Earth for eclipse, no Moon/solar-pressure perturbations.
- Link: evaluated once per second (packets sampled inside); instant SF changes; stowed antenna as a flat loss.
- Ops: instant uplink; the camera check is a flat-albedo estimate and never blocks a capture; saves are not version-portable; no per-item storage delete.

## 10. Roadmap / tabled

1. **Phase 11** (§11): radio and link (full editable budget, ionosphere and Faraday rotation, dual-polarization ground receivers, packet drops with simple retransmit), inspector regrouping, fault injection, attitude estimator.
2. Real-ops tooling: TLE import, rotator and Doppler export for the Gliwice station, pass predictor and link budget reusable in the Python ground station software.
3. Seasonal studies; orbit lifetime with and without thruster (beta-angle option in RESEARCH: done in phase 12).
4. Parameter sweeps (explicitly at the end).
5. Time scrubbing/replay, camera footprint on the globe, deployment animation (power-flow diagram, navball, coarse-step flag: done in phase 12).
6. **Thermal model rework for the printed frame** (owner, 2026-12-10). The frame will be printed polycarbonate (PC) with a few metal heat paths and heat-reservoir blocks inside, not the 77 g aluminium block the model assumes today (`thermal.m_frame` 76.8 g, `cp_frame` 900 J/kg/K, one isothermal node). To do: model PC as a poor conductor (k ≈ 0.2 W/m·K, cp ≈ 1.2 kJ/kg·K) split into several nodes so gradients across the frame show; give each heat path and reservoir block its own node (mass, material, cp) and link it to the parts it serves; derive the conductances (`face.*.g_frame`, `thermal.g_battery`, `g_obc`, `g_radio`, `g_camera`, wing hinges) from geometry and material (k·A/L, contact conductance) instead of the current guesses (0.1 W/K assumes metal contact). All temperature and battery-heater results so far rest on the aluminium frame and must be re-run after the rework.
7. Later/optional: launch cinematic, TinyGS stations, firmware-in-the-loop hooks, real-telemetry mission-control mode, outreach mode, "what if" momentum options (small reaction wheel, passive magnet + hysteresis rods).
Dropped for now: loading the OBJ CAD model (the placeholder model is good enough).

## 11. Phase 11 brief (agreed with the owner on 2026-11-25)

Work through the parts in this order; each part ends with its checks and a commit. Every new number is a live parameter with `# ASSUMED` where it is a placeholder; new channels get plain-language descriptions (they appear in the inspector automatically, grouped by entity and `group`). Update `README.md` ("Using it") and `docs/contracts/comms.md` / `adcs.md` / `ops.md` as you go. Report to the owner in terms of **where the control is and how to use it**, not code.

### A. Radio and link (main item)

Code today: `spacecoffee_sim/modules/comms.py` (1 s rate) and `spacecoffee_sim/physics/link.py` (`fspl_db`, `dipole_gain_dbi`, `noise_floor_dbm`, `lora_bitrate`, `pointing_loss_db`, `pol_loss_db`). Existing parameters: `radio.*` (freq, bw, sf, sf_fast, tx_power, cr, ldro_auto, sf_mode, sf_up_margin, sf_hyst, sf_dwell, snr_req, efficiency, link_dl_only, nf, ext_noise, cable_loss, q_*), `antenna.*` (gain, null_floor, stowed_loss, …), `gs.rf.*` (tx_power, antenna_gain, beamwidth, max_point_loss, roll, pol_mode, pol_fixed, pol_iso, cable_loss, nf, ext_noise, atm_loss), `gs.rotator.*`.

**A1. Full link budget, every term settable, shown as a chain.**
- Both directions (downlink and uplink) as an ordered list of terms in dB/dBm: TX power → TX feed/cable loss → TX antenna gain (live pattern) → TX pointing loss → polarization loss (geometry + Faraday, see A2/A3) → free-space loss → atmospheric loss → ionospheric absorption (small, settable) → scintillation margin (settable) → RX antenna gain (live pattern) → RX pointing loss → RX feed loss → received power; noise: RX noise figure with **cable loss before the LNA raising the system noise figure** (Friis; settable "LNA at the antenna" yes/no and LNA gain), antenna noise temperature (sky + settable man-made/city noise temperature or dB above kT), bandwidth → noise floor; SNR → margin against the LoRa demodulation threshold for the active SF (existing table) minus an implementation loss parameter.
- Publish every term as a channel (`comms.dl.<term>`, `comms.ul.<term>`, units dB/dBm) so it can be charted.
- UI: in the Radio (LoRa) inspector and the ground station inspector, a **link budget waterfall** (a small bar/step chart of the chain, downlink and uplink tabs) plus the table of terms with their live values; each term's parameter editable right there (reuse `ParamRow`).
- Keep the existing channel ids (`comms.snr`, `comms.margin`, `comms.p_demand`, `comms.p_rf`, `comms.link_up`, `comms.bitrate`, …) working.

**A2. Ionosphere and Faraday rotation (optional, switch `iono.enabled`).**
- Diurnal vertical TEC model: VTEC(local solar time, geomagnetic or geographic latitude, solar activity). Suggested shape: night floor + day peak with a cosine-like daytime bulge peaking ~14 h local time and a latitude factor; parameters `iono.vtec_day_peak` (TECU, ASSUMED ~30 at moderate solar activity), `iono.vtec_night` (TECU, ~5), `iono.peak_hour` (14 h), `iono.solar_activity` scale (0.3 … 2), `iono.shell_height` (350 km).
- Slant TEC along the ground station → satellite line with a single-layer mapping function at the pierce point (shell height) and local time at the pierce point.
- **The satellite at ~525 km is near the top of the F2 peak**: only part of the column lies between it and the ground. Parameter `iono.frac_below_sat` (ASSUMED ~0.6), applied to the slant TEC.
- Faraday rotation angle Ω = 2.36e4 · B∥ · STEC / f² (SI: Ω rad, B∥ tesla along the propagation path at the pierce point from the existing IGRF in `physics/magfield.py`, STEC electrons/m², f Hz). At 435 MHz this is several radians by day, much less at night; that is the point.
- Add Ω to the geometric polarization mismatch before computing the polarization loss for linear-to-linear links. Channels: `comms.vtec`, `comms.stec`, `comms.faraday_deg`, `comms.pol_angle_deg`, `comms.pol_loss`.
- Optional: ionospheric absorption term from STEC (tiny at 435 MHz; keep it as a settable constant if in doubt).

**A3. Ground station polarization options (`gs.rf.pol_rx`):**
- `single_linear` (today: one linear Yagi, `gs.rf.roll`),
- `dual_linear` (two orthogonal linear Yagis H and V with separate receivers; **selection diversity**: per packet/sample use the stronger branch; polarization loss is then at most 3 dB plus isolation effects; publish both branch powers and which branch is used),
- `circular` (RHCP/LHCP: constant 3 dB loss against the linear dipole, immune to Faraday; settable axial-ratio penalty).
- Uplink TX polarization: parameter `gs.rf.pol_tx` (H, V or circular) because only one antenna transmits.

**A4. Packet-level link, drops and simple retransmit (owner's choice).**
- Packet airtime from the LoRa formula (SF, BW, CR, preamble, payload `ops.data.packet_bytes`, header, CRC, LDRO). Simulate packets back to back while the radio is transmitting downlink data (tx duty as today).
- **Evaluate the link within each packet on a finer grid** (e.g. every 0.1 s using the attitude state, so a spinning dipole or a rotating polarization shows up). A packet is lost if the margin is negative at any sample during its airtime, softened by a LoRa packet-error-rate curve vs SNR margin (steep, ~1–2 dB transition; parameter `radio.per_width_db`). Use the seeded RNG.
- **Simple retransmit**: a lost packet's bytes stay in the queue item (its fragment is re-sent later in the pass or on the next pass). No ACK protocol modelled; assume the ground reports missing fragments.
- Channels: packets sent / lost / retried (per pass and total), packet error rate, effective throughput (bit/s after losses). Per-pass summary event gets these numbers.
- UI: the downlink packet grids (OPS tab, Ground view) mark lost-then-resent fragments; strip-chartable PER; LOG entries for bursts of drops.
- Performance: the sim must stay above ~10 000 ticks/s (`python -m spacecoffee_sim --bench`); do the fine-grid evaluation only while in view and transmitting.

**Checks for A**: hand checks in `tests/test_comms.py` (Faraday angle for a known STEC and B∥ at 435 MHz; Friis noise figure with a lossy cable before the LNA; selection diversity never worse than the better single branch; packet airtime matches the LoRa formula for SF7 and SF10). Look at live passes in the UI with `iono.enabled` on and off, and with `gs.rf.pol_rx` single, dual and circular; check the waterfall terms add up to the margin.

### B. Inspector regrouping (tabled from the owner's earlier list)

- In the Inspector, group related parameters (and telemetry), colour-code the groups (subtle coloured group header bar, consistent palette), and **push the most important ones to the top** of each entity.
- Implement as a small table (e.g. `frontend/src/lib/paramOrder.ts`, or `priority`/`group` fields in YAML) mapping parameter id → group and priority; unknown parameters fall to the bottom in their YAML group. Start with the entities the owner uses most: ADCS, Radio (LoRa), ground station, Battery/EPS, Thruster, Camera, faces/wings, Thermal.
- Keep sliders, MOD/ASSUMED badges, reset, hover descriptions.
- Check: screenshots of the main entities.

### C. Fault injection

- A fault list with on/off and optional scheduling (at a mission time, or for a duration):
  - magnetorquer axis stuck at zero / stuck on / reversed polarity,
  - one wing or the antenna failing to deploy (burn never succeeds),
  - MPPT dead (one of the five) and panel degraded (efficiency factor),
  - radio reset / radio silent for a duration, TX power degraded,
  - battery heater stuck on / stuck off, thermistor offset,
  - magnetometer / gyro dropout or bias jump, sun sensor dead,
  - OBC reboot (watchdog) returning to a safe default mode.
- Implement as one `faults` module/entity with parameters per fault (so they show in the Inspector and can be set by commands), applied inside the affected modules with minimal, marked edits.
- Commands in the OPS tab: inject / clear fault (direct, sim-side), and a FAULTS panel listing active faults. Ground knowledge: faults are truth-only; the operator sees only their effects in downlinked telemetry.
- Events in the LOG for inject/clear and for observable consequences (e.g. "deploy burn 3 failed").
- Check: inject each fault on a live sim and confirm the expected effect in the affected channels and the LOG; add a test per fault class.

### D. Attitude estimator

- Replace "true attitude + `adcs.att_knowledge_err` noise" with an estimator fed by the simulated sensors (magnetometer, coarse sun sensors, gyro): a TRIAD/QUEST-style vector solution when the Sun is visible plus gyro propagation, or a small multiplicative EKF (attitude + gyro bias), whichever fits the time; keep it readable.
- Switch `adcs.estimator` = `truth_noise` (today, default until the owner says otherwise) | `estimator`. In eclipse with no sun vector, the estimate must propagate on the gyro and degrade visibly.
- Channels: estimated attitude, estimation error (truth-only), estimated gyro bias, estimator status (sun-aided / gyro-only).
- The controllers (SAS, hold, manual) use the estimate when `adcs.estimator = estimator`.
- Check: trials on the ADCS bench in each setting; report the estimation error in sunlight and in eclipse; add a test that the estimate converges from a wrong initial attitude when the Sun is visible.

### Final report to the owner

Per part: what was built, where the controls are (Inspector / OPS / Settings / pages), what is tabled and why, assumptions added, check results. Keep it short and practical.
