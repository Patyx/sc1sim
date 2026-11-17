"""Phase 7: calibration data store. CSV files under ``calibration/`` (gitignored).
First column: time, either seconds (taken as MET) or ISO-8601 UTC; other columns
named freely (numeric; empty / non-numeric cells -> null). No fitting."""
from __future__ import annotations

import csv
import io
import json
import math
import re
import time
import uuid

from ..core.clock import iso_to_j2000s
from ..core.config import PACKAGE_ROOT

CAL_DIR = PACKAGE_ROOT / "calibration"
MAX_BYTES = 20_000_000


def _num(s):
    try:
        x = float(s)
        return x if math.isfinite(x) else None
    except (TypeError, ValueError):
        return None


def parse_csv(text: str) -> dict:
    rows = [r for r in csv.reader(io.StringIO(text)) if r and any(c.strip() for c in r)]
    if len(rows) < 2:
        raise ValueError("CSV needs a header row and at least one data row")
    head = [h.strip() or f"col{k}" for k, h in enumerate(rows[0])]
    if len(head) < 2:
        raise ValueError("CSV needs a time column and at least one data column")
    t0 = rows[1][0].strip()
    kind = "met" if _num(t0) is not None else "utc"
    ts, cols = [], {h: [] for h in head[1:]}
    for r in rows[1:]:
        c0 = r[0].strip()
        if kind == "met":
            t = _num(c0)
        else:
            try:
                t = iso_to_j2000s(c0)
            except Exception:  # noqa: BLE001
                t = None
        if t is None:
            raise ValueError(f"bad time value {c0!r}")
        ts.append(t)
        for k, h in enumerate(head[1:], start=1):
            cols[h].append(_num(r[k]) if k < len(r) else None)
    return {"time_kind": kind, "time_column": head[0], "t": ts, "columns": cols}


def store(name: str, text: str) -> dict:
    if len(text.encode()) > MAX_BYTES:
        raise ValueError(f"CSV larger than {MAX_BYTES} bytes")
    parsed = parse_csv(text)
    CAL_DIR.mkdir(parents=True, exist_ok=True)
    slug = re.sub(r"[^A-Za-z0-9_-]+", "-", name or "dataset").strip("-")[:40] or "dataset"
    cid = f"{slug}-{uuid.uuid4().hex[:6]}"
    (CAL_DIR / f"{cid}.csv").write_text(text, encoding="utf-8")
    meta = {"id": cid, "name": name or slug, "uploaded": time.strftime("%Y-%m-%dT%H:%M:%S"),
            "time_kind": parsed["time_kind"], "columns": list(parsed["columns"]), "rows": len(parsed["t"])}
    (CAL_DIR / f"{cid}.json").write_text(json.dumps(meta), encoding="utf-8")
    return meta


def _check(cid: str):
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", cid or ""):
        raise KeyError(f"no dataset {cid}")
    f = CAL_DIR / f"{cid}.csv"
    if not f.exists():
        raise KeyError(f"no dataset {cid}")
    return f


def list_all() -> list[dict]:
    if not CAL_DIR.exists():
        return []
    out = []
    for f in sorted(CAL_DIR.glob("*.json")):
        try:
            out.append(json.loads(f.read_text(encoding="utf-8")))
        except (OSError, ValueError):
            pass
    return out


def get(cid: str, epoch_j2000: float) -> dict:
    f = _check(cid)
    meta = json.loads(f.with_suffix(".json").read_text(encoding="utf-8"))
    p = parse_csv(f.read_text(encoding="utf-8"))
    t_met = p["t"] if p["time_kind"] == "met" else [t - epoch_j2000 for t in p["t"]]
    return {**meta, "time_column": p["time_column"], "t_met": t_met,
            "t_j2000": [t + epoch_j2000 for t in t_met], "series": p["columns"]}


def delete(cid: str) -> dict:
    f = _check(cid)
    f.unlink()
    f.with_suffix(".json").unlink(missing_ok=True)
    return {"deleted": cid}
