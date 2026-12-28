// Level milestones, Dao Seals of Mastery (level 99) and spirit pets.

import type { IdleSkillId } from "../../types/game";
import type { BuffEffects } from "../../types/skills";

// --- Milestone rewards ----------------------------------------------------------------

/** Spirit Stones (and sometimes Dao Insight) paid the first time a skill reaches these levels. */
export const MILESTONE_REWARDS: { level: number; stones: number; insight?: number }[] = [
  { level: 2, stones: 10 },
  { level: 3, stones: 15 },
  { level: 4, stones: 20 },
  { level: 5, stones: 30 },
  { level: 6, stones: 40 },
  { level: 8, stones: 50 },
  { level: 10, stones: 80, insight: 1 },
  { level: 12, stones: 110 },
  { level: 15, stones: 140 },
  { level: 18, stones: 180 },
  { level: 20, stones: 220, insight: 1 },
  { level: 25, stones: 320 },
  { level: 30, stones: 450, insight: 1 },
  { level: 40, stones: 800, insight: 1 },
  { level: 50, stones: 1400, insight: 2 },
  { level: 60, stones: 2400, insight: 2 },
  { level: 70, stones: 4000, insight: 2 },
  { level: 80, stones: 6500, insight: 3 },
  { level: 90, stones: 10000, insight: 3 },
  { level: 99, stones: 20000, insight: 5 },
];

export function milestoneReward(level: number) {
  return MILESTONE_REWARDS.find((m) => m.level === level) ?? null;
}

// --- Dao Seals of Mastery ----------------------------------------------------------------

export interface DaoSealDef {
  /** Always: this skill 10% faster and +10% XP. Plus a small global bonus: */
  global: BuffEffects;
  globalText: string;
}

export const SEAL_SKILL_BONUS = 0.1;

export const DAO_SEALS: Record<IdleSkillId, DaoSealDef> = {
  meditation: { global: { qiMult: 0.05 }, globalText: "+5% idle Qi" },
  tempering: { global: { powerMult: 0.05 }, globalText: "+5% combat power" },
  rites: { global: { breakBonus: 5 }, globalText: "+5% breakthrough chance" },
  mining: { global: { doubleDrop: 0.03 }, globalText: "+3% double gathering drops" },
  logging: { global: { gatherSpeed: 0.03 }, globalText: "+3% gathering speed" },
  foraging: { global: { qiMult: 0.02 }, globalText: "+2% idle Qi" },
  fishing: { global: { skillXp: 0.02 }, globalText: "+2% all skill XP" },
  hunting: { global: { powerMult: 0.03 }, globalText: "+3% combat power" },
  alchemy: { global: { craftSpeed: 0.05 }, globalText: "+5% crafting speed" },
  forging: { global: { powerMult: 0.03 }, globalText: "+3% combat power" },
  scribing: { global: { tapQiMult: 0.05 }, globalText: "+5% meditation Qi" },
  cooking: { global: { gatherSpeed: 0.03 }, globalText: "+3% gathering speed" },
  farming: { global: { craftSpeed: 0.03 }, globalText: "+3% crafting speed" },
  blade: { global: { powerMult: 0.04 }, globalText: "+4% combat power" },
  flyingsword: { global: { powerMult: 0.04 }, globalText: "+4% combat power" },
  spellcraft: { global: { powerMult: 0.04 }, globalText: "+4% combat power" },
  might: { global: { powerMult: 0.03 }, globalText: "+3% power" },
  vitality: { global: { injuryReduce: 0.1 }, globalText: "Injuries 10% shorter" },
  ironbody: { global: { injuryReduce: 0.1 }, globalText: "Injuries 10% shorter" },
};

/** Rewards for the set (review: nothing happened at 5, 10 or 17 seals). */
export const SEAL_SET_REWARDS: { count: number; effects: BuffEffects; text: string }[] = [
  { count: 5, effects: { skillXp: 0.05 }, text: "Five seals: +5% all skill XP" },
  { count: 10, effects: { qiMult: 0.1, powerMult: 0.05 }, text: "Ten seals: +10% idle Qi, +5% combat power" },
  { count: 17, effects: { qiMult: 0.15, powerMult: 0.1, gatherSpeed: 0.1, craftSpeed: 0.1 }, text: "Seventeen seals: +15% idle Qi, +10% power, gathering and crafting" },
];

// --- Spirit pets -----------------------------------------------------------------------------

export interface SpiritPetDef {
  id: string;
  skill: IdleSkillId;
  name: string;
  glyph: string;
  /** Always-on bonus once found. */
  effects: BuffEffects;
  /** Plus this skill is X faster. */
  skillSpeed: number;
  effectText: string;
  desc: string;
}

export const SPIRIT_PETS: SpiritPetDef[] = [
  { id: "pet_meditation", skill: "meditation", name: "Lotus Toad", glyph: "蟾", effects: { qiMult: 0.02 }, skillSpeed: 0.03, effectText: "+2% idle Qi", desc: "Croaks once per breath cycle. Never misses." },
  { id: "pet_tempering", skill: "tempering", name: "Iron Mantis", glyph: "螳", effects: { powerMult: 0.02 }, skillSpeed: 0.03, effectText: "+2% combat power", desc: "Shadow-boxes beside you at dawn." },
  { id: "pet_rites", skill: "rites", name: "Incense Fox", glyph: "狐", effects: { breakBonus: 2 }, skillSpeed: 0.03, effectText: "+2% breakthrough chance", desc: "Sits by the shrine and sniffs the smoke." },
  { id: "pet_mining", skill: "mining", name: "Ore Pangolin", glyph: "穿", effects: {}, skillSpeed: 0.05, effectText: "Mining 5% faster", desc: "Rolls into a ball when the cave shakes." },
  { id: "pet_logging", skill: "logging", name: "Bamboo Panda Cub", glyph: "熊", effects: {}, skillSpeed: 0.05, effectText: "Woodcutting 5% faster", desc: "Eats more bamboo than you cut." },
  { id: "pet_foraging", skill: "foraging", name: "Ginseng Sprite", glyph: "精", effects: {}, skillSpeed: 0.05, effectText: "Foraging 5% faster", desc: "A ginseng root that got up and walked." },
  { id: "pet_fishing", skill: "fishing", name: "Pearl Otter", glyph: "獺", effects: {}, skillSpeed: 0.05, effectText: "Fishing 5% faster", desc: "Steals one fish in ten. Worth it." },
  { id: "pet_hunting", skill: "hunting", name: "Thunder Falcon", glyph: "隼", effects: { powerMult: 0.01 }, skillSpeed: 0.05, effectText: "Hunting 5% faster · +1% power", desc: "Dives faster than a flying sword." },
  { id: "pet_farming", skill: "farming", name: "Jade Rabbit", glyph: "兔", effects: {}, skillSpeed: 0.05, effectText: "Crops grow 5% faster", desc: "Pounds herbs in a tiny mortar by moonlight. Sometimes they are your herbs." },
  { id: "pet_alchemy", skill: "alchemy", name: "Cauldron Salamander", glyph: "蜥", effects: {}, skillSpeed: 0.05, effectText: "Alchemy 5% faster", desc: "Sleeps in the furnace ashes." },
  { id: "pet_forging", skill: "forging", name: "Anvil Tortoise", glyph: "龜", effects: {}, skillSpeed: 0.05, effectText: "Forging 5% faster", desc: "Its shell rings like a bell when struck." },
  { id: "pet_scribing", skill: "scribing", name: "Ink Carp", glyph: "墨", effects: {}, skillSpeed: 0.05, effectText: "Scribing 5% faster", desc: "Swims through the inkstone." },
  { id: "pet_cooking", skill: "cooking", name: "Dumpling Piglet", glyph: "豚", effects: {}, skillSpeed: 0.05, effectText: "Cooking 5% faster", desc: "Guards the larder. Eats from the larder." },
];

export function petForSkill(skill: IdleSkillId): SpiritPetDef | undefined {
  return SPIRIT_PETS.find((p) => p.skill === skill);
}
