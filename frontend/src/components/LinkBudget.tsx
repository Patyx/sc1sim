// Phase 11: link budget waterfall (Radio and ground-station inspectors). Reads the
// comms.dl.* / comms.ul.* chain channels (docs/contracts/comms.md) and lets you edit the
// parameter behind each term in place (ParamRow).
import { Fragment, useState } from "react";
import { store, tm1, useVersion } from "../lib/store";
import { DEG, fmtNum } from "../lib/format";
import { ParamRow } from "./Inspector";

type Dir = "dl" | "ul";
type Kind = "level" | "gain" | "loss" | "info";
interface Term { key: string; label: string; kind: Kind; params: Record<Dir, string[]> }

const POL = ["gs.rf.pol_rx", "gs.rf.roll", "gs.rf.pol_iso", "gs.rf.ar_loss", "gs.rf.pol_mode", "gs.rf.pol_fixed", "iono.enabled"];
const NOISE_GS = ["gs.rf.t_sky", "gs.rf.ext_noise", "gs.rf.nf", "gs.rf.lna_gain", "gs.rf.rx_nf", "gs.rf.lna_at_antenna", "radio.bw"];
const NOISE_SAT = ["radio.ext_noise", "radio.nf", "radio.cable_loss", "radio.bw"];
const IONO = ["iono.enabled", "iono.vtec_day_peak", "iono.vtec_night", "iono.peak_hour", "iono.day_width", "iono.solar_activity", "iono.shell_height", "iono.frac_below_sat"];

/** Chain in order; gains add, losses subtract. params: what sets each term, per direction. */
export const TERMS: Term[] = [
  { key: "tx_power", label: "TX power", kind: "level", params: { dl: ["radio.tx_power"], ul: ["gs.tx_power"] } },
  { key: "tx_feed", label: "TX feed / cable", kind: "loss", params: { dl: ["radio.cable_loss"], ul: ["gs.rf.feed_loss", "gs.rf.cable_loss"] } },
  { key: "tx_gain", label: "TX antenna gain", kind: "gain", params: { dl: ["antenna.gain", "antenna.null_floor", "antenna.stowed_loss"], ul: ["gs.antenna_gain"] } },
  { key: "tx_point", label: "TX pointing", kind: "loss", params: { dl: [], ul: ["gs.rf.beamwidth", "gs.rf.max_point_loss"] } },
  { key: "pol", label: "Polarization", kind: "loss", params: { dl: POL, ul: ["gs.rf.pol_tx", ...POL] } },
  { key: "fspl", label: "Free-space loss", kind: "loss", params: { dl: ["radio.freq"], ul: ["radio.freq"] } },
  { key: "atm", label: "Atmosphere", kind: "loss", params: { dl: ["gs.rf.atm_loss"], ul: ["gs.rf.atm_loss"] } },
  { key: "iono", label: "Ionospheric absorption", kind: "loss", params: { dl: ["iono.absorption", "iono.enabled"], ul: ["iono.absorption", "iono.enabled"] } },
  { key: "scint", label: "Scintillation margin", kind: "loss", params: { dl: ["iono.scint_margin"], ul: ["iono.scint_margin"] } },
  { key: "rx_gain", label: "RX antenna gain", kind: "gain", params: { dl: ["gs.antenna_gain"], ul: ["antenna.gain", "antenna.null_floor", "antenna.stowed_loss"] } },
  { key: "rx_point", label: "RX pointing", kind: "loss", params: { dl: ["gs.rf.beamwidth", "gs.rf.max_point_loss"], ul: [] } },
  { key: "rx_feed", label: "RX feed (before LNA)", kind: "loss", params: { dl: ["gs.rf.feed_loss", "gs.rf.cable_loss", "gs.rf.lna_at_antenna"], ul: ["radio.cable_loss"] } },
  { key: "prx", label: "Received power", kind: "level", params: { dl: [], ul: [] } },
  { key: "t_sys", label: "System noise temp.", kind: "info", params: { dl: NOISE_GS, ul: NOISE_SAT } },
  { key: "nf_sys", label: "System noise figure", kind: "info", params: { dl: NOISE_GS, ul: NOISE_SAT } },
  { key: "noise", label: "Noise power kTB", kind: "level", params: { dl: NOISE_GS, ul: NOISE_SAT } },
  { key: "snr", label: "SNR", kind: "info", params: { dl: [], ul: [] } },
  { key: "snr_req", label: "LoRa threshold (SF)", kind: "info", params: { dl: ["radio.snr_req", "radio.sf_mode", "radio.sf", "radio.sf_fast"], ul: ["radio.snr_req", "radio.sf_mode"] } },
  { key: "impl", label: "Implementation loss", kind: "loss", params: { dl: ["gs.rf.impl_loss"], ul: ["radio.impl_loss"] } },
  { key: "margin", label: "MARGIN", kind: "info", params: { dl: [], ul: [] } },
];
const CHAIN = TERMS.slice(0, TERMS.findIndex((t) => t.key === "prx") + 1);

const v = (d: Dir, k: string) => tm1(`comms.${d}.${k}`);
const SHORT: Record<string, string> = {
  "TX power": "TX", "TX feed / cable": "TX feed", "TX antenna gain": "TX ant", "TX pointing": "TX point", "Polarization": "pol",
  "Free-space loss": "FSPL", "Atmosphere": "atm", "Ionospheric absorption": "iono", "Scintillation margin": "scint",
  "RX antenna gain": "RX ant", "RX pointing": "RX point", "RX feed (before LNA)": "RX feed", "Received power": "Prx",
};

/** Step chart of the signal level through the chain, with the noise floor and the demodulation threshold. */
function Waterfall({ d }: { d: Dir }) {
  const W = 320, H = 170, L = 30, R = 4, T = 8, B = 44;
  const steps: { label: string; lvl: number; delta: number; kind: Kind }[] = [];
  let lvl = 0;
  for (const t of CHAIN) {
    const x = v(d, t.key);
    if (t.key === "tx_power") lvl = x;
    else if (t.key === "prx") lvl = x;
    else lvl += t.kind === "gain" ? x : -x;
    steps.push({ label: t.label, lvl, delta: t.kind === "gain" ? x : t.kind === "loss" ? -x : 0, kind: t.kind });
  }
  const noise = v(d, "noise");
  const thr = noise + v(d, "snr_req") + v(d, "impl");
  const ys = [...steps.map((s) => s.lvl), noise, thr].filter(Number.isFinite);
  if (!ys.length) return null;
  const top = Math.ceil((Math.max(...ys) + 5) / 10) * 10, bot = Math.floor((Math.min(...ys) - 5) / 10) * 10;
  const y = (a: number) => T + ((top - a) / Math.max(1, top - bot)) * (H - T - B);
  const dx = (W - L - R) / steps.length;
  const ticks: number[] = [];
  for (let a = top; a >= bot; a -= top - bot > 120 ? 40 : 20) ticks.push(a);
  let prev = steps[0]?.lvl ?? 0;
  return (
    <svg className="lb-wf" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
      {ticks.map((a) => (
        <g key={a}>
          <line x1={L} x2={W - R} y1={y(a)} y2={y(a)} className="lb-grid" />
          <text x={L - 3} y={y(a) + 3} className="lb-tick" textAnchor="end">{a}</text>
        </g>
      ))}
      <line x1={L} x2={W - R} y1={y(noise)} y2={y(noise)} className="lb-noise" />
      <line x1={L} x2={W - R} y1={y(thr)} y2={y(thr)} className="lb-thr" />
      {steps.map((s, i) => {
        const x0 = L + i * dx;
        const a = i === 0 || s.kind === "level" ? s.lvl : prev;
        const b = s.lvl;
        prev = b;
        const cls = s.kind === "gain" ? "gain" : s.kind === "loss" ? "loss" : "level";
        const yt = Math.min(y(a), y(b)), hh = Math.max(1, Math.abs(y(a) - y(b)));
        return (
          <g key={s.label}>
            <title>{`${s.label}: ${s.kind === "level" ? fmtNum(s.lvl) + " dBm" : (s.delta >= 0 ? "+" : "") + fmtNum(s.delta) + " dB"}`}</title>
            {s.kind === "level"
              ? <rect x={x0 + 1} y={y(b)} width={dx - 2} height={Math.max(1, y(bot) - y(b))} className="lb-bar level" />
              : <rect x={x0 + 1} y={yt} width={dx - 2} height={hh} className={"lb-bar " + cls} />}
            {i < steps.length - 1 && <line x1={x0 + dx - 1} x2={x0 + dx + 1} y1={y(b)} y2={y(b)} className="lb-link" />}
            <text x={x0 + dx / 2 + 2} y={H - B + 6} className="lb-lab" textAnchor="end" transform={`rotate(-55 ${x0 + dx / 2 + 2} ${H - B + 6})`}>
              {SHORT[s.label] ?? s.label}
            </text>
          </g>
        );
      })}
      <text x={W - R - 2} y={y(noise) + 8} className="lb-note noise" textAnchor="end">noise {fmtNum(noise)}</text>
      <text x={(L + W) / 2} y={y(thr) - 2} className="lb-note thr" textAnchor="middle">threshold {fmtNum(thr)} dBm</text>
    </svg>
  );
}

export default function LinkBudget({ initial = "dl" }: { initial?: Dir }) {
  useVersion();
  const [d, setD] = useState<Dir>(initial);
  const [open, setOpen] = useState<string | null>(null);
  const [shown, setShown] = useState(true);
  if (!store.channels.has("comms.dl.margin")) return null;
  const margin = v(d, "margin");
  const inView = tm1("gs.in_view") > 0.5;
  const mcls = !inView ? "dim" : margin >= 3 ? "pos" : margin >= 0 ? "warn" : "neg";
  const branch = store.channels.get("comms.dl.branch")?.enum?.[Math.round(tm1("comms.dl.branch"))] ?? "";
  const fmtTerm = (t: Term) => {
    const x = v(d, t.key);
    const unit = store.channels.get(`comms.${d}.${t.key}`)?.display_unit ?? "";
    const zero = Math.abs(x) < 1e-9;
    const sign = zero ? "" : t.kind === "loss" ? "−" : t.kind === "gain" && x >= 0 ? "+" : "";
    return <><span className="num">{sign}{fmtNum(zero ? 0 : t.kind === "loss" ? Math.abs(x) : x)}</span> <span className="dim">{unit}</span></>;
  };
  return (
    <div className="lb">
      <div className="pgroup-name lb-head" onClick={() => setShown(!shown)} title="Link budget, term by term (click to fold)">
        LINK BUDGET {shown ? "▾" : "▸"}
        <span className="seg" onClick={(e) => e.stopPropagation()}>
          <button className={d === "dl" ? "on" : ""} onClick={() => setD("dl")}>DOWNLINK</button>
          <button className={d === "ul" ? "on" : ""} onClick={() => setD("ul")}>UPLINK</button>
        </span>
      </div>
      {shown && (
        <>
          <div className="lb-sum">
            <span>Prx <b className="num">{fmtNum(v(d, "prx"))}</b> dBm</span>
            <span>N <b className="num">{fmtNum(v(d, "noise"))}</b> dBm</span>
            <span>SNR <b className="num">{fmtNum(v(d, "snr"))}</b> dB</span>
            <span className={mcls}>MARGIN <b className="num">{fmtNum(margin)}</b> dB</span>
            <span className="dim">SF{Math.round(tm1("comms.sf"))}{d === "dl" && branch && branch !== "single" ? ` · ${branch}` : ""}{inView ? "" : " · not in view"}</span>
          </div>
          <Waterfall d={d} />
          <div className="lb-pol dim mono" onClick={() => setOpen(open === "_iono" ? null : "_iono")}
            title="Polarization mismatch = geometry + Faraday rotation (uplink: geometry - Faraday). Click for the ionosphere parameters">
            {open === "_iono" ? "▾" : "▸"} pol {fmtNum(tm1("comms.pol_angle_deg") * DEG)}° = geom {fmtNum(tm1("comms.pol_geom_deg") * DEG)}° + Faraday{" "}
            {fmtNum(tm1("comms.faraday_deg") * DEG)}° · VTEC {fmtNum(tm1("comms.vtec"))} · STEC {fmtNum(tm1("comms.stec"))} TECU
          </div>
          {open === "_iono" && <div className="lb-params">{IONO.filter((id) => store.params.has(id)).map((id) => <ParamRow key={id} p={store.params.get(id)!} showEntity />)}</div>}
          <table className="lb-tab">
            <tbody>
              {TERMS.map((t) => {
                const ps = t.params[d].filter((id) => store.params.has(id));
                const isOpen = open === t.key;
                return (
                  <Fragment key={t.key}>
                    <tr className={"lb-row k-" + t.kind + (t.key === "margin" ? " lb-margin " + mcls : "") + (ps.length ? " has-p" : "")}
                      onClick={() => ps.length && setOpen(isOpen ? null : t.key)}
                      title={store.channels.get(`comms.${d}.${t.key}`)?.description ?? ""}>
                      <td>{ps.length ? (isOpen ? "▾ " : "▸ ") : "  "}{t.label}</td>
                      <td className="r">{fmtTerm(t)}</td>
                    </tr>
                    {isOpen && (
                      <tr className="lb-params"><td colSpan={2}>{ps.map((id) => <ParamRow key={id} p={store.params.get(id)!} showEntity />)}</td></tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
          {d === "dl" && store.channels.has("comms.per") && (
            <div className="lb-pk mono dim">
              packets this pass {Math.round(tm1("comms.pass_pk_sent"))} sent · {Math.round(tm1("comms.pass_pk_lost"))} lost
              ({fmtNum(tm1("comms.per") * 100)} %) · {Math.round(tm1("comms.pass_pk_retried"))} re-sent · {fmtNum(tm1("comms.throughput"))} bit/s
            </div>
          )}
        </>
      )}
    </div>
  );
}
