import { installNameVariables } from "../../game/playerName";
// All companion story packs, keyed by companion id.
import type { CompanionMoment, CompanionStoryPack, CompanionTalk, LivingTogetherPack } from "../../types/companionStory";
import { PAIR_ARCS_A } from "./pairArcsA";
import { PAIR_ARCS_B } from "./pairArcsB";
import { PACKS as A } from "./packA";
import { PACKS as B } from "./packB";
import { PACKS as C } from "./packC";

export const COMPANION_PACKS: Record<string, CompanionStoryPack> = Object.fromEntries(
  [...A, ...B, ...C].map((p) => [p.id, p])
);

/**
 * Her last main talk is written as the eve of milestone 5 ("tomorrow, before everyone…"), so the
 * ceremony waits until it has been heard. Only where t10's chain has no chapter gate later than
 * her own chapter and whose narration names no one who might not have joined (so it never
 * waits on a co-star): the ceremony is delayed by a day at most (see scripts/narrative/eves.ts).
 */
// Also the ceremony-eve t10s of the sect: the wait is at most until her chapter's reaction talks (strict order), and
// their narration names no co-star by full name, so a companion never recruited can't hold the ceremony back.
const EVE_OF_THE_CEREMONY = [
  "qingcheng", "zhaolinyu", "xuanji", "qinshuang", "yingxue", "lengshuang", "huaqing", "chiyue",
  "liuqing", "baizhan", "yaoling", "xiuyin", "guwen", "yanfeiyan", "mingyue", "meiying", "shenyi", "qingmo",
];
for (const id of EVE_OF_THE_CEREMONY) {
  const m5 = COMPANION_PACKS[id]?.milestones.find((m) => m.stageNum === 5);
  if (m5) m5.reqTalk = `${id}_t10`;
}

export function getCompanionPack(id: string): CompanionStoryPack | undefined {
  return COMPANION_PACKS[id];
}

export { COURT_SCENES } from "./courtScenes";

/**
 * Authored conversations per companion id, in the order they are offered:
 * past-life echoes (only after a rebirth), her main story, then "life together".
 * The big talk files load in the background after start-up (loadCompanionTalks), so the
 * game opens fast on phones; until then generic talks play.
 */
export const COMPANION_TALKS: Record<string, CompanionTalk[]> = {};
/** Everyday moments per companion (filled by loadCompanionTalks). */
export const COMPANION_MOMENTS: Record<string, CompanionMoment[]> = {};
/** Living Together: hangouts, closeness scenes and reactions per companion (filled by loadCompanionTalks). */
export const COMPANION_LIVING: Record<string, LivingTogetherPack> = {};
/** Breakthrough congratulations per companion, by band (filled by loadCompanionTalks). */
export const BREAKTHROUGH_NOTES: Record<string, import("./breakthroughNotes").BreakthroughNote[]> = {};
/** Reaction note variants per companion (filled by loadCompanionTalks). */
export const REACTION_NOTES: Record<string, import("./reactionNotes").ReactionNote[]> = {};
/** Samsara echoes (filled by loadCompanionTalks). */
export const ECHO_ARRIVALS: Record<string, string> = {};
export const CHAPTER_ECHOES: Record<number, string> = {};
/** Later lives' openings of a chapter (second and third time round), merged from echoes.ts. */
export const CHAPTER_ECHO_CYCLES: Record<number, [string, string]> = {};

let talksLoading: Promise<void> | null = null;
export function loadCompanionTalks(): Promise<void> {
  if (!talksLoading) {
    talksLoading = Promise.all([
      import("./talksA"),
      import("./talksB"),
      import("./talksC"),
      import("./lifeA"),
      import("./lifeB"),
      import("./lifeC"),
      import("./echoes"),
      Promise.all([import("./lifeD"), import("./lifeE"), import("./lifeF"), import("./lifeG"), import("./lifeH")]),
      Promise.all([import("./momentsA"), import("./momentsB"), import("./momentsC"), import("./momentsD")]),
      Promise.all([
        import("./livingA"), import("./livingB"), import("./livingC"), import("./livingD"),
        import("./livingE"), import("./livingF"), import("./livingG"), import("./livingH"),
      ]),
      import("./breakthroughNotes"),
      import("./reactionNotes"),
    ]).then(([a, b, c, la, lb, lc, e, more, moments, living, notes, reactions]) => {
      Object.assign(BREAKTHROUGH_NOTES, notes.BREAKTHROUGH_NOTES);
      Object.assign(REACTION_NOTES, reactions.REACTION_NOTES);
      for (const m of moments) Object.assign(COMPANION_MOMENTS, m.MOMENTS);
      for (const l of living) for (const p of l.LIVING) COMPANION_LIVING[p.companionId] = p;
      const ECHO_TALKS = e.ECHO_TALKS;
      Object.assign(ECHO_ARRIVALS, e.ECHO_ARRIVALS);
      Object.assign(CHAPTER_ECHOES, e.CHAPTER_ECHOES);
      Object.assign(CHAPTER_ECHO_CYCLES, e.CHAPTER_ECHO_CYCLES);
      const main: Record<string, CompanionTalk[]> = { ...a.TALKS, ...b.TALKS, ...c.TALKS };
      const life: Record<string, CompanionTalk[]> = Object.assign(
        {},
        la.LIFE_TALKS,
        lb.LIFE_TALKS,
        lc.LIFE_TALKS,
        ...more.map((m) => m.LIFE_TALKS)
      );
      const ids = new Set([...Object.keys(main), ...Object.keys(life), ...Object.keys(ECHO_TALKS)]);
      for (const id of ids) COMPANION_TALKS[id] = [...(ECHO_TALKS[id] ?? []), ...(main[id] ?? []), ...(life[id] ?? [])];
      // The Sovereign's name in these texts is a variable (see game/playerName.ts).
      for (const root of [COMPANION_TALKS, COMPANION_MOMENTS, COMPANION_LIVING, ECHO_ARRIVALS, CHAPTER_ECHOES, CHAPTER_ECHO_CYCLES]) installNameVariables(root);
    });
  }
  return talksLoading;
}

export const PAIR_ARCS = [...PAIR_ARCS_A, ...PAIR_ARCS_B];

export { REACH_OUTS } from "./reachOuts";
export { JOINT_SCENES } from "./jointScenes";
