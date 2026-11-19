// Martial Path balance simulation — uses the game's real data and engine.
//   npx tsx scripts/martialSim.ts
// For each zone: a typical player of that realm (cultivation profile + that zone's Common gear line,
// a matching weapon, style level ≈ zone, cooked food) hunts each creature; we report fight time,
// damage per fight, kills/hour, XP/hour and how long an hour of hunting lasts on 20 dishes.

import { REALMS, TECHNIQUES, calculateEconomyRates, defaultState } from "../src/data/gameData";
import { CULTIVATION_TUNING as T } from "../src/data/cultivation/tuning";
import { MEDITATION_SPOTS } from "../src/data/skills/inner";
import { XP_TABLE } from "../src/data/skills/xp";
import { nextFreeAcupoints } from "../src/data/cultivation/meridians";
import { layerOf } from "../src/data/cultivation/layers";
import { startSeclusion, stepCultivation, qiFromPct } from "../src/game/cultivationEngine";
import { getTechniqueMasteryThreshold } from "../src/data/gameData";
import type { GameState } from "../src/types/game";

import { ZONES } from "../src/data/martial/zones";
import { MARTIAL_TUNING } from "../src/data/martial/tuning";
import { GEAR_LINE_RECIPES } from "../src/data/martial/gearLines";
import { createGearInstance } from "../src/data/craftingData";
import { fightPreview, huntProfile, monsterStats, startHunt, stepHunt, zoneCreatures } from "../src/game/martialEngine";
import { defaultMartial } from "../src/game/martialEngine";

function profile(r: number, opts: { lifeSkills: boolean } = { lifeSkills: true }): GameState {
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
  return g;
}


function hunter(zi: number, style: "blade" | "flyingsword" | "spellcraft" = "blade", gearLine = true): GameState {
  const g = profile(ZONES[zi].realmIndex);
  const lvl = Math.min(99, 1 + zi * 7);
  g.skillXp = { ...g.skillXp, [style]: XP_TABLE[lvl], ironbody: XP_TABLE[Math.max(1, lvl - 4)] } as GameState["skillXp"];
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

if (process.argv.includes("--calibrate")) {
  const out = ZONES.map((_, zi) => {
    const p = huntProfile(hunter(zi));
    return `{ atk: ${Math.round(p.atk)}, def: ${Math.round(p.def)}, hp: ${p.maxHp} }`;
  });
  console.log(`refHunter: [\n    ${out.join(",\n    ")},\n  ],`);
  process.exit(0);
}

const pad = (s: string | number, n: number) => String(s).padStart(n);
console.log("zone                rk  lvl     hp    atk | your hit  hits  fight  dmg%  risk     kills/h   xp/h");
ZONES.forEach((zone, zi) => {
  const g = hunter(zi);
  const p = huntProfile(g);
  console.log(`\n${zone.name.slice(0, 18).padEnd(18)} power ${p.power} atk ${p.atk.toFixed(0)} def ${p.def.toFixed(0)} hp ${p.maxHp}`);
  for (const m of zoneCreatures(zone).slice(0, 9)) {
    const ms = monsterStats(zi, m.rank);
    const f = fightPreview(p, { ...m, weak: undefined, resist: undefined }, ms, 0);
    console.log(
      `${"".padEnd(18)} ${pad(m.rank, 3)} ${pad(ms.level, 4)} ${pad(ms.hp, 6)} ${pad(ms.atk, 6)} | ${pad(f.hit.toFixed(0), 8)} ${pad(f.hits, 5)} ${pad((f.fightMs / 1000).toFixed(0) + "s", 6)} ${pad(((f.dmgPerFight / p.maxHp) * 100).toFixed(0), 4)}%  ${f.risk.padEnd(7)} ${pad(f.killsPerHour.toFixed(0), 7)} ${pad(Math.round(f.xpPerHour), 7)}`
    );
  }
  // An hour of hunting rank 5 with 20 dishes.
  const mid = zone.monsters[4];
  let s = startHunt(g, zone.id, mid.id) ?? g;
  const r = stepHunt(s, 3600_000);
  console.log(`${"".padEnd(18)} 1h on rank 5: ${r.report.kills} kills, ${r.report.eaten} dishes, ${r.report.deaths ? "RETREATED" : "held"}, +${r.report.stones} stones`);
});
