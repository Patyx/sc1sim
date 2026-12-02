// Settings menu (gear in the top bar). Values persist in the browser (localStorage).
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { DEFAULT_SETTINGS, setSettings, setTruthView, setUi, store, useVersion } from "../lib/store";
import { still } from "../viewer/SceneManager";
import { texInfo } from "../viewer/earth";
import { tileInfo } from "../viewer/earthTiles";

/** phase 26: the ADVANCED LOOK keys (reset together) */
const ADV_KEYS = ["oceanMask", "waterLoose", "cityLights", "twilight", "cloudShadow", "cloudBright", "lightning", "starsNight", "starsDay", "starFade",
  "auroraBright", "sunsetGlow", "limbStrength", "bodyColor", "cellGloss", "flareStrength", "ledBright"] as const;
/** phase 25: graphics presets (performance-relevant settings only) */
const GFX_PRESETS = {
  low: { tiledEarth: false, texRes: 4096, clouds: false, aurora: false, bloom: false, shadows: false, reflections: false, anisoMax: false, lensFlare: false },
  medium: { tiledEarth: true, texRes: 8192, clouds: true, aurora: true, bloom: false, shadows: false, reflections: false, anisoMax: false, lensFlare: true },
  high: { tiledEarth: true, texRes: 16384, clouds: true, aurora: true, bloom: true, shadows: true, reflections: true, anisoMax: true, lensFlare: true },
} as const;
function presetOn(S: typeof store.settings, k: keyof typeof GFX_PRESETS) {
  return Object.entries(GFX_PRESETS[k]).every(([key, v]) => (S as unknown as Record<string, unknown>)[key] === v);
}

/** phase 25: frame rate (frames drawn per second), JS heap (Chrome only) and an estimate of the video
 *  memory used by the Earth maps and tiles (the browser does not report real VRAM use) */
function PerfStats() {
  const [txt, setTxt] = useState({ fps: 0, ram: "", vram: 0 });
  useEffect(() => {
    let frames = 0, raf = 0, t0 = performance.now();
    const tick = () => { frames++; raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const iv = setInterval(() => {
      const now = performance.now();
      const fps = (frames * 1000) / (now - t0);
      frames = 0; t0 = now;
      const mem = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory;
      let vram = tileInfo.onGpu * 512 * 512 * 4 * 1.33;
      for (const v of Object.values(texInfo.sizes)) {
        const m = /^(\d+)×(\d+)/.exec(v);
        if (m) vram += +m[1] * +m[2] * 4 * 1.33;
      }
      setTxt({ fps, ram: mem ? `${Math.round(mem.usedJSHeapSize / 1048576)}` : "n/a", vram: vram / 1048576 });
    }, 500);
    return () => { cancelAnimationFrame(raf); clearInterval(iv); };
  }, []);
  return (
    <span className="set-perf num" title="FPS: frames drawn per second. RAM: JavaScript heap of this tab (Chrome / Edge only). VRAM: estimate of the Earth maps and tiles on the GPU (mipmaps included); models, buffers and other textures are not counted, and browsers do not report the real figure.">
      {/* phase 35: fixed-width numbers, so the line does not jump when a value gains a digit */}
      <span className="pf-n w3">{txt.fps.toFixed(0)}</span> FPS · RAM <span className="pf-n w4">{txt.ram}</span>{txt.ram !== "n/a" && " MB"} · VRAM ~<span className="pf-n w4">{Math.round(txt.vram)}</span> MB
    </span>
  );
}

export default function SettingsMenu({ onClose, pos }: { onClose: () => void; pos?: React.CSSProperties }) {
  useVersion();
  const S = store.settings;
  const [busy, setBusy] = useState(false);
  const [adv, setAdv] = useState(false);
  // phase 25: stays open while the mouse is outside; closes on a click elsewhere (the gear toggles it itself)
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const down = (e: PointerEvent) => {
      const el = e.target as Element | null;
      if (!el || box.current?.contains(el) || el.closest(".btn.gear")) return;
      onClose();
    };
    document.addEventListener("pointerdown", down, true);
    return () => document.removeEventListener("pointerdown", down, true);
  }, [onClose]);
  const shot = async () => {
    if (!still.capture || busy) return;
    setBusy(true);
    try { await still.capture(); } finally { setBusy(false); }
  };
  const chk = (k: keyof typeof S, label: string, tip: string) => (
    <label className="set-row" title={tip}>
      <input type="checkbox" checked={!!S[k]} onChange={(e) => setSettings({ [k]: e.target.checked })} /> {label}
    </label>
  );
  // phase 10: rendered at the page root; inside the header a CSS filter (eclipse tint)
  // made the header clip this fixed-position menu, so it did not show
  const sec = (cls: string, title: string, body: React.ReactNode) => (
    <section className={"set-sec " + cls}><h4>{title}</h4>{body}</section>
  );
  const range = (k: keyof typeof S, label: string, tip: string, min: number, max: number, step: number, fmt: (v: number) => string, disabled = false) => (
    <label className="set-row" title={tip}>
      <span className="set-lab">{label}</span>
      <input type="range" min={min} max={max} step={step} value={Number(S[k])} disabled={disabled} onChange={(e) => setSettings({ [k]: +e.target.value })} />
      <span className="num">{fmt(Number(S[k]))}</span>
    </label>
  );
  const pct = (v: number) => `${Math.round(v * 100)} %`;
  // phase 10: rendered at the page root; inside the header a CSS filter (eclipse tint)
  // made the header clip this fixed-position menu, so it did not show.
  // phase 25: wide panel, two rows of colour-coded sections, no scrolling
  return createPortal(
    <div ref={box} className={"settings wide" + (pos ? " anchored" : "")} style={pos}>
      <div className="set-head">
        <span className="pgroup-name">SETTINGS</span>
        <label className="set-row" title="Scales the whole interface">
          <span className="set-lab">UI size</span>
          <input type="range" min={0.7} max={1.6} step={0.05} value={S.uiScale} onChange={(e) => setSettings({ uiScale: +e.target.value })} />
          <span className="num">{Math.round(S.uiScale * 100)} %</span>
        </label>
        {/* phase 25: graphics presets: only the settings that cost GPU time or memory (the looks stay as set) */}
        {/* phase 35: presets and the performance line grouped in one thin frame */}
        <div className="set-gfx">
        <div className="set-row set-presets" title="Graphics presets by performance cost. Low: classic 4k Earth, no clouds, auroras, bloom, shadows, reflections or lens flare. Medium: tiled Earth, clouds, auroras, lens flare. High: everything on (bloom, shadows, reflections, maximum filtering).">
          <span className="set-lab">Graphics</span>
          <div className="seg">
            {(Object.keys(GFX_PRESETS) as (keyof typeof GFX_PRESETS)[]).map((k) => (
              <button key={k} className={presetOn(S, k) ? "on" : ""} onClick={() => setSettings({ ...GFX_PRESETS[k] })}>{k.toUpperCase()}</button>
            ))}
          </div>
        </div>
        <PerfStats />
        </div>
        <button className="btn" onClick={() => setSettings({ ...DEFAULT_SETTINGS })}>RESET SETTINGS</button>
      </div>
      <div className="set-grid">
        {sec("c-time", "TIME AND DATA", <>
          <label className="set-row" title="What happens when the satellite comes into view of Gliwice (not while skipping)">
            <span className="set-lab">At AOS</span>
            <select className="vt-select" value={S.aosAction} onChange={(e) => setSettings({ aosAction: e.target.value as typeof S.aosAction })}>
              <option value="none">keep the warp</option><option value="1x">slow to 1x</option><option value="pause">pause</option>
            </select>
          </label>
          {chk("pauseOnAlarm", "Pause on a new red alarm", "Pause the simulation when a telemetry value enters its red (alarm) range")}
          {chk("smooth", "Smooth motion", "Interpolate position, attitude and Earth rotation between telemetry snapshots")}
          <label className="set-row" title="TRUTH: everything the simulator knows. GROUND: dims channels the ground would not see (truth only). To be reworked.">
            <span className="set-lab">Data shown</span>
            <select className="vt-select" value={store.truthView ? "truth" : "ground"} onChange={(e) => setTruthView(e.target.value === "truth")}>
              <option value="truth">truth (simulator)</option><option value="ground">ground knowledge</option>
            </select>
          </label>
        </>)}
        {sec("c-layout", "LAYOUT", <>
          {chk("sparklines", "Sparklines in Systems", "Last-orbit power and temperature next to each row (widens the left bar to at least 350 px)")}
          {chk("telemetryFirst", "Inspector: telemetry above parameters", "Order of the inspector sections")}
          {chk("showHud", "HUD boxes in the 3D views", "Readout boxes in the 3D views (each can also be collapsed)")}
          {chk("camExposureUi", "Camera exposure controls", "Camera view: the exposure bar (AUTO / MANUAL shutter) at the top and the ISO / shutter / exposure rows in the CAMERA box. Off: hidden, and the view is drawn at the auto exposure")}
          {chk("navball", "Navball in manual ADCS mode", "KSP-style navball (orbit frame seen along +Z), bottom right of the Satellite and Camera views")}
          {chk("stateIcons", "State icons in the Systems list", "Small state icons next to each subsystem in the Systems list (the 3D icons have their own toggle in the Satellite view)")}
          <label className="set-row" title="Translucent bars: the 3D view extends behind them">
            <span className="set-lab">Bar background</span>
            <select className="vt-select" value={S.barOpacity} onChange={(e) => setSettings({ barOpacity: +e.target.value })}>
              <option value={0}>opaque (off)</option><option value={0.7}>70 %</option><option value={0.5}>50 %</option><option value={0.2}>20 %</option>
            </select>
          </label>
          <div className="dim set-note">Bars: ◂ ▸ ▴ hide them, edge tabs bring them back; drag an edge to resize, double-click for the default size.</div>
        </>)}
        {sec("c-earth", "EARTH AND SKY", <>
          {chk("atmosphere", "Atmosphere glow", "Blue haze at the Earth's limb")}
          {chk("clouds", "Clouds", "Cloud layer and its shadows (realistic look)")}
          {chk("aurora", "Auroras", "Animated aurora ovals around the geomagnetic poles on the night side (visual only)")}
          {range("auroraKp", "Aurora Kp", "Geomagnetic activity for the aurora (Kp 0 quiet ... 9 extreme storm): brighter, wider, further from the poles", 0, 9, 1, (v) => String(v))}
          {chk("stars", "Stars", "Star background")}
          {chk("moon", "Moon", "Moon with phase lighting (analytic ephemeris)")}
          {chk("tiledEarth", "Tiled Earth (close-ups)", "Satellite / Camera views, start menu and cinematic stream 512 px tiles from assets/tiles (sharp where the tile set has detail, up to ~0.5 GB of video memory with the 16k setting; everything above the horizon is kept loaded a little below full detail, so turning the camera finds sharp tiles at once). Off: the classic single maps (earth_day_16k / earth_night_8k)")}
          <label className="set-row" title="Classic maps (Tiled Earth off): maximum size of the day map in the close-up views (the night map stops at 8k, the Orbit view uses the small copies; 16k needs about 0.7 GB of video memory; reload the page to apply). Tiled Earth: the tile cache (4k: 120 tiles on the GPU, backup 3 levels down; 8k: 220, 2 levels; 16k: 350, 1 level; 512 x 512 tiles ~1.4 MB each)">
            <span className="set-lab">Texture resolution</span>
            <select className="vt-select" value={S.texRes} onChange={(e) => setSettings({ texRes: +e.target.value })}>
              <option value={2048}>2k (fast)</option><option value={4096}>4k</option><option value={8192}>8k</option><option value={16384}>16k (max)</option>
            </select>
          </label>
          {/* phase 25: debug: what is actually on the GPU */}
          <div className="dim set-note mono" title="Earth maps as uploaded to the GPU (realistic look). Close-up = Satellite / Camera views, start menu, cinematic; Orbit = the small copies">
            GPU limit {texInfo.gpuMax || "?"} · day {texInfo.sizes.day ?? "not loaded"} · night {texInfo.sizes.night ?? "not loaded"}<br />
            orbit day {texInfo.sizes.day_low ?? "—"} · orbit night {texInfo.sizes.night_low ?? "—"} · clouds {texInfo.sizes.clouds ?? "—"}<br />
            tiles {tileInfo.state === "missing" ? "not found (assets/tiles/manifest.json)" : tileInfo.state}
            {tileInfo.state === "ok" && <> · {tileInfo.onGpu} on GPU (~{Math.round(tileInfo.onGpu * 1.4)} MB) · {tileInfo.loading} loading · level cap {tileInfo.maxLevel}</>}
          </div>
        </>)}
        {sec("c-sat", "SATELLITE VIEW", <>
          {range("ambient", "Ambient", "Ambient light on the satellite", 0, 2, 0.05, pct)}
          {range("nightEarth", "Night Earth", "Brightness of the Earth's night side (the ground; city lights are not scaled)", 0, 2, 0.05, pct)}
          {range("sunshine", "Sunshine", "Strength of direct sunlight on the satellite", 0, 2, 0.05, pct)}
          {range("earthshine", "Earthshine", "Earth-reflected light on the satellite's Earth-facing side, scaled by the lit part of the Earth", 0, 3, 0.05, pct)}
          {chk("lensFlare", "Lens flare", "Flare when the Sun is in or near the view")}
          {chk("plume", "Thruster plume", "Particles from the thruster while it fires")}
          {chk("linkFx", "Animated radio link", "Moving dots on the link line: downlink and uplink data flow")}
          <label className="set-row" title="Body rate drawn as a half-circle arc">
            <span className="set-lab">Rotation arc full scale</span>
            <input className="pinput set-num" type="number" min={0.1} step={0.5} value={S.rateFull}
              onChange={(e) => +e.target.value > 0 && setSettings({ rateFull: +e.target.value })} /> °/s
          </label>
        </>)}
        {sec("c-gfx", "GRAPHICS", <>
          {chk("edges", "Model edges", "Outline lines on the satellite model's parts")}
          {chk("bloom", "Bloom", "Glow around the Sun, glints and other bright light (all views)")}
          {range("bloomStrength", "Bloom strength", "Bloom strength", 0.02, 1, 0.01, pct, !S.bloom)}
          {chk("shadows", "Shadows", "Sun shadows on the satellite (wings, antenna, body)")}
          {chk("reflections", "Reflections", "Satellite view: metal and glass reflect the Earth, Sun and stars (environment map, refreshed every second)")}
          {chk("anisoMax", "Maximum texture filtering", "Anisotropic filtering at the GPU maximum (sharper Earth at grazing angles near the limb)")}
          {range("oceanGain", "Ocean brightness", "Brightness of the water on the day side (realistic look); water is detected from the day texture's colour", 1, 4, 0.1, (v) => `${v.toFixed(1)}×`)}
          {range("haze", "Atmospheric haze", "Blue-white haze over the whole Earth, stronger towards the limb (realistic look)", 0, 2, 0.05, pct)}
          {chk("sunGlint", "Sun glint", "Specular reflection of the Sun on the water (realistic look)")}
        </>)}
        {sec("c-show", "CAPTURE AND SHOW", <>
          {range("heroAngle", "Menu view angle", "Start menu: the camera orbits the satellite (negative = to the left)", -90, 90, 1, (v) => `${v}°`)}
          {range("heroOrbit", "Menu orbit position", "Start menu: the satellite's position along its orbit (positive = further into the night side)", -40, 40, 1, (v) => `${v}°`)}
          {range("cineOrbit", "Cinematic orbit position", "Launch cinematic: the stack's position along its orbit; the ground below and the Sun move with it (negative = earlier, towards the night side with sunrise ahead; positive = later)", -100, 100, 1, (v) => `${v}°`)}
          <button className="btn set-big" disabled={busy} title="3840×2160 PNG of the current 3D view without the interface (same centre and vertical framing, wider sides)" onClick={shot}>{busy ? "CAPTURING…" : "📷 4K STILL"}<span>3840×2160 PNG of the current view, no interface</span></button>
          <button className="btn set-big" title="90 s launch cinematic: second-stage cutoff and deployment of SpaceCoffee-1 (Esc or SKIP to leave)" onClick={() => { onClose(); setUi({ cinematic: true }); }}>▶ LAUNCH CINEMATIC<span>90 s · Esc or SKIP to leave</span></button>
        </>)}
      </div>
      {/* phase 26: values that used to be fixed in the shaders and models; folded by default */}
      <section className={"set-sec c-adv" + (adv ? " open" : "")}>
        <h4 className="fold" onClick={() => setAdv(!adv)}>{adv ? "▾" : "▸"} ADVANCED LOOK
          {adv && <button className="btn" onClick={(e) => { e.stopPropagation(); setSettings(Object.fromEntries(ADV_KEYS.map((k) => [k, DEFAULT_SETTINGS[k]])) as Partial<typeof S>); }}>RESET THESE</button>}
        </h4>
        {adv && <div className="adv-cols">
          <div>
            <h5>EARTH SURFACE</h5>
            {chk("oceanMask", "Ocean from coastlines", "Use the Map view's coastlines (Natural Earth) as the ocean mask: open sea is always water, land is never water, and only a ~30 km coastal strip uses the Coastal water colour test")}
            {range("waterLoose", "Coastal water", "Which pixels of the day map count as water (ocean colour, sun glint, night wash). 0 = strict (dark blue only); higher also takes in greener, muddier coastal water with softer edges, so patchy shallow seas do not show as stair-steps (above 100 % it gets very loose; up to 300 %). With Ocean from coastlines on, this only decides the coastal strip", 0, 3, 0.05, pct)}
            {range("cityLights", "City lights", "Brightness of the night lights (realistic look)", 0, 3, 0.05, pct)}
            {range("twilight", "Twilight band", "Strength of the orange band along the terminator (both looks)", 0, 3, 0.05, pct)}
            {range("cloudShadow", "Cloud shadows", "How dark the cloud shadows on the ground are", 0, 2.4, 0.05, pct)}
            {range("cloudBright", "Cloud brightness", "Brightness of both cloud layers", 0.3, 1.6, 0.05, pct)}
            {chk("lightning", "Lightning", "Occasional lightning flashes in the dark storm clouds on the night side")}
          </div>
          <div>
            <h5>SKY AND ATMOSPHERE</h5>
            {range("starsNight", "Stars", "Star brightness (100 % = as before); also scales the day value", 0, 2, 0.05, pct)}
            {range("starsDay", "Stars in sunlight", "Star brightness while the satellite is in sunlight, relative to the night (45 % = as before)", 0, 1, 0.05, pct)}
            {range("starFade", "Star horizon fade", "Width of the fade of the stars towards the Earth's limb (0 = no fade)", 0, 3, 0.05, pct)}
            {range("auroraBright", "Aurora brightness", "Brightness of the auroras (realistic look)", 0, 3, 0.05, pct)}
            {range("sunsetGlow", "Sunset glow", "Orange glow of the limb towards the Sun at sunrise / sunset", 0, 2, 0.05, pct)}
            {range("limbStrength", "Atmosphere limb", "Strength of the atmosphere glow and haze at the limb", 0, 2, 0.05, pct)}
          </div>
          <div>
            <h5>SATELLITE LOOK</h5>
            <label className="set-row" title="Colour of the satellite's PCB panels (visual only; the front picture keeps its own colours)">
              <span className="set-lab">Body colour</span>
              <input type="color" value={S.bodyColor} onChange={(e) => setSettings({ bodyColor: e.target.value })} />
              <span className="num">{S.bodyColor}</span>
            </label>
            {range("cellGloss", "Cell gloss", "How glossy the solar cells are (how strongly they catch the Sun); 0 = matte like the PCB", 0, 2, 0.05, pct)}
            {range("flareStrength", "Lens flare", "Strength of the lens flare (Satellite view; turn it off under Graphics)", 0, 2, 0.05, pct)}
            {range("ledBright", "LED brightness", "Brightness of the status LEDs in the cinematic", 0, 3, 0.05, pct)}
          </div>
        </div>}
      </section>
    </div>,
    document.body,
  );
}
