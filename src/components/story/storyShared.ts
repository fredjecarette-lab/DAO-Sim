// Shared helpers for the main story's screens (Cultivate tile, story scroll, Chronicle, Journal).
import { BUILDINGS } from "../../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { MAIN_STORY_CHAPTERS, evaluateStoryObjective, storyObjectiveProgress } from "../../data/storyQuests";
import type { GameState, MainStoryBeatDef, MainStoryChapterDef, ResourceKey, StoryObjectiveType } from "../../types/game";

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
export const roman = (n: number) => ROMAN[n - 1] ?? String(n);

/** Short names for a beat's extra conditions (`also`), shown under the objective bar. */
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
};

export function extraConditions(beat: MainStoryBeatDef, game: GameState, playerPower: number) {
  return (beat.also ?? []).map((c) => {
    const current = storyObjectiveProgress(c.objectiveType, c.targetId, game, playerPower);
    const name =
      c.objectiveType === "building"
        ? BUILDINGS.find((b) => b.id === c.targetId)?.name ?? OBJECTIVE_NAMES.building
        : c.objectiveType === "bond"
          ? `${game.companions.find((x) => x.id === c.targetId)?.name ?? ""} affection`.trim()
          : OBJECTIVE_NAMES[c.objectiveType];
    return { name, current: Math.min(current, c.target), target: c.target, met: current >= c.target };
  });
}

export function rewardLine(beat: MainStoryBeatDef): string {
  return [
    `+${beat.rewardInsight} Insight`,
    `+${beat.rewardStones.toLocaleString()} Stones`,
    ...Object.entries(beat.rewardResources ?? {}).map(([k, n]) => `+${n} ${RESOURCES[k as ResourceKey].name}`),
    ...Object.entries(beat.rewardScrolls ?? {}).map(([k, n]) => `+${n} ${SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k}`),
  ].join(" · ");
}

export interface CurrentStory {
  chapter: MainStoryChapterDef;
  beat: MainStoryBeatDef;
  progress: { current: number; target: number; met: boolean };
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
  choice?: { label: string; outcomeText: string };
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
        if (picked) choice = { label: picked.label, outcomeText: picked.outcomeText };
        else choiceUnknown = true;
      }
      out.push({ chapter, beat, choice, choiceUnknown });
    });
  });
  return out;
}
