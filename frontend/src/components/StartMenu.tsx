// Start menu (phase 14 redesign): one large window, no sub-menus. Left: a live 3D scene
// (Earth limb, stars, aurora, the satellite with its wings open) under the title. Right:
// continue / resume, a new mission with every field visible, save, and the saved sessions.
// Endpoints: /api/mission/new, /api/saves (phase 7); a new mission falls back to a restart.
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { api, rest, setUi, store, tm1, useVersion } from "../lib/store";
import { DEG, fmtMet } from "../lib/format";
import { createEarth, makeStars, RE_KM, setMaxTextureSize } from "../viewer/earth";
import { buildPrimitives, frontTex, loadFrontTexture } from "../viewer/satModel";
import { AppButtons } from "./TopBar";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import "@fontsource/orbitron/600.css";     // phase 22: logo lettering (OFL, bundled)
import type { Param } from "../lib/types";

interface Save { name: string; saved_wall?: string; saved_unix?: number; met?: number; utc?: string; mode?: string; auto?: boolean; size_bytes?: number }

export default function StartMenu() {
  useVersion();
  const [saves, setSaves] = useState<Save[] | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [name, setName] = useState("");
  const pv = (id: string, d: number) => (typeof store.params.get(id)?.value === "number" ? (store.params.get(id)!.value as number) : d);
  const [f, setF] = useState({
    alt: String(Math.round(pv("orbit.altitude", 525000) / 1000)), spec: "ltan" as "ltan" | "beta",
    inc: String(+(pv("orbit.inclination", 97.5 / DEG) * DEG).toFixed(2)), sso: true, ltan: String(+(pv("orbit.ltan", 37800) / 3600).toFixed(2)),
    beta: "20", side: "day", epoch: String(store.params.get("mission.epoch")?.value ?? "2027-01-01T00:00:00Z"),
    seed: String(store.params.get("mission.seed")?.value ?? 1), start: "stowed",
  });
  const refresh = () => rest<Save[] | { saves: Save[] }>("GET", "/api/saves")
    .then((r) => setSaves(Array.isArray(r) ? r : r.saves ?? [])).catch(() => setSaves(null));
  useEffect(() => { refresh(); }, []);
  const err = (e: unknown, what: string) => {
    const m = String((e as Error).message);
    setMsg(m === "404" || m === "405" ? `${what}: not available on this server` : `${what}: ${m}`);
  };
  const close = () => setUi({ menuOpen: false });
  // phase 25: Launch with cinematic: the new mission waits (paused) while the cinematic plays
  const startCine = () => { api.control({ paused: true }); setUi({ cinematic: true, cineResume: true }); };
  const newSim = async (cine = false) => {
    const body: Record<string, unknown> = {
      orbit_mode: f.spec, altitude_km: +f.alt, epoch: f.epoch, seed: +f.seed, deployed: f.start === "deployed",
      inclination_deg: f.sso ? null : +f.inc,
      ...(f.spec === "ltan" ? { ltan_h: +f.ltan } : { beta_deg: +f.beta, beta_side: f.side }),
      ...(f.sso ? { overrides: { "orbit.sso_auto": true } } : { overrides: { "orbit.sso_auto": false } }),
    };
    try {
      await rest("POST", "/api/mission/new", body);
      close();
      if (cine) startCine();
    } catch (e) {
      if (String((e as Error).message) === "404" && f.spec === "ltan") {
        const ov: Record<string, unknown> = {
          "orbit.init_mode": "ltan", "orbit.altitude": +f.alt * 1000, "orbit.sso_auto": f.sso, "orbit.ltan": +f.ltan * 3600,
          "mission.epoch": f.epoch, "mission.seed": +f.seed,
        };
        if (!f.sso) ov["orbit.inclination"] = +f.inc / DEG;
        if (store.params.has("ops.start_deployed")) ov["ops.start_deployed"] = f.start === "deployed";
        const r = await api.restart(ov as Record<string, never>);
        if (r.ok) { close(); if (cine) startCine(); } else setMsg(`new simulation: ${r.error}`);
      } else err(e, "new simulation");
    }
  };
  const act = async (fn: () => Promise<unknown>, what: string, closeAfter = true) => {
    try { await fn(); setMsg(null); refresh(); if (closeAfter) close(); } catch (e) { err(e, what); }
  };
  const inp = (k: keyof typeof f, w = 80, dim = false) => (
    <input className={"pinput sm2-in" + (dim ? " off" : "")} style={{ width: w }} value={String(f[k])} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
  );
  const st = store.state;
  const opsMode = store.ops ? store.ops.modes.find((m) => m.id === store.ops!.mode)?.name ?? store.ops.mode : null;
  return (
    <div className="modal-bg sm2-bg" onClick={close}>
      <div className="sm2" onClick={(e) => e.stopPropagation()}>
        <div className="sm2-hero">
          <HeroScene />
          <div className="sm2-title">
            {/* phase 22: logo lettering with the three bars, no background */}
            <h1 className="sm2-logo">SPACECOFFEE-1</h1>
            <div className="sm2-bars"><i /><i /><i /></div>
            <h2>MISSION SIMULATOR</h2>
          </div>
          <div className="sm2-status mono">
            {st ? <>MET {fmtMet(st.met)} · {opsMode ? opsMode.toUpperCase() : "—"} · β {(tm1("env.beta") * DEG).toFixed(1)}° · {st.paused ? "PAUSED" : `${st.warp}×`}</> : "connecting…"}
          </div>
        </div>
        <div className="sm2-side">
          <div className="sm2-tools">
            <AppButtons inMenu />
            <button className="sm2-x" title="Close" onClick={close}>✕</button>
          </div>
          <button className="sm2-big primary" onClick={close}>▶ CONTINUE<span>back to the running mission</span></button>
          <button className="sm2-big" onClick={() => act(() => rest("POST", "/api/saves/resume"), "resume")}>⟲ RESUME AUTOSAVE<span>latest automatic save</span></button>
          <button className="sm2-big" onClick={() => setUi({ cinematic: true })}>▶ LAUNCH CINEMATIC<span>90 s: second-stage cutoff and deployment (Esc to skip)</span></button>

          <div className="sm2-card">
            <div className="sm2-h">NEW MISSION</div>
            <div className="sm2-grid">
              <span>Altitude</span><span>{inp("alt", 70)} <i>km</i></span>
              <span>Orbit by</span>
              <span className="seg">
                <button className={f.spec === "ltan" ? "on" : ""} onClick={() => setF({ ...f, spec: "ltan" })}>LTAN</button>
                <button className={f.spec === "beta" ? "on" : ""} onClick={() => setF({ ...f, spec: "beta" })}>BETA</button>
              </span>
              <span className={f.spec !== "ltan" ? "off" : ""}>LTAN</span><span>{inp("ltan", 70, f.spec !== "ltan")} <i>h</i></span>
              <span className={f.spec !== "beta" ? "off" : ""}>Beta</span>
              <span>{inp("beta", 70, f.spec !== "beta")} <i>°</i>
                <span className={"seg" + (f.spec !== "beta" ? " off" : "")} title="day: LTAN 6..18 h; night: the other node">
                  <button className={f.side === "day" ? "on" : ""} onClick={() => setF({ ...f, side: "day" })}>DAY</button>
                  <button className={f.side === "night" ? "on" : ""} onClick={() => setF({ ...f, side: "night" })}>NIGHT</button>
                </span></span>
              <span>Inclination</span>
              <span><label className="sm2-chk"><input type="checkbox" checked={f.sso} onChange={(e) => setF({ ...f, sso: e.target.checked })} /> sun-synchronous</label>
                {!f.sso && <>{inp("inc", 60)} <i>°</i></>}</span>
              <span>Epoch</span><span>{inp("epoch", 190)} <i>UTC</i></span>
              <span>Seed</span><span>{inp("seed", 70)}</span>
              <span>Start</span>
              <span className="seg">
                <button className={f.start === "stowed" ? "on" : ""} onClick={() => setF({ ...f, start: "stowed" })}>STOWED</button>
                <button className={f.start === "deployed" ? "on" : ""} onClick={() => setF({ ...f, start: "deployed" })}>DEPLOYED</button>
              </span>
            </div>
            <div className="sm2-launch-row">
              <button className="sm2-big launch" onClick={() => newSim()}>▲ LAUNCH<span>current parameter set is kept</span></button>
              <button className="sm2-big launch cine-btn" title="Launch, play the 90 s cinematic (the mission waits, paused), then fade into the live view" onClick={() => newSim(true)}>▲ WITH CINEMATIC<span>90 s, then live</span></button>
            </div>
          </div>

          <div className="sm2-card">
            <div className="sm2-h">SESSIONS</div>
            <div className="sm2-save">
              <input className="pinput" placeholder="save the running mission as…" value={name} onChange={(e) => setName(e.target.value)} />
              <button className="btn" disabled={!name.trim()} onClick={() => act(() => rest("POST", "/api/saves", { name: name.trim() }), "save", false)}>SAVE</button>
            </div>
            <div className="sm2-list">
              {saves === null && <div className="dim rsmall">Saved sessions not available on this server.</div>}
              {(saves ?? []).map((s) => (
                <div key={s.name} className="sm2-item">
                  <div className="sm2-item-t">
                    <b>{s.name}</b>{s.auto ? <span className="dim"> auto</span> : null}
                    <div className="dim mono rsmall">{(s.saved_wall ?? "").replace("T", " ").slice(0, 16)}{s.met != null ? ` · MET ${fmtMet(s.met)}` : ""}{s.mode ? ` · ${s.mode}` : ""}</div>
                  </div>
                  <button className="chip" onClick={() => act(() => rest("POST", `/api/saves/${encodeURIComponent(s.name)}/load`), "load")}>LOAD</button>
                  <button className="chip" title="Delete" onClick={() => confirm(`Delete '${s.name}'?`) && act(() => rest("DELETE", `/api/saves/${encodeURIComponent(s.name)}`), "delete", false)}>✕</button>
                </div>
              ))}
              {saves && !saves.length && <div className="dim rsmall">No saved sessions.</div>}
            </div>
          </div>
          {msg && <div className="perr">{msg}</div>}
        </div>
      </div>
    </div>
  );
}

/** Live 3D backdrop: the satellite (wings open) slowly turning above the Earth's limb, stars,
 *  the Sun low over the horizon; the realistic Earth when its textures are present. */
function HeroScene() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    el.appendChild(renderer.domElement);
    setMaxTextureSize(renderer.capabilities.maxTextureSize);   // phase 25: before the big maps load
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020407);
    const cam = new THREE.PerspectiveCamera(32, 1, 1, 5e5);
    // phase 25: higher camera looking down over the satellite at the terminator: day side below, night
    // side with city lights towards the horizon; the Sun is low behind the camera and lights the satellite
    cam.position.set(0, 120, 320);
    cam.lookAt(0, -55, 0);
    // Earth: scaled so its limb fills the lower part of the frame
    const earth = createEarth();
    const k = 2600 / RE_KM;
    earth.root.scale.setScalar(k);
    earth.root.position.set(-300, -3300, -900);   // phase 25: a little lower: the terminator and the night side towards the horizon fit in
    const sunDir = new THREE.Vector3(0.2, 0.15, 0.98).normalize();    // low, behind the camera
    // put Europe (50 N, 10 E) on the night side in view, north up the screen
    {
      cam.updateMatrixWorld(true);
      const fwd = cam.getWorldDirection(new THREE.Vector3());
      const upS = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion);
      const rightS = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion);
      const C = earth.root.position, R = 2600;
      let nW = new THREE.Vector3(0, 1, 0);
      for (let a = -16; a <= 16; a += 0.5) {                 // up the frame until just past the terminator
        const ray = fwd.clone().applyAxisAngle(rightS, (a * Math.PI) / 180);
        const oc = cam.position.clone().sub(C), b = oc.dot(ray), c = oc.lengthSq() - R * R, disc = b * b - c;
        if (disc < 0) break;
        nW = cam.position.clone().addScaledVector(ray, -b - Math.sqrt(disc)).sub(C).normalize();
        if (nW.dot(sunDir) < -0.05) break;
      }
      const northW = upS.clone().addScaledVector(nW, -upS.dot(nW)).normalize();
      const eastW = northW.clone().cross(nW);
      const lat = (50 * Math.PI) / 180, lon = (10 * Math.PI) / 180;
      const upE = new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat));
      const eastE = new THREE.Vector3(-Math.sin(lon), Math.cos(lon), 0);
      const northE = upE.clone().cross(eastE);
      const W = new THREE.Matrix4().makeBasis(northW, nW, eastW), E = new THREE.Matrix4().makeBasis(northE, upE, eastE);
      earth.ecef.quaternion.setFromRotationMatrix(W.multiply(E.transpose()));
    }
    // phase 25: Settings > menu view: angle (camera orbits the satellite about the vertical) and orbit position
    // (the satellite moves along its track: the ground and the Sun turn together about the track normal)
    const cam0 = cam.position.clone(), tgt0 = new THREE.Vector3(0, -55, 0);
    const ecef0 = earth.ecef.quaternion.clone(), sun0 = sunDir.clone();
    let drift = 0, viewKey = "";
    earth.setLook(store.settings.realistic, store.settings.clouds, store.settings.atmosphere);
    scene.add(earth.root);
    const stars = makeStars(60000, 2500, 1.5);
    scene.add(stars);
    const sun = new THREE.DirectionalLight(0xfff1dc, 2.8);
    sun.position.copy(sunDir.clone().multiplyScalar(500));
    scene.add(sun, new THREE.AmbientLight(0x8899aa, 0.9), new THREE.HemisphereLight(0x9fb4c8, 0x1a2228, 0.5));
    // satellite: the current parameters with the wings deployed
    const params = new Map<string, Param>(store.params);
    const dep = params.get("sc.deployed");
    if (dep) params.set("sc.deployed", { ...dep, value: true });
    const sat = new THREE.Group();
    // phase 22: the front-plate texture may still be loading when the menu opens: build now,
    // rebuild once it has arrived so the hero matches the main view
    loadFrontTexture();
    let texState = frontTex.state;
    const build = () => {
      sat.clear();
      try {
        const g = buildPrimitives(params).group;
        // phase 25: glossy in the hero, so the faces flash as they turn towards the Sun behind the camera
        g.traverse((o) => {
          const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
          if ((o as THREE.Mesh).isMesh && m && "roughness" in m) m.roughness = Math.min(m.roughness, 0.6) * 0.4;
        });
        sat.add(g);
      } catch { /* model needs the params; skip */ }
      gfxKey = "";
    };
    // phase 25: the hero follows Settings > Graphics (edges, shadows, reflections, bloom) and the Earth look
    let gfxKey = "";
    renderer.shadowMap.type = THREE.PCFShadowMap;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera;
    sc.left = -260; sc.right = 260; sc.top = 260; sc.bottom = -260; sc.near = 50; sc.far = 1100;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6;
    const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
    composer.addPass(new RenderPass(scene, cam));
    const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.1, 0.45, 0.9);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
    let envRT: THREE.WebGLCubeRenderTarget | null = null, envCam: THREE.CubeCamera | null = null, envT = -1e9;
    const graphics = (now: number) => {
      const S = store.settings;
      earth.setLook(S.realistic, S.clouds, S.atmosphere);
      const key = `${S.edges}|${S.shadows}`;
      if (key !== gfxKey) {
        const shadowsChanged = gfxKey.split("|")[1] !== String(S.shadows);
        gfxKey = key;
        renderer.shadowMap.enabled = S.shadows;
        sun.castShadow = S.shadows;
        sat.traverse((o) => {
          if (o.userData.isEdge) o.visible = S.edges;
          else if ((o as THREE.Mesh).isMesh) { o.castShadow = S.shadows; o.receiveShadow = S.shadows; }
        });
        if (shadowsChanged) scene.traverse((o) => { const m = (o as THREE.Mesh).material; if (m) for (const x of Array.isArray(m) ? m : [m]) x.needsUpdate = true; });
      }
      if (S.reflections) {
        if (now - envT > 1000) {
          envT = now;
          if (!envRT) { envRT = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); envCam = new THREE.CubeCamera(50, 2e5, envRT); }
          sat.visible = false;
          stars.visible = false;                 // phase 25: stars would show as sharp dots on the glossy faces
          envCam!.position.copy(sat.position);
          envCam!.update(renderer, scene);
          stars.visible = true;
          sat.visible = true;
          scene.environment = envRT.texture;
          scene.environmentIntensity = 0.8;
        }
      } else if (scene.environment) scene.environment = null;
    };
    build();
    sat.rotation.set(0.35, 0.6, 0.1);
    sat.position.set(52, -52, 10);                                       // right of the title, over the terminator
    sat.scale.setScalar(0.68);
    const spinAxis = new THREE.Vector3(0.35, 1, 0.25).normalize();
    scene.add(sat);
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(w, h);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (frontTex.state !== texState) { texState = frontTex.state; build(); }
      sat.rotateOnWorldAxis(spinAxis, dt * 0.35);                  // phase 25: spinning, catching the Sun
      drift += dt * 0.0015;
      const S = store.settings;
      const key = `${S.heroAngle}|${S.heroOrbit}`;
      if (key !== viewKey) {
        viewKey = key;
        const qa = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (S.heroAngle * Math.PI) / 180);
        cam.position.copy(cam0).sub(sat.position).applyQuaternion(qa).add(sat.position);
        cam.lookAt(tgt0.clone().sub(sat.position).applyQuaternion(qa).add(sat.position));
        sunDir.copy(sun0).applyAxisAngle(new THREE.Vector3(1, 0, 0), (S.heroOrbit * Math.PI) / 180);
        sun.position.copy(sunDir).multiplyScalar(500);
      }
      earth.ecef.quaternion.setFromAxisAngle(new THREE.Vector3(1, 0, 0), (S.heroOrbit * Math.PI) / 180)
        .multiply(ecef0).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), drift));
      earth.setSun(sunDir);
      if (store.cinematic) return;            // phase 25: the cinematic is playing on top
      graphics(now);
      earth.updateTiles(cam, renderer.getDrawingBufferSize(new THREE.Vector2()).y, 6);   // phase 25: tiled Earth (foreground)
      if (store.settings.bloom) { bloom.strength = store.settings.bloomStrength; composer.render(); }
      else renderer.render(scene, cam);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      composer.dispose();
      envRT?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div className="sm2-canvas" ref={host} />;
}
