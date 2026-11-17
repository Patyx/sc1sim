import { useState } from "react";
import { setSettings, store, useVersion } from "../lib/store";
import { DEG, fmtDur, fmtMet, fmtUtc } from "../lib/format";
import StripChart from "./StripChart";
import { metOf, skipTo } from "../lib/skip";
import OpsPanel from "./OpsPanel";
import MissionLog from "./MissionLog";

type Tab = "passes" | "log" | "events" | "chart" | "ops";

export default function BottomBar() {
  const [tab, setTab] = useState<Tab>("passes");
  useVersion();
  return (
    <div className="bottom-inner">
      <div className="tabs">
        {(["passes", "log", "events", "chart", "ops"] as Tab[]).map((t) => (
          <button key={t} className={"tab" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>
            {t === "passes" ? `PASSES ${store.slow ? `(${store.slow.passes.length})` : ""}` : t === "log" ? "LOG" : t === "events" ? `EVENT LOG (${store.events.length})` : t === "chart" ? "STRIP CHART" : "OPS"}
          </button>
        ))}
        <div className="spacer" />
        <button className="chip tall-btn" title="Enlarge / shrink the bottom bar (or drag its top edge)"
          onClick={() => setSettings({ bottomH: store.settings.bottomH > 300 ? 230 : Math.round(window.innerHeight * 0.46 / store.settings.uiScale) })}>
          {store.settings.bottomH > 300 ? "▼" : "▲"}
        </button>
        <button className="chip tall-btn" title="Hide the bottom bar (Settings to show it again)" onClick={() => setSettings({ showBottom: false })}>✕</button>
      </div>
      <div className="tab-body">
        {tab === "passes" && <Passes />}
        {tab === "events" && <Events />}
        {tab === "chart" && <StripChart />}
        {tab === "ops" && <OpsPanel />}
        {tab === "log" && <MissionLog />}
      </div>
    </div>
  );
}

function Passes() {
  const [pick, setPick] = useState<number | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const slow = store.slow;
  const t = store.state?.t ?? 0;
  if (!slow) return <div className="empty">Waiting for prediction…</div>;
  return (
    <table className="grid">
      <thead>
        <tr>
          <th>#</th><th>AOS (UTC)</th><th>IN</th><th>LOS (UTC)</th><th>DUR</th><th>MAX EL</th><th>TCA</th>
          <th>AZ AOS → LOS</th><th>STATUS</th>
        </tr>
      </thead>
      <tbody>
        {slow.passes.map((p, i) => {
          const live = t >= p.aos && t <= p.los;
          return (
            <tr key={p.aos} className={(live ? "live " : "") + "clickable"} title="Click to skip to 3 minutes before AOS" onClick={() => !live && setPick(p.aos)}>
              <td className="num dim">{i + 1}</td>
              <td className="num">{fmtUtc(p.aos)}</td>
              <td className="num">{live ? "IN VIEW" : fmtDur(p.aos - t)}</td>
              <td className="num">{fmtUtc(p.los, false)}</td>
              <td className="num">{fmtDur(p.duration)}</td>
              <td className="num">
                <span className="elbar"><span style={{ width: `${(p.max_el * DEG) / 0.9}%` }} /></span>
                {(p.max_el * DEG).toFixed(0)}°
              </td>
              <td className="num">{fmtUtc(p.tca, false)}</td>
              <td className="num">{(p.aos_az * DEG).toFixed(0).padStart(3, "0")}° → {(p.los_az * DEG).toFixed(0).padStart(3, "0")}°</td>
              <td className="dim">{p.in_progress ? "in progress" : p.complete ? "" : "truncated at horizon"}</td>
            </tr>
          );
        })}
      </tbody>
      {pick !== null && (
        <caption className="skip-pop">
          AOS {fmtUtc(pick)} — <button className="btn accent" onClick={async () => { const m = metOf(pick) - 180; setPick(null); setErr(await skipTo(m, "3 min before AOS")); }}>
            ⏩ SKIP TO 3 MIN BEFORE AOS</button> <button className="chip" onClick={() => setPick(null)}>cancel</button>
        </caption>
      )}
      {err && <caption className="perr">{err}</caption>}
      <caption className="dim">
        Gliwice, min elev {((slow.gs.min_elev ?? 0) * DEG).toFixed(1)}° · prediction to {fmtUtc(slow.ephemeris.end)} · step {slow.ephemeris.step} s
      </caption>
    </table>
  );
}

const KINDS = ["all", "alarm", "mission", "control", "param", "eclipse", "pass", "eps", "thermal", "comms", "adcs", "ops", "warn"];

function Events() {
  const [kind, setKind] = useState("all");
  const evs = store.events.filter((e) => kind === "all" || e.kind === kind).slice(-400).reverse();
  return (
    <div className="events">
      <div className="ev-filter">
        {KINDS.map((k) => (
          <button key={k} className={"chip" + (k === kind ? " on" : "")} onClick={() => setKind(k)}>{k}</button>
        ))}
      </div>
      <div className="ev-list">
        {evs.map((e) => (
          <div key={e.seq} className={"ev " + e.level}>
            <span className="num dim">{fmtMet(e.met)}</span>
            <span className="num dim">{fmtUtc(e.t)}</span>
            <span className={"kind k-" + e.kind}>{e.kind}</span>
            <span className="src">{e.source}</span>
            <span className="msg">{e.msg}</span>
          </div>
        ))}
        {evs.length === 0 && <div className="empty">No events.</div>}
      </div>
    </div>
  );
}
