// Life Skills balance simulation — uses the game's real data and engine.
//   npx tsx scripts/skillSim.ts
// Prints: XP-curve landmarks, idle vs active levelling for one gathering skill over 24h,
// the unlock timeline of an engaged new player's first 3 hours, and early breakthrough
// pacing with and without the new life-skill bonuses.

import { REALMS, calculateEconomyRates, defaultState } from "../src/data/gameData";
import { gatherNodeId } from "../src/data/skills/state";
import { GATHERING_NODES } from "../src/data/craftingData";
import { XP_TABLE, levelForXp } from "../src/data/skills/xp";
import { MILESTONE_REWARDS } from "../src/data/skills/milestones";
import { MEDITATION_SPOTS } from "../src/data/skills/inner";
import { SKILL_TUNING } from "../src/data/skills/tuning";
import { TOOLS } from "../src/data/skills/tools";
import { PILLS } from "../src/data/gameData";
import { DISHES, TEMPERING_SESSIONS } from "../src/data/skills/recipes";
import { applyLiveGather, startGathering, stepLifeSkills } from "../src/game/skillsEngine";
import type { GameState, GatheringSkillId, IdleSkillId } from "../src/types/game";

const fmt = (sec: number) =>
  sec < 3600 ? `${(sec / 60).toFixed(1)}m` : sec < 86400 * 2 ? `${(sec / 3600).toFixed(1)}h` : `${(sec / 86400).toFixed(1)}d`;

function fresh(): GameState {
  const g = defaultState();
  g.protagonist.customized = true;
  return g;
}

function bestNode(g: GameState, skill: GatheringSkillId) {
  const lvl = levelForXp(g.skillXp[skill] ?? 0);
  return GATHERING_NODES.filter((n) => n.skill === skill && n.reqLevel <= lvl && (n.reqRealm ?? 0) <= g.realmIndex).slice(-1)[0];
}

function equipBestTool(g: GameState, skill: GatheringSkillId): GameState {
  const lvl = levelForXp(g.skillXp[skill] ?? 0);
  const t = TOOLS.filter((x) => x.skill === skill && x.reqSkill <= lvl && x.tier <= 3).slice(-1)[0];
  if (!t) return g;
  return {
    ...g,
    lifeSkills: {
      ...g.lifeSkills,
      toolsOwned: Array.from(new Set([...g.lifeSkills.toolsOwned, t.id])),
      equippedTools: { ...g.lifeSkills.equippedTools, [skill]: t.id },
    },
  };
}

// Gathering tiers need the matching realm, so the player breaks through at the idle pace
// measured by realmRun below (realm r is reached after filling realms 0..r-1).
const REALM_AT: number[] = (() => {
  const out = [0];
  let sum = 0;
  realmRun(true, false).forEach((s) => {
    sum += s;
    out.push(sum);
  });
  return out;
})();
function realmAt(sec: number): number {
  let r = 0;
  REALM_AT.forEach((s, i) => {
    if (sec >= s) r = i;
  });
  return Math.min(REALMS.length - 1, r);
}

// ---------------------------------------------------------------------------------------
console.log("=== XP curve (total XP to reach level) ===");
console.log([2, 5, 10, 20, 30, 40, 50, 70, 85, 99].map((l) => `Lv${l}: ${XP_TABLE[l].toLocaleString()}`).join(" · "));

// ---------------------------------------------------------------------------------------
type Mode = "idle" | "active";
function levelRun(skill: GatheringSkillId, mode: Mode, hours: number) {
  let g = fresh();
  let now = Date.now();
  const STEP = 10; // seconds
  const reached: Record<number, number> = {};
  let t = 0;
  let checkIn = 0;
  g = startGathering(g, bestNode(g, skill).id)!;
  while (t < hours * 3600) {
    // Idle players check in every 2h (switch to the best location); active players every 10 min
    // and also own the tool of their tier (bought / forged).
    const every = mode === "idle" ? 7200 : 600;
    if (t >= checkIn) {
      checkIn += every;
      g = { ...g, realmIndex: realmAt(t) };
      const n = bestNode(g, skill);
      if (n && gatherNodeId(g.activeTask) !== n.id) g = startGathering(g, n.id) ?? g;
      if (mode === "active") g = equipBestTool(g, skill);
    }
    now += STEP * 1000;
    g = { ...g, lastTickAt: now };
    g = stepLifeSkills(g, STEP * 1000, now);
    // Active players play the live minigame about once a minute for 2 of every 6 hours, ~80% wins.
    if (mode === "active" && t % 60 === 0 && t % (6 * 3600) < 2 * 3600 && Math.random() < 0.8) {
      g = applyLiveGather(g, 0.6 + Math.random() * 0.4, now).state;
    }
    t += STEP;
    const lvl = levelForXp(g.skillXp[skill]);
    for (const L of [2, 5, 7, 10, 14, 15, 20, 21, 25, 28, 30, 40]) if (lvl >= L && reached[L] === undefined) reached[L] = t;
  }
  return { reached, final: levelForXp(g.skillXp[skill]), med: levelForXp(g.skillXp.meditation), stones: Math.round(g.stones) };
}

console.log("\n=== Mining, 24h ===");
for (const mode of ["idle", "active"] as Mode[]) {
  const r = levelRun("mining", mode, 24);
  console.log(
    `${mode.padEnd(6)} final Lv.${r.final} (Meditation Lv.${r.med}, stones ${r.stones}) · ` +
      Object.entries(r.reached)
        .map(([L, s]) => `Lv${L} @ ${fmt(s)}`)
        .join(", ")
  );
}
console.log("\n=== Other gathering skills, idle 24h ===");
for (const skill of ["logging", "foraging", "fishing", "hunting"] as GatheringSkillId[]) {
  const r = levelRun(skill, "idle", 24);
  console.log(`${skill.padEnd(9)} final Lv.${r.final} · Lv10 @ ${fmt(r.reached[10] ?? NaN)} · Lv20 @ ${fmt(r.reached[20] ?? NaN)} · Lv30 @ ${fmt(r.reached[30] ?? NaN)}`);
}

// ---------------------------------------------------------------------------------------
// Unlock timeline for an engaged new player: gathers (rotating skills every 20 min) for 3h,
// meditation runs passively. Counts every level milestone with a reward or an unlock.
function unlockLevels(skill: IdleSkillId): Set<number> {
  const s = new Set<number>(MILESTONE_REWARDS.map((m) => m.level));
  GATHERING_NODES.filter((n) => n.skill === skill).forEach((n) => s.add(n.reqLevel));
  TOOLS.filter((t) => t.skill === skill).forEach((t) => s.add(t.reqSkill));
  if (skill === "meditation") MEDITATION_SPOTS.forEach((m) => s.add(m.reqLevel));
  if (skill === "alchemy") PILLS.forEach((p) => s.add(p.reqSkillLevel));
  if (skill === "cooking") DISHES.forEach((d) => s.add(d.reqLevel));
  if (skill === "tempering") TEMPERING_SESSIONS.forEach((d) => s.add(d.reqLevel));
  s.delete(1);
  return s;
}
{
  let g = fresh();
  let now = Date.now();
  const order: GatheringSkillId[] = ["mining", "fishing", "foraging", "logging", "hunting"];
  const events: { t: number; text: string }[] = [];
  const last: Partial<Record<IdleSkillId, number>> = {};
  let t = 0;
  while (t < 3 * 3600) {
    const skill = order[Math.floor(t / 1200) % order.length];
    if (g.realmIndex !== realmAt(t)) g = { ...g, realmIndex: realmAt(t) };
    const n = bestNode(g, skill);
    if (gatherNodeId(g.activeTask) !== n.id) g = startGathering(g, n.id) ?? g;
    now += 5000;
    g = stepLifeSkills({ ...g, lastTickAt: now }, 5000, now);
    if (t % 60 === 0 && Math.random() < 0.7) g = applyLiveGather(g, 0.8, now).state;
    t += 5;
    for (const s of ["meditation", ...order] as IdleSkillId[]) {
      const lvl = levelForXp(g.skillXp[s]);
      const prev = last[s] ?? 1;
      for (let L = prev + 1; L <= lvl; L++) if (unlockLevels(s).has(L)) events.push({ t, text: `${s} Lv${L}` });
      last[s] = lvl;
    }
  }
  const gaps = events.map((e, i) => e.t - (i ? events[i - 1].t : 0));
  console.log(`\n=== Engaged new player, first 3h: ${events.length} unlocks/rewards ===`);
  console.log(`First hour: ${events.filter((e) => e.t <= 3600).length} · average gap ${fmt(3 * 3600 / Math.max(1, events.length))} · longest gap ${fmt(Math.max(...gaps))}`);
  console.log(events.slice(0, 12).map((e) => `${fmt(e.t)} ${e.text}`).join(" | "));
}

// ---------------------------------------------------------------------------------------
// Early cultivation pacing: time to fill each realm's Qi, with vs without the life skills.
// "Without" = Meditation frozen at Lv.1 and no blessings/dishes (the pre-Phase-7 game).
function realmRun(withLife: boolean, taps: boolean) {
  let g = fresh();
  let now = Date.now();
  const times: number[] = [];
  let t = 0;
  for (let r = 0; r < 5; r++) {
    g = { ...g, realmIndex: r, qi: 0 };
    let spent = 0;
    while (g.qi < REALMS[r].maxQi && spent < 48 * 3600) {
      const rates = calculateEconomyRates(g);
      g = { ...g, qi: g.qi + rates.qiPerSec * 5 + (taps ? (rates.tapQi * 5) / 4 : 0) };
      now += 5000;
      if (withLife) g = stepLifeSkills({ ...g, lastTickAt: now }, 5000, now);
      spent += 5;
    }
    times.push(spent);
    t += spent;
  }
  return times;
}
console.log("\n=== Early breakthroughs: time to fill Qi per realm (before → after Phase 7) ===");
for (const taps of [false, true]) {
  const before = realmRun(false, taps);
  const after = realmRun(true, taps);
  console.log(
    `${taps ? "active (meditate every 4s)" : "idle only"}: ` +
      before.map((b, i) => `${REALMS[i].name.replace("Qi Condensation", "QC")} ${fmt(b)}→${fmt(after[i])} (${Math.round(((after[i] - b) / b) * 100)}%)`).join(" · ")
  );
}
console.log(
  `\nMeridian Pill (needed for Golden Core): before = Alchemy Hall Lv.1 (40 stones); after = Alchemy Lv.${PILLS.find((p) => p.key === "meridianPill")?.reqSkillLevel} ≈ ${Math.ceil(
    XP_TABLE[PILLS.find((p) => p.key === "meridianPill")!.reqSkillLevel] / PILLS[0].xp
  )} Spirit Qi Pill brews.`
);
console.log(`Tuning file: src/data/skills/tuning.ts (offline cap ${SKILL_TUNING.offlineCapHours}h)`);
