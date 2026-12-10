// Court patronage: fund each companion's own venture with Spirit Stones (the big late-game sink).
// Three funding tiers each; every tier opens a scene and a permanent bonus. Between the first and second tier
// trouble comes (data/patronage/ventureTroubles.ts) and you choose how to answer it; the third tier is a grand
// opening with a keepsake of its own. A funded venture sends goods back every few hours (Messages).

import type { BuffEffects } from "./skills";

export interface PatronageTier {
  /** What this round of money builds, e.g. "A Second Warehouse". */
  title: string;
  /** 2–4 sentences after you fund it: what she did with it, in her voice (*actions* in italics). */
  scene: string;
  /** Permanent bonus (see PATRONAGE_RULES in src/game/patronage.ts). */
  effects: BuffEffects;
  /** The bonus in plain words, e.g. "+8% hunting spoils". */
  effectText: string;
}

/** What a delivery can hold. `n` is the tier-1 amount (more at higher tiers, PATRONAGE_RULES.returnMult). */
export type VentureGoodKind = "stones" | "insight" | "pill" | "herb" | "seed" | "resource" | "scroll" | "dish" | "gear";
export interface VentureGood {
  kind: VentureGoodKind;
  /** The item key (pill, crop, resource, scroll or dish id); none for stones, insight and gear. */
  id?: string;
  n: number;
  /** Only now and then: the chance per delivery (gear, rare things). */
  chance?: number;
}

export interface VentureReturns {
  goods: VentureGood[];
  /** Short notes in her voice; now and then one rides along with a delivery. */
  notes: [string, string, string];
}

/** The third tier's keepsake or title: a perk of its own beside the tier's bonus. */
export interface VentureSpecial {
  /** e.g. “The First Name in the Book”. */
  name: string;
  /** One sentence: what it is. */
  text: string;
  effects: BuffEffects;
  effectText: string;
}

export interface PatronageVenture {
  companionId: string;
  /** e.g. "The Pale Ledger Trading House". */
  name: string;
  /** Her pitch, in her voice, 2–3 sentences. Shown before you invest anything. */
  pitch: string;
  tiers: [PatronageTier, PatronageTier, PatronageTier];
  /** What the venture sends back once funded. */
  returns: VentureReturns;
  /** The grand opening's keepsake (tier 3). */
  special: VentureSpecial;
}

/** The kinds of trouble (one shared painting each: ventures/trouble_<type>). */
export const TROUBLE_TYPES = ["rival", "extortion", "raid", "fire", "scandal", "plague", "sabotage", "storm"] as const;
export type TroubleType = (typeof TROUBLE_TYPES)[number];

/** How you answer: pay it off, lean on your name (Dread or Renown), settle it with steel, or leave it to her. */
export type TroubleChoice = "pay" | "dread" | "renown" | "duel" | "trust";

export interface TroubleOption {
  kind: TroubleChoice;
  /** What you do, a few words: “Send them a dinner invitation.” */
  label: string;
  /** 1–2 sentences: how it plays out. */
  outcome: string;
  /** For the venture panel, a few words: “Ran off the Iron Abacus Guild”. */
  memory: string;
  /** One sentence that opens the next tier's scene. */
  echo: string;
}

export interface VentureTrouble {
  type: TroubleType;
  title: string;
  /** Who is behind it, for the grand opening's comeuppance and the ledger: “the Iron Abacus Guild”. */
  rival: string;
  /** 3–5 sentences, in her voice where she speaks. */
  scene: string;
  options: [TroubleOption, TroubleOption, TroubleOption];
}

export interface GrandOpening {
  /** Who came and what it looks like (always shown). */
  crowd: string;
  /** One or two companions, each shown only if recruited. */
  guests: { id: string; line: string }[];
  /** What became of the rival (shown when the trouble was answered). */
  comeuppance: string;
}

export interface VentureStory {
  trouble: VentureTrouble;
  opening: GrandOpening;
}

/** Per venture, in GameState.ventures. */
export interface VentureState {
  /** When the last delivery was made (ms); deliveries come every PATRONAGE_RULES.returnEveryHours. */
  lastReturnAt: number;
  /** Deliveries made so far (notes ride along with some of them). */
  deliveries?: number;
  /** The trouble after the first tier; absent for tiers funded before troubles existed. */
  trouble?: {
    dueAt: number;
    /** It has arrived (now ≥ dueAt) and waits for your answer. */
    open?: boolean;
    /** Its notice card has been shown. */
    seen?: boolean;
    choice?: TroubleChoice;
    answeredAt?: number;
  };
}
