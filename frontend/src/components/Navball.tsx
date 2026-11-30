// Phase 12: KSP-style navball for manual ADCS mode. The ball is fixed in the orbit frame
// (sky = away from the Earth, ground = towards it, heading 0 = prograde, 90 = orbit normal)
// and seen along the camera / thrust axis +Z (centre marker); screen up = body +Y,
// screen right = body -X. Markers: prograde / retrograde, normal / anti-normal, radial
// out / in (zenith / nadir), Sun, ground station. Markers behind the ball are not drawn.
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsRelBody, pose } from "../lib/pose";
import { store, tm } from "../lib/store";

const SIZE = 150;

export default function Navball({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let raf = 0, last = 0;
    const img = new ImageData(SIZE, SIZE);
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 66) return;           // ~15 fps
      last = now;
      const cv = ref.current;
      if (!cv) return;
      const g = cv.getContext("2d")!;
      const P = pose();
      if (!P.ok) return;
      const up = P.nadirB.clone().negate();                       // radial out, body
      const pro = P.velB.clone().addScaledVector(up, -P.velB.dot(up)).normalize();   // horizontal prograde
      const nml = up.clone().cross(pro).normalize();               // orbit normal (r x v)
      const h = SIZE / 2, d = img.data;
      // phase 25: with translucent bars the ball is see-through too (its lines a little less);
      // the markers and arrows drawn on top stay opaque
      const bo = store.settings.barOpacity ?? 0;
      const aBall = bo > 0 ? Math.round(255 * Math.max(0.2, bo * 0.7)) : 255, aLine = bo > 0 ? Math.round(255 * Math.min(1, Math.max(0.3, bo) + 0.35)) : 255;   // a bit more see-through than the bars
      for (let j = 0; j < SIZE; j++) {
        const sy = (h - j - 0.5) / h;
        for (let i = 0; i < SIZE; i++) {
          const sx = (i + 0.5 - h) / h;
          const r2 = sx * sx + sy * sy;
          const k = (j * SIZE + i) * 4;
          if (r2 > 1) { d[k + 3] = 0; continue; }
          const bx = -sx, by = sy, bz = Math.sqrt(1 - r2);
          const e = bx * up.x + by * up.y + bz * up.z;                // sin(elevation)
          const el = Math.asin(Math.max(-1, Math.min(1, e))) * 57.2958;
          const hd = Math.atan2(bx * nml.x + by * nml.y + bz * nml.z, bx * pro.x + by * pro.y + bz * pro.z) * 57.2958;
          const shade = 0.55 + 0.45 * bz;
          let R: number, G: number, B: number;
          if (e >= 0) { R = 40; G = 110; B = 175; } else { R = 125; G = 82; B = 45; }
          const lineE = Math.abs(el - Math.round(el / 30) * 30) < 0.9;
          const lineH = Math.abs(hd - Math.round(hd / 45) * 45) < 0.9 * Math.max(1, 1 / Math.max(0.15, Math.cos(el / 57.2958)));
          const onLine = Math.abs(el) < 1.2 || lineE || lineH;
          if (Math.abs(el) < 1.2) { R = G = B = 235; } else if (lineE) { R += 60; G += 60; B += 60; } else if (lineH) { R += 30; G += 30; B += 30; }
          d[k] = Math.min(255, R * shade); d[k + 1] = Math.min(255, G * shade); d[k + 2] = Math.min(255, B * shade); d[k + 3] = onLine ? aLine : aBall;
        }
      }
      g.putImageData(img, 0, 0);
      const mark = (v: THREE.Vector3 | null, label: string, color: string, kind: "o" | "x" | "t" | "v" | "s" | "g") => {
        if (!v || v.lengthSq() < 1e-12) return;
        const u = v.clone().normalize();
        if (u.z < 0) return;
        const x = h + -u.x * h, y = h - u.y * h;
        g.strokeStyle = color; g.fillStyle = color; g.lineWidth = 1.6;
        g.beginPath();
        if (kind === "o" || kind === "x") { g.arc(x, y, 6, 0, 2 * Math.PI); }
        if (kind === "x") { g.moveTo(x - 4, y - 4); g.lineTo(x + 4, y + 4); g.moveTo(x + 4, y - 4); g.lineTo(x - 4, y + 4); }
        if (kind === "o") { g.moveTo(x, y - 6); g.lineTo(x, y - 10); g.moveTo(x - 6, y); g.lineTo(x - 10, y); g.moveTo(x + 6, y); g.lineTo(x + 10, y); }
        if (kind === "t") { g.moveTo(x, y - 7); g.lineTo(x + 6, y + 5); g.lineTo(x - 6, y + 5); g.closePath(); }
        if (kind === "v") { g.moveTo(x, y + 7); g.lineTo(x + 6, y - 5); g.lineTo(x - 6, y - 5); g.closePath(); }
        if (kind === "s") { g.arc(x, y, 5, 0, 2 * Math.PI); g.fill(); }
        if (kind === "g") { g.rect(x - 5, y - 5, 10, 10); }
        g.stroke();
        g.font = "9px ui-monospace, monospace";
        g.fillText(label, x + 9, y + 3);
      };
      mark(P.velB, "PRO", "#b8ff6a", "o");
      mark(P.velB.clone().negate(), "RETRO", "#b8ff6a", "x");
      mark(nml, "NML", "#e17bff", "t");
      mark(nml.clone().negate(), "ANML", "#e17bff", "v");
      mark(up, "RAD+", "#5ad1e6", "o");
      mark(P.nadirB, "NADIR", "#5ad1e6", "x");
      mark(P.sunB, "SUN", "#ffd27a", "s");
      mark(gsRelBody(P), "GS", "#ffb347", "g");
      // phase 15: from the centre, where the nose (+Z) is turning (body rate, cyan) and the
      // angular acceleration the magnetorquers give it (orange); roll about +Z as small arcs.
      // Lengths: rate vs Settings > rotation arc full scale; acceleration vs the most the
      // torquers can give (m_max |B| / smallest inertia), square-root scaled.
      const w = tm("att.w_b"), tq = tm("att.tau_mtq"), bb = tm("att.b_b");
      const arrow = (vx: number, vy: number, frac: number, col: string) => {
        const L = Math.hypot(vx, vy);
        if (L < 1e-15 || frac < 0.02) return;
        const r = h * 0.85 * Math.min(1, frac);
        const ex = h + (vx / L) * r, ey = h - (vy / L) * r;
        const ang = Math.atan2(-(vy / L), vx / L);
        g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.2;
        g.beginPath(); g.moveTo(h, h); g.lineTo(ex, ey); g.stroke();
        g.beginPath(); g.moveTo(ex, ey);
        g.lineTo(ex - 7 * Math.cos(ang - 0.45), ey - 7 * Math.sin(ang - 0.45));
        g.lineTo(ex - 7 * Math.cos(ang + 0.45), ey - 7 * Math.sin(ang + 0.45));
        g.closePath(); g.fill();
      };
      const rollArc = (v: number, frac: number, col: string, rad: number) => {
        if (Math.abs(frac) < 0.02) return;
        const a0 = -Math.PI / 2, a1 = a0 - Math.sign(v) * Math.min(1, Math.abs(frac)) * Math.PI * 0.9;   // CCW on screen = +roll
        g.strokeStyle = col; g.lineWidth = 2;
        g.beginPath(); g.arc(h, h, rad, Math.min(a0, a1), Math.max(a0, a1)); g.stroke();
        g.beginPath(); g.arc(h + rad * Math.cos(a1), h + rad * Math.sin(a1), 2.5, 0, 2 * Math.PI); g.fillStyle = col; g.fill();
      };
      if (w) {
        const full = (store.settings.rateFull * Math.PI) / 180;
        // nose motion = w x z = (wy, -wx, 0) body; screen x = -body x, screen y = body y
        const vx = -w[1], vy = -w[0];
        arrow(vx, vy, Math.hypot(vx, vy) / full, "#5ad1e6");
        rollArc(w[2], w[2] / full, "#5ad1e6", 22);
      }
      if (tq && bb) {
        const I = (store.params.get(store.params.get("sc.deployed")?.value === false ? "sc.inertia_stowed" : "sc.inertia_deployed")?.value as number[] | undefined) ?? [1.6e-4, 0, 0, 0, 1.5e-4, 0, 0, 0, 1.8e-4];
        const Mi = new THREE.Matrix3().set(I[0], I[1], I[2], I[3], I[4], I[5], I[6], I[7], I[8]).invert();
        const al = new THREE.Vector3(tq[0], tq[1], tq[2]).applyMatrix3(Mi);
        const mmax = Number(store.params.get("adcs.mtq_dipole")?.value ?? 0.05);
        const amax = (mmax * Math.hypot(bb[0], bb[1], bb[2])) / Math.min(I[0], I[4], I[8]);
        if (amax > 0) {
          const vx = -al.y, vy = -al.x;
          arrow(vx, vy, Math.sqrt(Math.hypot(vx, vy) / amax), "#ff8c42");
          rollArc(al.z, Math.sign(al.z) * Math.sqrt(Math.abs(al.z) / amax), "#ff8c42", 28);
        }
      }
      // centre: the +Z axis
      g.strokeStyle = "#ffb347"; g.lineWidth = 2;
      g.beginPath(); g.moveTo(h - 18, h); g.lineTo(h - 6, h); g.lineTo(h, h + 6); g.lineTo(h + 6, h); g.lineTo(h + 18, h); g.stroke();
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (!store.settings.navball) return null;
  return (
    <div className={"navball " + className} title="Navball (orbit frame seen along +Z; up = body +Y). Sky = away from the Earth. Heading 0 = prograde, 90 = orbit normal. Cyan arrow / arc: where the nose is turning (body rate; arc = roll about +Z). Orange: angular acceleration from the magnetorquers (square-root scale).">
      <canvas ref={ref} width={SIZE} height={SIZE} />
    </div>
  );
}
