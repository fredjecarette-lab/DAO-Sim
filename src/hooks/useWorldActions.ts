// World actions moved out of App.tsx unchanged. Each handler only needs the game state.

import { duelAutoPref, setDuelAutoPref } from "../utils/duelPrefs";
import { rollGroveSpoils } from "../game/groveSpoils";
import { showAcquisitions } from "../components/AcquiredStamp";
import { campaignCalled } from "../game/campaignGate";
import { queueReactions } from "../game/livingTogether";
import { REALM_TARGETS, TRAINING_MISSIONS, calculateEconomyRates, computeRomanceStage } from "../data/gameData";
import { awardDuelXp, combatLevel, duelMaxHp, huntProfile, findDuelTarget, findMonster, guardianMarkOnWin, huntCompanion, recordBossVictory } from "../game/martialEngine";
import { CUB_BY_ZONE } from "../data/martial/guardianMarks";
import { recordFinds } from "../game/collectionLog";
import { TROPHIES } from "../data/collection";
import { FORGE_RECIPES, RESOURCES, createGearInstance, getIdleSkillLevel } from "../data/craftingData";
import { CITIES, MAX_ACTIVE_OUTPOSTS, REALM_OUTPOSTS, campaignMarchStart, evaluateCampaignPrep, getLocationDisplayName } from "../data/worldData";
import { CropKey, MerchantStockItem, PillKey, ResourceKey, ScrollKey } from "../types/game";
import { sound } from "../utils/sound";
import { canPay, payCost } from "../data/sectBuildings";
import type { GameState } from "../types/game";
import type { Dispatch, SetStateAction } from "react";
import { clampStat, appendLog, advanceQuestProgress, addDiscoveries, queueRewardBurst } from "../game/engine";
import { getTool } from "../data/skills/tools";
import { DOMAIN_TRIBUTE_QI_PCT, domainTributeCooldownMs } from "../game/domainTribute";
import { addPillToxicity, inSeclusion, qiFromPct, qiGainFields } from "../game/cultivationEngine";
import { duelRoomFor, duelSupplyOf, spendDuelSupply } from "../game/duelSupplies";

export function useWorldActions(
  game: GameState,
  setGame: Dispatch<SetStateAction<GameState>>
) {
  void game;
  const handleTogglePartyMember = (companionId: string) => {
    setGame((prev) => {
      if (prev.activeCombat) return prev;
      const isBusy = prev.activeMissions.some((m) =>
        m.companionIds.includes(companionId)
      );
      if (isBusy) return prev;

      const exists = prev.partyIds.includes(companionId);
      if (exists) {
        return {
          ...prev,
          partyIds: prev.partyIds.filter((id) => id !== companionId),
        };
      }
      const maxParty = calculateEconomyRates(prev).skillBonuses.maxPartySize;
      const next = [...prev.partyIds, companionId].slice(-maxParty);
      return { ...prev, partyIds: next };
    });
  };

  const handleStartCombat = (targetId: string) => {
    // Phase 8: no battles or expeditions while sealed in seclusion.
    if (inSeclusion(game)) return;
    const target = REALM_TARGETS.find((t) => t.id === targetId);
    if (!target) return;
    sound.meditate();
    setGame((prev) => {
      if (prev.activeCombat) return prev;
      if (!campaignCalled(prev, target)) return prev;
      const rates = calculateEconomyRates(prev);
      const maxHp = duelMaxHp(prev, rates);
      return {
        ...prev,
        activeCombat: {
          targetId,
          playerHp: maxHp,
          playerMaxHp: maxHp,
          enemyHp: target.enemyMaxHp,
          enemyMaxHp: target.enemyMaxHp,
          turn: 1,
          roundStamp: Date.now(),
          partyIds: prev.partyIds,
          comboReady: true,
          autoBattle: duelAutoPref(),
          speed: 1,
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
          lastSkillText: `${prev.protagonist.name} draws their spirit blade against ${target.enemyName}!`,
          enemyWeakenPct: 0,
          battleLog: [
            `Engaged ${target.enemyName} inside ${target.name}. The duel fights itself; step in any time with Dodge or Martial Arts.`,
          ],
          outcome: "ongoing",
          postResolved: false,
        },
      };
    });
  };

  const handleBuyMerchantItem = (item: MerchantStockItem) => {
    setGame((prev) => {
      if (prev.stones < item.costStones) return prev;
      if (item.kind === "tool" && prev.lifeSkills.toolsOwned.includes(item.itemKey)) return prev;
      sound.harvest();
      const nextResources = { ...prev.resources };
      const nextHerbs = { ...prev.herbs };
      const nextSeeds = { ...prev.seeds };
      const nextPills = { ...prev.pills };
      const nextScrolls = { ...prev.scrolls };
      let nextDisc = prev.discoveredIds;

      if (item.kind === "resource") {
        const k = item.itemKey as ResourceKey;
        nextResources[k] = (nextResources[k] ?? 0) + item.qty;
        nextDisc = addDiscoveries(nextDisc, [`res:${k}`]);
      } else if (item.kind === "herb") {
        const k = item.itemKey as CropKey;
        nextHerbs[k] = (nextHerbs[k] ?? 0) + item.qty;
      } else if (item.kind === "seed") {
        const k = item.itemKey as CropKey;
        nextSeeds[k] = (nextSeeds[k] ?? 0) + item.qty;
      } else if (item.kind === "pill") {
        const k = item.itemKey as PillKey;
        nextPills[k] = (nextPills[k] ?? 0) + item.qty;
        nextDisc = addDiscoveries(nextDisc, [`pill:${k}`]);
      } else if (item.kind === "scroll") {
        const k = item.itemKey as ScrollKey;
        nextScrolls[k] = (nextScrolls[k] ?? 0) + item.qty;
        nextDisc = addDiscoveries(nextDisc, [`scroll:${k}`]);
      }

      let nextLife = prev.lifeSkills;
      if (item.kind === "tool") {
        const tool = getTool(item.itemKey);
        const cur = getTool(prev.lifeSkills.equippedTools[tool?.skill ?? "mining"]);
        const lvl = tool ? getIdleSkillLevel(prev.skillXp[tool.skill] ?? 0) : 0;
        nextLife = {
          ...prev.lifeSkills,
          toolsOwned: [...prev.lifeSkills.toolsOwned, item.itemKey],
          equippedTools:
            tool && (!cur || cur.tier < tool.tier) && lvl >= tool.reqSkill
              ? { ...prev.lifeSkills.equippedTools, [tool.skill]: tool.id }
              : prev.lifeSkills.equippedTools,
        };
        nextDisc = addDiscoveries(nextDisc, [`tool:${item.itemKey}`]);
      }

      return {
        ...prev,
        lifeSkills: nextLife,
        stones: prev.stones - item.costStones,
        resources: nextResources,
        herbs: nextHerbs,
        seeds: nextSeeds,
        pills: nextPills,
        scrolls: nextScrolls,
        discoveredIds: nextDisc,
        log: appendLog(
          prev.log,
          prev.day,
          `Purchased ${item.qty}x ${item.name} in ${getLocationDisplayName(prev.currentLocationId)}.`
        ),
      };
    });
  };

  const handleBuyCityRecipe = (cityId: string) => {
    const city = CITIES.find((c) => c.id === cityId);
    if (!city) return;
    setGame((prev) => {
      if (prev.currentLocationId !== cityId) return prev;
      if (prev.unlockedRecipes.includes(city.exclusiveRecipeId)) return prev;
      if (prev.stones < city.exclusiveRecipeCost) return prev;
      sound.breakthrough();
      const recipe = FORGE_RECIPES.find((r) => r.id === city.exclusiveRecipeId);
      return {
        ...prev,
        stones: prev.stones - city.exclusiveRecipeCost,
        unlockedRecipes: [...prev.unlockedRecipes, city.exclusiveRecipeId],
        log: appendLog(
          prev.log,
          prev.day,
          `Acquired exclusive Forge Blueprint [${recipe?.name ?? city.exclusiveRecipeId}] in ${city.name}!`
        ),
      };
    });
  };

  const handleToggleRealmOutpost = (realmId: string) => {
    setGame((prev) => {
      const unlocked =
        prev.conqueredRealms.includes(realmId) || Boolean(prev.realmStatus?.[realmId]);
      if (!unlocked || !REALM_OUTPOSTS[realmId]) return prev;
      const cur = prev.realmOutposts?.[realmId] ?? {
        active: false,
        progressMs: 0,
        totalCycles: 0,
      };
      const activeCount = Object.values(prev.realmOutposts ?? {}).filter(
        (o) => o?.active
      ).length;
      if (!cur.active && activeCount >= MAX_ACTIVE_OUTPOSTS) return prev;
      sound.harvest();
      return {
        ...prev,
        realmOutposts: {
          ...prev.realmOutposts,
          [realmId]: { ...cur, active: !cur.active },
        },
        log: appendLog(
          prev.log,
          prev.day,
          `${!cur.active ? "Activated" : "Paused"} resource gathering outpost in ${getLocationDisplayName(realmId)}.`
        ),
      };
    });
  };

  const handleStartCampaign = (realmId: string) => {
    const target = REALM_TARGETS.find((t) => t.id === realmId);
    if (!target) return;
    sound.meditate();
    setGame((prev) => {
      if (prev.activeCampaign || prev.activeCombat) return prev;
      if (!campaignCalled(prev, target)) return prev;
      // A conquered realm is patrolled, once a sect day (review: return campaigns paid in full without end).
      if (prev.conqueredRealms.includes(realmId) && prev.patrolDays?.[realmId] === prev.day) return prev;
      const rates = calculateEconomyRates(prev);
      const report = evaluateCampaignPrep(prev, target, combatLevel(prev));
      const march = campaignMarchStart(report);
      const stageLog: string[] = [
        ...(report.unpreparedRisk
          ? ["Ambush on the road! Marching underprepared, your vanguard arrives bruised and the foe emboldened."]
          : [`Expedition marched into ${target.name} (${report.ratingLabel}).`]),
        ...march.notes,
      ];
      return {
        ...prev,
        activeCampaign: {
          realmId,
          stageIndex: 0,
          preparedScore: report.score,
          unpreparedPenalty: report.unpreparedRisk,
          heroHpPct: march.heroHpPct,
          heroAtkBuffPct: 0,
          bossWeakenPct: march.bossWeakenPct,
          bonusStones: 0,
          stageLog,
        },
      };
    });
  };

  const handleLaunchCampaignBoss = () => {
    // Phase 8: no battles or expeditions while sealed in seclusion.
    if (inSeclusion(game)) return;
    setGame((prev) => {
      const camp = prev.activeCampaign;
      if (!camp || prev.activeCombat) return prev;
      const target = REALM_TARGETS.find((t) => t.id === camp.realmId);
      if (!target) return prev;
      const rates = calculateEconomyRates(prev);
      const maxHp = duelMaxHp(prev, rates);
      const startHp = Math.max(20, Math.round((maxHp * camp.heroHpPct) / 100));
      const enemyScale = 1 - camp.bossWeakenPct / 100;
      const enemyMaxHp = Math.max(80, Math.round(target.enemyMaxHp * enemyScale));
      sound.meditate();

      return {
        ...prev,
        activeCombat: {
          targetId: target.id,
          playerHp: startHp,
          playerMaxHp: maxHp,
          enemyHp: enemyMaxHp,
          enemyMaxHp,
          turn: 1,
          roundStamp: Date.now(),
          partyIds: prev.partyIds,
          comboReady: true,
          // The throne duel fights by itself; Manual takes command.
          autoBattle: true,
          speed: 1,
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
          lastSkillText: `${prev.protagonist.name} confronts ${target.enemyName} in the throne hall!`,
          enemyWeakenPct: Math.max(-0.2, Math.min(0.4, camp.bossWeakenPct / 100)),
          battleLog: [
            `You face ${target.enemyName} at last, with ${camp.heroHpPct}% of your strength left${enemyScale < 1 ? ` and the foe weakened to ${Math.round(enemyScale * 100)}%` : ""}.`,
          ],
          outcome: "ongoing",
          postResolved: false,
        },
      };
    });
  };

  const handleAbandonCampaign = () => {
    setGame((prev) => ({
      ...prev,
      activeCampaign: null,
      log: appendLog(prev.log, prev.day, "Withdrew expedition squad back to Cloudpeak Sect."),
    }));
  };

  const handleStartGroveCombat = (groveId: string) => {
    // Phase 8: no battles or expeditions while sealed in seclusion.
    if (inSeclusion(game)) return;
    const grove = findDuelTarget(groveId);
    if (!grove) return;
    sound.meditate();
    setGame((prev) => {
      if (prev.activeCombat) return prev;
      const rates = calculateEconomyRates(prev);
      const maxHp = duelMaxHp(prev, rates);
      return {
        ...prev,
        activeCombat: {
          targetId: groveId,
          mode: "grove",
          playerHp: maxHp,
          playerMaxHp: maxHp,
          enemyHp: grove.enemyMaxHp,
          enemyMaxHp: grove.enemyMaxHp,
          turn: 1,
          roundStamp: Date.now(),
          // Duels started from the Hunt tab (groves, guardians) take your hunting companion, if any: one
          // companion at most there, chosen in one place. Campaigns keep their party.
          partyIds: (() => {
            const c = huntCompanion(prev);
            return c ? [c.id] : [];
          })(),
          comboReady: true,
          autoBattle: duelAutoPref(),
          speed: 1,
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
          lastSkillText: `${prev.protagonist.name} stalks into ${grove.name} to duel ${grove.enemyName}!`,
          enemyWeakenPct: 0,
          battleLog: [
            `Entered ${grove.name} against ${grove.enemyName}! The duel fights itself; Dodge or Martial Arts give you an edge.`,
          ],
          outcome: "ongoing",
          postResolved: false,
        },
      };
    });
  };

  /** Manual mode: use a duel supply from the belt (`${kind}:${key}`; game/duelSupplies.ts). */
  const handleUseCombatItem = (supplyId: string) => {
    setGame((prev) => {
      const combat = prev.activeCombat;
      if (!combat || combat.outcome !== "ongoing") return prev;
      const [kind, key] = supplyId.split(":") as ["pill" | "scroll" | "dish", string];
      const supply = duelSupplyOf(kind, key, combat.playerMaxHp, prev);
      if (!supply || !duelRoomFor(supply.kind, combat.suppliesUsed)) return prev;
      const rates = calculateEconomyRates(prev);
      const used = spendDuelSupply(prev, supply, combat.playerMaxHp, huntProfile(prev, rates).atk, Date.now(), key === "qiPill" ? undefined : addPillToxicity);
      if (!used) return prev;
      const enemyName =
        combat.mode === "grove"
          ? findDuelTarget(combat.targetId)?.enemyName ?? "Beast"
          : REALM_TARGETS.find((t) => t.id === combat.targetId)?.enemyName ?? "Guardian";
      if (used.dmg > 0) sound.breakthrough();
      else sound.harvest();
      const maxHp = combat.playerMaxHp + used.maxHpGain;
      const nextEnemyHp = Math.max(0, combat.enemyHp - used.dmg);
      return {
        ...used.state,
        activeCombat: {
          ...combat,
          roundStamp: Date.now(),
          activeActorId: "protagonist",
          lastHealAmt: used.heal,
          lastHitDmg: used.dmg,
          lastEnemyDmg: 0,
          wasCrit: used.dmg > 0 && !supply.effect.siphon,
          lastPlayerDodged: false,
          lastActionKind: "item",
          lastSkillText: used.line,
          shielded: combat.shielded || used.shield,
          supplyWeakenPct: Math.max(combat.supplyWeakenPct ?? 0, used.weaken),
          suppliesUsed: { ...combat.suppliesUsed, [supply.kind]: (combat.suppliesUsed?.[supply.kind] ?? 0) + 1 },
          playerMaxHp: maxHp,
          playerHp: Math.min(maxHp, combat.playerHp + used.maxHpGain + used.heal),
          enemyHp: nextEnemyHp,
          outcome: nextEnemyHp <= 0 ? "victory" : "ongoing",
          battleLog: [...(nextEnemyHp <= 0 ? [`${enemyName} collapses!`] : []), used.line, ...combat.battleLog].slice(0, 12),
        },
      };
    });
  };

  const handleResolveGroveVictory = () => {
    setGame((prev) => {
      const combat = prev.activeCombat;
      if (!combat || combat.outcome !== "victory" || combat.mode !== "grove") return prev;
      const grove = findDuelTarget(combat.targetId);
      if (!grove) return { ...prev, activeCombat: null };

      sound.harvest();
      // The spoils the victory panel showed (game/groveSpoils.ts: the same seeded roll).
      const spoils = rollGroveSpoils(prev, combat);
      const stonesEarned = spoils?.stones ?? 0;
      const nextResources = { ...prev.resources };
      const gainedNotes: string[] = [];
      const discKeys: string[] = [`grove:${grove.id}`];
      for (const r of spoils?.resources ?? []) {
        nextResources[r.key] = (nextResources[r.key] ?? 0) + r.qty;
        gainedNotes.push(`${r.qty}x ${RESOURCES[r.key].name}`);
        discKeys.push(`res:${r.key}`);
      }
      let nextInv = prev.inventoryGear;
      let droppedGearName = "";
      if (spoils?.gear) {
        const gearItem = createGearInstance(spoils.gear.recipe, spoils.gear.rarity);
        nextInv = [gearItem, ...prev.inventoryGear];
        droppedGearName = ` + Found [${gearItem.rarity}] ${gearItem.name}!`;
        discKeys.push(`recipe:${spoils.gear.recipe.id}`);
      }
      // The materials fly into the loot feed as well.
      if (spoils?.resources.length) {
        const items = spoils.resources.map((r) => ({ type: "item" as const, kind: "resource" as const, key: r.key, name: RESOURCES[r.key].name, qty: r.qty }));
        window.setTimeout(() => showAcquisitions(items), 0);
      }

      queueRewardBurst("stones", stonesEarned, 0);
      const guardianWon = combat.targetId.startsWith("zoneboss_");
      // The duel taught you too: style and Iron Body XP (a guardian twice a grove's).
      const taught = awardDuelXp(prev, grove.recommendedPower, guardianWon ? 2 : 1);
      // A guardian felled for the 25th, 100th or 500th time: its mark, and the companion beside you remembers.
      const mark = guardianWon ? guardianMarkOnWin(prev, combat.targetId.slice("zoneboss_".length)) : null;
      let afterGuardian = guardianWon ? queueReactions(recordBossVictory(taught, combat.targetId), "guardianWon") : taught;
      if (mark) {
        afterGuardian = {
          ...afterGuardian,
          companions: mark.companionId
            ? afterGuardian.companions.map((c) => (c.id === mark.companionId ? { ...c, affection: clampStat(c.affection + mark.mark.bond) } : c))
            : afterGuardian.companions,
        };
        gainedNotes.push(`Guardian's Mark ${mark.mark.roman}`);
      }
      if (spoils?.cub) {
        afterGuardian = recordFinds(afterGuardian, [`cub:${spoils.cub}`], Date.now(), { companionId: huntCompanion(prev)?.id, creature: grove.enemyName }).state;
        gainedNotes.push(CUB_BY_ZONE.get(spoils.cub)?.name ?? "a cub");
      }
      // A guardian's keepsake fills its slot in the Collection Log (one already there sells for stones).
      let keepsakeStones = 0;
      if (spoils?.trophy) {
        const boss = findMonster(spoils.trophy)?.monster;
        const rec = recordFinds(afterGuardian, [`trophy:${spoils.trophy}`], Date.now(), { companionId: huntCompanion(prev)?.id, creature: boss?.name });
        afterGuardian = rec.state;
        if (rec.fresh.length === 0) keepsakeStones = Math.round(stonesEarned * 0.5);
        gainedNotes.push(TROPHIES[spoils.trophy]?.name ?? "a keepsake");
      }
      return {
        ...afterGuardian,
        stones: prev.stones + stonesEarned + keepsakeStones,
        resources: nextResources,
        inventoryGear: nextInv,
        counters: {
          ...prev.counters,
          groves: (prev.counters?.groves ?? 0) + 1,
        },
        discoveredIds: addDiscoveries(prev.discoveredIds, discKeys),
        activeCombat: null,
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "combat", 1),
        log: appendLog(
          afterGuardian.log,
          prev.day,
          `Cleared ${grove.name}: +${stonesEarned} Stones${
            gainedNotes.length > 0 ? `, ${gainedNotes.join(", ")}` : ""
          }${droppedGearName}`
        ),
      };
    });
  };

  const handleToggleAutoBattle = () => {
    const cur = game.activeCombat;
    if (cur) setDuelAutoPref(cur.autoBattle === false);
    setGame((prev) =>
      prev.activeCombat
        ? {
            ...prev,
            activeCombat: {
              ...prev.activeCombat,
              autoBattle: prev.activeCombat.autoBattle === false,
            },
          }
        : prev
    );
  };

  const handleToggleCombatSpeed = () => {
    setGame((prev) =>
      prev.activeCombat
        ? {
            ...prev,
            activeCombat: {
              ...prev.activeCombat,
              speed: (prev.activeCombat.speed ?? 1) === 1 ? 2 : 1,
            },
          }
        : prev
    );
  };

  const handleStartMission = (missionId: string) => {
    // Phase 8: no battles or expeditions while sealed in seclusion.
    if (inSeclusion(game)) return;
    const def = TRAINING_MISSIONS.find((m) => m.id === missionId);
    if (!def) return;
    sound.meditate();
    setGame((prev) => {
      const busy = new Set([
        ...prev.activeMissions.flatMap((m) => m.companionIds),
        // Away on a secret-realm expedition.
        ...(prev.expeditions?.active?.squad ?? []),
      ]);
      const available = prev.companions.filter(
        (c) =>
          c.recruited &&
          !c.staysInDomain &&
          !busy.has(c.id) &&
          !prev.partyIds.includes(c.id)
      );
      if (available.length === 0) return prev;
      const supplies = { pills: def.supplies?.pills, scrolls: def.supplies?.scrolls };
      if (!canPay(prev, supplies)) return prev;
      const chosen = available.slice(0, 2).map((c) => c.id);
      const rates = calculateEconomyRates(prev);
      if (def.minPower && rates.playerPower < def.minPower) return prev;
      const durationMs = Math.round(def.durationSec * rates.missionTimeMult * 1000);

      return {
        ...payCost(prev, supplies),
        activeMissions: [
          ...prev.activeMissions,
          {
            missionId,
            companionIds: chosen,
            endTime: Date.now() + durationMs,
          },
        ],
        log: appendLog(
          prev.log,
          prev.day,
          `Dispatched ${chosen.length} companion(s) to ${def.name}.`
        ),
      };
    });
  };

  const handleClaimMission = (missionIndex: number) => {
    sound.harvest();
    setGame((prev) => {
      const mission = prev.activeMissions[missionIndex];
      if (!mission || Date.now() < mission.endTime) return prev;
      const def = TRAINING_MISSIONS.find((m) => m.id === mission.missionId);
      if (!def) return prev;

      const rates = calculateEconomyRates(prev);
      const stonesEarned = Math.round(def.rewardStones * rates.skillBonuses.missionLootMult);
      const grassEarned = Math.round(def.rewardGrass * rates.skillBonuses.missionLootMult);
      const fameEarned = Math.round(def.rewardFame * rates.skillBonuses.fameMult);

      const nextHerbs = {
        ...prev.herbs,
        grass: prev.herbs.grass + grassEarned,
      };
      if (def.rewardSpecialHerb) {
        nextHerbs[def.rewardSpecialHerb.key] += def.rewardSpecialHerb.count;
      }

      const totalHerbReward = grassEarned + (def.rewardSpecialHerb?.count ?? 0);
      queueRewardBurst("stones", stonesEarned, 0);
      queueRewardBurst("herbs", totalHerbReward, 110);

      return {
        ...prev,
        stones: prev.stones + stonesEarned,
        herbs: nextHerbs,
        fame: { ...prev.fame, renown: prev.fame.renown + fameEarned },
        activeMissions: prev.activeMissions.filter((_, idx) => idx !== missionIndex),
        companions: prev.companions.map((c) => {
          if (!mission.companionIds.includes(c.id)) return c;
          const next = {
            ...c,
            level: c.level + 1,
            trust: clampStat(c.trust + 4),
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "combat", 1),
        log: appendLog(
          prev.log,
          prev.day,
          `Expedition returned from ${def.name} (+${stonesEarned} Stones, +${grassEarned} Herbs).`
        ),
      };
    });
  };

  const handleReapDomainBenefit = (realmId: string) => {
    const now = Date.now();
    const target = REALM_TARGETS.find((t) => t.id === realmId);
    if (!target) return;
    setGame((prev) => {
      const rStatus = prev.realmStatus[realmId];
      if (rStatus !== "allied" && rStatus !== "dominated") return prev;
      if ((prev.domainBenefitCooldowns[realmId] ?? 0) > now) return prev;

      sound.harvest();
      const rates = calculateEconomyRates(prev);
      const scale = rates.skillBonuses.domainBonusMult;
      // A tribute, not a tap (audit, Dec 2026: every 90 s it gave ~24x idle Qi and skipped whole realms).
      const cooldownMs = domainTributeCooldownMs(rates.skillBonuses.domainCooldownReductionSec);

      // Stones keep pace with the sect's income (half an hour of it); a little Qi; herbs sized for the long wait.
      const stonesGift = Math.round(Math.max(target.rewardStones * 3, rates.stonesPerSec * 1800) * scale);
      const qiGift = qiFromPct(prev, DOMAIN_TRIBUTE_QI_PCT * scale);
      const nextHerbs = { ...prev.herbs };
      const nextPills = { ...prev.pills };
      let extraText = "";
      const n = (base: number) => Math.round(base * 5 * scale);

      if (realmId === "azure_mist_valley") {
        nextHerbs.grass += n(4);
        extraText = `+${n(4)} Spirit Grass`;
      } else if (realmId === "crimson_lotus_gorge") {
        nextHerbs.orchid += n(2);
        nextPills.lotusIncense += 1;
        extraText = `+${n(2)} Blood Orchids, +1 Velvet Incense`;
      } else if (realmId === "jade_merchant_city") {
        extraText = `+${n(6)} Court Influence`;
      } else if (realmId === "emerald_bamboo_sanctuary") {
        nextHerbs.lotus += n(2);
        nextPills.breakPill += 1;
        extraText = `+${n(2)} Jade Lotuses, +1 Breakthrough Elixir`;
      } else if (realmId === "frostveil_domain") {
        nextHerbs.lotus += n(2);
        extraText = `+${n(2)} Jade Lotuses & Astral Qi`;
      } else if (realmId === "ashen_blade_wastes") {
        nextHerbs.orchid += n(3);
        nextPills.demonPill += 1;
        extraText = `+${n(3)} Orchids, +1 Blood-Marrow Pill`;
      } else if (realmId === "velvet_abyss_citadel") {
        nextPills.lotusIncense += 1;
        nextPills.demonPill += 1;
        extraText = "+1 Velvet Incense, +1 Blood-Marrow Pill";
      } else {
        nextPills.tribulationPill += 1;
        extraText = "+1 Heaven-Defying Pill";
      }

      queueRewardBurst("stones", stonesGift, 0);
      queueRewardBurst("qi", qiGift, 110);

      return {
        ...prev,
        stones: prev.stones + stonesGift,
        ...qiGainFields(prev, qiGift),
        herbs: nextHerbs,
        pills: nextPills,
        fame:
          realmId === "jade_merchant_city"
            ? { ...prev.fame, influence: prev.fame.influence + Math.round(30 * scale) }
            : prev.fame,
        domainBenefitCooldowns: {
          ...prev.domainBenefitCooldowns,
          [realmId]: now + cooldownMs,
        },
        companions: prev.companions.map((c) => {
          if (c.id !== target.linkedCompanionId) return c;
          const next = {
            ...c,
            affection: clampStat(c.affection + 3),
            trust: clampStat(c.trust + 2),
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        log: appendLog(
          prev.log,
          prev.day,
          `Visited ${target.rulerName}'s Domain Sanctuary (+${stonesGift} Stones, +${qiGift} Qi, ${extraText}).`
        ),
      };
    });
  };

  return {
    handleTogglePartyMember,
    handleStartCombat,
    handleBuyMerchantItem,
    handleBuyCityRecipe,
    handleToggleRealmOutpost,
    handleStartCampaign,
    handleLaunchCampaignBoss,
    handleAbandonCampaign,
    handleStartGroveCombat,
    handleUseCombatItem,
    handleResolveGroveVictory,
    handleToggleAutoBattle,
    handleToggleCombatSpeed,
    handleStartMission,
    handleClaimMission,
    handleReapDomainBenefit,
  };
}
