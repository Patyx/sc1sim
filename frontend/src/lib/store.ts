// Single client-side store + WebSocket connection.
// Panels subscribe with useStore(selector); the 3D viewer reads `store` directly
// in its render loop (no React re-render per frame).
import { useSyncExternalStore } from "react";
import type { Channel, Entity, OpsState, Param, ParamValue, SchemaMsg, ServerMsg, SimEvent, SlowMsg, StateMsg } from "./types";

const HISTORY = 20000; // state frames kept for the strip chart (float32 per channel)

export type Page = "live" | "params" | "research" | "adcs" | "report" | "passes" | "calibration" | "ledger";

/** User settings (Settings menu), persisted in localStorage. */
export interface Settings {
  uiScale: number; // 0.7 .. 1.6
  telemetryFirst: boolean; // inspector order
  smooth: boolean; // interpolate / extrapolate motion between snapshots
  showHud: boolean; // HUD boxes in the 3D views
  leftW: number; rightW: number; bottomH: number; // px
  showLeft: boolean; showRight: boolean; showBottom: boolean;
  rateFull: number; // deg/s shown as a half-circle rotation arc
  linkFx: boolean; // animated data flow on the radio link
  realistic: boolean; // phase 5: realistic Earth textures (orbit, satellite, camera views)
  clouds: boolean; // cloud layer in the realistic look
  // phase 7 graphics
  ambient: number; nightEarth: number; earthshine: number; moon: boolean; atmosphere: boolean; stars: boolean; texRes: number; stateIcons: boolean; viewIcons: boolean;
  sunshine: number; manualRate: number; // phase 8: sunlight strength, manual rate command deg/s
  satStable: boolean; // phase 6: satellite view camera fixed in the orbit frame (satellite rotates)
  barOpacity: number; // phase 5: 0 = opaque bars; 0.2 / 0.5 / 0.7 = translucent bars over a full-size viewport
  ghost: boolean; // phase 12: estimated-attitude ghost in the satellite view
  navball: boolean; // phase 12: navball in manual ADCS mode
  inspCompact: boolean; // phase 13: inspector without descriptions (hover shows them)
  aurora: boolean; auroraKp: number; // phase 13: aurora layer and geomagnetic activity (Kp 0..9)
  showSaa: boolean; showFootprint: boolean; // phase 14: orbit view overlays
  sparklines: boolean; // phase 14: last-orbit sparklines in the Systems list
  aosAction: "none" | "1x" | "pause"; pauseOnAlarm: boolean; // phase 15: time behaviour
  lensFlare: boolean; plume: boolean; // phase 15: satellite view effects
  // phase 25: presentation graphics
  edges: boolean; bloom: boolean; bloomStrength: number; shadows: boolean; reflections: boolean; anisoMax: boolean;
  oceanGain: number; sunGlint: boolean; haze: number;
  heroAngle: number; heroOrbit: number; cineOrbit: number;
  cineEdits: Record<string, import("../viewer/cinematic").CineEdit>;   // phase 28: cinematic editor
  cineEditsVer: number;                                                 // phase 28b: 2 = roll against the horizon // phase 25: start menu view (deg)
  tiledEarth: boolean; // phase 25: tiled Earth in the close-up views (off = the classic single maps)
  cleanSat: boolean; // phase 25: satellite view without overlays (vectors, arcs, axes, labels)
  // phase 26: advanced look (Settings > ADVANCED LOOK); multipliers are 1 = the built-in look
  camExposureUi: boolean; oceanMask: boolean; waterLoose: number; cityLights: number; twilight: number; cloudShadow: number; cloudBright: number; lightning: boolean;
  starsNight: number; starsDay: number; starFade: number; auroraBright: number; sunsetGlow: number; limbStrength: number;
  bodyColor: string; cellGloss: number; flareStrength: number; ledBright: number;
}
export const DEFAULT_SETTINGS: Settings = {
  uiScale: 1, telemetryFirst: true, smooth: true, showHud: true,
  leftW: 270, rightW: 350, bottomH: 230, showLeft: true, showRight: true, showBottom: true,
  rateFull: 1.6, linkFx: true, realistic: true, clouds: true, barOpacity: 0.2, satStable: true, sunshine: 1.05, manualRate: 2,
  ambient: 1.2, nightEarth: 0.9, earthshine: 1.35, moon: true, atmosphere: true, stars: true, texRes: 8192, stateIcons: true, viewIcons: true,
  ghost: false, navball: true, inspCompact: false, aurora: true, auroraKp: 3,
  showSaa: true, showFootprint: true, sparklines: true,
  aosAction: "none", pauseOnAlarm: false, lensFlare: true, plume: true,
  edges: false, bloom: true, bloomStrength: 0.08, shadows: true, reflections: true, anisoMax: true,
  oceanGain: 1, sunGlint: true, haze: 1.6,
  heroAngle: -90, heroOrbit: 40, cineOrbit: -23, cineEdits: {}, cineEditsVer: 2, tiledEarth: true, cleanSat: false,
  camExposureUi: false, oceanMask: true, waterLoose: 3, cityLights: 1.05, twilight: 1, cloudShadow: 1.45, cloudBright: 1, lightning: true,
  starsNight: 1, starsDay: 0.4, starFade: 2.15, auroraBright: 0.8, sunsetGlow: 1, limbStrength: 1,
  bodyColor: "#878787", cellGloss: 0.55, flareStrength: 0.95, ledBright: 0.9,
};
/** phase 35: first start on a very weak GPU (software rendering, or textures under 8k): lighter graphics.
 *  The look stays REALISTIC (owner, 2026-12-10). Only when nothing is saved yet. */
function lowSpecDefaults(): Partial<Settings> {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    if (!gl) return {};
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    const maxTex = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE));
    const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    const weak = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer) || maxTex < 8192 || (mem !== undefined && mem <= 2);
    return weak ? { tiledEarth: false, texRes: 4096, clouds: false, aurora: false, lensFlare: false } : {};
  } catch {
    return {};
  }
}
function initialSettings(): Settings {
  let has = false;
  try { has = localStorage.getItem("sc1.ui.settings") !== null; } catch { /* ignore */ }
  return { ...DEFAULT_SETTINGS, ...(has ? {} : lowSpecDefaults()), ...saved<Partial<Settings>>("settings", {}) };
}
export type Overlay = "none" | "temp" | "power" | "illum" | "heat";
const LS = "sc1.ui.";
function saved<T>(k: string, d: T): T {
  try {
    const v = localStorage.getItem(LS + k);
    return v === null ? d : (JSON.parse(v) as T);
  } catch {
    return d;
  }
}
function save(k: string, v: unknown) {
  try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch { /* ignore */ }
}

export interface Store {
  connected: boolean;
  schema: SchemaMsg | null;
  entities: Map<string, Entity>;
  params: Map<string, Param>;
  channels: Map<string, Channel>;
  state: StateMsg | null;
  slow: SlowMsg | null;
  events: SimEvent[];
  selected: string;
  hovered: string | null;
  truthView: boolean; // cosmetic for now: dims truth-only channels when false
  chartChannels: string[]; // "<channel id>" or "<channel id>[k]"
  naming: "id" | "name"; // global toggle: variable ids or natural-language names
  page: Page;
  overlay: Overlay; // satellite view colouring
  xray: boolean; // satellite view: semi-transparent shell, internal blocks visible
  fieldLines: boolean; // magnetic field lines in orbit + satellite view
  bottomTall: boolean; // enlarged bottom bar
  settings: Settings;
  selHighlight: boolean; // phase 8
  quit: boolean; // phase 8: simulator stopped
  menuOpen: boolean; // phase 7 start menu
  cinematic: boolean; // phase 25: launch cinematic playing
  cineResume: boolean; // phase 25: un-pause the simulation when the cinematic ends (Launch with cinematic)
  fadeIn: number; // phase 25: counter: fade from black into the live view
  skipping: string | null; // phase 7: time skip in progress (text)
  view: string; // phase 6: active centre view (orbit | satellite | ground | camera)
  tempAbsolute: boolean; // temperature overlay: colour by each part's limits instead of current min..max
  recvAt: number; // performance.now() when the last state arrived
  ops: OpsState | null; // sequencer state (null = not available)
  opsAvailable: boolean | null; // null = unknown yet
  version: number; // bumps on every change
  history: { met: Float64Array; t: Float64Array; v: Float32Array[]; len: number; head: number; width: number };
}

export const store: Store = {
  connected: false,
  schema: null,
  entities: new Map(),
  params: new Map(),
  channels: new Map(),
  state: null,
  slow: null,
  events: [],
  selected: "sc",
  hovered: null,
  truthView: true,
  chartChannels: saved("chart", ["eps.soc", "thermal.t.battery", "eps.p_net"]),
  naming: saved("naming", "id"),
  page: "live",
  overlay: "none",
  xray: false,
  fieldLines: false,
  bottomTall: saved("bottomTall", false),
  settings: initialSettings(),
  tempAbsolute: false,
  view: "orbit",
  menuOpen: true,
  cinematic: false,
  cineResume: false,
  fadeIn: 0,
  selHighlight: true,
  quit: false,
  skipping: null,
  recvAt: 0,
  ops: null,
  opsAvailable: null,
  version: 0,
  history: { met: new Float64Array(HISTORY), t: new Float64Array(HISTORY), v: [], len: 0, head: 0, width: 0 },
};

const listeners = new Set<() => void>();
let pending = false;
function emit() {
  store.version++;
  if (pending) return;
  pending = true;
  // coalesce bursts of messages into one React notification per frame
  requestAnimationFrame(() => {
    pending = false;
    listeners.forEach((l) => l());
  });
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useStore<T>(sel: (s: Store) => T): T {
  return useSyncExternalStore(subscribe, () => sel(store));
}
/** Re-render on every store change; read store directly afterwards. */
export function useVersion(): number {
  return useSyncExternalStore(subscribe, () => store.version);
}

// ---------------------------------------------------------------- actions
export function select(id: string) {
  store.selected = id;
  store.selHighlight = true;
  emit();
}
/** phase 25: select from the lists (entity tree, Systems): also shows the inspector if it is hidden */
export function selectAndShow(id: string) {
  select(id);
  if (!store.settings.showRight) setSettings({ showRight: true });
}
/** phase 8: click on empty space: drop the 3D highlight, keep the inspector selection */
export function clearHighlight() {
  if (!store.selHighlight) return;
  store.selHighlight = false;
  emit();
}
export function setHovered(id: string | null) {
  if (store.hovered !== id) {
    store.hovered = id;
    emit();
  }
}
export function setTruthView(v: boolean) {
  store.truthView = v;
  emit();
}
export function setChartChannels(ids: string[]) {
  store.chartChannels = ids;
  save("chart", ids);
  emit();
}
export function setUi(patch: Partial<Pick<Store, "naming" | "page" | "overlay" | "xray" | "fieldLines" | "bottomTall" | "view" | "menuOpen" | "skipping" | "quit" | "cinematic" | "cineResume" | "fadeIn">>) {
  Object.assign(store, patch);
  if (patch.naming) save("naming", patch.naming);
  if (patch.bottomTall !== undefined) save("bottomTall", patch.bottomTall);
  emit();
}
export function setSettings(patch: Partial<Settings>) {
  store.settings = { ...store.settings, ...patch };
  save("settings", store.settings);
  pushServerSettings();
  emit();
}
// Settings are also kept by the server in saves/ui_settings.json: browser storage belongs to one address
// (host and port), and the launcher moves to the next free port when 8000 is busy, which used to start
// the app with fresh defaults.
let serverSettings = false;
let putTimer: number | undefined;
function pushServerSettings() {
  if (!serverSettings) return;
  window.clearTimeout(putTimer);
  putTimer = window.setTimeout(() => {
    fetch("/api/ui-settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(store.settings) })
      .catch(() => { /* server gone: browser storage still has them */ });
  }, 400);
}
/** Before the first render: take the settings kept by the server; with none kept yet (first start of
 *  this install), hand it this browser's settings or the defaults so they stay from now on. */
export async function loadServerSettings() {
  try {
    const r = await fetch("/api/ui-settings", { cache: "no-store" });
    if (!r.ok) return;
    const s = (await r.json()) as Partial<Settings> | null;
    serverSettings = true;
    if (s && typeof s === "object") {
      store.settings = { ...DEFAULT_SETTINGS, ...s };
      save("settings", store.settings);
      emit();
    } else {
      pushServerSettings();
    }
  } catch { /* an older server without the endpoint: browser storage only */ }
}
export function setTempAbsolute(v: boolean) {
  store.tempAbsolute = v;
  emit();
}
export function setOps(o: OpsState | null, available: boolean) {
  store.ops = o;
  store.opsAvailable = available;
  emit();
}
/** Parameter value (SI) or a default. */
export function pv<T = number>(id: string, d: T): T {
  const p = store.params.get(id);
  return p ? (p.value as unknown as T) : d;
}

// ---------------------------------------------------------------- telemetry access
export function tm(id: string): number[] | null {
  const ch = store.channels.get(id);
  const st = store.state;
  if (!ch || !st) return null;
  const out: number[] = [];
  for (let k = 0; k < ch.size; k++) out.push((st.v[ch.offset + k] as number) ?? NaN);
  return out;
}
export function tm1(id: string): number {
  const v = tm(id);
  return v ? v[0] : NaN;
}

// ---------------------------------------------------------------- connection
let ws: WebSocket | null = null;
let reqId = 0;
const waiting = new Map<number, (m: { ok: boolean; result?: unknown; error?: string }) => void>();

function wsUrl() {
  const proto = location.protocol === "https:" ? "wss" : "ws";
  return `${proto}://${location.host}/ws`;
}

export function connect() {
  ws = new WebSocket(wsUrl());
  ws.onopen = () => {
    store.connected = true;
    emit();
  };
  ws.onclose = () => {
    store.connected = false;
    emit();
    if (!store.quit) setTimeout(connect, 1000);
  };
  ws.onmessage = (ev) => handle(JSON.parse(ev.data) as ServerMsg);
}

function send(msg: Record<string, unknown>): Promise<{ ok: boolean; result?: unknown; error?: string }> {
  return new Promise((resolve) => {
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      resolve({ ok: false, error: "not connected" });
      return;
    }
    const req = ++reqId;
    waiting.set(req, resolve);
    ws.send(JSON.stringify({ ...msg, req }));
  });
}

export const api = {
  setParam: (id: string, value: ParamValue) => send({ type: "set_param", id, value }),
  control: (c: { paused?: boolean; warp?: number }) => send({ type: "control", ...c }),
  restart: (overrides: Record<string, ParamValue> = {}) => send({ type: "restart", overrides }),
};

function handle(m: ServerMsg) {
  switch (m.type) {
    case "schema": {
      store.schema = m;
      store.entities = new Map(m.entities.map((e) => [e.id, e]));
      store.params = new Map(m.params.map((p) => [p.id, p]));
      store.channels = new Map(m.channels.map((c) => [c.id, c]));
      const h = store.history;
      h.width = m.tm_length;
      h.v = [];
      for (let i = 0; i < m.tm_length; i++) h.v.push(new Float32Array(HISTORY));
      h.len = 0;
      h.head = 0;
      break;
    }
    case "state": {
      const prev = store.state;
      if (prev && prev.mission_id !== m.mission_id) {
        store.history.len = 0;
        store.events = [];
      }
      if (prev?.skipping && !m.skipping) store.skipping = null;
      store.state = m;
      store.recvAt = performance.now();
      record(m);
      break;
    }
    case "slow":
      store.slow = m;
      if (m.ops !== undefined) {
        store.ops = m.ops ?? null;
        store.opsAvailable = !!m.ops;
      }
      break;
    case "events":
      store.events = store.events.concat(m.events).slice(-2000);
      break;
    case "params":
      for (const p of m.params) store.params.set(p.id, p);
      store.params = new Map(store.params); // new identity for selectors
      break;
    case "ack": {
      const cb = waiting.get(m.req);
      waiting.delete(m.req);
      cb?.(m);
      break;
    }
  }
  emit();
}

function record(m: StateMsg) {
  const h = store.history;
  if (h.width !== m.v.length) return;
  const last = h.len ? h.met[(h.head - 1 + HISTORY) % HISTORY] : -Infinity;
  if (m.met === last) return; // paused: nothing new
  if (m.met < last) h.len = 0; // restart
  h.met[h.head] = m.met;
  h.t[h.head] = m.t;
  for (let i = 0; i < h.width; i++) h.v[i][h.head] = (m.v[i] as number) ?? NaN;
  h.head = (h.head + 1) % HISTORY;
  h.len = Math.min(h.len + 1, HISTORY);
}
export const HISTORY_SIZE = HISTORY;

/** Iterate the history ring in time order: cb(j, met) with ring index j. */
export function historyEach(cb: (j: number, met: number) => void, fromMet = -Infinity) {
  const h = store.history;
  for (let i = 0; i < h.len; i++) {
    const j = (h.head - h.len + i + HISTORY) % HISTORY;
    if (h.met[j] >= fromMet) cb(j, h.met[j]);
  }
}

// ---------------------------------------------------------------- REST helper
export async function rest<T = unknown>(method: string, url: string, body?: unknown): Promise<T> {
  const r = await fetch(url, {
    method,
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) {
    let msg = `${r.status}`;
    try { msg = (await r.json()).detail ?? msg; } catch { /* ignore */ }
    throw new Error(msg);
  }
  // phase 7: the static catch-all answers unknown /api paths with index.html: treat as absent
  if (!(r.headers.get("content-type") ?? "").includes("json")) throw new Error("404");
  return (await r.json()) as T;
}
