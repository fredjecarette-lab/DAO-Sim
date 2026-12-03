// Working side by side (game/workTogether.ts): each companion's favoured craft, what they say when you ask them to
// work beside you, two small scenes that come with the hours you share at it, and the keepsake you make together.
import type { IdleSkillId } from "../../types/game";

export interface WorkScene {
  /** 2–6 words. */
  title: string;
  /** 90–160 words, second person (“you”), present tense; {name} for the player. */
  text: string;
}

export interface WorkTogetherDef {
  craft: IdleSkillId;
  /** What they say when you ask them to work beside you (one line, 6–20 words). */
  join: string;
  /** After two hours together at their craft, and after ten. */
  scenes: [WorkScene, WorkScene];
  /** What the two of you make together (after the second scene): a Collection Log slot. */
  keepsake: { name: string; line: string };
}
