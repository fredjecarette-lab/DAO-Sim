// A grove duel's spoils, rolled once per fight from a seed so the victory panel can show exactly what you will
// get before you claim it (playtest, Nov 2026: “no clear showing of what we got after completing, no idea what it
// dropped”: the rewards were rolled on Claim and only written to the log).
import { FORGE_RECIPES, getIdleSkillLevel, rollGearRarity } from "../data/craftingData";
import { LEGENDARY_RECIPES, gearDropRecipe } from "../data/martial/gearLines";
import { ZONES } from "../data/martial/zones";
import { trophyChance } from "../data/collection";
import { CUB_ODDS } from "../data/martial/guardianMarks";
import { calculateEconomyRates } from "../data/gameData";
import { findDuelTarget, getMartial, zoneIndexOf } from "./martialEngine";
import type { CombatState, ForgeRecipeDef, GameState, GearRarity, ResourceKey } from "../types/game";

/** Extra rarity luck on gear from a grove or guardian duel (blue or better about 30% instead of 17% on a day-one sect). */
export const GROVE_RARE_LUCK = 0.3;

export interface GroveSpoils {
  stones: number;
  resources: { key: ResourceKey; qty: number }[];
  gear: { recipe: ForgeRecipeDef; rarity: GearRarity } | null;
  /** A guardian's keepsake (Collection Log): its monster id. */
  trophy?: string;
  /** A guardian's cub (Collection Log): its zone id. */
  cub?: string;
}

/** A small seeded generator (mulberry32). */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The same fight always rolls the same spoils: its grove, the day and how many groves you have cleared. */
function fightSeed(state: GameState, combat: CombatState): number {
  let h = 2166136261;
  for (const ch of `${combat.targetId}|${state.day}|${state.counters?.groves ?? 0}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

export function rollGroveSpoils(state: GameState, combat: CombatState): GroveSpoils | null {
  const grove = findDuelTarget(combat.targetId);
  if (!grove) return null;
  const rnd = seeded(fightSeed(state, combat));
  const rates = calculateEconomyRates(state);
  const spoilMult = 1 + (rates.protoGearBonus.spoilsPct + rates.partyGearAggregate.spoilsPct) / 100;
  const stones = Math.round(grove.rewardStones * spoilMult);
  const resources: GroveSpoils["resources"] = [];
  for (const drop of grove.drops) {
    if (rnd() <= drop.chance) {
      const base = drop.min + Math.floor(rnd() * (drop.max - drop.min + 1));
      resources.push({ key: drop.key, qty: Math.max(1, Math.round(base * rates.skillBonuses.groveDropMult)) });
    }
  }
  let gear: GroveSpoils["gear"] = null;
  if (rnd() < grove.gearDropChance + rates.skillBonuses.groveGearBonus) {
    const tierCandidates = FORGE_RECIPES.filter(
      (r) => r.line === undefined && !r.dropOnly && r.tier <= grove.gearDropTier + 1 && r.tier >= Math.max(1, grove.gearDropTier)
    );
    // Zone guardians drop their own line, and sometimes (always the first time) their legendary.
    const guardianZi = combat.targetId.startsWith("zoneboss_") ? zoneIndexOf(combat.targetId.slice(9)) : -1;
    const firstGuardianWin = guardianZi >= 0 && !getMartial(state).bossesDefeated.includes(combat.targetId.slice(9));
    const recipe =
      guardianZi >= 0
        ? firstGuardianWin || rnd() < 0.2
          ? LEGENDARY_RECIPES[guardianZi]
          : gearDropRecipe(guardianZi) ?? FORGE_RECIPES[0]
        : tierCandidates[Math.floor(rnd() * tierCandidates.length)] ?? FORGE_RECIPES[0];
    const rarity = recipe.legendary
      ? "Legendary"
      : // A beast's hoard runs richer than the forge: grove gear rolls with extra luck (playtest: what makes a grove
        // worth farming). Guardians' line pieces too.
        rollGearRarity(state.buildings.artifact_forge ?? 0, getIdleSkillLevel(state.skillXp.forging ?? 0), Boolean(state.stewards.workshop), rates.skillBonuses.rareForgeBonus + GROVE_RARE_LUCK, rnd);
    gear = { recipe, rarity };
  }
  // Now and then a guardian leaves its keepsake (data/collection).
  const guardianZi = combat.targetId.startsWith("zoneboss_") ? zoneIndexOf(combat.targetId.slice(9)) : -1;
  const trophy = guardianZi >= 0 && rnd() < trophyChance(10) ? ZONES[guardianZi]?.boss.id : undefined;
  const cub = guardianZi >= 0 && rnd() < 1 / CUB_ODDS ? ZONES[guardianZi]?.id : undefined;
  return { stones, resources, gear, ...(trophy ? { trophy } : {}), ...(cub ? { cub } : {}) };
}
