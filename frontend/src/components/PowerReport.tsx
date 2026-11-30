// Phase 7: power budget report per mission mode (GET /api/report/power, phase7-ops backend).
// The table is built generically from the response, so extra fields show up as extra columns.
import { useEffect, useState } from "react";
import { rest, setUi, store, tm1 } from "../lib/store";
import { DEG, fmtNum } from "../lib/format";
import { download } from "../lib/plot";
import PowerFlow from "./PowerFlow";      // phase 12

type Row = Record<string, unknown>;
interface Report { modes?: Row[]; rows?: Row[]; beta?: number; beta_deg?: number; eclipse_fraction?: number; units?: Record<string, string>; [k: string]: unknown }

const KNOWN = ["mode", "name"];
const isNum = (x: unknown): x is number => typeof x === "number" && isFinite(x);

export default function PowerReport() {
  const [rep, setRep] = useState<Report | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const load = () => rest<Report>("GET", "/api/report/power").then((r) => { setRep(r); setErr(null); })
    .catch((e) => setErr(String((e as Error).message) === "404" ? "Power report not available on this server (needs the phase7-ops backend)." : String(e)));
  useEffect(() => { load(); }, []);
  const rows: Row[] = rep ? (rep.modes ?? rep.rows ?? []) : [];
  // flatten loads {name: value} or [{name, value|power}] into columns "load: name"
  const flat = rows.map((r) => {
    const o: Row = {};
    for (const [k, v] of Object.entries(r)) {
      if (k === "loads" && v && typeof v === "object") {
        const ent = Array.isArray(v) ? (v as Row[]).map((x) => [String(x.load ?? x.name ?? x.id), x.p_battery_mw ?? x.value ?? x.power] as [string, unknown]) : Object.entries(v as Row);
        for (const [n, x] of ent) o[`load: ${n}`] = x;
      } else o[k] = v;
    }
    return o;
  });
  // mode / name, then the totals and margin, then the individual loads
  const rank = (c: string) => (KNOWN.includes(c) ? 0 : c.startsWith("load") ? 2 : 1);
  const cols = [...new Set(flat.flatMap((r) => Object.keys(r)))].sort((a, b) => rank(a) - rank(b));
  const units: Record<string, string> = rep?.units ?? Object.fromEntries(cols.filter((c) => /_mw$|^load:/.test(c)).map((c) => [c, "mW"]).concat(cols.filter((c) => /_mwh$/.test(c)).map((c) => [c, "mWh"])));
  const marginKey = cols.find((c) => /margin/i.test(c));
  const consKey = cols.find((c) => /consum|total/i.test(c));
  const cls = (r: Row) => {
    const m = marginKey ? r[marginKey] : undefined;
    if (!isNum(m)) return "";
    const c = consKey && isNum(r[consKey]) ? Math.abs(r[consKey] as number) : 0;
    return m < 0 ? "pr-neg" : c && m < 0.1 * c ? "pr-low" : "pr-ok";
  };
  const beta = rep?.beta_deg ?? (isNum(rep?.beta) ? (rep!.beta as number) * DEG : tm1("env.beta") * DEG);
  const ecl = rep?.eclipse_fraction;
  const csv = () => {
    const head = cols.map((c) => (units[c] ? `${c} [${units[c]}]` : c));
    const lines = [head.join(","), ...flat.map((r) => cols.map((c) => JSON.stringify(r[c] ?? "")).join(","))];
    lines.push("", `beta_deg,${beta}`, `eclipse_fraction,${ecl ?? ""}`);
    download("power_budget.csv", lines.join("\n") + "\n");
  };
  return (
    <div className="report printable">
      <div className="report-bar noprint">
        <span className="pgroup-name">POWER BUDGET</span>
        <button className="chip" onClick={load}>⟳ REFRESH</button>
        <button className="chip" onClick={csv} disabled={!rows.length}>CSV ⤓</button>
        <button className="chip" onClick={() => window.print()} disabled={!rows.length}>PRINT</button>
        <span className="spacer" />
        <button className="chip" onClick={() => setUi({ page: "live" })}>← LIVE</button>
      </div>
      <h2>SpaceCoffee-1 power budget per mission mode</h2>
      <div className="report-meta">
        Beta angle <b>{isNum(beta) ? beta.toFixed(1) : "—"}°</b> · eclipse fraction <b>{isNum(ecl) ? `${(ecl * 100).toFixed(1)} %` : "—"}</b>
        {isNum(rep?.generation_avg_mw) && <> · generation (orbit average) <b>{fmtNum(rep!.generation_avg_mw as number)} mW</b>{rep?.generation_note ? <span className="dim"> ({String(rep.generation_note)})</span> : null}</>}
        {" "}· MET {store.state ? (store.state.met / 3600).toFixed(2) : "—"} h · parameters as currently set
      </div>
      <div className="pgroup-name" style={{ marginTop: 8 }}>LIVE POWER FLOW</div>
      <PowerFlow />
      <div className="pgroup-name" style={{ marginTop: 8 }}>PER MODE</div>
      {err && <div className="empty">{err}</div>}
      {rows.length > 0 && (
        <table className="grid report-table">
          <thead><tr>{cols.map((c) => <th key={c}>{c}{units[c] ? ` [${units[c]}]` : ""}</th>)}</tr></thead>
          <tbody>
            {flat.map((r, i) => (
              <tr key={i} className={cls(r)}>
                {cols.map((c) => <td key={c} className={isNum(r[c]) ? "num" : ""}>{isNum(r[c]) ? fmtNum(r[c] as number) : String(r[c] ?? "")}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="dim rsmall report-key">Row colour by margin: green = positive, amber = positive but below 10 % of consumption, red = negative.</div>
    </div>
  );
}
