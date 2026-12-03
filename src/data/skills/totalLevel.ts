// Total level milestones (owner, Dec 2026: the RuneScape hybrid): one number across every skill, and at each
// milestone a title for the Sovereign, word of it running through the court, and a small lasting bonus
// (+1% Qi and +1% skill XP each). Read by collectLifeBonuses (bonuses.ts), Character › Life and the notice card.

import type { BuffEffects } from "../../types/skills";
import { SKILL_ORDER } from "./skillDefs";
import { SKILL_TUNING } from "./tuning";

/** Every skill at its highest level. */
export const MAX_TOTAL_LEVEL = SKILL_ORDER.length * SKILL_TUNING.maxLevel;

export interface TotalLevelMilestone {
  at: number;
  title: string;
  /** How the court takes it (one line, in-world). */
  word: string;
  effects: BuffEffects;
}

const E: BuffEffects = { qiMult: 0.01, skillXp: 0.01 };

export const TOTAL_LEVEL_MILESTONES: TotalLevelMilestone[] = [
  { at: 200, title: "Dabbler of the Hundred Arts", word: "The outer disciples have started a wager on which craft you will pick up next.", effects: E },
  { at: 400, title: "Apprentice of Many Hands", word: "The kitchen, the forge and the herb terraces all claim you as theirs, and argue about it at dinner.", effects: E },
  { at: 600, title: "Journeyman of the Mountain", word: "A pedlar at the gate asks whether it is true the Sovereign mends his own boots. Nobody can say it is not.", effects: E },
  { at: 800, title: "Master of Ten Crafts", word: "Young disciples copy the way you hold a hammer, a brush and a fishing rod, all three badly and with great devotion.", effects: E },
  { at: 1000, title: "Sage of a Thousand Labours", word: "Word runs down the mountain: Cloudpeak’s master has worked a thousand levels of honest craft with his own hands.", effects: E },
  { at: 1200, title: "Grandmaster of the Arts", word: "Two rival sects send letters asking for your opinion of their furnaces. Both letters are very polite and very nervous.", effects: E },
  { at: 1400, title: "Pillar of the Myriad Ways", word: "The court has stopped being surprised by anything you can do, which they say is its own kind of surprise.", effects: E },
  { at: 1600, title: "Immortal Artisan", word: "Old masters who swore never to set foot on Cloudpeak are seen on the road up, carrying their best tools.", effects: E },
  { at: 1800, title: "Heaven’s Own Hand", word: "It is said heaven keeps a ledger of craft, and that one page of it is now written entirely in your hand.", effects: E },
  { at: MAX_TOTAL_LEVEL, title: "The Complete Sovereign", word: "There is nothing left on the mountain you have not mastered. The court holds a feast, and you cook it.", effects: { qiMult: 0.03, skillXp: 0.03 } },
];

export const totalLevelMilestonesReached = (total: number) => TOTAL_LEVEL_MILESTONES.filter((m) => total >= m.at);
export const nextTotalLevelMilestone = (total: number) => TOTAL_LEVEL_MILESTONES.find((m) => total < m.at) ?? null;
