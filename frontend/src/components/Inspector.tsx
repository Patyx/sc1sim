import { useEffect, useState } from "react";
import { api, setChartChannels, setSettings, setTruthView, store, tm, tm1, useVersion } from "../lib/store";
import { channelText, fmtNum, fromDisp, paramDisplay, toDisp } from "../lib/format";
import { chName, pName } from "../lib/labels";
import { levelClass, levelOf } from "../lib/alarms";
import type { Channel, Param } from "../lib/types";
import { TorquerSwitches } from "./Viewer";

export default function Inspector() {
  useVersion();
  const id = store.selected;
  const ent = store.entities.get(id);
  if (!ent) return <div className="inspector"><div className="panel-title">INSPECTOR</div></div>;
  const params = [...store.params.values()].filter((p) => p.entity === id);
  const groups = new Map<string, Param[]>();
  for (const p of params) {
    if (!groups.has(p.group)) groups.set(p.group, []);
    groups.get(p.group)!.push(p);
  }
  const chans = [...store.channels.values()].filter((c) => c.entity === id && c.group !== "internal");
  const parent = ent.parent ? store.entities.get(ent.parent) : null;
  const hasRestart = params.some((p) => p.restart_required);
  const nMod = params.filter(isModified).length;
  const parameters = (
    <>
      <div className="section-title">PARAMETERS <span className="dim">{params.length}</span></div>
      {params.length === 0 && <div className="empty">No parameters.</div>}
      {[...groups.entries()].map(([g, ps]) => (
        <div key={g} className="pgroup">
          <div className="pgroup-name">{g}</div>
          {ps.map((p) => <ParamRow key={p.id} p={p} />)}
        </div>
      ))}
      {hasRestart && (
        <button className="btn wide accent" onClick={() => api.restart()}
          title="Restart the mission (MET 0) using the current parameter values">
          RESTART MISSION WITH THESE VALUES
        </button>
      )}

    </>
  );
  const telemetry = (
    <>
      <div className="section-title">TELEMETRY <span className="dim">{chans.length}</span></div>
      {chans.length === 0 && <div className="empty">No channels on this entity.</div>}
      <table className="tm-table">
        <tbody>
          {chans.map((c) => <TmRow key={c.id} c={c} />)}
        </tbody>
      </table>
    </>
  );
  return (
    <div className="inspector">
      <div className="panel-title insp-title">INSPECTOR
        <span className="seg" title="Truth vs ground knowledge (GROUND dims truth-only channels)">
          <button className={store.truthView ? "on" : ""} onClick={() => setTruthView(true)}>TRUTH</button>
          <button className={!store.truthView ? "on" : ""} onClick={() => setTruthView(false)}>GROUND</button>
        </span>
        <button className="bar-hide" title="Hide this bar (show it again with the tab on the right edge)" onClick={() => setSettings({ showRight: false })}>▸</button>
      </div>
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
      </div>

      {store.settings.telemetryFirst ? <>{telemetry}{parameters}</> : <>{parameters}{telemetry}</>}
      {id === "adcs" && <AdcsHelp />}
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

export const isModified = (p: Param) => JSON.stringify(p.value) !== JSON.stringify(p.default);

/** Phase 5: manual overrides (thruster vat.manual, battery heater battery.heater_mode) as an AUTO / ON / OFF control. */
const OVERRIDES: Record<string, { param: string; label: string; state: () => string }> = {
  vat: { param: "vat.manual", label: "THRUSTER",
    state: () => `${tm1("eps.load_vat.p_batt") > 1e-4 ? "firing" : "idle"} · ${tm1("ops.vat_pulses").toFixed(0)} pulses · ΔV ${fmtNum(tm1("ops.vat_dv") * 1000)} mm/s` },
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
  return (
    <div className="panel-ctl">
      <button className={"bigtoggle" + (en.value ? " on" : "")} onClick={() => api.setParam(en.id, !en.value)}
        title="Connect / disconnect this panel from its MPPT">
        {en.value ? "● PANEL ON" : "○ PANEL OFF"}
      </button>
      <div className="panel-pw">
        <div><span className="dim">panel</span> <b className="num">{fmtNum(panelP * 1000)}</b> <span className="dim">mW</span></div>
        {sides.length > 1 && (
          <div className="dim num">outer {mW(sides[0])} · inner {mW(sides[1])} mW</div>
        )}
        {mppt && store.channels.has(`eps.mppt_${mk}.p_out`) && (
          <div>
            <span className="dim">{mppt}</span> in <b className="num">{mW(`eps.mppt_${mk}.p_in`)}</b> → out{" "}
            <b className="num">{mW(`eps.mppt_${mk}.p_out`)}</b> <span className="dim">mW</span>
          </div>
        )}
      </div>
    </div>
  );
}

/** phase 10: sliders for scalar numbers with limits on the ADCS / attitude entities. */
function sliderable(p: Param) {
  return (p.entity === "adcs" || p.entity === "att") && (p.type === "float" || p.type === "int")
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
  const v = tm(c.id) ?? [];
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
