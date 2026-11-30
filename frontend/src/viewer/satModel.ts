// Spacecraft model in the BODY frame, millimetres. Three.js axes = body axes.
// Every pickable mesh carries userData.entity (entity id from config) and,
// for overlays, userData.surface (thermal node / illumination surface key).
// userData.shell marks the outer skin (made translucent in x-ray mode) and
// userData.internal the internal blocks (shown in x-ray mode).
// Placeholder geometry follows the user's renders (Phase 3): cell layouts per
// face, camera low on the Z+ face, tape antenna just above it.
// If assets/model/*.obj exist (GET /api/model) they replace the primitives.
import * as THREE from "three";
import { iconSprite } from "./icons";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import type { ModelMap, Param } from "../lib/types";

type P = Map<string, Param>;
const num = (p: P, id: string, d: number) => {
  const v = p.get(id)?.value;
  return typeof v === "number" ? v * 1000 : d; // m -> mm
};
const raw = (p: P, id: string, d: number) => {
  const v = p.get(id)?.value;
  return typeof v === "number" ? v : d;
};

/** Camera lens centre height on the Z+ face (mm). Placeholder from the front render. */
export const LENS_Y = -19;

type Rect = [number, number, number, number]; // u0 v0 u1 v1, canvas coords (v down)

function grid(n: number, x0 = 0.06, y0 = 0.06, x1 = 0.94, y1 = 0.94): Rect[] {
  if (n <= 0) return [];
  const cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), g = 0.02;
  const cw = (x1 - x0 - g * (cols - 1)) / cols, ch = (y1 - y0 - g * (rows - 1)) / rows;
  const out: Rect[] = [];
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    out.push([x0 + c * (cw + g), y0 + r * (ch + g), x0 + c * (cw + g) + cw, y0 + r * (ch + g) + ch]);
  }
  return out;
}
function rowsOf(n: number, x0: number, y0: number, x1: number, y1: number, cols = 1): Rect[] {
  const out: Rect[] = [];
  const rows = Math.ceil(n / cols), g = 0.015;
  const cw = (x1 - x0 - g * (cols - 1)) / cols, ch = (y1 - y0 - g * (rows - 1)) / rows;
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    out.push([x0 + c * (cw + g), y0 + r * (ch + g), x0 + c * (cw + g) + cw, y0 + r * (ch + g) + ch]);
  }
  return out;
}

/** Cell layouts per surface from the renders; fall back to a grid when the cell count differs. */
function layout(surface: string, cells: number): Rect[] {
  const L: Record<string, Rect[]> = {
    // Z- back: 8 cells framing the thruster (2 top, 2 bottom, 2 left, 2 right)
    zm: [
      [0.05, 0.05, 0.495, 0.3], [0.505, 0.05, 0.95, 0.3], [0.05, 0.7, 0.495, 0.95], [0.505, 0.7, 0.95, 0.95],
      [0.05, 0.315, 0.3, 0.495], [0.05, 0.505, 0.3, 0.685], [0.7, 0.315, 0.95, 0.495], [0.7, 0.505, 0.95, 0.685],
    ],
    // Y+ top: 2 cells side by side along X
    yp: [[0.05, 0.06, 0.495, 0.94], [0.505, 0.06, 0.95, 0.94]],
    // Y- rail plate (58 x 64; canvas top = back on the -Y box face): a 2 x 3 block toward the
    // back, then 3 narrow cells in a column between the rail feet at the front
    // phase 6: layout rotated by 180 deg (user)
    ym: [...rowsOf(6, 0.06, 0.04, 0.94, 0.58, 2), ...rowsOf(3, 0.3, 0.6, 0.7, 0.96)].map(([a, b, c, d]) => [1 - c, 1 - d, 1 - a, 1 - b] as Rect),
    xp: [[0.05, 0.06, 0.495, 0.94], [0.505, 0.06, 0.95, 0.94]],
    xm: [[0.05, 0.06, 0.495, 0.94], [0.505, 0.06, 0.95, 0.94]],
    wing: [[0.04, 0.04, 0.495, 0.96], [0.505, 0.04, 0.96, 0.96]],
  };
  const l = L[surface];
  if (l && (surface === "wing" || l.length === cells)) return l;
  return grid(cells);
}

const PCB = "#1c2846";
function faceTexture(rects: Rect[], opts: { front?: boolean; hole?: boolean } = {}): THREE.CanvasTexture {
  const S = 512;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const g = cv.getContext("2d")!;
  g.fillStyle = opts.front ? "#2c4f86" : PCB;
  g.fillRect(0, 0, S, S);
  g.strokeStyle = opts.front ? "#5f86bd" : "#34446a";
  g.lineWidth = 6;
  g.strokeRect(3, 3, S - 6, S - 6);
  for (const [u0, v0, u1, v1] of rects) {
    const x = u0 * S, y = v0 * S, w = (u1 - u0) * S, h = (v1 - v0) * S;
    const gr = g.createLinearGradient(x, y, x + w, y + h);
    gr.addColorStop(0, "#2d3f78");
    gr.addColorStop(1, "#151f45");
    g.fillStyle = gr;
    g.fillRect(x, y, w, h);
    g.strokeStyle = "rgba(170,190,230,0.35)";
    g.lineWidth = 1.5;
    g.strokeRect(x + 1, y + 1, w - 2, h - 2);
    for (let k = 1; k < 3; k++) {
      g.beginPath(); g.moveTo(x + (w * k) / 3, y + 3); g.lineTo(x + (w * k) / 3, y + h - 3); g.stroke();
    }
  }
  if (opts.hole) {
    g.fillStyle = "#0d1117";
    g.beginPath(); g.arc(S / 2, S / 2, 40, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#8a7a62"; g.lineWidth = 4; g.stroke();
  }
  if (opts.front) {
    g.fillStyle = "#dbe6f5";
    g.font = "bold 50px Bahnschrift, 'Arial Narrow', sans-serif";
    g.textAlign = "center";
    g.fillText("SPACECOFFEE-1", S / 2, 95);
    g.fillRect(S / 2 - 150, 118, 300, 3);
    g.fillRect(S / 2 - 80, 130, 160, 3);
    g.font = "34px Bahnschrift, 'Arial Narrow', sans-serif";
    g.textAlign = "left";
    g.fillText("Politechnika", S / 2 - 70, 205);
    g.fillText("Śląska", S / 2 - 70, 245);
    g.beginPath(); g.arc(S / 2 - 120, 215, 34, 0, Math.PI * 2); g.lineWidth = 6; g.strokeStyle = "#dbe6f5"; g.stroke();
    g.fillRect(S / 2 - 86, 175, 3, 80);
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** phase 14: roughness (green) / metalness (blue) map: the cells are smooth and a little metallic,
 *  so they catch the Sun (glint); the PCB around them stays matte. Linear data, not sRGB. */
function glintMap(rects: Rect[]): THREE.CanvasTexture {
  const S = 128;
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const g = cv.getContext("2d")!;
  g.fillStyle = "rgb(0,153,20)";            // rough 0.6, metal 0.08
  g.fillRect(0, 0, S, S);
  g.fillStyle = "rgb(0,46,90)";             // rough 0.18, metal 0.35
  for (const [u0, v0, u1, v1] of rects) g.fillRect(u0 * S, v0 * S, (u1 - u0) * S, (v1 - v0) * S);
  return new THREE.CanvasTexture(cv);
}
function cellMat(map: THREE.Texture, rects: Rect[]) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 1, map });
  const gm = glintMap(rects);
  m.roughnessMap = gm;
  m.metalnessMap = gm;
  return m;
}

function mat(map?: THREE.Texture, color = 0xffffff, metal = 0.08, rough = 0.6) {
  const m = new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough });
  if (map) m.map = map;
  return m;
}

export interface SatModel {
  group: THREE.Group;
  pickables: THREE.Mesh[];
  /** non-pickable skin parts (core, hinges, rail feet) */
  extras: THREE.Object3D[];
  /** phase 6: animated effects (thruster flash, lens flash, OBC LED, heater mark) */
  fx?: { vatFlash: THREE.Mesh; lens: THREE.MeshStandardMaterial; led: THREE.Mesh; heater: THREE.Sprite };
}

// phase 6: front-face texture from assets/Front texture.JPG (served at /textures/), canvas look if missing
export const frontTex: { tex: THREE.Texture | null; state: "idle" | "loading" | "ok" | "missing" } = { tex: null, state: "idle" };
export function loadFrontTexture() {
  if (frontTex.state !== "idle") return;
  frontTex.state = "loading";
  new THREE.TextureLoader().load("/textures/front", (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    frontTex.tex = t;
    frontTex.state = "ok";
  }, undefined, () => (frontTex.state = "missing"));
}

function pickable(geo: THREE.BufferGeometry, m: THREE.Material, entity: string, list: THREE.Mesh[],
  ud: Record<string, unknown> = {}): THREE.Mesh {
  const mesh = new THREE.Mesh(geo, m);
  mesh.userData.entity = entity;
  Object.assign(mesh.userData, ud);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 30),
    new THREE.LineBasicMaterial({ color: 0x3a4a54, transparent: true, opacity: 0.9 }),
  );
  edges.userData.isEdge = true;
  mesh.add(edges);
  list.push(mesh);
  return mesh;
}

/** phase 25: front panel box whose thin sides take only the matching edge strip of the texture
 *  (the picture is on the +Z face only, not stretched over the PCB edges). */
function frontPanelGeo(sx: number, sy: number, T: number): THREE.BoxGeometry {
  const g = new THREE.BoxGeometry(sx, sy, T);
  const uv = g.attributes.uv as THREE.BufferAttribute;
  const e = 0.004;
  // groups of 4 vertices: +x, -x, +y, -y, +z, -z
  for (let f = 0; f < 6; f++) {
    if (f === 4) continue;
    for (let i = f * 4; i < f * 4 + 4; i++) {
      const u = uv.getX(i), v = uv.getY(i);
      if (f === 0) uv.setXY(i, 1 - e + e * u, v);        // right edge column
      else if (f === 1) uv.setXY(i, e * u, v);           // left edge column
      else if (f === 2) uv.setXY(i, u, 1 - e + e * v);   // top edge row
      else if (f === 3) uv.setXY(i, u, e * v);           // bottom edge row
      else uv.setXY(i, 0.5, 0.5 * e);                    // back (hidden)
    }
  }
  uv.needsUpdate = true;
  return g;
}

export function buildPrimitives(p: P): SatModel {
  const group = new THREE.Group();
  const picks: THREE.Mesh[] = [];
  const extras: THREE.Object3D[] = [];
  const size = (p.get("sc.body_size")?.value as number[] | undefined)?.map((x) => x * 1000) ?? [55, 55, 55];
  const [sx, sy, sz] = size;
  const T = 1.0; // face panel thickness, mm (visual)
  const cells = (id: string) => raw(p, `${id}.cells`, 0);
  const shell = { shell: true };

  // structure core (not pickable)
  const core = new THREE.Mesh(new THREE.BoxGeometry(sx - 1, sy - 1, sz - 1), mat(undefined, 0x3a4250, 0.3, 0.5));
  core.userData.core = true;
  group.add(core);
  extras.push(core);

  // Z+ front: logos, no cells; lens is a separate part (camera)
  // phase 25: glossy front (lacquered PCB / printed panel): clear coat over the texture
  const zpMat = new THREE.MeshPhysicalMaterial({ map: frontTex.tex ?? faceTexture([], { front: true }), roughness: 0.32, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.08 });
  const zp = pickable(frontPanelGeo(sx, sy, T), zpMat, "face.zp", picks, { ...shell, surface: "zp" });
  zp.position.z = sz / 2 + T / 2;
  group.add(zp);
  // Z- back: 8 cells around the thruster
  const zm = pickable(new THREE.BoxGeometry(sx, sy, T), cellMat(faceTexture(layout("zm", cells("face.zm")), { hole: true }), layout("zm", cells("face.zm"))), "face.zm", picks, { ...shell, surface: "zm" });
  zm.position.z = -sz / 2 - T / 2;
  group.add(zm);
  // Y+ top
  const yp = pickable(new THREE.BoxGeometry(sx, T, sz), cellMat(faceTexture(layout("yp", cells("face.yp"))), layout("yp", cells("face.yp"))), "face.yp", picks, { ...shell, surface: "yp" });
  yp.position.y = sy / 2 + T / 2;
  group.add(yp);
  // Y- bottom rail plate (larger), cells on its underside
  const px = num(p, "face.ym.plate_x", 58), pz = num(p, "face.ym.plate_z", 64), pt = num(p, "face.ym.plate_t", 1.6);
  const ym = pickable(new THREE.BoxGeometry(px, pt, pz), cellMat(faceTexture(layout("ym", cells("face.ym"))), layout("ym", cells("face.ym"))), "face.ym", picks, { ...shell, surface: "ym" });
  ym.position.y = -sy / 2 - pt / 2;
  group.add(ym);
  // rail feet (front corners under the plate)
  for (const s of [1, -1]) {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(8, 4, 12), mat(undefined, 0x111418, 0.4, 0.5));
    foot.position.set(s * (px / 2 - 5), -sy / 2 - pt - 2, pz / 2 - 8);
    foot.userData.shell = true;
    group.add(foot);
    extras.push(foot);
  }
  // X+/X- sides
  for (const s of [1, -1]) {
    const id = s > 0 ? "face.xp" : "face.xm", key = s > 0 ? "xp" : "xm";
    const f = pickable(new THREE.BoxGeometry(T, sy, sz), cellMat(faceTexture(layout(key, cells(id))), layout(key, cells(id))), id, picks, { ...shell, surface: key });
    f.position.x = s * (sx / 2 + T / 2);
    group.add(f);
  }
  // wings: hinge along Z at the top edge of each side face; two-sided (outer / inner plates)
  const deployed = p.get("sc.deployed")?.value !== false;
  for (const s of [1, -1]) {
    const id = s > 0 ? "wing.xp" : "wing.xm", key = s > 0 ? "wing_xp" : "wing_xm";
    const hl = num(p, `${id}.hinge_len`, 50), span = num(p, `${id}.span`, 45);
    const ang = deployed ? raw(p, `${id}.deploy_angle`, (135 * Math.PI) / 180) : 0;
    const pivot = new THREE.Group();
    pivot.position.set(s * (sx / 2 + T), sy / 2, 0);
    const tex = faceTexture(layout("wing", 2));
    for (const side of ["outer", "inner"] as const) {
      const w = pickable(new THREE.BoxGeometry(T / 2, span, hl), cellMat(tex, layout("wing", 2)), id, picks, { ...shell, surface: `${key}_${side}` });
      w.position.set(s * (side === "outer" ? (3 * T) / 4 : T / 4), -span / 2, 0); // hangs down when stowed
      pivot.add(w);
    }
    pivot.rotation.z = s * ang; // +Z rotation swings -Y toward +X
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, hl, 12), mat(undefined, 0x8a9399, 0.8, 0.3));
    barrel.rotation.x = Math.PI / 2;
    barrel.userData.shell = true;
    pivot.add(barrel);
    extras.push(barrel);
    group.add(pivot);
  }
  // tape dipole along X on the front face, just above the camera
  const L = num(p, "antenna.element_len", 162), tw = num(p, "antenna.tape_width", 10), my = num(p, "antenna.mount_y", -6);
  const antMat = mat(undefined, 0xb8b4ac, 0.85, 0.3);
  const boltMat = mat(undefined, 0xd8dde0, 0.9, 0.25);
  const zf = sz / 2 + T + 1.0;
  if (deployed) {
    // phase 6: two tape elements, each held by 2 bolts near the body (no central hub)
    for (const s of [1, -1]) {
      const a = pickable(new THREE.BoxGeometry(L, tw, 0.3), antMat.clone(), "antenna", picks, { surface: "antenna" });
      a.position.set(s * (L / 2 + 1), my, zf);
      group.add(a);
      for (const bx of [5, 13]) {
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1.2, 12), boltMat);
        bolt.rotation.x = Math.PI / 2;
        bolt.position.set(s * bx, my, zf + 0.6);
        group.add(bolt);
        extras.push(bolt);
      }
    }
  } else {
    // stowed: the tapes are wound round the body, over the folded wings, holding them down
    const ox = sx / 2 + T + 2.5, oz = sz / 2 + T + 1.5;
    const band = (w: number, d: number, x: number, z: number) => {
      const m = pickable(new THREE.BoxGeometry(w, tw, d), antMat.clone(), "antenna", picks, { surface: "antenna" });
      m.position.set(x, my, z);
      group.add(m);
    };
    band(2 * ox, 0.3, 0, oz);
    band(2 * ox, 0.3, 0, -oz);
    band(0.3, 2 * oz, ox, 0);
    band(0.3, 2 * oz, -ox, 0);
    for (const s of [1, -1]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1.2, 12), boltMat);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(s * 6, my, oz + 0.6);
      group.add(bolt);
      extras.push(bolt);
    }
  }
  // camera lens, low on Z+
  const lens = pickable(new THREE.CylinderGeometry(7, 8, 5, 32), mat(undefined, 0x101418, 0.2, 0.15), "camera", picks, { surface: "camera" });
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0, LENS_Y, sz / 2 + T + 2.5);
  group.add(lens);
  const glass = new THREE.Mesh(new THREE.CircleGeometry(5, 32), new THREE.MeshStandardMaterial({ color: 0xc9c4b8, metalness: 0.9, roughness: 0.15 }));
  glass.position.set(0, LENS_Y, sz / 2 + T + 5.05);
  group.add(glass);
  extras.push(glass);
  // thruster (phase 6 detail): copper anode in the centre, white ceramic insulator ring and
  // zinc cathode ring, flush with the Z- face (vat.diameter x vat.length), 2 mm proud of it
  const vd = num(p, "vat.diameter", 16), vl = num(p, "vat.length", 8);
  const zc = -sz / 2 - T + 2 - vl / 2;
  const vat = pickable(new THREE.CylinderGeometry(vd / 2, vd / 2, vl, 32), mat(undefined, 0x9aa3a8, 0.85, 0.35), "vat", picks, { surface: "vat" });
  vat.rotation.x = Math.PI / 2;
  vat.position.z = zc;
  group.add(vat);
  const zFace = zc - vl / 2 - 0.05;
  const disc = (r0: number, r1: number, color: number, metal: number, z: number) => {
    const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 40), mat(undefined, color, metal, 0.35));
    m.rotation.y = Math.PI; // face -Z
    m.position.z = z;
    group.add(m);
    extras.push(m);
    return m;
  };
  disc(vd * 0.30, vd * 0.5, 0xa9b2b8, 0.9, zFace);          // zinc cathode ring
  disc(vd * 0.17, vd * 0.30, 0xf2efe8, 0.0, zFace - 0.02);   // ceramic insulator
  const anode = new THREE.Mesh(new THREE.CylinderGeometry(vd * 0.17, vd * 0.17, 1.2, 24), mat(undefined, 0xc87533, 0.9, 0.3));
  anode.rotation.x = Math.PI / 2;
  anode.position.z = zFace - 0.6;                            // copper anode, slightly proud
  group.add(anode);
  extras.push(anode);
  const vatFlash = new THREE.Mesh(new THREE.RingGeometry(vd * 0.15, vd * 0.36, 40),
    new THREE.MeshBasicMaterial({ color: 0xa8ffe8, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  vatFlash.position.z = zFace - 0.3;
  group.add(vatFlash);

  // ---- internal blocks (x-ray): placeholder positions inside the 55 mm cube
  const internal = (geo: THREE.BufferGeometry, color: number, entity: string, surface: string, pos: [number, number, number], rot?: [number, number, number]) => {
    const m = pickable(geo, mat(undefined, color, 0.2, 0.55), entity, picks, { internal: true, surface });
    m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    m.visible = false;
    group.add(m);
    return m;
  };
  // radio module (radio.size) soldered to the inside of the Z+ face, above the camera
  const rs = ((p.get("radio.size")?.value as number[] | undefined) ?? [0.026, 0.016, 0.003]).map((x) => x * 1000);
  internal(new THREE.BoxGeometry(rs[0], rs[1], rs[2]), 0x2f6b3a, "radio", "radio", [0, 8, sz / 2 - 0.5 - rs[2] / 2]);
  internal(new THREE.BoxGeometry(16, 16, 14), 0x30343a, "camera", "camera", [0, LENS_Y + 2, sz / 2 - 13]);
  // phase 7: stack of three horizontal boards (EPS bottom, OBC middle, ADCS top) on 4 standoffs,
  // the 18350 battery lying along X at the top centre just below the Y+ face (visual only)
  const board = (entity: string, surface: string, y: number, color: number, chips: [number, number, number, number][]) => {
    const b = internal(new THREE.BoxGeometry(46, 1.6, 30), color, entity, surface, [0, y, -9]);
    for (const [cx, cz, w, d] of chips) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(w, 1.2, d), mat(undefined, 0x15181c, 0.3, 0.6));
      c.position.set(cx, 1.4, cz);
      b.add(c);
    }
    return b;
  };
  board("eps", "frame", -18, 0x3d3d6e, [[-12, 6, 8, 8], [10, -8, 6, 6], [12, 9, 10, 4]]);
  board("obc", "obc", -10, 0x1f5a63, [[0, 0, 12, 12], [-15, 9, 6, 4], [15, -10, 5, 5]]);
  board("adcs", "frame", -2, 0x4a3d6e, [[-8, -6, 7, 7], [10, 8, 9, 3], [10, -8, 9, 3]]);
  for (const sx_ of [-20, 20]) for (const sz_ of [-21, 3]) {
    const s = internal(new THREE.CylinderGeometry(1, 1, 18, 8), 0xb0b6ba, "sc", "frame", [sx_, -10, sz_]);
    s.userData.surface = undefined;
  }
  const batt = internal(new THREE.CylinderGeometry(9, 9, 35, 24), 0x2e6fb0, "battery", "battery", [0, sy / 2 - 1 - 10, -4], [0, 0, Math.PI / 2]);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(9.1, 9.1, 3, 24), mat(undefined, 0xc8ccd0, 0.8, 0.3));
  cap.position.y = 16.5;
  batt.add(cap);
  // phase 6 effects: OBC status LED (drawn through the shell), heater mark on the battery
  const led = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 8), new THREE.MeshBasicMaterial({ color: 0x39ff6a, depthTest: false, transparent: true }));
  led.position.set(18, 18, 3.5);
  led.renderOrder = 9;
  led.visible = false;
  group.add(led);
  const heater = iconSprite("heater", "#ff9b4a", false);   // phase 25: drawn heater pictogram (was the hot-springs character)
  heater.scale.set(0.022, 0.022, 1);
  heater.position.set(0, sy / 2 - 1, -4);
  heater.visible = false;
  group.add(heater);
  return { group, pickables: picks, extras, fx: { vatFlash, lens: glass.material as THREE.MeshStandardMaterial, led, heater } };
}

export async function loadObjModel(files: string[], map: ModelMap): Promise<SatModel | null> {
  if (!files.length) return null;
  const loader = new OBJLoader();
  const group = new THREE.Group();
  const picks: THREE.Mesh[] = [];
  const bodies = map.bodies ?? {};
  const keys = Object.keys(bodies);
  const lookup = (name: string): string | undefined =>
    bodies[name] ?? bodies[keys.find((k) => name.toLowerCase().startsWith(k.toLowerCase())) ?? ""];
  const SURF: Record<string, string> = {
    "face.zp": "zp", "face.zm": "zm", "face.yp": "yp", "face.ym": "ym", "face.xp": "xp", "face.xm": "xm",
    "wing.xp": "wing_xp_outer", "wing.xm": "wing_xm_outer", battery: "battery", obc: "obc", radio: "radio", camera: "camera", vat: "vat",
  };
  for (const f of files) {
    const obj = await loader.loadAsync(f);
    obj.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.material = mat(undefined, 0x9aa4ab, 0.4, 0.5);
      const ent = lookup(o.name) ?? lookup(o.parent?.name ?? "");
      if (ent) {
        o.userData.entity = ent;
        o.userData.surface = SURF[ent];
        const edges = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 30),
          new THREE.LineBasicMaterial({ color: 0x3a4a54 }));
        edges.userData.isEdge = true;
        o.add(edges);
        picks.push(o);
      }
    });
    group.add(obj);
  }
  const s = map.units_to_mm ?? 1;
  group.scale.setScalar(s);
  const o = map.origin_mm ?? [0, 0, 0];
  group.position.set(o[0], o[1], o[2]);
  return { group, pickables: picks, extras: [] };
}

/** Small screen-size text sprite drawn on top (phase 6 effects). */
export function makeTag(text: string, color: string, bg = true, h = 0.03): THREE.Sprite {
  const cv = document.createElement("canvas");
  const g = cv.getContext("2d")!;
  g.font = "bold 26px Consolas, monospace";
  cv.width = Math.ceil(g.measureText(text).width) + 16;
  cv.height = 36;
  g.font = "bold 26px Consolas, monospace";
  if (bg) { g.fillStyle = "rgba(10,12,14,0.75)"; g.fillRect(0, 0, cv.width, cv.height); }
  g.fillStyle = color;
  g.textBaseline = "middle";
  g.fillText(text, 8, 19);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, sizeAttenuation: false }));
  s.scale.set((h * cv.width) / cv.height, h, 1);
  s.renderOrder = 10;
  return s;
}
