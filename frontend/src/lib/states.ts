// Phase 7: one state icon per subsystem, shared by the 3D view and the systems overview.
// Reads channels / parameters only; unknown channels give a neutral state.
import { store, tm1 } from "./store";
import { entityLevel, type Level } from "./alarms";

import type { Glyph } from "../viewer/icons";
export interface SubState { id: string; icon: string; text: string; active: boolean; alarm: Level; glyph: Glyph; charge?: number }

const has = (id: string) => store.channels.has(id);
const v = (id: string) => (has(id) ? tm1(id) : NaN);

let lastPulses = NaN, fireUntil = 0;
export function subsystemStates(): SubState[] {
  const adcsMode = store.channels.get("adcs.mode")?.enum?.[Math.round(v("adcs.mode"))] ?? "?";
  const md = [0, 1, 2].map((k) => { const c = store.channels.get("adcs.mtq_dipole"); return c && store.state ? (store.state.v[c.offset + k] as number) ?? 0 : 0; });
  const torquing = md.some((x) => Math.abs(x) > 1e-6);
  const cap = v("ops.capturing") > 0.5, zip = v("ops.compressing") > 0.5;
  const obcMode = String(store.params.get("obc.mode")?.value ?? "");
  const radioMode = String(store.params.get("radio.mode")?.value ?? "");
  const tx = v("comms.tx_frac") > 0.05;
  const vatP = v("eps.load_vat.p_batt");
  // phase 8: thruster charging state from the backend when present (channel names matched loosely)
  const chId = [...store.channels.keys()].find((k) => /vat.*charg|charg.*vat|vat_state/i.test(k));
  const chFracId = [...store.channels.keys()].find((k) => /vat.*charge_frac|vat.*charge_level/i.test(k));
  const charging = chId ? Math.round(v(chId)) === 1 : false;     // phase 21: 2 = waiting (prograde only)
  const chargeFrac = chFracId ? v(chFracId) : charging ? (performance.now() % 1000) / 1000 : undefined;
  const pulses = v("ops.vat_pulses");
  const now = performance.now();
  if (isFinite(pulses) && isFinite(lastPulses) && pulses > lastPulses) fireUntil = now + 250;   // flash on each new pulse
  const firing = now < fireUntil;
  const net = v("eps.p_net"), heat = v("thermal.heater_on") > 0.5;
  const out: SubState[] = [
    { id: "camera", icon: cap ? "◉" : "○", glyph: cap ? "camera_on" : "camera", text: cap ? "capturing" : "idle", active: cap, alarm: 0 },
    { id: "obc", icon: zip ? "⧗" : obcMode === "light-sleep" ? "☾" : "▣", glyph: zip ? "chip_busy" : obcMode === "light-sleep" ? "chip_sleep" : "chip",
      text: zip ? "compressing" : obcMode === "light-sleep" ? "sleep" : "active", active: zip || obcMode !== "light-sleep", alarm: 0 },
    { id: "radio", icon: radioMode === "off" ? "∅" : tx ? "⇡" : "⇣", glyph: radioMode === "off" ? "radio_off" : tx ? "tx" : "rx",
      text: radioMode === "off" ? "off" : tx ? "TX" : "RX", active: tx, alarm: 0 },
    { id: "vat", icon: vatP > 1e-4 ? "✦" : "·", glyph: firing ? "vat_fire" : charging || vatP > 1e-4 ? "vat_charge" : "vat_off", charge: chargeFrac,
      text: firing ? `firing · ${isFinite(pulses) ? pulses.toFixed(0) : "?"} pulses` : charging || vatP > 1e-4 ? "charging" : "off", active: vatP > 1e-4, alarm: 0 },
    { id: "adcs", icon: torquing ? "↻" : "◇", glyph: torquing ? "adcs_torque" : "adcs", text: `${adcsMode}${torquing ? " · torquing" : ""}`, active: torquing, alarm: 0 },
    { id: "battery", icon: heat ? "≋" : net > 1e-3 ? "▲" : "▼", glyph: heat ? "batt_heat" : net > 1e-3 ? "batt_up" : "batt_down",
      text: `${net > 1e-3 ? "charging" : "discharging"}${heat ? " · heater" : ""}`, active: heat, alarm: 0 },
  ];
  for (const s of out) s.alarm = entityLevel(s.id);
  lastPulses = isFinite(pulses) ? pulses : lastPulses;
  return out;
}
