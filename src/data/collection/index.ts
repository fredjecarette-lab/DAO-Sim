// The Collection Log (owner, Dec 2026: “a dating sim, idle game and RuneScape hybrid”): every unique thing you can
// find, page by page, with empty slots waiting. Each hunting ground has a page (a keepsake from each of its ten
// creatures, its guardian's artifact and every piece of its gear line); the crafts have a page of spirit pets and one
// of skilling garb. Filling it raises your collector's rank, each rank a small lasting bonus.
// State and logic: game/collectionLog.ts. Trophy words: trophiesA.ts / trophiesB.ts (one per creature).
// Pictures: src/art/gemini/trophies/<monsterId>.webp (docs/gemini-content/TROPHIES_BRIEF.md); until one exists the
// creature's own painting stands in, in a gold frame.

import { SEASON_WRITING } from "../seasons";
import type { BuffEffects } from "../../types/skills";
import type { TrophyDef } from "./types";
import { TROPHIES_A } from "./trophiesA";
import { TROPHIES_B } from "./trophiesB";
import { UNDERTAKINGS } from "../undertakings";
import { ZONES } from "../martial/zones";
import { GEAR_LINE_RECIPES, LEGENDARY_RECIPES } from "../martial/gearLines";
import { SPIRIT_PETS } from "../skills/milestones";
import { CUB_BY_ZONE, CUB_ODDS } from "../martial/guardianMarks";
import { SKILL_DEFS } from "../skills/skillDefs";
import { OUTFITS, OUTFIT_PIECES, outfitArtId } from "../skills/outfits";
import { WORK_TOGETHER } from "../companions/workTogether";
import { TRAIL_TREASURES } from "../trails/riddles";

export type { TrophyDef } from "./types";

/** monster id → its keepsake. */
export const TROPHIES: Record<string, TrophyDef> = { ...TROPHIES_A, ...TROPHIES_B };

/** One in this many kills yields the creature's keepsake: ordinary creatures, the elite, a guardian. */
/** Shortened in Dec 2026 (owner: “I stayed on the first ground to get all its badges” and outgrew everything there). */
export const TROPHY_ODDS = { creature: 250, elite: 80, guardian: 25 } as const;
export const trophyChance = (rank: number) => 1 / (rank >= 10 ? TROPHY_ODDS.guardian : rank === 9 ? TROPHY_ODDS.elite : TROPHY_ODDS.creature);

/** A keepsake you already have goes to the Treasure Pavilion: this many of the creature's kills' worth of stones. */
export const TROPHY_DUPLICATE_KILLS = 60;

export type LogSlotKind = "trophy" | "cub" | "gear" | "pet" | "outfit" | "joint" | "treasure" | "lantern" | "undertaking";

export interface LogSlot {
  /** "trophy:<monsterId>", "cub:<zoneId>", "gear:<recipeId>", "pet:<petId>", "outfit:<skill>_<piece>". */
  id: string;
  kind: LogSlotKind;
  name: string;
  /** Where it comes from, shown on an empty slot. */
  from: string;
  /** For a trophy: the creature (its painting stands in). For gear: the recipe. */
  ref: string;
  /** A guardian's keepsake or artifact (drawn grander). */
  grand?: boolean;
}

export interface LogPage {
  id: string;
  title: string;
  group: "grounds" | "crafts";
  /** For a hunting ground: its index. */
  zi?: number;
  slots: LogSlot[];
}

export const LOG_SLOT_PREFIX: Record<LogSlotKind, string> = { trophy: "trophy:", cub: "cub:", gear: "gear:", pet: "pet:", outfit: "outfit:", joint: "joint:", treasure: "treasure:", lantern: "lantern:", undertaking: "undertaking:" };

function buildPages(): LogPage[] {
  const pages: LogPage[] = ZONES.map((zone, zi) => {
    const creatures = [...zone.monsters, zone.elite, zone.boss];
    const trophies: LogSlot[] = creatures.map((m) => ({
      id: `trophy:${m.id}`,
      kind: "trophy",
      name: TROPHIES[m.id]?.name ?? `${m.name}’s Keepsake`,
      from: `${m.name} · 1 in ${m.rank >= 10 ? TROPHY_ODDS.guardian : m.rank === 9 ? TROPHY_ODDS.elite : TROPHY_ODDS.creature} kills`,
      ref: m.id,
      grand: m.rank >= 10,
    }));
    const legendary = LEGENDARY_RECIPES[zi];
    const line = GEAR_LINE_RECIPES.filter((r) => r.line === zi);
    return {
      id: zone.id,
      title: zone.name,
      group: "grounds",
      zi,
      slots: [
        ...trophies,
        ...(CUB_BY_ZONE.get(zone.id)
          ? [{ id: `cub:${zone.id}`, kind: "cub" as const, name: CUB_BY_ZONE.get(zone.id)!.name, from: `${zone.boss.name} · 1 in ${CUB_ODDS} kills`, ref: zone.id, grand: true }]
          : []),
        { id: `gear:${legendary.id}`, kind: "gear", name: legendary.name, from: `${zone.boss.name} · first kill`, ref: legendary.id, grand: true },
        ...line.map((r): LogSlot => ({ id: `gear:${r.id}`, kind: "gear", name: r.name, from: `${zone.name} · or the Forge`, ref: r.id })),
      ],
    };
  });
  pages.push({
    id: "pets",
    title: "Spirit Pets",
    group: "crafts",
    slots: SPIRIT_PETS.map((p) => ({ id: `pet:${p.id}`, kind: "pet", name: p.name, from: `${SKILL_DEFS[p.skill].name} · rarely`, ref: p.id })),
  });
  pages.push({
    id: "garb",
    title: "Skilling Garb",
    group: "crafts",
    slots: OUTFITS.flatMap((o) =>
      OUTFIT_PIECES.map((piece): LogSlot => ({ id: `outfit:${outfitArtId(o.skill, piece)}`, kind: "outfit", name: o.pieces[piece], from: o.name, ref: `${o.skill}:${piece}` }))
    ),
  });
  // What you made with each companion after ten hours at their craft side by side (game/workTogether.ts).
  // `from` names the companion as {companion}: the log fills in their name.
  pages.push({
    id: "made",
    title: "Made Together",
    group: "crafts",
    slots: Object.entries(WORK_TOGETHER).map(([id, d]): LogSlot => ({
      id: `joint:${id}`,
      kind: "joint",
      name: d.keepsake.name,
      from: `10 h with {companion} · ${SKILL_DEFS[d.craft].name}`,
      ref: id,
    })),
  });
  // The old wanderer's treasures, from the caskets at the end of treasure trails (game/trails.ts).
  const TIER_NAME = { bamboo: "Bamboo", jade: "Jade", gold: "Gold-Sealed" } as const;
  pages.push({
    id: "trails",
    title: "Treasure Trails",
    group: "crafts",
    slots: TRAIL_TREASURES.map((t): LogSlot => ({
      id: `treasure:${t.id}`,
      kind: "treasure",
      name: t.name,
      from: `${TIER_NAME[t.tier]} trail · casket`,
      ref: t.id,
      grand: t.tier === "gold",
    })),
  });
  // The Lantern Festival's keepsakes, one from each companion who took you (game/seasons.ts).
  pages.push({
    id: "lanterns",
    title: "Lanterns",
    group: "crafts",
    slots: Object.values(SEASON_WRITING).map((w): LogSlot => ({
      id: `lantern:${w.id}`,
      kind: "lantern",
      name: w.festival.keepsake.name,
      from: "Lantern Festival · {companion}",
      ref: w.id,
    })),
  });
  // What each of them could not make alone, finished with you (game/undertakings.ts).
  pages.push({
    id: "undertakings",
    title: "Undertakings",
    group: "crafts",
    slots: UNDERTAKINGS.map((u): LogSlot => ({ id: `undertaking:${u.id}`, kind: "undertaking", name: u.thing.name, from: "Undertaking · {companion}", ref: u.id })),
  });
  return pages;
}

export const LOG_PAGES: LogPage[] = buildPages();
export const LOG_SLOTS: LogSlot[] = LOG_PAGES.flatMap((p) => p.slots);
export const LOG_SLOT_BY_ID = new Map(LOG_SLOTS.map((s) => [s.id, s]));
/** Gear recipes that fill a slot (synced from the bag). */
export const LOG_GEAR_IDS = new Set(LOG_SLOTS.filter((s) => s.kind === "gear").map((s) => s.ref));

export interface LogRank {
  /** Slots filled to reach it. */
  at: number;
  title: string;
  effects: BuffEffects;
}

/** Collector's ranks: each one +1% skill XP and +2% hunting spoils, for good. */
export const LOG_RANKS: LogRank[] = [
  { at: 10, title: "Curio Seeker", effects: { skillXp: 0.01, huntSpoils: 0.02 } },
  { at: 30, title: "Keeper of Small Wonders", effects: { skillXp: 0.01, huntSpoils: 0.02 } },
  { at: 60, title: "Cabinet Master", effects: { skillXp: 0.01, huntSpoils: 0.02 } },
  { at: 100, title: "Hall of a Hundred Things", effects: { skillXp: 0.01, huntSpoils: 0.02 } },
  { at: 160, title: "Archivist of the Wilds", effects: { skillXp: 0.01, huntSpoils: 0.02 } },
  { at: 230, title: "Treasurer of Heaven and Earth", effects: { skillXp: 0.01, huntSpoils: 0.02 } },
  { at: 310, title: "Keeper of the Ten Thousand", effects: { skillXp: 0.01, huntSpoils: 0.02 } },
  { at: LOG_SLOTS.length, title: "Sovereign of All Things Found", effects: { skillXp: 0.02, huntSpoils: 0.04 } },
];
