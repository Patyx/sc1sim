// phase 25: full-screen launch cinematic (90 s), from the start menu or Settings.
// SKIP (top-right corner) or Esc leaves it.
import { useEffect, useRef, useState } from "react";
import SettingsMenu from "./Settings";
import { api, setUi, store } from "../lib/store";
import { CAPTIONS, CINE_LEN, LaunchCinematic } from "../viewer/cinematic";

export default function Cinematic() {
  const host = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  // phase 25: Settings over the cinematic (gear next to SKIP); the cinematic pauses while it is open
  const [menu, setMenu] = useState<React.CSSProperties | null>(null);
  const cine = useRef<LaunchCinematic | null>(null);
  const menuOpen = useRef(false);
  menuOpen.current = !!menu;
  useEffect(() => { if (cine.current) cine.current.paused = !!menu; }, [menu]);
  useEffect(() => {
    // phase 25: leave through black into the live view; after "Launch with cinematic" the mission starts now
    const end = () => {
      if (store.cineResume) api.control({ paused: false });
      setUi({ cinematic: false, cineResume: false, fadeIn: store.fadeIn + 1 });
    };
    if (store.cineResume) api.control({ paused: true });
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
      {cap && <div className="cine-cap" key={cap[2]}>{cap[2]}</div>}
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
