// Companion actions moved out of App.tsx unchanged. Each handler only needs the game state.

import { calculateEconomyRates, computeRomanceStage, generateSectPulseEvent } from "../data/gameData";
import { SectPulseChoice } from "../types/game";
import { sound } from "../utils/sound";
import type { GameState } from "../types/game";
import type { Dispatch, SetStateAction } from "react";
import { clampStat, appendLog } from "../game/engine";

export function useCompanionActions(
  game: GameState,
  setGame: Dispatch<SetStateAction<GameState>>
) {
  void game;
  const handleUseIncense = (companionId: string) => {
    setGame((prev) => {
      if ((prev.pills.lotusIncense ?? 0) <= 0) return prev;
      const target = prev.companions.find((c) => c.id === companionId);
      if (!target) return prev;
      sound.message();
      const rates = calculateEconomyRates(prev);
      const affGain = Math.round(12 * rates.skillBonuses.affectionMult);

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next = {
          ...c,
          affection: clampStat(c.affection + affGain),
          corruption: clampStat(c.corruption + 8, -100, 100),
        };
        next.romanceStage = computeRomanceStage(next);
        return next;
      });
      return {
        ...prev,
        pills: { ...prev.pills, lotusIncense: prev.pills.lotusIncense - 1 },
        companions: nextCompanions,
        log: appendLog(
          prev.log,
          prev.day,
          `Lit Velvet Lotus Incense with ${target.name} in the Inner Pavilion.`
        ),
      };
    });
  };

  const handleMentorCompanion = (companionId: string, mode: "train" | "corrupt") => {
    sound.meditate();
    setGame((prev) => {
      const target = prev.companions.find((c) => c.id === companionId);
      if (!target) return prev;
      const rates = calculateEconomyRates(prev);
      const affGain = Math.round(5 * rates.skillBonuses.affectionMult);

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next =
          mode === "train"
            ? {
                ...c,
                level: c.level + 1,
                trust: clampStat(c.trust + 6),
                awe: clampStat(c.awe + 5),
                corruption: clampStat(c.corruption - 8, -100, 100),
              }
            : {
                ...c,
                level: c.level + 1,
                affection: clampStat(c.affection + affGain),
                awe: clampStat(c.awe + 6),
                corruption: clampStat(c.corruption + 12, -100, 100),
              };
        next.romanceStage = computeRomanceStage(next);
        return next;
      });

      return {
        ...prev,
        righteous: prev.righteous + (mode === "train" ? 4 : 0),
        demon: prev.demon + (mode === "corrupt" ? 5 : 0),
        companions: nextCompanions,
        log: appendLog(
          prev.log,
          prev.day,
          mode === "train"
            ? `Guided ${target.name}'s martial path (+Level, +Trust, +Immortal).`
            : `Whispered forbidden truths to ${target.name} (+Level, +Corruption, +Demon).`
        ),
      };
    });
  };

  const handleGeneratePulse = () => {
    sound.message();
    setGame((prev) => {
      const ev = generateSectPulseEvent(prev.companions, prev.day);
      if (!ev) return prev;
      return {
        ...prev,
        livingEvents: [ev, ...prev.livingEvents].slice(0, 10),
      };
    });
  };

  const handleResolvePulse = (eventId: string, choice: SectPulseChoice) => {
    sound.harvest();
    setGame((prev) => {
      const ev = prev.livingEvents.find((e) => e.id === eventId);
      if (!ev || ev.resolved) return prev;
      return {
        ...prev,
        stones: prev.stones + (choice.stones ?? 0),
        righteous: prev.righteous + (choice.righteous ?? 0),
        demon: prev.demon + (choice.demon ?? 0),
        companions: prev.companions.map((c) => {
          if (c.id !== ev.actorId && c.id !== ev.targetId) return c;
          const isActor = c.id === ev.actorId;
          let nextInter = c.interRomance;
          if (choice.breakInterRomance) nextInter = undefined;
          if (choice.deepenInterRomance && nextInter) {
            nextInter = {
              ...nextInter,
              status: nextInter.status === "secret_crush" ? "courting" : "bonded",
            };
          }
          const next = {
            ...c,
            affection: clampStat(
              c.affection + (isActor ? choice.actorAff ?? 0 : choice.targetAff ?? 0)
            ),
            trust: clampStat(
              c.trust + (isActor ? choice.actorTrust ?? 0 : choice.targetTrust ?? 0)
            ),
            jealousy: clampStat(
              c.jealousy + (isActor ? choice.actorJeal ?? 0 : choice.targetJeal ?? 0)
            ),
            interRomance: nextInter,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        livingEvents: prev.livingEvents.map((e) =>
          e.id === eventId
            ? { ...e, resolved: true, resolutionText: choice.outcomeText }
            : e
        ),
        log: appendLog(prev.log, prev.day, `${ev.title}: ${choice.outcomeText}`),
      };
    });
  };

  return {
    handleUseIncense,
    handleMentorCompanion,
    handleGeneratePulse,
    handleResolvePulse,
  };
}
