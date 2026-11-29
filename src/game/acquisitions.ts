// What a tap just bought, learned or began (playtest: buying a blueprint or an art only greyed its button,
// with no moment to say it had worked). App compares the state before and after an action you tapped and
// shows each acquisition: items fly into the loot feed, learned arts and upgrades get a seal stamp
// (components/AcquiredStamp.tsx). Only counts when something was spent, so idle income never sets it off.
import type { CropKey, GameState, PillKey, ResourceKey, ScrollKey } from "../types/game";
import { CROPS, PILLS, TECHNIQUES, BUILDINGS, COSTUMES } from "../data/gameData";
import { FORGE_RECIPES, RESOURCES, SCROLL_RECIPES } from "../data/craftingData";
import { getDish } from "../data/skills/recipes";
import { getTool } from "../data/skills/tools";

export type AcquiredItemKind = "resource" | "crop" | "seed" | "pill" | "scroll" | "dish" | "tool";

export type Acquisition =
  | { type: "item"; kind: AcquiredItemKind; key: string; name: string; qty: number }
  /** A seal stamp: `label` is the small line over the name ("Upgrade to Lv.5 begun"). */
  | { type: "stamp"; label: string; name: string; glyph: string; tone: "gold" | "jade" | "vermilion" }
  /** Learned for good (a blueprint, an art): the bigger moment, a scroll that unrolls. `slot`/`recipeId` find a
   *  blueprint's picture; an art shows its glyph. */
  | { type: "learned"; label: string; name: string; glyph: string; detail?: string; recipeId?: string; slot?: string };

const added = (before: string[] | undefined, after: string[] | undefined) => {
  const had = new Set(before ?? []);
  return (after ?? []).filter((x) => !had.has(x));
};

function grew<K extends string>(before: Partial<Record<K, number>> | undefined, after: Partial<Record<K, number>> | undefined): [K, number][] {
  const out: [K, number][] = [];
  for (const [k, v] of Object.entries(after ?? {}) as [K, number][]) {
    const d = (v ?? 0) - ((before as Partial<Record<K, number>> | undefined)?.[k] ?? 0);
    if (d > 0) out.push([k, d]);
  }
  return out;
}

/** Something was paid: stones, Dao Insight, Dao Marks, or materials. */
function spent(prev: GameState, next: GameState): boolean {
  if (next.stones < prev.stones - 1e-6) return true;
  if (next.insightPoints < prev.insightPoints) return true;
  if ((next.daoMarks ?? 0) < (prev.daoMarks ?? 0)) return true;
  return grew(next.resources, prev.resources).length > 0;
}

export function acquisitionsBetween(prev: GameState, next: GameState): Acquisition[] {
  if (prev === next || !spent(prev, next)) return [];
  const out: Acquisition[] = [];

  // Learned for good.
  for (const id of added(prev.unlockedRecipes, next.unlockedRecipes)) {
    const r = FORGE_RECIPES.find((x) => x.id === id);
    out.push({ type: "learned", label: "A new blueprint", name: r?.name ?? id, glyph: "圖", detail: "Forge it in the Artifact Forge", recipeId: id, slot: r?.slot });
  }
  for (const id of added(prev.unlockedTechniques, next.unlockedTechniques)) {
    const t = TECHNIQUES.find((x) => x.id === id);
    out.push({ type: "learned", label: "A new art", name: t?.name ?? id, glyph: "法", detail: "Practise it from Character › Arts" });
  }
  for (const id of added(prev.protagonist?.unlockedCostumes, next.protagonist?.unlockedCostumes)) {
    const c = COSTUMES.find((x) => x.id === id);
    out.push({ type: "stamp", label: "New outfit", name: c?.name ?? id, glyph: "衣", tone: "jade" });
  }
  // Begun: a hall's restoration or upgrade (the builders start; it finishes in its own time).
  const hadJobs = new Set((prev.jobs ?? []).map((j) => j.id));
  for (const j of next.jobs ?? []) {
    if (j.station !== "build" || hadJobs.has(j.id)) continue;
    const b = BUILDINGS.find((x) => x.id === j.targetId);
    const lvl = (prev.buildings[j.targetId] ?? 0) + 1;
    out.push({ type: "stamp", label: lvl <= 1 ? "Restoration begun" : `Upgrade to Lv.${lvl} begun`, name: b?.name ?? j.label, glyph: "築", tone: "gold" });
  }
  // Gear raised to a higher grade.
  const before = new Map((prev.inventoryGear ?? []).map((g) => [g.uid, g]));
  for (const g of next.inventoryGear ?? []) {
    const old = before.get(g.uid);
    if (old && old.rarity !== g.rarity) out.push({ type: "stamp", label: `Raised to ${g.rarity} grade`, name: g.name, glyph: "昇", tone: "gold" });
  }

  // Things in hand. Only with stones paid (crafting from materials has its own moment when the piece is done).
  if (next.stones < prev.stones - 1e-6) {
    for (const id of added(prev.lifeSkills?.toolsOwned, next.lifeSkills?.toolsOwned)) {
      out.push({ type: "item", kind: "tool", key: id, name: getTool(id)?.name ?? id, qty: 1 });
    }
    for (const [k, q] of grew(prev.resources, next.resources)) out.push({ type: "item", kind: "resource", key: k, name: RESOURCES[k as ResourceKey]?.name ?? k, qty: q });
    for (const [k, q] of grew(prev.herbs, next.herbs)) out.push({ type: "item", kind: "crop", key: k, name: CROPS[k as CropKey]?.name ?? k, qty: q });
    for (const [k, q] of grew(prev.seeds, next.seeds)) out.push({ type: "item", kind: "seed", key: k, name: `${CROPS[k as CropKey]?.name ?? k} seeds`, qty: q });
    for (const [k, q] of grew(prev.pills, next.pills)) out.push({ type: "item", kind: "pill", key: k, name: PILLS.find((p) => p.key === (k as PillKey))?.name ?? k, qty: q });
    for (const [k, q] of grew(prev.scrolls, next.scrolls))
      out.push({ type: "item", kind: "scroll", key: k, name: SCROLL_RECIPES.find((s) => s.key === (k as ScrollKey))?.name ?? k, qty: q });
    for (const [k, q] of grew(prev.lifeSkills?.dishes, next.lifeSkills?.dishes)) out.push({ type: "item", kind: "dish", key: k, name: getDish(k)?.name ?? k, qty: q });
  }
  return out;
}
