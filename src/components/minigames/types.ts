// Shared minigame contracts. To add a new minigame:
//   1. Create a component that takes MinigameProps and calls onComplete once.
//   2. Register it in MINIGAMES (registry.ts) under a new id.
//   3. Open it via <MinigameHost id="your-id" ... /> from any screen.

export type MinigameId =
  | "cultivate"
  | "craft"
  | "garden"
  | "build"
  | "spar"
  | "tribulation"
  | "mine"
  | "chop"
  | "forage"
  | "fish"
  | "hunt"
  | "breath"
  | "comprehend"
  | "tribFire"
  | "tribWind";

export interface MinigameResult {
  success: boolean;
  /** 0..1, how well it went (1 = perfect). */
  quality: number;
  /** Short line shown on the result card, e.g. "Released in the golden zone". */
  detail: string;
  /** Optional numbers a caller may need (e.g. tribulation: blocked / missed). */
  stats?: Record<string, number>;
}

export interface CraftIngredient {
  id: string;
  name: string;
  /** Ink glyph shown when the ingredient has no item art (e.g. 火 for Spirit Flame). */
  icon: string;
  /** The real item, so its art shows (crop, resource…). */
  art?: { kind: import("../ui").ItemKind; key: string };
}

export interface MinigameParams {
  /** Craft: the correct order of ingredients. */
  sequence?: CraftIngredient[];
  /** Craft: what they go into, when it is not the cauldron (“the pot”). */
  vessel?: string;
  /** Craft: wrong ingredients mixed in. */
  decoys?: CraftIngredient[];
  /** Difficulty 0..1 scales speed / window sizes. */
  difficulty?: number;
  /** Tribulation (lightning / fire / wind): number of bolts, sparks or gusts. */
  bolts?: number;
}

export interface MinigameProps {
  params?: MinigameParams;
  onComplete: (result: MinigameResult) => void;
}
