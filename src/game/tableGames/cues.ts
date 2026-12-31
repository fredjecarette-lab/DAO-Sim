// What just happened on the board, in one word: she remarks on the very move (data/tables/plays). Nothing remarkable: undefined.
// "end": the round is over with this move, so nobody starts a story now.
import { drCrowned, drMoves, type DrBoard, type DrMove } from "./draughts";
import { fourColumns, fourDrop, fourLine, type FourBoard } from "./four";
import { shogiApply, shogiInCheck, shogiWinner, type ShogiMove, type ShogiState } from "./shogi";
import { other, type Side } from "./types";

const hers = (cue: string, side: Side): string => (side === 1 ? cue : `${cue}Hers`);

/** The columns where a stone of `side` wins at once. */
export const fourWins = (b: FourBoard, side: Side): number[] => fourColumns(b).filter((c) => fourLine(fourDrop(b, c, side)!));

export function fourCue(before: FourBoard, col: number, side: Side): string | undefined {
  const next = fourDrop(before, col, side);
  if (!next || fourLine(next) || !fourColumns(next).length) return "end";
  const had = fourWins(before, side);
  if (side === 1 && had.length) return "slip";
  if (fourWins(before, other(side)).includes(col)) return hers("block", side);
  return fourWins(next, side).some((c) => !had.includes(c)) ? hers("three", side) : undefined;
}

export function draughtsCue(before: DrBoard, m: DrMove, next: DrBoard, side: Side): string | undefined {
  if (!drMoves(next, other(side)).length) return "end";
  if (m.taken.length > 1) return hers("chain", side);
  if (!drCrowned(before[m.from]) && drCrowned(next[m.path[m.path.length - 1]])) return hers("crown", side);
  return m.taken.length ? hers("take", side) : undefined;
}

export function shogiCue(before: ShogiState, m: ShogiMove): string | undefined {
  const next = shogiApply(before, m);
  if (shogiWinner(next)) return "end";
  if (shogiInCheck(next, next.turn)) return hers("check", before.turn);
  return before.board[m.to] ? hers("take", before.turn) : undefined;
}

export const craneCue = (got: number, mark: number): string | undefined => (got > mark ? "past" : got >= mark - 1 && got > 1 ? "near" : got < 2 ? "low" : undefined);
export const pitchCue = (points: number, side: Side): string => hers(points === 3 ? "ear" : points ? "in" : "miss", side);

/** These are worth cutting in for; the rest wait until she has finished speaking. */
export const LOUD_CUES = new Set(["three", "threeHers", "block", "slip", "chain", "chainHers", "crown", "crownHers", "check", "checkHers", "rare", "rareHers", "past", "near", "ear", "earHers"]);
