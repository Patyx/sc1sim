// Canvas time-series plotter shared by the live strip chart and the research
// results page. Traces are grouped into lanes by unit; each lane has its own
// y axis with ticks. Time axis with vertical gridlines and labels, eclipse and
// pass shading, limit lines (out-of-limit parts of a trace drawn red), legend
// and hover readout.
import type { Level } from "./alarms";
import { fmtNum } from "./format";

export interface Trace {
  label: string;
  color: string;
  unit: string;
  x: ArrayLike<number>; // seconds (monotonic)
  y: ArrayLike<number>; // display units
  n: number;
  dashed?: boolean;
  limits?: [number, string, Level][];
  step?: boolean; // draw as steps (bool/enum)
  lane?: string; // override lane key (default: unit)
}
export interface Shade { x0: number; x1: number }
export interface PlotOpts {
  x0: number;
  x1: number;
  traces: Trace[];
  eclipse?: Shade[];
  pass?: Shade[];
  hoverPx?: number | null; // pointer x in CSS px
  xFmt?: (x: number, step: number) => string;
  xTitle?: string;
  showLimits?: boolean;
  laneMinH?: number;
  bg?: string; // background fill (default opaque)
}

const TSTEPS = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 21600, 43200, 86400,
  2 * 86400, 5 * 86400, 10 * 86400, 30 * 86400];

export function metFmt(x: number, step: number): string {
  const s = Math.round(x);
  const sign = s < 0 ? "-" : "";
  const a = Math.abs(s);
  const d = Math.floor(a / 86400), h = Math.floor((a % 86400) / 3600), m = Math.floor((a % 3600) / 60), sec = a % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  if (step >= 86400) return `${sign}${d}d`;
  if (step >= 60) return `${sign}${d ? d + "d " : ""}${p(h)}:${p(m)}`;
  return `${sign}${p(h)}:${p(m)}:${p(sec)}`;
}

function niceTicks(lo: number, hi: number, n = 4): number[] {
  const span = hi - lo;
  if (!(span > 0)) return [lo];
  const raw = span / n, mag = 10 ** Math.floor(Math.log10(raw));
  const f = raw / mag;
  const step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  return out;
}

function lowerBound(x: ArrayLike<number>, n: number, v: number): number {
  let lo = 0, hi = n;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (x[m] < v) lo = m + 1; else hi = m;
  }
  return lo;
}

export interface PlotLayout { L: number; R: number; PW: number; x0: number; x1: number }

export function drawPlot(g: CanvasRenderingContext2D, W: number, H: number, o: PlotOpts): PlotLayout {
  const L = 54, R = 12, T = 4, B = 20;
  const PW = Math.max(10, W - L - R);
  const span = o.x1 - o.x0 || 1;
  const X = (x: number) => L + ((x - o.x0) / span) * PW;
  g.clearRect(0, 0, W, H);
  g.fillStyle = o.bg ?? "#07090b";   // phase 6: translucent when the bars are
  g.fillRect(0, 0, W, H);
  g.font = "10px ui-monospace, Consolas, monospace";
  // lanes by unit
  const lanes = new Map<string, Trace[]>();
  for (const t of o.traces) {
    const k = t.lane ?? t.unit;
    if (!lanes.has(k)) lanes.set(k, []);
    lanes.get(k)!.push(t);
  }
  const nl = Math.max(1, lanes.size);
  const laneH = (H - T - B) / nl;
  // shading (full height)
  const shade = (sh: Shade[] | undefined, col: string, y0: number, h: number) => {
    if (!sh) return;
    g.fillStyle = col;
    for (const s of sh) {
      if (s.x1 < o.x0 || s.x0 > o.x1) continue;
      const a = Math.max(L, X(s.x0)), b = Math.min(L + PW, X(s.x1));
      g.fillRect(a, y0, Math.max(1, b - a), h);
    }
  };
  shade(o.eclipse, "rgba(70,90,170,0.16)", T, H - T - B);
  shade(o.pass, "rgba(123,216,143,0.13)", T, H - T - B);
  // time grid
  let tstep = TSTEPS[TSTEPS.length - 1];
  for (const s of TSTEPS) if (span / s <= Math.max(3, PW / 110)) { tstep = s; break; }
  g.textAlign = "center";
  for (let x = Math.ceil(o.x0 / tstep) * tstep; x <= o.x1; x += tstep) {
    const px = Math.round(X(x)) + 0.5;
    g.strokeStyle = "#141c22";
    g.beginPath(); g.moveTo(px, T); g.lineTo(px, H - B); g.stroke();
    g.fillStyle = "#5c6c75";
    g.fillText((o.xFmt ?? metFmt)(x, tstep), px, H - 6);
  }
  if (o.xTitle) { g.textAlign = "left"; g.fillStyle = "#3b4a53"; g.fillText(o.xTitle, 4, H - 6); }
  const hoverX = o.hoverPx != null && o.hoverPx >= L && o.hoverPx <= L + PW ? o.x0 + ((o.hoverPx - L) / PW) * span : null;
  let li = 0;
  for (const [unit, trs] of lanes) {
    const y0 = T + li * laneH;
    li++;
    // y range over the visible window
    let lo = Infinity, hi = -Infinity;
    for (const t of trs) {
      const a = Math.max(0, lowerBound(t.x, t.n, o.x0) - 1);
      for (let i = a; i < t.n; i++) {
        if (t.x[i] > o.x1) break;
        const v = t.y[i];
        if (isFinite(v)) { if (v < lo) lo = v; if (v > hi) hi = v; }
      }
      if (o.showLimits) for (const [v] of t.limits ?? []) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    }
    if (!isFinite(lo)) { lo = 0; hi = 1; }
    if (hi - lo < 1e-9) { hi += Math.max(0.5, Math.abs(hi) * 0.05); lo -= Math.max(0.5, Math.abs(lo) * 0.05); }
    const pad = (hi - lo) * 0.08;
    lo -= pad; hi += pad;
    const ph = laneH - 22; // plot height (top 16 px for legend)
    const py0 = y0 + 16;
    const Y = (v: number) => py0 + (1 - (v - lo) / (hi - lo)) * ph;
    // lane frame + y ticks
    g.strokeStyle = "#1c252b";
    g.beginPath(); g.moveTo(0, y0 + laneH - 0.5); g.lineTo(W, y0 + laneH - 0.5); g.stroke();
    g.textAlign = "right";
    const ticks = niceTicks(lo, hi, Math.max(2, Math.floor(ph / 28)));
    const tstepY = ticks.length > 1 ? ticks[1] - ticks[0] : 1;
    const dec = Math.max(0, Math.min(6, -Math.floor(Math.log10(tstepY) + 1e-9)));
    // secondary gridlines: 5 subdivisions per tick interval
    g.strokeStyle = "#0e1418";
    for (let v = (ticks[0] ?? lo) - tstepY; v <= hi; v += tstepY / 5) {
      if (v < lo) continue;
      const y = Math.round(Y(v)) + 0.5;
      g.beginPath(); g.moveTo(L, y); g.lineTo(L + PW, y); g.stroke();
    }
    for (const v of ticks) {
      const y = Math.round(Y(v)) + 0.5;
      g.strokeStyle = "#131a1f";
      g.beginPath(); g.moveTo(L, y); g.lineTo(L + PW, y); g.stroke();
      g.fillStyle = "#5c6c75";
      g.fillText(Math.abs(v) >= 1e5 || (v !== 0 && Math.abs(v) < 1e-4) ? v.toExponential(1) : v.toFixed(dec), L - 5, y + 3);
    }
    g.save();
    g.translate(10, py0 + ph / 2);
    g.rotate(-Math.PI / 2);
    g.textAlign = "center";
    g.fillStyle = "#7f8f98";
    g.fillText(unit && unit !== "-" ? unit : "", 0, 0);
    g.restore();
    // limit lines
    const limits: [number, string, Level][] = [];
    for (const t of trs) for (const l of t.limits ?? []) if (!limits.some((m) => m[0] === l[0])) limits.push(l);
    for (const [v, lab, lv] of limits) {
      if (v < lo || v > hi) continue;
      const y = Math.round(Y(v)) + 0.5;
      g.strokeStyle = lv === 2 ? "rgba(255,107,107,0.8)" : "rgba(255,179,71,0.7)";
      g.setLineDash(lv === 2 ? [6, 4] : [2, 4]);
      g.beginPath(); g.moveTo(L, y); g.lineTo(L + PW, y); g.stroke();
      g.setLineDash([]);
      g.textAlign = "left";
      g.fillStyle = g.strokeStyle;
      g.fillText(`${lab} ${+v.toPrecision(3)}`, L + PW - 70, y - 3);
    }
    // traces
    g.save();
    g.beginPath(); g.rect(L, py0 - 2, PW, ph + 4); g.clip();
    const path = (t: Trace) => {
      g.beginPath();
      let started = false;
      const a = Math.max(0, lowerBound(t.x, t.n, o.x0) - 1);
      let lastY = 0;
      for (let i = a; i < t.n; i++) {
        const v = t.y[i];
        const x = X(t.x[i]);
        if (!isFinite(v)) { started = false; continue; }
        const y = Y(v);
        if (!started) { g.moveTo(x, y); started = true; } else if (t.step) { g.lineTo(x, lastY); g.lineTo(x, y); } else g.lineTo(x, y);
        lastY = y;
        if (t.x[i] > o.x1) break;
      }
    };
    for (const t of trs) {
      g.strokeStyle = t.color;
      g.lineWidth = 1.3;
      g.setLineDash(t.dashed ? [5, 3] : []);
      path(t);
      g.stroke();
      // red where outside the red limits
      const reds = (t.limits ?? []).filter((l) => l[2] === 2).map((l) => l[0]).sort((a, b) => a - b);
      if (reds.length >= 2) {
        for (const [ya, yb] of [[py0 - 2, Y(reds[reds.length - 1])], [Y(reds[0]), py0 + ph + 2]]) {
          if (yb <= ya) continue;
          g.save();
          g.beginPath(); g.rect(L, ya, PW, yb - ya); g.clip();
          g.strokeStyle = "#ff4d4d"; g.lineWidth = 2.2;
          path(t); g.stroke();
          g.restore();
        }
      } else if (reds.length === 1) {
        g.save();
        g.beginPath(); g.rect(L, Y(reds[0]), PW, py0 + ph + 2 - Y(reds[0])); g.clip();
        g.strokeStyle = "#ff4d4d"; g.lineWidth = 2.2;
        path(t); g.stroke();
        g.restore();
      }
    }
    g.setLineDash([]);
    g.restore();
    // legend (value at hover or last)
    let lx = L + 4;
    g.textAlign = "left";
    for (const t of trs) {
      let v = NaN;
      if (t.n) {
        if (hoverX !== null) {
          const i = Math.min(t.n - 1, lowerBound(t.x, t.n, hoverX));
          const j = i > 0 && Math.abs(t.x[i - 1] - hoverX) < Math.abs(t.x[i] - hoverX) ? i - 1 : i;
          v = t.y[j];
        } else v = t.y[t.n - 1];
      }
      const txt = `${t.label} ${fmtNum(v)}`;
      g.fillStyle = t.color;
      g.fillRect(lx, y0 + 6, 10, t.dashed ? 1 : 2);
      g.fillStyle = "#c9d4da";
      g.fillText(txt, lx + 13, y0 + 11);
      lx += g.measureText(txt).width + 26;
    }
  }
  // hover line + time
  if (hoverX !== null) {
    const px = Math.round(X(hoverX)) + 0.5;
    g.strokeStyle = "rgba(255,179,71,0.6)";
    g.beginPath(); g.moveTo(px, T); g.lineTo(px, H - B); g.stroke();
    g.fillStyle = "#0b0f12";
    const txt = (o.xFmt ?? metFmt)(hoverX, 1);
    const w = g.measureText(txt).width + 8;
    g.fillRect(px - w / 2, H - B + 2, w, 14);
    g.fillStyle = "#ffb347";
    g.textAlign = "center";
    g.fillText(txt, px, H - 6);
  }
  return { L, R, PW, x0: o.x0, x1: o.x1 };
}

/** Intervals where pred(i) is true, from a sampled series. */
export function intervals(x: ArrayLike<number>, n: number, pred: (i: number) => boolean): Shade[] {
  const out: Shade[] = [];
  let start: number | null = null;
  for (let i = 0; i < n; i++) {
    const on = pred(i);
    if (on && start === null) start = x[i];
    if (!on && start !== null) { out.push({ x0: start, x1: x[i] }); start = null; }
  }
  if (start !== null && n) out.push({ x0: start, x1: x[n - 1] });
  return out;
}

export const PALETTE = ["#5ad1e6", "#ffb347", "#7bd88f", "#d98cff", "#ff8a80", "#e6e65a", "#8fa6ff", "#f2a2c0", "#9de0c8", "#c9a37a"];

/** Download text as a file. */
export function download(name: string, text: string, type = "text/csv") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
