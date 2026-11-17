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

/** Estimated sim time now (s J2000). */
export function simNow(): number {
  const st = store.state;
  if (!st) return 0;
  if (!store.settings.smooth || st.paused) return st.t;
  const rate = st.lagging ? st.warp_achieved : st.warp;
  const dtw = Math.min(0.25, Math.max(0, (performance.now() - store.recvAt) / 1000));
  return st.t + dtw * rate;
}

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
  // position from the orbit state epoch
  const dt = tn - tm1("orbit.t_state");
  const r = new THREE.Vector3(r0[0], r0[1], r0[2]);
  const v = new THREE.Vector3(v0[0], v0[1], v0[2]);
  if (isFinite(dt) && Math.abs(dt) < 30) {
    const a = r.clone().multiplyScalar(-MU / r.lengthSq() / r.length());
    p.r.copy(r).addScaledVector(v, dt).addScaledVector(a, 0.5 * dt * dt);
    p.v.copy(v).addScaledVector(a, dt);
  } else { p.r.copy(r); p.v.copy(v); }
  // attitude: snapshot is valid at st.t (attitude steps every base tick)
  p.q.set(q0[1], q0[2], q0[3], q0[0]);
  const da = tn - st.t;
  if (w && w.every(isFinite) && da > 0) {
    const wv = new THREE.Vector3(w[0], w[1], w[2]);
    const ang = wv.length() * da;
    if (ang > 1e-9) p.q.multiply(new THREE.Quaternion().setFromAxisAngle(wv.normalize(), ang)); // body-frame rate
  }
  p.q.normalize();
  // Earth rotation: env steps every 1 s of MET
  const tEnv = st.t - (((st.met % 1) + 1) % 1);
  p.gmst = (tm1("env.gmst") || 0) + OMEGA_E * (tn - tEnv);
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
