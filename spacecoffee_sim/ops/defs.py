"""Mode list, command set and the mode-table parser (no simulation state here)."""
from __future__ import annotations

import json
from dataclasses import dataclass, field
from typing import Any

# Mode ids (order = enum index of the ``ops.mode`` channel) and display names.
MODES = [
    ("predeploy", "Pre-deploy wait"),
    ("deploy", "Deploy"),
    ("detumble", "Detumble"),
    ("safe", "Safe"),
    ("nominal", "Nominal"),
    ("comms", "Comms pass"),
    ("imaging", "Imaging"),
    ("thrusting", "Thrusting"),
]
MODE_IDS = [m[0] for m in MODES]
MODE_NAME = dict(MODES)

STATES = ("pending_uplink", "uplinked", "executed", "failed", "cancelled")
VIAS = ("uplink", "direct")


def _arg(name, type_, unit=None, options=None, default=None):
    return {"name": name, "type": type_, "unit": unit, "options": options, "default": default}


def command_defs(params) -> list[dict]:
    """Command list for GET /api/ops. Enum options come from the live config."""
    return [
        {"id": "set_mode", "name": "Set mode", "args": [_arg("mode", "enum", options=MODE_IDS)]},
        {"id": "set_param", "name": "Set parameter",
         "args": [_arg("id", "str"), _arg("value", "any", unit="SI")]},
        {"id": "take_image", "name": "Take image",
         "args": [_arg("kind", "enum", options=["small", "large"], default="small"),
                  _arg("frame", "frame", default="")]},
        {"id": "fire_thruster", "name": "Fire thruster", "args": [_arg("pulses", "int", default=10)]},
        {"id": "add_log", "name": "Add log item", "args": [_arg("text", "str", default="")]},
        {"id": "radio_mode", "name": "Set radio mode",
         "args": [_arg("mode", "enum", options=params.meta("radio.mode").options)]},
        {"id": "tx_power", "name": "Set TX power",
         "args": [_arg("power", "float", unit="dBm")]},
        {"id": "sf_select", "name": "Set SF selection",
         "args": [_arg("sf_mode", "enum", options=params.meta("radio.sf_mode").options)]},
    ] + _fault_defs(params)


SIM_COMMANDS = ("inject_fault", "clear_fault")    # phase 11: always delivered directly


def _fault_defs(params) -> list[dict]:
    """Phase 11 C: inject / clear fault (sim-side). Fault list = parameters of the
    ``faults`` entity outside the settings group (modules/faults.py)."""
    keys = [p.id.split(".", 1)[1] for p in params.all() if p.entity == "faults" and p.group != "fault settings"]
    if not keys:
        return []
    return [
        {"id": "inject_fault", "name": "Inject fault (sim)",
         "args": [_arg("fault", "enum", options=keys), _arg("value", "any", default=""),
                  _arg("duration", "float", unit="s", default=0.0)]},
        {"id": "clear_fault", "name": "Clear fault (sim)", "args": [_arg("fault", "enum", options=["all"] + keys)]},
    ]


def validate_args(defs: list[dict], command: str, args: dict) -> dict:
    """Check and coerce command args; raises ValueError (HTTP 400)."""
    d = next((c for c in defs if c["id"] == command), None)
    if d is None:
        raise ValueError(f"unknown command {command!r}; known: {[c['id'] for c in defs]}")
    if not isinstance(args, dict):
        raise ValueError("args must be an object")
    out: dict[str, Any] = {}
    for a in d["args"]:
        n, t = a["name"], a["type"]
        if n not in args or args[n] is None:
            if a["default"] is None:
                raise ValueError(f"{command}: missing arg {n!r}")
            out[n] = a["default"]
            continue
        x = args[n]
        try:
            if t == "int":
                x = int(round(float(x)))
            elif t == "float":
                x = float(x)
            elif t == "str":
                x = str(x)
            elif t == "enum":
                x = str(x)
                if x not in (a["options"] or []):
                    raise ValueError(f"{command}: {n}={x!r} not in {a['options']}")
        except (TypeError, ValueError) as e:
            raise ValueError(str(e) if "not in" in str(e) else f"{command}: bad {t} for {n}: {x!r}") from None
        out[n] = x
    if command == "fire_thruster" and out["pulses"] < 1:
        raise ValueError("fire_thruster: pulses must be >= 1")
    return out


@dataclass
class Command:
    id: int
    command: str
    args: dict
    exec_met: float | None
    via: str
    state: str
    created_met: float
    uplinked_met: float | None = None
    done_met: float | None = None
    error: str | None = None
    result: Any = None

    def to_json(self) -> dict:
        return {"id": self.id, "command": self.command, "args": self.args,
                "exec_met": self.exec_met, "state": self.state, "via": self.via,
                "created_met": self.created_met, "uplinked_met": self.uplinked_met,
                "done_met": self.done_met, "error": self.error, "result": self.result}


@dataclass
class ModeTable:
    """Parsed ``ops.mode_<id>`` string: ``param=value; param=value``.
    Values are in the parameter's DISPLAY unit; converted to SI here."""
    entries: list[tuple[str, Any]] = field(default_factory=list)
    errors: list[str] = field(default_factory=list)


def parse_mode_table(text: str, params) -> ModeTable:
    mt = ModeTable()
    for raw in str(text).replace("\n", ";").split(";"):
        item = raw.strip()
        if not item:
            continue
        if "=" not in item:
            mt.errors.append(f"'{item}': expected param=value")
            continue
        pid, val = (s.strip() for s in item.split("=", 1))
        if pid not in params:
            mt.errors.append(f"'{pid}': unknown parameter")
            continue
        p = params.meta(pid)
        try:
            if p.type in ("float", "int"):
                x = (float(val) - p.offset) / p.scale
                v = int(round(x)) if p.type == "int" else x
            elif p.type == "vec":
                v = [(float(s) - p.offset) / p.scale for s in json.loads(val)]
            else:
                v = val
            v = params.validate(pid, v)
        except Exception as e:  # noqa: BLE001 - report and skip the entry
            mt.errors.append(f"'{item}': {e}")
            continue
        mt.entries.append((pid, v))
    return mt
