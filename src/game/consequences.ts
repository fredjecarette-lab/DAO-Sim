// Consequences of story choices: companion reactions (and strain), the Fate Ledger's permanent
// effects, mending a strained bond (always possible) and the data the epilogue reads.

import type { Companion, GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import type { EndingFlag, EndingTier } from "../types/consequence";
import { CHOICE_CONSEQUENCES } from "../data/consequences/choices";
import { MEND_SCENES } from "../data/consequences/mends";
import { COMPANION_ENDINGS } from "../data/consequences/endings";

export const CONSEQUENCE_BY_FLAG = new Map(CHOICE_CONSEQUENCES.map((c) => [c.flag, c]));

const clamp = (v: number) => Math.max(0, Math.min(100, v));

/** After a story choice: companions react (affection, maybe strain); remembered for the Dao Path. */
export function applyChoiceConsequence(state: GameState, flag: string | undefined, now = Date.now()): GameState {
  if (!flag) return state;
  const c = CONSEQUENCE_BY_FLAG.get(flag);
  if (!c) return state;
  const present = new Set(state.companions.filter((x) => x.recruited).map((x) => x.id));
  const reactions = c.reactions.filter((r) => present.has(r.companionId));
  if (reactions.length === 0) return { ...state, lastReactions: null };
  const byId = new Map(reactions.map((r) => [r.companionId, r]));
  return {
    ...state,
    companions: state.companions.map((comp) => {
      const r = byId.get(comp.id);
      if (!r) return comp;
      return {
        ...comp,
        affection: clamp(comp.affection + r.affection),
        strained: r.strain && r.affection < 0 ? { flag, line: r.line, since: now } : comp.strained,
      };
    }),
    lastReactions: { flag, at: now, reactions },
  };
}

/** Permanent world effects of every choice made (Fate Ledger), added to the life bonuses. */
export function ledgerEffects(flags: string[]): BuffEffects[] {
  return flags.map((f) => CONSEQUENCE_BY_FLAG.get(f)?.effects).filter(Boolean) as BuffEffects[];
}

/** The Fate Ledger: the choices you made that carry weight, in story order. */
export function fateLedger(flags: string[]) {
  return CHOICE_CONSEQUENCES.filter((c) => flags.includes(c.flag));
}

export function mendSceneFor(companion: Companion) {
  return (
    MEND_SCENES.find((m) => m.companionId === companion.id) ?? {
      companionId: companion.id,
      opening: `*${companion.name} doesn't look up when you come in.* "If you came to explain yourself, then explain. I'm listening — this once."`,
      options: [
        { label: "Tell her the truth, all of it", reply: `*A long silence.* "...Thank you for not dressing it up. We're not done talking about it. But we're not done."`, affection: 4 },
        { label: "Apologise, and mean it", reply: `*Her shoulders ease.* "You don't say that often. I'll remember that you said it to me."`, affection: 3 },
        { label: "Bring her something she loves", reply: `*She turns the gift over in her hands.* "This doesn't fix it. But it helps that you knew what to bring."`, affection: 3 },
      ],
    }
  );
}

/** Make amends: the strain lifts (every option mends it). */
export function mendBond(state: GameState, companionId: string, optionIndex: number): GameState {
  const comp = state.companions.find((c) => c.id === companionId);
  if (!comp?.strained) return state;
  const scene = mendSceneFor(comp);
  const opt = scene.options[optionIndex] ?? scene.options[0];
  return {
    ...state,
    companions: state.companions.map((c) =>
      c.id === companionId ? { ...c, strained: undefined, affection: clamp(c.affection + opt.affection) } : c
    ),
    log: [`Day ${state.day}: You made amends with ${comp.name}.`, ...state.log].slice(0, 30),
  };
}

// ----------------------------------------------------------------------------- epilogue

export const ENDING_FLAGS: EndingFlag[] = ["ending_pen_broken", "ending_script_devoured", "ending_pen_kept"];

export function endingFlag(flags: string[]): EndingFlag | null {
  return ENDING_FLAGS.find((f) => flags.includes(f)) ?? null;
}

/** How close you ended with her (picks her epilogue). */
export function endingTier(state: GameState, c: Companion): EndingTier {
  if (!c.recruited) return "absent";
  if (c.strained) return "strained";
  const devoted = (c.completedMilestones?.length ?? 0) >= 5 || state.storyFlags.includes(`wed_${c.id}`);
  if (devoted) return "devoted";
  if (c.affection >= 60) return "bonded";
  return "friend";
}

export function companionEnding(state: GameState, c: Companion): string | null {
  const e = COMPANION_ENDINGS.find((x) => x.companionId === c.id);
  return e ? e.endings[endingTier(state, c)] : null;
}
