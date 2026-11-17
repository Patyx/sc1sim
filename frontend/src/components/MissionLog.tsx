// LOG tab: the major mission events in plain form (mode changes, images, data
// sent, deployments, power / temperature / link alarms, heater, passes, ADCS),
// without parameter edits, controls and eclipse transitions.
import { useState } from "react";
import { store, useVersion } from "../lib/store";
import { fmtMet, fmtUtc } from "../lib/format";
import type { SimEvent } from "../lib/types";

const MAJOR = new Set(["mission", "ops", "comms", "alarm", "eps", "thermal", "adcs", "pass", "warn", "module", "info"]);
const ICON: Record<string, string> = {
  mission: "◆", ops: "▶", comms: "⇅", alarm: "⚠", eps: "⚡", thermal: "♨", adcs: "↻", pass: "⌖", warn: "!", module: "·", info: "·",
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
];

export default function MissionLog() {
  useVersion();
  const [cat, setCat] = useState("all");
  const f = CATS.find((c) => c[0] === cat)![1];
  const evs = store.events.filter((e) => MAJOR.has(e.kind) && f(e)).slice(-500).reverse();
  return (
    <div className="events">
      <div className="ev-filter">
        {CATS.map(([k]) => <button key={k} className={"chip" + (k === cat ? " on" : "")} onClick={() => setCat(k)}>{k}</button>)}
        <span className="dim rsmall" style={{ marginLeft: 8 }}>major events only; the EVENT LOG tab has everything</span>
      </div>
      <div className="ev-list mlog">
        {evs.map((e) => (
          <div key={e.seq} className={"mlog-row " + e.level + " mk-" + e.kind} title={`${fmtUtc(e.t)} · ${e.kind} · ${e.source}`}>
            <span className="mlog-ic">{ICON[e.kind] ?? "·"}</span>
            <span className="num dim">{fmtMet(e.met)}</span>
            <span className="mlog-msg">{e.msg}</span>
          </div>
        ))}
        {!evs.length && <div className="empty">No events yet.</div>}
      </div>
    </div>
  );
}
