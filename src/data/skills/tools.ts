// Gathering tools: one per gathering skill, 6 tiers. Forged at the Artifact Forge,
// equipped per skill on that skill's screen. Higher tiers need a higher skill level to wield.

import type { GatheringSkillId, ResourceKey } from "../../types/game";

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

export const TOOL_TIERS: ToolTierDef[] = [
  { tier: 1, metal: "Copper", reqForging: 1, reqSkill: 1, speed: 0.05, doubleChance: 0, stones: 15, xp: 40, materials: { copper_ore: 3, spirit_bamboo: 2 }, buyPrice: 60 },
  { tier: 2, metal: "Cold Iron", reqForging: 10, reqSkill: 10, speed: 0.1, doubleChance: 0.02, stones: 60, xp: 140, materials: { cold_iron: 4, ironwood: 2 }, buyPrice: 260 },
  { tier: 3, metal: "Starsteel", reqForging: 25, reqSkill: 30, speed: 0.15, doubleChance: 0.04, stones: 200, xp: 420, materials: { starsteel: 4, thunder_wood: 2, spirit_crystal: 1 } },
  { tier: 4, metal: "Heaven Jade", reqForging: 45, reqSkill: 55, speed: 0.22, doubleChance: 0.06, stones: 600, xp: 1100, materials: { heaven_jade: 4, immortal_wood: 2, spirit_crystal: 2 } },
  { tier: 5, metal: "Void", reqForging: 60, reqSkill: 70, speed: 0.3, doubleChance: 0.08, stones: 1500, xp: 2400, materials: { void_essence: 4, wutong_wood: 2 } },
  { tier: 6, metal: "Chaos", reqForging: 80, reqSkill: 85, speed: 0.4, doubleChance: 0.1, stones: 4000, xp: 5200, materials: { chaos_ore: 4, world_tree_bark: 2, earth_marrow: 1 } },
];

/** Tool name per skill, and one extra material that gives each tool its flavour. */
export const TOOL_KIND: Record<GatheringSkillId, { noun: string; glyph: string; extra: Partial<Record<ResourceKey, number>> }> = {
  mining: { noun: "Pickaxe", glyph: "鎬", extra: {} },
  logging: { noun: "Hatchet", glyph: "斧", extra: {} },
  foraging: { noun: "Herb Sickle", glyph: "鐮", extra: { spirit_quartz: 1 } },
  fishing: { noun: "Spirit Rod", glyph: "竿", extra: { spirit_bamboo: 2 } },
  hunting: { noun: "Hunting Bow", glyph: "弓", extra: { beast_hide: 2 } },
};

export interface ToolDef extends ToolTierDef {
  id: string;
  skill: GatheringSkillId;
  name: string;
  glyph: string;
}

export const TOOLS: ToolDef[] = (Object.keys(TOOL_KIND) as GatheringSkillId[]).flatMap((skill) =>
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
    };
  })
);

export function getTool(id: string | undefined | null): ToolDef | undefined {
  return id ? TOOLS.find((t) => t.id === id) : undefined;
}
