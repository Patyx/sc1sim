"""Display-unit <-> SI conversion table.

Every parameter and telemetry channel stores its value in SI. A *display unit*
is attached for humans (YAML files, UI). Conversion is affine:

    display = si * scale + offset        si = (display - offset) / scale

Unknown units are treated as already-SI (scale 1, offset 0).
"""
from __future__ import annotations

import math

# display unit -> (si unit, scale, offset)
_TABLE: dict[str, tuple[str, float, float]] = {
    "m": ("m", 1.0, 0.0),
    "mm": ("m", 1e3, 0.0),
    "um": ("m", 1e6, 0.0),
    "km": ("m", 1e-3, 0.0),
    "m^2": ("m^2", 1.0, 0.0),
    "mm^2": ("m^2", 1e6, 0.0),
    "cm^2": ("m^2", 1e4, 0.0),
    "kg": ("kg", 1.0, 0.0),
    "g": ("kg", 1e3, 0.0),
    "W": ("W", 1.0, 0.0),
    "mW": ("W", 1e3, 0.0),
    "rad": ("rad", 1.0, 0.0),
    "deg": ("rad", 180.0 / math.pi, 0.0),
    "rad/s": ("rad/s", 1.0, 0.0),
    "deg/s": ("rad/s", 180.0 / math.pi, 0.0),
    "K": ("K", 1.0, 0.0),
    "degC": ("K", 1.0, -273.15),
    "s": ("s", 1.0, 0.0),
    "ms": ("s", 1e3, 0.0),
    "min": ("s", 1.0 / 60.0, 0.0),
    "h": ("s", 1.0 / 3600.0, 0.0),
    "J": ("J", 1.0, 0.0),
    "mJ": ("J", 1e3, 0.0),
    "Wh": ("J", 1.0 / 3600.0, 0.0),
    "mWh": ("J", 1.0 / 3.6, 0.0),
    "mAh": ("C", 1.0 / 3.6, 0.0),
    "N*s": ("N*s", 1.0, 0.0),
    "uN*s": ("N*s", 1e6, 0.0),
    "uT": ("T", 1e6, 0.0),
    "uT/K": ("T/K", 1e6, 0.0),
    "K/s": ("K/s", 1.0, 0.0),
    "mOhm": ("Ohm", 1e3, 0.0),
    "deg/s/K": ("rad/s/K", 180.0 / math.pi, 0.0),
    "nT": ("T", 1e9, 0.0),
    "uN*m": ("N*m", 1e6, 0.0),
    "Hz": ("Hz", 1.0, 0.0),
    "kHz": ("Hz", 1e-3, 0.0),
    "MHz": ("Hz", 1e-6, 0.0),
    "m/s": ("m/s", 1.0, 0.0),
    "km/s": ("m/s", 1e-3, 0.0),
    "%": ("-", 100.0, 0.0),  # stored as fraction 0..1
}


def unit_info(display_unit: str) -> tuple[str, float, float]:
    """Return (si_unit, scale, offset) for a display unit."""
    return _TABLE.get(display_unit, (display_unit, 1.0, 0.0))


def to_si(value: float, display_unit: str) -> float:
    _, s, o = unit_info(display_unit)
    return (value - o) / s


def to_display(value: float, display_unit: str) -> float:
    _, s, o = unit_info(display_unit)
    return value * s + o
