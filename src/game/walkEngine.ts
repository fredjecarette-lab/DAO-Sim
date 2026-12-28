// The Walk, made a road you travel (owner, Dec 2026: “yes to all five, as long as it stays very visual with
// illustrations and lore text, not just a stat message”):
// - Journeys: walk to one of the fourteen regions (unlocked hunting grounds). The road is told as you set out, at
//   two waypoints and on arrival, each over the region's painting; the end of the road opens a chest of the
//   region's materials and one piece of its gear. A companion who knows that kind of country makes it richer.
// - Walk-only finds on the road: steles (an inscription, Dao Insight the first time), creatures seen (their
//   painting and lore), road finds (now and then a sealed trail slip): the Road journal keeps them.
// - Li walked together: at 100, 300 and 1,000 li with the same companion, a scene of the road you have shared,
//   written into their book; at 1,000 li they give you something to mark it; then 3,000 and 10,000 li.
// - Walking while away: an idle activity like gathering (1 li every few seconds); what the road brings waits.
// One stride is pure (`walkStride`) so the button, Auto and the idle tick share it.
import type {
  Companion,
  CropKey,
  GameState,
  IdleSkillId,
  ResourceKey,
  SpiritWalkChoice,
  SpiritWalkEncounter,
  WalkDigestEntry,
  WalkFinds,
  WalkJourney,
  WalkSpoils,
} from "../types/game";
import { ZONES } from "../data/martial/zones";
import { GEAR_LINE_RECIPES, SECONDARY } from "../data/martial/gearLines";
import { RESOURCES, createGearInstance, rollDropRarity } from "../data/craftingData";
import { CROPS, REALM_TARGETS, calculateEconomyRates, computeRomanceStage } from "../data/gameData";
import { gatheringInRegion } from "../data/regions";
import { WORK_TOGETHER } from "../data/companions/workTogether";
import { routeFor, type RouteLore } from "../data/walkRoutes";
import { WALK_TOGETHER, WALK_TOGETHER_FAR, type RoadMilestone } from "../data/walkTogether";
import { generateSpiritWalkEncounter } from "../data/spiritWalkData";
import { walkFork } from "../data/walkForks";
import { generateWalkMoment, isWalkSeenKey, moodInForce, unseenKinds } from "../data/walkMoments";
import { openLooks } from "../data/companionIllustrations";
import { artFor } from "../data/artRegistry";
import { scaleWalkChoice, walkEncounterDue, walkMessage, walkRewardLine } from "./walkRewards";
import { ROAD_MASTERY_TUNING, roadProgress, walkRank } from "./walkMastery";
import { addSkillXp } from "./skillsEngine";
import { SKILL_DEFS } from "../data/skills/skillDefs";
import { personalize } from "./playerName";
import { zoneUnlocked } from "./martialEngine";
import { canHoldSlip, rollSlip, tierForZone } from "./trails";
import { addDiscoveries, advanceQuestProgress, appendLog, clampStat } from "./engine";
import { remember } from "./freshPick";
import { qiGainFields } from "./qi";

export const WALK_JOURNEY_TUNING = {
  /** A road's length: base + per region. */
  baseLi: 60,
  perZoneLi: 5,
  /** On a journey with a companion: the share of encounters that are moments with them. */
  mateMoment: 0.4,
  /** The same with a mood chosen, while scenes of that kind are still unseen. */
  moodMoment: 0.7,
  /** A fork in the road (you there to choose, someone beside you with something still unseen): share of encounters. */
  fork: 0.2,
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
  /** Moments that wait on the road (the stages of a journey and the li together always wait). */
  queueMax: 5,
  queueHardMax: 8,
  /** Tales of the road kept to read later: this many of any kind, and up to the most for scenes not seen before. */
  talesAny: 5,
  talesMax: 20,
  /** Finds that settled themselves, kept in the Road digest. */
  digestMax: 24,
};

export const TOGETHER_MILESTONES = [100, 300, 1000, 3000, 10000] as const;

/** A name inside a sentence: “toward the Misty Thickets”, not “toward The Misty Thickets”. */
export const inSentence = (name: string) => name.replace(/^The /, "the ");

/** The regions that lie in a realm you can conquer, for the arrival when it is yours. */
const ZONE_REALM: Record<string, string> = {
  misty_thickets: "azure_mist_valley",
  lotus_marshes: "crimson_lotus_gorge",
  frostveil_steppe: "frostveil_domain",
  ashen_wastes: "ashen_blade_wastes",
  abyss_underways: "velvet_abyss_citadel",
  cloud_sea: "immortal_citadel",
  starfall_ruins: "starfall_celestial_court",
  unwritten_edge: "crimson_eclipse_abyss",
};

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
  // Someone who knows this country speaks of it; anyone else beside you is still there at the gate.
  const text =
    j.fit && mate
      ? `${route.departure}\n\n${fillMate(route.fitLine, mate)}`
      : mate
      ? `${route.departure}\n\n${fillMate(SETTING_OUT[Math.floor(rng() * SETTING_OUT.length) % SETTING_OUT.length], mate)}`
      : route.departure;
  const place = zone?.name ?? "the road’s end";
  const easy = [
    "The road takes you, one li at a time.",
    `${place} is a long way off. You let the road decide how fast.`,
    "You walk the way the old roads were cut to be walked: steady, and looking about you.",
  ];
  const early = [
    "You are three li along before the sun finds the road.",
    "Frost still on the milestones as you pass them; the first village is not yet awake.",
    "By the time the cocks crow in the valley, you are past the last farm.",
  ];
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
      { label: "Set out at an easy pace", tone: "neutral", qi: 15, msg: easy[Math.floor(rng() * easy.length) % easy.length] },
      { label: "Set out before the light is up", tone: "right", r: 1, qi: 10, msg: early[Math.floor(rng() * early.length) % early.length] },
    ],
  };
}

/** Setting out with someone beside you who does not know this country: what they do at the gate ({mate}, no pronouns). */
const SETTING_OUT = [
  "{mate} falls into step on your left, where the stair is narrowest, and does not ask whether you mind.",
  "At the first bend {mate} turns to look back at Cloudpeak, as everyone from the ridge does once, and then does not look back again.",
  "{mate} has packed for three days on a road of two. What the extra day is for, you are not told.",
  "The gate disciple bows to you, and then, more deeply, to {mate}, who has plainly been slipping him dumplings.",
  "{mate} ties a strip of red cloth to the last pine before the road, as Qingyun folk do for a safe return, and pretends it was already there.",
  "{mate} reads the first milestone aloud and every one after it until the gate is out of sight, as if the road ought to be told who is walking it.",
];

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

/** Other ways each waypoint choice can go (the first is the choice's own msg). */
const WAYPOINT_ALT: Record<string, string[]> = {
  "You rest, drink, and walk on lighter.": [
    "You rest, drink, and walk on lighter.",
    "The water is cold enough to ache in the teeth. You drink twice and walk on lighter.",
    "A tea-stall keeper fills your gourd and refuses the coin: the road has been kinder since Cloudpeak rose, she says.",
  ],
  "A word of advice and a short cut, and coin saved on the way.": [
    "A word of advice and a short cut, and coin saved on the way.",
    "A carter tells you which bridge the tollmen have abandoned. It saves you a morning and a purse.",
    "An old woman draws you the path in the dust with her stick, and charges you a story for it.",
  ],
  "You make good ground before dark.": [
    "You make good ground before dark.",
    "You are past the next milestone by lamp-lighting, with the evening star over your shoulder.",
    "The light goes, but not before you have the worst of the climb behind you.",
  ],
  "The road waits while you breathe.": [
    "The road waits while you breathe.",
    "Wind in the grass, a bird you can’t name, your own heartbeat slowing. Then on.",
    "You sit until the qi in the place has settled into yours, and rise with the road clearer ahead.",
  ],
  "Someone will find it, and wonder who you were.": [
    "Someone will find it, and wonder who you were.",
    "You leave a little rice and a stone for luck. The next traveller will know someone thought of them.",
    "You tie a strip of cloth to the nearest branch, the old sign that the way ahead is safe.",
  ],
  "No one saw. The road keeps its counsel.": [
    "No one saw. The road keeps its counsel.",
    "It was lying there for anyone. Anyone happened to be you.",
    "The coins are still warm from whoever left them. You do not wait to find out who.",
  ],
};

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
    choices: WAYPOINT_CHOICES[n].map((c0) => {
      // The same three choices at every waypoint; how each turns out differs from road to road.
      const alt = WAYPOINT_ALT[c0.msg];
      const c = alt ? { ...c0, msg: alt[(route.road.length + n) % alt.length] } : c0;
      return mate && c.tone !== "demon" ? { ...c, companionId: mate.id, affection: 1 } : { ...c };
    }),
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
  const held = heldArrival(state, j.zoneId, mate);
  return {
    id: `walk_arrive_${j.zoneId}_${tag(rng)}`,
    kind: "road",
    title: route.arrival.name,
    subtitle: `${route.road} · journey’s end`,
    text: held ? `${route.arrival.text}\n\n${held}` : route.arrival.text,
    zoneId: j.zoneId,
    art: { category: "zones", id: j.zoneId, wide: true },
    spoils: rollJourneySpoils(state, zi, Boolean(j.fit), rng),
    choices: [
      {
        label: mate ? `Take in the view with ${mate.name}` : "Take in the view",
        tone: "neutral",
        qi: 30,
        ...(mate ? { companionId: mate.id, affection: 2 } : {}),
        msg: viewLine(mate?.name, (getWalkFinds(state).journeys?.[j.zoneId] ?? 0) + zi),
      },
    ],
  };
}

/** Taking in the view at the road's end, varied by how often you have come this way. */
function viewLine(mate: string | undefined, n: number): string {
  const lines = mate
    ? [
        `${mate} stands beside you at the road’s end, and neither of you is in any hurry to turn for home.`,
        `${mate} finds a flat stone for the two of you, and you sit until the light changes over the country you walked to.`,
        `${mate} points out every landmark you passed on the way, in order, as if the road might otherwise forget it was walked.`,
      ]
    : [
        "You stand at the road’s end until the light changes, then turn for home.",
        "You sit on the last milestone and let the place settle into you before you turn back.",
        "You take it in slowly, the way the old travellers’ songs say a road should be finished.",
      ];
  return lines[Math.abs(n) % lines.length];
}

/** Arriving in a realm that is yours: how its people meet you, by how you took it, and its sovereign's own word
 *  when she walks the road beside you. */
const HELD_ARRIVAL: Record<"allied" | "dominated" | "destroyed", string> = {
  allied:
    "Word has run ahead of you. At the road’s end someone has hung lanterns from the last pine, and the people who come out to meet you bow the way allies bow, low and smiling, the way no one bowed to a stranger from Cloudpeak a year ago. Cloudpeak’s banner hangs over the gate beside the realm’s own. A child is sent forward with a cup of the local wine, and does not spill it, quite.",
  dominated:
    "The guards at the road’s end know your face before they know your name. They go to one knee in the dust and stay there until you pass. No one here has forgotten whose shadow they live under now; but the road was mended since you last came, and the tolls the old masters took are gone, and the old woman at the well looks up at you with something that is not only fear.",
  destroyed:
    "Where the Script’s machinery stood over this realm, there is only broken stone now, and grass already in the cracks. The people came through it untouched; it was never theirs. They come out to see the man who broke it, and keep their distance, and look a long while. One of them, greyer than the rest, says to no one in particular that the sky here feels lighter than it did.",
};

const SOVEREIGN_HOMECOMING: Record<string, string> = {
  yunxi: "Yun Xi stops at the edge of the springs and breathes in the mist as if it were a letter from home. “They kept the lotuses,” she says softly. “Eighty years I tended them alone. Now they bow to you as well, and look, they are not afraid.” Her hand finds yours. “Welcome to my valley, {name}. It is ours now.”",
  chilian: "Chi Lian tilts her head back and lets the gorge’s heat roll over her, and laughs. “Smell that? Every spring in the Gorge knows your Qi now. You heated one for me once.” She takes your arm in front of everyone, which is a proclamation in Crimson Lotus. “Let them look. I want them to.”",
  lengshuang: "Leng Shuang does not slow as the gate guards kneel; she only lifts two fingers, and they rise. “Frostveil has knelt to many men,” she says, quietly enough that only you hear. “It has stood beside one.” She lays her hand on your sleeve before her court, and leaves it there. “We would have them see that.”",
  fengling: "Feng Ling looks down the long road of grey banners and counts them under her breath, the way she counts everything that was paid for. “The widows hang them now,” she says. “Not for war. For you.” Her jaw tightens. “I told them what you are. They said they knew already. They said it as if it were a good thing.”",
  yemo: "Ye Mo slips her hand into yours at the foot of the lantern stair, where her whole court can see, and smiles the slow smile her ministers fear. “Every cipher in this city was rewritten in a week,” she murmurs. “Do you know what the new one is for ‘safe’? Your name.” She is not joking. She rarely is.",
  huaqing: "Hua Qing stands at the cloud-shore with the wind in her sleeves and looks at the Citadel the way she reads a memorial she means to sign. “Three thousand years of verdicts,” she says. “And the people here watch you as if they had never once been judged fairly.” She glances at you sidelong. “Perhaps you are. A widow learns to tell. I chose again; I chose well.”",
  xinglan: "Xing Lan looks up at the broken ring of the Court and smiles at what is not written there. “The stargazers used to read destinies off that sky,” she says. “Now they read the weather, and argue about it, and are happy.” She draws a line between two stars with her fingertip and ends it on you. “There. A chart no one wrote for us.”",
  chiyue: "Chi Yue stands at the last page of the road, where the sky’s red wound hangs, and does not look at it. She looks at you. “Every soldier the Echo Tide ever raised was written,” she says. “The ones who stayed weren’t. They’re waiting for you at the end of the road.” Her hand closes on yours, hard. “I asked twice. You came both times.”",
};

function heldArrival(state: GameState, zoneId: string, mate?: Companion): string | null {
  const realmId = ZONE_REALM[zoneId];
  if (!realmId || !state.conqueredRealms?.includes(realmId)) return null;
  const status = state.realmStatus?.[realmId] ?? "allied";
  const realm = REALM_TARGETS.find((r) => r.id === realmId);
  const base = HELD_ARRIVAL[status];
  const own = mate && realm?.linkedCompanionId === mate.id && status !== "destroyed" ? SOVEREIGN_HOMECOMING[mate.id] : undefined;
  return own ? `${base}\n\n${own}` : base;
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

// What lies by the road, told by what it is (a seam is ore, a felled tree is timber, a hunter's cache is a creature's
// spoils); `mat` is the item's own name, `place` the region inside a sentence.
type FindText = (place: string, mat: string) => string;
const FIND_TEXTS: Record<"ore" | "timber" | "spoils", FindText[]> = {
  ore: [
    (place, mat) => `Where a stream crosses the road, the water has cut the bank away and laid bare a seam of ${mat}. It comes free with a little work. Upstream, someone has carved a small mark into a stone: a claim, or a warning, and too old to tell which. ${place} is not far now.`,
    (place, mat) => `A rockfall has come down across the road since anyone last walked it, and in the broken face it left, ${mat} shows bright as a cut lip. A few blows of a stone free a fistful. The dust is still settling over the way toward ${inSentence(place)}.`,
    (place, mat) => `An old prospector’s cairn, the kind that marks a claim no one came back to work. Under the top stones, wrapped in oilcloth gone stiff with years, lies a lump of ${mat} the size of two fists. Whoever left it meant to return from ${inSentence(place)}.`,
  ],
  timber: [
    (place, mat) => `A storm has thrown a tree across the road, roots and all, and the split trunk is ${mat}, the true grain showing pale and sweet-smelling where it cracked. With a blade and some patience you can take a fair length before the way toward ${inSentence(place)} is clear.`,
    (place, mat) => `Woodcutters have stacked logs by the roadside and left them to season, then never come back. Under the moss the wood is ${mat}, sound to the heart. A notch cut in each says whose it was; the notches are older than the road’s last repair, and ${inSentence(place)} has forgotten the woodcutters.`,
  ],
  spoils: [
    (place, mat) => `A hunter’s cache, slung high in a tree out of reach of beasts and forgotten there: a bundle of ${mat}, cleaned and bound with gut. The knot is a trapper’s knot from ${inSentence(place)}. It has been hanging there long enough to grow a lichen.`,
    (place, mat) => `A pedlar’s cart lies on its side in the ditch, one wheel gone, the mule long since wandered. Most of the load is ruined, but a sealed jar has rolled clear, and in it, packed in straw, is ${mat}. A tag on the jar is addressed to someone in ${inSentence(place)}.`,
    (place, mat) => `Something fought something here not long ago and neither stayed to finish. Among the trampled grass lie the leavings: ${mat}, enough to be worth the stooping. Whatever won went off toward ${inSentence(place)}, and you would rather not meet it hungry.`,
    (place, mat) => `A waystation shrine, roofless, with a bowl for offerings. Someone has left ${mat} in it, more than an offering needs: a hunter’s thanks for a safe return, by the look of it. You could take it; you could add to it. The wind from ${inSentence(place)} rattles the shrine’s last bell.`,
  ],
};
const findKind = (key: ResourceKey): keyof typeof FIND_TEXTS => {
  const cat = RESOURCES[key]?.category;
  return cat === "Ore" ? "ore" : cat === "Timber" ? "timber" : "spoils";
};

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
      text: `Wedged between the stones of a cairn is a slip of lacquered bamboo, sealed with wax the colour of old blood. Someone hid it here meaning to come back. The seal shows a trail: a riddle, and at its end a casket. Dust has silted into the cracks in the wax.`,
      zoneId: zone.id,
      art,
      choices: [
        { label: "Take the slip", tone: "neutral", trailSlip: tier, msg: "The slip goes into your sleeve. The trail can wait for you." },
        { label: "Leave it for its owner", tone: "right", r: 3, msg: "You set the stones back as they were." },
      ],
    };
  }
  // Mostly the region's ore or timber (a seam, a felled tree); now and then its creatures' spoils.
  const matKey = (SECONDARY[zi] && rng() < 0.7 ? SECONDARY[zi] : zone.material) as ResourceKey;
  const matName = RESOURCES[matKey]?.name ?? matKey.replace(/_/g, " ");
  return {
    id: `walk_find_${zone.id}_${tag(rng)}`,
    kind: "forage",
    title: "Something by the road",
    subtitle: `A find · ${route.road}`,
    text: pick(FIND_TEXTS[findKind(matKey)], rng)(zone.name, matName),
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
  const mood = mate ? moodInForce(state, mate) : undefined;
  if (mate && rng() < (mood ? T.moodMoment : T.mateMoment)) {
    const m = generateWalkMoment(state, mate, undefined, undefined, { noMemory: j.remembered, road: route?.road, mood });
    if (m) return { ...m, id: `walk_with_${mate.id}_${tag(rng)}` };
  }
  if (!route || zi < 0) return generateSpiritWalkEncounter(state);
  const onRoad = { road: route.road, zoneId: j.zoneId };
  const r = rng();
  if (r < T.stele) return steleFind(state, route, j.zoneId, rng);
  if (r < T.stele + T.beast) return beastFind(state, zi, route, rng);
  if (r < T.stele + T.beast + T.find) return roadFind(state, zi, route, rng);
  return generateSpiritWalkEncounter(state, onRoad);
}

// ------------------------------------------------------------------------------------------- li together

/** 3,000 and 10,000 li with someone who has no far scene of their own (far.ts): the road itself, in plain words. */
function farFallback(c: Companion, li: number): RoadMilestone | null {
  if (li !== 3000 && li !== 10000) return null;
  const she = c.gender === "female";
  const p = she ? { they: "she", them: "her", their: "her" } : { they: "he", them: "him", their: "his" };
  const bond = she ? { affection: li === 3000 ? 8 : 9 } : { awe: 3, affection: li === 3000 ? 5 : 6 };
  if (li === 3000) {
    return {
      li,
      title: "Three Thousand Li",
      text: `Three thousand li. ${c.name} does not say it; ${p.they} only stops where the road tops the ridge and looks back the way you have come, as if all of it might be seen from here: every ford, every inn, every argument settled by the next bend. “When we started,” ${p.they} says, “I walked a half-step behind you. I didn’t notice when I stopped.” ${she ? "She" : "He"} sits on the waystone, and after a moment you sit beside ${p.them}, close enough that your shoulders take the same wind. Below, the provinces lie folded in their mist, and somewhere in them are the people who still tell stories about the Sovereign of Cloudpeak, and have no idea that he spends his evenings like this. “They’d never believe it,” ${c.name} says, and sounds pleased about it. “Good. It’s ours.”`,
      choices: [
        { label: "“Every li of it”", tone: "right", r: 2, qi: 56, trust: 7, msg: `${c.name} nodded, as if a thing long suspected had been confirmed, and walked the rest of the way at your side.` },
        { label: "“Then let them wonder”", tone: "demon", d: 2, qi: 58, ...bond, msg: `${c.name} laughed, low and glad, and did not move ${p.their} shoulder from yours until the light went.` },
        { label: "Mark the waystone together", tone: "neutral", qi: 52, affection: 4, trust: 4, stones: 60, msg: "Two marks in the old stone, side by side. The next traveller will wonder whose." },
      ],
    };
  }
  return {
    li,
    title: "Ten Thousand Li",
    text: `Ten thousand li. You know it because ${c.name} knows it: ${p.they} has been quiet since the gate, which is how you can tell. At the high ledge where the road turns home ${p.they} stops, and for a while only the wind speaks. “Ten thousand,” ${p.they} says at last. “That’s the Nine Provinces end to end, and back, and more. I used to think a road was the thing between two places.” ${she ? "Her" : "His"} hand finds your sleeve and holds it, the plain grip of someone who has stopped pretending not to. “It isn’t. It’s this. It was always this.” A breath. “Whatever the Script wrote for me, it never wrote ten thousand li beside you. I walked those myself.” ${she ? "She" : "He"} looks at you, and does not look away. “I’d walk the next ten thousand without being asked.”`,
    choices: [
      { label: "“Then we walk them”", tone: "right", r: 2, qi: 80, trust: 8, msg: `${c.name} laughed, short and surprised, as if the answer were a toll ${p.they} had braced to pay and found waived, and took the first step of the next.` },
      { label: "“You won’t have to be asked”", tone: "demon", d: 2, qi: 84, ...bond, msg: `${c.name} held your sleeve all the way down the mountain, and would not hear a word about letting go.` },
      { label: "Sit on the ledge until dark", tone: "neutral", qi: 76, affection: 5, trust: 5, stones: 120, msg: "You sat until the cold came up out of the stone, and the stars came out over ten thousand li of road." },
    ],
  };
}

/** The next together scene for this companion, if this many li reach it. */
function togetherScene(state: GameState, c: Companion, li: number): SpiritWalkEncounter | null {
  const reached = new Set(state.walkMilestones ?? []);
  const mark = TOGETHER_MILESTONES.filter((m) => li >= m && !reached.has(`${c.id}:${m}`)).pop();
  if (!mark) return null;
  const scene = (WALK_TOGETHER[c.id] ?? []).find((s) => s.li === mark) ?? WALK_TOGETHER_FAR[c.id]?.find((s) => s.li === mark) ?? farFallback(c, mark);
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

/** A moment told (or kept to be read): untold stories and unshown pictures come before it from now on. */
function noteSeen(state: GameState, e: SpiritWalkEncounter): GameState {
  const k = e.seenKey ?? e.templateKey;
  return k && isWalkSeenKey(k) ? { ...state, walkSeen: [...(state.walkSeen ?? []).filter((x) => x !== k), k].slice(-4000) } : state;
}

/** Whether the tales of the road have room for this moment: a few of any kind, more for a scene not seen before. */
function taleFits(state: GameState, e: SpiritWalkEncounter): boolean {
  const n = state.walkTales?.length ?? 0;
  if (n < WALK_JOURNEY_TUNING.talesAny) return true;
  const k = e.seenKey ?? e.templateKey;
  return n < WALK_JOURNEY_TUNING.talesMax && Boolean(e.withId && k && !(state.walkSeen ?? []).includes(k));
}

const isStage = (e: SpiritWalkEncounter) => e.kind === "road" || e.kind === "together";

/** A choice settled, and the state after it. */
export type WalkSettled = ReturnType<typeof settleWalkChoice> & { ev: SpiritWalkEncounter };

export interface StrideResult {
  state: GameState;
  qi: number;
  stones: number;
  /** The encounters this stride brought (in view or waiting). */
  encounters: SpiritWalkEncounter[];
  /** Finds that settled themselves (Auto, walking while away). */
  settled: WalkDigestEntry[];
}

/**
 * What waits for you, when you walk on Auto or away: the moments with the one beside you (and anyone you meet; past
 * the one in view they go into the tales of the road, to read whenever you like), the li together, and a journey's
 * setting out and end. The rest (a find, a creature, a stele, the weather, a
 * waypoint) settles itself and goes into the Road digest (owner, Dec 2026: “not easy to just let it walk and come back”).
 */
export const isWalkMoment = (e: SpiritWalkEncounter) =>
  e.kind === "companion" || e.kind === "together" || e.kind === "fork" || (e.kind === "road" && (Boolean(e.spoils) || e.id.startsWith("walk_depart")));

/** The choice a find settles itself with: the first that is not a dark one. */
const settleIndex = (e: SpiritWalkEncounter) => Math.max(0, e.choices.findIndex((c) => c.tone !== "demon"));

/**
 * One li: Qi (applied), now and then Stones (applied), the day's walking mandate, li together, the journey's stages,
 * and now and then an encounter. `idle`: walking while away (less Qi, no log line for every find); `idle` or `auto`:
 * finds settle themselves (isWalkMoment) and only moments wait.
 */
export function walkStride(
  prev: GameState,
  opts: { idle?: boolean; auto?: boolean; rng?: () => number; tapQi?: number; stonesPerSec?: number; now?: number } = {}
): StrideResult {
  const rng = opts.rng ?? Math.random;
  const now = opts.now ?? Date.now();
  const rates = opts.tapQi === undefined || opts.stonesPerSec === undefined ? calculateEconomyRates(prev) : null;
  const tapQi = opts.tapQi ?? rates!.tapQi;
  const stonesPerSec = opts.stonesPerSec ?? rates!.stonesPerSec;
  const steps = (prev.spiritWalkSteps ?? 0) + 1;
  const rank = walkRank(steps);
  const qi = Math.max(opts.idle ? 2 : 4, Math.round(tapQi * 0.55 * (opts.idle ? WALK_JOURNEY_TUNING.idleQiShare : 1) * (1 + rank.qi)));
  // Now and then a few Stones by the road: a few seconds of your income (never less than 3).
  const stones = rng() < 0.35 ? Math.max(3, Math.round(Math.max(0, stonesPerSec) * 8)) : 0;
  const settle = Boolean(opts.idle || opts.auto);
  let state: GameState = {
    ...prev,
    ...qiGainFields(prev, qi),
    stones: prev.stones + stones,
    spiritWalkSteps: steps,
    dailyQuests: advanceQuestProgress(prev.dailyQuests ?? [], "walk", 1),
  };
  const evs: SpiritWalkEncounter[] = [];

  // Li together, and the scene that marks a hundred, three hundred, a thousand, and on.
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
        log: appendLog(state.log, state.day, `[Spirit Walk] You reached ${inSentence(ZONES.find((z) => z.id === j!.zoneId)?.name ?? "the road’s end")} on foot.`),
      };
      j = null;
    }
    state = { ...state, walkJourney: j };
  } else if (j) {
    state = { ...state, walkJourney: null };
  }

  // Now and then an encounter. Away, or on Auto past the one in view, a companion's moment goes into the tales of the
  // road instead of blocking it; when those are full only a find comes, so no story of theirs is spent unseen.
  const T = WALK_JOURNEY_TUNING;
  const aside = Boolean(opts.idle || (opts.auto && state.activeWalkEvent));
  const waiting = (state.activeWalkEvent ? 1 : 0) + (state.walkQueue?.length ?? 0);
  if ((settle || waiting <= T.queueMax) && walkEncounterDue(prev, steps, rng())) {
    const next = (st: GameState) => (st.walkJourney ? journeyEncounter(st, st.walkJourney, rng) : generateSpiritWalkEncounter(st));
    const kinds = mate && !opts.idle && !waiting && rng() < T.fork ? unseenKinds(state, mate) : [];
    let enc: SpiritWalkEncounter | null = kinds.length ? { ...walkFork(mate!, kinds, state.walkJourney?.zoneId, rng), id: `walk_fork_${tag(rng)}` } : next(state);
    if (aside && enc.kind === "companion" && !taleFits(state, enc)) {
      enc = next({ ...state, walkWith: undefined });
      if (isWalkMoment(enc)) enc = null;
    }
    if (enc) {
      evs.push(enc);
      if (enc.moment === "memory" && state.walkJourney) state = { ...state, walkJourney: { ...state.walkJourney, remembered: true } };
      state = {
        ...state,
        walkLastEncounterAt: steps,
        recentEventIds: enc.templateKey ? remember(state.recentEventIds, enc.templateKey) : state.recentEventIds,
      };
    }
  }
  const settled: WalkDigestEntry[] = [];
  const kept: SpiritWalkEncounter[] = [];
  // Stories told and paintings shown, so the untold and unshown come first (data/walkMoments.ts); only what you see
  // (settled, or in view or waiting) counts as told.
  const seen = (e: SpiritWalkEncounter) => void (state = noteSeen(state, e));
  for (const e of evs) {
    if (settle && !isWalkMoment(e)) {
      seen(e);
      const r = settleWalkChoice(state, e, settleIndex(e), { now, log: false });
      state = r.state;
      settled.push(r.entry);
      continue;
    }
    if (aside && e.kind === "companion") {
      state = { ...state, walkTales: [...(state.walkTales ?? []), e] };
      seen(e);
      continue;
    }
    kept.push(e);
    if (!opts.idle || isStage(e)) state = { ...state, log: appendLog(state.log, state.day, `Spirit Walk (${steps} li): ${e.title}.`) };
  }
  if (settled.length) state = addToDigest(state, settled);
  if (kept.length) {
    const before = new Set([state.activeWalkEvent?.id, ...(state.walkQueue ?? []).map((e) => e.id)]);
    state = deliver(state, kept, isStage);
    const shown = new Set([state.activeWalkEvent?.id, ...(state.walkQueue ?? []).map((e) => e.id)]);
    for (const e of kept) if (shown.has(e.id) && !before.has(e.id)) seen(e);
  }
  return { state, qi, stones, encounters: kept, settled };
}

function addToDigest(state: GameState, entries: WalkDigestEntry[]): GameState {
  const d = state.walkDigest ?? { entries: [], unread: 0 };
  return {
    ...state,
    walkDigest: {
      entries: [...entries.slice().reverse(), ...d.entries].slice(0, WALK_JOURNEY_TUNING.digestMax),
      unread: Math.min(WALK_JOURNEY_TUNING.digestMax, d.unread + entries.length),
    },
  };
}

/** The digest looked at: nothing unread. */
export const readWalkDigest = (state: GameState): GameState =>
  state.walkDigest?.unread ? { ...state, walkDigest: { ...state.walkDigest, unread: 0 } } : state;

/** Walking while away or at other work (stepLifeSkills): strides for the time, in one go, at the pace of your legs. */
export function stepWalkTask(state: GameState, playerMs: number): GameState {
  const task = state.activeTask;
  if (task?.kind !== "walk" || playerMs <= 0) return state;
  const per = walkRank(state.spiritWalkSteps ?? 0).msPerLi;
  const total = task.progressMs + playerMs;
  const strides = Math.min(5000, Math.floor(total / per));
  const rem = strides >= 5000 ? 0 : total - strides * per;
  let s = state;
  if (strides > 0) {
    const rates = calculateEconomyRates(state);
    for (let i = 0; i < strides; i += 1) s = walkStride(s, { idle: true, tapQi: rates.tapQi, stonesPerSec: rates.stonesPerSec }).state;
  }
  return { ...s, activeTask: { kind: "walk", progressMs: Math.max(0, rem) } };
}

// ------------------------------------------------------------------------------------------- choosing

/**
 * A choice made on the road, everything it brings: its rewards grown to your realm and income (walkRewards.ts; bonds
 * as written), the Road journal, a journey's chest, a keepsake, a road now known end to end. Does not move the queue.
 */
export function settleWalkChoice(
  prev: GameState,
  ev: SpiritWalkEncounter,
  idx: number,
  opts: { now?: number; log?: boolean } = {}
): { state: GameState; ch: SpiritWalkChoice; written: SpiritWalkChoice; rewardLine: string; entry: WalkDigestEntry } {
  const now = opts.now ?? Date.now();
  const written = ev.choices[idx] ?? ev.choices[0];
  const ch = scaleWalkChoice(prev, written);
  const bondWith = ch.companionId ? prev.companions.find((c) => c.id === ch.companionId) : undefined;
  const rewardLine = walkRewardLine(ch, {
    skill: (id) => SKILL_DEFS[id]?.name ?? id,
    item: (k) => RESOURCES[k as ResourceKey]?.name ?? CROPS[k as CropKey]?.name ?? k,
    bond: bondWith?.gender === "male" ? "Brotherhood" : "Affection",
  });
  const herbs = { ...prev.herbs };
  for (const [k, n] of Object.entries(ch.herbs ?? {}) as [CropKey, number][]) herbs[k] = (herbs[k] ?? 0) + n;
  const resources = { ...prev.resources };
  for (const [k, n] of Object.entries(ch.resources ?? {}) as [ResourceKey, number][]) resources[k] = (resources[k] ?? 0) + n;
  const companions = ch.companionId
    ? prev.companions.map((c) => {
        if (c.id !== ch.companionId) return c;
        const updated: Companion = {
          ...c,
          affection: clampStat(c.affection + (ch.affection ?? 0)),
          trust: clampStat(c.trust + (ch.trust ?? 0)),
          awe: clampStat(c.awe + (ch.awe ?? 0)),
        };
        updated.romanceStage = computeRomanceStage(updated);
        return updated;
      })
    : prev.companions;
  const msg = walkMessage(personalize(ch.msg));
  let s: GameState = {
    ...prev,
    ...qiGainFields(prev, ch.qi ?? 0),
    stones: prev.stones + (ch.stones ?? 0),
    righteous: prev.righteous + (ch.r ?? 0),
    demon: prev.demon + (ch.d ?? 0),
    herbs,
    resources,
    storyFlags: ch.setFlag && !prev.storyFlags.includes(ch.setFlag) ? [...prev.storyFlags, ch.setFlag] : prev.storyFlags,
    companions,
    log: opts.log === false ? prev.log : appendLog(prev.log, prev.day, `[Spirit Walk] ${msg}${rewardLine ? ` (${rewardLine})` : ""}`),
  };
  // Skill XP through addSkillXp, so a level it crosses is announced and its milestone paid.
  if (ch.skillXp) s = addSkillXp(s, ch.skillXp.skill, ch.skillXp.amount, now);
  s = walkOutcomeExtras(s, ev, ch, now);
  const entry: WalkDigestEntry = {
    title: ev.title,
    kind: ev.kind,
    did: personalize(written.label),
    msg,
    gains: rewardLine,
    ...(ch.qi ? { qi: ch.qi } : {}),
    ...(ch.stones || ev.spoils?.stones ? { stones: (ch.stones ?? 0) + (ev.spoils?.stones ?? 0) } : {}),
    at: now,
  };
  return { state: s, ch, written, rewardLine, entry };
}

/** The encounter in view, chosen: settled, and the next one waiting comes into view. */
export function resolveActiveWalk(prev: GameState, idx: number, now = Date.now()): WalkSettled | null {
  const ev = prev.activeWalkEvent;
  if (!ev || !ev.choices[idx]) return null;
  const r = settleWalkChoice(prev, ev, idx, { now });
  // A path taken at a fork: the scene it leads to comes into view.
  const path = r.written.path;
  const mate = path ? mateOf(r.state) : undefined;
  if (path && mate) {
    const zone = r.state.walkJourney?.zoneId;
    const m = generateWalkMoment(r.state, mate, undefined, undefined, { road: zone ? routeFor(zone)?.road : undefined, mood: path });
    if (m) {
      const scene: SpiritWalkEncounter = { ...m, id: `walk_with_${mate.id}_${tag(Math.random)}` };
      const s = noteSeen(r.state, scene);
      return { ...r, ev, state: { ...s, activeWalkEvent: scene, recentEventIds: scene.templateKey ? remember(s.recentEventIds, scene.templateKey) : s.recentEventIds } };
    }
  }
  const queue = r.state.walkQueue ?? [];
  return { ...r, ev, state: { ...r.state, activeWalkEvent: queue[0] ?? null, walkQueue: queue.slice(1) } };
}

/** A tale of the road read and answered: settled like any moment, and gone from the list. */
export function resolveWalkTale(prev: GameState, id: string, idx: number, now = Date.now()): WalkSettled | null {
  const ev = prev.walkTales?.find((e) => e.id === id);
  if (!ev || !ev.choices[idx]) return null;
  const r = settleWalkChoice(prev, ev, idx, { now });
  return { ...r, ev, state: { ...r.state, walkTales: (r.state.walkTales ?? []).filter((e) => e.id !== id) } };
}

/** What an encounter adds once chosen: Insight, a slip, the Road journal, a journey's chest, a keepsake, a road known. */
function walkOutcomeExtras(state: GameState, ev: SpiritWalkEncounter, ch: SpiritWalkChoice, now: number): GameState {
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
  // A road known end to end (game/walkMastery.ts): its lasting gift starts, and Dao Insight the first time.
  const zoneId = ev.zoneId;
  const f = getWalkFinds(s);
  if (zoneId && !(f.known ?? []).includes(zoneId) && roadProgress(s, zoneId).known) {
    const name = ZONES.find((z) => z.id === zoneId)?.name ?? "the road";
    s = {
      ...s,
      insightPoints: (s.insightPoints ?? 0) + ROAD_MASTERY_TUNING.insight,
      walkFinds: { ...f, known: [...(f.known ?? []), zoneId] },
      log: appendLog(s.log, s.day, `[Spirit Walk] You know the road to ${inSentence(name)} end to end: every stele read, every creature seen (+${ROAD_MASTERY_TUNING.insight} Dao Insight).`),
    };
  }
  return s;
}

/** Kept for callers that settle and move on in one go (the next waiting encounter comes into view). */
export function applyWalkOutcome(state: GameState, ev: SpiritWalkEncounter, ch: SpiritWalkChoice, now = Date.now()): GameState {
  const s = walkOutcomeExtras(state, ev, ch, now);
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
