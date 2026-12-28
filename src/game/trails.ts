// Treasure trails (owner, Dec 2026: the RuneScape hybrid, its clue scrolls in xianxia dress). While you hunt, gather
// or craft, a sealed slip now and then turns up: Bamboo in the first regions (and early crafts), Jade in the middle,
// Gold-Sealed at the end of the world. You hold one of each at most. Read it with a companion and it gives riddles
// one at a time: a hunting ground to hunt in, a region to gather in, a skill to prove, something to bring. Hunting or
// gathering at the right place for a little while (offline too) or reaching the level finds the next riddle by
// itself; things to bring are handed over. At the end the two of you open a casket: stones, materials and, often, one
// of the old wanderer's treasures (a Collection Log shelf). Words: data/trails/*. Screen: components/trails/.
// A slip found at a craft (gathering or crafting) carries it: one riddle asks for that craft, and a companion who
// knows the craft (their favoured one, its overseer or keeper, or beside you at it) finds the riddles faster and
// fills the casket richer (owner, Dec 2026: choosing who reads it with you should matter).

import { withBond } from "./bond";
import type { GameState, IdleSkillId, ResourceKey } from "../types/game";
import type { TrailTier } from "../data/trails/types";
import { TRAIL_RIDDLES, TRAIL_TREASURES } from "../data/trails/riddles";
import { TRAIL_LINES } from "../data/trails";
import { ZONES } from "../data/martial/zones";
import { MARTIAL_TUNING } from "../data/martial/tuning";
import { GATHERING_NODES, RESOURCES } from "../data/craftingData";
import { regionIndexOf } from "../data/regions";
import { SKILL_DEFS } from "../data/skills/skillDefs";
import { levelForXp } from "../data/skills/xp";
import { recordFinds } from "./collectionLog";
import { companionsFavouring, mateMap, getWork } from "./workTogether";

export type { TrailTier } from "../data/trails/types";

export const TRAIL_TIERS: TrailTier[] = ["bamboo", "jade", "gold"];

export interface TrailTierDef {
  name: string;
  /** Hunting grounds and regions whose slips are of this tier (zone indices, inclusive). */
  zones: [number, number];
  steps: number;
  /** Level a skill riddle asks. */
  skillLevel: number;
  /** How many of a thing to bring. */
  bring: number;
  /** Chance the casket holds a treasure. */
  treasureChance: number;
  glyph: string;
}

export const TRAIL_TIER: Record<TrailTier, TrailTierDef> = {
  bamboo: { name: "Bamboo Slip", zones: [0, 4], steps: 3, skillLevel: 15, bring: 5, treasureChance: 0.4, glyph: "竹" },
  jade: { name: "Jade Slip", zones: [5, 9], steps: 4, skillLevel: 40, bring: 8, treasureChance: 0.5, glyph: "玉" },
  gold: { name: "Gold-Sealed Slip", zones: [10, 13], steps: 5, skillLevel: 70, bring: 12, treasureChance: 0.6, glyph: "金" },
};

export const TRAIL_TUNING = {
  /** A slip about once an hour of hunting, gathering or crafting. */
  perKill: 1 / 600,
  perHourWorked: 1,
  /** Time at the right place before the next riddle turns up. */
  searchMs: 90_000,
  /** Bond with the companion who read it with you, at the casket. */
  bond: 4,
  /** With a companion who knows the slip's craft: time to find a riddle, materials, added treasure chance. */
  knowSearch: 0.5,
  knowItems: 1.5,
  knowTreasure: 0.2,
};

export type TrailStep =
  | { kind: "hunt"; zone: string }
  | { kind: "gather"; zone: string }
  | { kind: "skill"; skill: IdleSkillId; n: number }
  | { kind: "item"; key: ResourceKey; n: number };

export interface ActiveTrail {
  tier: TrailTier;
  companionId?: string;
  /** The craft the slip was found at. */
  craft?: IdleSkillId;
  /** The companion knows that craft (fixed when the seal is broken). */
  knows?: boolean;
  steps: TrailStep[];
  /** The riddle you are on. */
  at: number;
  /** Time spent at the right place for this riddle. */
  searchMs?: number;
  startedAt: number;
}

export interface TrailCasket {
  tier: TrailTier;
  companionId?: string;
  craft?: IdleSkillId;
  /** Richer for a companion who knew the craft. */
  knew?: boolean;
  stones: number;
  items: Partial<Record<ResourceKey, number>>;
  treasure?: string;
  /** The treasure was already in your cabinet. */
  again?: boolean;
  /** Where the last riddle led (the casket scene's backdrop). */
  zone?: string;
  at: number;
  /** Its scene has been seen. */
  shown?: boolean;
}

export interface TrailState {
  /** Sealed slips held (one of each tier at most). */
  slips?: Partial<Record<TrailTier, number>>;
  /** The craft each held slip was found at (none for a hunting ground's). */
  crafts?: Partial<Record<TrailTier, IdleSkillId>>;
  active?: ActiveTrail;
  /** Trails finished, per tier. */
  done?: Partial<Record<TrailTier, number>>;
  /** The newest slip found, until its card has been seen. */
  found?: { tier: TrailTier; at: number; seen?: boolean };
  /** The last casket opened (shown by the casket scene). */
  casket?: TrailCasket;
}

export const getTrails = (state: GameState): TrailState => state.trails ?? {};

const skillLevel = (state: GameState, skill: IdleSkillId) => levelForXp(state.skillXp?.[skill] ?? 0);

export const tierForZone = (zi: number): TrailTier => (zi >= TRAIL_TIER.gold.zones[0] ? "gold" : zi >= TRAIL_TIER.jade.zones[0] ? "jade" : "bamboo");
export const tierForLevel = (level: number): TrailTier => (level >= 67 ? "gold" : level >= 34 ? "jade" : "bamboo");

/** Whether a slip of this tier could be picked up now (one of each at most, the one being followed included). */
export function canHoldSlip(state: GameState, tier: TrailTier): boolean {
  const t = getTrails(state);
  return !(t.slips?.[tier] ?? 0) && t.active?.tier !== tier;
}

/** Rolls for a slip over `chances` tries of probability `p` each; adds it if one turns up. */
export function rollSlip(state: GameState, tier: TrailTier, p: number, chances = 1, now = Date.now(), craft?: IdleSkillId): GameState {
  if (!(p > 0) || chances <= 0 || !canHoldSlip(state, tier)) return state;
  const any = 1 - Math.pow(1 - Math.min(1, p), chances);
  if (Math.random() >= any) return state;
  const t = getTrails(state);
  return {
    ...state,
    trails: { ...t, slips: { ...t.slips, [tier]: 1 }, crafts: { ...t.crafts, [tier]: craft }, found: { tier, at: now } },
    log: [`Day ${state.day}: You found a sealed ${TRAIL_TIER[tier].name}.`, ...(state.log ?? [])].slice(0, 30),
  };
}

/** Kills on a hunting ground (stepHunt). */
export const rollSlipForKills = (state: GameState, zi: number, kills: number, now?: number) =>
  rollSlip(state, tierForZone(zi), TRAIL_TUNING.perKill, kills, now);

/** Your gathering actions in a region (stepLifeSkills). */
export const rollSlipForGathering = (state: GameState, zi: number, actions: number, actionMs: number, now?: number, skill?: IdleSkillId) =>
  rollSlip(state, tierForZone(zi), (actionMs / 3_600_000) * TRAIL_TUNING.perHourWorked, actions, now, skill);

/** Crafted units (completeFinishedJobs), by the craft's level. */
export const rollSlipForCrafting = (state: GameState, skill: IdleSkillId, units: number, unitMs: number, now?: number) =>
  rollSlip(state, tierForLevel(skillLevel(state, skill)), (unitMs / 3_600_000) * TRAIL_TUNING.perHourWorked, units, now, skill);

/** Whether a companion knows a craft: their favoured one, its overseer or keeper, or beside you at it. */
export function knowsCraft(state: GameState, companionId: string | undefined, craft: IdleSkillId | undefined): boolean {
  if (!companionId || !craft) return false;
  if (companionsFavouring(craft).includes(companionId)) return true;
  const ls = state.lifeSkills;
  if ((ls?.overseers as Partial<Record<string, { companionId?: string }>> | undefined)?.[craft]?.companionId === companionId) return true;
  if (mateMap(getWork(state))[craft] === companionId) return true;
  const st = state.stewards ?? {};
  return (craft === "farming" && st.garden === companionId) || (craft === "mining" && st.mining === companionId);
}

// ------------------------------------------------------------------------------------------- the riddles

const SKILLS_ASKED: IdleSkillId[] = Object.keys(TRAIL_RIDDLES.skill) as IdleSkillId[];
const ITEMS_BY_ZONE: string[][] = ZONES.map((_, zi) => {
  const keys = new Set(GATHERING_NODES.filter((n) => regionIndexOf(n) === zi).map((n) => n.primaryDrop.key as string));
  return Object.keys(TRAIL_RIDDLES.item).filter((k) => keys.has(k));
});

/** Riddle materials a gathering craft brings in, by region. */
const craftItems = (zi: number, craft: IdleSkillId) => {
  const keys = new Set(GATHERING_NODES.filter((n) => regionIndexOf(n) === zi && n.skill === craft).map((n) => n.primaryDrop.key as string));
  return (ITEMS_BY_ZONE[zi] ?? []).filter((k) => keys.has(k));
};

const pick = <T>(xs: T[]): T | undefined => xs[Math.floor(Math.random() * xs.length)];

/** Levels above your own a skill riddle asks, by tier (it once asked Forging Lv.15 of a smith at 6: a trail stuck for days). */
export const TRAIL_SKILL_GAIN: Record<TrailTier, number> = { bamboo: 2, jade: 3, gold: 4 };

/** The level a skill riddle asks: a few above yours, never past the tier's mark (already there: met at once). */
export function skillAskFor(state: GameState, tier: TrailTier, skill: IdleSkillId): number {
  const cap = TRAIL_TIER[tier].skillLevel;
  const cur = skillLevel(state, skill);
  return cur >= cap ? cap : Math.min(cap, cur + TRAIL_SKILL_GAIN[tier]);
}

/** A skill for a riddle: one you train and have not yet taken past the tier's mark, else one you train, else any. */
function skillToAsk(state: GameState, tier: TrailTier): IdleSkillId {
  const trained = SKILLS_ASKED.filter((k) => skillLevel(state, k) >= 3);
  const growing = trained.filter((k) => skillLevel(state, k) < TRAIL_TIER[tier].skillLevel);
  return pick(growing) ?? pick(trained) ?? pick(SKILLS_ASKED) ?? "mining";
}

/** The hunting grounds and gathering regions open to you, within (or else nearest below) a tier. */
function placesFor(state: GameState, tier: TrailTier, canHunt: (zi: number) => boolean): { hunt: number[]; gather: number[] } {
  const [lo, hi] = TRAIL_TIER[tier].zones;
  const gatherOpen = (zi: number) =>
    GATHERING_NODES.some((n) => regionIndexOf(n) === zi && (n.reqRealm ?? 0) <= state.realmIndex && skillLevel(state, n.skill as IdleSkillId) >= n.reqLevel);
  const within = (f: (zi: number) => boolean) => {
    const inTier = ZONES.map((_, i) => i).filter((i) => i >= lo && i <= hi && f(i));
    if (inTier.length) return inTier;
    const below = ZONES.map((_, i) => i).filter((i) => i < lo && f(i));
    return below.slice(-2);
  };
  return { hunt: within(canHunt), gather: within(gatherOpen) };
}

/** A fresh trail of riddles for a tier: no two of a kind in a row. */
export function makeSteps(state: GameState, tier: TrailTier, canHunt: (zi: number) => boolean, craft?: IdleSkillId): TrailStep[] {
  const def = TRAIL_TIER[tier];
  const places = placesFor(state, tier, canHunt);
  const steps: TrailStep[] = [];
  let last = "";
  for (let i = 0; i < def.steps; i += 1) {
    const kinds = (["hunt", "gather", "skill", "item"] as const).filter((k) => {
      if (k === last) return false;
      if (k === "hunt") return places.hunt.length > 0;
      if (k === "gather") return places.gather.length > 0;
      if (k === "item") return places.gather.some((zi) => ITEMS_BY_ZONE[zi]?.length);
      return true;
    });
    const kind = pick(kinds) ?? "skill";
    last = kind;
    if (kind === "hunt") steps.push({ kind, zone: ZONES[pick(places.hunt)!].id });
    else if (kind === "gather") steps.push({ kind, zone: ZONES[pick(places.gather)!].id });
    else if (kind === "item") {
      const zi = pick(places.gather.filter((z) => ITEMS_BY_ZONE[z]?.length))!;
      steps.push({ kind, key: pick(ITEMS_BY_ZONE[zi])! as ResourceKey, n: def.bring });
    } else {
      const skill = skillToAsk(state, tier);
      steps.push({ kind: "skill", skill, n: skillAskFor(state, tier, skill) });
    }
  }
  // A slip found at a craft asks for it once: something it brings in, or else the craft itself.
  if (craft) {
    const zones = places.gather.filter((zi) => craftItems(zi, craft).length);
    const ask: TrailStep | undefined = zones.length
      ? { kind: "item", key: pick(craftItems(pick(zones)!, craft))! as ResourceKey, n: def.bring }
      : SKILLS_ASKED.includes(craft)
        ? { kind: "skill", skill: craft, n: skillAskFor(state, tier, craft) }
        : undefined;
    if (ask) {
      // Not beside a riddle of its own kind, if there is room.
      const free = steps.map((_, i) => i).filter((i) => steps[i - 1]?.kind !== ask.kind && steps[i + 1]?.kind !== ask.kind);
      steps[pick(free.length ? free : [steps.length - 1])!] = ask;
    }
  }
  return steps;
}

const fillN = (s: string, n: number) => s.replace("{n}", String(n));

/** The riddle's words. */
export function stepRiddle(step: TrailStep): string {
  if (step.kind === "hunt") return TRAIL_RIDDLES.hunt[step.zone] ?? "";
  if (step.kind === "gather") return TRAIL_RIDDLES.gather[step.zone] ?? "";
  if (step.kind === "skill") return fillN(TRAIL_RIDDLES.skill[step.skill] ?? "", step.n);
  return fillN(TRAIL_RIDDLES.item[step.key] ?? "", step.n);
}

const zoneName = (id: string) => ZONES.find((z) => z.id === id)?.name ?? id;
/** A region's name inside a sentence (“the Misty Thickets”). */
const inSentence = (name: string) => name.replace(/^The /, "the ");

/** The riddle's answer, compact (“Hunt in the Misty Thickets”, “Mining Lv.40”, “5 Frost Lotus”). */
export function stepAnswer(step: TrailStep): string {
  if (step.kind === "hunt") return `Hunt in ${inSentence(zoneName(step.zone))}`;
  if (step.kind === "gather") return `Gather in ${inSentence(zoneName(step.zone))}`;
  if (step.kind === "skill") return `${SKILL_DEFS[step.skill].name} Lv.${step.n}`;
  return `${step.n} ${RESOURCES[step.key]?.name ?? step.key}`;
}

/** What the companion reading it with you says to nudge you towards it. */
export function stepHint(companionId: string | undefined, step: TrailStep, index: number): string | undefined {
  const lines = companionId ? TRAIL_LINES[companionId] : undefined;
  if (!lines) return undefined;
  const line = lines.hints[index % 2];
  const name = step.kind === "hunt" || step.kind === "gather" ? zoneName(step.zone) : stepAnswer(step);
  // Mid-sentence, “the Frostveil Steppe”; opening the line, “The Frostveil Steppe”.
  const place = /^[“"]?\{place\}/.test(line) ? name : inSentence(name);
  return line.replace("{place}", place);
}

const huntZone = (state: GameState) => (state.activeTask?.kind === "hunt" ? state.activeTask.zoneId : undefined);
const gatherZone = (state: GameState) => {
  const t = state.activeTask;
  if (t?.kind !== "gather") return undefined;
  const node = GATHERING_NODES.find((n) => n.id === t.nodeId);
  return node ? ZONES[regionIndexOf(node)]?.id : undefined;
};

/** Whether you are at the riddle's place now (hunting or gathering there), or already meet it (a level). */
export function stepMet(state: GameState, step: TrailStep): boolean {
  if (step.kind === "hunt") return huntZone(state) === step.zone;
  if (step.kind === "gather") return gatherZone(state) === step.zone;
  if (step.kind === "skill") return skillLevel(state, step.skill) >= step.n;
  return (state.resources[step.key] ?? 0) >= step.n;
}

// -------------------------------------------------------------------------------------- following a trail

/** Break a slip's seal with a companion (or alone). */
export function openSlip(state: GameState, tier: TrailTier, companionId: string | undefined, canHunt: (zi: number) => boolean, now = Date.now()): GameState | null {
  const t = getTrails(state);
  if (!(t.slips?.[tier] ?? 0) || t.active) return null;
  const comp = companionId ? state.companions.find((c) => c.id === companionId && c.recruited) : undefined;
  const craft = t.crafts?.[tier];
  const active: ActiveTrail = {
    tier,
    companionId: comp?.id,
    craft,
    knows: knowsCraft(state, comp?.id, craft) || undefined,
    steps: makeSteps(state, tier, canHunt, craft),
    at: 0,
    startedAt: now,
  };
  const crafts = { ...t.crafts };
  delete crafts[tier];
  return { ...state, trails: { ...t, slips: { ...t.slips, [tier]: 0 }, crafts, active, found: t.found ? { ...t.found, seen: true } : t.found } };
}

/** Put the trail aside: the slip goes back in your bag, its riddles forgotten. */
export function abandonTrail(state: GameState): GameState {
  const t = getTrails(state);
  if (!t.active) return state;
  return { ...state, trails: { ...t, active: undefined, slips: { ...t.slips, [t.active.tier]: 1 }, crafts: { ...t.crafts, [t.active.tier]: t.active.craft } } };
}

/** Hand over what the riddle asks for. */
export function handOver(state: GameState, now = Date.now()): GameState | null {
  const a = getTrails(state).active;
  const step = a?.steps[a.at];
  if (!a || step?.kind !== "item" || (state.resources[step.key] ?? 0) < step.n) return null;
  return advance({ ...state, resources: { ...state.resources, [step.key]: (state.resources[step.key] ?? 0) - step.n } }, now);
}

function advance(state: GameState, now: number): GameState {
  const t = getTrails(state);
  const a = t.active!;
  if (a.at + 1 < a.steps.length) return { ...state, trails: { ...t, active: { ...a, at: a.at + 1, searchMs: 0 } } };
  return openCasket(state, now);
}

/** The casket at the trail's end: stones, materials and perhaps a treasure; a little bond with whoever came. */
function openCasket(state: GameState, now: number): GameState {
  const t = getTrails(state);
  const a = t.active!;
  const def = TRAIL_TIER[a.tier];
  const mid = Math.round((def.zones[0] + def.zones[1]) / 2);
  const stones = Math.round((MARTIAL_TUNING.refPower[mid] ?? 1) * MARTIAL_TUNING.stonesPerKill * 250);
  const items: Partial<Record<ResourceKey, number>> = {};
  const zis = ZONES.map((_, i) => i).slice(def.zones[0], def.zones[1] + 1);
  const pool = zis.flatMap((zi) => ITEMS_BY_ZONE[zi]);
  // A craft's slip keeps one share for what that craft brings in.
  const craftPool = a.craft ? zis.flatMap((zi) => craftItems(zi, a.craft!)) : [];
  const more = a.knows ? TRAIL_TUNING.knowItems : 1;
  for (let i = 0; i < 3 && pool.length; i += 1) {
    const k = pick(i === 0 && craftPool.length ? craftPool : pool)! as ResourceKey;
    items[k] = (items[k] ?? 0) + Math.round((def.bring * 2 + Math.floor(Math.random() * def.bring * 2)) * more);
  }
  const chance = def.treasureChance + (a.knows ? TRAIL_TUNING.knowTreasure : 0);
  const roll = Math.random() < chance ? pick(TRAIL_TREASURES.filter((x) => x.tier === a.tier)) : undefined;
  const slot = roll ? `treasure:${roll.id}` : undefined;
  const again = slot ? (state.collection?.got[slot] ?? 0) > 0 : false;
  const lastPlace = [...a.steps].reverse().find((s): s is Extract<TrailStep, { zone: string }> => s.kind === "hunt" || s.kind === "gather");
  const casket: TrailCasket = { tier: a.tier, companionId: a.companionId, craft: a.craft, knew: a.knows, stones: stones * (again ? 2 : 1), items, treasure: roll?.id, again, zone: lastPlace?.zone, at: now };
  const resources = { ...state.resources };
  for (const [k, n] of Object.entries(items)) resources[k as ResourceKey] = (resources[k as ResourceKey] ?? 0) + (n ?? 0);
  let next: GameState = {
    ...state,
    stones: state.stones + casket.stones,
    resources,
    companions: a.companionId
      ? state.companions.map((c) => (c.id === a.companionId ? withBond(c, { affection: TRAIL_TUNING.bond }) : c))
      : state.companions,
    trails: { ...t, active: undefined, done: { ...t.done, [a.tier]: (t.done?.[a.tier] ?? 0) + 1 }, casket },
    log: [`Day ${state.day}: At the end of the ${def.name}’s riddles, a casket.`, ...(state.log ?? [])].slice(0, 30),
  };
  if (slot) {
    next = recordFinds(next, [slot], now, { companionId: a.companionId }).state;
    // The casket scene shows it: no second card.
    const c = next.collection;
    if (c?.finds) next = { ...next, collection: { ...c, finds: c.finds.map((f) => (f.id === slot ? { ...f, shown: true } : f)) } };
  }
  return { ...next, pendingMoment: next.pendingMoment ?? { kind: "trail" } };
}

/** Time at the right place a riddle takes: less with a companion who knows the slip's craft. */
export const searchNeeded = (a: ActiveTrail) => TRAIL_TUNING.searchMs * (a.knows ? TRAIL_TUNING.knowSearch : 1);

/** Each tick: time at the riddle's place finds the next riddle; a level reached does at once (offline too). */
export function stepTrail(state: GameState, elapsedMs: number, now = Date.now()): GameState {
  const t = state.trails;
  if (!t) return state;
  // A casket opened while another moment was showing waits its turn.
  if (t.casket && !t.casket.shown && !state.pendingMoment) return { ...state, pendingMoment: { kind: "trail" } };
  const a = t.active;
  const step = a?.steps[a.at];
  if (!a || !step || step.kind === "item") return state;
  if (step.kind === "skill") {
    if (stepMet(state, step)) return advance(state, now);
    // A riddle from before the fix asking far past your level: bring it within reach (levels only rise, so a fresh
    // riddle never trips this).
    const fair = skillAskFor(state, a.tier, step.skill);
    if (step.n > skillLevel(state, step.skill) + TRAIL_SKILL_GAIN[a.tier] && fair < step.n) {
      const steps = a.steps.map((s, i) => (i === a.at ? { ...step, n: fair } : s));
      return { ...state, trails: { ...t, active: { ...a, steps } } };
    }
    return state;
  }
  if (!stepMet(state, step)) return state;
  const searchMs = (a.searchMs ?? 0) + elapsedMs;
  if (searchMs >= searchNeeded(a)) return advance(state, now);
  return { ...state, trails: { ...t, active: { ...a, searchMs } } };
}

/** The casket scene has been seen. */
export function markCasketShown(state: GameState): GameState {
  const t = getTrails(state);
  return t.casket && !t.casket.shown ? { ...state, trails: { ...t, casket: { ...t.casket, shown: true } } } : state;
}

/** The new-slip card has been seen. */
export function markSlipSeen(state: GameState): GameState {
  const t = getTrails(state);
  return t.found && !t.found.seen ? { ...state, trails: { ...t, found: { ...t.found, seen: true } } } : state;
}

/** The companion's words for the trail (open line, casket scene). */
export const trailLines = (companionId: string | undefined) => (companionId ? TRAIL_LINES[companionId] : undefined);
