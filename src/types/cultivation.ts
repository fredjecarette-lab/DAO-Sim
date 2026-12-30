// Phase 8: Deeper Cultivation — shared types.
// Data lives in src/data/cultivation/*, logic in src/game/cultivationEngine.ts.

/** Five phases plus the two rare variant roots. */
export type Element = "metal" | "wood" | "water" | "fire" | "earth" | "thunder" | "ice";

export interface SpiritRoot {
  element: Element;
  /** 1 Turbid … 5 Primordial. */
  purity: number;
}

/** A Closed-door Seclusion in progress. */
export interface SeclusionState {
  startedAt: number;
  endsAt: number;
  hours: number;
  /** Qi multiplier while secluded. */
  mult: number;
  /** 0..1 chance of a Qi deviation, rolled when the seclusion ends. */
  risk: number;
  /** Companion standing guard (can't oversee a gathering spot at the same time). */
  guardId?: string;
  /** Protective items burned when entering (talisman / array keys). */
  wards: string[];
  /** Bonus Qi earned so far (on top of normal idle Qi) — part of it is lost on a deviation. */
  bonusQi: number;
  /** Realm / Qi when entering (for the result card). */
  realmAtStart: number;
  layerAtStart: number;
}

export interface SeclusionResult {
  hours: number;
  /** Hours actually spent (less when you leave early). */
  spentHours: number;
  qiGained: number;
  layersGained: number;
  deviated: boolean;
  injuryMs: number;
  qiLost: number;
  early: boolean;
  endedAt: number;
  guardName?: string;
}

/** An acupoint being opened (one at a time, also offline). */
export interface AcupointOpening {
  id: string;
  startedAt: number;
  endsAt: number;
}

export interface CultivationState {
  version: 1;
  /** Dantian reserve: Qi stored past the peak layer, poured into the next realm after a breakthrough. */
  reserve: number;
  /** Pages of the Unwritten written at the peak of the last realm (data/cultivation/inscriptions.ts). */
  inscriptions?: number;
  /** The laws of your own, by the realm that opened each (data/cultivation/laws.ts). Optional: old saves. */
  laws?: Record<string, string>;
  /** Realm*10 + layer the player has seen (drives the layer-up seal stamp). */
  layerSeen: number;
  /** Your spirit roots; empty while the one-time choice is pending. */
  roots: SpiritRoot[];
  rootChoicePending: boolean;
  /** Opened acupoint ids. */
  acupoints: string[];
  opening: AcupointOpening | null;
  /** "Open in turn": when an acupoint finishes opening, the next ready one starts (Qi and stones permitting). */
  openInTurn?: boolean;
  /** Part of a Spirit Stone hardening from Qi past a full reserve (game/qi.ts). */
  spill?: number;
  /** Foundation events (tribulations, deviations…) added on top of the derived foundation score. */
  foundationEvents: number;
  /** 0 = no Golden Core yet, otherwise 1..9 (9 = Nine-Turn Perfect Core). */
  coreGrade: number;
  daoHeart: number;
  comprehension: number;
  /** 0..100 pill toxicity. */
  toxicity: number;
  seclusion: SeclusionState | null;
  lastSeclusion: SeclusionResult | null;
  /** Seclusions begun lately (start time, hours), so chained sessions give less (cultivationEngine.ts). */
  recentSeclusions?: { at: number; hours: number }[];
  /** Spirit-stone absorption: day key + count used that day. */
  absorbDay: string;
  absorbCount: number;
  /** Live meditations won with a perfect release (feeds foundation). */
  perfectMeditations: number;
  /** Heart demon trials passed (target realm indexes). */
  heartDemonsPassed: number[];
  /** Meditation spots attuned with an item offering. */
  attunedSpots: string[];
  /** Next time the Dao Comprehension minigame can be played. */
  comprehendReadyAt: number;
  /** Dual cultivation: timed Qi boost and per-companion cooldowns. */
  dualUntil: number;
  dualMult: number;
  dualCooldowns: Record<string, number>;
  /** Saves converted from the old meridian ranks keep the count here (for the Journal). */
  migratedMeridianRanks?: number;
}
