# UI (Phase 3, branch phase3-ui)

Frontend features are described for users in README "Using it". This file
lists the interfaces other phases may rely on.

## Backend additions

| file | role |
|---|---|
| `server/ui_api.py` | `GET /api/sky`, `GET /api/field`, presets endpoints; registers `research.py` |
| `server/research.py` | research job manager + endpoints |
| `server/longrun.py` | the long-run worker (spawned process; no web imports) |
| `modules/alarms.py` | `alarms` module (rate 1 s, order 95): logs `alarm` events, channel `alarm.count` |

Shared-file edits (minimal):
* `core/params.py`: optional `label` field on parameters (YAML `label: "..."`, sent to clients).
* `modules/__init__.py`: `AlarmModule` import and list entry.
* `server/app.py`: two lines registering `ui_api` before the static routes; the
  schema sent on WebSocket connect carries the current parameter values (it held
  the values at mission start, so a client connecting after edits saw stale ones).
* `config/satellite.yaml`: antenna `tape_width` 10 mm and `mount_y` -6 mm (user
  correction); a separate `limits` entity block placed before `thermal`.

### Endpoints
* `GET /api/sky` -> `{t, pass: {...pass fields, track: [[t, az, el], ...]} | null, next, sun: {az, el}}`
  (rad, s J2000; track from the ephemeris table, 20 s step, AOS-40 s .. LOS+40 s).
* `GET /api/field` -> `{t, dipole_ecef: [g11, h11, g10] (T)}`; field lines are
  drawn as a centred tilted dipole along this vector (no change to the field model).
* `GET /api/presets`, `POST /api/presets {name, note?}`, `POST /api/presets/{name}/load`,
  `DELETE /api/presets/{name}`. Files `presets/<name>.json`:
  `{name, saved_utc, note, units: "SI", params: {id: SI value}}` holding only values
  that differ from the config defaults. Loading sets those and resets all others to
  default (logged as `param` events plus one summary event).
* Research: `POST /api/research/start {name, duration_s, att_model}`,
  `GET /api/research/status`, `POST /api/research/cancel`, `GET /api/research/runs`,
  `GET /api/research/runs/{id}` (run.json), `GET /api/research/runs/{id}/series.csv|summary.csv`,
  `DELETE /api/research/runs/{id}`. One job at a time (HTTP 409 otherwise).

### Research runs
A spawned process builds a new `Simulation` from the same config directory,
applies the live parameter values that differ from default plus `att.model`
as start overrides, and runs `duration_s` from MET 0 in 1 s chunks. Each
second it updates the summary accumulators; the stored series are interval
means over `sample_s = max(10, ceil(duration / 4000))` seconds. Pass metrics
use `gs.in_view` edges; capacity integrates `comms.bitrate` while
`comms.link_up`. Pointing statistics use only seconds when the active
`adcs.mode` is a pointing mode (spin, sun, comms_cam, nadir, target).
`run.json`: `{version, name, id, created_utc, duration_s, att_model, sample_s,
orbit_period_s, epoch, seed, overrides, wall_s, summary: [{key, label, value,
unit, group}], passes: [...], units, limits, series: {met_s, <column>: []}}`.

### Alarms
Red when outside `limits.t_<node>_min/max` (14 thermal nodes), below
`limits.soc_min`, or `comms.margin` below `limits.margin_min` while
`gs.in_view`. Event kind `alarm` (level warn on entry, info on exit). The UI
uses the same rules plus amber bands (frontend `src/lib/alarms.ts`).

## Frontend extension points
* `src/lib/store.ts`: UI state `naming`, `page`, `overlay`, `xray`, `fieldLines`,
  `bottomTall`, `ops`; `setUi()`, `pv()`, `rest()`, `historyEach()`. History ring is
  20000 frames, float32 per channel, with `met` and `t`.
* `src/lib/labels.ts`: natural-language names (`chName`, `pName`); add patterns to
  `CH_RULES` / `CH_FIXED` or a YAML `label` to a parameter.
* `src/lib/plot.ts`: `drawPlot()` used by the strip chart and the research page.
* `src/lib/alarms.ts`: `levelOf(channel, si)`, `limitLines(channel)`, `entityLevel()`.
* `src/viewer/sky.ts`: `BodySky` (Earth/Sun/stars in the body frame) used by the
  satellite and camera views. `SatelliteView.OVERLAYS` maps a surface key
  (`userData.surface` on model meshes) to a value per overlay.
* Model meshes: `userData.entity` (pick), `.surface` (overlay key: thermal node or
  illumination surface), `.shell` (made translucent in x-ray), `.internal` (shown in x-ray).
* OPS tab: reads `slow.ops` or polls `GET /api/ops` (contract: docs/contracts/ops.md
  on phase3-ops); posts to `/api/ops/command`, deletes `/api/ops/command/{id}`.

## Assumptions (`# ASSUMED` in YAML)
Operating limits: battery -20..60 degC (discharge) with charge window 0..45;
OBC, radio, VAT and frame (electronics) -40..85; camera -30..85; faces and wings
-100..125; amber band 5 K; SOC alarm 20 %; margin alarm 0 dB. Antenna mount
height -6 mm (from the front render). Placeholder model: lens centre at y = -19 mm,
cell layouts from the renders, internal block positions arbitrary (visual only).

## Phase 4 (branch phase4-ui)
* Physics edits (marked `phase 4` in the code): `thermal_net.NODES` gains a 15th
  node `antenna` (appended; eps `heat_cum` and `thermal.t.*` follow `N_NODES`).
  Its Sun / albedo / Earth-IR input is computed in `modules/thermal.py` (tape
  normals = body +/-Z, no body shadowing) and included in `thermal.q_in`.
  Links: `antenna.g_face` to Z+; radio to Z+ `thermal.g_radio` 1 W/K; VAT to Z-
  `thermal.g_vat` 2 W/K. Mass budget: `thermal.m_vat` 20 -> 12 g, antenna tape
  10.2 g from geometry, `thermal.m_frame` 66 -> 63.8 g (total stays 250 g).
* `eps.mppt_min_input` (5 mW): an MPPT whose summed cell input is below it
  delivers nothing and its cells give 0 (sunlight stays as heat).
* New channels `comms.rot_az_rate`, `comms.rot_el_rate`, `thermal.t.antenna`.
* New events: `comms` "Downlinked <item>" per item and "Housekeeping log
  queued"; `thermal` "Battery heater ON/OFF".
* Frontend: `lib/pose.ts` (smoothed sim time, position, attitude, GMST per
  animation frame), `viewer/arcs.ts`, `viewer/linkBeam.ts`, Settings in
  `store.settings` (localStorage `sc1.ui.settings`).

## Phase 6 (branch phase6-ui)
* `server/app.py`: index.html sent with `Cache-Control: no-cache, no-store, must-revalidate`.
* `/textures/Front texture.JPG` (front face, not committed).
* UI reads `adcs.manual_x/y/z`, `adcs.detumble_next`, `ops.capturing`, `ops.compressing`
  when present (contract with phase6-adcs); hidden / inactive otherwise.
* Map texture: land rings unwrapped across the antimeridian, pole-circling rings closed
  along the pole, each polygon filled separately (fixes inverted strips).

## Phase 5 (branch phase5-ui)
* `vat.manual` auto|on|off (ops: continuous pulses at `vat.pulse_rate` when on,
  same pulse / impulse / delta-V bookkeeping, ephemeris refreshed every 60 s of
  firing and at the end; eps: VAT load duty 1 when on, 0 when off).
* `battery.heater_mode` auto|on|off (thermal thermostat override).
* `thermal.m_radio` 15 -> 2 g, `thermal.m_frame` 63.8 -> 76.8 g.
* Internal radiation (`thermal.rad_internal`, `eps_interior`, (phase 15: exact T^4, `rad_t_ref` removed),
  `rad_areas`): linear links face -> internal node, G = 4 sigma e/(2-e) A_face w_j T_ref^3,
  w_j = rad_areas_j / sum(rad_areas). Symmetric, so energy stays closed.
* `GET /textures/<name>` serves the three Earth maps from `assets/` (not committed).

## Phase 11 (inspector regrouping)
* `config/inspector.yaml` (loaded by `core/config.py` into `cfg.inspector`, sent as `inspector`
  in the `schema` message and `GET /api/schema`): `hidden: [param ids]` and
  `entities: {<entity id or prefix.*>: [{section, color, params: [keys], channels: [ids]}]}`.
  Colours: amber, cyan, violet, green, red, blue, grey. `{k}` in a channel id = the entity id
  after the pattern prefix. Unknown ids are skipped by the UI; `tests/test_sanity.py`
  checks that every entry resolves.
* Frontend: `lib/inspectorLayout.ts` (`layoutFor`, `hiddenParams`), `Inspector.tsx` renders the
  sections first (parameters and telemetry separately, each section header coloured), then the
  rest by YAML group; a section may list channels of other entities. `ParamsPage.tsx` skips hidden ids.
* Phase 11 A UI: `components/LinkBudget.tsx` (waterfall + term table, in the inspectors of radio,
  gs, gs.rf, link, antenna), `Downlink.tsx` packet cells from `cells` (lost red, re-sent amber).
* Check method used in phase 11 (no npm in that workspace): the real Inspector / Downlink components
  were bundled with esbuild against React 19 with a stubbed Viewer (no three.js) and fed a
  live-sim snapshot, screenshots from headless Chrome. `frontend/dist` was NOT rebuilt.
