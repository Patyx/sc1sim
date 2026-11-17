// Limit evaluation (client side, for colours). Same rules as the backend
// `alarms` module (spacecoffee_sim/modules/alarms.py), which logs the events.
// Level 0 = ok, 1 = amber (warning), 2 = red (alarm).
import { store, tm1, useVersion } from "./store";

export type Level = 0 | 1 | 2;
const K0 = 273.15;

export const THERMAL_NODES = ["zp", "zm", "yp", "ym", "xp", "xm", "wing_xp", "wing_xm", "battery", "obc", "radio", "camera", "vat", "frame", "antenna"];

const p = (id: string): number | null => {
  const v = store.params.get(id)?.value;
  return typeof v === "number" ? v : null;
};

/** Node temperature limits in degC: {min, max, chgMin?, chgMax?} */
export function nodeLimitsC(node: string): { min: number; max: number; chgMin?: number; chgMax?: number } | null {
  const lo = p(`limits.t_${node}_min`), hi = p(`limits.t_${node}_max`);
  if (lo === null || hi === null) return null;
  const out: { min: number; max: number; chgMin?: number; chgMax?: number } = { min: lo - K0, max: hi - K0 };
  if (node === "battery") {
    const a = p("limits.t_battery_chg_min"), b = p("limits.t_battery_chg_max");
    if (a !== null && b !== null) { out.chgMin = a - K0; out.chgMax = b - K0; }
  }
  return out;
}

/** Horizontal limit lines for a channel in display units: [value, label, level]. */
export function limitLines(chId: string): [number, string, Level][] {
  const m = chId.match(/^thermal\.t\.(\w+)$/) ?? (chId === "thermal.t_batt" ? [chId, "battery"] : null);
  if (m) {
    const L = nodeLimitsC(m[1]);
    if (!L) return [];
    const out: [number, string, Level][] = [[L.min, "min", 2], [L.max, "max", 2]];
    if (L.chgMin !== undefined) out.push([L.chgMin, "chg min", 1], [L.chgMax!, "chg max", 1]);
    return out;
  }
  if (chId === "eps.soc") {
    const s = p("limits.soc_min");
    return s === null ? [] : [[s * 100, "low", 2]];
  }
  if (chId === "comms.margin" || chId === "comms.margin_fast" || chId === "comms.ul_margin") {
    const s = p("limits.margin_min");
    return s === null ? [] : [[s, "min", 2]];
  }
  return [];
}

/** Level of a channel given its SI value (and current in-view state for link margin). */
export function levelOf(chId: string, si: number, inView = tm1("gs.in_view") > 0.5): Level {
  if (!isFinite(si)) return 0;
  const m = chId.match(/^thermal\.t\.(\w+)$/) ?? (chId === "thermal.t_batt" ? [chId, "battery"] : null);
  if (m) {
    const L = nodeLimitsC(m[1]);
    if (!L) return 0;
    const c = si - K0;
    const band = p("limits.warn_band") ?? 5;
    if (c < L.min || c > L.max) return 2;
    if (c < L.min + band || c > L.max - band) return 1;
    if (L.chgMin !== undefined && (c < L.chgMin || c > L.chgMax!)) return 1;
    return 0;
  }
  if (chId === "eps.soc") {
    const s = p("limits.soc_min");
    if (s === null) return 0;
    return si < s ? 2 : si < s + 0.1 ? 1 : 0;
  }
  if (chId === "comms.margin") {
    const s = p("limits.margin_min");
    if (s === null || !inView) return 0;
    return si < s ? 2 : si < s + 3 ? 1 : 0;
  }
  return 0;
}

const ALARM_CHANNELS = () => [...THERMAL_NODES.map((n) => `thermal.t.${n}`), "eps.soc", "comms.margin"];

/** Highest level over the channels that belong to an entity. */
export function entityLevel(entity: string): Level {
  let lv: Level = 0;
  for (const id of ALARM_CHANNELS()) {
    const c = store.channels.get(id);
    if (!c || c.entity !== entity) continue;
    const l = levelOf(id, tm1(id));
    if (l > lv) lv = l;
  }
  return lv;
}

export function currentAlarms(): { id: string; level: Level }[] {
  const out: { id: string; level: Level }[] = [];
  for (const id of ALARM_CHANNELS()) {
    if (!store.channels.has(id)) continue;
    const l = levelOf(id, tm1(id));
    if (l) out.push({ id, level: l });
  }
  return out;
}

export function useAlarmSummary() {
  useVersion();
  const a = currentAlarms();
  return {
    red: a.filter((x) => x.level === 2).length,
    amber: a.filter((x) => x.level === 1).length,
    text: a.map((x) => `${x.level === 2 ? "ALARM" : "warn"}: ${x.id}`).join("\n"),
  };
}

export const levelClass = (l: Level) => (l === 2 ? "lv-red" : l === 1 ? "lv-amber" : "");
