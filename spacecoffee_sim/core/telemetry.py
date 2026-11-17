"""Telemetry registry: named channels backed by ONE flat float64 array.

* Each channel has a fixed offset and size (size>1 for vectors/quaternions).
* Modules call ``tm.add(...)`` in ``declare()`` and keep the returned integer
  offset; in ``step()`` they write ``tm.v[off] = x`` (or ``tm.v[off:off+3] = ...``).
* Modules read other modules' outputs the same way (``tm.offset("orbit.r_eci")``).
  The flat array is the inter-module bus; this keeps the hot loop free of dict
  lookups and makes it Numba-friendly later.
* Values are SI; ``display_unit``/``scale``/``offset`` are for the UI.
* ``truth_only`` marks channels the ground would not know (cosmetic for now).
"""
from __future__ import annotations

from dataclasses import dataclass

import numpy as np

from .units import unit_info


@dataclass
class Channel:
    id: str
    offset: int
    size: int
    unit: str
    display_unit: str
    scale: float
    disp_offset: float
    description: str
    group: str
    entity: str
    truth_only: bool
    labels: list[str] | None = None   # component labels for vectors
    kind: str = "float"               # float | bool | enum
    enum: list[str] | None = None     # labels when kind == enum (value is index)

    def to_json(self) -> dict:
        return {
            "id": self.id, "offset": self.offset, "size": self.size,
            "unit": self.unit, "display_unit": self.display_unit,
            "scale": self.scale, "disp_offset": self.disp_offset,
            "description": self.description, "group": self.group,
            "entity": self.entity, "truth_only": self.truth_only,
            "labels": self.labels, "kind": self.kind, "enum": self.enum,
        }


class TelemetryRegistry:
    def __init__(self, capacity: int = 1024) -> None:
        self.v = np.zeros(capacity, dtype=np.float64)
        self._ch: dict[str, Channel] = {}
        self._next = 0
        self.frozen = False

    def add(self, cid: str, *, unit: str = "-", desc: str = "", group: str = "",
            entity: str = "", size: int = 1, truth_only: bool = True,
            labels: list[str] | None = None, kind: str = "float",
            enum: list[str] | None = None, init: float = 0.0) -> int:
        """Register a channel. ``unit`` is the DISPLAY unit; storage is SI."""
        if self.frozen:
            raise RuntimeError("telemetry registry is frozen (declare channels in declare())")
        if cid in self._ch:
            raise ValueError(f"duplicate channel {cid}")
        if self._next + size > self.v.size:
            self.v = np.concatenate([self.v, np.zeros(max(size, self.v.size))])
        si, scale, off = unit_info(unit)
        ch = Channel(cid, self._next, size, si, unit, scale, off, desc, group,
                     entity, truth_only, labels, kind, enum)
        self._ch[cid] = ch
        self.v[self._next:self._next + size] = init
        self._next += size
        return ch.offset

    def offset(self, cid: str) -> int:
        try:
            return self._ch[cid].offset
        except KeyError:
            raise KeyError(f"unknown telemetry channel '{cid}'") from None

    def get(self, cid: str):
        ch = self._ch[cid]
        if ch.size == 1:
            return float(self.v[ch.offset])
        return self.v[ch.offset:ch.offset + ch.size].copy()

    def channels(self) -> list[Channel]:
        return list(self._ch.values())

    @property
    def length(self) -> int:
        return self._next

    def snapshot(self) -> list[float | None]:
        a = self.v[: self._next]
        out = a.tolist()
        if not np.isfinite(a).all():   # JSON has no NaN/inf
            out = [x if np.isfinite(x) else None for x in out]
        return out
