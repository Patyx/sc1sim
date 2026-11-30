// What the IMX462 camera sees: view from the satellite along body +Z with +Y up,
// horizontal field of view = camera.fov_h. World frame = body frame, 1 unit = 1 km
// (true scale: Earth, terminator, horizon/atmosphere rim, Sun, stars).
import * as THREE from "three";
import { store } from "../lib/store";
import { BodySky } from "./sky";
import { liveTileCap } from "./earthTiles";
import { LinkBeam } from "./linkBeam";
import { makeLabel } from "./OrbitView";
import { gsRelBody, pose } from "../lib/pose";
import { tm1 } from "../lib/store";
import type { ViewController } from "./SceneManager";

export class CameraView implements ViewController {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(30, 1, 0.5, 3e6);
  private sky: BodySky;
  private aspect = 1;
  private link = new LinkBeam(6);
  private gsMark: THREE.Sprite;

  constructor() {
    this.scene.background = new THREE.Color(0x000000);
    this.sky = new BodySky(0, 1.5e6, 2.5e6, 0.05);
    this.scene.add(this.sky.group, this.link.group);
    this.gsMark = makeLabel("◎ GLIWICE", "#ffb347", 12);
    this.gsMark.material.depthTest = false;
    this.scene.add(this.gsMark);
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
    // ground station marker and the radio link (from just below the lens toward Gliwice), km
    const g = gsRelBody(pose());
    const vis = !!g && tm1("gs.in_view") > 0.5;
    this.gsMark.visible = vis;
    if (g && vis) {
      const gk = g.multiplyScalar(1e-3);
      this.gsMark.position.copy(gk);
      this.link.update(new THREE.Vector3(0, -0.3, 1.5), gk, dtWall);
    } else this.link.group.visible = false;
  }
}
