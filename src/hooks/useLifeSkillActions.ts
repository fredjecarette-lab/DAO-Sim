// Phase 7: player actions for Life Skills & Inner Arts. Each handler is a thin wrapper
// around the pure functions in game/skillsEngine.ts.

import { setStandingOffer } from "../game/standingOrders";
import type { Dispatch, SetStateAction } from "react";
import type { GameState, GatheringSkillId, IdleSkillId } from "../types/game";
import type { OverseerQueueEntry } from "../types/skills";
import { lightLantern, type LanternSize } from "../game/lanterns";
import { claimGazetteer } from "../game/gazetteers";
import type { JobStation } from "../data/timedActions";
import { sound } from "../utils/sound";
import { finishJob, queueRewardBurst } from "../game/engine";
import {
  OfferKind,
  applyLiveGather,
  assignOverseer,
  cancelJob,
  chooseMeditationSpot,
  eatDish,
  equipTool,
  offerItems,
  sellItems,
  setOverseerNode,
  setOverseerQueue,
  setProvisionDish,
  startCraft,
  startGathering,
  toggleBlessing,
} from "../game/skillsEngine";
import { getTool } from "../data/skills/tools";
import { setKeepUp } from "../game/consumables";
import type { BuffSource } from "../types/skills";
import { setWorkmate } from "../game/workTogether";
import { offerSurplus } from "../game/surplus";
import { STANDING_STATIONS, setStandingCraft, startStandingCrafts, type StandingCraft, type StandingStation } from "../game/standingCraft";
import { chooseSpeciality, type SpecialityId } from "../game/speciality";

export interface LifeSkillActions {
  /** Light an Insight Lantern for a skill (game/lanterns.ts). */
  lightLantern: (size: LanternSize, skill: IdleSkillId) => void;
  /** Seal a region's finished gazetteer chapter (game/gazetteers.ts): also from the gathering pages. */
  claimGazetteer: (zoneIndex: number) => void;
  startGather: (nodeId: string) => void;
  stopGather: () => void;
  /** Live minigame finished: quality 0..1 (only called on success). */
  liveGather: (quality: number) => void;
  craft: (station: JobStation, targetId: string, count: number) => void;
  cancelJob: (jobId: string) => void;
  /** What a station makes by itself while its hands are free, or nothing (null) (game/standingCraft.ts). */
  setStanding: (station: StandingStation, order: StandingCraft | null) => void;
  equipTool: (toolId: string) => void;
  buyTool: (toolId: string) => void;
  assignOverseer: (skill: GatheringSkillId, companionId: string | null) => void;
  setOverseerNode: (skill: GatheringSkillId, nodeId: string) => void;
  /** The overseer's spots in order, each with an optional stock cap (game/skillsEngine.ts). */
  setOverseerQueue: (skill: GatheringSkillId, queue: OverseerQueueEntry[]) => void;
  /** Ask a companion to work beside you (null: alone) (game/workTogether.ts). */
  setWorkmate: (skill: IdleSkillId, companionId: string | null) => void;
  /** Talk with whoever works beside you (game/workTalk.ts). */
  talkAtWork: (fn: (g: GameState) => GameState) => void;
  eatDish: (dishId: string) => void;
  setProvision: (dishId: string | null) => void;
  /** Keep a kind of buff up with this item, or stop (null) (game/consumables.ts). */
  setKeepUp: (source: BuffSource, itemId: string | null) => void;
  offer: (kind: OfferKind, key: string, qty: number) => void;
  /** Offer every material above `keep` of it at the Shrine (game/surplus.ts). */
  offerSurplus: (keep: number) => void;
  /** The standing offering: what to keep of each material (null ends it). */
  setStandingOffer: (keep: number | null) => void;
  sell: (kind: OfferKind, key: string, qty: number) => void;
  chooseSpot: (spotId: string) => void;
  toggleBlessing: (id: string) => void;
  /** Pick a craft's speciality, or swap to the other for Spirit Stones (game/speciality.ts). */
  chooseSpeciality: (skill: IdleSkillId, id: SpecialityId) => void;
}

export function useLifeSkillActions(setGame: Dispatch<SetStateAction<GameState>>): LifeSkillActions {
  /** Runs a pure update; ignores it (keeps state) when the update isn't allowed. */
  const run = (fn: (g: GameState) => GameState | null, onOk?: () => void) => {
    setGame((prev) => {
      const next = fn(prev);
      if (!next || next === prev) return prev;
      onOk?.();
      return next;
    });
  };

  return {
    claimGazetteer: (zi) =>
      setGame((prev) => {
        const next = claimGazetteer(prev, zi);
        if (!next) return prev;
        sound.breakthrough();
        return next;
      }),
    lightLantern: (size, skill) =>
      setGame((prev) => {
        const next = lightLantern(prev, size, skill);
        if (!next) return prev;
        sound.breakthrough();
        return next;
      }),
    startGather: (nodeId) => run((g) => startGathering(g, nodeId), () => sound.meditate()),
    stopGather: () => run((g) => (g.activeTask ? { ...g, activeTask: null } : null)),
    liveGather: (quality) =>
      run(
        (g) => {
          const res = applyLiveGather(g, quality);
          if (!res.gains) return null;
          if (res.gains.stones > 0) queueRewardBurst("stones", res.gains.stones, 0);
          return res.state;
        },
        () => sound.harvest()
      ),
    craft: (station, targetId, count) => run((g) => startCraft(g, station, targetId, count), () => sound.meditate()),
    setStanding: (station, order) => run((g) => { const s = setStandingCraft(g, station, order); return s === g ? null : startStandingCrafts(s, Date.now(), station); }, () => sound.meditate()),
    cancelJob: (jobId) =>
      run((g) => {
        const job = (g.jobs ?? []).find((j) => j.id === jobId);
        // Cancelling what a standing order makes lifts the order: it took the work up again a moment later.
        const station = STANDING_STATIONS.find((s) => job && s === job.station && g.standingCraft?.[s]?.id === job.targetId);
        return cancelJob(station ? setStandingCraft(g, station, null) : g, jobId, finishJob);
      }),
    equipTool: (toolId) => run((g) => equipTool(g, toolId), () => sound.harvest()),
    buyTool: (toolId) =>
      run(
        (g) => {
          const tool = getTool(toolId);
          if (!tool?.buyPrice || g.stones < tool.buyPrice || g.lifeSkills.toolsOwned.includes(toolId)) return null;
          const bought: GameState = {
            ...g,
            stones: g.stones - tool.buyPrice,
            lifeSkills: { ...g.lifeSkills, toolsOwned: [...g.lifeSkills.toolsOwned, toolId], toolsBought: [...(g.lifeSkills.toolsBought ?? []), toolId] },
            discoveredIds: g.discoveredIds.includes(`tool:${toolId}`) ? g.discoveredIds : [...g.discoveredIds, `tool:${toolId}`],
          };
          return equipTool(bought, toolId) ?? bought;
        },
        () => sound.harvest()
      ),
    assignOverseer: (skill, companionId) => run((g) => assignOverseer(g, skill, companionId), () => sound.harvest()),
    setOverseerNode: (skill, nodeId) => run((g) => setOverseerNode(g, skill, nodeId)),
    setOverseerQueue: (skill, queue) => run((g) => setOverseerQueue(g, skill, queue)),
    setWorkmate: (skill, companionId) => run((g) => setWorkmate(g, skill, companionId), () => sound.harvest()),
    talkAtWork: (fn) => run(fn),
    eatDish: (dishId) => run((g) => eatDish(g, dishId), () => sound.harvest()),
    setProvision: (dishId) => run((g) => setProvisionDish(g, dishId)),
    setKeepUp: (source, itemId) => run((g) => setKeepUp(g, source, itemId)),
    offer: (kind, key, qty) => run((g) => offerItems(g, kind, key, qty), () => sound.meditate()),
    setStandingOffer: (keep) => run((g) => setStandingOffer(g, keep), () => sound.meditate()),
    offerSurplus: (keep) => run((g) => offerSurplus(g, keep), () => sound.meditate()),
    sell: (kind, key, qty) =>
      run(
        (g) => {
          const next = sellItems(g, kind, key, qty);
          if (next) queueRewardBurst("stones", Math.round(next.stones - g.stones), 0);
          return next;
        },
        () => sound.harvest()
      ),
    chooseSpot: (spotId) => run((g) => chooseMeditationSpot(g, spotId), () => sound.meditate()),
    toggleBlessing: (id) => run((g) => toggleBlessing(g, id), () => sound.meditate()),
    chooseSpeciality: (skill, id) => run((g) => chooseSpeciality(g, skill, id), () => sound.harvest()),
  };
}
