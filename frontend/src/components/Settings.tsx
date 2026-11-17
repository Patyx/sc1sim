// Settings menu (gear in the top bar). Values persist in the browser (localStorage).
import { createPortal } from "react-dom";
import { DEFAULT_SETTINGS, setSettings, setUi, store, useVersion } from "../lib/store";

export default function SettingsMenu({ onClose }: { onClose: () => void }) {
  useVersion();
  const S = store.settings;
  const chk = (k: keyof typeof S, label: string, tip: string) => (
    <label className="set-row" title={tip}>
      <input type="checkbox" checked={!!S[k]} onChange={(e) => setSettings({ [k]: e.target.checked })} /> {label}
    </label>
  );
  // phase 10: rendered at the page root; inside the header a CSS filter (eclipse tint)
  // made the header clip this fixed-position menu, so it did not show
  return createPortal(
    <div className="settings" onMouseLeave={onClose}>
      <div className="pgroup-name">SETTINGS</div>
      <label className="set-row" title="Scales the whole interface">
        UI size
        <input type="range" min={0.7} max={1.6} step={0.05} value={S.uiScale} onChange={(e) => setSettings({ uiScale: +e.target.value })} />
        <span className="num">{Math.round(S.uiScale * 100)} %</span>
      </label>
      <div className="set-sub">LAYOUT</div>
      {chk("showLeft", "Left bar (systems)", "Show or hide the left bar")}
      {chk("showRight", "Right bar (inspector)", "Show or hide the inspector")}
      {chk("showBottom", "Bottom bar", "Show or hide the bottom bar")}
      <label className="set-row" title="Translucent bars: the 3D view extends behind them">
        Bar background
        <select className="vt-select" value={S.barOpacity} onChange={(e) => setSettings({ barOpacity: +e.target.value })}>
          <option value={0}>opaque (off)</option><option value={0.7}>70 %</option><option value={0.5}>50 %</option><option value={0.2}>20 %</option>
        </select>
      </label>
      <div className="dim set-note">Drag a bar edge to resize it; double-click the edge for the default size.</div>
      <div className="set-sub">INSPECTOR</div>
      {chk("telemetryFirst", "Telemetry above parameters", "Order of the inspector sections")}
      <label className="set-row" title="Variable ids (eps.soc) or plain names everywhere">
        Names
        <select className="vt-select" value={store.naming} onChange={(e) => setUi({ naming: e.target.value as "id" | "name" })}>
          <option value="name">plain names</option><option value="id">variable ids</option>
        </select>
      </label>
      <div className="set-sub">3D VIEWS</div>
      {chk("smooth", "Smooth motion", "Interpolate position, attitude and Earth rotation between telemetry snapshots")}
      {chk("showHud", "Show HUD boxes", "Readout boxes in the 3D views (each can also be collapsed)")}
      <div className="set-sub">GRAPHICS</div>
      <label className="set-row" title="Ambient light on the satellite (Satellite view)">
        Ambient
        <input type="range" min={0} max={2} step={0.05} value={S.ambient} onChange={(e) => setSettings({ ambient: +e.target.value })} />
        <span className="num">{Math.round(S.ambient * 100)} %</span>
      </label>
      <label className="set-row" title="Strength of direct sunlight on the satellite (Satellite view)">
        Sunshine
        <input type="range" min={0} max={2} step={0.05} value={S.sunshine} onChange={(e) => setSettings({ sunshine: +e.target.value })} />
        <span className="num">{Math.round(S.sunshine * 100)} %</span>
      </label>
      <label className="set-row" title="Earth-reflected light on the satellite's Earth-facing side, scaled by the lit part of the Earth">
        Earthshine
        <input type="range" min={0} max={3} step={0.05} value={S.earthshine} onChange={(e) => setSettings({ earthshine: +e.target.value })} />
        <span className="num">{Math.round(S.earthshine * 100)} %</span>
      </label>
      <label className="set-row" title="Maximum Earth texture size (realistic look); applies when the textures are next loaded (reload the page)">
        Texture resolution
        <select className="vt-select" value={S.texRes} onChange={(e) => setSettings({ texRes: +e.target.value })}>
          <option value={2048}>2048 (fast)</option><option value={4096}>4096</option><option value={8192}>8192 (max)</option>
        </select>
      </label>
      {chk("atmosphere", "Atmosphere glow", "Blue haze at the Earth's limb")}
      {chk("stars", "Stars", "Star background")}
      {chk("moon", "Moon", "Moon with phase lighting (analytic ephemeris)")}
      {chk("stateIcons", "Subsystem state icons", "Small state icons next to each subsystem in the Satellite view")}
      {chk("realistic", "Realistic Earth (off = map)", "Realistic: day map, night lights and haze from the textures in assets/; off: map look (also in the view toolbar)")}
      {chk("clouds", "Clouds (realistic look)", "Cloud layer")}
      {chk("linkFx", "Animated radio link", "Moving dots on the link line: downlink and uplink data flow")}
      <label className="set-row" title="Body rate drawn as a half-circle arc">
        Rotation arc full scale
        <input className="pinput set-num" type="number" min={0.1} step={0.5} value={S.rateFull}
          onChange={(e) => +e.target.value > 0 && setSettings({ rateFull: +e.target.value })} /> °/s
      </label>
      <button className="btn wide" onClick={() => setSettings({ ...DEFAULT_SETTINGS })}>RESET SETTINGS</button>
    </div>,
    document.body,
  );
}
