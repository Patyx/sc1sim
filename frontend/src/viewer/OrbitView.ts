// Orbit view. World frame = ECI, 1 unit = 1 km, +Z up (north).
import * as THREE from "three";
import { SAT_ICON_PATHS } from "../lib/satIcon";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { store, tm, tm1 } from "../lib/store";
import { pose } from "../lib/pose";
import { LinkBeam } from "./linkBeam";
import { makeMoon, moonEci, MOON_R_KM } from "./moon";
import { setTextureCap } from "./earth";
import { createEarth, llToVec, RE_KM, type Earth } from "./earth";
import type { ViewController } from "./SceneManager";
import { SAA } from "../lib/saa";
import { fmtUtc } from "../lib/format";
import { rest } from "../lib/store";

export function makeLabel(text: string, color = "#c9d4da", px = 13): THREE.Sprite {
  const cv = document.createElement("canvas");
  const g = cv.getContext("2d")!;
  const font = `${px * 2}px "JetBrains Mono", Consolas, ui-monospace, monospace`;
  g.font = font;
  const w = Math.ceil(g.measureText(text).width) + 12;
  cv.width = w;
  cv.height = px * 2 + 10;
  g.font = font;
  g.fillStyle = color;
  g.textBaseline = "middle";
  g.fillText(text, 6, cv.height / 2);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, sizeAttenuation: false }));
  const h = 0.032 * (px / 13);
  s.scale.set((h * cv.width) / cv.height, h, 1);
  s.center.set(-0.08, 0.5);
  s.renderOrder = 10;
  return s;
}

function lineObj(color: number, opacity = 1, dashed = false): THREE.Line {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(3 * 2048), 3));
  geo.setDrawRange(0, 0);
  const m = dashed
    ? new THREE.LineDashedMaterial({ color, dashSize: 120, gapSize: 90, transparent: true, opacity })
    : new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
  return new THREE.Line(geo, m);
}

function setLine(l: THREE.Line, pts: THREE.Vector3[]) {
  const a = l.geometry.getAttribute("position") as THREE.BufferAttribute;
  const n = Math.min(pts.length, a.count);
  for (let i = 0; i < n; i++) a.setXYZ(i, pts[i].x, pts[i].y, pts[i].z);
  a.needsUpdate = true;
  l.geometry.setDrawRange(0, n);
  l.geometry.computeBoundingSphere();
  if (l.material instanceof THREE.LineDashedMaterial) l.computeLineDistances();
}

function stars(): THREE.Points {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const N = 3000;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2, r = 900000;
    const s = Math.sqrt(1 - u * u);
    pos.set([r * s * Math.cos(th), r * s * Math.sin(th), r * u], i * 3);
    const b = 0.25 + 0.75 * rnd() ** 3;
    col.set([b * 0.9, b * 0.95, b], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true }));
}

export class OrbitView implements ViewController {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(40, 1, 1, 3e6);
  controls: OrbitControls;
  follow = false;
  private earth: Earth;
  private sat: THREE.Sprite;
  private satLabel: THREE.Sprite;
  private statusLabel: THREE.Sprite | null = null; // phase 6: status icons next to the marker
  private statusText = "";
  private gs: THREE.Mesh;
  private gsLabel: THREE.Sprite;
  private gsCircle = lineObj(0xffb347, 0.75);
  private trackPast = lineObj(0x5ad1e6, 0.35);
  private trackFuture = lineObj(0x5ad1e6, 0.9);
  private orbitPath = lineObj(0x8fe3f0, 0.55);
  private sunLine = lineObj(0xffd27a, 0.7);
  private sunSprite: THREE.Sprite;
  private nadirLine = lineObj(0x5ad1e6, 0.5, true);
  private link = new LinkBeam(5);
  private slowSeen: unknown = null;
  private satPos = new THREE.Vector3();
  private ray = new THREE.Raycaster();
  private framed = false;
  private starPts: THREE.Points;
  private moon = makeMoon(MOON_R_KM);
  private fieldGroup = new THREE.Group();
  private fieldMission = -1;
  // phase 14: forecast track coloured by sunlight and the next pass; camera footprint; image trail; SAA
  private trackSegs = new THREE.Group();
  private passPath = new THREE.Group();
  private nextLabel: THREE.Sprite | null = null;
  private nextLabelText = "";
  private footprint = lineObj(0xff8c42, 0.95);
  private boresight = lineObj(0xff8c42, 0.45, true);
  private imgGroup = new THREE.Group();
  private imgSeen = "";
  private imgPoll = 0;
  private saa: THREE.Mesh;

  constructor(dom: HTMLElement) {
    this.camera.up.set(0, 0, 1);
    this.camera.position.set(24000, -26000, 12000);
    this.controls = new OrbitControls(this.camera, dom);
    this.controls.enableDamping = true;
    this.controls.minDistance = 7000;
    this.controls.maxDistance = 400000;
    this.scene.background = new THREE.Color(0x05070a);
    this.starPts = stars();
    this.scene.add(this.starPts, this.moon.mesh);
    this.earth = createEarth({ detail: false });   // phase 25: the small maps (whole-Earth view)
    this.scene.add(this.earth.root);
    // satellite marker
    // phase 25: simplified SpaceCoffee-1 pictogram (body, two wings at 45 degrees, antenna)
    this.sat = new THREE.Sprite(new THREE.SpriteMaterial({ map: satIconTex("#ffb347"), sizeAttenuation: false, depthTest: false, transparent: true }));
    this.sat.scale.set(0.036, 0.036, 1);
    this.sat.renderOrder = 11;
    this.sat.userData.entity = "sc";
    this.scene.add(this.sat);
    this.satLabel = makeLabel("SC-1", "#ffb347");
    this.satLabel.center.set(-0.3, 0.5);      // phase 25: clear of the icon
    this.scene.add(this.satLabel);
    // ground station (ECEF child)
    this.gs = new THREE.Mesh(new THREE.ConeGeometry(70, 220, 4), new THREE.MeshBasicMaterial({ color: 0xffb347 }));
    this.gs.userData.entity = "gs";
    this.earth.ecef.add(this.gs);
    this.gsLabel = makeLabel("GLIWICE", "#ffb347", 9);   // phase 25: a bit smaller
    this.earth.ecef.add(this.gsLabel, this.gsCircle, this.trackPast, this.trackFuture);
    this.orbitPath.userData.entity = "orbit";
    this.scene.add(this.orbitPath, this.sunLine, this.nadirLine, this.link.group);
    this.sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffffff, sizeAttenuation: false, depthWrite: false, transparent: true }));
    this.sunSprite.scale.set(0.09, 0.09, 1);
    this.scene.add(this.sunSprite);
    const sunLab = makeLabel("SUN", "#ffd27a", 11);
    this.sunSprite.add(sunLab);
    this.fieldGroup.visible = false;
    this.earth.ecef.add(this.fieldGroup);
    // phase 14
    this.earth.ecef.add(this.trackSegs, this.imgGroup);
    this.scene.add(this.passPath, this.footprint, this.boresight);
    const sg = new THREE.SphereGeometry(RE_KM * 1.0035, 128, 64);
    sg.rotateX(Math.PI / 2);
    this.saa = new THREE.Mesh(sg, new THREE.ShaderMaterial({
      uniforms: { c: { value: new THREE.Vector4(SAA.lat0, SAA.lon0, SAA.sLat, SAA.sLon) } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec4 c; varying vec3 vP;
        void main(){
          float lat = degrees(asin(clamp(vP.z, -1.0, 1.0)));
          float lon = degrees(atan(vP.y, vP.x));
          float dl = mod(lon - c.y + 540.0, 360.0) - 180.0;
          float a = (lat - c.x) / c.z, b = dl / c.w;
          float v = exp(-(a * a + b * b));
          float edge = smoothstep(0.47, 0.5, v) - smoothstep(0.5, 0.53, v);
          float fill = smoothstep(0.45, 1.0, v) * 0.22;
          float alpha = max(fill, edge * 0.85);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(vec3(1.0, 0.35, 0.25), alpha);
        }`,
      transparent: true, depthWrite: false,
    }));
    this.earth.ecef.add(this.saa);
    const saaLab = makeLabel("SAA", "#ff7a5c", 11);
    (saaLab.material as THREE.SpriteMaterial).depthTest = true;     // hidden when on the far side
    saaLab.position.copy(llToVec((SAA.lat0 * Math.PI) / 180, (SAA.lon0 * Math.PI) / 180, RE_KM * 1.01));
    this.saa.add(saaLab);
  }

  /** Tilted-dipole field lines (ECEF) from the degree-1 IGRF terms (GET /api/field). */
  private buildField(m: number[]) {
    this.fieldGroup.clear();
    const e = new THREE.Vector3(m[0], m[1], m[2]).normalize(); // dipole axis (points to the south geomagnetic hemisphere)
    const ref = Math.abs(e.z) < 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0);
    const e1 = ref.clone().cross(e).normalize();
    const e2 = e.clone().cross(e1);
    const mat = new THREE.LineBasicMaterial({ color: 0x9dff6a, transparent: true, opacity: 0.35, depthWrite: false });
    const axisMat = new THREE.LineDashedMaterial({ color: 0x9dff6a, dashSize: 300, gapSize: 200, transparent: true, opacity: 0.6 });
    for (const L of [1.3, 1.8, 2.6, 3.8, 5.5]) {
      const lmax = Math.acos(Math.sqrt(1 / L));
      for (let k = 0; k < 10; k++) {
        const ph = (k / 10) * Math.PI * 2;
        const u = e1.clone().multiplyScalar(Math.cos(ph)).add(e2.clone().multiplyScalar(Math.sin(ph)));
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 80; i++) {
          const lam = -lmax + (2 * lmax * i) / 80;
          const r = RE_KM * L * Math.cos(lam) ** 2;
          pts.push(u.clone().multiplyScalar(r * Math.cos(lam)).add(e.clone().multiplyScalar(r * Math.sin(lam))));
        }
        this.fieldGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
      }
    }
    const ax = new THREE.Line(new THREE.BufferGeometry().setFromPoints([e.clone().multiplyScalar(-RE_KM * 1.6), e.clone().multiplyScalar(RE_KM * 1.6)]), axisMat);
    ax.computeLineDistances();
    this.fieldGroup.add(ax);
    const n = makeLabel("GEOMAG N", "#9dff6a", 10);
    n.position.copy(e.clone().multiplyScalar(-RE_KM * 1.65));
    this.fieldGroup.add(n);
  }

  setActive(on: boolean) {
    this.controls.enabled = on;
  }

  resize(w: number, h: number) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  setFollow(on: boolean) {
    this.follow = on;
    this.controls.minDistance = on ? 30 : 7000;
    if (on) {
      const off = this.camera.position.clone().sub(this.controls.target).setLength(3500);
      this.controls.target.copy(this.satPos);
      this.camera.position.copy(this.satPos).add(off);
    } else {
      const off = this.camera.position.clone().sub(this.controls.target);
      this.controls.target.set(0, 0, 0);
      this.camera.position.copy(off.setLength(Math.max(off.length(), 40000)));
    }
  }

  private dtWall = 0;
  update(dt = 0) {
    this.dtWall = dt;
    const S = store.settings;
    setTextureCap(S.texRes);
    this.earth.setLook(S.realistic, S.clouds, S.atmosphere);
    this.starPts.visible = S.stars;
    this.moon.mesh.visible = S.moon;
    if (S.moon && store.state) {
      this.moon.mesh.position.copy(moonEci(pose().t || store.state.t));
      const se = tm("env.sun_eci");
      if (se) this.moon.setSun(new THREE.Vector3(se[0], se[1], se[2]));
    }
    const st = store.state;
    if (st) {
      const P = pose();
      this.earth.ecef.rotation.z = P.ok ? P.gmst : tm1("env.gmst") || 0;
      const sun = tm("env.sun_eci");
      if (sun) {
        const s = new THREE.Vector3(sun[0], sun[1], sun[2]);
        this.earth.setSun(s);
        setLine(this.sunLine, [new THREE.Vector3(), s.clone().multiplyScalar(RE_KM * 2.2)]);
        this.sunSprite.position.copy(s.clone().multiplyScalar(600000));
        if (!this.framed) {
          // first frame: look at Earth from the day side, a little off the Sun line
          this.framed = true;
          const side = new THREE.Vector3(0, 0, 1).cross(s).normalize();
          this.camera.position.copy(s.clone().multiplyScalar(30000).add(side.multiplyScalar(-22000)).add(new THREE.Vector3(0, 0, 14000)));
        }
      }
      if (P.ok) {
        const prev = this.satPos.clone();
        this.satPos.copy(P.r).multiplyScalar(1e-3); // smoothed (lib/pose.ts)
        this.sat.position.copy(this.satPos);
        this.satLabel.position.copy(this.satPos);
        this.updateStatus();
        setLine(this.nadirLine, [this.satPos, this.satPos.clone().setLength(RE_KM)]);
        if (this.follow) {
          const d = this.satPos.clone().sub(prev);
          if (d.length() < 2000) this.camera.position.add(d);
          else this.camera.position.add(this.satPos.clone().sub(this.controls.target));
          this.controls.target.copy(this.satPos);
        }
        // link line when in view
        const gsW = this.gs.getWorldPosition(new THREE.Vector3());
        this.link.update(this.satPos, gsW, this.dtWall);
      }
    }
    if (store.slow && store.slow !== this.slowSeen) this.updateSlow();
    // phase 14 overlays
    this.saa.visible = S.showSaa;
    this.updateFootprint();
    this.pollImages();
    this.fieldGroup.visible = store.fieldLines;
    if (store.fieldLines && st && st.mission_id !== this.fieldMission) {
      this.fieldMission = st.mission_id;
      fetch("/api/field").then((r) => r.json()).then((d) => this.buildField(d.dipole_ecef)).catch(() => (this.fieldMission = -1));
    }
    this.controls.update();
    // markers drawn without depth test: fade them when the Earth is in front
    const satHidden = this.occluded(this.satPos);
    (this.sat.material as THREE.SpriteMaterial).opacity = satHidden ? 0.25 : 1;
    (this.satLabel.material as THREE.SpriteMaterial).opacity = satHidden ? 0.25 : 1;
    this.gsLabel.visible = !this.occluded(this.gsLabel.getWorldPosition(new THREE.Vector3()));
    // adaptive near plane keeps depth precision across 30 km .. 400000 km
    const dist = this.camera.position.distanceTo(this.controls.target);
    const near = Math.max(0.5, Math.min(dist * 0.02, this.camera.position.length() - RE_KM * 1.05));
    if (Math.abs(near - this.camera.near) > 0.05 * this.camera.near) {
      this.camera.near = Math.max(0.5, near);
      this.camera.far = 2.5e6;
      this.camera.updateProjectionMatrix();
    }
  }

  /** phase 6: status tags under the satellite label: sunlight / shadow, transmitting, photo, thrusting */
  private updateStatus() {
    const tags = [tm1("env.eclipse") > 1.5 ? "☾ SHADOW" : tm1("env.eclipse") > 0.5 ? "◐ PENUMBRA" : "☀ SUN"];
    if (tm1("comms.tx_frac") > 0.05) tags.push("⇵ TX");
    if (tm1("ops.capturing") > 0.5) tags.push("◉ PHOTO");
    if (tm1("eps.load_vat.p_batt") > 1e-4) tags.push("✦ THRUST");
    const text = tags.join("  ");
    if (text !== this.statusText) {
      this.statusText = text;
      if (this.statusLabel) { this.scene.remove(this.statusLabel); this.statusLabel.material.map?.dispose(); }
      this.statusLabel = makeLabel(text, "#c9d4da", 10);
      this.statusLabel.center.set(-0.05, 1.6);
      this.scene.add(this.statusLabel);
    }
    this.statusLabel!.position.copy(this.satPos);
    (this.statusLabel!.material as THREE.SpriteMaterial).opacity = (this.sat.material as THREE.SpriteMaterial).opacity;
  }

  private updateSlow() {
    const slow = store.slow!;
    this.slowSeen = slow;
    // orbit path (ECI)
    setLine(this.orbitPath, slow.orbit_path.r.map((p) => new THREE.Vector3(p[0], p[1], p[2]).multiplyScalar(1e-3)));
    // ground track split at "now"
    const t = store.state?.t ?? slow.t;
    const past: THREE.Vector3[] = [], fut: THREE.Vector3[] = [];
    slow.ground_track.t.forEach((tt, i) => {
      const [la, lo] = slow.ground_track.latlon[i];
      const p = llToVec(la, lo, RE_KM * 1.002);
      if (tt <= t) past.push(p);
      if (tt >= t - 30) fut.push(p);
    });
    setLine(this.trackPast, past);
    setLine(this.trackFuture, []);           // phase 14: replaced by the coloured segments below
    this.colourTrack(slow, t);
    // ground station + visibility circle (spherical approximation)
    const { lat, lon } = slow.gs;
    const u = llToVec(lat, lon, 1);
    this.gs.position.copy(u.clone().multiplyScalar(RE_KM + 60));
    this.gs.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), u);
    this.gsLabel.position.copy(u.clone().multiplyScalar(RE_KM + 150));
    const lam = tm1("gs.footprint");
    if (isFinite(lam)) {
      const e1 = new THREE.Vector3(0, 0, 1).cross(u).normalize();
      const e2 = u.clone().cross(e1);
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 128; k++) {
        const ph = (k / 128) * Math.PI * 2;
        pts.push(u.clone().multiplyScalar(Math.cos(lam))
          .add(e1.clone().multiplyScalar(Math.sin(lam) * Math.cos(ph)))
          .add(e2.clone().multiplyScalar(Math.sin(lam) * Math.sin(ph)))
          .multiplyScalar(RE_KM * 1.003));
      }
      setLine(this.gsCircle, pts);
    }
  }

  /** phase 14: future ground track in runs: sunlit (cyan), Earth's shadow (blue), next pass (pink, plus
   *  the same stretch of the 3D orbit and a NEXT PASS label at its start). */
  private colourTrack(slow: NonNullable<typeof store.slow>, t: number) {
    const clear = (g: THREE.Group) => {
      for (const c of [...g.children]) { g.remove(c); (c as THREE.Line).geometry?.dispose(); }
    };
    clear(this.trackSegs);
    clear(this.passPath);
    const nxt = slow.passes.find((p) => p.los > t);
    const gt = slow.ground_track, lit = gt.lit ?? [];
    const kind = (i: number) => (nxt && gt.t[i] >= nxt.aos && gt.t[i] <= nxt.los ? 2 : lit[i] === 0 ? 1 : 0);
    const COL = [0x5ad1e6, 0x4a62e0, 0xff4fb8];
    let run: THREE.Vector3[] = [], k = -1;
    const flush = () => {
      if (run.length > 1) {
        const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(run),
          new THREE.LineBasicMaterial({ color: COL[k], transparent: true, opacity: k === 2 ? 1 : 0.9 }));
        l.renderOrder = k === 2 ? 3 : 2;
        this.trackSegs.add(l);
      }
    };
    let prevLon: number | null = null;
    for (let i = 0; i < gt.t.length; i++) {
      if (gt.t[i] < t - 30) continue;
      const [la, lo] = gt.latlon[i];
      const p = llToVec(la, lo, RE_KM * (kind(i) === 2 ? 1.004 : 1.002));
      const kk = kind(i);
      const wrap = prevLon !== null && Math.abs(lo - prevLon) > Math.PI;
      if (kk !== k || wrap) {
        if (kk !== k && run.length && !wrap) run.push(p);       // close the gap between runs
        flush();
        run = [];
        k = kk;
      }
      run.push(p);
      prevLon = lo;
    }
    flush();
    if (nxt) {
      const pts = slow.orbit_path.t.map((tt, i) => [tt, i] as const).filter(([tt]) => tt >= nxt.aos && tt <= nxt.los)
        .map(([, i]) => new THREE.Vector3(...(slow.orbit_path.r[i] as [number, number, number])).multiplyScalar(1e-3));
      if (pts.length > 1) this.passPath.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xff4fb8 })));
      const i0 = gt.t.findIndex((tt) => tt >= nxt.aos);
      const txt = `NEXT PASS ${fmtUtc(nxt.aos, false)} · ${Math.round((nxt.max_el * 180) / Math.PI)}°`;
      if (txt !== this.nextLabelText) {
        this.nextLabelText = txt;
        if (this.nextLabel) { this.earth.ecef.remove(this.nextLabel); this.nextLabel.material.map?.dispose(); }
        this.nextLabel = makeLabel(txt, "#ff4fb8", 11);
        this.earth.ecef.add(this.nextLabel);
      }
      if (this.nextLabel && i0 >= 0) {
        const [la, lo] = gt.latlon[i0];
        this.nextLabel.position.copy(llToVec(la, lo, RE_KM * 1.01));
        this.nextLabel.visible = true;
      } else if (this.nextLabel) this.nextLabel.visible = false;
    } else if (this.nextLabel) this.nextLabel.visible = false;
  }

  /** phase 14: camera (+Z) field of view projected on the Earth, and the boresight. */
  private updateFootprint() {
    const P = pose();
    const on = store.settings.showFootprint && P.ok;
    this.footprint.visible = this.boresight.visible = !!on;
    if (!on) return;
    const fovH = Number(store.params.get("camera.fov_h")?.value ?? (50 * Math.PI) / 180);
    const rh = Number(store.params.get("camera.res_h")?.value ?? 1920), rv = Number(store.params.get("camera.res_v")?.value ?? 1080);
    const th = Math.tan(fovH / 2), tv = th * (rv / rh);
    const r = P.r.clone().multiplyScalar(1e-3);
    const R = RE_KM;
    const hit = (dirB: THREE.Vector3): THREE.Vector3 | null => {
      const d = dirB.clone().normalize().applyQuaternion(P.q);
      const b = r.dot(d), c = r.lengthSq() - R * R, disc = b * b - c;
      if (disc < 0) return null;
      const s = -b - Math.sqrt(disc);
      return s > 0 ? r.clone().addScaledVector(d, s).multiplyScalar(1.001) : null;
    };
    // edge of the image: sample the four sides (x = body +X right, y = body +Y up)
    const pts: THREE.Vector3[] = [];
    const side = (x0: number, y0: number, x1: number, y1: number) => {
      for (let k = 0; k < 12; k++) {
        const f = k / 12;
        const q = hit(new THREE.Vector3((x0 + (x1 - x0) * f) * th, (y0 + (y1 - y0) * f) * tv, 1));
        if (q) pts.push(q);
      }
    };
    side(-1, -1, 1, -1); side(1, -1, 1, 1); side(1, 1, -1, 1); side(-1, 1, -1, -1);
    if (pts.length) pts.push(pts[0].clone());
    setLine(this.footprint, pts.length > 3 ? pts : []);
    const c = hit(new THREE.Vector3(0, 0, 1));
    setLine(this.boresight, c ? [r, c] : []);
  }

  /** phase 14: where each image was taken (camera target), green = check ok, amber = flagged. */
  private pollImages() {
    const now = performance.now();
    if (now - this.imgPoll < 5000) return;
    this.imgPoll = now;
    type Img = { id: number; camera?: { target_lat?: number | null; target_lon?: number | null; ok?: boolean } | null };
    rest<Img[] | { images: Img[] }>("GET", "/api/images")
      .then((r) => {
        const list = Array.isArray(r) ? r : r.images ?? [];
        const key = JSON.stringify(list.map((i) => [i.id, i.camera?.target_lat ?? null]));
        if (key === this.imgSeen) return;
        this.imgSeen = key;
        this.imgGroup.clear();
        for (const i of list) {
          const la = i.camera?.target_lat ?? null, lo = i.camera?.target_lon ?? null;
          if (la === null || lo === null) continue;
          const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: diamondTex(i.camera?.ok ? "#7bd88f" : "#ffb347"), sizeAttenuation: false, depthTest: true }));
          s.scale.set(0.014, 0.014, 1);
          s.position.copy(llToVec((la * Math.PI) / 180, (lo * Math.PI) / 180, RE_KM * 1.004));
          const lab = makeLabel(`IMG ${i.id}`, i.camera?.ok ? "#7bd88f" : "#ffb347", 9);
          lab.position.copy(s.position);
          this.imgGroup.add(s, lab);
        }
      }).catch(() => {});
  }

  private occluded(p: THREE.Vector3): boolean {
    const o = this.camera.position;
    const d = p.clone().sub(o);
    const L = d.length();
    d.divideScalar(L);
    const b = o.dot(d);
    const c = o.lengthSq() - (RE_KM * 0.998) ** 2;
    const disc = b * b - c;
    if (disc < 0) return false;
    const t = -b - Math.sqrt(disc);
    return t > 0 && t < L;
  }

  pick(ndc: THREE.Vector2): string | null {
    this.ray.setFromCamera(ndc, this.camera);
    // screen-space test for the sprite markers
    const scr = (p: THREE.Vector3) => p.clone().project(this.camera);
    const d = (p: THREE.Vector3) => Math.hypot(scr(p).x - ndc.x, scr(p).y - ndc.y);
    if (d(this.satPos) < 0.03) return "sc";
    if (d(this.gs.getWorldPosition(new THREE.Vector3())) < 0.03) return "gs";
    this.ray.params.Line = { threshold: this.camera.position.distanceTo(this.controls.target) * 0.01 };
    if (this.ray.intersectObject(this.orbitPath).length) return "orbit";
    if (this.ray.intersectObject(this.earth.root, true).length) return "env";
    return null;
  }
}

/** phase 25: SpaceCoffee-1 pictogram: square body, two wings at 45 degrees, thin antenna line.
 *  Same drawing as the SatIcon component (left bar). */
function satIconTex(color: string): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const g = cv.getContext("2d")!;
  g.translate(64, 64);
  g.scale(128 / 32, 128 / 32);
  g.translate(-16, -16);
  g.strokeStyle = color; g.fillStyle = color; g.lineCap = "round"; g.lineJoin = "round";
  for (const p of SAT_ICON_PATHS) {
    const path = new Path2D(p.d);
    if (p.fill) g.fill(path);
    else { g.lineWidth = p.w ?? 1.6; g.stroke(path); }
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function diamondTex(color: string): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 64;
  const g = cv.getContext("2d")!;
  g.strokeStyle = color;
  g.lineWidth = 5;
  g.beginPath(); g.moveTo(32, 6); g.lineTo(58, 32); g.lineTo(32, 58); g.lineTo(6, 32); g.closePath(); g.stroke();
  g.fillStyle = color;
  g.beginPath(); g.arc(32, 32, 7, 0, Math.PI * 2); g.fill();
  return new THREE.CanvasTexture(cv);
}

function glowTex(): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)");          // phase 25: white Sun
  gr.addColorStop(0.15, "rgba(255,255,255,0.9)");
  gr.addColorStop(0.4, "rgba(246,249,255,0.25)");
  gr.addColorStop(1, "rgba(240,245,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(cv);
}
