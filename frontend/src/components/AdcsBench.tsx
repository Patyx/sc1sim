// Phase 9: ADCS test bench. The user tunes the ADCS himself: edit the tuning parameters here
// (they apply to the live sim and to the next trial), run short headless trials on a few
// seeds, compare two trials (A / B). Also shows the torque-authority forecast for the
// next orbit (where the magnetorquer deadzone falls for each target axis).
import { useEffect, useMemo, useRef, useState } from "react";
import { rest, setUi, store, useVersion } from "../lib/store";
import { fmtNum } from "../lib/format";
import { ParamRow } from "./Inspector";
import { Plot } from "./ResearchPage";
import { PALETTE, type Trace } from "../lib/plot";
import type { Level } from "../lib/alarms";

interface Metric { key: string; label: string; unit: string; median: number | null; n_missing: number; per_seed: (number | null)[] }
interface SeedSeries { seed: number; t_s: number[]; [k: string]: number[] | number }
interface BenchDoc {
  id: string; name: string; created_utc: string; setup: string; controller: string; tipoff_deg_s: number;
  duration_s: number; seeds: number[]; sample_s: number; wall_s: number; overrides: Record<string, unknown>;
  bands: { x_deg: number; pitch_deg: number; rate_ok_deg_s: number };
  units: Record<string, string>; stage_names: string[]; summary: Metric[]; series: SeedSeries[];
}
interface RunInfo { id: string; name: string; created_utc: string; setup: string; controller: string; duration_s: number; seeds: number[]; n_overrides: number; head: Record<string, number | null> }
interface Status { state: string; id?: string; name?: string; progress?: number; elapsed_s?: number; eta_s?: number | null; error?: string | null }
interface Forecast { t_met: number[]; auth_x: number[]; auth_y: number[]; auth_z: number[]; field_normal_deg: number[]; mode: string; cone_deg: number; deadzone_auth: number; period_s: number }

const SETUPS: [string, string][] = [
  ["level_hold", "level_hold from a random attitude"], ["prograde", "prograde from a random attitude"],
  ["retrograde", "retrograde from a random attitude"], ["detumble", "detumble only"],
  ["detumble_then_hold", "detumble, then level_hold"],
];
const EXTRA = ["adcs.mtq_dipole", "adcs.res_dipole_comp", "adcs.att_knowledge_err", "adcs.gyro_bias", "adcs.mag_noise"];
const AXIS_COL = ["#ff6b6b", "#7cff7c", "#6ba8ff"];

export default function AdcsBench() {
  useVersion();
  const [runs, setRuns] = useState<RunInfo[]>([]);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [aId, setA] = useState<string | null>(null);
  const [bId, setB] = useState<string | null>(null);
  const [docs, setDocs] = useState<Record<string, BenchDoc>>({});
  const [err, setErr] = useState<string | null>(null);
  const prev = useRef("idle");
  const refresh = () => rest<RunInfo[]>("GET", "/api/adcsbench/runs").then(setRuns).catch(() => {});
  useEffect(() => { refresh(); }, []);
  useEffect(() => {
    let alive = true;
    const poll = () => rest<Status>("GET", "/api/adcsbench/status").then((s) => {
      if (!alive) return;
      setStatus(s);
      if (prev.current === "running" && s.state !== "running") {
        refresh();
        if (s.state === "done" && s.id) { setB(aId); setA(s.id); }
      }
      prev.current = s.state;
    }).catch(() => {});
    poll();
    const t = setInterval(poll, 600);
    return () => { alive = false; clearInterval(t); };
  }, [aId]);
  useEffect(() => {
    for (const id of [aId, bId]) {
      if (id && !docs[id]) rest<BenchDoc>("GET", `/api/adcsbench/runs/${id}`).then((d) => setDocs((x) => ({ ...x, [id]: d }))).catch((e) => setErr(String(e)));
    }
  }, [aId, bId]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = aId ? docs[aId] : undefined, B = bId ? docs[bId] : undefined;

  return (
    <div className="rpage">
      <div className="rpage-side">
        <div className="panel-title">ADCS TEST BENCH</div>
        <NewTrial status={status} onErr={setErr} />
        {err && <div className="pp-msg" style={{ padding: "0 10px" }}>{err}</div>}
        <Tuning />
        <div className="pp-block">
          <div className="pgroup-name" style={{ padding: "0 0 4px" }}>STORED TRIALS (runs/adcs/)</div>
          <div className="dim pp-help">A = shown, B = overlaid (dashed). A new trial becomes A; the previous A moves to B.</div>
          <table className="grid rruns">
            <tbody>
              {runs.map((r) => (
                <tr key={r.id} className={r.id === aId ? "ra" : r.id === bId ? "rb" : ""}>
                  <td>
                    <div>{r.name}</div>
                    <div className="dim mono rsmall">{r.setup} · {r.controller} · {(r.duration_s / 60).toFixed(0)} min × {r.seeds.length} seeds · {r.n_overrides} mod</div>
                    <div className="mono rsmall">in band {fmtM(r.head.in_band, "%")} · err med {fmtM(r.head.err_med, "°")} · capture {fmtM(r.head.t_capture, " min")}</div>
                  </td>
                  <td className="rbtns">
                    <button className={"chip" + (r.id === aId ? " on" : "")} onClick={() => setA(r.id)}>A</button>
                    <button className={"chip" + (r.id === bId ? " on" : "")} onClick={() => setB(r.id === bId ? null : r.id)}>B</button>
                    <button className="chip" title="Delete" onClick={async () => {
                      if (!confirm(`Delete trial '${r.name}'?`)) return;
                      await rest("DELETE", `/api/adcsbench/runs/${r.id}`).catch(() => {});
                      if (aId === r.id) setA(null);
                      if (bId === r.id) setB(null);
                      refresh();
                    }}>✕</button>
                  </td>
                </tr>
              ))}
              {!runs.length && <tr><td className="dim">No trials yet.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="pp-block"><button className="btn wide" onClick={() => setUi({ page: "live" })}>← BACK TO LIVE VIEW</button></div>
      </div>
      <div className="rpage-main">
        <ForecastPanel />
        {A ? <Results A={A} B={B} /> : <div className="empty" style={{ height: 200 }}>Run a trial or pick a stored one (A) on the left.</div>}
      </div>
    </div>
  );
}

function fmtM(v: number | null | undefined, u: string) {
  return v == null ? "—" : `${fmtNum(v)}${u}`;
}

function NewTrial({ status, onErr }: { status: Status; onErr: (e: string | null) => void }) {
  const [name, setName] = useState("");
  const [setup, setSetup] = useState("level_hold");
  const [ctl, setCtl] = useState("current");
  const [tip, setTip] = useState("2");
  const [dur, setDur] = useState("60");
  const [nSeeds, setNSeeds] = useState("3");
  const [bx, setBx] = useState("30");
  const [bp, setBp] = useState("20");
  const [rk, setRk] = useState("0.5");
  const running = status.state === "running";
  const cur = String(store.params.get("adcs.controller")?.value ?? "?");
  const start = async () => {
    onErr(null);
    const n = Math.max(1, Math.min(8, Math.round(Number(nSeeds) || 1)));
    try {
      await rest("POST", "/api/adcsbench/start", {
        name: name.trim() || `${setup} · ${ctl === "current" ? cur : ctl} · ${tip}°/s`,
        setup, controller: ctl, tipoff_deg_s: Number(tip), duration_s: Math.round((Number(dur) || 0) * 60),
        seeds: Array.from({ length: n }, (_, i) => i + 1), band_x_deg: Number(bx), band_pitch_deg: Number(bp), rate_ok_deg_s: Number(rk),
      });
    } catch (e) { onErr(String((e as Error).message)); }
  };
  return (
    <div className="pp-block">
      <div className="pgroup-name" style={{ padding: "0 0 4px" }}>NEW TRIAL</div>
      <input className="pinput" style={{ width: "100%" }} placeholder="trial name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
      <div className="pp-row"><select className="vt-select" style={{ width: "100%" }} value={setup} onChange={(e) => setSetup(e.target.value)}>
        {SETUPS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
      </select></div>
      <div className="pp-row">
        <select className="vt-select" value={ctl} onChange={(e) => setCtl(e.target.value)} title="Controller for this trial">
          <option value="current">controller: current ({cur})</option>
          <option value="cone">controller: cone</option>
          <option value="classic">controller: classic</option>
          <option value="field_aware">controller: field_aware</option>
        </select>
      </div>
      <div className="bench-grid">
        <label title="Initial body rate (random direction from the seed). The initial attitude is random too.">tip-off °/s<input className="pinput" value={tip} onChange={(e) => setTip(e.target.value)} /></label>
        <label title="Simulated time per seed">duration min<input className="pinput" value={dur} onChange={(e) => setDur(e.target.value)} /></label>
        <label title="Seeds 1..N: different initial attitude, tip-off direction and sensor noise">seeds<input className="pinput" value={nSeeds} onChange={(e) => setNSeeds(e.target.value)} /></label>
        <label title="'In band' metric: antenna X within this angle of the local horizontal">band X level °<input className="pinput" value={bx} onChange={(e) => setBx(e.target.value)} /></label>
        <label title="'In band' metric: camera pitch error within this">band pitch °<input className="pinput" value={bp} onChange={(e) => setBp(e.target.value)} /></label>
        <label title="'Rate OK' metric threshold">rate OK °/s<input className="pinput" value={rk} onChange={(e) => setRk(e.target.value)} /></label>
      </div>
      <div className="dim pp-help" style={{ marginTop: 6 }}>Deployed, dynamic attitude, no mission sequencer, with the <b>current parameters</b> (tune them below). Runs in a separate process; about 1–3 s per simulated hour per seed.</div>
      {!running && <button className="btn wide accent" onClick={start}>▶ RUN TRIAL</button>}
      {running && (
        <div className="rprog">
          <div className="rprog-bar"><span style={{ width: `${(status.progress ?? 0) * 100}%` }} /></div>
          <div className="mono rsmall">{status.name} · {((status.progress ?? 0) * 100).toFixed(0)} %</div>
          <button className="btn wide" onClick={() => rest("POST", "/api/adcsbench/cancel").catch(() => {})}>CANCEL</button>
        </div>
      )}
      {!running && status.state !== "idle" && status.state !== "done" && (
        <div className="mono rsmall neg" style={{ marginTop: 6 }}>last: {status.name} {status.state}{status.error ? `: ${status.error.split("\n")[0]}` : ""}</div>
      )}
    </div>
  );
}

function Tuning() {
  useVersion();
  const [open, setOpen] = useState(true);
  const ps = [...store.params.values()].filter((p) => p.group === "ADCS tuning" || EXTRA.includes(p.id));
  return (
    <div className="pp-block">
      <div className="pgroup-name" style={{ padding: "0 0 4px", cursor: "pointer" }} onClick={() => setOpen(!open)}>{open ? "▾" : "▸"} ADCS TUNING ({ps.length})</div>
      {open && <div className="dim pp-help">Edits apply to the live simulation and to the next trial. Hover a name for what it does. Save a set you like as a preset on the PARAMS page.</div>}
      {open && ps.map((p) => <ParamRow key={p.id} p={p} />)}
    </div>
  );
}

function ForecastPanel() {
  const [f, setF] = useState<Forecast | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = () => rest<Forecast>("GET", "/api/adcs/forecast").then((d) => { setF(d); setErr(null); }).catch((e) => setErr(String(e)));
  useEffect(() => { load(); }, []);
  const traces: Trace[] = useMemo(() => {
    if (!f) return [];
    const x = Float64Array.from(f.t_met);
    const lim: [number, string, Level][] = [[f.deadzone_auth * 100, `deadzone (${f.cone_deg.toFixed(0)}°)`, 2]];
    return [
      { label: "about X (antenna = pitch axis)", color: AXIS_COL[0], unit: "%", x, y: Float32Array.from(f.auth_x.map((v) => v * 100)), n: x.length, limits: lim },
      { label: "about Y", color: AXIS_COL[1], unit: "%", x, y: Float32Array.from(f.auth_y.map((v) => v * 100)), n: x.length },
      { label: "about Z (camera axis)", color: AXIS_COL[2], unit: "%", x, y: Float32Array.from(f.auth_z.map((v) => v * 100)), n: x.length },
    ];
  }, [f]);
  return (
    <div className="results" style={{ paddingBottom: 0 }}>
      <h4 className="rh">TORQUE AUTHORITY FORECAST · NEXT ORBIT {f && <span className="dim">(target axes of {f.mode}, if it were held exactly)</span>}
        <button className="chip" style={{ marginLeft: 8 }} onClick={load}>↻ refresh</button></h4>
      {err && <div className="neg rsmall">{err}</div>}
      {f && <Plot opts={{ x0: f.t_met[0], x1: f.t_met[f.t_met.length - 1], traces, showLimits: true }} height={190} />}
      <div className="dim rsmall" style={{ margin: "2px 0 8px" }}>Authority about an axis = share of the maximum torque the field allows about it (100 % = axis across the field, 0 % = along it). Below the red line the axis is in the deadzone: rotations about it must wait for the field to turn.</div>
    </div>
  );
}

function col(s: SeedSeries, k: string): Float32Array {
  const a = (s[k] as number[]) ?? [];
  return Float32Array.from(a.map((v) => (v == null ? NaN : v)));
}

function Results({ A, B }: { A: BenchDoc; B?: BenchDoc }) {
  const x1 = Math.max(A.duration_s, B?.duration_s ?? 0);
  const mk = (keys: [string, string, string][], lims: Record<string, [number, string, Level][]> = {}, absKeys: string[] = []): Trace[] => {
    const out: Trace[] = [];
    for (const [d, dashed] of [[A, false], [B, true]] as [BenchDoc | undefined, boolean][]) {
      if (!d) continue;
      d.series.forEach((s, i) => {
        const x = Float64Array.from(s.t_s);
        for (const [k, label, color] of keys) {
          let y = col(s, k);
          if (absKeys.includes(k)) y = y.map(Math.abs);
          out.push({ label: `${dashed ? "B " : ""}${label}${d.series.length > 1 ? ` s${s.seed}` : ""}`, color, unit: d.units[k] ?? "", x, y, n: x.length, dashed,
            limits: i === 0 && !dashed ? lims[k] : undefined });
        }
      });
    }
    return out;
  };
  const b = A.bands;
  const common = { x0: 0, x1 };
  return (
    <div className="results">
      <div className="rhead">
        <div>
          <div className="insp-name">{A.name}</div>
          <div className="dim mono rsmall">{A.id} · {A.setup} · {A.controller} · tip-off {A.tipoff_deg_s}°/s · {(A.duration_s / 60).toFixed(0)} min × seeds {A.seeds.join(",")} · {A.wall_s.toFixed(1)} s wall · {Object.keys(A.overrides).length} parameters modified</div>
          {B && <div className="mono rsmall" style={{ color: "#8fa6ff" }}>B (dashed): {B.name} · {B.setup} · {B.controller} · {Object.keys(B.overrides).length} modified</div>}
        </div>
        <div className="spacer" />
        <a className="chip" href={`/api/adcsbench/runs/${A.id}/summary.csv`}>A summary.csv ⤓</a>
      </div>
      <Summary A={A} B={B} />
      <ChangedParams A={A} B={B} />
      <h4 className="rh">BODY RATE AND SPIN ALONG THE FIELD</h4>
      <Plot opts={{ ...common, traces: mk([["rate", "body rate", PALETTE[5]], ["rate_along_b", "rate along B (relative to target)", PALETTE[3]]], { rate: [[b.rate_ok_deg_s, "rate OK", 1]] }) }} height={200} />
      <h4 className="rh">ATTITUDE: ERROR, ANTENNA LEVEL, PITCH</h4>
      <Plot opts={{ ...common, traces: mk([["att_err", "attitude error", PALETTE[0]], ["x_level", "antenna tilt from horizontal", PALETTE[1]], ["pitch_err", "|pitch error|", PALETTE[2]]],
        { x_level: [[b.x_deg, "band X", 1]], pitch_err: [[b.pitch_deg, "band pitch", 1]] }, ["pitch_err"]) }} height={220} />
      <h4 className="rh">DEADZONE: NEEDED ROTATION VS FIELD</h4>
      <Plot opts={{ ...common, traces: mk([["err_field", "needed axis vs B", PALETTE[4]], ["ctrl_frac", "correctable now", PALETTE[1]]]) }} height={180} />
      <h4 className="rh">MAGNETORQUERS AND POWER</h4>
      <Plot opts={{ ...common, traces: mk([["dipole", "peak axis dipole", PALETTE[3]], ["adcs_mW", "ADCS power", PALETTE[4]]]) }} height={180} />
      <StageStrip A={A} />
      <div className="dim rsmall" style={{ margin: "4px 0 10px" }}>Samples every {A.sample_s} s. Each seed is its own line; B dashed. Metrics "after capture" start the first time the attitude error enters adcs.capture_cone.</div>
    </div>
  );
}

function Summary({ A, B }: { A: BenchDoc; B?: BenchDoc }) {
  const bmap = new Map((B?.summary ?? []).map((m) => [m.key, m.median]));
  return (
    <>
      <h4 className="rh">SUMMARY (median over seeds)</h4>
      <table className="grid rsum">
        <thead><tr><th>METRIC</th><th style={{ textAlign: "right" }}>A</th>{B && <th style={{ textAlign: "right" }}>B</th>}{B && <th style={{ textAlign: "right" }}>B − A</th>}<th>UNIT</th><th>A PER SEED</th></tr></thead>
        <tbody>
          {A.summary.map((m) => {
            const bv = bmap.get(m.key);
            const d = bv != null && m.median != null ? bv - m.median : null;
            return (
              <tr key={m.key}>
                <td title={m.key}>{m.label}{m.n_missing > 0 && <span className="dim"> ({m.n_missing} never)</span>}</td>
                <td className="num" style={{ textAlign: "right" }}>{m.median == null ? "never" : fmtNum(m.median)}</td>
                {B && <td className="num" style={{ textAlign: "right" }}>{bv == null ? "—" : fmtNum(bv)}</td>}
                {B && <td className={"num " + (d == null || Math.abs(d) < 1e-9 ? "zero" : d > 0 ? "pos" : "neg")} style={{ textAlign: "right" }}>{d == null ? "—" : (d > 0 ? "+" : "") + fmtNum(d)}</td>}
                <td className="dim mono">{m.unit}</td>
                <td className="mono rsmall dim">{m.per_seed.map((v) => (v == null ? "—" : fmtNum(v))).join(" · ")}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

function ChangedParams({ A, B }: { A: BenchDoc; B?: BenchDoc }) {
  const keys = [...new Set([...Object.keys(A.overrides), ...Object.keys(B?.overrides ?? {})])]
    .filter((k) => k.startsWith("adcs.") || k.startsWith("att.")).sort();
  if (!keys.length) return null;
  const show = (pid: string, v: unknown) => {
    if (v === undefined) return "default";
    const p = store.params.get(pid);
    if (p && typeof v === "number") return `${+(v * p.scale + p.offset).toPrecision(4)} ${p.display_unit}`;
    return JSON.stringify(v);
  };
  return (
    <>
      <h4 className="rh">ADCS PARAMETERS THAT DIFFER FROM DEFAULT</h4>
      <table className="grid rsum">
        <thead><tr><th>PARAMETER</th><th>A</th>{B && <th>B</th>}</tr></thead>
        <tbody>
          {keys.map((k) => (
            <tr key={k} className={B && JSON.stringify(A.overrides[k]) !== JSON.stringify(B.overrides[k]) ? "ra" : ""}>
              <td className="mono">{k}</td><td className="mono">{show(k, A.overrides[k])}</td>{B && <td className="mono">{show(k, B.overrides[k])}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function StageStrip({ A }: { A: BenchDoc }) {
  const s = A.series[0];
  if (!s) return null;
  const st = (s.stage as number[]) ?? [];
  const counts = new Map<string, number>();
  for (const v of st) { const n = A.stage_names[Math.round(v)] ?? "?"; counts.set(n, (counts.get(n) ?? 0) + 1); }
  return (
    <>
      <h4 className="rh">CONTROLLER STAGE (seed {s.seed})</h4>
      <div className="stage-strip">
        {st.map((v, i) => <i key={i} className={`stg-${Math.round(v)}`} title={A.stage_names[Math.round(v)]} />)}
      </div>
      <div className="mono rsmall dim">{[...counts.entries()].map(([k, n]) => `${k} ${((n / st.length) * 100).toFixed(0)}%`).join(" · ")}</div>
    </>
  );
}
