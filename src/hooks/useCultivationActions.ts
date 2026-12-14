// Cultivation actions moved out of App.tsx unchanged. Each handler only needs the game state.

import { fightCampaignStage } from "../game/campaignSkirmish";
import { mandateStones } from "../game/mandateReward";
import { combatLevel } from "../game/martialEngine";
import { COSTUMES, CROPS, REALMS, REALM_TARGETS, TECHNIQUES, calculateEconomyRates, isCostumeEligible, computeRomanceStage, createDailyQuests, defaultState, generateSectPulseEvent } from "../data/gameData";
import { MARKS_TUNING, computeMarks } from "../game/daoMarks";
import { endingFlag, endingTier } from "../game/consequences";
import { oathNeeds, oathStep, payOath } from "../game/realmOath";
import { DAO_SKILLS, MAIDEN_QUESTLINES, daoRankCost, daoSkillReqRealm, getInsightRefineCost } from "../data/skillsAndQuests";
import { RESOURCES, createInitialResources, createInitialScrolls } from "../data/craftingData";
import { generateSpiritWalkEncounter } from "../data/spiritWalkData";
import { isWalkSeenKey } from "../data/walkMoments";
import { journal } from "../game/bookJournal";
import { remember } from "../game/freshPick";
import { scaleWalkChoice, walkEncounterDue, walkMessage, walkRewardLine } from "../game/walkRewards";
import { personalize } from "../game/playerName";
import { SKILL_DEFS } from "../data/skills/skillDefs";
import { SOCIAL_PACING, canAutoWhisper, canRumor, countSocial, dateKey } from "../game/socialClock";
import { pickEligibleDispatch } from "../data/storyQuests";
import { CITIES, REALM_OUTPOSTS, getCampaignStages } from "../data/worldData";
import { generateHallPetition, rememberPetition } from "../data/sectBuildings";
import { Companion, CropKey, GearInstance, IdleSkillId, PillKey, ResourceKey } from "../types/game";
import { COURT_KEEPSAKE_STAGE, grantKeepsake, hasKeepsake, makeKeepsake } from "../game/taleKeepsake";
import { sound } from "../utils/sound";
import type { GameState } from "../types/game";
import type { Dispatch, SetStateAction } from "react";
import { todayKey, clampStat, appendLog, queueRewardBurst } from "../game/engine";
import { qiFromPct, qiGainFields } from "../game/cultivationEngine";

/** The state after a rebirth on the Wheel (null if it isn't open yet): what the soul keeps, and the new life. */
export function rebirthState(prev: GameState, heirloomUid?: string): GameState | null {
  if (prev.realmIndex < MARKS_TUNING.minRealm) return null;
  const marks = computeMarks(prev);
  const marksEarned = marks.total;
  const ending = endingFlag(prev.storyFlags);
  const heirloom = heirloomUid
    ? prev.inventoryGear.find((g) => g.uid === heirloomUid) ?? null
    : null;
  const fresh = defaultState();

  // Every look earned in this life stays in the wardrobe (its condition may not hold in the next).
  const earned = COSTUMES.filter((c) => isCostumeEligible(c.id, prev)).map((c) => c.id);
  return {
    ...fresh,
    protagonist: { ...prev.protagonist, unlockedCostumes: [...new Set([...prev.protagonist.unlockedCostumes, ...earned])] },
    // What the soul keeps besides: tamed pets, pictures and features already seen, its settings.
    lifeSkills: { ...fresh.lifeSkills, pets: prev.lifeSkills?.pets ?? [] },
    seenArt: prev.seenArt,
    seenDiscoveries: prev.seenDiscoveries,
    lastDiscoveryAt: prev.lastDiscoveryAt,
    aiFreshProse: prev.aiFreshProse,
    gatheringAiProse: prev.gatheringAiProse,
    skillXp: prev.skillXp,
    discoveredIds: prev.discoveredIds,
    resources: createInitialResources(),
    scrolls: createInitialScrolls(),
    inventoryGear: heirloom ? [heirloom] : [],
    protagonistGear: heirloom ? { [heirloom.slot]: heirloom.uid } : {},
    // Phase 8: the soul keeps its spirit roots, Comprehension and part of its Dao Heart.
    cultivation: {
      ...fresh.cultivation,
      roots: prev.cultivation.roots,
      rootChoicePending: prev.cultivation.rootChoicePending,
      comprehension: prev.cultivation.comprehension,
      daoHeart: Math.max(fresh.cultivation.daoHeart, Math.round(prev.cultivation.daoHeart * 0.5)),
      attunedSpots: prev.cultivation.attunedSpots,
    },
    samsaraCount: prev.samsaraCount + 1,
    // The soul remembers who it loved (and what it did) — echoes in the next life.
    pastLives: [
      ...(prev.pastLives ?? []),
      {
        cycle: prev.samsaraCount + 1,
        bonds: Object.fromEntries(
          prev.companions.map((c) => [
            c.id,
            {
              affection: c.affection,
              recruited: c.recruited,
              elevated: (c.completedMilestones?.length ?? 0) >= 5,
              wed: prev.storyFlags.includes(`wed_${c.id}`),
            },
          ])
        ),
        flags: prev.storyFlags,
        chapter: prev.storyChapterIndex + 1,
        ...(ending
          ? { ending, endingTiers: Object.fromEntries(prev.companions.filter((c) => c.recruited).map((c) => [c.id, endingTier(prev, c)])) }
          : {}),
      },
    ].slice(-5),
    daoMarks: prev.daoMarks + marksEarned,
    endingsSeen: ending ? [...new Set([...(prev.endingsSeen ?? []), ending])] : prev.endingsSeen,
    insightPoints: 3 + marksEarned,
    log: [
      `Entered Samsara Cycle ${prev.samsaraCount + 2}! Carried over +${marksEarned} Dao Marks${
        heirloom ? ` and heirloom ${heirloom.name}` : ""
      }.`,
    ],
  };
}

export function useCultivationActions(
  game: GameState,
  setGame: Dispatch<SetStateAction<GameState>>
) {
  void game;
  const handleSpiritWalkStride = () => {
    sound.meditate();
    setGame((prev) => {
      if (prev.activeWalkEvent) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const rates = calculateEconomyRates(prev);
      const nextSteps = (prev.spiritWalkSteps ?? 0) + 1;
      const strideQi = Math.max(4, Math.round(rates.tapQi * 0.55));
      const foundStone = Math.random() < 0.35 ? 3 : 0;
      queueRewardBurst("qi", strideQi, 0);
      queueRewardBurst("stones", foundStone, 100);

      // A ridge encounter about every nine strides (game/walkRewards.ts): rarer, so each is a find.
      const encounter = walkEncounterDue(prev, nextSteps) ? generateSpiritWalkEncounter(prev) : null;
      if (encounter) {
        sound.message();
      }

      return {
        ...prev,
        ...qiGainFields(prev, strideQi),
        stones: prev.stones + foundStone,
        spiritWalkSteps: nextSteps,
        activeWalkEvent: encounter,
        walkLastEncounterAt: encounter ? nextSteps : prev.walkLastEncounterAt,
        recentEventIds: encounter?.templateKey ? remember(prev.recentEventIds, encounter.templateKey) : prev.recentEventIds,
        // Stories told and paintings shown, so the untold and unshown come first (data/walkMoments.ts).
        // Kept in the order last shown, so what was shown longest ago comes back first.
        walkSeen: (() => {
          const k = encounter?.seenKey ?? encounter?.templateKey;
          return k && isWalkSeenKey(k) ? [...(prev.walkSeen ?? []).filter((x) => x !== k), k].slice(-2000) : prev.walkSeen;
        })(),
        log: encounter
          ? appendLog(prev.log, prev.day, `Spirit Walk (${nextSteps} li): ${encounter.title}.`)
          : prev.log,
      };
    });
  };

  /** Who walks the ridge with you (none: alone). */
  const handleSetWalkWith = (companionId: string | null) => {
    setGame((prev) => ({ ...prev, walkWith: companionId && prev.companions.some((c) => c.id === companionId && c.recruited) ? companionId : undefined }));
  };

  const handleResolveWalkEncounter = (choiceIdx: number) => {
    sound.harvest();
    setGame((prev) => {
      const ev = prev.activeWalkEvent;
      if (!ev) return prev;
      const written = ev.choices[choiceIdx];
      if (!written) return prev;
      // Grown to your realm and income (game/walkRewards.ts); the bonds stay as written.
      const ch = scaleWalkChoice(prev, written);
      const bondWith = ch.companionId ? prev.companions.find((c) => c.id === ch.companionId) : undefined;
      const rewardLine = walkRewardLine(ch, {
        skill: (id) => SKILL_DEFS[id]?.name ?? id,
        item: (k) => RESOURCES[k as ResourceKey]?.name ?? CROPS[k as CropKey]?.name ?? k,
        bond: bondWith?.gender === "male" ? "Brotherhood" : "Affection",
      });

      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const nextHerbs = { ...prev.herbs };
      if (ch.herbs) {
        (Object.entries(ch.herbs) as [CropKey, number][]).forEach(([k, amt]) => {
          nextHerbs[k] = (nextHerbs[k] ?? 0) + amt;
        });
      }
      const nextResources = { ...prev.resources };
      if (ch.resources) {
        (Object.entries(ch.resources) as [ResourceKey, number][]).forEach(([k, amt]) => {
          nextResources[k] = (nextResources[k] ?? 0) + amt;
        });
      }
      const nextSkillXp = { ...prev.skillXp };
      if (ch.skillXp) {
        const sk: IdleSkillId = ch.skillXp.skill;
        nextSkillXp[sk] = (nextSkillXp[sk] ?? 0) + ch.skillXp.amount;
      }
      const nextFlags =
        ch.setFlag && !prev.storyFlags.includes(ch.setFlag)
          ? [...prev.storyFlags, ch.setFlag]
          : prev.storyFlags;

      const nextCompanions = ch.companionId
        ? prev.companions.map((c) => {
            if (c.id !== ch.companionId) return c;
            const updated: Companion = {
              ...c,
              affection: clampStat(c.affection + (ch.affection ?? 0)),
              trust: clampStat(c.trust + (ch.trust ?? 0)),
              awe: clampStat(c.awe + (ch.awe ?? 0)),
            };
            updated.romanceStage = computeRomanceStage(updated);
            return updated;
          })
        : prev.companions;

      const herbSum = ch.herbs
        ? Object.values(ch.herbs).reduce((sum, n) => sum + (n ?? 0), 0)
        : 0;
      queueRewardBurst("stones", ch.stones ?? 0, 0);
      queueRewardBurst("qi", ch.qi ?? 0, 90);
      queueRewardBurst("herbs", herbSum, 170);

      const next: GameState = {
        ...prev,
        ...qiGainFields(prev, (ch.qi ?? 0)),
        stones: prev.stones + (ch.stones ?? 0),
        righteous: prev.righteous + (ch.r ?? 0),
        demon: prev.demon + (ch.d ?? 0),
        herbs: nextHerbs,
        resources: nextResources,
        skillXp: nextSkillXp,
        storyFlags: nextFlags,
        companions: nextCompanions,
        activeWalkEvent: null,
        log: appendLog(prev.log, prev.day, `[Spirit Walk] ${walkMessage(personalize(ch.msg))}${rewardLine ? ` (${rewardLine})` : ""}`),
      };
      // A moment with the one beside you goes into their book (game/bookJournal.ts), as it was shown.
      return ev.withId && ev.moment
        ? journal(next, ev.withId, { k: "walk", kind: ev.moment, title: ev.title, scene: ev.text, you: written.label, outcome: walkMessage(written.msg), art: ev.art, at: Date.now() })
        : next;
    });
  };

  const handleUpgradeSkill = (skillId: string) => {
    const def = DAO_SKILLS.find((s) => s.id === skillId);
    if (!def) return;
    setGame((prev) => {
      const curRank = prev.skills[skillId] ?? 0;
      if (curRank >= def.maxRank) return prev;
      if (def.requires && (prev.skills[def.requires.skillId] ?? 0) < def.requires.rank) {
        return prev;
      }
      // Phase 8: deeper ranks cost more Insight and deeper nodes open at later realms.
      const cost = daoRankCost(def, curRank + 1);
      if (prev.insightPoints < cost || prev.realmIndex < daoSkillReqRealm(def)) return prev;
      sound.breakthrough();
      const nextRank = curRank + 1;
      return {
        ...prev,
        insightPoints: prev.insightPoints - cost,
        skills: {
          ...prev.skills,
          [skillId]: nextRank,
        },
        log: appendLog(
          prev.log,
          prev.day,
          `Dao Skill ascended: ${def.name} reached Rank ${nextRank}.`
        ),
      };
    });
  };

  const handleRefineInsight = () => {
    setGame((prev) => {
      const cost = getInsightRefineCost(prev.boughtInsight);
      if (prev.stones < cost) return prev;
      sound.harvest();
      queueRewardBurst("insight", 1, 0);
      return {
        ...prev,
        stones: prev.stones - cost,
        insightPoints: prev.insightPoints + 1,
        boughtInsight: prev.boughtInsight + 1,
        log: appendLog(
          prev.log,
          prev.day,
          `Refined Spirit Stones into +1 Dao Insight Point.`
        ),
      };
    });
  };

  const handleSelectTechnique = (techId: string) => {
    const tech = TECHNIQUES.find((t) => t.id === techId);
    if (!tech) return;
    setGame((prev) => {
      if (tech.cityExclusive && !prev.unlockedTechniques.includes(tech.id)) {
        return prev;
      }
      sound.harvest();
      return {
        ...prev,
        activeTechniqueId: techId,
        unlockedTechniques: prev.unlockedTechniques.includes(techId)
          ? prev.unlockedTechniques
          : [...prev.unlockedTechniques, techId],
        log: appendLog(
          prev.log,
          prev.day,
          `Switched primary cultivation method to ${tech.name}.`
        ),
      };
    });
  };

  /** Legacy: Meridian Tempering became the acupoint chart (Cultivate › Meridians). */
  const handleTemperMeridian = () => undefined;

  const handleClaimQuest = (questId: string) => {
    sound.harvest();
    setGame((prev) => {
      const q = prev.dailyQuests.find((item) => item.id === questId);
      if (!q || q.claimed || q.progress < q.target) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const qiBonus = qiFromPct(prev, q.rewardQiPct / 100);
      const stonesPaid = mandateStones(prev, q);
      queueRewardBurst("stones", stonesPaid, 0);
      queueRewardBurst("qi", qiBonus, 110);
      return {
        ...prev,
        stones: prev.stones + stonesPaid,
        ...qiGainFields(prev, qiBonus),
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + q.rewardFame,
        },
        dailyQuests: prev.dailyQuests.map((item) =>
          item.id === questId ? { ...item, claimed: true } : item
        ),
        log: appendLog(
          prev.log,
          prev.day,
          `Mandate completed: ${q.title} (+${stonesPaid} Stones, +${qiBonus} Qi).`
        ),
      };
    });
  };

  const handleRefreshQuests = () => {
    // One fresh set of mandates per real-world day (prevents endless stone farming).
    if (game.lastMandateRefresh === todayKey()) return;
    sound.meditate();
    setGame((prev) => {
      const nextDay = prev.day + 1;
      const nextState: GameState = {
        ...prev,
        lastMandateRefresh: todayKey(),
        day: nextDay,
        dailyQuests: createDailyQuests(nextDay),
        log: appendLog(
          prev.log,
          nextDay,
          "Dawn breaks over the mountain peak. Fresh rotating daily mandates & morning chronicles issued."
        ),
      };
      if ((nextState.pendingDispatches?.length ?? 0) < SOCIAL_PACING.maxWaitingRumors && canRumor(nextState)) {
        const ev = pickEligibleDispatch(nextState);
        if (ev) {
          nextState.pendingDispatches = [...(nextState.pendingDispatches ?? []), ev];
          nextState.socialDay = countSocial(nextState, "rumor").socialDay;
        }
      }
      if (
        nextState.livingEvents.filter((e) => !e.resolved).length < SOCIAL_PACING.maxWaitingWhispers &&
        canAutoWhisper(nextState) &&
        (!nextState.lastPulseAt || Date.now() - nextState.lastPulseAt >= 3 * 3600_000)
      ) {
        const pulse = generateSectPulseEvent(
          nextState.companions,
          nextDay,
          nextState.favoriteCompanionId,
          nextState.storyChapterIndex + 1,
          nextState.storyFlags,
          nextState.sceneLog,
          nextState.livingEvents
        );
        if (pulse) {
          nextState.socialDay = countSocial(nextState, "whisper").socialDay;
          nextState.lastPulseAt = Date.now();
          nextState.livingEvents = [pulse, ...nextState.livingEvents].slice(0, 10);
        }
      }
      if (!nextState.activeHallPetition) {
        nextState.activeHallPetition = generateHallPetition(nextState);
        nextState.recentEventIds = rememberPetition(nextState.recentEventIds, nextState.activeHallPetition);
      }
      return nextState;
    });
  };

  const handleResolveChoice = (idx: number) => {
    setGame((prev) => {
      if (!prev.activeEvent) return prev;
      const ch = prev.activeEvent.choices[idx];
      if (!ch) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      // A Fate Encounter no longer turns the sect day (it reset the daily gift limit on every draw: review).
      const nextDay = prev.day;
      // Its echoes reach the companions who have joined you (by their place among them), not fixed roster slots.
      const joined = prev.companions.filter((c) => c.recruited && !c.staysInDomain).map((c) => c.id);

      const updatedCompanions = prev.companions.map((comp) => {
        const cIdx = joined.indexOf(comp.id);
        if (cIdx < 0) return comp;
        if (ch.type === "right" && (cIdx === 0 || cIdx === 5)) {
          const next = { ...comp, trust: clampStat(comp.trust + 4) };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }
        if (ch.type === "demon") {
          if (cIdx === 1 || cIdx === 4) {
            const next = {
              ...comp,
              affection: clampStat(comp.affection + 4),
              awe: clampStat(comp.awe + 3),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }
          if (cIdx === 0) {
            const next = {
              ...comp,
              trust: clampStat(comp.trust - 3),
              awe: clampStat(comp.awe + 4),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }
        }
        return comp;
      });

      const nextFlags =
        ch.setFlag && !prev.storyFlags.includes(ch.setFlag)
          ? [...prev.storyFlags, ch.setFlag]
          : prev.storyFlags;

      queueRewardBurst("stones", ch.stones, 0);
      queueRewardBurst("qi", ch.qi, 100);

      return {
        ...prev,
        righteous: prev.righteous + ch.r,
        demon: prev.demon + ch.d,
        ...qiGainFields(prev, ch.qi),
        stones: prev.stones + ch.stones,
        day: nextDay,
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (ch.fame ?? 0),
          dread: prev.fame.dread + (ch.infamy ?? 0),
        },
        storyFlags: nextFlags,
        companions: updatedCompanions,
        activeEvent: null,
        log: appendLog(prev.log, nextDay, ch.msg),
      };
    });
  };

  const handleLearnCityTechnique = (cityId: string) => {
    const city = CITIES.find((c) => c.id === cityId);
    if (!city) return;
    const tech = TECHNIQUES.find((t) => t.id === city.exclusiveTechniqueId);
    if (!tech) return;
    setGame((prev) => {
      if (prev.currentLocationId !== cityId) return prev;
      if (prev.unlockedTechniques.includes(tech.id)) return prev;
      if (prev.realmIndex < tech.unlockRealm || prev.stones < city.exclusiveTechniqueCost) {
        return prev;
      }
      sound.breakthrough();
      return {
        ...prev,
        stones: prev.stones - city.exclusiveTechniqueCost,
        unlockedTechniques: [...prev.unlockedTechniques, tech.id],
        log: appendLog(
          prev.log,
          prev.day,
          `Learned exclusive cultivation scripture [${tech.name}] in ${city.name}!`
        ),
      };
    });
  };

  const handleCompleteSideQuest = (questId: string) => {
    const allNpcs = [
      ...CITIES.flatMap((c) => c.npcs),
      ...Object.values(REALM_OUTPOSTS).flatMap((o) => o.npcs),
    ];
    const npc = allNpcs.find((n) => n.quest?.id === questId);
    const q = npc?.quest;
    if (!q) return;

    setGame((prev) => {
      if (prev.completedSideQuests.includes(q.id)) return prev;
      if (q.reqStones && prev.stones < q.reqStones) return prev;
      for (const [k, amt] of Object.entries(q.reqResources ?? {})) {
        if ((prev.resources[k as ResourceKey] ?? 0) < (amt ?? 0)) return prev;
      }
      for (const [k, amt] of Object.entries(q.reqHerbs ?? {})) {
        if ((prev.herbs[k as CropKey] ?? 0) < (amt ?? 0)) return prev;
      }
      for (const [k, amt] of Object.entries(q.reqPills ?? {})) {
        if ((prev.pills[k as PillKey] ?? 0) < (amt ?? 0)) return prev;
      }

      const nextResources = { ...prev.resources };
      for (const [k, amt] of Object.entries(q.reqResources ?? {})) {
        nextResources[k as ResourceKey] =
          (nextResources[k as ResourceKey] ?? 0) - (amt ?? 0);
      }
      for (const [k, amt] of Object.entries(q.rewardResources ?? {})) {
        nextResources[k as ResourceKey] =
          (nextResources[k as ResourceKey] ?? 0) + (amt ?? 0);
      }

      const nextHerbs = { ...prev.herbs };
      for (const [k, amt] of Object.entries(q.reqHerbs ?? {})) {
        nextHerbs[k as CropKey] = (nextHerbs[k as CropKey] ?? 0) - (amt ?? 0);
      }

      const nextPills = { ...prev.pills };
      for (const [k, amt] of Object.entries(q.reqPills ?? {})) {
        nextPills[k as PillKey] = (nextPills[k as PillKey] ?? 0) - (amt ?? 0);
      }
      for (const [k, amt] of Object.entries(q.rewardPills ?? {})) {
        nextPills[k as PillKey] = (nextPills[k as PillKey] ?? 0) + (amt ?? 0);
      }

      sound.harvest();
      queueRewardBurst("stones", q.rewardStones ?? 0, 0);
      queueRewardBurst("insight", q.rewardInsight ?? 0, 110);
      return {
        ...prev,
        stones: prev.stones - (q.reqStones ?? 0) + (q.rewardStones ?? 0),
        insightPoints: prev.insightPoints + (q.rewardInsight ?? 0),
        resources: nextResources,
        herbs: nextHerbs,
        pills: nextPills,
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (q.rewardRenown ?? 0),
          influence: prev.fame.influence + (q.rewardInfluence ?? 0),
        },
        completedSideQuests: [...prev.completedSideQuests, q.id],
        log: appendLog(
          prev.log,
          prev.day,
          `Completed side quest [${q.title}] for ${q.npcName}!`
        ),
      };
    });
  };

  const handleResolveCampaignChoice = (choiceIndex: number) => {
    setGame((prev) => {
      const camp = prev.activeCampaign;
      if (!camp || camp.stageIndex >= 2) return prev;
      const target = REALM_TARGETS.find((t) => t.id === camp.realmId);
      if (!target) return prev;
      const stages = getCampaignStages(target);
      const stage = stages[camp.stageIndex];
      const ch = stage?.choices[choiceIndex];
      if (!ch) return prev;

      const rates = calculateEconomyRates(prev);
      if (ch.reqPill && (prev.pills[ch.reqPill] ?? 0) <= 0) return prev;
      if (ch.reqScroll && (prev.scrolls[ch.reqScroll] ?? 0) <= 0) return prev;
      if (ch.reqInfluence && prev.fame.influence < ch.reqInfluence) return prev;
      if (ch.reqPowerRatio && combatLevel(prev) < target.recommendedPower + Math.round((ch.reqPowerRatio - 1) * 10)) {
        return prev;
      }

      const nextPills = { ...prev.pills };
      if (ch.reqPill) nextPills[ch.reqPill] = Math.max(0, (nextPills[ch.reqPill] ?? 0) - 1);
      const nextScrolls = { ...prev.scrolls };
      if (ch.reqScroll) nextScrolls[ch.reqScroll] = Math.max(0, (nextScrolls[ch.reqScroll] ?? 0) - 1);

      sound.harvest();
      // The stage is fought out: it costs the squad by how outmatched you are (game/campaignSkirmish.ts).
      const skirmish = fightCampaignStage(prev, target, camp.stageIndex, ch, combatLevel(prev));
      const nextHpPct = Math.max(30, Math.min(120, camp.heroHpPct - skirmish.loss + (ch.hpDeltaPct ?? 0)));
      const nextAtkBuff = Math.min(35, camp.heroAtkBuffPct + (ch.heroAtkBuffPct ?? 0));
      const bossMod = (ch.bossAtkWeakenPct ?? 0) + Math.round((ch.bossHpDamagePct ?? 0) * 0.5);
      const nextBossWeaken = Math.max(-20, Math.min(40, camp.bossWeakenPct + bossMod));

      return {
        ...prev,
        pills: nextPills,
        scrolls: nextScrolls,
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (ch.fame ?? 0),
          dread: prev.fame.dread + (ch.dread ?? 0),
          influence: prev.fame.influence - (ch.reqInfluence ?? 0),
        },
        activeCampaign: {
          ...camp,
          stageIndex: camp.stageIndex + 1,
          heroHpPct: nextHpPct,
          heroAtkBuffPct: nextAtkBuff,
          bossWeakenPct: nextBossWeaken,
          bonusStones: camp.bonusStones + (ch.bonusStones ?? 0),
          stageLog: [...camp.stageLog, ch.resultText],
          skirmish: { ...skirmish, squad: [camp.heroHpPct, nextHpPct] },
        },
      };
    });
  };

  /** Her next court stage, if it can be done now (its index), else -1. */
  const courtStageReady = (prev: GameState, companionId: string): number => {
    const questDef = MAIDEN_QUESTLINES.find((q) => q.companionId === companionId);
    const comp = prev.companions.find((c) => c.id === companionId);
    if (!questDef || !comp) return -1;
    const rStatus = prev.realmStatus[questDef.realmId];
    if (rStatus !== "allied" && rStatus !== "dominated") return -1;
    const stage = prev.maidenQuests[companionId] ?? 0;
    if (stage >= 3) return -1;
    // One step of her court quest per real day (playtest: sworn in five minutes).
    if (prev.maidenQuestDay?.[companionId] === dateKey()) return -1;
    // The stage as it stands now: stones in step with income, and her realm's offerings (game/realmOath.ts).
    const step = oathStep(prev, companionId, stage);
    if (!step) return -1;
    const rates = calculateEconomyRates(prev);
    if (!oathNeeds(prev, step, comp.affection, rates.playerPower).every((n) => n.met)) return -1;
    return stage;
  };

  /** One stage of a sovereign's court tale. Returns what App shows as its scene (null when it can't be done). */
  const handleAdvanceMaidenQuest = (companionId: string): { stepIndex: number; keepsake: GearInstance | null } | null => {
    const questDef = MAIDEN_QUESTLINES.find((q) => q.companionId === companionId);
    if (!questDef) return null;
    const ready = courtStageReady(game, companionId);
    const readyComp = game.companions.find((c) => c.id === companionId);
    if (ready < 0 || !readyComp) return null;
    // Sworn: her keepsake (game/taleKeepsake.ts).
    const keepsake =
      ready + 1 >= COURT_KEEPSAKE_STAGE && !hasKeepsake(game, "court", companionId) ? makeKeepsake(game, readyComp, "court") : null;
    sound.breakthrough();
    queueRewardBurst("insight", questDef.steps[ready].insightGain, 0);
    setGame((prev) => {
      const comp = prev.companions.find((c) => c.id === companionId);
      if (!comp) return prev;
      const stage = courtStageReady(prev, companionId);
      if (stage !== ready) return prev;
      const step = oathStep(prev, companionId, stage)!;
      const nextStage = stage + 1;
      const completed = nextStage >= 3;
      const paid = payOath(prev, step);

      const after: GameState = {
        ...paid,
        insightPoints: prev.insightPoints + step.insightGain,
        maidenQuests: {
          ...prev.maidenQuests,
          [companionId]: nextStage,
        },
        maidenQuestDay: { ...(prev.maidenQuestDay ?? {}), [companionId]: dateKey() },
        storyFlags:
          completed && !prev.storyFlags.includes(`maiden_done_${companionId}`)
            ? [...prev.storyFlags, `maiden_done_${companionId}`]
            : prev.storyFlags,
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next: Companion = {
            ...c,
            affection: clampStat(c.affection + step.affGain),
            trust: clampStat(c.trust + (step.trustGain ?? 0)),
            awe: clampStat(c.awe + (step.aweGain ?? 0)),
            corruption: clampStat(c.corruption + (step.corruptionGain ?? 0), -100, 100),
            // Her questline done: she is sworn to you but keeps ruling her domain (pact & wedding next).
            recruited: completed ? true : c.recruited,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        log: appendLog(
          prev.log,
          prev.day,
          completed
            ? `Maiden questline complete! ${comp.name} has sworn herself to you. Travel to her court to hold court, swear a pact and, one day, wed her (+${step.insightGain} Dao Insight).`
            : `Completed "${step.title}" for ${comp.name} (+${step.insightGain} Dao Insight).`
        ),
      };
      return keepsake ? grantKeepsake(after, companionId, "court", keepsake) : after;
    });
    return { stepIndex: ready, keepsake };
  };

  const handleTriggerSamsara = (heirloomUid?: string) => {
    setGame((prev) => {
      const next = rebirthState(prev, heirloomUid);
      if (!next) return prev;
      sound.breakthrough();
      return next;
    });
  };

  return {
    handleSpiritWalkStride,
    handleResolveWalkEncounter,
    handleSetWalkWith,
    handleUpgradeSkill,
    handleRefineInsight,
    handleSelectTechnique,
    handleTemperMeridian,
    handleClaimQuest,
    handleRefreshQuests,
    handleResolveChoice,
    handleLearnCityTechnique,
    handleCompleteSideQuest,
    handleResolveCampaignChoice,
    handleAdvanceMaidenQuest,
    handleTriggerSamsara,
  };
}
