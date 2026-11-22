// The Bond Ladder: each companion's five milestone scenes are the five rungs. From the second rung
// her signature perk starts to help (and grows each rung); at the fifth she gives her keepsake.
// Content (teasers, perk choice, keepsake, gift lines) lives in data/companions/bondLadder.ts.
// No imports from gameData, so the bonus code (data/skills/bonuses.ts) can call it freely.

import type { Companion, GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import { BOND_LADDER, type BondLadderEntry, type PerkType } from "../data/companions/bondLadder";
import { getCompanionPack } from "../data/companions";

const BY_ID = new Map(BOND_LADDER.map((e) => [e.companionId, e]));

export function bondEntry(id: string): BondLadderEntry | undefined {
  return BY_ID.get(id);
}

/** Rungs climbed: how many of her five milestone scenes you've shared (0–5). */
export function bondRung(c: Companion): number {
  const done = new Set(c.completedMilestones ?? []);
  const ms = getCompanionPack(c.id)?.milestones ?? [];
  return ms.filter((m) => m.stageNum >= 1 && m.stageNum <= 5 && done.has(m.id)).length;
}

/**
 * What one perk "step" is worth. A perk has 0 steps below rung 2, then 1–4 steps at rungs 2–5.
 * Each perk feeds a real, existing bonus; `unit` words it for the UI.
 */
const PERK: Record<PerkType, { key: keyof BuffEffects | "stones" | "fame"; perStep: number; unit: string }> = {
  qi_gain: { key: "qiMult", perStep: 0.03, unit: "idle Qi" },
  meditation_xp: { key: "meditationXp", perStep: 0.06, unit: "Meditation XP" },
  breakthrough_odds: { key: "breakBonus", perStep: 1.5, unit: "breakthrough chance" },
  alchemy_preserve: { key: "craftSpeed", perStep: 0.04, unit: "crafting speed" },
  forge_preserve: { key: "craftSpeed", perStep: 0.04, unit: "crafting speed" },
  cooking_quality: { key: "craftSpeed", perStep: 0.04, unit: "crafting speed" },
  garden_yield: { key: "doubleDrop", perStep: 0.025, unit: "chance of double gathering finds" },
  gather_speed: { key: "gatherSpeed", perStep: 0.04, unit: "gathering speed" },
  market_discount: { key: "stones", perStep: 0.04, unit: "Spirit Stone income" },
  stone_income: { key: "stones", perStep: 0.04, unit: "Spirit Stone income" },
  renown_gain: { key: "fame", perStep: 0.06, unit: "Renown gained" },
  combat_attack: { key: "huntAttack", perStep: 0.03, unit: "hunting attack" },
  combat_hp: { key: "huntHp", perStep: 0.04, unit: "hunting health" },
  crit_chance: { key: "huntAttack", perStep: 0.025, unit: "hunting attack" },
  drop_chance: { key: "huntSpoils", perStep: 0.04, unit: "hunting spoils" },
};

export const perkSteps = (rung: number) => Math.max(0, Math.min(4, rung - 1));

/** "+6% idle Qi" / "+3 breakthrough chance" for a perk at a given rung (or at the top rung). */
export function perkLabel(perk: PerkType, rung: number): string {
  const p = PERK[perk];
  const v = p.perStep * perkSteps(rung);
  return p.key === "breakBonus" ? `+${+v.toFixed(1)} ${p.unit}` : `+${Math.round(v * 100)}% ${p.unit}`;
}

function companionsWithPerks(state: GameState) {
  return (state.companions ?? [])
    .filter((c) => c.recruited || c.staysInDomain)
    .map((c) => ({ c, e: BY_ID.get(c.id), steps: perkSteps(bondRung(c)) }))
    .filter((x) => x.e && x.steps > 0) as { c: Companion; e: BondLadderEntry; steps: number }[];
}

/** Bond perks that are ordinary bonuses (added in collectLifeBonuses). */
export function bondLadderEffects(state: GameState): BuffEffects[] {
  const out: BuffEffects[] = [];
  for (const { e, steps } of companionsWithPerks(state)) {
    const p = PERK[e.perk];
    if (p.key === "stones" || p.key === "fame") continue;
    out.push({ [p.key]: p.perStep * steps });
  }
  return out;
}

/** Bond perks that scale the economy: Spirit Stone income and Renown (multipliers, 1 = none). */
export function bondEconomy(state: GameState): { stonesMult: number; fameMult: number } {
  let stones = 0;
  let fame = 0;
  for (const { e, steps } of companionsWithPerks(state)) {
    const p = PERK[e.perk];
    if (p.key === "stones") stones += p.perStep * steps;
    if (p.key === "fame") fame += p.perStep * steps;
  }
  return { stonesMult: 1 + stones, fameMult: 1 + fame };
}
