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

import { hunter, profile } from "./simProfiles";

if (process.argv.includes("--calibrate")) {
  const out = ZONES.map((_, zi) => {
    const p = huntProfile(hunter(zi));
    return `{ atk: ${Math.round(p.atk)}, def: ${Math.round(p.def)}, hp: ${p.maxHp}, crit: ${p.crit.toFixed(3)}, critMult: ${p.critMult}, leech: ${p.lifesteal.toFixed(3)} }`;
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
