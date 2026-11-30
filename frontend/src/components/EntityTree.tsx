import { useState } from "react";
import { selectAndShow, store, useVersion } from "../lib/store";
import type { Entity } from "../lib/types";

const GLYPH: Record<string, string> = {
  spacecraft: "◇", group: "▤", face: "▭", wing: "◿", antenna: "⌇", subsystem: "▣", mppt: "⊡",
  groundstation: "⊥", orbit: "◯", environment: "☼", mission: "◷",
};

export default function EntityTree() {
  useVersion();
  const ents = [...store.entities.values()];
  const kids = new Map<string | null, Entity[]>();
  for (const e of ents) {
    const k = e.parent ?? null;
    if (!kids.has(k)) kids.set(k, []);
    kids.get(k)!.push(e);
  }
  return (
    <div className="tree">
      <div className="panel-title">ENTITIES</div>
      {(kids.get(null) ?? []).map((e) => (
        <Node key={e.id} e={e} kids={kids} depth={0} />
      ))}
    </div>
  );
}

function Node({ e, kids, depth }: { e: Entity; kids: Map<string | null, Entity[]>; depth: number }) {
  const [open, setOpen] = useState(depth < 2);
  const children = kids.get(e.id) ?? [];
  const sel = store.selected === e.id;
  const hov = store.hovered === e.id;
  return (
    <div>
      <div className={"tree-row" + (sel ? " sel" : "") + (hov ? " hov" : "")} style={{ paddingLeft: 6 + depth * 12 }}
        onClick={() => selectAndShow(e.id)}>
        <span className="twisty" onClick={(ev) => { ev.stopPropagation(); setOpen(!open); }}>
          {children.length ? (open ? "▾" : "▸") : ""}
        </span>
        <span className="glyph">{GLYPH[e.kind] ?? "·"}</span>
        <span className="tree-name">{e.name}</span>
        <span className="tree-id">{e.id}</span>
      </div>
      {open && children.map((c) => <Node key={c.id} e={c} kids={kids} depth={depth + 1} />)}
    </div>
  );
}
