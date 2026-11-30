import { Fragment, useEffect, useState } from "react";
import { api, rest, select, setChartChannels, setSettings, setUi, store, tm, tm1, useVersion } from "../lib/store";
import { channelText, fmtNum, fromDisp, paramDisplay, toDisp } from "../lib/format";
import { chName, pName } from "../lib/labels";
import { levelClass, levelOf } from "../lib/alarms";
import type { Channel, Param } from "../lib/types";
import { TorquerSwitches } from "./Viewer";
import LinkBudget from "./LinkBudget";
import { hiddenParams, layoutFor, sectionClass } from "../lib/inspectorLayout";
import { FOLDED, PINNED, TOGGLED, toggleIn, usePrefSet } from "../lib/prefs";

export default function Inspector() {
  useVersion();
  const toggled = usePrefSet(TOGGLED);     // phase 13: categories folded / unfolded against their default
  const folded = usePrefSet(FOLDED);       // phase 12: telemetry sections folded
  const pinned = usePrefSet(PINNED);       // phase 12: parameters pinned to the top
  const [query, setQuery] = useState("");
  const id = store.selected;
  const ent = store.entities.get(id);
  const bar = <InspectorBar id={ent ? id : null} query={query} setQuery={setQuery} />;
  if (!ent) return <div className="inspector">{bar}</div>;
  if (query.trim()) return <div className="inspector">{bar}<SearchResults q={query.trim()} /></div>;
  // phase 11 B: sections from config/inspector.yaml first (most important on top), then the rest by YAML group
  const layout = layoutFor(id);
  const hidden = hiddenParams();
  const params = [...store.params.values()].filter((p) => p.entity === id && !hidden.has(p.id));
  const pSecs = layout
    .map((s) => ({ s, ps: (s.params ?? []).map((k) => store.params.get(`${id}.${k}`)).filter((p): p is Param => !!p && !hidden.has(p.id)) }))
    .filter((x) => x.ps.length);
  const usedP = new Set(pSecs.flatMap((x) => x.ps.map((p) => p.id)));
  const groups = new Map<string, Param[]>();
  for (const p of params) {
    if (usedP.has(p.id)) continue;
    if (!groups.has(p.group)) groups.set(p.group, []);
    groups.get(p.group)!.push(p);
  }
  // phase 13: every parameter sits in a colour-coded category (layout sections, then YAML groups)
  const cats: Cat[] = [
    ...pSecs.map(({ s, ps }) => ({ key: s.section, label: s.section, color: s.color, desc: s.desc, ps })),
    ...[...groups.entries()].map(([g, ps]) => ({ key: "g:" + g, label: pSecs.length ? `other · ${g}` : g, color: groupColor(g), ps })),
  ];
  const chans = [...store.channels.values()].filter((c) => c.entity === id && c.group !== "internal");
  const cSecs = layout
    .map((s) => ({ s, cs: (s.channels ?? []).map((cid) => store.channels.get(cid)).filter((c): c is Channel => !!c && c.group !== "internal") }))
    .filter((x) => x.cs.length);
  const usedC = new Set(cSecs.flatMap((x) => x.cs.map((c) => c.id)));
  const restC = chans.filter((c) => !usedC.has(c.id));
  const parent = ent.parent ? store.entities.get(ent.parent) : null;
  const hasRestart = params.some((p) => p.restart_required);
  const nMod = params.filter(isModified).length;
  const pins = params.filter((p) => pinned.has(p.id));
  const fk = (name: string) => `${id}:${name}`;
  const isOpen = (key: string, i: number) => (i === 0) !== toggled.has(fk(key));   // default: first open, the rest folded
  const parameters = (
    <>
      <div className="section-title">PARAMETERS <span className="dim">{params.length}</span></div>
      {params.length === 0 && <div className="empty">No parameters.</div>}
      {pins.length > 0 && (
        <CatBlock cls="sec-pin" label="PINNED" open={isOpen("@pinned", 0)} onToggle={() => toggleIn(TOGGLED, fk("@pinned"))}
          n={pins.length} keys={pins.map((p) => pName(p))}>
          {pins.map((p) => <ParamRow key={"pin:" + p.id} p={p} />)}
        </CatBlock>
      )}
      {cats.map((c, i) => (
        <CatBlock key={c.key} cls={sectionClass(c.color)} label={c.label} open={isOpen(c.key, i)} onToggle={() => toggleIn(TOGGLED, fk(c.key))}
          n={c.ps.length} nMod={c.ps.filter(isModified).length} keys={c.desc ? [c.desc] : c.ps.map((p) => pName(p))}>
          {c.ps.map((p) => <ParamRow key={p.id} p={p} />)}
        </CatBlock>
      ))}
      {hasRestart && (
        <button className="btn wide accent" onClick={() => api.restart()}
          title="Restart the mission (MET 0) using the current parameter values">
          RESTART MISSION WITH THESE VALUES
        </button>
      )}
      {nMod > 0 && <div className="dim rsmall insp-modnote">{nMod} modified · ↺ in the bar resets them, the floppy saves them as the YAML defaults</div>}
    </>
  );
  const telemetry = (
    <>
      <div className="section-title">TELEMETRY <span className="dim">{usedC.size + restC.length}</span></div>
      {usedC.size + restC.length === 0 && <div className="empty">No channels on this entity.</div>}
      <table className="tm-table">
        <tbody>
          {cSecs.map(({ s, cs }) => (
            <Fragment key={"s:" + s.section}>
              <tr className={"tm-sec fold " + sectionClass(s.color)} onClick={() => toggleIn(FOLDED, fk("tm:" + s.section))}
                title="Click to fold / unfold (remembered)">
                <td colSpan={4}><span className="fold-mark">{folded.has(fk("tm:" + s.section)) ? "▸" : "▾"}</span>{s.section}</td></tr>
              {!folded.has(fk("tm:" + s.section)) && cs.map((c) => <TmRow key={s.section + ":" + c.id} c={c} />)}
            </Fragment>
          ))}
          {cSecs.length > 0 && restC.length > 0 && (
            <tr className="tm-sec fold sec-none" onClick={() => toggleIn(FOLDED, fk("tm:@other"))}>
              <td colSpan={4}><span className="fold-mark">{folded.has(fk("tm:@other")) ? "▸" : "▾"}</span>other</td></tr>
          )}
          {!folded.has(fk("tm:@other")) && restC.map((c) => <TmRow key={c.id} c={c} />)}
        </tbody>
      </table>
    </>
  );
  return (
    <div className={"inspector" + (store.settings.inspCompact ? " compact" : "")}>
      {bar}
      <div className="insp-head">
        <div className="insp-name">{ent.name}</div>
        <div className="insp-meta">
          <span className="tag">{ent.kind}</span>
          <span className="mono dim">{ent.id}</span>
          {parent && <span className="dim">in {parent.name}</span>}
          {nMod > 0 && <span className="tag mod" title="Parameters differing from the default config">{nMod} MODIFIED</span>}
        </div>
        {ent.description && <div className="insp-desc">{ent.description}</div>}
        <PanelHeader id={id} />
        <OverrideHeader id={id} />
        {id === "adcs" && <TorquerSwitches />}
        {LINK_ENTITIES[id] && <LinkBudget key={id} initial={LINK_ENTITIES[id]} />}
      </div>

      {store.settings.telemetryFirst ? <>{telemetry}{parameters}</> : <>{parameters}{telemetry}</>}
      {id === "adcs" && <AdcsHelp />}
    </div>
  );
}

interface Cat { key: string; label: string; color?: string; desc?: string; ps: Param[] }

/** Phase 13: a colour-coded, foldable parameter category; folded it shows its keywords. */
function CatBlock({ cls, label, open, onToggle, n, nMod = 0, keys, children }: {
  cls: string; label: string; open: boolean; onToggle: () => void; n: number; nMod?: number; keys: string[]; children: React.ReactNode;
}) {
  return (
    <div className={"pcat psec " + cls + (open ? " open" : " shut")}>
      <div className="pgroup-name psec-name fold" onClick={onToggle} title="Click to fold / unfold (remembered)">
        <span className="fold-mark">{open ? "▾" : "▸"}</span>{label}
        <span className="pcat-n">{n}{nMod > 0 ? ` · ${nMod} mod` : ""}</span>
      </div>
      {!open && <div className="pcat-keys" onClick={onToggle}>{keys.slice(0, 6).join(" · ")}{keys.length > 6 ? " …" : ""}</div>}
      {open && children}
    </div>
  );
}

/** YAML group -> category colour (same meaning as config/inspector.yaml). */
function groupColor(g: string): string {
  const s = g.toLowerCase();
  if (/power|mppt|eps|battery|load|stage/.test(s)) return "green";
  if (/therm|heat|temp|radiation/.test(s)) return "red";
  if (/radio|link|comms|queue|iono|antenna|rf|packet/.test(s)) return "violet";
  if (/mode|control|ops|manual|deploy|exposure/.test(s)) return "amber";
  if (/sensor|tuning|estimat|model|scene|check|fault/.test(s)) return "blue";
  return "grey";
}

/** Phase 13: the inspector's fixed bar: name, TRUTH / GROUND, search, compact, reset, save, hide. */
function InspectorBar({ id, query, setQuery }: { id: string | null; query: string; setQuery: (q: string) => void }) {
  const [busy, setBusy] = useState<string | null>(null);
  const ps = id ? [...store.params.values()].filter((p) => p.entity === id) : [];
  const mods = ps.filter(isModified);
  const name = id ? store.entities.get(id)?.name ?? id : "";
  const reset = async () => {
    if (!id || !mods.length || !confirm(`Reset the ${mods.length} modified parameters of ${name} to their defaults?`)) return;
    setBusy("resetting…");
    try { await rest("POST", `/api/entity/${encodeURIComponent(id)}/reset`); setBusy(null); } catch (e) { setBusy(String((e as Error).message)); }
  };
  const save = async () => {
    if (!id || !mods.length) return;
    const list = mods.map((p) => `  ${p.id} = ${paramDisplay(p)}`).join("\n");
    if (!confirm(`Write these ${mods.length} values of ${name} into the config YAML as the new defaults?\n\n${list}`)) return;
    setBusy("saving…");
    try {
      const r = await rest<{ files: string[] }>("POST", `/api/entity/${encodeURIComponent(id)}/save_defaults`);
      setBusy(`saved to ${r.files.join(", ")}`);
      setTimeout(() => setBusy(null), 3000);
    } catch (e) { setBusy(String((e as Error).message)); }
  };
  return (
    <div className="insp-bar">
      <div className="insp-bar-row">
        <span className="insp-bar-title">INSPECTOR</span>
        <span className="seg" title="Show variable ids or natural-language names">
          <button className={store.naming === "id" ? "on" : ""} onClick={() => setUi({ naming: "id" })}>ID</button>
          <button className={store.naming === "name" ? "on" : ""} onClick={() => setUi({ naming: "name" })}>NAME</button>
        </span>
        <span className="spacer" />
        <button className={"ib-btn" + (store.settings.inspCompact ? " on" : "")} title="Compact: hide descriptions and limits (hover a parameter to see them)"
          onClick={() => setSettings({ inspCompact: !store.settings.inspCompact })}>≡</button>
        <button className="ib-btn" disabled={!mods.length} title={`Reset ${mods.length} modified parameters of this entity to default`} onClick={reset}>↺</button>
        <button className="ib-btn" disabled={!mods.length} title={`Save ${mods.length} modified parameters of this entity as the new defaults (written into the config YAML)`} onClick={save}><FloppyIcon /></button>
      </div>
      <div className="insp-bar-row">
        <input className="pinput insp-search" placeholder="search parameters (id or name)" value={query} spellCheck={false}
          onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setQuery(""); }} />
        {query && <button className="ib-btn" title="Clear the search" onClick={() => setQuery("")}>✕</button>}
      </div>
      {busy && <div className="rsmall insp-busy">{busy}</div>}
    </div>
  );
}

/** Phase 13: parameters of every entity matching the search (id, natural name or description). */
function SearchResults({ q }: { q: string }) {
  const hidden = hiddenParams();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (p: Param) => {
    const hay = `${p.id} ${pName(p)} ${p.label ?? ""}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  };
  const hits = [...store.params.values()].filter((p) => !hidden.has(p.id) && hit(p)).slice(0, 80);
  const byEnt = new Map<string, Param[]>();
  for (const p of hits) { if (!byEnt.has(p.entity)) byEnt.set(p.entity, []); byEnt.get(p.entity)!.push(p); }
  return (
    <div className={"insp-results" + (store.settings.inspCompact ? " compact" : "")}>
      <div className="section-title">SEARCH <span className="dim">{hits.length}{hits.length === 80 ? "+" : ""}</span></div>
      {!hits.length && <div className="empty">No parameter matches “{q}”.</div>}
      {[...byEnt.entries()].map(([e, ps]) => (
        <div key={e} className="pgroup">
          <div className="pgroup-name fold" title="Open this entity" onClick={() => select(e)}>{store.entities.get(e)?.name ?? e} <span className="dim">{e}</span></div>
          {ps.map((p) => <ParamRow key={p.id} p={p} showEntity />)}
        </div>
      ))}
    </div>
  );
}

/** phase 10: what each ADCS setting does, at the bottom of the ADCS inspector. */
function AdcsHelp() {
  const ps = [...store.params.values()].filter((p) => p.entity === "adcs");
  const order = ["control", "manual", "ADCS tuning", "sensors", "power"];
  const groups = new Map<string, Param[]>();
  for (const p of ps) { if (!groups.has(p.group)) groups.set(p.group, []); groups.get(p.group)!.push(p); }
  const keys = [...groups.keys()].sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99);
  return (
    <div className="adcs-help">
      <div className="pgroup-name">HOW THE ADCS SETTINGS WORK</div>
      <p>Magnetorquers only make torque <b>across</b> the local magnetic field, never about the field line.
        Every mode works within that: the share of torque available about each body axis is shown as
        <i> authority</i>; rotation about the field line can only be removed as the field turns along the orbit.</p>
      <p><b>Modes.</b> off: no control. detumble: damp the body rate. level_hold / prograde / retrograde: keep the
        antenna (X) across the track and the camera (Z) pitched as set. manual: you command torque (TORQUE) or a body
        rate (SAS) about each body axis with the arrows or W/S, A/D, Q/E; releasing in SAS holds still.</p>
      <p><b>Controllers.</b> classic: SAS-style rate tracking (sas_tau) toward the attitude error (hold_gain, capped at
        slew_rate). field_aware: acts only across the field, drains spin along the field (fa_bleed) and fixes large
        errors with planned rotations (fa_plan_ratio). Both: higher gains = faster but more torquer use and more risk of
        chatter.</p>
      {keys.map((g) => (
        <div key={g} className="ah-group">
          <div className="ah-gname">{g.toUpperCase()}</div>
          {groups.get(g)!.map((p) => (
            <div key={p.id} className="ah-row"><span className="mono">{p.id.slice(5)}</span><span>{p.description}</span></div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** phase 11: entities that show the link budget waterfall (and which direction first). */
const LINK_ENTITIES: Record<string, "dl" | "ul"> = { radio: "dl", gs: "dl", "gs.rf": "dl", link: "dl", antenna: "dl" };

export const isModified = (p: Param) => JSON.stringify(p.value) !== JSON.stringify(p.default);

/** Phase 5: manual overrides (thruster vat.manual, battery heater battery.heater_mode) as an AUTO / ON / OFF control. */
const OVERRIDES: Record<string, { param: string; label: string; state: () => string }> = {
  vat: { param: "vat.manual", label: "THRUSTER",
    state: () => `${tm1("eps.load_vat.p_batt") > 1e-4 ? "firing" : Math.round(tm1("ops.vat_state")) === 2 ? `waiting (cos ${tm1("ops.vat_prograde_cos").toFixed(2)})` : "idle"} · ${tm1("ops.vat_pulses").toFixed(0)} pulses · ΔV ${fmtNum(tm1("ops.vat_dv") * 1000)} mm/s` },
  battery: { param: "battery.heater_mode", label: "HEATER",
    state: () => `${tm1("thermal.heater_on") > 0.5 ? "ON" : "OFF"} · ${fmtNum(tm1("eps.load_heater.p_batt") * 1000)} mW` },
};
function OverrideHeader({ id }: { id: string }) {
  const o = OVERRIDES[id];
  const p = o && store.params.get(o.param);
  if (!o || !p || !p.options) return null;
  return (
    <div className="panel-ctl override">
      <span className="dim">{o.label}</span>
      <span className="seg big" title={p.description}>
        {p.options.map((x) => (
          <button key={x} className={p.value === x ? "on ov-" + x : ""} onClick={() => api.setParam(p.id, x)}>{x.toUpperCase()}</button>
        ))}
      </span>
      <span className="mono rsmall">{o.state()}</span>
    </div>
  );
}

/** Panels (faces / wings): a visible on/off control and the power of the panel and its MPPT. */
function PanelHeader({ id }: { id: string }) {
  const en = store.params.get(`${id}.enabled`);
  if (!en || !(id.startsWith("face.") || id.startsWith("wing."))) return null;
  const key = id.replace(".", "_").replace(/^face_/, "");
  const sides = id.startsWith("wing.") ? [`eps.panel_${key}_outer.p_out`, `eps.panel_${key}_inner.p_out`] : [`eps.panel_${key}.p_out`];
  const mppt = String(store.params.get(`${id}.mppt`)?.value ?? "");
  const mk = mppt.replace("mppt.", "");
  const mW = (cid: string) => fmtNum(tm1(cid) * 1000);
  const panelP = sides.reduce((a, c) => a + (tm1(c) || 0), 0);
  const avs = sides.map((c) => c.replace(/\.p_out$/, ".p_avail"));          // phase 25: available (before curtailment)
  const hasAv = avs.every((c) => store.channels.has(c));
  const panelAv = hasAv ? avs.reduce((a, c) => a + (tm1(c) || 0), 0) : panelP;
  return (
    <div className="panel-ctl">
      <button className={"bigtoggle" + (en.value ? " on" : "")} onClick={() => api.setParam(en.id, !en.value)}
        title="Connect / disconnect this panel from its MPPT">
        {en.value ? "● PANEL ON" : "○ PANEL OFF"}
      </button>
      <div className="panel-pw">
        <div title="What the cells can give now (before curtailment when the battery is full); used = what the EPS takes">
          <span className="dim">available</span> <b className="num">{fmtNum(panelAv * 1000)}</b> <span className="dim">mW · used</span> <span className="num">{fmtNum(panelP * 1000)}</span>
        </div>
        {sides.length > 1 && (
          <div className="dim num">available: outer {mW(hasAv ? avs[0] : sides[0])} · inner {mW(hasAv ? avs[1] : sides[1])} mW</div>
        )}
        {mppt && store.channels.has(`eps.mppt_${mk}.p_out`) && (
          <div>
            <span className="dim">{mppt}</span> in <b className="num">{mW(`eps.mppt_${mk}.p_in`)}</b> → out{" "}
            <b className="num">{mW(`eps.mppt_${mk}.p_out`)}</b> <span className="dim">mW</span>
            {store.channels.has(`eps.mppt_${mk}.p_avail`) && <span className="dim"> (available {mW(`eps.mppt_${mk}.p_avail`)})</span>}
          </div>
        )}
      </div>
    </div>
  );
}

/** phase 10 / 13: sliders only where dragging makes sense: the ADCS control, manual and tuning knobs
 *  (gains, time constants, rates, angles you trim by feel). */
const SLIDER_GROUPS = new Set(["control", "manual", "ADCS tuning"]);
function sliderable(p: Param) {
  return p.entity === "adcs" && SLIDER_GROUPS.has(p.group) && (p.type === "float" || p.type === "int")
    && p.min !== null && p.max !== null && p.max > p.min && typeof p.value === "number";
}

function ParamSlider({ p, onCommit, onDraft }: { p: Param; onCommit: (v: Param["value"]) => void; onDraft: (s: string | null) => void }) {
  const lo = toDisp(p.min as number, p.scale, p.offset), hi = toDisp(p.max as number, p.scale, p.offset);
  const log = lo > 0 && hi / lo >= 50;                 // wide ranges: logarithmic slider
  const toPos = (x: number) => (log ? Math.log(x / lo) / Math.log(hi / lo) : (x - lo) / (hi - lo)) * 1000;
  const fromPos = (t: number) => { const f = t / 1000; return log ? lo * Math.pow(hi / lo, f) : lo + f * (hi - lo); };
  const cur = toDisp(p.value as number, p.scale, p.offset);
  const [pos, setPos] = useState<number | null>(null);
  const fmt = (x: number) => (p.type === "int" ? String(Math.round(x)) : String(+x.toPrecision(3)));
  const done = () => {
    if (pos === null) return;
    const x = fromPos(pos);
    onCommit(p.type === "int" ? Math.round(x) : fromDisp(+x.toPrecision(3), p.scale, p.offset));
    setPos(null);
    onDraft(null);
  };
  return (
    <input type="range" className="pslider" min={0} max={1000} step={1} value={pos ?? Math.max(0, Math.min(1000, toPos(cur)))}
      title={log ? "logarithmic slider" : "slider"}
      onChange={(e) => { setPos(+e.target.value); onDraft(fmt(fromPos(+e.target.value))); }}
      onPointerUp={done} onKeyUp={done} onBlur={done} />
  );
}

export function ParamRow({ p, showEntity = false }: { p: Param; showEntity?: boolean }) {
  const pinned = usePrefSet(PINNED);
  const [draft, setDraft] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => setDraft(null), [p.rev]);
  const commit = async (value: Param["value"]) => {
    const r = await api.setParam(p.id, value);
    setErr(r.ok ? null : r.error ?? "error");
    if (r.ok) setDraft(null);
  };
  const lim =
    p.min !== null && p.max !== null && (p.type === "float" || p.type === "int" || p.type === "vec")
      ? `${+toDisp(p.min, p.scale, p.offset).toPrecision(3)} … ${+toDisp(p.max, p.scale, p.offset).toPrecision(3)}`
      : "";
  const changed = isModified(p);

  let input: JSX.Element;
  if (p.type === "bool") {
    input = (
      <button className={"toggle" + (p.value ? " on" : "")} onClick={() => commit(!p.value)}>
        {p.value ? "ON" : "OFF"}
      </button>
    );
  } else if (p.type === "enum") {
    input = (
      <select value={String(p.value)} onChange={(e) => commit(e.target.value)}>
        {p.options?.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    );
  } else {
    const shown = draft ?? paramDisplay(p);
    const parse = (): Param["value"] | null => {
      if (p.type === "str") return shown;
      if (p.type === "vec") {
        const xs = shown.split(/[,\s]+/).filter(Boolean).map(Number);
        return xs.some(isNaN) ? null : xs.map((x) => fromDisp(x, p.scale, p.offset));
      }
      const x = Number(shown);
      return isNaN(x) ? null : p.type === "int" ? Math.round(x) : fromDisp(x, p.scale, p.offset);
    };
    input = (
      <input className={"pinput" + (draft !== null ? " dirty" : "")} value={shown} spellCheck={false}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            const v = parse();
            if (v === null) setErr("not a number");
            else commit(v);
          } else if (e.key === "Escape") { setDraft(null); setErr(null); }
        }}
        onBlur={() => { if (draft !== null) { const v = parse(); if (v !== null) commit(v); } }} />
    );
  }
  return (
    <div className={"prow" + (changed ? " modified" : "")} title={`${p.id}\n${p.description}`}>
      <div className="prow-top">
        <span className="pkey" title={`${pName(p)}\n${p.id}\n${p.description}`}>{showEntity && store.naming === "id" ? p.id : pName(p)}</span>
        {changed && <span className="tag mod" title={`Modified; default ${paramDisplay(p, p.default)}`}>MOD</span>}
        {p.assumed && <span className="tag warn" title="ASSUMED placeholder value">ASSUMED</span>}
        {p.restart_required && <span className="tag" title="Applies on mission restart">RESTART</span>}
        {changed && (
          <button className="reset" title={`Reset to default (${paramDisplay(p, p.default)})`} onClick={() => commit(p.default)}>↺</button>
        )}
        <button className={"pin" + (pinned.has(p.id) ? " on" : "")} title={pinned.has(p.id) ? "Unpin" : "Pin to the top of this inspector (remembered)"}
          onClick={() => toggleIn(PINNED, p.id)}>⤒</button>
      </div>
      <div className="prow-ctl">
        {input}
        <span className="unit">{p.display_unit !== "-" ? p.display_unit : ""}</span>
      </div>
      {sliderable(p) && <ParamSlider p={p} onCommit={commit} onDraft={setDraft} />}
      <div className="prow-foot">
        <span className="pdesc">{store.naming === "name" ? p.id : p.description}</span>
        <span className="plim">{lim}</span>
      </div>
      {err && <div className="perr">{err}</div>}
    </div>
  );
}

function TmRow({ c }: { c: Channel }) {
  let v = tm(c.id) ?? [];
  if (c.id === "adcs.css") {             // phase 12: only the configured photodiodes
    const n = String(store.params.get("adcs.css_axes")?.value ?? "").split(",").filter((x) => x.trim()).length;
    if (n > 0) v = v.slice(0, n);
  }
  const dimmed = !store.truthView && c.truth_only;
  const charted = store.chartChannels.includes(c.id);
  const toggleChart = () => {
    const cur = store.chartChannels;
    setChartChannels(charted ? cur.filter((x) => x !== c.id) : [...cur, c.id].slice(-8));
  };
  const lv = c.size === 1 ? levelOf(c.id, v[0]) : 0;
  return (
    <tr className={(dimmed ? "dimmed " : "") + levelClass(lv)} title={`${c.id}\n${c.description}${c.truth_only ? "\n(truth only)" : ""}`}>
      <td className="tm-name" title={`${chName(c, c.id)}\n${c.id}\n${c.description}`}>
        {chName(c, c.id, true)}
        {c.truth_only && <span className="truth">T</span>}
      </td>
      <td className="tm-val num">
        {c.size === 1 ? channelText(c, v[0]) : (
          <span className="vec">
            {v.map((x, k) => (
              <span key={k}><i>{c.labels?.[k] ?? k}</i>{channelText(c, x)}</span>
            ))}
          </span>
        )}
      </td>
      <td className="tm-unit">{c.kind === "float" && c.display_unit !== "-" ? c.display_unit : ""}</td>
      <td>
        {c.size === 1 && c.kind !== "enum" && (
          <button className={"chart-btn" + (charted ? " on" : "")} title="Plot in strip chart" onClick={toggleChart}>∿</button>
        )}
      </td>
    </tr>
  );
}

/** phase 20: floppy-disk save icon. */
function FloppyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" style={{ display: "block" }}>
      <path d="M1.5 1.5h7l2 2v7h-9z" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <rect x="3.3" y="1.5" width="4.4" height="2.8" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="3" y="6.4" width="6" height="4.1" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
