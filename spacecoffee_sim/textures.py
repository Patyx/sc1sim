"""Texture files in assets/ (phase 24).

Each texture is found by its file-name stem, in any supported format and resolution, so a
smaller or re-encoded copy can replace the original without a code change:

    day        earth_day*, world.topo.bathy* or Daylight_topo*        realistic Earth, day side (2:1)
    night      earth_night*, dnb_land_ocean_ice* or BlackMarble*      night side / city lights (2:1)
               (phase 25: the "classic" maps; the tiled Earth reads assets/tiles instead)
    day_low    the same stems, smallest file          Orbit view and first paint (phase 25: e.g. earth_day_4k)
    night_low  the same files, smallest
    clouds     cloud_combined*                       cloud layer (equirectangular, 2:1)
    front      Front texture*                        front (Z+) face of the satellite

The first stem that has any file wins (so the old Daylight_topo / BlackMarble files are only a fallback).
When several files match, the preferred format wins (AVIF, then WebP, PNG, JPEG), then the
larger file (the smaller one for the *_low keys). The browser downscales the Earth maps to the GPU
limit and the Settings texture resolution (day up to 16384 x 8192, night up to 8192 x 4096).
Standard library only: used by the server and by scripts/export_zip.py.
"""
from __future__ import annotations

from pathlib import Path

TEXTURES = {"day": ("earth_day", "world.topo.bathy", "Daylight_topo"), "night": ("earth_night", "dnb_land_ocean_ice", "BlackMarble"),
            "day_low": ("earth_day", "world.topo.bathy", "Daylight_topo"), "night_low": ("earth_night", "dnb_land_ocean_ice", "BlackMarble"),
            "clouds": ("cloud_combined",), "front": ("Front texture",)}
EXT_PREF = (".avif", ".webp", ".png", ".jpg", ".jpeg")
MIME = {".avif": "image/avif", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}


def find(assets: Path, key: str) -> Path | None:
    """The file to use for texture ``key`` in ``assets`` (top level only), or None."""
    stems = TEXTURES.get(key)
    if stems is None or not assets.is_dir():
        return None
    low = key.endswith("_low")
    for stem in stems:
        s = stem.lower()
        cands = [f for f in assets.iterdir()
                 if f.is_file() and f.name.lower().startswith(s) and f.suffix.lower() in EXT_PREF]
        if cands:
            if low:
                return min(cands, key=lambda f: (f.stat().st_size, f.name))
            return min(cands, key=lambda f: (EXT_PREF.index(f.suffix.lower()), -f.stat().st_size, f.name))
    return None


def mime(path: Path) -> str:
    return MIME.get(path.suffix.lower(), "application/octet-stream")
