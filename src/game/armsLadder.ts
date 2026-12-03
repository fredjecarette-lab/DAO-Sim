// The Ladder of Arms (owner, Dec 2026: “more aligned with RuneScape, so you can really see how you progress through
// armour and item tiers”): the fourteen hunting-ground gear lines as one ladder, like bronze to dragon. For each tier:
// what it asks to wield (your style), to wear (Iron Body) and to forge (Forging), whether its region is open, the pieces
// you own and wear, and what a full set gives. Your tier is the line you wear most of; the next is the one above it.
// Read by components/forge/ArmsLadder.tsx (the Forge's panel, and a sheet from Character › Hero).

import type { EquipSlot, ForgeRecipeDef, GameState } from "../types/game";
import type { CombatStyle } from "../types/martial";
import { ZONES } from "../data/martial/zones";
import { GEAR_LINE_RECIPES, LINE_FORGING_LEVEL, SET_BONUS } from "../data/martial/gearLines";
import { levelForXp } from "../data/skills/xp";
import { COMBAT, levelForTier } from "./combatMath";
import { getMartial, zoneUnlocked } from "./martialEngine";

export interface LadderTier {
  tier: number;
  zi: number;
  setName: string;
  region: string;
  regionOpen: boolean;
  wield: { level: number; ok: boolean };
  wear: { level: number; ok: boolean };
  forge: { level: number; ok: boolean };
  /** The line's pieces for your style: one weapon and the ten other slots (11). */
  pieces: ForgeRecipeDef[];
  /** Recipe ids of those pieces you own (any copy), and how many of the line you wear. */
  owned: Set<string>;
  worn: number;
  /** A full set's attack, defence and health (plain rarity, untempered). */
  set: { attack: number; defense: number; hp: number };
  /** The painting that stands for the tier (its robe). */
  artId: string;
}

export interface Ladder {
  style: CombatStyle;
  tiers: LadderTier[];
  /** The tier you wear most of (0: no line gear worn). */
  yours: number;
  /** The tier above yours (null at the top). */
  next: number | null;
  /** The highest tier you could wield and wear now, in a region you have opened. */
  reach: number;
  levels: { style: number; ironbody: number; forging: number };
}

const lv = (state: GameState, id: string) => levelForXp((state.skillXp as Record<string, number>)?.[id] ?? 0);

export function armsLadder(state: GameState): Ladder {
  const style = getMartial(state).style;
  const levels = { style: lv(state, style), ironbody: lv(state, "ironbody"), forging: lv(state, "forging") };
  const ownedIds = new Set(state.inventoryGear.map((g) => g.recipeId));
  const wornUids = new Set(Object.values(state.protagonistGear ?? {}).filter(Boolean) as string[]);
  const wornByLine = new Map<number, number>();
  for (const g of state.inventoryGear) {
    if (!wornUids.has(g.uid) || g.line === undefined) continue;
    wornByLine.set(g.line, (wornByLine.get(g.line) ?? 0) + 1);
  }
  const tiers: LadderTier[] = ZONES.map((zone, zi) => {
    const tier = zi + 1;
    const pieces = GEAR_LINE_RECIPES.filter((r) => r.line === zi && (r.slot !== "weapon" || r.style === style));
    const set = { attack: 0, defense: 0, hp: 0 };
    for (const r of pieces) {
      set.attack += r.baseStats.attack ?? 0;
      set.defense += r.baseStats.defense ?? 0;
      set.hp += r.baseStats.hp ?? 0;
    }
    const wield = levelForTier(tier);
    const wear = Math.max(1, wield - COMBAT.ironTrail);
    return {
      tier,
      zi,
      setName: zone.gear?.setName ?? zone.name,
      region: zone.name,
      regionOpen: zoneUnlocked(state, zi),
      wield: { level: wield, ok: levels.style >= wield },
      wear: { level: wear, ok: levels.ironbody >= wear },
      forge: { level: LINE_FORGING_LEVEL[zi], ok: levels.forging >= LINE_FORGING_LEVEL[zi] },
      pieces,
      owned: new Set(pieces.filter((r) => ownedIds.has(r.id)).map((r) => r.id)),
      worn: wornByLine.get(zi) ?? 0,
      set,
      artId: `line_${zone.id}_armor`,
    };
  });
  let yours = 0;
  let most = 0;
  for (const t of tiers) {
    if (t.worn > 0 && t.worn >= most) {
      most = t.worn;
      yours = t.tier;
    }
  }
  const reach = tiers.reduce((m, t) => (t.regionOpen && t.wield.ok && t.wear.ok ? t.tier : m), 0);
  return { style, tiers, yours, next: yours < tiers.length ? yours + 1 : null, reach, levels };
}

/** The set bonuses a tier's worn pieces have reached. */
export const setBonusesReached = (worn: number) => SET_BONUS.filter((b) => worn >= b.pieces);

/** Slots in the order the ladder shows them (weapon first). */
export const LADDER_SLOT_ORDER: EquipSlot[] = ["weapon", "offhand", "head", "armor", "legs", "feet", "hands", "cape", "belt", "treasure", "ring"];
