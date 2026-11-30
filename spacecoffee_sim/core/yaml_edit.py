"""Phase 13: write parameter defaults back into config/satellite.yaml / mission.yaml in place.

Relies on the documented layout (see the header of satellite.yaml): entity keys at
2-space indent under ``entities:``, one line per parameter at 6-space indent, written as
a flow map ``key: {value: ..., unit: ..., ...}``. Only the ``value:`` token of that line
is replaced, so comments (``# ASSUMED``), key order and everything else stay as they are.
Values are written in the display unit. After editing, the file is parsed again and every
new value checked before the file is replaced; on any mismatch nothing is written.
"""
from __future__ import annotations

import json
import math
import re
from pathlib import Path
from typing import Any

import yaml

FILES = ("satellite.yaml", "mission.yaml")
_YAML_WORDS = {"y", "n", "yes", "no", "on", "off", "true", "false", "null", "none", "~"}


def _fmt_num(x: float, is_int: bool) -> str:
    if is_int:
        return str(int(round(x)))
    s = f"{x:.10g}"
    if "e" in s or "E" in s:
        return s
    return s


def _fmt_str(v: str) -> str:
    if re.fullmatch(r"[A-Za-z_][A-Za-z0-9_.+\-]*", v) and v.lower() not in _YAML_WORDS:
        return v
    return json.dumps(v)


def display_value(p) -> Any:
    """The parameter's current value in its display unit (as written in the YAML)."""
    if p.type == "float":
        return p.value * p.scale + p.offset
    if p.type == "vec":
        return [x * p.scale + p.offset for x in p.value]
    return p.value


def format_value(p) -> str:
    d = display_value(p)
    if p.type == "bool":
        return "true" if d else "false"
    if p.type == "int":
        return str(int(d))
    if p.type == "float":
        return _fmt_num(d, False)
    if p.type == "vec":
        return "[" + ", ".join(_fmt_num(x, False) for x in d) + "]"
    return _fmt_str(str(d))


def _value_span(line: str) -> tuple[int, int]:
    """Start / end index of the value token after ``value:`` in a one-line flow map."""
    m = re.search(r"[{,]\s*value:\s*", line)
    if not m:
        raise ValueError("no 'value:' on the line")
    i = m.end()
    c = line[i]
    if c == "[":
        depth, j = 0, i
        while j < len(line):
            if line[j] == "[":
                depth += 1
            elif line[j] == "]":
                depth -= 1
                if depth == 0:
                    return i, j + 1
            j += 1
        raise ValueError("unclosed list")
    if c in "\"'":
        j = i + 1
        while j < len(line):
            if line[j] == "\\" and c == '"':
                j += 2
                continue
            if line[j] == c:
                return i, j + 1
            j += 1
        raise ValueError("unclosed string")
    j = i
    while j < len(line) and line[j] not in ",}":
        j += 1
    k = j
    while k > i and line[k - 1] == " ":
        k -= 1
    return i, k


def _find_line(lines: list[str], eid: str, key: str) -> int | None:
    ent = None
    for n, line in enumerate(lines):
        st = line.lstrip(" ")
        if not st or st.startswith("#"):
            continue
        ind = len(line) - len(st)
        k = st.split(":", 1)[0].strip().strip('"')
        if ind == 2:
            ent = k
        elif ind == 6 and ent == eid and k == key:
            return n
    return None


def _same(a: Any, b: Any) -> bool:
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(_same(x, y) for x, y in zip(a, b))
    if isinstance(a, bool) or isinstance(b, bool):
        return a == b
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        return math.isclose(float(a), float(b), rel_tol=1e-9, abs_tol=1e-12)
    return a == b


def save_defaults(config_dir: Path, params: list) -> dict:
    """Write the current values of ``params`` as their YAML defaults. Returns
    {"saved": [ids], "files": [names]}; raises ValueError (nothing written) on failure."""
    todo: dict[str, list] = {}
    texts: dict[str, list[str]] = {f: (config_dir / f).read_text(encoding="utf-8").split("\n") for f in FILES}
    for p in params:
        eid, key = p.id.rsplit(".", 1)
        for f in FILES:
            n = _find_line(texts[f], eid, key)
            if n is not None:
                todo.setdefault(f, []).append((n, p))
                break
        else:
            raise ValueError(f"{p.id}: line not found in {', '.join(FILES)}")
    for f, items in todo.items():
        lines = texts[f]
        for n, p in items:
            line = lines[n]
            end = line.rfind("}")
            if end < 0 or "{" not in line:
                raise ValueError(f"{p.id}: not a one-line parameter in {f}")
            body, rest = line[:end + 1], line[end + 1:]
            i, j = _value_span(body)
            lines[n] = body[:i] + format_value(p) + body[j:] + rest
        new = "\n".join(lines)
        doc = yaml.safe_load(new)
        for _, p in items:
            eid, key = p.id.rsplit(".", 1)
            spec = doc["entities"][eid]["params"][key]
            got = spec["value"] if isinstance(spec, dict) else spec
            if not _same(got, display_value(p)):
                raise ValueError(f"{p.id}: check after editing failed ({got!r} != {display_value(p)!r}); nothing written")
        texts[f] = lines
    for f in todo:
        (config_dir / f).write_text("\n".join(texts[f]), encoding="utf-8")
    return {"saved": [p.id for items in todo.values() for _, p in items], "files": list(todo)}
