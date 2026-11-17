// Earth: equirectangular canvas texture drawn from world-atlas (Natural Earth,
// public domain) + a day/night shader. Earth mesh lives in an ECEF group whose
// rotation.z = GMST, so children placed in ECEF coordinates rotate with it.
import { store } from "../lib/store";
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
    const countries = topo.objects.countries as GeometryCollection;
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
    // phase 6 fix: land polygons crossing the antimeridian were split into open pieces that
    // the fill closed with straight chords; with one even-odd fill over all polygons those
    // chords inverted land/ocean in strips. Now each ring is unwrapped to continuous longitude,
    // a ring that circles a pole (Antarctica) is closed along that pole, and each polygon is
    // filled on its own, drawn at -360 / 0 / +360 so the parts past the edge wrap round.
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
    g.fillStyle = "#3a6458";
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
    (window as unknown as { __mapCanvas?: HTMLCanvasElement }).__mapCanvas = cv; // debug hook (map texture)
    // borders and coastlines
    const borders = mesh(topo, countries, (a, b) => a !== b);
    g.strokeStyle = "rgba(140,190,180,0.28)";
    g.lineWidth = 1.2;
    g.beginPath();
    for (const line of borders.coordinates as Ring[]) drawRing(line);
    g.stroke();
    const coast = mesh(topo, countries, (a, b) => a === b);
    g.strokeStyle = "rgba(150,215,205,0.55)";
    g.lineWidth = 1.6;
    g.beginPath();
    for (const line of coast.coordinates as Ring[]) drawRing(line);
    g.stroke();
  } catch (e) {
    console.warn("world-atlas not available, plain globe", e);
  }
  return cv;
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
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vec3 c = texture2D(map, vUv).rgb;
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float day = smoothstep(-0.10, 0.10, d);
  vec3 dayCol = c * (0.9 + 0.9 * max(d, 0.0));
  vec3 nightCol = c * 0.42 + vec3(0.0, 0.012, 0.03);
  vec3 col = mix(nightCol, dayCol, day);
  // thin warm terminator band
  col += vec3(0.30, 0.16, 0.05) * (1.0 - abs(d) / 0.06) * step(abs(d), 0.06) * 0.35;
  gl_FragColor = vec4(col, 1.0);
}`;

const atmoFrag = /* glsl */ `
uniform vec3 sunDir;
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  float rim = pow(1.0 - abs(dot(normalize(vNormalW), normalize(vView))), 3.0);
  float lit = smoothstep(-0.35, 0.35, dot(normalize(vNormalW), normalize(sunDir)));
  gl_FragColor = vec4(vec3(0.30, 0.65, 0.90) * rim * (0.12 + 0.88 * lit), rim * (0.15 + 0.6 * lit));
}`;
const atmoVert = /* glsl */ `
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

export interface Earth {
  ecef: THREE.Group; // rotate .rotation.z = GMST
  root: THREE.Group;
  setSun(dir: THREE.Vector3): void;
  /** phase 5: "current" look or realistic textures (day, night lights, optional clouds) */
  setLook(realistic: boolean, clouds: boolean, atmosphere?: boolean): void;
}

// ---------------------------------------------------------------- realistic look (phase 5)
// Equirectangular maps in the repo's assets/ folder, served at /textures/<name>.
/** phase 10: Graphics > sunshine also scales the realistic day side */
const SUN_GAIN = { value: 1 };
export const TEX = { day: "Daylight_topo_10800x5400.jpg", night: "BlackMarble_3600x1800.jpg", clouds: "cloud_combined_2048x1024.jpg" };
let maxTex = 4096;
let gpuMax = 8192;
/** GPU limit (SceneManager) and the user's texture-resolution setting (applies to textures loaded later). */
export function setMaxTextureSize(n: number) { gpuMax = n; maxTex = Math.max(1024, Math.min(n, 8192)); }
export function setTextureCap(cap: number) { maxTex = Math.max(1024, Math.min(gpuMax, cap, 8192)); }
/** status of the realistic textures, for the UI note */
export const realStatus: { state: "idle" | "loading" | "ok" | "missing"; missing: string[] } = { state: "idle", missing: [] };
let realTex: Promise<Record<string, THREE.Texture | null>> | null = null;

function loadTex(name: string): Promise<THREE.Texture | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let src: HTMLImageElement | HTMLCanvasElement = img;
      if (img.width > maxTex || img.height > maxTex) {   // downscale to the GPU limit
        const k = Math.min(maxTex / img.width, maxTex / img.height);
        const cv = document.createElement("canvas");
        cv.width = Math.floor(img.width * k);
        cv.height = Math.floor(img.height * k);
        cv.getContext("2d")!.drawImage(img, 0, 0, cv.width, cv.height);
        src = cv;
      }
      const t = new THREE.Texture(src);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      t.needsUpdate = true;
      resolve(t);
    };
    img.onerror = () => { realStatus.missing.push(name); resolve(null); };
    img.src = `/textures/${name}`;
  });
}
function realTextures() {
  if (!realTex) {
    realStatus.state = "loading";
    realTex = Promise.all([loadTex(TEX.day), loadTex(TEX.night), loadTex(TEX.clouds)]).then(([day, night, clouds]) => {
      realStatus.state = day ? "ok" : "missing";
      return { day, night, clouds };
    });
  }
  return realTex;
}

const realFrag = /* glsl */ `
uniform sampler2D dayMap;
uniform sampler2D nightMap;
uniform float hasNight;
uniform float sunGain;
uniform vec3 sunDir;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float day = smoothstep(-0.10, 0.12, d);
  vec3 dc = texture2D(dayMap, vUv).rgb * (0.18 + 1.0 * max(d, 0.0)) * sunGain;
  vec3 nc = hasNight * texture2D(nightMap, vUv).rgb * 1.3 * (1.0 - smoothstep(-0.15, 0.05, d));
  gl_FragColor = vec4(dc * day + nc + dc * 0.05 * (1.0 - day), 1.0);
  // phase 10: the maps are sRGB (decoded to linear on sampling); convert back on output,
  // otherwise every colour renders gamma-darkened and the day side looks like night
  #include <colorspace_fragment>
}`;
const cloudFrag = /* glsl */ `
uniform sampler2D cloudMap;
uniform vec3 sunDir;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  float c = texture2D(cloudMap, vUv).r;
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float lit = 0.04 + 0.96 * smoothstep(-0.12, 0.25, d);
  gl_FragColor = vec4(vec3(lit), c * 0.92);
}`;
// phase 7 fix: haze shell seen from inside (BackSide). |n.v| is 0 at the shell's outer rim
// (space) and dmax where the line of sight grazes the surface, so the glow fades out into space.
const hazeFrag = /* glsl */ `
uniform vec3 sunDir;
uniform float dmax;
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  float d = abs(dot(normalize(vNormalW), normalize(vView)));
  float f = pow(clamp(d / dmax, 0.0, 1.0), 2.5);
  float lit = smoothstep(-0.3, 0.35, dot(normalize(vNormalW), normalize(sunDir)));
  gl_FragColor = vec4(vec3(0.35, 0.62, 1.0) * f * lit, f * lit * 0.9);
}`;

// One texture shared by every Earth instance (orbit, satellite and camera views).
let sharedTex: THREE.Texture | null = null;
function earthTexture(): THREE.Texture {
  if (sharedTex) return sharedTex;
  const tex = new THREE.Texture();
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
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
  return new THREE.Points(g, new THREE.PointsMaterial({ size, sizeAttenuation: false, vertexColors: true }));
}

export function createEarth(): Earth {
  const root = new THREE.Group();
  const ecef = new THREE.Group();
  root.add(ecef);
  const sun = { value: new THREE.Vector3(1, 0, 0) };
  const tex = earthTexture();
  const geo = new THREE.SphereGeometry(RE_KM, 160, 80);
  geo.rotateX(Math.PI / 2); // three's +Y pole -> ECEF +Z; lon 0 at +X, lon 90E at +Y
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: tex }, sunDir: sun },
    vertexShader: vert,
    fragmentShader: frag,
  });
  const mesh = new THREE.Mesh(geo, mat);
  ecef.add(mesh);
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(RE_KM * 1.025, 96, 48),
    new THREE.ShaderMaterial({
      uniforms: { sunDir: sun },
      vertexShader: atmoVert,
      fragmentShader: atmoFrag,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  root.add(atmo);
  // realistic look: built on first use
  let real: { mat: THREE.ShaderMaterial; clouds: THREE.Mesh; haze: THREE.Mesh } | null = null;
  let want = { realistic: false, clouds: true, atmosphere: true };
  let pending = false;
  const apply = () => {
    const on = want.realistic && !!real;
    mesh.material = on ? real!.mat : mat;
    atmo.visible = want.atmosphere && !on;
    if (real) {
      real.clouds.visible = on && want.clouds && !!(real.clouds.material as THREE.ShaderMaterial).uniforms.cloudMap.value;
      real.haze.visible = on && want.atmosphere;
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
          uniforms: { dayMap: { value: t.day }, nightMap: { value: t.night }, hasNight: { value: t.night ? 1 : 0 }, sunDir: sun, sunGain: SUN_GAIN },
          vertexShader: vert, fragmentShader: realFrag,
        });
        const cgeo = new THREE.SphereGeometry(RE_KM * 1.006, 128, 64);
        cgeo.rotateX(Math.PI / 2);
        const clouds = new THREE.Mesh(cgeo, new THREE.ShaderMaterial({
          uniforms: { cloudMap: { value: t.clouds }, sunDir: sun }, vertexShader: vert, fragmentShader: cloudFrag,
          transparent: true, depthWrite: false,
        }));
        ecef.add(clouds);
        const HS = 1.03;   // haze shell radius / Earth radius
        const haze = new THREE.Mesh(new THREE.SphereGeometry(RE_KM * HS, 96, 48), new THREE.ShaderMaterial({
          uniforms: { sunDir: sun, dmax: { value: Math.sqrt(1 - 1 / (HS * HS)) } }, vertexShader: atmoVert, fragmentShader: hazeFrag,
          transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide,
        }));
        root.add(haze);
        real = { mat: rmat, clouds, haze };
        apply();
      });
    }
    apply();
  };
  return {
    root,
    ecef,
    setSun: (d) => { sun.value.copy(d).normalize(); SUN_GAIN.value = store.settings.sunshine ?? 1; },
    setLook,
  };
}

/** Geocentric-sphere point (km) for lat/lon in radians, ECEF frame. */
export function llToVec(lat: number, lon: number, r = RE_KM): THREE.Vector3 {
  return new THREE.Vector3(r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat));
}
