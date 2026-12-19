// Auto-equip: the strongest gear you own, per slot, for you (in your fighting style: its own weapon first) or for one
// companion. Never takes a piece someone else is wearing.

import { canWear } from "../../game/martialEngine";
import type { Companion, EquipPos, EquipSlot, GameState, GearInstance } from "../../types/game";
import type { CombatStyle } from "../../types/martial";
import { getEffectiveGearStats, isCompanionFavoredGear } from "../craftingData";
import { calculateEconomyRates } from "../gameData";
import { fightValue, heroSets, huntingZone, profileWith, withSetPieces } from "../../game/gearSets";
import { COMPANION_SLOTS, HERO_POSITIONS, posSlot } from "./slots";

/** One number to compare two pieces for the same slot (Power plus hunting and cultivation extras). */
export function gearScore(g: GearInstance, style?: CombatStyle): number {
  const s = getEffectiveGearStats(g);
  // A weapon of another stance lends no attack in a fight (martialEngine.huntProfile), so none here either.
  const atkWeight = g.slot === "weapon" && g.style && style && g.style !== style ? 0 : 1;
  return (
    s.power +
    (s.attack ?? 0) * 6 * atkWeight +
    (s.defense ?? 0) * 6 +
    (s.hp ?? 0) * 0.6 +
    s.critChanceBonus * 3000 +
    s.lifestealPct * 25 +
    s.spoilsPct * 10 +
    s.qiPerSecBonus * 20 +
    s.breakBonus * 15 +
    s.tapQiBonus * 0.5
  );
}

function wornBy(state: GameState): { hero: Set<string>; companions: Map<string, string> } {
  const hero = new Set(Object.values(state.protagonistGear ?? {}).filter(Boolean) as string[]);
  const companions = new Map<string, string>();
  Object.entries(state.companionGear ?? {}).forEach(([cid, slots]) =>
    Object.values(slots ?? {}).forEach((uid) => uid && companions.set(uid, cid))
  );
  return { hero, companions };
}

/** Your best loadout for your current style (keeps nothing a companion wears). */
export function bestHeroLoadout(state: GameState, style: CombatStyle): Partial<Record<EquipPos, string>> {
  const { companions } = wornBy(state);
  const free = state.inventoryGear.filter((g) => !companions.has(g.uid));
  const out: Partial<Record<EquipPos, string>> = {};
  const used = new Set<string>();
  for (const pos of HERO_POSITIONS) {
    const slot = posSlot(pos);
    // Only what your level lets you wear (the Martial overhaul's gear tiers).
    let pool = free.filter((g) => g.slot === slot && !used.has(g.uid) && canWear(state, g));
    // Your stance's own weapon when you have one (owner, Dec 2026: it took the strongest blade into a flying-sword
    // fight); a weapon of no stance serves any. Another stance's only if there is nothing else.
    if (slot === "weapon") {
      const fits = pool.filter((g) => !g.style || g.style === style);
      if (fits.length) pool = fits;
    }
    const best = pool.sort((a, b) => gearScore(b, style) - gearScore(a, style))[0];
    if (best) {
      out[pos] = best.uid;
      used.add(best.uid);
    }
  }
  return out;
}

/** The strongest pieces, then sets weighed in: a set's bonus can beat a slightly stronger stray piece (2 / 4 / 6
 *  pieces of a ground's line, 2 / 3 / 5 of a maiden's regalia). Kept only when the loadout fights better as a whole. */
export function smartHeroLoadout(state: GameState, style: CombatStyle): Partial<Record<EquipPos, string>> {
  const base = bestHeroLoadout(state, style);
  const rates = calculateEconomyRates(state);
  const zone = huntingZone(state);
  const score = (g: GearInstance) => gearScore(g, style);
  let best = base;
  let bestV = fightValue(profileWith(state, base, rates), zone);
  const sets = heroSets(state);
  // Two passes, so a line's pieces and a regalia's can share a loadout.
  for (let pass = 0; pass < 2; pass++) {
    const from = best;
    for (const s of sets) {
      for (const t of s.tiers) {
        if (t.pieces > s.reach) break;
        const cand = withSetPieces(state, from, s.key, t.pieces, score);
        const v = fightValue(profileWith(state, cand, rates), zone);
        if (v > bestV * 1.002) {
          best = cand;
          bestV = v;
        }
      }
    }
  }
  return best;
}

/** Your loadout with a set's pieces put on, as many as its best bonus within reach asks (cheapest swaps first). */
export function wearSetLoadout(state: GameState, style: CombatStyle, key: string): Partial<Record<EquipPos, string>> {
  const s = heroSets(state).find((x) => x.key === key);
  if (!s) return state.protagonistGear ?? {};
  const goal = [...s.tiers].reverse().find((t) => t.pieces <= s.reach)?.pieces ?? s.reach;
  return withSetPieces(state, state.protagonistGear ?? {}, key, Math.max(goal, s.worn), (g) => gearScore(g, style));
}

/** A companion's best weapon, robe and pendant (favored gear counts a little more). */
export function bestCompanionLoadout(state: GameState, companion: Companion): Partial<Record<EquipSlot, string>> {
  const { hero, companions } = wornBy(state);
  const free = state.inventoryGear.filter((g) => !hero.has(g.uid) && (!companions.has(g.uid) || companions.get(g.uid) === companion.id));
  const out: Partial<Record<EquipSlot, string>> = {};
  for (const slot of COMPANION_SLOTS) {
    const best = free
      .filter((g) => g.slot === slot)
      .sort((a, b) => companionScore(b, companion) - companionScore(a, companion))[0];
    if (best) out[slot] = best.uid;
  }
  return out;
}

function companionScore(g: GearInstance, c: Companion): number {
  return gearScore(g) * (isCompanionFavoredGear(c, g) ? 1.25 : 1);
}
