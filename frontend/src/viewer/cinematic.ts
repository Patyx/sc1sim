// phase 25: launch cinematic (90 s). Starts just before second-stage engine cutoff with the
// fairing already gone: the stage, a rideshare payload adapter (separation stack, ribbed cone,
// faceted column with CubeSat dispensers, a microsat on top) and a 6-slot PocketQube pod.
// SpaceCoffee-1 (stowed) is pushed out of the pod with a small tip-off rate.
// Generic models; the only lettering is on the AlbaPod shell (phase 25, as on the real pod).
//
// Two layers: the background (Earth, stars, Sun) at true scale in km, camera at the stack's
// orbital position, rotation shared with the foreground camera; the foreground in metres.
// World axes (both layers): +x = flight direction, +y = up (away from the Earth), +z = right.
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { store } from "../lib/store";
import type { Param } from "../lib/types";
import { createEarth, makeStars, RE_KM, setSunset, sunsetColor, sunsetFactor } from "./earth";
import { glowTexture } from "./sky";
import { buildPrimitives, loadFrontTexture } from "./satModel";

export const CINE_LEN = 89;   // phase 25: longer ending
// the ending pulls back from SpaceCoffee-1 to a whole-Earth view like the Orbit view (~26,000 km away)
const PULL_T0 = 66, PULL_T1 = 84;   // phase 25: one long pull-back
let PULL_KM = 26000;                                                  // set by planEnding()
/** phase 25: the slow first part of the pull-back ends here (m): the stack is no longer visible */
/** phase 25: the stack fades out between these distances (m) instead of vanishing at the far plane */
const FADE_M0 = 2000, FADE_M1 = 12000;
/** SC-1 on its own: camera above and to the sunlit side, far enough to keep the stack in the frame */
const DIRCAM = new THREE.Vector3(0.2, 0.62, -0.76).normalize();   // phase 25: the stack's side, a little higher (aimed a little low, see both())
/** where the "on its own" orbit ends: the same side as PULL_DIR, so the pull-back is a straight zoom-out */
const DIRCAM_B = new THREE.Vector3(0.28, 0.9, -0.24).normalize();
// pulling back towards the Sun's side of the sky shows the sun glint on the sea, then a part-lit Earth
const PULL_DIR = new THREE.Vector3(0.5, 0.755, -0.42).normalize();   // replaced by planEnding(): see there
const ALT_KM = 520;
const OMEGA = 7.6 / (RE_KM + ALT_KM);                                  // rad/s, the ground turning under the stack
const SUN0 = new THREE.Vector3(0.45, 0.72, 0.53).normalize();   // ~46 deg up: the Earth the cameras see is in daylight
/** phase 25: the Sun for this run: SUN0 turned by the Settings orbit position (see LaunchCinematic.phi) */
const SUN = SUN0.clone();
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** Captions (time in s, text); the component shows the latest one for a few seconds. */
export const CAPTIONS: [number, number, string][] = [
  [1.5, 9, "Second stage burn · 520 km"],
  [12.1, 6, "SECO · second-stage engine cutoff"],
  [23.5, 6, "Payload separation sequence"],
  [41, 6, "6P AlbaPod Deployer"],
  [47.6, 8, "SpaceCoffee-1 separation"],
  [55, 10, "SpaceCoffee-1 · on its own"],
];

// ------------------------------------------------------------------ materials and textures
function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, srgb = true) {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
/** solar cells: n x m cells with silver gaps and bus bars */
function cellsTex(n = 2, m = 4) {
  return canvasTex(256, 512, (g) => {
    g.fillStyle = "#c9ced4"; g.fillRect(0, 0, 256, 512);
    const cw = 256 / n, ch = 512 / m;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const x = i * cw + 4, y = j * ch + 4, w = cw - 8, h = ch - 8;
      const gr = g.createLinearGradient(x, y, x + w, y + h);
      gr.addColorStop(0, "#1d3a86"); gr.addColorStop(0.5, "#152c66"); gr.addColorStop(1, "#1b3478");
      g.fillStyle = gr; g.fillRect(x, y, w, h);
      g.fillStyle = "rgba(200,210,230,0.35)";
      for (let k = 1; k < 8; k++) g.fillRect(x, y + (k * h) / 8, w, 1);
      g.fillRect(x + w * 0.5, y, 2, h);
      g.fillStyle = "#151a22"; g.fillRect(x, y, 10, 10);        // cropped corner
    }
  });
}
/** crinkled MLI: bump map of random creases */
function creaseTex() {
  return canvasTex(512, 512, (g) => {
    g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512);
    let s = 3;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 900; i++) {
      const x = r() * 512, y = r() * 512, a = r() * Math.PI, l = 10 + r() * 60;
      g.strokeStyle = r() > 0.5 ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)";
      g.lineWidth = 1 + r() * 2.5;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
  }, false);
}
/** white paint: seams every panel, rivet rows along them, low-frequency mottling and fine grain */
function paintTex() {
  const W = 1024, H = 1024;
  let sd = 11;
  const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const draw = (g: CanvasRenderingContext2D, kind: "color" | "rough" | "bump") => {
    const base = kind === "color" ? 236 : kind === "rough" ? 150 : 128;
    g.fillStyle = `rgb(${base},${base},${base})`; g.fillRect(0, 0, W, H);
    sd = 11;
    for (let i = 0; i < 160; i++) {                               // mottling
      const x = r() * W, y = r() * H, rad = 30 + r() * 140, a = (r() - 0.5) * (kind === "color" ? 0.05 : 0.12);
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      const c = a > 0 ? "255,255,255" : "0,0,0";
      gr.addColorStop(0, `rgba(${c},${Math.abs(a)})`); gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    const img = g.getImageData(0, 0, W, H);                       // grain
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (r() - 0.5) * (kind === "color" ? 6 : 18);
      img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
    }
    g.putImageData(img, 0, 0);
    const seam = kind === "color" ? "rgba(120,126,134,0.55)" : kind === "rough" ? "rgba(255,255,255,0.6)" : "rgba(40,40,40,0.9)";
    g.strokeStyle = seam; g.lineWidth = 2;
    for (let k = 1; k < 8; k++) { g.beginPath(); g.moveTo((k * W) / 8, 0); g.lineTo((k * W) / 8, H); g.stroke(); }   // vertical seams
    for (const y of [H * 0.25, H * 0.5, H * 0.75]) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }  // ring frames
    g.fillStyle = kind === "color" ? "rgba(150,156,164,0.7)" : kind === "rough" ? "rgba(90,90,90,0.8)" : "rgba(230,230,230,0.9)";
    for (const y of [H * 0.25, H * 0.5, H * 0.75]) for (let x = 6; x < W; x += 14) { g.beginPath(); g.arc(x, y - 7, 1.6, 0, 6.3); g.arc(x, y + 7, 1.6, 0, 6.3); g.fill(); }
  };
  const mk = (kind: "color" | "rough" | "bump") => {
    const t = canvasTex(W, H, (g) => draw(g, kind), kind === "color");
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  return { color: mk("color"), rough: mk("rough"), bump: mk("bump") };
}

/** phase 25: matte 3D-printed shell: fine layer lines (bump) and grain (roughness) */
let printM: THREE.MeshStandardMaterial | null = null;
function printMat() {
  if (printM) return printM;
  let sd = 5;
  const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const bump = canvasTex(256, 256, (g) => {
    g.fillStyle = "#808080"; g.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) { g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, y, 256, 1); g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(0, y + 2, 256, 1); }
    const img = g.getImageData(0, 0, 256, 256);
    for (let i = 0; i < img.data.length; i += 4) { const n = (r() - 0.5) * 40; img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n; }
    g.putImageData(img, 0, 0);
  }, false);
  const rough = canvasTex(128, 128, (g) => {
    const img = g.createImageData(128, 128);
    for (let i = 0; i < img.data.length; i += 4) { const v = 190 + (r() - 0.5) * 50; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
    g.putImageData(img, 0, 0);
  }, false);
  for (const t of [bump, rough]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(20, 20); }
  printM = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.85, metalness: 0.02, bumpMap: bump, bumpScale: 0.35, roughnessMap: rough });
  return printM;
}
/** phase 25: white printed lettering on a transparent plane of w x h metres (Orbitron, as in the logo
 *  of the start menu; redrawn once the font has loaded) */
function letterMat(text: string, w: number, h: number) {
  const H = 96, W = Math.round((H * w) / h);
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const draw = () => {
    const g = cv.getContext("2d")!;
    g.clearRect(0, 0, W, H);
    let fs = H * 0.78;
    g.font = `600 ${fs}px Orbitron, sans-serif`;
    const tw = g.measureText(text).width;
    if (tw > W * 0.96) { fs *= (W * 0.96) / tw; g.font = `600 ${fs}px Orbitron, sans-serif`; }
    g.fillStyle = "#f2f2ee"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(text, W / 2, H / 2 + fs * 0.04);
    tex.needsUpdate = true;
  };
  draw();
  document.fonts?.load("600 40px Orbitron").then(draw).catch(() => {});
  return new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.35, roughness: 0.8, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 });
}

const M = {
  // phase 25: glossier finishes all round (clear-coated paint, polished metal, glossy anodizing)
  white: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.12 }),
  offwhite: new THREE.MeshPhysicalMaterial({ color: 0xeef0f2, roughness: 0.34, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.15 }),
  cube: new THREE.MeshStandardMaterial({ color: 0xdfe1e3, roughness: 0.78, metalness: 0 }),        // phase 25: cube adapter, satin
  black: new THREE.MeshPhysicalMaterial({ color: 0x141619, roughness: 0.32, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.15 }),
  carbon: new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.24, metalness: 0.35 }),
  anod: new THREE.MeshStandardMaterial({ color: 0x2c3036, roughness: 0.26, metalness: 0.7 }),
  podBlack: new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.24, metalness: 0.6 }),
  alu: new THREE.MeshStandardMaterial({ color: 0xc4cad1, roughness: 0.16, metalness: 1 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd8a640, roughness: 0.18, metalness: 1 }),
  red: new THREE.MeshStandardMaterial({ color: 0xb4261d, roughness: 0.28, metalness: 0.3 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x07080a, roughness: 0.8, metalness: 0 }),
  plate: new THREE.MeshStandardMaterial({ color: 0x93394f, roughness: 0.17, metalness: 0.85 }),      // anodized mounting plate (phase 25: muted, shinier, a little red)
  railGold: new THREE.MeshStandardMaterial({ color: 0xa68d4c, roughness: 0.22, metalness: 0.85 }),    // gold-anodized rail
  shroud: new THREE.MeshPhysicalMaterial({ color: 0x1a1b1e, roughness: 0.38, metalness: 0.15, clearcoat: 0.5, clearcoatRoughness: 0.2 }),
  pcb: new THREE.MeshStandardMaterial({ color: 0xc9a23e, roughness: 0.3, metalness: 0.55 }),
  kapton: new THREE.MeshStandardMaterial({ color: 0xe9c21c, roughness: 0.3, metalness: 0.1, transparent: true, opacity: 0.9 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd2b067, roughness: 0.28, metalness: 1 }),
  nozzle: new THREE.MeshStandardMaterial({ color: 0x4a4340, roughness: 0.4, metalness: 0.85, emissive: new THREE.Color(0xff5a1a), emissiveIntensity: 1.2, side: THREE.DoubleSide }),
};
let texMade = false;
let CELLS: THREE.MeshStandardMaterial, CELLS_SQ: THREE.MeshStandardMaterial, MLI: THREE.MeshStandardMaterial;
let MLI_CU: THREE.MeshStandardMaterial, MLI_AG: THREE.MeshStandardMaterial;
function makeTexMats() {
  if (texMade) return;
  texMade = true;
  CELLS = new THREE.MeshPhysicalMaterial({ map: cellsTex(2, 4), roughness: 0.14, metalness: 0.5, clearcoat: 1, clearcoatRoughness: 0.05 });   // cover glass
  CELLS_SQ = new THREE.MeshPhysicalMaterial({ map: cellsTex(1, 2), roughness: 0.14, metalness: 0.5, clearcoat: 1, clearcoatRoughness: 0.05 });
  const b = creaseTex();
  // phase 25: rougher and shallower creases: the foil no longer sparkles from pixel to pixel
  MLI = new THREE.MeshStandardMaterial({ color: 0xd9a43c, roughness: 0.36, metalness: 1, bumpMap: b, bumpScale: 0.9 });
  MLI_CU = new THREE.MeshStandardMaterial({ color: 0xc9733c, roughness: 0.36, metalness: 1, bumpMap: b, bumpScale: 0.9 });
  MLI_AG = new THREE.MeshStandardMaterial({ color: 0xcfd4da, roughness: 0.32, metalness: 1, bumpMap: b, bumpScale: 0.9 });
  // white paint: panel seams, rivet rows, faint mottling and grain (colour, roughness and bump)
  const pt = paintTex();
  for (const m of [M.white, M.offwhite]) { m.map = pt.color; m.roughnessMap = pt.rough; m.bumpMap = pt.bump; m.bumpScale = 0.6; m.needsUpdate = true; }
  // phase 25: the cube adapter: satin paint (not clear-coated), larger panels (half the seam density)
  const half = (t: THREE.Texture) => { const c = t.clone(); c.repeat.set(0.5, 0.5); c.needsUpdate = true; return c; };
  M.cube.map = half(pt.color); M.cube.roughnessMap = half(pt.rough); M.cube.bumpMap = half(pt.bump); M.cube.bumpScale = 0.8; M.cube.needsUpdate = true;
}

/** phase 25: status LEDs (tiny, bright, unlit; some blink). period 0 = steady; duty = lit fraction of a period */
interface Led { mesh: THREE.Mesh; period: number; phase: number; duty: number }
let LEDS: Led[] = [];
const LED_GEO = new THREE.SphereGeometry(1, 10, 6);
function led(color: number, x: number, y: number, z: number, period = 0, duty = 0.12, r = 0.0032) {
  const m = new THREE.Mesh(LED_GEO, new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(3.5) }));
  m.scale.setScalar(r);
  m.position.set(x, y, z);
  LEDS.push({ mesh: m, period, phase: Math.random(), duty });
  return m;
}

function box(w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  return o;
}
function cyl(r0: number, r1: number, h: number, m: THREE.Material, y = 0, seg = 48, open = false) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg, 1, open), m);   // r0 bottom, r1 top
  o.position.y = y;
  return o;
}

// ------------------------------------------------------------------ models (metres, stack axis = local +y)
/** solar panels on the four faces around local z (the deploy axis) of a w-wide body */
function sideCells(g: THREE.Object3D, w: number, pw: number, pl: number, m: THREE.Material) {
  for (let k = 0; k < 4; k++) {
    const h = new THREE.Group();
    const p = new THREE.Mesh(new THREE.PlaneGeometry(pw, pl), m);
    p.rotation.x = -Math.PI / 2;          // normal +y, length along z
    p.position.y = w / 2 + 0.0008;
    h.add(p);
    h.rotation.z = (k * Math.PI) / 2;
    g.add(h);
  }
}

/** CubeSat (w x w x l, long axis local +z = deploy direction) with cells on the four long faces */
function cubeSat(w: number, l: number) {
  makeTexMats();
  const g = new THREE.Group();
  g.add(box(w, w, l, M.alu));
  sideCells(g, w, w * 0.86, l * 0.92, CELLS);
  g.add(box(w * 0.98, w * 0.98, 0.004, M.black, 0, 0, l / 2 + 0.002));   // end plate
  g.add(led(0x33ff66, w * 0.32, w * 0.32, l / 2 + 0.0045), led(0xff3322, -w * 0.32, w * 0.32, l / 2 + 0.0045, 1.3, 0.1));   // phase 25
  return g;
}

/** PocketQube 1P (generic): 50 mm cube, black frame, cells on four faces, base plate at the back */
function pocketQube() {
  makeTexMats();
  const g = new THREE.Group();
  g.add(box(0.05, 0.05, 0.05, M.black));
  sideCells(g, 0.05, 0.042, 0.042, CELLS_SQ);
  g.add(box(0.058, 0.058, 0.004, M.alu, 0, 0, -0.027));
  return g;
}

interface Hatch { pivot: THREE.Group; open: number; t0: number; dur: number }
interface Ejecta { obj: THREE.Object3D; t0: number; v: THREE.Vector3; w: THREE.Vector3; p0: THREE.Vector3; q0: THREE.Quaternion; dir: THREE.Vector3; out: number; clear: number }

/** radial dispenser on a column facet: open box along local +z with a hinged door at the outer end */
function dispenser(w: number, l: number, sat: THREE.Object3D | null, hatches: Hatch[], t0: number) {
  const g = new THREE.Group();
  const t = 0.006, W = w + 2 * t + 0.008;
  g.add(box(W, t, l, M.anod, 0, W / 2 - t / 2, l / 2), box(W, t, l, M.anod, 0, -W / 2 + t / 2, l / 2),
    box(t, W, l, M.anod, W / 2 - t / 2, 0, l / 2), box(t, W, l, M.anod, -W / 2 + t / 2, 0, l / 2), box(W, W, t, M.anod, 0, 0, t / 2));
  // external ribs and the mounting flange
  for (const z of [0.25, 0.5, 0.75]) g.add(box(W + 0.006, W + 0.006, 0.006, M.anod, 0, 0, l * z));
  g.add(box(W + 0.04, W + 0.04, 0.008, M.alu, 0, 0, 0.004));
  // door: pivot on the +x edge of the outer end
  const pivot = new THREE.Group();
  pivot.position.set(W / 2, 0, l + 0.003);
  const door = box(W, W, 0.005, M.alu, -W / 2, 0, 0);
  pivot.add(door, cyl(0.004, 0.004, W * 0.8, M.anod, 0, 12));
  g.add(pivot);
  hatches.push({ pivot, open: 1.9, t0, dur: 0.7 });
  if (sat) { sat.position.set(0, 0, l / 2 + 0.004); g.add(sat); }
  return g;
}

/** PocketQube 1P on a rail: 50 mm body, sliding base plate underneath (-y), cells on the sides (+-x),
 *  gold PCB end faces, Kapton strap over the top. Deploy axis = local +z. */
function railPQ() {
  makeTexMats();
  const g = new THREE.Group();
  g.add(box(0.05, 0.05, 0.05, M.alu, 0, 0.025, 0));
  for (const sx of [-1, 1]) {
    const c = new THREE.Mesh(new THREE.PlaneGeometry(0.044, 0.042), CELLS_SQ);
    c.position.set(sx * 0.0252, 0.026, 0); c.rotation.y = (sx * Math.PI) / 2;
    g.add(c);
  }
  for (const sz of [-1, 1]) g.add(box(0.046, 0.046, 0.002, M.pcb, 0, 0.026, sz * 0.0255));
  g.add(box(0.058, 0.004, 0.05, M.alu, 0, -0.002, 0));                           // base plate in the rails
  g.add(box(0.012, 0.002, 0.052, M.kapton, 0.008, 0.0512, 0), box(0.012, 0.03, 0.002, M.kapton, 0.008, 0.036, 0.0262));
  return g;
}

/** linear 6P PocketQube deployer (6 x 1 rail): magenta star-shaped mounting plate, gold-anodized rail,
 *  black faceted shroud, end door with a brass release actuator and its wiring. Local: +z = rail (door end),
 *  +y = away from the mounting face, x = across. */
function albaPod(hatches: Hatch[], t0: number) {
  const g = new THREE.Group();
  const P = 0.064, N = 6, L = N * P + 0.016;          // slot pitch, rail length
  // mounting plate: zig-zag ("star") outline with bolt holes, 8 mm thick
  const sh = new THREE.Shape();
  const pz0 = -0.05, pz1 = L + 0.03, teeth = 7, hw = 0.075, tw = 0.03;
  sh.moveTo(-hw, pz0);
  for (let i = 0; i < teeth; i++) {
    const z = pz0 + ((i + 0.5) / teeth) * (pz1 - pz0);
    sh.lineTo(-hw - (i % 2 ? 0 : tw), z);
  }
  sh.lineTo(-hw, pz1); sh.lineTo(hw, pz1);
  for (let i = teeth - 1; i >= 0; i--) {
    const z = pz0 + ((i + 0.5) / teeth) * (pz1 - pz0);
    sh.lineTo(hw + (i % 2 ? 0 : tw), z);
  }
  sh.lineTo(hw, pz0); sh.lineTo(-hw, pz0);
  for (let i = 0; i < teeth; i += 2) for (const sx of [-1, 1]) {
    const h = new THREE.Path();
    h.absarc(sx * (hw + tw * 0.45), pz0 + ((i + 0.5) / teeth) * (pz1 - pz0), 0.008, 0, Math.PI * 2, true);
    sh.holes.push(h);
  }
  for (let i = 1; i < teeth; i += 2) for (const sx of [-1, 1]) {
    const h = new THREE.Path();
    h.absarc(sx * (hw - 0.012), pz0 + ((i + 0.5) / teeth) * (pz1 - pz0), 0.006, 0, Math.PI * 2, true);
    sh.holes.push(h);
  }
  const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: false });
  pg.rotateX(Math.PI / 2);                // shape xy -> xz, extrude along -y ... shift up
  pg.translate(0, 0.008, 0);
  const plate = new THREE.Mesh(pg, M.plate);
  g.add(plate);
  // bolts with washers along the plate teeth
  for (let i = 0; i < teeth; i += 2) for (const sx of [-1, 1]) {
    const z = pz0 + ((i + 0.5) / teeth) * (pz1 - pz0);
    g.add(cyl(0.0085, 0.0085, 0.003, M.alu, 0.0095, 16).translateX(sx * (hw + tw * 0.45)).translateZ(z));
    g.add(cyl(0.006, 0.006, 0.008, M.alu, 0.014, 6).translateX(sx * (hw + tw * 0.45)).translateZ(z));
  }
  // gold rail: base and two side rails with lightening ribs
  g.add(box(0.074, 0.006, L, M.railGold, 0, 0.011, L / 2));
  for (const sx of [-1, 1]) {
    g.add(box(0.006, 0.014, L, M.railGold, sx * 0.034, 0.021, L / 2));
    for (let k = 0; k < 8; k++) g.add(box(0.004, 0.012, 0.004, M.railGold, sx * 0.04, 0.018, 0.02 + (k * (L - 0.04)) / 7));
  }
  // phase 25: shell = matte 3D print (layer lines in the bump map), faceted tunnel (extruded outline with
  // the payload bay cut out), raised spine on top, transverse ribs, white lettering on top and sides
  const SH = printMat();
  const os = new THREE.Shape([V2(-0.056, 0.008), V2(0.056, 0.008), V2(0.056, 0.02), V2(0.046, 0.086), V2(0.032, 0.098), V2(-0.032, 0.098), V2(-0.046, 0.086), V2(-0.056, 0.02)]);
  os.holes.push(new THREE.Path([V2(-0.038, 0.012), V2(-0.038, 0.08), V2(0.038, 0.08), V2(0.038, 0.012)]));
  const shroud = new THREE.Mesh(new THREE.ExtrudeGeometry(os, { depth: L, bevelEnabled: false }), SH);
  g.add(shroud);
  g.add(box(0.05, 0.006, L * 0.86, SH, 0, 0.101, L * 0.5));                          // spine
  for (const sx of [-1, 1]) {
    g.add(box(0.004, 0.05, L * 0.9, SH, sx * 0.058, 0.045, L / 2));                  // side stiffeners
    g.add(box(0.003, 0.004, L * 0.9, SH, sx * 0.0585, 0.074, L / 2));                // upper lip
  }
  // transverse ribs: a slightly larger copy of the outline, short, at three stations
  const rs = new THREE.Shape([V2(-0.06, 0.008), V2(0.06, 0.008), V2(0.06, 0.02), V2(0.049, 0.089), V2(0.034, 0.102), V2(-0.034, 0.102), V2(-0.049, 0.089), V2(-0.06, 0.02)]);
  rs.holes.push(new THREE.Path([V2(-0.05, 0.012), V2(-0.05, 0.08), V2(0.05, 0.08), V2(0.05, 0.012)]));
  const ribGeo = new THREE.ExtrudeGeometry(rs, { depth: 0.008, bevelEnabled: false });
  for (const f of [0.08, 0.5, 0.92]) { const r = new THREE.Mesh(ribGeo, SH); r.position.z = L * f - 0.004; g.add(r); }
  // lettering (white printed inlays): name along the spine, maker on both sides
  const top = new THREE.Mesh(new THREE.PlaneGeometry(L * 0.62, 0.036), letterMat("ALBAPOD V3", L * 0.62, 0.036));
  top.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
  top.position.set(0, 0.1045, L * 0.5);
  g.add(top);
  for (const sx of [-1, 1]) {
    // on the side stiffener's outer face, reading along the rail
    const side = new THREE.Mesh(new THREE.PlaneGeometry(L * 0.3, 0.026), letterMat("albaorbital", L * 0.3, 0.026));
    side.position.set(sx * 0.0606, 0.046, L * 0.71);
    side.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, -sx), V(0, 1, 0), V(sx, 0, 0)));
    g.add(side);
  }
  // rear: closed and tapered, with ribs
  g.add(box(0.112, 0.09, 0.01, SH, 0, 0.053, -0.005));
  const rear = box(0.09, 0.05, 0.05, SH, 0, 0.04, -0.03); rear.rotation.x = 0.5; g.add(rear);
  for (const sx of [-0.03, 0, 0.03]) { const rr = box(0.006, 0.054, 0.05, SH, sx, 0.045, -0.03); rr.rotation.x = 0.5; g.add(rr); }
  // door at the rail end, hinged on the +x edge: ribbed (X-braced) face, latch lever with a pin
  const pivot = new THREE.Group();
  pivot.position.set(0.056, 0, L + 0.003);
  pivot.add(box(0.112, 0.092, 0.006, SH, -0.056, 0.053, 0));
  for (const s of [-1, 1]) { const x = box(0.006, 0.11, 0.006, SH, -0.056, 0.053, 0.005); x.rotation.z = s * 0.88; pivot.add(x); }
  pivot.add(box(0.1, 0.006, 0.006, SH, -0.056, 0.012, 0.005), box(0.1, 0.006, 0.006, SH, -0.056, 0.094, 0.005));
  pivot.add(cyl(0.011, 0.011, 0.006, M.alu, 0, 24).rotateX(Math.PI / 2).translateX(-0.056).translateY(0.008).translateZ(-0.053));   // centre boss
  const lever = box(0.008, 0.05, 0.005, M.podBlack, -0.09, 0.07, 0.012); lever.rotation.z = 0.5; pivot.add(lever);
  pivot.add(cyl(0.003, 0.003, 0.02, M.alu, 0, 12).rotateX(Math.PI / 2).translateX(-0.098).translateY(0.012).translateZ(-0.085));
  pivot.add(cyl(0.004, 0.004, 0.08, M.alu, 0.053, 12));
  g.add(pivot);
  hatches.push({ pivot, open: 1.9, t0, dur: 1.1 });
  // release actuator: black housing and brass cylinder on the door end, beside the door
  g.add(box(0.03, 0.05, 0.03, SH, 0.075, 0.035, L - 0.01));
  g.add(led(0xff3322, 0.0905, 0.05, L - 0.01, 2.4, 0.5, 0.0028), led(0x33ff66, 0.0905, 0.035, L - 0.01, 0, 0.5, 0.0028));   // phase 25: pod status LEDs
  g.add(cyl(0.012, 0.012, 0.022, M.brass, 0, 24).rotateX(Math.PI / 2).translateX(0.075).translateY(L + 0.012).translateZ(-0.035));
  // slots: index 0 is next to the door
  const slot = (k: number) => V(0, 0.017, L - 0.008 - P / 2 - k * P);
  return { group: g, slot, len: L };
}
const V2 = (x: number, y: number) => new THREE.Vector2(x, y);

function stageAndAdapter(hatches: Hatch[]) {
  makeTexMats();
  LEDS = [];
  const stack = new THREE.Group();
  const R = 0.6;
  // second stage: tank, forward skirt, raceway, aft skirt
  stack.add(cyl(R, R, 2.8, M.white, -1.6, 64));
  stack.add(cyl(R + 0.004, R + 0.004, 0.22, M.black, -0.11, 64));
  stack.add(cyl(R + 0.004, R + 0.004, 0.05, M.black, -1.45, 64));
  stack.add(cyl(R + 0.003, R + 0.003, 0.02, M.alu, -2.6, 64));
  const race = box(0.07, 2.5, 0.05, M.offwhite, 0, -1.6, R + 0.02);
  stack.add(race);
  for (let k = 0; k < 9; k++) stack.add(box(0.09, 0.02, 0.06, M.offwhite, 0, -0.4 - k * 0.28, R + 0.025));
  stack.add(cyl(0.34, R, 0.3, M.carbon, -3.15, 48, true));    // aft skirt / thrust structure
  // engine: combustion chamber, turbopump, gimbal struts, bell (lathe)
  stack.add(cyl(0.12, 0.14, 0.32, M.alu, -3.38, 32));
  const pump = cyl(0.07, 0.07, 0.22, M.alu, -3.3, 24);
  pump.position.x = 0.2; stack.add(pump);
  const pipe = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 10, 32, Math.PI), M.alu);
  pipe.position.set(0.05, -3.28, 0); pipe.rotation.x = Math.PI / 2; stack.add(pipe);
  for (const a of [0, Math.PI / 2]) {
    const s = box(0.025, 0.36, 0.025, M.anod, Math.cos(a) * 0.24, -3.2, Math.sin(a) * 0.24);
    s.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); stack.add(s);
  }
  const prof: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    prof.push(new THREE.Vector2(0.09 + 0.38 * Math.pow(u, 0.62), -3.52 - 1.05 * u));
  }
  const bell = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), M.nozzle);
  stack.add(bell);
  stack.add(cyl(0.47, 0.475, 0.025, M.anod, -4.57, 64, true));   // exit lip
  // RCS pods (two), with small nozzles
  for (const sz of [-1, 1]) {
    const p = box(0.12, 0.2, 0.1, M.offwhite, 0, -2.85, sz * (R + 0.05));
    stack.add(p);
    for (const ny of [-0.06, 0.06]) stack.add(cyl(0.008, 0.014, 0.03, M.anod, -2.85 + ny, 12).rotateX(Math.PI / 2).translateY(sz * (R + 0.11)));
  }
  // forward RCS pods below the forward skirt (four, 90 degrees apart), three nozzles each
  for (let k = 0; k < 4; k++) {
    const h = new THREE.Group();
    h.add(box(0.07, 0.14, 0.08, M.offwhite, 0, -0.42, R + 0.035));
    for (const [ny, nx] of [[-0.04, 0], [0.04, 0], [0, 0.03]] as const) h.add(cyl(0.006, 0.011, 0.024, M.anod, -0.42 + ny, 12).rotateX(Math.PI / 2).translateX(nx).translateY(R + 0.085));
    h.rotation.y = (k * Math.PI) / 2;
    stack.add(h);
  }
  // flat satellites stacked on the stage (octagonal slabs, cells on the rims), held by gold release bars
  const flat = new THREE.Group();
  flat.add(cyl(0.58, 0.58, 0.02, M.alu, 0.01, 64));
  const nFlat = 5, fh = 0.075, fg = 0.016, f0 = 0.02;
  for (let k = 0; k < nFlat; k++) {
    const y = f0 + k * (fh + fg) + fh / 2;
    const slab = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, fh, 8), k % 2 ? M.carbon : M.anod);
    slab.position.y = y; slab.rotation.y = Math.PI / 8;
    flat.add(slab);
    const ap = 0.55 * Math.cos(Math.PI / 8);
    for (let j = 0; j < 8; j++) {
      if ((j + k) % 2) continue;
      const c = new THREE.Mesh(new THREE.PlaneGeometry(0.34, fh * 0.7), CELLS);
      const h = new THREE.Group();
      c.position.z = ap + 0.001;
      h.add(c); h.position.y = y; h.rotation.y = (j / 8) * Math.PI * 2;
      flat.add(h);
    }
    flat.add(cyl(0.5, 0.5, fg, M.alu, y + fh / 2 + fg / 2, 32, true));            // separation ring between sats
  }
  const fTop = f0 + nFlat * (fh + fg);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    const bar = box(0.03, fTop - 0.01, 0.014, M.gold, Math.cos(a) * 0.555, fTop / 2 + 0.005, Math.sin(a) * 0.555);
    bar.rotation.y = -a; flat.add(bar);
    for (const yy of [0.05, fTop - 0.04]) flat.add(box(0.05, 0.02, 0.03, M.alu, Math.cos(a) * 0.545, yy, Math.sin(a) * 0.545).rotateY(-a));
  }
  flat.add(cyl(0.58, 0.58, 0.014, M.alu, fTop + 0.007, 64));
  stack.add(flat);
  // ribbed black cone
  const c0 = fTop + 0.014, c1 = c0 + 0.37, rB = 0.56, rT = 0.42;
  stack.add(cyl(rB, rT, c1 - c0, M.black, (c0 + c1) / 2, 64, true));
  const tilt = Math.atan((rB - rT) / (c1 - c0)), sl = Math.hypot(rB - rT, c1 - c0);
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    const h = new THREE.Group();
    const rib = box(0.018, sl, 0.028, M.carbon, (rB + rT) / 2 + 0.008, (c0 + c1) / 2, 0);
    rib.rotation.z = tilt;
    h.add(rib);
    h.rotation.y = a;
    stack.add(h);
  }
  stack.add(cyl(rT + 0.01, rT + 0.01, 0.02, M.alu, c1, 64));
  // faceted column with ports (three rows)
  const col0 = c1 + 0.01, col1 = col0 + 1.4, rc = 0.42, F = 12;
  const column = new THREE.Mesh(new THREE.CylinderGeometry(rc, rc, col1 - col0, F, 1, false), M.white);
  column.position.y = (col0 + col1) / 2;
  column.rotation.y = Math.PI / F;
  stack.add(column);
  const apo = rc * Math.cos(Math.PI / F);    // facet distance from the axis
  const facet = (k: number) => (k / F) * Math.PI * 2 + Math.PI / 2;   // facet 0 faces +z
  const onFacet = (o: THREE.Object3D, k: number, y: number) => {
    const h = new THREE.Group();
    o.position.z += apo;
    h.add(o);
    h.position.y = y;
    h.rotation.y = facet(k) - Math.PI / 2;
    stack.add(h);
    return h;
  };
  const yA = col0 + 0.36, yB = col0 + 0.86, yP = [col0 + 0.1, col0 + 0.61, col1 - 0.14];
  for (let k = 0; k < F; k++) for (const y of yP) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.042, 32), M.alu);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.03, 32), M.dark);
    ring.position.z = 0.001; hole.position.z = 0.0008;
    const pg = new THREE.Group(); pg.add(ring, hole);
    onFacet(pg, k, y);
  }
  for (const y of [col0 + 0.47, col0 + 0.98]) stack.add(cyl(rc + 0.006, rc + 0.006, 0.012, M.alu, y, F, true).rotateY(Math.PI / F));   // ring frames
  stack.add(cyl(rc + 0.015, rc + 0.015, 0.02, M.alu, col1, 64, true));
  stack.add(cyl(rc, rc, 0.004, M.offwhite, col1 + 0.002, 64));
  // phase 25: small details: bolt heads on the ring frames and flanges, cable harnesses down three facet
  // edges with P-clamps and connector brackets, a grounding strap, separation-switch blocks
  {
    const bolts: THREE.Matrix4[] = [];
    const ring = (y: number, r: number, n: number) => {
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2;
        const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, -a, Math.PI / 2, "YXZ"));
        m.setPosition(Math.cos(a) * r, y, Math.sin(a) * r);
        bolts.push(m);
      }
    };
    for (const y of [col0 + 0.47, col0 + 0.98]) ring(y, rc + 0.012, 48);
    ring(col1 - 0.004, rc + 0.02, 64);
    ring(c1, rT + 0.016, 48);
    const bg = new THREE.CylinderGeometry(0.0055, 0.0055, 0.006, 6);
    const im = new THREE.InstancedMesh(bg, M.alu, bolts.length);
    bolts.forEach((m, i) => im.setMatrixAt(i, m));
    stack.add(im);
    const harness = new THREE.MeshStandardMaterial({ color: 0x2a2b2e, roughness: 0.6, metalness: 0.1 });
    const sleeve = new THREE.MeshStandardMaterial({ color: 0xd9d3c4, roughness: 0.55, metalness: 0 });   // Nomex-sleeved bundle
    for (const [k, mat] of [[0.5, harness], [6.5, sleeve], [3.5, harness]] as const) {
      const a = (k / F) * Math.PI * 2;   // a facet edge (facet k's normal is at angle 2 pi k / F from +z)
      const x = Math.sin(a) * (rc + 0.012), z = Math.cos(a) * (rc + 0.012);
      const len = col1 - col0 - 0.04;
      stack.add(cyl(0.011, 0.011, len, mat, (col0 + col1) / 2, 10).translateX(x).translateZ(z));
      for (let j = 0; j < 6; j++) {
        const cy = col0 + 0.06 + (j * (len - 0.04)) / 5;
        const clamp = box(0.03, 0.012, 0.03, M.alu, x * 1.01, cy, z * 1.01);
        clamp.rotation.y = a; stack.add(clamp);
      }
      const con = box(0.05, 0.035, 0.03, M.anod, x * 1.02, col1 - 0.07, z * 1.02);
      con.rotation.y = a; stack.add(con);
      // phase 25: status LEDs on the connector bracket
      const lg = new THREE.Group(); lg.position.set(x * 1.02, col1 - 0.07, z * 1.02); lg.rotation.y = a;
      lg.add(led(0x33ff66, -0.012, 0.008, 0.016), led(0xffaa22, 0.0, 0.008, 0.016, 2.1, 0.5), led(0x3399ff, 0.012, 0.008, 0.016));
      stack.add(lg);
    }
    stack.add(box(0.012, 0.16, 0.003, M.brass, 0.07, col0 + 0.2, apo + 0.002));
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.4;
      const sw = box(0.04, 0.03, 0.025, M.anod, Math.cos(a) * (rc + 0.02), col1 - 0.025, Math.sin(a) * (rc + 0.02));
      sw.rotation.y = -a; stack.add(sw);
    }
  }
  // dispensers (eject) and bolted satellites (stay: later deployments)
  const ejecta: { obj: THREE.Object3D; t0: number; speed: number; w: THREE.Vector3 }[] = [];
  const disp = (k: number, y: number, w: number, l: number, t0: number) => {
    const sat = cubeSat(w * 0.98, l * 0.92);
    const d = dispenser(w, l, sat, hatches, t0);
    onFacet(d, k, y);
    ejecta.push({ obj: sat, t0: t0 + 0.6, speed: 0.75, w: V((Math.random() - 0.5) * 0.35, (Math.random() - 0.5) * 0.35, (Math.random() - 0.5) * 0.2) });
  };
  disp(3, yA, 0.1, 0.36, 28.2);
  disp(9, yA, 0.1, 0.36, 31.4);
  disp(6, yA, 0.1, 0.36, 26.6);
  disp(2, yB, 0.1, 0.24, 33.8);
  disp(10, yB, 0.1, 0.24, 30.0);
  disp(5, yB, 0.1, 0.13, 35.6);
  disp(7, yB, 0.1, 0.13, 37.0);
  /** a small satellite bolted to a facet: MLI body, cells, optional dish or boom */
  const smallSat = (k: number, y: number, mli: THREE.Material, w: number, h: number, d: number, extra?: "dish" | "boom" | "panel") => {
    const c = new THREE.Group();
    c.add(box(w + 0.02, h + 0.02, 0.012, M.alu, 0, 0, 0.006));                           // adapter plate
    c.add(box(w, h, d, mli, 0, 0, 0.012 + d / 2));
    const cp = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.86, h * 0.5), CELLS);
    cp.position.set(0, h * 0.2, 0.012 + d + 0.0008); c.add(cp);
    if (extra === "dish") {
      const dish = new THREE.Mesh(new THREE.SphereGeometry(w * 0.55, 32, 12, 0, Math.PI * 2, 0, 0.6), M.black);
      dish.rotation.x = -Math.PI / 2; dish.position.set(0, -h * 0.15, 0.012 + d + w * 0.5); c.add(dish);
      c.add(cyl(0.004, 0.004, w * 0.42, M.alu, 0, 8).rotateX(Math.PI / 2).translateY(0.012 + d + w * 0.25).translateZ(h * 0.15));
    }
    if (extra === "boom") c.add(cyl(0.006, 0.006, h * 1.4, M.alu, h * 0.2, 8).translateZ(0.012 + d + 0.01));
    if (extra === "panel") for (const sx of [-1, 1]) {
      const p = box(0.006, h * 0.9, d * 0.95, M.alu, sx * (w / 2 + 0.004), 0, 0.012 + d / 2);
      const pc = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.9, h * 0.85), CELLS);
      pc.position.set(sx * (w / 2 + 0.008), 0, 0.012 + d / 2); pc.rotation.y = (sx * Math.PI) / 2;
      c.add(p, pc);
    }
    // phase 25: two LEDs in a lower corner of the top face: a steady green one, a slow amber blinker
    c.add(led(0x33ff66, -w * 0.38, -h * 0.42, 0.012 + d + 0.002), led(0xffaa22, -w * 0.3, -h * 0.42, 0.012 + d + 0.002, 1.6 + k * 0.13, 0.15));
    onFacet(c, k, y);
  };
  makeTexMats();
  smallSat(0, yA, MLI, 0.2, 0.3, 0.16, "panel");
  smallSat(1, yA, MLI_AG, 0.18, 0.26, 0.12);
  smallSat(11, yA, MLI_CU, 0.18, 0.28, 0.14, "boom");
  smallSat(4, yA, M.anod, 0.2, 0.3, 0.1);
  smallSat(8, yA, MLI_CU, 0.2, 0.3, 0.12);
  smallSat(0, yB, MLI_CU, 0.2, 0.26, 0.18, "dish");
  smallSat(1, yB, M.anod, 0.16, 0.22, 0.1, "boom");
  smallSat(11, yB, MLI, 0.18, 0.26, 0.14);
  smallSat(4, yB, MLI_AG, 0.18, 0.24, 0.12, "panel");
  smallSat(8, yB, MLI, 0.18, 0.26, 0.12);
  // cube adapter on top of the column: the PocketQube pod on the +z face (rail across the stack, door
  // pointing away from the Earth), dispensers and small satellites on the other faces
  const cs = 0.5, cy0 = col1 + 0.01, cyc = cy0 + cs / 2;
  stack.add(box(cs, cs, cs, M.cube, 0, cyc, 0));
  for (const [ex, ez] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) stack.add(box(0.03, cs + 0.004, 0.03, M.alu, ex * (cs / 2 - 0.012), cyc, ez * (cs / 2 - 0.012)));
  for (const yy of [cy0, cy0 + cs]) stack.add(box(cs + 0.01, 0.014, cs + 0.01, M.alu, 0, yy, 0));
  const onCube = (o: THREE.Object3D, normal: THREE.Vector3, along: THREE.Vector3) => {
    // o: local +y out of the face, +z along `along` (in the face plane)
    const h = new THREE.Group();
    const y = normal.clone().normalize(), z = along.clone().normalize(), x = y.clone().cross(z);
    h.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
    h.position.set(0, cyc, 0).addScaledVector(y, cs / 2 + 0.007);
    h.add(o);
    stack.add(h);
    return h;
  };
  // phase 25: greebles on the cube: bolt rows along the edges of every face, an inset access panel and
  // small fittings in the free corners (vent grille, connector, purge port, cable clamp)
  {
    const boltG = new THREE.CylinderGeometry(0.0045, 0.0045, 0.004, 6);
    const greeble = (seed: number) => {
      const g = new THREE.Group();
      g.position.y = -0.007;                              // onCube lifts by 7 mm; these sit on the face
      const ms: THREE.Matrix4[] = [];
      for (let k = -8; k <= 8; k++) {
        const a = k * 0.024;
        for (const [x, z] of [[a, 0.215], [a, -0.215], [0.215, a], [-0.215, a]]) ms.push(new THREE.Matrix4().makeTranslation(x, 0.002, z));
      }
      const im = new THREE.InstancedMesh(boltG, M.alu, ms.length);
      ms.forEach((m, i) => im.setMatrixAt(i, m));
      g.add(im);
      // seam around the face just inside the bolt rows
      for (const [w, d, x, z] of [[0.4, 0.004, 0, 0.2], [0.4, 0.004, 0, -0.2], [0.004, 0.4, 0.2, 0], [0.004, 0.4, -0.2, 0]]) g.add(box(w, 0.0015, d, M.anod, x, 0.0008, z));
      const corners: [number, number][] = [[0.185, 0.185], [-0.185, 0.185], [-0.185, -0.185], [0.185, -0.185]];
      corners.forEach(([x, z], i) => {
        const kind = (i + seed) % 4;
        if (kind === 0) {                                   // vent grille
          g.add(box(0.036, 0.004, 0.026, M.anod, x, 0.002, z));
          for (let r = -2; r <= 2; r++) g.add(box(0.032, 0.006, 0.002, M.dark, x, 0.004, z + r * 0.005));
        } else if (kind === 1) {                            // connector bracket
          g.add(box(0.03, 0.016, 0.022, M.anod, x, 0.008, z), cyl(0.006, 0.006, 0.012, M.alu, 0.022, 12).translateX(x).translateZ(z));
          g.add(led(seed % 2 ? 0x33ff66 : 0x3399ff, x + 0.009, 0.0165, z + 0.006, seed % 2 ? 0 : 1.7, 0.5, 0.0026));   // phase 25
        } else if (kind === 2) {                            // purge port with a flange
          g.add(cyl(0.012, 0.012, 0.003, M.alu, 0.0015, 16).translateX(x).translateZ(z), cyl(0.005, 0.005, 0.014, M.brass, 0.008, 12).translateX(x).translateZ(z));
        } else {                                            // cable clamp with a short harness stub
          g.add(box(0.026, 0.008, 0.012, M.alu, x, 0.004, z), cyl(0.005, 0.005, 0.05, M.black, 0.009, 8).rotateX(Math.PI / 2).translateX(x).translateY(z));   // local y = face z after the turn
        }
      });
      return g;
    };
    const faces: [THREE.Vector3, THREE.Vector3][] = [[V(1, 0, 0), V(0, 1, 0)], [V(-1, 0, 0), V(0, 1, 0)], [V(0, 0, 1), V(0, 1, 0)], [V(0, 0, -1), V(0, 1, 0)], [V(0, 1, 0), V(1, 0, 0)]];
    faces.forEach(([n, a], i) => onCube(greeble(i), n, a));
  }
  const pod = albaPod(hatches, 45.8);
  pod.group.position.z = -pod.len / 2;                // rail centred on the face
  onCube(pod.group, V(0, 0, 1), V(-1, 0, 0));          // stack -x = away from the Earth
  // -z face: two 2U dispensers side by side (eject sideways, late); +x face (Earth side): a silver microsat; -x face (zenith): a copper-MLI sat with a dish
  for (const sx of [-1, 1]) {
    const sat = cubeSat(0.098, 0.22);
    const d = dispenser(0.1, 0.24, sat, hatches, 39 + sx);
    d.rotation.x = -Math.PI / 2;  // its +z out of the face (= onCube +y)
    d.position.x = sx * 0.1;
    onCube(d, V(0, 0, -1), V(0, 1, 0));
    ejecta.push({ obj: sat, t0: 39.6 + sx, speed: 0.7, w: V(0.12 * sx, 0.1, -0.08) });
  }
  const sv = new THREE.Group();
  sv.add(box(0.34, 0.16, 0.34, MLI_AG, 0, 0.08, 0));
  const svc = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), CELLS); svc.rotation.x = -Math.PI / 2; svc.position.y = 0.1605; sv.add(svc);
  sv.add(led(0x33ff66, 0.16, 0.163, 0.16), led(0xff3322, 0.16, 0.163, 0.14, 1.1, 0.1));   // phase 25
  onCube(sv, V(1, 0, 0), V(0, 1, 0));
  const cu = new THREE.Group();
  cu.add(box(0.3, 0.18, 0.3, MLI_CU, 0, 0.09, 0));
  // phase 28b: details. Separation ring and base frame
  cu.add(cyl(0.11, 0.11, 0.012, M.alu, -0.004, 40), box(0.31, 0.008, 0.31, M.anod, 0, 0.004, 0));
  // aluminium tape over the blanket seams: vertical edges, top rim, and a horizontal seam on each side
  for (const [x, z] of [[0.15, 0.15], [-0.15, 0.15], [-0.15, -0.15], [0.15, -0.15]]) cu.add(box(0.014, 0.182, 0.014, M.alu, x, 0.09, z));
  for (const sx of [-1, 1]) {
    cu.add(box(0.302, 0.01, 0.006, M.alu, 0, 0.178, sx * 0.15), box(0.006, 0.01, 0.302, M.alu, sx * 0.15, 0.178, 0));
    cu.add(box(0.3, 0.004, 0.003, M.alu, 0, 0.1, sx * 0.1515), box(0.003, 0.004, 0.3, M.alu, sx * 0.1515, 0.07, 0));
  }
  // white radiator panel (+x side) with its bolt heads
  cu.add(box(0.004, 0.11, 0.2, M.offwhite, 0.152, 0.085, 0));
  for (const [y, z] of [[0.035, -0.09], [0.035, 0.09], [0.135, -0.09], [0.135, 0.09]]) cu.add(cyl(0.004, 0.004, 0.004, M.alu, 0, 8).rotateZ(Math.PI / 2).translateY(-0.155).translateX(y).translateZ(z));
  // star tracker on the top corner: bracket, body, tilted sun baffle with a black inside
  const stt = new THREE.Group();
  stt.add(box(0.05, 0.012, 0.05, M.anod, 0, 0.006, 0), box(0.036, 0.04, 0.036, M.anod, 0, 0.032, 0));
  const baffle = cyl(0.024, 0.016, 0.06, M.alu, 0.075, 24, true);
  const bIn = cyl(0.023, 0.015, 0.059, M.dark, 0.075, 24, true); bIn.scale.set(0.98, 1, 0.98);
  stt.add(baffle, bIn, cyl(0.016, 0.016, 0.004, M.black, 0.047, 20));
  stt.rotation.set(0.45, 0, -0.35); stt.position.set(-0.1, 0.18, -0.1);
  cu.add(stt);
  // coarse sun sensors (two top corners) and a magnetometer boom stub
  for (const [x, z] of [[0.115, -0.115], [-0.115, 0.115]]) {
    cu.add(box(0.022, 0.008, 0.022, M.anod, x, 0.184, z));
    const g = box(0.012, 0.0015, 0.012, M.carbon, x, 0.1888, z); cu.add(g);
  }
  cu.add(box(0.07, 0.006, 0.006, M.alu, -0.18, 0.15, 0.06), box(0.012, 0.012, 0.012, M.anod, -0.218, 0.15, 0.06));
  // four cold-gas thruster nozzles on the bottom corners, canted out
  for (const [x, z] of [[0.13, 0.13], [-0.13, 0.13], [-0.13, -0.13], [0.13, -0.13]]) {
    const n = cyl(0.004, 0.009, 0.018, M.alu, 0, 12, true);
    n.position.set(x, 0.02, z); n.rotation.set(-Math.sign(z) * 0.5, 0, Math.sign(x) * 0.5);
    cu.add(n, cyl(0.006, 0.006, 0.008, M.brass, 0.012, 10).translateX(x).translateZ(z));
  }
  // connector panel (-z side) with a harness loop
  cu.add(box(0.08, 0.05, 0.004, M.anod, 0.06, 0.06, -0.152));
  for (const dx of [-0.025, 0, 0.025]) cu.add(cyl(0.006, 0.006, 0.012, M.alu, 0, 12).rotateX(Math.PI / 2).translateX(0.06 + dx).translateY(-0.158).translateZ(-0.06));
  const harness = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0.035, 0.06, -0.164), V(0.0, 0.03, -0.175), V(-0.06, 0.05, -0.17), V(-0.09, 0.11, -0.158)]), 20, 0.004, 6), M.black);
  cu.add(harness);
  // high-gain antenna: gimbal post and yoke, parabolic reflector (white front, dark back, rim), feed horn on
  // three struts (replaces the black spherical cap)
  const hga = new THREE.Group();
  hga.add(cyl(0.018, 0.022, 0.03, M.anod, 0.015, 20), cyl(0.008, 0.008, 0.035, M.alu, 0.045, 12));
  hga.add(box(0.05, 0.008, 0.012, M.anod, 0, 0.064, 0), box(0.006, 0.03, 0.012, M.anod, -0.024, 0.078, 0), box(0.006, 0.03, 0.012, M.anod, 0.024, 0.078, 0));
  const dR = 0.12, dF = 0.07;                                   // radius, focal length
  const dProf: THREE.Vector2[] = [];
  for (let i = 0; i <= 16; i++) { const r = (dR * i) / 16; dProf.push(new THREE.Vector2(Math.max(r, 0.0005), (r * r) / (4 * dF))); }
  const refl = new THREE.Group();
  const front = new THREE.Mesh(new THREE.LatheGeometry(dProf, 48), Object.assign(M.offwhite.clone(), { side: THREE.DoubleSide }));
  const back = new THREE.Mesh(new THREE.LatheGeometry(dProf.map((v) => new THREE.Vector2(v.x, v.y - 0.003)), 48), Object.assign(M.anod.clone(), { side: THREE.DoubleSide }));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(dR, 0.003, 6, 48), M.alu); rim.rotation.x = Math.PI / 2; rim.position.y = (dR * dR) / (4 * dF);
  refl.add(back, front, rim);
  for (let k = 0; k < 3; k++) {                               // struts from the rim to the feed at the focus
    const a = (k * 2 * Math.PI) / 3, pR = V(Math.cos(a) * dR * 0.92, (0.85 * dR * 0.85 * dR) / (4 * dF), Math.sin(a) * dR * 0.92), pF = V(0, dF - 0.012, 0);
    const len = pR.distanceTo(pF);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, len, 6), M.alu);
    st.position.copy(pR).add(pF).multiplyScalar(0.5);
    st.quaternion.setFromUnitVectors(V(0, 1, 0), pF.clone().sub(pR).normalize());
    refl.add(st);
  }
  refl.add(cyl(0.012, 0.007, 0.026, M.gold, dF - 0.01, 16), cyl(0.013, 0.013, 0.004, M.anod, dF + 0.004, 16));   // feed horn
  refl.position.y = 0.085; refl.rotation.set(0.32, 0, 0.18);
  hga.add(refl);
  hga.position.set(0.03, 0.18, 0.02);
  cu.add(hga);
  cu.add(cyl(0.004, 0.004, 0.1, M.alu, 0.23, 8).translateX(-0.12).translateZ(0.12));   // UHF whip, moved to a corner
  cu.add(led(0xff3322, 0.13, 0.183, 0.13, 0.9, 0.12), led(0x3399ff, 0.11, 0.183, 0.13));   // phase 25
  onCube(cu, V(-1, 0, 0), V(0, 1, 0));
  // microsat on top: MLI body, folded panels, antenna, separation ring
  const top = new THREE.Group();
  top.add(cyl(0.2, 0.2, 0.04, M.alu, 0.02, 48));
  const body = box(0.42, 0.5, 0.42, MLI, 0, 0.29, 0);
  top.add(body);
  for (const sx of [-1, 1]) {
    const p = box(0.012, 0.46, 0.38, M.alu, sx * 0.218, 0.29, 0);
    const c = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.44), CELLS);
    c.position.set(sx * 0.225, 0.29, 0); c.rotation.y = (sx * Math.PI) / 2;
    top.add(p, c);
  }
  top.add(cyl(0.008, 0.008, 0.18, M.alu, 0.63, 12), box(0.1, 0.06, 0.1, M.anod, 0.12, 0.57, 0.1));
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.03, 24), M.alu);
  st.position.set(-0.1, 0.555, -0.1); top.add(st);
  top.add(led(0xffffff, 0.0, 0.725, 0.0, 1.5, 0.05, 0.005), led(0x33ff66, 0.18, 0.541, 0.18));   // phase 25: strobe on the antenna tip
  top.position.y = cy0 + cs + 0.008;
  stack.add(top);
  return { stack, ejecta, top, pod, cubeY: cyc };
}

/** vacuum plume: additive shells below the nozzle exit (phase 25: wide fans and a short core) */
function plume() {
  const mk = (r0: number, r1: number, len: number, core: number) => {
    const geo = new THREE.CylinderGeometry(r0, r1, len, 64, 24, true);
    geo.translate(0, -len / 2, 0);
    const mat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, k: { value: 1 }, len: { value: len }, core: { value: core } },
      vertexShader: `varying float vA; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ vA = -position.y; vP = position; vec4 wp = modelMatrix * vec4(position,1.0);
          vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `uniform float time; uniform float k; uniform float len; uniform float core;
        varying float vA; varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float u = clamp(vA / len, 0.0, 1.0);
          float edge = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 1.6);
          float fl = 0.85 + 0.15 * sin(time * 63.0 + vA * 9.0) * sin(time * 41.0 + atan(vP.z, vP.x) * 5.0);
          float i = edge * pow(1.0 - u, 2.6 + core) * k * fl;
          vec3 hot = mix(vec3(1.0, 0.86, 0.55), vec3(1.0, 0.98, 0.9), core);
          vec3 c = mix(hot * 3.2, vec3(0.9, 0.38, 0.12), smoothstep(0.0, 0.45, u));
          c = mix(c, vec3(0.35, 0.3, 0.55), smoothstep(0.4, 1.0, u));
          gl_FragColor = vec4(max(c * i * (0.12 + 0.5 * core), vec3(0.0)), 1.0); }`,   // phase 25: softer core (it read as a solid cone without bloom)
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    return new THREE.Mesh(geo, mat);
  };
  /** phase 25: vacuum fan: a trumpet-shaped shell whose wall turns from ~a0 to ~a1 (deg from the axis) over
   *  len metres; brightness falls off fast with the distance from the nozzle exit */
  const fan = (a0: number, a1: number, len: number, fall: number, gain: number) => {
    const prof: THREE.Vector2[] = [];
    let r = 0.47, y = 0;
    const N = 40, ds = len / N;
    for (let i = 0; i <= N; i++) {
      prof.push(new THREE.Vector2(r, y));
      const a = ((a0 + (a1 - a0) * Math.pow(i / N, 0.55)) * Math.PI) / 180;
      r += Math.sin(a) * ds; y -= Math.cos(a) * ds;
    }
    const geo = new THREE.LatheGeometry(prof, 72);
    const mat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 }, k: { value: 1 }, fall: { value: fall }, gain: { value: gain } },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ vP = position; vec4 wp = modelMatrix * vec4(position,1.0);
          vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `uniform float time; uniform float k; uniform float fall; uniform float gain;
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main(){ float dist = max(length(vP) - 0.47, 0.0);
          // phase 25 fix: clamp before pow. |n.v| can round to just above 1 (vV is interpolated, not unit
          // length): pow of a negative number is NaN, and the bloom blur spread it as flashing black blocks
          float graze = 0.35 + 0.65 * pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), 1.3);   // thicker where seen edge-on
          float fl = 0.88 + 0.12 * sin(time * 57.0 + dist * 11.0) * sin(time * 37.0 + atan(vP.z, vP.x) * 6.0);
          float i = exp(-dist * fall) * graze * k * fl;
          vec3 c = mix(vec3(1.0, 0.86, 0.62), vec3(0.95, 0.45, 0.18), smoothstep(0.0, 0.6, dist));
          c = mix(c, vec3(0.38, 0.32, 0.6), smoothstep(0.6, 2.2, dist));
          gl_FragColor = vec4(max(c * i * gain, vec3(0.0)), 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    return new THREE.Mesh(geo, mat);
  };
  const g = new THREE.Group();
  // phase 25: in vacuum the exhaust spreads almost sideways and thins out within a couple of metres:
  // two fan shells (wide and very wide) and a short bright core at the exit
  const wide = fan(28, 86, 3.2, 1.9, 0.55), wider = fan(14, 62, 3.0, 1.5, 0.45), inner = mk(0.34, 0.75, 1.6, 1);
  g.add(wide, wider, inner);
  g.position.y = -4.58;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffc070, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.set(1.4, 1.4, 1);
  glow.position.y = -0.3;
  g.add(glow);
  const set = (k: number, t: number) => {
    for (const m of [wide, wider, inner]) {
      const u = (m.material as THREE.ShaderMaterial).uniforms;
      u.k.value = k; u.time.value = t;
    }
    (glow.material as THREE.SpriteMaterial).opacity = k * 0.32;   // phase 25: weaker
    g.visible = k > 0.002;
  };
  return { group: g, set };
}

/** RCS puffs (phase 25): each firing is a burst of soft gas clouds that appear at the nozzle, shoot out,
 *  slow down (drag-like), swell and fade within about a second; normal blending, so they read as gas */
class Puffs {
  readonly points: THREE.Points;
  private static N = 360;
  private p0 = new Float32Array(Puffs.N * 3);
  private v = new Float32Array(Puffs.N * 3);
  private p = new Float32Array(Puffs.N * 3);
  private age = new Float32Array(Puffs.N).fill(99);
  private life = new Float32Array(Puffs.N).fill(1);
  private s1 = new Float32Array(Puffs.N);
  private a = new Float32Array(Puffs.N);
  private sz = new Float32Array(Puffs.N);
  private next = 0;
  constructor() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.p, 3));
    g.setAttribute("alpha", new THREE.BufferAttribute(this.a, 1));
    g.setAttribute("size", new THREE.BufferAttribute(this.sz, 1));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      // scale: drawing-buffer pixels per metre at 1 m (set every frame from the camera)
      uniforms: { tex: { value: glowTexture() }, scale: { value: 800 } },
      vertexShader: "uniform float scale; attribute float alpha; attribute float size; varying float vA; void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = alpha > 0.0 ? size * scale / max(-mv.z, 0.05) : 0.0; gl_Position = projectionMatrix * mv; }",
      fragmentShader: "uniform sampler2D tex; varying float vA; void main(){ vec4 t = texture2D(tex, gl_PointCoord); if (vA <= 0.0) discard; gl_FragColor = vec4(vec3(0.9, 0.92, 0.96), t.a * vA * 0.42); }",
      transparent: true, depthWrite: false, blending: THREE.NormalBlending,
    }));
    this.points.frustumCulled = false;
  }
  emit(at: THREE.Vector3, dir: THREE.Vector3, n: number) {
    for (let i = 0; i < n; i++) {
      const j = this.next++ % Puffs.N;
      this.p0.set([at.x, at.y, at.z], j * 3);
      const s = 1.6 + Math.random() * 2.4, sp = 0.45;
      this.v.set([(dir.x + (Math.random() - 0.5) * sp) * s, (dir.y + (Math.random() - 0.5) * sp) * s, (dir.z + (Math.random() - 0.5) * sp) * s], j * 3);
      this.age[j] = -Math.random() * 0.08;              // a short burst, not all at once
      this.life[j] = 0.7 + Math.random() * 0.5;
      this.s1[j] = 0.45 + Math.random() * 0.55;         // final diameter (m)
    }
  }
  update(dt: number) {
    const K = 2.8;                                     // drag: travels v / K metres in all
    for (let j = 0; j < Puffs.N; j++) {
      this.age[j] += dt;
      const t = this.age[j], u = t / this.life[j];
      if (t < 0 || u >= 1) { this.a[j] = 0; continue; }
      const f = (1 - Math.exp(-K * t)) / K;
      for (let k = 0; k < 3; k++) this.p[j * 3 + k] = this.p0[j * 3 + k] + this.v[j * 3 + k] * f;
      this.sz[j] = 0.05 + this.s1[j] * (1 - Math.exp(-4.5 * t));
      this.a[j] = Math.min(1, t / 0.04) * Math.pow(1 - u, 1.6);
    }
    const at = this.points.geometry.attributes;
    at.position.needsUpdate = at.alpha.needsUpdate = at.size.needsUpdate = true;
  }
}

/** phase 25: each faded material's own opacity / transparency (materials are shared between runs) */
/** phase 28: the camera keys (shot()), named for the cinematic editor. `fixed`: time not editable
 *  (start, the pull-back start that other timings hang on, end). */
export const CINE_KEYS: { id: string; t: number; label: string; fixed?: boolean }[] = [
  { id: "k0", t: 0, label: "Opening: shaded side", fixed: true },
  { id: "k6", t: 6, label: "Over the stage" },
  { id: "k11", t: 11.5, label: "Round to the sunlit side" },
  { id: "k17", t: 17, label: "Stage close-up" },
  { id: "k24", t: 24, label: "Along the stack" },
  { id: "k32", t: 32, label: "Ahead of the stack" },
  { id: "k39", t: 39, label: "In front of the pod" },
  { id: "k45", t: 45.4, label: "Over the door" },
  { id: "k47", t: 47.4, label: "Door close-up (release)" },
  { id: "k51", t: 51.6, label: "Over SC-1" },
  { id: "k56", t: 56, label: "Following SC-1" },
  { id: "k66", t: 66, label: "Pull-back starts", fixed: true },
  { id: "k89", t: 89, label: "End: whole Earth", fixed: true },
];
const TAIL_KEY = CINE_KEYS.findIndex((k) => k.id === "k56");   // phase 28: first key that rides with SC-1
/** roll (deg): the view's roll against a level horizon at that key (positive = the old built-in direction).
 *  Between keys the roll only ever turns one way (a key that would turn back is taken a full turn further:
 *  0 after 250 means 360), never faster than ROLL_RATE, without overshoot (monotone cubic). */
export interface CineEdit { dt?: number; dp?: number[]; dl?: number[]; fov?: number; roll?: number }
const ROLL_RATE = 45;   // deg/s
const HORIZON_DIP = 22.6;   // deg below level at 520 km
/** phase 28b: the camera-key edits made in the editor (1 Dec 2026), now the defaults. The rolls replace the
 *  hidden ones (180 deg over the pod, then the turn back to world up): one way, 0 -> 360 from 24 to 56 s. */
export const CINE_DEFAULT_EDITS: Record<string, CineEdit> = {
  k0: { dp: [1.05, -0.25, 0], dl: [0, -0.05, 0.05] },
  k6: { fov: 46, dp: [0, 0, -0.1], dl: [1.8, 0, 0] },
  k11: { fov: 46 },
  k17: { dp: [2.1, 0, 0] },
  k24: { dt: -2, roll: 9 },
  k32: { dt: -0.3, fov: 29, roll: 15 },
  k39: { roll: 90 },
  k45: { roll: 150, fov: 29 },
  k47: { fov: 29 },
  k51: { dp: [-0.6, 0.05, 0.25], dl: [-0.05, 0.25, -0.05], fov: 24 },
  k56: { dp: [-0.3, 0.2, 0.4], fov: 34 },
  k66: { dp: [0, 0, -0.75] },
};
/** the edits in force: the user's (Settings) per key, else the defaults */
export function cineEdit(id: string): CineEdit {
  return store.settings.cineEdits?.[id] ?? CINE_DEFAULT_EDITS[id] ?? {};
}
/** monotone cubic (Fritsch-Carlson): no overshoot between the keys */
function pchip(T: number[], y: number[], t: number): number {
  const n = T.length;
  if (t <= T[0]) return y[0];
  if (t >= T[n - 1]) return y[n - 1];
  const h = T.slice(1).map((v, i) => v - T[i]), d = h.map((hi, i) => (y[i + 1] - y[i]) / hi);
  const m = y.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (3 * (h[i - 1] + h[i])) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i])));
  let i = 0;
  while (i < n - 2 && t >= T[i + 1]) i++;
  const u = (t - T[i]) / h[i], u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * y[i] + (u3 - 2 * u2 + u) * h[i] * m[i] + (-2 * u3 + 3 * u2) * y[i + 1] + (u3 - u2) * h[i] * m[i + 1];
}

const ORIG = new WeakMap<THREE.Material, { o: number; t: boolean }>();

// phase 25: smootherstep (zero velocity and acceleration at both ends: no jerk where a move starts or stops)
const ease = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (x * (x * 6 - 15) + 10));
/** phase 25: cubic spline value at t in segment i: zero slope at the first key, zero curvature at the last */
function spline(T: number[], y: number[], i: number, t: number): number {
  const n = T.length;
  const h = (k: number) => T[k + 1] - T[k];
  // tridiagonal system for the second derivatives M (Thomas algorithm)
  const a = new Array(n).fill(0), b = new Array(n).fill(0), c = new Array(n).fill(0), d = new Array(n).fill(0);
  b[0] = 2 * h(0); c[0] = h(0); d[0] = 6 * ((y[1] - y[0]) / h(0));
  for (let k = 1; k < n - 1; k++) {
    a[k] = h(k - 1); b[k] = 2 * (h(k - 1) + h(k)); c[k] = h(k);
    d[k] = 6 * ((y[k + 1] - y[k]) / h(k) - (y[k] - y[k - 1]) / h(k - 1));
  }
  b[n - 1] = 1; d[n - 1] = 0;
  for (let k = 1; k < n; k++) { const w = a[k] / b[k - 1]; b[k] -= w * c[k - 1]; d[k] -= w * d[k - 1]; }
  const M = new Array(n).fill(0);
  M[n - 1] = d[n - 1] / b[n - 1];
  for (let k = n - 2; k >= 0; k--) M[k] = (d[k] - c[k] * M[k + 1]) / b[k];
  const hi = h(i), A = T[i + 1] - t, B = t - T[i];
  return (M[i] * A * A * A + M[i + 1] * B * B * B) / (6 * hi) + (y[i] / hi - (M[i] * hi) / 6) * A + (y[i + 1] / hi - (M[i + 1] * hi) / 6) * B;
}

/** phase 25: pull-back profile: share of the log distance covered at u (0..1). Rate rises from a slow
 *  start to a peak at about a third, then a long deceleration. Table of the integral of (u+0.05)^1.4 (1-u)^2.4. */
const PULL_G = (() => {
  const N = 600, g: number[] = [0];
  const f = (u: number) => Math.pow(u + 0.05, 1.4) * Math.pow(1 - u, 2.4);
  for (let i = 1; i <= N; i++) g.push(g[i - 1] + (f((i - 1) / N) + f(i / N)) / 2);
  return g.map((v) => v / g[N]);
})();
const pullG = (u: number) => {
  const x = Math.min(1, Math.max(0, u)) * (PULL_G.length - 1), i = Math.min(PULL_G.length - 2, Math.floor(x));
  return PULL_G[i] + (PULL_G[i + 1] - PULL_G[i]) * (x - i);
};

export class LaunchCinematic {
  t = 0;
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bg = new THREE.Scene();
  private fg = new THREE.Scene();
  private bgCam = new THREE.PerspectiveCamera(40, 1, 5, 4e5);
  private cam = new THREE.PerspectiveCamera(40, 1, 0.01, 400);
  private earth = createEarth();
  private hatches: Hatch[] = [];
  private eject: Ejecta[] = [];
  private stackObj: ReturnType<typeof stageAndAdapter>;
  private pl = plume();
  private puffs = new Puffs();
  private sun = new THREE.DirectionalLight(0xfff1dc, 3.2);
  private ours: THREE.Group;
  private oursEj: Ejecta | null = null;
  private oursHalfH = 0.029;
  private stars: THREE.Points | null = null;
  private envRT = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  private envCam = new THREE.CubeCamera(5, 4e5, this.envRT);
  private envT = -99;
  private raf = 0;
  private last = performance.now();
  private ro: ResizeObserver;
  private topEj: Ejecta | null = null;
  private puffed = new Set<number>();
  /** phase 25: Settings open over the cinematic: time stands still (frames are still drawn, so changes show) */
  paused = false;
  private sunSprite: THREE.Sprite | null = null;
  private leds: Led[] = [];
  private occN = 0;
  private occHit = 0;
  private sunBlock = 0;
  private occRay = new THREE.Raycaster();
  /** phase 25: the stack's materials and their own opacity, for the fade-out at the end of the pull-back */
  private fadeMats: THREE.Material[] = [];
  private fadeNow = 1;
  /** phase 25: the camera's up during the pull-back, carried from frame to frame */
  private pullUp: THREE.Vector3 | null = null;
  private bloom!: UnrealBloomPass;
  /** phase 25: Settings > cinematic orbit position (rad): the stack further along its orbit; the Earth and the
   *  Sun both turn by it about the orbit normal (+z), so the ground below and the lighting change together */
  private phi = ((store.settings.cineOrbit ?? 0) * Math.PI) / 180;

  constructor(private host: HTMLElement, private onEnd: () => void) {
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;   // r187: PCFSoft was removed
    host.appendChild(this.renderer.domElement);
    const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, rt);
    const bgPass = new RenderPass(this.bg, this.bgCam);
    const fgPass = new RenderPass(this.fg, this.cam);
    fgPass.clear = false;
    fgPass.clearDepth = true;
    this.composer.addPass(bgPass);
    this.composer.addPass(fgPass);
    // phase 25: bloom follows Settings (on / strength, as in the other views), applied every frame
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.45, 0.9);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    SUN.copy(SUN0).applyAxisAngle(V(0, 0, 1), this.phi);
    this.buildBackground();
    this.planEnding();
    this.stackObj = stageAndAdapter(this.hatches);
    this.leds = LEDS;
    this.fg.add(this.stackObj.stack, this.puffs.points);
    this.stackObj.stack.add(this.pl.group);
    // stack axis (local +y) along the flight direction, pitched up a touch
    this.stackObj.stack.rotation.z = -Math.PI / 2 + 0.06;
    this.stackObj.stack.updateMatrixWorld(true);
    this.stackObj.stack.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.pl.group.traverse((o) => { o.castShadow = false; o.receiveShadow = false; });
    // dispensed CubeSats
    for (const e of this.stackObj.ejecta) this.eject.push(this.prepEject(e.obj, e.t0, e.speed, e.w));
    // the 6P pod: SpaceCoffee-1 at the door (front face towards it), five more behind. SC-1 leaves
    // first, the next two follow, each later and slower than the one ahead so the gaps only grow;
    // the last three stay. Tumble starts once a satellite is clear of the door.
    const pod = this.stackObj.pod;
    this.ours = this.ourSat();
    (window as unknown as { __cine?: LaunchCinematic }).__cine = this;   // phase 28: editor / tests
    // bottom plate on the rails, level with the other PocketQubes' base plates (it used to sit half sunk)
    this.ours.position.copy(pod.slot(0)).add(V(0, this.oursHalfH - 0.004, 0));
    pod.group.add(this.ours);
    const clear = (k: number) => 0.075 + k * 0.064;
    for (const k of [1, 2, 3, 4, 5]) {
      const q = railPQ();
      q.position.copy(pod.slot(k));
      pod.group.add(q);
      q.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = o.receiveShadow = true; });
      if (k === 1) this.eject.push(this.prepEject(q, 50.4, 0.12, V(-0.02, 0.025, 0.03), clear(1)));
      if (k === 2) this.eject.push(this.prepEject(q, 53.8, 0.1, V(0.03, -0.015, -0.025), clear(2)));
    }
    this.stackObj.stack.updateMatrixWorld(true);
    this.oursEj = this.prepEject(this.ours, 47.6, 0.14, V(0.025, 0.035, 0.015), clear(0));   // rad/s tip-off
    this.eject.push(this.oursEj);
    const ej = this.prepEject(this.stackObj.top, 24.2, 0.25, V(0.015, 0.035, -0.02));
    this.topEj = ej;
    this.eject.push(ej);
    // lights: Sun (with shadows), Earthshine from below, faint ambient
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -3.5; sc.right = 3.5; sc.top = 3.5; sc.bottom = -3.5; sc.near = 0.5; sc.far = 30;
    this.sun.shadow.bias = -0.0003;
    this.sun.shadow.normalBias = 0.01;
    this.fg.add(this.sun, this.sun.target);
    const es = new THREE.DirectionalLight(0x7fa9d6, 0.55);
    es.position.set(0, -10, 0);
    this.fg.add(es, new THREE.AmbientLight(0x8899aa, 0.18), new THREE.HemisphereLight(0x223040, 0x4d6f96, 0.5));
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
    this.resize();
    this.raf = requestAnimationFrame(this.loop);
  }

  private buildBackground() {
    // the stack's sub-point near the Balearics: Iberia, the Mediterranean coasts and North Africa in
    // view, the sun glint on the sea during the pull-back; the Earth turns under the camera
    const lat = (29.5 * Math.PI) / 180, lon = (2.5 * Math.PI) / 180;   // picked from test renders: coasts early, glint late
    const up = V(Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat));
    const east = V(-Math.sin(lon), Math.cos(lon), 0);
    const n = up.clone().cross(east).normalize();            // north (ENU: e x n = u  =>  n = u x e)
    const m = new THREE.Matrix4().makeBasis(n, up, east);   // x -> north, y -> up, z -> east
    this.earth.ecef.quaternion.setFromRotationMatrix(m).invert();
    this.earth.root.position.set(0, -(RE_KM + ALT_KM), 0);
    this.earth.setLook(true, store.settings.clouds, true);
    this.bg.add(this.earth.root);
    const stars = makeStars(3e5, 4000, 1.4);
    this.bg.add(stars);
    this.stars = stars;
    const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffffff, sizeAttenuation: false, depthWrite: false, transparent: true }));
    sun.scale.set(0.16, 0.16, 1);
    sun.material.color.multiplyScalar(4);
    sun.position.copy(SUN.clone().multiplyScalar(3.5e5));
    this.bg.add(sun);
    this.sunSprite = sun;
    this.bg.background = new THREE.Color(0x000000);
  }

  /** phase 25: the last frame: whole Earth with north up, centre ~72 degrees of longitude from the
   *  subsolar point (gibbous, terminator roughly vertical), on the side nearer the stack so the zoom-out
   *  rises away from the Earth. Sets PULL_DIR / PULL_KM and the end of the camera's slow orbit. */
  private planEnding() {
    const root = this.earth.root;
    root.rotation.z = OMEGA * PULL_T1 + this.phi;
    root.updateMatrixWorld(true);
    const qE = this.earth.ecef.getWorldQuaternion(new THREE.Quaternion());
    const sunE = SUN.clone().applyQuaternion(qE.clone().invert());
    const sLat = Math.asin(sunE.z), sLon = Math.atan2(sunE.y, sunE.x);
    const cLat = Math.min(Math.max(sLat, (5 * Math.PI) / 180), (22 * Math.PI) / 180);   // phase 25: lower (Greenland off the glint)
    const Dc = RE_KM + 26000;
    let best: THREE.Vector3 | null = null;
    for (const sg of [-1, 1]) {
      const cLon = sLon + (sg * 66 * Math.PI) / 180;
      const cW = V(Math.cos(cLat) * Math.cos(cLon), Math.cos(cLat) * Math.sin(cLon), Math.sin(cLat)).applyQuaternion(qE);
      const Pf = root.position.clone().addScaledVector(cW, Dc);
      if (!best || Pf.y > best.y) best = Pf;
    }
    PULL_KM = best!.length();
    PULL_DIR.copy(best!).normalize();
    // the slow orbit ends above SC-1 on the zoom-out's side (same azimuth, steep)
    const h = V(PULL_DIR.x, 0, PULL_DIR.z).normalize();
    const el = (64 * Math.PI) / 180;
    DIRCAM_B.set(h.x * Math.cos(el), Math.sin(el), h.z * Math.cos(el));
    root.rotation.z = 0;
    root.updateMatrixWorld(true);
  }

  private ourSat(): THREE.Group {
    const g = new THREE.Group();
    loadFrontTexture();
    const params = new Map<string, Param>(store.params);
    const dep = params.get("sc.deployed");
    if (dep) params.set("sc.deployed", { ...dep, value: false });
    let model: THREE.Object3D;
    try {
      model = buildPrimitives(params).group;
      model.traverse((o) => {
        if (o.userData.isEdge || (o as THREE.Sprite).isSprite) o.visible = false;
        if (o.userData.internal) o.visible = false;
        if ((o as THREE.Mesh).isMesh) {
          o.castShadow = o.receiveShadow = true;
          // phase 25: glossier in the cinematic (this model's materials are its own)
          const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (m && "roughness" in m) m.roughness = Math.min(m.roughness, 0.6) * 0.45;
        }
      });
      model.scale.setScalar(0.001);
      const bb = new THREE.Box3().setFromObject(model);
      const sz = bb.getSize(new THREE.Vector3());
      const mx = Math.max(sz.x, sz.y, sz.z);
      if (mx > 0.062) model.scale.multiplyScalar(0.062 / mx);
      // phase 25: centre the model on its group; remember the half height so it can sit on the rail
      const b2 = new THREE.Box3().setFromObject(model), c = b2.getCenter(new THREE.Vector3());
      model.position.sub(c);
      this.oursHalfH = (b2.max.y - b2.min.y) / 2;
    } catch {
      model = pocketQube();
      this.oursHalfH = 0.029;
    }
    g.add(model);
    return g;
  }

  /** an object leaves along its parent's local +z (outward from its dispenser / pod) */
  private prepEject(obj: THREE.Object3D, t0: number, speed: number, w: THREE.Vector3, clear = 0): Ejecta {
    // clear: distance (m) travelled before the tumble starts (still on the rail / in the dispenser)
    return { obj, t0, v: V(0, 0, speed), w, p0: new THREE.Vector3(), q0: new THREE.Quaternion(), dir: new THREE.Vector3(), out: 0, clear };
  }

  private releaseIfDue(e: Ejecta) {
    if (e.out || this.t < e.t0) return;
    // reparent to the scene keeping the world pose; direction = the parent's +z (or the stack axis for the top)
    const par = e.obj.parent!;
    par.updateMatrixWorld(true);
    const isTop = e === this.topEj;
    const dir = isTop ? V(0, 1, 0).transformDirection(this.stackObj.stack.matrixWorld) : V(0, 0, 1).transformDirection(par.matrixWorld);
    this.fg.attach(e.obj);
    e.p0.copy(e.obj.position);
    e.q0.copy(e.obj.quaternion);
    e.dir.copy(dir);
    e.out = 1;
  }

  private ejectPose(e: Ejecta) {
    if (!e.out) return;
    const s = Math.max(0, this.t - e.t0);   // phase 28: the editor can seek back before the release
    // spring stroke: accelerate over the first 0.12 s, then coast
    const x = s < 0.12 ? (e.v.z * s * s) / 0.24 : e.v.z * (s - 0.06);
    e.obj.position.copy(e.p0).addScaledVector(e.dir, x);
    const sClear = e.clear > 0 ? e.clear / e.v.z + 0.06 : 0.08;
    const ang = e.w.length() * Math.max(0, s - sClear);
    const q = new THREE.Quaternion();
    if (e.w.lengthSq() > 0) q.setFromAxisAngle(e.w.clone().normalize(), ang);
    e.obj.quaternion.copy(q.multiply(e.q0));
  }

  /** camera keyframes: [t, position, look-at, fov]; functions so shots can follow moving objects */
  private shot(): { p: THREE.Vector3; l: THREE.Vector3; f: number; r: number } {
    const t = this.t;
    const S = this.stackObj.stack;
    void S;
    // the pod lies on the cube adapter's +z face; its rail runs up (world +y), door on top
    const pod = this.stackObj.pod;
    const podC = pod.group.localToWorld(V(0, 0.05, pod.len / 2));
    const doorW = pod.group.localToWorld(V(0, 0.045, pod.len));
    const oursW = this.ours.getWorldPosition(new THREE.Vector3());
    // SC-1 and the stack together: aim between them, back off as the gap grows
    // the camera orbits slowly (yaw about the vertical) from DIRCAM to DIRCAM_B while SC-1 drifts away
    const az = (v: THREE.Vector3) => Math.atan2(v.z, v.x);
    const yawA = az(DIRCAM);
    let yawB = az(DIRCAM_B);
    while (yawB - yawA > Math.PI) yawB -= 2 * Math.PI;                   // the shorter way round
    while (yawA - yawB > Math.PI) yawB += 2 * Math.PI;
    const yawK = ease((t - 52) / (PULL_T0 + 6 - 52));   // phase 25: still turning at PULL_T0 (no stop before the pull-back)
    const dirNow = DIRCAM.clone().applyAxisAngle(V(0, 1, 0), -(yawA + (yawB - yawA) * yawK - yawA));
    dirNow.y = DIRCAM.y + (DIRCAM_B.y - DIRCAM.y) * yawK;
    dirNow.normalize();
    // phase 28: after separation the camera stays with SC-1 (it used to frame the gap between SC-1 and the
    // pod, so SC-1 drifted to the edge and the view settled on the stack): aimed just past SC-1 towards the
    // stack, backing off only slowly as the gap grows, so the stack stays behind it in the frame
    const both = () => {
      const sep = oursW.distanceTo(podC);
      const aim = oursW.clone().lerp(podC, 0.02);
      const dist = Math.max(0.6, 0.15 * sep + 0.55);
      return { p: aim.clone().addScaledVector(dirNow, dist), l: aim.clone().add(V(0, -0.03 * dist, 0)) };
    };
    const K = CINE_KEYS.map((k, j) => [k.t, ...([
      // opening: start on the shaded side behind the stage, sweep over it to the sunlit side
      [() => V(-9.4, 1.2, -5.6), () => V(-3.0, -0.3, 0), 42],
      [() => V(-8.6, 4.6, -0.6), () => V(-2.8, -0.4, 0), 41],
      [() => V(-6.2, 2.9, 5.4), () => V(-2.6, -0.5, 0), 40],
      [() => V(-2.2, 2.4, 4.4), () => V(0.3, -0.1, 0), 38],
      [() => V(0.9, 2.6, 3.8), () => V(1.6, 0, 0), 40],
      [() => V(4.6, 2.6, 2.4), () => V(2.3, 0.1, 0), 40],
      // phase 25: one sweep from ahead of the stack, round in front of the pod and over its door (the
      // 180-degree roll for upright lettering is spread over the whole sweep, see step())
      [() => podC.clone().add(V(0.9, 0.7, 1.4)), () => podC, 30],
      [() => doorW.clone().add(V(0.16, 0.5, 0.5)), () => doorW, 28],   // phase 26: FOV at least 28
      [() => doorW.clone().add(V(0.12, 0.4, 0.28)), () => doorW.clone().add(V(0, -0.03, 0)), 28],
      // phase 25: after separation the camera keeps going over SC-1 to the stack's side, the view tilting up
      // from the door to the horizon (no roll back: the camera's up turns to world up on the way)
      [() => oursW.clone().add(V(0.1, 0.8, -0.3)), () => oursW, 28],
      [() => both().p, () => both().l, 28],
      [() => both().p, () => both().l, 30],
      [() => both().p, () => both().l, 40],
    ] as [() => THREE.Vector3, () => THREE.Vector3, number][])[j]] as [number, () => THREE.Vector3, () => THREE.Vector3, number]);
    // phase 28: Settings edits per key (the cinematic editor): time shift, position and look offsets (m),
    // FOV and an extra roll about the view axis (deg, its own spline channel; 0 = as designed)
    const E: Record<string, CineEdit> = Object.fromEntries(CINE_KEYS.map((k) => [k.id, cineEdit(k.id)]));
    const n = K.length;
    const T: number[] = [];
    for (let j = 0; j < n; j++) {
      const lo = j ? T[j - 1] + 0.3 : -Infinity, hi = j < n - 1 ? K[j + 1][0] - 0.3 : Infinity;
      T.push(CINE_KEYS[j].fixed ? K[j][0] : Math.min(hi, Math.max(lo, K[j][0] + (E[CINE_KEYS[j].id]?.dt ?? 0))));
    }
    const add = (v: THREE.Vector3, d?: number[]) => (d ? v.add(V(d[0] ?? 0, d[1] ?? 0, d[2] ?? 0)) : v);
    const P = K.map((k, j) => add(k[1](), E[CINE_KEYS[j].id]?.dp)), L = K.map((k, j) => add(k[2](), E[CINE_KEYS[j].id]?.dl));
    const F = K.map((k, j) => E[CINE_KEYS[j].id]?.fov ?? k[3]), R = K.map((_, j) => E[CINE_KEYS[j].id]?.roll ?? 0);
    // phase 25: C2 cubic spline through the keys (continuous acceleration, so no jerk at the keys; at rest
    // at the start, free at the end). The keys are evaluated now (moving subjects) and the spline is solved
    // every frame: 13 keys, 8 channels.
    const chans: number[][] = [P.map((v) => v.x), P.map((v) => v.y), P.map((v) => v.z), L.map((v) => v.x), L.map((v) => v.y), L.map((v) => v.z), F, R];
    let i = 0;
    while (i < n - 2 && t >= T[i + 1]) i++;
    let out = chans.map((y) => spline(T, y, i, Math.min(Math.max(t, T[0]), T[n - 1])));
    // phase 28: from "Following SC-1" on, the keys ride with SC-1 while the earlier ones stay at the pod: one
    // spline through both rang (the view swung up to ~30 deg off SC-1, towards the stack). The tail keys get
    // their own spline, blended in over 2.5 s.
    const j0 = TAIL_KEY;
    if (t > T[j0]) {
      const Tt = T.slice(j0);
      let it = 0;
      while (it < Tt.length - 2 && t >= Tt[it + 1]) it++;
      const tail = chans.map((y) => spline(Tt, y.slice(j0), it, Math.min(t, Tt[Tt.length - 1])));
      const w = ease((t - T[j0]) / 2.5);
      out = out.map((v, c) => v + (tail[c] - v) * w);
    }
    this.keyT = T;
    return { p: V(out[0], out[1], out[2]), l: V(out[3], out[4], out[5]), f: out[6], r: out[7] };
  }

  /** phase 28b: orientation table up to the pull-back, rebuilt when the edits change. Per 0.1 s: the view
   *  direction, an up vector carried along without twist (so looking straight down never spins the view)
   *  and the angle from it to the level horizon. The roll is then one explicit curve through the keys'
   *  rolls (one way only, rate-limited, monotone cubic), measured against the level horizon where the
   *  horizon is in view and carried smoothly through near-vertical stretches. */
  private keyT: number[] = CINE_KEYS.map((k) => k.t);
  private ori: { sig: string; up: THREE.Vector3[]; e: number[]; lam: number[]; kT: number[]; kR: number[]; kPhi: number[]; pT: number[]; pV: number[] } | null = null;
  private orient() {
    const sig = JSON.stringify(store.settings.cineEdits ?? {}) + "|" + this.phi;
    if (this.ori?.sig === sig) return this.ori;
    const tNow = this.t, oe = this.oursEj!;
    if (!oe.out) { const t0 = this.t; this.t = oe.t0; this.releaseIfDue(oe); this.t = t0; }   // pose SC-1 at any time
    const DT = 0.1, N = Math.ceil(PULL_T0 / DT) + 1;
    const up: THREE.Vector3[] = [], e: number[] = [], lam: number[] = [], F: THREE.Vector3[] = [], VIS: boolean[] = [];
    const ang = (a: THREE.Vector3, b: THREE.Vector3, f: THREE.Vector3) => Math.atan2(a.clone().cross(b).dot(f), a.dot(b)) * (180 / Math.PI);
    for (let k = 0; k < N; k++) {
      this.t = k * DT;
      this.ejectPose(oe);
      const sh = this.shot();
      const f = sh.l.clone().sub(sh.p).normalize();
      F.push(f);
      VIS.push((Math.asin(Math.min(1, Math.abs(f.y))) * 180) / Math.PI < HORIZON_DIP + sh.f / 2 - 2);   // horizon in the frame
      const lev = V(0, 1, 0).addScaledVector(f, -f.y);
      const u = k ? up[k - 1].clone().addScaledVector(f, -up[k - 1].dot(f)) : lev.clone();
      up.push(u.lengthSq() > 1e-10 ? u.normalize() : up[k - 1].clone());
      const ok = lev.lengthSq() > 1e-4;
      let a = ok ? ang(up[k], lev.normalize(), f) : (k ? e[k - 1] : 0);
      if (k) a = e[k - 1] + ((((a - e[k - 1]) % 360) + 540) % 360) - 180;   // unwrap
      e.push(a);
      const fy = Math.abs(f.y);
      lam.push(1 - ease((fy - 0.8) / 0.15));   // 1: horizon in view, level against it; 0: near vertical
    }
    const at = (arr: number[], t: number) => { const x = Math.min(N - 1.001, t / DT), i = Math.floor(x); return arr[i] + (arr[i + 1] - arr[i]) * (x - i); };
    // a stretch "without horizon": the horizon is out of the frame for most of it
    const blind = (a: number, b: number) => { let c = 0, n = 0; for (let k = Math.floor(a / DT); k <= Math.min(N - 1, Math.ceil(b / DT)); k++, n++) if (!VIS[k]) c++; return c > 0.5 * n; };
    // key rolls r (deg, against the level horizon) and phi = e - r (the turn of the carried up vector that makes
    // the view level + roll r). Anchors: the first and last key, keys with a roll set, and keys with the
    // horizon in the frame (no roll set: the roll against the horizon carries on, or the view comes back level
    // after a stretch without horizon). Other keys are free: the
    // roll is interpolated across them. The roll only turns one way: a key value that would turn back is taken
    // a full turn further (the same view), at most ROLL_RATE where the horizon is in the frame, and where it is
    // not (the view only rotates on the screen) phi only moves one way too.
    const kT: number[] = [], kR: number[] = [], kPhi: number[] = [];
    CINE_KEYS.forEach((key, j) => {
      const tk = this.keyT[j];
      if (tk > PULL_T0 + 1e-6) return;
      const set = cineEdit(key.id).roll;
      const eK = at(e, tk), visK = VIS[Math.round(tk / DT)];
      const n = kT.length;
      if (!n) { kT.push(tk); kR.push(set ?? 0); kPhi.push(eK - (set ?? 0)); return; }
      if (set === undefined && !visK && tk < PULL_T0 - 1e-6) return;          // free key
      const noHor = blind(kT[n - 1], tk);
      // no roll set: carry the roll on, but where the horizon comes back into the frame it comes back level
      let r = set ?? (noHor ? Math.ceil(kR[n - 1] / 360 - 1e-9) * 360 : kR[n - 1]);
      while (r < kR[n - 1] - 1e-6) r += 360;
      if (noHor) while (eK - r > kPhi[n - 1] + 1e-6) r += 360;
      else r = Math.min(r, kR[n - 1] + ROLL_RATE * (tk - kT[n - 1]));
      kT.push(tk); kR.push(r); kPhi.push(eK - r);
    });
    const pT: number[] = [], pV: number[] = [];
    for (let j = 0; j < kT.length; j++) {
      pT.push(kT[j]); pV.push(kPhi[j]);
      if (j < kT.length - 1 && !blind(kT[j], kT[j + 1]))
        for (let tt = kT[j] + 0.5; tt < kT[j + 1] - 0.25; tt += 0.5) { pT.push(tt); pV.push(at(e, tt) - pchip(kT, kR, tt)); }
    }
    this.t = tNow;
    this.ejectPose(oe);
    this.ori = { sig, up, e, lam, kT, kR, kPhi, pT, pV };
    return this.ori;
  }

  private loop = (now: number) => {
    this.raf = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (this.paused) { this.step(0); this.composer.render(); return; }
    this.t += dt;
    if (this.t >= CINE_LEN) { this.onEnd(); return; }
    this.step(dt);
    this.composer.render();
  };

  /** phase 25: Settings changed while the cinematic runs: orbit position (Sun, ground, ending), clouds, stars */
  private liveSettings() {
    const S = store.settings;
    const phi = ((S.cineOrbit ?? 0) * Math.PI) / 180;
    if (phi !== this.phi) {
      this.phi = phi;
      SUN.copy(SUN0).applyAxisAngle(V(0, 0, 1), phi);
      this.sunSprite?.position.copy(SUN).multiplyScalar(3.5e5);
      this.planEnding();
      this.envT = -99;                                     // new reflections now
    }
    this.earth.setLook(true, S.clouds, true);
    this.bloom.enabled = !!S.bloom;
    this.bloom.strength = S.bloomStrength ?? 0.1;
    if (this.stars) this.stars.visible = S.stars !== false;
  }

  /** phase 25: sunrise / sunset colour (from where the camera is) and the Sun's glow switched off when the
   *  Earth or the stack is in front of its disc */
  private sunLook() {
    const C = this.earth.root.position;
    const pKm = this.bgCam.position.clone().sub(C);
    const k = sunsetFactor(pKm, SUN);
    setSunset(k);
    sunsetColor(k, this.sun.color);
    const sm = this.sunSprite?.material as THREE.SpriteMaterial | undefined;
    if (!sm) return;
    sunsetColor(k, sm.color).multiplyScalar(4);
    // Earth: closest approach of the line of sight to the Sun from the Earth's centre
    const along = -pKm.dot(SUN);
    const miss = along > 0 ? pKm.clone().addScaledVector(SUN, along).length() : Infinity;
    const visE = Math.min(1, Math.max(0, (miss - RE_KM + 15) / 90));
    // the stack (foreground): a ray towards the Sun every few frames, while the Sun is near the view
    if (++this.occN % 3 === 0) {
      this.occHit = 0;
      const pr = this.cam.position.clone().addScaledVector(SUN, 1e3).project(this.cam);
      if (this.fadeNow > 0.002 && pr.z < 1 && Math.abs(pr.x) < 1.4 && Math.abs(pr.y) < 1.4) {
        this.occRay.set(this.cam.position, SUN);
        this.occRay.near = 0; this.occRay.far = 1e5;
        const objs = this.fg.children.filter((o) => o !== this.puffs.points && !(o as THREE.Light).isLight);
        const hit = this.occRay.intersectObjects(objs, true).find((h) => (h.object as THREE.Mesh).isMesh && !this.pl.group.getObjectById(h.object.id));
        this.occHit = hit ? 1 : 0;
      }
    }
    this.sunBlock += (this.occHit - this.sunBlock) * 0.35;
    sm.opacity = visE * (1 - this.sunBlock);
  }

  /** phase 25: fade the foreground models (k = 1 opaque, 0 gone); materials keep their own opacity in ORIG */
  private setFade(k: number) {
    if (k === this.fadeNow) return;
    if (!this.fadeMats.length) {
      const set = new Set<THREE.Material>();
      this.fg.traverse((o) => {
        const m = (o as THREE.Mesh).material;
        if (!(o as THREE.Mesh).isMesh || !m || this.pl.group.getObjectById(o.id)) return;
        for (const mm of Array.isArray(m) ? m : [m]) if (!(mm as THREE.ShaderMaterial).isShaderMaterial) set.add(mm);
      });
      this.fadeMats = [...set];
      for (const m of this.fadeMats) if (!ORIG.has(m)) ORIG.set(m, { o: m.opacity, t: m.transparent });
    }
    for (const m of this.fadeMats) {
      const o = ORIG.get(m)!;
      const tr = o.t || k < 1;
      if (tr !== m.transparent) { m.transparent = tr; m.needsUpdate = true; }
      m.opacity = o.o * k;
    }
    for (const c of this.fg.children) if (!(c as THREE.Light).isLight) c.visible = k > 0.002;
    this.fadeNow = k;
  }

  private step(dt: number) {
    const t = this.t;
    this.liveSettings();
    // engine: full until SECO at 13.6 s, short tail-off with sputter; nozzle cools over ~25 s
    const seco = 12.1;   // phase 25: 1.5 s earlier, while the stage is still in view
    const k = t < seco ? 1 : t < seco + 1.3 ? (1 - (t - seco) / 1.3) * (0.6 + 0.4 * Math.abs(Math.sin(t * 37))) : 0;
    this.pl.set(k, t);
    const heat = t < seco ? 1 : Math.exp(-(t - seco) / 9);
    M.nozzle.emissiveIntensity = 1.5 * heat;   // phase 25: weaker bell glow
    M.nozzle.emissive.setRGB(1, 0.25 + 0.15 * heat, 0.05 * heat);
    // RCS puffs settling the stack after cutoff
    // aft pods (+-z) and forward pods (k: 0 = +z, 1 = +x, 2 = -z, 3 = -x in stack axes)
    const PUFFS: [number, "aft" | "fwd", number][] = [
      [16.5, "aft", 1], [17.0, "fwd", 2], [17.4, "aft", -1], [17.9, "fwd", 0], [19.6, "fwd", 1], [19.9, "fwd", 3],
      [21, "aft", 1], [22.4, "fwd", 2], [25.8, "fwd", 0], [29.1, "fwd", 1], [33.2, "fwd", 2], [36.4, "fwd", 3],
      [38.8, "fwd", 0], [42.5, "fwd", 1], [44.2, "fwd", 2], [55.5, "fwd", 0], [60.5, "fwd", 3],
    ];
    const S = this.stackObj.stack;
    for (const [tp, where, k] of PUFFS) {
      if (t < tp || this.puffed.has(tp)) continue;
      this.puffed.add(tp);
      if (where === "aft") this.puffs.emit(V(0, -2.85, k * 0.72).applyMatrix4(S.matrixWorld), V(0, 0, k).transformDirection(S.matrixWorld), 16);
      else {
        const a = (k * Math.PI) / 2, out = V(Math.sin(a), 0, Math.cos(a));
        this.puffs.emit(V(out.x * 0.71, -0.42, out.z * 0.71).applyMatrix4(S.matrixWorld), out.transformDirection(S.matrixWorld), 13);
      }
    }
    this.puffs.update(dt);
    // phase 25: LEDs
    const lb = store.settings.ledBright ?? 1;            // phase 26: LED brightness
    for (const l of this.leds) {
      if (l.period > 0) l.mesh.visible = ((t / l.period + l.phase) % 1) < l.duty;
      const mm = l.mesh.material as THREE.MeshBasicMaterial;
      if (!mm.userData.base) mm.userData.base = mm.color.clone();
      mm.color.copy(mm.userData.base as THREE.Color).multiplyScalar(lb);
    }
    (this.puffs.points.material as THREE.ShaderMaterial).uniforms.scale.value =
      this.renderer.getDrawingBufferSize(new THREE.Vector2()).y / (2 * Math.tan((this.cam.fov * Math.PI) / 360));
    // hatches
    for (const h of this.hatches) h.pivot.rotation.y = h.open * ease((t - h.t0) / h.dur);
    for (const e of this.eject) { this.releaseIfDue(e); this.ejectPose(e); }
    // camera (foreground) and the shared rotation for the background layer
    const s = this.shot();
    this.cam.position.copy(s.p);
    // phase 28b: orientation from the table (see orient()): the twist-free up turned by phi (level horizon +
    // key roll where the horizon is in view, one way only through near-vertical stretches). Replaces the hidden 180-degree
    // roll over the pod and the turn back to world up (they rolled one way, then back).
    {
      const o = this.orient();
      const DT = 0.1, x = Math.min(o.up.length - 1.001, Math.max(0, t) / DT), i = Math.floor(x), w = x - i;
      const f = s.l.clone().sub(s.p).normalize();
      const up = o.up[i].clone().lerp(o.up[i + 1], w);
      up.addScaledVector(f, -up.dot(f)).normalize();
      const phi = pchip(o.pT, o.pV, t);
      up.applyAxisAngle(f, (phi * Math.PI) / 180);
      this.cam.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(s.p, s.l, up));
    }
    this.bgCam.position.set(0, 0, 0);
    let fade = 1;
    this.cam.near = 0.01; this.cam.far = 400;
    if (t > PULL_T0) {
      // pull back from the framing shot to PULL_KM: distance grows exponentially, the direction swings
      // to PULL_DIR (see planEnding); the view tilts up so the horizon stays in frame, and the camera
      // rolls to north-up
      const u = Math.min(1, (t - PULL_T0) / (PULL_T1 - PULL_T0));
      const oursW = this.ours.getWorldPosition(new THREE.Vector3());
      const r0 = s.p.clone().sub(oursW);
      const d0 = r0.length();
      // phase 25: two phases in log distance: a slow, easing-in move back until the stack is a speck
      // (PULL_KM_A), then a much faster rise that eases out on the whole Earth. Cubic Hermite pieces with
      // matching slopes at the join, so the speed never jumps.
      // phase 25: one move (pullG): slow while the stack is in view, speeding up as it shrinks, then a long
      // deceleration onto the whole Earth
      const dM = d0 * Math.exp(Math.log((PULL_KM * 1000) / d0) * pullG(u));
      const dir = r0.clone().normalize();
      const qd = new THREE.Quaternion().setFromUnitVectors(dir, PULL_DIR);
      dir.applyQuaternion(new THREE.Quaternion().slerp(qd, ease(u * 1.4) * 0.85 + Math.min(u * 1.4, 1) * 0.15));   // phase 25: not from rest
      this.cam.position.copy(oursW).addScaledVector(dir, dM);
      this.bgCam.position.copy(this.cam.position).multiplyScalar(0.001);
      // phase 25: a slow orbit about the Earth's axis in the last part (eases in, then keeps going)
      const qE0 = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), OMEGA * t + this.phi).multiply(this.earth.ecef.quaternion);
      const t2 = Math.max(0, t - (PULL_T0 + 8));
      const orb = 0.006 * (t2 - 1.5 * (1 - Math.exp(-t2 / 1.5)));
      if (orb > 0) {
        const C0 = this.earth.root.position;
        this.bgCam.position.sub(C0).applyAxisAngle(V(0, 0, 1).applyQuaternion(qE0), orb).add(C0);
        this.cam.position.copy(this.bgCam.position).multiplyScalar(1000);
      }
      // phase 28b: view direction: at the stack all the way (the tilt up to the horizon between 1.5 and 9 km,
      // a pan at ~72 s, is gone)
      const fB = s.l.clone().sub(this.cam.position).normalize();
      // phase 25: up: carried over from the previous frame (only the part across the new view direction),
      // so it never flips when the camera looks straight down; it turns towards the Earth's north at a
      // gentle rate from ~2 s into the pull (north up at the end). This replaces world up, which rolled
      // sharply whenever the view passed near the vertical.
      const qE = new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), OMEGA * t + this.phi).multiply(this.earth.ecef.quaternion);
      const north = V(0, 0, 1).applyQuaternion(qE);
      const tgt = north.addScaledVector(fB, -north.dot(fB)).normalize();
      const up = (this.pullUp ?? V(0, 1, 0).applyQuaternion(this.cam.quaternion)).clone();
      up.addScaledVector(fB, -up.dot(fB));
      if (up.lengthSq() < 1e-8) up.copy(tgt); else up.normalize();
      const roll = Math.atan2(up.clone().cross(tgt).dot(fB), up.dot(tgt));
      up.applyAxisAngle(fB, roll * (1 - Math.exp(-dt * 0.45 * ease((t - PULL_T0 - 2) / 8))));   // phase 25: slower roll
      this.pullUp = up;
      const qH = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(V(0, 0, 0), fB, up));
      fade = 1 - ease((dM - FADE_M0) / (FADE_M1 - FADE_M0));
      // the foreground's clip range follows the distance (it used to end at 400 m: the stack vanished there)
      this.cam.near = Math.max(0.01, dM * 0.002);
      this.cam.far = Math.max(400, dM * 4);
      this.cam.quaternion.copy(qH);
    } else this.pullUp = null;
    this.setFade(fade);
    this.cam.fov = s.f;
    this.cam.updateProjectionMatrix();
    this.bgCam.quaternion.copy(this.cam.quaternion);
    this.bgCam.fov = s.f;
    this.bgCam.aspect = this.cam.aspect;
    this.bgCam.updateProjectionMatrix();
    // ground track: the Earth turns under the stack (7.6 km/s at 520 km)
    this.earth.root.rotation.z = OMEGA * t + this.phi;   // ground moves towards -x: the stack flies forward
    this.earth.setSun(SUN);
    this.sunLook();
    this.earth.updateTiles(this.bgCam, this.renderer.getDrawingBufferSize(new THREE.Vector2()).y, 6);   // phase 25
    // Sun light and its shadow box follow the subject
    const focus = s.l.clone();
    this.sun.target.position.copy(focus);
    this.sun.position.copy(focus).addScaledVector(SUN, 12);
    // reflections: environment from the background layer every 2 s
    if (t - this.envT > 2 && t < PULL_T0) {   // phase 25: frozen during the pull-back (it popped mid-zoom)
      this.envT = t;
      this.envCam.position.set(0, 0, 0);
      if (this.stars) this.stars.visible = false;          // phase 25: no star dots in reflections
      this.envCam.update(this.renderer, this.bg);
      if (this.stars) this.stars.visible = store.settings.stars !== false;
      this.fg.environment = this.envRT.texture;
      this.fg.environmentIntensity = 0.65;   // phase 25: less mirror-like
    }
  }

  private resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
  }

  /** phase 28 (editor): jump to time t (s); the scene is rebuilt from t on the next frame */
  seek(t: number) {
    this.t = Math.min(CINE_LEN - 0.05, Math.max(0, t));
    this.pullUp = null;
    this.envT = -99;
  }

  dispose() {
    delete (window as unknown as { __cine?: LaunchCinematic }).__cine;
    cancelAnimationFrame(this.raf);
    this.setFade(1);                                       // shared materials: back to opaque for the next run
    this.ro.disconnect();
    this.composer.dispose();
    this.envRT.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
