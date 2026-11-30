// Phase 15: Settings > Time: act at AOS (slow to 1x or pause) and pause on a new red alarm.
import { useEffect, useRef } from "react";
import { api, store, tm1, useVersion } from "../lib/store";
import { useAlarmSummary } from "../lib/alarms";

export default function TimeWatch() {
  useVersion();
  const alarms = useAlarmSummary();
  const prev = useRef<{ view: boolean | null; red: number }>({ view: null, red: 0 });
  const st = store.state;
  const view = tm1("gs.in_view") > 0.5;
  useEffect(() => {
    if (!st) return;
    const p = prev.current;
    const busy = st.skipping || st.paused;
    if (p.view === false && view && !busy) {
      if (store.settings.aosAction === "pause") api.control({ paused: true });
      else if (store.settings.aosAction === "1x" && st.warp !== 1) api.control({ warp: 1 });
    }
    if (store.settings.pauseOnAlarm && alarms.red > p.red && !busy) api.control({ paused: true });
    prev.current = { view, red: alarms.red };
  });
  return null;
}
