// Gathering tools: one per gathering skill, 10 tiers spanning all 14 location tiers.
// Forged at the Artifact Forge, equipped per skill on that skill's screen. Each tool is forged
// from the ore and timber of the location tier it opens with, and needs that tier's level to wield.

import type { GatheringSkillId, ResourceKey } from "../../types/game";
import { NODE_TIER_LEVELS } from "./nodes";
import { autoCraftXp } from "./recipes";
import { forgeDurationMs } from "../timedActions";
import { TOOL_LORE } from "./toolLore";

export interface ToolTierDef {
  tier: number;
  /** Prefix, e.g. "Copper". */
  metal: string;
  /** Forging level needed to forge it. */
  reqForging: number;
  /** Gathering skill level needed to wield it. */
  reqSkill: number;
  /** Action speed bonus (0.1 = +10%). */
  speed: number;
  /** Extra chance to double the main drop. */
  doubleChance: number;
  stones: number;
  /** Forging XP per tool. */
  xp: number;
  /** Metal + wood shared by every tool of this tier. */
  materials: Partial<Record<ResourceKey, number>>;
  /** City merchant price (tier 1-2 only). */
  buyPrice?: number;
}

/** One row per tool tier: the location tier it belongs to, metal, speed, double chance, stones, materials. */
const TIER_ROWS: {
  node: number;
  metal: string;
  speed: number;
  doubleChance: number;
  stones: number;
  materials: Partial<Record<ResourceKey, number>>;
  buyPrice?: number;
}[] = [
  // Merchants charge well over the forge's price (owner, Dec 2026: buying was so cheap nobody forged; was 60 / 260).
  { node: 0, metal: "Copper", speed: 0.05, doubleChance: 0, stones: 15, materials: { copper_ore: 3, spirit_bamboo: 2 }, buyPrice: 300 },
  { node: 1, metal: "Cold Iron", speed: 0.1, doubleChance: 0.02, stones: 60, materials: { cold_iron: 4, ironwood: 2 }, buyPrice: 1500 },
  { node: 3, metal: "Starsteel", speed: 0.15, doubleChance: 0.04, stones: 200, materials: { starsteel: 4, thunder_wood: 2, spirit_crystal: 1 } },
  { node: 5, metal: "Heaven Jade", speed: 0.22, doubleChance: 0.06, stones: 500, materials: { heaven_jade: 4, immortal_wood: 2, spirit_crystal: 2 } },
  { node: 6, metal: "Void", speed: 0.3, doubleChance: 0.08, stones: 900, materials: { void_essence: 4, wutong_wood: 2 } },
  { node: 7, metal: "Chaos", speed: 0.4, doubleChance: 0.1, stones: 1500, materials: { chaos_ore: 4, world_tree_bark: 2, earth_marrow: 1 } },
  { node: 8, metal: "Nether Silver", speed: 0.48, doubleChance: 0.12, stones: 2400, materials: { nether_silver: 4, nether_cypress: 2, void_essence: 1 } },
  { node: 10, metal: "Skystone", speed: 0.56, doubleChance: 0.14, stones: 4000, materials: { skystone: 4, cloudwood: 2, storm_iron: 1 } },
  { node: 12, metal: "Profound Iron", speed: 0.65, doubleChance: 0.16, stones: 6500, materials: { profound_iron: 4, fusang_wood: 2, astral_gold: 1 } },
  { node: 13, metal: "Origin", speed: 0.75, doubleChance: 0.18, stones: 9000, materials: { origin_stone: 4, jianmu_wood: 2, earth_marrow: 1 } },
];

/** Forge-time tier of a tool (the engine's planCraft uses the same rule). */
export const toolForgeTier = (tier: number) => Math.min(4, tier - 1);

/** Tool tiers. Forging level = six tenths of the matching location's level; skill
 *  level = that location's level. Forging XP follows the shared crafting pace. Ids
 *  `tool_<skill>_<tier>` are unchanged for tiers 1-6, so old saves keep their tools. */
export const TOOL_TIERS: ToolTierDef[] = TIER_ROWS.map((r, i) => {
  const tier = i + 1;
  // Six tenths of the location's level (week review, Dec 2026: the forge, one tool at a time, trailed the skill by a
  // tier or two, so a better pick came days after you could wield it). The XP stays that of the full level.
  const reqForging = Math.max(1, Math.round(NODE_TIER_LEVELS[r.node] * 0.6));
  return {
    tier,
    metal: r.metal,
    reqForging,
    reqSkill: NODE_TIER_LEVELS[r.node],
    speed: r.speed,
    doubleChance: r.doubleChance,
    stones: r.stones,
    xp: autoCraftXp(forgeDurationMs(toolForgeTier(tier), 0) / 1000, NODE_TIER_LEVELS[r.node]),
    materials: r.materials,
    buyPrice: r.buyPrice,
  };
});

/** Tool name per skill, and one extra material that gives each tool its flavour. */
/** Skills that use a tool: the five gathering skills, plus Farming (hoes speed up crop growth). */
export type ToolSkill = GatheringSkillId | "farming";

export const TOOL_KIND: Record<ToolSkill, { noun: string; glyph: string; extra: Partial<Record<ResourceKey, number>> }> = {
  mining: { noun: "Pickaxe", glyph: "鎬", extra: {} },
  logging: { noun: "Hatchet", glyph: "斧", extra: {} },
  foraging: { noun: "Herb Sickle", glyph: "鐮", extra: { spirit_quartz: 1 } },
  fishing: { noun: "Spirit Rod", glyph: "竿", extra: { spirit_bamboo: 2 } },
  hunting: { noun: "Hunting Bow", glyph: "弓", extra: { beast_hide: 2 } },
  farming: { noun: "Spirit Hoe", glyph: "鋤", extra: { dew_grass: 2 } },
};

export interface ToolDef extends ToolTierDef {
  id: string;
  skill: ToolSkill;
  name: string;
  glyph: string;
  /** One line of lore (toolLore.ts). */
  desc: string;
}

export const TOOLS: ToolDef[] = (Object.keys(TOOL_KIND) as ToolSkill[]).flatMap((skill) =>
  TOOL_TIERS.map((t) => {
    const kind = TOOL_KIND[skill];
    const materials: Partial<Record<ResourceKey, number>> = { ...t.materials };
    for (const [k, n] of Object.entries(kind.extra) as [ResourceKey, number][]) {
      materials[k] = (materials[k] ?? 0) + n * Math.max(1, Math.ceil(t.tier / 2));
    }
    return {
      ...t,
      materials,
      id: `tool_${skill}_${t.tier}`,
      skill,
      name: `${t.metal} ${kind.noun}`,
      glyph: kind.glyph,
      desc: TOOL_LORE[`tool_${skill}_${t.tier}`] ?? "",
    };
  })
);

export function getTool(id: string | undefined | null): ToolDef | undefined {
  return id ? TOOLS.find((t) => t.id === id) : undefined;
}

/** A tool you forged yourself is fitted to your hand: this much more speed than one bought from a merchant
 *  (owner, Dec 2026: “encourage forging them instead”). */
export const FORGED_TOOL_SPEED = 0.05;

type ToolOwner = { lifeSkills?: { toolsOwned?: string[]; toolsBought?: string[] } | null };
/** Owned and forged by you (not bought). */
export const isOwnMake = (state: ToolOwner, id: string) =>
  Boolean(state.lifeSkills?.toolsOwned?.includes(id)) && !state.lifeSkills?.toolsBought?.includes(id);
/** A tool's speed in your hands: its own, and FORGED_TOOL_SPEED more if you forged it. */
export const toolSpeedOf = (state: ToolOwner, tool: ToolDef | undefined) =>
  tool ? tool.speed + (isOwnMake(state, tool.id) ? FORGED_TOOL_SPEED : 0) : 0;
