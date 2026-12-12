// The Son of Destiny speaks in his realm's duel (data/invaderLines.ts): a taunt as it opens, his luck flaring once
// at half health (a heal of HEAVENS_FAVOUR_HEAL of his health, unless your worn gear is up to his tier), and a last
// word as he falls. Each sets `combat.speech` for the band over the stage and adds a line to the battle log.
import type { CombatState, GameState, RealmTarget } from "../types/game";
import { FAVOUR_SHRUGGED, INVADER_LINES } from "../data/invaderLines";
import { HERO_POSITIONS } from "../data/martial/slots";
import { tierForLevel } from "./combatMath";
import { canWear } from "./martialEngine";
import { personalize } from "./playerName";

/** Share of his health Heaven's favour gives back. */
export const HEAVENS_FAVOUR_HEAL = 0.12;

/** The line he says, with the player's name filled in. */
export function invaderLine(realmId: string, kind: "taunt" | "surge" | "fall"): string | null {
  const l = INVADER_LINES[realmId];
  return l ? personalize(l[kind]) : null;
}

/** "Lin Feng: “…”" for the battle log. */
const logLine = (target: RealmTarget, text: string) => `${target.enemyName}: “${text}”`;

/** The average tier of what you wear, over the pieces you wear and can wear (an empty place doesn't pull it down);
 *  fewer than four such pieces is no kit at all (0), so one fine ring can't stand in for armour. */
export function wornGearAvgTier(state: GameState): number {
  const tiers = HERO_POSITIONS.flatMap((pos) => {
    const uid = state.protagonistGear?.[pos];
    const g = uid ? state.inventoryGear.find((x) => x.uid === uid) : undefined;
    return g && canWear(state, g) ? [g.tier ?? 0] : [];
  });
  return tiers.length < 4 ? 0 : tiers.reduce((a, b) => a + b, 0) / tiers.length;
}

/** A realm duel's opening: his taunt over the stage and in the log. */
export function withInvaderTaunt(combat: CombatState, target: RealmTarget, now = Date.now()): CombatState {
  const text = invaderLine(target.id, "taunt");
  if (!text) return combat;
  return { ...combat, speech: { kind: "taunt", stamp: now }, battleLog: [logLine(target, text), ...combat.battleLog].slice(0, 14) };
}

/**
 * Heaven's favour: the first round that takes him to half health or below (and does not fell him), his luck flares
 * once. Null when it does not happen this round.
 */
export function heavensFavour(
  state: GameState,
  combat: CombatState,
  target: RealmTarget,
  nextEnemyHp: number,
  now = Date.now()
): { enemyHp: number; heal: number; shrugged: boolean; speech: NonNullable<CombatState["speech"]>; log: string[] } | null {
  if (combat.favourSpent || nextEnemyHp <= 0 || nextEnemyHp > combat.enemyMaxHp * 0.5) return null;
  const text = invaderLine(target.id, "surge");
  if (!text) return null;
  const shrugged = wornGearAvgTier(state) >= tierForLevel(target.recommendedPower);
  const heal = shrugged ? 0 : Math.round(combat.enemyMaxHp * HEAVENS_FAVOUR_HEAL);
  return {
    enemyHp: Math.min(combat.enemyMaxHp, nextEnemyHp + heal),
    heal,
    shrugged,
    speech: { kind: "surge", stamp: now, shrugged, heal },
    log: [shrugged ? `${FAVOUR_SHRUGGED}.` : `Heaven’s favour mends ${target.enemyName} (+${heal} HP).`, logLine(target, text)],
  };
}

/** His last word, as he falls. */
export function invaderFall(target: RealmTarget, now = Date.now()): { speech: NonNullable<CombatState["speech"]>; log: string[] } | null {
  const text = invaderLine(target.id, "fall");
  return text ? { speech: { kind: "fall", stamp: now }, log: [logLine(target, text)] } : null;
}
