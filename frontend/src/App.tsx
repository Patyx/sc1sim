import { lazy, Suspense, useRef } from "react";
import TopBar from "./components/TopBar";
import LeftBar from "./components/Overview";
import Inspector from "./components/Inspector";
import BottomBar from "./components/BottomBar";
import Viewer from "./components/Viewer";
// phase 12: the full-screen pages load on first use (smaller start-up bundle)
const ParamsPage = lazy(() => import("./components/ParamsPage"));
const ResearchPage = lazy(() => import("./components/ResearchPage"));
const AdcsBench = lazy(() => import("./components/AdcsBench"));
const PowerReport = lazy(() => import("./components/PowerReport"));
const PassReport = lazy(() => import("./components/PassReport"));
const Calibration = lazy(() => import("./components/Calibration"));
const Ledger = lazy(() => import("./components/Ledger"));   // batch 2b: assumption ledger
import StartMenu from "./components/StartMenu";
import Cinematic from "./components/Cinematic";
import TimeWatch from "./components/TimeWatch";
import { rest, setSettings, setUi, store, useStore, useVersion } from "./lib/store";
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
  const leftW = S.sparklines ? Math.max(S.leftW, 350) : S.leftW;   // phase 14: room for the sparklines
  const cols = `${S.showLeft ? leftW : 0}px minmax(0, 1fr) ${S.showRight ? S.rightW : 0}px`;
  const glass = S.barOpacity > 0; // phase 5: translucent bars, viewport extends behind them
  const insets = glass ? {
    "--inset-l": `${S.showLeft ? leftW : 0}px`, "--inset-r": `${S.showRight ? S.rightW : 0}px`,
    "--inset-b": `${S.showBottom ? S.bottomH : 0}px`, "--bar-a": String(S.barOpacity),
  } as React.CSSProperties : {};
  const rows = `44px minmax(0, 1fr) ${S.showBottom ? S.bottomH : 0}px`;
  return (
    <div className={"app" + (glass ? " glass" : "") + (store.state?.paused ? " paused" : "")} style={{ gridTemplateColumns: cols, gridTemplateRows: rows, zoom: z, width: `${100 / z}vw`, height: `${100 / z}vh`, ...insets }}>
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
      {ready && page !== "live" && (
        <Suspense fallback={<div className="page"><div className="empty">Loading…</div></div>}>
          {page === "params" && <div className="page"><ParamsPage /></div>}
          {page === "research" && <div className="page"><ResearchPage /></div>}
          {page === "adcs" && <div className="page"><AdcsBench /></div>}
          {page === "report" && <div className="page"><PowerReport /></div>}
          {page === "passes" && <div className="page"><PassReport /></div>}
          {page === "calibration" && <div className="page"><Calibration /></div>}
          {page === "ledger" && <div className="page"><Ledger /></div>}
        </Suspense>
      )}
      {/* phase 16: one hide / show tab for the left bar, on its edge at mid height */}
      {page === "live" && <button className={"edge-tab left" + (S.showLeft ? " open" : "")} title={S.showLeft ? "Hide the left bar" : "Show the left bar"}
        style={{ left: S.showLeft ? leftW : 0, top: `calc(50% + ${(44 - (S.showBottom ? S.bottomH : 0)) / 2}px)` }}
        onClick={() => setSettings({ showLeft: !S.showLeft })}>{S.showLeft ? "◂" : "▸"}</button>}
      {page === "live" && <button className={"edge-tab right" + (S.showRight ? " open" : "")} title={S.showRight ? "Hide the inspector" : "Show the inspector"}
        style={{ right: S.showRight ? S.rightW : 0, top: `calc(50% + ${(44 - (S.showBottom ? S.bottomH : 0)) / 2}px)` }}
        onClick={() => setSettings({ showRight: !S.showRight })}>{S.showRight ? "▸" : "◂"}</button>}
      {page === "live" && !S.showBottom && <button className="edge-tab bottom" title="Show the bottom bar" onClick={() => setSettings({ showBottom: true })}>▴</button>}
      {ready && store.menuOpen && <StartMenu />}
      {store.cinematic && <Cinematic />}
      {!store.cinematic && store.fadeIn > 0 && <div key={store.fadeIn} className="live-fadein" />}
      {ready && <TimeWatch />}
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
  const lw = S.sparklines ? Math.max(S.leftW, 350) : S.leftW;
  const drag = useRef<{ x: number; y: number; v: number } | null>(null);
  const style: React.CSSProperties =
    kind === "left" ? { left: lw - 3, top: 44, bottom: 0, width: 6, cursor: "col-resize" }
      : kind === "right" ? { right: S.rightW - 3, top: 44, bottom: 0, width: 6, cursor: "col-resize" }
        : { left: S.showLeft ? lw : 0, right: S.showRight ? S.rightW : 0, bottom: S.bottomH - 3, height: 6, cursor: "row-resize" };
  const onDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, v: kind === "left" ? lw : kind === "right" ? S.rightW : S.bottomH };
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
