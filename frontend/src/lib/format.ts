import type { Channel, Param, ParamValue } from "./types";

export const J2000_MS = Date.UTC(2000, 0, 1, 12, 0, 0);

export function j2000ToDate(t: number): Date {
  return new Date(J2000_MS + t * 1000);
}

export function fmtUtc(t: number, withDate = true): string {
  const iso = j2000ToDate(t).toISOString();
  return withDate ? iso.slice(0, 19).replace("T", " ") : iso.slice(11, 19);
}

export function fmtMet(s: number): string {
  const sign = s < 0 ? "-" : "+";
  s = Math.abs(s);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return `${sign}${String(d).padStart(3, "0")}d ${p2(h)}:${p2(m)}:${p2(sec)}`;
}

export function fmtDur(s: number): string {
  if (!isFinite(s)) return "--";
  s = Math.max(0, s);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return h > 0 ? `${h}h${p2(m)}m` : `${p2(m)}:${p2(sec)}`;
}

function p2(n: number) {
  return String(n).padStart(2, "0");
}

// Readouts show one significant figure fewer than Phase 1 (user request).
export function fmtNum(x: number, digits = 4): string {
  if (x === null || x === undefined || !isFinite(x)) return "—";
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e6 || a < 1e-3)) return x.toExponential(Math.max(0, digits - 2));
  // fixed decimals scaled to magnitude, keeps columns calm
  const dec = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 10 ? 2 : 3;
  return x.toFixed(Math.min(dec, digits));
}

/** Exact-enough text for an editable parameter value (never rounds a stored value away). */
export function fmtParamNum(x: number): string {
  if (!isFinite(x)) return "—";
  return String(+x.toPrecision(6));
}

export const toDisp = (si: number, scale: number, offset: number) => si * scale + offset;
export const fromDisp = (d: number, scale: number, offset: number) => (d - offset) / scale;

export function paramDisplay(p: Param, v: ParamValue = p.value): string {
  if (p.type === "float") return fmtParamNum(toDisp(v as number, p.scale, p.offset));
  if (p.type === "vec") return (v as number[]).map((x) => fmtParamNum(toDisp(x, p.scale, p.offset))).join(", ");
  return String(v);
}

export function channelText(ch: Channel, v: number): string {
  if (ch.kind === "bool") return v ? "YES" : "NO";
  if (ch.kind === "enum") return ch.enum?.[Math.round(v)] ?? String(v);
  return fmtNum(toDisp(v, ch.scale, ch.disp_offset));
}

export const DEG = 180 / Math.PI;

/** Value text with unit for a channel (scalar or vector). */
export function channelValueText(ch: Channel, v: number[]): string {
  const u = ch.kind === "float" && ch.display_unit !== "-" ? " " + ch.display_unit : "";
  if (ch.size === 1) return channelText(ch, v[0]) + u;
  return "[" + v.map((x) => channelText(ch, x)).join(", ") + "]" + u;
}

/** Fixed-decimal helper with one decimal fewer than requested in Phase 1 call sites. */
export const fx = (x: number, d: number) => (isFinite(x) ? x.toFixed(Math.max(0, d)) : "—");
