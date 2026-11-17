// Left bar: subsystems overview (temperature, signed power, state) with the
// entity tree in a second tab. Rows select the entity in the inspector.
import { useState } from "react";
import { select, setHovered, setSettings, store, tm1, useVersion } from "../lib/store";
import { fmtNum } from "../lib/format";
import { entityLevel, levelClass, levelOf, type Level } from "../lib/alarms";
import EntityTree from "./EntityTree";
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
}

const v = (id: string) => (store.channels.has(id) ? tm1(id) : NaN);
const par = (id: string) => store.params.get(id)?.value;
const ename = (id: string, d: string) => store.entities.get(id)?.name ?? d;

function rows(): { title: string; rows: Row[] }[] {
  const cut = v("eps.load_cutoff") > 0.5;
  const load = (k: string) => -(v(`eps.load_${k}.p_batt`) || 0);
  const adcsMode = store.channels.get("adcs.mode")?.enum?.[Math.round(v("adcs.mode"))] ?? "?";
  const radioMode = String(par("radio.mode") ?? "");
  const obcMode = String(par("obc.mode") ?? "");
  const sf = v("comms.sf");
  const subs: Row[] = [
    { id: "obc", name: ename("obc", "OBC"), temp: "thermal.t.obc", power: load("obc"), state: cut ? "off" : obcMode === "light-sleep" ? "standby" : "active", aux: obcMode },
    { id: "radio", name: ename("radio", "Radio"), temp: "thermal.t.radio", power: load("comms"),
      state: cut || radioMode === "off" ? "off" : v("comms.tx_frac") > 0.01 ? "active" : "standby",
      aux: v("comms.link_up") > 0.5 ? `SF${isFinite(sf) ? sf.toFixed(0) : "?"} link` : radioMode },
    { id: "adcs", name: ename("adcs", "ADCS"), temp: "thermal.t.frame", power: load("adcs"),
      state: cut || adcsMode === "off" ? "off" : "active", aux: adcsMode, title: "temperature: frame node" },
    { id: "camera", name: ename("camera", "Camera"), temp: "thermal.t.camera", power: load("camera"),
      state: cut ? "off" : (par("camera.capture_duty") as number) > 0 ? "active" : "off" },
    { id: "vat", name: ename("vat", "Thruster"), temp: "thermal.t.vat", power: load("vat"),
      state: cut ? "off" : load("vat") < -1e-4 ? "active" : "off", aux: par("vat.manual") !== "auto" ? `manual ${par("vat.manual")}` : undefined },
  ];
  const soc = v("eps.soc");
  const power: Row[] = [
    { id: "eps", name: ename("eps", "EPS"), temp: "thermal.t.frame", power: v("eps.p_bus_in") - v("eps.p_load"), state: cut ? "off" : "active",
      aux: `gen ${fmtNum(v("eps.p_bus_in") * 1000)}`, title: "power: MPPT output − total consumption (mW)" },
    { id: "battery", name: ename("battery", "Battery"), temp: "thermal.t.battery", power: v("eps.p_net"),
      state: cut ? "off" : "active", aux: `${isFinite(soc) ? (soc * 100).toFixed(0) : "—"} %`, title: "power: + charging, − discharging" },
    { id: "battery", name: "Battery heater", power: load("heater"),
      state: par("battery.heater_enabled") === false ? "off" : v("thermal.heater_on") > 0.5 ? "active" : "standby" },
  ];
  const panel = (id: string, key: string, sides: string[]): Row => {
    const p = sides.reduce((a, s) => a + (v(`eps.panel_${s}.p_out`) || 0), 0);
    const en = par(`${id}.enabled`);
    return { id, name: ename(id, key), temp: `thermal.t.${key}`, power: p,
      state: en === false ? "off" : p > 1e-4 ? "active" : "standby",
      aux: `${(Math.max(0, ...sides.map((s) => v(`illum.${s}`) || 0)) * (v("env.sun_fraction") || 0) * 100).toFixed(0)} % lit` };
  };
  const solar: Row[] = [
    panel("face.zm", "zm", ["zm"]), panel("face.yp", "yp", ["yp"]), panel("face.ym", "ym", ["ym"]),
    panel("face.xp", "xp", ["xp"]), panel("face.xm", "xm", ["xm"]),
    panel("wing.xp", "wing_xp", ["wing_xp_outer", "wing_xp_inner"]), panel("wing.xm", "wing_xm", ["wing_xm_outer", "wing_xm_inner"]),
    { id: "face.zp", name: ename("face.zp", "Z+ front"), temp: "thermal.t.zp", power: 0, state: "off", aux: "no cells" },
  ];
  const deploy: Row[] = [
    { id: "antenna", name: ename("antenna", "Antenna"), temp: "thermal.t.antenna", power: load("burn_antenna"),
      state: par("antenna.burn_on") ? "active" : par("sc.deployed") ? "standby" : "off", aux: par("sc.deployed") ? "deployed" : "stowed" },
  ];
  return [
    { title: "SUBSYSTEMS", rows: subs },
    { title: "POWER", rows: power },
    { title: "SOLAR PANELS", rows: solar },
    { title: "DEPLOYABLES", rows: deploy },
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
        <button className="bar-hide" title="Hide this bar (show it again with the tab on the left edge)" onClick={() => setSettings({ showLeft: false })}>◂</button>
      </div>
      <div className="leftbar-body">{tab === "sys" ? <Overview /> : <EntityTree />}</div>
      <div className="leftbar-foot">
        <span className="brand-mark" title="SpaceCoffee-1 mission simulator" />
        <span className="dim">SPACECOFFEE-1 SIM</span>
        <div className={"conn " + (store.connected ? "ok" : "bad")} title={store.connected ? "connected to the simulator" : "disconnected"} />
      </div>
    </div>
  );
}

function Overview() {
  useVersion();
  const groups = rows();
  const net = v("eps.p_net");
  return (
    <div className="overview">
      <div className="ov-summary">
        <span>NET <b className={"num " + (net >= 0 ? "pos" : "neg")}>{net >= 0 ? "+" : ""}{fmtNum(net * 1000)}</b> mW</span>
        <span className={levelClass(levelOf("eps.soc", v("eps.soc")))}>SOC <b className="num">{(v("eps.soc") * 100).toFixed(0)}</b> %</span>
        <span>ORB AVG <b className="num">{fmtNum((v("eps.p_gen_avg") - v("eps.p_cons_avg")) * 1000)}</b></span>
      </div>
      <div className="ov-head"><span>UNIT</span><span>TEMP °C</span><span>POWER mW</span><span>STATE</span></div>
      {groups.map((g) => (
        <div key={g.title}>
          <div className="ov-group">{g.title}</div>
          {g.rows.map((r, i) => <OvRow key={g.title + i} r={r} />)}
        </div>
      ))}
      <div className="ov-foot dim">Power: + generation / charging, − consumption (battery side). Click a row to inspect.</div>
    </div>
  );
}

function OvRow({ r }: { r: Row }) {
  const si = store.settings.stateIcons ? subsystemStates().find((s) => s.id === r.id && r.name !== "Battery heater") : undefined;
  const T = r.temp ? v(r.temp) : NaN;
  const tl: Level = r.temp ? levelOf(r.temp, T) : 0;
  const el = entityLevel(r.id);
  const sel = store.selected === r.id;
  return (
    <div className={"ov-row" + (sel ? " sel" : "") + (el === 2 ? " row-red" : el === 1 ? " row-amber" : "")}
      onClick={() => select(r.id)} onMouseEnter={() => setHovered(r.id)} onMouseLeave={() => setHovered(null)}
      title={(r.title ? r.title + "\n" : "") + r.id}>
      <span className="ov-name">{si && <b className={"ov-ic" + (si.alarm ? " al" : si.active ? " act" : "")} title={si.text}>{si.alarm ? "⚠" : si.icon}</b>}{r.name}{r.aux && <i>{r.aux}</i>}</span>
      <span className={"num ov-t " + levelClass(tl)}>{isFinite(T) ? (T - 273.15).toFixed(0) : ""}</span>
      <span className={"num ov-p " + (r.power > 5e-4 ? "pos" : r.power < -5e-4 ? "neg" : "zero")}>
        {Math.abs(r.power) < 5e-4 ? "0" : (r.power > 0 ? "+" : "−") + fmtNum(Math.abs(r.power) * 1000)}
      </span>
      <span className={"ov-st st-" + r.state}>{r.state === "active" ? "ACT" : r.state === "standby" ? "STBY" : "OFF"}</span>
    </div>
  );
}
