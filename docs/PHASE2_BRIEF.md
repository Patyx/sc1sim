# Phase 2 common brief (read fully before starting)

Three agents work in parallel on separate git branches, then the branches are
merged. Read `README.md` and `docs/CONTRACTS.md` first; follow them exactly.

## Project goal
SpaceCoffee-1 PocketQube mission simulator. Main goals: energy budget,
thermals, ADCS dynamics, link budget, visualization. A good-looking ops tool
for a project that is mostly engineered already; not NASA-grade. Every numeric
value must be a live-editable parameter loaded from `config/*.yaml`, with
`# ASSUMED` on every placeholder. Power is in mW everywhere, with a flat 10 %
loss at each conversion point (`stages`); do not model currents or voltages
beyond a display-only battery voltage.

## Working rules
- Create your own worktree and branch, and work ONLY there:
  `git -C /home/claude/spacecoffee-sim worktree add /home/claude/wt-<name> -b phase2-<name>`
  Commit to that branch when done (several commits are fine). Do not touch
  `/home/claude/spacecoffee-sim` itself, other worktrees, or `main`.
- Backend only. Do NOT edit anything under `frontend/`. The inspector shows
  new parameters and telemetry automatically, grouped by `entity`.
- Own files only: put your module(s) in new files under
  `spacecoffee_sim/modules/` and `spacecoffee_sim/physics/`. In shared files
  make the smallest possible edit: remove only YOUR stub class from
  `modules/stubs.py`, change only YOUR lines in `modules/__init__.py`, add
  parameters only under the entities you own in `config/satellite.yaml`
  (new entities go at the end of the file). Do not reformat shared files.
- Document your module in a NEW file `docs/contracts/<name>.md` (channels,
  parameters, model equations in brief, assumptions). Do not edit
  `docs/CONTRACTS.md`.
- Performance: the whole sim must still sustain at least 1000x warp
  (10,000 base ticks/s; `python -m spacecoffee_sim --bench`). Avoid tiny numpy
  arrays and allocation in 0.1 s hot paths; slower-rate modules have more room.
- Verification is light: add ONE file `tests/test_<name>.py` with a handful of
  hand-checkable cases, run it together with `tests/test_sanity.py`, run the
  bench, and start the server once to confirm it runs and your channels
  stream (`scripts/ws_check.py`). No test suites, no harnesses.
- Proportionate engineering: main path first; rare cases go in a
  "Not handled" list in your contracts file, not in code.
- Other modules' channels may still be stubs (constant) in your worktree.
  Your module must behave sensibly with those constant values.

## Cross-module channels (fixed; do not rename)
Already on `main` (stubs publish constants until the owner replaces them):

| Channel | Owner | Meaning |
|---|---|---|
| `att.q_bi`, `att.w_b`, `att.sun_b`, `att.nadir_b`, `att.vel_b` | attitude | body->ECI quaternion [w,x,y,z], body rate, unit vectors in body frame |
| `adcs.p_demand` | attitude/ADCS | electrical demand at the load, mW (sensors + magnetorquers) |
| `comms.p_demand` | comms | radio electrical demand at the load, mW |
| `comms.p_rf` | comms | RF power actually radiated, mW (not heat) |
| `eps.soc`, `eps.v_batt`, `eps.p_solar`, `eps.p_load`, `eps.p_net`, `eps.mppt_<k>.p_out` | power | see stubs |
| `thermal.t_batt`, `thermal.t_body`, `thermal.heater_on` | power/thermal | see stubs |
| `env.*`, `orbit.*`, `gs.*` | phase 1 | see CONTRACTS.md |

Parameter `sc.deployed` (bool, live): wings and antenna deployed. Stowed wings
lie flat against the X+/X- side faces (deploy angle 0) and the antenna is
wrapped. Every module must honour it.

## Body frame reminder
Z+ front (camera boresight, radio inside, no cells), Z- back (thruster, 8
cells), Y+ top, Y- bottom (rail plate, 58 x 64 mm), X+/X- sides, each with a
wing hinged at the top edge and deployed 135 deg from the side plate (opening
outward and upward), two-sided cells, electrically in parallel with its side
face on that side's MPPT. Tape dipole along X, 2 x 162 mm.

## Final report (what the orchestrator needs back)
1. Branch name and the list of files added/changed.
2. What you verified, with actual numbers.
3. What is not verified / not handled.
4. Every assumption you added.
5. Anything in a shared file the merge must watch for.
