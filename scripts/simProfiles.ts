// Typical players for the balance sims: a cultivator of a given realm, and a hunter arriving at a zone.

import { TECHNIQUES, defaultState, getTechniqueMasteryThreshold } from "../src/data/gameData";
import { MEDITATION_SPOTS } from "../src/data/skills/inner";
import { XP_TABLE } from "../src/data/skills/xp";
import { nextFreeAcupoints } from "../src/data/cultivation/meridians";
import { ZONES } from "../src/data/martial/zones";
import { GEAR_LINE_RECIPES } from "../src/data/martial/gearLines";
import { createGearInstance } from "../src/data/craftingData";
import { defaultMartial } from "../src/game/martialEngine";
import type { GameState } from "../src/types/game";

export function profile(r: number, opts: { lifeSkills: boolean } = { lifeSkills: true }): GameState {
  const g = defaultState();
  g.protagonist.customized = true;
  g.realmIndex = r;
  const vein = r < 4 ? 1 + Math.floor(r * 0.7) : Math.min(15, Math.round(1 + r * 1.1));
  const tower = Math.min(12, r);
  g.buildings = { ...g.buildings, spirit_vein: vein, scripture_tower: tower, jade_pavilion: Math.round(r * 0.6) };
  const tech = TECHNIQUES.filter((t) => !t.cityExclusive && t.unlockRealm <= r && t.unlockTowerLevel <= tower).sort(
    (a, b) => b.qiPerSecMult - a.qiPerSecMult
  )[0];
  g.activeTechniqueId = tech.id;
  g.unlockedTechniques = [tech.id];
  g.techniqueMastery = { [tech.id]: getTechniqueMasteryThreshold(r >= 6 ? 10 : Math.min(9, 3 + r)) };
  const medLvl = opts.lifeSkills ? (r < 4 ? 2 + r * 4 : Math.min(99, 8 + r * 7)) : 1;
  g.skillXp = { ...g.skillXp, meditation: XP_TABLE[medLvl] };
  const spot = MEDITATION_SPOTS.filter((s) => !s.reqOutpost && !s.attune && s.reqLevel <= medLvl && s.reqRealm <= r && (!s.reqBuilding || vein >= s.reqBuilding.level)).slice(-1)[0];
  g.lifeSkills = { ...g.lifeSkills, meditationSpot: spot.id };
  const el = (tech.element ?? "Earth").toLowerCase() as "earth";
  g.cultivation = {
    ...g.cultivation,
    roots: [{ element: el, purity: 2 }],
    rootChoicePending: false,
    acupoints: nextFreeAcupoints([], r, Math.min(60, Math.floor(r < 4 ? r * 2 : r * 4.5))),
    coreGrade: r >= 5 ? 5 : 0,
    daoHeart: 20 + r * 4,
  };
  g.skills = typicalTree(r);
  return g;
}

/**
 * Dao Tree ranks a typical cultivator has bought on the Qi branch by realm r: a fair share of their Insight,
 * the rest spent elsewhere. Realm Qi totals are calibrated with it (Dec 2026), so ignoring the tree is slower.
 */
export function typicalTree(r: number): Record<string, number> {
  if (r < 1) return { spirit_breath: 1 };
  const t: Record<string, number> = {
    spirit_breath: Math.min(5, 2 + Math.floor(r / 2)),
    lotus_focus: Math.min(5, 1 + Math.floor(r / 3)),
    tribulation_ward: 2,
  };
  if (r >= 4) t.immortal_dantian = Math.min(5, 1 + Math.floor((r - 4) / 3));
  return t;
}


export function hunter(zi: number, style: "blade" | "flyingsword" | "spellcraft" = "blade", gearLine = true): GameState {
  const g = profile(ZONES[zi].realmIndex);
  // The Martial overhaul: a ground spans 7 levels and you arrive at its first (Iron Body trailing by 3).
  const lvl = Math.min(99, 1 + zi * 7);
  g.skillXp = { ...g.skillXp, [style]: XP_TABLE[lvl], might: XP_TABLE[lvl], ironbody: XP_TABLE[Math.max(1, lvl - 3)], vitality: XP_TABLE[Math.max(1, lvl - 3)] } as GameState["skillXp"];
  g.martial = { ...defaultMartial(), style, bossesDefeated: ZONES.slice(0, zi).map((z) => z.id) };
  if (gearLine) {
    const inv = [] as GameState["inventoryGear"];
    const pg: GameState["protagonistGear"] = {};
    const line = Math.max(0, zi - 1); // you wear the previous zone's line when you arrive
    for (const r of GEAR_LINE_RECIPES.filter((x) => x.line === line && (!x.style || x.style === style))) {
      const it = createGearInstance(r, "Spirit");
      inv.push(it);
      if (r.slot === "ring") pg[pg.ring ? "ring2" : "ring"] = it.uid;
      else pg[r.slot] = it.uid;
    }
    g.inventoryGear = inv;
    g.protagonistGear = pg;
  }
  g.lifeSkills = { ...g.lifeSkills, dishes: { roast_game: 20 }, provisionDishId: "roast_game" };
  return g;
}
