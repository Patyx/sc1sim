"""Phase 3 UI endpoints (added by the UI branch; see docs/contracts/ui.md).

* ``GET  /api/sky``                ground-station sky view: current/next pass track, Sun az/el
* ``GET  /api/field``              degree-1 (tilted dipole) geomagnetic coefficients for drawing field lines
* ``GET  /api/presets``            list saved design presets
* ``POST /api/presets``            ``{name}``: save the current parameter values that differ from the default config
* ``POST /api/presets/{name}/load`` apply a preset (parameters not in it go back to default)
* ``DELETE /api/presets/{name}``
* research (long-run) endpoints: see ``research.py``

All work that touches the live simulation runs in the sim thread via ``runner.submit``.
"""
from __future__ import annotations

import asyncio
import json
import math
import re
import time
from pathlib import Path

import numpy as np
from .. import textures as tex                                    # phase 24
from fastapi import Body, FastAPI, HTTPException
from fastapi.responses import FileResponse

from ..core.params import ParamError
from ..physics import astro
from ..physics.ground import enu_matrix
from ..physics.magfield import Igrf, decimal_year
from .runner import SimRunner

NAME_RE = re.compile(r"^[A-Za-z0-9 _.\-]{1,64}$")


def presets_dir(runner: SimRunner) -> Path:
    d = Path(runner.sim.cfg.config_dir).resolve().parent / "presets"
    d.mkdir(exist_ok=True)
    return d


def _jsonable(v):
    if isinstance(v, (np.floating, np.integer)):
        return v.item()
    return v


def register(app: FastAPI, runner: SimRunner) -> None:
    sim = runner.sim

    async def run(fn):
        try:
            return await asyncio.wrap_future(runner.submit(fn))
        except (ParamError, ValueError, KeyError) as e:
            raise HTTPException(400, str(e).strip("'\""))

    # ------------------------------------------------------------ sky view
    @app.get("/api/sky")
    async def sky():
        def fn(s):
            t = s.clock.t
            p = s.params
            lat, lon, h = p.get("gs.lat"), p.get("gs.lon"), p.get("gs.alt")
            gs = np.array(astro.geodetic_to_ecef(lat, lon, h))
            enu = enu_matrix(lat, lon)

            def azel_eci(x, y, z, tt):
                th = astro.gmst(tt)
                c, sn = math.cos(th), math.sin(th)
                d = np.array([c * x + sn * y, -sn * x + c * y, z]) - gs
                e, n, u = enu @ d
                rng = math.sqrt(e * e + n * n + u * u)
                return math.atan2(e, n) % (2 * math.pi), math.asin(max(-1.0, min(1.0, u / rng)))

            passes = s.ephemeris.upcoming(t, 2)
            out = {"t": t, "pass": None, "next": None, "sun": None}
            ts, rs = s.ephemeris.ts, s.ephemeris.rs

            def track_of(ps):
                m = (ts >= ps["aos"] - 40) & (ts <= ps["los"] + 40)
                tr = []
                for tt, r in zip(ts[m], rs[m]):
                    az, el = azel_eci(r[0], r[1], r[2], float(tt))
                    tr.append([float(tt), az, el])
                return tr
            if passes:
                ps = passes[0]
                out["pass"] = {**{k: _jsonable(v) for k, v in ps.items()}, "track": track_of(ps)}
                if len(passes) > 1:      # phase 14: the next pass with its track too (dashed in the Ground view)
                    out["next"] = {**{k: _jsonable(v) for k, v in passes[1].items()}, "track": track_of(passes[1])}
            ux, uy, uz, dist = astro.sun_eci(t)
            az, el = azel_eci(ux * dist, uy * dist, uz * dist, t)
            out["sun"] = {"az": az, "el": el}
            return out
        return await run(fn)

    # ------------------------------------------------------------ field lines
    @app.get("/api/field")
    async def field():
        def fn(s):
            ig = Igrf(1, decimal_year(s.clock.t))
            g11, h11, g10 = ig.dipole_vector()
            return {"t": s.clock.t, "dipole_ecef": [g11, h11, g10], "unit": "T",
                    "note": "B = (a/r)^3 [3 (m.r^) r^ - m], m = (g11, h11, g10)"}
        return await run(fn)

    # ------------------------------------------------------------ presets
    @app.get("/api/presets")
    def list_presets():
        out = []
        for f in sorted(presets_dir(runner).glob("*.json")):
            try:
                d = json.loads(f.read_text(encoding="utf-8"))
                out.append({"name": d.get("name", f.stem), "file": f.name, "saved_utc": d.get("saved_utc"),
                            "n_params": len(d.get("params", {})), "note": d.get("note", "")})
            except Exception:  # unreadable file: list it anyway
                out.append({"name": f.stem, "file": f.name, "saved_utc": None, "n_params": 0, "note": "unreadable"})
        return out

    @app.post("/api/presets")
    async def save_preset(body: dict = Body(...)):
        name = str(body.get("name", "")).strip()
        if not NAME_RE.match(name):
            raise HTTPException(400, "preset name: 1-64 letters, digits, space, _ . -")

        def fn(s):
            changed = {p.id: p.value for p in s.params.all() if p.value != p.default}
            return changed
        changed = await run(fn)
        doc = {"name": name, "saved_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
               "note": str(body.get("note", "")), "units": "SI",
               "params": changed}
        (presets_dir(runner) / f"{name}.json").write_text(json.dumps(doc, indent=1), encoding="utf-8")
        return {"name": name, "n_params": len(changed)}

    @app.post("/api/presets/{name}/load")
    async def load_preset(name: str):
        f = presets_dir(runner) / f"{name}.json"
        if not NAME_RE.match(name) or not f.exists():
            raise HTTPException(404, f"no preset {name}")
        doc = json.loads(f.read_text(encoding="utf-8"))
        vals = doc.get("params", {})

        def fn(s):
            applied, skipped, restart = [], [], []
            for pid in vals:
                if pid not in s.params:
                    skipped.append(pid)
            for p in s.params.all():
                target = vals.get(p.id, p.default)
                if target != p.value:
                    try:
                        s.params.set(p.id, target)
                        applied.append(p.id)
                        if p.restart_required:
                            restart.append(p.id)
                    except ParamError as e:
                        skipped.append(f"{p.id}: {e}")
            s.events.log("param", f"Preset '{name}' loaded: {len(applied)} parameters changed",
                         source="api", data={"preset": name, "applied": applied, "skipped": skipped})
            return {"applied": applied, "skipped": skipped, "restart_required": restart}
        return await run(fn)

    # ------------------------------------------------------------ phase 13: entity defaults
    @app.post("/api/entity/{eid}/reset")
    async def entity_reset(eid: str):
        """Set every parameter of entity ``eid`` back to its default."""
        def fn(s):
            done = []
            for p in s.params.all():
                if p.entity == eid and p.value != p.default:
                    s.params.set(p.id, p.default if not isinstance(p.default, list) else list(p.default))
                    done.append(p.id)
            s.events.log("param", f"{eid}: {len(done)} parameters reset to default", source="api",
                         data={"entity": eid, "reset": done})
            return {"reset": done}
        return await run(fn)

    @app.post("/api/entity/{eid}/save_defaults")
    async def entity_save_defaults(eid: str):
        """Write the modified parameters of entity ``eid`` into the YAML as their new defaults."""
        from ..core.yaml_edit import save_defaults

        def fn(s):
            ps = [p for p in s.params.all() if p.entity == eid and p.value != p.default]
            if not ps:
                return {"saved": [], "files": []}
            res = save_defaults(Path(s.cfg.config_dir), ps)
            for p in ps:
                p.default = p.value if not isinstance(p.value, list) else list(p.value)
                s.params.rev += 1
                p.rev = s.params.rev
            s.events.log("param", f"{eid}: {len(ps)} parameters saved as defaults in {', '.join(res['files'])}",
                         source="api", data={"entity": eid, **res})
            return res
        return await run(fn)

    @app.delete("/api/presets/{name}")
    def delete_preset(name: str):
        f = presets_dir(runner) / f"{name}.json"
        if not NAME_RE.match(name) or not f.exists():
            raise HTTPException(404, f"no preset {name}")
        f.unlink()
        return {"deleted": name}

    # ------------------------------------------------------------ realistic Earth textures (phase 5)
    # phase 24: by key (day, night, clouds, front); any format / resolution, see spacecoffee_sim/textures.py
    @app.get("/textures/{key}")
    def texture(key: str):
        if key not in tex.TEXTURES:
            raise HTTPException(404, "unknown texture")
        f = tex.find(Path(runner.sim.cfg.config_dir).resolve().parent / "assets", key)
        if f is None:
            raise HTTPException(404, f"assets/{'* or '.join(tex.TEXTURES[key])}* not found")
        # phase 25: the same URL serves a different file when assets/ changes: always revalidate (ETag ->
        # 304 when unchanged), else the browser keeps an old map for days; name the file for the readout
        return FileResponse(f, media_type=tex.mime(f), headers={"Cache-Control": "no-cache", "X-Texture-File": f.name})

    # phase 25: tiled Earth (assets/tiles: manifest.json + {layer}/{z}/{x}/{y}.avif, see tiler.py)
    @app.get("/tiles/{path:path}")
    def tile(path: str):
        root = (Path(runner.sim.cfg.config_dir).resolve().parent / "assets" / "tiles").resolve()
        f = (root / path).resolve()
        if root not in f.parents or not f.is_file():
            raise HTTPException(404, "no such tile")
        return FileResponse(f, media_type=tex.mime(f) if f.suffix != ".json" else "application/json",
                            headers={"Cache-Control": "no-cache"})

    # ------------------------------------------------------------ research runs
    from .research import register as register_research
    register_research(app, runner)
