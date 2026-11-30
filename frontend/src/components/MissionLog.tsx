// Phase 13: two logs.
//  SAT LOG: what happens to and on board the satellite (modes, commands uplinked / executed,
//    images, downlink, deployments, power, heaters, ADCS, alarms, passes, eclipses, fault effects).
//  SIM LOG: the simulator side (mission start / saves, warp / pause / skip, parameter edits and
//    defaults, fault injection, commands queued from the ground UI, server warnings).
import { useState } from "react";
import { store, useVersion } from "../lib/store";
import { fmtMet, fmtUtc } from "../lib/format";
import type { SimEvent } from "../lib/types";

const SAT_KINDS = new Set(["ops", "comms", "alarm", "eps", "thermal", "adcs", "pass", "eclipse"]);
/** Phase 13: true for satellite events (SAT LOG), false for the simulator side (SIM LOG). */
export const isSatEvent = (e: SimEvent) => SAT_KINDS.has(e.kind) && e.source !== "api";
const ICON: Record<string, string> = {
  mission: "◆", ops: "▶", comms: "⇅", fault: "✖", alarm: "⚠", eps: "⚡", thermal: "≋", adcs: "↻", pass: "⌖", warn: "!", module: "·", info: "·",
  eclipse: "◐", control: "⏯", param: "✎",
};
const CATS: [string, (e: SimEvent) => boolean][] = [
  ["all", () => true],
  ["warnings", (e) => e.level === "warn" || e.level === "error" || e.kind === "alarm"],
  ["modes", (e) => (e.kind === "ops" && /Mode|Deploy/i.test(e.msg)) || e.kind === "adcs"],
  ["data", (e) => e.kind === "comms" || (e.kind === "ops" && /Image|Log/.test(e.msg))],
  ["power", (e) => e.kind === "eps" || (e.kind === "alarm" && e.msg.startsWith("eps")) || e.kind === "thermal" && /heater/i.test(e.msg)],
  ["thermal", (e) => e.kind === "thermal" || (e.kind === "alarm" && e.msg.startsWith("thermal"))],
  ["commands", (e) => e.kind === "ops" && /Command/.test(e.msg)],
  ["passes", (e) => e.kind === "pass"],
  ["eclipse", (e) => e.kind === "eclipse"],
];
const SIM_CATS: [string, (e: SimEvent) => boolean][] = [
  ["all", () => true],
  ["mission", (e) => e.kind === "mission"],
  ["time", (e) => e.kind === "control"],
  ["params", (e) => e.kind === "param"],
  ["faults", (e) => e.kind === "fault"],
  ["ground cmds", (e) => e.kind === "ops" && e.source === "api"],
  ["warnings", (e) => e.level === "warn" || e.level === "error" || e.kind === "warn"],
];

export default function MissionLog({ sim = false }: { sim?: boolean }) {
  useVersion();
  const [cat, setCat] = useState("all");
  const cats = sim ? SIM_CATS : CATS;
  const f = (cats.find((c) => c[0] === cat) ?? cats[0])[1];
  const evs = store.events.filter((e) => isSatEvent(e) !== sim && f(e)).slice(-500).reverse();
  return (
    <div className="events">
      <div className="ev-filter">
        {cats.map(([k]) => <button key={k} className={"chip" + (k === cat ? " on" : "")} onClick={() => setCat(k)}>{k}</button>)}
        <span className="dim rsmall" style={{ marginLeft: 8 }}>{sim ? "simulator side: mission, time, parameters, faults injected, ground UI commands" : "the satellite: on-board events, passes, eclipses, alarms"}</span>
      </div>
      <div className="ev-list mlog">
        {evs.map((e) => (
          <div key={e.seq} className={"mlog-row " + e.level + " mk-" + e.kind} title={`${fmtUtc(e.t)} · ${e.kind} · ${e.source}`}>
            <span className="mlog-ic">{ICON[e.kind] ?? "·"}</span>
            <span className="num dim">{fmtMet(e.met)}</span>
            <span className="num dim mlog-utc">{fmtUtc(e.t)}</span>
            <span className="mlog-msg">{e.msg}</span>
          </div>
        ))}
        {!evs.length && <div className="empty">No events yet.</div>}
      </div>
    </div>
  );
}
