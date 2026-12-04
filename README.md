# SpaceCoffee-1 mission simulator

Single-user ops/engineering simulator for **SpaceCoffee-1**, a PocketQube 1P
student nanosatellite (Politechnika Śląska, Gliwice). Python core (headless,
deterministic), FastAPI/WebSocket server, React + Three.js frontend.

## Install and run (Windows, macOS, Linux)

**Quickest install: one command** (downloads the latest version, sets everything up, makes a shortcut
and starts the simulator; run it again to update, your saves are kept; no admin rights):

| | |
|---|---|
| Windows (Command Prompt or PowerShell) | `powershell -c "irm https://github.com/Patyx/sc1sim/raw/main/install.ps1 \| iex"` |
| macOS / Linux (Terminal) | `curl -LsSf https://github.com/Patyx/sc1sim/raw/main/install.sh \| sh` |

It installs into `%LOCALAPPDATA%\Programs\SC1-Sim` (Windows), `~/Applications/SC1-Sim` (macOS) or
`~/.local/share/sc1-sim` (Linux; `SC1_DIR` to choose another folder). Files fetched this way are not
marked as downloaded, so Windows Smart App Control does not block the scripts.

**Or from the ZIP** (GitHub, Code, Download ZIP) and the SC1-Sim launcher, as below.

**Windows 11, downloaded ZIP: unblock it before extracting.** On new Windows 11 installs Smart App
Control blocks `.bat` files that came from the internet: the window flashes and closes, with no message.
Right-click the ZIP, Properties, tick **Unblock**, OK, then Extract All. (Already extracted: in PowerShell
in the extracted folder, `Get-ChildItem -Recurse | Unblock-File`; or start `SC1-Sim_Windows.bat` from an
open Command Prompt, which Smart App Control does not block.) After the first start the simulator unblocks
its own folder, so the Desktop shortcut keeps working.

Start with the **SC1-Sim** launcher in the main folder: `SC1-Sim_Windows.bat` (Windows),
`SC1-Sim_Mac.command` (macOS) or `SC1-Sim_Linux.sh` (Linux). The first start runs setup by itself; on
Windows it also puts an SC1-Sim shortcut with the SC-1 icon on the Desktop (re-pointed if the
folder moves). Everything else is in `tools/`.

| | Windows | Linux | macOS |
|---|---|---|---|
| Start (first start = setup) | `SC1-Sim_Windows.bat` / Desktop shortcut | `./SC1-Sim_Linux.sh` | `SC1-Sim_Mac.command` |
| Setup again (repair, update, new shortcut) | `tools\setup.bat` | `tools/setup.sh` | `tools/Setup.command` |
| Rebuild the interface (Node.js 18+) | `tools\build.bat` | `tools/build.sh` | `tools/build.sh` |
| Portable zip in `export/` | `tools\export.bat` | `tools/export.sh` | `tools/export.sh` |

If something goes wrong on Windows the window stays open with an error code (phase 29): every start
writes its steps to `logs\boot.txt` (with the launcher's output in `logs\run-<date>.txt`), and
`tools\debug.bat` starts with every command shown and the window kept open, for a bug report. Started
from inside the ZIP (not extracted), SC1-Sim_Windows.bat says so instead of flashing.

Setup needs internet the first time. It uses [uv](https://docs.astral.sh/uv/): the scripts use
uv if it is installed, otherwise fetch it into `.tools/` (nothing system-wide, PATH unchanged).
uv then provides Python 3.12 (an installed one, or a private copy in `.tools/python`) and
creates `.venv` with the exact package versions in `tools/uv.lock`. Setup also downloads the
tiled-Earth imagery (56 MB, GitHub release `textures`, checksum in `assets/tiles.json`) into
`assets/tiles`; without it the classic Earth maps are used. Each start checks the packages
against `uv.lock` (instant when nothing changed), uses the next free port if 8000 is taken,
and writes its output to `logs/run-<date>.txt` (last 10 kept).

All the logic is in `tools/launcher.py` (`setup`, `run [--port N] [--no-browser] [--paused]`,
`build`, `export`, `tiles [--force]`, `clean`); the script files only find or fetch uv.
macOS: a downloaded copy may need right-click > Open on the `.command` files the first time
(or `chmod +x SC1-Sim_Mac.command tools/*.sh tools/*.command`). Linux needs `curl` or `wget` for
the first setup. `tools/requirements.txt` stays for plain pip.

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
truth-only channels). *(Phase 11, rebuilt frontend)* Telemetry and parameters are
in coloured sections, the most used first: amber = control (modes, switches), cyan =
live state, violet = radio/link, green = power, red = thermal, blue = tuning and
sensors, grey = geometry. Anything not in a section follows below (*other · group*).
The sections live in `config/inspector.yaml` (per entity, in order; `face.*` / `wing.*`
cover all faces and wings); edit it and restart run.bat to re-order, no rebuild needed.
Its `hidden` list removes parameters from the Inspector and PARAMS (now
`radio.efficiency`). The **thruster** (Thruster (VAT)) and the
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
`assets/Daylight_topo*` (day), `assets/BlackMarble*` (night lights) and
`assets/cloud_combined*` (clouds, toggle in Settings) with a blue haze at the limb. Any
size and format works (AVIF, WebP, PNG, JPEG); when several files share a name stem the
preferred format wins (AVIF first), so a re-encoded copy replaces the original without
deleting it (`spacecoffee_sim/textures.py`). The maps are downscaled to the GPU limit and
the Settings texture resolution (at most 8192 x 4096) when loaded. If a file is missing,
a note appears and the map look is kept.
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
  Model details: the front face uses `assets/Front texture.*` when present;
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

### Radio link: budget, ionosphere, polarization, packets (phase 11)

* **Link budget.** Inspector of *Radio (LoRa)*, *Ground station Gliwice*, *Ground RF
  chain*, *Tape dipole* or *Link budget*: the **LINK BUDGET** box (click the title to
  fold) with DOWNLINK / UPLINK tabs, a waterfall of the signal level through the chain
  (green = gain, red = loss, red dashed = noise, amber dashed = demodulation threshold)
  and the table of terms down to the MARGIN. Click a row with ▸ to edit the parameters
  that set that term right there; click the *pol = geom + Faraday* line for the
  ionosphere parameters. *(Needs the rebuilt frontend.)* Every term is also a channel
  on the **Link budget** entity (under the ground station in the tree): `comms.dl.*`,
  `comms.ul.*`, chartable with ∿.
* **Noise.** *Ground RF chain*: `lna_at_antenna` (masthead LNA: the coax comes after it),
  `lna_gain`, `nf` (LNA), `rx_nf` (receiver), `feed_loss`, `cable_loss`, `t_sky` and
  `ext_noise` (city noise). Watch `comms.dl.t_sys` and `comms.dl.nf_sys`: with the LNA
  in the shack the coax adds its loss dB for dB to the system noise figure.
* **Ionosphere.** Entity *Ionosphere* (under Environment): `enabled`, TEC day peak /
  night floor, peak hour, bulge width, solar activity, shell height, fraction below the
  satellite, absorption, scintillation margin. Telemetry on *Ground RF chain*:
  `comms.vtec`, `comms.stec`, `comms.faraday_deg` (rotation along the path),
  `comms.pol_angle_deg` (total mismatch = geometry + Faraday). Faraday rotation is a
  few tens of degrees at night and up to ~100 deg by day at 435 MHz.
* **Ground polarization.** *Ground RF chain* `pol_rx`: `single_linear` (one Yagi,
  `roll`), `dual_linear` (H and V Yagis with separate receivers; a packet counts if
  either decodes it, so polarization loss stays below ~3 dB; `comms.dl.prx_h/_v` and
  `comms.dl.branch` show both), `circular` (constant 3 dB + `ar_loss`, no Faraday
  effect). `pol_tx` picks the uplink polarization with dual_linear.
* **Packets.** *Radio* `packet_link` (on): packets back to back at `tx_duty` while
  downlinking; the link is re-checked every `link_sample` inside each packet, so a
  spinning dipole or a polarization null drops packets (`per_width_db` sets how sharp
  the drop-off is around 0 dB margin). Lost fragments are re-sent after the rest of
  their item. Telemetry on *Radio*: packets sent / lost / re-sent (total and this pass),
  `comms.per`, `comms.throughput`. LOG: *Drop burst* entries, and the pass summary
  gives packets and PER. OPS tab and Ground view grids: red cells = lost and waiting,
  amber = received after a re-send *(rebuilt frontend)*. The framing (255-byte payload,
  explicit header, CRC, 8-symbol preamble) is fixed in `physics/lora.py`;
  `radio.efficiency` only applies with `packet_link` off.

### Attitude estimator (phase 11)

* Inspector **ADCS**, section *Attitude estimator*: `estimator` = `truth_noise` (as before:
  truth + knowledge noise) or `estimator` (a Kalman filter on attitude + gyro bias from the
  magnetometer and the sun sensors; the controllers then fly on its estimate). Watch
  `adcs.est_status` (sun-aided / mag+gyro / gyro-only / init), `adcs.est_err` (true error,
  T), `adcs.est_sigma` (the filter's own uncertainty) and `adcs.bias_est`. Phase 12: it
  always propagates on the gyro and corrects with the magnetometer; when sunlit every
  photodiode is an extra scalar check (a single lit diode counts, and a dark diode the
  estimate expects lit corrects it too). `est_triad_init`, `est_init_err` and the sigmas
  are the knobs (`est_mag_eclipse` is gone: the magnetometer is always used).
* **ADCS page**: set `adcs.estimator` (and the est_* knobs) live, then *NEW TRIAL*; the summary
  now lists the knowledge error in sunlight and eclipse and the sun-aided time.

### Faults (phase 11)

* **Inject** from the **OPS** tab: the **FAULTS** panel (pick a fault, a value, optionally
  a duration in seconds, *INJECT*; *clear* / *clear all*) *(rebuilt frontend)*, or the
  command composer: *Inject fault (sim)* / *Clear fault (sim)*, with *AT MET*
  for a timed fault and `duration` for an outage that ends by itself (works in the
  current build too). Fault commands always act directly, whatever UPLINK / DIRECT says.
  You can also set the parameters on the **Faults** entity in the Inspector.
* **Faults:** torquer axis stuck at zero / stuck on / reversed; magnetometer or gyro
  dropout or bias jump; sun sensors dead; a wing or the antenna never releasing; a dead
  MPPT or a degraded panel; radio silent, radio reset, TX power degraded; battery
  heater stuck on / off, thermistor offset; OBC watchdog reboot (phase 12: every system
  except the EPS is down for `faults.obc_reboot_time`, 20 s: radio silent and back at the
  start SF, ADCS off and its filter restarted, an image in progress lost, commands fail;
  then safe mode until you command another mode, ADCS detumble; the on-board schedule is
  lost, stored images and the downlink queue survive).
* Faults are truth only: in GROUND view you see their effects (no torque, odd gyro rates,
  no beacons, a cold battery ...), not the switches. LOG: *faults* filter for inject /
  clear, and the consequences show as normal events (deploy burn failed, MPPT no output,
  heater stuck, radio back on).

### Phase 12

* **PASSES** page (top bar): the last 30 passes with packets sent / lost / re-sent, PER,
  best margin, max Faraday, worst polarization loss; click one for its margins and SF,
  polarization angle (geometry + Faraday), lost packets, receive branch and path terms
  over time; *SUMMARY CSV* and *PASS n CSV* export. Kept in memory (lost on restart).
* **Ground view**: polarization dial under the readouts (Yagi H, and V with dual_linear;
  received wave solid, geometry dashed, Faraday as the red arc; active branch bold).
* **Satellite view**: *GHOST* chip = the estimated attitude drawn translucent in the true
  body frame, with a 3-sigma cone on its +Z; the ATTITUDE box shows the estimator status,
  its true error and its own sigma.
* **Navball** in manual ADCS mode (Satellite and Camera views): orbit frame seen along +Z
  (centre mark), up = body +Y; sky away from the Earth; PRO / RETRO, NML / ANML, RAD+ /
  NADIR, SUN, GS. Settings can hide it.
* **COARSE n s** badge in the top bar while the coarse time step is active.
* **POWER** page: live power-flow diagram (cells -> MPPTs or curtailed -> bus or MPPT loss
  -> loads / battery; discharge shows as a source).
* **RESEARCH**: *orbit at beta angle* in NEW RUN (beta at the mission epoch, day or night
  side; LTAN preview); a POWER MARGIN PER ORBIT line (excess = harvested - consumed per
  full orbit, mean and worst; curtailed energy per orbit); new summary metrics: packets,
  PER, polarization loss, Faraday, receive branch share, knowledge error (sun / eclipse /
  p90 / max after the first fix), sun-aided time; plots gain curtailed power and knowledge
  error.
* **Inspector**: click a section title to fold it (remembered per browser); the ⤒ button
  on a parameter pins it to a PINNED section at the top (remembered).
* **ADCS sensors**: `adcs.css_axes` takes any 1-12 signed axes (`+X,-X,+Y,-Y,+Z,-Z`);
  `adcs.css` lists them in that order. Magnetometer errors: `mag_bias` (hard iron),
  `mag_bias_rand` (random, drawn at start), `mag_scale` (per axis), `mag_misalign`,
  `mag_res` (quantisation).
* **Link**: `gs.rf.atm_loss` is now the zenith value (0.05 dB, ITU-R P.676 ~0.04 at
  435 MHz) scaled by the slant path through `atm_height`; `iono.scint_margin` is the
  zenith value scaled by the ionospheric slant factor to the power `iono.scint_exp` (0.5).
* **Camera check** at every capture (camera entity, groups sensor / exposure / scene /
  check): boresight on the Earth, Sun elevation at that point, auto (or manual) ISO and
  shutter from the scene luminance, smear in pixels from the image motion (body rate and
  ground motion) x shutter / IFOV, Sun in the field of view. Result on the image record,
  in the LOG and in the image gallery. Captures are never blocked.

### Phase 13

* **Inspector bar** (fixed, opaque): TRUTH / GROUND, a search box (any entity, by id or
  name; Esc clears), ≡ compact (no descriptions; hover a parameter for them), ↺ reset the
  shown entity's modified parameters to default, ⤓ save them as the new defaults: the
  value is written into `config/satellite.yaml` / `mission.yaml` in place (comments and
  `# ASSUMED` kept), checked by re-reading the file before it is replaced.
* **Parameter categories**: every parameter sits in a colour-coded category (the
  `config/inspector.yaml` sections, then the YAML groups; optional `desc:` for the folded
  keywords). Folded categories show their keywords; the first is open by default; the
  fold state is remembered. Sliders only on the ADCS control / manual / tuning knobs.
* **Time**: the red **0** step pauses (replaces RUN / PAUSE); the active warp step turns
  violet while the coarse time step is on (hover explains); ACH is now WARP; the UI
  borders turn red while paused. The day / night badge is now a bar of the current
  orbit from the ascending node (orange sunlit, blue shadow, 5-minute ticks, marker =
  the satellite).
* **Logs**: SAT LOG = the satellite (modes, commands uplinked / executed, images, downlink,
  power, heaters, ADCS, alarms, passes, eclipses); SIM LOG = the simulator side (mission
  start, saves, warp / pause / skip, parameter edits and defaults, fault injection,
  commands queued from the UI, server warnings).
* **Systems**: the SOLAR PANELS header shows the sum of the panels; an OBC heater row.
* **OBC heater** (`obc.heater_*`, `obc.bleed_*`, default off): 500 mW resistor on the OBC
  board; *thermostat* (on below `heater_setpoint`), *bleed* (SOC >= 95 % and
  `eps.p_surplus` >= 250 mW, i.e. power that would otherwise be curtailed or charge a full
  battery; hysteresis), or *both*. Channel `thermal.obc_heater_on`, load
  `eps.load_obc_heater.p_batt`.
* **Estimator rate** `adcs.est_rate` (default 5 Hz, restart): the filter runs at this rate,
  the controller stays at 1 Hz; the magnetometer is used only in torquer-off windows.
* **Start**: no logs or images queued at mission start (`radio.q_init_*` = 0).
* **Faraday** rotation is computed from `iono.pre_aos` (180 s) before AOS.
* **Graphics**: auroras (Settings > Graphics: on/off and Kp), animated ovals around the
  geomagnetic poles on the night side, two layers; clouds get procedural detail and a slow
  drift and cast shadows on the ground in the realistic look. Ground view status box in
  the corner.

### Phase 14

* **Start menu**: one large window: the title over a live 3D scene (the satellite with its
  wings open above the Earth's limb), CONTINUE, RESUME AUTOSAVE, NEW MISSION with every
  field visible (LTAN / BETA picks which row is used), LAUNCH, save and the saved sessions.
* **Orbit view**: the forecast ground track is coloured (cyan sunlit, blue in Earth's
  shadow, pink = the next pass, also on the 3D orbit, with a NEXT PASS label); FOOTPRINT
  chip: the camera's field of view on the ground, the boresight and a marker where each
  image was taken (green = camera check ok, amber = flagged); SAA chip: South Atlantic
  Anomaly outline (approximate, display only) and an SAA row in the ORBIT box.
* **Satellite view**: thruster plume particles instead of the flash; solar cells catch
  the Sun (glint); lens flare when the Sun is in or near the view.
* **Ground view**: the pass after the current one, dashed (violet) with its AOS time.
* **Systems**: last-orbit sparklines per row (power coloured, temperature grey); they fill
  as the simulation runs. Settings > Layout turns them off; while on, the left bar is at
  least 320 px wide.

### Phase 15

* **Thermal**: internal radiation is now exact, sigma eps (Ti^4 - Tj^4) between each face's
  inner side and the internal nodes (its conductance is recomputed from the node
  temperatures every step); `thermal.rad_t_ref` is gone.
* **Saves** carry a fingerprint of the telemetry / parameter layout; a save from another
  version is refused with a message instead of loading into a mismatched state.
* **Top bar**: MET before UTC, the 1x step marked as the real-time default, the day / night
  bar without the minutes text; a skip to AOS (PASSES tab) ends at 1x.
* **Settings** regrouped (Time, Layout, Earth and sky, Satellite view); removed what the
  toolbars already do (bars, names, ghost, realistic / map, clouds); new: action at AOS
  (keep / 1x / pause), pause on a new red alarm, lens flare, thruster plume.
* **Map look**: the atmosphere glow is brightest at the surface and fades into space;
  borders and coastlines are vector lines (sharp at any zoom).
* **Navball** bottom right in the Satellite and Camera views (the boxes there move up);
  cyan arrow / arc = where the nose is turning (body rate, roll as an arc), orange = angular
  acceleration from the magnetorquers.

### Phase 16

* **Systems list**: two lines per row (name; state, aux text, alarm and injected-fault flags),
  larger sparklines (temperature red where outside the operating range), new **E ORBIT**
  column: energy over the last orbit in mWh (EPS running window: `eps.e_orbit_load`,
  `eps.e_orbit_panel`, `eps.e_orbit_batt`). The antenna sits under the radio (italic, no
  power line). Negative numbers are orange; alarms stay red. With sparklines on the left bar
  is at least 350 px wide.
* **Twilight**: orange band along the terminator and an orange limb (map and realistic looks);
  the sunlight on the satellite turns orange in penumbra.
* **Camera view**: picture box bottom right (status, storage, SMALL / LARGE), navball above it,
  deadzone box bottom left. **Satellite view**: navball just above the colour legend.
* ID / NAME moved to the inspector bar; LIVE tab highlighted; the left bar hide / show tab sits
  on its edge at mid height.
* **Thruster**: a short zinc-coloured (blue-green-white) cathode flash and a few sparks on each
  actual pulse, nothing between pulses.

### Phase 17

* The inspector's hide / show tab sits on its edge at mid height, like the left bar's.
* Navball centred at the bottom of the Satellite and Camera views; its readout shows only the
  body rate (the +Z elevation / heading text is gone). Camera view: the manual helper sits
  middle left.
* Start menu, settings and a new full-screen toggle sit at the foot of the left bar next to the
  name; while the left bar is hidden (or on another page) they show in the top bar instead.

### Phase 18

* Status boxes (Orbit, Satellite, Ground, Camera, deadzone, rate gadget, navball): every number
  has a fixed right-aligned slot (`Fixed.tsx`), so signs and extra digits no longer shift values.
* Camera status box: live ISO (auto / manual), shutter, exposure (EV against a correct one),
  smear and the Sun elevation at the target, from `GET /api/camera/now` (same check as at
  capture); amber when outside the limits. The ground-station gallery no longer shows the check.

### Phase 19

* Systems list back to one line per row; the state column (right) shows FAULT (injected fault,
  truth view) or WARN (temperature outside its operating limits) before ACT / STBY / OFF.
  Sparkline temperature is amber near and red outside the limits. Energy column in joules
  (J/ORB); summary shows ORBIT BUDGET (available generation × period) and ORBIT USAGE (J).
* Top bar: the SUNLIT / UMBRA badge is gone; the day / night bar writes DAY and NIGHT on its
  segments. No more night tint of the bars and boxes.
* View options are a vertical list in the top-right corner of the viewport (the Camera view's
  rate gadget sits under it). Navball readout removed; the navball is centred.

### Phase 20

* Ground rotator split into its own module (`modules/rotator.py`) stepped at 5 Hz, following
  the satellite direction extrapolated between the 1 Hz ground-station samples; comms reads
  its position. Ground view: animated Yagi (azimuth from above, elevation from the side),
  bottom left; the gallery shows only the last three images on the ground.
* View options reordered (look, view camera, overlay, X-ray, magnetic field, ADCS ghost,
  component icons); clouds moved to Settings; FOLLOW SAT turns off on a right-button drag.
* Earth: night side follows the Ambient setting, dimmer twilight, dimmer borders; the
  atmosphere's colour is taken at the limb point (orange at sunrise / sunset from orbit).
* Inspector: floppy save icon; truth / ground moved to Settings (to be reworked).

### Phase 21

* Thruster override PROGRADE (`vat.manual = prograde`): fires continuously like ON, but each
  charge cycle starts only while cos(+Z, orbital velocity) >= `vat.prograde_cos` (0.9), checked
  before charging; while waiting it draws no charging power (`ops.vat_state` = waiting).
* Thruster telemetry (Orbit effect): `ops.orbit_speed`, `ops.orbit_apogee` (phase 23: highest
  distance from the Earth's centre over the last orbit minus the mean radius 6371 km), `ops.vat_apogee_gain`
  (sum of the apogee jump at each pulse, drag not included), `ops.vat_energy` (J drawn).

### Phase 22

* Start menu: logo lettering in Orbitron (bundled, `@fontsource/orbitron`, OFL) with the three
  bars, no subtitle line; the hero satellite rebuilds once the front-plate texture has loaded.
* Dimmer twilight band on the Earth; deployment timer 15 min (`sc.deploy_timer`).

### Phase 24

* Textures found by name stem in any format / size (`spacecoffee_sim/textures.py`); the day
  map is now `assets/Daylight_topo_8192x4096.avif` (1.75 MB instead of 11.2 MB; the original
  JPG can stay, it is no longer used).
* **export.bat** (phase 27: `export.sh` on Linux / macOS too; `scripts/export_zip.py`): builds `export/SpaceCoffee-1_Simulator_<date>.zip`
  with only the current frontend bundle and, per texture, the file the app uses.

### Phase 25: ADCS modes and parameter sweeps

* **New ADCS modes** (`adcs.mode`, also as `adcs.detumble_next`):
  * **field_point**: camera Z+ along the magnetic field line, roll about it free. It is
    controllable everywhere (it only needs rotations across the field). `adcs.fp_direction`
    *down* picks the sense that looks below the horizon; over Poland that is ~24° from nadir.
    Near the magnetic equator the field line crosses the horizontal and the camera turns over
    (~5 min to re-acquire, logged). 6-orbit check from a tumble: 1.3° median, 85 % of the time
    under 10°.
  * **cartwheel**: body Y on the orbit normal (`cw_side`), spinning at `cw_rate` (2°/s) relative
    to the orbit frame, so the camera passes nadir every 360/`cw_rate` s. 3.5° median.
  * **sun_spin**: face `ss_face` (−Z) to the Sun, spinning about Z (the major axis) at `ss_rate`.
    For charging / safe mode. 0.5° median.
  * One law for all three: commanded rate = feed-forward + spin + `ax_gain` × pointing error,
    tracked with `ax_tau` and gyroscopic compensation, projected across the field.
* **Hold controllers** (`adcs.controller`, experimental, classic stays the default):
  *soft* = low-gain PD + bleed + integral (`soft_*`): ~0.1° without disturbances, but the modelled
  aero torque (CP 3 mm off the CoM) and the 10 % residual dipole push it off;
  *predictive* = time-varying LQR planned on the predicted field along the next ~1.5 orbits
  (`lqr_*`, optional torque observer `lqr_obs_tau`), falls back to the soft law beyond 45°.
  Neither holds level_hold over whole orbits with the default disturbances; the
  sweeps below are the way to find out how small the CP offset / residual dipole must be.
  `adcs.recover_time` (off by default) hands classic / field_aware to the soft law after that long
  outside the capture cone.
* **RESEARCH → SWEEPS**: add parameters (type part of a name), each with min / max / steps in display
  units (enum and bool parameters run through all options; vectors one component at a time, e.g.
  `att.cp[1]`). One baseline run plus one run per value, every other parameter at the current
  setting. The estimate (runs × length, time per run, total on N workers) is measured on this
  machine. Runs go in parallel (*workers*: auto = cores − 1); *pause live, all cores* pauses the live
  sim for the sweep and resumes it afterwards. Results: parameters ranked by how much they move the
  outputs, the most sensitive outputs, and per parameter the outputs it moves most with a small
  plot each (impact = spread over the sweep / baseline value). `impacts.csv` to download. Stored in
  `runs/sweeps/` (summaries only).

### Phase 25 (2): auto attitude mode, available solar power, sweep picker

* **auto** (`adcs.mode`, also as `detumble_next`): changes through the orbit, one task at a time,
  each held only within a tolerance cone and with one rotation left free (no error builds up about it):
  * *pass* (from `auto_pass_lead`, 5 min, before AOS to LOS): antenna X along the ground station
    Yagi's element (horizontal, square to the line of sight; `gs.rf.roll`), cone `auto_pass_cone`
    25°, roll about X turns the camera as far down as it goes (`auto_pass_camera`). Faraday ignored.
  * *thrust* (`auto_thrust` on, outside passes, sunlit, charge above `auto_thrust_soc`): +Z within
    `auto_thrust_cone` (15°) of prograde, roll free. With `vat.manual` = auto the thruster fires
    'prograde only' with that cone as the gate.
  * *cruise* (otherwise): antenna level, camera tilted so the horizon sits at the edge of a 110°
    view (`auto_view_half`: 12.5° from nadir at 525 km), heading free; 'upside down' (camera above
    the horizon) is kept if the satellite is already that way (`auto_upside_ok`).
  * Sun: may pass through the camera axis; if it stays within `auto_sun_keepout` longer than
    `auto_sun_dwell` the target turns away, or thrusting pauses. Channel `adcs.auto_task`.
  * 15-orbit checks (3 seeds, everything on): cruise camera error ~12° median (level_hold drifts to
    130°+); pass fade in view 0.7–7.5 dB median (level_hold 3.7 dB, p90 19 dB); thrust within 15°
    ~25–30 % of the thrust time. `auto_gain` / `auto_pass_gain` are good sweep candidates.
* **Available solar power**: `eps.panel_*.p_avail`, `eps.mppt_*.p_avail`, `eps.p_bus_avail`,
  `eps.e_orbit_panel_avail` = what the cells could give before curtailment. The Systems list (SOLAR
  PANELS power and orbit energy), the panel inspector and the satellite view's power overlay show it,
  with 'used' next to it when the battery is full.
* **Sweep picker**: the parameter box is a dropdown (▾ to browse everything, grouped by entity),
  searchable by id, natural name, entity or description; chosen parameters show their natural name
  and full description.

### Phase 25 (3): level_hold heading band, spin-along-the-field escape

* **level_hold heading band** (`adcs.level_heading_band`, default ±40°, classic controller): antenna
  level and camera pitch are held, the camera heading floats up to the band either side of
  along-track (0 = full 3-axis hold as before). 6-orbit sweep: 87° median with no band, 25° at ±40°,
  7–11° at ±70–90°, but link capacity falls as the band widens (693 → 294 kB/day at ±90°).
* **Spin along the field line** (any mode): after `adcs.spin_b_time` (120 s) spinning about the field line
  faster than `adcs.spin_b_warn` (0.5°/s), the torquers switch off and the satellite coasts until the
  spin is 45° off the field line (or 40 min), then control removes it. LOG warning, stage *spin escape*,
  channel `adcs.spin_along_b`. auto and the banded level_hold also use the field-line bleed
  (`fa_bleed`, capped at `slew_rate`).
* Sweeps: vector parameters can be swept as a whole with `[*]` (e.g. `att.res_dipole[*]`); the new modes
  count as pointing modes in research runs.
* Findings so far: doc "SpaceCoffee-1 ADCS: what magnetorquer-only control can and can't do".

### Phase 25 (4): presentation graphics, 4K still, launch cinematic

* **Settings > Graphics**: model edges on/off, bloom (with strength), Sun shadows on the satellite,
  reflections (Satellite view: a cube map of the Earth, Sun and stars refreshed every second),
  maximum anisotropic filtering (GPU limit instead of 8x), ocean brightness (1–4x, default 2x) and
  sun glint. Water is found in the shader from the day texture's colour (blue-dominant and dark), so
  any Blue Marble works; ice, clouds and land are left as they are. Blue Marble oceans are near black,
  so the slider adds light scattered in the water (blue) rather than only scaling the texture.
* Camera field of view (`camera.fov_h`) is now 110° (was 50°), matching the real lens.

### Phase 25 (5): presentation polish

* **Cinematic**: longer rideshare adapter with a stack of flat satellites at the bottom (gold release bars),
  more bolted satellites (gold, copper and silver MLI, dish, booms, panels) and a cube adapter on top.
  The PocketQube deployer is a 6 x 1 rail (magenta star plate, gold rail, faceted black shroud, end door
  with a brass release actuator and wiring) on the cube's side, rail across the stack, door away from the
  Earth. SpaceCoffee-1 is the second PocketQube: #1 and SC-1 leave together, #1 a little faster, the
  rest stay. Slower ejections, less tumble. The ending pulls back to a whole-Earth view like the Orbit
  view, fades to black and fades into the live view.
* **Start menu**: settings and fullscreen buttons top right; **▲ WITH CINEMATIC** next to LAUNCH (the new
  mission waits, paused, during the 90 s, then starts); the hero follows the graphics settings.
* **Earth (realistic)**: blue-white atmospheric haze over the whole disc (Settings > Atmospheric haze),
  weaker twilight band; the map look's twilight is a little stronger.
* **Interface**: Settings is a wide two-row panel with colour-coded sections; bloom strength range halved
  (default 10 %); MODE moved from the top bar to the Systems bar; time controls no longer clipped;
  ☰ ⚙ ⛶ bigger and equal.

### Phase 25 (6)

* Cinematic: SpaceCoffee-1 sits first in the pod (front face towards the door; the camera looks in as
  the door opens), then two more PocketQubes follow, each later and slower (0.20, 0.17, 0.15 m/s), so the
  gaps only grow; three stay. Pod wiring removed. New ground track with coastlines, and a pull-back that
  passes over the sun glint. White Sun and bloom (all views). Sun glint a little weaker.
* Satellite model: the front texture is on the +Z face only (the thin PCB edges take its edge colour).
* Orbit view: SC-1 marker is a pictogram (body, two wings at 45 degrees, antenna) with the label clear of
  it; the same icon sits after "SPACECOFFEE-1 SIM" at the foot of the left bar.
* Cinematic (84 s): the Earth now turns the right way (the stack flies forward); the camera follows a
  smooth spline through its keys (no stops); the opening starts on the stage's shaded side and sweeps
  over it; SpaceCoffee-1 sits on the rails (bottom plate level with the others) and leaves slower
  (0.14 m/s, then 0.12 and 0.10 m/s); the "on its own" shots are shorter and keep SC-1 and the stack in
  frame; the pull-back tilts up to keep the horizon, passes the sun glint and ends with the terminator
  vertical.
* Cinematic: no spin in the zoom-out (the camera orbits slowly, ~95 degrees over 15 s, to the pull-back side
  while SC-1 drifts away, then zooms straight out; the final roll is spread over the whole pull, at most
  ~13 deg/s anywhere); glossier materials (clear-coated paint with panel seams, rivets and mottling,
  polished metal, cover glass on the cells, SC-1 too); four forward RCS pods with puffs through the
  payload sequence.
* Cinematic ending: the last frame is planned from the Sun and the Earth's rotation: whole Earth with
  north up (Europe and Africa), centre ~72 degrees of longitude from the subsolar point; the camera rolls
  to north-up slowly over the zoom-out.
* Start menu hero: the satellite spins over the terminator, the low Sun behind the camera (glossy faces
  flash as they turn), the day side below and the night side with Europe's city lights (realistic look,
  night texture) towards the horizon. Front face (+Z) is clear-coated (glossy) in every view.
* SC-1 icon redrawn after the team's sketch: square body, wings at 45 degrees from the top corners, the
  tape antenna as a long line through the middle, the lens below it.
* Reflections no longer pick up the stars (they showed as sharp dots on glossy faces): hidden during the
  environment-map capture in the Satellite view, the start menu and the cinematic.
* Settings > Capture and show: **Menu view angle** (camera orbits the satellite, default -15 degrees = to
  the left) and **Menu orbit position** (the satellite along its track; positive = further into the night).

### Phase 25 (7): high-resolution Earth maps

* Day: `assets/world.topo.bathy.*` (Blue Marble NG with topography and bathymetry), night:
  `assets/dnb_land_ocean_ice.*` (Black Marble city lights over land, ocean and ice). The old
  `Daylight_topo*` / `BlackMarble*` files are only used if these are missing.
* Two sizes of each: the smallest file (e.g. 3600 x 1800) for the Orbit view and as the first paint
  everywhere; the largest (21600 x 10800) for the close-up views (Satellite, Camera, start menu,
  cinematic), swapped in once loaded. Settings > Texture resolution caps the day map (2k / 4k / 8k /
  16k, default 16k, about 0.7 GB of video memory); the night map stops at 8k. Decoding and resizing
  run off the main thread (createImageBitmap).
* **📷 4K STILL** (Settings): a 3840 x 2160 PNG of the current 3D view without the interface, same centre
  and vertical framing (wider sides).
* **▶ LAUNCH CINEMATIC** (start menu and Settings): 90 s, starting just before second-stage cutoff with
  the fairing gone. Generic stage, vacuum plume, rideshare adapter (separation stack with gold bars,
  ribbed cone, faceted column with CubeSat dispensers, a microsat on top) and a 6-slot PocketQube pod;
  SpaceCoffee-1 (stowed, from the current parameters) is pushed out with a small tip-off rate.
  SKIP (top right) or Esc leaves it. Bloom, shadows and reflections are always on in the cinematic.

### Phase 25 (8): tiled Earth for close-ups

* **Settings > Earth and Sky > Tiled Earth (close-ups)** (on by default) streams the Earth from a
  quadtree of 512 x 512 AVIF tiles in `assets/tiles/` (`manifest.json`, `day/{z}/{x}/{y}.avif`,
  `night/{z}/{x}/{y}.avif`; level z has 2^(z+1) x 2^z tiles, x = 0 at 180° W, y = 0 at the north
  edge). Levels up to the manifest's `base` exist everywhere; deeper tiles only where listed in
  `extra`. Day tiles come from world.topo 500 m, night from Black Marble 2016 500 m.
* Used by the Satellite and Camera views, the start menu hero and the cinematic (one shared cache,
  about 110 tiles); the Orbit view keeps the 3600 x 1800 maps. Only tiles facing the camera and in
  view are drawn, split when a texel would be larger than about 1.25 screen pixels. A missing tile
  shows the nearest coarser one stretched over its area. Night tiles past level 1 load only where it
  is night.
* Level cap by time warp: below 100x level 6, up to 1000x level 4, faster level 3. A view rendering
  behind another (the live view behind the start menu) stays at level 2.
* Off, or with no `assets/tiles/manifest.json`: the classic single-texture Earth, from
  `assets/earth_day*` (e.g. `earth_day_16k.avif`) and `assets/earth_night*` (`earth_night_8k.avif`),
  falling back to the world.topo / Black Marble files. The Settings readout shows the tile state, tiles
  on the GPU (approximate MB), loads in flight and the current level cap.
* `/tiles/{path}` serves the tile folder; `scripts/export_zip.py` includes it when the manifest exists.

### Phase 25 (9): polish

* Cinematic: the AlbaPod is a matte 3D-printed shell with ribs, an X-braced door with a latch, "ALBAPOD V3" on
  the spine and "albaorbital" on the sides; the mounting plate is muted, shinier crimson anodizing. More detail
  on the payload adapter (bolt rings, harnesses with clamps, connectors); the gold foil no longer sparkles.
  The camera rolls 180 degrees for the deployment shots (lettering upright), follows SC-1 0.4 s sooner, and the
  pull-back is slow while the stack is in view, then fast to the whole Earth.
  **Settings > Cinematic orbit position** moves the stack along its orbit (ground and Sun move together).
* Earth: weaker, less orange terminator (map and realistic); darker night side in the map look; no auroras in
  the map look; auroras and city lights dimmer; stronger cloud shadows; two cloud decks (bright upper, darker
  lower with occasional lightning at night). **Night Earth** slider (night-side ground); Ambient now lights
  the satellite only. Smaller GLIWICE label.
* Interface: start menu button top left, settings and full screen top right next to QUIT (always visible);
  settings half transparent and closed by a click outside; translucent bars dim and blur what is behind
  them; SC-1 tab icon.

### Phase 25 (10): cinematic

* Vacuum plume: a fan almost 180 degrees wide that fades within a couple of metres, a short bright core,
  weaker bell glow. RCS firings are bursts of gas clouds that shoot out, swell and fade.
* Camera: one sweep from ahead of the stack round the AlbaPod to its door, with the 180-degree roll spread
  over it; after SC-1 leaves, the camera passes over it to the stack's side and the view tilts up to the
  horizon (no roll back). The pull-back is slower while the stack is in view; the stack stays visible to
  several km and fades out (3-9 km).
* Bloom in the cinematic follows Settings (Bloom on/off and strength). Reflections are weaker and no longer
  refresh during the pull-back. The cube adapter is satin with panel seams, bolt rows and small fittings.
  The pull-back carries the camera's up from frame to frame (no sudden rolls) and ends lower on the globe.
* **⚙** next to SKIP opens Settings over the cinematic; it pauses while they are open (Esc closes them).
  Orbit position, clouds, stars and the Earth sliders apply live.

### Phase 25 (11): cinematic and lighting

* Cinematic (89 s): engine cutoff at 12.1 s; status LEDs (steady and blinking) on the satellites, the adapter
  and the pod; a redder pod plate; camera on a C2 spline with smootherstep easing (no jerk at keys); one long
  pull-back that speeds up as the stack shrinks and decelerates slowly onto the Earth, with a slow orbit and
  roll at the end. Orbit position -100 to +100 degrees.
* Sunrise / sunset (Satellite and Camera views, cinematic): when the Sun is just above or behind the limb,
  the sunlight and the Sun turn orange and the limb towards it glows orange.
* The Sun's glow (and the lens flare) goes out when the Earth or the satellite is in front of it.
* Fix: the cloud layer wraps in longitude (a white strip along the 180-degree meridian is gone).

### Phase 25 (12): smooth warp, night oceans, graphics presets

* Smooth motion at any warp (lib/pose.ts): a display clock that runs at the warp rate and is steered gently
  towards the snapshots (no back-and-forth at each one); the orbit is propagated (RK4 with J2) from the last
  orbit state instead of a 30 s Taylor step, and a new state is blended in over ~0.3 s; GMST comes from the
  display time with the backend's formula.
* Night Earth also lifts the oceans (a faint light-blue wash, stronger on water) in both looks.
* **Settings > Graphics: LOW / MEDIUM / HIGH** set the costly options (tiled Earth, texture size, clouds,
  auroras, bloom, shadows, reflections, filtering, lens flare); the highlighted one matches the current settings.

### Phase 25 (13): overlays, tile backup, stars

* Satellite view: **VECTORS** (below COMPONENT ICONS; on by default): off leaves only the satellite. The navball is see-through with translucent bars (markers and arrows stay opaque). COMPONENT ICONS also covers the battery heater mark (a drawn heater pictogram). Edge tabs are taller with bigger arrows; picking an entity in the tree or the Systems list shows the inspector if it was hidden.
* Tiled Earth: everything above the horizon stays loaded 1-3 levels below full detail (horizon backup),
  wherever the camera points; GPU cache 120 / 220 / 350 tiles by Texture resolution (4k / 8k / 16k), and
  tiles leaving the GPU stay decoded in RAM (+150) for a quick return.
* Stars fade out towards the Earth's limb (through the atmosphere) and are weaker in sunlight.

### Phase 26 (A): advanced look settings, SC-1 detail

* **Settings > ADVANCED LOOK** (folded; RESET THESE): Earth surface (coastal water detection, city lights,
  twilight band, cloud shadows, cloud brightness, lightning), sky and atmosphere (stars at night and in
  sunlight, the stars' horizon fade, aurora brightness, sunset glow, atmosphere limb), satellite look (body
  colour, cell gloss, lens flare, LED brightness). The coastal water slider loosens the colour test for water
  (muddy, greener, brighter coastal seas) with softer edges, so patchy shallow seas no longer form stair-steps.
* SC-1 model (visual only; the config is unchanged): bottom plate drawn 4 mm wider each side in X and 2 mm in
  Z; 8 equal cells underneath (2 x 4); detailed end stops (chamfer, screws, microswitch with lever and roller);
  wing cell texture turned 90 degrees; 4-turn coil round the VAT cathode; 4 x 4 mm sun sensor near the top-right
  corner of Z+; two torsion springs per hinge with legs soldered to the side panel and the wing; corner screws.
* Cinematic: the closest shots no longer go below a 28 degree field of view.
* Phase 26 B (visual only): the body is drawn as the real 50 mm cube (config: 55 mm thermal cube) and the wings
  50 x 50 mm; bottom plate per the user's sketch (two microswitch end stops, 7 x 12 x 6 mm, 5 mm in from the
  front corners, with a flush screw, 3 solder pins and a lever ending in a bent roller; 8 equal cells: 2 at the
  front, 3 rows of 2 behind; 4 plate screws); torsion springs at the very ends of the hinges, legs flush on the
  PCB faces; no photodiode. Coastal water slider up to 200 %. Phase 26 C: the solar cells are raised parts (1.2 mm) on
  every face and on both sides of the wings (the board textures no longer show cells, so the plate's inner side is
  plain); X+ / X- side panels restored; camera lens 10 % smaller and 1.4 mm higher (clear of the plate); fix: the
  Sun-occlusion ray test no longer throws on the heater sprite.
* Phase 26 D: Settings > ADVANCED LOOK > Ocean from coastlines (on by default): the Map view's Natural Earth
  coastlines become a 4096 x 2048 sea mask (blurred to a ~30 km coastal strip); open sea is always water, land never
  (so inland lakes other than the Caspian get no ocean shading), and only the strip uses the Coastal water colour test,
  whose slider now goes to 300 %. Model: stowed wings open 5 degrees at the hinge; the stowed antenna tapes wrap wider
  (clear of the wings and of the VAT ring at the back); 4 corner screws on the Z+ panel; end stop screws have a hex
  socket (flush) instead of a slot.
* Phase 26 E: end stop rollers as tall as the lever (3 mm) and curled inwards; the antenna tape lies flat on the Z+
  face, stowed and deployed (bolted flush); thicker copper VAT anode with a thinner ceramic ring (cathode unchanged);
  a little less blur behind translucent panels, settings panel more transparent. Fix: tiled Earth tiles have skirts
  (edges repeated just below the surface), so the hairline cracks where tiles of different levels meet no longer let
  the atmosphere glow shell show through as a thin line.
* Phase 26 F: the blinking green OBC LED (drawn through the shell) is gone. The Camera view is a clean render (no
  ground station label or link line). Exposure bar at the top middle of the Camera view: AUTO / MANUAL; MANUAL starts
  from the ISO and shutter auto uses at that moment, the slider sets camera.shutter in 1/3 stops, and the view is
  drawn as much brighter / darker as the picture would be against auto (/api/camera/now gives vs_auto).
* Phase 26 G: Settings > Camera exposure controls (off by default) shows the exposure bar and the ISO / shutter /
  exposure rows; off, the view is drawn at the auto exposure. ADCS: new hold-mode controller `cone` (now the default;
  classic / field_aware / soft / predictive kept): the auto-mode law for level_hold, prograde and retrograde. One
  rotation is left free (level_hold: the heading, taken from the level antenna X; prograde / retrograde: the roll about
  Z), the torquers correct only beyond half of `adcs.hold_cone` (15 deg), gain `adcs.ax_gain`. 3-orbit runs (tip-off
  1 deg/s, random start, seeds 1-3): level_hold primary-axis error median 9-11 deg, p90 18-22, max 22-41, no excursion
  past 45 deg (classic, seed 3: p90 75, 7 excursions); prograde / retrograde median 9-16, p90 32-39, max 52-79, 1-2
  excursions past 45 deg per 3 orbits, mostly with the needed rotation inside the field deadzone at high latitude
  (classic: median 93-126 deg, did not hold). Auto (reference): median 9, p90 18, max 24.
* Phase 28: cinematic. After separation the camera stays with SC-1 (~0.6 m, backing off slowly, SC-1 near
  the centre): the keys that ride with SC-1 now have their own spline, blended in over 2.5 s (one spline
  through them and the fixed pod keys overshot, swinging the view ~30 deg towards the stack). Camera key
  editor (the ✎ button next to the cinematic's ⚙): pick one of the 13 named keys (jumps there, paused),
  scrub or play, and set its roll, FOV, time and camera / look-at offsets; changes show live and are kept in
  Settings (`cineEdits`; edited keys marked). Copy JSON copies them (to bake into the defaults), Reset all /
  reset key go back to the design. `window.__cine` exposes the player for tests.
* Phase 28b: the editor edits of 1 Dec 2026 are the built-in defaults (`CINE_DEFAULT_EDITS`; Settings edits
  override per key). Roll rework: the hidden 180-degree roll over the pod and the turn back to world up are
  gone; the roll is one curve through the keys' rolls, measured against the level horizon where the horizon
  is in the frame, carried without twist (up vector transported frame to frame, precomputed every 0.1 s, so
  seeking works) where it is not. It only turns one way (a key that would turn back is taken a full turn
  further), at most 45 deg/s, monotone cubic (no overshoot); keys without a roll carry it on, and the view
  comes back level where the horizon returns. Checked over 0-89 s: the view never turns back (largest rate
  13 deg/s). The pull-back no longer tilts up to the horizon (the pan at ~72 s). The gold (copper MLI)
  satellite on the cube: parabolic dish with feed horn on three struts and a gimbal (was a black cap), tape
  seams, radiator, star tracker with baffle, sun sensors, thrusters, separation ring, connector panel and harness.
* Phase 31 fix: auroras were missing since phase 26 A: the aurora shader used the Aurora brightness value
  without declaring it, so it failed to compile (two WebGL errors in the browser console) and drew nothing.
* Phase 32: battery MLI now modelled: `battery.mli_eps` (effective emittance, default 0.05 for a light ~6-layer
  mylar/nylon-net blanket) sets the battery's radiative exchange with the faces when `battery.mli` is on (before,
  the battery radiated as bare at eps_interior 0.8). Battery temperature swings are smaller; heater use changes.
* Phase 33: setup works behind HTTPS inspection (CrowdStrike and similar antivirus, company proxies): uv now also
  trusts the system certificate store (`UV_SYSTEM_CERTS=1` in install.ps1, tools/uv.bat, tools/uv.sh). Before, the
  Python download failed with "invalid peer certificate: UnknownIssuer".
* Phase 34: map tiles install even when an antivirus holds the freshly unpacked files: the folder rename is
  retried for ~20 s, then the files are copied instead; a tiles failure no longer stops setup (classic maps are used).
* Phase 35: new defaults (new installs; RESET SETTINGS applies them): REALISTIC look with the MEDIUM graphics preset
  (MAP look and LOW preset on first start when the GPU is very weak: software rendering or textures under 8k),
  attitude ghost off, Satellite camera STABLE, slow to 1x at AOS, bars 50 % translucent with a lighter blur.
  Settings: graphics presets and FPS / RAM / VRAM in one frame, fixed-width numbers. Systems: NET is the real
  balance (available solar power minus consumption, not cut to 0 at full charge); panels ignore the battery state;
  footnote removed. Top bar: 'LOS' dropped from the next-AOS badge; MET and the rest moved right of the warp read-out.
  SAT LOG: red-limit crossings logged as ALARM (red), the amber band as WARNING, with hysteresis. Hotkeys: M orbit /
  satellite, G ground, C camera, Space pause / resume, , and . warp down / up, X X-ray, F field lines, ? list.
* Phase 36: sweep plans from a file (RESEARCH → SWEEPS → LOAD PLAN…). A plan (JSON or YAML, SI units) lists
  sweeps: one-at-a-time (`oat`) or every combination (`grid`), each with its own length, attitude model, overrides
  and optional seeds; parameters by id, vector component, or several ids set together. The app shows runs and time
  before starting, pauses the live simulation, lists the sweep and runs in progress, and STOP keeps every finished
  run and writes the results so far; loading the same file again resumes. Results in runs/plans/<id>/:
  results.json (all metrics per run) and results.csv; each sweep also appears under STORED SWEEPS. Format reference:
  the docstring of spacecoffee_sim/server/plan.py; first plan: plans/SC1_plan_batch1.json. Research runs also report
  pointing within 15 deg, beyond 45 deg and target losses per day.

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

* Camera check: scene luminance from a flat albedo and sin(Sun elevation), no
  atmosphere, clouds or vignetting; smear ignores rotation about the boresight.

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
