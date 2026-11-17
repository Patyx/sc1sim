# Contracts and conventions (Phase 1)

Later phases build on these. Change them only deliberately and update this file.

## 1. Units, time, frames

* **SI internally** everywhere (m, kg, s, rad, W, K, J, C, Hz, A·m², N·s).
  Every parameter and channel also carries a *display unit* and an affine
  conversion: `display = si * scale + offset` (`core/units.py`). Power is
  displayed in **mW**, angles in deg, temperatures in °C, distances in km/mm.
  Fractions are stored 0..1 and displayed as `%`.
* **Time**: `t` = seconds since J2000 (2000-01-01T12:00:00 UTC) on a uniform
  UTC scale (no leap seconds; UT1 = TT = UTC). `met` = mission elapsed time,
  0 = ejection = `mission.epoch`. The clock is an integer tick counter `n`:
  `t = epoch + n*dt`, `met = n*dt`, `dt = mission.base_tick` (0.1 s).
* **ECI**: Earth-centred inertial, J2000-like axes (+Z north, +X equinox),
  precession/nutation ignored. **ECEF** = Rz(−GMST)·ECI (IAU-82 GMST, no polar
  motion). **Geodetic**: WGS-84 lat/lon (rad, east positive), height (m).
* **Body frame** (origin = geometric cube centre; CoM is the parameter `sc.com`):
  * +Z front (camera boresight, logos; radio mounted on its inside)
  * −Z back (vacuum arc thruster in the middle, thrust along +Z)
  * +Y top, −Y bottom (rail mount plate, larger than the body)
  * ±X right/left sides, each with a deployable wing
  * tape dipole along X, low on the +Z face (`antenna.mount_y`)
  * Wings are hinged along Z at the top edge (+Y) of the ±X face. Stowed they
    hang down (−Y) against the side; deploy angle θ (`wing.*.deploy_angle`,
    135° default) rotates them outward and upward. Wing direction from the hinge:
    X+ wing `( sinθ, −cosθ, 0)`, X− wing `(−sinθ, −cosθ, 0)`. Normal of the wing
    side that faces outward (±X) when stowed: X+ `(cosθ, sinθ, 0)`, X−
    `(−cosθ, sinθ, 0)` — at 135° it faces up-and-inward; the other side faces
    down-and-outward. Both sides carry cells.
* **Quaternions**: scalar-first `[w, x, y, z]`, **`q_bi` rotates body vectors
  into ECI**: `v_eci = q ⊗ v_body ⊗ q*`, equivalently `v_eci = M(q) v_body`
  with `M` columns = body axes expressed in ECI. Body rates `att.w_b` are
  body-frame angular velocity of body w.r.t. ECI.

## 2. Entities

Stable string ids (`config/*.yaml`, key `entities`). Each has `name`, `kind`,
`parent`, optional `desc`. Parameter ids are `<entity id>.<key>`.

| id | kind | notes |
|---|---|---|
| `sc` | spacecraft | root of the satellite; mass, CoM, inertia, deploy timer |
| `faces`, `wings`, `subsystems` | group | tree grouping only (added in Phase 1) |
| `face.zp` `face.zm` `face.yp` `face.ym` `face.xp` `face.xm` | face | `face.ym` = bottom plate |
| `wing.xp` `wing.xm` | wing | |
| `antenna` | antenna | tape dipole |
| `obc` `eps` `battery` `radio` `camera` `adcs` `vat` | subsystem | |
| `mppt.zm` `mppt.ym` `mppt.yp` `mppt.xp` `mppt.xm` | mppt | children of `eps` |
| `gs` | groundstation | Gliwice |
| `orbit` | orbit | initial orbit + propagation |
| `env` | environment | Sun, atmosphere |
| `mission` | mission | epoch, seed, base tick (added in Phase 1) |

## 3. Parameter registry (`core/params.py`, `core/config.py`)

* Defined **only** in YAML; modules never hardcode values. One line per
  parameter at 6-space indent:
  `key: {value, unit, min, max, desc, group?, options?, type?, restart?}`.
  `value/min/max` are in the given display unit; stored in SI.
* Types: `float`, `int` (integer with unit `-`), `bool`, `enum` (`options`),
  `str`, `vec` (list of floats, one unit). Type is inferred unless `type:` given.
* A trailing `# ASSUMED` comment on the line sets `assumed = true` (shown as a
  tag in the inspector).
* `restart: true` → the value is stored immediately but used only at the next
  mission (re)start (orbit initial conditions, epoch, seed, base tick).
* Fields sent to clients: `id, value, type, unit (SI), display_unit, scale,
  offset, min, max (SI), description, group, entity, options,
  restart_required, assumed, default, rev`.
* Edits: validated against type and min/max (rejected, not clamped), logged
  as a `param` event with sim time, then every module whose `params_used`
  matches gets `configure()` called (in the sim thread, between ticks).
  `rev` increases on every change (global counter).

## 4. Telemetry registry (`core/telemetry.py`)

* One flat `float64` array `tm.v`. A channel = `id, offset, size, unit (SI),
  display_unit, scale, disp_offset, description, group, entity, truth_only,
  labels (vector components), kind (float|bool|enum), enum (labels)`.
* Channel ids are `<module>.<name>`; the entity tells the UI where to show it.
  `group = "internal"` hides a channel from the inspector.
* `truth_only = true` means the ground would not know this value without a
  telemetry downlink/estimation. The UI only dims these in "GROUND" mode for now.
* **Modules exchange data only through channels**: read `tm.offset("orbit.r_eci")`
  once in `declare()`, then index `tm.v` in `step()`.

Phase-1 channels (SI storage): `orbit.r_eci[3] v_eci[3] t_state lat lon alt speed
sma ecc inc raan arg_lat period`; `env.sun_eci[3] sun_dist sun_fraction eclipse
(enum sunlit|penumbra|umbra) solar_flux beta gmst density lst`; `gs.az el range
range_rate doppler in_view next_aos_in next_max_el footprint`; `att.q_bi[4] w_b[3]
sun_b[3] nadir_b[3] vel_b[3] preset`; stubs: `eps.p_solar p_load p_net soc v_batt
eps.mppt_<k>.p_out`, `thermal.t_batt t_body heater_on`, `comms.snr margin sf`,
`adcs.mode mtq_dipole[3]`.

## 5. Module interface (`core/module.py`)

```python
class MyModule(SimModule):
    name = "eps"            # unique; also seeds self.rng
    rate = 1.0              # step period, s (rounded to base ticks)
    order = 50              # within a tick: lower runs first
    params_used = ("battery.*", "eps.conv_eff")

    def declare(self, tm): self.o_p = tm.add("eps.p_solar", unit="mW", entity="eps", ...)
    def configure(self):   self.eff = self.p("eps.conv_eff")      # re-run on live edits
    def reset(self):       ...                                      # state at MET 0, write initial outputs
    def step(self, t, dt): ...                                      # advance t -> t+dt, write tm.v
```

Scheduling: each tick the clock advances (`n += 1`); then every module whose
period `k` (in ticks) divides `n` runs `step(t_new − k·dt, k·dt)`, in `order`.
After `step` returns, the module's outputs are valid at the current clock time.
Default orders: orbit 10, env 20, gs 30, adcs 35, attitude 40, eps 50,
thermal 60, comms 70. A module stepping faster than its producers must
extrapolate (see `attitude._rv` using `orbit.t_state`).

Rules: no per-tick dict/object churn in hot paths (Numba-ready later); use
`self.rng` for randomness; log with `ctx.events.log(kind, msg, source=self.name)`;
other modules/services via `ctx.sim` (e.g. `ctx.sim.ephemeris.upcoming(t)`).

**Adding a module**: write the class in `spacecoffee_sim/modules/`, add its
parameters to `config/*.yaml` under the right entity, append it to
`DEFAULT_MODULES` in `modules/__init__.py`. To replace a stub/placeholder,
keep its `name` and channel ids (e.g. dynamics replacing `KinematicAttitude`
must still publish `att.q_bi`, `att.w_b`, `att.*_b`). Optional rate override:
`sim.module_rates` in mission.yaml.

## 6. Attitude placeholder presets (`adcs.attitude_preset`)

* `nadir`: +Z → nadir, +X → along velocity (orthogonalised), +Y = −orbit normal side.
* `sun-pointing`: `adcs.sun_axis` (default +Y) → Sun; secondary +Z (or +Y if the
  Sun axis is ±Z) as close as possible to nadir.
* `inertial`: holds the attitude at the moment it was selected.
* `slow-spin`: spins about `adcs.spin_axis` at `adcs.spin_rate`, starting from the
  attitude at selection.

## 7. Server API

REST (JSON, SI values):
`GET /api/schema | /api/state | /api/slow | /api/params | /api/events?since=seq | /api/model`,
`POST /api/params/{id} {"value": v}`, `POST /api/control {"paused"?: bool, "warp"?: number}`,
`POST /api/mission/start {"overrides"?: {param_id: si_value}}`. Errors → HTTP 400 `{"detail": msg}`.

WebSocket `/ws`. Server → client:

| type | when | content |
|---|---|---|
| `schema` | on connect, after restart | `mission_id, tick, entities[], params[], channels[], tm_length, modules[], warp_steps[], model_map` |
| `state` | ≤ stream_hz (25 Hz) wall clock | `mission_id, n, t, utc, met, paused, warp, warp_achieved, lagging, params_rev, events_seq, v[tm_length]` (`null` for non-finite) |
| `slow` | slow_hz (1 Hz) | `orbit_path {t[], r[][3] ECI m}` next period; `ground_track {t[], latlon[][2] rad}` −0.5…+1.5 periods; `passes[]`; `gs{lat,lon,alt,min_elev}`; `ephemeris{start,end,step,compute_ms}` |
| `events` | new events | `events[] {seq, t, met, kind, source, msg, data, level}` |
| `params` | after edits | changed `params[]` (full objects) |
| `ack` | reply | `{req, ok, result? , error?}` |

Pass object: `aos, los, tca (s J2000), max_el, aos_az, los_az, tca_az (rad), duration (s),
in_progress, complete` (complete = false when cut by the 24 h horizon).

Client → server: `{"type":"set_param","id","value","req"}`,
`{"type":"control","paused"?,"warp"?,"req"}`, `{"type":"restart","overrides"?,"req"}`.

All mutations run in the sim thread between ticks (`server/runner.py`), so a
given sequence of commands at given ticks is reproducible. If the requested
warp cannot be met, the runner drops the backlog and reports `warp_achieved`
(1 s window) and `lagging = true`.

Event kinds so far: `mission, control, param, eclipse, pass, warn`.

## 8. Frontend extension points

* `src/lib/store.ts`: single store + WebSocket. `tm(id)` / `tm1(id)` read the
  latest values (SI); `api.setParam/control/restart` send commands.
  Panels call `useVersion()` and read `store` directly; the 3D viewer reads
  `store` in its render loop.
* **Adding a panel**: create a component in `src/components/`, read channels by
  id, and mount it in `App.tsx` or as a new tab in `BottomBar.tsx` / `Viewer.tsx`.
  Entity-specific UI can key off `store.selected` inside `Inspector.tsx`.
* **Adding a 3D view**: implement `ViewController` (`src/viewer/SceneManager.ts`),
  register it in the `SceneManager` constructor and add a tab in `Viewer.tsx`
  (`ground` and `camera` are reserved placeholders).
* Picking: any mesh with `userData.entity = "<entity id>"` in
  `SatModel.pickables` selects that entity; selection/hover highlight is applied
  automatically.
* OBJ model: `assets/model/*.obj`, body (`o`/`g`) names mapped to entity ids
  in `config/model_map.yaml` (`units_to_mm`, `origin_mm`, `bodies`). Exact
  name match first, then case-insensitive prefix.
* Orbit view: world = ECI in km, `earth.ecef` group rotates by GMST
  (children in ECEF km). Satellite view: world = body frame in mm.

Phase 3 UI notes (endpoints, alarms, research runs, frontend extension points): [docs/contracts/ui.md](contracts/ui.md).
