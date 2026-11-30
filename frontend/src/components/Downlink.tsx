// Phase 7: downlink visualisation (OPS tab, Ground view) and the image gallery (Ground view).
// Items: logs as small icons, images as a grid of packet cells filling in as packets arrive.
import { useEffect, useState } from "react";
import { rest, store, useVersion } from "../lib/store";
import { fmtMet, fmtNum } from "../lib/format";

interface Item {
  id: string | number; name: string; kind: string; size_kb: number; sent_kb: number; packets_total?: number; packets_done?: number;
  packets_lost?: number; packets_resent?: number; cells?: string; // phase 11
}

const CELL_CLS: Record<string, string> = { o: "on", x: "lost", r: "on resent", ".": "" };

export function PacketGrid({ it }: { it: Item }) {
  const total = Math.max(1, Math.min(400, it.packets_total ?? Math.ceil(it.size_kb / 0.2)));
  const done = it.packets_total ? (it.packets_done ?? 0) * (total / it.packets_total) : (it.sent_kb / Math.max(1e-9, it.size_kb)) * total;
  const cells = it.cells && it.cells.length ? it.cells : null;     // phase 11: per-cell fragment states from the backend
  const n = cells ? cells.length : total;
  const cols = Math.ceil(Math.sqrt(n * 2));
  const lost = it.packets_lost ?? 0, res = it.packets_resent ?? 0;
  return (
    <div className="pk" title={`${it.name}: ${fmtNum(it.sent_kb)} / ${fmtNum(it.size_kb)} kB${it.packets_total ? `, ${it.packets_done ?? 0} / ${it.packets_total} packets` : ""}`
      + (cells ? `\nred = lost, waiting to be re-sent (${lost}); amber = received after a re-send (${res})` : "")}>
      <div className="pk-top">
        <span>{it.kind.includes("large") || it.kind === "hq" ? "▣" : "▢"} {it.name}
          {lost > 0 && <span className="lostn">✕{lost}</span>}{res > 0 && <span className="resn">↻{res}</span>}</span>
        <span className="dim">{Math.round(((it.packets_total ? (it.packets_done ?? 0) / it.packets_total : done / total)) * 100)} %</span>
      </div>
      <div className="pk-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {cells
          ? Array.from(cells, (c, i) => <i key={i} className={CELL_CLS[c] ?? ""} />)
          : Array.from({ length: total }, (_, i) => <i key={i} className={i < Math.floor(done) ? "on" : ""} />)}
      </div>
    </div>
  );
}

/** Downlink queue: logs as icons, images as packet grids. */
export function DownlinkItems({ max = 8 }: { max?: number }) {
  useVersion();
  const q = (store.ops?.queue ?? []) as Item[];
  if (!store.ops) return <div className="dim rsmall">Downlink queue: sequencer not available.</div>;
  const logs = q.filter((x) => x.kind === "log");
  const imgs = q.filter((x) => x.kind !== "log").slice(0, max);
  return (
    <div className="dl-items">
      <div className="dl-logs" title="Log items waiting for downlink">
        {logs.map((l) => <span key={String(l.id)} className={l.sent_kb > 0 ? "sending" : ""} title={`${l.name} ${fmtNum(l.size_kb)} kB`}>≡</span>)}
        {!logs.length && <span className="dim rsmall">no logs queued</span>}
      </div>
      {imgs.map((it) => <PacketGrid key={String(it.id)} it={it} />)}
      {!imgs.length && <div className="dim rsmall">no images queued</div>}
    </div>
  );
}

interface Img { id: string | number; met: number; utc?: string; lat?: number; lon?: number; kind: string; size_kb: number; state?: string; on_ground?: boolean; received_fraction?: number; url?: string;
  camera?: { iso?: number; shutter_ms?: number; smear_px?: number; sun_el_deg?: number | null; verdict?: string; ok?: boolean } | null }   // phase 12 camera check


export function Gallery() {
  const [imgs, setImgs] = useState<Img[] | null>(null);
  const [big, setBig] = useState<Img | null>(null);
  useEffect(() => {
    let alive = true;
    const poll = () => rest<Img[] | { images: Img[] }>("GET", "/api/images")
      .then((r) => alive && setImgs(Array.isArray(r) ? r : r.images ?? [])).catch(() => alive && setImgs(null));
    poll();
    const t = setInterval(poll, 3000);
    return () => { alive = false; clearInterval(t); };
  }, []);
  const ll = (i: Img) => (i.lat != null && i.lon != null ? `${i.lat.toFixed(1)}°, ${i.lon.toFixed(1)}°` : "");
  return (
    <div className="gallery">
      <div className="pgroup-name">IMAGES ON THE GROUND</div>
      {imgs === null && <div className="dim rsmall">Image store not available (phase7-ops backend).</div>}
      {imgs && !imgs.some((i) => i.on_ground) && <div className="dim rsmall">No pictures on the ground yet.</div>}
      {/* phase 20: only the last three images that reached the ground */}
      {(imgs ?? []).filter((i) => i.on_ground).slice(-3).reverse().map((i) => (
        <div key={String(i.id)} className="g-item" onClick={() => i.on_ground && i.url && setBig(i)}>
          {i.on_ground && i.url ? <img src={i.url} alt="" /> : (
            <div className="g-ph"><span>{i.state ?? "on board"}</span>
              <div className="rprog-bar"><span style={{ width: `${(i.received_fraction ?? 0) * 100}%` }} /></div></div>
          )}
          <div className="g-cap mono">{i.kind} · {fmtMet(i.met)}<br />{ll(i)}</div>
        </div>
      ))}
      {big && (
        <div className="modal-bg" onClick={() => setBig(null)}>
          <div className="g-big"><img src={big.url} alt="" /><div className="mono rsmall">{big.kind} · {big.utc ?? fmtMet(big.met)} · {ll(big)} · {fmtNum(big.size_kb)} kB</div></div>
        </div>
      )}
    </div>
  );
}
