// The realm sovereigns against the clock of a typical player (owner, Dec 2026: “does it all fit and does levelling
// make sense?”). For each realm: the day its campaign opens (her chapter of the story, scripts/paceSim.ts clock), the
// Combat Level a full-time hunter has then vs the level the campaign is built for, the stone cost of her oath, pact
// and wedding (game/realmOath.ts, on that day's typical sect) in hours of passive and of total income, and the craft
// levels her offerings ask for.
//   npx tsx scripts/sovereignSim.ts
import { REALMS, REALM_TARGETS, PILLS, calculateEconomyRates } from "../src/data/gameData";
import { MAIN_STORY_CHAPTERS } from "../src/data/mainStory";
import { STORY_REST_MS } from "../src/data/storyQuests";
import { SCROLL_RECIPES } from "../src/data/craftingData";
import { getDish } from "../src/data/skills/recipes";
import { getDomainCourtByCompanion } from "../src/data/domains";
import { courtReq, oathStep } from "../src/game/realmOath";
import { ZONES } from "../src/data/martial/zones";
import { MARTIAL_TUNING as MT } from "../src/data/martial/tuning";
import { fightPreview, huntProfile, monsterStats, zoneCreatures } from "../src/game/martialEngine";
import { hunter, profile } from "./simProfiles";

const H = 3600;
const D = 86400;
// The active player's realm clock and the story's rest, as in scripts/paceSim.ts.
const REALM_AT = [0, 60, 9 * 60, 30.5 * 60, 95 * 60, 3.5 * H, 8.1 * H, 28.8 * H, 3.2 * D, 7.2 * D, 12.4 * D, 19.3 * D, 32.2 * D, 48.3 * D];
const realmAt = (t: number) => REALM_AT.reduce((r, s, i) => (t >= s ? i : r), 0);
const chapterEndRealm = MAIN_STORY_CHAPTERS.map((ch) => {
  const last = ch.beats[ch.beats.length - 1] as { objectiveType: string; target: number };
  return last.objectiveType === "realm" ? last.target : 99;
});
const scenesBy = (t: number) => {
  const awake = Math.floor(t / D) * 16 * H + Math.min(t % D, 16 * H);
  return MAIN_STORY_CHAPTERS[0].beats.length + Math.floor(awake / (STORY_REST_MS / 1000));
};
const chapterAt = (t: number) => {
  const byRealm = chapterEndRealm.filter((x) => x <= realmAt(t)).length + 1;
  let scenes = scenesBy(t);
  let byRest = 1;
  for (const ch of MAIN_STORY_CHAPTERS) {
    if (scenes < ch.beats.length) break;
    scenes -= ch.beats.length;
    byRest += 1;
  }
  return Math.min(MAIN_STORY_CHAPTERS.length, byRealm, byRest);
};
// A full-time hunter's Combat Level by day (scripts/paceSim.ts output), interpolated.
const COMBAT: [number, number][] = [[0, 3], [1, 30], [2, 40], [3, 48], [5, 60], [7, 70], [10, 82], [14, 89], [21, 93], [28, 97], [35, 99]];
const combatAt = (day: number) => {
  for (let i = 1; i < COMBAT.length; i++) {
    const [d0, l0] = COMBAT[i - 1];
    const [d1, l1] = COMBAT[i];
    if (day <= d1) return Math.round(l0 + ((l1 - l0) * (day - d0)) / (d1 - d0));
  }
  return 99;
};
// Total income an hour: passive plus hunting the best ground your realm opens.
const incomeAt = (r: number) => {
  const g = profile(r);
  const passive = calculateEconomyRates(g).stonesPerSec * H;
  const zi = Math.max(0, ZONES.filter((z) => z.realmIndex <= r).length - 1);
  const mon = zoneCreatures(ZONES[zi])[4];
  const fp = fightPreview(huntProfile(hunter(zi)), mon, monsterStats(zi, mon.rank));
  return { g, passive, total: passive + fp.killsPerHour * MT.refPower[zi] * MT.stonesPerKill * (1 + mon.rank * 0.1) };
};
const k = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e4 ? `${Math.round(v / 1000)}K` : String(Math.round(v)));

console.log("sovereign    opens  ch realm              | lvl built/yours | oath I/II/III        pact    wedding | all, h passive / total | crafts asked (Cook / Alch / Scribe)");
let sum = 0;
const targets = [...REALM_TARGETS].sort((a, b) => (a.recommendedLevel ?? 0) - (b.recommendedLevel ?? 0));
for (const tgt of targets) {
  // The first moment her chapter is open.
  let t = 0;
  while (chapterAt(t) < (tgt.minChapter ?? 1) && t < 90 * D) t += H;
  const day = t / D;
  const r = realmAt(t);
  const { g, passive, total } = incomeAt(r);
  const cid = tgt.linkedCompanionId;
  const steps = [0, 1, 2].map((s) => oathStep(g, cid, s));
  const court = getDomainCourtByCompanion(cid);
  const pact = court ? courtReq(g, court, "pact").stones : 0;
  const wed = court ? courtReq(g, court, "wedding").stones : 0;
  const all = steps.reduce((s, x) => s + (x?.reqStones ?? 0), 0) + pact + wed;
  sum += all;
  const dish = Object.keys(steps[1]?.reqDishes ?? {}).map((d) => getDish(d)?.reqLevel ?? "?");
  const pills = Object.keys(steps[2]?.reqPills ?? {}).map((p) => PILLS.find((x) => x.key === p)?.reqSkillLevel ?? "?");
  const scrolls = Object.keys(steps[2]?.reqScrolls ?? {}).map((s) => SCROLL_RECIPES.find((x) => x.key === s)?.reqSkillLevel ?? "?");
  console.log(
    `${cid.padEnd(12)} d${day.toFixed(1).padStart(5)} ${String(tgt.minChapter ?? 1).padStart(3)} ${REALMS[r].name.slice(0, 18).padEnd(18)} | ${String(tgt.recommendedLevel).padStart(5)} / ${String(combatAt(day)).padStart(3)}   | ${steps.map((s) => k(s?.reqStones ?? 0)).join(" / ").padEnd(20)} ${k(pact).padStart(6)} ${k(wed).padStart(8)} | ${(all / passive).toFixed(0).padStart(5)} / ${(all / total).toFixed(1).padStart(5)}      | ${dish.join(",")} / ${pills.join(",") || "-"} / ${scrolls.join(",")}`
  );
}
console.log(`\nAll ten sovereigns: ${k(sum)} stones in all.`);
