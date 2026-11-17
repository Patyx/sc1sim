// Radio link between the satellite and Gliwice while in view: line coloured by
// downlink margin (green >= threshold + 3 dB, amber above the threshold, red
// below) with moving dots: downlink (satellite -> ground) while the satellite
// transmits data, uplink (ground -> satellite) while the uplink margin is positive.
import * as THREE from "three";
import { store, tm1 } from "../lib/store";

const N = 10;

export class LinkBeam {
  readonly group = new THREE.Group();
  private line: THREE.Line;
  private dl: THREE.Points;
  private ul: THREE.Points;
  private a = new THREE.Vector3();
  private b = new THREE.Vector3();
  private phase = 0;

  constructor(dotPx = 5) {
    const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 0, 0)]);
    this.line = new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0x7bd88f, transparent: true, opacity: 0.9, depthTest: false }));
    this.line.renderOrder = 8;
    const pts = () => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      return geo;
    };
    this.dl = new THREE.Points(pts(), new THREE.PointsMaterial({ color: 0x7df9ff, size: dotPx, sizeAttenuation: false, depthTest: false, transparent: true }));
    this.ul = new THREE.Points(pts(), new THREE.PointsMaterial({ color: 0xffb347, size: dotPx, sizeAttenuation: false, depthTest: false, transparent: true }));
    this.dl.renderOrder = this.ul.renderOrder = 9;
    this.group.add(this.line, this.dl, this.ul);
    this.group.visible = false;
  }

  /** sat and ground end points in the parent's frame; hidden when not in view. */
  update(sat: THREE.Vector3, gs: THREE.Vector3, dtWall: number) {
    const inView = tm1("gs.in_view") > 0.5;
    this.group.visible = inView;
    if (!inView) return;
    this.a.copy(sat);
    this.b.copy(gs);
    const pos = this.line.geometry.getAttribute("position") as THREE.BufferAttribute;
    pos.setXYZ(0, sat.x, sat.y, sat.z);
    pos.setXYZ(1, gs.x, gs.y, gs.z);
    pos.needsUpdate = true;
    this.line.geometry.computeBoundingSphere();
    const m = tm1("comms.margin");
    const thr = (store.params.get("limits.margin_min")?.value as number) ?? 0;
    const up = tm1("comms.link_up") > 0.5;
    const col = !up || m < thr ? 0xff6b6b : m < thr + 3 ? 0xffb347 : 0x7bd88f;
    (this.line.material as THREE.LineBasicMaterial).color.setHex(col);
    const fx = store.settings.linkFx;
    const down = fx && up && tm1("comms.tx_frac") > 0.05;
    const upl = fx && tm1("comms.ul_ok") > 0.5;
    this.dl.visible = down;
    this.ul.visible = upl;
    this.phase = (this.phase + dtWall * 0.5) % 1;
    const place = (p: THREE.Points, from: THREE.Vector3, to: THREE.Vector3) => {
      const at = p.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let k = 0; k < N; k++) {
        const f = (k / N + this.phase) % 1;
        at.setXYZ(k, from.x + (to.x - from.x) * f, from.y + (to.y - from.y) * f, from.z + (to.z - from.z) * f);
      }
      at.needsUpdate = true;
      p.geometry.computeBoundingSphere();
    };
    if (down) place(this.dl, this.a, this.b);
    if (upl) place(this.ul, this.b, this.a);
  }
}

export function marginCss(): string {
  const m = tm1("comms.margin");
  const thr = (store.params.get("limits.margin_min")?.value as number) ?? 0;
  return tm1("comms.link_up") < 0.5 || m < thr ? "#ff6b6b" : m < thr + 3 ? "#ffb347" : "#7bd88f";
}
