// Phase 36: sweep plans from a file. Load a plan (JSON or YAML), see what it will run and how long it
// takes, start it (the live simulation pauses), follow it, cancel it (finished runs are kept and the
// results so far are written), and download the results. Loading the same file again resumes it.
import { useEffect, useRef, useState } from "react";
import { rest } from "../lib/store";
import { durText } from "./SweepPanel";

interface PlanSweep { name: string; kind: string; runs: number; done: number; duration_s: number; att_model: string; labels: string[]; seeds: number; est_s: number }
interface PlanEstimate { id: string; name: string; note: string; runs: number; done: number; sim_days: number; workers: number; cpu: number; total_s: number; sweeps: PlanSweep[] }
interface PlanStatus {
  state: string; id?: string; name?: string; progress?: number; done?: number; total?: number; errors?: number; skipped?: number;
  sweep?: string | null; sweep_i?: number | null; sweeps?: number; running_runs?: string[]; elapsed_s?: number; eta_s?: number; workers?: number; error?: string | null;
}
interface PlanInfo { id: string; name: string; state: string; finished_utc: string; runs: number; done: number; wall_s: number }

export default function PlanPanel({ onDone }: { onDone: () => void }) {
  const [text, setText] = useState<string | null>(null);
  const [file, setFile] = useState("");
  const [workers, setWorkers] = useState<string>("plan");
  const [est, setEst] = useState<PlanEstimate | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [st, setSt] = useState<PlanStatus>({ state: "idle" });
  const [list, setList] = useState<PlanInfo[]>([]);
  const prev = useRef("idle");
  const input = useRef<HTMLInputElement>(null);

  const refresh = () => rest<PlanInfo[]>("GET", "/api/plan/list").then(setList).catch(() => {});
  useEffect(() => {
    refresh();
    let alive = true;
    const poll = () => rest<PlanStatus>("GET", "/api/plan/status").then((s) => {
      if (!alive) return;
      setSt(s);
      if ((prev.current === "running" || prev.current === "cancelling") && s.state !== "running" && s.state !== "cancelling") { refresh(); onDone(); }
      prev.current = s.state;
    }).catch(() => {});
    poll();
    const t = setInterval(poll, 2000);
    return () => { alive = false; clearInterval(t); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const body = (t: string) => ({ plan: t, workers: workers === "plan" ? undefined : Number(workers) });
  const estimate = async (t: string) => {
    setErr(null); setEst(null); setBusy(true);
    try { setEst(await rest<PlanEstimate>("POST", "/api/plan/estimate", body(t))); } catch (e) { setErr(String((e as Error).message)); }
    setBusy(false);
  };
  useEffect(() => { if (text) estimate(text); }, [workers]); // eslint-disable-line react-hooks/exhaustive-deps

  const load = (f: File | undefined) => {
    if (!f) return;
    setFile(f.name);
    f.text().then((t) => { setText(t); estimate(t); });
  };
  const start = async () => {
    if (!text) return;
    setErr(null); setBusy(true);
    try { await rest("POST", "/api/plan/start", body(text)); } catch (e) { setErr(String((e as Error).message)); }
    setBusy(false);
  };
  const running = st.state === "running" || st.state === "cancelling";

  return (
    <>
      <div className="pp-block">
        <div className="pgroup-name" style={{ padding: "0 0 4px" }}>SWEEP PLAN FROM A FILE</div>
        <input ref={input} type="file" accept=".json,.yaml,.yml" style={{ display: "none" }} onChange={(e) => { load(e.target.files?.[0]); e.target.value = ""; }} />
        <div className="pp-row">
          <button className="btn" disabled={running} onClick={() => input.current?.click()}>LOAD PLAN…</button>
          <span className="dim rsmall mono" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{file}</span>
        </div>
        {est && !running && (
          <div className="rsmall plan-est">
            <div><b>{est.name}</b></div>
            {est.note && <div className="dim">{est.note}</div>}
            <table className="grid plan-sw">
              <tbody>
                {est.sweeps.map((s) => (
                  <tr key={s.name} title={s.labels.join(", ")}>
                    <td>{s.name}</td>
                    <td className="mono">{s.done ? `${s.done}/` : ""}{s.runs}</td>
                    <td className="mono dim">{durText(s.duration_s)}</td>
                    <td className="mono dim">~{durText(s.est_s)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mono">
              {est.runs} runs · {est.sim_days.toFixed(0)} simulated days · <b>~{durText(est.total_s)}</b> on {est.workers} worker{est.workers > 1 ? "s" : ""}
              {est.done ? <span className="dim"> · {est.done} already done (resumes)</span> : null}
            </div>
            <div className="pp-row">
              <span className="dim">workers</span>
              <select className="vt-select" value={workers} onChange={(e) => setWorkers(e.target.value)}>
                <option value="plan">as in the plan</option>
                {Array.from({ length: est.cpu }, (_, k) => <option key={k} value={k + 1}>{k + 1}</option>)}
              </select>
              <span className="dim">of {est.cpu} cores</span>
            </div>
            <div className="dim pp-help">Runs use the configuration defaults plus the plan's overrides, not the live parameters. The live simulation pauses while the plan runs.</div>
            <button className="btn wide accent" disabled={busy} onClick={start}>▶ {est.done ? "RESUME" : "START"} PLAN</button>
          </div>
        )}
        {busy && !est && <div className="dim rsmall">checking the plan (the first check measures the speed, a few seconds)…</div>}
        {err && <div className="mono rsmall lv-red" style={{ whiteSpace: "pre-wrap" }}>{err}</div>}
        {running && (
          <div className="rprog">
            <div className="rprog-bar"><span style={{ width: `${(st.progress ?? 0) * 100}%` }} /></div>
            <div className="mono rsmall">
              {st.name} · sweep {st.sweep_i ?? "–"}/{st.sweeps}{st.sweep ? `: ${st.sweep}` : ""}<br />
              {st.done}/{st.total} runs{st.skipped ? ` (${st.skipped} from before)` : ""} · {((st.progress ?? 0) * 100).toFixed(0)} % · {durText(st.elapsed_s ?? 0)}
              {st.eta_s != null && ` · ETA ${durText(st.eta_s)}`}{st.errors ? ` · ${st.errors} failed` : ""}
            </div>
            <div className="plan-now mono rsmall dim">{(st.running_runs ?? []).map((r) => <div key={r}>▸ {r}</div>)}</div>
            <button className="btn wide" disabled={st.state === "cancelling"} onClick={() => rest("POST", "/api/plan/cancel").catch(() => {})}
              title="Stop now: finished runs are kept, the results so far are written, and loading the plan again resumes it">
              {st.state === "cancelling" ? "STOPPING…" : "STOP (KEEP RESULTS)"}
            </button>
          </div>
        )}
        {!running && st.state !== "idle" && (
          <div className={"mono rsmall " + (st.state === "done" && !st.error ? "pos" : "neg")} style={{ marginTop: 6 }}>
            last plan: {st.name} {st.state} · {st.done}/{st.total} runs{st.error ? ` · ${st.error}` : ""}
          </div>
        )}
      </div>
      {list.length > 0 && (
        <div className="pp-block">
          <div className="pgroup-name" style={{ padding: "0 0 4px" }}>PLAN RESULTS (runs/plans/)</div>
          <table className="grid rruns">
            <tbody>
              {list.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div>{p.name} <span className="dim">{p.state}</span></div>
                    <div className="dim mono rsmall">{(p.finished_utc ?? "").replace("T", " ").slice(0, 16)} · {p.done}/{p.runs} runs · {durText(p.wall_s ?? 0)} wall</div>
                  </td>
                  <td className="rbtns">
                    <a className="chip" href={`/api/plan/${p.id}/results.json`} download title="All runs with every summary metric (for analysis)">JSON</a>
                    <a className="chip" href={`/api/plan/${p.id}/results.csv`} download title="One row per run (spreadsheet)">CSV</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="dim pp-help">Each plan sweep also appears under STORED SWEEPS (averaged over seeds and the other grid parameters).</div>
        </div>
      )}
    </>
  );
}
