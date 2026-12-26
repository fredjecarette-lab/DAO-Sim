// Petitions (RuneScape's skill-gated quests, owner Dec 2026): people of each region ask the Sovereign for what only a
// skilled hand can make or fetch (data/petitions.ts). Two per region; the first shows once that hunting ground is open,
// the second once the first is granted. Granting one needs its skill levels and its goods, which it takes; it gives
// Insight Lanterns and stones.
import type { GameState } from "../types/game";
import type { PetitionDef } from "../types/petitions";
import { PETITIONS } from "../data/petitions";
import { ownedCount, removeItems, skillLevel } from "./skillsEngine";
import { zoneUnlocked } from "./martialEngine";
import { grantLanterns } from "./lanterns";
import { orderBoost } from "./throneBonus";
import { featureOpen } from "./storyUnlocks";

export const petitionDone = (state: GameState, id: string) => (state.petitionsDone ?? []).includes(id);

/** Petitions you can see now: the open regions', the second of a region after its first. In a story-led game, none
 *  before the tale opens the hunting grounds (audit, Dec 2026: a Bamboo Hollows letter asking for Cooking 3 at minute 12). */
export function openPetitions(state: GameState): PetitionDef[] {
  if (!featureOpen(state, "hunt")) return [];
  return PETITIONS.filter((p) => {
    if (petitionDone(state, p.id) || !zoneUnlocked(state, p.region)) return false;
    const first = PETITIONS.find((q) => q.region === p.region);
    return !first || first.id === p.id || petitionDone(state, first.id);
  });
}

export const needMet = (state: GameState, n: PetitionDef["needs"][number]) => skillLevel(state, n.skill) >= n.level;
export const deliverHave = (state: GameState, d: PetitionDef["deliver"][number]) => ownedCount(state, d.kind, d.key);

/** Can it be granted now? */
export const petitionReady = (state: GameState, p: PetitionDef) =>
  p.needs.every((n) => needMet(state, n)) && p.deliver.every((d) => deliverHave(state, d) >= d.qty);

/** Grant a petition: its goods go, the lanterns and stones come. */
export function grantPetition(state: GameState, id: string): GameState | null {
  const p = PETITIONS.find((x) => x.id === id);
  if (!p || petitionDone(state, id) || !openPetitions(state).some((x) => x.id === id) || !petitionReady(state, p)) return null;
  let next = state;
  for (const d of p.deliver) next = removeItems(next, d.kind, d.key, d.qty);
  next = {
    ...next,
    // A region in good Order (the Throne's rulings) rewards +10%.
    stones: next.stones + Math.round((p.reward.stones ?? 0) * (1 + orderBoost(state, p.region))),
    petitionsDone: [...(next.petitionsDone ?? []), id],
    log: [`Day ${state.day}: Granted the petition of ${p.from}: ${p.title}.`, ...next.log].slice(0, 30),
  };
  return grantLanterns(next, { insight: p.reward.lanterns, great: p.reward.greatLanterns });
}

/** How many open petitions you could grant right now (a badge on the Journal). */
export const petitionsReady = (state: GameState) => openPetitions(state).filter((p) => petitionReady(state, p)).length;
