import { useEffect, useRef, useState } from "react";
import Fixed from "./Fixed";
import { grabFrame, SceneManager, type ViewName } from "../viewer/SceneManager";
import type { OrbitView } from "../viewer/OrbitView";
import { overlayInfo } from "../viewer/SatelliteView";
import { commandAxis, toggleManualMode, manualOn, manualKind, axisInfo, axisCmd, AXIS_COLORS } from "../lib/manual";
import { api, clearHighlight, rest, select, setHovered, setSettings, setTempAbsolute, setUi, store, tm, tm1, useVersion, type Overlay } from "../lib/store";
import { marginCss } from "../viewer/linkBeam";
import { realStatus } from "../viewer/earth";
import { camExposure } from "../viewer/CameraView";
import { DEG, fmtNum } from "../lib/format";
import { cmapGradient } from "../lib/colormap";
import GroundView from "./GroundView";
import Hotkeys from "./Hotkeys";
import Navball from "./Navball";
import { saaLevel } from "../lib/saa";
import { entityStatus } from "./Overview";
import { subsystemStates } from "../lib/states";

const TABS: [ViewName, string][] = [["orbit", "ORBIT"], ["satellite", "SATELLITE"], ["ground", "GROUND"], ["camera", "CAMERA"]];
const OVERLAYS: [Overlay, string][] = [["none", "none"], ["temp", "temperature"], ["power", "solar power"], ["illum", "illumination"], ["heat", "absorbed heat"]];

export default function Viewer() {
  const host = useRef<HTMLDivElement>(null);
  const sm = useRef<SceneManager | null>(null);
  const [view, setView] = useState<ViewName>("orbit");
  const [follow, setFollow] = useState(false);
  useVersion();

  useEffect(() => {
    const m = new SceneManager(host.current!);
    m.onPick = (id) => {
      if (id.startsWith("mtq:")) {   // phase 8: manual arrows command rotation about a body axis
        const [, a, d] = id.split(":");
        commandAxis("xyz".indexOf(a), d === "positive" ? 1 : -1);
        return;
      }
      select(id);
    };
    m.onEmpty = clearHighlight;
    m.onHover = setHovered;
    sm.current = m;
    return () => m.dispose();
  }, []);
  useEffect(() => { sm.current?.setView(view); setUi({ view }); }, [view]);
  const [mouse, setMouse] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => sm.current?.view<OrbitView>("orbit")?.setFollow(follow), [follow]);

  return (
    <div className={"viewer view-" + view + ((view === "camera" || view === "satellite") && manualOn() && store.settings.showHud && store.settings.navball ? " nb-on" : "")
      + (view === "satellite" && store.overlay !== "none" ? " legend-on" : "")}>
      <div className="view-tabs">
        {TABS.map(([k, l]) => (
          <button key={k} className={"tab" + (view === k ? " on" : "")} onClick={() => setView(k)}>{l}</button>
        ))}
      </div>
      <div className="view-host" ref={host}
        onPointerMove={(e) => { if (view === "orbit" && follow && (e.buttons & 2)) setFollow(false); }}
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); const z = store.settings.uiScale; setMouse({ x: (e.clientX - r.left) / z, y: (e.clientY - r.top) / z }); }}
        onMouseLeave={() => setMouse(null)} />
      {/* phase 19: view options as a vertical list in the top-right corner of the viewport */}
      {view !== "ground" && (
        <div className="view-opts">
          {/* phase 20: look and camera first, then what is drawn */}
          <span className="seg" title="Earth rendering: map look or realistic textures (assets/ day, night lights, clouds)">
            <button className={!store.settings.realistic ? "on" : ""} onClick={() => setSettings({ realistic: false })}>MAP</button>
            <button className={store.settings.realistic ? "on" : ""} onClick={() => setSettings({ realistic: true })}>REALISTIC</button>
          </span>
          {store.settings.realistic && realStatus.state === "missing" && (
            <span className="vt-note" title={`Not found in assets/: ${realStatus.missing.join(", ")}`}>textures missing in assets/</span>
          )}
          {store.settings.realistic && realStatus.state === "ok" && realStatus.missing.length > 0 && (
            <span className="vt-note" title={realStatus.missing.join(", ")}>{realStatus.missing.length} texture(s) missing</span>
          )}
          {store.settings.realistic && realStatus.state === "loading" && <span className="vt-note dim">loading textures…</span>}
          {view === "satellite" && (
            <span className="seg vo-cam" title="View camera. BODY: turns with the satellite. STABLE: fixed in the orbit frame (velocity right, zenith up), the satellite rotates in front of it.">
              <i className="vo-ic"><CamIcon /></i>
              <button className={!store.settings.satStable ? "on" : ""} onClick={() => setSettings({ satStable: false })}>BODY</button>
              <button className={store.settings.satStable ? "on" : ""} onClick={() => setSettings({ satStable: true })}>STABLE</button>
            </span>
          )}
          {view === "satellite" && (
            <>
              <div className="vo-row"><span className="vt-label">OVERLAY</span>
                <select className="vt-select" value={store.overlay} onChange={(e) => setUi({ overlay: e.target.value as Overlay })}>
                  {OVERLAYS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select></div>
              {store.overlay === "temp" && (
                <span className="seg" title="Relative: colours span the current min..max. Absolute: each part coloured within its own operating limits (0 = min, 1 = max).">
                  <button className={!store.tempAbsolute ? "on" : ""} onClick={() => setTempAbsolute(false)}>REL</button>
                  <button className={store.tempAbsolute ? "on" : ""} onClick={() => setTempAbsolute(true)}>ABS</button>
                </span>
              )}
              <button className={"chip" + (store.xray || store.overlay !== "none" ? " on" : "")}
                title="Translucent shell, internal blocks visible (always on with an overlay)"
                onClick={() => setUi({ xray: !store.xray })}>X-RAY</button>
            </>
          )}
          {(view === "orbit" || view === "satellite") && (
            <button className={"chip" + (store.fieldLines ? " on" : "")} title="Geomagnetic field lines"
              onClick={() => setUi({ fieldLines: !store.fieldLines })}>MAGNETIC FIELD</button>
          )}
          {view === "satellite" && (
            <>
              <button className={"chip" + (store.settings.ghost ? " on" : "")} title="ADCS ghost: the attitude the controllers believe (adcs.q_est), drawn in the true body frame, with a 3-sigma cone on its +Z"
                onClick={() => setSettings({ ghost: !store.settings.ghost })}>ADCS GHOST</button>
              <button className={"chip" + (store.settings.viewIcons ? " on" : "")} title="Subsystem icons on the satellite (state of each component; hover or click one) and the battery heater mark"
                onClick={() => setSettings({ viewIcons: !store.settings.viewIcons })}>COMPONENT ICONS</button>
              <button className={"chip" + (!store.settings.cleanSat ? " on" : "")} title="Vectors and overlays (axes, Sun / nadir / velocity vectors, torque and rate arcs, ghost, field, link). Off: only the satellite (the component icons have their own button)"
                onClick={() => setSettings({ cleanSat: !store.settings.cleanSat })}>VECTORS</button>
            </>
          )}
          {view === "orbit" && (
            <>
              <button className={"chip" + (follow ? " on" : "")} title="Keep the satellite centred (a right-button drag pans away and turns this off)" onClick={() => setFollow(!follow)}>FOLLOW SAT</button>
              <button className={"chip vo-icchip" + (store.settings.showFootprint ? " on" : "")} title="Camera (+Z) field of view on the ground, boresight and where each image was taken"
                onClick={() => setSettings({ showFootprint: !store.settings.showFootprint })}><CamIcon /> FOOTPRINT</button>
              <button className={"chip" + (store.settings.showSaa ? " on" : "")} title="South Atlantic Anomaly (approximate outline at ~500 km): higher radiation, more single-event upsets"
                onClick={() => setSettings({ showSaa: !store.settings.showSaa })}>SAA</button>
            </>
          )}
          {view === "camera" && <ArcGadget />}
        </div>
      )}
      {view === "satellite" && mouse && store.hovered && <HoverBox id={store.hovered} x={mouse.x} y={mouse.y} />}
      {view === "orbit" && <OrbitHud />}
      {view === "satellite" && <SatHud />}
      {view === "satellite" && store.overlay !== "none" && <Legend />}
      {view === "ground" && <div className="view-overlay"><GroundView /></div>}
      {view === "camera" && <CamHud />}
      {view === "camera" && store.settings.camExposureUi && <CamExposureBar />}
      {view === "camera" && <CamManual />}
      {view === "camera" && <TakePicture />}
      {(view === "camera" || view === "satellite") && <ManualKeys />}
      <Hotkeys view={view} setView={setView} />
      {(view === "camera" || view === "satellite") && manualOn() && store.settings.showHud && <Navball className={"nb-" + view} />}
    </div>
  );
}

/** Collapsible HUD box (hidden entirely with Settings > Show HUD boxes). */
function Hud({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  if (!store.settings.showHud) return null;
  return (
    <div className={"hud" + (open ? "" : " closed")}>
      <div className="hud-title" onClick={() => setOpen(!open)} title="Collapse / expand">{title} <span>{open ? "▾" : "▸"}</span></div>
      {open && children}
    </div>
  );
}

function OrbitHud() {
  useVersion();
  return (
    <Hud title="ORBIT">
      <Row k="Altitude" v={`${fmtNum(tm1("orbit.alt") / 1000)} km`} tip="Geodetic altitude (orbit.alt)" />
      <Row k="Lat / lon" v={`${(tm1("orbit.lat") * DEG).toFixed(1)}° ${(tm1("orbit.lon") * DEG).toFixed(1)}°`} tip="Sub-satellite point (orbit.lat, orbit.lon)" />
      <Row k="Inclination" v={`${(tm1("orbit.inc") * DEG).toFixed(2)}°`} tip="Osculating inclination (orbit.inc)" />
      <Row k="Beta angle" v={`${(tm1("env.beta") * DEG).toFixed(0)}°`} tip="Angle between the Sun and the orbit plane (env.beta)" />
      <Row k="Local time" v={`${fmtNum(tm1("env.lst") / 3600)} h`} tip="Mean local solar time below the satellite (env.lst)" />
      <Row k="Period" v={`${fmtNum(tm1("orbit.period") / 60)} min`} tip="Orbital period (orbit.period)" />
      <Row k="SAA" v={saaLevel(tm1("orbit.lat") * DEG, tm1("orbit.lon") * DEG) >= 0.5 ? "INSIDE" : "outside"} tip="South Atlantic Anomaly (approximate outline, display only)" />
      <div className="hud-legend">
        <span><i style={{ background: "#ffb347" }} />SC / GS</span>
        <span><i style={{ background: "#5ad1e6" }} />TRACK</span>
        <span><i style={{ background: "#4a62e0" }} />SHADOW</span>
        <span><i style={{ background: "#ff4fb8" }} />NEXT PASS</span>
        {store.settings.showFootprint && <span><i style={{ background: "#ff8c42" }} />FOOTPRINT</span>}
        <span><i style={{ background: marginCss() }} />LINK</span>
        {store.fieldLines && <span><i style={{ background: "#9dff6a" }} />B</span>}
      </div>
    </Hud>
  );
}

const vecTxt = (v: number[] | null, f: (x: number) => string) => (v ? v.map(f).join(" ") : "—");

function SatHud() {
  useVersion();
  const q = tm("att.q_bi");
  const w = tm("att.w_b");
  const md = tm("adcs.mtq_dipole");
  const tq = tm("att.tau_mtq");
  const active = store.channels.get("adcs.mode")?.enum?.[Math.round(tm1("adcs.mode"))] ?? "—";
  const b = tm("att.b_b");
  return (
    <Hud title="ATTITUDE">
      <ParamSelect id="att.model" label="Model" tip="att.model: ideal = attitude follows the target exactly; dynamic = rigid-body dynamics with magnetorquers" />
      <ParamSelect id="adcs.mode" label="ADCS mode" tip="adcs.mode: commanded ADCS mode (live); the list comes from the parameter's options" />
      <ParamSelect id="adcs.detumble_next" label="After detumble" tip="adcs.detumble_next: mode entered automatically when detumble completes (stay = keep detumbling)" />
      <TorquerSwitches compact keys />
      <Row k="Active mode" v={active} tip="adcs.mode channel: the mode the ADCS is running (can differ after an automatic transition)" />
      <Row k="Rotation rate" v={`${fmtNum(tm1("att.rate") * DEG)} °/s`} tip="att.rate: magnitude of the body angular rate (truth)" />
      <Row k="  x y z" v={vecTxt(w, (x) => (x * DEG).toFixed(2))} tip="att.w_b: body angular rate per axis, °/s (cyan arcs)" />
      <Row k="Pointing error" v={`${fmtNum(tm1("adcs.point_err") * DEG)}°`} tip="adcs.point_err: angle between the mode's primary axis and its target (0 in off/detumble)" />
      <Row k="MTQ torque" v={vecTxt(tq, (x) => fmtNum(x * 1e6, 3))} tip="att.tau_mtq: magnetorquer torque per body axis, µN·m (orange arcs; half circle = maximum m_max·|B|)" />
      <Row k="MTQ dipole" v={vecTxt(md, (x) => fmtNum(x * 1000, 3))} tip="adcs.mtq_dipole: commanded magnetic moment per axis, mA·m²" />
      {b && <Row k="Field |B|" v={`${fmtNum(Math.hypot(b[0], b[1], b[2]) * 1e6)} µT`} tip="att.b_b: geomagnetic field strength at the satellite" />}
      <Row k="Sunlight" v={`${(tm1("env.sun_fraction") * 100).toFixed(0)} %`} tip="env.sun_fraction: visible part of the solar disc" />
      <Row k="Attitude" v={vecTxt(q, (x) => x.toFixed(2))} tip="att.q_bi: quaternion w x y z rotating body vectors into the inertial frame" />
      <EstimatorChip />
      <div className="hud-legend">
        <span><i style={{ background: "#ffc14d" }} />SUN</span>
        <span><i style={{ background: "#5ad1e6" }} />NADIR / ω</span>
        <span><i style={{ background: "#d98cff" }} />VEL</span>
        <span><i style={{ background: "#ff7a3d" }} />τ MTQ</span>
        <span><i style={{ background: marginCss() }} />LINK</span>
      </div>
    </Hud>
  );
}

function Legend() {
  useVersion();
  const o = overlayInfo;
  return (
    <div className="legend">
      <div className="legend-title">{o.label} {o.unit && <span className="dim">[{o.unit}]</span>}</div>
      <div className="legend-bar" style={{ background: cmapGradient(o.map) }} />
      <div className="legend-ticks num">
        {[0, 0.25, 0.5, 0.75, 1].map((f) => <span key={f}>{fmtNum(o.min + f * (o.max - o.min), 3)}</span>)}
      </div>
      <div className="legend-note dim">grey = no value for that part</div>
    </div>
  );
}

function CamHud() {
  useVersion();
  const nadir = tm("att.nadir_b"), sun = tm("att.sun_b");
  const fov = ((store.params.get("camera.fov_h")?.value as number) ?? 0) * DEG;
  const offNadir = nadir ? Math.acos(Math.max(-1, Math.min(1, nadir[2]))) * DEG : NaN;
  const sunAng = sun ? Math.acos(Math.max(-1, Math.min(1, sun[2]))) * DEG : NaN;
  const r = tm("orbit.r_eci");
  const rho = r ? Math.asin(6378.137 / (Math.hypot(r[0], r[1], r[2]) / 1000)) * DEG : NaN;
  const inView = tm1("gs.in_view") > 0.5;
  return (
    <>
      <Hud title="CAMERA">
        <Row k="Field of view" v={`${fov.toFixed(0)}°`} tip="camera.fov_h: horizontal field of view (edit on the Camera entity)" />
        <Row k="Off nadir" v={`${offNadir.toFixed(0)}°`} tip="Angle between the boresight (+Z) and nadir" />
        <Row k="Earth disc" v={`${(rho * 2).toFixed(0)}° wide`} tip="Angular diameter of the Earth from this altitude" />
        <Row k="Sun angle" v={`${sunAng.toFixed(0)}°${sunAng < fov / 2 && tm1("env.sun_fraction") > 0 ? " IN FOV" : ""}`} tip="Angle between the boresight and the Sun" />
        <Row k="Light" v={["SUNLIT", "PENUMBRA", "UMBRA"][Math.round(tm1("env.eclipse"))] ?? "—"} tip="env.eclipse" />
        {inView && <Row k="Link margin" v={`${fmtNum(tm1("comms.margin"))} dB`} tip="comms.margin: downlink margin (link line colour)" />}
        <CamExposure />
        <div className="hud-legend"><span className="dim">view along +Z, +Y up</span></div>
      </Hud>
      <DeadzoneHud />
      <div className="cam-reticle" />
    </>
  );
}

/** phase 18: live camera check (same model as at capture, physics/camera.py): exposure and smear
 *  a picture taken now would get. Polled once a second. */
interface CamNow { iso?: number; shutter_ms?: number; exposure?: number; smear_px?: number; sun_el_deg?: number | null; mode?: string; verdict?: string }
function CamExposure() {
  const [c, setC] = useState<CamNow | null>(null);
  useEffect(() => {
    let alive = true;
    const poll = () => rest<CamNow>("GET", "/api/camera/now").then((r) => alive && setC(r)).catch(() => alive && setC(null));
    poll();
    const t = setInterval(poll, 1000);
    return () => { alive = false; clearInterval(t); };
  }, []);
  if (!c || c.iso == null) return null;
  const v = c.verdict ?? "";
  const ev = c.exposure && c.exposure > 0 ? Math.log2(c.exposure) : -Infinity;
  const evTxt = isFinite(ev) ? `${ev >= 0 ? "+" : "−"}${Math.abs(ev).toFixed(1)} EV` : "no light";
  return (
    <>
      {store.settings.camExposureUi && <>   {/* phase 26G: behind Settings > Camera exposure controls */}
      <Row k={`ISO (${c.mode === "manual" ? "manual" : "auto"})`} v={String(c.iso)} tip="camera.exposure_mode, camera.iso: sensor gain a picture taken now would use" />
      <Row k="Shutter" v={`${fmtNum(c.shutter_ms ?? 0)} ms`} tip="Exposure time a picture taken now would use" />
      <div className={/exposed/.test(v) ? "lv-amber" : ""}>
        <Row k="Exposure" v={evTxt} tip="Against a correct exposure (0 EV); camera.under_exposure / over_exposure set the limits" />
      </div>
      </>}
      <div className={/smear/.test(v) ? "lv-amber" : ""}>
        <Row k="Smear" v={`${fmtNum(c.smear_px ?? 0)} px`} tip="Image motion during the exposure, pixels (camera.smear_max is the limit)" />
      </div>
      <Row k="Sun at target" v={c.sun_el_deg == null ? "—" : `${c.sun_el_deg.toFixed(0)}°`} tip="Sun elevation where the boresight meets the Earth" />
    </>
  );
}

/** phase 26F: manual exposure, top middle of the Camera view. AUTO: camera.exposure_mode = auto. MANUAL: starts
 *  from the ISO and shutter auto uses right now, then the slider sets camera.shutter in 1/3 stops. The render
 *  follows: drawn as much brighter / darker as the manual picture would be against auto (vs_auto). */
interface CamNowX extends CamNow { vs_auto?: number | null }
function CamExposureBar() {
  useVersion();
  const [c, setC] = useState<CamNowX | null>(null);
  useEffect(() => {
    let alive = true;
    const poll = () => rest<CamNowX>("GET", "/api/camera/now").then((r) => {
      if (!alive) return;
      setC(r);
      if (r.mode !== "manual") camExposure.target = 1;
      else if (r.vs_auto != null && r.vs_auto > 0) camExposure.target = Math.min(64, Math.max(1 / 64, r.vs_auto));
    }).catch(() => {});
    poll();
    const t = setInterval(poll, 500);
    return () => { alive = false; clearInterval(t); camExposure.target = 1; };   // hidden: drawn at auto
  }, []);
  const P = (id: string) => store.params.get(id)?.value as number | undefined;
  if (!store.params.has("camera.shutter")) return null;
  const manual = store.params.get("camera.exposure_mode")?.value === "manual";
  const lo = Math.log2((P("camera.shutter_min") ?? 2e-5) * 1e3), hi = Math.log2((P("camera.shutter_max") ?? 0.1) * 1e3);
  const shMs = manual ? (P("camera.shutter") ?? 1e-3) * 1e3 : c?.shutter_ms ?? 1;
  const iso = manual ? P("camera.iso") ?? 100 : c?.iso ?? 100;
  const shTxt = shMs >= 1000 ? `${(shMs / 1000).toFixed(1)} s` : shMs >= 1 ? `${fmtNum(shMs)} ms` : `1/${Math.round(1000 / shMs)} s`;
  const ev = manual && c?.vs_auto ? Math.log2(c.vs_auto) : 0;
  const setMode = (m: boolean) => {
    if (m === manual) return;
    if (m && c?.shutter_ms) { api.setParam("camera.iso", c.iso ?? 100); api.setParam("camera.shutter", c.shutter_ms / 1e3); }
    api.setParam("camera.exposure_mode", m ? "manual" : "auto");
  };
  return (
    <div className="cam-exp" title="Camera exposure. AUTO: the camera picks ISO and shutter. MANUAL: set the shutter (1/3 stops); the view is drawn as bright as the picture would come out, against auto">
      <span className="seg">
        <button className={!manual ? "on" : ""} onClick={() => setMode(false)}>AUTO</button>
        <button className={manual ? "on" : ""} onClick={() => setMode(true)}>MANUAL</button>
      </span>
      <b className={"num cam-exp-ev" + (Math.abs(ev) > 2 ? " lv-amber" : "")}>{manual ? `${ev >= 0 ? "+" : "−"}${Math.abs(ev).toFixed(1)} EV` : "auto"}</b>
      <input type="range" min={lo} max={hi} step={1 / 3} disabled={!manual} value={Math.log2(shMs)}
        onChange={(e) => api.setParam("camera.shutter", 2 ** +e.target.value / 1e3)} />
      <span className="num cam-exp-v">{shTxt} · ISO {Math.round(iso)}</span>
    </div>
  );
}

/** phase 9: magnetorquer deadzone at a glance: authority per body axis, the angle between the
 *  rotation the controller needs and the field, and the share of it the field allows now. */
function DeadzoneHud() {
  useVersion();
  if (!store.settings.showHud || !store.channels.has("adcs.err_field_angle")) return null;
  const auth = tm("adcs.auth");
  const efa = tm1("adcs.err_field_angle") * DEG, cf = tm1("adcs.ctrl_frac") * 100, wpar = tm1("adcs.rate_along_b") * DEG;
  const inDz = tm1("adcs.in_deadzone") > 0.5;
  const col = ["#ff6b6b", "#7cff7c", "#6ba8ff"];
  return (
    <div className="hud hud-dz">
      <div className="hud-title">FIELD / DEADZONE {inDz && <span className="lv-red" style={{ marginLeft: 6 }}>IN DEADZONE</span>}</div>
      {auth && ["X", "Y", "Z"].map((a, k) => (
        <div className="hud-row" key={a} title={`Torque authority about body ${a}: share of the maximum torque the field allows about this axis right now (adcs.auth)`}>
          <span>Authority {a}</span>
          <span className="ap-auth" style={{ width: 60, marginLeft: "auto", marginRight: 6 }}><i style={{ width: `${Math.max(0, Math.min(1, auth[k])) * 100}%`, background: col[k] }} /></span>
          <b className="num"><Fixed id={`dz-auth${k}`} text={`${(auth[k] * 100).toFixed(0)}%`} /></b>
        </div>
      ))}
      <Row k="Needed axis vs B" v={`${efa.toFixed(0)}°`} tip="adcs.err_field_angle: angle between the rotation the controller needs and the field line; inside adcs.deadzone_cone it cannot be produced now" />
      <Row k="Correctable now" v={`${cf.toFixed(0)}%`} tip="adcs.ctrl_frac: share of the needed rotation the field allows right now" />
      <Row k="Spin along B" v={`${wpar.toFixed(2)}°/s`} tip="adcs.rate_along_b: rotation about the field line; no torque can remove it until the field turns" />
    </div>
  );
}

/** 2D gadget: body rate (cyan) and magnetorquer torque (orange) per axis as arcs (half circle = full scale). */
function ArcGadget() {
  useVersion();
  if (!store.settings.showHud) return null;
  const w = tm("att.w_b") ?? [0, 0, 0], tq = tm("att.tau_mtq") ?? [0, 0, 0], b = tm("att.b_b");
  const tmax = ((store.params.get("adcs.mtq_dipole")?.value as number) || 0.05) * (b ? Math.hypot(b[0], b[1], b[2]) : 0);
  const wfull = (store.settings.rateFull * Math.PI) / 180;
  const arc = (r: number, frac: number, col: string, key: string) => {
    const f = Math.max(-1, Math.min(1, isFinite(frac) ? frac : 0));
    if (Math.abs(f) < 0.005) return null;
    const a1 = -Math.PI / 2, a2 = a1 + Math.PI * f;
    const p = (a: number) => `${30 + r * Math.cos(a)},${30 + r * Math.sin(a)}`;
    const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0;
    const sweep = f > 0 ? 1 : 0;
    return (
      <g key={key}>
        <path d={`M${p(a1)} A${r},${r} 0 ${large} ${sweep} ${p(a2)}`} stroke={col} strokeWidth={2.5} fill="none" />
        <circle cx={30 + r * Math.cos(a2)} cy={30 + r * Math.sin(a2)} r={3} fill={col} />
      </g>
    );
  };
  return (
    <div className="arc-gadget" title={`Body rate (cyan, half circle = ${store.settings.rateFull} °/s, Settings) and magnetorquer torque (orange, half circle = m_max·|B|) per body axis. Sense: right-hand rule about the axis.`}>
      {[0, 1, 2].map((k) => (
        <div key={k} className="arc-cell">
          <svg viewBox="0 0 60 60" width={56} height={56}>
            <circle cx={30} cy={30} r={22} stroke="#1d272e" fill="none" />
            <circle cx={30} cy={30} r={14} stroke="#1d272e" fill="none" />
            {arc(22, w[k] / wfull, "#5ad1e6", "w")}
            {arc(14, tmax > 0 ? tq[k] / tmax : 0, "#ff7a3d", "t")}
            <text x={30} y={34} textAnchor="middle" fill="#c9d4da" fontSize={11}>{"XYZ"[k]}</text>
          </svg>
          <div className="num"><Fixed id={`arc-w${k}`} text={`${(w[k] * DEG).toFixed(2)}°/s`} /></div>
          <div className="num" style={{ color: "#ff9a5d" }}><Fixed id={`arc-t${k}`} text={`${fmtNum(tq[k] * 1e6, 3)} µN·m`} /></div>
        </div>
      ))}
    </div>
  );
}

/** Live enum parameter selector inside a HUD. */
export function ParamSelect({ id, label, tip }: { id: string; label: string; tip?: string }) {
  const p = store.params.get(id);
  if (!p || !p.options) return null;
  return (
    <div className="hud-row hud-ctl" title={tip}>
      <span>{label}</span>
      <select value={String(p.value)} onChange={(e) => api.setParam(id, e.target.value)}>
        {p.options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Row({ k, v, tip }: { k: string; v: string; tip?: string }) {
  return (
    <div className="hud-row" title={tip}><span>{k}</span><b className="num"><Fixed id={k} text={v} /></b></div>
  );
}

/** phase 7: manual magnetorquer control. The torquers are driven by clicking the curved arrows around
 *  the satellite in the Satellite view (manual mode); this shows the active ones and the mode button. */
export function TorquerSwitches({ compact = false, keys = false }: { compact?: boolean; keys?: boolean }) {
  useVersion();
  const modeP = store.params.get("adcs.mode");
  if (!modeP?.options?.includes("manual")) return null;
  const on = manualOn();
  const kind = manualKind();
  const hasKind = store.params.has("adcs.manual_kind");
  return (
    <div className={"mtq-sw" + (compact ? " compact" : "")}>
      <div className="mtq-row">
        <span>Manual {on ? kind : "off"}</span>
        {hasKind && on && (
          <span className="seg" title="adcs.manual_kind: torque = push about the axis, rate = hold a rotation rate (reaction-wheel style)">
            {["torque", "rate"].map((k) => <button key={k} className={kind === k ? "on" : ""} title={k === "rate" ? "SAS: keys / arrows command a body rate; release = hold still" : "Keys / arrows command torque"} onClick={() => api.setParam("adcs.manual_kind", k)}>{k === "rate" ? "SAS" : "TORQUE"}</button>)}
          </span>
        )}
        <button className={"chip" + (on ? " on" : "")} onClick={toggleManualMode}
          title={on ? "Leave manual mode (back to the previous mode)" : "Enter ADCS manual mode"}>MANUAL MODE</button>
      </div>
      {on && <AxisPad keys={keys} />}
    </div>
  );
}

/** Camera view looks along +Z with +Y up (screen right = -X): [negative key, positive key] per body axis.
 *  W nose up (-X), S down (+X); A left (+Y), D right (-Y); Q roll left (-Z), E roll right (+Z). */
/** phase 12: attitude estimator status, its true error and its own 1-sigma (ghost colours). */
function EstimatorChip() {
  if (!store.channels.has("adcs.est_status")) return null;
  const st = store.channels.get("adcs.est_status")?.enum?.[Math.round(tm1("adcs.est_status"))] ?? "—";
  const on = store.params.get("adcs.estimator")?.value === "estimator";
  const cls = st === "sun-aided" ? "ok" : st === "mag+gyro" ? "info" : st === "gyro-only" || st === "init" ? "warn" : "";
  return (
    <div className="est-chip" title="adcs.est_status / adcs.est_err (truth) / adcs.est_sigma (filter's own). GHOST in the toolbar draws the estimate.">
      <span className={"badge " + cls}>{on ? `EST ${st.toUpperCase()}` : "TRUTH+NOISE"}</span>
      <span className="mono">err {(tm1("adcs.est_err") * DEG).toFixed(2)}° · σ {(tm1("adcs.est_sigma") * DEG).toFixed(2)}°</span>
    </div>
  );
}

const CAM_KEYS = [["W", "S"], ["D", "A"], ["Q", "E"]];

/** phase 8: Camera view manual control, reaction-wheel style: hold a key to command a rate about that
 *  body axis, release to command zero (rate kind). */
function ManualKeys() {
  useVersion();
  useEffect(() => {
    if (!manualOn()) return;
    const map: Record<string, [number, number]> = {};
    CAM_KEYS.forEach(([n, p], k) => { map[n.toLowerCase()] = [k, -1]; map[p.toLowerCase()] = [k, 1]; });
    const held = new Set<string>();
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA")) return;
      const m = map[e.key.toLowerCase()];
      if (!m || held.has(e.key.toLowerCase())) return;
      held.add(e.key.toLowerCase());
      if (store.params.has("adcs.manual_kind") && manualKind() !== "rate") api.setParam("adcs.manual_kind", "rate");
      commandAxis(m[0], m[1], false);
    };
    const up = (e: KeyboardEvent) => {
      const m = map[e.key.toLowerCase()];
      if (!m) return;
      held.delete(e.key.toLowerCase());
      commandAxis(m[0], 0, false);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, [manualOn()]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

function CamManual() {
  useVersion();
  if (!store.settings.showHud || !store.params.get("adcs.mode")?.options?.includes("manual")) return null;
  return (
    <div className="cam-manual">
      <div className="hud-title">MANUAL (REACTION-WHEEL STYLE)</div>
      <TorquerSwitches compact keys />
      {manualOn() && (
        <div className="mtq-row" title="SAS: body rate commanded while a key is held (release = hold still)">
          <span>SAS rate</span>
          <input className="pinput set-num" type="number" min={0.1} max={20} step={0.5} value={store.settings.manualRate}
            onChange={(e) => +e.target.value > 0 && setSettings({ manualRate: +e.target.value })} /> °/s
        </div>
      )}
      {manualOn() && <div className="dim rsmall">hold W/S pitch, A/D yaw, Q/E roll; release = SAS holds still</div>}
    </div>
  );
}

/** phase 8: per-axis − / + buttons coloured like the axis triad, with error and authority indicators. */
export function AxisPad({ keys = false }: { keys?: boolean }) {
  useVersion();
  const { auth, rateErr, attErr } = axisInfo();
  const kind = manualKind();
  const KEYS = CAM_KEYS;
  return (
    <div className="axispad">
      {[0, 1, 2].map((k) => {
        const c = axisCmd(k), col = AXIS_COLORS[k];
        const au = auth ? Math.max(0, Math.min(1, auth[k])) : NaN;
        const err = kind === "rate" ? rateErr?.[k] : attErr?.[k] ?? rateErr?.[k];
        return (
          <div key={k} className="ap-row">
            <b style={{ color: col }}>{"XYZ"[k]}</b>
            {(k === 1 ? [1, -1] : [-1, 1]).map((d) => (
              <button key={d} className={c * d > 0 ? "on" : ""} style={{ borderColor: col }} onClick={() => commandAxis(k, d)}
                title={`rotate ${d < 0 ? "−" : "+"}${"XYZ"[k]}${keys ? ` (key ${KEYS[k][d < 0 ? 0 : 1]})` : ""}`}>
                {d < 0 ? "⟲" : "⟳"}{keys ? ` ${KEYS[k][d < 0 ? 0 : 1]}` : ""}</button>
            ))}
            <span className="ap-auth" title="Torque authority about this axis (adcs.auth)"><i style={{ width: `${isFinite(au) ? au * 100 : 0}%`, background: col }} /></span>
            <span className="ap-err num" title={kind === "rate" ? "Rate error (adcs.rate_err), deg/s" : "Attitude error about the axis (adcs.att_err_axis), deg"}>
              {err != null && isFinite(err) ? `${err >= 0 ? "+" : ""}${err.toFixed(1)}${kind === "rate" ? "°/s" : "°"}` : "—"}</span>
          </div>
        );
      })}
    </div>
  );
}

/** phase 7: Camera tab: take a small / large picture with the current camera frame, capture and
 *  processing progress, on-board storage. */
function TakePicture() {
  useVersion();
  const [msg, setMsg] = useState<string | null>(null);
  const shoot = async (kind: "small" | "large") => {
    const frame = grabFrame(kind === "large" ? 1280 : 480);
    try {
      const r = await rest<{ id: string | number }>("POST", "/api/ops/command",
        { command: "take_image", args: { kind, frame }, exec_met: null, via: "direct" });
      setMsg(`${kind} picture: command #${r.id}`);
    } catch {
      try {   // older sequencer without kind / frame
        const r = await rest<{ id: string | number }>("POST", "/api/ops/command",
          { command: "take_image", args: { product: kind === "large" ? "hq" : "thumb", count: 1 }, exec_met: null, via: "direct" });
        setMsg(`${kind} picture: command #${r.id} (frame not stored: backend without image store)`);
      } catch (e) { setMsg(`failed: ${(e as Error).message}`); }
    }
    setTimeout(() => setMsg(null), 6000);
  };
  const cap = tm1("ops.capturing") > 0.5, zip = tm1("ops.compressing") > 0.5;
  const sto = (store.ops as unknown as { storage?: { capacity_kb: number; used_kb: number } } | null)?.storage;
  const usedMB = sto ? sto.used_kb / 1000 : NaN, capMB = sto ? sto.capacity_kb / 1000 : 125;
  // latest image record state (stored on board / downlinking / on ground)
  const [last, setLast] = useState<{ state: string; kind: string } | null>(null);
  useEffect(() => {
    let alive = true;
    const poll = () => rest<{ state: string; kind: string }[]>("GET", "/api/images").then((r) => alive && setLast(r.length ? r[r.length - 1] : null)).catch(() => {});
    poll();
    const t = setInterval(poll, 1500);
    return () => { alive = false; clearInterval(t); };
  }, []);
  const STATE: Record<string, string> = { queued: "queued", capturing: "◉ capturing (1 s)…", compressing: "⧗ processing (20 s, full CPU)…",
    stored: "▣ stored on board", downlinking: "⇣ downlinking", on_ground: "✓ on the ground", failed: "✕ failed" };
  const status = cap ? "◉ capturing (1 s)…" : zip ? "⧗ processing (20 s, full CPU)…" : msg ?? (last ? `last ${last.kind}: ${STATE[last.state] ?? last.state}` : "");
  // phase 16: box in the bottom-right corner of the camera view (status, storage, big buttons)
  return (
    <div className="cam-box">
      <div className="cam-box-status">{status || <span className="dim">camera ready</span>}</div>
      {isFinite(usedMB) && (
        <span className="store-bar" title="On-board storage used / capacity">
          <span style={{ width: `${Math.min(100, (usedMB / capMB) * 100)}%` }} /><i>{usedMB.toFixed(2)} / {capMB.toFixed(0)} MB</i>
        </span>
      )}
      <div className="cam-box-btns">
        <button className="take-pic" disabled={cap || zip} onClick={() => shoot("small")} title="Take a small picture (current camera view)"><CamIcon /> SMALL</button>
        <button className="take-pic" disabled={cap || zip} onClick={() => shoot("large")} title="Take a large picture (current camera view)"><CamIcon /> LARGE</button>
      </div>
    </div>
  );
}

/** phase 16: small camera glyph for the picture buttons. */
function CamIcon() {
  return (
    <svg className="cam-ic" width="16" height="13" viewBox="0 0 16 13" aria-hidden="true">
      <path d="M1.5 3.5h3l1.2-2h4.6l1.2 2h3v8h-13z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="8" cy="7.3" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/** phase 6: compact status box for the part under the pointer in the Satellite view. */
function HoverBox({ id, x, y }: { id: string; x: number; y: number }) {
  const ent = store.entities.get(id);
  if (!ent) return null;
  const st = entityStatus(id);
  const ss = subsystemStates().find((s) => s.id === id);
  const tch = [...store.channels.values()].find((c) => c.id.startsWith("thermal.t.") && c.entity === id);
  const T = st?.temp ? tm1(st.temp) : tch ? tm1(tch.id) : NaN;
  return (
    <div className="hoverbox" style={{ left: x + 16, top: y + 8 }}>
      <div className="hb-name">{ent.name}</div>
      {isFinite(T) && <div><span>Temp</span><b className="num">{(T - 273.15).toFixed(1)} °C</b></div>}
      {st && <div><span>Power</span><b className={"num " + (st.power > 5e-4 ? "pos" : st.power < -5e-4 ? "neg" : "")}>{st.power > 5e-4 ? "+" : ""}{fmtNum(st.power * 1000)} mW</b></div>}
      {st && <div><span>State</span><b>{st.state}{st.aux ? ` · ${st.aux}` : ""}</b></div>}
      {ss && <div><span>Now</span><b>{ss.text}</b></div>}
      {ss?.alarm ? <div><span>Alarm</span><b className={ss.alarm === 2 ? "lv-red" : "lv-amber"}>{ss.alarm === 2 ? "outside limits" : "near limit"}</b></div> : null}
    </div>
  );
}
