"""Event log: append-only ring of timestamped events with a sequence number."""
from __future__ import annotations

import threading
from collections import deque
from dataclasses import dataclass, field
from typing import Any

# Event kinds used so far. Later phases may add more (keep them lowercase).
KINDS = ("mission", "control", "param", "eclipse", "pass", "module", "info", "warn")


@dataclass
class Event:
    seq: int
    t: float          # sim time, seconds since J2000 (UTC scale)
    met: float        # mission elapsed time, s
    kind: str
    source: str       # module name / "api" / "sim"
    msg: str
    data: dict = field(default_factory=dict)
    level: str = "info"  # info | warn | error

    def to_json(self) -> dict:
        return {"seq": self.seq, "t": self.t, "met": self.met, "kind": self.kind,
                "source": self.source, "msg": self.msg, "data": self.data,
                "level": self.level}


class EventLog:
    def __init__(self, clock, maxlen: int = 5000) -> None:
        self._clock = clock
        self._buf: deque[Event] = deque(maxlen=maxlen)
        self.seq = 0
        self._lock = threading.Lock()   # read from the server thread

    def log(self, kind: str, msg: str, *, source: str = "sim", level: str = "info",
            data: dict[str, Any] | None = None) -> Event:
        with self._lock:
            self.seq += 1
            ev = Event(self.seq, self._clock.t, self._clock.met, kind, source, msg,
                       data or {}, level)
            self._buf.append(ev)
        return ev

    def since(self, seq: int, limit: int = 500) -> list[Event]:
        with self._lock:
            out = [e for e in self._buf if e.seq > seq]
        return out[-limit:]

    def clear(self) -> None:
        with self._lock:
            self._buf.clear()
