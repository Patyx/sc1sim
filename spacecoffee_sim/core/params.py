"""Parameter registry.

Parameters are defined only in YAML (config/*.yaml) and loaded here. Modules
never hardcode values; they read them by id (``params.get("gs.min_elev")``)
inside ``configure()``.

Value storage is SI (see core/units.py). The YAML gives values, min and max in
the *display* unit and the loader converts.

Types: float, int, bool, enum (value is one of ``options``), str,
vec (list of floats, each converted with the same unit).
"""
from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Callable

from .units import unit_info


@dataclass
class Parameter:
    id: str
    value: Any                      # SI
    type: str = "float"             # float | int | bool | enum | str | vec
    unit: str = "-"                 # SI unit
    display_unit: str = "-"         # unit shown in UI / YAML
    scale: float = 1.0              # display = si * scale + offset
    offset: float = 0.0
    min: float | None = None        # SI
    max: float | None = None        # SI
    description: str = ""
    group: str = "general"
    entity: str = ""
    options: list[str] | None = None
    restart_required: bool = False  # takes effect on mission (re)start only
    assumed: bool = False           # value is an ASSUMED placeholder
    default: Any = None             # SI value as loaded from config
    rev: int = 0                    # registry revision of last change
    label: str = ""                 # optional short natural-language name (UI)

    def to_json(self) -> dict:
        return {
            "id": self.id, "value": self.value, "type": self.type,
            "unit": self.unit, "display_unit": self.display_unit,
            "scale": self.scale, "offset": self.offset,
            "min": self.min, "max": self.max,
            "description": self.description, "group": self.group,
            "entity": self.entity, "options": self.options,
            "restart_required": self.restart_required,
            "assumed": self.assumed, "default": self.default, "rev": self.rev,
            "label": self.label,
        }


class ParamError(ValueError):
    pass


class ParamRegistry:
    def __init__(self) -> None:
        self._p: dict[str, Parameter] = {}
        self.rev = 0
        # listeners: fn(param, old_value) called after every successful set
        self._listeners: list[Callable[[Parameter, Any], None]] = []

    # ---------------------------------------------------------------- define
    def define_from_yaml(self, pid: str, entity: str, spec: Any, group: str) -> Parameter:
        """Create a parameter from a YAML spec.

        Spec forms:  ``{value: 3.0, unit: mm, min: 0, max: 10, desc: ..., group: ...}``
        or a bare scalar (dimensionless, no limits).
        """
        if not isinstance(spec, dict):
            spec = {"value": spec}
        disp = spec.get("unit", "-")
        si_unit, scale, offset = unit_info(disp)
        raw = spec["value"]
        ptype = spec.get("type")
        if ptype is None:
            if isinstance(raw, bool):
                ptype = "bool"
            elif "options" in spec:
                ptype = "enum"
            elif isinstance(raw, list):
                ptype = "vec"
            elif isinstance(raw, int) and not spec.get("float", False) and disp in ("-", "count"):
                ptype = "int"
            elif isinstance(raw, str):
                ptype = "str"
            else:
                ptype = "float"

        def conv(x):
            if x is None:
                return None
            return (float(x) - offset) / scale

        if ptype == "float":
            value = conv(raw)
        elif ptype == "vec":
            value = [conv(x) for x in raw]
        elif ptype == "int":
            value = int(raw)
        else:
            value = raw
        p = Parameter(
            id=pid, value=value, type=ptype, unit=si_unit, display_unit=disp,
            scale=scale, offset=offset,
            min=conv(spec.get("min")) if ptype in ("float", "vec", "int") else None,
            max=conv(spec.get("max")) if ptype in ("float", "vec", "int") else None,
            description=spec.get("desc", ""), group=spec.get("group", group),
            entity=entity, options=spec.get("options"),
            restart_required=bool(spec.get("restart", False)),
            assumed=bool(spec.get("assumed", False)),
            label=str(spec.get("label", "")),
        )
        if p.type == "int" and p.min is not None:
            p.min, p.max = (int(round(p.min)) if p.min is not None else None,
                            int(round(p.max)) if p.max is not None else None)
        p.default = value if not isinstance(value, list) else list(value)
        if pid in self._p:
            raise ParamError(f"duplicate parameter id {pid}")
        self._p[pid] = p
        return p

    # ------------------------------------------------------------------ access
    def get(self, pid: str) -> Any:
        try:
            return self._p[pid].value
        except KeyError:
            raise ParamError(f"unknown parameter '{pid}' (define it in config/*.yaml)") from None

    def __contains__(self, pid: str) -> bool:
        return pid in self._p

    def meta(self, pid: str) -> Parameter:
        return self._p[pid]

    def all(self) -> list[Parameter]:
        return list(self._p.values())

    def changed_since(self, rev: int) -> list[Parameter]:
        return [p for p in self._p.values() if p.rev > rev]

    def add_listener(self, fn: Callable[[Parameter, Any], None]) -> None:
        self._listeners.append(fn)

    # ------------------------------------------------------------------ set
    def validate(self, pid: str, value: Any) -> Any:
        if pid not in self._p:
            raise ParamError(f"unknown parameter '{pid}'")
        p = self._p[pid]
        t = p.type
        try:
            if t == "float":
                v = float(value)
                vals = [v]
            elif t == "int":
                v = int(round(float(value)))
                vals = [v]
            elif t == "bool":
                if isinstance(value, str):
                    v = value.lower() in ("1", "true", "yes", "on")
                else:
                    v = bool(value)
                vals = []
            elif t == "enum":
                v = str(value)
                if p.options and v not in p.options:
                    raise ParamError(f"{pid}: '{v}' not in {p.options}")
                vals = []
            elif t == "vec":
                v = [float(x) for x in value]
                if len(v) != len(p.value):
                    raise ParamError(f"{pid}: expected {len(p.value)} elements")
                vals = v
            else:
                v = str(value)
                vals = []
        except (TypeError, ValueError) as e:
            if isinstance(e, ParamError):
                raise
            raise ParamError(f"{pid}: bad value {value!r} for type {t}") from None
        for x in vals:
            if x != x:
                raise ParamError(f"{pid}: NaN")
            d = lambda y: f"{y * p.scale + p.offset:.6g} {p.display_unit}"  # noqa: E731
            if p.min is not None and x < p.min - 1e-12 * max(1.0, abs(p.min)):
                raise ParamError(f"{pid}: {d(x)} below min {d(p.min)}")
            if p.max is not None and x > p.max + 1e-12 * max(1.0, abs(p.max)):
                raise ParamError(f"{pid}: {d(x)} above max {d(p.max)}")
        return v

    def set(self, pid: str, value: Any, *, notify: bool = True) -> Parameter:
        v = self.validate(pid, value)
        p = self._p[pid]
        old = p.value
        p.value = v
        self.rev += 1
        p.rev = self.rev
        if notify:
            for fn in self._listeners:
                fn(p, old)
        return p

    def reset_to_defaults(self) -> None:
        for p in self._p.values():
            if p.value != p.default:
                p.value = p.default if not isinstance(p.default, list) else list(p.default)
                self.rev += 1
                p.rev = self.rev
