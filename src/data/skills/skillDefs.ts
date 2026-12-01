// The 12 levelled skills (1-99): names, groups, icons and what feeds them.

import type { CraftingSkillId, GatheringSkillId, IdleSkillId, InnerSkillId } from "../../types/game";

export type SkillGroup = "combat" | "inner" | "gathering" | "production";

export interface SkillDef {
  id: IdleSkillId;
  name: string;
  group: SkillGroup;
  /** Ink seal glyph used as the skill's icon until art exists. */
  glyph: string;
  tone: "ink" | "jade" | "vermilion" | "gold";
  /** What doing the skill is called ("Mining", "Brewing"…). */
  verb: string;
  /** One plain line for the skill card. */
  blurb: string;
  /** Sect building whose level speeds this skill up. */
  buildingId?: string;
  /** Minigame used for the live mode / Focus. */
  minigame?: "mine" | "chop" | "forage" | "fish" | "hunt" | "craft" | "cultivate";
}

export const SKILL_DEFS: Record<IdleSkillId, SkillDef> = {
  blade: {
    id: "blade",
    name: "Blade Arts",
    group: "combat",
    glyph: "劍",
    tone: "vermilion",
    verb: "Fighting",
    blurb: "Sword, saber and spear. Levels when you hunt with a blade; each level adds attack in that style. Beasts and armoured foes fear it.",
    buildingId: "martial_arena",
  },
  flyingsword: {
    id: "flyingsword",
    name: "Flying Sword",
    group: "combat",
    glyph: "飛",
    tone: "jade",
    verb: "Fighting",
    blurb: "Swords guided by intent, striking from afar. Levels when you hunt with a flying sword; deadly against swift and winged things.",
    buildingId: "martial_arena",
  },
  spellcraft: {
    id: "spellcraft",
    name: "Spellcraft",
    group: "combat",
    glyph: "符",
    tone: "gold",
    verb: "Fighting",
    blurb: "Talismans, seals and spells. Levels when you hunt with a talisman focus; ghosts, spirits and constructs break under it.",
    buildingId: "martial_arena",
  },
  might: {
    id: "might",
    name: "Might",
    group: "combat",
    glyph: "力",
    tone: "vermilion",
    verb: "Fighting",
    blurb: "The force behind every blow, in any style: each level makes your landed blows hit harder. Grows most in the Fierce stance.",
    buildingId: "martial_arena",
  },
  ironbody: {
    id: "ironbody",
    name: "Iron Body",
    group: "combat",
    glyph: "鐵",
    tone: "ink",
    verb: "Enduring",
    blurb: "Your guard in every style: each level makes foes land less often on you, and it lets you wear heavier armour. Grows most in the Guarded stance.",
    buildingId: "martial_arena",
  },
  vitality: {
    id: "vitality",
    name: "Vitality",
    group: "combat",
    glyph: "血",
    tone: "jade",
    verb: "Enduring",
    blurb: "Your health in a fight: 9 more for every level. Grows with every fight you win, whatever your stance.",
    buildingId: "martial_arena",
  },
  meditation: {
    id: "meditation",
    name: "Meditation",
    group: "inner",
    glyph: "靜",
    tone: "jade",
    verb: "Meditating",
    blurb: "Grows on its own while you cultivate. Each level raises idle and meditation Qi and opens new meditation spots.",
    buildingId: "scripture_tower",
    minigame: "cultivate",
  },
  tempering: {
    id: "tempering",
    name: "Body Tempering",
    group: "inner",
    glyph: "煉",
    tone: "vermilion",
    verb: "Tempering",
    blurb: "Temper flesh and bone with hides, ores and cores. Raises power and health, shortens injuries, and opens acupoints at milestones.",
    buildingId: "martial_arena",
    minigame: "craft",
  },
  rites: {
    id: "rites",
    name: "Dao Rites",
    group: "inner",
    glyph: "祭",
    tone: "gold",
    verb: "Offering",
    blurb: "Offer items at the Ancestral Shrine for Devotion, which keeps your chosen Blessings burning.",
    buildingId: "grand_gate",
  },
  mining: {
    id: "mining",
    name: "Mining",
    group: "gathering",
    glyph: "礦",
    tone: "ink",
    verb: "Mining",
    blurb: "Ores, spirit crystals and raw Spirit Stones from mountain veins.",
    buildingId: "spirit_vein",
    minigame: "mine",
  },
  logging: {
    id: "logging",
    name: "Woodcutting",
    group: "gathering",
    glyph: "伐",
    tone: "jade",
    verb: "Woodcutting",
    blurb: "Spirit timber, resin, feathers and rare fruit from sacred groves.",
    buildingId: "spirit_vein",
    minigame: "chop",
  },
  foraging: {
    id: "foraging",
    name: "Herb Foraging",
    group: "gathering",
    glyph: "採",
    tone: "jade",
    verb: "Foraging",
    blurb: "Wild herbs and mushrooms for pills and dishes. Sometimes garden seeds.",
    buildingId: "herb_terrace",
    minigame: "forage",
  },
  fishing: {
    id: "fishing",
    name: "Spirit Fishing",
    group: "gathering",
    glyph: "漁",
    tone: "ink",
    verb: "Fishing",
    blurb: "Spirit fish for cooking and pills, plus pearls and shells.",
    buildingId: "spirit_kitchen",
    minigame: "fish",
  },
  hunting: {
    id: "hunting",
    // "Trapping", so it is not confused with World › Hunt (the combat hunting grounds). Playtest, Nov 2026.
    name: "Beast Trapping",
    group: "gathering",
    glyph: "獵",
    tone: "vermilion",
    verb: "Trapping",
    blurb: "Hides, cores, meat, feathers, horns and scales from spirit beasts.",
    buildingId: "martial_arena",
    minigame: "hunt",
  },
  farming: {
    id: "farming",
    name: "Farming",
    group: "gathering",
    glyph: "耕",
    tone: "jade",
    verb: "Farming",
    blurb: "Grow spirit herbs on the Herb Terraces. Every harvest trains it; each realm's tier unlocks a new seed, and crops grow faster as you level.",
    buildingId: "herb_terrace",
  },
  alchemy: {
    id: "alchemy",
    name: "Alchemy",
    group: "production",
    glyph: "丹",
    tone: "vermilion",
    verb: "Brewing",
    blurb: "Brew pills for Qi, breakthroughs and timed buffs. Every pill leaves some toxicity.",
    buildingId: "alchemy_hall",
    minigame: "craft",
  },
  forging: {
    id: "forging",
    name: "Forging",
    group: "production",
    glyph: "鍛",
    tone: "ink",
    verb: "Forging",
    blurb: "Forge weapons, robes, treasures and gathering tools.",
    buildingId: "artifact_forge",
    minigame: "craft",
  },
  scribing: {
    id: "scribing",
    name: "Scribing",
    group: "production",
    glyph: "符",
    tone: "gold",
    verb: "Scribing",
    blurb: "Scribe talismans for battle, breakthroughs, seclusion and timed buffs.",
    buildingId: "talisman_pavilion",
    minigame: "craft",
  },
  cooking: {
    id: "cooking",
    name: "Cooking",
    group: "production",
    glyph: "膳",
    tone: "gold",
    verb: "Cooking",
    blurb: "Spirit dishes that heal in combat and give timed buffs.",
    buildingId: "spirit_kitchen",
    minigame: "craft",
  },
};

export const SKILL_ORDER: IdleSkillId[] = [
  "blade",
  "flyingsword",
  "spellcraft",
  "might",
  "ironbody",
  "vitality",
  "meditation",
  "tempering",
  "rites",
  "mining",
  "logging",
  "foraging",
  "fishing",
  "hunting",
  "farming",
  "alchemy",
  "forging",
  "scribing",
  "cooking",
];

export const GATHERING_SKILLS: GatheringSkillId[] = ["mining", "logging", "foraging", "fishing", "hunting"];
export const PRODUCTION_SKILLS: CraftingSkillId[] = ["alchemy", "forging", "scribing", "cooking", "tempering"];
/** Inner Arts without a job queue. (Body Tempering is shown with the Inner Arts but runs as a crafting queue.) */
export const INNER_SKILLS: InnerSkillId[] = ["meditation", "rites"];

export const COMBAT_SKILLS: import("../../types/martial").CombatSkillId[] = ["blade", "flyingsword", "spellcraft", "might", "ironbody", "vitality"];

export const GROUP_LABEL: Record<SkillGroup, string> = {
  combat: "Combat",
  inner: "Inner Arts",
  gathering: "Gathering",
  production: "Production",
};

export function isGatheringSkill(id: IdleSkillId): id is GatheringSkillId {
  return (GATHERING_SKILLS as string[]).includes(id);
}

export function isProductionSkill(id: IdleSkillId): id is CraftingSkillId {
  return (PRODUCTION_SKILLS as string[]).includes(id);
}
