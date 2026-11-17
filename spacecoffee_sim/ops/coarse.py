"""Phase 8: coarse time step for skipping and high warp.

While a skip is running, or the requested warp exceeds ``timing.coarse_warp``,
the base tick becomes ``timing.coarse_tick`` (default 1 s): every module with a
period shorter than that (the attitude dynamics, 0.1 s) then steps once per
coarse tick. Nothing inside the modules changes. Back to ``mission.base_tick``
when neither condition holds. Switching happens between ticks (sim thread) on
a MET that is a whole number of coarse ticks. Flag: channel ``ops.coarse_step``.

Simplification while coarse: the attitude integrates over 1 s RK4 steps and the
magnetorquers are on for the whole 1 s step (the 80 % on-window collapses to
the full step), so ADCS behaviour is approximate.
"""
from __future__ import annotations

def _switch(sim, dt_new: float) -> None:
    c = sim.clock
    met = c.met
    c.n = int(round(met / dt_new))
    c.dt = dt_new
    sim._build_schedule()


def update(runner) -> None:
    """Called by the runner thread each loop, between ticks."""
    sim = runner.sim
    c = sim.clock
    P = sim.params
    try:
        base = float(P.get("mission.base_tick"))
        coarse = float(P.get("timing.coarse_tick"))
        thr = float(P.get("timing.coarse_warp"))
    except Exception:  # noqa: BLE001 - parameters missing (old save): stay fine
        return
    ratio = max(1, int(round(coarse / base)))
    coarse = ratio * base
    sk = runner.skip
    want = (sk is not None and sk["to_met"] - c.met >= coarse - 1e-9) or (sk is None and not c.paused and c.warp > thr)
    want = want and ratio > 1
    active = c.dt > base * 1.5
    if want and not active:
        rem = (-c.n) % ratio                    # align MET to a whole coarse tick
        if sk is not None and c.met + rem * base > sk["to_met"] + 1e-9:
            return
        sim.run_ticks(rem)
        _switch(sim, coarse)
        _flag(sim, 1.0)
    elif active and not want:
        _switch(sim, base)
        _flag(sim, 0.0)


def _flag(sim, x: float) -> None:
    try:
        sim.tm.v[sim.tm.offset("ops.coarse_step")] = x
    except KeyError:
        pass
