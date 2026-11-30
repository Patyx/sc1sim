// Smooth motion for the 3D views. State snapshots arrive at the WebSocket rate
// but the orbit and environment channels change only at their module rate
// (1 s), so drawn positions used to step once per second. This module
// estimates the sim time of the current animation frame and propagates:
//   position: r + v dt + gravity term from orbit.r_eci/v_eci at orbit.t_state
//   attitude: q_bi rotated by the body rate att.w_b since the snapshot
//   Earth rotation: env.gmst advanced at the sidereal rate since its last step
// Body-frame Sun / nadir / velocity vectors are rebuilt from these.
// Turn off with Settings > Smooth motion (then raw snapshot values are used).
import * as THREE from "three";
import { store, tm, tm1 } from "./store";

const MU = 3.986004418e14;
const OMEGA_E = 7.2921150e-5;

export interface Pose {
  t: number; // sim time of this frame (s J2000)
  r: THREE.Vector3; // ECI, m
  v: THREE.Vector3; // ECI, m/s
  q: THREE.Quaternion; // body -> ECI
  gmst: number;
  sunEci: THREE.Vector3; // unit
  sunB: THREE.Vector3; nadirB: THREE.Vector3; velB: THREE.Vector3; // unit, body
  ok: boolean;
}

let cache: Pose | null = null;
let cacheAt = -1;

// phase 25: display clock. Snapshots arrive ~25 times a second, but their sim times do not advance
// evenly (coarse steps at high warp, network and thread timing), so "last snapshot + wall time x warp"
// jumped back and forth at every snapshot: the stutter that grew with the warp. The clock below runs at
// the warp rate on its own and is only steered gently towards that estimate (a soft phase lock); it
// snaps only after a pause, a jump (skip, load) or a large error.
const clock = { t: 0, wall: 0, on: false, mission: -1 as number | string };
/** Estimated sim time now (s J2000). */
export function simNow(): number {
  const st = store.state;
  if (!st) return 0;
  if (!store.settings.smooth || st.paused) { clock.on = false; return st.t; }
  const now = performance.now();
  const rate = st.lagging ? st.warp_achieved : st.warp;
  const est = st.t + Math.min(0.5, Math.max(0, (now - store.recvAt) / 1000)) * rate;
  const dw = Math.max(0, (now - clock.wall) / 1000);
  clock.wall = now;
  if (!clock.on || clock.mission !== st.mission_id || Math.abs(est - clock.t) > Math.max(2, rate * 0.6) || dw > 0.5) {
    clock.t = est; clock.on = true; clock.mission = st.mission_id;
    return clock.t;
  }
  clock.t += dw * rate;
  clock.t += (est - clock.t) * Math.min(1, dw * 2.5);      // ~0.4 s to take up an error
  return clock.t;
}

/** phase 25: Greenwich mean sidereal time (rad) at t (s J2000), the backend's IAU-82 formula (astro.gmst) */
function gmstAt(t: number): number {
  const d = t / 86400, T = d / 36525;
  const g = 280.46061837 + 360.98564736629 * d + 0.000387933 * T * T - (T * T * T) / 38710000;
  return ((((g % 360) + 360) % 360) * Math.PI) / 180;
}

/** phase 25: orbit propagation for drawing: RK4 with J2, steps of at most 20 s. The old second-order
 *  formula only held for 30 s; at high warp the next orbit state is minutes of sim time away, so the
 *  satellite jumped. */
const J2 = 1.08262668e-3, RE_M = 6378137;
function accel(r: THREE.Vector3, out: THREE.Vector3) {
  const r2 = r.lengthSq(), rn = Math.sqrt(r2), k = -MU / (r2 * rn);
  const zr2 = (r.z * r.z) / r2, f = 1.5 * J2 * (RE_M * RE_M) / r2;
  out.set(r.x * k * (1 + f * (1 - 5 * zr2)), r.y * k * (1 + f * (1 - 5 * zr2)), r.z * k * (1 + f * (3 - 5 * zr2)));
  return out;
}
function propagate(r: THREE.Vector3, v: THREE.Vector3, dt: number) {
  const n = Math.max(1, Math.ceil(Math.abs(dt) / 20)), h = dt / n;
  const k1v = new THREE.Vector3(), k2v = new THREE.Vector3(), k3v = new THREE.Vector3(), k4v = new THREE.Vector3();
  const k2r = new THREE.Vector3(), k3r = new THREE.Vector3(), k4r = new THREE.Vector3(), tmp = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    accel(r, k1v);
    k2r.copy(v).addScaledVector(k1v, h / 2); accel(tmp.copy(r).addScaledVector(v, h / 2), k2v);
    k3r.copy(v).addScaledVector(k2v, h / 2); accel(tmp.copy(r).addScaledVector(k2r, h / 2), k3v);
    k4r.copy(v).addScaledVector(k3v, h); accel(tmp.copy(r).addScaledVector(k3r, h), k4v);
    r.addScaledVector(v, h / 6).addScaledVector(k2r, h / 3).addScaledVector(k3r, h / 3).addScaledVector(k4r, h / 6);
    v.addScaledVector(k1v, h / 6).addScaledVector(k2v, h / 3).addScaledVector(k3v, h / 3).addScaledVector(k4v, h / 6);
  }
}
/** a new orbit state is blended in over ~0.3 s instead of snapping (model differences: drag, steps) */
const orbitBlend = { key: NaN, off: new THREE.Vector3(), at: 0, pr: new THREE.Vector3(), pv: new THREE.Vector3(), pt: NaN };

export function pose(): Pose {
  const now = performance.now();
  if (cache && now - cacheAt < 4) return cache;
  cacheAt = now;
  const st = store.state;
  const r0 = tm("orbit.r_eci"), v0 = tm("orbit.v_eci"), q0 = tm("att.q_bi"), w = tm("att.w_b"), s = tm("env.sun_eci");
  const p: Pose = {
    t: st?.t ?? 0, r: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(), gmst: tm1("env.gmst") || 0,
    sunEci: new THREE.Vector3(1, 0, 0), sunB: new THREE.Vector3(1, 0, 0), nadirB: new THREE.Vector3(0, 0, 1),
    velB: new THREE.Vector3(1, 0, 0), ok: false,
  };
  if (!st || !r0 || !v0 || !q0 || !s || !q0.every(isFinite) || !r0.every(isFinite)) { cache = p; return p; }
  const tn = simNow();
  p.t = tn;
  // position from the orbit state epoch (phase 25: propagated, and a new state blended in)
  const tState = tm1("orbit.t_state");
  const dt = tn - tState;
  const r = new THREE.Vector3(r0[0], r0[1], r0[2]);
  const v = new THREE.Vector3(v0[0], v0[1], v0[2]);
  if (store.settings.smooth && isFinite(dt) && Math.abs(dt) < 20000) propagate(r, v, dt);
  p.r.copy(r); p.v.copy(v);
  if (store.settings.smooth && !st.paused && tState !== orbitBlend.key) {
    // the previous state, propagated to now, minus the new one: shown as an offset that fades in ~0.3 s
    orbitBlend.off.set(0, 0, 0);
    if (isFinite(orbitBlend.pt) && Math.abs(tn - orbitBlend.pt) < 20000) {
      const rp = orbitBlend.pr.clone(), vp = orbitBlend.pv.clone();
      propagate(rp, vp, tn - orbitBlend.pt);
      const o = rp.sub(p.r);
      if (o.length() < 200e3) orbitBlend.off.copy(o);
    }
    orbitBlend.at = now;
    orbitBlend.key = tState; orbitBlend.pt = tState;
    orbitBlend.pr.set(r0[0], r0[1], r0[2]); orbitBlend.pv.set(v0[0], v0[1], v0[2]);
  }
  if (store.settings.smooth && !st.paused) {
    const k = Math.exp(-(now - orbitBlend.at) / 120);
    if (k > 1e-3) p.r.addScaledVector(orbitBlend.off, k);
  }
  // attitude: snapshot is valid at st.t (attitude steps every base tick)
  p.q.set(q0[1], q0[2], q0[3], q0[0]);
  const da = tn - st.t;
  if (w && w.every(isFinite) && da !== 0 && Math.abs(da) < 60) {
    const wv = new THREE.Vector3(w[0], w[1], w[2]);
    const ang = wv.length() * da;
    if (ang > 1e-9) p.q.multiply(new THREE.Quaternion().setFromAxisAngle(wv.normalize(), ang)); // body-frame rate
  }
  p.q.normalize();
  // Earth rotation: phase 25: from the display time with the backend's formula (env.gmst steps with the
  // environment module, which at high warp is coarse; the old offset from it jittered)
  p.gmst = store.settings.smooth ? gmstAt(tn) : (tm1("env.gmst") || 0);
  void OMEGA_E;
  const qi = p.q.clone().invert();
  p.sunEci.set(s[0], s[1], s[2]).normalize();
  p.sunB.copy(p.sunEci).applyQuaternion(qi);
  p.nadirB.copy(p.r).negate().normalize().applyQuaternion(qi);
  p.velB.copy(p.v).normalize().applyQuaternion(qi);
  p.ok = true;
  cache = p;
  return p;
}

/** Ground station position relative to the satellite, body frame (m), or null. */
export function gsRelBody(p: Pose): THREE.Vector3 | null {
  const gs = store.slow?.gs;
  if (!gs || !p.ok) return null;
  // spherical-Earth-accurate enough for drawing: WGS-84 geodetic -> ECEF
  const a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f);
  const sl = Math.sin(gs.lat), cl = Math.cos(gs.lat);
  const N = a / Math.sqrt(1 - e2 * sl * sl);
  const x = (N + gs.alt) * cl * Math.cos(gs.lon), y = (N + gs.alt) * cl * Math.sin(gs.lon), z = (N * (1 - e2) + gs.alt) * sl;
  const c = Math.cos(p.gmst), s = Math.sin(p.gmst);
  const eci = new THREE.Vector3(c * x - s * y, s * x + c * y, z);
  return eci.sub(p.r).applyQuaternion(p.q.clone().invert());
}
