// What the Concord's screens share (ConcordHall, ConcordScene, the Realms tab card): the ten's inks and seals, a
// scene's painting, and a scene's state in a few words. Rules in game/concord.ts.

import type { GameState } from "../../types/game";
import type { DomainStage } from "../../types/companionStory";
import type { ConcordKind, ConcordSceneDef, ConcordTone } from "../../data/concord/types";
import { COMPANION_BOOK_EXTRAS } from "../../data/companionBooks";
import { artFor } from "../../data/artRegistry";
import { shortName } from "../../data/domains";
import { formatDuration } from "../../data/timedActions";
import { CONCORD_ORDER, CONCORD_TUNING, concordBlock, concordScene, type ConcordBlock } from "../../game/concord";

/** Her ink by night (the Concord is held after dark), and her seal. */
export const maidenInk = (id: string) => COMPANION_BOOK_EXTRAS[id]?.design?.accentDark ?? "#e8c069";
/** Her ink by day (on the paper of a page in light mode). */
export const maidenInkDay = (id: string) => COMPANION_BOOK_EXTRAS[id]?.design?.accent ?? "#8a5a12";
export const maidenGlyph = (id: string) => COMPANION_BOOK_EXTRAS[id]?.design?.glyph ?? "宮";

/** A scene's painting (`concord/<id>`): the original full screen, a smaller copy on a tile. */
export const sceneArt = (id: string, tile = false) => artFor("concord", id, tile ? "mid" : false);
/** The court's portraits stand tall (3:4); the rest are landscape (4:3, the court's two feasts 16:9). */
export const tallScene = (id: string) => id.startsWith("huddle");

export const KIND_ORDER: ConcordKind[] = ["duo", "bath", "couple", "trio", "court"];
export const KIND_TITLE: Record<ConcordKind, string> = { duo: "Ties", bath: "Spirit baths", couple: "Couples", trio: "Trios", court: "The court" };
export const KIND_GLYPH: Record<ConcordKind, string> = { duo: "盟", bath: "泉", couple: "緣", trio: "參", court: "朝" };

export const TONE_SEAL: Record<ConcordTone, { glyph: string; seal: string }> = {
  righteous: { glyph: "正", seal: "bg-jade text-[#eafaf2]" },
  neutral: { glyph: "中", seal: "bg-gold text-[#fff6e0]" },
  demon: { glyph: "魔", seal: "bg-vermilion text-[#fbe9d6]" },
};

export const isKissScene = (s: ConcordSceneDef) => s.id.startsWith("kiss_");
/** A scene that earns the gold bloom: a couple's kiss or the whole court. */
export const fanfareOf = (s: ConcordSceneDef): "kiss" | "court" | null => (isKissScene(s) ? "kiss" : s.kind === "court" ? "court" : null);

/** The pair a tie belongs to, in the hall's order (“yunxi_lengshuang”). */
export function pairKey(a: string, b: string): string {
  const ia = CONCORD_ORDER.indexOf(a as (typeof CONCORD_ORDER)[number]);
  const ib = CONCORD_ORDER.indexOf(b as (typeof CONCORD_ORDER)[number]);
  return ia <= ib ? `${a}_${b}` : `${b}_${a}`;
}

export const nameOf = (game: GameState, id: string) => shortName(game.companions.find((c) => c.id === id)?.name ?? id);
export const namesOf = (game: GameState, ids: string[]) => {
  const n = ids.map((id) => nameOf(game, id));
  return n.length <= 2 ? n.join(" & ") : `${n.slice(0, -1).join(", ")} & ${n[n.length - 1]}`;
};

const ALL = (n: number) => (n === 2 ? "Both" : n === 3 ? "All three" : n === 10 ? "All ten" : `All ${n}`);
const STAGE_WORD: Record<DomainStage, string> = { aligned: "aligned", sworn: "sworn", pact: "bound by pact", wed: "wed" };
const STAGE_SHORT: Record<DomainStage, string> = { aligned: "Aligned", sworn: "Sworn", pact: "Pact", wed: "Wed" };

/** Why a scene waits, in the hall's words (“Both sworn”, “After ‘Fire Under the Snow’”, “Favour: Ye Mo”). */
export function blockWords(game: GameState, s: ConcordSceneDef, b: ConcordBlock): string {
  switch (b.k) {
    case "stage":
      if (b.who.length === s.members.length) return `${ALL(s.members.length)} ${STAGE_WORD[b.stage]}`;
      return `${STAGE_SHORT[b.stage]}: ${b.who.length > 2 ? `${b.who.length} more` : namesOf(game, b.who)}`;
    case "after": {
      if (b.ids.length > 1) return `After ${b.ids.length} more scenes`;
      const t = concordScene(b.ids[0])?.title;
      return t ? `After ‘${t}’` : "After another scene";
    }
    case "ties":
      return `Ties ${b.have}/${b.need}`;
    case "favour":
      return `Favour: ${b.who.length > 2 ? `${b.who.length} realms` : namesOf(game, b.who)}`;
    case "rest":
      return `Rests ${formatDuration(b.ms)}`;
  }
}

export type SceneState = { k: "seen" } | { k: "ready" } | { k: "near"; block: ConcordBlock } | { k: "locked"; block: ConcordBlock };

/** Seen (read again), ready to hold, within reach (favour or the court's rest), or still locked by the story. */
export function sceneState(game: GameState, s: ConcordSceneDef, seen: boolean, now: number): SceneState {
  if (seen) return { k: "seen" };
  const b = concordBlock(game, s, now);
  if (!b) return { k: "ready" };
  return b.k === "favour" || b.k === "rest" ? { k: "near", block: b } : { k: "locked", block: b };
}

/** What a first summit asks of each member realm. */
export const costWords = (s: ConcordSceneDef) => `${CONCORD_TUNING.favour[s.kind]} favour each`;
