// Earth, Sun and stars seen from the spacecraft, placed in the BODY frame from
// telemetry. Used by the satellite view (scaled: Earth pulled in to a finite
// distance with the correct direction and angular size) and the camera view
// (true scale in km).
import * as THREE from "three";
import { store, tm, tm1 } from "../lib/store";
import { pose } from "../lib/pose";
import { makeMoon, moonEci, MOON_R_KM } from "./moon";
import { setTextureCap } from "./earth";
import { createEarth, makeStars, type Earth } from "./earth";

export function glowTexture(): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,252,240,1)");
  gr.addColorStop(0.12, "rgba(255,236,180,0.95)");
  gr.addColorStop(0.35, "rgba(255,190,90,0.3)");
  gr.addColorStop(1, "rgba(255,160,60,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(cv);
}

/** Quaternion ECI -> body (three.js) from att.q_bi (scalar-first, body -> ECI). */
export function qIB(): THREE.Quaternion | null {
  const q = tm("att.q_bi");
  if (!q || !q.every(isFinite) || Math.abs(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3] - 1) > 0.1) return null;
  return new THREE.Quaternion(q[1], q[2], q[3], q[0]).invert();
}

export class BodySky {
  readonly group = new THREE.Group();
  readonly earth: Earth;
  private holder = new THREE.Group(); // ECI km -> body frame scene units
  private stars: THREE.Points;
  private starHolder = new THREE.Group();
  readonly sun: THREE.Sprite;
  /**
   * @param earthDist distance (scene units) of the Earth centre from the origin; 0 = true scale (scene unit = km)
   * @param starRadius radius of the star sphere (scene units)
   */
  constructor(private earthDist: number, starRadius: number, private sunDist: number, sunScale = 0.08) {
    this.earth = createEarth();
    this.holder.add(this.earth.root);
    this.stars = makeStars(starRadius, 3500, 1.5);
    this.starHolder.add(this.stars);
    this.sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xfff0c8, sizeAttenuation: false, depthWrite: false, transparent: true }));
    this.sun.scale.set(sunScale, sunScale, 1);
    this.group.add(this.starHolder, this.holder, this.sun);
    const mr = (sunDist * 0.8 * MOON_R_KM) / 384400;
    this.moon = makeMoon(mr);
    this.group.add(this.moon.mesh);
  }
  private moon: ReturnType<typeof makeMoon>;

  /** phase 8: fade the stars when the Sun is inside the camera's view (glare). */
  fadeStarsFor(cam: THREE.PerspectiveCamera) {
    const m = this.stars.material as THREE.PointsMaterial;
    const lit = this.sun.visible && !(tm1("env.sun_fraction") < 0.01);   // no glare in eclipse
    const p = this.sun.getWorldPosition(new THREE.Vector3()).project(cam);
    const inView = lit && p.z < 1 && Math.abs(p.x) < 1.1 && Math.abs(p.y) < 1.1;
    const target = inView ? 0.08 : 1;
    m.transparent = true;
    m.opacity += (target - m.opacity) * 0.15;
  }

  /** Returns false when telemetry is not ready. Uses the smoothed pose (lib/pose.ts). */
  update(): boolean {
    const S = store.settings;
    setTextureCap(S.texRes);
    this.earth.setLook(S.realistic, S.clouds, S.atmosphere);
    this.stars.visible = S.stars;
    const p = pose();
    if (!p.ok) return false;
    const q = p.q.clone().invert(); // ECI -> body
    const rk = p.r.length() / 1000; // km
    if (!(rk > 6000)) return false;
    const s = this.earthDist > 0 ? this.earthDist / rk : 1;
    this.earth.ecef.rotation.z = p.gmst;
    this.holder.quaternion.copy(q);
    this.holder.scale.setScalar(s);
    this.holder.position.copy(p.r.clone().multiplyScalar(-1e-3).applyQuaternion(q).multiplyScalar(s));
    // the Earth shader works in world coordinates; this group may sit under a rotated root
    // (Satellite view STABLE camera), so rotate the body-frame Sun direction into world
    const wq = new THREE.Quaternion();
    this.group.getWorldQuaternion(wq);
    this.earth.setSun(p.sunB.clone().applyQuaternion(wq));
    this.starHolder.quaternion.copy(q);
    this.sun.position.copy(p.sunB.clone().multiplyScalar(this.sunDist));
    // phase 7: Moon (direction from the satellite; parallax ignored at this distance)
    this.moon.mesh.visible = S.moon;
    if (S.moon) {
      this.moon.mesh.position.copy(moonEci(p.t).normalize().applyQuaternion(q).multiplyScalar(this.sunDist * 0.8));
      this.moon.setSun(p.sunB);
    }
    return true;
  }
}
