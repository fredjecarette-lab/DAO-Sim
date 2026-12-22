// A recruit or tale step's text as it reads after a main-story choice (types/companionStory.ts RecruitStepVariant,
// BondStepVariant). The first variant whose story flag is set wins; the fields it leaves out keep the base text.
// Read wherever a step's text is resolved: getCompanionRecruitSteps (companionsRoster.ts), getCompanionBondQuest
// (storyQuests.ts) and getArrivalScene (guidedDialogue.ts).

import { pastRevealed } from "./reveal";
import type { GameState } from "../types/game";

/**
 * A variant keyed on this flag applies once the court knows who he was (game/reveal.ts pastRevealed, after ch9_b6),
 * so a step can be written twice: a pre-reveal version that only hints, and the open one.
 */
export const PAST_REVEALED = "past_revealed";

/** A variant keyed on `joined_<id>` applies once that companion has joined the sect (a tale step that names her). */
export const joinedFlag = (id: string) => `joined_${id}`;

/**
 * The story's flags for choosing a variant, with PAST_REVEALED once the reveal has happened and `joined_<id>` for
 * every companion who has joined (a step can name a co-star only once you have met them, data/companions/costars.ts).
 */
export function textFlags(
  state: Pick<GameState, "storyFlags" | "storyChapterIndex" | "storyBeatIndex"> & { companions?: Pick<GameState["companions"][number], "id" | "recruited">[] }
): string[] {
  const flags = [...(state.storyFlags ?? [])];
  if (pastRevealed(state)) flags.push(PAST_REVEALED);
  for (const c of state.companions ?? []) if (c.recruited) flags.push(joinedFlag(c.id));
  return flags;
}

type Varied = { variants?: ({ flag: string } & object)[] };

/** The step with its first matching variant laid over it (the step itself when none matches). */
export function withStepVariant<T extends Varied>(step: T, flags: readonly string[] | undefined): T {
  const v = flags && step.variants?.find((x) => flags.includes(x.flag));
  if (!v) return step;
  const { flag: _flag, ...text } = v as { flag: string } & Record<string, unknown>;
  const set = Object.fromEntries(Object.entries(text).filter(([, s]) => typeof s === "string" && s.length > 0));
  return { ...step, ...set };
}

/** A text with flag-keyed alternatives (first set flag wins). */
export function variedText(text: string, variants: { flag: string; text: string }[] | undefined, flags: readonly string[] | undefined): string {
  const v = flags && variants?.find((x) => flags.includes(x.flag));
  return v ? v.text : text;
}
