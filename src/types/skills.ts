// Phase 7: Life Skills & Inner Arts — shared types.
// Data lives in src/data/skills/*, logic in src/game/skillsEngine.ts.

import type { CropKey, GatheringSkillId, IdleSkillId, ResourceKey } from "./game";

/** One possible drop of a gathering action. */
export interface DropRoll {
  /** resource (default), garden herb, garden seed, or Spirit Stones (currency). */
  kind?: "resource" | "herb" | "seed" | "stones";
  /** Resource / crop key. Unused for stones. */
  key?: ResourceKey | CropKey;
  min: number;
  max: number;
  /** 0..1 chance per action. */
  chance: number;
}

/** Timed bonuses from dishes, pills, scrolls and blessings. All values are fractions (0.1 = +10%). */
export interface BuffEffects {
  /** Passive (idle) Qi per second. */
  qiMult?: number;
  /** Qi per meditation. */
  tapQiMult?: number;
  /** Combat power. */
  powerMult?: number;
  /** Gathering action speed. */
  gatherSpeed?: number;
  /** Crafting job speed (alchemy, forge, scribe, cooking, tempering). */
  craftSpeed?: number;
  /** All skill XP. */
  skillXp?: number;
  /** Meditation XP. */
  meditationXp?: number;
  /** Breakthrough chance, in percentage points (8 = +8%). */
  breakBonus?: number;
  /** Extra chance to double a gathering drop. */
  doubleDrop?: number;
  /** Shorter injuries after a failed breakthrough. */
  injuryReduce?: number;
  /** Phase 8: pill toxicity fades faster (0.5 = +50%). */
  detox?: number;
  /** Phase 8: extra clear-win chance in Heart Demon trials (0.1 = +10%). */
  heartWard?: number;
  /** Phase 9 hunting: attack / defense / health while hunting, extra spoils (0.1 = +10%). */
  huntAttack?: number;
  huntDefense?: number;
  huntHp?: number;
  huntSpoils?: number;
}

/** What a dish / new pill / new scroll does when used from the Bag. */
export interface ConsumableEffect {
  /** Instantly fill this fraction of the realm's max Qi. */
  qiPctOfMax?: number;
  /** Adds to the next breakthrough's chance (percentage points). */
  breakBonus?: number;
  insight?: number;
  meridian?: number;
  /** Ends a breakthrough injury. */
  healInjury?: boolean;
  /** Phase 8: change pill toxicity (negative clears it). */
  toxicity?: number;
  /** Phase 8: opens this many acupoints for free (replaces the old +1 meridian rank). */
  acupoints?: number;
  righteous?: number;
  demon?: number;
  /** Timed buff. Only one buff per source kind (dish / pill / scroll) runs at a time. */
  buff?: { effects: BuffEffects; minutes: number };
}

export type BuffSource = "dish" | "pill" | "scroll";

export interface ActiveBuff {
  source: BuffSource;
  /** Item id that gave it. */
  itemId: string;
  label: string;
  effects: BuffEffects;
  endsAt: number;
}

/** A companion working a gathering location in the background. */
/** One spot in an overseer's queue: worked until the bag holds `cap` of its material (no cap: worked for good). */
export interface OverseerQueueEntry {
  nodeId: string;
  cap?: number;
}

export interface OverseerSlot {
  companionId: string;
  /** The spot being worked now (or last, while resting). */
  nodeId: string;
  progressMs: number;
  /** In order: they work the first spot whose material is below its cap, and rest when all are stocked.
   *  Optional: older saves (and a single spot with no cap) work `nodeId` for good. */
  queue?: OverseerQueueEntry[];
}

export interface SkillsState {
  /** Mastery XP per gathering location id. */
  mastery: Record<string, number>;
  /** Tool ids crafted / bought. */
  toolsOwned: string[];
  /** Of those, the ones bought from a merchant rather than forged (a forged tool works better: tools.ts
   *  FORGED_TOOL_SPEED). Optional: older saves count every tool they own as forged. */
  toolsBought?: string[];
  /** Equipped tool per gathering skill. */
  /** Equipped tool per gathering skill (and Farming's hoe). */
  equippedTools: Partial<Record<GatheringSkillId | "farming", string>>;
  /** Cooked dishes in the bag. */
  dishes: Record<string, number>;
  /** Dish eaten automatically in combat when health is low. */
  provisionDishId: string | null;
  /** The one-time look at an old save's hunting food has been taken (data/skills/state.ts). Optional. */
  provisionReviewed?: boolean;
  buffs: ActiveBuff[];
  /** The item each kind of buff is told to keep up: used again by itself when its buff lapses, while the bag
   *  holds one (game/consumables.ts). Optional: older saves keep nothing up. */
  keepUp?: Partial<Record<BuffSource, string>>;
  /** Spirit pet ids found. */
  pets: string[];
  /** Skilling outfit pieces found, per craft (data/skills/outfits.ts). Optional: older saves. */
  outfits?: Partial<Record<string, string[]>>;
  /** The latest finds, newest first, for the card that shows each (data/skills/outfits.ts). */
  outfitFinds?: { skill: string; piece: string; at: number }[];
  /** Chosen meditation spot id. */
  meditationSpot: string;
  /** Dao Rites points spent by active blessings. */
  devotion: number;
  activeBlessings: string[];
  /** The shrine's standing offering: what is kept of each material (game/standingOrders.ts). Absent: none. */
  standingOffer?: number;
  overseers: Partial<Record<GatheringSkillId, OverseerSlot>>;
  /** The companion working beside you and the hours you have shared (game/workTogether.ts). Optional: older saves. */
  work?: import("../game/workTogether").WorkState;
  /** Recent level-ups (newest first) for toasts and the away card. */
  levelUps: { skill: IdleSkillId; level: number; at: number }[];
  /** The highest total level milestone already announced (data/skills/totalLevel.ts). Optional: older saves. */
  totalMilestone?: number;
  /** Lifetime actions per skill (Journal stats). */
  actions: Partial<Record<IdleSkillId, number>>;
  /** Highest level whose milestone reward has been paid, per skill. */
  rewardedLevels: Partial<Record<IdleSkillId, number>>;
  /** Partial Spirit Stones from Spirit-Stone veins etc. (kept between ticks). */
  stoneCarry?: number;
  /** Seconds meditated at a spot that grants Dao Insight over time (carried between ticks). */
  insightCarrySec?: number;
  /** Partial Meditation XP carried between ticks. */
  meditationXpCarry?: number;
  /** Partial gathering XP per skill, carried between completions (your own action). Optional: older saves. */
  gatherXpCarry?: Partial<Record<IdleSkillId, number>>;
  /**
   * What your own gathering action brought in at its last completion (the gathering scene shows each
   * item coming out of the vein, tree, herb patch, water or snare). Kept only for the screen.
   */
  lastGather?: {
    at: number;
    nodeId: string;
    actions: number;
    resources: Partial<Record<string, number>>;
    herbs: Partial<Record<string, number>>;
    seeds: Partial<Record<string, number>>;
    stones: number;
  };
}
