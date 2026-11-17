// Owns the WebGL renderer, the render loop and pointer picking. Each view
// (orbit, satellite, ...) is a ViewController with its own scene + camera.
import * as THREE from "three";
import { OrbitView } from "./OrbitView";
import { SatelliteView } from "./SatelliteView";
import { CameraView } from "./CameraView";
import { setMaxTextureSize } from "./earth";

export interface ViewController {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** called every frame while active */
  update(dtWall: number): void;
  resize(w: number, h: number): void;
  /** ndc in [-1,1]; return entity id under the pointer or null */
  pick?(ndc: THREE.Vector2): string | null;
  setActive(on: boolean): void;
}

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
      v.update(dt);
      this.renderer.render(v.scene, v.camera);
    };
    loop();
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
    for (const v of Object.values(this.views)) v?.resize(w, h);
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
