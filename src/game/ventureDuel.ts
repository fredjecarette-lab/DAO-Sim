// Court patronage: a venture's trouble settled with steel (game/patronage.ts, the “duel” answer). It is a real duel,
// fought by itself like the others (World › CombatPanel), against the trouble-maker's champion about your own
// Combat Level (PATRONAGE_RULES.duelLevelAbove): hard, but winnable with good gear. Win, and the trouble is
// answered (+4% hunting attack, like before) and the champion's gear is yours: one piece of the hunting-ground line
// for its level, rolled on the elite table (never Common). Lose, and nothing is lost: the trouble waits to be answered again.
// The fight is `venture_<companion id>` in mode "grove" so the duel engine runs it, but it never takes a grove's or
// a guardian's victory path (groveSpoils.ts skips it; useWorldActions sends its win here).

import type { CombatState, ForgeRecipeDef, GameState, GearRarity } from "../types/game";
import { createGearInstance, rollDropRarity } from "../data/craftingData";
import { GEAR_LINE_RECIPES } from "../data/martial/gearLines";
import { PATRONAGE_RULES, answerTrouble, troubleOpen, ventureStory } from "./patronage";
import { VENTURE_DUEL_PREFIX, awardDuelXp, combatLevel, findDuelTarget, isVentureDuel } from "./martialEngine";
import { seeded } from "./groveSpoils";

export const ventureDuelId = (companionId: string) => `${VENTURE_DUEL_PREFIX}${companionId}`;
export const ventureDuelCompanion = (targetId: string) => targetId.slice(VENTURE_DUEL_PREFIX.length);

/** The champion's level: about yours. */
export function ventureDuelLevel(state: GameState): number {
  return combatLevel(state) + PATRONAGE_RULES.duelLevelAbove;
}

/** Can her trouble be settled with steel now? (It has come, offers the duel, is unanswered, and no fight is on.) */
export function canDuelTrouble(state: GameState, companionId: string): boolean {
  return (
    troubleOpen(state, companionId) &&
    Boolean(ventureStory(companionId)?.trouble.options.some((o) => o.kind === "duel")) &&
    !state.activeCombat
  );
}

/** What the champion leaves, rolled from a seed so the victory card shows exactly what you will get. */
export function ventureDuelSpoils(state: GameState, combat: Pick<CombatState, "targetId" | "foeLevel">): { recipe: ForgeRecipeDef; rarity: GearRarity } | null {
  if (!isVentureDuel(combat.targetId)) return null;
  const def = findDuelTarget(combat.targetId, combat.foeLevel);
  if (!def) return null;
  const id = ventureDuelCompanion(combat.targetId);
  let h = 2166136261;
  for (const ch of `${combat.targetId}|${combat.foeLevel ?? 1}|${state.ventures?.[id]?.trouble?.dueAt ?? 0}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = seeded(h >>> 0);
  const line = GEAR_LINE_RECIPES.filter((r) => r.line === def.gearDropTier);
  const recipe = line[Math.floor(rnd() * line.length)];
  // A champion's own gear: the elite table, but never plain Common.
  const rarity = rollDropRarity("elite", rnd);
  return recipe ? { recipe, rarity: rarity === "Common" ? "Spirit" : rarity } : null;
}

/** The fight against her trouble-maker's champion, ready to start (null if it can't be fought now). */
export function ventureDuelCombat(state: GameState, companionId: string, maxHp: number, partyIds: string[], speed: 1 | 2, now = Date.now()): CombatState | null {
  if (!canDuelTrouble(state, companionId)) return null;
  const level = ventureDuelLevel(state);
  const def = findDuelTarget(ventureDuelId(companionId), level);
  if (!def) return null;
  return {
    targetId: def.id,
    mode: "grove",
    foeLevel: level,
    playerHp: maxHp,
    playerMaxHp: maxHp,
    enemyHp: def.enemyMaxHp,
    enemyMaxHp: def.enemyMaxHp,
    turn: 1,
    roundStamp: now,
    partyIds,
    comboReady: true,
    autoBattle: true,
    speed,
    autoUseScrolls: true,
    activeActorId: "protagonist",
    heroSpirit: 25,
    palmCd: 0,
    guardCd: 0,
    dodgeCd: 0,
    counterReady: false,
    enemyTelegraph: false,
    lastPlayerDodged: false,
    lastActionKind: "strike",
    lastSkillText: `${state.protagonist.name} steps out to face ${def.enemyName}!`,
    enemyWeakenPct: 0,
    battleLog: [`${def.enemyName} answers your challenge for ${def.name}. The duel fights itself.`],
    outcome: "ongoing",
    postResolved: false,
  };
}

/** The champion has fallen: the trouble is answered with steel, the gear goes into the bag, the fight taught you. */
export function winVentureDuel(state: GameState, now = Date.now()): GameState {
  const combat = state.activeCombat;
  if (!combat || combat.outcome !== "victory" || !isVentureDuel(combat.targetId)) return state;
  const id = ventureDuelCompanion(combat.targetId);
  const spoils = ventureDuelSpoils(state, combat);
  let next: GameState = answerTrouble({ ...state, activeCombat: null }, id, "duel", 0, now, true);
  if (spoils) {
    const g = createGearInstance(spoils.recipe, spoils.rarity);
    next = { ...next, inventoryGear: [g, ...next.inventoryGear] };
  }
  return awardDuelXp(next, combat.foeLevel ?? 1, 1, now);
}
