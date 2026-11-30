// Earth, Sun and stars seen from the spacecraft, placed in the BODY frame from
// telemetry. Used by the satellite view (scaled: Earth pulled in to a finite
// distance with the correct direction and angular size) and the camera view
// (true scale in km).
import * as THREE from "three";
import { store, tm, tm1 } from "../lib/store";
import { pose } from "../lib/pose";
import { makeMoon, moonEci, MOON_R_KM } from "./moon";
import { RE_KM, setStarLimb, setSunset, setTextureCap, sunsetColor, sunsetFactor } from "./earth";
import { createEarth, makeStars, type Earth } from "./earth";

export function glowTexture(): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)");          // phase 25: white Sun (was yellow)
  gr.addColorStop(0.12, "rgba(255,255,255,0.95)");
  gr.addColorStop(0.35, "rgba(246,249,255,0.3)");
  gr.addColorStop(1, "rgba(240,245,255,0)");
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
    this.sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffffff, sizeAttenuation: false, depthWrite: false, transparent: true }));
    this.sun.scale.set(sunScale, sunScale, 1);
    this.group.add(this.starHolder, this.holder, this.sun);
    const mr = (sunDist * 0.8 * MOON_R_KM) / 384400;
    this.moon = makeMoon(mr);
    this.group.add(this.moon.mesh);
  }
  private moon: ReturnType<typeof makeMoon>;
  /** phase 25: sunrise / sunset strength seen from the satellite (0..1), for the views' sunlight colour */
  sunsetK = 0;
  /** phase 25: 0..1 set by the view when something (the satellite) is in front of the Sun's disc */
  sunBlocked = 0;
  private starK = 1;

  /** phase 25: stars on/off around an environment-map capture (they would show as sharp dots in glossy parts) */
  hideStarsFor(fn: () => void) {
    const v = this.stars.visible;
    this.stars.visible = false;
    try { fn(); } finally { this.stars.visible = v; }
  }

  /** phase 8: fade the stars when the Sun is inside the camera's view (glare). */
  fadeStarsFor(cam: THREE.PerspectiveCamera) {
    const m = this.stars.material as THREE.PointsMaterial;
    const lit = this.sun.visible && !(tm1("env.sun_fraction") < 0.01);   // no glare in eclipse
    const p = this.sun.getWorldPosition(new THREE.Vector3()).project(cam);
    const inView = lit && p.z < 1 && Math.abs(p.x) < 1.1 && Math.abs(p.y) < 1.1;
    // phase 25: weaker on the day side (sunlit), as the eye / camera would see them next to the bright Earth
    const S = store.settings;                       // phase 26: Stars (night) / Stars (day)
    const target = (inView ? 0.08 : lit ? (S.starsDay ?? 0.45) : 1) * (S.starsNight ?? 1);
    m.transparent = true;
    this.starK += (target - this.starK) * 0.15;
    m.opacity = Math.min(1, this.starK);
    m.color.setScalar(Math.max(1, this.starK));      // above 100 %: brighter colour, not just alpha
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
    // phase 25: stars fade towards the Earth's limb (world units of this view)
    this.holder.updateWorldMatrix(true, false);
    setStarLimb(this.stars, this.holder.getWorldPosition(new THREE.Vector3()), RE_KM * s * this.holder.parent!.getWorldScale(new THREE.Vector3()).x);
    this.sun.position.copy(p.sunB.clone().multiplyScalar(this.sunDist));
    // phase 25: sunrise / sunset: orange limb towards the Sun, orange Sun; no glow when the Earth (eclipse)
    // or the satellite (sunBlocked, from the view) is in front of it
    this.sunsetK = sunsetFactor(p.r.clone().multiplyScalar(1e-3), p.sunEci);
    setSunset(this.sunsetK);
    const sm = this.sun.material as THREE.SpriteMaterial;
    sunsetColor(this.sunsetK, sm.color);
    const frac = tm1("env.sun_fraction");
    sm.opacity = (isFinite(frac) ? Math.min(1, Math.max(0, frac)) : 1) * (1 - this.sunBlocked);
    // phase 7: Moon (direction from the satellite; parallax ignored at this distance)
    this.moon.mesh.visible = S.moon;
    if (S.moon) {
      this.moon.mesh.position.copy(moonEci(p.t).normalize().applyQuaternion(q).multiplyScalar(this.sunDist * 0.8));
      this.moon.setSun(p.sunB);
    }
    return true;
  }
}
