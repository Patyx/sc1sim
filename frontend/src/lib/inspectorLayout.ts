// Phase 11 B: Inspector sections from config/inspector.yaml (sent with the schema as `inspector`).
import { store } from "./store";
import type { InspectorSection } from "./types";

/** Sections for an entity: exact id first, then a `prefix.*` pattern with `{k}` substituted. */
export function layoutFor(id: string): InspectorSection[] {
  const ents = store.schema?.inspector?.entities ?? {};
  if (ents[id]) return ents[id];
  for (const [k, secs] of Object.entries(ents)) {
    if (k.endsWith(".*") && id.startsWith(k.slice(0, -1))) {
      const rest = id.slice(k.length - 1);
      return secs.map((s) => ({ ...s, channels: (s.channels ?? []).map((c) => c.split("{k}").join(rest)) }));
    }
  }
  return [];
}

/** Parameter ids hidden from the Inspector and the PARAMS page. */
export function hiddenParams(): Set<string> {
  return new Set(store.schema?.inspector?.hidden ?? []);
}

export const SECTION_COLORS = ["amber", "cyan", "violet", "green", "red", "blue", "grey"];
export const sectionClass = (c?: string) => "sec-" + (c && SECTION_COLORS.includes(c) ? c : "grey");
