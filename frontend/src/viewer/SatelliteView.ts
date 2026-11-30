// Satellite close-up. World frame = BODY frame, 1 unit = 1 mm, +Y up.
// The model is fixed; Earth, Sun, stars, the Sun / nadir / velocity vectors and
// lighting move with the attitude. Overlays colour the parts by a quantity;
// x-ray makes the skin translucent and shows the internal blocks.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { store, tm, tm1 } from "../lib/store";
import { cmap, type MapName } from "../lib/colormap";
import { makeLabel } from "./OrbitView";
import { buildPrimitives, frontTex, LENS_Y, loadFrontTexture, loadObjModel, type SatModel } from "./satModel";
import { subsystemStates } from "../lib/states";
import { axisCmd } from "../lib/manual";
import { iconSprite } from "./icons";
import { liveTileCap } from "./earthTiles";
import { BodySky } from "./sky";
import { sunsetColor } from "./earth";
import { ArcVector } from "./arcs";
import { LinkBeam } from "./linkBeam";
import { gsRelBody, pose } from "../lib/pose";
import { nodeLimitsC } from "../lib/alarms";
import type { ViewController } from "./SceneManager";

const GEOM_ENTITIES = /^(sc|face\.|wing\.|antenna|radio|vat)$|^(face|wing)\./;
const ACCENT = new THREE.Color(0xffb347);

/** Overlay definitions: value (display units) for a surface key, or null (grey). */
export const OVERLAYS: Record<string, { label: string; unit: string; map: MapName; value: (s: string) => number | null; range?: [number, number] }> = {
  temp: {
    label: "Temperature", unit: "°C", map: "turbo",
    value: (s) => {
      const node = s.replace(/_(outer|inner)$/, "");
      const id = `thermal.t.${node}`;
      return store.channels.has(id) ? tm1(id) - 273.15 : null;
    },
  },
  power: {
    label: "Solar power available", unit: "mW", map: "viridis",
    value: (s) => (store.channels.has(`eps.panel_${s}.p_avail`) ? tm1(`eps.panel_${s}.p_avail`) * 1000
      : store.channels.has(`eps.panel_${s}.p_out`) ? tm1(`eps.panel_${s}.p_out`) * 1000 : null),
  },
  illum: {
    label: "Illumination (cos × lit)", unit: "", map: "viridis", range: [0, 1],
    value: (s) => (store.channels.has(`illum.${s}`) ? tm1(`illum.${s}`) : null),
  },
  heat: {
    label: "Absorbed heat", unit: "mW", map: "turbo",
    value: (s) => (store.channels.has(`eps.panel_${s}.q_abs`) ? tm1(`eps.panel_${s}.q_abs`) * 1000 : null),
  },
};

/** Current overlay range, read by the HUD legend. */
export const overlayInfo = { min: 0, max: 1, label: "", unit: "", map: "turbo" as MapName };

export class SatelliteView implements ViewController {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(38, 1, 1, 2e6);
  controls: OrbitControls;
  private model: SatModel | null = null;
  private objModel = false;
  private geomRev = -1;
  private sunLight = new THREE.DirectionalLight(0xfff1dc, 2.6);
  private earthLight = new THREE.DirectionalLight(0x6fa8d8, 0.45);
  private arrows: Record<string, { arrow: THREE.ArrowHelper; label: THREE.Sprite }> = {};
  /** everything body-fixed; phase 6: rotated into the orbit frame in the stable camera mode */
  private root = new THREE.Group();
  private frontState = "";
  private lastPulses = -1;
  private flash = 0;
  private ambient = new THREE.AmbientLight(0x8899aa, 1.15);
  private hemi = new THREE.HemisphereLight(0x9fb4c8, 0x1a2228, 0.6);
  private manual = new THREE.Group();          // phase 7: clickable torquer arrows (manual mode)
  private manualMeshes: THREE.Mesh[] = [];
  private icons = new THREE.Group();           // phase 7: subsystem state icons
  private iconText: Record<string, string> = {};
  private gsMark = makeLabel("◉ GLIWICE", "#ffb347", 12);
  private tauArcs: ArcVector[] = [];
  private rateArcs: ArcVector[] = [];
  private link = new LinkBeam(5);
  private field = new THREE.Group();
  private fieldArrow: THREE.ArrowHelper;
  // phase 9: magnetorquer deadzone: cone around the field line (no torque about axes inside it)
  private dzCone = new THREE.Group();
  private dzMat = new THREE.MeshBasicMaterial({ color: 0xff5a5a, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false, depthTest: false });
  private needAxis = new THREE.Group();
  private needMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthTest: false });
  private ray = new THREE.Raycaster();
  private lastSel = "";
  private lastHov: string | null = "";
  private sky: BodySky;
  private lastLook = { overlay: "", xray: false };
  private tOverlay = 0;
  private lastAbs = false;
  // phase 12: ghost of the estimated attitude (translucent copy) with its 3-sigma cone about +Z
  private ghost = new THREE.Group();
  private overlays: THREE.Object3D[] = [];
  private bodyLook = "";
  private cleanSaved: Map<THREE.Object3D, boolean> | null = null;
  private ghostSrc: SatModel | null = null;
  private ghostMat = new THREE.MeshBasicMaterial({ color: 0x5ad1e6, transparent: true, opacity: 0.16, depthWrite: false });
  private ghostLine = new THREE.LineBasicMaterial({ color: 0x5ad1e6, transparent: true, opacity: 0.55, depthWrite: false });
  private ghostCone: THREE.Mesh;
  // phase 14: thruster plume particles (body frame) and a lens flare (camera space)
  private plume: THREE.Points;
  private plumeP = new Float32Array(PLUME_N * 3);
  private plumeV = new Float32Array(PLUME_N * 3);
  private plumeAge = new Float32Array(PLUME_N).fill(99);
  private plumeNext = 0;
  private flare = new THREE.Group();
  // phase 25: presentation graphics: edges switch, shadows, environment reflections
  private lookKey = "";
  private lookModel: SatModel | null = null;
  private envRT: THREE.WebGLCubeRenderTarget | null = null;
  private envCam: THREE.CubeCamera | null = null;
  private envT = -1e9;

  constructor(dom: HTMLElement) {
    this.camera.position.set(190, 130, 230);
    this.controls = new OrbitControls(this.camera, dom);
    this.controls.enableDamping = true;
    this.controls.minDistance = 50;
    this.controls.maxDistance = 3000;
    this.scene.add(this.root);
    this.scene.background = new THREE.Color(0x020305);
    this.root.add(this.ambient, this.hemi);
    this.root.add(this.sunLight, this.earthLight);
    // Earth (pulled in to 100 m with the true angular size), Sun, stars
    this.sky = new BodySky(1e5, 6e5, 8e5, 0.12);
    this.root.add(this.sky.group);
    // body axes
    const axes: [string, number, THREE.Vector3][] = [
      ["+X", 0xff5f56, new THREE.Vector3(1, 0, 0)],
      ["+Y", 0x7bd88f, new THREE.Vector3(0, 1, 0)],
      ["+Z", 0x5a9bff, new THREE.Vector3(0, 0, 1)],
    ];
    for (const [name, col, dir] of axes) {
      const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), dir.clone().multiplyScalar(85)]);
      const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: col, depthTest: false, transparent: true, opacity: 0.85 }));
      l.renderOrder = 5;
      this.root.add(l);
      const lab = makeLabel(name, "#" + new THREE.Color(col).getHexString(), 11);
      lab.position.copy(dir.clone().multiplyScalar(90));
      this.root.add(lab);
    }
    // attitude vectors (body frame)
    for (const [key, col, name] of [["sun", 0xffc14d, "SUN"], ["nadir", 0x5ad1e6, "NADIR"], ["vel", 0x7bd88f, "VEL"]] as const) {
      const arrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), key === "vel" ? 260 : 140, col, 12, 6);
      // phase 7: always on top of the globe, clouds and haze (transparent, drawn last)
      arrow.traverse((o) => {
        const m = (o as THREE.Mesh).material as THREE.Material | undefined;
        if (m) { m.depthTest = false; m.depthWrite = false; m.transparent = true; }
        o.renderOrder = 20;
      });
      this.root.add(arrow);
      const label = makeLabel(name, "#" + new THREE.Color(col).getHexString(), 11);
      label.renderOrder = 22;
      this.root.add(label);
      this.arrows[key] = { arrow, label };
    }
    // curved vectors: magnetorquer torque (orange) and body rate (cyan) around each body axis
    for (let k = 0; k < 3; k++) {
      const n = "XYZ"[k];
      // phase 7: same radius and start point; torque drawn thicker and slightly further out along the axis
      this.tauArcs.push(new ArcVector(k, 30, 68, 0xff7a3d, `τ${n}`, 1.4));
      this.rateArcs.push(new ArcVector(k, 30, 62, 0x5ad1e6, `ω${n}`, 0.8));
      this.root.add(this.tauArcs[k].group, this.rateArcs[k].group);
    }
    this.root.add(this.link.group);
    this.buildManualArrows();
    this.root.add(this.manual, this.icons, this.gsMark);
    this.gsMark.renderOrder = 25;
    // local geomagnetic field: arrow through the centre + parallel lines
    this.fieldArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 260, 0x9dff6a, 14, 7);
    this.fieldArrow.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.Material | undefined;
      if (m) { m.depthTest = false; m.transparent = true; }
    });
    this.fieldArrow.renderOrder = 6;
    this.field.add(this.fieldArrow);
    const lineMat = new THREE.LineDashedMaterial({ color: 0x9dff6a, dashSize: 10, gapSize: 8, transparent: true, opacity: 0.45 });
    for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1], [0, 1.6], [0, -1.6], [1.6, 0], [-1.6, 0]]) {
      const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-400, a * 70, b * 70), new THREE.Vector3(400, a * 70, b * 70)]), lineMat);
      l.computeLineDistances();
      this.field.add(l);
    }
    const bl = makeLabel("B", "#9dff6a", 12);
    bl.position.set(270, 0, 0);
    this.field.add(bl);
    // deadzone double cone along the field (+x of this group); 45 deg geometry, scaled radially
    for (const sgn of [1, -1]) {
      const g = new THREE.ConeGeometry(200, 200, 40, 1, true);
      g.translate(0, -100, 0);                       // apex at the origin, opening along -y
      g.rotateZ(sgn > 0 ? Math.PI / 2 : -Math.PI / 2); // opening along +x / -x
      const m = new THREE.Mesh(g, this.dzMat);
      m.renderOrder = 4;
      this.dzCone.add(m);
    }
    const dzl = makeLabel("deadzone", "#ff8a8a", 10);
    dzl.position.set(210, 40, 0);
    this.dzCone.add(dzl);
    this.field.add(this.dzCone);
    // the rotation the controller needs (attitude error axis), drawn through the body
    const nl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-150, 0, 0), new THREE.Vector3(150, 0, 0)]), this.needMat);
    nl.renderOrder = 7;
    this.needAxis.add(nl);
    const nlab = makeLabel("rotation needed", "#ffffff", 10);
    nlab.position.set(160, 0, 0);
    this.needAxis.add(nlab);
    this.needAxis.visible = false;
    this.root.add(this.needAxis);
    this.field.visible = false;
    this.root.add(this.field);
    // phase 12: estimate ghost + error cone (unit cone, apex at the origin along +Z; scaled per frame)
    const cg = new THREE.ConeGeometry(1, 1, 40, 1, true);
    cg.translate(0, -0.5, 0);
    cg.rotateX(-Math.PI / 2);
    this.ghostCone = new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ color: 0x5ad1e6, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }));
    const zl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 120)]), this.ghostLine);
    const glab = makeLabel("EST +Z", "#5ad1e6", 10);
    glab.position.set(0, 0, 128);
    this.ghost.add(this.ghostCone, zl, glab);
    this.ghost.visible = false;
    this.root.add(this.ghost);
    // phase 25: everything added so far apart from the sky and the lights is an overlay (Settings cleanSat)
    // (the component icons are not: they have their own button)
    this.overlays = this.root.children.filter((c) => c !== this.sky.group && c !== this.icons && !(c as THREE.Light).isLight);
    // phase 14: thruster plume
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(this.plumeP, 3));
    pg.setAttribute("alpha", new THREE.BufferAttribute(new Float32Array(PLUME_N), 1));
    this.plume = new THREE.Points(pg, new THREE.ShaderMaterial({
      uniforms: { tex: { value: glowSpot() } },
      vertexShader: "attribute float alpha; varying float vA; void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = 5000.0 * (0.4 + alpha) / -mv.z; gl_Position = projectionMatrix * mv; }",
      fragmentShader: "uniform sampler2D tex; varying float vA; void main(){ vec4 t = texture2D(tex, gl_PointCoord); if (vA <= 0.0) discard; gl_FragColor = vec4(mix(vec3(0.30, 0.95, 0.75), vec3(0.88, 1.0, 0.96), vA) * t.a * vA, t.a * vA); }",   // phase 16: zinc arc (blue-green-white)
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.plume.frustumCulled = false;
    this.root.add(this.plume);
    // phase 14: lens flare elements, placed in camera space each frame
    const fl: [number, number, number][] = [[0x9fd0ff, 0.9, 0.5], [0xffc890, 0.55, 0.35], [0x88ffcc, 0.35, 0.25], [0xc79bff, 0.6, 0.3], [0xffe0a0, 1.1, 0.18], [0x7fb8ff, 0.45, 0.28]];
    for (const [col, size, op] of fl) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flareTex(), color: col, transparent: true, opacity: op, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
      sp.userData.size = size;
      sp.userData.op = op;
      sp.renderOrder = 50;
      this.flare.add(sp);
    }
    this.camera.add(this.flare);
    this.scene.add(this.camera);
    // phase 25: sun shadows on the model (body frame, mm); the shadow box covers the deployed wings
    const sc = this.sunLight.shadow.camera;
    sc.left = -260; sc.right = 260; sc.top = 260; sc.bottom = -260; sc.near = 50; sc.far = 1100;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.6;
    // optional OBJ model
    fetch("/api/model")
      .then((r) => r.json())
      .then(async (m: { files: string[]; map: Record<string, unknown> }) => {
        const obj = await loadObjModel(m.files, m.map);
        if (obj) {
          if (this.model) this.root.remove(this.model.group);
          this.model = obj;
          this.objModel = true;
          this.root.add(obj.group);
          this.lastSel = "";
          this.lastLook.overlay = "?";
        }
      })
      .catch(() => {});
  }

  setActive(on: boolean) {
    this.controls.enabled = on;
  }

  /** phase 25: edges, shadow casting and reflections follow Settings (applied when they or the model change). */
  private applyGraphics() {
    const S = store.settings;
    this.sunLight.castShadow = S.shadows;
    const key = `${S.edges}|${S.shadows}`;
    if (!this.model || (key === this.lookKey && this.model === this.lookModel)) return;
    this.lookKey = key;
    this.lookModel = this.model;
    this.model.group.traverse((o) => {
      if (o.userData.isEdge) o.visible = S.edges;
      else if ((o as THREE.Mesh).isMesh) { o.castShadow = S.shadows; o.receiveShadow = S.shadows; }
    });
  }

  /** phase 25: reflections: a cube map of the surroundings (Earth, Sun, stars; satellite and overlays hidden), refreshed ~1 s. */
  beforeRender(renderer: THREE.WebGLRenderer) {
    // phase 25: HIDE OVERLAYS: only the satellite (the per-frame code may switch some back on: hide again here)
    if (store.settings.cleanSat) {
      if (!this.cleanSaved) this.cleanSaved = new Map(this.overlays.map((o) => [o, o.visible]));
      for (const o of this.overlays) o.visible = false;
    } else if (this.cleanSaved) {
      for (const [o, v] of this.cleanSaved) o.visible = v;
      this.cleanSaved = null;
    }
    // phase 25: tiled Earth (before the reflection capture, which draws the Earth too)
    this.sky.earth.updateTiles(this.camera, renderer.getDrawingBufferSize(new THREE.Vector2()).y, liveTileCap());
    if (!store.settings.reflections) {
      if (this.scene.environment) this.scene.environment = null;
      return;
    }
    const now = performance.now();
    if (now - this.envT < 1000 && this.scene.environment) return;
    this.envT = now;
    if (!this.envRT) {
      this.envRT = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
      this.envCam = new THREE.CubeCamera(1000, 2e6, this.envRT);
    }
    const hidden: THREE.Object3D[] = [];
    for (const c of this.root.children) if (c !== this.sky.group && !(c as THREE.Light).isLight && c.visible) { c.visible = false; hidden.push(c); }
    const fl = this.flare.visible;
    this.flare.visible = false;
    const bg = this.scene.background;
    this.sky.hideStarsFor(() => this.envCam!.update(renderer, this.scene));   // phase 25: no star dots in reflections
    this.scene.background = bg;
    for (const c of hidden) c.visible = true;
    this.flare.visible = fl;
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.8;
  }

  resize(w: number, h: number) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private rebuildIfNeeded() {
    if (this.objModel || !store.params.size) return;
    loadFrontTexture();
    if (frontTex.state !== this.frontState) { this.frontState = frontTex.state; this.geomRev = -1; }
    let rev = 0;
    for (const p of store.params.values()) if (GEOM_ENTITIES.test(p.entity)) rev = Math.max(rev, p.rev);
    // phase 26: the body colour and cell gloss are baked into the model's textures: rebuild when they change
    const look = `${store.settings.bodyColor}|${store.settings.cellGloss}`;
    if (look !== this.bodyLook) { this.bodyLook = look; this.geomRev = -1; }
    if (rev === this.geomRev && this.model) return;
    this.geomRev = rev;
    if (this.model) this.root.remove(this.model.group);
    this.model = buildPrimitives(store.params);
    for (const m of this.model.pickables) {
      const mat = m.material as THREE.MeshStandardMaterial;
      m.userData.baseMap = mat.map;
      m.userData.baseColor = mat.color.clone();
    }
    this.root.add(this.model.group);
    this.lastSel = "";
    this.lastLook.overlay = "?";
  }

  private applyLook(now: number) {
    if (!this.model) return;
    const ov = store.overlay, xray = store.xray || ov !== "none";
    const changed = ov !== this.lastLook.overlay || xray !== this.lastLook.xray || (ov === "temp" && store.tempAbsolute !== this.lastAbs);
    this.lastAbs = store.tempAbsolute;
    if (changed) {
      this.lastLook = { overlay: ov, xray };
      for (const m of this.model.pickables) {
        const mat = m.material as THREE.MeshStandardMaterial;
        if (m.userData.internal) m.visible = xray;
        const sh = !!m.userData.shell;
        mat.transparent = xray && sh;
        mat.opacity = xray && sh ? (ov !== "none" ? 0.55 : 0.18) : 1;
        mat.depthWrite = !(xray && sh);
        if (ov === "none") {
          mat.map = (m.userData.baseMap as THREE.Texture) ?? null;
          mat.color.copy(m.userData.baseColor as THREE.Color);
        }
        mat.needsUpdate = true;
      }
      for (const e of this.model.extras) {
        e.visible = !(xray && (e.userData.core || false)) ;
        const mt = (e as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
        if (mt && e.userData.shell) { mt.transparent = xray; mt.opacity = xray ? 0.18 : 1; mt.depthWrite = !xray; }
      }
      this.tOverlay = 0;
    }
    if (ov === "none" || now - this.tOverlay < 250) return;
    this.tOverlay = now;
    const def = OVERLAYS[ov];
    const abs = ov === "temp" && store.tempAbsolute;
    const val = (s: string): number | null => {
      const v = def.value(s);
      if (!abs || v === null) return v;
      const L = nodeLimitsC(s.replace(/_(outer|inner)$/, ""));
      return L ? (v - L.min) / (L.max - L.min) : null; // 0 = at min limit, 1 = at max limit
    };
    const vals: [THREE.Mesh, number | null][] = this.model.pickables.map((m) => [m, m.userData.surface ? val(m.userData.surface as string) : null]);
    let lo = Infinity, hi = -Infinity;
    for (const [, v] of vals) if (v !== null && isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    if (abs) [lo, hi] = [0, 1];
    else if (def.range) [lo, hi] = def.range;
    else if (!isFinite(lo)) [lo, hi] = [0, 1];
    else {
      // round outward, keep a minimum span so small variations do not flash the colours
      const span = Math.max(hi - lo, ov === "temp" ? 10 : 50);
      const step = span > 200 ? 50 : span > 50 ? 10 : 5;
      lo = Math.floor(lo / step) * step;
      hi = Math.max(lo + step, Math.ceil((lo + span) / step) * step, Math.ceil(hi / step) * step);
      if (ov === "power" || ov === "heat") lo = Math.min(0, lo);
    }
    Object.assign(overlayInfo, abs ? { min: 0, max: 1, label: "Temperature within operating limits", unit: "0 = min, 1 = max", map: def.map }
      : { min: lo, max: hi, label: def.label, unit: def.unit, map: def.map });
    for (const [m, v] of vals) {
      const mat = m.material as THREE.MeshStandardMaterial;
      mat.map = null;
      if (v === null || !isFinite(v)) mat.color.setRGB(0.25, 0.27, 0.3);
      else {
        const [r, g, b] = cmap(def.map, (v - lo) / (hi - lo || 1));
        mat.color.setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
      }
      mat.needsUpdate = true;
    }
  }

  update(dtWall = 0) {
    this.rebuildIfNeeded();
    this.sky.update();
    this.sky.fadeStarsFor(this.camera);
    this.sunOcclusion();
    const vec = (id: string) => {
      const v = tm(id);
      return v ? new THREE.Vector3(v[0], v[1], v[2]) : null;
    };
    const P = pose();
    const frac = tm1("env.sun_fraction");
    for (const [key, ch] of [["sun", "att.sun_b"], ["nadir", "att.nadir_b"], ["vel", "att.vel_b"]] as const) {
      const v = P.ok ? (key === "sun" ? P.sunB : key === "nadir" ? P.nadirB : P.velB).clone() : vec(ch);
      if (!v || v.lengthSq() < 0.5) continue;
      const a = this.arrows[key];
      a.arrow.setDirection(v.clone().normalize());
      a.label.position.copy(v.clone().normalize().multiplyScalar(key === "vel" ? 270 : 150));
      if (key === "sun") {
        this.sunLight.position.copy(v.clone().multiplyScalar(500));
        this.sunLight.intensity = 2.6 * store.settings.sunshine * (isFinite(frac) ? frac : 1);
        // phase 16: penumbra: the remaining sunlight grazes the atmosphere and turns orange
        const f = isFinite(frac) ? frac : 1;
        if (f > 0 && f < 1) this.sunLight.color.setRGB(1.0, 0.45 + 0.5 * f, 0.2 + 0.66 * f);
        else sunsetColor(this.sky.sunsetK, this.sunLight.color);   // phase 25: orange at sunrise / sunset
      }
      if (key === "nadir") this.earthLight.position.copy(v.clone().multiplyScalar(500));
    }
    // phase 7: ambient brightness and Earthshine (Earth-reflected light, scaled by the lit part of the
    // Earth seen from the satellite: (1 - cos(sun, nadir)) / 2)
    const S = store.settings;
    this.ambient.intensity = 1.15 * S.ambient;
    this.hemi.intensity = 0.6 * S.ambient;
    const ph = P.ok ? (1 - P.sunB.dot(P.nadirB)) / 2 : 0.5;
    this.earthLight.intensity = 0.9 * S.earthshine * ph;
    this.updateManual();
    this.updateIcons();
    // curved vectors: torque as a fraction of the maximum magnetorquer torque (m_max |B|), rate vs Settings full scale
    const tau = tm("att.tau_mtq"), w = tm("att.w_b"), bb = tm("att.b_b");
    const mmax = (store.params.get("adcs.mtq_dipole")?.value as number) || 0.05;
    const tmax = mmax * (bb ? Math.hypot(bb[0], bb[1], bb[2]) : 0);
    const wfull = (store.settings.rateFull * Math.PI) / 180;
    for (let k = 0; k < 3; k++) {
      this.tauArcs[k].set(tau && tmax > 0 ? (2 * tau[k]) / tmax : 0, dtWall);   // half circle = half the max torque
      this.rateArcs[k].set(w ? w[k] / wfull : 0, dtWall);
    }
    // radio link toward Gliwice
    const g = gsRelBody(P);
    if (g) {
      const end = g.normalize().multiplyScalar(5000);   // phase 8: much longer, ground station marked at the end
      this.link.update(new THREE.Vector3(), end, dtWall);
      this.gsMark.position.copy(end);
      this.gsMark.visible = this.link.group.visible;
    } else this.gsMark.visible = false;
    if (!g) this.link.group.visible = false;
    // local field direction
    this.field.visible = store.fieldLines;
    const b = vec("att.b_b");
    if (store.fieldLines && b && b.lengthSq() > 0) {
      this.field.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), b.normalize());
    }
    // deadzone cone + needed rotation axis (phase 9)
    const cone = (store.params.get("adcs.deadzone_cone")?.value as number) ?? (20 * Math.PI) / 180;
    const tn = Math.tan(Math.min(cone, 1.4));
    for (const c of this.dzCone.children) if ((c as THREE.Mesh).isMesh) c.scale.set(1, tn, tn);
    const ea = vec("adcs.att_err_axis"), re = vec("adcs.rate_err");
    const need = ea && ea.lengthSq() > 1e-8 ? ea : re && re.lengthSq() > 1e-10 ? re : null;
    const inDz = tm1("adcs.in_deadzone") > 0.5;
    this.dzMat.opacity = inDz ? 0.22 : 0.09;
    this.needAxis.visible = false;   // phase 10: disabled on request (code kept)
    if (need && this.needAxis.visible) {
      this.needAxis.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), need.normalize());
      this.needMat.color.set(inDz ? 0xff5a5a : 0xffffff);
    }
    this.updateGhost();
    this.applyLook(performance.now());
    this.applyGraphics();
    this.effects(dtWall);
    // phase 6: stable camera: rotate the body-fixed scene into the orbit frame
    // (x = along-track, y = zenith, z = x cross y), so the satellite turns in front of a fixed camera
    if (store.settings.satStable && P.ok) {
      const up = P.nadirB.clone().negate();
      const fwd = P.velB.clone().addScaledVector(up, -P.velB.dot(up)).normalize();
      const side = fwd.clone().cross(up);
      const m = new THREE.Matrix4().makeBasis(fwd, up, side); // columns = view axes in body coords
      this.root.quaternion.setFromRotationMatrix(m).invert();
    } else this.root.quaternion.identity();
    // selection / hover highlight
    const selKey = store.selHighlight ? store.selected : "";
    if (this.model && (selKey !== this.lastSel || store.hovered !== this.lastHov)) {
      this.lastSel = selKey;
      this.lastHov = store.hovered;
      for (const m of this.model.pickables) {
        const ent = m.userData.entity as string;
        const mat = m.material as THREE.MeshStandardMaterial;
        const sel = store.selHighlight && ent === store.selected, hov = ent === store.hovered;
        mat.emissive = sel ? ACCENT : hov ? new THREE.Color(0x5ad1e6) : new THREE.Color(0);
        mat.emissiveIntensity = sel ? 0.35 : hov ? 0.18 : 0;
        for (const c of m.children) {
          if (c.userData.isEdge) ((c as THREE.LineSegments).material as THREE.LineBasicMaterial).color.set(sel ? 0xffb347 : hov ? 0x5ad1e6 : 0x3a4a54);
        }
      }
    }
    this.controls.update();
  }

  /** phase 12: the estimated attitude drawn in the true body frame (q_true^-1 q_est), 3-sigma cone on +Z. */
  private updateGhost() {
    const qe = tm("adcs.q_est"), qt = tm("att.q_bi");
    const on = store.settings.ghost && !!qe && !!qt && qe.every(isFinite) && Math.abs(qe[0]) + Math.abs(qe[1]) + Math.abs(qe[2]) + Math.abs(qe[3]) > 0.5;
    this.ghost.visible = on;
    if (!on || !this.model) return;
    if (this.ghostSrc !== this.model) {
      for (const c of [...this.ghost.children]) if (c.userData.ghostBody) this.ghost.remove(c);
      const body = this.model.group.clone(true);
      body.userData.ghostBody = true;
      body.traverse((o) => {
        if ((o as THREE.Sprite).isSprite) o.visible = false;
        else if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).material = this.ghostMat;
        else if ((o as THREE.Line).isLine) (o as THREE.Line).material = this.ghostLine;
        o.raycast = () => {};
      });
      this.ghost.add(body);
      this.ghostSrc = this.model;
    }
    const a = new THREE.Quaternion(qt[1], qt[2], qt[3], qt[0]).invert();
    this.ghost.quaternion.copy(a.multiply(new THREE.Quaternion(qe[1], qe[2], qe[3], qe[0])).normalize());
    const sig = tm1("adcs.est_sigma");
    const ang = Math.min(Math.max(3 * (isFinite(sig) ? sig : 0), 0.2 * Math.PI / 180), 1.2);
    const L = 110, r = L * Math.tan(ang);
    this.ghostCone.scale.set(r, r, L);
  }

  /** phase 14: plume from the thruster face (body -Z). Phase 16: a small burst only on each actual pulse
   *  (nothing between pulses while the capacitor charges). */
  private updatePlume(dt: number, pulse: boolean) {
    if (!this.model) return;
    const vat = this.model.pickables.find((m) => m.userData.entity === "vat");
    const hgt = (vat?.geometry as THREE.CylinderGeometry | undefined)?.parameters?.height ?? 8;
    const z0 = vat ? vat.position.z - hgt / 2 : -30;          // body frame (the model group is not rotated)
    const spawn = (n: number) => {
      for (let k = 0; k < n; k++) {
        const i = this.plumeNext;
        this.plumeNext = (this.plumeNext + 1) % PLUME_N;
        const a = Math.random() * 2 * Math.PI, sp = Math.tan((Math.random() * 22 * Math.PI) / 180);
        const v = 180 + Math.random() * 220;
        this.plumeP.set([Math.cos(a) * 2, Math.sin(a) * 2, z0], i * 3);
        this.plumeV.set([Math.cos(a) * sp * v, Math.sin(a) * sp * v, -v], i * 3);
        this.plumeAge[i] = 0;
      }
    };
    if (pulse) spawn(12);
    const al = this.plume.geometry.getAttribute("alpha") as THREE.BufferAttribute;
    const LIFE = 0.7;
    for (let i = 0; i < PLUME_N; i++) {
      const age = (this.plumeAge[i] += dt);
      if (age > LIFE) { al.setX(i, 0); continue; }
      this.plumeP[i * 3] += this.plumeV[i * 3] * dt;
      this.plumeP[i * 3 + 1] += this.plumeV[i * 3 + 1] * dt;
      this.plumeP[i * 3 + 2] += this.plumeV[i * 3 + 2] * dt;
      al.setX(i, 1 - age / LIFE);
    }
    al.needsUpdate = true;
    (this.plume.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
  }

  /** phase 25: is the satellite in front of the Sun's disc (seen from the camera)? Ray test every few
   *  frames, faded, so the Sun's glow and the lens flare go out behind the model. */
  private occT = 0;
  private occHit = 0;
  private occRay = new THREE.Raycaster();
  private sunOcclusion() {
    if (this.model && ++this.occT % 3 === 0) {
      const sunW = this.sky.sun.getWorldPosition(new THREE.Vector3());
      const cam = this.camera.getWorldPosition(new THREE.Vector3());
      const p = sunW.clone().project(this.camera);
      this.occHit = 0;
      if (p.z < 1 && Math.abs(p.x) < 1.4 && Math.abs(p.y) < 1.4) {
        this.occRay.set(cam, sunW.sub(cam).normalize());
        this.occRay.far = 1e4;
        this.occRay.camera = this.camera;   // phase 26 fix: sprites in the model (heater mark) need it for the ray test
        const hits = this.occRay.intersectObject(this.model.group, true).filter((h) => (h.object as THREE.Mesh).isMesh && h.object.visible && !h.object.userData.isEdge);
        this.occHit = hits.length ? 1 : 0;
      }
    }
    this.sky.sunBlocked += (this.occHit - this.sky.sunBlocked) * 0.35;
  }

  /** phase 14: lens flare when the Sun is in or near the field of view (not in eclipse). */
  private updateFlare() {
    const sunW = this.sunLight.getWorldPosition(new THREE.Vector3()).normalize();
    const p = sunW.clone().multiplyScalar(1e5).add(this.camera.position).project(this.camera);
    const frac = tm1("env.sun_fraction");
    const ahead = sunW.dot(this.camera.getWorldDirection(new THREE.Vector3())) > 0;
    const off = Math.hypot(p.x, p.y);
    const k = (ahead && isFinite(frac) && frac > 0.05 ? frac * Math.max(0, 1 - Math.max(0, off - 0.9) / 0.6) : 0) * (1 - this.sky.sunBlocked)   // phase 25: not behind the satellite
      * (store.settings.flareStrength ?? 1);                                                                      // phase 26: Lens flare
    this.flare.visible = k > 0.01;
    if (!this.flare.visible) return;
    const d = 10, th = Math.tan((this.camera.fov * Math.PI) / 360);
    const ts = [1, 0.55, 0.25, -0.2, -0.55, -0.95];
    this.flare.children.forEach((c, i) => {
      const t = ts[i];
      const sp = c as THREE.Sprite;
      sp.position.set(p.x * t * d * th * this.camera.aspect, p.y * t * d * th, -d);
      const sz = (sp.userData.size as number) * d * th * 0.25;
      sp.scale.set(sz, sz, 1);
      (sp.material as THREE.SpriteMaterial).opacity = Math.min(1, (sp.userData.op as number) * k);
    });
  }

  /** phase 6: thruster pulse flash, lens flash while capturing, OBC LED while compressing, heater mark */
  private effects(dtWall: number) {
    const fx = this.model?.fx;
    if (!fx) return;
    const pulses = tm1("ops.vat_pulses");
    const newPulse = isFinite(pulses) && this.lastPulses >= 0 && pulses > this.lastPulses;
    if (newPulse) this.flash = 1;
    this.lastPulses = isFinite(pulses) ? pulses : -1;
    this.flash = Math.max(0, this.flash - dtWall * 6);
    // phase 16: the shining cathode ring flashes with each pulse (zinc colour), plus a few sparks
    (fx.vatFlash.material as THREE.MeshBasicMaterial).opacity = store.settings.plume ? 0.95 * this.flash : 0;
    this.plume.visible = store.settings.plume;                         // phase 15: settings
    this.updatePlume(dtWall, newPulse && store.settings.plume);
    if (store.settings.lensFlare) this.updateFlare(); else this.flare.visible = false;
    const cap = tm1("ops.capturing") > 0.5;
    fx.lens.emissive.setHex(0xffffff);
    fx.lens.emissiveIntensity = cap ? 0.6 + 0.6 * Math.abs(Math.sin(performance.now() / 70)) : 0;
    fx.heater.visible = store.settings.viewIcons && tm1("thermal.heater_on") > 0.5;   // phase 25: part of COMPONENT ICONS
  }

  /** phase 8: per body axis two small curved arrows (one per direction), axis colours, sized by
   *  the torque authority about that axis (adcs.auth); click = rotate about that axis. */
  private buildManualArrows() {
    const COL = [0xff5f56, 0x7bd88f, 0x5a9bff];
    for (let k = 0; k < 3; k++) {
      const ax = new THREE.Vector3().setComponent(k, 1);
      const u = new THREE.Vector3().setComponent((k + 1) % 3, 1);
      const v = ax.clone().cross(u);
      const holder = new THREE.Group();
      holder.position.copy(ax.clone().multiplyScalar(52));     // just outside the body, on the axis
      holder.userData.axis = k;
      for (const dir of [1, -1]) {
        const R = 14, a0 = dir > 0 ? 0.3 : Math.PI + 0.3;
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 16; i++) {
          const a = a0 + 1.6 * (i / 16);
          pts.push(u.clone().multiplyScalar(R * Math.cos(a)).addScaledVector(v, R * Math.sin(a)));
        }
        if (dir < 0) pts.reverse();
        const curve = new THREE.CatmullRomCurve3(pts);
        const mat = new THREE.MeshBasicMaterial({ color: COL[k], transparent: true, opacity: 0.45, depthTest: false });
        const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 1.1, 6, false), mat);
        const head = new THREE.Mesh(new THREE.ConeGeometry(2.6, 6, 10), mat);
        const end = dir > 0 ? 1 : 0, t = curve.getTangent(end).normalize().multiplyScalar(dir > 0 ? 1 : -1);
        head.position.copy(curve.getPoint(end));
        head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), t);
        // fat invisible hit area so the small arrow is easy to click
        const hit = new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 4, 6, false), new THREE.MeshBasicMaterial({ visible: false }));
        const id = `mtq:${"xyz"[k]}:${dir > 0 ? "positive" : "negative"}`;
        for (const m of [tube, head, hit]) { m.userData.mtq = id; m.renderOrder = 23; this.manualMeshes.push(m); }
        holder.add(tube, head, hit);
      }
      this.manual.add(holder);
    }
    this.manual.visible = false;
  }

  private updateManual() {
    const on = store.params.get("adcs.mode")?.value === "manual";
    this.manual.visible = on;
    if (!on) return;
    const auth = tm("adcs.auth");
    for (const h of this.manual.children) {
      const k = h.userData.axis as number;
      const au = auth && isFinite(auth[k]) ? Math.max(0, Math.min(1, auth[k])) : 1;
      h.scale.setScalar(0.45 + 0.75 * au);   // small when there is little authority about this axis
    }
    for (const m of this.manualMeshes) {
      if (!(m.material as THREE.MeshBasicMaterial).visible) continue;
      const [, a, d] = String(m.userData.mtq).split(":");
      const active = axisCmd("xyz".indexOf(a)) === (d === "positive" ? 1 : -1);
      const hov = store.hovered === m.userData.mtq;
      (m.material as THREE.MeshBasicMaterial).opacity = active ? 1 : hov ? 0.8 : 0.4;
    }
  }

  /** phase 8: small pictogram icons sitting on the subsystems (no text; details in the hover box). */
  private updateIcons() {
    this.icons.visible = store.settings.viewIcons;   // phase 20: own toggle in the view options
    if (!this.icons.visible) return;
    const POS: Record<string, [number, number, number]> = {
      camera: [0, LENS_Y, 36], obc: [18, -9, 6], radio: [0, 8, 30], vat: [0, 0, -36], adcs: [-18, -1, 6], battery: [0, 18, -4],
    };
    for (const s of subsystemStates()) {
      const col = s.alarm === 2 ? "#ff6b6b" : s.alarm === 1 ? "#ffb347" : s.active ? "#7bd88f" : "#8fa0a8";
      const frac = s.id === "vat" ? s.charge ?? -1 : -1;
      const key = `${s.glyph}|${col}|${s.alarm}|${frac >= 0 ? Math.round(frac * 8) : -1}`;
      let sp = this.icons.getObjectByName(s.id) as THREE.Sprite | undefined;
      if (this.iconText[s.id] !== key) {
        this.iconText[s.id] = key;
        if (sp) { this.icons.remove(sp); sp.material.map?.dispose(); }
        sp = iconSprite(s.glyph, col, s.alarm > 0, frac);
        sp.name = s.id;
        sp.userData.entity = s.id;
        sp.position.set(...(POS[s.id] ?? [0, 0, 0]));
        this.icons.add(sp);
      }
    }
  }

  pick(ndc: THREE.Vector2): string | null {
    if (!this.model) return null;
    this.ray.setFromCamera(ndc, this.camera);
    if (this.manual.visible) {
      const mh = this.ray.intersectObjects(this.manualMeshes, false)[0];
      if (mh) return mh.object.userData.mtq as string;
    }
    if (this.icons.visible) {   // phase 8: the state icons are hoverable / clickable too
      const ih = this.ray.intersectObjects(this.icons.children, false)[0];
      if (ih) return ih.object.userData.entity as string;
    }
    const vis = this.model.pickables.filter((m) => m.visible && m.parent?.visible !== false);
    // in x-ray mode prefer internal blocks under the pointer
    const hits = this.ray.intersectObjects(vis, false);
    const xr = store.xray || store.overlay !== "none";
    const hit = (xr && hits.find((h) => h.object.userData.internal)) || hits[0];
    return (hit?.object.userData.entity as string) ?? null;
  }
}

const PLUME_N = 400;

/** phase 14: soft round particle. */
function glowSpot(): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 64;
  const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.35, "rgba(255,255,255,0.45)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(cv);
}

/** phase 14: flare ghost: a soft disc with a brighter rim. */
function flareTex(): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,0.25)");
  gr.addColorStop(0.75, "rgba(255,255,255,0.35)");
  gr.addColorStop(0.9, "rgba(255,255,255,0.6)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(cv);
}
