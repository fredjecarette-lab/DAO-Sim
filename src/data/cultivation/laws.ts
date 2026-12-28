// The laws of your own (owner, Dec 2026: the ranks went by too fast, and nothing waited above the last one). Past the
// Heavenly Script no one writes the world's laws but you: each realm of the Beyond stage opens one law, and you pick
// which of three it is. It holds from then on, away too. The first writing is free; writing another over it costs
// Spirit Stones. Read by collectLifeBonuses (data/skills/bonuses.ts), so every engine that reads those follows it.

import type { GameState } from "../../types/game";
import type { BuffEffects } from "../../types/skills";

export interface LawOption {
  id: string;
  /** The law, as you write it. */
  text: string;
  /** What it does, short. */
  effect: string;
  effects: BuffEffects;
}

export interface LawDef {
  /** The realm that opens it (REALMS index). */
  realm: number;
  title: string;
  options: [LawOption, LawOption, LawOption];
}

/** Spirit Stones to write another law over one already written. */
export const LAW_REWRITE_STONES = 5_000_000;

export const LAWS: LawDef[] = [
  {
    realm: 14,
    title: "Of the world",
    options: [
      { id: "sown", text: "What is sown comes back.", effect: "+20% gathering · +10% double finds", effects: { gatherSpeed: 0.2, doubleDrop: 0.1 } },
      { id: "made", text: "What is made with care holds.", effect: "+25% crafting", effects: { craftSpeed: 0.25 } },
      { id: "hunted", text: "What hunts may be hunted.", effect: "+15% hunt attack · +25% spoils", effects: { huntAttack: 0.15, huntSpoils: 0.25 } },
    ],
  },
  {
    realm: 15,
    title: "Of the self",
    options: [
      { id: "breath", text: "No breath is wasted.", effect: "+30% Qi", effects: { qiMult: 0.3 } },
      { id: "steel", text: "What stands may go on standing.", effect: "+20% Power · +15% hunt health", effects: { powerMult: 0.2, huntHp: 0.15 } },
      { id: "mind", text: "Whoever asks may learn.", effect: "+15% XP, every skill", effects: { skillXp: 0.15 } },
    ],
  },
  {
    realm: 16,
    title: "Of the first word",
    options: [
      { id: "stillness", text: "Stillness is also a road.", effect: "+60% meditation Qi · +15% Qi", effects: { tapQiMult: 0.6, qiMult: 0.15 } },
      { id: "door", text: "Every gate has a key.", effect: "+10% breakthrough · +15% against Heart Demons", effects: { breakBonus: 10, heartWard: 0.15 } },
      { id: "hands", text: "Many hands, light work.", effect: "+15% gathering · +15% crafting", effects: { gatherSpeed: 0.15, craftSpeed: 0.15 } },
    ],
  },
  {
    realm: 17,
    title: "Of what you leave",
    options: [
      { id: "supper", text: "Everyone gets to go home for supper.", effect: "+25% gathering, crafting · +15% XP", effects: { gatherSpeed: 0.25, craftSpeed: 0.25, skillXp: 0.15 } },
      { id: "sky", text: "The sky belongs to whoever looks up.", effect: "+50% Qi", effects: { qiMult: 0.5 } },
      { id: "gate", text: "No one breaks this gate again.", effect: "+35% Power · +25% hunt attack", effects: { powerMult: 0.35, huntAttack: 0.25 } },
    ],
  },
];

type LawState = Pick<GameState, "realmIndex" | "cultivation">;

/** The law written for this realm, or null (none yet, the realm not reached, or an id the game doesn't know). */
export function lawWritten(state: LawState, realm: number): LawOption | null {
  if (state.realmIndex < realm) return null;
  const id = state.cultivation?.laws?.[String(realm)];
  return LAWS.find((l) => l.realm === realm)?.options.find((o) => o.id === id) ?? null;
}

/** Laws open and still blank. */
export function lawsPending(state: LawState): LawDef[] {
  return LAWS.filter((l) => state.realmIndex >= l.realm && !lawWritten(state, l.realm));
}

/** Stones to write this law now: 0 on a blank page, the rewriting's otherwise; null when it can't be written. */
export function lawCost(state: LawState, realm: number, id: string): number | null {
  const def = LAWS.find((l) => l.realm === realm);
  if (!def || state.realmIndex < realm || !def.options.some((o) => o.id === id)) return null;
  const now = lawWritten(state, realm);
  if (now?.id === id) return null;
  return now ? LAW_REWRITE_STONES : 0;
}

/** Write a law (free the first time), or another over it. Null when not allowed or not affordable. */
export function writeLaw(state: GameState, realm: number, id: string): GameState | null {
  const cost = lawCost(state, realm, id);
  if (cost === null || state.stones < cost) return null;
  const law = LAWS.find((l) => l.realm === realm)!.options.find((o) => o.id === id)!;
  return {
    ...state,
    stones: state.stones - cost,
    cultivation: { ...state.cultivation, laws: { ...state.cultivation.laws, [String(realm)]: id } },
    log: [`Day ${state.day}: You write a law of your own: “${law.text}”`, ...(state.log ?? [])].slice(0, 30),
  };
}

/** What every law you have written gives. */
export const lawEffects = (state: LawState): BuffEffects[] => LAWS.flatMap((l) => lawWritten(state, l.realm)?.effects ?? []);
