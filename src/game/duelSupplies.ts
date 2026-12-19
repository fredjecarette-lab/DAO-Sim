// Campaign and grove duel supplies (owner, Dec 2026: campaigns, hunting and crafting should work together). What each
// pill, talisman and dish does in a duel, which of them you hold, and when the duel reaches for one by itself (Auto-heal).
// Pure: state in, state out, so the auto-use rules are tested in scripts/test-engine.ts.
import type { GameState, PillKey, ScrollKey } from "../types/game";
import type { BuffEffects } from "../types/skills";
import { PILLS } from "../data/gameData";
import { SCROLL_RECIPES } from "../data/craftingData";
import { DISHES, getDish } from "../data/skills/recipes";
import { stanceArtTotals } from "../data/martial/stanceArts";
import { levelForXp } from "../data/skills/xp";
import { dishHeal } from "./combatMath";
import { applyConsumableEffect, removeItems } from "./skillsEngine";

export type DuelRole = "heal" | "ward" | "strike" | "war";

export interface DuelEffect {
  /** Heals this share of your duel health. */
  heal?: number;
  /** Heals a fixed amount (a dish). */
  healFlat?: number;
  /** Blocks the foe's next blow. */
  shield?: boolean;
  /** Strikes for this many of your landed blows. */
  burst?: number;
  /** Heals this share of the burst. */
  siphon?: number;
  /** The foe's attack, down this share for the rest of the duel. */
  weaken?: number;
  /** Its timed hunting buff (attack, guard, health) starts at once. */
  buff?: BuffEffects;
}

export interface DuelSupply {
  /** `${kind}:${key}`. */
  id: string;
  kind: "pill" | "scroll" | "dish";
  key: string;
  name: string;
  /** One word for the belt. */
  short: string;
  role: DuelRole;
  effect: DuelEffect;
  /** Higher is better within a role (the auto-use picks the best one it holds). */
  rank: number;
}

/** The fighting talismans. The three first ones keep their old strength (a strike was 1.65× and 1.25× your blow,
 *  ×2.2); the higher tiers hit harder or ward more, so Scribing keeps feeding campaigns. */
const TALISMANS: Partial<Record<ScrollKey, { short: string; role: DuelRole; effect: DuelEffect }>> = {
  shieldTalisman: { short: "Ward", role: "ward", effect: { shield: true, heal: 0.18 } },
  mountainWard: { short: "Ward", role: "ward", effect: { shield: true, heal: 0.28, weaken: 0.08 } },
  lightningScroll: { short: "Thunder", role: "strike", effect: { burst: 3.6 } },
  fiveThunderSeal: { short: "Thunder", role: "strike", effect: { burst: 4.8 } },
  heavenSwordEdict: { short: "Edict", role: "strike", effect: { burst: 6, weaken: 0.1 } },
  bloodSeal: { short: "Siphon", role: "strike", effect: { burst: 2.75, siphon: 0.35 } },
  soulReaverSeal: { short: "Siphon", role: "strike", effect: { burst: 3.3, siphon: 0.5 } },
};

/** How much a hunting buff helps a duel (attack first, then guard; health only counts for the duel you are in). */
const warValue = (e: BuffEffects | undefined) => (e ? (e.huntAttack ?? 0) + (e.huntDefense ?? 0) * 0.8 + (e.huntHp ?? 0) * 0.6 : 0);
const combatBuff = (e: BuffEffects | undefined): BuffEffects | undefined => (warValue(e) > 0 ? e : undefined);

/** What a pill, talisman or dish does in a duel (null: nothing). */
export function duelSupplyOf(kind: "pill" | "scroll" | "dish", key: string, maxHp = 0, state?: GameState): DuelSupply | null {
  const id = `${kind}:${key}`;
  if (kind === "pill") {
    const p = PILLS.find((x) => x.key === key);
    if (!p) return null;
    if (key === "qiPill") return { id, kind, key, name: p.name, short: "Qi Pill", role: "heal", effect: { heal: 0.45 }, rank: 0.45 };
    const buff = combatBuff(p.effect?.buff?.effects);
    return buff ? { id, kind, key, name: p.name, short: "War pill", role: "war", effect: { buff }, rank: warValue(buff) } : null;
  }
  if (kind === "scroll") {
    const s = SCROLL_RECIPES.find((x) => x.key === key);
    if (!s) return null;
    const t = TALISMANS[key as ScrollKey];
    if (t) {
      const e = t.effect;
      const rank = (e.burst ?? 0) * (1 + (e.siphon ?? 0)) + (e.heal ?? 0) * 10 + (e.weaken ?? 0) * 10;
      return { id, kind, key, name: s.name, short: t.short, role: t.role, effect: e, rank };
    }
    const buff = combatBuff(s.effect?.buff?.effects);
    return buff ? { id, kind, key, name: s.name, short: "War seal", role: "war", effect: { buff }, rank: warValue(buff) } : null;
  }
  const d = getDish(key);
  if (!d || d.heal <= 0) return null;
  const vitality = state ? levelForXp((state.skillXp as Record<string, number> | undefined)?.vitality ?? 0) : 1;
  const flat = Math.round(dishHeal(d) * (1 + stanceArtTotals(0, vitality).foodHeal));
  const buff = combatBuff(d.effect?.buff?.effects);
  return {
    id,
    kind,
    key,
    name: d.name,
    short: "Food",
    role: "heal",
    effect: { healFlat: maxHp > 0 ? Math.min(maxHp, flat) : flat, ...(buff ? { buff } : {}) },
    rank: flat,
  };
}

export function heldCount(state: GameState, s: Pick<DuelSupply, "kind" | "key">): number {
  if (s.kind === "pill") return state.pills?.[s.key as PillKey] ?? 0;
  if (s.kind === "scroll") return state.scrolls?.[s.key as ScrollKey] ?? 0;
  return state.lifeSkills?.dishes?.[s.key] ?? 0;
}

/** Every duel supply you hold. */
export function heldDuelSupplies(state: GameState, maxHp = 0): { supply: DuelSupply; count: number }[] {
  const out: { supply: DuelSupply; count: number }[] = [];
  const push = (s: DuelSupply | null) => {
    if (!s) return;
    const count = heldCount(state, s);
    if (count > 0) out.push({ supply: s, count });
  };
  for (const p of PILLS) if ((state.pills?.[p.key] ?? 0) > 0) push(duelSupplyOf("pill", p.key, maxHp, state));
  for (const s of SCROLL_RECIPES) if ((state.scrolls?.[s.key] ?? 0) > 0) push(duelSupplyOf("scroll", s.key, maxHp, state));
  for (const d of DISHES) if ((state.lifeSkills?.dishes?.[d.id] ?? 0) > 0) push(duelSupplyOf("dish", d.id, maxHp, state));
  return out;
}

/** The dish a duel eats: your chosen hunting food, unless it is too slight for this fight (under a tenth of your
 *  health) and the bag holds better; with no food chosen, the best dish you hold. */
export function duelDish(state: GameState, maxHp: number): DuelSupply | null {
  const dishes = heldDuelSupplies(state, maxHp).filter((x) => x.supply.kind === "dish").map((x) => x.supply);
  if (!dishes.length) return null;
  const best = dishes.reduce((a, b) => (b.rank > a.rank ? b : a));
  const chosen = dishes.find((d) => d.key === state.lifeSkills?.provisionDishId);
  // The food you chose is eaten first while you hold it; only when it runs out does the best dish take over.
  return chosen ?? best;
}

const bestOf = (list: DuelSupply[], role: DuelRole, pred: (s: DuelSupply) => boolean = () => true) =>
  list.filter((s) => s.role === role && pred(s)).reduce<DuelSupply | null>((a, b) => (!a || b.rank > a.rank ? b : a), null);

/** What the belt shows: the food the duel would eat, then your best pill, ward, strike, siphon and war item (one each). */
export function duelBelt(state: GameState, maxHp = 0, withFood = true): { supply: DuelSupply; count: number }[] {
  const held = heldDuelSupplies(state, maxHp);
  const list = held.map((h) => h.supply);
  const pick = [
    withFood ? duelDish(state, maxHp) : null,
    bestOf(list, "heal", (s) => s.kind === "pill"),
    bestOf(list, "ward"),
    bestOf(list, "strike", (s) => !s.effect.siphon),
    bestOf(list, "strike", (s) => Boolean(s.effect.siphon)),
    bestOf(list, "war", (s) => s.kind === "pill"),
    bestOf(list, "war", (s) => s.kind === "scroll"),
  ].filter((s): s is DuelSupply => Boolean(s));
  return pick.slice(0, 6).map((s) => ({ supply: s, count: held.find((h) => h.supply.id === s.id)?.count ?? 0 }));
}

export interface DuelMoment {
  hp: number;
  maxHp: number;
  foeHp: number;
  foeMaxHp: number;
  /** A ward already holds this round. */
  shielded: boolean;
  /** The foe's Heavy Strike lands this round. */
  heavyNext: boolean;
  /** A campaign's throne duel (war pills and seals go in at once; in a grove only when it goes badly). */
  campaign: boolean;
  /** Supplies already used this duel, by kind (a duel leaves time for DUEL_AUTO.perDuel of each). */
  used?: DuelUsed;
  now?: number;
}

export type DuelUsed = Partial<Record<DuelSupply["kind"], number>>;

/** Auto-heal thresholds (share of your duel health). Food goes first (it is cheap), a pill when still low. */
export const DUEL_AUTO = {
  /** A duel leaves time for this many meals, pills and talismans (by hand or by itself); past it they stay in the bag,
   *  so a stockpile helps an under-levelled duel without making it a sure thing. */
  perDuel: { dish: 4, pill: 4, scroll: 4 } as Record<DuelSupply["kind"], number>,
  /** Eat below this share (your hunting “eat at”, kept between these). */
  eatMin: 0.35,
  eatMax: 0.6,
  pillAt: 0.42,
  /** Raise a ward below this, or below wardHeavy when a Heavy Strike comes. */
  wardAt: 0.45,
  wardHeavy: 0.7,
  /** Losing: the foe's health share stands this far above yours (or you are below `wardAt`). */
  losingGap: 0.15,
  /** No strike on a foe this close to falling. */
  strikeFloor: 0.12,
  /** No war item once the foe is this close to falling. */
  warFloor: 0.3,
};

/** The healing a supply gives at this health. */
export function supplyHeal(s: DuelSupply, maxHp: number): number {
  return Math.round((s.effect.heal ?? 0) * maxHp + (s.effect.healFlat ?? 0));
}

/**
 * What the duel reaches for this round by itself (in order): food when hurt, a Qi Pill when still low, one talisman
 * (a ward when low or before a Heavy Strike, else a strike when the fight goes badly) and a war pill or seal when none
 * of that kind is working (at once in a campaign, in a grove only when losing). A fair fight at your level uses little.
 */
/** Whether this duel still has time for one more of that kind. */
export function duelRoomFor(kind: DuelSupply["kind"], used: DuelUsed | undefined): boolean {
  return (used?.[kind] ?? 0) < DUEL_AUTO.perDuel[kind];
}

export function autoDuelPicks(state: GameState, m: DuelMoment): DuelSupply[] {
  const held = heldDuelSupplies(state, m.maxHp)
    .map((h) => h.supply)
    .filter((s) => duelRoomFor(s.kind, m.used));
  const picks: DuelSupply[] = [];
  const max = Math.max(1, m.maxHp);
  let hp = m.hp;
  const eatAt = Math.min(DUEL_AUTO.eatMax, Math.max(DUEL_AUTO.eatMin, state.martial?.eatAt ?? 0.5));
  if (hp < max * eatAt && duelRoomFor("dish", m.used)) {
    const dish = duelDish(state, m.maxHp);
    if (dish) {
      picks.push(dish);
      hp += supplyHeal(dish, max);
    }
  }
  if (hp < max * DUEL_AUTO.pillAt) {
    const pill = bestOf(held, "heal", (s) => s.kind === "pill");
    if (pill) {
      picks.push(pill);
      hp += supplyHeal(pill, max);
    }
  }
  const hpF = Math.min(1, hp / max);
  const foeF = m.foeHp / Math.max(1, m.foeMaxHp);
  const losing = foeF - hpF > DUEL_AUTO.losingGap || hpF < DUEL_AUTO.wardAt;
  let talisman = false;
  const ward = bestOf(held, "ward");
  if (!m.shielded && ward && (hpF < DUEL_AUTO.wardAt || (m.heavyNext && hpF < DUEL_AUTO.wardHeavy))) {
    picks.push(ward);
    talisman = true;
  } else if (losing && foeF > DUEL_AUTO.strikeFloor) {
    const siphon = hpF < 0.6 ? bestOf(held, "strike", (s) => Boolean(s.effect.siphon)) : null;
    const strike = siphon ?? bestOf(held, "strike");
    if (strike) {
      picks.push(strike);
      talisman = true;
    }
  }
  if ((m.campaign || losing) && foeF > DUEL_AUTO.warFloor) {
    const now = m.now ?? Date.now();
    const active = new Set((state.lifeSkills?.buffs ?? []).filter((b) => b.endsAt > now).map((b) => b.source));
    const war =
      (!active.has("pill") && duelRoomFor("pill", { pill: (m.used?.pill ?? 0) + picks.filter((p) => p.kind === "pill").length })
        ? bestOf(held, "war", (s) => s.kind === "pill")
        : null) ??
      (!active.has("scroll") && !talisman ? bestOf(held, "war", (s) => s.kind === "scroll") : null);
    if (war) picks.push(war);
  }
  return picks;
}

export interface DuelSupplyResult {
  state: GameState;
  heal: number;
  /** Damage to the foe (burst), before the round's own blows. */
  dmg: number;
  shield: boolean;
  weaken: number;
  /** Duel health gained from a health buff (raises your duel maximum too). */
  maxHpGain: number;
  line: string;
}

/**
 * Uses one supply in a duel: takes it from the bag, starts its buff (as from the bag; a pill adds its toxicity through
 * `onPill`) and returns what it does to the fight. `atk` is your landed blow (huntProfile.atk).
 */
export function spendDuelSupply(
  state: GameState,
  s: DuelSupply,
  maxHp: number,
  atk: number,
  now = Date.now(),
  onPill?: (st: GameState, key: string) => GameState
): DuelSupplyResult | null {
  if (heldCount(state, s) <= 0) return null;
  let next = removeItems(state, s.kind, s.key, 1);
  const e = s.effect;
  let maxHpGain = 0;
  if (e.buff) {
    next = applyConsumableEffect(next, { buff: { effects: e.buff, minutes: buffMinutes(s) } }, s.kind, s.key, s.name, now);
    // Health from a buff counts in this duel too (the duel's health was set when it began).
    maxHpGain = Math.round(maxHp * (e.buff.huntHp ?? 0));
  }
  if (s.kind === "pill" && onPill) next = onPill(next, s.key);
  const dmg = Math.round(atk * (e.burst ?? 0));
  const heal = supplyHeal(s, maxHp) + Math.round(dmg * (e.siphon ?? 0));
  const bits = [
    heal > 0 ? `+${heal} HP` : "",
    dmg > 0 ? `${dmg} damage` : "",
    e.shield ? "blocks the next blow" : "",
    e.weaken ? `foe −${Math.round(e.weaken * 100)}% attack` : "",
    e.buff ? buffText(e.buff) : "",
    maxHpGain > 0 ? `+${maxHpGain} max HP` : "",
  ].filter(Boolean);
  return { state: next, heal, dmg, shield: Boolean(e.shield), weaken: e.weaken ?? 0, maxHpGain, line: `${s.name}: ${bits.join(", ")}.` };
}

function buffMinutes(s: DuelSupply): number {
  if (s.kind === "pill") return PILLS.find((p) => p.key === s.key)?.effect?.buff?.minutes ?? 30;
  if (s.kind === "scroll") return SCROLL_RECIPES.find((r) => r.key === s.key)?.effect?.buff?.minutes ?? 30;
  return getDish(s.key)?.effect?.buff?.minutes ?? 30;
}

function buffText(e: BuffEffects): string {
  const parts = [
    e.huntAttack ? `+${Math.round(e.huntAttack * 100)}% attack` : "",
    e.huntDefense ? `+${Math.round(e.huntDefense * 100)}% guard` : "",
  ].filter(Boolean);
  return parts.join(", ");
}

/** Supplies for the campaign check: duel pills (Qi Pills and war pills) and fighting or war talismans you hold. */
export function campaignSupplyCounts(state: GameState): { pills: number; scrolls: number } {
  let pills = 0;
  let scrolls = 0;
  for (const { supply, count } of heldDuelSupplies(state)) {
    if (supply.kind === "pill") pills += count;
    else if (supply.kind === "scroll") scrolls += count;
  }
  return { pills, scrolls };
}
