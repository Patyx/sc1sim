// Phase 7: fast-forward with physics to a mission time (POST /api/time/skip_to {met}).
import { rest, setUi, store } from "./store";
import { fmtMet } from "./format";

export async function skipTo(met: number, what = "", warpAfter?: number): Promise<string | null> {
  setUi({ skipping: `Skipping to ${fmtMet(met)}${what ? ` (${what})` : ""}…` });
  try {
    await rest("POST", "/api/time/skip_to", warpAfter ? { met, warp_after: warpAfter } : { met });
    return null;   // banner stays while state.skipping is true (App)
  } catch (e) {
    const m = String((e as Error).message);
    return m === "404" || m === "405" ? "time skip not available on this server (needs the phase7-ops backend)" : m;
  } finally {
    setTimeout(() => { if (!store.state?.skipping) setUi({ skipping: null }); }, 1500);
  }
}

/** MET of a sim time (s J2000). */
export const metOf = (t: number) => (store.state ? t - (store.state.t - store.state.met) : t);
