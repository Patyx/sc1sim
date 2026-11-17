import { useRef } from "react";
import TopBar from "./components/TopBar";
import LeftBar from "./components/Overview";
import Inspector from "./components/Inspector";
import BottomBar from "./components/BottomBar";
import Viewer from "./components/Viewer";
import ParamsPage from "./components/ParamsPage";
import ResearchPage from "./components/ResearchPage";
import AdcsBench from "./components/AdcsBench";
import PowerReport from "./components/PowerReport";
import Calibration from "./components/Calibration";
import StartMenu from "./components/StartMenu";
import { rest, setSettings, setUi, store, tm1, useStore, useVersion } from "./lib/store";
import { fmtMet } from "./lib/format";

export default function App() {
  useVersion();
  const ready = useStore((s) => s.schema !== null);
  if (store.quit) return (
    <div className="quit-screen"><span className="brand-mark" /><h1>SIMULATOR STOPPED</h1>
      <p>The server has shut down. You can close this tab.</p><p className="dim">Start it again with <span className="mono">python -m spacecoffee_sim</span> (or run.bat) and reload.</p></div>
  );
  const page = store.page;
  const S = store.settings;
  const z = S.uiScale;
  const cols = `${S.showLeft ? S.leftW : 0}px minmax(0, 1fr) ${S.showRight ? S.rightW : 0}px`;
  const glass = S.barOpacity > 0; // phase 5: translucent bars, viewport extends behind them
  const insets = glass ? {
    "--inset-l": `${S.showLeft ? S.leftW : 0}px`, "--inset-r": `${S.showRight ? S.rightW : 0}px`,
    "--inset-b": `${S.showBottom ? S.bottomH : 0}px`, "--bar-a": String(S.barOpacity),
  } as React.CSSProperties : {};
  const rows = `44px minmax(0, 1fr) ${S.showBottom ? S.bottomH : 0}px`;
  return (
    <div className={"app" + (glass ? " glass" : "") + (store.view === "satellite" && tm1("env.eclipse") > 1.5 ? " night" : "")} style={{ gridTemplateColumns: cols, gridTemplateRows: rows, zoom: z, width: `${100 / z}vw`, height: `${100 / z}vh`, ...insets }}>
      <TopBar />
      <aside className="left panel" style={{ display: S.showLeft ? undefined : "none" }}>{ready && <LeftBar />}</aside>
      <main className="centre">
        <Viewer />
      </main>
      <aside className="right panel" style={{ display: S.showRight ? undefined : "none" }}>{ready && <Inspector />}</aside>
      <section className="bottom panel" style={{ display: S.showBottom ? undefined : "none" }}>{ready && <BottomBar />}</section>
      {page === "live" && S.showLeft && <Splitter kind="left" />}
      {page === "live" && S.showRight && <Splitter kind="right" />}
      {page === "live" && S.showBottom && <Splitter kind="bottom" />}
      {ready && page === "params" && <div className="page"><ParamsPage /></div>}
      {ready && page === "research" && <div className="page"><ResearchPage /></div>}
      {ready && page === "adcs" && <div className="page"><AdcsBench /></div>}
      {ready && page === "report" && <div className="page"><PowerReport /></div>}
      {ready && page === "calibration" && <div className="page"><Calibration /></div>}
      {page === "live" && !S.showLeft && <button className="edge-tab left" title="Show the left bar" onClick={() => setSettings({ showLeft: true })}>▸</button>}
      {page === "live" && !S.showRight && <button className="edge-tab right" title="Show the inspector" onClick={() => setSettings({ showRight: true })}>◂</button>}
      {page === "live" && !S.showBottom && <button className="edge-tab bottom" title="Show the bottom bar" onClick={() => setSettings({ showBottom: true })}>▴</button>}
      {ready && store.menuOpen && <StartMenu />}
      {(store.skipping || store.state?.skipping) && (
        <div className="skipping"><span className="spin">◴</span> {store.skipping ?? "Skipping…"} <span className="dim">MET {fmtMet(store.state?.met ?? 0)}</span>
          <button className="chip" onClick={() => { rest("POST", "/api/time/skip_cancel").catch(() => {}); setUi({ skipping: null }); }}>CANCEL</button></div>
      )}
    </div>
  );
}

/** Drag handle on a bar edge (left / right / bottom); double-click restores the default size. */
function Splitter({ kind }: { kind: "left" | "right" | "bottom" }) {
  const S = store.settings;
  const drag = useRef<{ x: number; y: number; v: number } | null>(null);
  const style: React.CSSProperties =
    kind === "left" ? { left: S.leftW - 3, top: 44, bottom: 0, width: 6, cursor: "col-resize" }
      : kind === "right" ? { right: S.rightW - 3, top: 44, bottom: 0, width: 6, cursor: "col-resize" }
        : { left: S.showLeft ? S.leftW : 0, right: S.showRight ? S.rightW : 0, bottom: S.bottomH - 3, height: 6, cursor: "row-resize" };
  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, v: kind === "left" ? S.leftW : kind === "right" ? S.rightW : S.bottomH };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const z = store.settings.uiScale;
    const dx = (e.clientX - d.x) / z, dy = (e.clientY - d.y) / z;
    if (kind === "left") setSettings({ leftW: clamp(d.v + dx, 160, 700) });
    else if (kind === "right") setSettings({ rightW: clamp(d.v - dx, 220, 800) });
    else setSettings({ bottomH: clamp(d.v - dy, 80, 900) });
  };
  const reset = () => setSettings(kind === "left" ? { leftW: 270 } : kind === "right" ? { rightW: 350 } : { bottomH: 230 });
  return <div className="splitter" style={style} onPointerDown={onDown} onPointerMove={onMove}
    onPointerUp={() => (drag.current = null)} onDoubleClick={reset} title="Drag to resize; double-click for the default size" />;
}

const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
