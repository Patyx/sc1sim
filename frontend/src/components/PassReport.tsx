// Phase 12: PASS report. The comms module keeps the last passes (summary + one row per
// second: margins, SF, polarization, Faraday, receive branch, packets); this page lists them,
// plots the selected one over time and exports CSV (GET /api/passes, /api/passes/{n}).
import { useEffect, useMemo, useState } from "react";
import { rest, setUi, store } from "../lib/store";
import { DEG, fmtMet, fmtNum } from "../lib/format";
import { download, type PlotOpts, type Trace } from "../lib/plot";
import { Plot } from "./ResearchPage";

interface Summary {
  duration: number; link_up: number; capacity_kB: number; downlinked_kB: number; best_margin: number; fast_sf_time: number;
  max_el: number; worst_fade: number; worst_pol_loss: number; packets_sent: number; packets_lost: number;
  packets_retried: number; per: number; throughput: number; max_faraday: number;
}
interface PassHead { n: number; aos_met: number | null; los_met: number | null; summary: Summary; in_progress: boolean }
interface PassList { columns: string[]; units: string[]; passes: PassHead[] }
interface PassRows { n: number; columns: string[]; units: string[]; rows: number[][] }

const BRANCH = ["single", "H", "V", "circular"];

export default function PassReport() {
  const [list, setList] = useState<PassList | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [rows, setRows] = useState<PassRows | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = () => rest<PassList>("GET", "/api/passes").then((l) => {
    setList(l); setErr(null);
    if (sel === null && l.passes.length) setSel(l.passes[l.passes.length - 1].n);
  }).catch((e) => setErr(String(e)));
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (sel === null) return;
    rest<PassRows>("GET", `/api/passes/${sel}`).then(setRows).catch((e) => setErr(String(e)));
  }, [sel]);
  const passes = list?.passes ?? [];
  const csvSummary = () => {
    const h = ["pass", "aos_met_s", "los_met_s", "duration_s", "max_el_deg", "link_up_s", "best_margin_dB", "packets_sent", "packets_lost",
      "packets_retried", "per_pct", "throughput_bit_s", "max_faraday_deg", "worst_pol_loss_dB", "worst_fade_dB", "capacity_kB", "downlinked_kB"];
    const lines = [h.join(",")];
    for (const p of passes) {
      const s = p.summary;
      lines.push([p.n, p.aos_met, p.los_met, s.duration, s.max_el * DEG, s.link_up, s.best_margin, s.packets_sent, s.packets_lost,
        s.packets_retried, s.per * 100, s.throughput, s.max_faraday * DEG, s.worst_pol_loss, s.worst_fade, s.capacity_kB, s.downlinked_kB]
        .map((x) => (typeof x === "number" && isFinite(x) ? +x.toPrecision(6) : "")).join(","));
    }
    download("passes_summary.csv", lines.join("\n") + "\n");
  };
  const csvRows = () => {
    if (!rows) return;
    const lines = [rows.columns.map((c, i) => `${c} [${rows.units[i]}]`).join(","), ...rows.rows.map((r) => r.join(","))];
    download(`pass_${rows.n}.csv`, lines.join("\n") + "\n");
  };
  return (
    <div className="report pass-report">
      <div className="report-bar noprint">
        <span className="pgroup-name">PASS REPORT</span>
        <button className="chip" onClick={load}>⟳ REFRESH</button>
        <button className="chip" onClick={csvSummary} disabled={!passes.length}>SUMMARY CSV ⤓</button>
        <button className="chip" onClick={csvRows} disabled={!rows}>PASS {rows?.n ?? ""} CSV ⤓</button>
        <span className="spacer" />
        <button className="chip" onClick={() => setUi({ page: "live" })}>← LIVE</button>
      </div>
      <div className="report-meta">
        The last {passes.length} passes over Gliwice (kept in memory, newest last; a pass in progress is marked).
        Rows are one per second while the satellite is in view. MET {store.state ? fmtMet(store.state.met) : "—"}.
      </div>
      {err && <div className="empty">{err}</div>}
      {!passes.length && !err && <div className="empty">No passes yet. Let the simulation run through a pass (or skip ahead), then refresh.</div>}
      {passes.length > 0 && (
        <table className="grid report-table pass-table">
          <thead><tr>
            <th>#</th><th>AOS (MET)</th><th>dur [s]</th><th>max el [°]</th><th>link up [s]</th><th>best margin [dB]</th>
            <th>sent</th><th>lost</th><th>re-sent</th><th>PER [%]</th><th>thr. [bit/s]</th><th>max Faraday [°]</th><th>worst pol [dB]</th><th>down [kB]</th>
          </tr></thead>
          <tbody>
            {passes.map((p) => {
              const s = p.summary;
              return (
                <tr key={p.n} className={(p.n === sel ? "sel " : "") + (s.per > 0.2 ? "pr-neg" : s.per > 0.05 ? "pr-low" : "")} onClick={() => setSel(p.n)}>
                  <td>{p.n}{p.in_progress ? " ●" : ""}</td>
                  <td className="num">{p.aos_met !== null ? fmtMet(p.aos_met) : "—"}</td>
                  <td className="num">{fmtNum(s.duration)}</td>
                  <td className="num">{(s.max_el * DEG).toFixed(1)}</td>
                  <td className="num">{fmtNum(s.link_up)}</td>
                  <td className="num">{isFinite(s.best_margin) ? s.best_margin.toFixed(1) : "—"}</td>
                  <td className="num">{s.packets_sent}</td>
                  <td className="num">{s.packets_lost}</td>
                  <td className="num">{s.packets_retried}</td>
                  <td className="num">{(s.per * 100).toFixed(1)}</td>
                  <td className="num">{fmtNum(s.throughput)}</td>
                  <td className="num">{(s.max_faraday * DEG).toFixed(0)}</td>
                  <td className="num">{s.worst_pol_loss.toFixed(1)}</td>
                  <td className="num">{fmtNum(s.downlinked_kB)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {rows && <PassPlots r={rows} />}
    </div>
  );
}

function PassPlots({ r }: { r: PassRows }) {
  const ci = (k: string) => r.columns.indexOf(k);
  const x = useMemo(() => Float64Array.from(r.rows.map((row) => row[0])), [r]);
  const colY = (k: string) => Float64Array.from(r.rows.map((row) => row[ci(k)]));
  const T = (k: string, label: string, color: string, unit: string, extra: Partial<Trace> = {}): Trace =>
    ({ label, color, unit, x, y: colY(k), n: x.length, ...extra });
  if (!r.rows.length) return <div className="empty">No rows for this pass.</div>;
  const x0 = x[0], x1 = x[x.length - 1];
  const opts = (traces: Trace[]): PlotOpts => ({ x0, x1, traces });
  // lost packets per row (from the running count), for a drop marker trace
  const lost = colY("pk_lost");
  const drops = new Float64Array(lost.length);
  for (let i = 1; i < lost.length; i++) drops[i] = lost[i] - lost[i - 1];
  const branch = colY("branch");
  const used = [...new Set(Array.from(branch))].map((b) => BRANCH[b] ?? String(b)).join(", ");
  return (
    <div className="pass-plots">
      <div className="pgroup-name">PASS {r.n} · {x.length} s in view · branch used: {used}</div>
      <div className="rp-title">Margins and spreading factor</div>
      <Plot height={170} opts={opts([
        T("margin", "downlink margin", "#4fc3f7", "dB", { limits: [[0, "0 dB", 2]] }),
        T("ul_margin", "uplink margin", "#ffb74d", "dB"),
        T("sf", "SF", "#ba68c8", "SF", { step: true }),
        T("el", "elevation", "#9e9e9e", "deg"),
      ])} />
      <div className="rp-title">Polarization: received angle (geometry + Faraday), geometry alone, Faraday rotation; loss</div>
      <Plot height={170} opts={opts([
        T("pol_angle", "pol angle", "#81c784", "deg"),
        T("pol_geom", "geometry", "#81c784", "deg", { dashed: true }),
        T("faraday", "Faraday", "#e57373", "deg"),
        T("pol_loss", "pol loss", "#ffd54f", "dB"),
      ])} />
      <div className="rp-title">Packets: lost (running count this pass), drops per second, receive branch, PER model</div>
      <Plot height={170} opts={opts([
        T("pk_lost", "lost (cum.)", "#e57373", "pk"),
        { label: "drops", color: "#ff8a65", unit: "pk/s", x, y: drops, n: x.length, step: true },
        T("branch", "branch (1 H, 2 V)", "#90a4ae", "br", { step: true }),
        T("per_model", "PER model", "#ce93d8", "%"),
      ])} />
      <div className="rp-title">Path: pointing loss, dipole gain, atmosphere and scintillation (elevation dependent)</div>
      <Plot height={150} opts={opts([
        T("point_loss", "pointing", "#4dd0e1", "dB"),
        T("atm", "atmosphere", "#a1887f", "dB"),
        T("scint", "scintillation", "#f06292", "dB"),
        T("dipole_gain", "dipole gain", "#aed581", "dBi"),
      ])} />
    </div>
  );
}
