"""Phase 7: save / load the complete simulation state (sessions).

The whole object graph of a ``Simulation`` (clock, parameters, telemetry,
events, ephemeris, every module with its state and RNG) is pickled. A few
"anchor" objects are kept by identity so code holding references to them
(the runner holds ``sim`` and ``sim.clock``; routes hold ``sim``) keeps
working: on load, their ``__dict__`` is replaced in place. Locks are recreated.

File: gzip(pickle({"version", "anchors": {name: __dict__}})).
Saves are tied to the code version that wrote them (module classes are
pickled by reference).
"""
from __future__ import annotations

import gzip
import io
import pickle
import threading

FORMAT = 1
_LOCK_T = type(threading.Lock())


def _anchors(sim) -> dict:
    return {"sim": sim, "clock": sim.clock, "params": sim.params, "tm": sim.tm,
            "events": sim.events, "ephemeris": sim.ephemeris, "ctx": sim.ctx}


def schema_key(sim) -> str:
    """Phase 15: fingerprint of the telemetry layout, parameter ids and module set; a save
    only loads into the same layout (older saves are refused with a clear message)."""
    import hashlib
    parts = [f"{c.id}:{c.offset}" for c in sim.tm.channels()] + sorted(p.id for p in sim.params.all()) \
        + [f"{m.name}:{type(m).__qualname__}" for m in sim.modules]
    return hashlib.sha1("|".join(parts).encode()).hexdigest()[:16]


def dumps(sim) -> bytes:
    anchors = _anchors(sim)
    ids = {id(o): k for k, o in anchors.items()}

    class _P(pickle.Pickler):
        def persistent_id(self, o):
            if isinstance(o, _LOCK_T):
                return "lock:"
            k = ids.get(id(o))
            return f"anchor:{k}" if k else None

    buf = io.BytesIO()
    _P(buf, protocol=pickle.HIGHEST_PROTOCOL).dump(
        {"version": FORMAT, "schema": schema_key(sim), "anchors": {k: dict(o.__dict__) for k, o in anchors.items()}})
    return gzip.compress(buf.getvalue(), compresslevel=1)


def loads(sim, data: bytes) -> None:
    """Replace the state of ``sim`` (in place) with the saved state."""
    anchors = _anchors(sim)

    class _U(pickle.Unpickler):
        def persistent_load(self, pid):
            if pid == "lock:":
                return threading.Lock()
            if pid.startswith("anchor:"):
                return anchors[pid[7:]]
            raise pickle.UnpicklingError(pid)

    doc = _U(io.BytesIO(gzip.decompress(data))).load()
    if doc.get("version") != FORMAT:
        raise ValueError(f"save format {doc.get('version')} not supported")
    if doc.get("schema") != schema_key(sim):
        raise ValueError("this save was written by another version of the simulator (different telemetry / "
                         "parameters); start a new mission instead")
    for k, d in doc["anchors"].items():
        o = anchors[k]
        o.__dict__.clear()
        o.__dict__.update(d)
