// Phase 12: live power-flow diagram (Sankey style) from the EPS channels:
// sunlight on the cells -> MPPTs (or curtailed) -> bus (or MPPT loss) -> loads / battery.
// Ribbon widths are proportional to power. Battery discharge shows as a source into the bus.
import { store, tm1, useVersion } from "../lib/store";
import { fmtNum } from "../lib/format";

interface N { id: string; label: string; col: number; color: string }
interface L { s: string; t: string; v: number }

export default function PowerFlow({ height = 330 }: { height?: number }) {
  useVersion();
  const mw = (id: string) => (store.channels.has(id) ? Math.max(0, tm1(id) * 1000) : 0);
  const mppts = [...store.channels.keys()].map((k) => /^eps\.mppt_(.+)\.p_in$/.exec(k)?.[1]).filter((k): k is string => !!k);
  const loads = [...store.channels.keys()].map((k) => /^eps\.load_(.+)\.p_batt$/.exec(k)?.[1]).filter((k): k is string => !!k);
  const net = store.channels.has("eps.p_net") ? tm1("eps.p_net") * 1000 : 0;
  const nodes: N[] = [{ id: "sun", label: "cells (available)", col: 0, color: "#ffd54f" }];
  const links: L[] = [];
  for (const k of mppts) {
    nodes.push({ id: "m:" + k, label: `MPPT ${k}`, col: 1, color: "#ffb74d" });
    links.push({ s: "sun", t: "m:" + k, v: mw(`eps.mppt_${k}.p_in`) });
    links.push({ s: "m:" + k, t: "bus", v: mw(`eps.mppt_${k}.p_out`) });
    links.push({ s: "m:" + k, t: "mloss", v: Math.max(0, mw(`eps.mppt_${k}.p_in`) - mw(`eps.mppt_${k}.p_out`)) });
  }
  nodes.push({ id: "curt", label: "curtailed", col: 1, color: "#8d6e63" });
  links.push({ s: "sun", t: "curt", v: mw("eps.p_curtailed") });
  nodes.push({ id: "batt_out", label: "battery discharge", col: 1, color: "#e57373" });
  links.push({ s: "batt_out", t: "bus", v: Math.max(0, -net) });
  nodes.push({ id: "bus", label: "bus", col: 2, color: "#4fc3f7" });
  nodes.push({ id: "mloss", label: "MPPT loss", col: 2, color: "#795548" });
  nodes.push({ id: "batt_in", label: "battery charge", col: 3, color: "#81c784" });
  links.push({ s: "bus", t: "batt_in", v: Math.max(0, net) });
  for (const n of loads) {
    nodes.push({ id: "l:" + n, label: n, col: 3, color: "#90caf9" });
    links.push({ s: "bus", t: "l:" + n, v: mw(`eps.load_${n}.p_batt`) });
  }
  const live = links.filter((l) => l.v > 0.05);
  const used = new Set(live.flatMap((l) => [l.s, l.t]));
  const ns = nodes.filter((n) => used.has(n.id) || n.id === "sun" || n.id === "bus");
  const inV = (id: string) => live.filter((l) => l.t === id).reduce((a, l) => a + l.v, 0);
  const outV = (id: string) => live.filter((l) => l.s === id).reduce((a, l) => a + l.v, 0);
  const size = (id: string) => Math.max(inV(id), outV(id));
  const W = 900, H = height, PAD = 8, NW = 12, cols = 4;
  const colX = (c: number) => 120 + c * ((W - 260) / (cols - 1));
  const colTot = [0, 1, 2, 3].map((c) => ns.filter((n) => n.col === c).reduce((a, n) => a + size(n.id), 0));
  const gaps = [0, 1, 2, 3].map((c) => Math.max(0, ns.filter((n) => n.col === c).length - 1) * PAD);
  const nMax = Math.max(...[0, 1, 2, 3].map((c) => ns.filter((n) => n.col === c).length));
  const k = Math.min(...[0, 1, 2, 3].map((c) => (colTot[c] > 0 ? (H - 20 - gaps[c] - 9 * nMax) / colTot[c] : Infinity)));
  const scale = isFinite(k) ? k : 1;
  const pos = new Map<string, { x: number; y: number; h: number; oi: number; oo: number }>();
  for (let c = 0; c < cols; c++) {
    let y = 10;
    for (const n of ns.filter((m) => m.col === c)) {
      const h = Math.max(9, size(n.id) * scale);      // minimum height keeps small loads readable
      pos.set(n.id, { x: colX(c), y, h, oi: 0, oo: 0 });
      y += h + PAD;
    }
  }
  const ribbons = live.map((l, i) => {
    const a = pos.get(l.s)!, b = pos.get(l.t)!;
    const w = l.v * scale;
    const y0 = a.y + a.oo + w / 2, y1 = b.y + b.oi + w / 2;
    a.oo += w; b.oi += w;
    const x0 = a.x + NW, x1 = b.x, xm = (x0 + x1) / 2;
    const col = ns.find((n) => n.id === l.s)?.color ?? "#888";
    return <path key={i} d={`M${x0},${y0} C${xm},${y0} ${xm},${y1} ${x1},${y1}`} stroke={col} strokeOpacity={0.35}
      strokeWidth={Math.max(0.8, w)} fill="none"><title>{`${l.s} → ${l.t}: ${fmtNum(l.v)} mW`}</title></path>;
  });
  return (
    <div className="pflow">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} preserveAspectRatio="xMidYMid meet">
        {ribbons}
        {ns.map((n) => {
          const p = pos.get(n.id)!;
          const v = size(n.id);
          const right = n.col >= 2;
          return (
            <g key={n.id}>
              <rect x={p.x} y={p.y} width={NW} height={p.h} fill={n.color} />
              <text x={right ? p.x + NW + 5 : p.x - 5} y={p.y + p.h / 2 + 4} textAnchor={right ? "start" : "end"} className="pf-label">
                {n.label} <tspan className="pf-val">{fmtNum(v)} mW</tspan>
              </text>
            </g>
          );
        })}
      </svg>
      <div className="dim rsmall">Live, step values. Loads are battery-side (including their converter losses). Curtailed = cell power not
        extracted because the battery is full or charging is inhibited. Hover a ribbon for its value.</div>
    </div>
  );
}
