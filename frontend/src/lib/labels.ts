// Natural-language names for parameters and channels (global ID / NAME toggle).
// Parameters: YAML `label` if given, else a short form of the description.
// Channels: generated from the id pattern, else a short form of the description.
import { store } from "./store";
import type { Channel, Param } from "./types";

export const NODE_NAMES: Record<string, string> = {
  zp: "Z+ front", zm: "Z- back", yp: "Y+ top", ym: "Y- plate", xp: "X+ side", xm: "X- side",
  wing_xp: "Wing X+", wing_xm: "Wing X-", wing_xp_outer: "Wing X+ outer", wing_xp_inner: "Wing X+ inner",
  wing_xm_outer: "Wing X- outer", wing_xm_inner: "Wing X- inner",
  battery: "Battery", antenna: "Antenna tape", obc: "OBC", radio: "Radio", camera: "Camera", vat: "Thruster", frame: "Frame",
  housekeeping: "Housekeeping", adcs: "ADCS", comms: "Radio", heater: "Battery heater",
  burn_xp: "Wing X+ burn wire", burn_xm: "Wing X- burn wire", burn_antenna: "Antenna burn wire",
};

export function shortDesc(d: string, max = 110): string {   // phase 10: CSS truncates to the bar width
  let s = d.replace(/\s*\([^)]*\)/g, "").trim();
  s = s.split(/;| - |\. /)[0].trim();
  if (s.length > max) {
    const cut = s.lastIndexOf(" ", max - 1);
    s = s.slice(0, cut > 15 ? cut : max - 1) + "…";
  }
  return s;
}

const CH_RULES: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^thermal\.t\.(\w+)$/, (m) => `${NODE_NAMES[m[1]] ?? m[1]} temperature`],
  [/^eps\.panel_(\w+)\.p_out$/, (m) => `${NODE_NAMES[m[1]] ?? m[1]} solar power`],
  [/^eps\.panel_(\w+)\.p_avail$/, (m) => `${NODE_NAMES[m[1]] ?? m[1]} solar power available`],
  [/^eps\.mppt_(\w+)\.p_avail$/, (m) => `MPPT ${NODE_NAMES[m[1]] ?? m[1]} output available`],
  [/^eps\.panel_(\w+)\.q_abs$/, (m) => `${NODE_NAMES[m[1]] ?? m[1]} absorbed heat`],
  [/^eps\.mppt_(\w+)\.p_out$/, (m) => `MPPT ${NODE_NAMES[m[1]] ?? m[1]} output`],
  [/^eps\.mppt_(\w+)\.p_in$/, (m) => `MPPT ${NODE_NAMES[m[1]] ?? m[1]} input`],
  [/^eps\.load_(\w+)\.p_batt$/, (m) => `${NODE_NAMES[m[1]] ?? m[1]} power draw`],
  [/^illum\.vf\.(\w+)$/, (m) => `${NODE_NAMES[m[1]] ?? m[1]} Earth view factor`],
  [/^illum\.(\w+)$/, (m) => (m[1] === "albedo_cos" ? "Albedo factor" : `${NODE_NAMES[m[1]] ?? m[1]} illumination`)],
];

const CH_FIXED: Record<string, string> = {
  "eps.soc": "Battery charge", "eps.p_net": "Battery net power", "eps.p_bus_in": "Solar generation",
  "eps.p_load": "Total consumption", "gs.el": "Elevation", "gs.az": "Azimuth", "comms.margin": "Link margin",
  "orbit.alt": "Altitude", "env.sun_fraction": "Sunlight", "adcs.point_err": "Pointing error", "att.rate": "Body rate",
};

export function channelLabel(c: Channel): string {
  if (CH_FIXED[c.id]) return CH_FIXED[c.id];
  for (const [re, f] of CH_RULES) {
    const m = c.id.match(re);
    if (m) return f(m);
  }
  return shortDesc(c.description) || c.id;
}

export function paramLabel(p: Param): string {
  return p.label || shortDesc(p.description) || p.id.slice(p.entity.length + 1);
}

/** Channel name honouring the global ID/NAME toggle. `short` drops the module prefix in ID mode. */
export function chName(c: Channel | undefined, id: string, short = false): string {
  if (!c) return id;
  if (store.naming === "name") return channelLabel(c);
  return short ? c.id.split(".").slice(1).join(".") : c.id;
}

/** Name for a channel id or "id[k]" component. */
export function chNameById(id: string, short = false): string {
  const m = id.match(/^(.*)\[(\d+)\]$/);
  const base = m ? m[1] : id;
  const c = store.channels.get(base);
  const n = chName(c, base, short);
  return m ? `${n} [${c?.labels?.[+m[2]] ?? m[2]}]` : n;
}

export function pName(p: Param, short = true): string {
  if (store.naming === "name") return paramLabel(p);
  return short ? p.id.slice(p.entity.length + 1) : p.id;
}
