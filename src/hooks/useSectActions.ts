// Sect actions moved out of App.tsx unchanged. Each handler only needs the game state.

import type { GearRarity } from "../types/game";
import { setAutoSmelt } from "../game/standingOrders";
import { STONE_MINUTES, incomeStones } from "../game/incomeStones";
import { withBond } from "../game/bond";
import { canWear } from "../game/martialEngine";
import { BUILDINGS, COSTUMES, CROPS, PILLS, REALMS, calculateEconomyRates, computeRomanceStage, isCostumeEligible } from "../data/gameData";
import { BREAKTHROUGH_TUNING } from "../data/breakthrough";
import { rememberGift } from "../game/giftKnowledge";
import { bestCompanionLoadout, smartHeroLoadout, wearSetLoadout } from "../data/martial/autoEquip";
import { setName } from "../game/gearSets";
import { getMartial } from "../game/martialEngine";
import { claimBounty, refillBounties, swapBounty } from "../game/bounties";
import type { EquipPos, GearAffixStat, GearInstance } from "../types/game";
import { FORGE_RECIPES, GATHERING_NODES, SCROLL_RECIPES, getIdleSkillLevel, isCompanionFavoredGear } from "../data/craftingData";
import { fuseAllWithPieces, fuseGear, fuseOutcome, settleMade, smeltGear, toggleGearLock } from "../game/gearSmelt";
import { breakDownGear, passTemper, rerollHolding, temperGear } from "../game/refinery";
import { rerollGear, upgradeGear } from "../game/reforge";
import { emitFuseCelebration } from "../components/skills/craftLoot";
import { CropKey, EquipSlot, PillKey, ResourceKey, ScrollKey, SectStyleId, StewardStationId } from "../types/game";
import { sound } from "../utils/sound";
import { GARDEN_TUNING, emptyPlot, getSoilUpgrade, harvestPlot } from "../data/garden";
import { canPay, generateHallPetition, rememberPetition, getBuildingUpgradeCost, getCompanionHallFit, payCost } from "../data/sectBuildings";
import { MinigameResult } from "../components/minigames/types";
import { ACTION_TUNING, brewDurationMs, buildDurationMs, createJob, buildJobs, forgeDurationMs, hallBuildFactor, hurryBuildCost, scribeDurationMs, stationFull, nextJobStart } from "../data/timedActions";
import { startStudy, stopStudy } from "../game/study";
import { consumePills, useTalismans } from "../game/consumables";
import { TRAINING_RULES, withBattleXp } from "../game/training";
import { formatNum } from "../utils/formatNum";
import type { GameState } from "../types/game";
import type { Dispatch, SetStateAction } from "react";
import { DAILY_GIFT_LIMIT, clampStat, appendLog, advanceQuestProgress, queueRewardBurst } from "../game/engine";
import { tallyGains } from "../game/itemTally";
import { hireCrew, queueBuild, startBuild, unqueueBuild } from "../game/buildQueue";
import { applyConsumableEffect, canPlantCrop, gainFarmingHarvest, startCraft, startGathering } from "../game/skillsEngine";
import { addPillToxicity, gainQi, grantFreeAcupoints, pillStrength, qiFromPct, qiGainFields } from "../game/cultivationEngine";

/** Character › Bag: what to do with spare gear. */
export interface GearCareActions {
  smelt: (uids: string[]) => void;
  /** Smelt spares up to this grade by itself (null: never). */
  setAutoSmelt: (upTo: GearRarity | null) => void;
  /** The piece it made (null: these three can't fuse). */
  fuse: (uids: string[]) => GearInstance | null;
  fuseAll: () => GearInstance[];
  toggleLock: (uid: string) => void;
  /** The Forge's Refinery (game/refinery.ts, reforge.ts). */
  temper: (uid: string) => void;
  reforge: (uid: string, mode: "reroll" | "upgrade") => void;
  rerollHolding: (uid: string, hold: GearAffixStat) => void;
  passTemper: (fromUid: string, toUid: string) => void;
  breakDown: (uids: string[]) => void;
}

export function useSectActions(
  game: GameState,
  setGame: Dispatch<SetStateAction<GameState>>
) {
  void game;
  /** Raise a hall's next level; when the work cannot start at once (builders busy, materials short) the hall joins
   *  their queue (game/buildQueue.ts). */
  const handleUpgradeBuilding = (buildingId: string) => {
    setGame((prev) => {
      const started = startBuild(prev, buildingId);
      const next = started !== prev ? started : queueBuild(prev, buildingId);
      if (next !== prev) sound.meditate();
      return next;
    });
  };

  /** Take a hall off the builders' queue. */
  const handleUnqueueBuild = (buildingId: string) => {
    setGame((prev) => unqueueBuild(prev, buildingId));
  };

  /** Hire another crew of builders for good (game/buildQueue.ts CREW_COSTS). */
  const handleHireCrew = () => {
    setGame((prev) => {
      const next = hireCrew(prev);
      if (next !== prev) sound.breakthrough();
      return next;
    });
  };

  /** Pay the builders to finish a running build now (data/timedActions.ts hurryBuildCost). */
  const handleHurryBuild = (jobId: string) => {
    setGame((prev) => {
      const job = buildJobs(prev).find((j) => j.id === jobId);
      const now = Date.now();
      if (!job || job.endsAt <= now) return prev;
      const cost = hurryBuildCost(job, calculateEconomyRates(prev).stonesPerSec, now, (prev.buildings?.[job.targetId] ?? 0) + 1);
      if (prev.stones < cost) return prev;
      sound.harvest();
      return {
        ...prev,
        stones: prev.stones - cost,
        jobs: (prev.jobs ?? []).map((j) => (j.id === job.id ? { ...j, endsAt: now, durationMs: Math.max(1, now - j.startedAt) } : j)),
        log: appendLog(prev.log, prev.day, `Paid the builders ${cost.toLocaleString()} stones to finish ${job.label} at once.`),
      };
    });
  };

  const handleChangeSectStyle = (style: SectStyleId) => {
    sound.harvest();
    setGame((prev) => ({
      ...prev,
      sectStyle: style,
      log: appendLog(prev.log, prev.day, `Refurbished Cloudpeak Sect architecture.`),
    }));
  };

  const handleSelectSeed = (key: CropKey) => {
    setGame((prev) => (canPlantCrop(prev, key) ? { ...prev, selectedSeed: key } : prev));
  };

  const handleBuySeed = (key: CropKey) => {
    const crop = CROPS[key];
    setGame((prev) => {
      if (prev.stones < crop.cost || !canPlantCrop(prev, key)) return prev;
      return {
        ...prev,
        stones: prev.stones - crop.cost,
        seeds: { ...prev.seeds, [key]: (prev.seeds[key] ?? 0) + 1 },
        log: appendLog(prev.log, prev.day, `Purchased 1 ${crop.name} seed.`),
      };
    });
  };

  const handleTendGarden = (result: MinigameResult) => {
    if (result.quality < GARDEN_TUNING.minCareToCount) return;
    const now = Date.now();
    sound.harvest();
    setGame((prev) => {
      let tended = 0;
      const plots = prev.plots.map((p) => {
        if (!p.crop || p.watered || now >= p.endTime) return p;
        tended += 1;
        return {
          ...p,
          watered: true,
          care: Math.max(0, Math.min(1, result.quality)),
          bonusYield: undefined,
          // A won tend raises the harvest one grade (Gemini C1: tending must be worth playing).
          ...(result.success ? { handTended: true } : {}),
          endTime: result.success
            ? now + Math.floor((p.endTime - now) / ACTION_TUNING.gardenTendSpeed)
            : p.endTime,
        };
      });
      if (tended === 0) return prev;
      return {
        ...prev,
        plots,
        log: appendLog(
          prev.log,
          prev.day,
          `Tended ${tended} herb plot(s) (care ${Math.round(result.quality * 100)}%).`
        ),
      };
    });
  };

  const handleHarvestAllPlots = () => {
    const now = Date.now();
    sound.harvest();
    setGame((prev) => {
      const rates = calculateEconomyRates(prev);
      const terraceLvl = prev.buildings.herb_terrace ?? 0;
      const doubleChance = Math.min(
        0.95,
        0.25 + terraceLvl * 0.12 + rates.skillBonuses.doubleHarvestBonus
      );
      const nextHerbs = { ...prev.herbs };
      const nextSeeds = { ...prev.seeds };
      let lotusGain = 0;
      let orchidGain = 0;
      let harvestedTotal = 0;
      let herbTotal = 0;
      let seedTotal = 0;
      const harvests: { crop: CropKey; grade?: string }[] = [];
      const nextPlots = prev.plots.map((p) => {
        if (!p.crop || now < p.endTime) return p;
        harvestedTotal += 1;
        const res = harvestPlot(p, terraceLvl, doubleChance);
        if (res) {
          harvests.push({ crop: res.crop, grade: res.grade });
          nextHerbs[res.crop] = (nextHerbs[res.crop] ?? 0) + res.herbs;
          nextSeeds[res.crop] = (nextSeeds[res.crop] ?? 0) + res.seedBack;
          herbTotal += res.herbs;
          seedTotal += res.seedBack;
        }
        if (p.crop === "lotus") lotusGain += 2;
        if (p.crop === "orchid") orchidGain += 2;
        return emptyPlot(p);
      });
      if (harvestedTotal === 0) return prev;
      queueRewardBurst("herbs", herbTotal, 0);
      const trained = gainFarmingHarvest(prev, harvests);
      // Counted toward each herb's lore, as a single hand harvest is (it was missing here).
      return tallyGains(prev, {
        ...trained,
        herbs: nextHerbs,
        seeds: nextSeeds,
        righteous: prev.righteous + lotusGain,
        demon: prev.demon + orchidGain,
        plots: nextPlots,
        counters: {
          ...prev.counters,
          harvested: (prev.counters?.harvested ?? 0) + harvestedTotal,
        },
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "harvest", harvestedTotal),
        log: appendLog(
          trained.log,
          prev.day,
          `Harvested ${harvestedTotal} plot(s): +${herbTotal} herbs${seedTotal > 0 ? `, +${seedTotal} seeds back` : ""}.`
        ),
      });
    });
  };

  const handleUpgradeSoil = (index: number) => {
    setGame((prev) => {
      const plot = prev.plots[index];
      if (!plot) return prev;
      const up = getSoilUpgrade(plot.level ?? 0);
      if (!up || (prev.buildings.herb_terrace ?? 0) < up.reqTerrace) return prev;
      const cost = { stones: up.stones, resources: up.materials };
      if (!canPay(prev, cost)) return prev;
      sound.harvest();
      return {
        ...payCost(prev, cost),
        plots: prev.plots.map((p, i) => (i === index ? { ...p, level: up.level } : p)),
        log: appendLog(prev.log, prev.day, `Plot ${index + 1} soil improved to ${up.label} (Lv.${up.level}).`),
      };
    });
  };

  // A study is an order of rounds at the Archive's desk (game/study.ts).
  const handleStartStudy = (studyId: string, rounds = 1) => {
    setGame((prev) => {
      const next = startStudy(prev, studyId, rounds);
      if (next !== prev) sound.meditate();
      return next;
    });
  };
  const handleStopStudy = (jobId: string) => setGame((prev) => stopStudy(prev, jobId));

  const handleBrewPill = (type: PillKey, count = 1) => {
    setGame((prev) => {
      const next = startCraft(prev, "alchemy", type, count);
      if (!next) return prev;
      sound.meditate();
      return next;
    });
  };

  // One pill, or several at once (game/consumables.ts): what they brought is shown once.
  const handleConsumePill = (type: PillKey, count = 1) => {
    setGame((prev) => {
      const r = consumePills(prev, type, count);
      if (!r) return prev;
      sound.meditate();
      if (r.qi > 0) queueRewardBurst("qi", r.qi, 0);
      if (r.insight > 0) queueRewardBurst("insight", r.insight, 100);
      return r.state;
    });
  };

  const handleToggleAutoScrolls = () => {
    setGame((prev) =>
      prev.activeCombat
        ? {
            ...prev,
            activeCombat: {
              ...prev.activeCombat,
              autoUseScrolls: prev.activeCombat.autoUseScrolls === false,
            },
          }
        : prev
    );
  };

  const handleGiftPill = (companionId: string) => {
    setGame((prev) => {
      if (prev.pills.qiPill <= 0) return prev;
      const gifted = prev.companions.find((c) => c.id === companionId);
      if (!gifted) return prev;

      const giftQuota = prev.companionGiftQuota?.[companionId];
      const usedToday = giftQuota && giftQuota.day === prev.day ? giftQuota.count : 0;
      if (usedToday >= DAILY_GIFT_LIMIT) return prev;

      sound.harvest();
      const rates = calculateEconomyRates(prev);
      const affGain = Math.max(1, Math.min(3, Math.round(2 * rates.skillBonuses.affectionMult)));
      const jealGain = Math.max(1, Math.round(2 * rates.skillBonuses.jealousyMult));

      const nextCompanions = prev.companions.map((c) => {
        if (c.id === companionId) {
          const next = {
            ...withBond(c, { affection: affGain, trust: 2 }),
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }
        if (c.recruited && c.gender === "female" && c.affection >= 20) {
          const next = { ...c, jealousy: clampStat(c.jealousy + jealGain) };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }
        return c;
      });

      return {
        ...rememberGift(prev, companionId, "qiPill"),
        pills: { ...prev.pills, qiPill: prev.pills.qiPill - 1 },
        companionGiftQuota: {
          ...(prev.companionGiftQuota ?? {}),
          [companionId]: { day: prev.day, count: usedToday + 1 },
        },
        companions: nextCompanions,
        log: appendLog(
          prev.log,
          prev.day,
          `Gifted a Spirit Qi Pill to ${gifted.name} (+${affGain} ${gifted.gender === "male" ? "Brotherhood" : "Affection"}, +2 Trust · ${usedToday + 1}/${DAILY_GIFT_LIMIT} gifts today).`
        ),
      };
    });
  };

  const handleEquipCostume = (costumeId: string) => {
    const costume = COSTUMES.find((c) => c.id === costumeId);
    if (!costume) return;
    sound.harvest();
    setGame((prev) => {
      const alreadyUnlocked = prev.protagonist.unlockedCostumes.includes(costumeId);
      const eligible = isCostumeEligible(costumeId, prev);
      if (!alreadyUnlocked && !eligible) return prev;
      const nextUnlocked = alreadyUnlocked
        ? prev.protagonist.unlockedCostumes
        : [...prev.protagonist.unlockedCostumes, costumeId];
      return {
        ...prev,
        protagonist: {
          ...prev.protagonist,
          equippedCostumeId: costumeId,
          // A look keeps the blessing of the blessed outfit worn before it.
          blessingCostumeId: costume.cosmetic
            ? prev.protagonist.blessingCostumeId ?? (prev.protagonist.equippedCostumeId.startsWith("wardrobe_") ? undefined : prev.protagonist.equippedCostumeId)
            : costumeId,
          unlockedCostumes: nextUnlocked,
        },
        log: appendLog(
          prev.log,
          prev.day,
          alreadyUnlocked
            ? `Changed into the ${costume.name}.`
            : costume.firstThought
              ? `Unlocked the ${costume.name}. “${costume.firstThought}”`
              : `Unlocked & donned ${costume.name}!`
        ),
      };
    });
  };

  const handleStartGather = (nodeId: string) => {
    setGame((prev) => {
      const next = startGathering(prev, nodeId);
      if (!next) return prev;
      sound.meditate();
      return next;
    });
  };

  const handleStopGather = () => {
    setGame((prev) => ({
      ...prev,
      activeTask: null,
    }));
  };

  const handleAssignSteward = (
    station: StewardStationId,
    companionId: string | null
  ) => {
    sound.harvest();
    setGame((prev) => {
      const nextStewards = { ...prev.stewards };
      if (companionId) {
        (Object.keys(nextStewards) as StewardStationId[]).forEach((k) => {
          if (nextStewards[k] === companionId) delete nextStewards[k];
        });
        nextStewards[station] = companionId;
      } else {
        delete nextStewards[station];
      }
      return {
        ...prev,
        stewards: nextStewards,
      };
    });
  };

  const handleForgeItem = (recipeId: string, count = 1) => {
    setGame((prev) => {
      const next = startCraft(prev, "forge", recipeId, count);
      if (!next) return prev;
      sound.meditate();
      return next;
    });
  };

  const handleEquipProtagonist = (slot: EquipPos, uid: string | null) => {
    sound.harvest();
    setGame((prev) => {
      const nextProtoGear = { ...prev.protagonistGear };
      const nextCompGear = { ...prev.companionGear };
      if (uid) {
        // A piece above your level waits (the Martial overhaul's gear tiers).
        const piece = prev.inventoryGear.find((g) => g.uid === uid);
        if (piece && !canWear(prev, piece)) return prev;
        // Unequip from any companion holding it first, and from your other ring finger.
        Object.keys(nextCompGear).forEach((cid) => {
          const cs = nextCompGear[cid] ?? {};
          if (Object.values(cs).includes(uid)) {
            nextCompGear[cid] = Object.fromEntries(Object.entries(cs).filter(([, v]) => v !== uid));
          }
        });
        (Object.keys(nextProtoGear) as EquipPos[]).forEach((p) => {
          if (nextProtoGear[p] === uid) delete nextProtoGear[p];
        });
        nextProtoGear[slot] = uid;
      } else {
        delete nextProtoGear[slot];
      }
      return {
        ...prev,
        protagonistGear: nextProtoGear,
        companionGear: nextCompGear,
      };
    });
  };

  /** Your strongest gear in every slot for your current fighting style. */
  const handleAutoEquipHero = () => {
    sound.harvest();
    setGame((prev) => {
      const best = smartHeroLoadout(prev, getMartial(prev).style);
      return {
        ...prev,
        protagonistGear: best,
        log: appendLog(prev.log, prev.day, `Auto-equipped your strongest gear (${Object.keys(best).length} pieces).`),
      };
    });
  };

  /** Put on a set's pieces you own, up to its best bonus within reach (Character › Hero, Sets). */
  const handleWearSet = (key: string) => {
    sound.harvest();
    setGame((prev) => ({
      ...prev,
      protagonistGear: wearSetLoadout(prev, getMartial(prev).style, key),
      log: appendLog(prev.log, prev.day, `Put on the ${setName(key)}.`),
    }));
  };

  /** One companion's strongest weapon, robe and pendant from what nobody else wears. */
  const handleAutoEquipCompanion = (companionId: string) => {
    sound.harvest();
    setGame((prev) => {
      const comp = prev.companions.find((c) => c.id === companionId);
      if (!comp) return prev;
      const best = bestCompanionLoadout(prev, comp);
      return {
        ...prev,
        companionGear: { ...prev.companionGear, [companionId]: best },
        log: appendLog(prev.log, prev.day, `${comp.name} put on the best gear in the vault.`),
      };
    });
  };

  const handleEquipCompanion = (
    companionId: string,
    slot: EquipSlot,
    uid: string | null
  ) => {
    sound.harvest();
    setGame((prev) => {
      const nextProtoGear = { ...prev.protagonistGear };
      const nextCompGear = { ...prev.companionGear };
      let favoredMsg = "";
      let nextCompanions = prev.companions;

      if (uid) {
        if (nextProtoGear[slot] === uid) delete nextProtoGear[slot];
        Object.keys(nextCompGear).forEach((cid) => {
          if (nextCompGear[cid]?.[slot] === uid) {
            nextCompGear[cid] = { ...nextCompGear[cid], [slot]: undefined };
          }
        });
        nextCompGear[companionId] = {
          ...(nextCompGear[companionId] ?? {}),
          [slot]: uid,
        };

        const item = prev.inventoryGear.find((g) => g.uid === uid);
        const comp = prev.companions.find((c) => c.id === companionId);
        if (item && comp && isCompanionFavoredGear(comp, item)) {
          favoredMsg = ` (${comp.name} delights in this favored gear: +2 Affection!)`;
          nextCompanions = prev.companions.map((c) => {
            if (c.id !== companionId) return c;
            const updated = withBond(c, { affection: 2 });
            updated.romanceStage = computeRomanceStage(updated);
            return updated;
          });
        }
      } else if (nextCompGear[companionId]) {
        nextCompGear[companionId] = {
          ...nextCompGear[companionId],
          [slot]: undefined,
        };
      }

      return {
        ...prev,
        protagonistGear: nextProtoGear,
        companionGear: nextCompGear,
        companions: nextCompanions,
        log: favoredMsg
          ? appendLog(prev.log, prev.day, `Equipped gear${favoredMsg}`)
          : prev.log,
      };
    });
  };

  const handleTemperGear = (uid: string) => {
    sound.harvest();
    setGame((prev) => temperGear(prev, uid));
  };

  // Spare gear: smelt it down, fuse three alike into a finer one, or keep it (game/gearSmelt.ts).
  const gearCare: GearCareActions = {
    smelt: (uids) => {
      sound.harvest();
      setGame((prev) => smeltGear(prev, uids));
    },
    setAutoSmelt: (upTo) => setGame((prev) => setAutoSmelt(prev, upTo)),
    // A fuse that makes an Earth-grade piece or better gets the forge's grade moment (craftLoot.ts).
    // They hand back what was made, for the anvil to show.
    fuse: (uids) => {
      sound.meditate();
      const made = fuseOutcome(game, uids);
      if (!made) return null;
      setGame((prev) => settleMade(fuseGear(prev, uids), [made]));
      emitFuseCelebration([made]);
      return made;
    },
    fuseAll: () => {
      sound.meditate();
      const { pieces } = fuseAllWithPieces(game);
      setGame((prev) => settleMade(fuseAllWithPieces(prev).state, pieces));
      emitFuseCelebration(pieces);
      return pieces;
    },
    toggleLock: (uid) => setGame((prev) => toggleGearLock(prev, uid)),
    temper: (uid) => handleTemperGear(uid),
    // Raising a piece's grade gets the forge's grade moment, as a fuse does.
    reforge: (uid, mode) => {
      sound.meditate();
      if (mode === "upgrade") {
        const raised = upgradeGear(game, uid).inventoryGear.find((g) => g.uid === uid);
        setGame((prev) => upgradeGear(prev, uid));
        const before = game.inventoryGear.find((g) => g.uid === uid);
        if (raised && before && raised.rarity !== before.rarity) emitFuseCelebration([raised]);
      } else setGame((prev) => rerollGear(prev, uid));
    },
    rerollHolding: (uid, hold) => {
      sound.meditate();
      setGame((prev) => rerollHolding(prev, uid, hold));
    },
    passTemper: (fromUid, toUid) => {
      sound.meditate();
      setGame((prev) => passTemper(prev, fromUid, toUid));
    },
    breakDown: (uids) => {
      sound.harvest();
      setGame((prev) => breakDownGear(prev, uids));
    },
  };

  const handleScribeScroll = (key: ScrollKey, count = 1) => {
    setGame((prev) => {
      const next = startCraft(prev, "scribe", key, count);
      if (!next) return prev;
      sound.meditate();
      return next;
    });
  };

  // A talisman used by hand, one or several at once (game/consumables.ts); the manual is given to a companion.
  const handleUseUtilityScroll = (key: ScrollKey, companionId?: string, count = 1) => {
    setGame((prev) => {
      if ((prev.scrolls[key] ?? 0) <= 0) return prev;
      sound.breakthrough();
      if (key === "companionManual" && companionId) {
        const target = prev.companions.find((c) => c.id === companionId);
        if (!target) return prev;
        return {
          ...prev,
          scrolls: {
            ...prev.scrolls,
            companionManual: prev.scrolls.companionManual - 1,
          },
          companions: prev.companions.map((c) => {
            if (c.id !== companionId) return c;
            // Battle experience on the hunt's levels, never a flat level (game/training.ts).
            const next = {
              ...withBattleXp(c, TRAINING_RULES.manualXp),
              affection: clampStat(c.affection + 6),
              trust: clampStat(c.trust + 5),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }),
          log: appendLog(
            prev.log,
            prev.day,
            `Bestowed Dao-Heart Cultivation Manual on ${target.name} (+${formatNum(TRAINING_RULES.manualXp)} battle experience${
              withBattleXp(target, TRAINING_RULES.manualXp).level > target.level ? `, Lv.${withBattleXp(target, TRAINING_RULES.manualXp).level}` : ""
            }, +6 ${target.gender === "male" ? "Brotherhood" : "Affection"}, +5 Trust).`
          ),
        };
      }
      if (key === "companionManual") return prev;
      const r = useTalismans(prev, key, count);
      if (!r) return prev;
      if (r.qi > 0) queueRewardBurst("qi", r.qi, 0);
      if (r.insight > 0) queueRewardBurst("insight", r.insight, 110);
      return r.state;
    });
  };

  const handleAssignBuildingMaster = (
    buildingId: string,
    companionId: string | null,
    mode: "asked" | "ordered" = "asked"
  ) => {
    setGame((prev) => {
      const def = BUILDINGS.find((b) => b.id === buildingId);
      if (!def) return prev;
      const nextMasters = { ...(prev.buildingMasters ?? {}) };

      if (!companionId) {
        delete nextMasters[buildingId];
        return {
          ...prev,
          buildingMasters: nextMasters,
          log: appendLog(prev.log, prev.day, `Cleared Hall Master assignment for ${def.name}.`),
        };
      }

      const comp = prev.companions.find((c) => c.id === companionId && c.recruited);
      if (!comp) return prev;

      // If this companion was overseeing another hall, swap or vacate their previous post
      const prevOccupiedHall = Object.entries(nextMasters).find(
        ([bId, m]) => bId !== buildingId && m?.companionId === companionId
      )?.[0];
      const existingInTarget = nextMasters[buildingId];
      if (prevOccupiedHall) {
        if (existingInTarget?.companionId) {
          nextMasters[prevOccupiedHall] = existingInTarget;
        } else {
          delete nextMasters[prevOccupiedHall];
        }
      }

      const alreadySame =
        existingInTarget?.companionId === companionId && existingInTarget?.mode === mode;
      if (alreadySame) return prev;

      nextMasters[buildingId] = {
        companionId,
        mode,
        assignedDay: prev.day,
      };

      sound.harvest();
      const fit = getCompanionHallFit(comp, buildingId, mode, Math.max(1, prev.buildings[buildingId] ?? 1));
      // The bond and alignment reward comes with a companion's first appointment to a hall; moving her about or
      // switching between asking and decree only changes what the hall gets (review: reassigning paid every time).
      const pairKey = `${buildingId}:${companionId}`;
      const firstTime = !(prev.hallAppointments ?? []).includes(pairKey);

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== companionId || !firstTime) return c;
        const updated =
          mode === "ordered"
            ? {
                ...c,
                awe: clampStat(c.awe + 6),
                corruption: clampStat(c.corruption + 4),
              }
            : {
                ...withBond(c, { affection: 5, trust: 5 }),
              };
        updated.romanceStage = computeRomanceStage(updated);
        return updated;
      });

      return {
        ...prev,
        buildingMasters: nextMasters,
        companions: nextCompanions,
        hallAppointments: firstTime ? [...(prev.hallAppointments ?? []), pairKey] : prev.hallAppointments,
        righteous: prev.righteous + (firstTime && mode === "asked" ? 3 : 0),
        demon: prev.demon + (firstTime && mode === "ordered" ? 4 : 0),
        log: appendLog(
          prev.log,
          prev.day,
          mode === "ordered"
            ? `Ordered ${comp.name} by Sovereign Decree to oversee ${def.name} (${fit.specialtyTitle} · Tier ${fit.tier}: ${fit.effectLabel}).`
            : `Asked ${comp.name} kindly to oversee ${def.name} (${fit.specialtyTitle} · Tier ${fit.tier}: ${fit.effectLabel}).`
        ),
      };
    });
  };

  const handleRequestHallPetition = () => {
    setGame((prev) => {
      // One petition asked for per sect day, besides the one each new day brings (review: it could be asked
      // for again at once, without end, for bond, Qi, stones and alignment).
      if (prev.activeHallPetition || prev.petitionAskedDay === prev.day) return prev;
      const pet = generateHallPetition(prev);
      if (!pet) return prev;
      sound.message();
      return {
        ...prev,
        petitionAskedDay: prev.day,
        activeHallPetition: pet,
        recentEventIds: rememberPetition(prev.recentEventIds, pet),
      };
    });
  };

  const handleResolveHallPetition = (mode: "asked" | "ordered" | "dismiss") => {
    setGame((prev) => {
      const pet = prev.activeHallPetition;
      if (!pet) return prev;
      if (mode === "dismiss") {
        return {
          ...prev,
          activeHallPetition: null,
        };
      }
      const comp = prev.companions.find((c) => c.id === pet.companionId && c.recruited);
      const def = BUILDINGS.find((b) => b.id === pet.buildingId);
      if (!comp || !def) {
        return { ...prev, activeHallPetition: null };
      }

      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const qiBonus = qiFromPct(prev, pet.rewardQiPct / 100);
      sound.harvest();
      const paid = incomeStones(prev, pet.rewardStones, STONE_MINUTES.hall);
      queueRewardBurst("stones", paid, 0);
      queueRewardBurst("qi", qiBonus, 110);

      const nextMasters = { ...(prev.buildingMasters ?? {}) };
      for (const [bId, m] of Object.entries(nextMasters)) {
        if (m?.companionId === comp.id) delete nextMasters[bId];
      }
      nextMasters[pet.buildingId] = {
        companionId: comp.id,
        mode,
        assignedDay: prev.day,
      };

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== comp.id) return c;
        const updated =
          mode === "ordered"
            ? {
                ...c,
                awe: clampStat(c.awe + pet.aweBonus + 4),
                affection: clampStat(c.affection + 4),
                corruption: clampStat(c.corruption + 5),
              }
            : {
                ...withBond(c, { affection: pet.affBonus + 4, trust: 6 }),
              };
        updated.romanceStage = computeRomanceStage(updated);
        return updated;
      });

      return {
        ...prev,
        stones: prev.stones + paid,
        ...qiGainFields(prev, qiBonus),
        righteous: prev.righteous + (mode === "asked" ? 4 : 0),
        demon: prev.demon + (mode === "ordered" ? 5 : 0),
        buildingMasters: nextMasters,
        companions: nextCompanions,
        // The petition paid this pair's bond reward: a later appointment to the same hall does not pay it again.
        hallAppointments: (prev.hallAppointments ?? []).includes(`${pet.buildingId}:${comp.id}`)
          ? prev.hallAppointments
          : [...(prev.hallAppointments ?? []), `${pet.buildingId}:${comp.id}`],
        activeHallPetition: null,
        log: appendLog(
          prev.log,
          prev.day,
          `Granted ${comp.name}'s petition to oversee ${def.name} (+${formatNum(paid)} Stones, +${formatNum(qiBonus)} Qi).`
        ),
      };
    });
  };

  // --- Sect Bounties ---
  const bountyActions = {
    refill: () => setGame((prev) => refillBounties(prev)),
    claim: (index: number) =>
      setGame((prev) => {
        const next = claimBounty(prev, index);
        if (!next) return prev;
        sound.harvest();
        queueRewardBurst("stones", Math.round(next.stones - prev.stones), 0);
        return next;
      }),
    swap: (index: number) => setGame((prev) => swapBounty(prev, index) ?? prev),
  };

  return {
    bountyActions,
    handleUpgradeBuilding,
    handleHurryBuild,
    handleUnqueueBuild,
    handleHireCrew,
    handleAssignBuildingMaster,
    handleRequestHallPetition,
    handleResolveHallPetition,
    handleChangeSectStyle,
    handleSelectSeed,
    handleBuySeed,
    handleTendGarden,
    handleHarvestAllPlots,
    handleUpgradeSoil,
    handleStartStudy,
    handleStopStudy,
    handleBrewPill,
    handleConsumePill,
    handleToggleAutoScrolls,
    handleGiftPill,
    handleEquipCostume,
    handleStartGather,
    handleStopGather,
    handleAssignSteward,
    handleForgeItem,
    handleEquipProtagonist,
    handleEquipCompanion,
    handleAutoEquipHero,
    handleWearSet,
    handleAutoEquipCompanion,
    handleTemperGear,
    gearCare,
    handleScribeScroll,
    handleUseUtilityScroll,
  };
}
