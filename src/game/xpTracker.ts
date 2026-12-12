// The XP tracker (RuneScape's XP counter, owner Dec 2026): how fast the work you are doing now teaches a skill, and
// when it reaches its next level. Worked out from the activity itself (not measured), so it reads true at once and
// after time away.

import type { GameState, IdleSkillId } from "../types/game";
import { GATHERING_NODES } from "../data/craftingData";
import { gatherNodeId } from "../data/skills/state";
import { getMeditationSpot } from "../data/skills/inner";
import { XP_TABLE, earlyXpMult, outgrownXpMult } from "../data/skills/xp";
import { SKILL_TUNING } from "../data/skills/tuning";
import type { JobStation } from "../data/timedActions";
import { STANCE_SHARES, VITALITY_SHARE } from "./combatMath";
import { STATION_SKILL, craftFailChance, gatherActionMs, planCraft, skillLevel, skillXpMult } from "./skillsEngine";
import { fightPreview, findMonster, getMartial, huntFoeStats, huntProfile } from "./martialEngine";

export interface XpRate {
  /** XP an hour at the current pace. */
  perHour: number;
  /** The level it is working towards, and how long until it gets there (null at the cap). */
  nextLevel: number;
  msToNext: number | null;
}

const COMBAT_SKILLS = new Set(["blade", "flyingsword", "spellcraft", "might", "ironbody", "vitality"]);

/** XP an hour for `skill` from what you are doing right now, or 0 if nothing is teaching it. */
export function xpPerHour(state: GameState, skill: IdleSkillId, now = Date.now()): number {
  const task = state.activeTask;
  // Hunting: the fight's XP, shared out by your stance (martialEngine.grantCombatXp).
  if (COMBAT_SKILLS.has(skill)) {
    if (task?.kind !== "hunt") return 0;
    const found = findMonster(task.monsterId);
    if (!found) return 0;
    const m = getMartial(state);
    const fp = fightPreview(huntProfile(state), found.monster, huntFoeStats(found), m.kills[found.monster.id] ?? 0);
    const sh = STANCE_SHARES[m.stance ?? "balanced"];
    const share =
      skill === "vitality" ? VITALITY_SHARE : skill === "might" ? sh.might : skill === "ironbody" ? sh.ironbody : skill === m.style ? sh.style : 0;
    return fp.xpPerHour * share * earlyXpMult(skill, skillLevel(state, skill));
  }
  if (skill === "meditation") {
    const spot = getMeditationSpot(state.lifeSkills.meditationSpot);
    return spot.xpPerSec * 3600 * skillXpMult(state, "meditation");
  }
  // Gathering in person (overseers gather materials, not XP).
  const node = task ? GATHERING_NODES.find((n) => n.id === gatherNodeId(task)) : undefined;
  if (node && node.skill === skill) {
    const perAction = node.xp * skillXpMult(state, skill) * outgrownXpMult(skillLevel(state, skill), node.reqLevel);
    return (perAction * 3_600_000) / gatherActionMs(state, node);
  }
  // A craft running at this skill's station.
  const station = (Object.keys(STATION_SKILL) as JobStation[]).find((s) => STATION_SKILL[s] === skill);
  const job = station ? (state.jobs ?? []).find((j) => j.station === station && j.startedAt <= now && j.endsAt > now) : undefined;
  if (station && job) {
    const plan = planCraft(state, station, job.targetId);
    if (!plan) return 0;
    const unitMs = job.durationMs / Math.max(1, job.count ?? 1);
    // A failed unit teaches nothing (data/skills/failure.ts).
    const kept = 1 - craftFailChance(state, station, job.targetId, Boolean(job.focused));
    return (plan.xp * kept * skillXpMult(state, skill) * 3_600_000) / Math.max(1, unitMs);
  }
  return 0;
}

/** The pace and the time to the next level for `skill`, or null when nothing is teaching it. */
export function xpRate(state: GameState, skill: IdleSkillId, now = Date.now()): XpRate | null {
  const perHour = xpPerHour(state, skill, now);
  if (!(perHour > 0)) return null;
  const lvl = skillLevel(state, skill);
  if (lvl >= SKILL_TUNING.maxLevel) return { perHour, nextLevel: lvl, msToNext: null };
  const left = Math.max(0, (XP_TABLE[lvl + 1] ?? 0) - (state.skillXp[skill] ?? 0));
  return { perHour, nextLevel: lvl + 1, msToNext: (left / perHour) * 3_600_000 };
}

/** “2h 14m”, “38m”, “under a minute”. */
export function formatEta(ms: number): string {
  const min = Math.round(ms / 60_000);
  if (min < 1) return "under a minute";
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  if (h < 48) return `${h}h ${min % 60}m`;
  return `${Math.round(h / 24)} days`;
}
