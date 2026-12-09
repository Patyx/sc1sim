// Batch 2b: assumption ledger. Every ASSUMED parameter with its current value; load a plan's
// results.json to rank them by how much they moved the results in that batch.
import { useMemo, useState } from "react";
import { setUi, store, useVersion } from "../lib/store";
import { paramLabel } from "../lib/labels";
import { ParamRow } from "./Inspector";
import { hiddenParams } from "../lib/inspectorLayout";
import type { Param } from "../lib/types";

interface Run { sweep: string; assign: Record<string, unknown>; state: string; summary: Record<string, number | null> }
interface PlanParam { id?: string; ids?: string[]; label?: string }
interface Results { name: string; metrics: Record<string, { label: string; unit: string; group: string }>; runs: Run[];
  plan?: { sweeps?: { name: string; params?: PlanParam[] }[] } }
interface Impact { score: number; metric: string; swing: number; unit: string; sweeps: string[] }

// Results that a design decision hangs on. The score of a parameter is the largest swing it
// caused in any of them, as a share of that result's whole range over the batch.
const KEY_METRICS = ["soc_min", "curtailed_Wh_orbit", "soc_swing_after_day1", "heater_Wh_day", "capacity_kB_day", "link_min_day",
  "point_err_med", "point_err_int_orbit", "est_err_ecl_med", "est_err_sun_med", "detumble_min", "detumble_after_release_min",
  "t_camera_min", "t_wing_xp_min", "t_battery_min", "t_radio_max", "vat_impulse_day"];

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const n = s.length;
  return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN;
};

function impacts(res: Results): Map<string, Impact> {
  const runs = res.runs.filter((r) => r.state === "done");
  const range = new Map<string, number>();
  for (const k of KEY_METRICS) {
    const v = runs.map((r) => r.summary[k]).filter((x): x is number => typeof x === "number" && isFinite(x));
    if (v.length > 1) range.set(k, Math.max(...v) - Math.min(...v));
  }
  // runs name each swept parameter by its plan label: map label -> parameter ids
  const ids = new Map<string, string[]>();
  for (const s of res.plan?.sweeps ?? []) for (const p of s.params ?? []) {
    const pid = p.ids ?? (p.id ? [p.id] : []);
    if (!pid.length) continue;
    const lab = p.label || (pid.length === 1 ? pid[0] : `${pid[0]} (+${pid.length - 1})`);
    ids.set(`${s.name}|${lab}`, pid);
  }
  const out = new Map<string, Impact>();
  const sweeps = [...new Set(runs.map((r) => r.sweep))];
  for (const sw of sweeps) {
    const rs = runs.filter((r) => r.sweep === sw);
    const pids = new Set<string>();
    rs.forEach((r) => Object.keys(r.assign ?? {}).forEach((k) => pids.add(k)));
    for (const lab of pids) {
      // group the sweep's runs by this parameter's value (runs that leave it alone: the baseline group)
      const groups = new Map<string, Run[]>();
      for (const r of rs) {
        const key = lab in (r.assign ?? {}) ? JSON.stringify(r.assign[lab]) : "baseline";
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(r);
      }
      if (groups.size < 2) continue;
      for (const k of KEY_METRICS) {
        const rg = range.get(k);
        if (!rg) continue;
        const meds = [...groups.values()].map((g) => median(g.map((r) => r.summary[k]).filter((x): x is number => typeof x === "number" && isFinite(x))))
          .filter((x) => isFinite(x));
        if (meds.length < 2) continue;
        const swing = Math.max(...meds) - Math.min(...meds);
        const score = swing / rg;
        for (const pid of ids.get(`${sw}|${lab}`) ?? [lab]) {
          const cur = out.get(pid);
          if (!cur || score > cur.score) out.set(pid, { score, metric: k, swing, unit: res.metrics[k]?.unit ?? "", sweeps: [...(cur?.sweeps ?? []), sw].filter((x, i, a) => a.indexOf(x) === i) });
          else if (!cur.sweeps.includes(sw)) cur.sweeps.push(sw);
        }
      }
    }
  }
  return out;
}

export default function Ledger() {
  useVersion();
  const [res, setRes] = useState<Results | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [onlySwept, setOnlySwept] = useState(false);
  const hidden = hiddenParams();
  const assumed = [...store.params.values()].filter((p) => p.assumed && !hidden.has(p.id));
  const imp = useMemo(() => (res ? impacts(res) : new Map<string, Impact>()), [res]);
  const load = async (f: File | undefined) => {
    if (!f) return;
    try {
      const d = JSON.parse(await f.text()) as Results;
      if (!Array.isArray(d.runs)) throw new Error("not a plan results file (no runs)");
      setRes(d);
      setMsg(`${d.name ?? f.name}: ${d.runs.length} runs`);
    } catch (e) { setMsg(`Could not read ${f.name}: ${(e as Error).message}`); }
  };
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const rows = assumed.filter((p) => {
    if (onlySwept && !imp.has(p.id)) return false;
    const ent = store.entities.get(p.entity)?.name ?? "";
    const hay = `${p.id} ${paramLabel(p)} ${p.description} ${ent}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  }).sort((a, b) => (imp.get(b.id)?.score ?? -1) - (imp.get(a.id)?.score ?? -1) || a.id.localeCompare(b.id));
  const nSwept = assumed.filter((p) => imp.has(p.id)).length;
  // swept parameters that are not marked ASSUMED, for reference
  const measured = [...imp.entries()].filter(([pid]) => !store.params.get(pid)?.assumed).sort((a, b) => b[1].score - a[1].score);
  const metricLabel = (k: string) => res?.metrics[k]?.label ?? k;
  return (
    <div className="ppage">
      <div className="ppage-side">
        <div className="panel-title">ASSUMPTION LEDGER</div>
        <div className="pp-block">
          <input className="pinput pp-search" placeholder="search id, name, description…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="pp-filters">
            <button className={"chip" + (onlySwept ? " on" : "")} disabled={!res} onClick={() => setOnlySwept(!onlySwept)}>SWEPT ONLY ({nSwept})</button>
          </div>
          <div className="dim pp-count">{rows.length} of {assumed.length} assumed values</div>
          <label className="btn wide" style={{ textAlign: "center", cursor: "pointer" }}>
            LOAD BATCH RESULTS (results.json)
            <input type="file" accept=".json,application/json" style={{ display: "none" }} onChange={(e) => load(e.target.files?.[0])} />
          </label>
          {msg && <div className="pp-msg">{msg}</div>}
          <button className="btn wide" onClick={() => setUi({ page: "live" })}>← BACK TO LIVE VIEW</button>
        </div>
        <div className="pp-block dim pp-help">
          Every value marked <span className="mono"># ASSUMED</span> in <span className="mono">config/*.yaml</span>: a placeholder waiting for a datasheet,
          a measurement or a test. Load a plan's <b>results.json</b> to rank them: the <b>impact</b> of a parameter is the largest swing of a
          key result (power margin, temperatures, link, pointing, detumbling, thrust) between its swept values, as a share of that result's
          whole range over the batch. High impact and still assumed = measure it first. Parameters the batch did not sweep show no impact.
        </div>
        {measured.length > 0 && (
          <div className="pp-block">
            <div className="pgroup-name" style={{ padding: "0 0 4px" }}>SWEPT, NOT MARKED ASSUMED</div>
            <table className="grid"><tbody>
              {measured.slice(0, 15).map(([pid, m]) => (
                <tr key={pid} title={`${metricLabel(m.metric)}: swing ${fmt(m.swing)} ${m.unit}`}>
                  <td className="mono" style={{ fontSize: 10 }}>{pid}</td><td style={{ textAlign: "right" }}>{Math.round(m.score * 100)} %</td>
                </tr>))}
            </tbody></table>
          </div>
        )}
      </div>
      <div className="ppage-main">
        {rows.map((p: Param) => {
          const m = imp.get(p.id);
          const ent = store.entities.get(p.entity)?.name ?? p.entity;
          return (
            <section key={p.id} className="pp-ent">
              <div className="pp-ent-head">
                <span>{ent}</span>
                <span className="mono dim">{p.id}</span>
                {m ? <span className={"tag" + (m.score >= 0.3 ? " mod" : "")} title={`swept in: ${m.sweeps.join(", ")}`}>
                  IMPACT {Math.round(m.score * 100)} % · {metricLabel(m.metric)}: {fmt(m.swing)} {m.unit}</span>
                  : res && <span className="tag dim">NOT SWEPT</span>}
              </div>
              <ParamRow p={p} />
            </section>
          );
        })}
        {!rows.length && <div className="empty">No assumed value matches.</div>}
      </div>
    </div>
  );
}

function fmt(v: number): string {
  const a = Math.abs(v);
  return a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : a >= 1 ? v.toFixed(2) : v.toPrecision(2);
}
