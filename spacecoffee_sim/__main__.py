"""Entry point: ``python -m spacecoffee_sim`` then open http://localhost:8000

Options: --port, --host, --config DIR, --bench (benchmark only), --paused.
"""
from __future__ import annotations

import argparse
import sys


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="spacecoffee_sim")
    ap.add_argument("--host", default=None)
    ap.add_argument("--port", type=int, default=None)
    ap.add_argument("--config", default=None, help="config directory (default: ./config of the repo)")
    ap.add_argument("--bench", action="store_true", help="run the tick benchmark and exit")
    ap.add_argument("--paused", action="store_true", help="start paused")
    args = ap.parse_args(argv)

    from .core.sim import Simulation, benchmark

    b = benchmark(1200.0 if args.bench else 300.0, args.config)
    print(f"[bench] {b['ticks_per_s']:,.0f} ticks/s -> max sustained warp ~{b['max_warp']:,.0f}x "
          f"(ephemeris 24 h: {b['ephemeris_ms']:.0f} ms)")
    if args.bench:
        return 0

    import uvicorn

    from .server.app import create_app
    from .server.runner import SimRunner

    sim = Simulation(args.config)
    srv = sim.cfg.server
    host = args.host or srv.get("host", "127.0.0.1")
    port = args.port or int(srv.get("port", 8000))
    sim.clock.paused = bool(args.paused)
    runner = SimRunner(sim, float(srv.get("stream_hz", 25)), float(srv.get("slow_hz", 1)),
                       float(max(srv.get("warp_steps", [10000]))))
    runner.start()
    app = create_app(runner)
    print(f"[server] open http://localhost:{port}  (Ctrl+C to stop)")
    try:
        uvicorn.run(app, host=host, port=port, log_level="warning")
    finally:
        runner.stop()
    return 0


if __name__ == "__main__":
    sys.exit(main())
