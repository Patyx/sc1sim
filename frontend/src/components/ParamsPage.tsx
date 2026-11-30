// Full parameter list (all entities, grouped, searchable, editable) and design presets.
import { useEffect, useMemo, useState } from "react";
import { api, rest, setUi, store, useVersion } from "../lib/store";
import { paramLabel } from "../lib/labels";
import { isModified, ParamRow } from "./Inspector";
import { hiddenParams } from "../lib/inspectorLayout";
import type { Param } from "../lib/types";

interface PresetInfo { name: string; file: string; saved_utc: string | null; n_params: number; note: string }

export default function ParamsPage() {
  useVersion();
  const [q, setQ] = useState("");
  const [onlyMod, setOnlyMod] = useState(false);
  const [onlyAssumed, setOnlyAssumed] = useState(false);
  const [onlyRestart, setOnlyRestart] = useState(false);
  const hidden = hiddenParams();                 // phase 11: config/inspector.yaml `hidden`
  const all = [...store.params.values()].filter((p) => !hidden.has(p.id));
  const nMod = all.filter(isModified).length;
  const filtered = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    return all.filter((p) => {
      if (onlyMod && !isModified(p)) return false;
      if (onlyAssumed && !p.assumed) return false;
      if (onlyRestart && !p.restart_required) return false;
      if (!words.length) return true;
      const ent = store.entities.get(p.entity)?.name ?? "";
      const hay = `${p.id} ${paramLabel(p)} ${p.description} ${p.group} ${ent}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, onlyMod, onlyAssumed, onlyRestart, store.params]);
  const byEnt = new Map<string, Param[]>();
  for (const p of filtered) {
    if (!byEnt.has(p.entity)) byEnt.set(p.entity, []);
    byEnt.get(p.entity)!.push(p);
  }
  const order = [...store.entities.keys()];
  const ents = [...byEnt.keys()].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const resetAll = async () => {
    if (!confirm(`Reset ${nMod} modified parameters to the default config?`)) return;
    for (const p of all.filter(isModified)) await api.setParam(p.id, p.default);
  };
  return (
    <div className="ppage">
      <div className="ppage-side">
        <div className="panel-title">PARAMETERS</div>
        <div className="pp-block">
          <input className="pinput pp-search" placeholder="search id, name, description…" value={q} autoFocus
            onChange={(e) => setQ(e.target.value)} />
          <div className="pp-filters">
            <button className={"chip" + (onlyMod ? " on" : "")} onClick={() => setOnlyMod(!onlyMod)}>MODIFIED ({nMod})</button>
            <button className={"chip" + (onlyAssumed ? " on" : "")} onClick={() => setOnlyAssumed(!onlyAssumed)}>ASSUMED</button>
            <button className={"chip" + (onlyRestart ? " on" : "")} onClick={() => setOnlyRestart(!onlyRestart)}>RESTART</button>
          </div>
          <div className="dim pp-count">{filtered.length} of {all.length} parameters · {ents.length} entities</div>
          <button className="btn wide" disabled={!nMod} onClick={resetAll}>RESET ALL MODIFIED TO DEFAULT</button>
          <button className="btn wide accent" onClick={() => api.restart()}>RESTART MISSION WITH CURRENT VALUES</button>
          <button className="btn wide" onClick={() => setUi({ page: "live" })}>← BACK TO LIVE VIEW</button>
        </div>
        <Presets nMod={nMod} />
        <div className="pp-block dim pp-help">
          Edit a value and press Enter. <b>MOD</b> marks values that differ from <span className="mono">config/*.yaml</span>;
          ↺ resets one. <b>RESTART</b> values (orbit, epoch, seed) apply on mission restart.
          Toggle ID / NAME in the inspector bar for variable ids or plain names.
        </div>
      </div>
      <div className="ppage-main">
        {ents.map((e) => {
          const ent = store.entities.get(e);
          const ps = byEnt.get(e)!;
          const nm = ps.filter(isModified).length;
          return (
            <section key={e} className="pp-ent">
              <div className="pp-ent-head">
                <span>{ent?.name ?? e}</span>
                <span className="mono dim">{e}</span>
                {nm > 0 && <span className="tag mod">{nm} MOD</span>}
              </div>
              {ps.map((p) => <ParamRow key={p.id} p={p} />)}
            </section>
          );
        })}
        {!ents.length && <div className="empty">No parameter matches.</div>}
      </div>
    </div>
  );
}

function Presets({ nMod }: { nMod: number }) {
  const [list, setList] = useState<PresetInfo[]>([]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const refresh = () => rest<PresetInfo[]>("GET", "/api/presets").then(setList).catch((e) => setMsg(String(e)));
  useEffect(() => { refresh(); }, []);
  const save = async () => {
    try {
      const r = await rest<{ name: string; n_params: number }>("POST", "/api/presets", { name: name.trim(), note });
      setMsg(`saved '${r.name}' (${r.n_params} modified parameters)`);
      setName(""); setNote("");
      refresh();
    } catch (e) { setMsg(String((e as Error).message)); }
  };
  const load = async (n: string) => {
    try {
      const r = await rest<{ applied: string[]; skipped: string[]; restart_required: string[] }>("POST", `/api/presets/${encodeURIComponent(n)}/load`);
      setMsg(`loaded '${n}': ${r.applied.length} changed` + (r.skipped.length ? `, ${r.skipped.length} skipped` : "") +
        (r.restart_required.length ? ` · ${r.restart_required.length} need a mission restart` : ""));
    } catch (e) { setMsg(String((e as Error).message)); }
  };
  const del = async (n: string) => {
    if (!confirm(`Delete preset '${n}'?`)) return;
    try { await rest("DELETE", `/api/presets/${encodeURIComponent(n)}`); refresh(); } catch (e) { setMsg(String((e as Error).message)); }
  };
  return (
    <div className="pp-block">
      <div className="pgroup-name" style={{ padding: "0 0 4px" }}>DESIGN PRESETS</div>
      <div className="dim pp-help">A preset stores the {nMod} values that differ from the default config. Loading one sets those and resets every other parameter to default.</div>
      <div className="pp-row">
        <input className="pinput" placeholder="preset name" value={name} onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && name.trim() && save()} />
        <button className="btn" disabled={!name.trim()} onClick={save}>SAVE</button>
      </div>
      <input className="pinput" placeholder="note (optional)" value={note} onChange={(e) => setNote(e.target.value)} style={{ width: "100%", marginTop: 4 }} />
      {msg && <div className="pp-msg">{msg}</div>}
      <table className="grid pp-presets">
        <tbody>
          {list.map((p) => (
            <tr key={p.file} title={p.note}>
              <td>{p.name}<div className="dim mono" style={{ fontSize: 9.5 }}>{p.saved_utc?.replace("T", " ").replace("Z", "") ?? ""} · {p.n_params} params</div></td>
              <td style={{ textAlign: "right" }}>
                <button className="chip" onClick={() => load(p.name)}>LOAD</button>
                <button className="chip" onClick={() => del(p.name)}>✕</button>
              </td>
            </tr>
          ))}
          {!list.length && <tr><td className="dim">No presets yet (files in presets/).</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
