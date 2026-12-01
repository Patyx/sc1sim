// Earth: equirectangular canvas texture drawn from world-atlas (Natural Earth,
// public domain) + a day/night shader. Earth mesh lives in an ECEF group whose
// rotation.z = GMST, so children placed in ECEF coordinates rotate with it.
import { store } from "../lib/store";
import { baseLoaded, promote, setTileAnisotropy, TileGlobe, tileInfo, tilesReady } from "./earthTiles";
import * as THREE from "three";
import { feature, mesh } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";

export const RE_KM = 6378.137;

type Ring = number[][];

async function drawTexture(): Promise<HTMLCanvasElement> {
  const W = 4096, H = 2048;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const g = cv.getContext("2d")!;
  // ocean
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#10283a");
  grad.addColorStop(0.5, "#15364d");
  grad.addColorStop(1, "#10283a");
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);
  const X = (lon: number) => ((lon + 180) / 360) * W;
  const Y = (lat: number) => ((90 - lat) / 180) * H;
  // graticule
  g.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 15) {
    g.strokeStyle = lon === 0 ? "rgba(120,170,190,0.35)" : "rgba(90,140,160,0.13)";
    g.beginPath(); g.moveTo(X(lon), 0); g.lineTo(X(lon), H); g.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    g.strokeStyle = lat === 0 ? "rgba(120,170,190,0.35)" : "rgba(90,140,160,0.13)";
    g.beginPath(); g.moveTo(0, Y(lat)); g.lineTo(W, Y(lat)); g.stroke();
  }
  try {
    const topo = (await import("world-atlas/countries-50m.json")).default as unknown as Topology;
    const land = feature(topo, topo.objects.land as GeometryCollection);
    const drawRing = (ring: Ring) => {
      // unwrap the antimeridian: split where consecutive lons jump > 180
      let prev: number | null = null;
      ring.forEach(([lon, lat], i) => {
        if (i === 0 || (prev !== null && Math.abs(lon - prev) > 180)) g.moveTo(X(lon), Y(lat));
        else g.lineTo(X(lon), Y(lat));
        prev = lon;
      });
    };
    g.fillStyle = "#3a6458";
    fillLand(g, land, X, Y);   // phase 6 antimeridian / pole fix, now shared (fillLand)
    (window as unknown as { __mapCanvas?: HTMLCanvasElement }).__mapCanvas = cv; // debug hook (map texture)
    // phase 15: borders and coastlines are vector lines on the globe (borderLines), always sharp
    void drawRing;
  } catch (e) {
    console.warn("world-atlas not available, plain globe", e);
  }
  return cv;
}

/** Fills the land polygons with g's fillStyle. Phase 6 fix: land polygons crossing the antimeridian were split
 *  into open pieces that the fill closed with straight chords; with one even-odd fill over all polygons those
 *  chords inverted land/ocean in strips. Now each ring is unwrapped to continuous longitude, a ring that circles
 *  a pole (Antarctica) is closed along that pole, and each polygon is filled on its own, drawn at -360 / 0 / +360
 *  so the parts past the edge wrap round. (phase 26: shared with the coastline ocean mask) */
function fillLand(g: CanvasRenderingContext2D, land: ReturnType<typeof feature>, X: (lon: number) => number, Y: (lat: number) => number) {
  const ringPath = (ring: Ring, shift: number) => {
    const pts: [number, number][] = [];
    let off = 0, prev = ring[0][0];
    for (const [lon, lat] of ring) {
      if (lon - prev > 180) off -= 360;
      else if (lon - prev < -180) off += 360;
      prev = lon;
      pts.push([lon + off, lat]);
    }
    const drift = pts[pts.length - 1][0] - pts[0][0];
    if (Math.abs(drift) > 180) {          // circles a pole: close along it
      const pole = pts.reduce((a, p) => a + p[1], 0) < 0 ? -90 : 90;
      pts.push([pts[pts.length - 1][0], pole], [pts[0][0], pole]);
    }
    pts.forEach(([lon, lat], i) => (i ? g.lineTo(X(lon + shift), Y(lat)) : g.moveTo(X(lon + shift), Y(lat))));
    g.closePath();
  };
  const feats = "features" in land ? land.features : [land];
  for (const f of feats) {
    const geom = f.geometry;
    if (!geom) continue;
    const polys = geom.type === "Polygon" ? [geom.coordinates] : geom.type === "MultiPolygon" ? geom.coordinates : [];
    for (const poly of polys as Ring[][]) {
      for (const shift of [-360, 0, 360]) {
        g.beginPath();
        for (const ring of poly) ringPath(ring, shift);
        g.fill("evenodd");
      }
    }
  }
}

/** phase 26: Settings > ADVANCED LOOK > Ocean from coastlines. Sea fraction (1 = open sea, 0 = land) from the
 *  same Natural Earth coastlines as the Map view, 4096 x 2048, blurred into a ~30 km coastal strip. The
 *  realistic shader treats open sea as water, land as never water, and leaves the strip to the colour test. */
const MASK = { value: null as THREE.Texture | null };
const MASK_ON = { value: 0 };
let maskJob: Promise<void> | null = null;
function landMask() {
  if (maskJob) return;
  maskJob = (async () => {
    const W = 4096, H = 2048, R = 3;
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const g = cv.getContext("2d", { willReadFrequently: true })!;
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    const topo = (await import("world-atlas/countries-50m.json")).default as unknown as Topology;
    g.fillStyle = "#000";
    fillLand(g, feature(topo, topo.objects.land as GeometryCollection), (lon) => ((lon + 180) / 360) * W, (lat) => ((90 - lat) / 180) * H);
    const px = g.getImageData(0, 0, W, H).data;
    // separable box blur (wraps in longitude, clamps at the poles); rows flipped so v = 1 is north
    const a = new Float32Array(W * H), b = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) a[i] = px[i * 4] / 255;
    for (let y = 0; y < H; y++) {
      const o = y * W;
      let s = 0;
      for (let k = -R; k <= R; k++) s += a[o + ((k + W) % W)];
      for (let x = 0; x < W; x++) {
        b[o + x] = s / (2 * R + 1);
        s += a[o + ((x + R + 1) % W)] - a[o + ((x - R + W) % W)];
      }
    }
    const out = new Uint8Array(W * H);
    for (let x = 0; x < W; x++) {
      let s = 0;
      for (let k = -R; k <= R; k++) s += b[Math.min(H - 1, Math.max(0, k)) * W + x];
      for (let y = 0; y < H; y++) {
        out[(H - 1 - y) * W + x] = Math.round((s / (2 * R + 1)) * 255);
        s += b[Math.min(H - 1, y + R + 1) * W + x] - b[Math.max(0, y - R) * W + x];
      }
    }
    const t = new THREE.DataTexture(out, W, H, THREE.RedFormat, THREE.UnsignedByteType);
    t.wrapS = THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter;
    t.minFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    MASK.value = t;
  })().catch((e) => console.warn("coastline mask not available", e));
}

const vert = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vUv = uv;
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const frag = /* glsl */ `
uniform sampler2D map;
uniform vec3 sunDir;
uniform float amb;
uniform vec4 lookE;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vec3 c = texture2D(map, vUv).rgb;
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float day = smoothstep(-0.10, 0.10, d);
  vec3 dayCol = c * (0.9 + 0.9 * max(d, 0.0));
  // phase 25: darker; Settings > Night Earth scales it, with a faint light-blue wash so the dark oceans
  // follow the slider too
  vec3 nightCol = (c * 0.29 + vec3(0.012, 0.03, 0.06)) * amb;
  vec3 col = mix(nightCol, dayCol, day);
  // phase 16: twilight band along the terminator (sun just above / below the horizon)
  float tw = exp(-pow((d + 0.02) / 0.07, 2.0));
  col += vec3(0.42, 0.27, 0.16) * tw * 0.07 * lookE.z;     // phase 25: weaker and less orange; phase 26: Twilight
  gl_FragColor = vec4(col, 1.0);
}`;

// phase 15 fix: the shell is seen from inside (BackSide), so |n.v| is 0 at its outer rim and
// largest where the line of sight grazes the Earth: the glow is now brightest at the surface
// and fades out into space (it used to be the other way round).
const atmoFrag = /* glsl */ `
uniform vec3 sunDir;
uniform float dmax;
uniform float sunset;
uniform vec4 lookC;
uniform float lookA;
varying vec3 vNormalW;
varying vec3 vView;
varying vec3 vWorld;
varying vec3 vCenter;
void main() {
  float rim = pow(clamp(abs(dot(normalize(vNormalW), normalize(vView))) / dmax, 0.0, 1.0), 2.5);
  // phase 20: light and twilight colour at the point where the line of sight passes closest to
  // the Earth (the limb seen from the satellite), not at the far side of the shell
  vec3 dv = normalize(vWorld - cameraPosition);
  vec3 tp = cameraPosition + dv * max(dot(vCenter - cameraPosition, dv), 0.0);
  float sd = dot(normalize(tp - vCenter), normalize(sunDir));
  float lit = smoothstep(-0.35, 0.35, sd);
  // phase 16: the limb glows orange over the twilight zone
  vec3 c = mix(vec3(0.30, 0.65, 0.90), vec3(1.0, 0.62, 0.38), exp(-pow((sd + 0.05) / 0.16, 2.0)) * 0.4);   // phase 25: less orange
  // phase 25: sunrise / sunset: the limb towards the Sun turns orange (forward scattering)
  c = mix(c, vec3(1.0, 0.55, 0.25), clamp(sunset * 0.6 * lookC.w, 0.0, 1.0) * pow(max(dot(dv, normalize(sunDir)), 0.0), 3.0));
  gl_FragColor = vec4(c * rim * (0.12 + 0.88 * lit), rim * (0.15 + 0.6 * lit)) * lookA;
}`;
const atmoVert = /* glsl */ `
varying vec3 vNormalW;
varying vec3 vView;
varying vec3 vWorld;
varying vec3 vCenter;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vView = cameraPosition - wp.xyz;
  vWorld = wp.xyz;
  vCenter = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export interface Earth {
  ecef: THREE.Group; // rotate .rotation.z = GMST
  root: THREE.Group;
  setSun(dir: THREE.Vector3): void;
  /** phase 5: "current" look or realistic textures (day, night lights, optional clouds) */
  setLook(realistic: boolean, clouds: boolean, atmosphere?: boolean): void;
  /** phase 25: close-up Earths, every frame before drawing: tiled Earth (Settings) or the classic big maps.
   *  heightPx: drawing-buffer height; maxLevel: tile level cap (warp, background view) */
  updateTiles(cam: THREE.PerspectiveCamera, heightPx: number, maxLevel: number): void;
}

// ---------------------------------------------------------------- realistic look (phase 5)
// Equirectangular maps in the repo's assets/ folder, served at /textures/<name>.
/** phase 10: Graphics > sunshine also scales the realistic day side */
const SUN_GAIN = { value: 1 };
/** phase 20: brightness of the Earth's night side (phase 25: Settings > Night Earth, separate from Ambient) */
const AMB = { value: 1 };
// phase 24: requested by key; the server picks the file in assets/ (any format: AVIF, WebP, PNG, JPEG; any size)
// phase 25: *_low = the small copies (Orbit view and first paint), day / night = the big maps for close-ups
export const TEX = { day: "day", night: "night", dayLow: "day_low", nightLow: "night_low", clouds: "clouds" };
let maxTex = 16384;
let gpuMax = 8192;
/** night map at most 8k (city lights; saves ~0.5 GB of video memory) */
const NIGHT_MAX = 8192;
/** the small copies: at most 4k */
const LOW_MAX = 4096;
/** phase 25: debug readout (Settings): GPU limit and the size of each Earth map as uploaded */
export const texInfo: { gpuMax: number; sizes: Record<string, string> } = { gpuMax: 0, sizes: {} };
/** GPU limit (SceneManager) and the user's texture-resolution setting (applies to textures loaded later). */
export function setMaxTextureSize(n: number) { gpuMax = n; texInfo.gpuMax = n; maxTex = Math.max(1024, Math.min(n, maxTex)); }
/** phase 25: anisotropic filtering of the Earth textures (8, or the GPU maximum from Settings) */
let aniso = 8;
const anisoTex: THREE.Texture[] = [];
export function setAnisotropy(n: number) {
  aniso = n;
  setTileAnisotropy(n);
  for (const t of anisoTex) if (t.anisotropy !== n) { t.anisotropy = n; t.needsUpdate = true; }
}
/** phase 25: day-side ocean brightness (x) and sun glint strength (0 = off), from Settings */
const OCEAN = { value: 2 };
const GLINT = { value: 1 };
/** phase 25: blue-white atmospheric haze over the realistic Earth (0 = off, 1 = default) */
const HAZE = { value: 1 };
/** phase 26: Settings > ADVANCED LOOK. LOOK_E: coastal water (0 strict .. 1 loose), city lights, twilight, cloud
 *  shadows. LOOK_C: cloud brightness, lightning (0/1), aurora brightness, sunset glow. LOOK_A: limb strength. */
const LOOK_E = { value: new THREE.Vector4(0.5, 1, 1, 1) };
const LOOK_C = { value: new THREE.Vector4(1, 1, 1, 1) };
const LOOK_A = { value: 1 };
/** phase 25: sunrise / sunset seen from the viewer (0..1): the limb towards the Sun turns orange */
const SUNSET = { value: 0 };
export function setSunset(k: number) { SUNSET.value = k; }
/** phase 25: 0..1, how low the Sun is behind the limb as seen from pKm (Earth-centred km): 1 when its light
 *  grazes the lower atmosphere just before it sets (or after it rises), 0 well above the horizon */
export function sunsetFactor(pKm: THREE.Vector3, sunDir: THREE.Vector3): number {
  const s = sunDir.clone().normalize();
  const along = pKm.dot(s);
  const r = pKm.length();
  // height of the line towards the Sun above the surface at its closest point (the Earth's limb side)
  const h = along >= 0 ? r - RE_KM : Math.sqrt(Math.max(0, r * r - along * along)) - RE_KM;
  const below = along < 0 ? 1 : Math.max(0, 1 - along / (0.35 * r));   // just above the horizon counts a little
  const cl = (x: number) => Math.min(1, Math.max(0, x));
  // rises as the line drops to the lower atmosphere; fades once the Sun is well behind the Earth (h < 0)
  return below * (1 - cl((h - 15) / 160)) * cl((h + 400) / 350);
}
/** phase 25: sunlight colour for a sunset factor (white-ish to orange) */
export function sunsetColor(k: number, out = new THREE.Color()): THREE.Color {
  return out.setRGB(1.0, 0.945 - 0.38 * k, 0.86 - 0.55 * k);
}
export function setTextureCap(cap: number) { maxTex = Math.max(1024, Math.min(gpuMax, cap, 16384)); }
/** status of the realistic textures, for the UI note */
export const realStatus: { state: "idle" | "loading" | "ok" | "missing"; missing: string[] } = { state: "idle", missing: [] };

/** Load /textures/<key>, downscaled to `cap` (keeping 2:1). phase 25: decoded and resized off the main
 *  thread with createImageBitmap (a 21600 x 10800 JPEG through a canvas stalls the page); Image + canvas
 *  as the fallback. */
function loadTex(name: string, cap: number): Promise<THREE.Texture | null> {
  let file = "";
  const done = (src: TexImageSource, flipped: boolean) => {
    const t = new THREE.Texture(src as HTMLImageElement);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = aniso;
    if (flipped) t.flipY = false;                       // ImageBitmaps are flipped at decode time
    const sz = src as { width: number; height: number };
    texInfo.sizes[name] = `${sz.width}×${sz.height}${file ? ` (${file})` : ""}`;
    anisoTex.push(t);
    t.needsUpdate = true;
    return t;
  };
  texInfo.sizes[name] = "loading…";
  const viaImage = () => new Promise<THREE.Texture | null>((resolve) => {
    const img = new Image();
    img.onload = () => {
      let src: HTMLImageElement | HTMLCanvasElement = img;
      if (img.width > cap || img.height > cap) {
        const k = Math.min(cap / img.width, cap / img.height);
        const cv = document.createElement("canvas");
        cv.width = Math.floor(img.width * k);
        cv.height = Math.floor(img.height * k);
        cv.getContext("2d")!.drawImage(img, 0, 0, cv.width, cv.height);
        src = cv;
      }
      resolve(done(src, false));
    };
    img.onerror = () => { realStatus.missing.push(name); texInfo.sizes[name] = "missing"; resolve(null); };
    img.src = `/textures/${name}`;
  });
  if (typeof createImageBitmap !== "function") return viaImage();
  return fetch(`/textures/${name}`, { cache: "no-cache" }).then(async (r) => {   // phase 25: never an old cached map
    if (!r.ok) { realStatus.missing.push(name); texInfo.sizes[name] = "missing"; return null; }
    file = r.headers.get("X-Texture-File") ?? "";
    const blob = await r.blob();
    const probe = await createImageBitmap(blob);       // size first (cheap to drop again)
    const w0 = probe.width, h0 = probe.height;
    probe.close();
    const k = Math.min(1, cap / w0, cap / h0);
    const bmp = await createImageBitmap(blob, { imageOrientation: "flipY", resizeWidth: Math.round(w0 * k), resizeHeight: Math.round(h0 * k), resizeQuality: "high" });
    return done(bmp, true);
  }).catch(() => viaImage());
}
/** phase 25: the small maps first (every Earth, fast), the big ones on demand (close-up views) */
let lowTex: Promise<Record<string, THREE.Texture | null>> | null = null;
let highTex: Promise<{ day: THREE.Texture | null; night: THREE.Texture | null }> | null = null;
function realTextures() {
  if (!lowTex) {
    realStatus.state = "loading";
    // phase 25: without a small day map, the big one (downscaled) still lets the realistic look and the tiles start
    const dayLow = loadTex(TEX.dayLow, LOW_MAX).then((t) => t ?? loadTex(TEX.day, LOW_MAX));
    lowTex = Promise.all([dayLow, loadTex(TEX.nightLow, LOW_MAX), loadTex(TEX.clouds, maxTex)]).then(([day, night, clouds]) => {
      realStatus.state = day ? "ok" : "missing";
      // phase 25 fix: the cloud layer drifts in longitude (uv.x + time); clamped at the edge it drew a
      // stretched white strip along the 180-degree meridian, most visible over the polar clouds
      if (clouds) { clouds.wrapS = THREE.RepeatWrapping; clouds.needsUpdate = true; }
      return { day, night, clouds };
    });
  }
  return lowTex;
}
function bigTextures() {
  if (!highTex) {
    highTex = realTextures().then(async () => {
      const cap = Math.max(1024, Math.min(gpuMax, store.settings.texRes ?? 16384, 16384));
      const day = await loadTex(TEX.day, cap);                       // one at a time: lower peak memory
      const night = await loadTex(TEX.night, Math.min(cap, NIGHT_MAX));
      return { day, night };
    });
  }
  return highTex;
}

// phase 25: world position for the sun glint (the plain look keeps its own vertex shader)
const realVert = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPosW;
void main() {
  vUv = uv;
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const realFrag = /* glsl */ `
uniform sampler2D dayMap;
uniform float ocean;
uniform float glint;
uniform float haze;
varying vec3 vPosW;
#ifdef TILED
// phase 25: tiled Earth: vUv is the global equirectangular uv; the leaf's own rectangle in it, and
// where the leaf sits inside its day / night tile (offset xy, scale zw)
uniform vec4 leafRect;
uniform vec4 dayRect;
uniform vec4 nightRect;
#endif
uniform sampler2D nightMap;
uniform sampler2D cloudMap;
uniform float hasNight;
uniform float hasClouds;
uniform float time;
uniform float sunGain;
uniform float amb;
uniform vec3 sunDir;
uniform vec4 lookE;
uniform sampler2D landMask;
uniform float maskOn;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vec3 N = normalize(vNormalW), L = normalize(sunDir);
  float d = dot(N, L);
  float day = smoothstep(-0.10, 0.12, d);
  vec2 dUV = vUv, nUV = vUv;
#ifdef TILED
  vec2 lt = (vUv - leafRect.xy) / leafRect.zw;
  dUV = clamp(dayRect.xy + lt * dayRect.zw, 0.0, 1.0);
  nUV = clamp(nightRect.xy + lt * nightRect.zw, 0.0, 1.0);
#endif
  vec3 tx = texture2D(dayMap, dUV).rgb;
  // phase 25: water from the day colour (blue-dominant and dark; excludes ice, cloud, land)
  float lum = dot(tx, vec3(0.2126, 0.7152, 0.0722));
  float blu = (tx.b - max(tx.r, 0.9 * tx.g)) / (tx.b + 1e-3);
  // phase 26: Coastal water (lookE.x): 0 = the old strict test; higher also takes in greener, muddier and
  // brighter coastal water, with softer edges, so the source map's patchy shallow seas no longer turn into
  // stair-steps of "water" and "not water"
  float wl = lookE.x;
  float water = smoothstep(mix(0.12, -0.28, wl), mix(0.40, 0.30, wl), blu) * (1.0 - smoothstep(mix(0.10, 0.16, wl), mix(0.30, 0.44, wl), lum));
  // phase 26: Ocean from coastlines: open sea is always water, land never; the coastal strip keeps the colour test
  if (maskOn > 0.5) {
    float m = texture2D(landMask, vUv).r;
    water = mix(water, 1.0, smoothstep(0.8, 0.97, m)) * smoothstep(0.03, 0.2, m);
  }
  vec3 dc = tx * mix(1.0, ocean, water) * (0.18 + 1.0 * max(d, 0.0)) * sunGain;
  // light scattered in the water and the air above it: Blue Marble oceans are near black (sRGB ~2,5,20)
  dc += water * vec3(0.020, 0.055, 0.130) * max(ocean - 1.0, 0.0) * (0.25 + 0.75 * max(d, 0.0)) * day * sunGain;
  // phase 13: cloud shadows on the ground (the cloud layer, nudged away from the Sun)
  float cs = hasClouds * smoothstep(0.35, 0.8, texture2D(cloudMap, vUv + vec2(time * 2.0e-6 - 0.0015, 0.0)).r);
  dc *= 1.0 - clamp(0.4 * lookE.w, 0.0, 0.95) * cs;    // phase 25: a little more visible; phase 26: Cloud shadows
  // phase 25: sun glint on the water (sharp core + wide sheen, Fresnel-weighted)
  vec3 V = normalize(cameraPosition - vPosW);
  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 0.0);
  float fr = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  float spec = (pow(nh, 900.0) * 4.5 + pow(nh, 60.0) * 0.27) * (0.4 + 3.0 * fr);   // phase 25: a little weaker
  dc += glint * water * (1.0 - 0.8 * cs) * spec * smoothstep(0.0, 0.08, d) * sunGain * vec3(1.0, 0.92, 0.78);
  // phase 16: low sun is reddened (sunset light), plus an orange twilight glow just past the terminator
  // phase 25: weaker and narrower than before (the band was much stronger than in the map look)
  // phase 25: weaker and less orange again
  dc *= mix(vec3(1.0, 0.88, 0.79), vec3(1.0), smoothstep(0.0, 0.12, d));
  float tw = exp(-pow((d + 0.03) / 0.06, 2.0));
  vec3 twc = vec3(0.42, 0.27, 0.16) * tw * 0.022 * sunGain * lookE.z;
  vec3 nc = hasNight * texture2D(nightMap, nUV).rgb * 0.75 * lookE.y * (1.0 - smoothstep(-0.15, 0.05, d));   // phase 25: city lights weaker; phase 26: City lights
  vec3 dn = tx * 0.035 * amb * (1.0 - day);     // night ground: Settings > Night Earth
  // phase 25: the oceans are near black in the day map, so scaling it did nothing there: a light-blue wash
  // with the same slider, stronger on water
  dn += vec3(0.004, 0.009, 0.02) * mix(0.35, 1.0, water) * amb * (1.0 - day);
  vec3 col = dc * day + nc + dn + twc;
  // phase 25: aerial perspective: less contrast and saturation, blue-white light scattered along the
  // line of sight, more of it towards the limb (longer path through the air), lit side only
  float mu = max(dot(N, V), 0.0);
  float hz = clamp(haze * (0.08 + 0.42 * pow(1.0 - mu, 3.0)), 0.0, 0.85);
  float hl = smoothstep(-0.12, 0.30, d) * sunGain;
  col = mix(col, vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), 0.18 * min(haze, 1.5));
  col = mix(col, vec3(0.50, 0.66, 1.0) * 0.20 * hl, hz);
  gl_FragColor = vec4(col, 1.0);
  // phase 10: the maps are sRGB (decoded to linear on sampling); convert back on output,
  // otherwise every colour renders gamma-darkened and the day side looks like night
  #include <colorspace_fragment>
}`;
// ---------------------------------------------------------------- phase 13: clouds detail, auroras
/** wall-clock seconds for the cloud / aurora animation (purely visual) */
const TIME = { value: 0 };
/** aurora settings: on (0/1) and Kp (0..9) */
const AURORA = { value: new THREE.Vector2(1, 3) };
/** Geomagnetic north pole (centred dipole, IGRF 2025: g10 -29350, g11 -1410, h11 4545 nT), ECEF unit vector.
 *  Visual only; the physics uses the full IGRF in the backend. */
const GM_POLE = new THREE.Vector3(1410, -4545, 29350).normalize();
const NOISE = /* glsl */ `
float hash3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnoise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int k = 0; k < 5; k++) { s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }`;
const vertP = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPos;
void main() {
  vUv = uv;
  vPos = normalize(position);
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;
// phase 13: the cloud texture (2k) is broken up by high-frequency noise that drifts slowly, so
// the edges look sharp and torn instead of blurred; thin cloud thins out, thick cloud stays.
// phase 25: two heights. The upper deck (layer 0) is bright and torn; over the thick cores it thins out
// so the lower, darker deck (layer 1, storm cells) shows through, with occasional lightning at night.
const cloudFrag2 = /* glsl */ `
uniform sampler2D cloudMap;
uniform vec3 sunDir;
uniform float time;
uniform float layer;
uniform vec4 lookC;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vPos;
${NOISE}
void main() {
  vec2 uv = vUv + vec2(time * 2.0e-6, 0.0);
  float c0 = texture2D(cloudMap, uv).r;
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float lit = 0.04 + 0.96 * smoothstep(-0.12, 0.25, d);
  vec3 sunc = mix(vec3(1.0, 0.8, 0.68), vec3(1.0), smoothstep(0.0, 0.25, d));
  float m = fbm(vPos * 55.0 + vec3(3.1, 0.0, time * 0.003));          // where the cores are
  float core = smoothstep(0.55, 0.9, c0) * smoothstep(0.42, 0.62, m);
  if (layer < 0.5) {
    float n = fbm(vPos * 90.0 + vec3(0.0, 0.0, time * 0.004));
    float n2 = fbm(vPos * 420.0 - vec3(time * 0.006, 0.0, 0.0));
    float det = n * 0.65 + n2 * 0.35;
    float c = smoothstep(0.30, 0.78, c0 * (0.55 + 0.9 * det));
    c *= 1.0 - 0.7 * core;
    vec3 col = sunc * lit * (0.88 + 0.16 * det) * lookC.x;   // phase 26: Cloud brightness
    gl_FragColor = vec4(col, c * 0.94);
  } else {
    float n = fbm(vPos * 160.0 - vec3(0.0, time * 0.003, 0.0));
    float c = smoothstep(0.45, 0.85, c0 * (0.7 + 0.6 * n)) * (0.35 + 0.65 * core);
    vec3 col = vec3(0.50, 0.53, 0.60) * sunc * lit * (0.8 + 0.3 * n) * lookC.x;
    // lightning: a few cells in the dark cores flash for a moment (night side only, where it shows)
    vec3 cell = floor(vPos * 260.0);
    float tk = floor(time * 2.3);
    float h = hash3(cell + vec3(tk * 1.7, tk * 0.31, 0.0));
    float ph = fract(time * 2.3);
    float fl = step(0.9965, h) * core * exp(-ph * 9.0) * (0.6 + 0.4 * step(0.5, fract(ph * 7.0)));
    fl *= (1.0 - smoothstep(-0.12, 0.02, d)) * lookC.y;   // phase 26: Lightning on / off
    col += vec3(0.75, 0.82, 1.0) * fl * 2.5;
    gl_FragColor = vec4(col, max(c * 0.95, fl * 0.85));
  }
}`;
// phase 13: aurora shell. Oval around the geomagnetic pole (both hemispheres), lower and
// wider with Kp and on the night side; curtains = noise along magnetic longitude, moving.
const auroraFrag = /* glsl */ `
uniform vec3 sunDir;
uniform vec3 pole;
uniform float time;
uniform vec2 aurora;
uniform float layer;
uniform vec4 lookC;   // phase 31 fix: used for the Aurora brightness since phase 26 A but never declared (shader failed: no auroras)
varying vec3 vNormalW;
varying vec3 vPos;
${NOISE}
void main() {
  if (aurora.x < 0.5) discard;
  float kp = aurora.y;
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float night = 1.0 - smoothstep(-0.25, 0.05, d);
  float mlat = asin(clamp(dot(vPos, pole), -1.0, 1.0)) * 57.2958;
  vec3 e = normalize(cross(pole, vec3(0.0, 0.0, 1.0)) + vec3(1e-6));
  vec3 f = cross(pole, e);
  float mlon = atan(dot(vPos, f), dot(vPos, e));
  float am = abs(mlat);
  float centre = 69.0 - 2.2 * kp + 4.0 * clamp(d, -1.0, 1.0);       // nightside oval sits lower
  float width = 3.0 + 0.7 * kp;
  float band = exp(-pow((am - centre) / width, 2.0));
  float curt = fbm(vec3(mlon * 9.0, am * 0.25, time * 0.05 + layer * 3.0));
  float rays = 0.55 + 0.45 * sin(mlon * 140.0 + curt * 12.0 + time * 0.3);
  float pulse = 0.65 + 0.35 * sin(time * 0.07 + mlon * 2.0 + curt * 4.0);
  float a = band * night * smoothstep(0.35, 0.75, curt) * rays * pulse * (0.35 + kp / 9.0);
  vec3 green = vec3(0.25, 1.0, 0.45), red = vec3(1.0, 0.25, 0.35);
  float poleward = smoothstep(centre - 0.5 * width, centre + width, am);
  vec3 col = layer > 0.5 ? red : mix(green, mix(green, red, 0.35), poleward);
  float k = (layer > 0.5 ? 0.35 : 1.0) * 0.75 * lookC.z;   // phase 25: a little less bright; phase 26: Aurora brightness
  gl_FragColor = vec4(col * a * k, a * k);
}`;

// phase 7 fix: haze shell seen from inside (BackSide). |n.v| is 0 at the shell's outer rim
// (space) and dmax where the line of sight grazes the surface, so the glow fades out into space.
const hazeFrag = /* glsl */ `
uniform vec3 sunDir;
uniform float dmax;
uniform float sunset;
uniform vec4 lookC;
uniform float lookA;
varying vec3 vNormalW;
varying vec3 vView;
varying vec3 vWorld;
varying vec3 vCenter;
void main() {
  float d = abs(dot(normalize(vNormalW), normalize(vView)));
  float f = pow(clamp(d / dmax, 0.0, 1.0), 2.5);
  vec3 dv = normalize(vWorld - cameraPosition);      // phase 20: limb point, as in the atmosphere shell
  vec3 tp = cameraPosition + dv * max(dot(vCenter - cameraPosition, dv), 0.0);
  float sd = dot(normalize(tp - vCenter), normalize(sunDir));
  float lit = smoothstep(-0.3, 0.35, sd);
  vec3 c = mix(vec3(0.35, 0.62, 1.0), vec3(1.0, 0.64, 0.4), exp(-pow((sd + 0.05) / 0.11, 2.0)) * 0.2);   // phase 16/25: twilight limb (toned down)
  c = mix(c, vec3(1.0, 0.55, 0.25), clamp(sunset * 0.6 * lookC.w, 0.0, 1.0) * pow(max(dot(dv, normalize(sunDir)), 0.0), 3.0));   // phase 25: sunrise / sunset
  gl_FragColor = vec4(c * f * lit, f * lit * 0.9) * lookA;
}`;

/** phase 15: country borders and coastlines as 3D line segments just above the surface (ECEF,
 *  km), shared by every Earth instance; shown in the map look only. */
let borderGeo: Promise<{ borders: THREE.BufferGeometry; coast: THREE.BufferGeometry } | null> | null = null;
function borderGeometry() {
  if (!borderGeo) {
    borderGeo = import("world-atlas/countries-50m.json").then((m) => {
      const topo = m.default as unknown as Topology;
      const countries = topo.objects.countries as GeometryCollection;
      const R = RE_KM * 1.0006, D = Math.PI / 180;
      const seg = (lines: Ring[]) => {
        const out: number[] = [];
        for (const line of lines) {
          for (let i = 1; i < line.length; i++) {
            const [lo0, la0] = line[i - 1], [lo1, la1] = line[i];
            if (Math.abs(lo1 - lo0) > 180) continue;
            const a = llToVec(la0 * D, lo0 * D, R), b = llToVec(la1 * D, lo1 * D, R);
            out.push(a.x, a.y, a.z, b.x, b.y, b.z);
          }
        }
        const gg = new THREE.BufferGeometry();
        gg.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
        return gg;
      };
      return {
        borders: seg(mesh(topo, countries, (a, b) => a !== b).coordinates as Ring[]),
        coast: seg(mesh(topo, countries, (a, b) => a === b).coordinates as Ring[]),
      };
    }).catch(() => null);
  }
  return borderGeo;
}

// One texture shared by every Earth instance (orbit, satellite and camera views).
let sharedTex: THREE.Texture | null = null;
function earthTexture(): THREE.Texture {
  if (sharedTex) return sharedTex;
  const tex = new THREE.Texture();
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  anisoTex.push(tex);
  drawTexture().then((cv) => {
    tex.image = cv;
    tex.needsUpdate = true;
  });
  sharedTex = tex;
  return tex;
}

/** Star field: points on a sphere of the given radius (fixed inertial directions). */
export function makeStars(radius: number, n = 3000, size = 1.6): THREE.Points {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    pos.set([radius * s * Math.cos(th), radius * s * Math.sin(th), radius * u], i * 3);
    const b = 0.25 + 0.75 * rnd() ** 3;
    col.set([b * 0.9, b * 0.95, b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  // phase 25: stars fade out towards the Earth's limb (through the atmosphere): earthC / earthR in world
  // units, set by the view (earthR 0 = off)
  const mat = new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true });
  const u = { earthC: { value: new THREE.Vector3() }, earthR: { value: 0 }, earthF: { value: 1 } };
  mat.userData.limb = u;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = "uniform vec3 earthC;\nuniform float earthR;\nuniform float earthF;\nvarying float vLimb;\n" + sh.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
      vLimb = 1.0;
      vec3 sw = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vec3 e = earthC - cameraPosition;
      float D = length(e);
      if (earthR > 0.0 && D > earthR) {
        float alpha = asin(earthR / D);
        float ang = acos(clamp(dot(normalize(sw - cameraPosition), e / D), -1.0, 1.0));
        vLimb = earthF > 0.0 ? smoothstep(alpha, alpha + 0.08 * earthF, ang) : 1.0;   // phase 26: Star horizon fade
      }`);
    sh.fragmentShader = "varying float vLimb;\n" + sh.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n  diffuseColor.rgb *= vLimb;");
  };
  return new THREE.Points(g, mat);
}
/** phase 25: tell a star field where the Earth is (world position and radius, same units) for the limb fade */
export function setStarLimb(stars: THREE.Points, centre: THREE.Vector3, radius: number) {
  const u = (stars.material as THREE.PointsMaterial).userData.limb as { earthC: { value: THREE.Vector3 }; earthR: { value: number } } | undefined;
  if (!u) return;
  u.earthC.value.copy(centre);
  u.earthR.value = radius;
  (u as unknown as { earthF: { value: number } }).earthF.value = store.settings.starFade ?? 1;
}

/** detail: close-up Earth (Satellite / Camera views, start menu, cinematic): switches from the small maps
 *  to the big ones when they have loaded. The Orbit view keeps the small maps. */
export function createEarth(opts: { detail?: boolean } = {}): Earth {
  const detail = opts.detail ?? true;
  const root = new THREE.Group();
  const ecef = new THREE.Group();
  root.add(ecef);
  const sun = { value: new THREE.Vector3(1, 0, 0) };
  const tex = earthTexture();
  const geo = new THREE.SphereGeometry(RE_KM, 160, 80);
  geo.rotateX(Math.PI / 2); // three's +Y pole -> ECEF +Z; lon 0 at +X, lon 90E at +Y
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: tex }, sunDir: sun, amb: AMB, lookE: LOOK_E },
    vertexShader: vert,
    fragmentShader: frag,
  });
  const mesh = new THREE.Mesh(geo, mat);
  ecef.add(mesh);
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(RE_KM * 1.025, 96, 48),
    new THREE.ShaderMaterial({
      uniforms: { sunDir: sun, dmax: { value: Math.sqrt(1 - 1 / (1.025 * 1.025)) }, sunset: SUNSET, lookC: LOOK_C, lookA: LOOK_A },
      vertexShader: atmoVert,
      fragmentShader: atmoFrag,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  root.add(atmo);
  // phase 15: vector borders / coastlines (map look)
  const lines = new THREE.Group();
  ecef.add(lines);
  borderGeometry().then((bg) => {
    if (!bg) return;
    lines.add(new THREE.LineSegments(bg.borders, new THREE.LineBasicMaterial({ color: 0x8cbeb4, transparent: true, opacity: 0.32 })));
    lines.add(new THREE.LineSegments(bg.coast, new THREE.LineBasicMaterial({ color: 0x96d7cd, transparent: true, opacity: 0.6 })));
  });
  // phase 13: aurora shells (green ~110 km, faint red ~250 km); phase 25: realistic look only
  const auroraMat = (layer: number) => new THREE.ShaderMaterial({
    uniforms: { sunDir: sun, pole: { value: GM_POLE }, time: TIME, aurora: AURORA, layer: { value: layer }, lookC: LOOK_C },
    vertexShader: vertP, fragmentShader: auroraFrag, transparent: true, blending: THREE.AdditiveBlending,
    depthWrite: false, side: THREE.DoubleSide,
  });
  const auroras: THREE.Mesh[] = [];
  for (const [r, l] of [[1.017, 0], [1.039, 1]] as const) {
    const ag = new THREE.SphereGeometry(RE_KM * r, 192, 96);
    ag.rotateX(Math.PI / 2);
    const am = new THREE.Mesh(ag, auroraMat(l));
    am.visible = false;                        // phase 25: realistic look only
    auroras.push(am);
    ecef.add(am);
  }
  // realistic look: built on first use
  let real: { mat: THREE.ShaderMaterial; clouds: THREE.Mesh; haze: THREE.Mesh } | null = null;
  let tiles: TileGlobe | null = null;          // phase 25
  let classic = false;
  const classicUpgrade = () => {               // phase 25: the big single maps, only when not tiled
    if (classic || !detail || !real) return;
    classic = true;
    const rmat = real.mat;
    bigTextures().then((b) => {
      if (b.day) rmat.uniforms.dayMap.value = b.day;
      if (b.night) { rmat.uniforms.nightMap.value = b.night; rmat.uniforms.hasNight.value = 1; }
    });
  };
  let want = { realistic: false, clouds: true, atmosphere: true };
  let pending = false;
  const apply = () => {
    const on = want.realistic && !!real;
    mesh.material = on ? real!.mat : mat;
    if (!on) { mesh.visible = true; tiles?.setVisible(false); }
    atmo.visible = want.atmosphere && !on;
    lines.visible = !on;                       // phase 15
    for (const a of auroras) a.visible = on;   // phase 25: no auroras in the map look
    if (real) {
      real.clouds.visible = on && want.clouds && !!(real.clouds.material as THREE.ShaderMaterial).uniforms.cloudMap.value;
      real.haze.visible = on && want.atmosphere;
      real.mat.uniforms.hasClouds.value = want.clouds && (real.clouds.material as THREE.ShaderMaterial).uniforms.cloudMap.value ? 1 : 0;   // phase 13: shadows follow the cloud switch
    }
  };
  const setLook = (realistic: boolean, clouds: boolean, atmosphere = true) => {
    if (realistic === want.realistic && clouds === want.clouds && atmosphere === want.atmosphere && (real || !realistic)) return;
    want = { realistic, clouds, atmosphere };
    if (realistic && !real && !pending) {
      pending = true;
      realTextures().then((t) => {
        if (!t.day || real) return;
        const rmat = new THREE.ShaderMaterial({
          uniforms: { dayMap: { value: t.day }, nightMap: { value: t.night }, hasNight: { value: t.night ? 1 : 0 }, sunDir: sun, sunGain: SUN_GAIN, amb: AMB, lookE: LOOK_E, landMask: MASK, maskOn: MASK_ON,
            cloudMap: { value: t.clouds }, hasClouds: { value: t.clouds ? 1 : 0 }, time: TIME, ocean: OCEAN, glint: GLINT, haze: HAZE },
          vertexShader: realVert, fragmentShader: realFrag,
        });
        const cloudShell = (r: number, layer: number) => {
          const cgeo = new THREE.SphereGeometry(RE_KM * r, 128, 64);
          cgeo.rotateX(Math.PI / 2);
          const m = new THREE.Mesh(cgeo, new THREE.ShaderMaterial({
            uniforms: { cloudMap: { value: t.clouds }, sunDir: sun, time: TIME, layer: { value: layer }, lookC: LOOK_C }, vertexShader: vertP, fragmentShader: cloudFrag2,
            transparent: true, depthWrite: false,
          }));
          m.renderOrder = -layer;                  // lower deck first
          return m;
        };
        const clouds = cloudShell(1.006, 0);       // upper, bright
        const cloudsLow = cloudShell(1.0035, 1);   // phase 25: lower, darker (storm cells, lightning)
        clouds.add(cloudsLow);                     // shown and hidden with the upper deck
        ecef.add(clouds);
        const HS = 1.03;   // haze shell radius / Earth radius
        const haze = new THREE.Mesh(new THREE.SphereGeometry(RE_KM * HS, 96, 48), new THREE.ShaderMaterial({
          uniforms: { sunDir: sun, dmax: { value: Math.sqrt(1 - 1 / (HS * HS)) }, sunset: SUNSET, lookC: LOOK_C, lookA: LOOK_A }, vertexShader: atmoVert, fragmentShader: hazeFrag,
          transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide,
        }));
        root.add(haze);
        real = { mat: rmat, clouds, haze };
        apply();
        if (!store.settings.tiledEarth) classicUpgrade();   // tiled: updateTiles() decides
      });
    }
    apply();
  };
  return {
    root,
    ecef,
    setSun: (d) => {
      sun.value.copy(d).normalize();
      SUN_GAIN.value = store.settings.sunshine ?? 1;
      AMB.value = store.settings.nightEarth ?? 1;
      OCEAN.value = store.settings.oceanGain ?? 2;
      GLINT.value = store.settings.sunGlint ? 1 : 0;
      HAZE.value = store.settings.haze ?? 1;
      TIME.value = performance.now() / 1000;                       // phase 13
      AURORA.value.set(store.settings.aurora ? 1 : 0, store.settings.auroraKp ?? 3);
      const S = store.settings;                                    // phase 26
      LOOK_E.value.set(S.waterLoose ?? 0.5, S.cityLights ?? 1, S.twilight ?? 1, S.cloudShadow ?? 1);
      LOOK_C.value.set(S.cloudBright ?? 1, S.lightning === false ? 0 : 1, S.auroraBright ?? 1, S.sunsetGlow ?? 1);
      LOOK_A.value = S.limbStrength ?? 1;
      const wantMask = S.oceanMask !== false && want.realistic;
      if (wantMask) landMask();
      MASK_ON.value = wantMask && MASK.value ? 1 : 0;
    },
    setLook,
    updateTiles: (cam, heightPx, maxLevel) => {
      if (!detail || !real || !want.realistic) return;
      if (store.settings.tiledEarth && tileInfo.state !== "missing") {
        tilesReady();
        promote();
        if (!tiles) {
          tiles = new TileGlobe(RE_KM, real.mat.uniforms, realVert, realFrag);
          ecef.add(tiles.group);
        }
        if (baseLoaded()) {
          tiles.update(ecef, cam, heightPx, maxLevel);
          tiles.setVisible(true);
          mesh.visible = false;
          return;
        }
        tiles.setVisible(false);
        mesh.visible = true;                  // the small maps until the resident tiles are in
      } else {
        tiles?.setVisible(false);
        mesh.visible = true;
        classicUpgrade();
      }
    },
  };
}

/** Geocentric-sphere point (km) for lat/lon in radians, ECEF frame. */
export function llToVec(lat: number, lon: number, r = RE_KM): THREE.Vector3 {
  return new THREE.Vector3(r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat));
}
