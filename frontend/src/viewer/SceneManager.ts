// Owns the WebGL renderer, the render loop and pointer picking. Each view
// (orbit, satellite, ...) is a ViewController with its own scene + camera.
import * as THREE from "three";
import { OrbitView } from "./OrbitView";
import { SatelliteView } from "./SatelliteView";
import { CameraView } from "./CameraView";
import { setAnisotropy, setMaxTextureSize } from "./earth";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { store } from "../lib/store";

export interface ViewController {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** called every frame while active */
  update(dtWall: number): void;
  resize(w: number, h: number): void;
  /** ndc in [-1,1]; return entity id under the pointer or null */
  pick?(ndc: THREE.Vector2): string | null;
  setActive(on: boolean): void;
  /** phase 26F: render exposure multiplier (Camera view: manual exposure preview); default 1 */
  exposure?: number;
  /** phase 25: called before each render with the renderer (e.g. environment-map capture) */
  beforeRender?(renderer: THREE.WebGLRenderer): void;
}

/** phase 25: Settings > 4K still. Set by the live SceneManager. */
export const still: { capture: (() => Promise<void>) | null } = { capture: null };

/** phase 7: the WebGL canvas, for grabbing the camera view as a JPEG. */
export const grabCanvas: { el: HTMLCanvasElement | null } = { el: null };
export function grabFrame(maxW = 640): string | null {
  const c = grabCanvas.el;
  if (!c || !c.width) return null;
  const k = Math.min(1, maxW / c.width);
  const t = document.createElement("canvas");
  t.width = Math.round(c.width * k); t.height = Math.round(c.height * k);
  t.getContext("2d")!.drawImage(c, 0, 0, t.width, t.height);
  return t.toDataURL("image/jpeg", 0.82).split(",")[1];
}

export type ViewName = "orbit" | "satellite" | "ground" | "camera";

export class SceneManager {
  readonly renderer: THREE.WebGLRenderer;
  readonly views: Partial<Record<ViewName, ViewController>> = {};
  private active: ViewName = "orbit";
  private raf = 0;
  private last = performance.now();
  private ro: ResizeObserver;
  private down: { x: number; y: number } | null = null;
  onPick: (id: string) => void = () => {};
  onHover: (id: string | null) => void = () => {};
  onEmpty: () => void = () => {};
  // phase 25: post-processing (bloom) and the graphics settings last applied
  private composer: EffectComposer;
  private renderPass: RenderPass;
  private bloom: UnrealBloomPass;
  private gfx = "";

  constructor(private host: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); // phase 7: frame grabs
    grabCanvas.el = this.renderer.domElement;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    host.appendChild(this.renderer.domElement);
    setMaxTextureSize(this.renderer.capabilities.maxTextureSize);
    const el = this.renderer.domElement;
    this.views.orbit = new OrbitView(el);
    this.views.satellite = new SatelliteView(el);
    this.views.camera = new CameraView();
    // phase 25: HDR composer (multisampled) for bloom; the OutputPass applies tone mapping and sRGB
    const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, rt);
    this.renderPass = new RenderPass(this.views.orbit.scene, this.views.orbit.camera);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.45, 0.9);
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.renderer.shadowMap.type = THREE.PCFShadowMap;   // r187: PCFSoft was removed
    still.capture = () => this.capture4K();
    this.setView("orbit");
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
    this.resize();
    el.addEventListener("pointerdown", (e) => (this.down = { x: e.clientX, y: e.clientY }));
    el.addEventListener("pointerup", (e) => {
      if (this.down && Math.hypot(e.clientX - this.down.x, e.clientY - this.down.y) < 4) {
        const id = this.pickAt(e);
        if (id) this.onPick(id);
        else this.onEmpty();
      }
      this.down = null;
    });
    el.addEventListener("pointermove", (e) => {
      if (e.buttons) return;
      this.onHover(this.pickAt(e));
    });
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      const now = performance.now();
      const dt = (now - this.last) / 1000;
      this.last = now;
      const v = this.views[this.active];
      if (!v) {
        this.renderer.setClearColor(0x07090b);
        this.renderer.clear();
        return;
      }
      if (store.cinematic) return;           // phase 25: the cinematic has the GPU
      this.applyGraphics();
      v.update(dt);
      this.draw(v);
    };
    loop();
  }

  private draw(v: ViewController) {
    v.beforeRender?.(this.renderer);
    this.renderer.toneMappingExposure = 1.05 * (v.exposure ?? 1);   // phase 26F
    if (store.settings.bloom) {
      this.renderPass.scene = v.scene;
      this.renderPass.camera = v.camera;
      this.bloom.strength = store.settings.bloomStrength;
      this.composer.render();
    } else this.renderer.render(v.scene, v.camera);
  }

  /** phase 25: shadows and anisotropy (materials recompile when the shadow switch changes). */
  private applyGraphics() {
    const S = store.settings;
    const key = `${S.shadows}|${S.anisoMax}`;
    if (key === this.gfx) return;
    const shadowsChanged = this.gfx.split("|")[0] !== String(S.shadows);
    this.gfx = key;
    this.renderer.shadowMap.enabled = S.shadows;
    const an = S.anisoMax ? this.renderer.capabilities.getMaxAnisotropy() : 8;
    setAnisotropy(an);
    for (const v of Object.values(this.views)) {
      v?.scene.traverse((o) => {
        const ms = (o as THREE.Mesh).material;
        if (!ms) return;
        for (const m of Array.isArray(ms) ? ms : [ms]) {
          const t = (m as THREE.MeshStandardMaterial).map;
          if (t && t.anisotropy !== an) { t.anisotropy = an; t.needsUpdate = true; }
          if (shadowsChanged) m.needsUpdate = true;
        }
      });
    }
  }

  /** phase 25: 3840x2160 PNG of the active view, no UI: same centre and vertical framing, wider sides. */
  async capture4K(W = 3840, H = 2160) {
    const v = this.views[this.active];
    if (!v) return;
    const cam = v.camera, aspect = cam.aspect, fov = cam.fov, pr = this.renderer.getPixelRatio();
    // the Camera view keeps its horizontal field in resize(): keep its current vertical field here
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(W, H, false);
    this.composer.setPixelRatio(1);
    this.composer.setSize(W, H);
    cam.aspect = W / H;
    cam.fov = fov;
    cam.updateProjectionMatrix();
    let url: string | null = null;
    try {
      this.draw(v);
      const c = document.createElement("canvas");
      c.width = W; c.height = H;
      c.getContext("2d")!.drawImage(this.renderer.domElement, 0, 0);
      const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/png"));
      if (blob) url = URL.createObjectURL(blob);
    } finally {
      cam.aspect = aspect;
      cam.updateProjectionMatrix();
      this.renderer.setPixelRatio(pr);
      this.resize();
    }
    if (!url) return;
    const a = document.createElement("a");
    const ts = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19);
    a.href = url;
    a.download = `spacecoffee-${this.active}-${ts}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url!), 5000);
  }

  setView(name: ViewName) {
    this.active = name;
    for (const [k, v] of Object.entries(this.views)) v?.setActive(k === name);
    this.resize();
  }

  view<T extends ViewController>(name: ViewName): T | undefined {
    return this.views[name] as T | undefined;
  }

  private pickAt(e: PointerEvent): string | null {
    const v = this.views[this.active];
    if (!v?.pick) return null;
    const r = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    return v.pick(ndc);
  }

  private resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    for (const v of Object.values(this.views)) v?.resize(w, h);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    if (still.capture) still.capture = null;
    this.composer.dispose();
    this.ro.disconnect();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
