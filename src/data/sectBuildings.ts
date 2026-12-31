import { pickFresh, remember } from "../game/freshPick";
import { heartHallMult } from "./heart";
import { throneWorksMult } from "../game/throneBonus";
import { standingWork } from "../game/standingWork";
// Sect buildings (Phase 4): upgrade costs (stones + materials + time), what each level
// unlocks, and the Library / Training Grounds activities. Tune numbers freely.

import { SKILL_TUNING } from "./skills/tuning";
import { CULTIVATION_TUNING } from "./cultivation/tuning";
import {
  BUILDINGS,
  CROPS,
  PILLS,
  REALMS,
  REALM_TARGETS,
  TECHNIQUES,
} from "./gameData";
import { FORGE_RECIPES, RESOURCES, SCROLL_RECIPES, SECRET_GROVES } from "./craftingData";
import { SOIL_UPGRADES } from "./garden";
import {
  Companion,
  CropKey,
  GameState,
  HallPetition,
  IdleSkillId,
  PillKey,
  ResourceKey,
  ScrollKey,
} from "../types/game";

// ---------------------------------------------------------------------------
// Generic cost (used by building upgrades, soil upgrades, studies, drills, supplies)
// ---------------------------------------------------------------------------

export interface ItemCost {
  stones?: number;
  resources?: Partial<Record<ResourceKey, number>>;
  herbs?: Partial<Record<CropKey, number>>;
  pills?: Partial<Record<PillKey, number>>;
  scrolls?: Partial<Record<ScrollKey, number>>;
}

export interface CostLine {
  id: string;
  label: string;
  need: number;
  have: number;
  ok: boolean;
}

type CostState = Pick<GameState, "stones" | "resources" | "herbs" | "pills" | "scrolls">;

const SCROLL_NAMES: Record<ScrollKey, string> = Object.fromEntries(
  SCROLL_RECIPES.map((s) => [s.key, s.name])
) as Record<ScrollKey, string>;

export function costLines(state: CostState, cost: ItemCost): CostLine[] {
  const lines: CostLine[] = [];
  if (cost.stones && cost.stones > 0) {
    const have = Math.floor(state.stones);
    lines.push({ id: "stones", label: "Spirit Stones", need: cost.stones, have, ok: have >= cost.stones });
  }
  (Object.entries(cost.resources ?? {}) as [ResourceKey, number][]).forEach(([k, n]) => {
    const have = state.resources[k] ?? 0;
    lines.push({ id: `res:${k}`, label: RESOURCES[k]?.name ?? k, need: n, have, ok: have >= n });
  });
  (Object.entries(cost.herbs ?? {}) as [CropKey, number][]).forEach(([k, n]) => {
    const have = state.herbs[k] ?? 0;
    lines.push({ id: `herb:${k}`, label: CROPS[k]?.name ?? k, need: n, have, ok: have >= n });
  });
  (Object.entries(cost.pills ?? {}) as [PillKey, number][]).forEach(([k, n]) => {
    const have = state.pills[k] ?? 0;
    const name = PILLS.find((p) => p.key === k)?.name ?? k;
    lines.push({ id: `pill:${k}`, label: name, need: n, have, ok: have >= n });
  });
  (Object.entries(cost.scrolls ?? {}) as [ScrollKey, number][]).forEach(([k, n]) => {
    const have = state.scrolls[k] ?? 0;
    lines.push({ id: `scroll:${k}`, label: SCROLL_NAMES[k] ?? k, need: n, have, ok: have >= n });
  });
  return lines;
}

export function canPay(state: CostState, cost: ItemCost): boolean {
  return costLines(state, cost).every((l) => l.ok);
}

/** Returns the state fields after paying. Call canPay first. */
export function payCost<T extends CostState>(state: T, cost: ItemCost): T {
  const resources = { ...state.resources };
  const herbs = { ...state.herbs };
  const pills = { ...state.pills };
  const scrolls = { ...state.scrolls };
  (Object.entries(cost.resources ?? {}) as [ResourceKey, number][]).forEach(([k, n]) => {
    resources[k] = Math.max(0, (resources[k] ?? 0) - n);
  });
  (Object.entries(cost.herbs ?? {}) as [CropKey, number][]).forEach(([k, n]) => {
    herbs[k] = Math.max(0, (herbs[k] ?? 0) - n);
  });
  (Object.entries(cost.pills ?? {}) as [PillKey, number][]).forEach(([k, n]) => {
    pills[k] = Math.max(0, (pills[k] ?? 0) - n);
  });
  (Object.entries(cost.scrolls ?? {}) as [ScrollKey, number][]).forEach(([k, n]) => {
    scrolls[k] = Math.max(0, (scrolls[k] ?? 0) - n);
  });
  return {
    ...state,
    stones: state.stones - (cost.stones ?? 0),
    resources,
    herbs,
    pills,
    scrolls,
  };
}

export function describeCost(cost: ItemCost): string {
  return costLines(
    { stones: 0, resources: {} as Record<ResourceKey, number>, herbs: {} as Record<CropKey, number>, pills: {} as Record<PillKey, number>, scrolls: {} as Record<ScrollKey, number> },
    cost
  )
    .map((l) => `${l.need} ${l.label}`)
    .join(" + ");
}

// ---------------------------------------------------------------------------
// Building names on the map (short, player-facing)
// ---------------------------------------------------------------------------

export const BUILDING_SHORT_NAME: Record<string, string> = {
  herb_terrace: "Herb Terrace",
  alchemy_hall: "Alchemy Hall",
  artifact_forge: "Forge",
  scripture_tower: "Archive Pavilion",
  martial_arena: "Training Grounds",
  talisman_pavilion: "Talisman Workshop",
  spirit_vein: "Spirit Vein",
  grand_gate: "Mountain Gate",
  jade_pavilion: "Inner Pavilion",
  shadow_hall: "Shadow Hall",
  spirit_kitchen: "Spirit Kitchen",
};

/** The halls' names on the Sect map's medallions, and in the All halls list on the same page (one name per hall
 *  there: the list said "Inner Pavilion" under a map that says "Pavilion"). */
export const BUILDING_MAP_NAME: Record<string, string> = {
  grand_gate: "Gate",
  martial_arena: "Training",
  spirit_kitchen: "Kitchen",
  herb_terrace: "Herb Terrace",
  alchemy_hall: "Alchemy",
  artifact_forge: "Forge",
  talisman_pavilion: "Talismans",
  spirit_vein: "Spirit Vein",
  shadow_hall: "Shadow Hall",
  jade_pavilion: "Pavilion",
  scripture_tower: "Archive",
};

/** Buildings whose activity already works at Lv.0 (shown as "Lv.0", not locked). */
export const BUILDING_WORKS_UNBUILT = new Set<string>([
  "herb_terrace",
  "alchemy_hall",
  "artifact_forge",
  "talisman_pavilion",
  "spirit_vein",
  "grand_gate",
  "spirit_kitchen",
]);

/** One line on what you do inside each building. */
/** What each hall is for, at a glance (the hall banner shows it in every mode; owner, Dec 2026: “some sect houses
 *  confuse me, like training, not sure what to do”). */
export const BUILDING_FOR: Record<string, string> = {
  herb_terrace: "Plant · tend · harvest herbs",
  alchemy_hall: "Brew pills · Qi, breakthroughs, battle",
  // "· refine it" is added once the Refinery opens (SectAndAlchemyView: REFINE_LINE).
  artifact_forge: "Forge gear",
  scripture_tower: "Study manuals · Grand Archive",
  martial_arena: "Drill companions · temper your body",
  talisman_pavilion: "Scribe talismans",
  spirit_vein: "Stones and Qi · ore, timber, beasts",
  grand_gate: "Visitors · offerings · blessings",
  jade_pavilion: "Gatherings and incense with companions",
  shadow_hall: "Informants · warnings · rumours",
  spirit_kitchen: "Cook dishes · Spirit Fishing",
};

/** The Forge's line once the Refinery is open (the tale's scene or Forge Lv.3: featureOpen(state, "refine")). */
export const REFINE_LINE = "Forge gear · refine it: temper, fuse, smelt";

export const BUILDING_ACTIVITY: Record<string, string> = {
  herb_terrace: "Plant seeds, tend plots and harvest spirit herbs.",
  alchemy_hall: "Brew herbs and beast parts into pills for Qi, breakthroughs, battle and companions.",
  artifact_forge: "Forge weapons, robes, treasures and gathering tools; temper, smelt and fuse gear.",
  scripture_tower:
    "Study old manuals for insight and mastery, and open the Grand Archive of characters, items, enemies and worlds.",
  martial_arena: "Drill companions with pills to raise their level, and run Body Tempering sessions.",
  talisman_pavilion: "Scribe talismans for battle, breakthroughs, seclusion and timed buffs.",
  spirit_vein: "Gather ore, timber and beast materials (also while offline).",
  grand_gate: "Greet visitors at the gate and open the way to stronger domains and hunting groves.",
  jade_pavilion: "Private chambers for Pavilion Gatherings and lotus incense with your companions.",
  shadow_hall: "Informants who settle the regions, warn you of threats and bring rumours; richer campaign spoils.",
  spirit_kitchen: "Cook spirit dishes from fish, meat and wild herbs. Speeds Cooking and Spirit Fishing.",
};

// ---------------------------------------------------------------------------
// Upgrade cost: stones (existing curve) + materials from Lv.2 onward + build time
// ---------------------------------------------------------------------------

type MatLine = { res?: ResourceKey[]; herb?: CropKey[]; base: number };

const ORE: ResourceKey[] = ["copper_ore", "cold_iron", "starsteel", "heaven_jade"];
const WOOD: ResourceKey[] = ["spirit_bamboo", "ironwood", "thunder_wood", "immortal_wood"];
const ARCANE: ResourceKey[] = ["spirit_ink", "spirit_ink", "runic_sand", "void_essence"];
const BEAST: ResourceKey[] = ["beast_hide", "beast_hide", "beast_core", "dragon_scale"];

/** Two material lines per building. Each line has one material per tier (Lv.2-4, 5-7, 8-10, 11+). */
const UPGRADE_MATERIALS: Record<string, MatLine[]> = {
  spirit_vein: [{ res: ORE, base: 3 }, { res: ["spirit_quartz", "spirit_quartz", "runic_sand", "void_essence"], base: 1 }],
  herb_terrace: [{ res: WOOD, base: 3 }, { herb: ["grass", "lotus", "ginseng", "dewflower"], base: 2 }],
  alchemy_hall: [{ res: ORE, base: 2 }, { herb: ["grass", "lotus", "orchid", "flameberry"], base: 2 }],
  scripture_tower: [{ res: WOOD, base: 3 }, { res: ARCANE, base: 2 }],
  martial_arena: [{ res: WOOD, base: 3 }, { res: BEAST, base: 2 }],
  jade_pavilion: [{ res: WOOD, base: 3 }, { res: ["spirit_quartz", "spirit_quartz", "heaven_jade", "heaven_jade"], base: 1 }],
  shadow_hall: [{ res: ["beast_hide", "beast_hide", "beast_core", "demon_core"], base: 2 }, { res: ARCANE, base: 2 }],
  grand_gate: [{ res: ORE, base: 3 }, { res: WOOD, base: 3 }],
  artifact_forge: [{ res: ORE, base: 3 }, { res: WOOD, base: 2 }],
  talisman_pavilion: [{ res: WOOD, base: 2 }, { res: ARCANE, base: 2 }],
  spirit_kitchen: [{ res: WOOD, base: 3 }, { res: ["copper_ore", "cold_iron", "starsteel", "heaven_jade"], base: 2 }],
};

/** What the next level costs; with `state`, the Master of Works' discount on the stones (game/throneBonus.ts). */
export function getBuildingUpgradeCost(buildingId: string, currentLevel: number, state?: Pick<GameState, "throne" | "companions">): ItemCost {
  const def = BUILDINGS.find((b) => b.id === buildingId);
  if (!def) return {};
  const stones = Math.round(def.baseCostStones * Math.pow(def.costMult, currentLevel) * (state ? throneWorksMult(state) : 1));
  const target = currentLevel + 1;
  // Constructing (Lv.1) costs only stones so a new sect can get started.
  if (target <= 1) return { stones };
  const tier = Math.min(3, Math.floor((target - 2) / 3));
  const step = 1 + ((target - 2) % 3);
  const resources: Partial<Record<ResourceKey, number>> = {};
  const herbs: Partial<Record<CropKey, number>> = {};
  // Each band of three levels asks for more as well as for better (review: it topped out at 9 units).
  const band = 1 + Math.floor((target - 2) / 3);
  (UPGRADE_MATERIALS[buildingId] ?? []).forEach((line) => {
    const amount = line.base * step * band;
    if (line.res) {
      const k = line.res[tier];
      resources[k] = (resources[k] ?? 0) + amount;
    } else if (line.herb) {
      const k = line.herb[tier];
      herbs[k] = (herbs[k] ?? 0) + amount;
    }
  });
  return { stones, resources, herbs };
}

// ---------------------------------------------------------------------------
// Library (scripture_tower): study activities
// ---------------------------------------------------------------------------

export interface LibraryStudyDef {
  id: string;
  name: string;
  desc: string;
  minLevel: number;
  durationSec: number;
  cost: ItemCost;
  reward: {
    insight?: number;
    /** Seconds of mastery added to the technique you are cultivating. */
    masterySec?: number;
    skillXp?: { skill: IdleSkillId; amount: number };
  };
}

export const LIBRARY_STUDIES: LibraryStudyDef[] = [
  {
    id: "herbal_contemplation",
    name: "Herbal Contemplation",
    desc: "Burn spirit grass as incense while reading breathing primers. Deepens your current technique.",
    minLevel: 1,
    durationSec: 45,
    cost: { herbs: { grass: 3 } },
    reward: { masterySec: 600 },
  },
  {
    id: "copy_jade_slips",
    name: "Copy Jade Slips",
    desc: "Copy old scriptures by hand. Each finished copy grants Dao Insight for your Dao Tree.",
    minLevel: 1,
    durationSec: 120,
    cost: { stones: 20, resources: { spirit_ink: 3, spirit_bamboo: 2 } },
    reward: { insight: 1 },
  },
  {
    id: "smithing_manuals",
    name: "Smithing Manuals",
    desc: "Study the old sect's forge diagrams. Raises your Forging skill without spending much ore.",
    minLevel: 2,
    durationSec: 90,
    cost: { resources: { spirit_ink: 2, copper_ore: 2 } },
    reward: { skillXp: { skill: "forging", amount: 90 } },
  },
  {
    id: "talisman_theory",
    name: "Talisman Theory",
    desc: "Practice seal strokes in trays of runic sand. Raises your Scribing skill.",
    minLevel: 2,
    durationSec: 90,
    cost: { resources: { spirit_ink: 3, runic_sand: 1 } },
    reward: { skillXp: { skill: "scribing", amount: 90 } },
  },
  {
    id: "lotus_sutra",
    name: "Jade Lotus Recitation",
    desc: "Recite scripture over floating Jade Lotus blossoms. Greatly deepens your current technique.",
    minLevel: 3,
    durationSec: 90,
    cost: { herbs: { lotus: 2 }, resources: { spirit_ink: 2 } },
    reward: { masterySec: 1800 },
  },
  {
    id: "forbidden_manual",
    name: "Decipher Forbidden Manual",
    desc: "Unseal a demonic manual with a Blood-Marrow Pill and a fiend core. Grants a large burst of Dao Insight.",
    minLevel: 5,
    durationSec: 240,
    cost: { pills: { demonPill: 1 }, resources: { demon_core: 1, spirit_ink: 4 } },
    reward: { insight: 2 },
  },
];

/** What a round gives. `skillXp` is the manual's experience at the craft's level (game/study.ts studySkillXp). */
export function describeStudyReward(def: LibraryStudyDef, skillXp?: number): string {
  const parts: string[] = [];
  if (def.reward.insight) parts.push(`+${def.reward.insight} Dao Insight`);
  if (def.reward.masterySec) parts.push(`+${Math.round(def.reward.masterySec / 60)} min mastery`);
  if (def.reward.skillXp) {
    const label = def.reward.skillXp.skill === "forging" ? "Forging" : def.reward.skillXp.skill === "scribing" ? "Scribing" : def.reward.skillXp.skill;
    parts.push(`+${skillXp ?? def.reward.skillXp.amount} ${label} XP`);
  }
  return parts.join(" · ");
}

// ---------------------------------------------------------------------------
// Training Grounds (martial_arena): companion drills
// ---------------------------------------------------------------------------

export interface TrainingDrillDef {
  id: string;
  name: string;
  desc: string;
  minLevel: number;
  durationSec: number;
  cost: ItemCost;
  /** Battle experience a round gives at Grounds Lv.1 (game/training.ts drillXp: more with each level of the Grounds). */
  xp: number;
  trust?: number;
  awe?: number;
}

export const TRAINING_DRILLS: TrainingDrillDef[] = [
  {
    id: "sparring",
    name: "Sparring Drill",
    desc: "Rounds on the sand, a Spirit Qi Pill between them.",
    minLevel: 1,
    durationSec: 60,
    cost: { stones: 15, pills: { qiPill: 1 } },
    xp: 150,
    trust: 1,
  },
  {
    id: "blood_marrow",
    name: "Blood-Marrow Tempering",
    desc: "Beast-hide weights and a Blood-Marrow Pill for muscle and bone.",
    minLevel: 3,
    durationSec: 150,
    cost: { pills: { demonPill: 1 }, resources: { beast_hide: 2 } },
    xp: 600,
    awe: 1,
  },
  {
    id: "meridian_opening",
    name: "Meridian Opening",
    desc: "A Nine-Star Meridian Pill guided through the channels, a beast core as the focus.",
    minLevel: 5,
    durationSec: 300,
    cost: { pills: { meridianPill: 1 }, resources: { beast_core: 1 } },
    xp: 2000,
    trust: 2,
    awe: 2,
  },
];

export function describeDrillReward(def: TrainingDrillDef, groundsLevel = 1): string {
  const xp = Math.round(def.xp * (1 + Math.max(0, groundsLevel - 1) * 0.1));
  const parts = [`+${xp.toLocaleString()} XP`];
  if (def.trust) parts.push(`+${def.trust} Trust`);
  if (def.awe) parts.push(`+${def.awe} Awe`);
  return parts.join(" · ");
}

// ---------------------------------------------------------------------------
// What each building level unlocks (shown on the Upgrades tab)
// ---------------------------------------------------------------------------

export interface BuildingPerk {
  level: number;
  text: string;
}

const SPEED_LINE = "Each level: jobs here run 4% faster (up to 50%)";

export function getBuildingPerks(buildingId: string, companions: Companion[] = []): {
  perLevel: string[];
  milestones: BuildingPerk[];
} {
  const perLevel: string[] = [];
  const milestones: BuildingPerk[] = [];
  const add = (level: number, text: string) => milestones.push({ level, text });

  const SKILL_LINE = (names: string) => `Each level: ${names} ${Math.round(SKILL_TUNING.buildingSkillBonusPerLevel * 100)}% faster`;
  const QUEUE_LINE = `Lv.${SKILL_TUNING.queueBonusLevels.join(" and Lv.")}: +1 queue slot each`;
  // The forge alone keeps a size per order (timedActions.BULK_STATIONS take all you can afford).
  const FORGE_QUEUE_LINE = `${QUEUE_LINE} · each level: +${SKILL_TUNING.batchPerBuildingLevel} per order`;
  switch (buildingId) {
    case "alchemy_hall":
      perLevel.push(SPEED_LINE, QUEUE_LINE, "Formulas unlock with the Alchemy skill (Character › Life)");
      break;
    case "spirit_kitchen":
      perLevel.push(SPEED_LINE, QUEUE_LINE, SKILL_LINE("Spirit Fishing"));
      break;
    case "artifact_forge": {
      perLevel.push(SPEED_LINE, FORGE_QUEUE_LINE, "Each level: +4% chance of rarer gear", "Each level: temper 3% cheaper (to 30%), smelting +6% Essence");
      // The Refinery's later arts (game/refinery.ts REFINE_TUNING.passAt / holdAt).
      add(3, "Refinery: pass on temper");
      add(5, "Refinery: hold a stat when re-forging");
      const byLevel = new Map<number, string[]>();
      FORGE_RECIPES.filter((r) => r.line === undefined && !r.dropOnly).forEach((r) => byLevel.set(r.minForgeLevel, [...(byLevel.get(r.minForgeLevel) ?? []), r.name]));
      // The ladder's arms by their real tier (the list said "Tier level+1", which stopped being true past Lv.4).
      const ladder = new Map<number, number>();
      FORGE_RECIPES.filter((r) => r.line !== undefined && !r.dropOnly).forEach((r) => ladder.set(r.minForgeLevel, Math.max(ladder.get(r.minForgeLevel) ?? 0, r.tier)));
      ladder.forEach((tier, lvl) => add(lvl, `Ladder of Arms: to tier ${tier}`));
      byLevel.forEach((names, lvl) => add(lvl, `${names.length > 1 ? "Recipes" : "Recipe"}: ${names.join(", ")}`));
      break;
    }
    case "talisman_pavilion":
      perLevel.push(SPEED_LINE, QUEUE_LINE);
      SCROLL_RECIPES.forEach((s) => add(s.minWorkshopLevel, `Recipe: ${s.name}`));
      break;
    case "scripture_tower":
      perLevel.push(SPEED_LINE, "Each level: +10% Qi from meditation", "Each level: Meditation skill XP +3%", "Each level: more Dao Insight from study in a day (3, 8, 13, 20, 27, 36 … 80 at Lv.10)");
      add(1, "Grand Archive & Art Gallery (Characters, Items, Enemies, Worlds, All Art)");
      LIBRARY_STUDIES.forEach((s) => add(s.minLevel, `Study: ${s.name}`));
      TECHNIQUES.filter((t) => t.unlockTowerLevel > 0).forEach((t) =>
        add(
          t.unlockTowerLevel,
          `Technique: ${t.name}${t.unlockRealm > 0 ? ` (also needs ${REALMS[t.unlockRealm]?.name ?? "a higher realm"})` : ""}`
        )
      );
      break;
    case "martial_arena":
      perLevel.push(SPEED_LINE, "Each level: +45 Party Power, expeditions 5% shorter", SKILL_LINE("Beast Trapping"), "Body Tempering sessions run here (4% faster per level)");
      TRAINING_DRILLS.forEach((d) => add(d.minLevel, `Drill: ${d.name}`));
      break;
    case "herb_terrace":
      perLevel.push("Each level: crops grow 6% faster, +12% double harvest, +2 crop quality", SKILL_LINE("Herb Foraging"));
      SOIL_UPGRADES.forEach((u) => add(u.reqTerrace, `Soil upgrade: ${u.label} (plot Lv.${u.level})`));
      break;
    case "spirit_vein":
      perLevel.push("Each level: +0.45 Spirit Stones/s and +15% passive Qi", SKILL_LINE("Mining and Woodcutting"));
      // Phase 8: the Spirit Gathering Array is part of the Spirit Vein's upgrades.
      add(2, "Meditation spot: Sect Spirit Vein");
      CULTIVATION_TUNING.arrayLevels.forEach((l, i) =>
        add(l, `Spirit Gathering Array ${["I", "II", "III", "IV", "V", "VI"][i]}: +${Math.round(CULTIVATION_TUNING.arrayDensityPerPerk * 100)}% Qi density at every spot (double at the Sect Spirit Vein)`)
      );
      break;
    case "grand_gate": {
      perLevel.push("Each level: +15% Fame & Dread", "Each level: +3% Devotion from Dao Rites offerings");
      REALM_TARGETS.forEach((t) => {
        if (t.minGateLevel > 0) add(t.minGateLevel, `Realm raid: ${t.name}`);
      });
      SECRET_GROVES.forEach((g) => {
        if (g.minGateLevel > 0) add(g.minGateLevel, `Monster grove: ${g.name}`);
      });
      break;
    }
    case "jade_pavilion":
      perLevel.push(
        "Each level: +8% passive Qi from the companion aura (it adds to the Taiyi Dual-Harmony Method) · gatherings build bonds 4% more",
        "Every 3rd level: +1 bond per gift",
        "From Lv.5, each level: a companion's next talk comes half an hour sooner (to 6 h)",
        "From Lv.5, every 2nd level: the burners make a Lotus Incense more each day"
      );
      add(5, "The burners are lit: 1 Lotus Incense a day, away too");
      break;
    case "shadow_hall":
      perLevel.push("Each level: threats wait 2h longer · +15% campaign spoils · +2 Influence per conquest", "Every 2nd level: an informant (Order +4 a day in a region)", "Every 2nd level: a rumour more each day");
      break;
    default:
      break;
  }

  companions.forEach((c) => {
    const t = c.arrivalTrigger;
    if (t?.buildingId === buildingId && (t.minBuildingLevel ?? 0) > 0) {
      add(t.minBuildingLevel ?? 1, `Visitor arrives: ${c.name}`);
    }
  });

  milestones.sort((a, b) => a.level - b.level);
  return { perLevel, milestones };
}

// ---------------------------------------------------------------------------
// Reincarnated Sovereign Sect Restoration: Companion Hall Masters & Petitions
// ---------------------------------------------------------------------------

export interface CompanionHallFit {
  tier: "S" | "A" | "B";
  specialtyTitle: string;
  effectLabel: string;
  qiBonusPct: number;
  stonesPerSecBonus: number;
  powerBonus: number;
  growSpeedPct: number;
  gatherSpeedPct: number;
  /** The hall's own work under them, faster by this (HALL_WORK; 0 where the hall has its own figure already). */
  workPct: number;
}

/**
 * What a master speeds in their own hall. Their Qi is summed over every hall under one cap, which seven masters of a
 * late court pass three times over (468% promised, 150% counted: the owner's save, 28 Dec 2026), so it hardly mattered who kept
 * which hall. This part belongs to the hall alone. The Garden and the Spirit Vein already had theirs (grow, gather).
 */
export const HALL_WORK: Record<string, string> = {
  spirit_kitchen: "cooking speed",
  alchemy_hall: "brewing speed",
  artifact_forge: "forging speed",
  talisman_pavilion: "scribing speed",
  scripture_tower: "study speed",
  martial_arena: "drill and tempering speed",
  jade_pavilion: "faster talks",
  shadow_hall: "Order from informants",
  grand_gate: "faster guests",
};

export const HALL_SIGNATURE_COMPANIONS: Record<string, { tierS: string[]; tierA: string[]; title: string }> = {
  spirit_kitchen: {
    tierS: ["linyue", "waner", "yunxi"],
    tierA: ["shenlian", "fengzhi"],
    title: "Spirit Kitchen Steward",
  },
  herb_terrace: {
    tierS: ["linyue", "xuanji", "yunxi"],
    tierA: ["shenlian", "qingxue"],
    title: "Spirit-Terrace Herbalist",
  },
  alchemy_hall: {
    tierS: ["shenlian", "xuanji"],
    tierA: ["linyue", "waner", "yunxi"],
    title: "Grand Cauldron Overseer",
  },
  artifact_forge: {
    tierS: ["ruoxi", "yanfeiyan", "fengling"],
    tierA: ["tieshan", "qingcheng"],
    title: "Crimson Anvil Warden",
  },
  scripture_tower: {
    tierS: ["qingxue", "lengshuang"],
    tierA: ["shenlian", "qingcheng", "xiewuyou"],
    title: "Scripture Vault Archivist",
  },
  martial_arena: {
    tierS: ["ruoxi", "baizhan", "tieshan", "fengling"],
    tierA: ["qingxue", "lengshuang"],
    title: "Celestial Drill Marshal",
  },
  talisman_pavilion: {
    tierS: ["qingxue", "waner", "yemo"],
    tierA: ["shenlian", "qingcheng"],
    title: "Vermilion Talisman Scribe",
  },
  spirit_vein: {
    tierS: ["qingcheng", "fengzhi", "yunxi"],
    tierA: ["linyue", "qingxue"],
    title: "Dragon-Vein Chancellor",
  },
  grand_gate: {
    tierS: ["qingcheng", "ruoxi", "lingxiao"],
    tierA: ["yanfeiyan", "fengzhi"],
    title: "Mountain Gate Warden",
  },
  jade_pavilion: {
    tierS: ["waner", "chilian", "yemo"],
    tierA: ["qingxue", "shenlian", "linyue"],
    title: "Inner Court Matron",
  },
  shadow_hall: {
    tierS: ["waner", "qingcheng", "chilian", "yemo"],
    tierA: ["fengzhi", "ruoxi"],
    title: "Shadow Spymistress",
  },
};

/** Bounds on what Hall Masters add: companion levels counted, the summed Qi bonus and stones per second. */
export const HALL_MASTER_CAPS = { levelTerm: 20, qiPct: 150, stonesPerSec: 12, workPct: 45 };

export function getCompanionHallFit(
  companion: Companion,
  buildingId: string,
  mode: "asked" | "ordered" = "asked",
  buildingLevel = 1
): CompanionHallFit {
  const sig = HALL_SIGNATURE_COMPANIONS[buildingId] ?? {
    tierS: [],
    tierA: [],
    title: "Hall Overseer",
  };

  let tier: "S" | "A" | "B" = "B";
  if (sig.tierS.includes(companion.id)) {
    tier = "S";
  } else if (
    sig.tierA.includes(companion.id) ||
    (buildingId === "alchemy_hall" && companion.combatRole === "Support") ||
    (buildingId === "martial_arena" && companion.combatRole === "Vanguard") ||
    (buildingId === "shadow_hall" && companion.combatRole === "Tactician") ||
    (buildingId === "scripture_tower" && companion.combatRole === "Tactician")
  ) {
    tier = "A";
  }

  const tierMult = tier === "S" ? 1.55 : tier === "A" ? 1.25 : 1.0;
  const bondStat =
    mode === "ordered"
      ? Math.max(companion.awe, companion.affection * 0.7)
      : Math.max(companion.affection, companion.trust);
  const scale =
    tierMult *
    // Companion levels count up to a point (review: levels have no cap, so the hall bonus ran to ×23).
    (1 + Math.min(HALL_MASTER_CAPS.levelTerm, Math.max(0, companion.level - 1)) * 0.14 + bondStat * 0.005) *
    (1 + Math.max(0, buildingLevel - 1) * 0.06) *
    // A heart in Light gives more of itself to the hall.
    heartHallMult(companion);

  // Ordered by Sovereign Decree gives +20% raw Hall output; Asked Kindly grants extra Harmonious Qi
  const decreeMult = mode === "ordered" ? 1.2 : 1.0;
  const harmonyQiExtra = mode === "asked" ? Math.round(4 * tierMult) : 0;

  let qiBonusPct = harmonyQiExtra;
  let stonesPerSecBonus = 0;
  let powerBonus = 0;
  let growSpeedPct = 0;
  let gatherSpeedPct = 0;
  const workPct = HALL_WORK[buildingId] ? Math.min(HALL_MASTER_CAPS.workPct, Math.round(4 * scale * decreeMult)) : 0;
  const parts: string[] = [];
  if (workPct > 0) parts.push(`+${workPct}% ${HALL_WORK[buildingId]}`);

  switch (buildingId) {
    case "spirit_vein":
      stonesPerSecBonus = Number((0.35 * scale * decreeMult).toFixed(2));
      qiBonusPct += Math.round(8 * scale * decreeMult);
      gatherSpeedPct = Math.round(8 * scale * decreeMult);
      // The gathering speed was granted but never said (audit, Dec 2026).
      parts.push(`+${stonesPerSecBonus} Stones/s`, `+${gatherSpeedPct}% Gather Speed`, `+${qiBonusPct}% Qi`);
      break;
    case "spirit_kitchen":
      gatherSpeedPct = Math.round(6 * scale * decreeMult);
      qiBonusPct += Math.round(5 * scale);
      parts.push(`+${gatherSpeedPct}% Gather Speed`, `+${qiBonusPct}% Qi`);
      break;
    case "herb_terrace":
      growSpeedPct = Math.min(35, Math.round(7 * scale * decreeMult));
      qiBonusPct += Math.round(5 * scale);
      parts.push(`-${growSpeedPct}% Herb Grow Time`, `+${qiBonusPct}% Qi`);
      break;
    case "alchemy_hall":
      qiBonusPct += Math.round(9 * scale * decreeMult);
      powerBonus = Math.round(22 * scale);
      parts.push(`+${qiBonusPct}% Pill & Qi Aura`, `+${powerBonus} Power`);
      break;
    case "scripture_tower":
      qiBonusPct += Math.round(11 * scale * decreeMult);
      powerBonus = Math.round(18 * scale);
      parts.push(`+${qiBonusPct}% Scripture Qi`, `+${powerBonus} Power`);
      break;
    case "martial_arena":
      powerBonus = Math.round(42 * scale * decreeMult);
      parts.push(`+${powerBonus} Party Power`);
      if (qiBonusPct > 0) parts.push(`+${qiBonusPct}% Harmony Qi`);
      break;
    case "artifact_forge":
      powerBonus = Math.round(36 * scale * decreeMult);
      gatherSpeedPct = Math.round(7 * scale * decreeMult);
      parts.push(`+${powerBonus} Forge Power`, `+${gatherSpeedPct}% Gather Speed`);
      break;
    case "talisman_pavilion":
      qiBonusPct += Math.round(7 * scale * decreeMult);
      powerBonus = Math.round(26 * scale * decreeMult);
      parts.push(`+${powerBonus} Ward Power`, `+${qiBonusPct}% Qi`);
      break;
    case "jade_pavilion":
      qiBonusPct += Math.round(12 * scale * decreeMult);
      stonesPerSecBonus = Number((0.22 * scale).toFixed(2));
      parts.push(`+${qiBonusPct}% Consort Aura Qi`, `+${stonesPerSecBonus} Stones/s`);
      break;
    case "shadow_hall":
      stonesPerSecBonus = Number((0.4 * scale * decreeMult).toFixed(2));
      powerBonus = Math.round(24 * scale * decreeMult);
      parts.push(`+${stonesPerSecBonus} Stones/s`, `+${powerBonus} Power`);
      break;
    case "grand_gate":
      powerBonus = Math.round(32 * scale * decreeMult);
      stonesPerSecBonus = Number((0.28 * scale * decreeMult).toFixed(2));
      parts.push(`+${powerBonus} Gate Prestige Power`, `+${stonesPerSecBonus} Stones/s`);
      break;
    default:
      qiBonusPct += Math.round(6 * scale);
      parts.push(`+${qiBonusPct}% Qi`);
      break;
  }

  return {
    tier,
    specialtyTitle: sig.title,
    effectLabel: parts.join(" · "),
    qiBonusPct,
    stonesPerSecBonus,
    powerBonus,
    growSpeedPct,
    gatherSpeedPct,
    workPct,
  };
}

/** How much faster a hall's own work runs under its master (×speed; 1 with none). */
export function hallWorkMult(state: Pick<GameState, "buildingMasters" | "companions" | "buildings"> & Partial<Pick<GameState, "undertakings" | "ties">>, buildingId: string): number {
  const slot = state.buildingMasters?.[buildingId];
  const master = slot?.companionId ? state.companions.find((c) => c.id === slot.companionId && c.recruited) : null;
  // What its people have made with you and keep there adds a little (game/standing.ts).
  return (master ? 1 + getCompanionHallFit(master, buildingId, slot!.mode, Math.max(1, state.buildings[buildingId] ?? 0)).workPct / 100 : 1) + standingWork(state, buildingId);
}

export function computeAllHallMasterBonuses(state: GameState): {
  qiMult: number;
  stonesPerSec: number;
  powerBonus: number;
  growSpeedBonus: number;
  gatherSpeedBonus: number;
  assignedCount: number;
} {
  const masters = state.buildingMasters ?? {};
  let totalQiPct = 0;
  let totalStones = 0;
  let totalPower = 0;
  let totalGrowPct = 0;
  let totalGatherPct = 0;
  let assignedCount = 0;

  for (const [bId, assign] of Object.entries(masters)) {
    if (!assign?.companionId) continue;
    const comp = state.companions.find((c) => c.id === assign.companionId && c.recruited);
    if (!comp) continue;
    const bLvl = state.buildings[bId] ?? 0;
    const fit = getCompanionHallFit(comp, bId, assign.mode, Math.max(1, bLvl));
    totalQiPct += fit.qiBonusPct;
    totalStones += fit.stonesPerSecBonus;
    totalPower += fit.powerBonus;
    totalGrowPct += fit.growSpeedPct;
    totalGatherPct += fit.gatherSpeedPct;
    assignedCount += 1;
  }

  return {
    qiMult: 1 + Math.min(HALL_MASTER_CAPS.qiPct, totalQiPct) / 100,
    stonesPerSec: Math.min(HALL_MASTER_CAPS.stonesPerSec, totalStones),
    powerBonus: totalPower,
    growSpeedBonus: Math.min(0.35, totalGrowPct / 100),
    gatherSpeedBonus: totalGatherPct / 100,
    assignedCount,
  };
}

/**
 * What a hall's master really adds, as one line. The masters' Qi and stones are summed over every hall and capped
 * (HALL_MASTER_CAPS), so a master's own figure can promise what changes nothing (halls audit, Dec 2026: eleven
 * masters summed to +423% Qi under a cap of +150%, and the Archive's row still read “+93% Scripture Qi”). The line
 * gives the difference this appointment makes beside the other halls' masters, and names the cap where it bites.
 */
export function hallMasterRealLine(state: GameState, buildingId: string, companion: Companion, mode: "asked" | "ordered" = "asked"): string {
  const fit = getCompanionHallFit(companion, buildingId, mode, Math.max(1, state.buildings[buildingId] ?? 0));
  // The other halls' masters (a companion named here leaves the hall they held).
  let qi = 0;
  let stones = 0;
  for (const [bId, a] of Object.entries(state.buildingMasters ?? {})) {
    if (bId === buildingId || !a?.companionId || a.companionId === companion.id) continue;
    const c = state.companions.find((x) => x.id === a.companionId && x.recruited);
    if (!c) continue;
    const f = getCompanionHallFit(c, bId, a.mode, Math.max(1, state.buildings[bId] ?? 0));
    qi += f.qiBonusPct;
    stones += f.stonesPerSecBonus;
  }
  const real = (cap: number, others: number, own: number) => Math.max(0, Math.min(cap, others + own) - Math.min(cap, others));
  // The hall's own work first: it counts in full, whoever keeps the other halls.
  const parts: string[] = [];
  if (fit.workPct > 0) parts.push(`+${fit.workPct}% ${HALL_WORK[buildingId]}`);
  if (fit.growSpeedPct > 0) parts.push(`−${fit.growSpeedPct}% grow time`);
  if (fit.gatherSpeedPct > 0) parts.push(`+${fit.gatherSpeedPct}% gather speed`);
  if (fit.stonesPerSecBonus > 0) {
    const add = Number(real(HALL_MASTER_CAPS.stonesPerSec, stones, fit.stonesPerSecBonus).toFixed(2));
    parts.push(add >= fit.stonesPerSecBonus ? `+${add} stones/s` : add > 0 ? `+${add} stones/s (cap ${HALL_MASTER_CAPS.stonesPerSec})` : `Stones at cap (${HALL_MASTER_CAPS.stonesPerSec}/s)`);
  }
  if (fit.qiBonusPct > 0) {
    const add = Math.round(real(HALL_MASTER_CAPS.qiPct, qi, fit.qiBonusPct));
    parts.push(add >= fit.qiBonusPct ? `+${add}% Qi` : add > 0 ? `+${add}% Qi (cap +${HALL_MASTER_CAPS.qiPct}%)` : `Qi at cap (+${HALL_MASTER_CAPS.qiPct}%)`);
  }
  if (fit.powerBonus > 0) parts.push(`+${fit.powerBonus} Power`);
  return parts.join(" · ");
}

/** How asking and decreeing differ, for the picker (getCompanionHallFit, overseerBuildFactor, the first appointment's gift). */
export const HALL_MASTER_MODES: { mode: "asked" | "ordered"; label: string; facts: string }[] = [
  { mode: "asked", label: "Ask", facts: "bond and trust (once) · +4–6% Qi" },
  { mode: "ordered", label: "Decree", facts: "awe (once) · +20% output · builds 6% faster" },
];

/** What a companion says when asking to run a hall (several per hall; rotated so it doesn't repeat). */
const PETITION_PITCHES: Record<string, string[]> = {
  spirit_kitchen: [
    "A sect that eats cold rice cultivates cold Qi. Give me the kitchen and the koi pond, and every disciple will train on a warm spirit meal.",
    "I've watched the cooks burn the same congee three mornings running. Let me run the kitchen, and nobody will meditate on an empty stomach again.",
    "Good food is the cheapest elixir in the world. Put me in charge of the Spirit Kitchen and I'll prove it by the next new moon.",
  ],
  herb_terrace: [
    "The Mystic Herb Terrace is parched and overgrown with weeds. Let me oversee it, and I'll coax double harvests from the mountain dew.",
    "Someone has to talk to those herbs, and the gardeners won't. Give me the terrace and I'll have spirit grass coming up by the next rain.",
    "The terraces face the wrong way for half the year. Let me replant them properly, and the alchemists will stop complaining.",
  ],
  alchemy_hall: [
    "The Alchemy Hall's earth-fire still smoulders beneath the rubble. Let me take charge of the cauldrons, and your next breakthrough will have the pills it needs.",
    "Three cauldrons, no records, and a cracked furnace. Give me the Alchemy Hall and I'll have it brewing cleanly within the month.",
    "Pills are only as good as the hands that watch the fire. Let mine be the hands on the Alchemy Hall.",
  ],
  artifact_forge: [
    "A sect reclaiming its name can't let its forge sit cold. Put the Forge under my watch, and our blades will ring across the Nine Provinces.",
    "The bellows are rotten and the anvils are rusted, but the fire-vein is still alive. Let me wake the Forge.",
    "Every disciple carrying a dull sword is a disciple waiting to die. Give me the Forge and I'll fix that.",
  ],
  scripture_tower: [
    "Half the ancestral jade slips in the Scripture Tower are buried under fallen beams. Entrust the archives to me, and I'll restore our lost canons.",
    "The Tower's catalogue is ten thousand years out of date. Let me rebuild it, and you'll find any technique in an afternoon.",
    "Knowledge left in the dark rots like anything else. Let me air out the Scripture Tower.",
  ],
  martial_arena: [
    "The Arena's flagstones still carry old sword intent. Give me the drill master's seal, and watch our disciples' strength soar.",
    "Our disciples spar like they're afraid of bruising each other. Give me the Arena and I'll cure them of that.",
    "A sect is only as safe as its weakest fighter. Let me train them in the Arena until there is no weakest fighter.",
  ],
  talisman_pavilion: [
    "Vermilion ink and runic sand lie scattered all over the Talisman Workshop. Let me organise the scribing tables, and I'll ward our gates.",
    "Half our talismans fail because the paper is damp. Give me the workshop and I'll have them firing true by the end of the week.",
    "Every gate, every wall and every robe could carry a ward. Let me run the Talisman Workshop and make Cloudpeak hard to touch.",
  ],
  spirit_vein: [
    "The Spirit Vein beneath Cloudpeak is choked by shattered arrays. Let me tend it, and Spirit Stones will flow like springwater.",
    "I can feel the vein from my room at night; it's straining against the broken arrays. Let me take care of it.",
    "The vein is the sect's heartbeat. Let me keep it steady for you.",
  ],
  grand_gate: [
    "Every sect in the province watches our Mountain Gate to see whether Cloudpeak truly rises again. Let me stand as Gate Warden under your banner.",
    "Visitors judge a sect by its gate before they meet its master. Let me make ours worth judging.",
    "Whoever holds the gate decides who comes in. Let that be someone you trust.",
  ],
  jade_pavilion: [
    "The Inner Pavilion deserves silk lanterns and warm incense worthy of a Sovereign's court. Let me see to it.",
    "Guests remember how they were received long after they forget what was said. Let me run the Inner Pavilion.",
    "The Pavilion is where the court gathers. Let me make it a place people want to be.",
  ],
  shadow_hall: [
    "Whispers travel faster than flying swords. Give me the Shadow Hall, and no rival elder will move a single Spirit Stone without our knowledge.",
    "Our enemies know more about us than we know about them. Give me the Shadow Hall for a season and that will change.",
    "Secrets are a currency. Let me keep our treasury full.",
  ],
};

/** Remember a petition (who asked for which hall, and the words), so it doesn't come back soon. */
export function rememberPetition(recent: string[] | undefined, pet: HallPetition | null): string[] | undefined {
  if (!pet) return recent;
  return remember(remember(recent, `petition:${pet.companionId}|${pet.buildingId}`), `pitch:${pet.pitch.slice(0, 40)}`);
}

export function generateHallPetition(state: GameState): HallPetition | null {
  const roster = state.companions.filter((c) => c.recruited && !c.staysInDomain);
  if (roster.length === 0) return null;

  const masters = state.buildingMasters ?? {};
  const busyCompIds = new Set(Object.values(masters).map((m) => m.companionId));

  // Prefer companions not yet overseeing a hall, or companions whose Tier-S hall has a weaker/no master
  const candidates: { comp: Companion; buildingId: string; score: number }[] = [];
  const recent = new Set(state.recentEventIds ?? []);
  for (const comp of roster) {
    for (const b of BUILDINGS) {
      const currentMaster = masters[b.id];
      if (currentMaster?.companionId === comp.id) continue;
      const fit = getCompanionHallFit(comp, b.id, "asked", Math.max(1, state.buildings[b.id] ?? 1));
      const isUnmanned = !currentMaster;
      const isRuined = (state.buildings[b.id] ?? 0) === 0;
      const isUnbusyComp = !busyCompIds.has(comp.id);
      const score =
        (fit.tier === "S" ? 50 : fit.tier === "A" ? 30 : 12) +
        (isUnmanned ? 25 : 0) +
        (isRuined ? 18 : 0) +
        (isUnbusyComp ? 20 : 0) +
        // Don't bring the same person back with the same hall too soon.
        (recent.has(`petition:${comp.id}|${b.id}`) ? -60 : 0) +
        Math.random() * 15;
      candidates.push({ comp, buildingId: b.id, score });
    }
  }

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.score - a.score);
  const picked = candidates[0];
  const rewardStones = Math.round(45 + state.realmIndex * 35 + picked.comp.level * 15);

  return {
    id: `petition_${state.day}_${picked.comp.id}_${picked.buildingId}`,
    companionId: picked.comp.id,
    buildingId: picked.buildingId,
    pitch:
      pickFresh(PETITION_PITCHES[picked.buildingId] ?? [], (p) => `pitch:${p.slice(0, 40)}`, state.recentEventIds, 24) ??
      "Appoint me to oversee this hall's restoration, and I will make sure it brings glory and tribute to your name.",
    rewardStones,
    rewardQiPct: 18,
    affBonus: 8,
    aweBonus: 8,
  };
}

