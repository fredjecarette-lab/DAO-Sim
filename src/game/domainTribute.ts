// Domain tribute (Reap): a won realm's gift, gathered a few times a day.
// It was every 90 s and gave ~36 min of idle Qi each time (audit, Dec 2026), which let a player skip whole realms.

import { CROPS, PILLS, REALM_TARGETS, calculateEconomyRates, computeRomanceStage } from "../data/gameData";
import type { CropKey, GameState, PillKey } from "../types/game";
import { appendLog, clampStat } from "./engine";
import { qiFromPct, qiGainFields } from "./qi";

/** Hours between tributes from one domain, before the Dao Tree's Vassalage ranks. */
export const DOMAIN_TRIBUTE_HOURS = 4;
/** Shortest wait, whatever the Dao Tree gives. */
export const DOMAIN_TRIBUTE_MIN_HOURS = 2.5;
/** Qi share of each tribute, as a fraction of max Qi (capped by idle Qi in qiFromPct): ~5 min of idle Qi. */
export const DOMAIN_TRIBUTE_QI_PCT = 0.04;

/** Wait after reaping, in ms; `reductionSec` is the Dao Tree's `domainCooldownReductionSec`. */
export function domainTributeCooldownMs(reductionSec: number): number {
  const base = DOMAIN_TRIBUTE_HOURS * 3600;
  const min = DOMAIN_TRIBUTE_MIN_HOURS * 3600;
  return Math.max(min, base - Math.max(0, reductionSec)) * 1000;
}

/** One gift in a tribute: herbs and pills, drawn as item chips on its card. */
export interface TributeGift {
  kind: "crop" | "pill";
  key: string;
  qty: number;
  name: string;
}

/** One reaped tribute, as its spoils card shows it. Several reaped at once (Reap all) come as one tribute whose
 *  `shares` hold each sovereign's. */
export interface DomainTribute {
  realmId: string;
  companionId?: string;
  ruler: string;
  stones: number;
  qi: number;
  /** Each gift in words, for the log. */
  items: string[];
  gifts?: TributeGift[];
  influence?: number;
  shares?: DomainTribute[];
}

/** Her realm is yours and its gift has come in. */
export function tributeReady(state: GameState, realmId: string, now = Date.now()): boolean {
  if (!REALM_TARGETS.some((t) => t.id === realmId)) return false;
  const status = state.realmStatus?.[realmId];
  if (status !== "allied" && status !== "dominated") return false;
  return (state.domainBenefitCooldowns?.[realmId] ?? 0) <= now;
}

/** Every realm whose gift is ready, in the Realms tab's order. */
export function readyTributes(state: GameState, now = Date.now()): string[] {
  return REALM_TARGETS.filter((t) => tributeReady(state, t.id, now)).map((t) => t.id);
}

/** What a realm's tribute brings now (null if it isn't ready). */
export function tributeFor(state: GameState, realmId: string, now = Date.now()): DomainTribute | null {
  const target = REALM_TARGETS.find((t) => t.id === realmId);
  if (!target || !tributeReady(state, realmId, now)) return null;
  const rates = calculateEconomyRates(state);
  const scale = rates.skillBonuses.domainBonusMult;
  // Stones keep pace with the sect's income (half an hour of it); a little Qi; herbs sized for the long wait.
  const stones = Math.round(Math.max(target.rewardStones * 3, rates.stonesPerSec * 1800) * scale);
  const qi = qiFromPct(state, DOMAIN_TRIBUTE_QI_PCT * scale);
  const n = (base: number) => Math.round(base * 5 * scale);
  const gifts: TributeGift[] = [];
  const herb = (key: CropKey, qty: number) => gifts.push({ kind: "crop", key, qty, name: CROPS[key]?.name ?? key });
  const pill = (key: PillKey) => gifts.push({ kind: "pill", key, qty: 1, name: PILLS.find((p) => p.key === key)?.name ?? key });
  let influence = 0;
  if (realmId === "azure_mist_valley") herb("grass", n(4));
  else if (realmId === "crimson_lotus_gorge") {
    herb("orchid", n(2));
    pill("lotusIncense");
  } else if (realmId === "jade_merchant_city") influence = Math.round(30 * scale);
  else if (realmId === "emerald_bamboo_sanctuary") {
    herb("lotus", n(2));
    pill("breakPill");
  } else if (realmId === "frostveil_domain") herb("lotus", n(2));
  else if (realmId === "ashen_blade_wastes") {
    herb("orchid", n(3));
    pill("demonPill");
  } else if (realmId === "velvet_abyss_citadel") {
    pill("lotusIncense");
    pill("demonPill");
  } else pill("tribulationPill");
  const items = [...gifts.map((g) => `${g.qty}× ${g.name}`), ...(influence ? [`+${influence} Court Influence`] : [])];
  return { realmId, companionId: target.linkedCompanionId, ruler: target.rulerName, stones, qi, items, gifts, ...(influence ? { influence } : {}) };
}

/** Take a tribute worked out by tributeFor: unchanged if it is no longer ready (a second tap). */
export function applyTribute(state: GameState, t: DomainTribute, now = Date.now()): GameState {
  const target = REALM_TARGETS.find((x) => x.id === t.realmId);
  if (!target || !tributeReady(state, t.realmId, now)) return state;
  const rates = calculateEconomyRates(state);
  const herbs = { ...state.herbs };
  const pills = { ...state.pills };
  for (const g of t.gifts ?? []) {
    if (g.kind === "crop") herbs[g.key as CropKey] = (herbs[g.key as CropKey] ?? 0) + g.qty;
    else pills[g.key as PillKey] = (pills[g.key as PillKey] ?? 0) + g.qty;
  }
  return {
    ...state,
    stones: state.stones + t.stones,
    ...qiGainFields(state, t.qi),
    herbs,
    pills,
    fame: t.influence ? { ...state.fame, influence: state.fame.influence + t.influence } : state.fame,
    domainBenefitCooldowns: {
      ...state.domainBenefitCooldowns,
      [t.realmId]: now + domainTributeCooldownMs(rates.skillBonuses.domainCooldownReductionSec),
    },
    companions: state.companions.map((c) => {
      if (c.id !== target.linkedCompanionId) return c;
      const next = { ...c, affection: clampStat(c.affection + 3), trust: clampStat(c.trust + 2) };
      next.romanceStage = computeRomanceStage(next);
      return next;
    }),
    log: appendLog(state.log, state.day, `Visited ${target.rulerName}'s Domain Sanctuary (+${t.stones} Stones, +${t.qi} Qi, ${t.items.join(", ")}).`),
  };
}

/** Several tributes as one, for one card: the totals, and each sovereign's share. */
export function combineTributes(list: DomainTribute[]): DomainTribute | null {
  if (list.length === 0) return null;
  if (list.length === 1) return list[0];
  return {
    realmId: list.map((t) => t.realmId).join(","),
    ruler: "Your sovereigns",
    stones: list.reduce((s, t) => s + t.stones, 0),
    qi: list.reduce((s, t) => s + t.qi, 0),
    items: list.flatMap((t) => t.items),
    shares: list,
  };
}

/** Reap every ready sovereign's gift at once (Realms › Reap all; owner, Dec 2026: ten thrones were twenty taps and ten
 *  cards a day). Null spoils when none was ready. */
export function reapAllTributes(state: GameState, now = Date.now()): { state: GameState; spoils: DomainTribute | null } {
  const list: DomainTribute[] = [];
  let s = state;
  for (const id of readyTributes(state, now)) {
    const t = tributeFor(s, id, now);
    if (!t) continue;
    list.push(t);
    s = applyTribute(s, t, now);
  }
  return { state: s, spoils: combineTributes(list) };
}
