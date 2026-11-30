// phase 12: small per-browser UI preferences kept in localStorage (folded inspector
// sections, parameters pinned to the top). Wrapped in try/catch: storage can be missing.
import { useEffect, useState } from "react";

const subs = new Set<() => void>();

function load(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch { return new Set(); }
}

const cache = new Map<string, Set<string>>();
function get(key: string): Set<string> {
  if (!cache.has(key)) cache.set(key, load(key));
  return cache.get(key)!;
}

export function toggleIn(key: string, item: string) {
  const s = new Set(get(key));
  if (s.has(item)) s.delete(item); else s.add(item);
  cache.set(key, s);
  try { localStorage.setItem(key, JSON.stringify([...s])); } catch { /* storage unavailable */ }
  subs.forEach((f) => f());
}

/** The set stored under ``key``; re-renders the caller when any pref set changes. */
export function usePrefSet(key: string): Set<string> {
  const [, bump] = useState(0);
  useEffect(() => {
    const f = () => bump((x) => x + 1);
    subs.add(f);
    return () => { subs.delete(f); };
  }, []);
  return get(key);
}

export const FOLDED = "sc.inspector.folded";
export const TOGGLED = "sc.inspector.toggled";   // phase 13: categories whose fold state differs from the default
export const PINNED = "sc.inspector.pinned";
