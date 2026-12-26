// Phase 8: Deeper Cultivation — game logic (pure functions on GameState).
// Runs every tick and for offline catch-up (stepCultivation), plus player actions.
// Tunables: src/data/cultivation/tuning.ts.

import { INSCRIPTION_LINES, INSCRIPTION_TUNING } from "../data/cultivation/inscriptions";
import { REALMS, calculateEconomyRates } from "../data/gameData";
import { CULTIVATION_TUNING as T } from "../data/cultivation/tuning";
import { layerKey, layerLabel, layerOf, layerProgress, qiAtLayerStart, realmQiTotal } from "../data/cultivation/layers";
import { ACUPOINT_COUNT, CHANNELS, acupointCost, acupointId, nextFreeAcupoints, parseAcupoint } from "../data/cultivation/meridians";
import { ELEMENTS, MAX_PURITY, PURITY_NAMES, purifyCost } from "../data/cultivation/roots";
import { daoTreeCultivation, effectiveDaoHeart, foundationGrade, foundationScore, pillEffectiveness } from "../data/cultivation/bonuses";
import { MEDITATION_SPOTS } from "../data/skills/inner";
import { spotLock } from "../data/cultivation/spots";
import { collectLifeBonuses } from "../data/skills/bonuses";
import { levelForXp } from "../data/skills/xp";
import { injuryDurationMs } from "../data/timedActions";
import type { CropKey, GameState, PillKey, ResourceKey, ScrollKey } from "../types/game";
import type { CultivationState, SeclusionResult, SpiritRoot } from "../types/cultivation";
import { addSkillXp, openFreeAcupoints, ownedCount, removeItems } from "./skillsEngine";
import { gainQi, qiFromPct, qiGainFields } from "./qi";

export { gainQi, qiFromPct, qiGainFields };

function log(logs: string[], day: number, msg: string): string[] {
  return [`Day ${day}: ${msg}`, ...logs].slice(0, 30);
}

function withCult(state: GameState, patch: Partial<CultivationState>): GameState {
  return { ...state, cultivation: { ...state.cultivation, ...patch } };
}

export function dayKey(now = Date.now()): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function inSeclusion(state: GameState, now = Date.now()): boolean {
  const s = state.cultivation?.seclusion;
  return Boolean(s && s.endsAt > now);
}

// -----------------------------------------------------------------------------
// Qi: gaining, overflow into the dantian reserve, layer-ups
// -----------------------------------------------------------------------------

/** Records layer-ups (Meditation XP + a log line). Call after any Qi change. */
export function settleLayers(state: GameState, now = Date.now()): GameState {
  if (!state.cultivation) return state;
  const key = layerKey(state.realmIndex, state.qi);
  if (key <= state.cultivation.layerSeen) return state;
  const prevKey = state.cultivation.layerSeen;
  const gained = Math.floor(prevKey / 10) === state.realmIndex ? key - prevKey : layerOf(state.realmIndex, state.qi) - 1;
  let next = withCult(state, { layerSeen: key });
  if (gained > 0) {
    next = addSkillXp(next, "meditation", gained * T.layerMeditationXp * (state.realmIndex + 1), now);
    const layer = layerOf(state.realmIndex, state.qi);
    // Layers 3, 6 and 9 of every realm grant Dao Insight.
    const from = layer - gained + 1;
    const insight = T.layerInsightLayers.filter((l) => l >= from && l <= layer).length;
    next = {
      ...next,
      insightPoints: next.insightPoints + insight,
      log: log(
        next.log,
        next.day,
        `Cultivation deepened: ${REALMS[state.realmIndex]?.name} ${layerLabel(layer)}${insight ? ` (+${insight} Dao Insight)` : ""}.`
      ),
    };
  }
  return next;
}

// -----------------------------------------------------------------------------
// The tick (1s online, up to SKILL_TUNING.offlineCapHours offline)
// -----------------------------------------------------------------------------

/**
 * Idle Qi (with seclusion), toxicity fading, acupoint opening, seclusion ending, layer-ups.
 * Long offline spans are walked in 10-minute chunks so new layers / acupoints count as they happen.
 */
export function stepCultivation(prev: GameState, elapsedMs: number, now = Date.now()): GameState {
  if (elapsedMs <= 0 || !prev.cultivation) return prev;
  let state = prev;
  const CHUNK = 600_000;
  let t = now - elapsedMs;
  while (t < now) {
    const step = Math.min(CHUNK, now - t);
    state = stepChunk(state, t, t + step);
    t += step;
  }
  return state;
}

function stepChunk(prev: GameState, from: number, to: number): GameState {
  let state = prev;
  const sec = (to - from) / 1000;
  const rates = calculateEconomyRates({ ...state });
  const sec0 = state.cultivation.seclusion;
  const baseRate = rates.qiPerSec / Math.max(1, rates.cultivation.seclusionMult);
  let secluded = 0;
  if (sec0 && sec0.endsAt > from) secluded = Math.max(0, Math.min(sec, (sec0.endsAt - from) / 1000));
  const mult = sec0?.mult ?? 1;
  const gained = baseRate * (sec - secluded) + baseRate * secluded * mult;
  state = gainQi(state, gained);
  if (sec0 && secluded > 0) {
    state = withCult(state, { seclusion: { ...sec0, bonusQi: sec0.bonusQi + baseRate * secluded * (mult - 1) } });
  }

  // Toxicity fades.
  const c = state.cultivation;
  if (c.toxicity > 0) {
    const life = collectLifeBonuses(state, to);
    const decay = (T.toxicityDecayPerHour * (sec / 3600)) * rates.cultivation.toxicityDecayMult * (1 + life.detox);
    state = withCult(state, { toxicity: Math.max(0, c.toxicity - decay) });
  }

  // Acupoint finished opening; with "Open in turn" on, the next ready one starts where it ended.
  for (let guard = 0; guard < ACUPOINT_COUNT; guard++) {
    const op = state.cultivation.opening;
    if (op && op.endsAt <= to) {
      state = finishAcupoint(state, op.id);
      if (!state.cultivation.openInTurn) break;
      const queued = startNextQueuedAcupoint(state, op.endsAt);
      if (!queued) break;
      state = queued;
      continue;
    }
    // Nothing opening (the Qi or stones ran short earlier): the queue picks up again once they're there.
    if (!op && state.cultivation.openInTurn) state = startNextQueuedAcupoint(state, to) ?? state;
    break;
  }

  // Seclusion over.
  const s = state.cultivation.seclusion;
  if (s && s.endsAt <= to) state = resolveSeclusion(state, s.endsAt, false);

  return settleLayers(state, to);
}

// -----------------------------------------------------------------------------
// Breakthrough helpers
// -----------------------------------------------------------------------------

/** Chance points from cultivation (foundation, Dao Heart, toxicity, core…) minus the realm's difficulty. */
export function cultivationBreakModifier(state: GameState, targetRealm: number): number {
  const rates = calculateEconomyRates(state);
  const drop = Math.max(0, targetRealm - T.chanceDropFrom) * T.chanceDropPerRealm;
  return rates.cultivation.breakBonus - drop;
}

/** After a successful major breakthrough (realmIndex already raised, qi = 0). */
export function afterBreakthroughSuccess(
  state: GameState,
  info: { targetRealm: number; clean: boolean; heart?: "win" | "shaken" | "fall" | null }
): GameState {
  const c = state.cultivation;
  let foundationEvents = c.foundationEvents + (info.clean ? 2 : 0);
  let daoHeart = c.daoHeart;
  const heartDemonsPassed = [...c.heartDemonsPassed];
  if (info.heart) {
    if (info.heart !== "fall" && !heartDemonsPassed.includes(info.targetRealm)) heartDemonsPassed.push(info.targetRealm);
    daoHeart += info.heart === "win" ? T.heartDemonDaoHeartWin : info.heart === "fall" ? T.heartDemonDaoHeartFall : 1;
  }
  let coreGrade = c.coreGrade;
  let note = "";
  if (info.targetRealm === 5 && coreGrade === 0) {
    const f = foundationScore(state);
    coreGrade = Math.max(1, Math.min(9, Math.round(f / T.coreGradeDiv) + (info.clean ? 1 : 0) + (info.heart === "win" ? 1 : 0)));
    note = ` Your Golden Core condenses at Grade ${coreGrade}/9.`;
  }
  foundationEvents = Math.max(-30, Math.min(30, foundationEvents));
  // The dantian reserve pours into the new realm.
  let next = withCult({ ...state, qi: 0 }, {
    reserve: 0,
    foundationEvents,
    daoHeart: Math.max(0, Math.min(100, daoHeart)),
    heartDemonsPassed,
    coreGrade,
    layerSeen: state.realmIndex * 10 + 1,
  });
  next = gainQi(next, c.reserve);
  next = settleLayers(next);
  if (note) next = { ...next, log: log(next.log, next.day, note.trim()) };
  return next;
}

/** Share of the realm's Qi a failed breakthrough costs (mirrors BREAKTHROUGH_TUNING.failLossPct). */
export const BREAKTHROUGH_FAIL_LOSS = 0.15;

/** A failed breakthrough costs a share of the realm's Qi, never below the start of the fail layer. */
export function afterBreakthroughFailure(state: GameState, heart?: "win" | "shaken" | "fall" | null): GameState {
  const c = state.cultivation;
  const daoHeart = heart === "fall" ? c.daoHeart + T.heartDemonDaoHeartFall : heart === "win" ? c.daoHeart + 1 : c.daoHeart;
  // A heart demon you overcame stays overcome, even if the tribulation knocked you down.
  const target = state.realmIndex + 1;
  const heartDemonsPassed = heart && heart !== "fall" && !c.heartDemonsPassed.includes(target) ? [...c.heartDemonsPassed, target] : c.heartDemonsPassed;
  return withCult(
    // A bounded loss: a share of the realm's Qi, never below the fail layer (it used to drop straight to it,
    // about 40% of the realm, days of idle Qi late on).
    { ...state, qi: Math.min(state.qi, Math.max(qiAtLayerStart(state.realmIndex, T.failLayer), state.qi - BREAKTHROUGH_FAIL_LOSS * realmQiTotal(state.realmIndex))) },
    { foundationEvents: Math.max(-30, c.foundationEvents - 1), daoHeart: Math.max(0, Math.min(100, daoHeart)), heartDemonsPassed }
  );
}

// -----------------------------------------------------------------------------
// Closed-door Seclusion
// -----------------------------------------------------------------------------

/** Hours of seclusion begun in the last day (chained sessions give less). */
export function recentSeclusionHours(state: GameState, now = Date.now()): number {
  return (state.cultivation?.recentSeclusions ?? []).filter((r) => r.at > now - 24 * 3600_000).reduce((a, r) => a + r.hours, 0);
}

/** Seclusion Qi multiplier for `hours` (the Dao Tree's Closed-Door Patience raises it). Sessions chained one
 *  after another give less: the bonus above ×1 shrinks with the hours already secluded in the last day (review:
 *  chaining 8-hour seclusions cut the story from about 91 days to 30). */
export function seclusionMult(hours: number, state?: GameState, now = Date.now()): number {
  const base = (T.seclusionMultBase + T.seclusionMultPerHour * (hours - 1)) * (1 + (state ? daoTreeCultivation(state).seclusionBonus : 0));
  const fatigue = state ? 1 / (1 + recentSeclusionHours(state, now) / T.seclusionFatigueHours) : 1;
  return 1 + (base - 1) * fatigue;
}

export function seclusionRisk(state: GameState, hours: number, guardId: string | undefined, wards: string[]) {
  const medLvl = levelForXp(state.skillXp?.meditation ?? 0);
  const grade = foundationGrade(foundationScore(state)).index;
  const guard = guardId ? state.companions.find((c) => c.id === guardId) : undefined;
  const parts = {
    base: T.riskBase + T.riskPerHour * hours,
    daoHeart: -effectiveDaoHeart(state) * T.riskPerDaoHeart,
    meditation: -medLvl * T.riskPerMeditationLevel,
    foundation: -grade * T.riskPerFoundationGrade,
    roots: -(calcRootDeviation(state)),
    channels: -channelDeviation(state),
    wards: -T.wardItems.filter((w) => wards.includes(w.key)).reduce((s, w) => s + w.risk, 0),
    guard: guard ? -(T.guardRisk + guard.affection * T.guardRiskPerAffection) : 0,
    daoTree: -daoTreeCultivation(state).deviationReduce,
  };
  const total = Math.max(T.riskMin, Object.values(parts).reduce((s, v) => s + v, 0));
  return { total, parts };
}

function calcRootDeviation(state: GameState): number {
  const roots = state.cultivation?.roots ?? [];
  const strength = roots.length <= 1 ? 1.25 : roots.length === 2 ? 0.85 : 0.65;
  return roots.filter((r) => r.element === "earth").reduce((s, r) => s + 0.01 * r.purity * strength, 0);
}

function channelDeviation(state: GameState): number {
  const set = new Set(state.cultivation?.acupoints ?? []);
  return CHANNELS.filter((c) => c.bonus.deviationRisk && [0, 1, 2].every((i) => set.has(acupointId(c.id, i)))).reduce(
    (s, c) => s + (c.bonus.deviationRisk ?? 0),
    0
  );
}

/** Companions who can stand guard (recruited, at the sect, not overseeing a gathering spot). */
export function guardCandidates(state: GameState) {
  const overseers = new Set(Object.values(state.lifeSkills?.overseers ?? {}).map((o) => o?.companionId));
  return state.companions.filter((c) => c.recruited && !c.staysInDomain && !overseers.has(c.id));
}

export type SeclusionBlock = "already" | "realm" | "combat" | "travel" | null;

export function seclusionBlock(state: GameState, now = Date.now()): SeclusionBlock {
  if (inSeclusion(state, now)) return "already";
  if (state.realmIndex < T.seclusionMinRealm) return "realm";
  if (state.activeCombat && state.activeCombat.outcome === "ongoing") return "combat";
  if (state.activeTravel) return "travel";
  return null;
}

export function startSeclusion(
  state: GameState,
  hours: number,
  guardId: string | undefined,
  wards: string[],
  now = Date.now()
): GameState | null {
  if (seclusionBlock(state, now)) return null;
  const h = Math.max(T.seclusionMinHours, Math.min(T.seclusionMaxHours, Math.round(hours)));
  if (guardId && !guardCandidates(state).some((c) => c.id === guardId)) return null;
  const usable = wards.filter((k) => (state.scrolls[k as ScrollKey] ?? 0) > 0);
  const risk = seclusionRisk(state, h, guardId, usable).total;
  let next = state;
  usable.forEach((k) => {
    next = removeItems(next, "scroll", k, 1);
  });
  const guard = guardId ? state.companions.find((c) => c.id === guardId) : undefined;
  next = withCult(next, {
    seclusion: {
      startedAt: now,
      endsAt: now + h * 3600_000,
      hours: h,
      mult: seclusionMult(h, state, now),
      risk,
      guardId,
      wards: usable,
      bonusQi: 0,
      realmAtStart: state.realmIndex,
      layerAtStart: layerOf(state.realmIndex, state.qi),
    },
    lastSeclusion: null,
    recentSeclusions: [...(state.cultivation.recentSeclusions ?? []).filter((r) => r.at > now - 24 * 3600_000), { at: now, hours: h }],
  });
  return {
    ...next,
    log: log(
      next.log,
      next.day,
      `Entered Closed-door Seclusion for ${h}h${guard ? ` with ${guard.name} standing guard` : ""} (×${seclusionMult(h, state, now).toFixed(1)} Qi).`
    ),
  };
}

/** Ends a seclusion (on time or early) and rolls for a Qi deviation. */
export function resolveSeclusion(state: GameState, at: number, early: boolean): GameState {
  const s = state.cultivation.seclusion;
  if (!s) return state;
  const spentMs = Math.max(0, Math.min(s.endsAt, at) - s.startedAt);
  const spentHours = spentMs / 3600_000;
  const frac = Math.min(1, spentMs / Math.max(1, s.endsAt - s.startedAt));
  const deviated = Math.random() < s.risk * (early ? frac : 1);
  let next = state;
  let qiLost = 0;
  let injuryMs = 0;
  if (deviated) {
    qiLost = Math.round(s.bonusQi * T.deviationQiLoss);
    const fromReserve = Math.min(next.cultivation.reserve, qiLost);
    const fromQi = Math.min(next.qi, qiLost - fromReserve);
    const life = collectLifeBonuses(next, at);
    injuryMs = Math.round(injuryDurationMs(next.realmIndex) * T.deviationInjuryMult * (1 - life.injuryReduce));
    next = withCult(
      { ...next, qi: next.qi - fromQi, injuryUntil: Math.max(next.injuryUntil ?? 0, at + injuryMs) },
      {
        reserve: next.cultivation.reserve - fromReserve,
        daoHeart: Math.max(0, next.cultivation.daoHeart - T.deviationDaoHeart),
        foundationEvents: Math.max(-30, next.cultivation.foundationEvents - 1),
      }
    );
  } else if (!early) {
    next = withCult(next, { daoHeart: Math.min(100, next.cultivation.daoHeart + T.seclusionDaoHeart) });
  }
  const guard = s.guardId ? state.companions.find((c) => c.id === s.guardId) : undefined;
  const layersGained =
    next.realmIndex === s.realmAtStart
      ? layerOf(next.realmIndex, next.qi) - s.layerAtStart
      : layerOf(next.realmIndex, next.qi) + (9 - s.layerAtStart);
  const result: SeclusionResult = {
    hours: s.hours,
    spentHours: Math.round(spentHours * 10) / 10,
    qiGained: Math.round(s.bonusQi * frac + 0),
    layersGained: Math.max(0, layersGained),
    deviated,
    injuryMs,
    qiLost,
    early,
    endedAt: at,
    guardName: guard?.name,
  };
  next = withCult(next, { seclusion: null, lastSeclusion: result });
  if (guard && !deviated) {
    next = { ...next, companions: next.companions.map((c) => (c.id === guard.id ? { ...c, affection: Math.min(100, c.affection + 1) } : c)) };
  }
  return {
    ...next,
    log: log(
      next.log,
      next.day,
      deviated
        ? `Qi deviation! Seclusion broke after ${result.spentHours}h: lost ${qiLost.toLocaleString()} Qi and was injured.`
        : `${early ? "Left" : "Emerged from"} seclusion after ${result.spentHours}h${result.layersGained > 0 ? ` (+${result.layersGained} layer${result.layersGained === 1 ? "" : "s"})` : ""}.`
    ),
  };
}

// -----------------------------------------------------------------------------
// Meridians & acupoints
// -----------------------------------------------------------------------------

export type AcupointStatus = "open" | "opening" | "available" | "locked";

export function acupointStatus(state: GameState, id: string): AcupointStatus {
  const c = state.cultivation;
  if (c.acupoints.includes(id)) return "open";
  if (c.opening?.id === id) return "opening";
  const p = parseAcupoint(id);
  if (!p || p.channel.reqRealm > state.realmIndex) return "locked";
  if (p.index > 0 && !c.acupoints.includes(acupointId(p.channel.id, p.index - 1))) return "locked";
  return "available";
}

export function acupointCostFor(state: GameState, id: string) {
  const lp = layerProgress(state.realmIndex, state.qi);
  const cost = acupointCost(state.cultivation.acupoints.length, lp.size);
  const p = parseAcupoint(id);
  const item = p && p.index === 2 ? p.channel.deepItem : undefined;
  return { ...cost, item, qiAvailable: Math.floor(lp.into + (lp.peakFull ? state.cultivation.reserve : 0)) };
}

export function canOpenAcupoint(state: GameState, id: string): { ok: boolean; reason?: string } {
  if (state.cultivation.opening) return { ok: false, reason: "Already opening an acupoint" };
  const st = acupointStatus(state, id);
  if (st !== "available") return { ok: false, reason: st === "open" ? "Already open" : "Locked" };
  const cost = acupointCostFor(state, id);
  if (state.stones < cost.stones) return { ok: false, reason: "Not enough Spirit Stones" };
  if (cost.qiAvailable < cost.qi) return { ok: false, reason: "Not enough Qi in this layer" };
  if (cost.item && ownedCount(state, cost.item.kind === "dish" ? "dish" : cost.item.kind, cost.item.key) < cost.item.qty)
    return { ok: false, reason: "Missing material" };
  return { ok: true };
}

/** Qi you can spend without dropping a layer: Qi inside the current layer (+ the reserve at the peak). */
export function spendableLayerQi(state: GameState): number {
  const lp = layerProgress(state.realmIndex, state.qi);
  return Math.floor(lp.into + (lp.peakFull ? state.cultivation.reserve : 0));
}

/** Qi the next page of the Unwritten costs, or null when no page can be written (not at the top, or all done). */
export function inscriptionCost(state: GameState): number | null {
  const n = state.cultivation.inscriptions ?? 0;
  if (state.realmIndex < T.realmQi.length - 1 || n >= INSCRIPTION_TUNING.max) return null;
  return Math.round(realmQiTotal(state.realmIndex) * INSCRIPTION_TUNING.costOfRealm * (1 + n * INSCRIPTION_TUNING.costGrowth));
}

/** Writes a page of the Unwritten at the peak of the last realm (null if it can't be paid yet). */
export function writeInscription(state: GameState): GameState | null {
  const cost = inscriptionCost(state);
  if (cost === null || !layerProgress(state.realmIndex, state.qi).peakFull) return null;
  const paid = spendLayerQi(state, cost);
  if (!paid) return null;
  const n = (state.cultivation.inscriptions ?? 0) + 1;
  const next = withCult(paid, { inscriptions: n });
  return { ...next, log: log(next.log, next.day, INSCRIPTION_LINES[n - 1] ?? "Another page of the Unwritten.") };
}

/** Spends Qi from the current layer (reserve first at the peak). Returns null if not enough. */
export function spendLayerQi(state: GameState, amount: number): GameState | null {
  if (spendableLayerQi(state) < amount) return null;
  const lp = layerProgress(state.realmIndex, state.qi);
  let next = state;
  let left = amount;
  if (lp.peakFull) {
    const fromReserve = Math.min(left, state.cultivation.reserve);
    next = withCult(next, { reserve: state.cultivation.reserve - fromReserve });
    left -= fromReserve;
  }
  return { ...next, qi: Math.max(lp.start, next.qi - left) };
}

export function startOpenAcupoint(state: GameState, id: string, now = Date.now()): GameState | null {
  if (!canOpenAcupoint(state, id).ok) return null;
  const cost = acupointCostFor(state, id);
  let next: GameState = { ...state, stones: state.stones - cost.stones };
  // Qi comes out of the current layer (never below its start); at the peak, from the reserve first.
  const lp = layerProgress(state.realmIndex, state.qi);
  let qiCost = cost.qi;
  if (lp.peakFull) {
    const fromReserve = Math.min(qiCost, state.cultivation.reserve);
    next = withCult(next, { reserve: state.cultivation.reserve - fromReserve });
    qiCost -= fromReserve;
  }
  next = { ...next, qi: Math.max(lp.start, next.qi - qiCost) };
  if (cost.item) next = removeItems(next, cost.item.kind === "dish" ? "dish" : cost.item.kind, cost.item.key, cost.item.qty);
  const p = parseAcupoint(id)!;
  next = withCult(next, { opening: { id, startedAt: now, endsAt: now + cost.seconds * 1000 } });
  return { ...next, log: log(next.log, next.day, `Began opening the ${p.channel.acupoints[p.index]} acupoint (${p.channel.name}).`) };
}

/** The first acupoint that can be opened now, in chart order (a channel through before the next, for its bonus). */
export function nextQueuedAcupoint(state: GameState): string | null {
  // At a full peak the queue pays from the dantian reserve only, so a breakthrough that is ready stays ready.
  const peak = layerProgress(state.realmIndex, state.qi).peakFull;
  for (const ch of CHANNELS) {
    for (let i = 0; i < 3; i++) {
      const id = acupointId(ch.id, i);
      if (canOpenAcupoint(state, id).ok && (!peak || state.cultivation.reserve >= acupointCostFor(state, id).qi)) return id;
    }
  }
  return null;
}

/** "Open in turn": starts the next ready acupoint, paying for it as a tap on Open does (null if none can open). */
export function startNextQueuedAcupoint(state: GameState, now = Date.now()): GameState | null {
  const id = nextQueuedAcupoint(state);
  return id ? startOpenAcupoint(state, id, now) : null;
}

/** Turns "Open in turn" on or off; turning it on starts the next ready acupoint at once if none is opening. */
export function setOpenInTurn(state: GameState, on: boolean, now = Date.now()): GameState {
  const next = withCult(state, { openInTurn: on || undefined });
  return on && !next.cultivation.opening ? startNextQueuedAcupoint(next, now) ?? next : next;
}

function finishAcupoint(state: GameState, id: string): GameState {
  const p = parseAcupoint(id);
  const acupoints = state.cultivation.acupoints.includes(id) ? state.cultivation.acupoints : [...state.cultivation.acupoints, id];
  let next = withCult(state, { acupoints, opening: null });
  if (p) {
    const done = [0, 1, 2].every((i) => acupoints.includes(acupointId(p.channel.id, i)));
    next = {
      ...next,
      log: log(next.log, next.day, done ? `${p.channel.name} fully opened! ${p.channel.bonusText}.` : `Opened the ${p.channel.acupoints[p.index]} acupoint.`),
    };
  }
  return next;
}

/** Free acupoints from the Meridian Pill, World-Tree Covenant and Body Tempering milestones. */
export function grantFreeAcupoints(state: GameState, n: number, source: string): GameState {
  return openFreeAcupoints(state, n, source);
}

export { ACUPOINT_COUNT };

// -----------------------------------------------------------------------------
// Spirit stones, pills & toxicity
// -----------------------------------------------------------------------------

export function absorbInfo(state: GameState, now = Date.now()) {
  const c = state.cultivation;
  const count = c.absorbDay === dayKey(now) ? c.absorbCount : 0;
  const cost = Math.round(T.absorbBaseCost * Math.pow(T.absorbRealmGrowth, state.realmIndex) * Math.pow(T.absorbDailyGrowth, count));
  const rates = calculateEconomyRates(state);
  const idle = rates.qiPerSec / Math.max(1, rates.cultivation.seclusionMult);
  const qi = Math.ceil(idle * T.absorbMinutes * 60);
  // What can still be held: the realm's room, then the dantian reserve's. At the peak with a full reserve the
  // stones bought nothing while the log still read "+4,733 Qi" (second quality check, Dec 2026).
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const room = Math.max(0, realm.maxQi - state.qi) + Math.max(0, rates.cultivation.reserveCap - c.reserve);
  return { cost, qi, kept: Math.min(qi, Math.floor(room)), count };
}

export function absorbStones(state: GameState, now = Date.now()): GameState | null {
  const info = absorbInfo(state, now);
  if (state.stones < info.cost || info.kept <= 0 || inSeclusion(state, now)) return null;
  let next: GameState = { ...state, stones: state.stones - info.cost };
  next = gainQi(next, info.qi);
  next = withCult(next, { absorbDay: dayKey(now), absorbCount: info.count + 1 });
  return settleLayers({ ...next, log: log(next.log, next.day, `Absorbed ${info.cost} Spirit Stones (+${info.kept.toLocaleString()} Qi).`) }, now);
}

/** Toxicity a pill adds (after mastery perks). */
export function pillToxicity(state: GameState, key: string): number {
  const base = T.pillToxicity[key] ?? 6;
  return base * calculateEconomyRates(state).cultivation.pillToxicityMult;
}

/** Pill strength right now: toxicity weakens it, a Fire root strengthens it. */
export function pillStrength(state: GameState): number {
  const rates = calculateEconomyRates(state);
  return pillEffectiveness(state.cultivation?.toxicity ?? 0) * (1 + rates.cultivation.pillPotency);
}

/** Call after a pill is eaten: adds its toxicity. */
export function addPillToxicity(state: GameState, key: string): GameState {
  const add = pillToxicity(state, key);
  if (add <= 0) return state;
  return withCult(state, { toxicity: Math.min(T.toxicityMax, state.cultivation.toxicity + add) });
}

export function changeToxicity(state: GameState, delta: number): GameState {
  return withCult(state, { toxicity: Math.max(0, Math.min(T.toxicityMax, state.cultivation.toxicity + delta)) });
}

// -----------------------------------------------------------------------------
// Spirit roots
// -----------------------------------------------------------------------------

export function chooseRoots(state: GameState, roots: SpiritRoot[]): GameState {
  if (!state.cultivation.rootChoicePending || roots.length === 0) return state;
  const text = roots.map((r) => `${PURITY_NAMES[r.purity]} ${ELEMENTS[r.element].name}`).join(", ");
  return {
    ...withCult(state, { roots, rootChoicePending: false }),
    log: log(state.log, state.day, `Spirit roots awakened: ${text}.`),
  };
}

export function canPurifyRoot(state: GameState, index: number): boolean {
  const root = state.cultivation.roots[index];
  const cost = root ? purifyCost(root) : null;
  if (!cost || state.stones < cost.stones) return false;
  return Object.entries(cost.items).every(([k, q]) => (state.resources[k as ResourceKey] ?? 0) >= q);
}

export function purifyRoot(state: GameState, index: number): GameState | null {
  if (!canPurifyRoot(state, index)) return null;
  const root = state.cultivation.roots[index];
  const cost = purifyCost(root)!;
  const resources = { ...state.resources };
  Object.entries(cost.items).forEach(([k, q]) => {
    resources[k as ResourceKey] = (resources[k as ResourceKey] ?? 0) - q;
  });
  const purity = Math.min(MAX_PURITY, root.purity + 1);
  const roots = state.cultivation.roots.map((r, i) => (i === index ? { ...r, purity } : r));
  const next = withCult({ ...state, stones: state.stones - cost.stones, resources }, { roots });
  return { ...next, log: log(next.log, next.day, `Purified your ${ELEMENTS[root.element].name} root to ${PURITY_NAMES[purity]}.`) };
}

// -----------------------------------------------------------------------------
// Meditation spots (attunement)
// -----------------------------------------------------------------------------

export function attuneSpot(state: GameState, spotId: string): GameState | null {
  const spot = MEDITATION_SPOTS.find((s) => s.id === spotId);
  if (!spot?.attune || state.cultivation.attunedSpots.includes(spotId)) return null;
  const lock = spotLock(state, spot);
  if (!lock.ok && !lock.needsAttune) return null;
  if (!spot.attune.every((a) => (state.resources[a.key as ResourceKey] ?? 0) >= a.qty)) return null;
  const resources = { ...state.resources };
  spot.attune.forEach((a) => {
    resources[a.key as ResourceKey] = (resources[a.key as ResourceKey] ?? 0) - a.qty;
  });
  const next = withCult({ ...state, resources }, { attunedSpots: [...state.cultivation.attunedSpots, spotId] });
  return { ...next, log: log(next.log, next.day, `The ${spot.name} accepted your offering.`) };
}

// -----------------------------------------------------------------------------
// Live meditation, comprehension, dual cultivation
// -----------------------------------------------------------------------------

export function recordPerfectMeditation(state: GameState): GameState {
  return withCult(state, { perfectMeditations: state.cultivation.perfectMeditations + 1 });
}

export function comprehendReady(state: GameState, now = Date.now()): boolean {
  return (state.cultivation?.comprehendReadyAt ?? 0) <= now;
}

export function applyComprehension(state: GameState, success: boolean, quality: number, now = Date.now()) {
  const gain = success ? Math.round((1 + quality * T.comprehendGain) * 10) / 10 : 0.3;
  const insight = success && Math.random() < T.comprehendInsightChance * quality ? 1 : 0;
  const c = state.cultivation;
  const next = withCult(
    { ...state, insightPoints: state.insightPoints + insight },
    {
      comprehension: Math.min(100, c.comprehension + gain),
      daoHeart: success && quality > 0.85 ? Math.min(100, c.daoHeart + 0.5) : c.daoHeart,
      comprehendReadyAt: now + T.comprehendCooldownMin * 60_000,
    }
  );
  return {
    state: { ...next, log: log(next.log, next.day, `Pondered the Dao: +${gain} Comprehension${insight ? ", +1 Dao Insight" : ""}.`) },
    gain,
    insight,
  };
}

export function dualCandidates(state: GameState) {
  return state.companions.filter((c) => c.recruited && c.gender === "female" && (T.dualStages as string[]).includes(c.romanceStage));
}

const formatQiShort = (n: number) => (n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : `${n}`);

export function dualCultivate(state: GameState, companionId: string, now = Date.now()): GameState | null {
  const comp = dualCandidates(state).find((c) => c.id === companionId);
  if (!comp || inSeclusion(state, now)) return null;
  if ((state.cultivation.dualCooldowns[companionId] ?? 0) > now) return null;
  // A payoff that suits an idle game (review: 45 minutes of +25% Qi, lost if the app closed): an hour and a half
  // of idle Qi at once, and a steadier Dao Heart, besides the harmony that follows.
  const idle = calculateEconomyRates(state).qiPerSec;
  const instant = Math.round(idle * 60 * T.dualInstantMinutes);
  let next = withCult(
    {
      ...state,
      companions: state.companions.map((c) => (c.id === companionId ? { ...c, affection: Math.min(100, c.affection + T.dualAffection) } : c)),
    },
    {
      dualUntil: now + T.dualMinutes * 60_000,
      dualMult: T.dualQiMult,
      dualCooldowns: { ...state.cultivation.dualCooldowns, [companionId]: now + T.dualCooldownHours * 3600_000 },
      daoHeart: Math.min(100, state.cultivation.daoHeart + 1),
    }
  );
  next = gainQi(next, instant);
  return {
    ...next,
    log: log(
      next.log,
      next.day,
      `Cultivated in harmony with ${comp.name}: +${formatQiShort(instant)} Qi at once, +1 Dao Heart, and +${Math.round(T.dualQiMult * 100)}% idle Qi for ${T.dualMinutes} minutes.`
    ),
  };
}

// Re-exported for screens.
export { layerProgress, layerOf, layerLabel };
export type { CropKey, PillKey };

