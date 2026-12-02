// Left bar: subsystems overview (temperature, signed power, state) with the
// entity tree in a second tab. Rows select the entity in the inspector.
import { sampleRows, sparkData, SPARK_N } from "../lib/spark";
import { useState } from "react";
import { selectAndShow, setHovered, store, tm, tm1, useVersion } from "../lib/store";
import { fmtNum } from "../lib/format";
import { entityLevel, levelClass, levelOf, type Level } from "../lib/alarms";
import EntityTree from "./EntityTree";
import SatIcon from "./SatIcon";
import { subsystemStates } from "../lib/states";

type St = "active" | "standby" | "off";
interface Row {
  id: string; // entity
  name: string;
  temp?: string; // thermal.t.<node> channel id
  power: number; // W, + generation, - consumption
  state: St;
  aux?: string;
  title?: string;
  energy?: number; // J over the last orbit (+ generated / charged, - consumed); undefined = no column value
  sub?: boolean; // phase 16: secondary row (italic name)
  noPowerSpark?: boolean; // phase 16: sparkline without the power line
}

const v = (id: string) => (store.channels.has(id) ? tm1(id) : NaN);
const par = (id: string) => store.params.get(id)?.value;
const ename = (id: string, d: string) => store.entities.get(id)?.name ?? d;

function rows(): { title: string; rows: Row[]; total?: number; etotal?: number }[] {
  const cut = v("eps.load_cutoff") > 0.5;
  const load = (k: string) => -(v(`eps.load_${k}.p_batt`) || 0);
  // phase 16: last-orbit energy (J) per load / surface from the EPS running window
  const eCh = (id: string) => { const c = store.channels.get(id); const a = tm(id); return c && a ? new Map((c.labels ?? []).map((l, k) => [l, a[k]])) : null; };
  const eL = eCh("eps.e_orbit_load"), eP = eCh("eps.e_orbit_panel_avail") ?? eCh("eps.e_orbit_panel");   // phase 25: available
  const eload = (k: string) => (eL?.has(k) ? -(eL.get(k) as number) : undefined);
  const epanel = (sides: string[]) => (eP ? sides.reduce((a, s) => a + (eP.get(s) ?? 0), 0) : undefined);
  const adcsMode = store.channels.get("adcs.mode")?.enum?.[Math.round(v("adcs.mode"))] ?? "?";
  const radioMode = String(par("radio.mode") ?? "");
  const obcMode = String(par("obc.mode") ?? "");
  const sf = v("comms.sf");
  const subs: Row[] = [
    { id: "obc", name: ename("obc", "OBC"), temp: "thermal.t.obc", power: load("obc"), energy: eload("obc"), state: cut ? "off" : obcMode === "light-sleep" ? "standby" : "active", aux: obcMode },
    { id: "radio", name: ename("radio", "Radio"), temp: "thermal.t.radio", power: load("comms"), energy: eload("comms"),
      state: cut || radioMode === "off" ? "off" : v("comms.tx_frac") > 0.01 ? "active" : "standby",
      aux: v("comms.link_up") > 0.5 ? `SF${isFinite(sf) ? sf.toFixed(0) : "?"} link` : radioMode },
    // phase 16: the antenna sits under the radio (its power is only the deployment burn wire)
    { id: "antenna", name: "Antenna", temp: "thermal.t.antenna", power: load("burn_antenna"), energy: eload("burn_antenna"), sub: true, noPowerSpark: true,
      state: par("antenna.burn_on") ? "active" : par("sc.deployed") ? "standby" : "off", aux: par("sc.deployed") ? "deployed" : "stowed",
      title: "power: deployment burn wire" },
    { id: "adcs", name: ename("adcs", "ADCS"), temp: "thermal.t.frame", power: load("adcs"), energy: eload("adcs"),
      state: cut || adcsMode === "off" ? "off" : "active", aux: adcsMode, title: "temperature: frame node" },
    { id: "camera", name: ename("camera", "Camera"), temp: "thermal.t.camera", power: load("camera"), energy: eload("camera"),
      state: cut ? "off" : (par("camera.capture_duty") as number) > 0 ? "active" : "off" },
    { id: "vat", name: ename("vat", "Thruster"), temp: "thermal.t.vat", power: load("vat"), energy: eload("vat"),
      state: cut ? "off" : load("vat") < -1e-4 ? "active" : "off", aux: par("vat.manual") !== "auto" ? `manual ${par("vat.manual")}` : undefined },
  ];
  const soc = v("eps.soc");
  const power: Row[] = [
    { id: "eps", name: ename("eps", "EPS"), temp: "thermal.t.frame", power: v("eps.p_bus_in") - v("eps.p_load"), state: cut ? "off" : "active",
      aux: `gen ${fmtNum(v("eps.p_bus_in") * 1000)}${store.channels.has("eps.p_bus_avail") && v("eps.p_bus_avail") - v("eps.p_bus_in") > 1e-3 ? ` / avail ${fmtNum(v("eps.p_bus_avail") * 1000)}` : ""}`,
      title: "power: MPPT output − total consumption (mW)\ngen: MPPT output used; avail: what the panels could give now (shown when the battery is full or charging is inhibited)\norbit energy: the EPS's own draw (housekeeping)", energy: eload("housekeeping") },
    { id: "battery", name: ename("battery", "Battery"), temp: "thermal.t.battery", power: v("eps.p_net"),
      state: cut ? "off" : "active", aux: `${isFinite(soc) ? (soc * 100).toFixed(0) : "—"} %`, title: "power: + charging, − discharging", energy: store.channels.has("eps.e_orbit_batt") ? v("eps.e_orbit_batt") : undefined },
    { id: "battery", name: "Battery heater", power: load("heater"), energy: eload("heater"),
      state: par("battery.heater_enabled") === false ? "off" : v("thermal.heater_on") > 0.5 ? "active" : "standby" },
    // phase 13: heating resistor on the OBC
    ...(store.channels.has("thermal.obc_heater_on") ? [{ id: "obc", name: "OBC heater", power: load("obc_heater"), energy: eload("obc_heater"),
      state: (par("obc.heater_mode") === "off" ? "off" : v("thermal.obc_heater_on") > 0.5 ? "active" : "standby") as Row["state"],
      aux: String(par("obc.heater_mode") ?? "") }] : []),
  ];
  const panel = (id: string, key: string, sides: string[]): Row => {
    // phase 25: available power (before curtailment), so orientation shows even at full charge
    const av = store.channels.has(`eps.panel_${sides[0]}.p_avail`);
    const p = sides.reduce((a, s) => a + (v(`eps.panel_${s}.${av ? "p_avail" : "p_out"}`) || 0), 0);
    const en = par(`${id}.enabled`);
    return { id, name: ename(id, key), temp: `thermal.t.${key}`, power: p, energy: epanel(sides),
      state: en === false ? "off" : p > 1e-4 ? "active" : "standby",
      aux: `${(Math.max(0, ...sides.map((s) => v(`illum.${s}`) || 0)) * (v("env.sun_fraction") || 0) * 100).toFixed(0)} % lit`,   // phase 35: ignores the battery state
      title: "power: what the cells can give now (mW), whether or not the battery takes it\norbit energy: available over the last orbit" };
  };
  const solar: Row[] = [
    panel("face.zm", "zm", ["zm"]), panel("face.yp", "yp", ["yp"]), panel("face.ym", "ym", ["ym"]),
    panel("face.xp", "xp", ["xp"]), panel("face.xm", "xm", ["xm"]),
    panel("wing.xp", "wing_xp", ["wing_xp_outer", "wing_xp_inner"]), panel("wing.xm", "wing_xm", ["wing_xm_outer", "wing_xm_inner"]),
    { id: "face.zp", name: ename("face.zp", "Z+ front"), temp: "thermal.t.zp", power: 0, energy: 0, state: "off", aux: "no cells" },
  ];
  return [
    { title: "SUBSYSTEMS", rows: subs },
    { title: "POWER", rows: power },
    { title: "SOLAR PANELS", rows: solar, total: solar.reduce((a, r) => a + (r.power || 0), 0),
      etotal: eP ? solar.reduce((a, r) => a + (r.energy ?? 0), 0) : undefined },
  ];
}

/** phase 6: status row (temperature channel, signed power W, state, aux) of an entity, for the hover box. */
export function entityStatus(id: string): Row | undefined {
  for (const g of rows()) for (const r of g.rows) if (r.id === id) return r;
  return undefined;
}

export default function LeftBar() {
  const [tab, setTab] = useState<"sys" | "tree">("sys");
  return (
    <div className="leftbar">
      <div className="tabs left-tabs">
        <button className={"tab" + (tab === "sys" ? " on" : "")} onClick={() => setTab("sys")}>SYSTEMS</button>
        <button className={"tab" + (tab === "tree" ? " on" : "")} onClick={() => setTab("tree")}>ENTITY TREE</button>
      </div>
      <div className="leftbar-body">{tab === "sys" ? <Overview /> : <EntityTree />}</div>
      <div className="leftbar-foot">
        <span className="dim">SPACECOFFEE-1 SIM</span>
        <SatIcon size={22} title="SpaceCoffee-1 mission simulator" />
        <div className={"conn " + (store.connected ? "ok" : "bad")} title={store.connected ? "connected to the simulator" : "disconnected"} />
      </div>
    </div>
  );
}

function Overview() {
  useVersion();
  const groups = rows();
  // phase 14: sparkline samples (power and temperature of each row over the last orbit)
  sampleRows(groups.flatMap((g) => g.rows.map((r) => ({ key: rowKey(r), power: r.power, temp: r.temp ? v(r.temp) : NaN }))));
  // phase 35: real net = what the panels could give minus what is used (not cut to 0 when the battery is full)
  const curt = v("eps.p_bus_avail") - v("eps.p_bus_in");
  const net = v("eps.p_net") + (isFinite(curt) && curt > 0 ? curt : 0);
  const sp = store.settings.sparklines;
  // phase 19: orbit budget (available generation) and usage (consumption, battery side) in joules
  const per = v("orbit.period");
  const budget = v("eps.p_gen_avg") * per, usage = v("eps.p_cons_avg") * per;
  const J = (x: number) => (isFinite(x) ? x.toFixed(0) : "—");
  const adcsMode = store.channels.get("adcs.mode")?.enum?.[Math.round(v("adcs.mode"))] ?? "—";
  const opsMode = store.ops ? store.ops.modes.find((m) => m.id === store.ops!.mode)?.name ?? store.ops.mode : null;
  return (
    <div className={"overview" + (sp ? " sparks" : "")}>
      {/* phase 25: spacecraft mode moved here from the top bar */}
      <div className="ov-summary ov-mode" title={opsMode ? "Spacecraft mode (sequencer)" : "Active ADCS mode (no sequencer connected)"}>
        <span>{opsMode ? "MODE" : "ADCS"} <b>{(opsMode ?? adcsMode).toUpperCase()}</b></span>
        {opsMode && <span className="dim">ADCS <b>{adcsMode.toUpperCase()}</b></span>}
      </div>
      <div className="ov-summary">
        <span title="Power balance: available solar power minus consumption (mW), whether or not the battery can take the surplus">NET <b className={"num " + (net >= 0 ? "pos" : "neg")}>{net >= 0 ? "+" : ""}{fmtNum(net * 1000)}</b> mW</span>
        <span className={levelClass(levelOf("eps.soc", v("eps.soc")))}>SOC <b className="num">{(v("eps.soc") * 100).toFixed(0)}</b> %</span>
      </div>
      <div className="ov-summary ov-budget">
        <span title="Energy available over one orbit: orbit-average MPPT output (uncurtailed) × period">ORBIT BUDGET <b className="num pos">{J(budget)}</b> J</span>
        <span title="Energy used over one orbit: orbit-average consumption (battery side) × period">ORBIT USAGE <b className={"num " + (usage > budget ? "neg" : "")}>{J(usage)}</b> J</span>
      </div>
      <div className="ov-head">
        <span>UNIT</span>
        {sp && <span title="Last orbit: power (coloured, 0 line dotted) and temperature (grey; amber near and red outside the operating range)" className="ov-hspark">ORBIT GRAPH</span>}
        <span>°C</span><span>mW</span>
        <span title="Energy over the last orbit (running window of one period), joules: + generated / charged, − consumed (battery side)">J/ORB</span>
        <span>STATE</span>
      </div>
      {groups.map((g) => (
        <div key={g.title}>
          <div className="ov-group"><span className="ov-gname">{g.title}</span>
            {g.total !== undefined && <span className={"num ov-gtot " + (g.total > 5e-4 ? "pos" : "zero")} title="Sum of the rows below, mW">
              {g.total > 5e-4 ? "+" + fmtNum(g.total * 1000) : "0"}</span>}
            {g.etotal !== undefined && <span className={"num ov-getot " + (g.etotal > 0.5 ? "pos" : "zero")} title="Sum of the rows below, J over the last orbit">
              {fmtE(g.etotal)}</span>}</div>
          {g.rows.map((r, i) => <OvRow key={g.title + i} r={r} />)}
        </div>
      ))}
    </div>
  );
}

/** phase 19: energy text in J (signed, whole joules). */
function fmtE(j: number): string {
  if (Math.abs(j) < 0.5) return "0";
  return (j > 0 ? "+" : "−") + Math.abs(j).toFixed(0);
}

/** phase 16: faults injected (truth) that affect a row, as short labels. */
const FAULT_ROWS: [string, (val: unknown, r: Row) => boolean, (val: unknown) => string][] = [
  ["mtq_x", (_, r) => r.id === "adcs", (x) => `MTQ X ${x}`], ["mtq_y", (_, r) => r.id === "adcs", (x) => `MTQ Y ${x}`],
  ["mtq_z", (_, r) => r.id === "adcs", (x) => `MTQ Z ${x}`], ["mag", (_, r) => r.id === "adcs", (x) => `mag ${x}`],
  ["gyro", (_, r) => r.id === "adcs", (x) => `gyro ${x}`], ["css_dead", (_, r) => r.id === "adcs", () => "sun sensors dead"],
  ["deploy_wing_xp", (_, r) => r.id === "wing.xp", () => "won't deploy"], ["deploy_wing_xm", (_, r) => r.id === "wing.xm", () => "won't deploy"],
  ["deploy_antenna", (_, r) => r.id === "antenna", () => "won't deploy"],
  ["mppt_dead", (x, r) => r.id === `face.${x}` || r.id === String(x).replace("wing_", "wing."), () => "MPPT dead"],
  ["panel_degraded", (x, r) => r.id === `face.${x}` || r.id === String(x).replace("wing_", "wing."), () => "degraded"],
  ["radio_silent", (_, r) => r.id === "radio", () => "silent"], ["radio_reset", (_, r) => r.id === "radio", () => "reset"],
  ["tx_degrade", (_, r) => r.id === "radio", (x) => `TX −${x} dB`],
  ["heater", (_, r) => r.name === "Battery heater", (x) => `stuck ${String(x).replace("stuck_", "")}`],
  ["thermistor_offset", (_, r) => r.id === "battery" && r.name !== "Battery heater", (x) => `thermistor ${Number(x) > 0 ? "+" : ""}${x} K`],
  ["obc_reboot", (_, r) => r.id === "obc" && r.name !== "OBC heater", () => "rebooting"],
];
function rowFaults(r: Row): string[] {
  if (!store.truthView) return [];   // injected faults are truth only
  const out: string[] = [];
  for (const [k, hit, label] of FAULT_ROWS) {
    const val = store.params.get(`faults.${k}`)?.value;
    if (val === undefined || val === null || val === false || val === "none" || val === 0 || val === "") continue;
    if (hit(val, r)) out.push(label(val));
  }
  return out;
}

function OvRow({ r }: { r: Row }) {
  const sp = store.settings.sparklines;
  const si = store.settings.stateIcons ? subsystemStates().find((s) => s.id === r.id && r.name !== "Battery heater") : undefined;
  const T = r.temp ? v(r.temp) : NaN;
  const tl: Level = r.temp ? levelOf(r.temp, T) : 0;
  const el = entityLevel(r.id);
  const sel = store.selected === r.id;
  const faults = rowFaults(r);
  const e = r.energy;
  // phase 19: the state column also flags problems: FAULT (injected, truth view) > WARN (temperature outside its limits) > state
  const warn = tl === 2;
  const st = faults.length ? { cls: "st-fault", txt: "FAULT", tip: "Injected fault (truth only): " + faults.join(", ") }
    : warn ? { cls: "st-warn", txt: "WARN", tip: "Temperature outside the operating limits" }
    : { cls: "st-" + r.state, txt: r.state === "active" ? "ACT" : r.state === "standby" ? "STBY" : "OFF", tip: r.state };
  return (
    <div className={"ov-row" + (sel ? " sel" : "") + (el === 2 ? " row-red" : el === 1 ? " row-amber" : "") + (r.sub ? " ov-subrow" : "")}
      onClick={() => selectAndShow(r.id)} onMouseEnter={() => setHovered(r.id)} onMouseLeave={() => setHovered(null)}
      title={(r.title ? r.title + "\n" : "") + r.id}>
      <span className="ov-name">{si && <b className={"ov-ic" + (si.active ? " act" : "")} title={si.text}>{si.icon}</b>}{r.name}{r.aux && <i>{r.aux}</i>}</span>
      {sp && <Spark k={rowKey(r)} node={r.temp?.replace("thermal.t.", "")} noPower={r.noPowerSpark} />}
      <span className={"num ov-t " + levelClass(tl)}>{isFinite(T) ? String(Math.round(T - 273.15) || 0) : ""}</span>
      <span className={"num ov-p " + (r.power > 5e-4 ? "pos" : r.power < -5e-4 ? "neg" : "zero")}>
        {Math.abs(r.power) < 5e-4 ? "0" : (r.power > 0 ? "+" : "−") + fmtNum(Math.abs(r.power) * 1000)}
      </span>
      <span className={"num ov-e " + (e === undefined || !isFinite(e) ? "zero" : e > 0.5 ? "pos" : e < -0.5 ? "neg" : "zero")}>
        {e === undefined || !isFinite(e) ? "" : fmtE(e)}
      </span>
      <span className={"ov-st " + st.cls} title={st.tip}>{st.txt}</span>
    </div>
  );
}

const rowKey = (r: Row) => `${r.id}:${r.name}`;

/** phase 14: last-orbit sparkline: power (green above 0, orange below, dotted zero) and temperature
 *  (grey; phase 16: red where outside the node's operating range). */
function Spark({ k, node, noPower }: { k: string; node?: string; noPower?: boolean }) {
  const d = sparkData(k);
  const W = 50, H = 20;
  if (!d) return <span className="ov-spark" />;
  const n = SPARK_N;
  const x = (i: number) => W - ((d.p.length - 1 - i) / (n - 1)) * W;
  const yOf = (y: number, lo: number, hi: number) => H - 1 - ((y - lo) / (hi - lo || 1)) * (H - 2);
  const line = (ys: number[], lo: number, hi: number) => ys.map((y, i) => `${x(i).toFixed(1)},${yOf(y, lo, hi).toFixed(1)}`).join(" ");
  const pf = d.p.filter(isFinite), tf = d.t.filter(isFinite);
  const pmax = Math.max(1e-4, ...pf.map(Math.abs));
  const tlo = Math.min(...tf), thi = Math.max(...tf);
  const last = pf.length ? pf[pf.length - 1] : 0;
  const z = H - 1 - ((0 + pmax) / (2 * pmax)) * (H - 2);
  const ts = d.t.map((t) => (isFinite(t) ? t : tlo));
  // red segments where the temperature is outside the operating range
  // phase 19: temperature segments coloured by limit level (amber near, red outside the operating range)
  let red = "", amb = "";
  if (node && tf.length > 1) {
    const lv = (t: number) => (isFinite(t) ? levelOf(`thermal.t.${node}`, t) : 0);
    for (let i = 0; i + 1 < ts.length; i++) {
      const l = Math.max(lv(d.t[i]), lv(d.t[i + 1]));
      if (!l) continue;
      const seg = `M${x(i).toFixed(1)},${yOf(ts[i], tlo - 0.5, thi + 0.5).toFixed(1)}L${x(i + 1).toFixed(1)},${yOf(ts[i + 1], tlo - 0.5, thi + 0.5).toFixed(1)}`;
      if (l === 2) red += seg; else amb += seg;
    }
  }
  return (
    <svg className="ov-spark" width={W} height={H}>
      {tf.length > 1 && <polyline points={line(ts, tlo - 0.5, thi + 0.5)} className="sp-t" />}
      {amb && <path d={amb} className="sp-t-warn" />}
      {red && <path d={red} className="sp-t-out" />}
      {!noPower && <line x1={0} x2={W} y1={z} y2={z} className="sp-z" />}
      {!noPower && <polyline points={line(d.p.map((p) => (isFinite(p) ? p : 0)), -pmax, pmax)} className={last >= 0 ? "sp-p pos" : "sp-p neg"} />}
    </svg>
  );
}
