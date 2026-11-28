// How many of a thing you now hold, looked up by its display name (the loot feed, RewardFlyOverlay, shows
// "+2 Cold Iron · 42"). Gathering, crafting and hunting scenes only know an item's name and picture, so the
// name is the key; an unknown name simply shows no total.
import type { GameState } from "../types/game";
import { CROPS, PILLS } from "../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../data/craftingData";
import { DISHES } from "../data/skills/recipes";

type Where = { store: "resources" | "herbs" | "pills" | "scrolls" | "dishes"; key: string };
let byName: Map<string, Where> | null = null;

function index(): Map<string, Where> {
  if (byName) return byName;
  const m = new Map<string, Where>();
  const add = (name: string | undefined, w: Where) => {
    if (name && !m.has(name.toLowerCase())) m.set(name.toLowerCase(), w);
  };
  for (const [k, r] of Object.entries(RESOURCES)) add(r?.name, { store: "resources", key: k });
  for (const [k, c] of Object.entries(CROPS)) add(c?.name, { store: "herbs", key: k });
  for (const p of PILLS) add(p.name, { store: "pills", key: p.key });
  for (const s of SCROLL_RECIPES) add(s.name, { store: "scrolls", key: s.key });
  for (const d of DISHES) add(d.name, { store: "dishes", key: d.id });
  byName = m;
  return m;
}

export function heldCountByName(game: GameState, name: string): number | undefined {
  const w = index().get(name.trim().toLowerCase());
  if (!w) return undefined;
  if (w.store === "dishes") return game.lifeSkills?.dishes?.[w.key] ?? 0;
  const store = game[w.store] as Record<string, number> | undefined;
  return store?.[w.key] ?? 0;
}
