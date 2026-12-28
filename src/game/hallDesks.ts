// Which halls have a work desk standing empty that could be working now: a restored hall, nothing on the desk, and
// at least one order it could take with what is on hand (halls audit, Dec 2026: the Sect map marked working halls,
// upgrades and visitors, but an idle desk looked the same as a hall with nothing to run).
import type { GameState } from "../types/game";
import { PILLS } from "../data/gameData";
import { FORGE_RECIPES, SCROLL_RECIPES } from "../data/craftingData";
import { DISHES, TEMPERING_SESSIONS } from "../data/skills/recipes";
import { LIBRARY_STUDIES, TRAINING_DRILLS } from "../data/sectBuildings";
import type { JobStation, JobUnitCost } from "../data/timedActions";
import { affordableUnits, skillLevel } from "./skillsEngine";
import { maxRounds, nextTrainee } from "./training";
import { maxStudyRounds } from "./study";
import { hallOpen } from "./storyUnlocks";
import type { StandingStation } from "./standingCraft";

/** The desks each hall holds (the Training Grounds have two: the drill yard and the tempering chamber). */
export const HALL_DESKS: Record<string, JobStation[]> = {
  alchemy_hall: ["alchemy"],
  artifact_forge: ["forge"],
  talisman_pavilion: ["scribe"],
  spirit_kitchen: ["cooking"],
  scripture_tower: ["library"],
  martial_arena: ["training", "tempering"],
};

const pays = (state: GameState, cost: JobUnitCost) => affordableUnits(state, cost) >= 1;

/** Could this desk take an order now? (Skill, hall level and materials; not whether it is empty.) */
export function deskCouldWork(state: GameState, station: JobStation): boolean {
  const bld = (id: string) => state.buildings?.[id] ?? 0;
  switch (station) {
    case "alchemy": {
      const lvl = skillLevel(state, "alchemy");
      return PILLS.some((p) => lvl >= p.reqSkillLevel && pays(state, { herbs: p.recipe, resources: p.materials }));
    }
    case "forge": {
      const lvl = skillLevel(state, "forging");
      const hall = bld("artifact_forge");
      return FORGE_RECIPES.some(
        (r) => lvl >= r.reqSkillLevel && hall >= r.minForgeLevel && (!r.cityExclusive || state.unlockedRecipes.includes(r.id)) && pays(state, { stones: r.costStones, resources: r.materials })
      );
    }
    case "scribe": {
      const lvl = skillLevel(state, "scribing");
      const hall = bld("talisman_pavilion");
      return SCROLL_RECIPES.some((r) => lvl >= r.reqSkillLevel && hall >= r.minWorkshopLevel && pays(state, { stones: r.costStones, resources: r.materials }));
    }
    case "cooking": {
      const lvl = skillLevel(state, "cooking");
      return DISHES.some((d) => lvl >= d.reqLevel && pays(state, { resources: d.materials, herbs: d.herbs }));
    }
    case "tempering": {
      const lvl = skillLevel(state, "tempering");
      return TEMPERING_SESSIONS.some((d) => lvl >= d.reqLevel && pays(state, { stones: d.stones, resources: d.materials }));
    }
    case "training": {
      const hall = bld("martial_arena");
      return Boolean(nextTrainee(state)) && TRAINING_DRILLS.some((d) => hall >= d.minLevel && maxRounds(state, d) >= 1);
    }
    case "library": {
      const hall = bld("scripture_tower");
      return LIBRARY_STUDIES.some((s) => hall >= s.minLevel && maxStudyRounds(state, s) >= 1);
    }
    default:
      return false;
  }
}

/** A desk under a standing order rests on purpose (its stock is full) or waits for materials (game/standingCraft.ts). */
const hasStanding = (state: GameState, d: JobStation) => Boolean(state.standingCraft?.[d as StandingStation]);

/** How each hall's desks stand: any at work, any empty that could be. Halls without desks are left out. */
export function hallDeskStates(state: GameState): Record<string, { working: boolean; idle: boolean }> {
  const busy = new Set((state.jobs ?? []).map((j) => j.station));
  const out: Record<string, { working: boolean; idle: boolean }> = {};
  for (const [hall, desks] of Object.entries(HALL_DESKS)) {
    const restored = (state.buildings?.[hall] ?? 0) > 0 && hallOpen(state, hall);
    out[hall] = {
      working: desks.some((d) => busy.has(d)),
      idle: restored && desks.some((d) => !busy.has(d) && !hasStanding(state, d) && deskCouldWork(state, d)),
    };
  }
  return out;
}
