// Curved (arc) vectors around the body axes, drawn as tubes. The arc angle encodes
// magnitude (half circle = full scale); the cone shows the sense of rotation
// (right-hand rule about the axis). Phase 7: rotation and torque arcs start from
// the same point, so a torque opposing the rotation is drawn going the other way.
// Static: only the length changes.
import * as THREE from "three";
import { makeLabel } from "./OrbitView";

class ArcCurve extends THREE.Curve<THREE.Vector3> {
  constructor(private u: THREE.Vector3, private v: THREE.Vector3, private R: number, private a0: number, private span: number) { super(); }
  getPoint(t: number, out = new THREE.Vector3()) {
    const a = this.a0 + this.span * t;
    return out.copy(this.u).multiplyScalar(this.R * Math.cos(a)).addScaledVector(this.v, this.R * Math.sin(a));
  }
}

export class ArcVector {
  readonly group = new THREE.Group();
  private tube: THREE.Mesh;
  private head: THREE.Mesh;
  private label: THREE.Sprite;
  private u: THREE.Vector3;
  private v: THREE.Vector3;
  private last = NaN;
  private mat: THREE.MeshBasicMaterial;

  /** axis 0/1/2 = body X/Y/Z; the arc lies in the plane normal to it at `offset` along it. */
  constructor(axis: number, private radius: number, offset: number, color: number, text: string, private thick = 0.8) {
    const ax = new THREE.Vector3().setComponent(axis, 1);
    this.u = new THREE.Vector3().setComponent((axis + 1) % 3, 1);
    this.v = ax.clone().cross(this.u); // u x v = axis
    this.mat = new THREE.MeshBasicMaterial({ color, depthTest: false, transparent: true, opacity: 0.95 });
    this.tube = new THREE.Mesh(new THREE.BufferGeometry(), this.mat);
    this.head = new THREE.Mesh(new THREE.ConeGeometry(thick * 2.6, thick * 7, 12), this.mat);
    this.label = makeLabel(text, "#" + new THREE.Color(color).getHexString(), 10);
    this.tube.renderOrder = this.head.renderOrder = 21;
    this.group.add(this.tube, this.head, this.label);
    this.group.position.copy(ax.multiplyScalar(offset));
    this.group.visible = false;
  }

  /** frac: signed magnitude, 1 = full scale (half circle). */
  set(frac: number, _dtWall = 0) {
    if (!isFinite(frac) || Math.abs(frac) < 0.005) { this.group.visible = false; this.last = NaN; return; }
    this.group.visible = true;
    const f = Math.max(-1, Math.min(1, frac));
    if (Math.abs(f - this.last) < 0.004) return;
    this.last = f;
    const span = Math.PI * f;
    const curve = new ArcCurve(this.u, this.v, this.radius, 0, span);
    this.tube.geometry.dispose();
    this.tube.geometry = new THREE.TubeGeometry(curve, 40, this.thick, 6, false);
    const tip = curve.getPoint(1);
    const tangent = curve.getTangent(1).normalize();
    this.head.position.copy(tip);
    this.head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    this.label.position.copy(curve.getPoint(0.5).multiplyScalar(1.22));
  }
}
