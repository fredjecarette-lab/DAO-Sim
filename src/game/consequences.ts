// Consequences of story choices: companion reactions (and strain), the Fate Ledger's permanent
// effects, mending a strained bond (always possible) and the data the epilogue reads.

import type { Companion, GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import type { EndingFlag, EndingTier } from "../types/consequence";
import { CHOICE_CONSEQUENCES } from "../data/consequences/choices";
import { MEND_SCENES } from "../data/consequences/mends";
import { COMPANION_ENDINGS } from "../data/consequences/endings";
import { dateKey } from "./socialClock";
import { MAIN_STORY_CHAPTERS } from "../data/mainStory";
import { journal } from "./bookJournal";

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
  const next: GameState = {
    ...state,
    companions: state.companions.map((comp) => {
      const r = byId.get(comp.id);
      if (!r) return comp;
      return {
        ...comp,
        affection: clamp(comp.affection + r.affection),
        strained:
          r.strain && r.affection < 0
            ? { flag, line: r.line, since: now, progress: 0, need: mendNeed(r.affection) }
            : comp.strained,
      };
    }),
    lastReactions: { flag, at: now, reactions },
  };
  // Her book: how she took it, and whether it hurt.
  return reactions.reduce(
    (s, r) => journal(s, r.companionId, { k: "choice", flag, strain: Boolean(r.strain && r.affection < 0) || undefined, at: now }),
    next
  );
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
      opening: `*${companion.name} doesn't look up when you come in.* “If you came to explain yourself, then explain. I'm listening, this once.”`,
      options: [
        { label: `Tell ${companion.gender === "male" ? "him" : "her"} the truth, all of it`, reply: `*${companion.gender === "male" ? "He" : "She"} hears it out without once looking away.* “…Thank you for not dressing it up. We're not done talking about it. But we're not done.”`, affection: 4 },
        { label: "Apologise, and mean it", reply: `*${companion.gender === "male" ? "His" : "Her"} shoulders ease.* “You don't say that often. I'll remember that you said it to me.”`, affection: 3 },
        { label: `Bring ${companion.gender === "male" ? "him" : "her"} something ${companion.gender === "male" ? "he" : "she"} loves`, reply: `*${companion.gender === "male" ? "He" : "She"} turns the gift over in ${companion.gender === "male" ? "his" : "her"} hands.* “This doesn't fix it. But it helps that you knew what to bring.”`, affection: 3 },
      ],
    }
  );
}

// ----------------------------------------------------------------------------- mending (always possible)

/** Winning her back takes a few days of attention: gifts, daily talks, a gathering. */
export const MEND_TUNING = {
  /** Points needed: base + per point of affection the choice cost. */
  baseNeed: 60,
  needPerAffection: 8,
  /** Gifts: up to 2 count per day; a gift she loves counts more. */
  giftsPerDay: 2,
  gift: 14,
  lovedGift: 22,
  /** One heartfelt conversation per day. */
  talk: 18,
  /** Bringing her to a Pavilion gathering (once per day). */
  gathering: 16,
};

export function mendNeed(affectionDelta: number): number {
  return MEND_TUNING.baseNeed + Math.abs(Math.min(0, affectionDelta)) * MEND_TUNING.needPerAffection;
}

export type MendSource = "gift" | "lovedGift" | "talk" | "gathering";

/** Count an act of attention toward mending (respects the daily limits). */
export function addMendProgress(state: GameState, companionId: string, source: MendSource, now = Date.now()): GameState {
  const comp = state.companions.find((c) => c.id === companionId);
  const s = comp?.strained;
  if (!comp || !s) return state;
  // Daily limits reset each real day (sect days can be fast-forwarded).
  const today = dateKey(now);
  const fresh = s.date !== today;
  let giftsToday = fresh ? 0 : s.giftsToday ?? 0;
  let talkedToday = fresh ? false : Boolean(s.talkedToday);
  let gatheredToday = fresh ? false : Boolean(s.gatheredToday);
  let gain = 0;
  if ((source === "gift" || source === "lovedGift") && giftsToday < MEND_TUNING.giftsPerDay) {
    gain = source === "lovedGift" ? MEND_TUNING.lovedGift : MEND_TUNING.gift;
    giftsToday += 1;
  } else if (source === "talk" && !talkedToday) {
    gain = MEND_TUNING.talk;
    talkedToday = true;
  } else if (source === "gathering" && !gatheredToday) {
    gain = MEND_TUNING.gathering;
    gatheredToday = true;
  }
  if (gain === 0) return state;
  const need = s.need ?? MEND_TUNING.baseNeed;
  const progress = Math.min(need, (s.progress ?? 0) + gain);
  return journal({
    ...state,
    companions: state.companions.map((c) =>
      c.id === companionId ? { ...c, strained: { ...s, day: state.day, date: today, giftsToday, talkedToday, gatheredToday, progress, need } } : c
    ),
    log:
      progress >= need && (s.progress ?? 0) < need
        ? [`Day ${state.day}: ${comp.name} is ready to talk it through. Make amends on the Companions page.`, ...state.log].slice(0, 30)
        : state.log,
  }, companionId, { k: "amend", how: source, at: now });
}

export function mendReady(c: Companion): boolean {
  const s = c.strained;
  return Boolean(s && (s.progress ?? 0) >= (s.need ?? MEND_TUNING.baseNeed));
}

/** The reconciliation scene (once the mending bar is full): the strain lifts. */
export function mendBond(state: GameState, companionId: string, optionIndex: number, now = Date.now()): GameState {
  const comp = state.companions.find((c) => c.id === companionId);
  if (!comp?.strained || !mendReady(comp)) return state;
  const scene = mendSceneFor(comp);
  const opt = scene.options[optionIndex] ?? scene.options[0];
  return journal({
    ...state,
    companions: state.companions.map((c) =>
      c.id === companionId ? { ...c, strained: undefined, affection: clamp(c.affection + opt.affection) } : c
    ),
    log: [`Day ${state.day}: You made amends with ${comp.name}.`, ...state.log].slice(0, 30),
  }, companionId, { k: "mend", option: scene.options[optionIndex] ? optionIndex : 0, at: now });
}

// ----------------------------------------------------------------------------- epilogue

export const ENDING_FLAGS: EndingFlag[] = ["ending_pen_broken", "ending_script_devoured", "ending_pen_kept"];

export function endingFlag(flags: string[]): EndingFlag | null {
  return ENDING_FLAGS.find((f) => flags.includes(f)) ?? null;
}

/** How close you ended with her (picks her epilogue). */
/** Is this companion named in the main story's own text? Then the story met her, recruited or not. */
const namedInStory = new Map<string, boolean>();
function storyNames(name: string): boolean {
  if (!namedInStory.has(name)) {
    const text = MAIN_STORY_CHAPTERS.flatMap((ch) => ch.beats.flatMap((b) => [b.narrator, ...(b.choices ?? []).map((o) => o.outcomeText)])).join(" ");
    namedInStory.set(name, text.includes(name));
  }
  return namedInStory.get(name)!;
}

export function endingTier(state: GameState, c: Companion): EndingTier {
  // Someone the main story itself brought to your side (a scene names her) parted as a companion, not a
  // stranger, even if she never joined the sect (review: her "absent" ending said you never met).
  if (!c.recruited) return storyNames(c.name) ? "friend" : "absent";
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
