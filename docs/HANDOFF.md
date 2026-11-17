# SpaceCoffee-1 Mission Simulator: handoff

Written 2026-11-17 (updated after phase 9) for an Opus agent (for example Claude Code run locally) taking over from the orchestrated multi-agent setup. Read this first, then `README.md`, `docs/CONTRACTS.md` and `docs/contracts/*.md`.

## 1. What this is

A mission simulator for **SpaceCoffee-1**, a PocketQube 1P student nanosatellite from Politechnika Śląska (ground station in Gliwice, Poland). It is a **good-looking ops and design tool**, styled after heavily modded Kerbal Space Program, that the owner runs himself to refine the satellite design. It is not NASA-grade.

Main goals, in the owner's words: energy budget, thermals, ADCS dynamics, link budget, visualization. Every setting must be tweakable live and results must be visible and presentable.

## 2. How the owner wants you to work (important)

- **You write the app; he does the engineering.** Do NOT run simulation studies, sweeps or tuning campaigns, and do NOT report engineering conclusions about the satellite unless he explicitly asks. This was the biggest friction point so far.
- **Light verification only**: TypeScript build clean, server starts, existing tests (`pytest tests`, ~29 tests, ~90 s) once, a few screenshots of changed views if a headless browser is available. No new test suites or harnesses unless asked.
- **Usage is limited on his plan.** Be economical. If a feature turns out heavy, **table it** and say so in one line instead of doing it.
- **Ask with AskUserQuestion** before non-trivial or ambiguous work (new dependency, schema/API change, two readings that give visibly different results). He says "AUQ" when he wants questions.
- **Change only what he asked**; propose extras, don't add them unasked. Every numeric value is a live parameter in YAML config, never a magic number in code; placeholders are marked `# ASSUMED`.
- **Power is in mW everywhere**, with a flat 10 % loss per conversion stage. No currents/voltages beyond a display-only battery voltage.
- He reports feedback as long bullet lists after using the app. Implement each item, keep a per-item status, and tell him plainly what was not done.
- After delivering, tell him **how to use** the new things (where the control is), not what the code does.

## 3. Running it

Windows machine; the code lives in `C:\Obsidian\Projects\a_SATELLITE\Claude\Simulator App\Code`.

- `install.bat` creates `.venv` and installs `requirements.txt` (avoids the wrong-Python pip problem he hit early on).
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

## 5. Satellite facts (from the owner)

- PocketQube 1P, 250 g total (constant), body ~55 mm cube, bottom plate (Y−) 58 × 64 mm doubles as rail mount.
- Body axes: **Z+ front** (logos, camera lens cutout, radio 26×16×3 mm, 2 g, soldered to the inside of the front PCB; no cells), **Z− back** (vacuum arc thruster in the centre, thermally part of the face; 8 cells, 1408 mm², one MPPT), **Y+ top** (2 cells, 2000 mm²), **Y− bottom** (9 cells, 1584 mm², rail endstops), **X± sides** (2 cells, 2000 mm² each; each side's two-sided wing is wired in parallel on that side's MPPT).
- Wings hinged at the top edge of the side faces, deployed 135° to the side plate; thermally mostly decoupled.
- Antenna: tape dipole along X, 2 × 162 mm, 8 mm wide, 0.5 mm stainless steel, each element held by 2 bolts; stowed it wraps around the body and holds the wings. Deployment by burn resistors after a 30 min timer.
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
- **Next step if ADCS is picked up**: a planner that waits until its rotation axis has authority (field geometry timing) and bleeds the along-B rotation as the field turns; an attitude estimator with gyro-bias estimation (pointing currently uses true attitude + 1° noise). This is a dedicated session, not a light change. Ask the owner first.

## 7. Delivery to the owner

- The orchestrator merged agent branches into `master`, ran `pytest tests` once, exported with `git archive master`, and copied **only new/changed files** into his Windows folder (deleted files must be deleted by hand; tell him which).
- Restart `run.bat` and refresh after each delivery. Saves (pickled sessions) may not load after code changes; warn him.
- Old hashed bundles pile up in `frontend/dist/assets`; tell him which to keep.

## 8. Phase 8 (finished and merged on `master`)

All three phase 8 branches are merged; 29 tests pass. Item lists kept below for reference. Still worth verifying in the browser (never seen together): manual arrows sized by authority, the TORQUE/RATE switch, the thruster charge icon reading `ops.vat_state`, the ☀/☾ day/night badge reading `ops.sunlit_time`/`ops.eclipse_time`, and Quit actually ending the server. Ops extras: `timing.coarse_warp` (200x) and `timing.coarse_tick` (1 s gives only ~1.3x speed-up; 5 s gave ~8x at the cost of attitude accuracy); thruster state has no separate "firing" value, each `ops.vat_pulses` increment is one firing. Not yet shown in the UI: the `ops.coarse_step` flag.

**phase8-adcs** (ADCS files, `adcs` config, `tests/test_adcs.py`, `docs/contracts/adcs.md`): two-rotation slew planner; manual control about body axes with torquer mixing, torque and rate kinds; per-axis authority/error channels; "ADCS tuning" parameter group with new defaults (saturating damping from ~1°/s using the rate perpendicular to B, smooth taper, small deadband near standstill). Light check: slew reaches cone, manual axes rotate correctly, rate kind tracks 2°/s and stops, 2°/s residual damped quickly.

**phase8-ops** (`modules/ops.py`, `ops/`, server route files, `docs/contracts/ops.md`): camera capture/compression times per image kind as camera parameters (remove old ops-level timing); `POST /api/quit` (autosave then clean shutdown); coarse time step when skipping or above 200× warp, with a flag (table if it needs non-trivial attitude-dynamics changes); thruster `charging` state distinct from firing; channels for current orbit sunlit and eclipse durations.

**phase8-ui** (`frontend/`, README, `server/ui_api.py`):
1. Manual arrows: per-axis colour coding, two small opposite arrows per axis sized by `adcs.auth`, commanding body-axis rotation.
2. Manual control in the Camera view, rate kind ("reaction wheel" feel), keys W/S A/D Q/E, hold to command a rate, release for zero.
3. Per-axis error and authority indicators on every manual control.
4. MANUAL MODE button toggles back to the previous mode.
5. Clicking empty space clears the orange highlight but keeps the Inspector.
6. Subsystem state icons as small subtle pictograms directly on the subsystems, no text; descriptions in the hover box; thruster charge and fire icons (owner explicitly asked for charging).
7. Ground view: status box to the top left; a dot every minute on the sky track.
8. Satellite view: much longer link line ending in a ground-station point.
9. Replace the beta badge near the sun/umbra indicator with current day and night lengths.
10. Fade stars when the Sun is in the viewport.
11. Graphics setting: sunshine strength.
12. Red Quit button with confirm, then a "simulator stopped" screen.

## 9. Known model limitations (structure, not parameter values)

- Thermal: one temperature per node, no view-factor geometry, flat-plate albedo, constant albedo/IR, internal radiation linearised around 293 K, thermostat at 5 s resolution.
- Power: energy bookkeeping only, proportional shading, flat 10 % per stage, no battery ageing or temperature-dependent capacity.
- Attitude: no estimator, torquers don't disturb the magnetometer, no solar pressure torque, no flexible wings/tape, no thruster torque.
- Orbit/environment: static atmosphere, spherical Earth for eclipse, no Moon/solar-pressure perturbations.
- Link: no packet protocol (by design), no Faraday rotation/multipath, instant SF changes, stowed antenna as a flat loss.
- Ops: instant uplink, imaging doesn't check pointing or lighting, no faults/anomalies yet; saves are not version-portable; no per-item storage delete.

## 10. Roadmap / tabled

Agreed or tabled, roughly in priority order:
1. Owner feedback on the phase 10 build. **Tabled from his last list:** Inspector parameter grouping by relation, colour-coded groups, most important parameters at the top (needs a per-entity grouping/priority table). Also: show the coarse-step flag in the UI.
2. Anomalies and fault injection (fault list to be agreed with the owner).
3. Attitude estimator; "what if" momentum options (small reaction wheel, passive magnet + hysteresis rods).
4. Beta-angle option in the RESEARCH run dialog; seasonal studies; orbit lifetime with and without thruster.
5. Parameter sweeps (explicitly at the end).
6. Time scrubbing/replay, power-flow diagram, camera footprint on the globe, deployment animation, navball.
7. Later/optional: launch cinematic, TinyGS stations, firmware-in-the-loop hooks, real-telemetry mission-control mode, operator training mode, outreach mode.
Dropped for now: loading the OBJ CAD model (the placeholder model is good enough).
