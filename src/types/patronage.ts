// Court patronage: fund each companion's own venture with Spirit Stones (a late-game sink).
// Three funding tiers each; every tier opens a short scene and a small permanent bonus.

import type { BuffEffects } from "./skills";

export interface PatronageTier {
  /** What this round of money builds, e.g. "A Second Warehouse". */
  title: string;
  /** 2–4 sentences after you fund it: what she did with it, in her voice (*actions* in italics). */
  scene: string;
  /** Small permanent bonus (see PATRONAGE_RULES in src/data/patronage.ts). */
  effects: BuffEffects;
  /** The bonus in plain words, e.g. "+2% hunting spoils". */
  effectText: string;
}

export interface PatronageVenture {
  companionId: string;
  /** e.g. "The Pale Ledger Trading House". */
  name: string;
  /** Her pitch, in her voice, 2–3 sentences. Shown before you invest anything. */
  pitch: string;
  tiers: [PatronageTier, PatronageTier, PatronageTier];
}
