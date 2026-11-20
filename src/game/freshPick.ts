// Pick something the player hasn't seen recently (a short memory of the last few events).

export const RECENT_MEMORY = 24;

/** A random item whose key isn't among the last `window` keys seen; else the least recently seen. */
export function pickFresh<T>(pool: T[], keyOf: (t: T) => string, recent: string[] = [], window = 8): T | undefined {
  if (pool.length === 0) return undefined;
  const lately = new Set(recent.slice(-window));
  const fresh = pool.filter((t) => !lately.has(keyOf(t)));
  if (fresh.length > 0) return fresh[Math.floor(Math.random() * fresh.length)];
  // Everything was seen lately: the one seen longest ago.
  return [...pool].sort((a, b) => recent.lastIndexOf(keyOf(a)) - recent.lastIndexOf(keyOf(b)))[0];
}

export function remember(recent: string[] | undefined, key: string): string[] {
  return [...(recent ?? []).filter((k) => k !== key), key].slice(-RECENT_MEMORY);
}
