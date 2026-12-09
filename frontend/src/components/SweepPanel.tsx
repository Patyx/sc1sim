// Phase 25: parameter sweeps on the RESEARCH page. Pick parameters (min / max / steps, or all
// options for enum / bool), get a time estimate, run them one at a time around the current set
// in parallel worker processes, then see which outputs each parameter moves most.
import { useEffect, useMemo, useRef, useState } from "react";
import { rest, store, useVersion } from "../lib/store";
import { fmtNum, fromDisp, toDisp } from "../lib/format";
import type { Param } from "../lib/types";
import { paramLabel } from "../lib/labels";

export interface SweepSpec { id: string; min?: number; max?: number; steps?: number }
interface Estimate { runs: number; per_run_s: number; total_s: number; workers: number; speed: number; cpu: number }
export interface SweepStatus { state: string; id?: string; name?: string; progress?: number; done?: number; total?: number; running?: number; errors?: number; elapsed_s?: number; eta_s?: number; workers?: number; paused_live?: boolean; error?: string | null }
export interface SweepInfo { id: string; name: string; created_utc: string; duration_s: number; att_model: string; n_runs: number; params: string[]; wall_s: number }
interface ImpRow { metric: string; score: number; range: number; base: number | null; min: number; max: number; trend: number; values: [number | string | boolean, number | null][] }
interface SweepDoc {
  id: string; name: string; created_utc: string; duration_s: number; att_model: string; workers: number; wall_s: number;
  specs: SweepSpec[]; metrics: Record<string, { label: string; unit: string; group: string }>; baseline: Record<string, number | null>;
  impacts: { params: Record<string, { rows: ImpRow[]; max_score: number }>; overall: { metric: string; score: number; param: string; range: number; base: number | null }[] };
}

interface Row { key: string; pid: string; comp: number | null; min: string; max: string; steps: string }

export function durText(s: number) {
  if (s < 90) return `${Math.round(s)} s`;
  if (s < 5400) return `${Math.round(s / 60)} min`;
  if (s < 2 * 86400) return `${(s / 3600).toFixed(1)} h`;
  return `${(s / 86400).toFixed(1)} d`;
}

function splitKey(key: string): [string, number | null] {
  const m = key.match(/^(.*)\[(\d|\*)\]$/);
  return m ? [m[1], m[2] === "*" ? -1 : Number(m[2])] : [key, null];
}

function sweepable(p: Param) {
  return p.type === "float" || p.type === "int" || p.type === "vec" || p.type === "enum" || p.type === "bool";
}

function rowFor(p: Param, comp: number | null): Row {
  const key = comp == null ? p.id : `${p.id}[${comp < 0 ? "*" : comp}]`;      // comp -1 = all components
  if (p.type === "enum" || p.type === "bool") return { key, pid: p.id, comp, min: "", max: "", steps: "" };
  const v = p.type === "vec" ? (p.value as number[])[comp != null && comp >= 0 ? comp : 0] : (p.value as number);
  const d = toDisp(v, p.scale, p.offset);
  let lo = d === 0 ? -1 : d * 0.5, hi = d === 0 ? 1 : d * 1.5;
  if (lo > hi) [lo, hi] = [hi, lo];
  if (p.min != null) lo = Math.max(lo, toDisp(p.min, p.scale, p.offset));
  if (p.max != null) hi = Math.min(hi, toDisp(p.max, p.scale, p.offset));
  const r = (x: number) => String(+x.toPrecision(4));
  return { key, pid: p.id, comp, min: r(lo), max: r(hi), steps: "5" };
}

export function SweepSide({ status, sweeps, sel, onSel, onRefresh, onErr }: {
  status: SweepStatus; sweeps: SweepInfo[]; sel: string | null; onSel: (id: string | null) => void; onRefresh: () => void; onErr: (e: string | null) => void;
}) {
  useVersion();
  const [name, setName] = useState("");
  const [dur, setDur] = useState("1");
  const [unit, setUnit] = useState<"orbits" | "hours" | "days">("orbits");
  const [att, setAtt] = useState(String(store.params.get("att.model")?.value ?? "ideal"));
  const [rows, setRows] = useState<Row[]>([]);
  const [q, setQ] = useState("");
  const [workers, setWorkers] = useState("auto");
  const [pause, setPause] = useState(false);
  const [est, setEst] = useState<Estimate | null>(null);
  const [estErr, setEstErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const period = (store.channels.has("orbit.period") && store.state ? store.state.v[store.channels.get("orbit.period")!.offset] : 5700) as number;
  const sec = (Number(dur) || 0) * (unit === "orbits" ? period : unit === "hours" ? 3600 : 86400);
  const running = status.state === "running";

  // browsable list (grouped by entity), filtered by id, natural name, entity name or description
  const [open, setOpen] = useState(false);
  const groups = useMemo(() => {
    const s = q.trim().toLowerCase();
    const out = new Map<string, Param[]>();
    for (const p of store.params.values()) {
      if (!sweepable(p)) continue;
      const ent = store.entities.get(p.entity)?.name ?? p.entity;
      if (s && !(p.id.toLowerCase().includes(s) || paramLabel(p).toLowerCase().includes(s)
        || p.description.toLowerCase().includes(s) || ent.toLowerCase().includes(s))) continue;
      const k = ent || "other";
      if (!out.has(k)) out.set(k, []);
      out.get(k)!.push(p);
    }
    return [...out.entries()];
  }, [q, store.params.size]); // eslint-disable-line react-hooks/exhaustive-deps
  const first = groups[0]?.[1][0];

  const specs = (): SweepSpec[] => rows.map((r) => {
    const p = store.params.get(r.pid)!;
    if (p.type === "enum" || p.type === "bool") return { id: r.key };
    return { id: r.key, min: fromDisp(Number(r.min), p.scale, p.offset), max: fromDisp(Number(r.max), p.scale, p.offset), steps: Number(r.steps) };
  });
  const body = () => ({ params: specs(), duration_s: Math.round(sec), att_model: att, workers: workers === "auto" ? "auto" : Number(workers), pause_live: pause });

  // debounced estimate
  const tok = useRef(0);
  useEffect(() => {
    if (!rows.length || sec < 60) { setEst(null); setEstErr(null); return; }
    const my = ++tok.current;
    const t = setTimeout(() => {
      rest<Estimate>("POST", "/api/sweep/estimate", body()).then((e) => { if (my === tok.current) { setEst(e); setEstErr(null); } })
        .catch((e) => { if (my === tok.current) { setEst(null); setEstErr(String((e as Error).message)); } });
    }, 400);
    return () => clearTimeout(t);
  }, [rows, sec, att, workers, pause]); // eslint-disable-line react-hooks/exhaustive-deps

  const add = (p: Param) => {
    const comp = p.type === "vec" ? 0 : null;
    const r = rowFor(p, comp);
    if (rows.some((x) => x.key === r.key)) return;
    setRows([...rows, r]);
    setQ("");
  };
  const upd = (i: number, patch: Partial<Row>) => setRows(rows.map((r, k) => (k === i ? { ...r, ...patch } : r)));

  const start = async () => {
    onErr(null);
    setBusy(true);
    try {
      const nm = name.trim() || rows.map((r) => r.key).join(", ").slice(0, 60);
      await rest("POST", "/api/sweep/start", { ...body(), name: nm });
    } catch (e) { onErr(String((e as Error).message)); }
    setBusy(false);
  };

  return (
    <>
      <div className="pp-block">
        <div className="pgroup-name" style={{ padding: "0 0 4px" }}>NEW SWEEP</div>
        <input className="pinput" style={{ width: "100%" }} placeholder="sweep name" value={name} onChange={(e) => setName(e.target.value)} />
        <div className="pp-row">
          <input className="pinput" style={{ width: 60, flex: "none" }} value={dur} onChange={(e) => setDur(e.target.value)} title="Length of every run" />
          <select className="vt-select" value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)}>
            <option value="orbits">orbits</option><option value="hours">hours</option><option value="days">days</option>
          </select>
          <select className="vt-select" value={att} onChange={(e) => setAtt(e.target.value)} title="Attitude model for every run">
            <option value="ideal">ideal attitude</option><option value="dynamic">dynamic attitude</option>
          </select>
        </div>
        <div className="sw-add">
          <div className="sw-combo">
            <input className="pinput" placeholder="add a parameter: browse or type a name…" value={q}
              onChange={(e) => { setQ(e.target.value); setOpen(true); }}
              onFocus={() => setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 150)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && first) { add(first); setOpen(false); }
                if (e.key === "Escape") setOpen(false);
              }} />
            <button className="chip sw-drop" tabIndex={-1} onMouseDown={(e) => { e.preventDefault(); setOpen(!open); }} title="Browse all parameters">▾</button>
          </div>
          {open && (
            <div className="sw-match">
              {groups.map(([ent, ps]) => (
                <div key={ent}>
                  <div className="sw-mg">{ent}</div>
                  {ps.map((p) => (
                    <div key={p.id} className="sw-mi" onMouseDown={(e) => { e.preventDefault(); add(p); setOpen(false); }} title={p.description}>
                      <span>{paramLabel(p)}</span>{" "}
                      <span className="dim mono">{p.id}</span>{" "}
                      <span className="dim">{p.type === "enum" || p.type === "bool" ? p.type : p.display_unit !== "-" ? p.display_unit : ""}</span>
                    </div>
                  ))}
                </div>
              ))}
              {!groups.length && <div className="sw-mi dim">nothing matches</div>}
            </div>
          )}
        </div>
        {rows.map((r, i) => {
          const p = store.params.get(r.pid);
          if (!p) return null;
          const opts = p.type === "enum" ? p.options ?? [] : p.type === "bool" ? ["false", "true"] : null;
          return (
            <div key={r.key} className="sw-row">
              <div className="sw-rname">{paramLabel(p)}</div>
              <div className="sw-rhead">
                <span className="mono dim">{r.pid}</span>
                {p.type === "vec" && (
                  <select className="vt-select sw-comp" value={r.comp ?? 0} onChange={(e) => {
                    const c = Number(e.target.value);
                    const n = rowFor(p, c);
                    if (rows.some((x, k) => k !== i && x.key === n.key)) return;
                    upd(i, { ...n });
                  }}>
                    {(p.value as number[]).map((_, k) => <option key={k} value={k}>[{k}] {"xyz"[k] ?? k}</option>)}
                    <option value={-1}>[*] all</option>
                  </select>
                )}
                <span className="dim">{p.display_unit !== "-" && !opts ? p.display_unit : ""}</span>
                <span className="spacer" />
                <button className="chip" title="Remove" onClick={() => setRows(rows.filter((_, k) => k !== i))}>✕</button>
              </div>
              {opts ? (
                <div className="dim rsmall">all {opts.length} options: {opts.join(", ")}</div>
              ) : (
                <div className="pp-row sw-nums">
                  <label>min <input className="pinput" value={r.min} onChange={(e) => upd(i, { min: e.target.value })} /></label>
                  <label>max <input className="pinput" value={r.max} onChange={(e) => upd(i, { max: e.target.value })} /></label>
                  <label>steps <input className="pinput" value={r.steps} onChange={(e) => upd(i, { steps: e.target.value })} /></label>
                </div>
              )}
              <div className="dim rsmall sw-desc">{p.description}</div>
              <div className="dim rsmall">now {p.type === "vec" ? (p.value as number[]).map((x) => fmtNum(toDisp(x, p.scale, p.offset))).join(", ") : p.type === "float" || p.type === "int" ? fmtNum(toDisp(p.value as number, p.scale, p.offset)) : String(p.value)}</div>
            </div>
          );
        })}
        <div className="pp-row" style={{ marginTop: 6 }}>
          <span className="dim rsmall">workers</span>
          <select className="vt-select" value={workers} onChange={(e) => setWorkers(e.target.value)} title="Runs in parallel (one process each)">
            <option value="auto">auto</option>
            {Array.from({ length: Math.max(1, est?.cpu ?? 8) }, (_, k) => <option key={k} value={k + 1}>{k + 1}</option>)}
          </select>
          <label className="rsmall" title="Pause the live simulation while the sweep runs and use every core; it resumes when the sweep ends">
            <input type="checkbox" checked={pause} onChange={(e) => setPause(e.target.checked)} /> pause live, all cores
          </label>
        </div>
        <div className="dim pp-help">
          Each run starts from MET 0 with the <b>current parameter set</b> and changes one swept value. A baseline run is added. {rows.length ? "" : "Add at least one parameter."}
        </div>
        {est && (
          <div className="sw-est mono rsmall">
            {est.runs} runs × {durText(sec)} simulated · ~{durText(est.per_run_s)} each · <b>~{durText(est.total_s)}</b> on {est.workers} worker{est.workers > 1 ? "s" : ""}
            <span className="dim"> ({Math.round(est.speed)}× real time per process, {est.cpu} cores)</span>
          </div>
        )}
        {estErr && <div className="mono rsmall lv-red">{estErr}</div>}
        {!running && <button className="btn wide accent" disabled={!rows.length || sec < 60 || !!estErr || busy} onClick={start}>▶ START SWEEP</button>}
        {running && (
          <div className="rprog">
            <div className="rprog-bar"><span style={{ width: `${(status.progress ?? 0) * 100}%` }} /></div>
            <div className="mono rsmall">{status.name} · {status.done}/{status.total} runs · {status.running} running · {((status.progress ?? 0) * 100).toFixed(0)} %
              · {durText(status.elapsed_s ?? 0)}{status.eta_s != null && ` · ETA ${durText(status.eta_s)}`}{status.paused_live ? " · live paused" : ""}{status.errors ? ` · ${status.errors} failed` : ""}</div>
            <button className="btn wide" onClick={() => rest("POST", "/api/sweep/cancel").catch(() => {})}>CANCEL</button>
          </div>
        )}
        {!running && status.state !== "idle" && (
          <div className={"mono rsmall " + (status.state === "done" && !status.error ? "pos" : "neg")} style={{ marginTop: 6 }}>
            last: {status.name} {status.state}{status.error ? `: ${status.error.split("\n")[0]}` : ""}
          </div>
        )}
      </div>
      <div className="pp-block">
        <div className="pgroup-name" style={{ padding: "0 0 4px" }}>STORED SWEEPS (runs/sweeps/)</div>
        <table className="grid rruns">
          <tbody>
            {sweeps.map((s) => (
              <tr key={s.id} className={s.id === sel ? "ra" : ""}>
                <td onClick={() => onSel(s.id)} style={{ cursor: "pointer" }}>
                  <div>{s.name}</div>
                  <div className="dim mono rsmall">{s.created_utc.replace("T", " ").slice(0, 16)} · {s.n_runs} runs × {durText(s.duration_s)} · {s.att_model} · {durText(s.wall_s)} wall</div>
                </td>
                <td className="rbtns">
                  <button className="chip" title="Delete" onClick={async () => {
                    if (!confirm(`Delete sweep '${s.name}'?`)) return;
                    await rest("DELETE", `/api/sweep/${s.id}`).catch(() => {});
                    if (sel === s.id) onSel(null);
                    onRefresh();
                  }}>✕</button>
                </td>
              </tr>
            ))}
            {!sweeps.length && <tr><td className="dim">No sweeps yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ------------------------------------------------------------------ results
function xDisp(key: string, x: number | string | boolean): number | string {
  if (typeof x !== "number") return String(x);
  const [pid] = splitKey(key);
  const p = store.params.get(pid);
  return p ? toDisp(x, p.scale, p.offset) : x;
}

function pct(r: { score: number }) {
  const v = r.score * 100;
  return v >= 1000 ? "×" + (r.score).toFixed(0) : v.toFixed(v < 10 ? 1 : 0) + " %";
}

/** Compact axis label: 3 significant digits, no trailing zeros. */
function tick(x: number): string {
  if (!isFinite(x)) return "—";
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e5 || a < 1e-2)) return x.toExponential(1);
  return String(Number(x.toPrecision(3)));
}

function Mini({ row, k }: { row: ImpRow; k: string }) {
  const pts = row.values.filter((v) => v[1] != null) as [number | string | boolean, number][];
  const num = pts.every((v) => typeof v[0] === "number");
  const xs = pts.map((v, i) => (num ? (xDisp(k, v[0]) as number) : i));
  const ys = pts.map((v) => v[1]);
  // plot box inside a left gutter (y max / min labels) and a bottom band (x value labels)
  const W = 220, H = 52, L = 44, R = 6, T = 4, B = 14;
  let x0 = Math.min(...xs), x1 = Math.max(...xs);
  if (x1 === x0) { x0 -= 1; x1 += 1; }
  let y0 = Math.min(...ys, row.base ?? Infinity), y1 = Math.max(...ys, row.base ?? -Infinity);
  const flat = y1 === y0;
  if (flat) { y0 -= 1; y1 += 1; }
  const X = (x: number) => L + 4 + (x - x0) / (x1 - x0) * (W - L - R - 8);
  const Y = (y: number) => H - B - 3 - (y - y0) / (y1 - y0) * (H - T - B - 6);
  const d = xs.map((x, i) => `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(ys[i]).toFixed(1)}`).join(" ");
  const xl = (i: number) => (num ? tick(xs[i]) : String(pts[i][0]));
  return (
    <svg width={W} height={H} className="sw-mini">
      <line x1={L} x2={L} y1={T} y2={H - B} className="sw-axis" />
      <text x={L - 4} y={T + 7} className="sw-tick" textAnchor="end">{tick(flat ? y1 - 1 : y1)}</text>
      {!flat && <text x={L - 4} y={H - B - 1} className="sw-tick" textAnchor="end">{tick(y0)}</text>}
      {row.base != null && <line x1={L} x2={W} y1={Y(row.base)} y2={Y(row.base)} className="sw-base" />}
      <path d={d} className="sw-line" />
      {xs.map((x, i) => <circle key={i} cx={X(x)} cy={Y(ys[i])} r={2} className="sw-dot"><title>{`${num ? fmtNum(x) : String(pts[i][0])}: ${fmtNum(ys[i])}`}</title></circle>)}
      {xs.map((x, i) => <text key={"x" + i} x={X(x)} y={H - 2} className="sw-tick" textAnchor="middle">{xl(i)}</text>)}
    </svg>
  );
}

export function SweepResults({ doc }: { doc: SweepDoc }) {
  const [all, setAll] = useState<Record<string, boolean>>({});
  const M = doc.metrics;
  const lab = (k: string) => M[k]?.label ?? k;
  const unit = (k: string) => (M[k]?.unit && M[k].unit !== "-" ? ` ${M[k].unit}` : "");
  const params = Object.entries(doc.impacts.params).sort((a, b) => b[1].max_score - a[1].max_score);
  return (
    <div className="results">
      <div className="rhead">
        <div>
          <div className="insp-name">{doc.name}</div>
          <div className="dim mono rsmall">{doc.id} · {doc.specs.length} parameter{doc.specs.length > 1 ? "s" : ""} · runs of {durText(doc.duration_s)} · {doc.att_model} attitude · {doc.workers} workers · {durText(doc.wall_s)} wall</div>
        </div>
        <div className="spacer" />
        <a className="chip" href={`/api/sweep/${doc.id}/impacts.csv`}>impacts.csv ⤓</a>
      </div>
      <div className="dim pp-help" style={{ margin: "6px 0 10px" }}>
        Impact = spread of an output over the sweep, relative to its baseline value (outputs near zero are measured against a small floor in their unit).
        One run per value, same seed: differences come from the parameter, not from noise.
      </div>
      <div className="sw-sec">PARAMETERS, BY HOW MUCH THEY MOVE THE OUTPUTS</div>
      <table className="grid sw-tab">
        <thead><tr><th>parameter</th><th>largest impact</th><th>on</th><th>outputs moved &gt; 5 %</th></tr></thead>
        <tbody>
          {params.map(([k, p]) => (
            <tr key={k}>
              <td>{(() => { const P = store.params.get(splitKey(k)[0]); return P ? <>{paramLabel(P)} <span className="dim mono">{k}</span></> : <span className="mono">{k}</span>; })()}</td>
              <td>{p.rows[0] ? pct(p.rows[0]) : "—"}</td>
              <td>{p.rows[0] ? lab(p.rows[0].metric) : "no output changed"}</td>
              <td>{p.rows.filter((r) => r.score > 0.05).length}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sw-sec">MOST SENSITIVE OUTPUTS</div>
      <table className="grid sw-tab">
        <thead><tr><th>output</th><th>baseline</th><th>impact</th><th>moved most by</th></tr></thead>
        <tbody>
          {doc.impacts.overall.slice(0, 15).map((r) => (
            <tr key={r.metric}>
              <td title={r.metric}>{lab(r.metric)} <span className="dim">{M[r.metric]?.group}</span></td>
              <td className="mono">{r.base == null ? "—" : fmtNum(r.base) + unit(r.metric)}</td>
              <td>{pct(r)}</td>
              <td className="mono">{r.param}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {params.map(([k, p]) => {
        const [pid] = splitKey(k);
        const P = store.params.get(pid);
        const rows = all[k] ? p.rows : p.rows.slice(0, 10);
        const xs = (p.rows[0]?.values ?? []).map((v) => xDisp(k, v[0]));
        return (
          <div key={k} className="sw-card">
            <div className="sw-sec">{P ? paramLabel(P) + " · " : ""}{k} <span className="dim">{P?.display_unit && P.display_unit !== "-" ? P.display_unit : ""} · values {xs.map((x) => (typeof x === "number" ? fmtNum(x) : x)).join(", ")}</span></div>
            {P && <div className="dim rsmall" style={{ marginBottom: 4 }}>{P.description}</div>}
            <table className="grid sw-tab">
              <thead><tr><th>output</th><th>vs {k}</th><th>baseline</th><th>range</th><th>impact</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.metric}>
                    <td title={r.metric}>{lab(r.metric)} {r.trend > 0 ? "↗" : r.trend < 0 ? "↘" : ""}</td>
                    <td><Mini row={r} k={k} /></td>
                    <td className="mono">{r.base == null ? "—" : fmtNum(r.base)}{unit(r.metric)}</td>
                    <td className="mono">{fmtNum(r.min)} … {fmtNum(r.max)}</td>
                    <td>{pct(r)}</td>
                  </tr>
                ))}
                {!p.rows.length && <tr><td className="dim">No output changed.</td></tr>}
              </tbody>
            </table>
            {p.rows.length > 10 && <button className="chip" onClick={() => setAll({ ...all, [k]: !all[k] })}>{all[k] ? "show top 10" : `show all ${p.rows.length}`}</button>}
          </div>
        );
      })}
    </div>
  );
}

/** Data hook for the sweeps tab: list, status polling, the selected sweep's document. */
export function useSweeps() {
  const [sweeps, setSweeps] = useState<SweepInfo[]>([]);
  const [status, setStatus] = useState<SweepStatus>({ state: "idle" });
  const [sel, setSel] = useState<string | null>(null);
  const [doc, setDoc] = useState<SweepDoc | null>(null);
  const prev = useRef("idle");
  const refresh = () => rest<SweepInfo[]>("GET", "/api/sweep/list").then(setSweeps).catch(() => {});
  useEffect(() => { refresh(); }, []);
  useEffect(() => {
    let alive = true;
    const poll = () => rest<SweepStatus>("GET", "/api/sweep/status").then((s) => {
      if (!alive) return;
      setStatus(s);
      if (prev.current === "running" && s.state !== "running") {
        refresh();
        if (s.state === "done" && s.id) setSel(s.id);
      }
      prev.current = s.state;
    }).catch(() => {});
    poll();
    const t = setInterval(poll, 1000);
    return () => { alive = false; clearInterval(t); };
  }, []);
  useEffect(() => {
    setDoc(null);
    if (sel) rest<SweepDoc>("GET", `/api/sweep/${sel}`).then(setDoc).catch(() => setDoc(null));
  }, [sel]);
  return { sweeps, status, sel, setSel, doc, refresh };
}
