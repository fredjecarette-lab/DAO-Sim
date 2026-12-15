// What the hunting scene shows of an idle hunt, from the game's own clock (martialEngine.stepHunt): where the fight
// is, the walk to the next creature, your health as the fight wears it down. One place, used by the Hunt panel
// (components/world/HuntingGrounds.tsx) and by the combat scene check (scripts/combat-scene-check.ts), so the check
// drives the scene exactly as the game does.
import type { GameState } from "../types/game";
import { findMonster, fightPreview, getMartial, huntFoeStats, respawnFor, type HuntProfile } from "./martialEngine";

export function activeHuntView(game: GameState, prof: HuntProfile) {
  const hunt = game.activeTask?.kind === "hunt" ? game.activeTask : null;
  if (!hunt) return null;
  const target = findMonster(hunt.monsterId);
  if (!target) return null;
  const m = getMartial(game);
  const ms = huntFoeStats(target);
  const kills = m.kills[target.monster.id] ?? 0;
  const fp = fightPreview(prof, target.monster, ms, kills);
  const respawn = respawnFor(target.monster);
  const cycle = fp.fightMs + respawn;
  // The engine settles a fight the moment it ends (damage, the kill, spoils, the breather), then the walk to
  // the next creature runs as negative progress. Show the damage as it lands through the fight instead.
  const walking = hunt.progressMs < 0;
  const cyclePos = walking ? fp.fightMs + respawn + hunt.progressMs : hunt.progressMs;
  const storedHp = Math.min(m.hp || prof.maxHp, prof.maxHp);
  const fightShare = walking ? 0 : Math.min(1, hunt.progressMs / fp.fightMs);
  // A fight only begins on health it can survive (stepHunt readies each one), so this stays above 0.
  const shownHp = Math.max(0, Math.min(prof.maxHp, storedHp - fp.dmgPerFight * fightShare));
  const foeSlowMs = ms.attackMs * (1 + prof.foeSlow);
  return {
    hunt,
    target,
    ms,
    fp,
    kills,
    respawn,
    cycle,
    walking,
    cyclePos,
    fightDone: walking ? 1 : Math.min(1, hunt.progressMs / fp.fightMs),
    shownHp,
    hpShare: Math.max(0, Math.min(1, shownHp / prof.maxHp)),
    foeMs: foeSlowMs,
    foeHit: fp.dmgPerFight / Math.max(1, Math.floor(fp.fightMs / foeSlowMs)),
  };
}
