import { useEffect, useState } from "react";
import { api, rest, setUi, store, tm1, useVersion, type Page } from "../lib/store";
import SettingsMenu from "./Settings";
import { DEG, fmtDur, fmtMet, fmtNum, fmtUtc } from "../lib/format";
import { useAlarmSummary } from "../lib/alarms";
import * as THREE from "three";
import { pose } from "../lib/pose";

const PAGES: [Page, string][] = [["live", "LIVE"], ["params", "PARAMS"], ["research", "RESEARCH"], ["adcs", "ADCS"], ["report", "POWER"], ["passes", "PASSES"], ["calibration", "CALIB"], ["ledger", "LEDGER"]];

/** phase 17: start menu, settings and fullscreen buttons. phase 25: always in the top bar: the start menu
 *  button on the left (only="menu"), settings and fullscreen at the right next to QUIT (only="tools");
 *  the start menu shows the tools in its top-right corner (inMenu). */
export function AppButtons({ up, inMenu, only }: { up?: boolean; inMenu?: boolean; only?: "menu" | "tools" }) {
  const [menu, setMenu] = useState(false);
  const [pos, setPos] = useState<React.CSSProperties | undefined>(undefined);
  const [fs, setFs] = useState(!!document.fullscreenElement);
  useEffect(() => {
    const on = () => setFs(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);
  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen().catch(() => {});
  };
  const openMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (up) {   // open upwards from the foot of the left bar
      const r = e.currentTarget.getBoundingClientRect();
      setPos({ left: Math.max(6, r.left), bottom: window.innerHeight - r.top + 6, top: "auto", right: "auto" });
    } else if (inMenu || only === "tools") {   // phase 25: from a top-right corner, open below and to the left
      const r = e.currentTarget.getBoundingClientRect();
      setPos({ top: r.bottom + 6, right: Math.max(6, window.innerWidth - r.right), left: "auto", bottom: "auto" });
    } else setPos(undefined);
    setMenu(!menu);
  };
  return (
    <>
      {!inMenu && only !== "tools" && <button className="btn menu-btn" title="Start menu: new simulation, resume, save, load" onClick={() => setUi({ menuOpen: true })}>☰</button>}
      {only !== "menu" && <>
        <div className="settings-anchor">
          <button className={"btn gear" + (menu ? " on" : "")} title="Settings" onClick={openMenu}>⚙</button>
          {menu && <SettingsMenu pos={pos} onClose={() => setMenu(false)} />}
        </div>
        <button className={"btn fs-btn" + (fs ? " on" : "")} title={fs ? "Leave full screen" : "Full screen"} onClick={toggleFs}>{fs ? "⤡" : "⛶"}</button>
      </>}
    </>
  );
}

export default function TopBar() {
  useVersion();
  const st = store.state;
  const steps = store.schema?.warp_steps ?? [1, 10, 100, 1000];
  const inView = tm1("gs.in_view") > 0.5;
  const el = tm1("gs.el") * DEG;
  const nextAos = tm1("gs.next_aos_in");
  const alarms = useAlarmSummary();
  return (
    <header className="top">
      <div className="tb-left">
        {/* phase 25: always here (no longer at the foot of the left bar); settings / fullscreen are at the right */}
        <AppButtons only="menu" />
        <div className="tb-group warp first">
          <div className="warp-steps">
            {/* phase 13: 0 = paused (red); any other step runs at that warp */}
            <button className={"btn step zero" + (st?.paused ? " on" : "")} title={st?.paused ? "Paused: click a warp step to run" : "Pause (warp 0)"}
              onClick={() => api.control({ paused: true })}>0</button>
            {steps.map((w) => {
              const on = !st?.paused && st?.warp === w;
              const coarse = on && tm1("ops.coarse_step") > 0.5;
              return (
                <button key={w} className={"btn step" + (on ? " on" : "") + (coarse ? " coarse" : "") + (w === 1 ? " realtime" : "")}
                  title={coarse ? `Coarse time step: every module steps at ${fmtNum(Number(store.params.get("timing.coarse_tick")?.value ?? 1))} s (attitude approximate) above ${fmtNum(Number(store.params.get("timing.coarse_warp")?.value ?? 200))}x and while skipping` : `Run at ${w}x`}
                  onClick={() => api.control(st?.paused ? { paused: false, warp: w } : { warp: w })}>
                  {w === 1 ? "1x" : w >= 1000 ? `${w / 1000}k` : w}
                </button>
              );
            })}
          </div>
          <div className={"achieved" + (st?.lagging ? " lag" : "")} title="Warp actually achieved (1 s window)">
            <label>WARP</label>
            <span className="num">{st ? (st.paused ? "0" : st.warp_achieved.toFixed(st.warp_achieved < 10 ? 1 : 0)) : "—"}×</span>
          </div>
        </div>
        <div className="tb-group" title={st ? `UTC ${fmtUtc(st.t)}` : ""}>
          <label>MET</label>
          <span className="num big">{st ? fmtMet(st.met) : "—"}</span>
        </div>
        <div className="tb-group utc">
          <label>UTC</label>
          <span className="num big">{st ? fmtUtc(st.t) : "—"}</span>
        </div>
        <DayNight />
        <div className={"badge " + (inView ? "ok" : "")} title="Ground station Gliwice">
          <span className="dot" />
          {inView ? `AOS EL ${el.toFixed(0)}°` : `AOS ${fmtDur(nextAos)}`}
        </div>
        {alarms.red + alarms.amber > 0 && (
          <div className={"badge " + (alarms.red ? "alarm" : "warn")} title={alarms.text}>
            <span className="dot" />
            {alarms.red ? `${alarms.red} ALARM` : `${alarms.amber} WARN`}
          </div>
        )}
      </div>
      <div className="tb-right">
        <div className="seg" title="Page">
          {PAGES.map(([k, l]) => (
            <button key={k} className={(store.page === k ? "on" : "") + (k === "live" ? " live-tab" : "")} onClick={() => setUi({ page: k })}>{l}</button>
          ))}
        </div>
        <AppButtons only="tools" />
        <button className="btn quit" title="Stop the simulator (server)" onClick={async () => {
          if (!confirm("Stop the simulator? The server shuts down (an autosave is written).")) return;
          try { await rest("POST", "/api/quit"); } catch { /* server may close before answering */ }
          setUi({ quit: true });
        }}>⏻ QUIT</button>
      </div>
    </header>
  );
}

/** phase 13: one orbit as a bar from the ascending node: sunlit (orange) and Earth's shadow (blue,
 *  cylindrical shadow), the satellite's position as a marker, ticks every 5 minutes. */
function DayNight() {
  const P = pose();
  const T = tm1("orbit.period");
  if (!P.ok || !isFinite(T) || T <= 0) return null;
  const RE = 6378137;
  const h = P.r.clone().cross(P.v).normalize();
  let n = new THREE.Vector3(0, 0, 1).cross(h);                 // ascending node direction
  if (n.lengthSq() < 1e-12) n = P.r.clone();
  n.normalize();
  const m = h.clone().cross(n);
  const a = P.r.length();
  const u0 = Math.atan2(P.r.dot(m), P.r.dot(n));                 // argument of latitude now
  const N = 144, segs: [number, number, boolean][] = [];
  let night = 0, prev: boolean | null = null, st = 0;
  for (let k = 0; k <= N; k++) {
    const u = (k / N) * 2 * Math.PI;
    const p = n.clone().multiplyScalar(Math.cos(u) * a).addScaledVector(m, Math.sin(u) * a);
    const d = p.dot(P.sunEci);
    const dark = d < 0 && p.clone().addScaledVector(P.sunEci, -d).length() < RE;
    if (k < N && dark) night++;
    if (prev === null) prev = dark;
    if (dark !== prev || k === N) { segs.push([st / N, k / N, prev]); st = k; prev = dark; }
  }
  const W = 150, H = 14;
  const x = (((u0 / (2 * Math.PI)) % 1) + 1) % 1 * W;
  const ticks = Math.floor(T / 300);
  const mins = (f: number) => `${Math.round((f * T) / 60)}m`;
  return (
    <div className="badge daynight-bar" title={`This orbit (from the ascending node): ${mins(1 - night / N)} in sunlight, ${mins(night / N)} in Earth's shadow; beta ${(tm1("env.beta") * DEG).toFixed(1)}°. Ticks every 5 min; marker = the satellite.`}>
      <svg width={W} height={H + 4}>
        {segs.map(([f0, f1, d], i) => <rect key={i} x={f0 * W} y={2} width={(f1 - f0) * W} height={H} className={d ? "dn-night" : "dn-day"} />)}
        {/* phase 19: NIGHT / DAY written on the segments wide enough for it */}
        {segs.map(([f0, f1, d], i) => (f1 - f0) * W >= (d ? 34 : 24) &&
          <text key={"t" + i} x={((f0 + f1) / 2) * W} y={2 + H / 2 + 3} className={"dn-lbl" + (d ? " n" : "")} textAnchor="middle">{d ? "NIGHT" : "DAY"}</text>)}
        {Array.from({ length: ticks }, (_, i) => { const tx = ((i + 1) * 300 / T) * W; return <line key={i} x1={tx} x2={tx} y1={H - 2} y2={H + 2} className="dn-tick" />; })}
        <polygon points={`${x - 5},0 ${x + 5},0 ${x},7`} className="dn-sat" />
        <line x1={x} x2={x} y1={2} y2={H + 2} className="dn-sat-line" />
      </svg>
    </div>
  );
}
