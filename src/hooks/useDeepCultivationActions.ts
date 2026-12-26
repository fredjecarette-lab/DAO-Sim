// Phase 8 player actions: seclusion, acupoints, roots, spots, stones, comprehension, dual cultivation.
// Thin wrappers around src/game/cultivationEngine.ts (each returns null when not allowed).

import type { Dispatch, SetStateAction } from "react";
import type { GameState } from "../types/game";
import type { SpiritRoot } from "../types/cultivation";
import { sound } from "../utils/sound";
import { queueRewardBurst } from "../game/engine";
import {
  absorbInfo,
  absorbStones,
  applyComprehension,
  attuneSpot,
  chooseRoots,
  dualCultivate,
  inSeclusion,
  purifyRoot,
  resolveSeclusion,
  setOpenInTurn,
  startOpenAcupoint,
  startSeclusion,
} from "../game/cultivationEngine";
import { chooseMeditationSpot } from "../game/skillsEngine";

export interface DeepCultivationActions {
  absorb: () => void;
  startSeclusion: (hours: number, guardId: string | undefined, wards: string[]) => void;
  leaveSeclusion: () => void;
  openAcupoint: (id: string) => void;
  /** "Open in turn": each ready acupoint starts as the last one finishes. */
  setOpenInTurn: (on: boolean) => void;
  chooseRoots: (roots: SpiritRoot[]) => void;
  purifyRoot: (index: number) => void;
  chooseSpot: (spotId: string) => void;
  attuneSpot: (spotId: string) => void;
  dualCultivate: (companionId: string) => void;
  /** Dual cultivation with every Dao Companion who is ready, as a tap on each row would. */
  dualCultivateAll: (companionIds: string[]) => void;
  /** Apply a finished Dao Comprehension minigame. */
  comprehend: (success: boolean, quality: number) => void;
}

export function useDeepCultivationActions(setGame: Dispatch<SetStateAction<GameState>>): DeepCultivationActions {
  const run = (fn: (g: GameState) => GameState | null, onOk?: (g: GameState) => void) =>
    setGame((prev) => {
      const next = fn(prev);
      if (!next) return prev;
      onOk?.(prev);
      return next;
    });

  return {
    absorb: () =>
      run(
        (g) => absorbStones(g),
        (g) => {
          sound.meditate();
          queueRewardBurst("qi", absorbInfo(g).kept, 0);
        }
      ),
    startSeclusion: (hours, guardId, wards) => run((g) => startSeclusion(g, hours, guardId, wards), () => sound.breakthrough()),
    leaveSeclusion: () =>
      run((g) => (inSeclusion(g) ? resolveSeclusion(g, Date.now(), true) : null), () => sound.harvest()),
    openAcupoint: (id) => run((g) => startOpenAcupoint(g, id), () => sound.meditate()),
    setOpenInTurn: (on) => run((g) => setOpenInTurn(g, on), (g) => void (on && !g.cultivation.opening && sound.meditate())),
    chooseRoots: (roots) => run((g) => chooseRoots(g, roots), () => sound.breakthrough()),
    purifyRoot: (index) => run((g) => purifyRoot(g, index), () => sound.breakthrough()),
    chooseSpot: (spotId) => run((g) => chooseMeditationSpot(g, spotId), () => sound.meditate()),
    attuneSpot: (spotId) => run((g) => attuneSpot(g, spotId), () => sound.harvest()),
    dualCultivate: (companionId) => run((g) => dualCultivate(g, companionId), () => sound.harvest()),
    dualCultivateAll: (companionIds) =>
      run((g) => {
        let next: GameState | null = null;
        for (const id of companionIds) next = dualCultivate(next ?? g, id) ?? next;
        return next;
      }, () => sound.harvest()),
    comprehend: (success, quality) =>
      setGame((prev) => {
        const res = applyComprehension(prev, success, quality);
        if (res.insight) queueRewardBurst("insight", res.insight, 0);
        return res.state;
      }),
  };
}
