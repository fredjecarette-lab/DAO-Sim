// The Walk, made a road you travel (owner, Dec 2026: “yes to all five, as long as it stays very visual with
// illustrations and lore text, not just a stat message”):
// - Journeys: walk to one of the fourteen regions (unlocked hunting grounds). The road is told as you set out, at
//   two waypoints and on arrival, each over the region's painting; the end of the road opens a chest of the
//   region's materials and one piece of its gear. A companion who knows that kind of country makes it richer.
// - Walk-only finds on the road: steles (an inscription, Dao Insight the first time), creatures seen (their
//   painting and lore), road finds (now and then a sealed trail slip): the Road journal keeps them.
// - Li walked together: at 100, 300 and 1,000 li with the same companion, a scene of the road you have shared,
//   written into their book; at 1,000 li they give you something to mark it.
// - Walking while away: an idle activity like gathering (1 li every few seconds); what the road brings waits.
// One stride is pure (`walkStride`) so the button, Auto and the idle tick share it.
import type {
  Companion,
  GameState,
  IdleSkillId,
  ResourceKey,
  SpiritWalkChoice,
  SpiritWalkEncounter,
  WalkFinds,
  WalkJourney,
  WalkSpoils,
} from "../types/game";
import { ZONES } from "../data/martial/zones";
import { GEAR_LINE_RECIPES, SECONDARY } from "../data/martial/gearLines";
import { RESOURCES, createGearInstance, rollDropRarity } from "../data/craftingData";
import { calculateEconomyRates } from "../data/gameData";
import { gatheringInRegion } from "../data/regions";
import { WORK_TOGETHER } from "../data/companions/workTogether";
import { routeFor, type RouteLore } from "../data/walkRoutes";
import { WALK_TOGETHER } from "../data/walkTogether";
import { generateSpiritWalkEncounter } from "../data/spiritWalkData";
import { generateWalkMoment, isWalkSeenKey } from "../data/walkMoments";
import { openLooks } from "../data/companionIllustrations";
import { artFor } from "../data/artRegistry";
import { walkEncounterDue } from "./walkRewards";
import { zoneUnlocked } from "./martialEngine";
import { canHoldSlip, rollSlip, tierForZone } from "./trails";
import { addDiscoveries, advanceQuestProgress, appendLog } from "./engine";
import { remember } from "./freshPick";
import { qiGainFields } from "./qi";

export const WALK_JOURNEY_TUNING = {
  /** A road's length: base + per region. */
  baseLi: 60,
  perZoneLi: 5,
  /** On a journey with a companion: the share of encounters that are moments with them. */
  mateMoment: 0.4,
  /** Otherwise: a stele, a creature, a road find (the rest are the ridge's usual encounters). */
  stele: 0.25,
  beast: 0.35,
  find: 0.25,
  /** A road find that is a sealed trail slip. */
  slipOnFind: 0.2,
  /** The chest: minutes of Stone income, the region's material, its second material. */
  incomeMinutes: 10,
  material: 4,
  secondary: 2,
  /** Someone who knows the country: the chest ×this and the gear an elite's roll. */
  fitMult: 1.5,
  /** Walking while away: one li every this many ms, at this share of a stride's Qi. */
  idleMsPerLi: 10_000,
  idleQiShare: 0.5,
  /** Encounters that wait on the road (the stages of a journey and the 1,000 li always wait). */
  queueMax: 3,
  queueHardMax: 8,
};

export const TOGETHER_MILESTONES = [100, 300, 1000] as const;

const pick = <T,>(arr: T[], rng: () => number): T => arr[Math.floor(rng() * arr.length) % arr.length];
const tag = (rng: () => number) => `${Date.now()}_${Math.floor(rng() * 1e6).toString(36)}`;

export const getWalkFinds = (state: GameState): WalkFinds => state.walkFinds ?? {};

/** How long the road to a region is. */
export const journeyLength = (zi: number) => WALK_JOURNEY_TUNING.baseLi + WALK_JOURNEY_TUNING.perZoneLi * zi;

/** The two crafts a region is known for (the most gathering spots), for “someone who knows the country”. */
let SIGNATURE: IdleSkillId[][] | null = null;
export function signatureCrafts(zi: number): IdleSkillId[] {
  SIGNATURE ??= ZONES.map((_, i) => {
    const count = new Map<string, number>();
    for (const n of gatheringInRegion(i)) count.set(n.skill, (count.get(n.skill) ?? 0) + 1);
    return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k]) => k as IdleSkillId);
  });
  return SIGNATURE[zi] ?? [];
}

/** Whether a companion knows this road's kind of country (their craft is one the region is known for). */
export function mateFits(companionId: string | undefined, zi: number): boolean {
  const craft = companionId ? WORK_TOGETHER[companionId]?.craft : undefined;
  return Boolean(craft && signatureCrafts(zi).includes(craft));
}

/** Every road, with whether it is open (the region's hunting ground) and how often you have arrived. */
export function journeyRoads(state: GameState) {
  const arrivals = getWalkFinds(state).journeys ?? {};
  return ZONES.map((zone, zi) => ({
    zone,
    zi,
    route: routeFor(zone.id),
    open: zoneUnlocked(state, zi) && Boolean(routeFor(zone.id)),
    arrivals: arrivals[zone.id] ?? 0,
    length: journeyLength(zi),
  }));
}

const mateOf = (state: GameState): Companion | undefined =>
  state.walkWith ? state.companions.find((c) => c.id === state.walkWith && c.recruited) : undefined;

const fillMate = (text: string, mate?: Companion) => text.replace(/\{mate\}/g, mate?.name ?? "your companion");

// ------------------------------------------------------------------------------------------- the stages

function departure(state: GameState, route: RouteLore, j: WalkJourney, rng: () => number): SpiritWalkEncounter {
  const zi = ZONES.findIndex((z) => z.id === j.zoneId);
  const zone = ZONES[zi];
  const mate = j.mate ? state.companions.find((c) => c.id === j.mate) : undefined;
  const text = j.fit && mate ? `${route.departure}\n\n${fillMate(route.fitLine, mate)}` : route.departure;
  return {
    id: `walk_depart_${j.zoneId}_${tag(rng)}`,
    kind: "road",
    title: route.road,
    subtitle: `Setting out · ${zone?.name ?? ""} · ${j.length} li`,
    text,
    zoneId: j.zoneId,
    speakerId: j.fit ? mate?.id : undefined,
    art: { category: "zones", id: j.zoneId, wide: true },
    choices: [
      { label: "Set out at an easy pace", tone: "neutral", qi: 15, msg: "The road takes you, one li at a time." },
      { label: "Set out before the light is up", tone: "right", r: 1, qi: 10, msg: "You are three li along before the sun finds the road." },
    ],
  };
}

const WAYPOINT_CHOICES: Omit<SpiritWalkChoice, "companionId">[][] = [
  [
    { label: "Rest a while and drink", tone: "neutral", qi: 25, msg: "You rest, drink, and walk on lighter." },
    { label: "Ask the way of whoever is there", tone: "right", r: 1, stones: 20, msg: "A word of advice and a short cut, and coin saved on the way." },
    { label: "Press on before the light goes", tone: "neutral", qi: 15, stones: 10, msg: "You make good ground before dark." },
  ],
  [
    { label: "Sit and let the place settle in you", tone: "neutral", qi: 30, msg: "The road waits while you breathe." },
    { label: "Leave something for the next traveller", tone: "right", r: 2, msg: "Someone will find it, and wonder who you were." },
    { label: "Take what was left unguarded", tone: "demon", d: 2, stones: 35, msg: "No one saw. The road keeps its counsel." },
  ],
];

function waypoint(state: GameState, route: RouteLore, j: WalkJourney, n: 0 | 1, rng: () => number): SpiritWalkEncounter {
  const wp = route.waypoints[n];
  const mate = j.mate ? state.companions.find((c) => c.id === j.mate) : undefined;
  // Its own painting (roads/<zone>_1, _2) once there is one; else the region's gathering moment, else the region.
  const own = artFor("roads", `${j.zoneId}_${n + 1}`);
  const moment = own ? "roads" : artFor("moments", j.zoneId) ? "moments" : "zones";
  return {
    id: `walk_way_${j.zoneId}_${n}_${tag(rng)}`,
    kind: "road",
    title: wp.name,
    subtitle: `${route.road} · ${n === 0 ? "a third of the way" : "two thirds of the way"}`,
    text: wp.text,
    zoneId: j.zoneId,
    art: { category: moment, id: own ? `${j.zoneId}_${n + 1}` : j.zoneId, wide: true },
    choices: WAYPOINT_CHOICES[n].map((c) => (mate && c.tone !== "demon" ? { ...c, companionId: mate.id, affection: 1 } : { ...c })),
  };
}

/** The end of the road's chest, rolled when you arrive. */
export function rollJourneySpoils(state: GameState, zi: number, fit: boolean, rng: () => number = Math.random): WalkSpoils {
  const T = WALK_JOURNEY_TUNING;
  const mult = fit ? T.fitMult : 1;
  const rates = calculateEconomyRates(state);
  const income = Math.max(0, rates.stonesPerSec) * 60 * T.incomeMinutes;
  const stones = Math.round((Math.max(60 + 40 * zi, Number.isFinite(income) ? income : 0) * mult) / 5) * 5;
  const zone = ZONES[zi];
  const chest: WalkSpoils["chest"] = [
    { key: zone.material, qty: Math.round((T.material + zi / 2) * mult) },
    ...(SECONDARY[zi] ? [{ key: SECONDARY[zi] as ResourceKey, qty: Math.round(T.secondary * mult) }] : []),
  ];
  const line = GEAR_LINE_RECIPES.filter((r) => r.line === zi);
  const recipe = line.length ? line[Math.floor(rng() * line.length) % line.length] : undefined;
  const gear = recipe ? createGearInstance(recipe, rollDropRarity(fit ? "elite" : "regular", rng)) : undefined;
  const first = !(getWalkFinds(state).journeys?.[zone.id] ?? 0);
  const tier = tierForZone(zi);
  return {
    stones,
    chest,
    ...(gear ? { gear } : {}),
    ...(first ? { insight: 1, ...(canHoldSlip(state, tier) ? { slip: tier } : {}) } : {}),
  };
}

function arrival(state: GameState, route: RouteLore, j: WalkJourney, rng: () => number): SpiritWalkEncounter {
  const zi = ZONES.findIndex((z) => z.id === j.zoneId);
  const mate = j.mate ? state.companions.find((c) => c.id === j.mate) : undefined;
  return {
    id: `walk_arrive_${j.zoneId}_${tag(rng)}`,
    kind: "road",
    title: route.arrival.name,
    subtitle: `${route.road} · journey’s end`,
    text: route.arrival.text,
    zoneId: j.zoneId,
    art: { category: "zones", id: j.zoneId, wide: true },
    spoils: rollJourneySpoils(state, zi, Boolean(j.fit), rng),
    choices: [
      {
        label: mate ? `Take in the view with ${mate.name}` : "Take in the view",
        tone: "neutral",
        qi: 30,
        ...(mate ? { companionId: mate.id, affection: 2 } : {}),
        msg: "You stand at the end of the road a long while before you turn for home.",
      },
    ],
  };
}

// ------------------------------------------------------------------------------------------- finds on the road

export const steleKey = (zoneId: string, i: number) => `${zoneId}:${i}`;

function steleFind(state: GameState, route: RouteLore, zoneId: string, rng: () => number): SpiritWalkEncounter {
  const read = new Set(getWalkFinds(state).steles ?? []);
  const order = [0, 1].filter((i) => !read.has(steleKey(zoneId, i)));
  const i = order.length ? order[0] : Math.floor(rng() * 2);
  const s = route.steles[i];
  const first = !read.has(steleKey(zoneId, i));
  const insight = first ? 1 : 0;
  return {
    id: `walk_stele_${zoneId}_${i}_${tag(rng)}`,
    kind: "stele",
    title: s.title,
    subtitle: `A stele · ${route.road}`,
    text: s.note,
    inscription: s.inscription,
    zoneId,
    find: { stele: steleKey(zoneId, i) },
    // The stone itself (steles/<zone>_<i>) once painted; else the region.
    art: artFor("steles", `${zoneId}_${i}`) ? { category: "steles", id: `${zoneId}_${i}`, wide: true } : { category: "zones", id: zoneId, wide: true },
    choices: [
      { label: "Read it slowly, twice", tone: "neutral", qi: 25, ...(insight ? { insight } : {}), msg: first ? "The words stay with you long after the stone is behind you." : "You know the words now; they still say something new." },
      { label: "Copy it into your journal", tone: "right", r: 1, ...(insight ? { insight } : {}), skillXp: { skill: "scribing", amount: 30 }, msg: "Your brush keeps the strokes as the stone does." },
      { label: "Clear the moss from its face", tone: "right", r: 2, ...(insight ? { insight } : {}), msg: "Someone else will read it now." },
    ],
  };
}

const BEAST_OPENERS = [
  "Off the road, something moves, and you stop where you stand.",
  "The road bends, and there it is, close enough to hear it breathe.",
  "Tracks first, then a sound, then the creature itself, unaware of you.",
];

function beastFind(state: GameState, zi: number, route: RouteLore, rng: () => number): SpiritWalkEncounter {
  const zone = ZONES[zi];
  const seen = new Set(getWalkFinds(state).beasts ?? []);
  const pool = rng() < 0.1 && zone.elite ? [zone.elite] : zone.monsters;
  const unseen = pool.filter((m) => !seen.has(m.id));
  const m = pick(unseen.length ? unseen : pool, rng);
  const drop = m.drops.find((d) => d.key !== "stones")?.key as ResourceKey | undefined;
  return {
    id: `walk_beast_${m.id}_${tag(rng)}`,
    kind: "beast",
    title: m.name,
    subtitle: `${m.title} · ${route.road}`,
    text: `${pick(BEAST_OPENERS, rng)}\n\n${m.lore[0]}`,
    zoneId: zone.id,
    find: { beast: m.id },
    art: artFor("creatures", m.id) ? { category: "creatures", id: m.id, cutout: true } : { category: "zones", id: zone.id, wide: true },
    choices: [
      { label: "Watch it from cover", tone: "neutral", skillXp: { skill: "hunting", amount: 30 }, msg: `You learn how the ${m.name} moves, and where it would turn.` },
      ...(drop ? [{ label: "Track it and take what it sheds", tone: "neutral" as const, resources: { [drop]: 2 } as Partial<Record<ResourceKey, number>>, msg: "It leaves more behind than it knows." }] : []),
      { label: "Let it pass and bow", tone: "right", r: 2, qi: 20, msg: "It looks at you once, and goes its way." },
    ],
  };
}

const FIND_TEXTS: ((place: string, mat: string) => string)[] = [
  (place, mat) => `A cairn by the roadside has been opened and left. Whoever stopped here was in a hurry: under the top stones, wrapped in oilcloth, is a bundle of ${mat} the size of two fists. The road runs on toward ${place} as if it had seen nothing.`,
  (place, mat) => `A pedlar's cart lies on its side in the ditch, one wheel gone, the mule long since wandered. Most of the load is ruined, but a sealed jar has rolled clear, and in it is ${mat}, packed in straw. A tag on the jar is addressed to someone in ${place}.`,
  (place, mat) => `Where a stream crosses the road, the water has cut the bank away and laid bare a seam of ${mat}. It comes free with a little work. Upstream, someone has carved a small mark into a stone: a claim, or a warning, and too old to tell which. ${place} is not far now.`,
  (place, mat) => `A waystation shrine, roofless, with a bowl for offerings. Someone has left ${mat} in it, more than an offering needs. You could take it; you could add to it. The wind from ${place} rattles the shrine's last bell.`,
];

function roadFind(state: GameState, zi: number, route: RouteLore, rng: () => number): SpiritWalkEncounter {
  const zone = ZONES[zi];
  const tier = tierForZone(zi);
  const art = { category: artFor("moments", zone.id) ? "moments" : "zones", id: zone.id, wide: true };
  if (rng() < WALK_JOURNEY_TUNING.slipOnFind && canHoldSlip(state, tier)) {
    return {
      id: `walk_slip_${zone.id}_${tag(rng)}`,
      kind: "forage",
      title: "A sealed slip",
      subtitle: `A find · ${route.road}`,
      text: `Wedged between the stones of a cairn is a slip of lacquered bamboo, sealed with wax the colour of old blood. Someone hid it here meaning to come back. The seal shows a trail: a riddle, and at its end a casket. No one has come back for it in a long time.`,
      zoneId: zone.id,
      art,
      choices: [
        { label: "Take the slip", tone: "neutral", trailSlip: tier, msg: "The slip goes into your sleeve. The trail can wait for you." },
        { label: "Leave it for its owner", tone: "right", r: 3, msg: "You set the stones back as they were." },
      ],
    };
  }
  const matKey = (rng() < 0.6 ? zone.material : SECONDARY[zi] ?? zone.material) as ResourceKey;
  const matName = (RESOURCES[matKey]?.name ?? matKey.replace(/_/g, " ")).toLowerCase();
  return {
    id: `walk_find_${zone.id}_${tag(rng)}`,
    kind: "forage",
    title: "Something by the road",
    subtitle: `A find · ${route.road}`,
    text: pick(FIND_TEXTS, rng)(zone.name, matName),
    zoneId: zone.id,
    art,
    choices: [
      { label: "Take it", tone: "neutral", resources: { [matKey]: 3 } as Partial<Record<ResourceKey, number>>, msg: "It goes into your pack, and the road goes on." },
      { label: "Take half and leave half", tone: "right", r: 1, resources: { [matKey]: 1 } as Partial<Record<ResourceKey, number>>, qi: 15, msg: "Enough for you, enough for the next traveller." },
    ],
  };
}

/** An encounter on a journey: a moment with your companion, a stele, a creature, a find, or the ridge's own. */
export function journeyEncounter(state: GameState, j: WalkJourney, rng: () => number = Math.random): SpiritWalkEncounter {
  const T = WALK_JOURNEY_TUNING;
  const zi = ZONES.findIndex((z) => z.id === j.zoneId);
  const route = routeFor(j.zoneId);
  const mate = mateOf(state);
  if (mate && rng() < T.mateMoment) {
    const m = generateWalkMoment(state, mate, undefined, undefined, { noMemory: j.remembered });
    if (m) return { ...m, id: `walk_with_${mate.id}_${tag(rng)}` };
  }
  if (!route || zi < 0) return generateSpiritWalkEncounter(state);
  const r = rng();
  if (r < T.stele) return steleFind(state, route, j.zoneId, rng);
  if (r < T.stele + T.beast) return beastFind(state, zi, route, rng);
  if (r < T.stele + T.beast + T.find) return roadFind(state, zi, route, rng);
  return generateSpiritWalkEncounter(state);
}

// ------------------------------------------------------------------------------------------- li together

/** The next together scene for this companion, if this many li reach it. */
function togetherScene(state: GameState, c: Companion, li: number): SpiritWalkEncounter | null {
  const reached = new Set(state.walkMilestones ?? []);
  const mark = TOGETHER_MILESTONES.filter((m) => li >= m && !reached.has(`${c.id}:${m}`)).pop();
  if (!mark) return null;
  const scene = (WALK_TOGETHER[c.id] ?? []).find((s) => s.li === mark);
  if (!scene) return null;
  // The two of you on the road (together/<id>) once painted; else their travelling clothes, once those are open.
  const look = artFor("together", c.id)
    ? { category: "together", id: c.id }
    : artFor("looks", `${c.id}_travel`) && openLooks(c).length > 0
      ? { category: "looks", id: `${c.id}_travel` }
      : undefined;
  return {
    id: `walk_together_${c.id}_${mark}_${Date.now()}`,
    kind: "together",
    title: scene.title,
    subtitle: `${c.name} · ${mark.toLocaleString("en-GB")} li together`,
    speakerId: c.id,
    text: scene.text,
    withId: c.id,
    moment: "together",
    milestone: `${c.id}:${mark}`,
    ...(look ? { art: look } : {}),
    ...(scene.keepsake ? { keepsake: scene.keepsake } : {}),
    choices: scene.choices.map((ch) => ({ ...ch, companionId: c.id })),
  };
}

// ------------------------------------------------------------------------------------------- journeys

/** Set out for a region (its road opens with its hunting ground); the setting-out scene comes first. */
export function startJourney(state: GameState, zoneId: string, now = Date.now(), rng: () => number = Math.random): GameState | null {
  const zi = ZONES.findIndex((z) => z.id === zoneId);
  const route = routeFor(zoneId);
  if (zi < 0 || !route || !zoneUnlocked(state, zi)) return null;
  const mate = mateOf(state);
  const j: WalkJourney = { zoneId, length: journeyLength(zi), li: 0, at: now, stage: 0, ...(mate ? { mate: mate.id, fit: mateFits(mate.id, zi) } : {}) };
  const ev = departure(state, route, j, rng);
  return deliver({ ...state, walkJourney: j }, [ev], true);
}

/** Turn back: the road is left where it is (nothing lost but the way walked). */
export const abandonJourney = (state: GameState): GameState => ({ ...state, walkJourney: null });

/** Puts encounters on the road: the first into view, the rest waiting (stages always wait; others while there is room). */
function deliver(state: GameState, evs: SpiritWalkEncounter[], keep: boolean | ((e: SpiritWalkEncounter) => boolean)): GameState {
  const T = WALK_JOURNEY_TUNING;
  let active = state.activeWalkEvent ?? null;
  const queue = [...(state.walkQueue ?? [])];
  for (const e of evs) {
    const must = typeof keep === "function" ? keep(e) : keep;
    if (!active) active = e;
    else if ((must && queue.length < T.queueHardMax) || queue.length < T.queueMax) queue.push(e);
  }
  return { ...state, activeWalkEvent: active, walkQueue: queue };
}

const isStage = (e: SpiritWalkEncounter) => e.kind === "road" || e.kind === "together";

export interface StrideResult {
  state: GameState;
  qi: number;
  stones: number;
  /** The encounters this stride brought (in view or waiting). */
  encounters: SpiritWalkEncounter[];
}

/**
 * One li: Qi (applied), now and then three Stones (applied), the day's walking mandate, li together, the journey's
 * stages, and now and then an encounter. `idle`: walking while away (less Qi, no log line for every find).
 */
export function walkStride(
  prev: GameState,
  opts: { idle?: boolean; rng?: () => number; tapQi?: number } = {}
): StrideResult {
  const rng = opts.rng ?? Math.random;
  const tapQi = opts.tapQi ?? calculateEconomyRates(prev).tapQi;
  const steps = (prev.spiritWalkSteps ?? 0) + 1;
  const qi = Math.max(opts.idle ? 2 : 4, Math.round(tapQi * 0.55 * (opts.idle ? WALK_JOURNEY_TUNING.idleQiShare : 1)));
  const stones = rng() < 0.35 ? 3 : 0;
  let state: GameState = {
    ...prev,
    ...qiGainFields(prev, qi),
    stones: prev.stones + stones,
    spiritWalkSteps: steps,
    dailyQuests: advanceQuestProgress(prev.dailyQuests ?? [], "walk", 1),
  };
  const evs: SpiritWalkEncounter[] = [];

  // Li together, and the scene that marks a hundred, three hundred, a thousand.
  const mate = mateOf(state);
  if (mate) {
    const li = (state.walkTogether?.[mate.id] ?? 0) + 1;
    state = { ...state, walkTogether: { ...state.walkTogether, [mate.id]: li } };
    const scene = togetherScene(state, mate, li);
    if (scene) {
      evs.push(scene);
      state = { ...state, walkMilestones: [...(state.walkMilestones ?? []), scene.milestone!] };
    }
  }

  // The journey: its waypoints and its end.
  let j = state.walkJourney ?? null;
  const route = j ? routeFor(j.zoneId) : undefined;
  if (j && route) {
    j = { ...j, li: j.li + 1 };
    if (j.stage < 2 && j.li >= Math.floor((j.length * (j.stage + 1)) / 3)) {
      evs.push(waypoint(state, route, j, j.stage as 0 | 1, rng));
      j = { ...j, stage: j.stage + 1 };
    }
    if (j.li >= j.length) {
      evs.push(arrival(state, route, j, rng));
      const finds = getWalkFinds(state);
      state = {
        ...state,
        walkFinds: { ...finds, journeys: { ...finds.journeys, [j.zoneId]: (finds.journeys?.[j.zoneId] ?? 0) + 1 } },
        log: appendLog(state.log, state.day, `[Spirit Walk] You reached ${ZONES.find((z) => z.id === j!.zoneId)?.name ?? "the road’s end"} on foot.`),
      };
      j = null;
    }
    state = { ...state, walkJourney: j };
  } else if (j) {
    state = { ...state, walkJourney: null };
  }

  // Now and then an encounter (not when the road is already full of them).
  const roomy = !state.activeWalkEvent || (state.walkQueue?.length ?? 0) < WALK_JOURNEY_TUNING.queueMax;
  if (roomy && walkEncounterDue(prev, steps, rng())) {
    const enc = state.walkJourney ? journeyEncounter(state, state.walkJourney, rng) : generateSpiritWalkEncounter(state);
    evs.push(enc);
    if (enc.moment === "memory" && state.walkJourney) state = { ...state, walkJourney: { ...state.walkJourney, remembered: true } };
    state = {
      ...state,
      walkLastEncounterAt: steps,
      recentEventIds: enc.templateKey ? remember(state.recentEventIds, enc.templateKey) : state.recentEventIds,
    };
  }
  for (const e of evs) {
    // Stories told and paintings shown, so the untold and unshown come first (data/walkMoments.ts).
    const k = e.seenKey ?? e.templateKey;
    if (k && isWalkSeenKey(k)) state = { ...state, walkSeen: [...(state.walkSeen ?? []).filter((x) => x !== k), k].slice(-2000) };
    if (!opts.idle || isStage(e)) state = { ...state, log: appendLog(state.log, state.day, `Spirit Walk (${steps} li): ${e.title}.`) };
  }
  if (evs.length) state = deliver(state, evs, isStage);
  return { state, qi, stones, encounters: evs };
}

/** Walking while away or at other work (stepLifeSkills): strides for the time, in one go. */
export function stepWalkTask(state: GameState, playerMs: number): GameState {
  const task = state.activeTask;
  if (task?.kind !== "walk" || playerMs <= 0) return state;
  const T = WALK_JOURNEY_TUNING;
  const total = task.progressMs + playerMs;
  const strides = Math.min(5000, Math.floor(total / T.idleMsPerLi));
  const rem = strides >= 5000 ? 0 : total - strides * T.idleMsPerLi;
  let s = state;
  if (strides > 0) {
    const tapQi = calculateEconomyRates(state).tapQi;
    for (let i = 0; i < strides; i += 1) s = walkStride(s, { idle: true, tapQi }).state;
  }
  return { ...s, activeTask: { kind: "walk", progressMs: Math.max(0, rem) } };
}

// ------------------------------------------------------------------------------------------- choosing

/** What an encounter adds once chosen: Insight, a slip, the Road journal, a journey's chest, a keepsake. */
export function applyWalkOutcome(state: GameState, ev: SpiritWalkEncounter, ch: SpiritWalkChoice, now = Date.now()): GameState {
  let s = state;
  const insight = (ch.insight ?? 0) + (ev.spoils?.insight ?? 0);
  if (insight) s = { ...s, insightPoints: (s.insightPoints ?? 0) + insight };
  const slip = ch.trailSlip ?? ev.spoils?.slip;
  if (slip) s = rollSlip(s, slip, 1, 1, now);
  const finds = getWalkFinds(s);
  if (ev.find?.stele || ev.find?.beast || ev.keepsake) {
    const add = (list: string[] | undefined, k?: string) => (k && !(list ?? []).includes(k) ? [...(list ?? []), k] : list);
    s = {
      ...s,
      walkFinds: {
        ...finds,
        steles: add(finds.steles, ev.find?.stele),
        beasts: add(finds.beasts, ev.find?.beast),
        ...(ev.keepsake && ev.withId ? { keepsakes: { ...finds.keepsakes, [ev.withId]: { ...ev.keepsake, at: now } } } : {}),
      },
    };
  }
  if (ev.spoils) {
    const sp = ev.spoils;
    const resources = { ...s.resources };
    for (const c of sp.chest) resources[c.key] = (resources[c.key] ?? 0) + c.qty;
    s = {
      ...s,
      stones: s.stones + sp.stones,
      resources,
      inventoryGear: sp.gear ? [sp.gear, ...s.inventoryGear] : s.inventoryGear,
      discoveredIds: addDiscoveries(s.discoveredIds, [...sp.chest.map((c) => `res:${c.key}`), ...(sp.gear ? [`recipe:${sp.gear.recipeId}`] : [])]),
    };
  }
  // The next encounter waiting on the road comes into view.
  const queue = s.walkQueue ?? [];
  return { ...s, activeWalkEvent: queue[0] ?? null, walkQueue: queue.slice(1) };
}

/** Road journal counts. */
export function roadJournal(state: GameState) {
  const f = getWalkFinds(state);
  const totalSteles = ZONES.reduce((n, z) => n + (routeFor(z.id)?.steles.length ?? 0), 0);
  const totalBeasts = ZONES.reduce((n, z) => n + z.monsters.length + (z.elite ? 1 : 0), 0);
  return {
    steles: f.steles?.length ?? 0,
    totalSteles,
    beasts: f.beasts?.length ?? 0,
    totalBeasts,
    regions: Object.keys(f.journeys ?? {}).length,
    journeys: Object.values(f.journeys ?? {}).reduce((a, b) => a + b, 0),
    keepsakes: Object.entries(f.keepsakes ?? {}),
  };
}
