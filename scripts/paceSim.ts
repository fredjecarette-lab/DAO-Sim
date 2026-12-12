// Weeks of play against the story: how fast the skills climb while the story and the companions arrive.
//   npx tsx scripts/paceSim.ts [days]
// Uses the game's real engine (stepLifeSkills for Meditation and gathering, fightPreview + grantCombatXp for the
// hunt). The player checks in at least twice a day, so with the 12-hour offline cap every idle stream runs around
// the clock. Cultivation follows the active player of scripts/cultivationSim.ts (2 h live a day, 8 h seclusion);
// companions arrive with the chapters of the story that name them. Prints, by day: companions met, the chapter the
// realm allows, Meditation, one gathering skill worked full time, the fighting arts hunted full time, and what the
// story itself asks for at that chapter (life_total, combat_level objectives in data/mainStory.ts).

import { GATHERING_NODES } from "../src/data/craftingData";
import { REALMS } from "../src/data/gameData";
import { XP_TABLE, levelForXp } from "../src/data/skills/xp";
import { MEDITATION_SPOTS } from "../src/data/skills/inner";
import { TOOLS } from "../src/data/skills/tools";
import { defaultState } from "../src/data/gameData";
import { introOf, storyBringsIn } from "../src/data/storyIntro";
import { MAIN_STORY_CHAPTERS } from "../src/data/mainStory";
import { STORY_REST_MS } from "../src/data/storyQuests";
import { ZONES } from "../src/data/martial/zones";
import { gatherNodeId } from "../src/data/skills/state";
import { startGathering, stepLifeSkills } from "../src/game/skillsEngine";
import { combatLevel, fightPreview, grantCombatXp, huntProfile, monsterStats, zoneCreatures } from "../src/game/martialEngine";
import type { GameState, GatheringSkillId } from "../src/types/game";
import { hunter, profile } from "./simProfiles";
import { writeFileSync } from "fs";

const DAYS = Number(process.argv[2] ?? 70);
/** First time (seconds) each level was reached, per run: written out with --dump <file> to fit SKILL_TUNING.xpPace. */
const REACH: Record<string, number[]> = {};
const reach = (key: string, lvl: number, t: number) => {
  const r = (REACH[key] ??= []);
  for (let L = 1; L <= lvl; L++) if (r[L] === undefined) r[L] = t;
};
const H = 3600;
const D = 86400;

// --- The story clock -------------------------------------------------------------------------------------------
// Realm reached (seconds from the start), the active player of scripts/cultivationSim.ts.
const REALM_AT = [0, 60, 9 * 60, 30.5 * 60, 95 * 60, 3.5 * H, 8.1 * H, 28.8 * H, 3.2 * D, 7.2 * D, 12.4 * D, 19.3 * D, 32.2 * D, 48.3 * D];
const realmAt = (t: number) => REALM_AT.reduce((r, s, i) => (t >= s ? i : r), 0);
// The chapter a realm lets you finish: each chapter ends on its realm breakthrough (mainStory realm objectives).
const chapterEndRealm = MAIN_STORY_CHAPTERS.map((ch) => {
  const last = ch.beats[ch.beats.length - 1] as { objectiveType: string; target: number };
  return last.objectiveType === "realm" ? last.target : 99;
});
// The story's rest between scenes from Chapter II (STORY_REST_MS): at best one scene an hour over sixteen waking hours.
const scenesBy = (t: number) => {
  const ch1 = MAIN_STORY_CHAPTERS[0].beats.length;
  const awake = Math.floor(t / D) * 16 * H + Math.min(t % D, 16 * H);
  return ch1 + Math.floor(awake / (STORY_REST_MS / 1000));
};
const chapterAt = (t: number) => {
  const r = realmAt(t);
  const byRealm = chapterEndRealm.filter((x) => x <= r).length + 1;
  let scenes = scenesBy(t);
  let byRest = 1;
  for (const ch of MAIN_STORY_CHAPTERS) {
    if (scenes < ch.beats.length) break;
    scenes -= ch.beats.length;
    byRest += 1;
  }
  return Math.min(MAIN_STORY_CHAPTERS.length, byRealm, byRest);
};
// Companions arrive with the story beat that names them (data/storyIntro.ts), so counted by the chapter reached:
// everyone a chapter brings in is taken as met once you are in it (an upper bound), Lin Yue from the start.
const ROSTER = defaultState().companions;
const metBy = (t: number) => {
  const ch = chapterAt(t);
  return ROSTER.filter((c) => !storyBringsIn(c) || (introOf(c)?.chapterIndex ?? 99) < ch).length;
};
// What the story asks for in each chapter (the highest life_total and combat_level objectives).
const storyAsks = MAIN_STORY_CHAPTERS.map((ch) => {
  let life = 0;
  let combat = 0;
  for (const b of ch.beats as { objectiveType: string; target: number; also?: { objectiveType: string; target: number }[] }[]) {
    for (const o of [b, ...(b.also ?? [])]) {
      if (o.objectiveType === "life_total") life = Math.max(life, o.target);
      if (o.objectiveType === "combat_level") combat = Math.max(combat, o.target);
    }
  }
  return { life, combat };
});

// --- Meditation, around the clock ----------------------------------------------------------------------------
function meditationRun(): number[] {
  let g = profile(0);
  g.skillXp = { ...g.skillXp, meditation: 0 };
  let now = Date.now();
  const out: number[] = [];
  const STEP = 300;
  for (let t = 0; t < DAYS * D; t += STEP) {
    if (t % H === 0) {
      const r = realmAt(t);
      const lvl = levelForXp(g.skillXp.meditation);
      // The best spot your level and realm allow (outposts and attunements taken as met: an engaged player).
      const spot = MEDITATION_SPOTS.filter((s) => s.reqLevel <= lvl && s.reqRealm <= r).slice(-1)[0];
      g = { ...g, realmIndex: r, lifeSkills: { ...g.lifeSkills, meditationSpot: spot.id } };
    }
    now += STEP * 1000;
    g = stepLifeSkills({ ...g, lastTickAt: now }, STEP * 1000, now);
    reach("meditation", levelForXp(g.skillXp.meditation), t + STEP);
    if ((t + STEP) % D === 0) out.push(levelForXp(g.skillXp.meditation));
  }
  return out;
}

// --- One gathering skill worked full time -----------------------------------------------------------------------
function gatherRun(skill: GatheringSkillId): number[] {
  let g = profile(0);
  g.skillXp = { ...g.skillXp, [skill]: 0, meditation: 0 };
  let now = Date.now();
  const out: number[] = [];
  const STEP = 300;
  for (let t = 0; t < DAYS * D; t += STEP) {
    if (t % (2 * H) === 0) {
      const r = realmAt(t);
      const lvl = levelForXp(g.skillXp[skill] ?? 0);
      g = { ...g, realmIndex: r };
      const node = GATHERING_NODES.filter((n) => n.skill === skill && n.reqLevel <= lvl && (n.reqRealm ?? 0) <= r).slice(-1)[0];
      if (node && gatherNodeId(g.activeTask) !== node.id) g = startGathering(g, node.id) ?? g;
      const tool = TOOLS.filter((x) => x.skill === skill && x.reqSkill <= lvl).slice(-1)[0];
      if (tool)
        g = {
          ...g,
          lifeSkills: {
            ...g.lifeSkills,
            toolsOwned: Array.from(new Set([...g.lifeSkills.toolsOwned, tool.id])),
            equippedTools: { ...g.lifeSkills.equippedTools, [skill]: tool.id },
          },
        };
    }
    now += STEP * 1000;
    g = stepLifeSkills({ ...g, lastTickAt: now }, STEP * 1000, now);
    reach(skill, levelForXp(g.skillXp[skill] ?? 0), t + STEP);
    if ((t + STEP) % D === 0) out.push(levelForXp(g.skillXp[skill] ?? 0));
  }
  return out;
}

// --- The hunt worked full time (food on hand) ------------------------------------------------------------------
function huntRun(): { style: number[]; combat: number[] } {
  const style: number[] = [];
  const combat: number[] = [];
  let xp: Partial<GameState["skillXp"]> = { blade: 0, might: 0, ironbody: 0, vitality: 0 };
  let zi = 0;
  let g = hunter(0);
  const STEP = 600;
  for (let t = 0; t < DAYS * D; t += STEP) {
    const r = realmAt(t);
    const lvl = combatLevel({ ...g, skillXp: { ...g.skillXp, ...xp } as GameState["skillXp"] });
    // You hunt the ground of your level (its gear line on), as far as your realm opens.
    const want = Math.min(ZONES.length - 1, Math.max(0, Math.floor((lvl - 1) / 7)));
    const open = ZONES.filter((z) => z.realmIndex <= r).length - 1;
    const z = Math.max(0, Math.min(want, open));
    if (z !== zi || t === 0) {
      zi = z;
      g = hunter(zi);
    }
    g = { ...g, realmIndex: Math.max(r, ZONES[zi].realmIndex), skillXp: { ...g.skillXp, ...xp } as GameState["skillXp"] };
    const p = huntProfile(g);
    // The best XP an hour among creatures that won't overwhelm you.
    let best = 0;
    for (let k = Math.max(0, zi - 1); k <= zi; k++)
      for (const m of zoneCreatures(ZONES[k]).slice(0, 9)) {
        const f = fightPreview(p, { ...m, weak: undefined, resist: undefined }, monsterStats(k, m.rank), 0);
        if (f.risk !== "deadly") best = Math.max(best, f.xpPerHour);
      }
    g = grantCombatXp(g, Math.round((best * STEP) / H));
    xp = { blade: g.skillXp.blade, might: g.skillXp.might, ironbody: g.skillXp.ironbody, vitality: g.skillXp.vitality };
    reach("blade", levelForXp(g.skillXp.blade), t + STEP);
    if ((t + STEP) % D === 0) {
      style.push(levelForXp(g.skillXp.blade));
      combat.push(combatLevel(g));
    }
  }
  return { style, combat };
}

const med = meditationRun();
const mining = gatherRun("mining");
const hunt = huntRun();

console.log(`XP to Lv.50 ${XP_TABLE[50].toLocaleString()} · Lv.70 ${XP_TABLE[70].toLocaleString()} · Lv.99 ${XP_TABLE[99].toLocaleString()}`);
console.log("day  met realm              ch | Medit. Mining Blade Combat | story asks (life total / combat)");
for (const d of [1, 2, 3, 5, 7, 10, 14, 21, 28, 35, 42, 49, 56, 63, 70].filter((x) => x <= DAYS)) {
  const t = d * D;
  const ch = chapterAt(t);
  const ask = storyAsks[ch - 1];
  console.log(
    `${String(d).padStart(3)} ${String(metBy(t)).padStart(4)}  ${REALMS[realmAt(t)].name.slice(0, 18).padEnd(18)} ${String(ch).padStart(2)} | ${String(med[d - 1]).padStart(6)} ${String(mining[d - 1]).padStart(6)} ${String(hunt.style[d - 1]).padStart(5)} ${String(hunt.combat[d - 1]).padStart(6)} | ${ask.life || "-"} / ${ask.combat || "-"}`
  );
}

const dumpAt = process.argv.indexOf("--dump");
if (dumpAt > 0) writeFileSync(process.argv[dumpAt + 1], JSON.stringify(REACH));
