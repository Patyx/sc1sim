// Wire types. Must match docs/CONTRACTS.md and spacecoffee_sim/server/*.py.
// All numeric values on the wire are SI. display = si * scale + offset.

export interface Entity {
  id: string;
  name: string;
  kind: string;
  parent: string | null;
  description: string;
}

export type ParamValue = number | boolean | string | number[];

export interface Param {
  id: string;
  value: ParamValue;
  type: "float" | "int" | "bool" | "enum" | "str" | "vec";
  unit: string;
  display_unit: string;
  scale: number;
  offset: number;
  min: number | null;
  max: number | null;
  description: string;
  group: string;
  entity: string;
  options: string[] | null;
  restart_required: boolean;
  assumed: boolean;
  default: ParamValue;
  rev: number;
  label?: string;
}

export interface Channel {
  id: string;
  offset: number;
  size: number;
  unit: string;
  display_unit: string;
  scale: number;
  disp_offset: number;
  description: string;
  group: string;
  entity: string;
  truth_only: boolean;
  labels: string[] | null;
  kind: "float" | "bool" | "enum";
  enum: string[] | null;
}

export interface SchemaMsg {
  type: "schema";
  mission_id: number;
  tick: number;
  entities: Entity[];
  params: Param[];
  channels: Channel[];
  tm_length: number;
  modules: { name: string; rate: number; order: number }[];
  warp_steps: number[];
  model_map: ModelMap;
  inspector?: InspectorLayout; // phase 11: config/inspector.yaml
}

// ---- phase 11: Inspector layout (config/inspector.yaml)
export interface InspectorSection { section: string; color?: string; params?: string[]; channels?: string[]; desc?: string }
export interface InspectorLayout { hidden?: string[]; entities?: Record<string, InspectorSection[]> }

export interface ModelMap {
  units_to_mm?: number;
  origin_mm?: number[];
  bodies?: Record<string, string>;
}

export interface StateMsg {
  type: "state";
  mission_id: number;
  n: number;
  t: number; // s since J2000
  utc: string;
  met: number;
  paused: boolean;
  warp: number;
  warp_achieved: number;
  lagging: boolean;
  params_rev: number;
  events_seq: number;
  skipping?: boolean;
  v: (number | null)[];
}

export interface Pass {
  aos: number;
  los: number;
  tca: number;
  max_el: number;
  aos_az: number;
  los_az: number;
  tca_az: number;
  duration: number;
  in_progress: boolean;
  complete: boolean;
}

export interface SlowMsg {
  type: "slow";
  mission_id: number;
  t: number;
  orbit_path: { t: number[]; r: number[][] };
  ground_track: { t: number[]; latlon: number[][]; lit?: number[] };
  passes: Pass[];
  gs: { lat: number; lon: number; alt: number; min_elev: number };
  ephemeris: { start: number; end: number; step: number; compute_ms: number };
  ops?: OpsState | null;
}

// ---- ops sequencer (docs/contracts/ops.md on branch phase3-ops; tolerant of absence)
export interface OpsArg { name: string; type: string; unit?: string | null; options?: string[] | null }
export interface OpsCommandDef { id: string; name: string; args: OpsArg[] }
export interface OpsScheduleItem {
  id: string | number; command: string; args: Record<string, unknown>; exec_met: number | null; state: string; via: string;
}
export interface OpsQueueItem {
  id: string | number; name: string; kind: string; size_kb: number; sent_kb: number;
  packets_total?: number; packets_done?: number; packets_lost?: number; packets_resent?: number; cells?: string; // phase 11
}
export interface OpsState {
  mode: string;
  modes: { id: string; name: string }[];
  commands: OpsCommandDef[];
  schedule: OpsScheduleItem[];
  queue: OpsQueueItem[];
  ground: { last_contact_met: number | null; age_s: number | null };
  faults?: OpsFault[] | null; // phase 11: active faults (truth only)
}
export interface OpsFault { fault: string; value: string; since_met: number; until_met: number | null }

export interface SimEvent {
  seq: number;
  t: number;
  met: number;
  kind: string;
  source: string;
  msg: string;
  data: Record<string, unknown>;
  level: string;
}

export type ServerMsg =
  | SchemaMsg
  | StateMsg
  | SlowMsg
  | { type: "events"; events: SimEvent[] }
  | { type: "params"; params: Param[] }
  | { type: "ack"; req: number; ok: boolean; result?: unknown; error?: string };
