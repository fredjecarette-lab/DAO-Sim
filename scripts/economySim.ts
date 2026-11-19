// Spirit Stone economy audit: for a typical player at each realm, how many hours of income each
// big purchase costs. Healthy: the next sect upgrade costs ~0.5–4 h, a full gear line ~1–6 h.
// Much less trivialises the sinks; much more is a wall.
//
//   npx tsx scripts/economySim.ts

import { BUILDINGS, REALMS, calculateEconomyRates } from "../src/data/gameData";
import { getBuildingUpgradeCost } from "../src/data/sectBuildings";
import { acupointCost } from "../src/data/cultivation/meridians";
import { GEAR_LINE_RECIPES } from "../src/data/martial/gearLines";
import { ZONES } from "../src/data/martial/zones";
import { MARTIAL_TUNING as MT } from "../src/data/martial/tuning";
import { fightPreview, huntProfile, monsterStats, zoneCreatures } from "../src/game/martialEngine";
import { hunter, profile } from "./simProfiles";

const pad = (s: string | number, n: number) => String(s).padStart(n);
const k = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e4 ? `${Math.round(v / 1000)}K` : String(Math.round(v)));
const h = (cost: number, perH: number) => (perH > 0 ? (cost / perH).toFixed(1) : "∞");

console.log("realm                   | passive/h  hunt/h | next sect up (h)  sect to max (h) | gear line (h) | acupoint (h)");
for (let zi = 0; zi < ZONES.length; zi++) {
  const zone = ZONES[zi];
  const r = zone.realmIndex;
  const g = profile(r);
  const rates = calculateEconomyRates(g);
  const passive = rates.stonesPerSec * 3600;

  // Hunting the zone's rank-5 creature with the gear you arrive in.
  const hg = hunter(zi);
  const p = huntProfile(hg);
  const mon = zoneCreatures(zone)[4];
  const fp = fightPreview(p, mon, monsterStats(zi, mon.rank));
  const perKill = MT.refPower[zi] * MT.stonesPerKill * (1 + mon.rank * 0.1);
  const hunt = fp.killsPerHour * perKill;
  const income = passive + hunt;

  // Sect: the cheapest next upgrade, and everything left to max.
  let next = Infinity;
  let toMax = 0;
  for (const b of BUILDINGS) {
    const lvl = Math.min(b.maxLevel, g.buildings[b.id] ?? 0);
    if (lvl < b.maxLevel) next = Math.min(next, getBuildingUpgradeCost(b.id, lvl).stones ?? 0);
    for (let l = lvl; l < b.maxLevel; l++) toMax += getBuildingUpgradeCost(b.id, l).stones ?? 0;
  }
  const line = GEAR_LINE_RECIPES.filter((x) => x.line === zi).reduce((s, x) => s + x.costStones, 0);
  const acu = acupointCost(g.cultivation.acupoints.length, 0).stones;
  console.log(
    `${(REALMS[r]?.name ?? r).toString().slice(0, 22).padEnd(23)} | ${pad(k(passive), 8)} ${pad(k(hunt), 7)} | ${pad(h(next, income), 15)} ${pad(h(toMax, income), 16)} | ${pad(h(line, income), 13)} | ${pad(h(acu, income), 11)}`
  );
}

// Gear lines are really paid in creature material: how long until a full set (13 pieces) is forged?
console.log("\nzone                     | line material need | per hour (rank 5) | hours for the set");
for (let zi = 0; zi < ZONES.length; zi++) {
  const zone = ZONES[zi];
  const mat = zone.material;
  const need = GEAR_LINE_RECIPES.filter((x) => x.line === zi && (!x.style || x.style === "blade")).reduce((s, x) => s + (x.materials[mat] ?? 0), 0);
  const hg = hunter(zi);
  const p = huntProfile(hg);
  // Average across the regulars you'd farm (ranks 3–7).
  let perH = 0;
  for (const mon of zoneCreatures(zone).slice(2, 7)) {
    const fp = fightPreview(p, mon, monsterStats(zi, mon.rank));
    const d = mon.drops.find((x) => x.key === mat);
    perH += d ? (fp.killsPerHour * d.chance * (d.min + d.max)) / 2 : 0;
  }
  perH /= 5;
  console.log(`${zone.name.slice(0, 24).padEnd(25)}| ${pad(need, 18)} | ${pad(perH.toFixed(1), 17)} | ${pad(h(need, perH), 17)}`);
}

// Late-game sinks: court patronage and re-forging, in hours of income at each late zone.
import { PATRONAGE_RULES } from "../src/game/patronage";
import { reforgeCost } from "../src/game/reforge";
import { createGearInstance } from "../src/data/craftingData";
import type { GearInstance } from "../src/types/game";
console.log("\nzone                     | income/h | one patronage (3 tiers) | all 41 ventures | full set Common→Immortal | one re-roll");
const patronAll = PATRONAGE_RULES.costs.reduce((a, b) => a + b, 0);
for (let zi = 7; zi < ZONES.length; zi++) {
  const zone = ZONES[zi];
  const g = profile(zone.realmIndex);
  const passive = calculateEconomyRates(g).stonesPerSec * 3600;
  const p = huntProfile(hunter(zi));
  const mon = zoneCreatures(zone)[4];
  const fp = fightPreview(p, mon, monsterStats(zi, mon.rank));
  const income = passive + fp.killsPerHour * MT.refPower[zi] * MT.stonesPerKill * (1 + mon.rank * 0.1);
  let set = 0;
  let one = 0;
  for (const r of GEAR_LINE_RECIPES.filter((x) => x.line === zi && (!x.style || x.style === "blade"))) {
    let piece: GearInstance = createGearInstance(r, "Common");
    for (const to of ["Spirit", "Earth", "Heaven", "Immortal"] as const) {
      set += reforgeCost(piece, "upgrade").stones;
      piece = { ...piece, rarity: to };
    }
    one = reforgeCost(piece, "reroll").stones;
  }
  console.log(
    `${zone.name.slice(0, 24).padEnd(25)}| ${pad(k(income), 8)} | ${pad(h(patronAll, income), 23)} | ${pad(h(patronAll * 41, income), 15)} | ${pad(h(set, income), 24)} | ${pad(h(one, income), 11)}`
  );
}
