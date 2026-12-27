// What a pill, talisman or dish does, in one short line for its row (the halls' lists, the Bag): the effect was a
// tap away, behind "Buff" or "Utility talisman" (owner's save, Dec 2026: ten dishes never cooked, 90 Fury Pills never
// taken). Compact on purpose: the item's sheet has the sentence.

import type { BuffEffects, ConsumableEffect } from "../types/skills";

const BUFF_WORD: Record<string, string> = {
  qiMult: "idle Qi",
  tapQiMult: "meditation Qi",
  powerMult: "power",
  gatherSpeed: "gathering",
  craftSpeed: "crafting",
  skillXp: "skill XP",
  meditationXp: "Meditation XP",
  doubleDrop: "double drops",
  huntAttack: "attack",
  huntDefense: "defence",
  huntHp: "health",
  huntSpoils: "spoils",
  detox: "toxicity fade",
  heartWard: "vs Heart Demons",
};

const mins = (m: number) => (m >= 60 && m % 60 === 0 ? `${m / 60}h` : `${m}m`);

/** "+12% attack · +8% health": a timed buff's effects. */
export function buffEffectsLine(effects: BuffEffects): string {
  return (Object.entries(effects) as [string, number][])
    .filter(([, v]) => typeof v === "number" && v !== 0)
    .map(([k, v]) => (k === "breakBonus" ? `+${v}% breakthrough` : `+${Math.round(v * 100)}% ${BUFF_WORD[k] ?? k}`))
    .join(" · ");
}

/** "+12% attack · 30m": the buff with how long it lasts; null when the effect has none. */
export function buffLine(effect?: ConsumableEffect): string | null {
  if (!effect?.buff) return null;
  return `${buffEffectsLine(effect.buff.effects)} · ${mins(effect.buff.minutes)}`;
}

/** Everything a data-described effect does, shortest first. */
export function effectLine(effect?: ConsumableEffect): string | null {
  if (!effect) return null;
  const parts: string[] = [];
  if (effect.qiPctOfMax) parts.push(`Qi · up to ${Math.round(effect.qiPctOfMax * 100)}% of the realm`);
  if (effect.breakBonus) parts.push(`+${effect.breakBonus}% breakthrough`);
  if (effect.insight) parts.push(`+${effect.insight} Dao Insight`);
  if (effect.healInjury) parts.push("Heals injury");
  if (effect.acupoints || effect.meridian) parts.push(`Opens ${(effect.acupoints ?? 0) + (effect.meridian ?? 0) * 3} acupoints`);
  if (effect.toxicity && effect.toxicity < 0) parts.push(`${effect.toxicity} toxicity`.replace("-", "−"));
  if (effect.demon) parts.push(`+${effect.demon} Demon`);
  if (effect.righteous) parts.push(`+${effect.righteous} Immortal`);
  const buff = buffLine(effect);
  if (buff) parts.push(buff);
  return parts.length ? parts.join(" · ") : null;
}

/** The first pills and talismans have their rules in code, not in data. */
const CLASSIC: Record<string, string> = {
  qiPill: "Qi · up to 45% of the realm",
  breakPill: "+25% breakthrough",
  demonPill: "Qi · up to 85% of the realm · +5 Demon",
  meridianPill: "Opens 3 acupoints",
  lotusIncense: "Burned with a companion",
  tribulationPill: "+50% breakthrough · Qi",
  breakTalisman: "+16% breakthrough",
  spiritArrayScroll: "Qi · up to 40% of the realm · +1 Dao Insight (the day’s measure)",
};

/** A pill's or a talisman's row line; null when there is nothing short to say (a battle talisman, a manual). */
export function useLine(key: string, effect?: ConsumableEffect): string | null {
  return CLASSIC[key] ?? effectLine(effect);
}
