// Her Unwritten night (data/unwrittenNights): for each woman outside the realm thrones, a night in her own rooms once
// her thread has turned violet (game/unwritten.ts, all four steps) and after your first night together. The realm
// maidens have theirs in their chambers (the mirror night, game/realmHall.ts). Played from her Story page; the first
// time brings her closer, afterwards it is a memory to replay.
import type { Companion, GameState } from "../types/game";
import { lingerieUnlocked } from "../data/companionIllustrations";
import { unwrittenNightOf, type UnwrittenNightDef } from "../data/unwrittenNights";
import { computeRomanceStage } from "../data/gameData";
import { unwrittenProgress } from "./unwritten";
import { journal } from "./bookJournal";
import { clampStat } from "./engine";

export const UNWRITTEN_NIGHT_TUNING = { affection: 4, trust: 3 };

/** Why her night is not open yet: "first" (no night together yet), "unwritten" (her thread not yet violet), or null. */
export type UnwrittenNightBlock = "first" | "unwritten" | null;

export function unwrittenNightFor(c: Pick<Companion, "id" | "gender">): UnwrittenNightDef | undefined {
  return c.gender === "female" ? unwrittenNightOf(c.id) : undefined;
}

export function unwrittenNightBlock(state: GameState, c: Companion): UnwrittenNightBlock {
  if (!lingerieUnlocked(c)) return "first";
  return unwrittenProgress(state, c.id).step < 4 ? "unwritten" : null;
}

export const unwrittenNightSeen = (state: Pick<GameState, "unwrittenNights">, id: string) => (state.unwrittenNights ?? []).includes(id);

/** Her night waits for you: written for her, open, and not yet spent. */
export function unwrittenNightWaiting(state: GameState, c: Companion): boolean {
  return Boolean(c.recruited && unwrittenNightFor(c) && !unwrittenNightBlock(state, c) && !unwrittenNightSeen(state, c.id));
}

/** The night spent: the first time Affection and Trust and a chapter in her book; again, only the memory. */
export function spendUnwrittenNight(state: GameState, id: string, answer?: number, now = Date.now()): GameState {
  const her = state.companions.find((c) => c.id === id);
  if (!her || !unwrittenNightFor(her) || unwrittenNightBlock(state, her)) return state;
  if (unwrittenNightSeen(state, id)) return state;
  return journal(
    {
      ...state,
      companions: state.companions.map((c) => {
        if (c.id !== id) return c;
        const next = { ...c, affection: clampStat(c.affection + UNWRITTEN_NIGHT_TUNING.affection), trust: clampStat(c.trust + UNWRITTEN_NIGHT_TUNING.trust) };
        next.romanceStage = computeRomanceStage(next);
        return next;
      }),
      unwrittenNights: [...(state.unwrittenNights ?? []), id],
    },
    id,
    { k: "unwrittenNight", answer, at: now }
  );
}
