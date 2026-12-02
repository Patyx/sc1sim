// Phase 35: keyboard shortcuts for the live view. W A S D Q E stay with the manual ADCS keys (Viewer).
import { useEffect, useState } from "react";
import { api, setUi, store } from "../lib/store";
import type { ViewName } from "../viewer/SceneManager";

const KEYS: [string, string][] = [
  ["M", "Orbit / Satellite view"], ["G", "Ground view"], ["C", "Camera view"],
  ["Space", "Pause / resume"], [", .", "Warp down / up"],
  ["X", "X-ray (Satellite view)"], ["F", "Magnetic field lines"],
  ["W S · D A · Q E", "Manual rotation (manual ADCS mode)"], ["?", "This list"],
];

function typing(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  return !!el && (el.tagName === "INPUT" || el.tagName === "SELECT" || el.tagName === "TEXTAREA" || el.isContentEditable);
}

export default function Hotkeys({ view, setView }: { view: ViewName; setView: (v: ViewName) => void }) {
  const [help, setHelp] = useState(false);
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || typing(e.target) || store.menuOpen || store.cinematic) return;
      if (help) { setHelp(false); e.preventDefault(); return; }
      const st = store.state;
      const steps = store.schema?.warp_steps ?? [1, 10, 100, 1000];
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      let done = true;
      if (k === "m") setView(view === "orbit" ? "satellite" : "orbit");
      else if (k === "g") setView("ground");
      else if (k === "c") setView("camera");
      else if (k === " ") {
        if (document.activeElement instanceof HTMLButtonElement) document.activeElement.blur();   // Space would also press it
        if (st) api.control({ paused: !st.paused });
      } else if (k === "," || k === ".") {
        if (st) {
          const i = steps.reduce((b, w, j) => (Math.abs(w - st.warp) < Math.abs(steps[b] - st.warp) ? j : b), 0);
          const j = Math.min(steps.length - 1, Math.max(0, i + (k === "." ? 1 : -1)));
          if (j !== i) api.control({ warp: steps[j] });
        }
      } else if (k === "x") setUi({ xray: !store.xray });
      else if (k === "f") setUi({ fieldLines: !store.fieldLines });
      else if (k === "?") setHelp(true);
      else done = false;
      if (done) e.preventDefault();
    };
    const up = (e: KeyboardEvent) => { if (e.key === " " && !typing(e.target)) e.preventDefault(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [view, help, setView]);
  if (!help) return null;
  return (
    <div className="hk-help" onClick={() => setHelp(false)}>
      <div className="hk-box">
        <div className="pgroup-name">HOTKEYS</div>
        {KEYS.map(([k, d]) => <div key={k} className="hk-row"><span className="hk-key">{k}</span><span>{d}</span></div>)}
        <div className="dim hk-foot">any key or click closes</div>
      </div>
    </div>
  );
}
