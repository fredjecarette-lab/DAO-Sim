// Late-game pacing from a real save: where the next 30-60 real days go dry, and where they hit a wall.
//   npx tsx scripts/lateSim.ts <save.json> [section ...]
// Sections: cult skills halls hunt tracks (default: all). Read-only: nothing is written but stdout.
// It loads the save through normalizeState and calls the game's own engine for every rate it prints.

import { readFileSync } from "fs";
import { REALMS, BUILDINGS, calculateEconomyRates, normalizeState } from "../src/data/gameData";
import { CULTIVATION_TUNING as T } from "../src/data/cultivation/tuning";
import { checkBreakthrough } from "../src/data/breakthrough";
import { layerOf } from "../src/data/cultivation/layers";
import { stepCultivation } from "../src/game/cultivationEngine";
import { XP_TABLE, levelForXp } from "../src/data/skills/xp";
import type { GameState } from "../src/types/game";

const file = process.argv[2];
const want = process.argv.slice(3);
const on = (s: string) => !want.length || want.includes(s);
const raw = JSON.parse(readFileSync(file, "utf8"));
const root = raw.buildings ? raw : (Object.values(raw).find((v) => v && typeof v === "object" && "buildings" in (v as object)) as object);
export const SAVE: GameState = normalizeState(root as Partial<GameState>);
const NOW = SAVE.lastTickAt ?? Date.now();
const H = 3600;
const fmtH = (h: number) => (h < 48 ? `${h.toFixed(1)} h` : `${(h / 24).toFixed(1)} d`);
const num = (n: number) => (n >= 1e12 ? `${(n / 1e12).toFixed(2)}T` : n >= 1e9 ? `${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : n.toFixed(1));

if (on("cult")) {
  console.log("=== CULTIVATION ===");
  const g = SAVE;
  const r = calculateEconomyRates(g);
  console.log(`realm ${g.realmIndex} ${REALMS[g.realmIndex].name} · qi ${num(g.qi)} / ${num(REALMS[g.realmIndex].maxQi)} · layer ${layerOf(g.realmIndex, g.qi)}`);
  console.log(`qi/s ${r.qiPerSec.toFixed(0)} · stones/s ${r.stonesPerSec.toFixed(2)} · tapQi ${num(r.tapQi)} · power ${Math.round((r as { power?: number }).power ?? 0)}`);
  console.log("rates keys:", Object.keys(r).join(","));
  const bt = checkBreakthrough(g);
  console.log("breakthrough:", JSON.stringify(bt));
  console.log("cultivation:", JSON.stringify({ ...g.cultivation, acupoints: g.cultivation.acupoints?.length }));
}

// --- Cultivation: hours to fill each remaining realm at the save's real rate ------------------------------------
import { TECHNIQUES, getTechniqueMasteryLevel } from "../src/data/gameData";
import { MEDITATION_SPOTS } from "../src/data/skills/inner";
import { afterBreakthroughSuccess, startSeclusion } from "../src/game/cultivationEngine";
import { breakthroughOdds } from "../src/game/breakthroughOdds";
import { getBreakthroughRequirements } from "../src/data/breakthrough";

function bestSpot(g: GameState): string {
  const lvl = levelForXp(g.skillXp.meditation);
  const ok = MEDITATION_SPOTS.filter(
    (s) =>
      s.reqLevel <= lvl &&
      s.reqRealm <= g.realmIndex &&
      (!s.reqBuilding || (g.buildings[s.reqBuilding.id] ?? 0) >= s.reqBuilding.level) &&
      (!s.reqOutpost || Boolean(g.realmOutposts?.[s.reqOutpost])) &&
      (!s.attune || (g.cultivation.attunedSpots ?? []).includes(s.id))
  );
  // The one that gives the most Qi.
  let best = g.lifeSkills.meditationSpot ?? "quiet_cave";
  let rate = 0;
  for (const s of ok) {
    const r = calculateEconomyRates({ ...g, lifeSkills: { ...g.lifeSkills, meditationSpot: s.id } }).qiPerSec;
    if (r > rate) (rate = r), (best = s.id);
  }
  return best;
}

function cultRun(label: string, opts: { seclude: boolean; spots: boolean }) {
  let g: GameState = { ...SAVE };
  let now = NOW;
  let hours = 0;
  const rows: string[] = [];
  const insight0 = g.insightPoints;
  while (g.realmIndex < REALMS.length - 1 && hours < 24 * 400) {
    // Break through as soon as the Qi is full (offerings assumed in hand; the first attempt taken as a success).
    if (g.qi >= REALMS[g.realmIndex].maxQi) {
      const target = g.realmIndex + 1;
      g = afterBreakthroughSuccess({ ...g, realmIndex: target, qi: 0 }, { targetRealm: target, clean: true, heart: null });
      if (opts.spots) g = { ...g, lifeSkills: { ...g.lifeSkills, meditationSpot: bestSpot(g) } };
      const r = calculateEconomyRates(g);
      rows.push(
        `${label} · day ${(hours / 24).toFixed(1).padStart(5)}: ${REALMS[target].name.padEnd(20)} needs ${num(REALMS[target].maxQi).padStart(8)} · starts with ${num(g.qi)} from the reserve · ${num(r.qiPerSec)}/s (${fmtH((REALMS[target].maxQi - g.qi) / r.qiPerSec / H)} plain idle) · spot ${g.lifeSkills.meditationSpot} · Med Lv.${levelForXp(g.skillXp.meditation)} · insight +${g.insightPoints - insight0}`
      );
      continue;
    }
    // One hour at a time; a nightly 8 h seclusion at hour 22 of each day.
    if (opts.seclude && hours % 24 === 22 && !g.cultivation.seclusion) g = startSeclusion(g, 8, undefined, [], now) ?? g;
    now += H * 1000;
    hours += 1;
    g = stepCultivation({ ...g, lastTickAt: now }, H * 1000, now);
    g = stepLifeSkills(g, H * 1000, now);
    if (opts.spots && hours % 24 === 0) g = { ...g, lifeSkills: { ...g.lifeSkills, meditationSpot: bestSpot(g) } };
  }
  rows.forEach((r) => console.log(r));
  console.log(`${label} · ${REALMS.at(-1)!.name} reached after ${(hours / 24).toFixed(1)} days; the last realm's 9 layers: ${num(REALMS.at(-1)!.maxQi)} at ${num(calculateEconomyRates(g).qiPerSec)}/s = ${fmtH(REALMS.at(-1)!.maxQi / calculateEconomyRates(g).qiPerSec / H)}`);
  return g;
}
import { stepLifeSkills } from "../src/game/skillsEngine";

if (on("cult")) {
  const g = SAVE;
  console.log("\ntechniques (id · realm · tower · qi× · exclusive) the save has ✓:");
  for (const t of TECHNIQUES.filter((t) => t.unlockRealm >= 6 || g.unlockedTechniques.includes(t.id)))
    console.log(`  ${g.unlockedTechniques.includes(t.id) ? "✓" : " "} ${t.id.padEnd(30)} r${t.unlockRealm} tower${t.unlockTowerLevel} ×${t.qiPerSecMult} ${t.cityExclusive ?? ""} mastery ${getTechniqueMasteryLevel(g.techniqueMastery?.[t.id] ?? 0)}`);
  console.log(`active: ${g.activeTechniqueId} · spot ${g.lifeSkills.meditationSpot} · best spot now ${bestSpot(g)}`);
  for (let t = 9; t < REALMS.length; t++) console.log(`  into realm ${t}: chance before the strikes ${breakthroughOdds(g, t).base}% · needs ${getBreakthroughRequirements(t).map((x) => `${x.key}×${x.need}`).join(", ")}`);
  cultRun("idle, same spot", { seclude: false, spots: false });
  cultRun("idle, best spot", { seclude: false, spots: true });
  cultRun("nightly seclusion, best spot", { seclude: true, spots: true });
}

// --- The main story: every scene left, its goals against the save ---------------------------------------------
import { MAIN_STORY_CHAPTERS } from "../src/data/mainStory";
import { storyCatchingUp, storyConditionStatus, storyConditions, CATCH_UP_REST_MS, STORY_REST_MS } from "../src/data/storyQuests";

if (on("story")) {
  console.log("\n=== MAIN STORY ===");
  const g = SAVE;
  const power = calculateEconomyRates(g).playerPower;
  console.log(`chapter index ${g.storyChapterIndex} beat ${g.storyBeatIndex} of ${MAIN_STORY_CHAPTERS.length} chapters · playerPower ${power} · rest ${STORY_REST_MS / 60000} min`);
  let left = 0;
  MAIN_STORY_CHAPTERS.forEach((ch, ci) => {
    const beats = ch.beats;
    console.log(`Ch ${ci + 1} “${(ch as { title?: string }).title ?? ""}” · ${beats.length} scenes${ci < g.storyChapterIndex ? " (done)" : ""}`);
    if (ci < g.storyChapterIndex) return;
    beats.forEach((b, bi) => {
      if (ci === g.storyChapterIndex && bi < g.storyBeatIndex) return;
      left += 1;
      const st = storyConditionStatus(b, g, power);
      console.log(
        `   ${b.id.padEnd(14)} ${b.title.slice(0, 34).padEnd(34)} ${st.map((c, i) => { const a = storyConditions(b)[i]; return `${c.objectiveType}${c.targetId ? ":" + c.targetId : ""} ${Math.round(c.current)}/${a.target}${a.more ? `(+${a.more})` : ""}${c.met ? " ✓" : ""}`; }).join(" · ")}${b.quick ? " (quick)" : ""}${b.opens ? " opens " + b.opens.join(",") : ""}`
      );
    });
  });
  console.log(`scenes left: ${left} → at one an hour, ${left} h of rests at the least`);
}

// --- Acupoints: every one still closed, what it costs, and whether its deep item is in the bag -------------------
import { ACUPOINT_ORDER, acupointCost, parseAcupoint } from "../src/data/cultivation/meridians";
import { whereToFind } from "../src/data/itemSources";

function have(g: GameState, kind: string, key: string): number {
  if (kind === "pill") return (g.pills as Record<string, number>)[key] ?? 0;
  if (kind === "dish") return g.lifeSkills.dishes?.[key] ?? 0;
  if (kind === "herb") return (g.herbs as Record<string, number>)[key] ?? 0;
  return (g.resources as Record<string, number>)[key] ?? 0;
}

if (on("acu")) {
  console.log("\n=== ACUPOINTS ===");
  const g = SAVE;
  const open = new Set(g.cultivation.acupoints);
  let n = open.size;
  let stones = 0;
  let secs = 0;
  console.log(`open ${n} of ${ACUPOINT_ORDER.length}`);
  for (const id of ACUPOINT_ORDER) {
    if (open.has(id)) continue;
    const p = parseAcupoint(id)!;
    const c = acupointCost(n, 0);
    stones += c.stones;
    secs += c.seconds;
    const item = p.index === 2 ? p.channel.deepItem : undefined;
    const src = item ? whereToFind(item.kind as "resource", item.key).map((s) => `${s.text}${s.need ? ` [${s.need}]` : ""}`).join(" | ") : "";
    console.log(
      `  #${String(n + 1).padStart(2)} ${id.padEnd(20)} realm ${p.channel.reqRealm}${p.channel.reqRealm > g.realmIndex ? " (LOCKED)" : ""} · ${c.stones.toLocaleString()} stones · ${(c.seconds / 60).toFixed(0)} min${item ? ` · needs ${item.key}×${item.qty} (have ${have(g, item.kind, item.key)}) ← ${src}` : ""}`
    );
    n += 1;
  }
  console.log(`all ${ACUPOINT_ORDER.length}: ${stones.toLocaleString()} stones, ${(secs / 3600).toFixed(1)} h of opening (one at a time), plus 15% of a layer's Qi each`);
}

// --- Skills: level, XP/h at the best thing open now, hours to the next unlock and to 99 --------------------------
import { SKILL_DEFS, SKILL_ORDER, GATHERING_SKILLS, PRODUCTION_SKILLS } from "../src/data/skills/skillDefs";
import { unlocksFor } from "../src/data/skills/unlocks";
import { GATHERING_NODES, FORGE_RECIPES, SCROLL_RECIPES } from "../src/data/craftingData";
import { PILLS } from "../src/data/gameData";
import { DISHES, TEMPERING_SESSIONS } from "../src/data/skills/recipes";
import { TOOLS } from "../src/data/skills/tools";
import { canUseNode, startGathering, planCraft, affordableUnits, skillXpMult, craftFailChance } from "../src/game/skillsEngine";
import type { GatheringSkillId, IdleSkillId } from "../src/types/game";
import type { JobStation } from "../src/data/timedActions";

const lv = (g: GameState, s: string) => levelForXp((g.skillXp as Record<string, number>)[s] ?? 0);
const nextUnlock = (skill: IdleSkillId, level: number) => {
  const m = unlocksFor(skill);
  for (let L = level + 1; L <= 99; L++) if (m.get(L)?.length) return { L, what: m.get(L)!.map((u) => u.name).join(", ") };
  return null;
};

/** One gathering skill worked in the one activity slot from the save: hours to each level (re-picking the best open spot every 12 h). */
function gatherClimb(skill: GatheringSkillId, maxHours: number) {
  let g: GameState = { ...SAVE, cultivation: { ...SAVE.cultivation, seclusion: null } };
  let now = NOW;
  const at: Record<number, number> = {};
  const start = lv(g, skill);
  let first = 0;
  let node = "";
  for (let h = 0; h < maxHours && lv(g, skill) < 99; h++) {
    if (h % 12 === 0) {
      const best = GATHERING_NODES.filter((n) => n.skill === skill && canUseNode(g, n)).slice(-1)[0];
      if (best && (g.activeTask?.kind !== "gather" || g.activeTask.nodeId !== best.id)) g = startGathering(g, best.id) ?? g;
      if (h === 0) node = best?.name ?? "?";
    }
    const before = g.skillXp[skill] ?? 0;
    now += H * 1000;
    g = stepLifeSkills({ ...g, lastTickAt: now }, H * 1000, now);
    if (h === 0) first = (g.skillXp[skill] ?? 0) - before;
    const L = lv(g, skill);
    for (let x = start + 1; x <= L; x++) if (at[x] === undefined) at[x] = h + 1;
  }
  return { first, at, node, end: lv(g, skill) };
}

const STATIONS: { station: JobStation; skill: IdleSkillId; ids: () => string[] }[] = [
  { station: "alchemy", skill: "alchemy", ids: () => PILLS.map((p) => p.key) },
  { station: "forge", skill: "forging", ids: () => [...FORGE_RECIPES.map((r) => r.id), ...TOOLS.map((t) => t.id)] },
  { station: "scribe", skill: "scribing", ids: () => SCROLL_RECIPES.map((r) => r.key) },
  { station: "cooking", skill: "cooking", ids: () => DISHES.map((d) => d.id) },
  { station: "tempering", skill: "tempering", ids: () => TEMPERING_SESSIONS.map((d) => d.id) },
];

/** XP an hour of each recipe open at a station, from the engine's own plan (unit time, XP, outgrown fade, pace, failures). */
function craftRates(g: GameState, st: (typeof STATIONS)[number]) {
  const rows: { id: string; label: string; xph: number; afford: number; unitMin: number; fail: number }[] = [];
  for (const id of st.ids()) {
    const plan = planCraft(g, st.station, id);
    if (!plan || plan.blocked) continue;
    const fail = craftFailChance(g, st.station, id, true);
    const xph = (plan.xp * skillXpMult(g, st.skill) * (1 - fail) * 3600_000) / plan.unitMs;
    rows.push({ id, label: plan.label, xph, afford: affordableUnits(g, plan.unitCost), unitMin: plan.unitMs / 60000, fail });
  }
  return rows.sort((a, b) => b.xph - a.xph);
}

if (on("skills")) {
  console.log("\n=== SKILLS ===");
  const g = SAVE;
  console.log(`XP to Lv.50 ${num(XP_TABLE[50])} · 70 ${num(XP_TABLE[70])} · 80 ${num(XP_TABLE[80])} · 90 ${num(XP_TABLE[90])} · 99 ${num(XP_TABLE[99])}`);
  console.log("skill          Lv   xp        next unlock");
  let total = 0;
  for (const s of SKILL_ORDER) {
    const L = lv(g, s);
    total += L;
    const nu = nextUnlock(s, L);
    console.log(`${s.padEnd(13)} ${String(L).padStart(3)}  ${num((g.skillXp as Record<string, number>)[s] ?? 0).padStart(8)}  ${nu ? `Lv.${nu.L} (${num(XP_TABLE[nu.L] - ((g.skillXp as Record<string, number>)[s] ?? 0))} XP): ${nu.what.slice(0, 90)}` : "nothing more opens"}`);
  }
  console.log(`life_total (all skills) ${total} of ${SKILL_ORDER.length * 99}`);

  console.log("\n-- gathering (one activity slot; each row is that skill alone, worked around the clock) --");
  for (const s of GATHERING_SKILLS) {
    const L = lv(g, s);
    const r = gatherClimb(s, 24 * 45);
    const nu = nextUnlock(s, L);
    const marks = [L + 1, nu?.L, 70, 80, 90, 99].filter((x): x is number => Boolean(x) && x! > L);
    console.log(
      `${s.padEnd(9)} Lv.${L} at ${r.node}: ${num(r.first)} XP/h (measured) · ` +
        [...new Set(marks)].map((m) => `Lv.${m} ${r.at[m] !== undefined ? fmtH(r.at[m]) : `not in 45 d (ends Lv.${r.end})`}`).join(" · ")
    );
  }

  console.log("\n-- crafts (each station runs beside the activity slot) --");
  for (const st of STATIONS) {
    const L = lv(g, st.skill);
    const rows = craftRates(g, st);
    const nu = nextUnlock(st.skill, L);
    const xpNow = (g.skillXp as Record<string, number>)[st.skill] ?? 0;
    console.log(`${st.skill.padEnd(9)} Lv.${L} · next unlock ${nu ? `Lv.${nu.L}` : "-"} · to 99: ${num(XP_TABLE[99] - xpNow)} XP`);
    for (const r of rows.slice(0, 4))
      console.log(
        `    ${r.label.slice(0, 34).padEnd(34)} ${num(r.xph).padStart(8)} XP/h · ${r.unitMin.toFixed(1)} min a unit · fail ${(r.fail * 100).toFixed(0)}% · can pay for ${r.afford} (${fmtH((r.afford * r.unitMin) / 60)})${nu ? ` · next unlock in ${fmtH((XP_TABLE[nu.L] - xpNow) / r.xph)}` : ""} · flat to 99 ${fmtH((XP_TABLE[99] - xpNow) / r.xph)}`
      );
  }
}

/** A craft climbed level by level at the best recipe open at each level, materials taken as on hand, halls as they stand
 *  (or every hall gate lifted with `halls`): hours to each level. Rates from planCraft at each level. */
function craftClimb(st: (typeof STATIONS)[number], hallsAt?: number) {
  const base: GameState = hallsAt ? { ...SAVE, buildings: Object.fromEntries(Object.keys(SAVE.buildings).map((k) => [k, Math.max(SAVE.buildings[k], hallsAt)])) as GameState["buildings"] } : SAVE;
  const start = lv(base, st.skill);
  const at: Record<number, number> = {};
  let h = ((XP_TABLE[start + 1] ?? 0) - ((base.skillXp as Record<string, number>)[st.skill] ?? 0));
  let hours = 0;
  for (let L = start; L < 99; L++) {
    const g = { ...base, skillXp: { ...base.skillXp, [st.skill]: XP_TABLE[L] } } as GameState;
    const best = craftRates(g, st)[0];
    if (!best) break;
    const need = L === start ? h : XP_TABLE[L + 1] - XP_TABLE[L];
    hours += need / best.xph;
    at[L + 1] = hours;
  }
  return at;
}

if (on("skills")) {
  console.log("\n-- crafts climbed at the best recipe of each level (materials on hand; measured from planCraft per level) --");
  for (const st of STATIONS) {
    const a = craftClimb(st);
    const b = craftClimb(st, 10);
    const L = lv(SAVE, st.skill);
    const show = (at: Record<number, number>) => [30, 50, 70, 80, 90, 99].filter((x) => x > L).map((x) => `Lv.${x} ${at[x] !== undefined ? fmtH(at[x]) : "-"}`).join(" · ");
    console.log(`${st.skill.padEnd(9)} today's halls: ${show(a)}`);
    console.log(`${"".padEnd(9)} halls at Lv.10:  ${show(b)}`);
  }
}

// --- The hunt: grounds, guardians, and the climb from the save -----------------------------------------------------
import { ZONES } from "../src/data/martial/zones";
import { GEAR_LINE_RECIPES, LINE_FORGING_LEVEL } from "../src/data/martial/gearLines";
import { createGearInstance } from "../src/data/craftingData";
import { bestHeroLoadout } from "../src/data/martial/autoEquip";
import {
  combatLevel, fightPreview, huntProfile, monsterStats, zoneCreatures, zoneUnlocked, zoneLockReason, monsterUnlocked, groundMastered,
  startHunt, idleEndurance, groundWritCost, getMartial, MASTERY_KILLS,
} from "../src/game/martialEngine";

function huntTable(g: GameState) {
  const p = huntProfile(g);
  const m = getMartial(g);
  console.log(`combat level ${combatLevel(g)} · style ${p.style} Lv.${p.styleLevel} · might ${p.mightLevel} · iron ${p.ironLevel} · vitality ${p.vitalityLevel} · atk ${p.atk.toFixed(0)} def ${p.def.toFixed(0)} hp ${p.maxHp} · stance ${m.stance ?? "balanced"} · companion ${p.companionId}`);
  ZONES.forEach((z, zi) => {
    const open = zoneUnlocked(g, zi);
    const beaten = m.bossesDefeated.includes(z.id);
    const mastered = groundMastered(g, zi);
    const creatures = zoneCreatures(z);
    const kills = creatures.map((c) => m.kills[c.id] ?? 0);
    const writ = groundWritCost(g, zi);
    let line = `${String(zi).padStart(2)} ${z.name.padEnd(26)} realm ${String(z.realmIndex).padStart(2)} Lv.${monsterStats(zi, 1).level}-${monsterStats(zi, 10).level} ${open ? "OPEN  " : "locked"} ${beaten ? "guardian ✓" : "guardian ✗"} ${mastered ? "MASTERED" : `mastered ${kills.filter((k) => k >= MASTERY_KILLS).length}/${creatures.length}`}`;
    if (!open) line += ` · ${zoneLockReason(g, zi)}${writ ? ` · writ ${writ.toLocaleString()} stones` : ""}`;
    console.log(line);
    if (open && !mastered) {
      for (const c of creatures) {
        const fp = fightPreview(p, c, monsterStats(zi, c.rank), m.kills[c.id] ?? 0);
        const end = idleEndurance(g, p, fp);
        console.log(`       r${String(c.rank).padStart(2)} ${c.name.slice(0, 30).padEnd(30)} Lv.${monsterStats(zi, c.rank).level} kills ${String(m.kills[c.id] ?? 0).padStart(4)} · ${fp.risk.padEnd(7)} ${num(fp.xpPerHour).padStart(7)} xp/h (fade ${fp.xpFade.toFixed(2)}, pace ${fp.xpPace.toFixed(2)}) · ${fp.killsPerHour.toFixed(0)} kills/h · costs ${((fp.dmgPerFight / p.maxHp) * 100).toFixed(0)}% hp · idle ${end.verdict}${monsterUnlocked(g, z, c) ? "" : " (not yet shown)"}`);
      }
    }
  });
}

/** Hunt around the clock from the save: every 8 h pick the creature that pays the most XP an hour among those an idle
 *  hunt holds ("safe", not hard or deadly), the guardian first once it can be held. Food is kept stocked (counted). */
function huntClimb(days: number, realmAt: (h: number) => number, kit: "drops" | "forged" = "drops") {
  let g: GameState = { ...SAVE, cultivation: { ...SAVE.cultivation, seclusion: null }, activeTask: null };
  let now = NOW;
  const rows: string[] = [];
  let eaten0 = getMartial(g).totals.foodEaten;
  const seen = new Set(getMartial(g).bossesDefeated);
  const lvlAt: Record<number, number> = {};
  const L0 = combatLevel(g);
  const food = Object.entries(g.lifeSkills.dishes ?? {}).sort((a, b) => b[1] - a[1])[0];
  for (let h = 0; h < days * 24; h++) {
    g = { ...g, realmIndex: Math.max(g.realmIndex, realmAt(h)) };
    if (h % 8 === 0) {
      // Keep the larder full (what a cook does between sessions): the dish the save holds most of.
      if (food) g = { ...g, lifeSkills: { ...g.lifeSkills, dishes: { ...g.lifeSkills.dishes, [food[0]]: Math.max(g.lifeSkills.dishes[food[0]] ?? 0, 3000) } } };
      // Gear: what the hunt dropped is put on (the game's own Auto-equip). With "forged", the forge also keeps up: a
      // Spirit kit of the line one ground below the highest open one (what scripts/simProfiles.ts gives a hunter).
      if (kit === "forged") {
        const top = ZONES.reduce((t, _, zi) => (zoneUnlocked(g, zi) ? zi : t), 0);
        const line = Math.max(0, top - 1);
        const style = getMartial(g).style;
        if (!g.inventoryGear.some((x) => x.uid.startsWith(`sim_${line}_`))) {
          const add = GEAR_LINE_RECIPES.filter((x) => x.line === line && (!x.style || x.style === style)).map((r, i) => ({ ...createGearInstance(r, "Spirit"), uid: `sim_${line}_${i}` }));
          g = { ...g, inventoryGear: [...add, ...g.inventoryGear] };
        }
      }
      g = { ...g, protagonistGear: bestHeroLoadout(g, getMartial(g).style) };
      const p = huntProfile(g);
      const m = getMartial(g);
      let best: { zi: number; id: string; xph: number } | null = null;
      for (let zi = 0; zi < ZONES.length; zi++) {
        if (!zoneUnlocked(g, zi)) continue;
        const z = ZONES[zi];
        for (const c of zoneCreatures(z)) {
          if (!monsterUnlocked(g, z, c)) continue;
          const fp = fightPreview(p, c, monsterStats(zi, c.rank), m.kills[c.id] ?? 0);
          // A guardian still standing, or an elite still short of the kills that show the guardian, comes first
          // (fought by hand in a session as soon as it is not deadly; everything else must hold through the night).
          const gate = (c.rank === 10 && !m.bossesDefeated.includes(z.id)) || (c.rank === 9 && !monsterUnlocked(g, z, z.boss));
          if (fp.risk === "deadly" || (!gate && (fp.risk === "hard" || idleEndurance(g, p, fp).verdict !== "safe"))) continue;
          const score = fp.xpPerHour * (gate ? 1000 : 1);
          if (!best || score > best.xph) best = { zi, id: c.id, xph: score };
        }
      }
      if (best && (g.activeTask?.kind !== "hunt" || g.activeTask.monsterId !== best.id)) g = startHunt(g, ZONES[best.zi].id, best.id, now) ?? g;
    }
    now += H * 1000;
    g = stepLifeSkills({ ...g, lastTickAt: now }, H * 1000, now);
    const L = combatLevel(g);
    for (let x = L0 + 1; x <= L; x++) if (lvlAt[x] === undefined) lvlAt[x] = h + 1;
    for (const id of getMartial(g).bossesDefeated) if (!seen.has(id)) {
      seen.add(id);
      rows.push(`  day ${((h + 1) / 24).toFixed(1).padStart(5)}: guardian of ${id} felled at combat Lv.${L} (realm ${g.realmIndex})`);
    }
    if ((h + 1) % (24 * 5) === 0) {
      const m = getMartial(g);
      const t = g.activeTask?.kind === "hunt" ? g.activeTask.monsterId : "idle";
      rows.push(`  day ${String((h + 1) / 24).padStart(5)}: combat Lv.${L} · ${["blade", "flyingsword", "spellcraft", "might", "ironbody", "vitality"].map((s) => `${s.slice(0, 3)} ${lv(g, s)}`).join(" ")} · on ${t} · ${Math.round((m.totals.foodEaten - eaten0) / 5)} dishes a day · grounds mastered ${ZONES.filter((_, zi) => groundMastered(g, zi)).length}`);
      eaten0 = m.totals.foodEaten;
    }
  }
  rows.forEach((r) => console.log(r));
  console.log("  combat level reached (hours of hunting): " + [44, 46, 50, 58, 65, 72, 80, 90, 99].filter((x) => x > L0).map((x) => `Lv.${x} ${lvlAt[x] !== undefined ? fmtH(lvlAt[x]) : "not reached"}`).join(" · "));
  return g;
}

if (on("hunt")) {
  console.log("\n=== HUNTING GROUNDS ===");
  huntTable(SAVE);
  console.log("dishes in the larder: " + Object.entries(SAVE.lifeSkills.dishes ?? {}).filter(([, n]) => n > 0).map(([k, n]) => `${k} ${n}`).join(", "));
  console.log(`gear lines: Forging Lv.${lv(SAVE, "forging")} and Forge Lv.${SAVE.buildings.artifact_forge} can make up to line ${LINE_FORGING_LEVEL.filter((l, zi) => l <= lv(SAVE, "forging") && 1 + Math.floor(zi * 0.7) <= SAVE.buildings.artifact_forge).length - 1}; lines ask Forging ${LINE_FORGING_LEVEL.join("/")} and Forge ${LINE_FORGING_LEVEL.map((_, zi) => Math.min(10, 1 + Math.floor(zi * 0.7))).join("/")}`);
  const fast = (h: number) => (h >= 7.1 * 24 ? 13 : h >= 3.5 * 24 ? 12 : h >= 1.3 * 24 ? 11 : h >= 0.4 * 24 ? 10 : 9);
  console.log("\n-- hunting around the clock from the save, realm held at 8, gear = what drops (auto-equipped) --");
  huntClimb(30, () => 8);
  console.log("\n-- realms as the cultivation run gives them (9 at once, 10 day 0.4, 11 day 1.3, 12 day 3.5, 13 day 7.1), gear = drops --");
  huntClimb(45, fast);
  console.log("\n-- the same realms, the forge keeping up (a Spirit kit of the line below the top open ground) --");
  huntClimb(45, fast, "forged");
}

// --- Sect halls: every level left, its price against the bag and the time the builders need ---------------------
import { canPay, getBuildingUpgradeCost } from "../src/data/sectBuildings";
import { buildTimeMs } from "../src/game/buildQueue";

if (on("halls")) {
  console.log("\n=== SECT HALLS ===");
  const g = SAVE;
  const rates = calculateEconomyRates(g);
  console.log(`stones ${num(g.stones)} · income ${rates.stonesPerSec.toFixed(1)}/s = ${num(rates.stonesPerSec * 3600)}/h = ${num(rates.stonesPerSec * 86400)}/day (idle; the hunt and sales come on top)`);
  let allStones = 0;
  let allMs = 0;
  const short: Record<string, number> = {};
  const needAll: Record<string, number> = {};
  for (const def of BUILDINGS) {
    const lvl0 = g.buildings[def.id] ?? 0;
    const running = (g.jobs ?? []).find((j) => j.station === "build" && j.targetId === def.id);
    let stones = 0;
    let ms = 0;
    const lines: string[] = [];
    for (let l = lvl0; l < def.maxLevel; l++) {
      const cost = getBuildingUpgradeCost(def.id, l, g);
      const t = buildTimeMs(g, def.id, l + 1);
      stones += cost.stones ?? 0;
      ms += t;
      const mats = [...Object.entries(cost.resources ?? {}), ...Object.entries(cost.herbs ?? {})];
      for (const [k, v] of mats) needAll[k] = (needAll[k] ?? 0) + (v as number);
      if (l < lvl0 + 3) lines.push(`Lv.${l + 1}: ${num(cost.stones ?? 0)} st, ${mats.map(([k, v]) => `${k}×${v} (have ${have(g, k in (g.herbs as object) ? "herb" : "res", k)})`).join(", ")}, ${fmtH(t / 3600000)}${l === lvl0 ? (canPay(g, cost) ? " · CAN PAY NOW" : " · short now") : ""}`);
    }
    allStones += stones;
    allMs += ms;
    console.log(`${def.id.padEnd(18)} Lv.${lvl0}/${def.maxLevel}${running ? " (building)" : ""} · to max: ${num(stones)} stones, ${fmtH(ms / 3600000)} of building`);
    lines.forEach((x) => console.log("      " + x));
  }
  for (const [k, v] of Object.entries(needAll)) {
    const h = have(g, k in (g.herbs as object) ? "herb" : "res", k);
    if (h < v) short[k] = v - h;
  }
  console.log(`every hall to its top: ${num(allStones)} stones (${fmtH(allStones / rates.stonesPerSec / 3600)} of idle income; the save holds ${num(g.stones)}), ${fmtH(allMs / 3600000)} of building one at a time`);
  console.log("materials for all of it: " + Object.entries(needAll).map(([k, v]) => `${k} ${v}`).join(", "));
  console.log("short of: " + (Object.entries(short).map(([k, v]) => `${k} ${v} (${whereToFind(k in (g.herbs as object) ? "crop" : "resource", k).slice(0, 2).map((s) => s.text + (s.need ? ` [${s.need}]` : "")).join(" | ")})`).join("; ") || "nothing"));
}

// --- The other long tracks: what is left on each, counted from the game's own data ------------------------------
import { stoneSinks } from "../src/game/stoneSinks";
import { DAO_SKILLS, daoRankCost, daoSkillReqRealm, daoTreeTotalCost, MAIDEN_QUESTLINES } from "../src/data/skillsAndQuests";
import { insightMeasure } from "../src/game/study";
import { OFFICES } from "../src/data/throne/offices";
import { PETITIONS } from "../src/data/throne/petitions";
import { openOffices, petitionAvailable } from "../src/game/throne";
import { unwrittenEarned, unwrittenProgress, unwrittenArc, UNWRITTEN_TUNING } from "../src/game/unwritten";
import { getCompanionBondQuest } from "../src/data/storyQuests";
import { COMPANION_TALKS, getCompanionPack } from "../src/data/companions";
import { VENTURES } from "../src/data/patronage/ventures";
import { nextPatronageCost, patronageTier, PATRONAGE_RULES } from "../src/game/patronage";
import { DREAMS } from "../src/data/dreams";
import { CONCORD_SCENES } from "../src/data/concord";
import { introOf, storyBringsIn } from "../src/data/storyIntro";
import { TALE_REST } from "../src/game/taleRest";
import { BOND_PACING } from "../src/game/bondPacing";
import { gazetteerClaimed } from "../src/game/gazetteers";
import { REALM_TARGETS } from "../src/data/gameData";
import { computeMarks } from "../src/game/daoMarks";

if (on("tracks")) {
  const g = SAVE;
  console.log("\n=== STONE SINKS (the game's own list) ===");
  for (const s of stoneSinks(g, NOW)) console.log(`  ${s.title.padEnd(16)} ${s.line} · can pay now: ${s.ready ?? "-"} · cheapest ${s.cheapest ?? "-"}`);
  const venTotal = VENTURES.reduce((sum, v) => {
    let c = 0;
    for (let t = patronageTier(g, v.companionId); t < 3; t++) c += PATRONAGE_RULES.costs[t];
    return sum + c;
  }, 0);
  const venOpen = VENTURES.filter((v) => g.companions.find((c) => c.id === v.companionId)?.recruited).reduce((sum, v) => {
    let c = 0;
    for (let t = patronageTier(g, v.companionId); t < 3; t++) c += PATRONAGE_RULES.costs[t];
    return sum + c;
  }, 0);
  console.log(`  ventures: ${VENTURES.length} written, tiers funded ${VENTURES.reduce((n, v) => n + patronageTier(g, v.companionId), 0)}/${VENTURES.length * 3}; every tier left ${num(venTotal)} stones, of which ${num(venOpen)} for companions already here`);

  console.log("\n=== DAO TREE ===");
  let spent = 0;
  let leftOpen = 0;
  let leftLater = 0;
  for (const d of DAO_SKILLS) {
    const have = g.skills[d.id] ?? 0;
    for (let r = 1; r <= d.maxRank; r++) {
      const c = daoRankCost(d, r);
      if (r <= have) spent += c;
      else if (daoSkillReqRealm(d) <= g.realmIndex) leftOpen += c;
      else leftLater += c;
    }
  }
  const tower = g.buildings.scripture_tower ?? 0;
  console.log(`  total ${daoTreeTotalCost()} Insight · spent ${spent} · in hand ${g.insightPoints} · left ${leftOpen + leftLater} (${leftLater} behind a later realm) · keystones apart`);
  console.log(`  income: the desk's daily measure at Archive Lv.${tower} = ${insightMeasure(tower)} (Lv.6 ${insightMeasure(6)}, Lv.8 ${insightMeasure(8)}, Lv.12 ${insightMeasure(12)}); Starlit Void +8 a day; 3 per realm from layers 3/6/9; story scenes`);
  console.log(`  days to buy all that is left at ${insightMeasure(tower)} + 8 a day: ${((leftOpen + leftLater - g.insightPoints) / (insightMeasure(tower) + 8)).toFixed(1)}`);

  console.log("\n=== THRONE ===");
  const open = openOffices(g);
  console.log(`  offices open ${open.length}/${OFFICES.length} (${OFFICES.map((o) => `${o.id}@ch${o.minChapter}${g.throne?.offices?.[o.id] ? "✓" : ""}`).join(" ")})`);
  const heard = new Set(g.throne?.heard ?? []);
  console.log(`  petitions written ${PETITIONS.length} · heard ${heard.size} · open to hear now ${PETITIONS.filter((p) => !heard.has(p.id) && petitionAvailable(g, p)).length} · one audience a local day (2 can wait)`);
  const byCh: Record<number, number> = {};
  for (const p of PETITIONS) byCh[(p as { minChapter?: number }).minChapter ?? 0] = (byCh[(p as { minChapter?: number }).minChapter ?? 0] ?? 0) + 1;
  console.log(`  petitions by first chapter: ${Object.entries(byCh).map(([k, v]) => `ch${k}:${v}`).join(" ")}`);

  console.log("\n=== COMPANIONS ===");
  console.log("  id          here  tale      bond   talks    unwritten(earned)  arrives with");
  let talesLeft = 0, bondLeft = 0, talksLeft = 0, unwLeft = 0, talesLater = 0, bondLater = 0, talksLater = 0, unwLater = 0;
  for (const c of g.companions) {
    const here = c.recruited || (c.staysInDomain && Boolean(g.realmStatus?.[c.homeRealmId ?? ""]));
    const tale = g.companionQuests?.[c.id] ?? 0;
    const taleMax = getCompanionBondQuest(c, g).steps.length;
    const ms = c.completedMilestones?.length ?? 0;
    const msMax = (getCompanionPack(c.id)?.milestones ?? []).filter((m) => m.stageNum >= 1 && m.stageNum <= 5).length;
    const talks = COMPANION_TALKS[c.id]?.length ?? 0;
    const heardTalks = g.companionStoryProgress?.[c.id]?.completedEpisodes?.length ?? 0;
    const unw = unwrittenArc(c.id) ? unwrittenProgress(g, c.id).step : -1;
    const intro = introOf(c);
    const isMaiden = Boolean(MAIDEN_QUESTLINES.find((q) => q.companionId === c.id));
    if (here) { talesLeft += isMaiden ? 0 : taleMax - tale; bondLeft += Math.max(0, msMax - ms); talksLeft += Math.max(0, talks - heardTalks); unwLeft += unw >= 0 ? 4 - unw : 0; }
    else { talesLater += isMaiden ? 0 : taleMax; bondLater += msMax; talksLater += talks; unwLater += unw >= 0 ? 4 : 0; }
    console.log(`  ${c.id.padEnd(11)} ${here ? "yes " : "no  "}  ${isMaiden ? `oath ${g.maidenQuests?.[c.id] ?? 0}/3` : `${tale}/${taleMax}     `}  ${ms}/${msMax}   ${String(heardTalks).padStart(2)}/${String(talks).padEnd(2)}    ${unw < 0 ? "-" : `${unw}/4 (${unwrittenEarned(g, c)})`}${" ".repeat(10)} ${here ? "" : storyBringsIn(c) && intro ? `ch ${intro.chapterIndex + 1}` : c.staysInDomain ? `her realm (${REALM_TARGETS.find((t) => t.id === c.homeRealmId)?.minChapter ?? "?"})` : "?"}`);
  }
  console.log(`  with those already here: tale chapters left ${talesLeft} (rest ${TALE_REST.hoursAfter.join("/")} h) · bond scenes left ${bondLeft} (gap ${BOND_PACING.sceneGapMs / 3600000} h each, per companion) · talks unheard ${talksLeft} · Unwritten steps left ${unwLeft} (rest ${UNWRITTEN_TUNING.restHours} h)`);
  console.log(`  with the ${g.companions.filter((c) => !(c.recruited || (c.staysInDomain && g.realmStatus?.[c.homeRealmId ?? ""]))).length} still to come: tale chapters ${talesLater} · bond scenes ${bondLater} · talks ${talksLater} · Unwritten steps ${unwLater}`);

  console.log("\n=== REALMS ===");
  for (const t of REALM_TARGETS) {
    const cp = g.domainCourts?.[t.id] as Record<string, unknown> | undefined;
    console.log(`  ${t.id.padEnd(26)} ch ${t.minChapter} · Lv.${t.recommendedLevel} · ${g.realmStatus?.[t.id] ?? "not won"} · oath ${g.maidenQuests?.[t.linkedCompanionId ?? ""] ?? 0}/3 · pact ${cp?.pact ? "✓" : "-"} · wed ${cp?.wed ? "✓" : "-"} · court visits ${cp?.visits ?? 0} · favour earned ${cp?.favourEarned ?? 0}`);
  }
  console.log(`\n=== OTHER ===`);
  console.log(`  dreams written ${Object.keys(DREAMS).length} · begun ${Object.keys(g.dreams ?? {}).length} · done ${Object.values(g.dreams ?? {}).filter((d) => (d as { step: number }).step >= 3).length}`);
  console.log(`  Concord scenes written ${CONCORD_SCENES.length} · seen ${g.concord?.seen?.length ?? 0}`);
  console.log(`  gazetteers claimed ${ZONES.reduce((n, _z, zi) => n + gazetteerClaimed(g, zi), 0)}/${ZONES.length * 3}`);
  console.log(`  pair arcs: ${Object.keys(g.pairArcs ?? {}).length} begun, ${Object.values(g.pairArcs ?? {}).filter((a) => (a as { step: number }).step >= 4).length} at step 4+`);
  console.log(`  Dao Marks if reborn now: ${JSON.stringify(computeMarks(g))}`);
}

// --- The main story walked scene by scene under a session schedule ------------------------------------------------
// Real engine: Qi, layers, breakthroughs (offerings assumed, first try a success), the acupoint queue ("Open in turn",
// with its stones, Qi and opening time), the scene baselines (syncStoryBase) and the cap on fresh progress.
// Modelled (marked ~ in the output): Combat Level follows the hunt run measured above with the slot on hunting;
// a campaign is won in one session once Combat Level reaches the realm's; deep items arrive on fixed days;
// companions join with their chapter; small deeds (a brew, a forging, five talks, a bond scene) take one session;
// +12 life levels take a day; two groves take a day; a Mountain Gate level takes its real build time.
import { syncStoryBase } from "../src/data/storyQuests";
import { setOpenInTurn } from "../src/game/cultivationEngine";

const COMBAT_CURVE: [number, number][] = [[0, 42], [0.29, 44], [0.71, 46], [1.08, 50], [2.1, 58], [3.0, 65], [3.9, 72], [4.9, 80], [5.7, 90], [9.6, 99]];
const combatAt = (d: number) => {
  for (let i = 1; i < COMBAT_CURVE.length; i++) {
    const [d0, l0] = COMBAT_CURVE[i - 1];
    const [d1, l1] = COMBAT_CURVE[i];
    if (d <= d1) return Math.floor(l0 + ((l1 - l0) * (d - d0)) / (d1 - d0));
  }
  return 99;
};
const DEEP_DAY: Record<string, [string, number]> = { ginsengPill: ["pill", 0.1], qilin_horn: ["resource", 1], koi_banquet: ["dish", 2], moon_pearl: ["resource", 2], star_ray: ["resource", 2], dragon_bone: ["resource", 3] };

function joint(label: string, opts: { sessionHours: number[]; seclude: boolean; eager: boolean; days: number; verbose?: boolean; layerCap?: number; realmQi?: Record<number, number>; affScale?: number }) {
  // What-ifs, in this process only (nothing in src is touched): other realm sizes, another cap on fresh layers.
  const keptQi = [...T.realmQi];
  for (const [i, v] of Object.entries(opts.realmQi ?? {})) { (T.realmQi as number[])[Number(i)] = v; REALMS[Number(i)].maxQi = v; }
  try {
    return jointRun(label, opts);
  } finally {
    keptQi.forEach((v, i) => { (T.realmQi as number[])[i] = v; REALMS[i].maxQi = v; });
  }
}
function jointRun(label: string, opts: { sessionHours: number[]; seclude: boolean; eager: boolean; days: number; verbose?: boolean; layerCap?: number; realmQi?: Record<number, number>; affScale?: number }) {
  let g: GameState = setOpenInTurn({ ...SAVE }, true, NOW);
  // Stand-in for a smaller Taiyi coefficient: every Affection scaled (it also touches the few other Affection terms).
  if (opts.affScale) g = { ...g, companions: g.companions.map((c) => ({ ...c, affection: c.affection * opts.affScale! })) };
  let now = NOW;
  const STEP = 900; // seconds
  let t = 0; // seconds
  const day = () => t / 86400;
  const given = new Set<string>();
  // Baselines of the modelled goals, taken when a scene begins.
  let sceneKey = "";
  let sceneStart = 0;
  let base: Record<string, number> = {};
  let gate = g.buildings.grand_gate ?? 0;
  let gateDoneAt = -1; // day a running gate build ends
  let lastSceneAt = -1e9;
  let conquered = 2;
  const waits: Record<string, number> = {};
  const log: string[] = [];
  const realmDay: string[] = [];
  let lastChapterDay = 0;
  let sceneWait: Record<string, number> = {};
  let done = false;
  const power = () => calculateEconomyRates(g).playerPower;

  const session = () => {
    // Deep items the model says are in hand by now.
    for (const [key, [kind, d]] of Object.entries(DEEP_DAY)) {
      if (given.has(key) || day() < d) continue;
      given.add(key);
      if (kind === "pill") g = { ...g, pills: { ...g.pills, [key]: ((g.pills as Record<string, number>)[key] ?? 0) + 1 } };
      else if (kind === "dish") g = { ...g, lifeSkills: { ...g.lifeSkills, dishes: { ...g.lifeSkills.dishes, [key]: (g.lifeSkills.dishes?.[key] ?? 0) + 1 } } };
      else g = { ...g, resources: { ...g.resources, [key]: ((g.resources as Record<string, number>)[key] ?? 0) + 1 } };
    }
    g = setOpenInTurn(g, true, now);
    if (gateDoneAt >= 0 && day() >= gateDoneAt) { gate += 1; gateDoneAt = -1; g = { ...g, buildings: { ...g.buildings, grand_gate: gate } }; }
    let nonQuick = 0;
    for (let guard = 0; guard < 12; guard++) {
      const ch = MAIN_STORY_CHAPTERS[g.storyChapterIndex];
      const beat = ch?.beats[g.storyBeatIndex];
      if (!beat) { done = true; return; }
      g = syncStoryBase(g, power());
      const key = `${g.storyChapterIndex}:${g.storyBeatIndex}`;
      if (key !== sceneKey) {
        sceneKey = key;
        sceneStart = day();
        sceneWait = {};
        base = { combat: combatAt(day()), gate, layer: g.realmIndex * 9 + layerOf(g.realmIndex, g.qi) };
      }
      const authored = storyConditions(beat);
      // What the scene asks of Qi: break through if the peak is full and the scene (or an eager player) wants it.
      const wantsQi = authored.some((c) => c.objectiveType === "realm" || c.objectiveType === "layer");
      for (let k = 0; k < 3; k++) {
        const stNow = storyConditionStatus(beat, g, power());
        const qiOpen = stNow.some((c) => (c.objectiveType === "realm" || c.objectiveType === "layer") && !c.met);
        if (g.realmIndex < REALMS.length - 1 && g.qi >= REALMS[g.realmIndex].maxQi && (opts.eager || (wantsQi && qiOpen))) {
          const target = g.realmIndex + 1;
          g = afterBreakthroughSuccess({ ...g, realmIndex: target, qi: 0 }, { targetRealm: target, clean: true, heart: null });
          g = { ...g, lifeSkills: { ...g.lifeSkills, meditationSpot: bestSpot(g) } };
          g = setOpenInTurn(g, true, now);
          realmDay.push(`realm ${target} day ${day().toFixed(1)}`);
        } else break;
      }
      const st = storyConditionStatus(beat, g, power());
      const blocked: string[] = [];
      st.forEach((c, i) => {
        const a = authored[i];
        const ty = c.objectiveType as string;
        if (ty === "layer" && opts.layerCap) {
          const cur = g.realmIndex * 9 + layerOf(g.realmIndex, g.qi);
          const need = Math.max(a.target, Math.min(base.layer + (a.more ?? 0), opts.layerCap));
          if (cur < need) blocked.push(`layer ${cur}/${need}`);
          return;
        }
        if (ty === "realm" || ty === "layer" || ty === "acupoints") { if (!c.met) blocked.push(ty === "acupoints" ? `acupoints ${Math.round(c.current)}/${c.target}` : `${ty} ${Math.round(c.current)}/${c.target}`); return; }
        if (ty === "combat_level") { const need = Math.max(a.target, Math.min(99, base.combat + (a.more ?? 0))); if (combatAt(day()) < need) blocked.push(`~combat ${combatAt(day())}/${need}`); return; }
        if (ty === "conquered") {
          const realm = REALM_TARGETS.find((r) => r.id === a.targetId);
          if (realm && combatAt(day()) < (realm.recommendedLevel ?? 0)) { blocked.push(`~campaign Lv.${realm.recommendedLevel}`); return; }
          conquered = Math.max(conquered, a.target);
          return;
        }
        if (ty === "building" && a.targetId === "grand_gate") {
          const need = Math.max(a.target, Math.min(10, base.gate + (a.more ?? 0)));
          if (gate < need) {
            if (gateDoneAt < 0) gateDoneAt = day() + buildTimeMs(g, "grand_gate", gate + 1) / 86_400_000;
            blocked.push(`~gate Lv.${need} (built day ${gateDoneAt.toFixed(1)})`);
          }
          return;
        }
        if (ty === "life_total" && a.more) { if (day() - sceneStart < 1) blocked.push("~life levels +12 (a day)"); return; }
        if (ty === "life_total") { if (day() < 0.5) blocked.push("~life total 750"); return; }
        if (ty === "groves") { if (day() - sceneStart < 1) blocked.push("~groves +2 (a day)"); return; }
        // recruited, bond_scenes, chats, brewed, forged, did:…, other halls: done in this session.
      });
      if (blocked.length) { for (const b of blocked) { const k = b.replace(/ \d+\/\d+.*| \(built.*/, ""); sceneWait[k] = (sceneWait[k] ?? 0) + 1; } return; }
      if (!beat.quick) {
        if (nonQuick >= 1 || t - lastSceneAt < (storyCatchingUp(g) ? CATCH_UP_REST_MS : STORY_REST_MS) / 1000) return;
        nonQuick += 1;
        lastSceneAt = t;
      }
      const waited = day() - sceneStart;
      const why = Object.keys(sceneWait).join(", ");
      if (waited > 0.9) { for (const k of Object.keys(sceneWait)) waits[k] = (waits[k] ?? 0) + waited; }
      if (opts.verbose || waited > 0.9) log.push(`   day ${day().toFixed(1).padStart(5)}  ${beat.id.padEnd(12)} ${beat.title.slice(0, 30).padEnd(30)} waited ${waited.toFixed(1)} d${why ? " on " + why : ""} · realm ${g.realmIndex} L${layerOf(g.realmIndex, g.qi)} · acu ${g.cultivation.acupoints.length} · combat~${combatAt(day())}`);
      const last = g.storyBeatIndex + 1 >= ch.beats.length;
      if (last) {
        log.push(`   == Chapter ${g.storyChapterIndex + 1} closed on day ${day().toFixed(1)} (${(day() - lastChapterDay).toFixed(1)} d) · realm ${g.realmIndex} L${layerOf(g.realmIndex, g.qi)} · acupoints ${g.cultivation.acupoints.length} · stones ${num(g.stones)}`);
        lastChapterDay = day();
      }
      g = last ? { ...g, storyChapterIndex: g.storyChapterIndex + 1, storyBeatIndex: 0 } : { ...g, storyBeatIndex: g.storyBeatIndex + 1 };
    }
  };

  let endDay = -1;
  while (day() < opts.days) {
    const hod = Math.round((t / 3600) % 24 * 4) / 4;
    if (opts.sessionHours.includes(hod)) {
      session();
      if (done && endDay < 0) { endDay = day(); break; }
      if (opts.seclude && hod === opts.sessionHours[opts.sessionHours.length - 1] && !g.cultivation.seclusion) g = startSeclusion(g, 8, undefined, [], now) ?? g;
    }
    now += STEP * 1000;
    t += STEP;
    g = stepCultivation({ ...g, lastTickAt: now }, STEP * 1000, now);
    g = stepLifeSkills(g, STEP * 1000, now);
  }
  console.log(`\n--- ${label} ---`);
  log.forEach((l) => console.log(l));
  console.log(`   realms: ${realmDay.join(" · ")}`);
  console.log(`   days spent waiting, by goal (scenes that waited a day or more): ${Object.entries(waits).map(([k, v]) => `${k} ${v.toFixed(1)} d`).join(" · ") || "none"}`);
  const r = calculateEconomyRates(g);
  console.log(endDay >= 0 ? `   THE STORY ENDS on day ${endDay.toFixed(1)}` : `   not finished by day ${opts.days}: at chapter ${g.storyChapterIndex + 1} scene ${g.storyBeatIndex + 1} (${MAIN_STORY_CHAPTERS[g.storyChapterIndex]?.beats[g.storyBeatIndex]?.id})`);
  console.log(`   end state: realm ${g.realmIndex} L${layerOf(g.realmIndex, g.qi)} · Qi ${num(g.qi)}/${num(REALMS[g.realmIndex].maxQi)} at ${num(r.qiPerSec)}/s · acupoints ${g.cultivation.acupoints.length} · stones ${num(g.stones)} · Med Lv.${levelForXp(g.skillXp.meditation)}`);
  return g;
}

if (on("whatif")) {
  console.log("\n=== WHAT-IFS (3 sessions a day, eager breakthroughs, no seclusion) ===");
  joint("A · fresh layers capped at the last realm's first layer (moreCap layer = TOP_REALM*9+1)", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 120, layerCap: 13 * 9 + 1 });
  joint("B · realmQi[10] 2.4T, [11] 6T", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 120, realmQi: { 10: 2.4e12, 11: 6e12 } });
  joint("C · A and B together", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 120, layerCap: 13 * 9 + 1, realmQi: { 10: 2.4e12, 11: 6e12 } });
  joint("D · realmQi[13] 140T → 45T", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 120, realmQi: { 13: 45e12 } });
  joint("E · B and D together", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 120, realmQi: { 10: 2.4e12, 11: 6e12, 13: 45e12 } });
}
if (on("whatif2")) {
  console.log("\n=== WHAT-IFS 2 (3 sessions a day, eager, no seclusion) ===");
  joint("F · Taiyi term at a quarter (0.004 → 0.001), fresh layers as today", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 150, affScale: 0.25 });
  joint("G · Taiyi term at a quarter, fresh layers capped at the last realm's first", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 150, affScale: 0.25, layerCap: 118 });
  joint("H · Taiyi term at a half, fresh layers capped", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 150, affScale: 0.5, layerCap: 118 });
}
if (on("joint")) {
  console.log("\n=== THE MAIN STORY UNDER A SESSION SCHEDULE ===");
  joint("3 sessions a day (0h, 9h, 15h), eager breakthroughs, no seclusion", { sessionHours: [0, 9, 15], seclude: false, eager: true, days: 120, verbose: true });
  joint("3 sessions a day, eager, nightly 8 h seclusion", { sessionHours: [0, 9, 15], seclude: true, eager: true, days: 120 });
  joint("2 sessions a day (0h, 12h), eager, no seclusion", { sessionHours: [0, 12], seclude: false, eager: true, days: 120 });
  joint("3 sessions a day, breakthroughs held until a scene asks, no seclusion", { sessionHours: [0, 9, 15], seclude: false, eager: false, days: 120 });
}

// --- Where the Qi rate comes from: the Taiyi method's Affection term against the other methods -------------------
if (on("qi")) {
  const g = SAVE;
  const aff = g.companions.reduce((a, c) => a + c.affection, 0);
  const pav = g.buildings.jade_pavilion ?? 0;
  console.log("\n=== QI RATE ===");
  console.log(`total Affection (every companion, joined or not) ${aff} → Taiyi term +${(aff * 0.004).toFixed(2)}; Inner Pavilion Lv.${pav} +${(pav * 0.08).toFixed(2)}; harmony × ${(1 + pav * 0.08 + aff * 0.004).toFixed(2)} (all 41 at 100: × ${(1 + pav * 0.08 + 41 * 100 * 0.004).toFixed(2)})`);
  for (const id of ["taiyi_harmony", "ashfall_cinder_canon", "willow_current_art", "basic_breath"]) {
    const r = calculateEconomyRates({ ...g, activeTechniqueId: id });
    console.log(`  cultivating ${id.padEnd(22)} ${num(r.qiPerSec)}/s (mastery ${getTechniqueMasteryLevel(g.techniqueMastery?.[id] ?? 0)})`);
  }
  const cap = (n: number) => calculateEconomyRates({ ...g, companions: g.companions.map((c) => ({ ...c, affection: Math.min(c.affection, n) })) }).qiPerSec;
  console.log(`  Taiyi with every Affection held at 25: ${num(cap(25))}/s · at 50: ${num(cap(50))}/s · at 0: ${num(cap(0))}/s`);
  console.log(`  design hours per realm 8–13 (scripts/cultivationSim.ts TARGET_HOURS): 160/250/375/540/740/2000; this save at today's rate: ${[8, 9, 10, 11, 12, 13].map((r) => fmtH(REALMS[r].maxQi / (calculateEconomyRates(g).qiPerSec * (REALMS[r].passiveQi / REALMS[g.realmIndex].passiveQi)) / H)).join(" / ")}`);
}

// --- Small sums for the write-up ------------------------------------------------------------------------------------
import { getInsightRefineCost } from "../src/data/skillsAndQuests";
import { courtStones, COURT_COST_HOURS, COURT_COST_FLOOR } from "../src/game/realmOath";
if (on("misc")) {
  const g = SAVE;
  let ins = 0;
  MAIN_STORY_CHAPTERS.forEach((ch, ci) => ch.beats.forEach((b, bi) => { if (ci > g.storyChapterIndex || (ci === g.storyChapterIndex && bi >= g.storyBeatIndex)) ins += b.rewardInsight ?? 0; }));
  console.log(`\n=== MISC ===\nDao Insight the remaining story scenes pay: ${ins}`);
  let c = 0;
  let n = g.boughtInsight ?? 0;
  const rows: string[] = [];
  for (let i = 0; i < 16; i++) { c += getInsightRefineCost(n); n += 1; rows.push(`${i + 1}: ${num(c)}`); }
  console.log(`stones to refine the next n Insight (bought ${g.boughtInsight}): ${rows.join(" · ")}`);
  const hr = calculateEconomyRates(g).stonesPerSec * 3600;
  console.log(`stone income ${num(hr)}/h → a sovereign's court today: oaths ${COURT_COST_HOURS.oath.map((h, i) => num(courtStones(g, 100 * (i + 1), COURT_COST_FLOOR.oath, h))).join(" / ")} · pact ${num(courtStones(g, 3000, COURT_COST_FLOOR.pact, COURT_COST_HOURS.pact))} · wedding ${num(courtStones(g, 8000, COURT_COST_FLOOR.wedding, COURT_COST_HOURS.wedding))}`);
  for (const id of ["yunxi", "chilian"]) {
    const co = g.companions.find((x) => x.id === id)!;
    console.log(`  ${id}: affection ${co.affection} trust ${co.trust} awe ${(co as { awe?: number }).awe}`);
  }
  console.log(`trust of those here: ${g.companions.filter((x) => x.recruited).map((x) => `${x.id} ${x.trust}`).join(" · ")}`);
}
