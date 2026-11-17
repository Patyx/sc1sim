// Sky view from Gliwice: polar az/el plot (zenith in the centre, horizon at the
// rim), compass, elevation rings, the current/next pass track, the satellite,
// the Sun, the Yagi pointing direction with its beam cone, and readouts.
import { useEffect, useRef, useState } from "react";
import { rest, store, tm1, useVersion } from "../lib/store";
import { DEG, fmtDur, fmtNum, fmtUtc } from "../lib/format";
import { levelClass, levelOf } from "../lib/alarms";
import type { Pass } from "../lib/types";
import { DownlinkItems, Gallery } from "./Downlink";

interface Sky { t: number; pass: (Pass & { track: [number, number, number][] }) | null; next: Pass | null; sun: { az: number; el: number } | null }

export default function GroundView() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [sky, setSky] = useState<Sky | null>(null);
  const skyRef = useRef<Sky | null>(null);
  skyRef.current = sky;

  useEffect(() => {
    let alive = true;
    const poll = () => rest<Sky>("GET", "/api/sky").then((d) => alive && setSky(d)).catch(() => {});
    poll();
    const id = setInterval(poll, 3000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  useEffect(() => {
    let raf = 0, last = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (now - last < 100) return;
      last = now;
      const cv = ref.current;
      if (!cv) return;
      const dpr = window.devicePixelRatio || 1;
      const W = cv.clientWidth, H = cv.clientHeight;
      if (cv.width !== W * dpr || cv.height !== H * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
      const g = cv.getContext("2d")!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = "#05080b";
      g.fillRect(0, 0, W, H);
      // phase 8: keep the sky disc clear of the status box (top left, 250 px wide)
      const R = Math.min(W - 270, H) / 2 - 36, cx = Math.max(W / 2, 262 + R + 24), cy = H / 2 + 6;
      const xy = (az: number, el: number): [number, number] => {
        const r = R * (1 - Math.max(-5 / 90, el / (Math.PI / 2)));
        return [cx + r * Math.sin(az), cy - r * Math.cos(az)];
      };
      // sky disc
      const grd = g.createRadialGradient(cx, cy, 0, cx, cy, R);
      grd.addColorStop(0, "#0b1620");
      grd.addColorStop(1, "#08111a");
      g.fillStyle = grd;
      g.beginPath(); g.arc(cx, cy, R, 0, 2 * Math.PI); g.fill();
      // elevation rings
      g.font = "10px ui-monospace, Consolas, monospace";
      for (const e of [0, 15, 30, 45, 60, 75]) {
        g.strokeStyle = e === 0 ? "#3a5866" : "#1a2a33";
        g.lineWidth = e === 0 ? 1.5 : 1;
        g.beginPath(); g.arc(cx, cy, R * (1 - e / 90), 0, 2 * Math.PI); g.stroke();
        if (e) { g.fillStyle = "#3b4a53"; g.fillText(`${e}°`, cx + 3, cy - R * (1 - e / 90) + 11); }
      }
      // minimum elevation mask
      const me = store.slow?.gs.min_elev ?? 0;
      g.strokeStyle = "rgba(255,179,71,0.35)";
      g.setLineDash([4, 4]);
      g.beginPath(); g.arc(cx, cy, R * (1 - me / (Math.PI / 2)), 0, 2 * Math.PI); g.stroke();
      g.setLineDash([]);
      // azimuth spokes + compass
      for (let a = 0; a < 360; a += 30) {
        const [x, y] = xy((a * Math.PI) / 180, 0);
        g.strokeStyle = "#16242c";
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(x, y); g.stroke();
        const [lx, ly] = [cx + (R + 16) * Math.sin((a * Math.PI) / 180), cy - (R + 16) * Math.cos((a * Math.PI) / 180)];
        g.fillStyle = a % 90 === 0 ? "#ffb347" : "#4c5d66";
        g.font = a % 90 === 0 ? "bold 13px Bahnschrift, sans-serif" : "10px ui-monospace, monospace";
        g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText(a % 90 === 0 ? ["N", "E", "S", "W"][a / 90] : `${a}`, lx, ly);
      }
      g.textAlign = "left"; g.textBaseline = "alphabetic";
      const s = skyRef.current;
      const t = store.state?.t ?? 0;
      // pass track
      if (s?.pass) {
        const tr = s.pass.track;
        g.lineWidth = 2;
        for (let i = 1; i < tr.length; i++) {
          if (tr[i][2] < -0.09 && tr[i - 1][2] < -0.09) continue;
          g.strokeStyle = tr[i][0] < t ? "rgba(90,209,230,0.35)" : "#5ad1e6";
          const [x0, y0] = xy(tr[i - 1][1], tr[i - 1][2]);
          const [x1, y1] = xy(tr[i][1], tr[i][2]);
          g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        }
        g.lineWidth = 1;
        // phase 8: a dot every minute along the track (interpolated between table points)
        g.fillStyle = "#c9f4ff";
        for (let tm_ = Math.ceil(s.pass.aos / 60) * 60; tm_ <= s.pass.los; tm_ += 60) {
          const i = tr.findIndex((p) => p[0] >= tm_);
          if (i <= 0) continue;
          const f = (tm_ - tr[i - 1][0]) / (tr[i][0] - tr[i - 1][0]);
          let daz = tr[i][1] - tr[i - 1][1];
          if (daz > Math.PI) daz -= 2 * Math.PI; else if (daz < -Math.PI) daz += 2 * Math.PI;
          const [x, y] = xy(tr[i - 1][1] + daz * f, tr[i - 1][2] + (tr[i][2] - tr[i - 1][2]) * f);
          g.beginPath(); g.arc(x, y, 2.2, 0, 2 * Math.PI); g.fill();
        }
        // AOS / LOS / TCA marks
        const mark = (az: number, el: number, txt: string) => {
          const [x, y] = xy(az, el);
          g.fillStyle = "#5ad1e6";
          g.beginPath(); g.arc(x, y, 3, 0, 2 * Math.PI); g.fill();
          g.fillStyle = "#8fb8c4"; g.font = "10px ui-monospace, monospace";
          g.fillText(txt, x + 6, y - 4);
        };
        mark(s.pass.aos_az, me, `AOS ${fmtUtc(s.pass.aos, false)}`);
        mark(s.pass.los_az, me, `LOS ${fmtUtc(s.pass.los, false)}`);
        mark(s.pass.tca_az, s.pass.max_el, `TCA ${(s.pass.max_el * DEG).toFixed(0)}°`);
      }
      // Sun
      if (s?.sun) {
        const [x, y] = xy(s.sun.az, s.sun.el);
        if (s.sun.el > -5 / DEG) {
          g.fillStyle = "#ffd27a";
          g.beginPath(); g.arc(x, y, 7, 0, 2 * Math.PI); g.fill();
          g.fillText("SUN", x + 10, y + 4);
        } else {
          g.fillStyle = "#5a5040"; g.font = "10px ui-monospace, monospace";
          g.fillText(`SUN below horizon (${(s.sun.el * DEG).toFixed(0)}°)`, 10, H - 10);
        }
      }
      // Yagi beam cone and boresight
      const raz = tm1("comms.rot_az"), rel = tm1("comms.rot_el");
      const bw = (store.params.get("gs.rf.beamwidth")?.value as number) ?? 0.6;
      if (isFinite(raz) && isFinite(rel)) {
        g.fillStyle = "rgba(255,179,71,0.12)";
        g.strokeStyle = "rgba(255,179,71,0.6)";
        g.beginPath();
        // cone outline: points at angular distance bw/2 around the boresight
        const b = [Math.cos(rel) * Math.sin(raz), Math.cos(rel) * Math.cos(raz), Math.sin(rel)];
        const up = Math.abs(b[2]) > 0.95 ? [0, 1, 0] : [0, 0, 1];
        const e1 = norm(cross(up, b)), e2 = cross(b, e1);
        for (let k = 0; k <= 48; k++) {
          const ph = (k / 48) * 2 * Math.PI, c = Math.cos(bw / 2), sn = Math.sin(bw / 2);
          const v = [0, 1, 2].map((i) => c * b[i] + sn * (Math.cos(ph) * e1[i] + Math.sin(ph) * e2[i]));
          const [x, y] = xy(Math.atan2(v[0], v[1]), Math.asin(Math.max(-1, Math.min(1, v[2]))));
          if (k === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.fill(); g.stroke();
        const [x, y] = xy(raz, rel);
        g.strokeStyle = "#ffb347"; g.lineWidth = 2;
        g.beginPath(); g.moveTo(x - 7, y); g.lineTo(x + 7, y); g.moveTo(x, y - 7); g.lineTo(x, y + 7); g.stroke();
        g.lineWidth = 1;
        g.fillStyle = "#ffb347"; g.font = "10px ui-monospace, monospace";
        g.fillText("YAGI", x + 9, y + 12);
      }
      // satellite (live)
      const az = tm1("gs.az"), el = tm1("gs.el");
      if (isFinite(az) && el > -5 / DEG) {
        const [x, y] = xy(az, el);
        const inv = tm1("gs.in_view") > 0.5;
        g.fillStyle = inv ? "#7bd88f" : "#66767f";
        g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x + 7, y); g.lineTo(x, y + 7); g.lineTo(x - 7, y); g.closePath(); g.fill();
        g.fillText("SC-1", x + 9, y - 6);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="groundview">
      <canvas ref={ref} />
      <GroundHud sky={sky} />
      <div className="gv-right"><div className="pgroup-name">DOWNLINK</div><DownlinkItems max={4} /><Gallery /></div>
    </div>
  );
}

function cross(a: number[], b: number[]) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function norm(a: number[]) { const n = Math.hypot(a[0], a[1], a[2]) || 1; return a.map((x) => x / n); }

function GroundHud({ sky }: { sky: Sky | null }) {
  useVersion();
  const inView = tm1("gs.in_view") > 0.5;
  const t = store.state?.t ?? 0;
  const p = sky?.pass;
  const m = tm1("comms.margin");
  return (
    <div className="hud">
      <Row k="STATUS" v={inView ? "IN VIEW" : p ? `AOS in ${fmtDur(p.aos - t)}` : "—"} />
      <Row k="AZ / EL" v={`${(tm1("gs.az") * DEG).toFixed(0)}° / ${(tm1("gs.el") * DEG).toFixed(1)}°`} />
      <Row k="RANGE" v={`${fmtNum(tm1("gs.range") / 1000)} km`} />
      <Row k="DOPPLER" v={`${fmtNum(tm1("gs.doppler") / 1000)} kHz`} />
      <Row k="MARGIN" v={`${fmtNum(m)} dB`} cls={levelClass(levelOf("comms.margin", m))} />
      <Row k="SF" v={`SF${tm1("comms.sf").toFixed(0)}${tm1("comms.link_up") > 0.5 ? " · LINK" : ""}`} />
      <Row k="ROTATOR" v={`${(tm1("comms.rot_az") * DEG).toFixed(0)}° / ${(tm1("comms.rot_el") * DEG).toFixed(0)}° ${store.channels.get("comms.rot_state")?.enum?.[Math.round(tm1("comms.rot_state"))] ?? ""}`} />
      <Row k="ROT SPEED" v={`${(tm1("comms.rot_az_rate") * DEG).toFixed(1)} / ${(tm1("comms.rot_el_rate") * DEG).toFixed(1)} °/s`} />
      <Row k="POINT ERR" v={`${(tm1("comms.point_err") * DEG).toFixed(1)}°`} />
      {p && <Row k="PASS" v={`${fmtUtc(p.aos, false)}–${fmtUtc(p.los, false)} max ${(p.max_el * DEG).toFixed(0)}°`} />}
      <div className="hud-legend">
        <span><i style={{ background: "#5ad1e6" }} />PASS TRACK</span>
        <span><i style={{ background: "#ffb347" }} />YAGI + BEAM</span>
        <span><i style={{ background: "#ffd27a" }} />SUN</span>
      </div>
    </div>
  );
}

function Row({ k, v, cls = "" }: { k: string; v: string; cls?: string }) {
  return <div className="hud-row"><span>{k}</span><b className={"num " + cls}>{v}</b></div>;
}
