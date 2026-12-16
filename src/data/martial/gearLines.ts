// Hunting-ground gear lines: one full set per zone (weapons in all three styles, armor and
// jewelry), forged from that zone's material, plus the guardian's legendary artifact.
// Stats scale with the zone's reference Power, so every zone's gear is the natural next step.

import type { EquipSlot, ForgeRecipeDef, GearStats, ResourceKey } from "../../types/game";
import type { CombatStyle } from "../../types/martial";
import { MARTIAL_TUNING as M } from "./tuning";
import { ZONES } from "./zones";
import { REGION_GATHERING } from "../skills/secondSpots";
import { CAMPAIGN_RELICS } from "./campaignRelics";

/** Share of a line's budget per slot: Power, hunting stats and cultivation extras. */
export const SLOT_SHAPE: Record<EquipSlot, { power: number; atk?: number; def?: number; hp?: number; mats: number; noun: string }> = {
  weapon: { power: 0.5, atk: 0.4, mats: 6, noun: "" },
  offhand: { power: 0.25, def: 0.2, hp: 0.1, mats: 4, noun: "Ward" },
  head: { power: 0.2, def: 0.12, hp: 0.06, mats: 3, noun: "Crown" },
  treasure: { power: 0.2, mats: 3, noun: "Pendant" },
  armor: { power: 0.35, def: 0.25, hp: 0.15, mats: 5, noun: "Robe" },
  cape: { power: 0.15, def: 0.07, hp: 0.05, mats: 3, noun: "Mantle" },
  hands: { power: 0.15, atk: 0.06, def: 0.08, mats: 3, noun: "Bracers" },
  belt: { power: 0.12, def: 0.05, hp: 0.1, mats: 3, noun: "Sash" },
  legs: { power: 0.2, def: 0.15, hp: 0.1, mats: 4, noun: "Greaves" },
  feet: { power: 0.15, def: 0.08, hp: 0.04, mats: 3, noun: "Boots" },
  ring: { power: 0.12, atk: 0.04, mats: 3, noun: "Ring" },
};

const STYLE_NOUN: Record<CombatStyle, string> = { blade: "Sword", flyingsword: "Flying Sword", spellcraft: "Talisman Brush" };
export const STYLE_TAG: Record<CombatStyle, string> = { blade: "sword", flyingsword: "sword", spellcraft: "jade" };

/** A second material per zone: gathered at the location tier of the same realm (see skills/nodes.ts),
 *  so each line needs that zone's monster spoils plus that tier's mining, woodcutting or hunting. */
export const SECONDARY: ResourceKey[] = [
  "copper_ore", // tier 0 mining
  "ironwood", // tier 1 woodcutting
  "spirit_crystal", // tier 2 mining
  "dragon_scale", // tier 3 hunting
  "cinnabar_ore", // tier 4 mining
  "heaven_jade", // tier 5 mining
  "wutong_wood", // tier 6 woodcutting
  "dragon_bone", // tier 7 hunting
  "nether_silver", // tier 8 mining
  "storm_iron", // tier 9 mining
  "cloudwood", // tier 10 woodcutting
  "astral_gold", // tier 11 mining
  "fusang_wood", // tier 12 woodcutting
  "origin_stone", // tier 13 mining
];
/** Pieces that also take the region's second-spot material (skills/secondSpots.ts): its gem for jewellery,
 *  its second wood for wards, greaves and boots, its beast part for crowns, mantles and bracers. Weapons and
 *  robes keep their two materials. */
const SECOND_FOR_SLOT: Partial<Record<EquipSlot, "mining" | "logging" | "hunting">> = {
  treasure: "mining",
  ring: "mining",
  belt: "mining",
  offhand: "logging",
  legs: "logging",
  feet: "logging",
  head: "hunting",
  cape: "hunting",
  hands: "hunting",
};
/** The level of each zone's ground, which its line answers to (its materials open around it). */
export const LINE_GROUND_LEVEL = [1, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91];
/** Forging level needed for each zone's line: three quarters of the ground's level (week review, Dec 2026: the forge
 *  trailed the hunt by several grounds). The Artifact Forge hall level is lineForgeHall. */
export const LINE_FORGING_LEVEL = LINE_GROUND_LEVEL.map((l) => Math.max(1, Math.round(l * 0.75)));
const lineForgeHall = (zi: number) => Math.min(10, 1 + Math.floor(zi * 0.7));

export function lineStats(zi: number, slot: EquipSlot, mult = 1): GearStats {
  const R = M.refPower[zi];
  const sh = SLOT_SHAPE[slot];
  const s: GearStats = {
    power: Math.round(R * 0.2 * sh.power * mult),
    qiPerSecBonus: 0,
    tapQiBonus: 0,
    breakBonus: 0,
    critChanceBonus: 0,
    lifestealPct: 0,
    spoilsPct: 0,
  };
  if (sh.atk) s.attack = Math.round(R * M.attackPerPower * sh.atk * mult);
  if (sh.def) s.defense = Math.round(R * M.defensePerPower * sh.def * mult);
  if (sh.hp) s.hp = Math.round(R * 2.1 * sh.hp * mult);
  // Cultivation extras by slot (gear still feeds your Dao, not just your blade).
  if (slot === "treasure") {
    s.qiPerSecBonus = Number((R * 0.006 * mult).toFixed(2));
    s.breakBonus = Math.round((2 + zi) * mult);
  }
  if (slot === "ring") s.qiPerSecBonus = Number((R * 0.003 * mult).toFixed(2));
  if (slot === "head") s.tapQiBonus = Math.round(R * 0.02 * mult);
  if (slot === "cape") s.critChanceBonus = Number((0.015 + zi * 0.002).toFixed(3));
  if (slot === "hands") {
    s.critChanceBonus = Number((0.01 + zi * 0.002).toFixed(3));
    s.lifestealPct = 1 + Math.floor(zi / 3);
  }
  if (slot === "belt") s.spoilsPct = 4 + zi;
  return s;
}

function lineName(zi: number, slot: EquipSlot, style?: CombatStyle): string {
  const zone = ZONES[zi];
  const prefix = zone.gear?.prefix ?? zone.name;
  const noun = slot === "weapon" && style ? STYLE_NOUN[style] : SLOT_SHAPE[slot].noun;
  return `${prefix} ${noun}`;
}

function lineMaterials(zi: number, slot: EquipSlot): Partial<Record<ResourceKey, number>> {
  const sh = SLOT_SHAPE[slot];
  const out: Partial<Record<ResourceKey, number>> = { [ZONES[zi].material]: sh.mats, [SECONDARY[zi]]: Math.max(1, Math.round(sh.mats / 2)) };
  const region = REGION_GATHERING[zi];
  // The craft's extra materials take turns over its pieces (two gems: pendant and sash take one, the ring the other).
  const craft = SECOND_FOR_SLOT[slot];
  const extras = craft ? region?.extra[craft] ?? [] : [];
  if (craft && extras.length) {
    const group = (Object.keys(SECOND_FOR_SLOT) as EquipSlot[]).filter((s) => SECOND_FOR_SLOT[s] === craft);
    const key = extras[group.indexOf(slot) % extras.length].key as ResourceKey;
    out[key] = (out[key] ?? 0) + Math.max(1, Math.round(sh.mats / 2));
  }
  // A region's hidden treasure (if it is ore, wood, a beast part or a pearl) goes into its weapons, one each.
  const hidden = region?.hidden;
  if (slot === "weapon" && hidden && hidden.skill !== "foraging") out[hidden.material.key as ResourceKey] = 1;
  return out;
}

function recipe(zi: number, slot: EquipSlot, style?: CombatStyle): ForgeRecipeDef {
  const zone = ZONES[zi];
  const sh = SLOT_SHAPE[slot];
  const id = `line_${zone.id}_${slot}${style ? `_${style}` : ""}`;
  return {
    id,
    name: lineName(zi, slot, style),
    slot,
    tier: zi + 1,
    minForgeLevel: lineForgeHall(zi),
    reqSkillLevel: LINE_FORGING_LEVEL[zi],
    xp: 0,
    // ×3 in Dec 2026: a whole set cost 6–24 minutes of income mid-game and stones piled up (scripts/economySim.ts).
    costStones: Math.round(M.refPower[zi] * 0.75 * sh.power),
    materials: lineMaterials(zi, slot),
    baseStats: lineStats(zi, slot),
    affinityTag: slot === "weapon" && style ? STYLE_TAG[style] : slot === "armor" || slot === "cape" ? "robe" : "jade",
    desc: zone.gear?.desc ?? `Forged from ${zone.name}'s spoils. Wear several pieces of this line for its set bonus.`,
    style,
    line: zi,
  };
}

const SLOTS_BUT_WEAPON: EquipSlot[] = ["offhand", "head", "treasure", "armor", "cape", "hands", "belt", "legs", "feet", "ring"];
const STYLES: CombatStyle[] = ["blade", "flyingsword", "spellcraft"];

/** Every zone's forgeable gear (13 recipes per zone). */
export const GEAR_LINE_RECIPES: ForgeRecipeDef[] = ZONES.flatMap((_, zi) => [
  ...STYLES.map((st) => recipe(zi, "weapon", st)),
  ...SLOTS_BUT_WEAPON.map((sl) => recipe(zi, sl)),
]);

/** Each guardian's named legendary (drop only, ×1.4 a normal piece). */
export const LEGENDARY_RECIPES: ForgeRecipeDef[] = ZONES.map((zone, zi) => {
  const leg = zone.gear?.legendary ?? { slot: "weapon" as EquipSlot, style: STYLES[zi % 3], name: `Relic of ${zone.name}`, desc: "An artifact the guardian kept." };
  return {
    id: `legendary_${zone.id}`,
    name: leg.name,
    slot: leg.slot,
    tier: zi + 1,
    minForgeLevel: 99,
    reqSkillLevel: 99,
    xp: 0,
    costStones: 0,
    materials: {},
    baseStats: lineStats(zi, leg.slot, 1.4),
    affinityTag: leg.slot === "weapon" ? "sword" : "jade",
    desc: leg.desc,
    style: leg.slot === "weapon" ? leg.style ?? STYLES[zi % 3] : undefined,
    line: zi,
    dropOnly: true,
    legendary: true,
  };
});

/** The Sons of Destiny's Fated Relics (data/martial/campaignRelics.ts): drop only, ×1.4 a normal piece like a guardian's
 *  legendary, at the tier of the realm's campaign boss. A Destroy verdict shatters it: one tier lower. */
export const RELIC_RECIPES: ForgeRecipeDef[] = CAMPAIGN_RELICS.flatMap((rel) =>
  [false, true].map((shattered): ForgeRecipeDef => {
    const zi = shattered ? Math.max(0, rel.zi - 1) : rel.zi;
    return {
      id: `relic_${rel.realmId}${shattered ? "_shattered" : ""}`,
      name: shattered ? `Shattered ${rel.name}` : rel.name,
      slot: rel.slot,
      tier: zi + 1,
      minForgeLevel: 99,
      reqSkillLevel: 99,
      xp: 0,
      costStones: 0,
      materials: {},
      baseStats: lineStats(zi, rel.slot, 1.4),
      affinityTag: rel.slot === "weapon" ? STYLE_TAG[rel.style ?? "blade"] : rel.slot === "armor" || rel.slot === "cape" ? "robe" : "jade",
      desc: shattered ? `${rel.desc} You broke it, and its shards still hold some of the luck.` : rel.desc,
      style: rel.slot === "weapon" ? rel.style ?? "blade" : undefined,
      dropOnly: true,
      legendary: true,
      relicOf: rel.realmId,
    };
  })
);

/** A random piece of a zone's line (hunting drops). */
export function gearDropRecipe(zi: number): ForgeRecipeDef | undefined {
  const list = GEAR_LINE_RECIPES.filter((r) => r.line === zi);
  return list[Math.floor(Math.random() * list.length)];
}

/** Set bonuses by pieces worn from one line. */
export const SET_BONUS = [
  { pieces: 2, text: "+6% hunting attack", attackPct: 0.06 },
  { pieces: 4, text: "+8% defence, +6% health", defensePct: 0.08, hpPct: 0.06 },
  { pieces: 6, text: "+12% damage and +15% spoils against this zone's creatures", zoneDamage: 0.12, zoneSpoils: 0.15 },
] as const;
