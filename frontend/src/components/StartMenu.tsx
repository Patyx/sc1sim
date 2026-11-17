// Phase 7 start menu: new simulation, resume, save, load (with delete).
// Endpoints from the phase7-ops backend; tolerant of their absence. A new simulation
// by altitude + inclination + LTAN falls back to a mission restart with parameter overrides.
import { useEffect, useState } from "react";
import { api, rest, setUi, store, tm1, useVersion } from "../lib/store";
import { DEG, fmtMet } from "../lib/format";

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
    setMsg(m === "404" || m === "405" ? `${what}: not available on this server (needs the phase7-ops backend)` : `${what}: ${m}`);
  };
  const close = () => setUi({ menuOpen: false });
  const newSim = async () => {
    const body: Record<string, unknown> = {
      orbit_mode: f.spec, altitude_km: +f.alt, epoch: f.epoch, seed: +f.seed, deployed: f.start === "deployed",
      inclination_deg: f.sso ? null : +f.inc,
      ...(f.spec === "ltan" ? { ltan_h: +f.ltan } : { beta_deg: +f.beta, beta_side: f.side }),
      ...(f.sso ? { overrides: { "orbit.sso_auto": true } } : { overrides: { "orbit.sso_auto": false } }),
    };
    try {
      await rest("POST", "/api/mission/new", body);
      close();
    } catch (e) {
      if (String((e as Error).message) === "404" && f.spec === "ltan") {
        // fallback: restart with overrides (SI)
        const ov: Record<string, unknown> = {
          "orbit.init_mode": "ltan", "orbit.altitude": +f.alt * 1000, "orbit.sso_auto": f.sso, "orbit.ltan": +f.ltan * 3600,
          "mission.epoch": f.epoch, "mission.seed": +f.seed,
        };
        if (!f.sso) ov["orbit.inclination"] = +f.inc / DEG;
        if (store.params.has("ops.start_deployed")) ov["ops.start_deployed"] = f.start === "deployed";
        const r = await api.restart(ov as Record<string, never>);
        if (r.ok) close(); else setMsg(`new simulation: ${r.error}`);
      } else err(e, "new simulation");
    }
  };
  const act = async (fn: () => Promise<unknown>, what: string, closeAfter = true) => {
    try { await fn(); setMsg(null); refresh(); if (closeAfter) close(); } catch (e) { err(e, what); }
  };
  const inp = (k: keyof typeof f, w = 80) => (
    <input className="pinput" style={{ width: w, flex: "none" }} value={String(f[k])} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
  );
  return (
    <div className="modal-bg" onClick={close}>
      <div className="startmenu" onClick={(e) => e.stopPropagation()}>
        <div className="sm-head"><span className="brand-mark" /> SPACECOFFEE-1 // MISSION SIM <span className="spacer" />
          <button className="chip" onClick={close}>✕ CLOSE</button></div>
        <div className="sm-cols">
          <div className="sm-col">
            <div className="pgroup-name">RUN NEW SIMULATION</div>
            <div className="sm-row"><span>Altitude</span>{inp("alt")}<span className="dim">km</span></div>
            <div className="sm-row"><span>Orbit by</span>
              <span className="seg">
                <button className={f.spec === "ltan" ? "on" : ""} onClick={() => setF({ ...f, spec: "ltan" })}>INCL + LTAN</button>
                <button className={f.spec === "beta" ? "on" : ""} onClick={() => setF({ ...f, spec: "beta" })}>BETA ANGLE</button>
              </span></div>
            {f.spec === "ltan" ? (<>
              <div className="sm-row"><span>Inclination</span>
                <label className="dim"><input type="checkbox" checked={f.sso} onChange={(e) => setF({ ...f, sso: e.target.checked })} /> sun-synchronous</label>
                {!f.sso && <>{inp("inc", 70)}<span className="dim">°</span></>}</div>
              <div className="sm-row"><span>LTAN</span>{inp("ltan", 70)}<span className="dim">h (local time of ascending node)</span></div>
            </>) : (<>
              <div className="sm-row"><span>Beta angle</span>{inp("beta", 70)}<span className="dim">°</span>
                <span className="seg" title="day: LTAN 6..18 h; night: the other side">
                  <button className={f.side === "day" ? "on" : ""} onClick={() => setF({ ...f, side: "day" })}>DAY SIDE</button>
                  <button className={f.side === "night" ? "on" : ""} onClick={() => setF({ ...f, side: "night" })}>NIGHT SIDE</button>
                </span></div>
              <div className="sm-row"><span>Inclination</span>
                <label className="dim"><input type="checkbox" checked={f.sso} onChange={(e) => setF({ ...f, sso: e.target.checked })} /> sun-synchronous</label>
                {!f.sso && <>{inp("inc", 70)}<span className="dim">°</span></>}</div>
            </>)}
            <div className="sm-row"><span>Epoch</span>{inp("epoch", 190)}<span className="dim">UTC</span></div>
            <div className="sm-row"><span>Seed</span>{inp("seed", 80)}</div>
            <div className="sm-row"><span>Start</span>
              <span className="seg">
                <button className={f.start === "stowed" ? "on" : ""} onClick={() => setF({ ...f, start: "stowed" })}>STOWED</button>
                <button className={f.start === "deployed" ? "on" : ""} onClick={() => setF({ ...f, start: "deployed" })}>DEPLOYED</button>
              </span></div>
            <div className="dim rsmall">Current beta angle {(tm1("env.beta") * DEG).toFixed(1)}°. The current parameter set is kept.</div>
            <button className="btn wide accent" onClick={newSim}>▶ RUN NEW SIMULATION</button>
          </div>
          <div className="sm-col">
            <div className="pgroup-name">SESSION</div>
            <button className="btn wide" onClick={() => act(() => rest("POST", "/api/saves/resume"), "resume")}>⟲ RESUME LATEST AUTOSAVE</button>
            <div className="sm-row">
              <input className="pinput" placeholder="save name" value={name} onChange={(e) => setName(e.target.value)} />
              <button className="btn" disabled={!name.trim()} onClick={() => act(() => rest("POST", "/api/saves", { name: name.trim() }), "save", false)}>SAVE</button>
            </div>
            <div className="pgroup-name" style={{ marginTop: 10 }}>LOAD</div>
            {saves === null && <div className="dim rsmall">Saved sessions not available on this server (needs the phase7-ops backend).</div>}
            <table className="grid">
              <tbody>
                {(saves ?? []).map((s) => (
                  <tr key={s.name}>
                    <td>{s.name}{s.auto ? <span className="dim"> (auto)</span> : null}
                      <div className="dim mono rsmall">{(s.saved_wall ?? "").replace("T", " ").slice(0, 16)}{s.met != null ? ` · MET ${fmtMet(s.met)}` : ""}{s.mode ? ` · ${s.mode}` : ""}</div></td>
                    <td style={{ textAlign: "right" }}>
                      <button className="chip" onClick={() => act(() => rest("POST", `/api/saves/${encodeURIComponent(s.name)}/load`), "load")}>LOAD</button>
                      <button className="chip" onClick={() => confirm(`Delete '${s.name}'?`) && act(() => rest("DELETE", `/api/saves/${encodeURIComponent(s.name)}`), "delete", false)}>✕</button>
                    </td>
                  </tr>
                ))}
                {saves && !saves.length && <tr><td className="dim">No saved sessions.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
        {msg && <div className="perr" style={{ padding: "6px 14px" }}>{msg}</div>}
      </div>
    </div>
  );
}
