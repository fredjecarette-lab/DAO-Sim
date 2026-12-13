// Companion actions moved out of App.tsx unchanged. Each handler only needs the game state.

import { laterText } from "../data/storyQuests";
import { rememberGift } from "../game/giftKnowledge";
import { SOCIAL_PACING, canObserve, countSocial, dateKey } from "../game/socialClock";
import {
  COMPANION_GIFT_CATALOG,
  TailoredGiftKey,
  calculateEconomyRates,
  computeRomanceStage,
  evaluateTailoredGift,
  generateSectPulseEvent,
  trimChatHistory,
  pavilionGiftBonus,
} from "../data/gameData";
import { ChatMessage, CropKey, SectPulseChoice, SectPulseEvent } from "../types/game";
import type { Companion, InterRomanceLink, ResourceKey } from "../types/game";
import { PAIR_ARCS } from "../data/companions";
import { addMendProgress } from "../game/consequences";
import { journal, type JournalEntry } from "../game/bookJournal";
import { arcOpen, arcProgress, arcRestRemaining, choiceVisible, stepGaps } from "../data/pairArcs";
import { sound } from "../utils/sound";
import type { GameState } from "../types/game";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { stampBondScenes } from "../game/bondPacing";
import { DAILY_GIFT_LIMIT, clampStat, appendLog, advanceQuestProgress } from "../game/engine";

export interface UseCompanionActionsOptions {
  onJointSceneResolved?: (payload: {
    event: SectPulseEvent;
    choice: SectPulseChoice;
    actor: Companion;
    target: Companion;
  }) => void;
}

export function useCompanionActions(
  game: GameState,
  setGame: Dispatch<SetStateAction<GameState>>,
  options?: UseCompanionActionsOptions
) {
  // Note when each bond scene was shared, so the next one rests (game/bondPacing.ts). Watching the counts
  // here covers every way a scene is played without touching each handler.
  const sceneCounts = game.companions.map((c) => c.completedMilestones?.length ?? 0).join(",");
  useEffect(() => {
    setGame((prev) => stampBondScenes(prev));
  }, [sceneCounts, setGame]);

  const handleUseIncense = (companionId: string) => {
    setGame((prev) => {
      if ((prev.pills.lotusIncense ?? 0) <= 0) return prev;
      const target = prev.companions.find((c) => c.id === companionId);
      if (!target) return prev;
      sound.message();
      const affGain = 4;

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next = {
          ...c,
          affection: clampStat(c.affection + affGain),
          trust: clampStat(c.trust + 2),
          corruption: clampStat(c.corruption + 5, -100, 100),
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
          `Lit Velvet Lotus Incense with ${target.name} (+${affGain} Affection, +2 Trust).`
        ),
      };
    });
  };

  const handleMentorCompanion = (companionId: string, mode: "train" | "corrupt") => {
    sound.meditate();
    setGame((prev) => {
      const target = prev.companions.find((c) => c.id === companionId);
      if (!target) return prev;
      // Once a day per companion (it was free and unlimited: endless levels, Trust and Awe).
      if (prev.trainedOn?.[companionId] === dateKey()) return prev;
      const affGain = 2;

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next =
          mode === "train"
            ? {
                ...c,
                level: c.level + 1,
                trust: clampStat(c.trust + 2),
                awe: clampStat(c.awe + 2),
                corruption: clampStat(c.corruption - 5, -100, 100),
              }
            : {
                ...c,
                level: c.level + 1,
                affection: clampStat(c.affection + affGain),
                awe: clampStat(c.awe + 2),
                corruption: clampStat(c.corruption + 7, -100, 100),
              };
        next.romanceStage = computeRomanceStage(next);
        return next;
      });

      return {
        ...prev,
        righteous: prev.righteous + (mode === "train" ? 4 : 0),
        demon: prev.demon + (mode === "corrupt" ? 5 : 0),
        companions: nextCompanions,
        trainedOn: { ...(prev.trainedOn ?? {}), [companionId]: dateKey() },
        log: appendLog(
          prev.log,
          prev.day,
          mode === "train"
            ? `Guided ${target.name}'s martial path (+Level, +2 Trust, +2 Awe).`
            : `Whispered forbidden truths to ${target.name} (+Level, +2 Affection, +Corruption).`
        ),
      };
    });
  };

  const handleGeneratePulse = () => {
    sound.message();
    setGame((prev) => {
      // Observing finds a few more scenes a day; after that the courtyard has settled.
      if (!canObserve(prev)) return prev;
      // Never more than a few waiting, and never two with the same companion (see the generator).
      if (prev.livingEvents.filter((e) => !e.resolved).length >= SOCIAL_PACING.maxWaitingWhispers) return prev;
      const ev = generateSectPulseEvent(
        prev.companions,
        prev.day,
        prev.favoriteCompanionId,
        prev.storyChapterIndex + 1,
        prev.storyFlags,
        prev.sceneLog,
        prev.livingEvents
      );
      if (!ev) return prev;
      return {
        ...countSocial(prev, "observed"),
        lastPulseAt: Date.now(),
        livingEvents: [ev, ...prev.livingEvents].slice(0, 10),
      };
    });
  };

  const handleResolvePulse = (eventId: string, choice: SectPulseChoice) => {
    const currentEvent = game.livingEvents.find((e) => e.id === eventId);
    const currentActor = currentEvent
      ? game.companions.find((x) => x.id === currentEvent.actorId)
      : undefined;
    const currentTarget = currentEvent
      ? game.companions.find((x) => x.id === currentEvent.targetId)
      : undefined;

    sound.harvest();
    setGame((prev) => {
      const ev = prev.livingEvents.find((e) => e.id === eventId);
      if (!ev || ev.resolved) return prev;
      const actorComp = prev.companions.find((x) => x.id === ev.actorId);
      const targetComp = prev.companions.find((x) => x.id === ev.targetId);
      const bothFemale =
        actorComp?.gender === "female" && targetComp?.gender === "female";

      const resolved: GameState = {
        ...prev,
        stones: prev.stones + (choice.stones ?? 0),
        righteous: prev.righteous + (choice.righteous ?? 0),
        demon: prev.demon + (choice.demon ?? 0),
        companions: prev.companions.map((c) => {
          if (c.id !== ev.actorId && c.id !== ev.targetId) return c;
          const isActor = c.id === ev.actorId;
          let nextInter = c.gender === "female" ? c.interRomance : undefined;
          // Only a scene between the two partners can break or deepen their romance.
          const otherId = isActor ? ev.targetId : ev.actorId;
          const withPartner = bothFemale && nextInter?.partnerId === otherId;
          if (choice.breakInterRomance && withPartner) nextInter = null;
          if (choice.deepenInterRomance && nextInter && withPartner) {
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
            awe: clampStat(
              c.awe + (isActor ? choice.actorAwe ?? 0 : choice.targetAwe ?? 0)
            ),
            jealousy: clampStat(
              c.jealousy + (isActor ? choice.actorJeal ?? 0 : choice.targetJeal ?? 0)
            ),
            interRomance: nextInter,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        sceneLog: ev.sceneKey
          ? {
              ...(prev.sceneLog ?? {}),
              [ev.sceneKey]: { count: (prev.sceneLog?.[ev.sceneKey]?.count ?? 0) + 1, last: Date.now() },
            }
          : prev.sceneLog,
        storyFlags:
          choice.setFlag && !prev.storyFlags.includes(choice.setFlag)
            ? [...prev.storyFlags, choice.setFlag]
            : prev.storyFlags,
        lastPulseAt: Date.now(),
        livingEvents: prev.livingEvents.map((e) =>
          e.id === eventId
            ? { ...e, resolved: true, resolutionText: choice.sceneText ? `${choice.sceneText}\n\n${choice.outcomeText}` : choice.outcomeText }
            : e
        ),
        log: appendLog(prev.log, prev.day, `${ev.title}: ${choice.outcomeText}`),
      };
      // Both their books: the scene, what you chose and how it ended.
      const scene = (otherId: string): JournalEntry => ({
        k: "court",
        otherId,
        kind: ev.kind,
        title: ev.title,
        summary: ev.summary,
        lines: ev.dialogueLines?.map((l) => ({ who: l.speakerId, name: l.speakerName, text: l.text })),
        you: choice.label,
        outcome: choice.sceneText ? `${choice.sceneText}\n\n${choice.outcomeText}` : choice.outcomeText,
        at: Date.now(),
      });
      return journal(journal(resolved, ev.actorId, scene(ev.targetId)), ev.targetId, scene(ev.actorId));
    });

    if (
      currentEvent &&
      !currentEvent.resolved &&
      currentEvent.sceneKey?.startsWith("joint_") &&
      choice.sceneText &&
      currentActor &&
      currentTarget
    ) {
      options?.onJointSceneResolved?.({
        event: currentEvent,
        choice,
        actor: currentActor,
        target: currentTarget,
      });
    }
  };

  /** Entwined Fates: take a choice in the current step of a two-companion questline. */
  const handleAdvancePairArc = (arcId: string, choiceIdx: number) => {
    setGame((prev) => {
      const arc = PAIR_ARCS.find((x) => x.id === arcId);
      if (!arc || !arcOpen(prev, arc)) return prev;
      const p = arcProgress(prev, arcId);
      const step = arc.steps[p.step];
      if (!step || arcRestRemaining(prev, arc) > 0) return prev;
      if (stepGaps(prev, arc, step).some((g) => !g.met)) return prev;
      const ch = step.choices[choiceIdx];
      if (!ch || !choiceVisible(prev, arc, ch)) return prev;
      const a = prev.companions.find((c) => c.id === arc.a)!;
      const b = prev.companions.find((c) => c.id === arc.b)!;
      sound.breakthrough();

      const resources = { ...prev.resources };
      for (const [k, n] of Object.entries(step.req?.resources ?? {}) as [ResourceKey, number][]) resources[k] -= n;

      // Romance between the two women (men never).
      const bothFemale = a.gender === "female" && b.gender === "female";
      const link = (self: Companion, other: Companion): InterRomanceLink | null | undefined => {
        const cur = self.interRomance;
        if (!bothFemale || !ch.romance) return cur;
        const withOther = cur?.partnerId === other.id;
        if (ch.romance === "break") return withOther ? null : cur;
        if (ch.romance === "spark") {
          if (cur && !withOther) return cur;
          return cur ?? { partnerId: other.id, status: "secret_crush", note: arc.title };
        }
        // deepen
        if (cur && !withOther) return cur;
        if (!cur) return { partnerId: other.id, status: "courting", note: arc.title };
        return { ...cur, status: cur.status === "secret_crush" ? "courting" : "bonded" };
      };
      const nextA = link(a, b);
      const nextB = link(b, a);

      return {
        ...prev,
        stones: Math.max(0, prev.stones - (step.req?.stones ?? 0) + (ch.stones ?? 0)),
        resources,
        righteous: prev.righteous + (ch.righteous ?? 0),
        demon: prev.demon + (ch.demon ?? 0),
        storyFlags:
          ch.setFlag && !prev.storyFlags.includes(ch.setFlag) ? [...prev.storyFlags, ch.setFlag] : prev.storyFlags,
        companions: prev.companions.map((c) => {
          if (c.id !== a.id && c.id !== b.id) return c;
          const isA = c.id === a.id;
          const next = {
            ...c,
            affection: clampStat(c.affection + ((isA ? ch.aAff : ch.bAff) ?? 0)),
            trust: clampStat(c.trust + ((isA ? ch.aTrust : ch.bTrust) ?? 0)),
            interRomance: c.gender === "female" ? (isA ? nextA : nextB) : c.interRomance,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        pairArcs: {
          ...(prev.pairArcs ?? {}),
          [arcId]: { step: p.step + 1, lastAt: Date.now(), choices: [...p.choices, choiceIdx], lastOutcome: laterText(ch.outcome, ch.outcomeAfter, prev.storyFlags) },
        },
        log: appendLog(prev.log, prev.day, `${arc.title} · ${step.title}: ${ch.label}.`),
      };
    });
  };

  const handleToggleFavoriteCompanion = (companionId: string) => {
    sound.breakthrough();
    setGame((prev) => {
      const target = prev.companions.find((c) => c.id === companionId);
      if (!target || target.gender !== "female") return prev;
      const isRemoving = prev.favoriteCompanionId === companionId;
      const nextFavId = isRemoving ? null : companionId;
      const nextFlags =
        !isRemoving && !prev.storyFlags.includes("crowned_inner_favorite")
          ? [...prev.storyFlags, "crowned_inner_favorite"]
          : prev.storyFlags;

      return {
        ...prev,
        favoriteCompanionId: nextFavId,
        storyFlags: nextFlags,
        companions: prev.companions.map((c) => {
          if (c.id === companionId && !isRemoving) {
            const next = {
              ...c,
              affection: clampStat(c.affection + 6),
              trust: clampStat(c.trust + 4),
              jealousy: clampStat(c.jealousy - 10),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }
          if (
            !isRemoving &&
            c.recruited &&
            c.gender === "female" &&
            c.id !== companionId &&
            c.affection >= 50
          ) {
            return {
              ...c,
              jealousy: clampStat(c.jealousy + 3),
            };
          }
          return c;
        }),
        log: appendLog(
          prev.log,
          prev.day,
          isRemoving
            ? `Lifted the Crowned Favourite decree from ${target.name}.`
            : `Crowned ${target.name} as First Favourite of the Inner Court (+16% Passive Qi, +85 Power, +0.8 Stones/s)!`
        ),
      };
    });
  };

  const handleGiftTailoredItem = (companionId: string, giftKey: TailoredGiftKey) => {
    setGame((prev) => {
      const target = prev.companions.find((c) => c.id === companionId);
      if (!target) return prev;
      const itemDef = COMPANION_GIFT_CATALOG.find((g) => g.key === giftKey);
      if (!itemDef) return prev;

      const giftQuota = prev.companionGiftQuota?.[companionId];
      const usedToday = giftQuota && giftQuota.day === prev.day ? giftQuota.count : 0;
      if (usedToday >= DAILY_GIFT_LIMIT) return prev;

      if (giftKey === "qiPill" && (prev.pills.qiPill ?? 0) <= 0) return prev;
      if (giftKey === "lotusIncense" && (prev.pills.lotusIncense ?? 0) <= 0) return prev;
      if (itemDef.category === "herb") {
        const herbKey = giftKey as CropKey;
        if ((prev.herbs[herbKey] ?? 0) <= 0) return prev;
      }

      sound.harvest();
      const result = evaluateTailoredGift(target, giftKey, prev);
      // The Inner Pavilion's gift bond: given within its walls, a gift means a little more.
      const affGain = result.affGain + pavilionGiftBonus(prev);
      const affLabel = target.gender === "male" ? "Brotherhood" : "Affection";

      const now = Date.now();
      const userMsg: ChatMessage = {
        id: `gift_u_${now}`,
        role: "user",
        text: `*Offers ${itemDef.name} as a personal gift.*`,
        tone: "charm",
        timestamp: now,
      };
      const replyMsg: ChatMessage = {
        id: `gift_c_${now + 1}`,
        role: "companion",
        text: result.replyText,
        innerThought: result.innerThought,
        timestamp: now + 1,
        statSummary: `${result.tasteLabel} · +${affGain} ${affLabel} · +${result.trustGain} Trust${result.aweGain ? ` · +${result.aweGain} Awe` : ""}`,
      };

      const nextPills = { ...prev.pills };
      const nextHerbs = { ...prev.herbs };
      if (giftKey === "qiPill") {
        nextPills.qiPill = Math.max(0, (nextPills.qiPill ?? 0) - 1);
      } else if (giftKey === "lotusIncense") {
        nextPills.lotusIncense = Math.max(0, (nextPills.lotusIncense ?? 0) - 1);
      } else {
        const herbKey = giftKey as CropKey;
        nextHerbs[herbKey] = Math.max(0, (nextHerbs[herbKey] ?? 0) - 1);
      }

      const base = {
        ...rememberGift(prev, companionId, giftKey),
        pills: nextPills,
        herbs: nextHerbs,
        companionGiftQuota: {
          ...(prev.companionGiftQuota ?? {}),
          [companionId]: { day: prev.day, count: usedToday + 1 },
        },
        giftsGiven: { ...(prev.giftsGiven ?? {}), [companionId]: (prev.giftsGiven?.[companionId] ?? 0) + 1 },
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next = {
            ...c,
            affection: clampStat(c.affection + affGain),
            trust: clampStat(c.trust + result.trustGain),
            awe: clampStat(c.awe + result.aweGain),
            jealousy: clampStat(c.jealousy + result.jealousyDelta),
            lastThought: result.innerThought,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "chat", 1),
        chatHistory: {
          ...prev.chatHistory,
          [companionId]: trimChatHistory([
            ...(prev.chatHistory[companionId] ?? []),
            userMsg,
            replyMsg,
          ]),
        },
        log: appendLog(
          prev.log,
          prev.day,
          `Gifted ${itemDef.name} to ${target.name} (${result.tasteLabel}: +${affGain} ${affLabel}, +${result.trustGain} Trust · ${usedToday + 1}/${DAILY_GIFT_LIMIT} gifts today).`
        ),
      };
      // A strained bond: gifts help win her back (one she loves counts more).
      const kept = journal(base, companionId, { k: "gift", item: itemDef.name, taste: result.tasteLabel, text: result.replyText, thought: result.innerThought, at: now });
      return addMendProgress(kept, companionId, result.tasteLabel.includes("Loved") ? "lovedGift" : "gift");
    });
  };

  return {
    handleUseIncense,
    handleMentorCompanion,
    handleGeneratePulse,
    handleResolvePulse,
    handleToggleFavoriteCompanion,
    handleGiftTailoredItem,
    handleAdvancePairArc,
  };
}
