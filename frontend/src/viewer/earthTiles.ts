// phase 25: tiled Earth for the close-up views (Satellite, Camera, start menu, cinematic).
//
// Tiles: assets/tiles (served at /tiles), built by tiler.py: a 2:1 equirectangular quadtree of 512 x 512
// AVIF tiles; level z has 2^(z+1) x 2^z tiles, x = 0 at lon -180, y = 0 at the north pole. Every tile
// up to "base" exists; deeper ones only where manifest.json lists them ("extra").
//
// Per Earth and frame: walk the tree from the root, drop tiles beyond the horizon or outside the view,
// split while one texel is larger than ~1.25 screen pixels at the tile's nearest point (merge again
// below 1/1.5 of that). A split happens when any child exists in either layer; a leaf takes, per
// layer, the deepest existing ancestor tile (a sub-rectangle of it), and until that has loaded, the
// deepest loaded one. Day L0-L2 and night L0-L1 stay loaded, so there is never a hole.
// The texture cache is shared by every Earth (LRU, at most two new uploads per frame).
import * as THREE from "three";
import { store } from "../lib/store";

const TILE = 512;
const SPLIT_K = 1.25;              // split when a texel covers more than this many screen pixels
const MERGE_F = 1.5;               // merge again below SPLIT_K / MERGE_F
// phase 25: cache sizes follow the graphics preset (Settings > Texture resolution: 4k / 8k / 16k):
// tiles on the GPU, and decoded tiles kept in RAM after leaving the GPU (re-upload only, no download / decode)
const cacheCap = () => { const r = store.settings.texRes ?? 16384; return r >= 16384 ? 350 : r >= 8192 ? 220 : 120; };
const ramCap = () => cacheCap() + 150;
/** phase 25: the horizon backup is this many levels below what the screen needs (higher preset = finer) */
const backupDrop = () => { const r = store.settings.texRes ?? 16384; return r >= 16384 ? 1 : r >= 8192 ? 2 : 3; };
const FETCHES = 6;                 // tiles downloading / decoding at once
const UPLOAD_MS = 16;              // at most UPLOADS new textures per this many ms
const UPLOADS = 2;
const PIN = { day: 2, night: 1 };  // always-resident levels

type Layer = "day" | "night";
interface LayerMan { base: number; maxLevel: number; extra: Map<number, Set<number>> }
let man: { day: LayerMan; night: LayerMan } | null = null;
let manP: Promise<boolean> | null = null;

/** readout for Settings */
export const tileInfo = { state: "off" as "off" | "loading" | "ok" | "missing", onGpu: 0, loading: 0, maxLevel: 0 };

const k2 = (x: number, y: number) => x * 4096 + y;
function exists(layer: Layer, z: number, x: number, y: number): boolean {
  const L = man![layer];
  if (z <= L.base) return z >= 0;
  return z <= L.maxLevel && !!L.extra.get(z)?.has(k2(x, y));
}

/** Load the manifest (once). Resolves false when there are no tiles. */
export function tilesReady(): Promise<boolean> {
  if (!manP) {
    tileInfo.state = "loading";
    manP = fetch("/tiles/manifest.json", { cache: "no-cache" }).then(async (r) => {
      if (!r.ok) throw new Error("no manifest");
      const m = await r.json();
      const parse = (l: { base: number; maxLevel: number; extra: Record<string, number[]> }): LayerMan => {
        const extra = new Map<number, Set<number>>();
        for (const [z, flat] of Object.entries(l.extra ?? {})) {
          const s = new Set<number>();
          for (let i = 0; i + 1 < flat.length; i += 2) s.add(k2(flat[i], flat[i + 1]));
          extra.set(+z, s);
        }
        return { base: l.base, maxLevel: l.maxLevel, extra };
      };
      man = { day: parse(m.layers.day), night: parse(m.layers.night) };
      // the resident base
      for (const layer of ["day", "night"] as Layer[])
        for (let z = 0; z <= PIN[layer]; z++)
          for (let x = 0; x < 2 ** (z + 1); x++) for (let y = 0; y < 2 ** z; y++) request(layer, z, x, y, true);
      tileInfo.state = "ok";
      return true;
    }).catch(() => { tileInfo.state = "missing"; return false; });
  }
  return manP;
}
/** true once the manifest and the resident base are on hand */
export function baseLoaded(): boolean {
  if (!man) return false;
  for (const e of cache.values()) if (e.pinned && e.state < 2) return false;
  return true;
}

// ---------------------------------------------------------------- texture cache (shared)
interface Entry { tex: THREE.Texture | null; bmp: ImageBitmap | null; state: 0 | 1 | 2 | 3; used: number; pinned: boolean; layer: Layer; z: number; x: number; y: number; up: boolean }
// state: 0 queued / downloading, 1 decoded (in RAM; up = waiting for an upload slot), 2 usable, 3 failed
const cache = new Map<string, Entry>();
const queue: string[] = [];
const decoded: string[] = [];
let inFlight = 0;
let uploadT = 0, uploadN = 0;
let aniso = 8;
export function setTileAnisotropy(n: number) {
  aniso = n;
  for (const e of cache.values()) if (e.tex && e.tex.anisotropy !== n) { e.tex.anisotropy = n; e.tex.needsUpdate = true; }
}
const key = (l: Layer, z: number, x: number, y: number) => `${l}/${z}/${x}/${y}`;

/** prio: pinned tiles and tiles in view go to the front of the queue, horizon-backup tiles to the back */
function request(layer: Layer, z: number, x: number, y: number, pinned = false, back = false): Entry {
  const k = key(layer, z, x, y);
  let e = cache.get(k);
  if (!e) {
    e = { tex: null, bmp: null, state: 0, used: performance.now(), pinned, layer, z, x, y, up: false };
    cache.set(k, e);
    if (back) queue.push(k); else queue.unshift(k);
    pump();
  } else if (e.state === 0 && !back && !pinned) {
    const i = queue.indexOf(k);                 // wanted on screen now: move ahead of the backup tiles
    if (i > 8) { queue.splice(i, 1); queue.unshift(k); }
  } else if (e.state === 1 && !e.up) {          // phase 25: decoded and kept in RAM: upload again
    e.up = true;
    if (back) decoded.push(k); else decoded.unshift(k);
  }
  e.used = performance.now();
  return e;
}

function pump() {
  while (inFlight < FETCHES && queue.length) {
    const k = queue.shift()!;
    const e = cache.get(k);
    if (!e || e.state !== 0) continue;
    if (!e.pinned && performance.now() - e.used > 1500) { cache.delete(k); continue; }   // no longer wanted
    inFlight++;
    fetch(`/tiles/${k}.avif`).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status));
      e.bmp = await createImageBitmap(await r.blob(), { imageOrientation: "flipY" });
      e.state = 1;
      e.up = true;
      decoded.push(k);
    }).catch(() => { e.state = 3; }).finally(() => { inFlight--; tileInfo.loading = inFlight + queue.length; pump(); });
  }
  tileInfo.loading = inFlight + queue.length;
}

/** make decoded tiles usable (at most UPLOADS per UPLOAD_MS: the GPU upload happens at the next draw);
 *  called every frame by each tiled Earth, also before the resident base is complete */
export function promote() {
  const now = performance.now();
  if (now - uploadT > UPLOAD_MS) { uploadT = now; uploadN = 0; }
  while (decoded.length && uploadN < UPLOADS) {
    const k = decoded.shift()!;
    const e = cache.get(k);
    if (!e || !e.bmp || e.state !== 1) continue;
    e.up = false;
    const t = new THREE.Texture(e.bmp as unknown as HTMLImageElement);
    t.colorSpace = THREE.SRGBColorSpace;
    t.flipY = false;                       // flipped at decode
    t.anisotropy = aniso;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.needsUpdate = true;
    e.tex = t;
    e.state = 2;
    uploadN++;
  }
  evict(now);
}

let evictT = 0;
function evict(now: number) {
  if (now - evictT < 100) return;                                 // phase 25: ten times a second is plenty
  evictT = now;
  const loose = [...cache.entries()].filter(([, e]) => !e.pinned && e.state === 2);
  tileInfo.onGpu = loose.length + [...cache.values()].filter((e) => e.pinned && e.state === 2).length;
  let over = loose.length - cacheCap();
  if (over > 0) {
    loose.sort((a, b) => a[1].used - b[1].used);
    for (const [, e] of loose) {
      if (over <= 0 || now - e.used < 500) break;                // still on screen: allow going over the cap
      // phase 25: off the GPU, but the decoded image stays in RAM for a quick return
      e.tex?.dispose();
      e.tex = null;
      e.state = 1;
      e.up = false;
      over--;
    }
  }
  // RAM: decoded images (on the GPU or not), oldest first beyond the RAM cap
  const ram = [...cache.entries()].filter(([, e]) => !e.pinned && e.bmp && (e.state === 1 || e.state === 2));
  let overR = ram.length - ramCap();
  if (overR <= 0) return;
  ram.sort((a, b) => a[1].used - b[1].used);
  for (const [k, e] of ram) {
    if (overR <= 0 || now - e.used < 500) break;
    if (e.state === 2) continue;                                  // only those already off the GPU
    e.bmp?.close();
    cache.delete(k);
    overR--;
  }
}

/** deepest usable texture for a leaf: walk up from `level`; returns the entry and its level */
function usable(layer: Layer, level: number, z: number, x: number, y: number): { e: Entry; a: number } | null {
  for (let a = level; a >= 0; a--) {
    const s = z - a;
    const e = cache.get(key(layer, a, x >> s, y >> s));
    if (e && e.state === 2) { e.used = performance.now(); return { e, a }; }
  }
  return null;
}

// ---------------------------------------------------------------- geometry (shared, ECEF km)
const geoCache = new Map<string, { g: THREE.BufferGeometry; used: number }>();
function tileGeometry(z: number, x: number, y: number, R: number): THREE.BufferGeometry {
  const k = `${z}/${x}/${y}`;
  const c = geoCache.get(k);
  if (c) { c.used = performance.now(); return c.g; }
  const dLon = (2 * Math.PI) / 2 ** (z + 1), dLat = Math.PI / 2 ** z;
  const lon0 = -Math.PI + x * dLon, lat1 = Math.PI / 2 - y * dLat;
  const n = Math.max(8, Math.min(64, Math.round(((dLon * 180) / Math.PI) / 0.7)));   // ~0.7 deg segments: no gaps between levels
  // phase 26E: plus a skirt: each edge repeated a little below the surface, so the hairline cracks where a
  // coarse tile meets finer neighbours (T-junctions) show the tile's own texture, not the atmosphere shell behind
  const NV = (n + 1) * (n + 1), NS = 4 * (n + 1);
  const pos = new Float32Array((NV + NS) * 3), nor = new Float32Array(pos.length), uv = new Float32Array((NV + NS) * 2);
  const vert = (i: number, lat: number, lon: number, rr: number) => {
    const cx = Math.cos(lat) * Math.cos(lon), cy = Math.cos(lat) * Math.sin(lon), cz = Math.sin(lat);
    pos.set([rr * cx, rr * cy, rr * cz], i * 3);
    nor.set([cx, cy, cz], i * 3);
    uv.set([(lon + Math.PI) / (2 * Math.PI), (lat + Math.PI / 2) / Math.PI], i * 2);   // global equirectangular
  };
  let i = 0;
  for (let r = 0; r <= n; r++) {
    const lat = lat1 - (r / n) * dLat;
    for (let c2 = 0; c2 <= n; c2++, i++) vert(i, lat, lon0 + (c2 / n) * dLon, R);
  }
  const idx: number[] = [];
  for (let r = 0; r < n; r++) for (let c2 = 0; c2 < n; c2++) {
    const a = r * (n + 1) + c2, b = a + n + 1;
    idx.push(a, b, a + 1, a + 1, b, b + 1);
  }
  const seg = Math.max(dLon, dLat) / n, Rs = R * (1 - Math.max(3e-4, 0.6 * seg * seg));   // deeper than the chord sag
  const edges: ((k: number) => number)[] = [
    (k) => k,                         // top row
    (k) => n * (n + 1) + k,           // bottom row
    (k) => k * (n + 1),               // left column
    (k) => k * (n + 1) + n,           // right column
  ];
  for (const e of edges) {
    const base = i;
    for (let k = 0; k <= n; k++, i++) {
      const g0 = e(k);
      const lat = lat1 - (Math.floor(g0 / (n + 1)) / n) * dLat, lon = lon0 + ((g0 % (n + 1)) / n) * dLon;
      vert(i, lat, lon, Rs);
    }
    for (let k = 0; k < n; k++) {     // both windings: the skirt shows from either side
      const a = e(k), b = e(k + 1), c = base + k, d = base + k + 1;
      idx.push(a, c, b, b, c, d, a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeBoundingSphere();
  geoCache.set(k, { g, used: performance.now() });
  if (geoCache.size > 900) {
    const now = performance.now();
    for (const [kk, v] of geoCache) if (now - v.used > 5000) { v.g.dispose(); geoCache.delete(kk); }
  }
  return g;
}

/** live views: lowest quality behind the start menu; warp caps (ground speed ~7 km/s at 1x) */
export function liveTileCap(): number {
  if (store.menuOpen) return PIN.day;
  const st = store.state;
  const w = !st || st.paused ? 1 : st.warp;
  return w < 100 ? 6 : w < 1000 ? 4 : 3;
}

// ---------------------------------------------------------------- one tiled globe (per Earth)
const _v = new THREE.Vector3(), _m = new THREE.Matrix4(), _fr = new THREE.Frustum(), _s = new THREE.Sphere();

export class TileGlobe {
  readonly group = new THREE.Group();
  private leaves = new Map<string, { mesh: THREE.Mesh; u: Record<string, THREE.IUniform> }>();
  private split = new Set<string>();
  private seen = new Set<string>();

  /** shared: the realistic material's uniforms (sun, clouds, ocean, ...); vert / frag: its shaders */
  constructor(private R: number, private shared: Record<string, THREE.IUniform>, private vert: string, private frag: string) {
    this.group.name = "tiles";
  }

  /** ecef: the Earth's ECEF group (any scale); cam: the camera drawing it; heightPx: drawing-buffer height */
  update(ecef: THREE.Object3D, cam: THREE.PerspectiveCamera, heightPx: number, maxLevel: number) {
    if (!man) return;
    const R = this.R;
    ecef.updateWorldMatrix(true, false);
    cam.updateMatrixWorld();
    const camL = ecef.worldToLocal(cam.getWorldPosition(_v.set(0, 0, 0)).clone());
    const D = camL.length();
    const camDir = camL.clone().divideScalar(D);
    const hAng = Math.acos(Math.min(1, R / D));
    const px = ((cam.fov * Math.PI) / 180) / Math.max(1, heightPx);
    _fr.setFromProjectionMatrix(_m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const scale = ecef.matrixWorld.getMaxScaleOnAxis();
    // the Sun in ECEF, for "night tiles only where it is night"
    const sunL = (this.shared.sunDir.value as THREE.Vector3).clone().transformDirection(_m.copy(ecef.matrixWorld).invert());
    const cap = { day: Math.min(maxLevel, man.day.maxLevel), night: Math.min(maxLevel, man.night.maxLevel) };
    tileInfo.maxLevel = maxLevel;
    this.seen.clear();
    const visit = (z: number, x: number, y: number) => {
      const dLon = (2 * Math.PI) / 2 ** (z + 1), dLat = Math.PI / 2 ** z;
      const latC = Math.PI / 2 - (y + 0.5) * dLat, lonC = -Math.PI + (x + 0.5) * dLon;
      const cdir = _v.set(Math.cos(latC) * Math.cos(lonC), Math.cos(latC) * Math.sin(lonC), Math.sin(latC));
      const top = latC + dLat / 2, bot = latC - dLat / 2;
      const latMin = top > 0 && bot < 0 ? 0 : Math.min(Math.abs(top), Math.abs(bot));   // widest row of the tile
      const ar = 0.5 * Math.hypot(dLat, dLon * Math.cos(latMin));                        // angular radius
      const ang = Math.acos(Math.max(-1, Math.min(1, cdir.dot(camDir))));
      if (ang > hAng + ar) return;                                               // beyond the horizon
      if (z >= 1) {
        _s.center.copy(cdir).multiplyScalar(R);
        ecef.localToWorld(_s.center);
        _s.radius = 2 * R * Math.sin(Math.min(ar, Math.PI / 2) / 2) * scale * 1.05;
        if (!_fr.intersectsSphere(_s)) return;
      }
      const near = ang <= ar ? D - R : Math.sqrt(D * D + R * R - 2 * D * R * Math.cos(ang - ar));
      const texel = ((Math.PI * R) / 2 ** z / TILE) / Math.max(1e-6, near);     // radians per texel (north-south)
      const k = `${z}/${x}/${y}`;
      const want = this.split.has(k) ? texel > (SPLIT_K * px) / MERGE_F : texel > SPLIT_K * px;
      let children = false;
      if (want && z < maxLevel) {
        for (let i = 0; i < 4 && !children; i++) {
          const cx = 2 * x + (i & 1), cy = 2 * y + (i >> 1);
          children = (z + 1 <= cap.day && exists("day", z + 1, cx, cy)) || (z + 1 <= cap.night && exists("night", z + 1, cx, cy));
        }
      }
      if (children) {
        this.split.add(k);
        for (let i = 0; i < 4; i++) visit(z + 1, 2 * x + (i & 1), 2 * y + (i >> 1));
        return;
      }
      this.split.delete(k);
      // leaf: is any of it at night? (corners + centre against the Sun)
      let night = false;
      for (const [la, lo] of [[latC, lonC], [latC + dLat / 2, lonC - dLon / 2], [latC + dLat / 2, lonC + dLon / 2], [latC - dLat / 2, lonC - dLon / 2], [latC - dLat / 2, lonC + dLon / 2]]) {
        if (Math.cos(la) * Math.cos(lo) * sunL.x + Math.cos(la) * Math.sin(lo) * sunL.y + Math.sin(la) * sunL.z < 0.2) { night = true; break; }
      }
      this.leaf(z, x, y, cap.day, night ? cap.night : PIN.night);
    };
    for (let x = 0; x < 2; x++) visit(0, x, 0);
    // phase 25: horizon backup: everything above the horizon, in view or not, is kept loaded a few levels
    // below what the screen needs (no frustum test), so a quick turn finds sharp tiles at once and only
    // the last level has to load. Requests go to the back of the queue.
    const drop = 2 ** backupDrop();
    const back = (z: number, x: number, y: number) => {
      const dLon = (2 * Math.PI) / 2 ** (z + 1), dLat = Math.PI / 2 ** z;
      const latC = Math.PI / 2 - (y + 0.5) * dLat, lonC = -Math.PI + (x + 0.5) * dLon;
      const cdir = _v.set(Math.cos(latC) * Math.cos(lonC), Math.cos(latC) * Math.sin(lonC), Math.sin(latC));
      const top = latC + dLat / 2, bot = latC - dLat / 2;
      const latMin = top > 0 && bot < 0 ? 0 : Math.min(Math.abs(top), Math.abs(bot));
      const ar = 0.5 * Math.hypot(dLat, dLon * Math.cos(latMin));
      const ang = Math.acos(Math.max(-1, Math.min(1, cdir.dot(camDir))));
      if (ang > hAng + ar) return;
      const near = ang <= ar ? D - R : Math.sqrt(D * D + R * R - 2 * D * R * Math.cos(ang - ar));
      const texel = ((Math.PI * R) / 2 ** z / TILE) / Math.max(1e-6, near);
      if (texel > SPLIT_K * px * drop && z < maxLevel) {
        let children = false;
        for (let i = 0; i < 4 && !children; i++) children = z + 1 <= cap.day && exists("day", z + 1, 2 * x + (i & 1), 2 * y + (i >> 1));
        if (children) { for (let i = 0; i < 4; i++) back(z + 1, 2 * x + (i & 1), 2 * y + (i >> 1)); return; }
      }
      if (z > PIN.day) {
        let a = Math.min(z, cap.day);
        while (a > PIN.day && !exists("day", a, x >> (z - a), y >> (z - a))) a--;
        if (a > PIN.day) request("day", a, x >> (z - a), y >> (z - a), false, true);
      }
    };
    if (maxLevel > PIN.day) for (let x = 0; x < 2; x++) back(0, x, 0);
    // drop leaves that are no longer drawn
    for (const [k, l] of this.leaves) {
      if (this.seen.has(k)) continue;
      this.group.remove(l.mesh);
      (l.mesh.material as THREE.Material).dispose();
      this.leaves.delete(k);
    }
  }

  private leaf(z: number, x: number, y: number, capDay: number, capNight: number) {
    const k = `${z}/${x}/${y}`;
    this.seen.add(k);
    // the tile each layer should use: the deepest existing ancestor (<= its cap); ask for it
    const pick = (layer: Layer, cap: number) => {
      let a = Math.min(z, cap);
      while (a > 0 && !exists(layer, a, x >> (z - a), y >> (z - a))) a--;
      request(layer, a, x >> (z - a), y >> (z - a));
      return usable(layer, a, z, x, y);
    };
    const d = pick("day", capDay), n = pick("night", capNight);
    let l = this.leaves.get(k);
    if (!d) { if (l) l.mesh.visible = false; return; }
    if (!l) {
      const u: Record<string, THREE.IUniform> = {
        ...this.shared,
        dayMap: { value: null }, nightMap: { value: null }, hasNight: { value: 0 },
        leafRect: { value: new THREE.Vector4() }, dayRect: { value: new THREE.Vector4() }, nightRect: { value: new THREE.Vector4() },
      };
      const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: this.vert, fragmentShader: this.frag, defines: { TILED: 1 } });
      const mesh = new THREE.Mesh(tileGeometry(z, x, y, this.R), mat);
      mesh.matrixAutoUpdate = false;
      l = { mesh, u };
      this.leaves.set(k, l);
      this.group.add(mesh);
    } else tileGeometry(z, x, y, this.R);         // keep its geometry fresh in the cache
    l.mesh.visible = true;
    const u = l.u;
    // leaf rectangle in global uv (v = 1 at the north pole)
    const su = 1 / 2 ** (z + 1), sv = 1 / 2 ** z;
    (u.leafRect.value as THREE.Vector4).set(x * su, 1 - (y + 1) * sv, su, sv);
    const rect = (v: THREE.Vector4, a: number) => {
      const s = 2 ** (z - a), ox = x - (x >> (z - a)) * s, oy = y - (y >> (z - a)) * s;
      v.set(ox / s, 1 - (oy + 1) / s, 1 / s, 1 / s);
    };
    u.dayMap.value = d.e.tex;
    rect(u.dayRect.value as THREE.Vector4, d.a);
    if (n) {
      u.nightMap.value = n.e.tex;
      u.hasNight.value = (this.shared.hasNight?.value as number) ?? 1;
      rect(u.nightRect.value as THREE.Vector4, n.a);
    } else u.hasNight.value = 0;
  }

  setVisible(on: boolean) { this.group.visible = on; }

  dispose() {
    for (const l of this.leaves.values()) (l.mesh.material as THREE.Material).dispose();
    this.leaves.clear();
    this.group.clear();
  }
}
