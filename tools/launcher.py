"""SpaceCoffee-1 simulator launcher (phase 27): one place for setup, run, build and export on
Windows, macOS and Linux. The setup / run / build / export scripts (.bat, .sh, .command) only
find or fetch uv and then start this file with it (phase 27b: they all live in tools/; the
main folder keeps the SC1-Sim launchers SC1-Sim_Windows.bat, SC1-Sim_Mac.command, SC1-Sim_Linux.sh):

    uv run --no-project --python 3.12 tools/launcher.py <command> [options]

Commands
  setup    Python environment (.venv, pinned by uv.lock) + map tiles + (Windows) an SC1-Sim
           shortcut on the Desktop (--no-shortcut to skip). Safe to run again: it repairs and updates.
  run      Start the simulator and open the browser when the server answers.
           Options: --port N (default 8000; the next free port if it is taken),
           --no-browser, --paused. Output also goes to logs/run-<date>.txt.
  build    Build the frontend (needs Node.js 18+): npm ci when needed, then npm run build.
  export   Portable zip of this folder in export/ (scripts/export_zip.py).
  tiles    Download or update the tiled-Earth imagery (assets/tiles) from the GitHub release.
  clean    Remove .venv and .tools (uv, its Python) to start from scratch.

Standard library only: it runs before the environment exists.
"""
from __future__ import annotations

import argparse
import datetime as _dt
import hashlib
import json
import os
import shutil
import socket
import subprocess
import sys
import time
import urllib.request
import webbrowser
import zipfile
from pathlib import Path

TOOLS = Path(__file__).resolve().parent         # tools/: these scripts, pyproject.toml, uv.lock
ROOT = TOOLS.parent                              # the simulator folder
os.environ["UV_PROJECT_ENVIRONMENT"] = str(ROOT / ".venv")   # .venv stays in the main folder
SHORT_MARK = ROOT / ".venv" / ".sc1-shortcut"   # where the Desktop shortcut was last pointed from
TILES = ROOT / "assets" / "tiles"
TILES_SPEC = ROOT / "assets" / "tiles.json"      # url, sha256, version of the release download
LOGS = ROOT / "logs"
KEEP_LOGS = 10

# ---- output ------------------------------------------------------------------------------
if os.name == "nt":
    os.system("")                                 # turns on ANSI colours in the Windows console
_TTY = sys.stdout.isatty()


def _c(code: str, s: str) -> str:
    return f"\033[{code}m{s}\033[0m" if _TTY else s


def step(n: int, total: int, msg: str) -> None:
    print(_c("1;36", f"[{n}/{total}]") + f" {msg}", flush=True)


def ok(msg: str) -> None:
    print(_c("32", "  OK ") + msg, flush=True)


def warn(msg: str) -> None:
    print(_c("33", "  !  ") + msg, flush=True)


def fail(msg: str, hint: str = "") -> "None":
    print(_c("1;31", "\nFAILED: ") + msg, flush=True)
    if hint:
        print("  " + hint.replace("\n", "\n  "), flush=True)
    sys.exit(1)


# ---- uv and the environment --------------------------------------------------------------
def uv() -> str:
    """The uv the wrapper script found or fetched (SC1_UV), else one on PATH."""
    u = os.environ.get("SC1_UV") or shutil.which("uv")
    if not u:
        fail("uv was not found.", "Start this through setup.bat / setup.sh, which fetch uv.")
    return u


def venv_python() -> Path:
    return ROOT / ".venv" / ("Scripts/python.exe" if os.name == "nt" else "bin/python")


def sync(quiet: bool) -> None:
    """uv sync: creates or updates .venv to match uv.lock (a no-op in a fraction of a second
    when nothing changed, and offline-safe then)."""
    cmd = [uv(), "sync", "--frozen", "--project", str(TOOLS)]
    if quiet:
        cmd.append("--quiet")
    r = subprocess.run(cmd, cwd=ROOT)
    if r.returncode != 0:
        fail("Could not install the Python packages.",
             "Check the internet connection (needed the first time and after updates),\n"
             "then run setup again. If it keeps failing, run clean and then setup.")


# ---- tiles ---------------------------------------------------------------------------------
def tiles_spec() -> dict | None:
    try:
        return json.loads(TILES_SPEC.read_text("utf-8"))
    except (OSError, ValueError):
        return None


def tiles_version() -> str | None:
    try:
        return (TILES / ".version").read_text("utf-8").strip()
    except OSError:
        return "unknown" if (TILES / "manifest.json").is_file() else None


def download(url: str, dest: Path, label: str) -> None:
    tmp = dest.with_suffix(dest.suffix + ".part")
    req = urllib.request.Request(url, headers={"User-Agent": "sc1sim-launcher"})
    with urllib.request.urlopen(req, timeout=60) as r, open(tmp, "wb") as f:
        total = int(r.headers.get("Content-Length") or 0)
        done, last = 0, 0.0
        while chunk := r.read(1 << 20):
            f.write(chunk)
            done += len(chunk)
            if time.time() - last > 0.3 or done == total:
                last = time.time()
                pct = f"{100 * done / total:5.1f} %" if total else ""
                print(f"\r  {label}: {done / 1e6:6.1f} MB {pct}", end="", flush=True)
    print(flush=True)
    tmp.replace(dest)


def swap_dir(new: Path, dst: Path) -> None:
    """Replace dst with new. Phase 34: on Windows an antivirus (CrowdStrike, Defender) scans the freshly
    extracted files and holds them open for a while, so renaming the folder fails with 'Access is denied':
    retry for about 20 s, then copy the files over instead of renaming the folder."""
    for _ in range(20):
        try:
            if dst.exists():
                shutil.rmtree(dst)
            new.replace(dst)
            return
        except PermissionError:
            time.sleep(1.0)
    shutil.copytree(new, dst, dirs_exist_ok=True)
    shutil.rmtree(new, ignore_errors=True)


def get_tiles(force: bool = False) -> bool:
    spec = tiles_spec()
    if not spec:
        warn("assets/tiles.json is missing: tiled Earth not downloaded (the classic maps are used).")
        return False
    have = tiles_version()
    if have == spec["version"] and not force:
        ok(f"map tiles {have} already present")
        return True
    if have == "unknown" and not force:
        ok("map tiles present (local copy, not from the release); use 'tiles --force' to replace")
        return True
    zpath = ROOT / "assets" / f"tiles-{spec['version']}.zip"
    try:
        download(spec["url"], zpath, f"map tiles {spec['version']} ({spec.get('size_mb', '?')} MB)")
    except Exception as e:                                       # noqa: BLE001 (network errors vary)
        warn(f"could not download the map tiles ({e}).")
        warn("The simulator still works with the classic Earth maps; run 'tiles' later to retry.")
        return False
    h = hashlib.sha256()
    with open(zpath, "rb") as f:
        while chunk := f.read(1 << 20):
            h.update(chunk)
    if h.hexdigest() != spec["sha256"]:
        zpath.unlink(missing_ok=True)
        warn("the downloaded tiles were damaged (checksum mismatch); run 'tiles' to retry.")
        return False
    new = TILES.with_name("tiles.new")
    try:
        shutil.rmtree(new, ignore_errors=True)
        with zipfile.ZipFile(zpath) as z:
            z.extractall(new)
        (new / ".version").write_text(spec["version"], "utf-8")
        swap_dir(new, TILES)
    except OSError as e:
        warn(f"could not install the map tiles ({e}).")
        warn("The simulator still works with the classic Earth maps; run 'tiles' later to retry.")
        return False
    zpath.unlink(missing_ok=True)
    ok(f"map tiles {spec['version']} installed")
    return True


# ---- commands ------------------------------------------------------------------------------
def cmd_setup(a) -> None:
    print(_c("1", "SpaceCoffee-1 simulator: setup") + f"  ({ROOT})\n")
    n = 4 if os.name == "nt" else 3
    step(1, n, "Python " + (TOOLS / ".python-version").read_text().strip() + " and packages (uv) ...")
    sync(quiet=False)
    ok(f"environment ready: {venv_python().relative_to(ROOT)}")
    step(2, n, "Map tiles for the tiled Earth ...")
    if a.no_tiles:
        ok("skipped (--no-tiles)")
    else:
        get_tiles()
    step(3, n, "Checking the build ...")
    if (ROOT / "frontend" / "dist" / "index.html").is_file():
        ok("frontend build present")
    else:
        warn("frontend/dist is missing: run build (needs Node.js) before run.")
    if os.name == "nt":
        step(4, n, "SC1-Sim shortcut on the Desktop ...")
        if getattr(a, "no_shortcut", False):
            ok("skipped (--no-shortcut)")
        elif (lnk := make_shortcut()):
            ok(f"{lnk}")
    print(_c("1;32", "\nSetup finished.") + " Start the simulator with " +
          ("SC1-Sim_Windows.bat or the SC1-Sim shortcut on the Desktop." if os.name == "nt" else "SC1-Sim_Mac.command (Mac) or ./SC1-Sim_Linux.sh (Linux)."))


def desktop_dir() -> Path:
    """The Desktop Explorer shows (also when OneDrive or a policy moved it), from the registry."""
    try:
        import winreg
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER,
                            r"Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders") as k:
            d = Path(os.path.expandvars(winreg.QueryValueEx(k, "Desktop")[0]))
        if d.is_dir():
            return d
    except OSError:
        pass
    return Path.home() / "Desktop"


def make_shortcut(quiet: bool = False) -> str:
    """Windows: SC1-Sim.lnk on the Desktop (the real one, also when OneDrive moves it) ->
    SC1-Sim_Windows.bat in the main folder, with the SC-1 icon. Shortcuts hold absolute paths, so setup
    re-makes it, and run re-points it when the folder has moved. Returns its path, or ''."""
    q = lambda p: str(p).replace("'", "''")
    lnk_path = desktop_dir() / "SC1-Sim.lnk"
    ps = (f"$p='{q(lnk_path)}';"
          "$s=(New-Object -ComObject WScript.Shell).CreateShortcut($p);"
          f"$s.TargetPath='{q(ROOT / 'SC1-Sim_Windows.bat')}';$s.WorkingDirectory='{q(ROOT)}';"
          f"$s.IconLocation='{q(TOOLS / 'sc1sim.ico')},0';$s.Description='SpaceCoffee-1 simulator';$s.Save()")
    r = subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", ps],
                       capture_output=True, text=True)
    if r.returncode != 0 or not lnk_path.exists():
        if not quiet:
            warn("could not create the Desktop shortcut; start with SC1-Sim_Windows.bat in the simulator folder.")
            for line in (r.stderr or r.stdout).strip().splitlines()[:4]:
                print("       " + line, flush=True)
        return ""
    SHORT_MARK.write_text(str(ROOT), "utf-8")
    return str(lnk_path)


def port_free(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        try:
            s.bind(("127.0.0.1", port))
            return True
        except OSError:
            return False


def wait_ready(port: int, proc: subprocess.Popen, timeout: float = 120) -> bool:
    t0 = time.time()
    while time.time() - t0 < timeout:
        if proc.poll() is not None:
            return False
        try:
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/", timeout=1) as r:
                if r.status == 200:
                    return True
        except OSError:
            pass
        time.sleep(0.25)
    return False


def cmd_run(a) -> None:
    print(_c("1", "SpaceCoffee-1 simulator"))
    if not venv_python().exists():
        warn("first start: running setup")
        cmd_setup(argparse.Namespace(no_tiles=False, no_shortcut=False))
        print()
    sync(quiet=True)                     # picks up updated packages after a new version
    # Windows: the Desktop shortcut is checked on every start: made when it is missing, pointed
    # here again when the folder moved
    if os.name == "nt":
        missing = not (desktop_dir() / "SC1-Sim.lnk").exists()
        moved = not SHORT_MARK.exists() or SHORT_MARK.read_text("utf-8") != str(ROOT)
        if missing or moved:
            if (lnk := make_shortcut()):
                ok(f"Desktop shortcut: {lnk}")
    if not (ROOT / "frontend" / "dist" / "index.html").is_file():
        fail("frontend/dist is missing.", "Run build (needs Node.js 18+) first.")
    port = a.port
    if not port_free(port):
        p2 = next((p for p in range(port + 1, port + 50) if port_free(p)), None)
        if p2 is None:
            fail(f"port {port} and the next 49 are in use.")
        warn(f"port {port} is in use (another simulator window?); using {p2}")
        port = p2

    LOGS.mkdir(exist_ok=True)
    for old in sorted(LOGS.glob("run-*.txt"))[:-(KEEP_LOGS - 1) or None]:
        old.unlink(missing_ok=True)
    log_path = LOGS / f"run-{_dt.datetime.now():%Y%m%d-%H%M%S}.txt"
    cmd = [str(venv_python()), "-u", "-m", "spacecoffee_sim", "--port", str(port)]
    if a.paused:
        cmd.append("--paused")
    env = dict(os.environ, PYTHONIOENCODING="utf-8")
    url = f"http://localhost:{port}"
    print(f"  log: {log_path.relative_to(ROOT)}")
    with open(log_path, "w", encoding="utf-8") as log:
        proc = subprocess.Popen(cmd, cwd=ROOT, env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                                text=True, encoding="utf-8", errors="replace", bufsize=1)
        import threading

        def pump():
            for line in proc.stdout:                 # type: ignore[union-attr]
                sys.stdout.write(line)
                log.write(line)
                log.flush()

        th = threading.Thread(target=pump, daemon=True)
        th.start()
        if wait_ready(port, proc):
            print(_c("1;32", f"\nSimulator running at {url}") + "  (Ctrl+C or close this window to stop)\n", flush=True)
            if not a.no_browser and not os.environ.get("SC1_NO_BROWSER"):
                webbrowser.open(url)
        stopped = False
        try:
            proc.wait()
        except KeyboardInterrupt:
            stopped = True
            print("\nStopping ...", flush=True)
            proc.terminate()
            try:
                proc.wait(10)
            except subprocess.TimeoutExpired:
                proc.kill()
        th.join(2)
    if proc.returncode and not stopped:
        fail(f"the simulator stopped with code {proc.returncode}.", f"See {log_path.relative_to(ROOT)} for details.")


def cmd_build(a) -> None:
    fe = ROOT / "frontend"
    npm = shutil.which("npm")
    if not npm:
        fail("Node.js (npm) was not found.", "Install Node.js 18 or newer from https://nodejs.org and run build again.\n"
             "Only needed to rebuild the interface; the prebuilt one in frontend/dist runs without it.")
    lock, mods = fe / "package-lock.json", fe / "node_modules"
    stamp = mods / ".sc1-lock-hash"
    want = hashlib.sha256(lock.read_bytes()).hexdigest() if lock.is_file() else ""
    have = stamp.read_text().strip() if stamp.is_file() else ""
    total = 2
    step(1, total, "Frontend packages (npm) ...")
    if want and want == have:
        ok("up to date")
    else:
        if subprocess.run([npm, "ci" if lock.is_file() else "install"], cwd=fe).returncode != 0:
            fail("npm could not install the frontend packages.", "Check the internet connection and try again.")
        if want:
            stamp.write_text(want)
    step(2, total, "Type check and build (npm run build) ...")
    if subprocess.run([npm, "run", "build"], cwd=fe).returncode != 0:
        fail("the frontend build failed (see the errors above).")
    ok("frontend/dist updated")


def cmd_export(a) -> None:
    r = subprocess.run([sys.executable, str(ROOT / "scripts" / "export_zip.py")] + a.rest, cwd=ROOT)
    if r.returncode != 0:
        fail("export failed.")
    print(_c("1;32", "\nDone.") + " Copy the zip from export/; on the other computer unzip it and start SC1-Sim.")


def cmd_tiles(a) -> None:
    step(1, 1, "Map tiles for the tiled Earth ...")
    get_tiles(force=a.force)


def cmd_clean(a) -> None:
    for d in (".venv", ".tools"):
        p = ROOT / d
        if p.exists():
            shutil.rmtree(p, ignore_errors=True)
            ok(f"removed {d}")
    print("Run tools/setup to install again. (Saves, runs and assets are kept.)")


def main() -> None:
    ap = argparse.ArgumentParser(prog="launcher", description="SpaceCoffee-1 simulator launcher")
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("setup")
    s.add_argument("--no-tiles", action="store_true")
    s.add_argument("--no-shortcut", action="store_true")
    r = sub.add_parser("run")
    r.add_argument("--port", type=int, default=8000)
    r.add_argument("--no-browser", action="store_true")
    r.add_argument("--paused", action="store_true")
    sub.add_parser("build")
    e = sub.add_parser("export")
    e.add_argument("rest", nargs="*")
    t = sub.add_parser("tiles")
    t.add_argument("--force", action="store_true")
    sub.add_parser("clean")
    a = ap.parse_args()
    {"setup": cmd_setup, "run": cmd_run, "build": cmd_build, "export": cmd_export,
     "tiles": cmd_tiles, "clean": cmd_clean}[a.cmd](a)


if __name__ == "__main__":
    main()
