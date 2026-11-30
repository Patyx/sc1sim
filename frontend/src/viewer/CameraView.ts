// What the IMX462 camera sees: view from the satellite along body +Z with +Y up,
// horizontal field of view = camera.fov_h. World frame = body frame, 1 unit = 1 km
// (true scale: Earth, terminator, horizon/atmosphere rim, Sun, stars).
import * as THREE from "three";
import { store } from "../lib/store";
import { BodySky } from "./sky";
import { liveTileCap } from "./earthTiles";
import type { ViewController } from "./SceneManager";

/** phase 26F: set by the Camera view's exposure bar: manual exposure against what auto would give (1 = auto) */
export const camExposure = { target: 1 };

export class CameraView implements ViewController {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.5, 3e6);
  private sky: BodySky;
  private aspect = 1;
  /** phase 26F: manual exposure preview (eased towards camExposure.target) */
  exposure = 1;

  constructor() {
    this.scene.background = new THREE.Color(0x000000);
    this.sky = new BodySky(0, 1.5e6, 2.5e6, 0.05);
    this.scene.add(this.sky.group);   // phase 26F: a clean render: no ground station label or link line
    // three cameras look along local -Z: turn 180 deg about Y so it looks along body +Z, up = body +Y
    this.camera.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
  }

  setActive() {}

  resize(w: number, h: number) {
    this.aspect = w / h;
    this.applyFov();
  }

  private applyFov() {
    const h = (store.params.get("camera.fov_h")?.value as number) ?? (50 * Math.PI) / 180;
    const v = 2 * Math.atan(Math.tan(h / 2) / this.aspect);
    const deg = (v * 180) / Math.PI;
    if (Math.abs(deg - this.camera.fov) > 1e-6 || this.camera.aspect !== this.aspect) {
      this.camera.fov = deg;
      this.camera.aspect = this.aspect;
      this.camera.updateProjectionMatrix();
    }
  }

  /** phase 25: tiled Earth */
  beforeRender(renderer: THREE.WebGLRenderer) {
    this.sky.earth.updateTiles(this.camera, renderer.getDrawingBufferSize(new THREE.Vector2()).y, liveTileCap());
  }

  update(dtWall = 0) {
    this.applyFov();
    this.sky.update();
    this.sky.fadeStarsFor(this.camera);
    const k = Math.min(1, dtWall * 4);
    this.exposure = Math.exp(Math.log(this.exposure) + (Math.log(camExposure.target) - Math.log(this.exposure)) * k);
  }
}
