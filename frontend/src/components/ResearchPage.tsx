// Long-run research mode: start a headless run with the current parameter set,
// watch progress, browse stored runs, view graphs + summary, A/B compare, CSV.
import { useEffect, useMemo, useRef, useState } from "react";
import { rest, setUi, store, tm1, useVersion } from "../lib/store";
import { fmtNum } from "../lib/format";
import { isModified } from "./Inspector";
import { drawPlot, PALETTE, type PlotOpts, type Shade, type Trace } from "../lib/plot";
import type { Level } from "../lib/alarms";
import { SweepResults, SweepSide, useSweeps } from "./SweepPanel";
import PlanPanel from "./PlanPanel";

interface RunInfo { id: string; name: string; created_utc: string; duration_s: number; att_model: string; n_overrides: number; head: Record<string, number | null> }
interface Metric { key: string; label: string; value: number | null; unit: string; group: string }
interface PassRow { aos_met: number; duration_s: number; max_el_deg: number; link_up_s: number; capacity_kB: number; min_margin_dB: number | null; max_margin_dB: number | null; sf7_s: number }
interface RunDoc {
  id: string; name: string; created_utc: string; duration_s: number; att_model: string; sample_s: number; orbit_period_s: number;
  epoch: string; seed: number; overrides: Record<string, unknown>; wall_s: number;
  summary: Metric[]; passes: PassRow[]; units: Record<string, string>; limits: Record<string, number | number[]>;
  series: Record<string, (number | null)[]>;
}
interface Status { state: string; id?: string; name?: string; progress?: number; elapsed_s?: number; eta_s?: number | null; error?: string | null }

const NODES = ["battery", "obc", "radio", "camera", "vat", "frame", "zp", "zm", "yp", "ym", "xp", "xm", "wing_xp", "wing_xm", "antenna"];
const NODE_LABEL: Record<string, string> = { zp: "Z+", zm: "Z-", yp: "Y+", ym: "Y-", xp: "X+", xm: "X-", wing_xp: "wing X+", wing_xm: "wing X-" };

export default function ResearchPage() {
  useVersion();
  const [runs, setRuns] = useState<RunInfo[]>([]);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [aId, setA] = useState<string | null>(null);
  const [bId, setB] = useState<string | null>(null);
  const [docs, setDocs] = useState<Record<string, RunDoc>>({});
  const [err, setErr] = useState<string | null>(null);
  const prevState = useRef("idle");

  const refresh = () => rest<RunInfo[]>("GET", "/api/research/runs").then(setRuns).catch(() => {});
  useEffect(() => { refresh(); }, []);
  useEffect(() => {
    let alive = true;
    const poll = () => rest<Status>("GET", "/api/research/status").then((s) => {
      if (!alive) return;
      setStatus(s);
      if (prevState.current === "running" && s.state !== "running") {
        refresh();
        if (s.state === "done" && s.id) setA(s.id);
      }
      prevState.current = s.state;
    }).catch(() => {});
    poll();
    const t = setInterval(poll, 700);
    return () => { alive = false; clearInterval(t); };
  }, []);
  useEffect(() => {
    for (const id of [aId, bId]) {
      if (id && !docs[id]) rest<RunDoc>("GET", `/api/research/runs/${id}`).then((d) => setDocs((x) => ({ ...x, [id]: d }))).catch((e) => setErr(String(e)));
    }
  }, [aId, bId]); // eslint-disable-line react-hooks/exhaustive-deps

  const A = aId ? docs[aId] : undefined, B = bId ? docs[bId] : undefined;
  const [tab, setTab] = useState<"runs" | "sweeps">("runs");      // phase 25
  const sw = useSweeps();
  const tabs = (
    <div className="rtabs">
      <button className={"chip" + (tab === "runs" ? " on" : "")} onClick={() => setTab("runs")}>LONG RUNS</button>
      <button className={"chip" + (tab === "sweeps" ? " on" : "")} onClick={() => setTab("sweeps")}>SWEEPS{sw.status.state === "running" ? " ●" : ""}</button>
    </div>
  );
  if (tab === "sweeps") return (
    <div className="rpage">
      <div className="rpage-side">
        <div className="panel-title">RESEARCH · PARAMETER SWEEPS</div>
        {tabs}
        <PlanPanel onDone={sw.refresh} />
        <SweepSide status={sw.status} sweeps={sw.sweeps} sel={sw.sel} onSel={sw.setSel} onRefresh={sw.refresh} onErr={setErr} />
        {err && <div className="pp-msg" style={{ padding: "0 10px" }}>{err}</div>}
        <div className="pp-block">
          <button className="btn wide" onClick={() => setUi({ page: "live" })}>← BACK TO LIVE VIEW</button>
        </div>
      </div>
      <div className="rpage-main">
        {sw.doc ? <SweepResults doc={sw.doc} /> : <div className="empty">Set up a sweep on the left, or pick a stored one.</div>}
      </div>
    </div>
  );
  return (
    <div className="rpage">
      <div className="rpage-side">
        <div className="panel-title">RESEARCH · LONG RUNS</div>
        {tabs}
        <NewRun status={status} onErr={setErr} />
        {err && <div className="pp-msg" style={{ padding: "0 10px" }}>{err}</div>}
        <div className="pp-block">
          <div className="pgroup-name" style={{ padding: "0 0 4px" }}>STORED RUNS (runs/)</div>
          <div className="dim pp-help">A = shown, B = overlaid (dashed) for comparison.</div>
          <table className="grid rruns">
            <tbody>
              {runs.map((r) => (
                <tr key={r.id} className={r.id === aId ? "ra" : r.id === bId ? "rb" : ""}>
                  <td>
                    <div>{r.name}</div>
                    <div className="dim mono rsmall">{r.created_utc.replace("T", " ").slice(0, 16)} · {durText(r.duration_s)} · {r.att_model} · {r.n_overrides} mod</div>
                  </td>
                  <td className="rbtns">
                    <button className={"chip" + (r.id === aId ? " on" : "")} onClick={() => setA(r.id)}>A</button>
                    <button className={"chip" + (r.id === bId ? " on" : "")} onClick={() => setB(r.id === bId ? null : r.id)}>B</button>
                    <button className="chip" title="Delete" onClick={async () => {
                      if (!confirm(`Delete run '${r.name}'?`)) return;
                      await rest("DELETE", `/api/research/runs/${r.id}`).catch(() => {});
                      if (aId === r.id) setA(null);
                      if (bId === r.id) setB(null);
                      refresh();
                    }}>✕</button>
                  </td>
                </tr>
              ))}
              {!runs.length && <tr><td className="dim">No runs yet.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="pp-block">
          <button className="btn wide" onClick={() => setUi({ page: "live" })}>← BACK TO LIVE VIEW</button>
        </div>
      </div>
      <div className="rpage-main">
        {A ? <Results A={A} B={B} /> : <div className="empty">Start a run or pick a stored run (A) on the left.</div>}
      </div>
    </div>
  );
}

function durText(s: number) {
  return s >= 86400 ? `${+(s / 86400).toFixed(1)} d` : `${+(s / 3600).toFixed(1)} h`;
}

function NewRun({ status, onErr }: { status: Status; onErr: (e: string | null) => void }) {
  const [name, setName] = useState("");
  const [dur, setDur] = useState("2");
  const [unit, setUnit] = useState<"orbits" | "hours" | "days">("orbits");
  const [att, setAtt] = useState(String(store.params.get("att.model")?.value ?? "ideal"));
  // phase 12: optionally put the orbit at a chosen beta angle (at the mission epoch) for this run
  const [orb, setOrb] = useState<"current" | "beta">("current");
  const [beta, setBeta] = useState("30");
  const [side, setSide] = useState<"day" | "night">("day");
  const [prev, setPrev] = useState<{ ok: boolean; ltan_h?: number; error?: string } | null>(null);
  useEffect(() => {
    if (orb !== "beta" || !isFinite(Number(beta))) { setPrev(null); return; }
    const t = setTimeout(() => rest<{ ok: boolean; ltan_h?: number; error?: string }>("GET", `/api/research/beta?beta_deg=${Number(beta)}&side=${side}`)
      .then(setPrev).catch(() => setPrev(null)), 250);
    return () => clearTimeout(t);
  }, [orb, beta, side]);
  const nMod = [...store.params.values()].filter(isModified).length;
  const period = (store.channels.has("orbit.period") && store.state ? store.state.v[store.channels.get("orbit.period")!.offset] : 5700) as number;
  const sec = (Number(dur) || 0) * (unit === "orbits" ? period : unit === "hours" ? 3600 : 86400);
  const running = status.state === "running";
  const start = async () => {
    onErr(null);
    try {
      const bt = orb === "beta" ? { beta_deg: Number(beta), beta_side: side } : {};
      await rest("POST", "/api/research/start", { name: name.trim() || `${att} ${dur} ${unit}${orb === "beta" ? ` β${beta}` : ""}`, duration_s: Math.round(sec), att_model: att, ...bt });
    } catch (e) { onErr(String((e as Error).message)); }
  };
  return (
    <div className="pp-block">
      <div className="pgroup-name" style={{ padding: "0 0 4px" }}>NEW RUN</div>
      <input className="pinput" style={{ width: "100%" }} placeholder="run name" value={name} onChange={(e) => setName(e.target.value)} />
      <div className="pp-row">
        <input className="pinput" style={{ width: 70, flex: "none" }} value={dur} onChange={(e) => setDur(e.target.value)} />
        <select className="vt-select" value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)}>
          <option value="orbits">orbits</option><option value="hours">hours</option><option value="days">days</option>
        </select>
        <select className="vt-select" value={att} onChange={(e) => setAtt(e.target.value)} title="Attitude model for this run">
          <option value="ideal">ideal attitude</option><option value="dynamic">dynamic attitude</option>
        </select>
      </div>
      <div className="pp-row" title="Orbit for this run: as currently set, or moved (LTAN) so the beta angle at the mission epoch is the value given">
        <select className="vt-select" value={orb} onChange={(e) => setOrb(e.target.value as typeof orb)}>
          <option value="current">orbit as set</option><option value="beta">orbit at beta angle</option>
        </select>
        {orb === "beta" && <>
          <input className="pinput" style={{ width: 56, flex: "none" }} value={beta} onChange={(e) => setBeta(e.target.value)} /> °
          <select className="vt-select" style={{ minWidth: 0, flex: 1 }} value={side} onChange={(e) => setSide(e.target.value as typeof side)} title="Two nodes give the same beta: day side (LTAN 6-18 h) or night side">
            <option value="day">day side</option><option value="night">night side</option>
          </select>
        </>}
      </div>
      {orb === "beta" && prev && (
        <div className={"mono rsmall " + (prev.ok ? "" : "lv-red")}>{prev.ok ? `→ LTAN ${prev.ltan_h!.toFixed(2)} h at the epoch` : prev.error}</div>
      )}
      <div className="dim pp-help" style={{ marginTop: 6 }}>
        Beta angle now {(tm1("env.beta") * 180 / Math.PI).toFixed(1)}°{orb === "beta" ? `; this run starts at ${beta}°` : " (set the orbit in the start menu or choose a beta here)"}.
        = {durText(sec)} simulated, from MET 0 with the <b>current parameter set</b> ({nMod} modified vs default). Runs in a separate process; the live view keeps running.
      </div>
      {!running && <button className="btn wide accent" disabled={sec < 60 || (orb === "beta" && prev !== null && !prev.ok)} onClick={start}>▶ START RUN</button>}
      {running && (
        <div className="rprog">
          <div className="rprog-bar"><span style={{ width: `${(status.progress ?? 0) * 100}%` }} /></div>
          <div className="mono rsmall">{status.name} · {((status.progress ?? 0) * 100).toFixed(0)} % · {fmtNum(status.elapsed_s ?? 0, 3)} s
            {status.eta_s != null && ` · ETA ${Math.round(status.eta_s)} s`}</div>
          <button className="btn wide" onClick={() => rest("POST", "/api/research/cancel").catch(() => {})}>CANCEL</button>
        </div>
      )}
      {!running && status.state !== "idle" && (
        <div className={"mono rsmall " + (status.state === "done" ? "pos" : "neg")} style={{ marginTop: 6 }}>
          last: {status.name} {status.state}{status.error ? `: ${status.error.split("\n")[0]}` : ""}
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ results
function col(d: RunDoc, k: string): Float32Array {
  const a = d.series[k] ?? [];
  const y = new Float32Array(a.length);
  for (let i = 0; i < a.length; i++) y[i] = a[i] ?? NaN;
  return y;
}

function Results({ A, B }: { A: RunDoc; B?: RunDoc }) {
  const [nodes, setNodes] = useState<string[]>(["battery", "obc", "radio", "camera", "frame"]);
  const xA = useMemo(() => Float64Array.from(A.series.met_s as number[]), [A]);
  const xB = useMemo(() => (B ? Float64Array.from(B.series.met_s as number[]) : null), [B]);
  const x1 = Math.max(A.duration_s, B?.duration_s ?? 0);
  const ecl: Shade[] = useMemo(() => {
    const s = col(A, "sun_frac"), out: Shade[] = [];
    let st: number | null = null;
    for (let i = 0; i < s.length; i++) {
      if (s[i] < 0.5 && st === null) st = xA[i];
      if (s[i] >= 0.5 && st !== null) { out.push({ x0: st, x1: xA[i] }); st = null; }
    }
    if (st !== null) out.push({ x0: st, x1: xA[xA.length - 1] });
    return out;
  }, [A, xA]);
  const pass: Shade[] = A.passes.map((p) => ({ x0: p.aos_met, x1: p.aos_met + p.duration_s }));
  const tr = (d: RunDoc, x: Float64Array, key: string, label: string, color: string, dashed: boolean, extra: Partial<Trace> = {}): Trace => {
    const y = col(d, key);
    return { label: dashed ? `B ${label}` : label, color, unit: d.units[key] ?? "", x, y, n: Math.min(x.length, y.length), dashed, ...extra };
  };
  const both = (key: string, label: string, color: string, extra: Partial<Trace> = {}) => {
    const out = [tr(A, xA, key, label, color, false, extra)];
    if (B && xB) out.push(tr(B, xB, key, label, color, true, extra));
    return out;
  };
  const lim = (key: string): [number, string, Level][] => {
    const l = A.limits[key];
    const out: [number, string, Level][] = [];
    if (Array.isArray(l)) out.push([l[0], "min", 2], [l[1], "max", 2]);
    if (key === "t_battery_C" && Array.isArray(A.limits.t_battery_chg_C)) {
      const c = A.limits.t_battery_chg_C as number[];
      out.push([c[0], "chg min", 1], [c[1], "chg max", 1]);
    }
    return out;
  };
  const marginMasked = (d: RunDoc) => {
    const m = col(d, "margin_dB"), v = col(d, "in_view_frac");
    for (let i = 0; i < m.length; i++) if (!(v[i] > 0)) m[i] = NaN;
    return m;
  };
  const socLim: [number, string, Level][] = typeof A.limits.soc_min_pct === "number" ? [[A.limits.soc_min_pct as number, "low", 2]] : [];
  const mLim: [number, string, Level][] = typeof A.limits.margin_min_dB === "number" ? [[A.limits.margin_min_dB as number, "min", 2]] : [];
  const common = { x0: 0, x1, eclipse: ecl, pass };
  const power: Trace[] = [
    ...both("gen_mW", "generation", PALETTE[2]), ...both("cons_mW", "consumption", PALETTE[4]), ...both("net_mW", "battery net", PALETTE[0]),
    ...both("soc_pct", "SOC", PALETTE[1], { limits: socLim }),
    ...(A.series.curtailed_mW ? both("curtailed_mW", "curtailed", PALETTE[6 % PALETTE.length]) : []),
  ];
  const temps: Trace[] = nodes.flatMap((n, k) => both(`t_${n}_C`, NODE_LABEL[n] ?? n, PALETTE[k % PALETTE.length], { limits: lim(`t_${n}_C`) }));
  const link: Trace[] = [{ label: "margin in view", color: PALETTE[0], unit: "dB", x: xA, y: marginMasked(A), n: xA.length, limits: mLim }];
  if (B && xB) link.push({ label: "B margin in view", color: PALETTE[0], unit: "dB", x: xB, y: marginMasked(B), n: xB.length, dashed: true, limits: mLim });
  const perPass = (d: RunDoc, dashed: boolean): Trace[] => {
    const x = Float64Array.from(d.passes.map((p) => p.aos_met + p.duration_s / 2));
    const c = Float32Array.from(d.passes.map((p) => p.capacity_kB));
    return [{ label: `${dashed ? "B " : ""}capacity per pass`, color: PALETTE[2], unit: "kB/pass", x, y: c, n: x.length, dashed }];
  };
  link.push(...perPass(A, false));
  if (B) link.push(...perPass(B, true));
  const adcs: Trace[] = [...both("point_err_deg", "pointing error", PALETTE[3]), ...both("rate_deg_s", "body rate", PALETTE[5]),
    ...(A.series.est_err_deg ? both("est_err_deg", "knowledge error", PALETTE[0]) : [])];
  const mv = (k: string) => A.summary.find((m) => m.key === k)?.value;
  const wh = (x: number | null | undefined) => (x == null ? "—" : `${fmtNum(x * 1000)} mWh`);

  return (
    <div className="results">
      <div className="rhead">
        <div>
          <div className="insp-name">{A.name}</div>
          <div className="dim mono rsmall">{A.id} · {durText(A.duration_s)} · {A.att_model} attitude · sample {A.sample_s} s · epoch {A.epoch} · seed {A.seed} · {A.wall_s.toFixed(0)} s wall · {Object.keys(A.overrides).length} parameters modified</div>
          {B && <div className="mono rsmall" style={{ color: "#8fa6ff" }}>B (dashed): {B.name} · {durText(B.duration_s)} · {B.att_model}</div>}
        </div>
        <div className="spacer" />
        <a className="chip" href={`/api/research/runs/${A.id}/series.csv`}>A series.csv ⤓</a>
        <a className="chip" href={`/api/research/runs/${A.id}/summary.csv`}>A summary.csv ⤓</a>
        {B && <a className="chip" href={`/api/research/runs/${B.id}/series.csv`}>B series.csv ⤓</a>}
      </div>
      {mv("surplus_Wh_orbit") !== undefined && (
        <div className="rmargin" title="Full orbits only. Excess = MPPT output onto the bus minus the battery-side consumption. Curtailed = cell power not extracted because the battery was full or charging inhibited (at the cells).">
          POWER MARGIN PER ORBIT · excess <b className={(mv("surplus_Wh_orbit") ?? 0) < 0 ? "neg" : "pos"}>{wh(mv("surplus_Wh_orbit"))}</b> mean,{" "}
          <b className={(mv("surplus_Wh_orbit_min") ?? 0) < 0 ? "neg" : "pos"}>{wh(mv("surplus_Wh_orbit_min"))}</b> worst orbit · curtailed <b>{wh(mv("curtailed_Wh_orbit"))}</b> mean,{" "}
          <b>{wh(mv("curtailed_Wh_orbit_max"))}</b> most · beta {fmtNum(mv("beta_min") ?? NaN)}…{fmtNum(mv("beta_max") ?? NaN)}°
        </div>
      )}
      <h4 className="rh">POWER AND STATE OF CHARGE</h4>
      <Plot opts={{ ...common, traces: power, showLimits: false }} height={250} />
      <h4 className="rh">NODE TEMPERATURES WITH LIMITS
        <span className="rnodes">
          {NODES.map((n) => (
            <button key={n} className={"chip" + (nodes.includes(n) ? " on" : "")}
              onClick={() => setNodes(nodes.includes(n) ? nodes.filter((x) => x !== n) : [...nodes, n])}>{NODE_LABEL[n] ?? n}</button>
          ))}
        </span>
      </h4>
      <Plot opts={{ ...common, traces: temps, showLimits: false }} height={240} />
      <h4 className="rh">LINK MARGIN AND DATA PER PASS</h4>
      <Plot opts={{ ...common, traces: link, showLimits: true }} height={230} />
      <h4 className="rh">POINTING ERROR, BODY RATE AND KNOWLEDGE ERROR</h4>
      <Plot opts={{ ...common, traces: adcs }} height={210} />
      <div className="dim rsmall" style={{ margin: "4px 0 10px" }}>Series are interval means over {A.sample_s} s. Shading: blue = eclipse, green = pass (A).</div>
      <Summary A={A} B={B} />
      <h4 className="rh">PASSES ({A.passes.length})</h4>
      <table className="grid">
        <thead><tr><th>#</th><th>AOS MET</th><th>DUR</th><th>MAX EL</th><th>LINK UP</th><th>CAPACITY</th><th>MARGIN MIN / MAX</th><th>SF7</th></tr></thead>
        <tbody>
          {A.passes.map((p, i) => (
            <tr key={i}>
              <td className="num dim">{i + 1}</td>
              <td className="num">{durText2(p.aos_met)}</td>
              <td className="num">{(p.duration_s / 60).toFixed(1)} min</td>
              <td className="num">{p.max_el_deg.toFixed(0)}°</td>
              <td className="num">{(p.link_up_s / 60).toFixed(1)} min</td>
              <td className="num">{fmtNum(p.capacity_kB)} kB</td>
              <td className="num">{p.min_margin_dB == null ? "—" : fmtNum(p.min_margin_dB)} / {p.max_margin_dB == null ? "—" : fmtNum(p.max_margin_dB)} dB</td>
              <td className="num">{(p.sf7_s / 60).toFixed(1)} min</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function durText2(s: number) {
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return `+${d}d ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function Summary({ A, B }: { A: RunDoc; B?: RunDoc }) {
  const [open, setOpen] = useState<Record<string, boolean>>({ temperatures: false });
  const bmap = new Map((B?.summary ?? []).map((m) => [m.key, m.value]));
  const groups = new Map<string, Metric[]>();
  for (const m of A.summary) {
    if (!groups.has(m.group)) groups.set(m.group, []);
    groups.get(m.group)!.push(m);
  }
  return (
    <>
      <h4 className="rh">SUMMARY</h4>
      <table className="grid rsum">
        <thead><tr><th>METRIC</th><th style={{ textAlign: "right" }}>A</th>{B && <th style={{ textAlign: "right" }}>B</th>}{B && <th style={{ textAlign: "right" }}>B − A</th>}<th>UNIT</th></tr></thead>
        {[...groups.entries()].map(([g, ms]) => {
          const collapsed = open[g] === false;
          return (
            <tbody key={g}>
              <tr className="rsum-g" onClick={() => setOpen({ ...open, [g]: collapsed })}>
                <td colSpan={B ? 5 : 3}>{collapsed ? "▸" : "▾"} {g.toUpperCase()} <span className="dim">({ms.length})</span></td>
              </tr>
              {!collapsed && ms.map((m) => {
                const b = bmap.get(m.key);
                const d = b != null && m.value != null ? b - m.value : null;
                return (
                  <tr key={m.key}>
                    <td title={m.key}>{store.naming === "id" ? m.key : m.label}</td>
                    <td className="num" style={{ textAlign: "right" }}>{m.value == null ? "—" : fmtNum(m.value)}</td>
                    {B && <td className="num" style={{ textAlign: "right" }}>{b == null ? "—" : fmtNum(b)}</td>}
                    {B && <td className={"num " + (d == null || Math.abs(d) < 1e-9 ? "zero" : d > 0 ? "pos" : "neg")} style={{ textAlign: "right" }}>{d == null ? "—" : (d > 0 ? "+" : "") + fmtNum(d)}</td>}
                    <td className="dim mono">{m.unit}</td>
                  </tr>
                );
              })}
            </tbody>
          );
        })}
      </table>
    </>
  );
}

export function Plot({ opts, height }: { opts: PlotOpts; height: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const hover = useRef<number | null>(null);
  const o = useRef(opts);
  o.current = opts;
  useEffect(() => {
    const draw = () => {
      const cv = ref.current;
      if (!cv) return;
      const dpr = window.devicePixelRatio || 1;
      const W = cv.clientWidth, H = cv.clientHeight;
      if (!W || !H) return;
      if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
      const g = cv.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawPlot(g, W, H, { ...o.current, hoverPx: hover.current, xTitle: "MET" });
    };
    draw();
    const cv = ref.current!;
    const mv = (e: MouseEvent) => { hover.current = e.clientX - cv.getBoundingClientRect().left; requestAnimationFrame(draw); };
    const lv = () => { hover.current = null; requestAnimationFrame(draw); };
    cv.addEventListener("mousemove", mv);
    cv.addEventListener("mouseleave", lv);
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    return () => { cv.removeEventListener("mousemove", mv); cv.removeEventListener("mouseleave", lv); ro.disconnect(); };
  }, [opts]);
  return <canvas ref={ref} className="rplot" style={{ height }} />;
}
