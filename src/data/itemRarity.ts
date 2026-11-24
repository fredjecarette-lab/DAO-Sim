// One rarity ladder for every item, so a tile's frame tells its worth at a glance (playtest, Nov 2026:
// "does item rarity have a clear outline?"). Gear rolls its rarity when forged (GearInstance.rarity);
// everything else takes it from its tier or the skill level it needs.
//   Common · Spirit (jade) · Earth (blue) · Heaven (violet) · Immortal (crimson) · Legendary (gold, shimmering)

import type { GearRarity } from "../types/game";
import { RESOURCES } from "./craftingData";
import { CROPS, PILLS } from "./gameData";
import { SCROLL_RECIPES } from "./craftingData";
import { getDish } from "./skills/recipes";
import { getTool } from "./skills/tools";

export const RARITY_ORDER: GearRarity[] = ["Common", "Spirit", "Earth", "Heaven", "Immortal", "Legendary"];

const byCuts = (v: number, cuts: number[]): GearRarity => {
  let i = 0;
  while (i < cuts.length && v >= cuts[i]) i++;
  return RARITY_ORDER[Math.min(i, RARITY_ORDER.length - 1)];
};

/** An item's rarity; null when it has none (spirit pets keep their own gold frame). */
export function itemRarity(kind: string, key: string): GearRarity | null {
  switch (kind) {
    case "resource": {
      const t = RESOURCES[key as keyof typeof RESOURCES]?.tier;
      return t == null ? null : byCuts(t, [3, 4, 6, 7, 8]); // 1-2 Common … 8 Legendary
    }
    case "crop":
    case "seed": {
      const t = CROPS[key as keyof typeof CROPS]?.tier;
      return t == null ? null : byCuts(t, [2, 5, 8, 10, 12]); // 0-13
    }
    case "dish": {
      const t = getDish(key)?.tier;
      return t == null ? null : byCuts(t, [2, 4, 6, 7, 8]); // 0-8
    }
    case "tool": {
      const t = getTool(key)?.tier;
      return t == null ? null : byCuts(t, [3, 5, 7, 9, 10]); // 1-10
    }
    case "pill": {
      const lv = PILLS.find((p) => p.key === key)?.reqSkillLevel;
      return lv == null ? null : byCuts(lv, [10, 25, 45, 65, 85]);
    }
    case "scroll": {
      const lv = SCROLL_RECIPES.find((s) => s.key === key)?.reqSkillLevel;
      return lv == null ? null : byCuts(lv, [10, 25, 45, 65, 85]);
    }
    default:
      return null;
  }
}

/** A forge recipe's tier (1-5) shown on the same ladder. */
export const tierRarity = (tier: number): GearRarity => RARITY_ORDER[Math.max(0, Math.min(5, tier - 1))];
