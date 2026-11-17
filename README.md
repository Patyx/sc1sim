# SpaceCoffee-1 mission simulator

Single-user ops/engineering simulator for **SpaceCoffee-1**, a PocketQube 1P
student nanosatellite (Politechnika Śląska, Gliwice). Python core (headless,
deterministic), FastAPI/WebSocket server, React + Three.js frontend.

Click install.bat, after it finishes, run.bat, the frontend opens in a browser.


Node.js is **not** needed to run: the built frontend is committed in `frontend/dist`.

## Rebuild the frontend (only after editing `frontend/src`)

```
cd frontend
npm install
npm run build        # type-checks (tsc) then builds into frontend/dist
npm run dev          # optional: hot-reload UI on :5173, proxies to the Python server on :8000
```

## Checks

```
python tests/test_sanity.py        # or: python -m pytest -q tests
python scripts/ws_check.py         # with the server running: stream + param round-trip
```

## Using it

The window has a top bar, a left bar (systems), the 3D viewer in the centre,
the inspector on the right and a bottom bar. Three pages are switched in the
top bar: **LIVE** (the default), **PARAMS** and **RESEARCH**.

**Start menu (☰, top left; shown at launch).** *Run new simulation*: altitude,
orbit by inclination + LTAN (or sun-synchronous) or by beta angle, epoch, seed,
start stowed or deployed. *Resume latest autosave*, *Save* under a name, *Load* /
✕ delete from the list. Sessions, beta-angle orbits and the stowed/deployed
choice: by beta angle also pick the day or night side (the backend solves the
LTAN for that beta at the epoch). Autosaves are made every
`session.autosave_min` minutes and on server shutdown; *Resume* loads the newest.

**Pages (top bar).** LIVE, PARAMS, RESEARCH, **POWER** (power budget per
mission mode from the backend, rows coloured by margin, CSV export, PRINT for a
print-friendly sheet) and **CALIB** (upload a measured-data CSV, map its columns
to simulated channels or research-run columns, set a time offset, see measured
vs simulated with mean and max difference; no fitting). The **β** badge shows
the current beta angle.

**Imaging and downlink.** Camera tab: **◉ SMALL / ◉ LARGE** grab the current
camera view and send it with the take-image command; the toolbar shows
capturing (1 s), processing (20 s), then the latest picture's state (stored on
board, downlinking, on the ground) and the on-board storage used. The OPS tab
and the Ground view show queued logs as ≡ icons and images as grids of packet
cells that fill in as packets arrive; the Ground view's right column lists the
pictures that reached the ground (click to enlarge; partly received ones show
progress).

**Time skip.** Click a pass in PASSES and choose *SKIP TO 3 MIN BEFORE AOS*;
a banner shows while the server fast-forwards (CANCEL stops it).

**Satellite view (phase 7).** State icons next to each subsystem and in the
SYSTEMS list (camera idle/capturing, OBC sleep/active/compressing, radio
RX/TX/off, thruster firing, ADCS mode/torquing, battery charging/discharging/
heater; ⚠ on alarm). Rotation (cyan) and torque (orange, thicker) arcs start at
the same point, so opposing torque is drawn going the other way; torque half
circle = half the maximum. In ADCS *manual* mode, click the orange curved
arrows around the satellite to drive a torquer in that direction; click again
to stop (active ones bright). Internals: EPS, OBC and ADCS boards stacked
horizontally, battery at the top centre with a small ♨ when heating. Sun,
nadir and velocity arrows are always drawn on top.

**Manual ADCS (phase 8).** *MANUAL MODE* (ATTITUDE box, ADCS inspector, Camera
view) toggles: click again to return to the previous mode. In manual mode each
body axis has two small curved arrows next to the satellite, coloured like the
axis triad (X red, Y green, Z blue) and sized by the torque authority currently
available about that axis (`adcs.auth`); click one to rotate about that axis,
click again to stop. *TORQUE / RATE* picks `adcs.manual_kind`. Every control
panel lists per axis the ⟲ / ⟳ buttons, an authority bar and the current error.
Camera view, reaction-wheel style: hold W/S (pitch), A/D (yaw), Q/E (roll) to
command a rotation rate (setting *Rate*), release to command zero.

**Selection.** Clicking empty space in a 3D view removes the orange highlight;
the inspector keeps the last selection. Subsystem state icons are small
pictograms on the parts (camera, computer, radio RX/TX, thruster charge bar
filling then a flash on each pulse, ADCS torquing, battery charge/discharge/
heater, a triangle on alarm); hover one for its description.

**Top bar.** ☀ / ☾ shows this orbit's sunlit and eclipse minutes (hover for the
beta angle). **⏻ QUIT** (red, with a confirm) stops the server and shows a
"simulator stopped" page. Ground view: status box at the top left, a dot every
minute along the pass track. Satellite view: long radio line ending at a
GLIWICE marker. Stars fade when the Sun is in view.

**Graphics (⚙ Settings).** Sunshine strength, ambient brightness, Earthshine, texture resolution,
atmosphere glow, stars, Moon (analytic position, phase lit), state icons.

**Top bar.** Left: pause and warp steps (1x, 5x, 10x, 50x, 200x, 1k, 10k)
with the warp actually achieved (red when the machine cannot keep up), then
UTC (hidden on narrow screens; hover MET for it) and MET; Sun state; ground
station contact / time to AOS; the spacecraft mode (sequencer mode when the
ops module is present, else the active ADCS mode); an amber/red badge when a
value is outside its limits (hover for the list). Right side: page switch,
**ID / NAME** (variable ids such as `eps.soc` or plain names everywhere; long
names are shortened, hover for the full name and id),
◧ ⬓ ◨ show/hide the
left, bottom and right bars, ⚙ **Settings**, connection dot.

**Settings (⚙).** UI size (70-160 %), which bars are shown, inspector order
(telemetry above parameters by default), names, smooth motion (positions,
attitude and Earth rotation are interpolated between telemetry snapshots),
HUD boxes on/off, animated radio link, full scale of the rotation arcs, realistic
Earth and clouds, and **Bar background**: opaque, or 70 / 50 / 20 % so the 3D
view extends behind the bars and shows through them.
Settings are kept in the browser. **Resize** a bar by dragging its inner edge;
double-click the edge for the default size.

**Left bar.** *SYSTEMS*: one row per subsystem, power unit and solar panel
with temperature (°C), power in mW (+ generation / charging, − consumption,
battery side) and state (ACT / STBY / OFF). A coloured edge marks a warning or
alarm. Click a row to open it in the inspector. *ENTITY TREE*: the full tree.

**Inspector (right).** The title row has **TRUTH / GROUND** (GROUND dims
truth-only channels). The **thruster** (Thruster (VAT)) and the
**battery** show an AUTO / ON / OFF control in their header: thruster ON
charges and fires continuously at `vat.pulse_rate` whatever the sequencer
mode (pulses, impulse and delta-V keep counting; OFF blocks firing; AUTO =
sequencer), heater ON/OFF overrides the thermostat (AUTO = thermostat). They
set `vat.manual` and `battery.heater_mode`. Telemetry, then parameters of the selected item (order
in Settings); edit a parameter and press
Enter (Esc cancels, ↺ resets to the config default). Tags: MOD (differs from
config), ASSUMED (placeholder value), RESTART (applies on *Restart mission*).
Solar panels and wings have an ON/OFF button in the header with the panel and
MPPT power. Telemetry rows turn amber/red outside limits; ∿ adds a channel to
the strip chart.

**Centre views** (tabs above the viewer). In the Orbit, Satellite and Camera
views, **MAP / REALISTIC** switches the Earth rendering. Realistic uses
`assets/Daylight_topo_10800x5400.jpg` (day), `assets/BlackMarble_3600x1800.jpg`
(night lights) and `assets/cloud_combined_2048x1024.jpg` (clouds, toggle
*CLOUDS*) with a blue haze at the limb; the day map is downscaled to the
GPU's texture limit when loaded. If a file is missing, a note appears in the
toolbar and the map look is kept.
* *ORBIT*: Earth with day/night, orbit, ground track, Gliwice and its
  visibility circle, Sun. *B FIELD* draws tilted-dipole field lines;
  *FOLLOW SAT* keeps the satellite centred.
* *SATELLITE*: the spacecraft in its body frame with the Earth (true direction
  and angular size, day/night), Sun and stars moving with the attitude; Sun,
  nadir and velocity (green, long) arrows. **BODY / STABLE**: BODY keeps the
  camera fixed to the satellite (the world turns); STABLE keeps the camera fixed
  in the orbit frame (velocity to the right, zenith up) so the satellite visibly
  rotates. Hover a part for a small box with its temperature, power and state.
  Curved arrows around each body axis: orange =
  magnetorquer torque (half circle = the maximum, `adcs.mtq_dipole` x |B|),
  cyan = body rotation rate (half circle = the full scale in Settings, 5 °/s
  by default); they are static and only change length. The ATTITUDE box
  (click its title to collapse; hover any row for an explanation) sets the
  attitude model (`att.model` ideal / dynamic), the ADCS mode (`adcs.mode`, list
  taken from the parameter) and *After detumble* (`adcs.detumble_next`, e.g.
  `stay`) live. When the ADCS provides manual torquer overrides, three switches
  (− / 0 / +, `adcs.manual_x/y/z`) and a *MANUAL MODE* button appear here and in
  the ADCS inspector header. During a pass a line points to Gliwice.
  Model details: the front face uses `assets/Front texture.JPG` when present;
  the thruster shows its copper anode, ceramic ring and zinc cathode ring with
  a blue-green flash on each pulse; the lens flashes while a photo is taken and
  a green LED blinks on the OBC while it compresses; *HEATER* appears on the
  battery while the heater is on; when stowed, the antenna tapes are wound
  round the body over the folded wings. In eclipse the bars and HUD dim slightly.
  *OVERLAY* colours faces, wing sides and internal blocks by temperature,
  solar power, illumination or absorbed heat (legend bottom right); an overlay
  switches on *X-RAY* (translucent shell, internal blocks: battery, OBC, radio,
  camera, thruster, EPS board), which can also be used alone. With the
  temperature overlay, **REL** colours from the current coldest to hottest part
  and **ABS** colours each part within its own operating limits (blue = at its
  minimum, red = at its maximum); the antenna tape is included. *B FIELD* shows
  the local field direction through the spacecraft. Click any part to inspect it.
* *GROUND*: sky view from Gliwice (zenith in the centre, N up): elevation
  rings, minimum-elevation mask, the current/next pass track with AOS/TCA/LOS,
  the satellite, the Sun, the Yagi pointing and its beam cone, and readouts
  (az, el, range, Doppler, margin, SF, rotator angles and axis speeds).
* *CAMERA*: what the camera sees along body +Z (+Y up) with the horizontal
  field of view `camera.fov_h` (edit it on the Camera entity). Top right: the
  rotation-rate (cyan) and torque (orange) arcs per axis. During a pass,
  Gliwice is marked and the radio link drawn. **◉ TAKE A PICTURE** sends the
  `take_image` command (thumbnail, direct) to the sequencer.
* *ORBIT* also shows status tags next to the satellite: SUN / SHADOW, TX,
  PHOTO, THRUST.
* **Radio link** (orbit, satellite and camera views, while in view): the line
  is green when the downlink margin is 3 dB or more above `limits.margin_min`,
  amber above the threshold, red below or with the link down. Moving cyan dots
  = downlink data (satellite to ground), amber dots = uplink possible.

**Bottom bar** (▲ enlarges it, ✕ hides it): *PASSES* (next 24 h), *LOG* (the
major events in plain form: mode changes, images taken, items downlinked and
kB sent, housekeeping logs, pass summaries, SF changes, power cutoff, heater
on/off, limit alarms, commands; filter chips), *EVENT LOG* (everything, filter
by kind), *STRIP CHART*, *OPS*.
* Strip chart: pick channels with *+ channel* or ∿ in the inspector. Traces
  with the same unit share a lane with its own y axis (major and minor
  horizontal gridlines). Time window chips
  (2 min to 1 day, all), MET or *UTC* time axis, hover for values, blue
  shading = eclipse, green = in view. Temperature, SOC and margin traces show
  their limits as dashed lines (parts outside drawn red); *LIMITS* includes
  them in the y range. *CSV* downloads the charted channels.
* OPS (needs the sequencer module): current mode, command composer (command,
  arguments, *NOW* or *AT MET* e.g. `1d 02:30:00` or `+600`, *UPLINK* = wait
  for a pass with uplink, *DIRECT* = immediate), the schedule with states and
  cancel, the downlink queue with progress, and the next passes.

**Limits and alarms.** `limits.*` parameters (entity *Operating limits*):
min/max operating temperature per thermal node, the battery charge window,
the SOC alarm threshold and the link-margin threshold. Red = outside a limit,
amber = within `limits.warn_band` of a temperature limit, outside the battery
charge window, within 10 % above the SOC threshold or 3 dB above the margin
threshold (margin only while in view).

**PARAMS page.** Every parameter, grouped by entity, editable, with search
(id, name, description), filters *MODIFIED*, *ASSUMED*, *RESTART*, reset-all
and restart. *Design presets*: type a name and *SAVE* to store the values that
differ from the config in `presets/<name>.json`; *LOAD* applies a preset
(everything not in it returns to default); ✕ deletes.

**RESEARCH page.** Long runs with the current parameter set: set the duration
(orbits, hours or days), choose ideal or dynamic attitude and *START RUN*. It
runs from MET 0 in a separate process at full speed (progress, *CANCEL*); the
live simulation continues. Each run is stored in `runs/<id>/` (`run.json`,
`series.csv`, `summary.csv`). Click *A* on a stored run to show its graphs
(power and SOC; node temperatures with limits, pick the nodes; link margin
and capacity per pass; pointing error and body rate), the summary table and
the pass table. Click *B* on a second run to overlay it (dashed) and get B, B −
A columns in the summary. Summary metrics: average generation, consumption
and net power; minimum SOC, maximum depth of discharge and SOC swing per
orbit; minutes of negative net power per orbit and orbits with negative net
energy; per-node min/mean/max temperature and hours outside limits; battery
hours below 0 °C; heater duty and energy; passes per day, link-up minutes and
capacity (kB) per day, fraction at SF7, minimum margin; pointing error median
and 90th percentile (pointing modes only), time to detumble, ADCS and
magnetorquer energy; eclipse fraction, time in umbra, beta angle.

### ADCS: deadzone, forecast and test bench (phase 9)

Magnetorquers can only produce torque across the local field, never about the
field line. The app shows where that bites and lets you tune the controller
yourself.

* **Deadzone in the views.** Satellite tab, *B FIELD* on: the field line, a red
  cone around it (rotations about axes inside it cannot be produced now;
  half-angle `adcs.deadzone_cone`) and the rotation the controller needs (white,
  red when it is inside the cone). Camera tab: the *FIELD / DEADZONE* box
  (bottom right) shows authority per body axis, the angle between the needed
  rotation and the field, the share correctable now and the spin along the
  field line.
* **Controllers.** `adcs.controller` (group "ADCS tuning"): `classic` (default)
  or `field_aware`. Field-aware acts only across the field, drains spin along
  the field line by holding a small cross-field rotation as the field turns
  (`fa_bleed`), and fixes large attitude errors with a planned manoeuvre of up
  to three rotations across the field, but only when that is cheap
  (`fa_plan_ratio`); otherwise it waits for the field to turn. It also applies
  to detumble. Stage readout `adcs.stage`: damp / manoeuvre / wait field / hold.
* **ADCS page** (top bar *ADCS*): the authority forecast for the next orbit
  (target axes of the hold mode; below the red line an axis is in the deadzone);
  *NEW TRIAL* (start condition, controller, tip-off rate, duration, 1–8 seeds,
  the "in band" limits); *ADCS TUNING*, the tuning parameters, editable in place
  (they apply live and to the next trial); stored trials with A/B compare, a
  summary (median over seeds, per seed, B − A), the ADCS parameters that differ,
  graphs of rate and spin along the field, attitude error / antenna level /
  pitch, needed axis vs field, dipole and power, and the controller stage strip.
  Trials run deployed, dynamic attitude, without the mission sequencer, in a
  separate process (about 1–3 s per simulated hour per seed). Stored under
  `runs/adcs/`.

* A real model: drop `.obj` files into `assets/model/` and map body names to
  entity ids in `config/model_map.yaml`. Without it, a placeholder built from
  the parameters is shown (cell layouts per face from the renders, camera low
  on the front face with the 10 mm tape antenna just above it).

## Repository layout

```
config/                 satellite.yaml, mission.yaml (all parameters), model_map.yaml
spacecoffee_sim/
  __main__.py           entry point
  core/                 clock, module base class, parameter + telemetry registries,
                        event log, config loader, Simulation + Ephemeris (scheduler)
  physics/              astro (time, Sun, frames, elements, eclipse, quaternions),
                        orbit (J2 + drag RK4), ground (look angles, passes)
  modules/              orbit, environment, ground station, magnetic field, ADCS,
                        attitude dynamics, illumination, EPS, thermal, comms, alarms
  server/               runner (real-time thread, warp), app (FastAPI, WebSocket),
                        ui_api (sky, field, presets), research + longrun (long runs)
frontend/               Vite + React + TypeScript; src/viewer = Three.js scene manager
  dist/                 built UI served by the Python server
assets/model/           optional OBJ model
presets/                saved design presets (JSON); runs/ = research run results
docs/CONTRACTS.md       interfaces and conventions; docs/contracts/*.md per subsystem
tests/test_sanity.py    sanity cases;  scripts/ws_check.py  WebSocket check
```

## Not handled (known simplifications)

* Time: UTC treated as uniform (no leap seconds), UT1 = TT = UTC; ECI is a
  J2000-like frame without precession/nutation; no polar motion.
* Sun: low-precision analytic (~0.01°); Earth is a sphere for eclipse and
  drag altitude, WGS-84 for geodetic output; no Moon, SRP or third-body forces.
* Atmosphere: static piecewise-exponential table; solar activity only via
  `env.density_scale`. No re-entry handling below ~150 km.
* LTAN → RAAN uses the apparent Sun right ascension (equation of time ≤ ~4°).
* Pass prediction samples every 20 s (AOS/LOS interpolated, a few seconds of
  error); passes shorter than one sample can be missed; refreshed every 12 h
  of sim time or on orbit/environment/ground-station edits.
* Eclipse and AOS/LOS events have the module's 1 s resolution.
* Above ~4–6k× (machine dependent) the requested warp is not reached; the
  backlog is dropped and the achieved warp is shown.
* Live edits of `restart` parameters only take effect on mission restart.
* The orbit view ground station visibility circle uses a spherical Earth.
* Single user; no auth, persistence or multi-client conflict handling (the
  last edit wins, all clients see it).
