// Live strip chart over the client-side history ring (sim time on the x axis).
import { useEffect, useRef, useState } from "react";
import { historyEach, setChartChannels, store, useVersion } from "../lib/store";
import { fmtUtc } from "../lib/format";
import { chNameById, channelLabel } from "../lib/labels";
import { limitLines } from "../lib/alarms";
import { download, drawPlot, intervals, metFmt, PALETTE, type Trace } from "../lib/plot";

const WINDOWS: [string, number][] = [["2m", 120], ["10m", 600], ["1h", 3600], ["6h", 21600], ["1d", 86400], ["all", Infinity]];

function parseId(id: string): { base: string; k: number } {
  const m = id.match(/^(.*)\[(\d+)\]$/);
  return m ? { base: m[1], k: +m[2] } : { base: id, k: 0 };
}

/** Extract the visible window from the history ring as arrays. */
function series(t0: number) {
  const h = store.history;
  const n0 = h.len;
  const x = new Float64Array(n0);
  const idx = new Int32Array(n0);
  let n = 0;
  historyEach((j, met) => { x[n] = met; idx[n] = j; n++; }, t0);
  const col = (offset: number, scale: number, off: number) => {
    const y = new Float32Array(n);
    const arr = h.v[offset];
    for (let i = 0; i < n; i++) y[i] = arr[idx[i]] * scale + off;
    return y;
  };
  return { x, n, col, idx };
}

export default function StripChart() {
  useVersion();
  const [win, setWin] = useState(3600);
  const [limits, setLimits] = useState(true);
  const [utc, setUtc] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);
  const hover = useRef<number | null>(null);
  const cfg = useRef({ win, limits, utc });
  cfg.current = { win, limits, utc };
  const scalars = [...store.channels.values()].filter((c) => c.size === 1 && c.kind !== "enum" && c.group !== "internal");
  const groups = new Map<string, typeof scalars>();
  for (const c of scalars) {
    const g = c.id.split(".")[0];
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g)!.push(c);
  }

  useEffect(() => {
    let raf = 0, last = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 120) return;
      last = now;
      const cv = ref.current;
      if (!cv) return;
      const dpr = window.devicePixelRatio || 1;
      const W = cv.clientWidth, H = cv.clientHeight;
      if (!W || !H) return;
      if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
      const g = cv.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const h = store.history;
      const { win, limits, utc } = cfg.current;
      if (!h.len) { g.clearRect(0, 0, W, H); return; }
      const tEnd = h.met[(h.head - 1 + h.met.length) % h.met.length];
      let tStart = tEnd - win;
      if (!isFinite(tStart)) { let first = tEnd; historyEach((_, m) => { if (m < first) first = m; }); tStart = first; }
      const s = series(tStart);
      const traces: Trace[] = [];
      store.chartChannels.forEach((id, k) => {
        const { base, k: comp } = parseId(id);
        const ch = store.channels.get(base);
        if (!ch) return;
        traces.push({
          label: chNameById(id), color: PALETTE[k % PALETTE.length], unit: ch.kind === "bool" ? "on/off" : ch.display_unit,
          x: s.x, y: s.col(ch.offset + comp, ch.scale, ch.disp_offset), n: s.n,
          limits: limitLines(base), step: ch.kind === "bool",
        });
      });
      const ecl = store.channels.get("env.eclipse"), inv = store.channels.get("gs.in_view");
      const ey = ecl ? s.col(ecl.offset, 1, 0) : null, iy = inv ? s.col(inv.offset, 1, 0) : null;
      const t0utc = store.state ? store.state.t - store.state.met : 0;
      drawPlot(g, W, H, {
        x0: tStart, x1: tEnd, traces, showLimits: limits, hoverPx: hover.current,
        bg: store.settings.barOpacity > 0 ? "rgba(7,9,11,0.15)" : undefined,
        eclipse: ey ? intervals(s.x, s.n, (i) => ey[i] > 0.5) : [],
        pass: iy ? intervals(s.x, s.n, (i) => iy[i] > 0.5) : [],
        xFmt: utc ? (x, st) => fmtUtc(t0utc + x, false).slice(0, st >= 60 ? 5 : 8) : metFmt,
        xTitle: utc ? "UTC" : "MET",
      });
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  const exportCsv = () => {
    const h = store.history;
    if (!h.len) return;
    const ids = store.chartChannels.filter((id) => store.channels.has(parseId(id).base));
    const tEnd = h.met[(h.head - 1 + h.met.length) % h.met.length];
    const s = series(isFinite(win) ? tEnd - win : -Infinity);
    const cols = ids.map((id) => {
      const { base, k } = parseId(id);
      const ch = store.channels.get(base)!;
      return { head: `${id} [${ch.display_unit}]`, y: s.col(ch.offset + k, ch.scale, ch.disp_offset) };
    });
    const lines = [["met_s", "utc", ...cols.map((c) => c.head)].join(",")];
    for (let i = 0; i < s.n; i++) {
      lines.push([s.x[i].toFixed(1), fmtUtc(h.t[s.idx[i]]), ...cols.map((c) => String(+c.y[i].toPrecision(7)))].join(","));
    }
    download(`stripchart_${Math.round(tEnd)}s.csv`, lines.join("\n") + "\n");
  };

  return (
    <div className="chart">
      <div className="chart-ctl">
        {WINDOWS.map(([l, s]) => (
          <button key={l} className={"chip" + (win === s ? " on" : "")} onClick={() => setWin(s)}>{l}</button>
        ))}
        <span className="sep" />
        {store.chartChannels.map((id, k) => (
          <span key={id} className="chip on" style={{ borderColor: PALETTE[k % PALETTE.length] }} title={id}>
            {chNameById(id)}
            <i onClick={() => setChartChannels(store.chartChannels.filter((x) => x !== id))}> ×</i>
          </span>
        ))}
        <select value="" onChange={(e) => e.target.value && setChartChannels([...store.chartChannels, e.target.value].slice(-10))}>
          <option value="">+ channel…</option>
          {[...groups.entries()].map(([g, cs]) => (
            <optgroup key={g} label={g}>
              {cs.filter((c) => !store.chartChannels.includes(c.id)).map((c) => (
                <option key={c.id} value={c.id}>{store.naming === "name" ? `${channelLabel(c)} (${c.id})` : c.id}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <span className="spacer" />
        <button className={"chip" + (limits ? " on" : "")} title="Include operating limits in the y range" onClick={() => setLimits(!limits)}>LIMITS</button>
        <button className={"chip" + (utc ? " on" : "")} title="Time axis in UTC instead of MET" onClick={() => setUtc(!utc)}>UTC</button>
        <button className="chip" title="Download the charted channels (window) as CSV" onClick={exportCsv}>CSV ⤓</button>
        <span className="chart-key"><i className="k-ecl" />eclipse <i className="k-pass" />in view</span>
      </div>
      <canvas ref={ref} className="chart-canvas"
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); hover.current = e.clientX - r.left; }}
        onMouseLeave={() => (hover.current = null)} />
    </div>
  );
}
