// Phase 8: manual ADCS control about BODY axes (controller mixes the torquers).
// adcs.manual_kind = torque -> adcs.manual_x/_y/_z (negative/off/positive)
// adcs.manual_kind = rate   -> adcs.manual_rate_x/_y/_z (deg/s, 0 on all = stop and hold)
// Without manual_kind (older backend) the torque switches are used directly.
import { api, store, tm } from "./store";

export const AXIS_COLORS = ["#ff5f56", "#7bd88f", "#5a9bff"]; // same as the body axis triad X, Y, Z
const D2R = Math.PI / 180;

export const manualOn = () => store.params.get("adcs.mode")?.value === "manual";
export function manualKind(): "torque" | "rate" {
  const k = store.params.get("adcs.manual_kind")?.value;
  return k === "rate" ? "rate" : "torque";
}

/** Direction currently commanded about an axis: -1, 0, +1. */
export function axisCmd(k: number): number {
  const a = "xyz"[k];
  if (manualKind() === "rate") {
    const v = store.params.get(`adcs.manual_rate_${a}`)?.value;
    return typeof v === "number" ? Math.sign(v) : 0;
  }
  const v = store.params.get(`adcs.manual_${a}`)?.value;
  return v === "positive" ? 1 : v === "negative" ? -1 : 0;
}

/** Command rotation about body axis k in direction dir (+1/-1); toggle = same again stops. */
export function commandAxis(k: number, dir: number, toggle = true, rateDeg = store.settings.manualRate) {
  const a = "xyz"[k];
  const stop = toggle && axisCmd(k) === dir;
  if (manualKind() === "rate" && store.params.has(`adcs.manual_rate_${a}`)) {
    api.setParam(`adcs.manual_rate_${a}`, stop || dir === 0 ? 0 : dir * rateDeg * D2R);
  } else if (store.params.has(`adcs.manual_${a}`)) {
    api.setParam(`adcs.manual_${a}`, stop || dir === 0 ? "off" : dir > 0 ? "positive" : "negative");
  }
}

let prevMode: string | null = null;
/** MANUAL MODE button: enter manual, or leave it back to the mode before. */
export function toggleManualMode() {
  const p = store.params.get("adcs.mode");
  if (!p) return;
  if (p.value === "manual") {
    const back = prevMode && prevMode !== "manual" && p.options?.includes(prevMode) ? prevMode : String(p.default ?? "level_hold");
    api.setParam("adcs.mode", back === "manual" ? "level_hold" : back);
  } else {
    prevMode = String(p.value);
    api.setParam("adcs.mode", "manual");
  }
}

/** Per-axis indicators: authority 0..1 (adcs.auth) and error (rate error deg/s or attitude error deg). */
export function axisInfo(): { auth: number[] | null; rateErr: number[] | null; attErr: number[] | null } {
  const auth = tm("adcs.auth");
  const re = tm("adcs.rate_err"), ae = tm("adcs.att_err_axis");
  const ch = (id: string) => store.channels.get(id);
  const disp = (v: number[] | null, id: string) => (v ? v.map((x) => x * (ch(id)?.scale ?? 1) + (ch(id)?.disp_offset ?? 0)) : null);
  return { auth, rateErr: disp(re, "adcs.rate_err"), attErr: disp(ae, "adcs.att_err_axis") };
}
