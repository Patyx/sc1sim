"""Build a portable copy of the simulator as a zip (phase 24). Run export.bat, or:

    python scripts/export_zip.py [output.zip]

Default output: export/SpaceCoffee-1_Simulator_<YYYY-MM-DD>.zip, one top-level folder
"SpaceCoffee-1 Simulator". On the other computer: unzip, run setup, then run (.bat on Windows,
.sh on Linux, .command on macOS).

Included: the code, config, docs, tests, scripts, the .bat files, the frontend sources and
the CURRENT built frontend only (frontend/dist/assets keeps old bundles from earlier builds;
only the files reachable from dist/index.html are packed), the satellite model folder and,
per texture, only the file the app would use (spacecoffee_sim/textures.py).
Left out: .venv, node_modules, .git, __pycache__ / .pytest_cache, saves, runs, calibration,
export, and any other file in assets/ (backups, datasheets, unused texture versions).
Standard library only.
"""
from __future__ import annotations

import datetime as _dt
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from spacecoffee_sim import textures  # noqa: E402  (stdlib only)

TOP = "SpaceCoffee-1 Simulator"
INCLUDE_DIRS = ("spacecoffee_sim", "config", "docs", "tests", "scripts", "presets")
INCLUDE_FILES = ("README.md", "requirements.txt", ".gitignore", ".gitattributes",
                 # phase 27: uv launcher + wrappers for Windows, Linux and macOS
                 "launcher.py", "pyproject.toml", "uv.lock", ".python-version",
                 "setup.bat", "run.bat", "build.bat", "export.bat",
                 "setup.sh", "run.sh", "build.sh", "export.sh", "Setup.command", "Run.command")
SKIP_DIRS = {"__pycache__", ".pytest_cache", "node_modules", ".git", ".venv", "venv"}
SKIP_SUFFIX = {".pyc", ".pyo"}


def walk(d: Path):
    for p in sorted(d.rglob("*")):
        if p.is_file() and not (set(p.relative_to(ROOT).parts) & SKIP_DIRS) and p.suffix not in SKIP_SUFFIX:
            yield p


def dist_files() -> list[Path]:
    """dist/index.html plus every file in dist/assets reachable from it (scripts, styles,
    lazy chunks, fonts), found by name in the files already included."""
    dist = ROOT / "frontend" / "dist"
    index = dist / "index.html"
    if not index.exists():
        raise SystemExit("frontend/dist/index.html missing: the built frontend is needed")
    pool = {p.name: p for p in (dist / "assets").iterdir() if p.is_file()} if (dist / "assets").is_dir() else {}
    keep, todo = {}, [index]
    while todo:
        f = todo.pop()
        text = f.read_text("utf-8", errors="ignore") if f.suffix in (".html", ".js", ".css") else ""
        for name in re.findall(r"[\w.\-]+\.(?:js|css|woff2?|ttf|png|jpe?g|svg|webp|avif)", text):
            base = name.rsplit("/", 1)[-1]
            if base in pool and base not in keep:
                keep[base] = pool[base]
                todo.append(pool[base])
    return [index] + sorted(keep.values())


def asset_files() -> list[Path]:
    a = ROOT / "assets"
    out = list(dict.fromkeys(p for k in textures.TEXTURES if (p := textures.find(a, k)) is not None))   # day / day_low may be one file
    if (a / "model").is_dir():
        out += list(walk(a / "model"))
    if (a / "tiles" / "manifest.json").is_file():       # phase 25: tiled Earth (kept: the zip works offline)
        out += [p for p in walk(a / "tiles") if p.suffix in (".avif", ".json") or p.name == ".version"]
    if (a / "tiles.json").is_file():                     # phase 27: where setup downloads the tiles from
        out.append(a / "tiles.json")
    return out


def main() -> None:
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "export" / f"SpaceCoffee-1_Simulator_{_dt.date.today():%Y-%m-%d}.zip"
    files: list[Path] = [ROOT / f for f in INCLUDE_FILES if (ROOT / f).exists()]
    for d in INCLUDE_DIRS:
        if (ROOT / d).is_dir():
            files += list(walk(ROOT / d))
    fe = ROOT / "frontend"
    files += [p for p in fe.iterdir() if p.is_file()]
    if (fe / "src").is_dir():
        files += list(walk(fe / "src"))
    files += dist_files()
    files += asset_files()
    missing = [k for k in textures.TEXTURES if textures.find(ROOT / "assets", k) is None]

    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_suffix(".zip.part")
    total = 0
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for p in files:
            rel = p.relative_to(ROOT).as_posix()
            if p.suffix in (".sh", ".command"):     # phase 27: executable on macOS / Linux even when zipped on Windows
                zi = zipfile.ZipInfo.from_file(p, f"{TOP}/{rel}")
                zi.external_attr = (0o100755 & 0xFFFF) << 16
                zi.compress_type = zipfile.ZIP_DEFLATED
                z.writestr(zi, p.read_bytes(), compresslevel=9)
            else:
                z.write(p, f"{TOP}/{rel}")
            total += p.stat().st_size
    tmp.replace(out)
    print(f"{len(files)} files, {total / 1e6:.1f} MB -> {out} ({out.stat().st_size / 1e6:.1f} MB)")
    for k in textures.TEXTURES:
        f = textures.find(ROOT / "assets", k)
        print(f"  texture {k:9s} {f.name if f else 'MISSING'}" + (f"  {f.stat().st_size / 1e6:.2f} MB" if f else ""))
    if missing:
        print("  note: missing textures are drawn in the simpler map look instead")


if __name__ == "__main__":
    main()
