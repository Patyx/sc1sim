"""YAML config loading: entities + parameters + settings.

Files (in ``config/``):
* satellite.yaml   spacecraft entities and their parameters
* mission.yaml     mission, orbit, environment, ground-station entities; ``sim``
                   and ``server`` settings
* model_map.yaml   OBJ body name -> entity id (used by the frontend only)
* inspector.yaml   Inspector sections, colours and order per entity (phase 11; frontend only)

Entity block::

    face.zm:
      name: "Z- back"
      kind: face
      parent: faces
      group: solar             # default group for this entity's params
      params:
        cell_area: {value: 1408, unit: mm^2, min: 0, max: 3025, desc: "..."}

Parameter ids are ``<entity id>.<key>`` (``face.zm.cell_area``).
"""
from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Any

import yaml

from .params import ParamRegistry

PACKAGE_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_CONFIG_DIR = PACKAGE_ROOT / "config"


@dataclass
class Entity:
    id: str
    name: str
    kind: str
    parent: str | None
    description: str = ""

    def to_json(self) -> dict:
        return {"id": self.id, "name": self.name, "kind": self.kind,
                "parent": self.parent, "description": self.description}


@dataclass
class LoadedConfig:
    entities: list[Entity]
    params: ParamRegistry
    sim: dict[str, Any]
    server: dict[str, Any]
    model_map: dict[str, Any]
    config_dir: Path
    inspector: dict[str, Any] | None = None    # phase 11: config/inspector.yaml (frontend layout)


def _read(path: Path) -> dict:
    if not path.exists():
        return {}
    with path.open("r", encoding="utf-8") as f:
        return yaml.safe_load(f) or {}


def _assumed_ids(path: Path) -> set[str]:
    """Param ids whose YAML line carries a ``# ASSUMED`` comment.

    Relies on the documented layout: entity keys at 2-space indent under
    ``entities:``, one-line parameter specs at 6-space indent under ``params:``.
    """
    out: set[str] = set()
    if not path.exists():
        return out
    ent = None
    for line in path.read_text(encoding="utf-8").splitlines():
        stripped = line.lstrip(" ")
        if not stripped or stripped.startswith("#"):
            continue
        indent = len(line) - len(stripped)
        key = stripped.split(":", 1)[0].strip().strip('"')
        if indent == 2:
            ent = key
        elif indent == 6 and ent and "# ASSUMED" in line:
            out.add(f"{ent}.{key}")
    return out


def load_config(config_dir: str | Path | None = None) -> LoadedConfig:
    cdir = Path(config_dir) if config_dir else DEFAULT_CONFIG_DIR
    params = ParamRegistry()
    entities: list[Entity] = []
    seen: set[str] = set()
    sim: dict[str, Any] = {}
    server: dict[str, Any] = {}
    for fname in ("satellite.yaml", "mission.yaml"):
        doc = _read(cdir / fname)
        assumed = _assumed_ids(cdir / fname)
        sim.update(doc.get("sim", {}) or {})
        server.update(doc.get("server", {}) or {})
        for eid, spec in (doc.get("entities") or {}).items():
            spec = spec or {}
            if eid in seen:
                raise ValueError(f"duplicate entity {eid} in {fname}")
            seen.add(eid)
            entities.append(Entity(eid, spec.get("name", eid), spec.get("kind", "item"),
                                   spec.get("parent"), spec.get("desc", "")))
            group = spec.get("group", spec.get("kind", "general"))
            for key, pspec in (spec.get("params") or {}).items():
                p = params.define_from_yaml(f"{eid}.{key}", eid, pspec, group)
                if p.id in assumed:
                    p.assumed = True
    for e in entities:
        if e.parent and e.parent not in seen:
            raise ValueError(f"entity {e.id}: unknown parent {e.parent}")
    model_map = _read(cdir / "model_map.yaml")
    inspector = _read(cdir / "inspector.yaml")          # phase 11
    return LoadedConfig(entities, params, sim, server, model_map, cdir, inspector)
