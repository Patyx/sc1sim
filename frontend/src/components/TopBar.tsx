import { useState } from "react";
import { api, rest, setUi, store, tm1, useVersion, type Page } from "../lib/store";
import SettingsMenu from "./Settings";
import { DEG, fmtDur, fmtMet, fmtUtc } from "../lib/format";
import { useAlarmSummary } from "../lib/alarms";

const ECL_CLASS = ["ok", "warn", "dark"];
const PAGES: [Page, string][] = [["live", "LIVE"], ["params", "PARAMS"], ["research", "RESEARCH"], ["adcs", "ADCS"], ["report", "POWER"], ["calibration", "CALIB"]];

export default function TopBar() {
  useVersion();
  const st = store.state;
  const steps = store.schema?.warp_steps ?? [1, 10, 100, 1000];
  const ecl = Math.round(tm1("env.eclipse"));
  const eclName = ["SUNLIT", "PENUMBRA", "UMBRA"][ecl] ?? "—";
  const inView = tm1("gs.in_view") > 0.5;
  const el = tm1("gs.el") * DEG;
  const nextAos = tm1("gs.next_aos_in");
  const frac = tm1("env.sun_fraction");
  const adcsMode = store.channels.get("adcs.mode")?.enum?.[Math.round(tm1("adcs.mode"))] ?? "—";
  const opsMode = store.ops ? store.ops.modes.find((m) => m.id === store.ops!.mode)?.name ?? store.ops.mode : null;
  const alarms = useAlarmSummary();
  const [menu, setMenu] = useState(false);
  return (
    <header className="top">
      <div className="tb-left">
        <button className="btn menu-btn" title="Start menu: new simulation, resume, save, load" onClick={() => setUi({ menuOpen: true })}>☰</button>
        <div className="settings-anchor">
          <button className={"btn gear" + (menu ? " on" : "")} title="Settings" onClick={() => setMenu(!menu)}>⚙</button>
          {menu && <SettingsMenu onClose={() => setMenu(false)} />}
        </div>
        <div className="tb-group warp first">
          <button className={"btn play" + (st?.paused ? " paused" : "")} title="Pause / resume"
            onClick={() => api.control({ paused: !st?.paused })}>
            {st?.paused ? "▶ RUN" : "❚❚ PAUSE"}
          </button>
          <div className="warp-steps">
            {steps.map((w) => (
              <button key={w} className={"btn step" + (st?.warp === w ? " on" : "")} onClick={() => api.control({ warp: w })}>
                {w >= 1000 ? `${w / 1000}k` : w}
              </button>
            ))}
          </div>
          <div className={"achieved" + (st?.lagging ? " lag" : "")} title="Achieved warp (1 s window)">
            <label>ACH</label>
            <span className="num">{st ? st.warp_achieved.toFixed(st.warp_achieved < 10 ? 1 : 0) : "—"}×</span>
          </div>
        </div>
        <div className="tb-group utc">
          <label>UTC</label>
          <span className="num big">{st ? fmtUtc(st.t) : "—"}</span>
        </div>
        <div className="tb-group" title={st ? `UTC ${fmtUtc(st.t)}` : ""}>
          <label>MET</label>
          <span className="num big">{st ? fmtMet(st.met) : "—"}</span>
        </div>
        <div className={"badge " + (ECL_CLASS[ecl] ?? "")} title={`Sun fraction ${(frac * 100).toFixed(0)} %`}>
          <span className="dot" />
          {eclName}
        </div>
        <DayNight />
        <div className={"badge " + (inView ? "ok" : "")} title="Ground station Gliwice">
          <span className="dot" />
          {inView ? `AOS EL ${el.toFixed(0)}°` : `LOS · AOS ${fmtDur(nextAos)}`}
        </div>
        <div className="badge" title={opsMode ? "Spacecraft mode (sequencer)" : "Active ADCS mode (no sequencer connected)"}>
          {opsMode ? `MODE ${opsMode.toUpperCase()}` : `ADCS ${adcsMode.toUpperCase()}`}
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
            <button key={k} className={store.page === k ? "on" : ""} onClick={() => setUi({ page: k })}>{l}</button>
          ))}
        </div>
        <div className="seg" title="Show variable ids or natural-language names">
          <button className={store.naming === "id" ? "on" : ""} onClick={() => setUi({ naming: "id" })}>ID</button>
          <button className={store.naming === "name" ? "on" : ""} onClick={() => setUi({ naming: "name" })}>NAME</button>
        </div>
        <button className="btn quit" title="Stop the simulator (server)" onClick={async () => {
          if (!confirm("Stop the simulator? The server shuts down (an autosave is written).")) return;
          try { await rest("POST", "/api/quit"); } catch { /* server may close before answering */ }
          setUi({ quit: true });
        }}>⏻ QUIT</button>
      </div>
    </header>
  );
}

/** phase 8: sunlit and eclipse durations of the current orbit (backend channels when present,
 *  else from the ops orbit eclipse fraction and the orbital period). */
function DayNight() {
  const find = (re: RegExp) => [...store.channels.values()].find((c) => re.test(c.id));
  const dc = find(/sunlit_time|sunlit.*dur|day.*len|orbit.*sunlit/i), nc = find(/eclipse_time|eclipse.*dur|night.*len|orbit.*eclipse_d/i);
  let day = dc ? tm1(dc.id) : NaN, night = nc ? tm1(nc.id) : NaN;
  if (!isFinite(day) || !isFinite(night)) {
    const ef = (store.ops as unknown as { orbit?: { eclipse_fraction?: number } } | null)?.orbit?.eclipse_fraction;
    const T = tm1("orbit.period");
    if (typeof ef === "number" && isFinite(T)) { night = ef * T; day = T - night; }
  }
  if (!isFinite(day)) return null;
  const m = (s: number) => `${Math.round(s / 60)}m`;
  return (
    <div className="badge daynight" title={`This orbit: ${m(day)} in sunlight, ${m(night)} in eclipse (beta ${(tm1("env.beta") * DEG).toFixed(1)}°)`}>
      ☀ {m(day)} <span className="dim">/</span> ☾ {m(night)}
    </div>
  );
}
