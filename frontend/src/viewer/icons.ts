// Phase 8: small pictogram icons (canvas-drawn vector glyphs) for subsystem states.
// No text; the meaning is in the hover box. Drawn on top, screen-size.
import * as THREE from "three";

export type Glyph = "camera" | "camera_on" | "chip_sleep" | "chip" | "chip_busy" | "rx" | "tx" | "radio_off"
  | "vat_off" | "vat_charge" | "vat_fire" | "adcs" | "adcs_torque" | "batt_up" | "batt_down" | "batt_heat" | "heater";

function draw(g: CanvasRenderingContext2D, glyph: Glyph, col: string, frac: number) {
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 4; g.lineCap = "round"; g.lineJoin = "round";
  const c = 32;
  const circle = (r: number, fill = false) => { g.beginPath(); g.arc(c, c, r, 0, 2 * Math.PI); fill ? g.fill() : g.stroke(); };
  switch (glyph) {
    case "camera": case "camera_on":
      g.strokeRect(12, 22, 40, 26); g.strokeRect(24, 16, 14, 6); circle(8, glyph === "camera_on"); break;
    case "chip": case "chip_sleep": case "chip_busy":
      g.strokeRect(20, 20, 24, 24);
      for (const p of [24, 32, 40]) { g.beginPath(); g.moveTo(p, 12); g.lineTo(p, 20); g.moveTo(p, 44); g.lineTo(p, 52); g.moveTo(12, p); g.lineTo(20, p); g.moveTo(44, p); g.lineTo(52, p); g.stroke(); }
      if (glyph === "chip_busy") g.fillRect(25, 25, 14, 14);
      if (glyph === "chip_sleep") { g.font = "bold 14px sans-serif"; g.fillText("z", 27, 37); }
      break;
    case "rx": case "tx": case "radio_off":
      g.beginPath(); g.moveTo(32, 54); g.lineTo(32, 26); g.stroke();
      if (glyph !== "radio_off") for (const r of [10, 18]) { g.beginPath(); g.arc(32, 26, r, -2.4, -0.74); g.stroke(); }
      g.beginPath();
      if (glyph === "tx") { g.moveTo(24, 46); g.lineTo(32, 38); g.lineTo(40, 46); }
      else if (glyph === "rx") { g.moveTo(24, 38); g.lineTo(32, 46); g.lineTo(40, 38); }
      else { g.moveTo(16, 16); g.lineTo(48, 48); }
      g.stroke(); break;
    case "vat_off": case "vat_charge": case "vat_fire":
      // capacitor-like bar that fills while charging, star burst when firing
      g.strokeRect(14, 22, 36, 20); g.fillRect(50, 28, 4, 8);
      if (glyph === "vat_charge") g.fillRect(17, 25, 30 * Math.max(0, Math.min(1, frac)), 14);
      if (glyph === "vat_fire") {
        g.fillRect(17, 25, 30, 14);
        g.strokeStyle = "#55ffd8";
        for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; g.beginPath(); g.moveTo(32 + 14 * Math.cos(a), 32 + 14 * Math.sin(a)); g.lineTo(32 + 26 * Math.cos(a), 32 + 26 * Math.sin(a)); g.stroke(); }
      }
      break;
    case "adcs": case "adcs_torque":
      g.beginPath(); g.arc(c, c, 18, 0.4, 2 * Math.PI - 0.6); g.stroke();
      g.beginPath(); g.moveTo(50, 22); g.lineTo(50, 32); g.lineTo(40, 30); g.stroke();
      if (glyph === "adcs_torque") circle(6, true);
      break;
    case "batt_up": case "batt_down": case "batt_heat":
      g.strokeRect(14, 20, 34, 24); g.fillRect(48, 27, 4, 10);
      g.beginPath();
      if (glyph === "batt_up") { g.moveTo(24, 36); g.lineTo(31, 28); g.lineTo(38, 36); }
      else if (glyph === "batt_down") { g.moveTo(24, 28); g.lineTo(31, 36); g.lineTo(38, 28); }
      else {   // phase 25: heating element (zigzag) inside the battery
        g.strokeStyle = "#ff9b4a"; g.lineWidth = 3;
        g.moveTo(18, 32); for (let i = 0; i < 5; i++) g.lineTo(22 + i * 5, i % 2 ? 26 : 38); g.lineTo(44, 32);
      }
      g.stroke(); break;
    case "heater":   // phase 25: heating element (zigzag) with two short heat lines above
      g.lineWidth = 4;
      g.beginPath(); g.moveTo(10, 44); for (let i = 0; i < 6; i++) g.lineTo(16 + i * 7, i % 2 ? 36 : 52); g.lineTo(54, 44); g.stroke();
      g.lineWidth = 3;
      for (const x of [24, 40]) { g.beginPath(); g.moveTo(x, 28); g.lineTo(x, 12); g.stroke(); g.beginPath(); g.moveTo(x - 4, 16); g.lineTo(x, 11); g.lineTo(x + 4, 16); g.stroke(); }
      break;
  }
}

export function iconSprite(glyph: Glyph, col: string, alarm: boolean, frac = -1): THREE.Sprite {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 64;
  const g = cv.getContext("2d")!;
  g.fillStyle = "rgba(8,11,13,0.55)";
  g.beginPath(); g.arc(32, 32, 31, 0, 2 * Math.PI); g.fill();
  draw(g, glyph, col, frac);
  if (alarm) { g.fillStyle = col; g.beginPath(); g.moveTo(50, 2); g.lineTo(62, 22); g.lineTo(38, 22); g.closePath(); g.fill(); }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, opacity: 0.85, sizeAttenuation: false }));
  s.scale.set(0.028, 0.028, 1);
  s.renderOrder = 24;
  return s;
}
