// Using what the craft halls make: pills, talismans and dishes. Pure rules, shared by the buttons (one use, several
// at once) and by the idle step (a buff kept up, while away too).
//
// - One use is what a tap always did (useSectActions had the pill and talisman rules inline; the hook now calls here).
// - Several at once (owner, Dec 2026: 2,255 Qi pills, one per tap) is the same use repeated, and stops before a use
//   that would give nothing (Qi and the dantian reserve already full, a breakthrough bonus at its cap).
// - Keep up: one buff per kind runs at a time (dish, pill, talisman), and the kind can be told to renew itself. When
//   the kept buff lapses and the bag still holds its item, the next one is used at the moment the last ended, so a
//   night away uses exactly as many as the night is long, and it stops when the stock does. No sound, no card.
//
// Only function declarations here (this module sits in the engines' import cycle).

import { PILLS } from "../data/gameData";
import { BREAKTHROUGH_TUNING } from "../data/breakthrough";
import { SCROLL_RECIPES } from "../data/craftingData";
import { getDish } from "../data/skills/recipes";
import type { GameState, PillKey, ScrollKey } from "../types/game";
import type { ActiveBuff, BuffSource, ConsumableEffect } from "../types/skills";
import { addPillToxicity, grantFreeAcupoints, pillStrength } from "./cultivationEngine";
import { qiFromPct, qiGainFields } from "./qi";
import { applyConsumableEffect, removeItems } from "./skillsEngine";
import { gainMeasuredInsight } from "./study";

function note(state: GameState, msg: string): GameState {
  return { ...state, log: [`Day ${state.day}: ${msg}`, ...state.log].slice(0, 30) };
}

// ----------------------------------------------------------------------------- one use

/** One pill, as a tap on Use: its effect at today's potency, then its toxicity. `null`: none held, or not yours to
 *  swallow (the incense is burned with a companion). */
export function consumePill(state: GameState, type: PillKey, now = Date.now()): GameState | null {
  if ((state.pills[type] ?? 0) <= 0 || type === "lotusIncense") return null;
  // Phase 8: toxicity weakens pills (a Fire root strengthens them); every pill adds toxicity.
  const strength = pillStrength(state);
  const pct = Math.round(strength * 100);
  const weak = pct < 98 ? ` (${pct}% potency)` : "";
  const base: GameState = { ...state, pills: { ...state.pills, [type]: state.pills[type] - 1 } };
  const done = (s: GameState, msg: string) => addPillToxicity(note(s, msg + weak), type);
  const qiOf = (pctOfMax: number) => Math.round(qiFromPct(state, pctOfMax) * strength);

  if (type === "qiPill") {
    const qi = qiOf(0.45);
    return done({ ...base, ...qiGainFields(base, qi) }, `Consumed a Spirit Qi Pill (+${qi.toLocaleString()} Qi).`);
  }
  if (type === "breakPill") {
    const bonus = Math.round(25 * strength);
    return done(
      { ...base, breakBonus: Math.min(BREAKTHROUGH_TUNING.itemBonusCap, state.breakBonus + bonus), righteous: state.righteous + 3 },
      `Consumed a Jade Breakthrough Elixir (+${bonus}% Breakthrough chance).`
    );
  }
  if (type === "demonPill") {
    const qi = qiOf(0.85);
    return done({ ...base, ...qiGainFields(base, qi), demon: state.demon + 5 }, `Consumed a Blood-Marrow Pill. Dark Qi floods your meridians (+${qi.toLocaleString()} Qi).`);
  }
  if (type === "meridianPill") {
    // Phase 8: the Meridian Pill opens your next 3 acupoints (= one old meridian rank).
    return done(grantFreeAcupoints(base, 3, "Nine-Star Meridian Pill"), "Consumed a Nine-Star Meridian Pill.");
  }
  if (type === "tribulationPill") {
    const qi = qiOf(0.2);
    const bonus = Math.round(50 * strength);
    return done(
      { ...base, ...qiGainFields(base, qi), breakBonus: Math.min(BREAKTHROUGH_TUNING.itemBonusCap, state.breakBonus + bonus) },
      `Consumed a Heaven-Defying Pill (+${bonus}% Breakthrough chance, +${qi.toLocaleString()} Qi).`
    );
  }
  // Phase 7 pills: effect described in data (PILLS[].effect).
  const def = PILLS.find((p) => p.key === type);
  if (!def?.effect) return null;
  return done(applyConsumableEffect(base, def.effect, "pill", def.key, def.name, now), `Consumed ${def.name}.`);
}

/** One talisman used by hand, as a tap on Use. The companion's manual is given, not used (it keeps its own rule in
 *  useSectActions); a battle talisman is spent in the fight. */
export function useTalisman(state: GameState, key: ScrollKey, now = Date.now()): GameState | null {
  if ((state.scrolls[key] ?? 0) <= 0) return null;
  const base: GameState = { ...state, scrolls: { ...state.scrolls, [key]: state.scrolls[key] - 1 } };
  if (key === "breakTalisman") {
    return note(
      { ...base, breakBonus: Math.min(BREAKTHROUGH_TUNING.itemBonusCap, state.breakBonus + 16) },
      "Activated Heaven-Stabilizing Ward (+16% Breakthrough Chance)."
    );
  }
  if (key === "spiritArrayScroll") {
    const qi = qiFromPct(state, 0.4);
    // Its Insight comes out of the day's measure (game/study.ts), shared with the Archive's desk.
    const withQi = { ...base, ...qiGainFields(state, qi) };
    const next = gainMeasuredInsight(withQi, 1, now);
    return note(next, `Unfurled Spirit-Gathering Array (+${qi} Qi${next.insightPoints > withQi.insightPoints ? ", +1 Dao Insight" : ""}).`);
  }
  const def = SCROLL_RECIPES.find((x) => x.key === key);
  if (!def?.effect || def.kind !== "utility") return null;
  return note(applyConsumableEffect(base, def.effect, "scroll", def.key, def.name, now), `Used ${def.name}.`);
}

/** One dish eaten for what it does (skillsEngine.eatDish, with the clock given). */
function eatOne(state: GameState, dishId: string, now: number): GameState | null {
  const dish = getDish(dishId);
  if (!dish?.effect || (state.lifeSkills.dishes[dishId] ?? 0) <= 0) return null;
  const next = applyConsumableEffect(removeItems(state, "dish", dishId, 1), dish.effect, "dish", dish.id, dish.name, now);
  return note(next, `Ate ${dish.name}.`);
}

// ----------------------------------------------------------------------------- several at once

export interface UseResult {
  state: GameState;
  used: number;
  /** What the uses brought, for one notice. */
  qi: number;
  insight: number;
}

/** Whether a use brought anything besides the item leaving the bag (alignment and a pill's own toxicity aside). */
function gained(a: GameState, b: GameState): boolean {
  if (b.qi !== a.qi || b.breakBonus !== a.breakBonus || b.insightPoints !== a.insightPoints || b.injuryUntil !== a.injuryUntil) return true;
  if (b.lifeSkills.buffs !== a.lifeSkills.buffs) return true;
  const ca = a.cultivation as unknown as Record<string, unknown>;
  const cb = b.cultivation as unknown as Record<string, unknown>;
  for (const k of Object.keys(cb)) {
    if (k === "toxicity") {
      if ((cb[k] as number) < (ca[k] as number)) return true;
    } else if (cb[k] !== ca[k]) return true;
  }
  return false;
}

function useMany(state: GameState, count: number, name: string, one: (s: GameState) => GameState | null): UseResult | null {
  const want = Math.floor(count);
  if (!(want >= 1)) return null;
  let s = state;
  let used = 0;
  for (let i = 0; i < want; i += 1) {
    const t = one(s);
    if (!t) break;
    // The first is a tap as it always was; a later one that would give nothing is kept in the bag.
    if (i > 0 && !gained(s, t)) break;
    s = t;
    used += 1;
  }
  if (used === 0) return null;
  const qiOf = (g: GameState) => g.qi + (g.cultivation?.reserve ?? 0);
  const qi = Math.max(0, Math.round(qiOf(s) - qiOf(state)));
  const insight = s.insightPoints - state.insightPoints;
  // Several at once: one line in the journal, not one each.
  if (used > 1) {
    const what = [qi > 0 ? `+${qi.toLocaleString()} Qi` : "", insight > 0 ? `+${insight} Dao Insight` : ""].filter(Boolean).join(", ");
    s = note({ ...s, log: state.log }, `Used ${name} ×${used.toLocaleString()}${what ? ` (${what})` : ""}.`);
  }
  return { state: s, used, qi, insight };
}

/** Whether using several of it at once means anything: a timed buff only restarts its own clock. */
export function usedInNumber(kind: "pill" | "scroll", key: string): boolean {
  if (kind === "pill") return key !== "lotusIncense" && !PILLS.find((p) => p.key === key)?.effect?.buff;
  const def = SCROLL_RECIPES.find((x) => x.key === key);
  return def?.kind === "utility" && !def.effect?.buff;
}

export function consumePills(state: GameState, type: PillKey, count: number, now = Date.now()): UseResult | null {
  return useMany(state, usedInNumber("pill", type) ? count : 1, PILLS.find((p) => p.key === type)?.name ?? type, (s) => consumePill(s, type, now));
}

export function useTalismans(state: GameState, key: ScrollKey, count: number, now = Date.now()): UseResult | null {
  return useMany(state, usedInNumber("scroll", key) ? count : 1, SCROLL_RECIPES.find((r) => r.key === key)?.name ?? key, (s) => useTalisman(s, key, now));
}

// ----------------------------------------------------------------------------- keep up

/** The timed buff an item gives, if it gives one. */
export function buffOfItem(source: BuffSource, itemId: string): NonNullable<ConsumableEffect["buff"]> | null {
  const effect =
    source === "dish" ? getDish(itemId)?.effect : source === "pill" ? PILLS.find((p) => p.key === itemId)?.effect : SCROLL_RECIPES.find((r) => r.key === itemId)?.effect;
  return effect?.buff ?? null;
}

export function buffStock(state: GameState, source: BuffSource, itemId: string): number {
  if (source === "dish") return state.lifeSkills.dishes[itemId] ?? 0;
  if (source === "pill") return state.pills[itemId as PillKey] ?? 0;
  return state.scrolls[itemId as ScrollKey] ?? 0;
}

/** The buff of this kind running now. */
export function activeBuff(state: GameState, source: BuffSource, now = Date.now()): ActiveBuff | null {
  return state.lifeSkills.buffs.find((b) => b.source === source && b.endsAt > now) ?? null;
}

/** The item this kind is told to keep up. */
export function keptItem(state: GameState, source: BuffSource): string | null {
  return state.lifeSkills.keepUp?.[source] ?? null;
}

function useBuffItem(state: GameState, source: BuffSource, itemId: string, at: number): GameState | null {
  if (source === "dish") return eatOne(state, itemId, at);
  if (source === "pill") return consumePill(state, itemId as PillKey, at);
  return useTalisman(state, itemId as ScrollKey, at);
}

/** Tell a kind to keep an item's buff up (or, with null, to stop). Turned on with none of it running, one is used now. */
export function setKeepUp(state: GameState, source: BuffSource, itemId: string | null, now = Date.now()): GameState {
  const keepUp = { ...(state.lifeSkills.keepUp ?? {}) };
  if (!itemId) {
    if (!keepUp[source]) return state;
    delete keepUp[source];
    return { ...state, lifeSkills: { ...state.lifeSkills, keepUp } };
  }
  if (!buffOfItem(source, itemId)) return state;
  keepUp[source] = itemId;
  const next: GameState = { ...state, lifeSkills: { ...state.lifeSkills, keepUp } };
  if (activeBuff(next, source, now)?.itemId === itemId) return next;
  return useBuffItem(next, source, itemId, now) ?? next;
}

/** Renew every kept buff that has lapsed by `now` (the idle step, in ten-minute pieces while away): each next one
 *  starts when the last ended, until the buff runs past `now` or the bag is empty. */
export function renewKeptBuffs(state: GameState, now = Date.now()): GameState {
  const keepUp = state.lifeSkills?.keepUp;
  if (!keepUp) return state;
  let next = state;
  const sources: BuffSource[] = ["dish", "pill", "scroll"];
  // A buff that lapsed inside this step is still on the list: the next begins where it ended.
  const lapsedAt = sources.map((source) => state.lifeSkills.buffs.find((b) => b.source === source)?.endsAt);
  for (const [i0, source] of sources.entries()) {
    const itemId = keepUp[source];
    if (!itemId || !buffOfItem(source, itemId)) continue;
    if (next.lifeSkills.buffs.some((b) => b.source === source && b.endsAt > now)) continue;
    let at = Math.min(lapsedAt[i0] ?? now, now);
    const logBefore = next.log;
    for (let i = 0; i < 200 && at <= now && buffStock(next, source, itemId) > 0; i += 1) {
      const used = useBuffItem(next, source, itemId, at);
      if (!used) break;
      next = used;
      const end = next.lifeSkills.buffs.find((b) => b.source === source)?.endsAt ?? Infinity;
      if (!(end > at)) break;
      at = end;
    }
    // Upkeep is silent: it does not fill the journal with a line per dish.
    if (next.log !== logBefore) next = { ...next, log: logBefore };
  }
  return next;
}
