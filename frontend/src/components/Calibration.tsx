// Phase 7 calibration page: upload measured CSV, map its columns to simulated channels,
// shift by a time offset and overlay measured vs simulated (live recording or a stored
// research run), with mean and max difference. No fitting.
// Stored sets use /api/calibration (phase7-ops backend); without it the CSV stays in the browser.
import { useEffect, useMemo, useState } from "react";
import { historyEach, rest, setUi, store, useVersion } from "../lib/store";
import { J2000_MS, fmtNum } from "../lib/format";
import { PALETTE, type Trace } from "../lib/plot";
import { Plot } from "./ResearchPage";

interface Table { name: string; header: string[]; rows: number[][]; rawTime: string[] }
interface RunDoc { id: string; name: string; epoch: string; series: Record<string, (number | null)[]>; units: Record<string, string> }

function parseCsv(name: string, text: string): Table {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() && !l.startsWith("#"));
  const sep = lines[0].includes(";") && !lines[0].includes(",") ? ";" : lines[0].includes("\t") ? "\t" : ",";
  const header = lines[0].split(sep).map((h) => h.trim().replace(/^"|"$/g, ""));
  const rows: number[][] = [], rawTime: string[] = [];
  for (const l of lines.slice(1)) {
    const c = l.split(sep).map((x) => x.trim().replace(/^"|"$/g, ""));
    rawTime.push(c[0]);
    rows.push(c.map((x) => (x === "" ? NaN : Number(x))));
  }
  return { name, header, rows, rawTime };
}

function interp(x: ArrayLike<number>, y: ArrayLike<number>, n: number, t: number): number {
  if (!n || t < x[0] || t > x[n - 1]) return NaN;
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (x[m] <= t) lo = m; else hi = m; }
  const f = x[hi] === x[lo] ? 0 : (t - x[lo]) / (x[hi] - x[lo]);
  return y[lo] + (y[hi] - y[lo]) * f;
}

export default function Calibration() {
  useVersion();
  const [tab, setTab] = useState<Table | null>(null);
  const [stored, setStored] = useState<{ id: string; name: string }[] | null>(null);
  const [timeCol, setTimeCol] = useState(0);
  const [offset, setOffset] = useState("0");
  const [map, setMap] = useState<Record<number, string>>({});
  const [source, setSource] = useState("live");
  const [runs, setRuns] = useState<{ id: string; name: string }[]>([]);
  const [run, setRun] = useState<RunDoc | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const refresh = () => rest<{ id: string; name: string }[]>("GET", "/api/calibration").then(setStored).catch(() => setStored(null));
  useEffect(() => {
    refresh();
    rest<{ id: string; name: string }[]>("GET", "/api/research/runs").then(setRuns).catch(() => {});
  }, []);
  useEffect(() => {
    if (source === "live") { setRun(null); return; }
    rest<RunDoc>("GET", `/api/research/runs/${source}`).then(setRun).catch(() => setRun(null));
  }, [source]);

  const upload = async (file: File) => {
    const text = await file.text();
    const t = parseCsv(file.name, text);
    setTab(t); setMap({}); setTimeCol(0);
    try {
      await rest("POST", "/api/calibration", { name: file.name, csv: text });
      setMsg(`stored ${file.name} on the server`); refresh();
    } catch { setMsg(`${file.name} loaded in the browser (server calibration store not available)`); }
  };
  const openStored = async (id: string) => {
    try {
      const d = await rest<{ name?: string; csv?: string; header?: string[]; columns?: string[]; rows?: number[][];
        time_column?: string; t_met?: number[]; series?: Record<string, (number | null)[]> }>("GET", `/api/calibration/${encodeURIComponent(id)}`);
      if (d.series && d.t_met) {   // backend shape: times already converted to MET
        const cols = Object.keys(d.series);
        setTab({ name: d.name ?? id, header: [d.time_column ?? "met_s", ...cols], rawTime: d.t_met.map(String),
          rows: d.t_met.map((t, i) => [t, ...cols.map((c) => d.series![c][i] ?? NaN)]) });
        setTimeCol(0);
      } else if (d.csv) setTab(parseCsv(d.name ?? id, d.csv));
      else if (d.rows) setTab({ name: d.name ?? id, header: d.header ?? d.columns ?? [], rows: d.rows, rawTime: d.rows.map((r) => String(r[0])) });
      setMap({});
    } catch (e) { setMsg(String(e)); }
  };

  // measured time -> MET (s): numbers are seconds (MET); ISO dates use the mission / run epoch
  const epochMs = run ? Date.parse(run.epoch) : store.state ? J2000_MS + (store.state.t - store.state.met) * 1000 : 0;
  const tMeas = useMemo(() => {
    if (!tab) return new Float64Array(0);
    const off = Number(offset) || 0;
    return Float64Array.from(tab.rows.map((r, i) => {
      const n = r[timeCol];
      const s = isFinite(n) ? n : (Date.parse(tab.rawTime[i]) - epochMs) / 1000;
      return s + off;
    }));
  }, [tab, timeCol, offset, epochMs]);

  // simulated series for a channel id (live) or a run column
  const simSeries = (key: string): { x: Float64Array; y: Float32Array; unit: string } | null => {
    if (run) {
      const ys = run.series[key];
      if (!ys) return null;
      return { x: Float64Array.from(run.series.met_s as number[]), y: Float32Array.from(ys.map((v) => v ?? NaN)), unit: run.units[key] ?? "" };
    }
    const m = key.match(/^(.*)\[(\d+)\]$/);
    const ch = store.channels.get(m ? m[1] : key);
    if (!ch) return null;
    const xs: number[] = [], ys: number[] = [];
    const arr = store.history.v[ch.offset + (m ? +m[2] : 0)];
    historyEach((j, met) => { xs.push(met); ys.push(arr[j] * ch.scale + ch.disp_offset); });
    return { x: Float64Array.from(xs), y: Float32Array.from(ys), unit: ch.display_unit };
  };
  const options = run ? Object.keys(run.series).filter((k) => k !== "met_s")
    : [...store.channels.values()].filter((c) => c.size === 1 && c.kind === "float" && c.group !== "internal").map((c) => c.id);

  return (
    <div className="rpage">
      <div className="rpage-side">
        <div className="panel-title">CALIBRATION</div>
        <div className="pp-block">
          <div className="pgroup-name" style={{ padding: "0 0 4px" }}>MEASURED DATA (CSV)</div>
          <input type="file" accept=".csv,.txt" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          <div className="dim pp-help" style={{ marginTop: 4 }}>First row = column names. Time column in seconds of mission time, or ISO UTC dates.</div>
          {stored === null ? <div className="dim rsmall">Server calibration store not available (phase7-ops backend).</div> : (
            <table className="grid"><tbody>
              {stored.map((s) => (
                <tr key={s.id}><td>{s.name}</td><td style={{ textAlign: "right" }}>
                  <button className="chip" onClick={() => openStored(s.id)}>OPEN</button>
                  <button className="chip" onClick={() => confirm(`Delete ${s.name}?`) && rest("DELETE", `/api/calibration/${encodeURIComponent(s.id)}`).then(refresh).catch(() => {})}>✕</button>
                </td></tr>
              ))}
            </tbody></table>
          )}
          {msg && <div className="pp-msg">{msg}</div>}
        </div>
        <div className="pp-block">
          <div className="pgroup-name" style={{ padding: "0 0 4px" }}>SIMULATED DATA</div>
          <select className="vt-select" value={source} onChange={(e) => { setSource(e.target.value); setMap({}); }}>
            <option value="live">live recording (strip-chart history)</option>
            {runs.map((r) => <option key={r.id} value={r.id}>run: {r.name}</option>)}
          </select>
          <div className="sm-row"><span>Time offset</span>
            <input className="pinput" style={{ width: 90, flex: "none" }} value={offset} onChange={(e) => setOffset(e.target.value)} /><span className="dim">s (added to measured time)</span></div>
        </div>
        {tab && (
          <div className="pp-block">
            <div className="pgroup-name" style={{ padding: "0 0 4px" }}>COLUMNS · {tab.name} ({tab.rows.length} rows)</div>
            <div className="sm-row"><span>Time</span>
              <select className="vt-select" value={timeCol} onChange={(e) => setTimeCol(+e.target.value)}>
                {tab.header.map((h, i) => <option key={i} value={i}>{h}</option>)}
              </select></div>
            {tab.header.map((h, i) => i !== timeCol && (
              <div key={i} className="sm-row"><span className="mono" title={h}>{h}</span>
                <select className="vt-select" style={{ maxWidth: 170 }} value={map[i] ?? ""} onChange={(e) => setMap({ ...map, [i]: e.target.value })}>
                  <option value="">—</option>
                  {options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select></div>
            ))}
          </div>
        )}
        <div className="pp-block"><button className="btn wide" onClick={() => setUi({ page: "live" })}>← BACK TO LIVE VIEW</button></div>
      </div>
      <div className="rpage-main">
        {!tab && <div className="empty">Upload a CSV with measured data, then map its columns to simulated channels.</div>}
        {tab && Object.entries(map).filter(([, v]) => v).map(([ci, key], k) => {
          const i = +ci;
          const sim = simSeries(key);
          const y = Float32Array.from(tab.rows.map((r) => r[i]));
          let n = 0, sum = 0, mx = 0;
          if (sim) for (let j = 0; j < y.length; j++) {
            const s = interp(sim.x, sim.y, sim.x.length, tMeas[j]);
            if (isFinite(s) && isFinite(y[j])) { const d = y[j] - s; sum += d; n++; mx = Math.max(mx, Math.abs(d)); }
          }
          const traces: Trace[] = [{ label: `measured ${tab.header[i]}`, color: PALETTE[k % PALETTE.length], unit: sim?.unit ?? "", x: tMeas, y, n: y.length }];
          if (sim) traces.push({ label: `sim ${key}`, color: PALETTE[k % PALETTE.length], unit: sim.unit, x: sim.x, y: sim.y, n: sim.x.length, dashed: true });
          const xs = [tMeas[0], tMeas[tMeas.length - 1], sim?.x[0] ?? NaN, sim?.x[sim.x.length - 1] ?? NaN].filter(isFinite);
          return (
            <div key={ci}>
              <h4 className="rh">{tab.header[i]} vs {key}
                <span className="mono" style={{ letterSpacing: 0, color: "var(--text)" }}>
                  {n ? `mean diff ${fmtNum(sum / n)} · max |diff| ${fmtNum(mx)} ${sim?.unit ?? ""} · ${n} points compared` : "no overlap in time"}
                </span></h4>
              <Plot opts={{ x0: Math.min(...xs), x1: Math.max(...xs), traces }} height={210} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
