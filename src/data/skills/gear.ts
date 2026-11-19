// Phase 7 additions to the Forge (gear made from the new materials) and the Talisman Desk.

import type { ForgeRecipeDef, GearStats, ScrollDef } from "../../types/game";

const stats = (power: number, qi: number, tap: number, brk: number, crit: number, leech: number, spoils: number): GearStats => ({
  power,
  qiPerSecBonus: qi,
  tapQiBonus: tap,
  breakBonus: brk,
  critChanceBonus: crit,
  lifestealPct: leech,
  spoilsPct: spoils,
});

/** New gear. `xp` here is a floor; craftingData raises it to the standard crafting pace. */
export const LIFE_FORGE_RECIPES: ForgeRecipeDef[] = [
  { id: "frost_wolf_cloak", name: "Frost Wolf Mantle", slot: "armor", tier: 3, minForgeLevel: 3, reqSkillLevel: 32, xp: 0, costStones: 260,
    materials: { frost_wolf_pelt: 3, cold_iron: 3 }, baseStats: stats(420, 6, 30, 4, 0.03, 3, 6), affinityTag: "robe", desc: "Frost wolf pelt over cold-iron scales. It never thaws, and neither does its wearer's guard." },
  { id: "pearl_pendant", name: "River-Pearl Pendant", slot: "treasure", tier: 3, minForgeLevel: 3, reqSkillLevel: 38, xp: 0, costStones: 320,
    materials: { river_pearl: 3, spirit_crystal: 2 }, baseStats: stats(300, 9, 40, 8, 0.02, 0, 12), affinityTag: "jade", desc: "River pearls strung on spirit-crystal thread. Calms the heart: strong Qi, breakthroughs and spoils." },
  { id: "cinnabar_sword", name: "Cinnabar Ghost-Willow Sword", slot: "weapon", tier: 4, minForgeLevel: 4, reqSkillLevel: 45, xp: 0, costStones: 700,
    materials: { cinnabar_ore: 4, ghost_willow: 2 }, baseStats: stats(1100, 7, 90, 0, 0.12, 6, 10), affinityTag: "sword", desc: "A blood-red cinnabar blade with a ghost-willow hilt that hums at night. Vicious crits and lifesteal." },
  { id: "roc_feather_robe", name: "Thunder Roc Feather Robe", slot: "armor", tier: 4, minForgeLevel: 5, reqSkillLevel: 55, xp: 0, costStones: 1100,
    materials: { roc_feather: 3, immortal_wood: 2 }, baseStats: stats(980, 22, 70, 12, 0.06, 8, 14), affinityTag: "robe", desc: "Thunder roc feathers stitched with immortal-mulberry thread. Light as wind; strong Qi and breakthrough bonuses." },
  { id: "qilin_crown", name: "Qilin Horn Crown", slot: "treasure", tier: 5, minForgeLevel: 6, reqSkillLevel: 65, xp: 0, costStones: 1800,
    materials: { qilin_horn: 2, heaven_jade: 3, moon_pearl: 1 }, baseStats: stats(900, 30, 110, 18, 0.05, 6, 22), affinityTag: "jade", desc: "Qilin horn, heaven jade and a moonlight pearl: an auspicious crown that draws fortune. Rich Qi, breakthroughs, spoils." },
  { id: "wutong_phoenix_blade", name: "Wutong Phoenix Blade", slot: "weapon", tier: 5, minForgeLevel: 7, reqSkillLevel: 75, xp: 0, costStones: 3000,
    materials: { wutong_wood: 3, phoenix_feather: 2, void_essence: 2 }, baseStats: stats(2100, 14, 160, 6, 0.16, 12, 18), affinityTag: "sword", desc: "Wutong wood and phoenix feathers around a void-forged edge. Break it and it is reborn in flame. Peak power and crits." },
  { id: "chaos_dragon_regalia", name: "Chaos Dragon-Bone Regalia", slot: "armor", tier: 5, minForgeLevel: 8, reqSkillLevel: 88, xp: 0, costStones: 5200,
    materials: { chaos_ore: 3, dragon_bone: 2, world_tree_bark: 2 }, baseStats: stats(2400, 45, 150, 20, 0.08, 14, 25), affinityTag: "robe", desc: "Chaos ore, dragon bone and World-Tree bark: armor of the beginning and end of all things. The finest robe the Forge can make." },
];

/** New talismans. Used from the Bag; effects in `effect`. */
export const LIFE_SCROLL_RECIPES: ScrollDef[] = [
  { key: "gatherWard", name: "Swift-Harvest Talisman", kind: "utility", minWorkshopLevel: 1, reqSkillLevel: 15, xp: 0,
    materials: { pine_resin: 2, spirit_ink: 2, runic_sand: 1 }, costStones: 30,
    effect: { buff: { effects: { gatherSpeed: 0.2 }, minutes: 30 } }, desc: "A resin-and-ink charm tied to a tool handle. +20% gathering speed for 30 minutes." },
  { key: "insightScroll", name: "Epiphany Scroll", kind: "utility", minWorkshopLevel: 2, reqSkillLevel: 25, xp: 0,
    materials: { ghost_willow: 2, spirit_ink: 3, river_pearl: 1 }, costStones: 60,
    effect: { insight: 1 }, desc: "Ghost-willow paper that shows one line of the Dao, then fades. +1 Dao Insight." },
  { key: "meditationScroll", name: "Still-Water Mandala", kind: "utility", minWorkshopLevel: 2, reqSkillLevel: 35, xp: 0,
    materials: { jade_shell: 2, spirit_ink: 3, frost_lotus: 1 }, costStones: 90,
    effect: { buff: { effects: { meditationXp: 0.25, qiMult: 0.1 }, minutes: 30 } }, desc: "A mandala lacquered on jade shell that stills the mind. +25% Meditation XP and +10% idle Qi for 30 minutes." },
  { key: "thunderWard", name: "Thunder-Warding Seal", kind: "utility", minWorkshopLevel: 3, reqSkillLevel: 50, xp: 0,
    materials: { roc_feather: 2, thunder_wood: 2, cinnabar_ore: 2 }, costStones: 160,
    effect: { breakBonus: 25 }, desc: "Roc feathers and cinnabar bound around peachwood; lightning slides off it. +25% on your next breakthrough." },
  { key: "phoenixScroll", name: "Phoenix Rebirth Scroll", kind: "utility", minWorkshopLevel: 4, reqSkillLevel: 70, xp: 0,
    materials: { phoenix_feather: 1, wutong_wood: 2, spirit_ink: 4 }, costStones: 260,
    effect: { healInjury: true, buff: { effects: { powerMult: 0.3 }, minutes: 30 } }, desc: "A phoenix feather burned on wutong paper. Heals injuries and grants +30% combat power for 30 minutes." },
  { key: "worldTreeScroll", name: "World-Tree Covenant", kind: "utility", minWorkshopLevel: 4, reqSkillLevel: 85, xp: 0,
    materials: { world_tree_bark: 2, dragon_bone: 1, moon_pearl: 1 }, costStones: 420,
    effect: { acupoints: 3 }, desc: "A pact sealed in World-Tree bark and dragon bone. Permanently opens your next 3 acupoints." },
];
