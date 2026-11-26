// Regional specialties: one talisman per region of the world (src/data/regions.ts), written at the
// Talisman Desk from what all five crafts gather there plus the region's hunting trophy. They give the
// crafts a reason to meet: to make a region's specialty you need its ore, timber, herb, fish and hide.
//
// - Using one gives a strong timed buff in the region's character (the scroll buff slot).
// - Writing each one for the first time adds a small permanent bonus (collectLifeBonuses), so the
//   fourteen together are a long-term collection, and the slow late realms gain something to chase.
import type { ResourceKey, ScrollDef, ScrollKey } from "../types/game";
import type { BuffEffects } from "../types/skills";
import { ZONES } from "./martial/zones";
import { gatheringInRegion } from "./regions";

export interface RegionSpecialty {
  key: ScrollKey;
  /** Region (hunting ground) id. */
  regionId: string;
  name: string;
  flavour: string;
  buff: BuffEffects;
  minutes: number;
  /** Kept for good the first time it is written. */
  permanent: BuffEffects;
}

const S = (key: string, regionId: string, name: string, flavour: string, buff: BuffEffects, permanent: BuffEffects): RegionSpecialty => ({
  key: key as ScrollKey,
  regionId,
  name,
  flavour,
  buff,
  minutes: 60,
  permanent,
});

export const REGION_SPECIALTIES: RegionSpecialty[] = [
  S("spec_bamboo_hollows", "bamboo_hollows", "Mist-Fox Bamboo Charm",
    "Bamboo paper inked with copper and dew, tied with a fox's fang. The hollows open their paths to whoever carries it.",
    { gatherSpeed: 0.2, doubleDrop: 0.1 }, { gatherSpeed: 0.02 }),
  S("spec_misty_thickets", "misty_thickets", "Stag-Antler Fog Ward",
    "Antler dust and ironwood ash pressed into a ward. The fog of the thickets will not let anything hurt its bearer twice.",
    { huntDefense: 0.15, huntHp: 0.15 }, { huntHp: 0.02 }),
  S("spec_ironback_ravine", "ironback_ravine", "Ironback Amber Seal",
    "Resin amber poured over a shard of ironback plate. The seal strikes like a charging boar.",
    { huntAttack: 0.2, huntSpoils: 0.1 }, { huntAttack: 0.02 }),
  S("spec_lotus_marshes", "lotus_marshes", "Blood-Lotus Crow Talisman",
    "Frost lotus and a blood-crow plume on peach-wood paper. The marsh's stillness settles in the chest.",
    { meditationXp: 0.25, qiMult: 0.1 }, { qiMult: 0.01 }),
  S("spec_coldiron_caverns", "coldiron_caverns", "Golem-Heart Forge Seal",
    "Cinnabar and ghost willow wound around a golem's heartstone. Every hand that works near it works quicker.",
    { craftSpeed: 0.25, skillXp: 0.1 }, { craftSpeed: 0.02 }),
  S("spec_frostveil_steppe", "frostveil_steppe", "Frostfang Snow-Lotus Ward",
    "Snow lotus and frostfang ivory in a ward of white jade. It keeps the heart cold when Heaven tests it.",
    { breakBonus: 8, heartWard: 0.15 }, { breakBonus: 1 }),
  S("spec_ashen_wastes", "ashen_wastes", "Ashsteel Battle Edict",
    "An old war edict copied in bloodvine ink onto wutong paper, weighted with ashsteel. The dead armies still answer it.",
    { powerMult: 0.15, huntAttack: 0.15 }, { powerMult: 0.02 }),
  S("spec_wyrm_trench", "wyrm_trench", "Wyrm-Ember Dao Seal",
    "A Dao fruit sealed in world-tree bark over a wyrm's ember heart. Lessons come quickly in its warmth.",
    { skillXp: 0.2, gatherSpeed: 0.15 }, { skillXp: 0.02 }),
  S("spec_abyss_underways", "abyss_underways", "Abyssal Silk Dream Lantern",
    "Dreamshade and lanternfish oil behind a screen of abyssal silk. Poisons fade and the mind sinks deep.",
    { detox: 0.5, meditationXp: 0.2, qiMult: 0.1 }, { qiMult: 0.01 }),
  S("spec_roc_peaks", "roc_peaks", "Storm-Talon Thunder Drum",
    "A charm drum of kui hide and storm-pine, struck with a roc's talon. Beasts drop more when it sounds.",
    { huntSpoils: 0.25, doubleDrop: 0.15 }, { huntSpoils: 0.02 }),
  S("spec_cloud_sea", "cloud_sea", "Cloud-Whale Ambergris Censer",
    "Ambergris burned on cloudwood over skystone. The smoke carries Qi the way the cloud sea carries whales.",
    { qiMult: 0.15, tapQiMult: 0.25 }, { qiMult: 0.01 }),
  S("spec_starfall_ruins", "starfall_ruins", "Fallen-Star Osmanthus Chart",
    "A star chart drawn in osmanthus ink around a fallen star's core. It shows the gap in Heaven's guard.",
    { breakBonus: 10, heartWard: 0.15 }, { breakBonus: 1 }),
  S("spec_relic_ruins", "relic_ruins", "Pagoda-Relic Fusang Seal",
    "Fusang wood and a pagoda relic shard bound with immortal herbs. Old masters seem to guide every hand.",
    { gatherSpeed: 0.2, craftSpeed: 0.2 }, { gatherSpeed: 0.02, craftSpeed: 0.02 }),
  S("spec_unwritten_edge", "unwritten_edge", "Script-Ash Unwritten Edict",
    "An edict written in the ash of the Heavenly Script on jianmu paper. For an hour, nothing is written for you.",
    { qiMult: 0.15, powerMult: 0.15, skillXp: 0.15 }, { qiMult: 0.02, powerMult: 0.02 }),
];

export const SPECIALTY_BY_KEY = new Map(REGION_SPECIALTIES.map((s) => [s.key as string, s]));

const LABEL: Record<string, string> = {
  qiMult: "idle Qi",
  tapQiMult: "meditation Qi",
  powerMult: "power",
  gatherSpeed: "gathering speed",
  craftSpeed: "crafting speed",
  skillXp: "skill XP",
  meditationXp: "Meditation XP",
  doubleDrop: "double drops",
  huntAttack: "hunting attack",
  huntDefense: "hunting defence",
  huntHp: "hunting health",
  huntSpoils: "hunting spoils",
  detox: "toxicity decay",
  heartWard: "against Heart Demons",
};

/** "+20% gathering speed, +10% double drops" */
export function effectsText(e: BuffEffects): string {
  return (Object.entries(e) as [string, number][])
    .filter(([, v]) => v)
    .map(([k, v]) => (k === "breakBonus" ? `+${v}% breakthrough chance` : `+${Math.round(v * 100)}% ${LABEL[k] ?? k}`))
    .join(", ");
}

/** What a specialty is written from: the main material of each craft's main spot in the region (2 each),
 *  of each second spot (1 each) and the region's hunting trophy (3). */
export function specialtyMaterials(s: RegionSpecialty): Partial<Record<ResourceKey, number>> {
  const zi = ZONES.findIndex((z) => z.id === s.regionId);
  const out: Partial<Record<ResourceKey, number>> = {};
  for (const n of gatheringInRegion(zi)) out[n.primaryDrop.key] = (out[n.primaryDrop.key] ?? 0) + (n.secondSpot ? 1 : 2);
  const trophy = ZONES[zi]?.material;
  if (trophy) out[trophy] = (out[trophy] ?? 0) + 3;
  return out;
}

/** The specialties as Talisman Desk recipes (craftingData adds them to SCROLL_RECIPES). */
export const REGION_SPECIALTY_RECIPES: ScrollDef[] = REGION_SPECIALTIES.map((s) => {
  const zi = ZONES.findIndex((z) => z.id === s.regionId);
  return {
    key: s.key,
    name: s.name,
    kind: "utility",
    minWorkshopLevel: Math.min(4, 1 + Math.floor(zi / 4)),
    reqSkillLevel: Math.max(1, Math.min(95, zi * 7 + 3)),
    xp: 0,
    materials: specialtyMaterials(s),
    costStones: Math.round(40 * Math.pow(zi + 1, 1.6)),
    effect: { buff: { effects: s.buff, minutes: s.minutes } },
    desc: `${ZONES[zi]?.name ?? "Regional"} specialty. ${s.flavour} ${effectsText(s.buff)} for ${s.minutes} minutes; the first one you write also gives ${effectsText(s.permanent)} for good.`,
  };
});

/** Permanent bonuses of every specialty written at least once. */
export function specialtyPermanentEffects(made: readonly string[] | undefined): BuffEffects[] {
  return (made ?? []).map((k) => SPECIALTY_BY_KEY.get(k)?.permanent).filter((e): e is BuffEffects => Boolean(e));
}
