// How to play, for the games of the table (owner, 31 Dec 2026: “do we have a how to play section? If you don’t know shogi?”).
// A goal, a few things to see, one piece of true advice. Drawn with the real pieces by components/table/games/RulesSheet.tsx
// (`art` names the drawing). `{her}` is whoever sits across from you. Keep it to what our own rules do (src/game/tableGames).
import type { ShogiKind, ShogiSize } from "../../game/tableGames/shogi";
import type { TableGame } from "./types";

export type RuleArt =
  | "tiles-pair" | "tiles-free" | "tiles-worth"
  | "shogi-pieces" | "shogi-take" | "shogi-turn" | "shogi-check" | "shogi-cross"
  | "four-drop" | "four-line"
  | "dr-step" | "dr-jump" | "dr-king"
  | "crane-tap" | "crane-flights"
  | "pitch-draw" | "pitch-worth";

export interface TableRule {
  art: RuleArt;
  head: string;
  text: string;
  /** The drawing above the words, the whole width. */
  wide?: boolean;
}
export interface TableRules {
  goal: string;
  rules: TableRule[];
  tip: string;
}

/** How each piece goes, in a few words (its dots say the same). */
export const SHOGI_HOW: Record<ShogiKind, string> = {
  K: "one step, any way",
  G: "one step, but not diagonally back",
  S: "one step, ahead or diagonally",
  B: "diagonally, any distance",
  R: "straight, any distance",
  P: "one step ahead",
  E: "one step, diagonally",
  J: "one step, straight",
  "+S": "one step, but not diagonally back",
  "+P": "one step, but not diagonally back",
  "+B": "diagonally any distance, or one step straight",
  "+R": "straight any distance, or one step diagonally",
};

const TAKE: TableRule = { art: "shogi-take", head: "What you take is yours", text: "It waits below the board. Instead of a move, tap it and set it down on any lit square." };
const CHECK: TableRule = { art: "shogi-check", head: "A red king is in danger", text: "Only the moves that save it are open to you." };

const SHOGI: Record<ShogiSize, TableRules> = {
  little: {
    goal: "Corner {her}’s king, so that no move saves it.",
    rules: [
      { art: "shogi-pieces", wide: true, head: "The dots show the way", text: "Each dot on a piece is a step it can take. Tap one of yours, and the squares it can reach light up." },
      { art: "shogi-cross", head: "Or walk across", text: "Your own king wins too, on the far row, if nothing can take it there." },
      TAKE,
      { art: "shogi-turn", head: "The far row turns a Pawn", text: "From then on it steps any way but diagonally back." },
      CHECK,
    ],
    tip: "A piece in your hand can land right beside the king. Keep one for the end.",
  },
  court: {
    goal: "Corner {her}’s king, so that no move saves it.",
    rules: [
      { art: "shogi-pieces", wide: true, head: "The dots show the way", text: "A small dot is one step; a large pale one goes on as far as the way is clear. Tap a piece of yours, and its squares light up." },
      TAKE,
      { art: "shogi-turn", head: "The far row turns a piece", text: "Pawn and Silver step like a Gold; Rook and Bishop gain a step the other ways." },
      CHECK,
    ],
    tip: "Two of your Pawns never stand in one column, unless one of them has turned.",
  },
};

const RULES: Record<Exclude<TableGame, "shogi">, TableRules> = {
  tiles: {
    goal: "You both take pairs from one stack. Whoever has the most points at the end wins.",
    rules: [
      { art: "tiles-pair", head: "Take two alike", text: "Tap a tile, then its twin. Then it is {her}’s turn." },
      { art: "tiles-free", wide: true, head: "Only the bright ones", text: "A tile is free with nothing on it and its left or right side open. The dark ones wait until you clear a way." },
      { art: "tiles-worth", wide: true, head: "The dots are points", text: "The dearest pair is not alike: your face goes with {her}’s." },
    ],
    tip: "Look at what a pair uncovers before you take it: {her} chooses next. When no pair is left, the tiles are shuffled.",
  },
  four: {
    goal: "Four of your stones in a line win.",
    rules: [
      { art: "four-drop", head: "Tap a column", text: "Your stone falls to the lowest free window." },
      { art: "four-line", head: "Any line will do", text: "Across, upright or diagonal." },
    ],
    tip: "The middle column is part of the most lines.",
  },
  draughts: {
    goal: "Take all of {her}’s men, or leave {her} without a move.",
    rules: [
      { art: "dr-step", head: "One step, diagonally", text: "Always ahead. The men that can move glow." },
      { art: "dr-jump", head: "Jump to take", text: "Over a man, onto the empty square behind. If you can jump, you must, and you go on while you can." },
      { art: "dr-king", head: "The far row crowns a man", text: "A crowned one goes backwards too." },
    ],
    tip: "A man at the edge of the board cannot be jumped.",
  },
  crane: {
    goal: "Fly through more gates than {her}’s mark.",
    rules: [
      { art: "crane-tap", head: "Tap to rise", text: "Each tap beats the wings once. Between taps it sinks." },
      { art: "crane-flights", head: "Three flights", text: "Only the best of them counts." },
    ],
    tip: "Small, even taps hold a height.",
  },
  pitch: {
    goal: "Five arrows each. The most points win.",
    rules: [
      { art: "pitch-draw", head: "Draw back, then let go", text: "From anywhere on the painting. The further you draw, the harder it flies; the lights show the way." },
      { art: "pitch-worth", head: "The mouth is 2, an ear 3", text: "The ears are the two narrow tubes beside the mouth." },
    ],
    tip: "The vase is moved after each of {her}’s throws, so aim anew.",
  },
};

export const tableRules = (game: TableGame, size: ShogiSize): TableRules => (game === "shogi" ? SHOGI[size] : RULES[game]);
/** The two that few people know: their rules open by themselves, the first time. */
export const RULES_FIRST: readonly TableGame[] = ["shogi", "tiles"];
