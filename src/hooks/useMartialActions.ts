// Martial Path actions: hunting in the activity slot, fighting style (with its own gear
// loadout), food settings and guardian duels.

import type { Dispatch, SetStateAction } from "react";
import type { EquipPos, GameState } from "../types/game";
import type { CombatStyle, CombatStance } from "../types/martial";
import { buyGroundWrit, getMartial, isGuardianUnlocked, setCombatStance, setCombatStyle, setEatAt, setMoveOnMastered, setHuntCompanion, startGroveHunt, startHunt, stopHunt, zoneIndexOf } from "../game/martialEngine";
import { setProvisionDish } from "../game/skillsEngine";
import { claimGazetteer } from "../game/gazetteers";
import { sound } from "../utils/sound";

export interface MartialActions {
  startHunt: (zoneId: string, monsterId: string) => void;
  /** Hunt a Secret Grove's beast idly (it runs offline like any hunt). */
  startGroveHunt: (groveId: string) => void;
  stopHunt: () => void;
  setStyle: (style: CombatStyle) => void;
  /** Where your fighting XP goes (Balanced, Precise, Fierce, Guarded). */
  setStance: (stance: CombatStance) => void;
  setEatAt: (eatAt: number) => void;
  toggleAutoEat: () => void;
  /** Move on when mastered (martialEngine.climbAfterMastery). */
  toggleMoveOnMastered: () => void;
  setProvision: (dishId: string | null) => void;
  challengeGuardian: (zoneId: string) => void;
  /** The one companion hunting beside you (null: hunt alone). */
  setCompanion: (companionId: string | null) => void;
  /** Open a hunting ground before your realm reaches it, for stones. */
  buyWrit: (zoneIndex: number) => void;
  /** Seal the finished chapter of a region's gazetteer (game/gazetteers.ts). */
  claimGazetteer: (zoneIndex: number) => void;
}

/** Gear worn by companions can't be part of your loadout. */
function companionWorn(state: GameState): Set<string> {
  const out = new Set<string>();
  Object.values(state.companionGear ?? {}).forEach((slots) => Object.values(slots ?? {}).forEach((uid) => uid && out.add(uid)));
  return out;
}

export function useMartialActions(
  setGame: Dispatch<SetStateAction<GameState>>,
  startDuel: (duelId: string) => void
): MartialActions {
  return {
    claimGazetteer: (zi) =>
      setGame((prev) => {
        const next = claimGazetteer(prev, zi);
        if (!next) return prev;
        sound.breakthrough();
        return next;
      }),
    buyWrit: (zi) =>
      setGame((prev) => {
        const next = buyGroundWrit(prev, zi);
        if (!next) return prev;
        sound.breakthrough();
        return next;
      }),
    startHunt: (zoneId, monsterId) => {
      sound.meditate();
      setGame((prev) => startHunt(prev, zoneId, monsterId) ?? prev);
    },
    startGroveHunt: (groveId) => {
      sound.meditate();
      setGame((prev) => (prev.activeCombat ? prev : startGroveHunt(prev, groveId) ?? prev));
    },
    stopHunt: () => setGame((prev) => stopHunt(prev)),
    setStyle: (style) =>
      setGame((prev) => {
        const m = getMartial(prev);
        if (m.style === style) return prev;
        // Save the current loadout under the old style, then put on the new style's loadout.
        const saved = { ...m.loadouts, [m.style]: { ...(prev.protagonistGear as Record<string, string>) } };
        const target = saved[style];
        let gear = prev.protagonistGear;
        if (target) {
          const owned = new Set(prev.inventoryGear.map((g) => g.uid));
          const taken = companionWorn(prev);
          gear = Object.fromEntries(
            Object.entries(target).filter(([, uid]) => owned.has(uid) && !taken.has(uid))
          ) as Partial<Record<EquipPos, string>>;
        }
        const next = setCombatStyle({ ...prev, protagonistGear: gear }, style);
        return { ...next, martial: { ...getMartial(next), loadouts: saved } };
      }),
    setStance: (stance) => setGame((prev) => setCombatStance(prev, stance)),
    setEatAt: (eatAt) => setGame((prev) => setEatAt(prev, eatAt)),
    toggleAutoEat: () => setGame((prev) => setEatAt(prev, getMartial(prev).eatAt, !getMartial(prev).autoEat)),
    toggleMoveOnMastered: () => setGame((prev) => setMoveOnMastered(prev, getMartial(prev).moveOnMastered === false)),
    setProvision: (dishId) => setGame((prev) => setProvisionDish(prev, dishId)),
    setCompanion: (companionId) => setGame((prev) => setHuntCompanion(prev, companionId)),
    challengeGuardian: (zoneId) => {
      let ok = false;
      setGame((prev) => {
        ok = isGuardianUnlocked(prev, zoneIndexOf(zoneId));
        // A duel takes you out of the hunt.
        return ok ? stopHunt(prev) : prev;
      });
      // startDuel validates again (seclusion, another battle running).
      window.setTimeout(() => ok && startDuel(`zoneboss_${zoneId}`), 0);
    },
  };
}
