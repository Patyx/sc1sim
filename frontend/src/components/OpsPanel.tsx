// Bottom-bar OPS tab for the mission sequencer (docs/contracts/ops.md, branch
// phase3-ops). Tolerant of the endpoint being absent: shows a notice instead.
import { useEffect, useState } from "react";
import { rest, setOps, store, useVersion } from "../lib/store";
import { DEG, fmtDur, fmtMet, fmtUtc } from "../lib/format";
import { DownlinkItems } from "./Downlink";
import type { OpsArg, OpsCommandDef, OpsFault, OpsState } from "../lib/types";

const STATE_CLS: Record<string, string> = {
  pending_uplink: "st-standby", uplinked: "st-active", executed: "pos", failed: "lv-red", cancelled: "zero",
};

/** Parse a MET text: seconds, "hh:mm:ss", "Nd hh:mm:ss", or "+600" relative to now. */
function parseMet(s: string, now: number): number | null {
  s = s.trim();
  if (!s) return null;
  const rel = s.startsWith("+");
  if (rel) s = s.slice(1);
  let d = 0;
  const md = s.match(/^(\d+)\s*d\s*(.*)$/);
  if (md) { d = +md[1]; s = md[2]; }
  const parts = s ? s.split(":").map(Number) : [0];
  if (parts.some(isNaN)) return NaN;
  let sec = 0;
  for (const p of parts) sec = sec * 60 + p;
  if (parts.length === 1 && !md) sec = parts[0];
  sec += d * 86400;
  return rel ? now + sec : sec;
}

export default function OpsPanel() {
  useVersion();
  const [err, setErr] = useState<string | null>(null);
  // poll when the WebSocket does not carry `ops`
  useEffect(() => {
    let alive = true;
    const poll = () => {
      if (store.opsAvailable && store.slow?.ops) return;
      rest<OpsState>("GET", "/api/ops").then((o) => alive && setOps(o, true)).catch(() => alive && setOps(null, false));
    };
    poll();
    const t = setInterval(poll, 2000);
    return () => { alive = false; clearInterval(t); };
  }, []);
  const ops = store.ops;
  if (store.opsAvailable === false || (!ops && store.opsAvailable !== null)) {
    return (
      <div className="empty" style={{ padding: 16 }}>
        Mission sequencer not available on this server (GET /api/ops). It comes with the ops module (branch <span className="mono">phase3-ops</span>);
        this panel activates automatically once that is merged.
        <NextPasses />
      </div>
    );
  }
  if (!ops) return <div className="empty">Loading sequencer…</div>;
  const met = store.state?.met ?? 0;
  const modeName = ops.modes.find((m) => m.id === ops.mode)?.name ?? ops.mode;
  const cancel = async (id: string | number) => {
    try { await rest("DELETE", `/api/ops/command/${encodeURIComponent(String(id))}`); setErr(null); } catch (e) { setErr(String((e as Error).message)); }
  };
  const sched = [...ops.schedule].reverse();
  return (
    <div className="ops">
      <div className="ops-col ops-left">
        <div className="ops-mode">
          <span className="dim">MODE</span> <b>{modeName.toUpperCase()}</b>
          {typeof (ops as unknown as { mode_time?: number }).mode_time === "number" && (
            <span className="dim mono"> for {fmtDur((ops as unknown as { mode_time: number }).mode_time)}</span>
          )}
        </div>
        <div className="ops-modes">
          {ops.modes.map((m) => <span key={m.id} className={"chip" + (m.id === ops.mode ? " on" : "")} title={m.id}>{m.name}</span>)}
        </div>
        <div className="dim mono rsmall" style={{ marginTop: 4 }}>
          last contact {ops.ground.last_contact_met == null ? "never" : `${fmtMet(ops.ground.last_contact_met)} (${fmtDur(ops.ground.age_s ?? 0)} ago)`}
        </div>
        <Composer commands={ops.commands} modes={ops.modes} met={met} onErr={setErr} />
        {err && <div className="perr">{err}</div>}
      </div>
      <div className="ops-col ops-mid">
        {ops.faults !== undefined && ops.faults !== null && <FaultsPanel faults={ops.faults} met={met} onErr={setErr} />}
        <div className="pgroup-name">SCHEDULE ({ops.schedule.length})</div>
        <table className="grid ops-sched">
          <thead><tr><th>ID</th><th>COMMAND</th><th>ARGS</th><th>EXEC MET</th><th>VIA</th><th>STATE</th><th /></tr></thead>
          <tbody>
            {sched.map((c) => (
              <tr key={String(c.id)} title={(c as unknown as { error?: string }).error ?? ""}>
                <td className="num dim">{String(c.id)}</td>
                <td>{c.command}</td>
                <td className="mono rsmall">{Object.entries(c.args ?? {}).map(([k, v]) => `${k}=${JSON.stringify(v)}`).join(" ")}</td>
                <td className="num">{c.exec_met == null ? "now" : fmtMet(c.exec_met)}</td>
                <td className="dim">{c.via}</td>
                <td><span className={"ov-st " + (STATE_CLS[c.state] ?? "")}>{c.state.replace("_", " ")}</span></td>
                <td>{(c.state === "pending_uplink" || c.state === "uplinked") && <button className="chip" onClick={() => cancel(c.id)}>cancel</button>}</td>
              </tr>
            ))}
            {!sched.length && <tr><td colSpan={7} className="dim">No commands.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="ops-col ops-right">
        <div className="pgroup-name">DOWNLINK QUEUE ({ops.queue.length})</div>
        <DownlinkItems max={12} />
        {!ops.queue.length && <div className="dim rsmall">Queue empty.</div>}
        <NextPasses />
      </div>
    </div>
  );
}

/** Phase 11 C: fault injection panel: active faults (truth only) with clear, and a quick inject. */
function FaultsPanel({ faults, met, onErr }: { faults: OpsFault[]; met: number; onErr: (e: string | null) => void }) {
  const keys = [...store.params.values()].filter((p) => p.entity === "faults" && p.group !== "fault settings");
  const [key, setKey] = useState(keys[0]?.id.slice(7) ?? "");
  const [value, setValue] = useState("");
  const [dur, setDur] = useState("");
  const p = store.params.get(`faults.${key}`);
  const send = async (command: string, args: Record<string, unknown>) => {
    try { await rest("POST", "/api/ops/command", { command, args, exec_met: null, via: "direct" }); onErr(null); }
    catch (e) { onErr(String((e as Error).message)); }
  };
  return (
    <div className="faults">
      <div className="pgroup-name">FAULTS <span className="dim">sim-side · truth only · {faults.length} active</span>
        {faults.length > 0 && <button className="chip" onClick={() => send("clear_fault", { fault: "all" })}>clear all</button>}
      </div>
      {faults.map((f) => (
        <div key={f.fault} className="flt-row" title={store.params.get(`faults.${f.fault}`)?.description ?? ""}>
          <span className="flt-dot" /> <b className="mono">{f.fault}</b> <span className="mono">{f.value}</span>
          <span className="dim mono rsmall">since {fmtMet(f.since_met)}{f.until_met != null ? ` · ends in ${fmtDur(Math.max(0, f.until_met - met))}` : ""}</span>
          <button className="chip" onClick={() => send("clear_fault", { fault: f.fault })}>clear</button>
        </div>
      ))}
      {!faults.length && <div className="dim rsmall">No faults injected.</div>}
      <div className="ops-arg flt-inject">
        <select className="vt-select" value={key} onChange={(e) => { setKey(e.target.value); setValue(""); }}>
          {keys.map((k) => <option key={k.id} value={k.id.slice(7)}>{k.id.slice(7)}</option>)}
        </select>
        {p?.options ? (
          <select className="vt-select" value={value || p.options.find((o) => o !== p.default) || ""} onChange={(e) => setValue(e.target.value)}>
            {p.options.filter((o) => o !== p.default).map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        ) : p?.type !== "bool" ? (
          <input className="pinput" style={{ width: 60 }} placeholder={p?.display_unit ?? ""} value={value} onChange={(e) => setValue(e.target.value)} />
        ) : null}
        <input className="pinput" style={{ width: 64 }} placeholder="for s" title="Duration in seconds (empty = until cleared)" value={dur} onChange={(e) => setDur(e.target.value)} />
        <button className="btn accent" onClick={() => send("inject_fault", {
          fault: key, value: p?.options ? (value || p.options.find((o) => o !== p.default)) : value, duration: dur ? Number(dur) : 0,
        })}>INJECT</button>
      </div>
      <div className="dim rsmall">Timed faults: use the command composer (Inject fault, AT MET).</div>
    </div>
  );
}

function NextPasses() {
  const slow = store.slow;
  const t = store.state?.t ?? 0;
  const met0 = store.state ? store.state.t - store.state.met : 0;
  if (!slow) return null;
  return (
    <>
      <div className="pgroup-name" style={{ marginTop: 8 }}>NEXT PASSES (uplink possible while the link is up)</div>
      <table className="grid">
        <tbody>
          {slow.passes.slice(0, 5).map((p) => {
            const live = t >= p.aos && t <= p.los;
            return (
              <tr key={p.aos} className={live ? "live" : ""}>
                <td className="num">{fmtUtc(p.aos, false)}</td>
                <td className="num dim">MET {fmtMet(p.aos - met0)}</td>
                <td className="num">{live ? "IN VIEW" : `in ${fmtDur(p.aos - t)}`}</td>
                <td className="num">{fmtDur(p.duration)}</td>
                <td className="num">{(p.max_el * DEG).toFixed(0)}°</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

function Composer({ commands, modes, met, onErr }: { commands: OpsCommandDef[]; modes: { id: string; name: string }[]; met: number; onErr: (e: string | null) => void }) {
  const [cmd, setCmd] = useState(commands[0]?.id ?? "");
  const [args, setArgs] = useState<Record<string, string>>({});
  const [when, setWhen] = useState<"now" | "at">("now");
  const [at, setAt] = useState("");
  const [via, setVia] = useState<"uplink" | "direct">("uplink");
  const [ok, setOk] = useState<string | null>(null);
  const def = commands.find((c) => c.id === cmd);
  const argVal = (a: OpsArg & { default?: unknown }) => args[a.name] ?? (a.default !== undefined && a.default !== null ? String(a.default) : a.options?.[0] ?? "");
  const conv = (a: OpsArg, s: string): unknown => {
    if (a.type === "int") return Math.round(Number(s));
    if (a.type === "float") return Number(s);
    if (a.type === "any") { try { return JSON.parse(s); } catch { return s; } }
    return s;
  };
  const send = async () => {
    if (!def) return;
    let exec: number | null = null;
    if (when === "at") {
      const v = parseMet(at, met);
      if (v === null || isNaN(v)) { onErr("mission time: seconds, hh:mm:ss, Nd hh:mm:ss, or +seconds from now"); return; }
      exec = v;
    }
    const a: Record<string, unknown> = {};
    for (const x of def.args) a[x.name] = conv(x, argVal(x));
    try {
      const r = await rest<{ id: string | number }>("POST", "/api/ops/command", { command: cmd, args: a, exec_met: exec, via });
      onErr(null);
      setOk(`queued #${r.id}`);
    } catch (e) { onErr(String((e as Error).message)); setOk(null); }
  };
  return (
    <div className="ops-comp">
      <div className="pgroup-name">COMMAND</div>
      <select className="vt-select" value={cmd} onChange={(e) => { setCmd(e.target.value); setArgs({}); }}>
        {commands.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      {def?.args.map((a) => (
        <div key={a.name} className="ops-arg">
          <span className="mono">{a.name}</span>
          {a.options || (a.name === "mode" && cmd === "set_mode") ? (
            <select className="vt-select" value={argVal(a)} onChange={(e) => setArgs({ ...args, [a.name]: e.target.value })}>
              {(a.options ?? modes.map((m) => m.id)).map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : (
            <input className="pinput" value={argVal(a)} onChange={(e) => setArgs({ ...args, [a.name]: e.target.value })} />
          )}
          <span className="dim mono rsmall">{a.unit && a.unit !== "-" ? a.unit : a.type}</span>
        </div>
      ))}
      <div className="ops-arg">
        <span className="seg">
          <button className={when === "now" ? "on" : ""} onClick={() => setWhen("now")}>NOW</button>
          <button className={when === "at" ? "on" : ""} onClick={() => setWhen("at")}>AT MET</button>
        </span>
        {when === "at" && <input className="pinput" placeholder="e.g. 1d 02:30:00 or +600" value={at} onChange={(e) => setAt(e.target.value)} />}
      </div>
      <div className="ops-arg">
        <span className="seg">
          <button className={via === "uplink" ? "on" : ""} title="Wait for the next pass with uplink" onClick={() => setVia("uplink")}>UPLINK</button>
          <button className={via === "direct" ? "on" : ""} title="Operator god mode: deliver immediately" onClick={() => setVia("direct")}>DIRECT</button>
        </span>
        <button className="btn accent" onClick={send}>SEND</button>
        {ok && <span className="mono rsmall pos">{ok}</span>}
      </div>
    </div>
  );
}
