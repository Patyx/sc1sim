// Phase 14: sparkline history for the Systems rows: one sample of each row's power and
// temperature every period/120 of sim time, kept for the last orbit. Sampled while the
// Systems list renders; starts empty and fills as the simulation runs.
import { store, tm1 } from "./store";

const N = 120;
interface Buf { p: Float32Array; t: Float32Array; n: number; head: number }
const bufs = new Map<string, Buf>();
let lastMet = -Infinity, lastMission = -1;

/** Call once per render with the current rows; records a sample when one is due. */
export function sampleRows(rows: { key: string; power: number; temp: number }[]) {
  const st = store.state;
  if (!st) return;
  const T = tm1("orbit.period");
  const dt = isFinite(T) && T > 0 ? T / N : 47;
  if (st.mission_id !== lastMission || st.met < lastMet - 1) { bufs.clear(); lastMet = -Infinity; lastMission = st.mission_id; }
  if (st.met < lastMet + dt) return;
  lastMet = st.met;
  for (const r of rows) {
    let b = bufs.get(r.key);
    if (!b) { b = { p: new Float32Array(N), t: new Float32Array(N), n: 0, head: 0 }; bufs.set(r.key, b); }
    b.p[b.head] = r.power; b.t[b.head] = r.temp;
    b.head = (b.head + 1) % N;
    b.n = Math.min(N, b.n + 1);
  }
}

/** Samples in time order (oldest first). */
export function sparkData(key: string): { p: number[]; t: number[] } | null {
  const b = bufs.get(key);
  if (!b || b.n < 2) return null;
  const p: number[] = [], t: number[] = [];
  for (let i = 0; i < b.n; i++) { const j = (b.head - b.n + i + N) % N; p.push(b.p[j]); t.push(b.t[j]); }
  return { p, t };
}
export const SPARK_N = N;
