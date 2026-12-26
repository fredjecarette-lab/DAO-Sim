import { REALM_TARGETS, createInitialCompanions } from "../data/gameData";

// The names the Script already wrote: the companions, the Sons of Destiny (Lin Feng, the Script's hero, first among
// them) and the realms' rulers. Taken as the Sovereign's Dao name, the story read “Lin Yue, Lin Feng's younger sister”
// with the player as her brother (audit, Dec 2026), so the creator refuses them. Built from the data, once.

const fold = (s: string) => s.toLowerCase().replace(/[^\p{L}]/gu, "");

let canon: Map<string, string> | null = null;
function canonNames(): Map<string, string> {
  if (canon) return canon;
  canon = new Map();
  const add = (name: string | undefined) => {
    if (!name) return;
    canon!.set(fold(name), name);
    // “Fairy Yun Xi”, “Grand Astrologer Heng”: the bare name as well, when a title leads it.
    const words = name.split(/\s+/);
    if (words.length >= 3) canon!.set(fold(words.slice(-2).join(" ")), words.slice(-2).join(" "));
  };
  for (const c of createInitialCompanions()) add(c.name);
  for (const t of REALM_TARGETS) {
    add(t.enemyName);
    add(t.rulerName);
  }
  // Named figures of the Script who stand in neither list (a realm whose foe is named by title, a patriarch).
  for (const n of ["Jiang Wuya", "Patriarch Cang"]) add(n);
  canon.delete("");
  return canon;
}

/** The canon name a chosen Dao name matches (in any case, spacing or apostrophes), or null when it is free. */
export function canonNameTaken(name: string): string | null {
  const key = fold(name);
  if (key.length < 3) return null;
  return canonNames().get(key) ?? null;
}
