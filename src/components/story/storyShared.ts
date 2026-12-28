// Shared helpers for the main story's screens (Cultivate tile, story scroll, Chronicle, Journal).
import { BUILDING_SHORT_NAME } from "../../data/sectBuildings";
import { BUILDINGS, REALMS, calculateEconomyRates } from "../../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import {
  MAIN_STORY_CHAPTERS,
  evaluateStoryObjective,
  storyObjectiveProgress,
  promisedStoryStones,
  storyRestLeft,
  type StoryConditionStatus,
  type StoryObjectiveStatus,
} from "../../data/storyQuests";
import { artFor } from "../../data/artRegistry";
import { gateGapMs } from "../../data/companionsRoster";
import { hallWorkMult } from "../../data/sectBuildings";
import { domainArt } from "../world/art";
import { DEED_WORDS, type StoryDeed } from "../../game/storyUnlocks";
import { withCoda } from "../../game/storyCodas";
import type { Companion, GameState, MainStoryBeatDef, MainStoryChapterDef, ResourceKey, StoryObjectiveType } from "../../types/game";

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
export const roman = (n: number) => ROMAN[n - 1] ?? String(n);
/** A chapter's name without its number (“Chapter II · The Exiled Genius” → “The Exiled Genius”). */
export const chapterName = (c: MainStoryChapterDef) => c.title.replace(/^Chapter [IVXLC]+ · /, "");

/** Short names for a scene's conditions, shown under the objective bar and on the slip. */
const OBJECTIVE_NAMES: Record<StoryObjectiveType, string> = {
  realm: "Realm",
  power: "Power",
  building: "Hall level",
  recruited: "Companions",
  forged: "Artifacts",
  scribed: "Scrolls",
  brewed: "Pills brewed",
  harvested: "Herbs harvested",
  meditates: "Meditations",
  chats: "Conversations",
  conquered: "Domains",
  groves: "Groves cleared",
  gather_level: "Gathering level",
  affection: "Best affection",
  layer: "Layers climbed",
  acupoints: "Acupoints",
  life_total: "Life skill total",
  heart_demons: "Heart Demons",
  bond: "Affection",
  flag: "Story mark",
  combat_level: "Combat Lv.",
  bond_scenes: "Bond scenes",
  did: "Done",
};

/** A condition's short name ("Acupoints", "Grand Mountain Gate", "Lin Yue affection"). */
export function conditionName(c: Pick<StoryConditionStatus, "objectiveType" | "targetId">, game: GameState): string {
  const who = () => game.companions.find((x) => x.id === c.targetId);
  // The hall as the Sect map and its own page name it (“Training Grounds”, not the deed's “Celestial Martial Arena”).
  if (c.objectiveType === "building")
    return BUILDING_SHORT_NAME[c.targetId ?? ""] ?? BUILDINGS.find((b) => b.id === c.targetId)?.name ?? OBJECTIVE_NAMES.building;
  if (c.objectiveType === "bond") {
    const x = who();
    return `${x?.name ?? ""} ${x?.gender === "male" ? "brotherhood" : "affection"}`.trim();
  }
  if (c.objectiveType === "bond_scenes" && c.targetId) return `Bond scenes with ${who()?.name ?? "her"}`;
  if (c.objectiveType === "did") return DEED_WORDS[c.targetId as StoryDeed] ?? OBJECTIVE_NAMES.did;
  return OBJECTIVE_NAMES[c.objectiveType];
}

/** "Reach Golden Core, Layer 3" for a layer count (realm × 9 + layer). */
const layerWords = (n: number) => {
  const realm = Math.max(0, Math.floor((n - 1) / 9));
  const layer = n - realm * 9;
  return `${REALMS[realm]?.name ?? "the next realm"}${layer >= 9 ? " Peak (Layer 9)" : `, Layer ${layer}`}`;
};

/**
 * A condition's count as shown. A layer goal is kept as realm × 9 + layer, so “Reach Qi Condensation I, Layer 5”
 * printed “10/14” with its bar at 70% on the first second: show the layers of the realm it names instead (“1/5”).
 */
export function shownCount(c: Pick<StoryConditionStatus, "objectiveType" | "current" | "target" | "from">): { current: number; target: number } {
  if (c.from != null) return { current: Math.max(0, Math.min(c.current, c.target) - c.from), target: c.target - c.from };
  if (c.objectiveType !== "layer") return { current: Math.min(c.current, c.target), target: c.target };
  const floor = Math.max(0, Math.floor((c.target - 1) / 9)) * 9;
  return { current: Math.max(0, Math.min(c.current, c.target) - floor), target: c.target - floor };
}

/** A condition in words, from its numbers (used when `more` raised it past the authored words). */
export function conditionWords(c: StoryConditionStatus, game: GameState): string {
  const t = c.target.toLocaleString();
  // Fresh progress asked of a lifetime count (“Brew 3 more pills”).
  const left = c.from != null ? c.target - c.from : null;
  switch (c.objectiveType) {
    case "realm":
      return `Break through to ${REALMS[c.target]?.name ?? "the next realm"}`;
    case "layer":
      return `Reach ${layerWords(c.target)}`;
    case "acupoints":
      return `Open ${t} acupoints`;
    case "life_total":
      return `Raise your life skills to a combined level ${t}`;
    case "combat_level":
      return `Reach Combat Lv.${t}`;
    case "bond_scenes":
      return c.targetId ? `Share ${t} bond scenes with ${game.companions.find((x) => x.id === c.targetId)?.name ?? "her"}` : `Share ${t} bond scenes in all`;
    case "building":
      return `Raise the ${conditionName(c, game)} to Lv.${t}`;
    case "chats":
      return left != null ? `Hold ${left} more ${left === 1 ? "conversation" : "conversations"}` : `Hold ${t} conversations in total`;
    case "groves":
      return left != null ? `Fell ${left} more ${left === 1 ? "grove beast" : "grove beasts"}` : `Fell ${t} grove beasts in total`;
    case "brewed":
      return left != null ? `Brew ${left} more ${left === 1 ? "pill" : "pills"}` : `Brew ${t} pills in total`;
    case "forged":
      return left != null ? `Forge ${left} more ${left === 1 ? "artifact" : "artifacts"}` : `Forge ${t} artifacts in total`;
    case "harvested":
      return left != null ? `Harvest ${left} more ${left === 1 ? "herb" : "herbs"}` : `Harvest ${t} herbs in total`;
    case "meditates":
      return left != null ? `Meditate ${left} more ${left === 1 ? "time" : "times"}` : `Meditate ${t} times`;
    case "recruited":
      return `Recruit ${t} companions`;
    case "bond": {
      const x = game.companions.find((y) => y.id === c.targetId);
      return `Reach ${t} ${x?.gender === "male" ? "brotherhood" : "affection"} with ${x?.name ?? "her"}`;
    }
    case "did":
      // A deed is done or not: its words carry no number (“… and Wear a piece of forged gear 1”).
      return conditionName(c, game);
    default:
      return `${conditionName(c, game)} ${t}`;
  }
}

const VERB = /^(Break|Reach|Open|Raise|Share|Hold|Win|Fell|Brew|Forge|Harvest|Meditate|Recruit|Wear|Grow|Host|Refine|Finish|Learn|Train|Walk|Take|Choose|Plant|Tend|Greet|Talk|Spend|Read|Send|Fund|Give|Set|Start|Visit|Offer|Temper|Gather|Cook|Scribe|Hunt|Answer|Seek) /;

/**
 * What the scene asks, in words: the authored line, or (when a goal asks for fresh progress past its authored
 * target, `more`) a line written from the targets in force, so it never names a goal already passed.
 */
export function objectiveText(beat: MainStoryBeatDef, status: Pick<StoryObjectiveStatus, "conditions">, game: GameState): string {
  if (!status.conditions.some((c) => c.raised)) return beat.objectiveLabel;
  const parts = status.conditions.map((c, i) => {
    const w = conditionWords(c, game);
    // "… and open 10 acupoints" (a verb goes lower case after the first; a name keeps its capital).
    return i > 0 && VERB.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w;
  });
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : parts[0];
}

/** Every condition of the scene with a short name, for the lists under the objective bar. */
export function sceneConditions(beat: MainStoryBeatDef, game: GameState, playerPower: number) {
  return evaluateStoryObjective(beat, game, playerPower).conditions.map((c) => ({ ...c, name: conditionName(c, game) }));
}

/** The extra conditions (`also`) with their progress. */
export function extraConditions(beat: MainStoryBeatDef, game: GameState, playerPower: number) {
  return sceneConditions(beat, game, playerPower).slice(1);
}

/**
 * When the beat waits on recruits, when the next guest reaches the gate (they come one at a time: Mountain Gate
 * GATE_TUNING), or that one is already waiting there. Null when recruits are not what holds the story up.
 */
export function recruitWait(beat: MainStoryBeatDef, game: GameState, playerPower: number): string | null {
  return recruitHint(beat, game, playerPower)?.text ?? null;
}

/**
 * recruitWait with the one case the player can act on now: a guest already waiting at the gate
 * (`atGate`), shown as a “Greet at the Gate ›” link that jumps to the Sect's gate.
 */
export function recruitHint(beat: MainStoryBeatDef, game: GameState, playerPower: number): { text: string; atGate: boolean } | null {
  const text = recruitWaitText(beat, game, playerPower);
  return text ? { text, atGate: text === GUEST_AT_GATE } : null;
}

const GUEST_AT_GATE = "A guest is waiting at the Mountain Gate";

function recruitWaitText(beat: MainStoryBeatDef, game: GameState, playerPower: number): string | null {
  // Goals met, the story resting after the last scene (data/storyQuests.ts STORY_REST_MS).
  const rest = storyRestLeft(game);
  if (rest > 0 && evaluateStoryObjective(beat, game, playerPower).conditions.every((c) => c.met)) {
    const min = Math.ceil(rest / 60_000);
    return `The tale resumes in ${min < 60 ? `${min} min` : "an hour"}`;
  }
  const conds = [{ objectiveType: beat.objectiveType, target: beat.target, targetId: beat.targetId }, ...(beat.also ?? [])];
  const need = conds.find((c) => c.objectiveType === "recruited" && storyObjectiveProgress("recruited", undefined, game, playerPower) < c.target);
  if (!need) return null;
  const arrivals = game.gateArrivals ?? {};
  const waiting = game.companions.some((c) => arrivals[c.id] != null && !c.recruited && !c.staysInDomain);
  if (waiting) return GUEST_AT_GATE;
  const times = Object.values(arrivals);
  const due = times.length ? Math.max(...times) + gateGapMs(times.length, hallWorkMult(game, "grand_gate")) - Date.now() : 0;
  if (due <= 60_000) return "A guest is on the road to Cloudpeak";
  const hours = Math.ceil(due / 3600_000);
  return hours <= 1 ? "The next guest arrives within the hour" : `The next guest arrives in about ${hours} hours`;
}

/** The scene's Stones: what the current scene promised when it began, a later one as reckoned now (data/storyQuests.ts). */
export const sceneStones = (beat: MainStoryBeatDef, game: GameState) => promisedStoryStones(beat, game, calculateEconomyRates(game).stonesPerSec);

export function rewardLine(beat: MainStoryBeatDef, game: GameState): string {
  return [
    `+${beat.rewardInsight} Insight`,
    `+${sceneStones(beat, game).toLocaleString()} Stones`,
    ...Object.entries(beat.rewardResources ?? {}).map(([k, n]) => `+${n} ${RESOURCES[k as ResourceKey].name}`),
    ...Object.entries(beat.rewardScrolls ?? {}).map(([k, n]) => `+${n} ${SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k}`),
  ].join(" · ");
}

/** The scene's narration as your earlier choices left things (its first `variants` entry whose flag is set), and,
 *  given the game, the coda your reign adds to it (game/storyCodas.ts: consort, realm queens, violet threads…). */
export function beatNarration(beat: MainStoryBeatDef, flags: readonly string[], game?: GameState): string {
  const told = beat.variants?.find((v) => flags.includes(v.flag))?.narrator ?? beat.narrator;
  return game ? withCoda(beat.id, told, game) : told;
}

/** A choice's words without an older "[Immortal] " path tag (the seal shows the path). */
export const choiceWords = (label: string) => label.replace(/^\[[^\]]+\]\s*/, "");

export interface CurrentStory {
  chapter: MainStoryChapterDef;
  beat: MainStoryBeatDef;
  progress: StoryObjectiveStatus;
}

/** Where the main story stands, or null once all twelve chapters are written. */
export function currentStory(game: GameState, playerPower: number): CurrentStory | null {
  const chapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex];
  const beat = chapter?.beats[game.storyBeatIndex];
  if (!chapter || !beat) return null;
  return { chapter, beat, progress: evaluateStoryObjective(beat, game, playerPower) };
}

export interface ChronicleScene {
  chapter: MainStoryChapterDef;
  beat: MainStoryBeatDef;
  /** The choice made, when known (recorded from Nov 2026 on, or recovered from a story mark). */
  choice?: { label: string; outcomeText: string; index: number };
  /** A choice was made but which one wasn't recorded (scenes played before the Chronicle existed). */
  choiceUnknown?: boolean;
}

/**
 * Every scene already lived, in order, for the Chronicle. Choices come from GameState.storyLog
 * (recorded as you play); for scenes played before it existed, a choice whose story mark is in
 * storyFlags is recovered, otherwise the scene shows without it.
 */
export function chronicleScenes(game: GameState): ChronicleScene[] {
  const log = new Map((game.storyLog ?? []).map((e) => [e.beatId, e]));
  const out: ChronicleScene[] = [];
  MAIN_STORY_CHAPTERS.forEach((chapter, ci) => {
    if (ci > game.storyChapterIndex) return;
    chapter.beats.forEach((beat, bi) => {
      if (ci === game.storyChapterIndex && bi >= game.storyBeatIndex) return;
      let choice: ChronicleScene["choice"];
      let choiceUnknown = false;
      if (beat.choices?.length) {
        const rec = log.get(beat.id);
        const byLog = rec?.choice !== undefined ? beat.choices[rec.choice] : undefined;
        const byFlag = beat.choices.find((c) => c.setFlag && game.storyFlags.includes(c.setFlag));
        const picked = byLog ?? byFlag;
        if (picked) choice = { label: choiceWords(picked.label), outcomeText: picked.outcomeText, index: beat.choices.indexOf(picked) };
        else choiceUnknown = true;
      }
      out.push({ chapter, beat, choice, choiceUnknown });
    });
  });
  return out;
}

// --- Pictures for the story ---------------------------------------------------------------

/** Where each chapter is set: chapters II to XI take place in the ten domains, in order. */
const CHAPTER_DOMAIN: Record<string, string> = {
  ch2_exiled_genius: "azure_mist_valley",
  ch3_lotus_and_lantern: "crimson_lotus_gorge",
  ch4_golden_ledger: "jade_merchant_city",
  ch5_bamboo_and_cauldron: "emerald_bamboo_sanctuary",
  ch6_frost_crown: "frostveil_domain",
  ch7_ash_and_iron: "ashen_blade_wastes",
  ch8_velvet_throne: "velvet_abyss_citadel",
  ch9_upper_tribunal: "immortal_citadel",
  ch10_starfall_oracle: "starfall_celestial_court",
  ch11_crimson_eclipse: "crimson_eclipse_abyss",
};

/** Paintings already in the game that suit each chapter, until its own painting arrives. */
const IMG = "/src/assets/images/";
const CHAPTER_STAND_IN: Record<string, string> = {
  ch1_ashes_of_cloudpeak: `${IMG}bldg_gate_ruins_1795075698551.webp`,
  ch2_exiled_genius: `${IMG}bldg_arena_grand_1794998418231.webp`,
  ch3_lotus_and_lantern: `${IMG}pavilion_lantern_hall_1794843101470.webp`,
  ch4_golden_ledger: `${IMG}bldg_pavilion_grand_1794998418477.webp`,
  ch5_bamboo_and_cauldron: `${IMG}bldg_alchemy_ruins_1794998414203.webp`,
  ch6_frost_crown: `${IMG}bldg_shadow_grand.webp`,
  ch7_ash_and_iron: `${IMG}bldg_forge_grand_1795076763625.webp`,
  ch8_velvet_throne: `${IMG}sect_village_vista_1794841687084.webp`,
  ch9_upper_tribunal: `${IMG}bldg_gate_grand_1795075700249.webp`,
  ch10_starfall_oracle: `${IMG}bldg_talisman_grand.webp`,
  ch11_crimson_eclipse: `${IMG}expedition_dragon_inkwash_1794843255056.webp`,
  ch12_pen_of_heaven: `${IMG}bldg_archive_grand.webp`,
};

/**
 * The picture for a chapter: its own painting (chapters/<id>), else the painting of the domain it is
 * set in, else a fitting painting the game already has. Always returns one.
 */
export function chapterArt(chapterId: string): string {
  const domain = CHAPTER_DOMAIN[chapterId];
  return (
    artFor("chapters", chapterId) ??
    (domain ? domainArt(domain) : undefined) ??
    CHAPTER_STAND_IN[chapterId] ??
    CHAPTER_STAND_IN.ch1_ashes_of_cloudpeak
  );
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const sceneCast = new Map<string, string[]>();

/**
 * The companions a scene is about: everyone named in its title or narration (by personal name, so
 * “Demoness Chi Lian” is found as “Chi Lian”), in the order they appear, at most three.
 */
export function sceneCompanions(beat: MainStoryBeatDef, companions: Companion[]): Companion[] {
  let ids = sceneCast.get(beat.id);
  if (!ids) {
    const text = `${beat.title} ${beat.narrator}`;
    ids = companions
      .map((c) => {
        const personal = c.name.split(" ").slice(-2).join(" ");
        const m = new RegExp(`(^|[^\\p{L}'])${escapeRe(personal)}(?![\\p{L}])`, "u").exec(text);
        return { id: c.id, at: m ? m.index : -1 };
      })
      .filter((x) => x.at >= 0)
      .sort((a, b) => a.at - b.at)
      .slice(0, 3)
      .map((x) => x.id);
    sceneCast.set(beat.id, ids);
  }
  return ids.map((id) => companions.find((c) => c.id === id)).filter((c): c is Companion => Boolean(c));
}

/** A key moment's own CG (art/gemini/story/<beat id>: every scene with a stance choice and each chapter's
 *  finale), else the chapter's painting. */
export function storyArt(chapterId: string, beatId?: string): string {
  return (beatId ? artFor("story", beatId) : undefined) ?? chapterArt(chapterId);
}
export const hasStoryArt = (beatId?: string) => Boolean(beatId && artFor("story", beatId));
