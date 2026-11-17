"""Simulation clock.

Time is an integer tick counter ``n``; nothing accumulates floating-point
error. Times are seconds since J2000 (2000-01-01T12:00:00 UTC), treating UTC
as uniform (no leap seconds, UT1 = UTC, TT = UTC; see CONTRACTS.md).

* ``t``   = epoch + n * dt           (absolute sim time, s since J2000)
* ``met`` = n * dt                   (mission elapsed time; 0 = ejection)
"""
from __future__ import annotations

from datetime import datetime, timedelta, timezone

J2000 = datetime(2000, 1, 1, 12, 0, 0, tzinfo=timezone.utc)


def iso_to_j2000s(iso: str) -> float:
    s = iso.strip().replace("Z", "+00:00")
    dt = datetime.fromisoformat(s)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return (dt - J2000).total_seconds()


def j2000s_to_iso(t: float) -> str:
    dt = J2000 + timedelta(seconds=float(t))
    return dt.strftime("%Y-%m-%dT%H:%M:%S.") + f"{dt.microsecond // 1000:03d}Z"


class SimClock:
    def __init__(self, epoch_j2000s: float = 0.0, dt: float = 0.1) -> None:
        self.epoch = float(epoch_j2000s)
        self.dt = float(dt)
        self.n = 0
        self.paused = True
        self.warp = 1.0

    @property
    def met(self) -> float:
        return self.n * self.dt

    @property
    def t(self) -> float:
        return self.epoch + self.n * self.dt

    def reset(self, epoch_j2000s: float, dt: float) -> None:
        self.epoch = float(epoch_j2000s)
        self.dt = float(dt)
        self.n = 0
