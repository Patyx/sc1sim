// phase 25: full-screen launch cinematic (90 s), from the start menu or Settings.
// SKIP (top-right corner) or Esc leaves it.
import { useEffect, useRef, useState } from "react";
import SettingsMenu from "./Settings";
import { api, setSettings, setUi, store } from "../lib/store";
import { CAPTIONS, CINE_DEFAULT_EDITS, CINE_KEYS, CINE_LEN, LaunchCinematic, cineEdit, type CineEdit } from "../viewer/cinematic";

export default function Cinematic() {
  const host = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  // phase 25: Settings over the cinematic (gear next to SKIP); the cinematic pauses while it is open
  const [menu, setMenu] = useState<React.CSSProperties | null>(null);
  const [edit, setEdit] = useState(false);              // phase 28: camera key editor
  const cine = useRef<LaunchCinematic | null>(null);
  const menuOpen = useRef(false);
  menuOpen.current = !!menu;
  useEffect(() => { if (cine.current && menu) cine.current.paused = true; else if (cine.current && !edit) cine.current.paused = false; }, [menu, edit]);
  useEffect(() => {
    // phase 25: leave through black into the live view; after "Launch with cinematic" the mission starts now
    const end = () => {
      if (store.cineResume) api.control({ paused: false });
      setUi({ cinematic: false, cineResume: false, fadeIn: store.fadeIn + 1 });
    };
    if (store.cineResume) api.control({ paused: true });
    // phase 28b: edits saved before the roll rework (they are the new defaults now) are dropped once
    if ((store.settings.cineEditsVer ?? 1) < 2) setSettings({ cineEdits: {}, cineEditsVer: 2 });
    const c = new LaunchCinematic(host.current!, end);
    cine.current = c;
    const iv = setInterval(() => setT(c.t), 100);
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation(); e.preventDefault();
      if (menuOpen.current) setMenu(null);            // Esc closes Settings first
      else end();
    };
    window.addEventListener("keydown", key, true);
    return () => { clearInterval(iv); window.removeEventListener("keydown", key, true); c.dispose(); };
  }, []);
  const cap = [...CAPTIONS].reverse().find(([t0, d]) => t >= t0 && t < t0 + d);
  const fade = t < 1.5 ? 1 - t / 1.5 : t > CINE_LEN - 2.6 ? (t - (CINE_LEN - 2.6)) / 2.3 : 0;
  return (
    <div className="cine">
      <div className="cine-canvas" ref={host} />
      <div className="cine-fade" style={{ opacity: Math.min(1, Math.max(0, fade)) }} />
      {cap && !edit && <div className="cine-cap" key={cap[2]}>{cap[2]}</div>}
      <button className={"btn cine-edit-btn" + (edit ? " on" : "")} title="Camera key editor: roll, FOV, timing and offsets of each camera key (saved in Settings)" onClick={() => {
        if (cine.current) cine.current.paused = !edit;
        setEdit(!edit);
      }}>✎</button>
      {edit && cine.current && <CineEditor c={cine.current} t={t} />}
      <button className={"btn gear cine-gear" + (menu ? " on" : "")} title="Settings (the cinematic pauses while they are open)" onClick={(e) => {
        if (menu) { setMenu(null); return; }
        const r = e.currentTarget.getBoundingClientRect();
        setMenu({ top: r.bottom + 6, right: Math.max(6, window.innerWidth - r.right), left: "auto", bottom: "auto", zIndex: 2100 });
      }}>⚙</button>
      {menu && <SettingsMenu pos={menu} onClose={() => setMenu(null)} />}
      <button className="cine-skip" title="Leave the cinematic (Esc)" onClick={() => { if (store.cineResume) api.control({ paused: false }); setUi({ cinematic: false, cineResume: false, fadeIn: store.fadeIn + 1 }); }}>SKIP ▸▸</button>
    </div>
  );
}

/** phase 28: camera key editor. Pick a key (jumps there, paused), adjust its roll, FOV, time and the
 *  position / look-at offsets; the cinematic updates live. Changes live in Settings (cineEdits) on top of the
 *  built-in defaults (CINE_DEFAULT_EDITS) until reset; "Copy JSON" copies all keys in force, to bake in. */
function CineEditor({ c, t }: { c: LaunchCinematic; t: number }) {
  const [sel, setSel] = useState(CINE_KEYS[7].id);
  const [, bump] = useState(0);
  const edits = store.settings.cineEdits ?? {};
  const k = CINE_KEYS.find((x) => x.id === sel)!;
  const e: CineEdit = cineEdit(sel);
  const put = (patch: Partial<CineEdit>) => {
    const n: CineEdit = { ...e, ...patch };
    for (const key of Object.keys(n) as (keyof CineEdit)[]) if (n[key] === undefined) delete n[key];
    const all = { ...edits, [sel]: n };
    if (!Object.keys(n).length && !CINE_DEFAULT_EDITS[sel]) delete all[sel];   // {} = "none" over a built-in edit
    setSettings({ cineEdits: all });
    bump((x) => x + 1);
  };
  const go = (tt: number) => { c.paused = true; c.seek(tt); bump((x) => x + 1); };
  const vec = (name: "dp" | "dl", i: number) => (e[name]?.[i] ?? 0);
  const setVec = (name: "dp" | "dl", i: number, v: number) => {
    const a = [vec(name, 0), vec(name, 1), vec(name, 2)];
    a[i] = v;
    put({ [name]: a.every((x) => x === 0) ? undefined : a });
  };
  const row = (label: string, v: number, min: number, max: number, step: number, set: (v: number) => void, unit: string, tip: string) => (
    <label className="ce-row" title={tip}>
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(ev) => set(+ev.target.value)} onDoubleClick={() => set(0)} />
      <span className="num">{v.toFixed(step < 0.1 ? 2 : step < 1 ? 1 : 0)}{unit}</span>
    </label>
  );
  const fovBase = [42, 41, 40, 38, 40, 40, 30, 28, 28, 28, 28, 30, 40][CINE_KEYS.indexOf(k)];
  const all = Object.fromEntries(CINE_KEYS.map((x) => [x.id, cineEdit(x.id)]).filter(([, v]) => Object.keys(v as object).length));
  const copy = () => navigator.clipboard?.writeText(JSON.stringify(all, null, 1)).catch(() => {});
  return (
    <div className="cine-editor" onKeyDown={(ev) => ev.stopPropagation()}>
      <div className="ce-head">
        <b>CAMERA KEYS</b>
        <button className="btn" onClick={() => { c.paused = !c.paused; bump((x) => x + 1); }}>{c.paused ? "▶ play" : "❚❚ pause"}</button>
        <span className="num dim">{t.toFixed(1)} s</span>
        <span className="sp" />
        <button className="btn" title="Copy all edits as JSON (send them to bake into the defaults)" onClick={copy}>Copy JSON</button>
        <button className="btn" title="Remove your changes: back to the built-in camera keys" onClick={() => { setSettings({ cineEdits: {} }); bump((x) => x + 1); }}>Reset all</button>
      </div>
      <input className="ce-scrub" type="range" min={0} max={CINE_LEN} step={0.05} value={t} onChange={(ev) => go(+ev.target.value)} />
      <div className="ce-keys">
        {CINE_KEYS.map((x) => (
          <button key={x.id} className={"btn" + (x.id === sel ? " on" : "") + (edits[x.id] ? " edited" : "")}
            title={`${x.label} (${x.t} s)`} onClick={() => { setSel(x.id); go(x.t + (cineEdit(x.id).dt ?? 0)); }}>
            {x.t}s
          </button>
        ))}
      </div>
      <div className="ce-title">{k.label} <span className="dim">· {k.t} s{edits[sel] ? " · changed" : CINE_DEFAULT_EDITS[sel] ? " · built-in edits" : ""}</span>
        <button className="btn" disabled={!edits[sel]} onClick={() => { const all = { ...edits }; delete all[sel]; setSettings({ cineEdits: all }); bump((x) => x + 1); }}>reset key</button>
      </div>
      <div className="ce-grid">
        {row("Roll", e.roll ?? 0, -360, 360, 1, (v) => put({ roll: v || undefined }), "°", "Roll against the level horizon at this key. The roll only turns one way between keys (a value that would turn back is taken a full turn further: 0 after 250 = 360) and at most 45°/s, with no overshoot. Double-click a slider to zero it")}
        {row("FOV", e.fov ?? fovBase, 15, 70, 1, (v) => put({ fov: v === fovBase ? undefined : v }), "°", "Field of view at this key (smaller = closer)")}
        {!k.fixed && row("Time", e.dt ?? 0, -4, 4, 0.1, (v) => put({ dt: v || undefined }), " s", "Move this key earlier / later (kept between its neighbours)")}
        {(["X", "Y", "Z"] as const).map((a, i) => row(`Camera ${a}`, vec("dp", i), -3, 3, 0.05, (v) => setVec("dp", i, v), " m", `Camera position offset along ${a} (stack frame: Y up)`))}
        {(["X", "Y", "Z"] as const).map((a, i) => row(`Look ${a}`, vec("dl", i), -3, 3, 0.05, (v) => setVec("dl", i, v), " m", `Look-at point offset along ${a}`))}
      </div>
    </div>
  );
}
