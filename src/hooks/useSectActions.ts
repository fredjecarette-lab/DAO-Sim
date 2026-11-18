// Sect actions moved out of App.tsx unchanged. Each handler only needs the game state.

import { BUILDINGS, COSTUMES, CROPS, PILLS, REALMS, calculateEconomyRates, computeRomanceStage, isCostumeEligible } from "../data/gameData";
import { FORGE_RECIPES, GATHERING_NODES, SCROLL_RECIPES, getGearSalvageEssence, getIdleSkillLevel, isCompanionFavoredGear } from "../data/craftingData";
import { CropKey, EquipSlot, PillKey, ResourceKey, ScrollKey, SectStyleId, StewardStationId } from "../types/game";
import { sound } from "../utils/sound";
import { GARDEN_TUNING, emptyPlot, getSoilUpgrade, harvestPlot } from "../data/garden";
import { LIBRARY_STUDIES, canPay, generateHallPetition, getBuildingUpgradeCost, getCompanionHallFit, payCost } from "../data/sectBuildings";
import { MinigameResult } from "../components/minigames/types";
import { ACTION_TUNING, brewDurationMs, buildDurationMs, createJob, forgeDurationMs, getJob, scribeDurationMs, stationDurationMs, stationFull, nextJobStart } from "../data/timedActions";
import type { GameState } from "../types/game";
import type { Dispatch, SetStateAction } from "react";
import { DAILY_GIFT_LIMIT, clampStat, appendLog, advanceQuestProgress, queueRewardBurst } from "../game/engine";

export function useSectActions(
  game: GameState,
  setGame: Dispatch<SetStateAction<GameState>>
) {
  void game;
  const handleUpgradeBuilding = (buildingId: string) => {
    const def = BUILDINGS.find((b) => b.id === buildingId);
    if (!def) return;
    setGame((prev) => {
      if (getJob(prev, "build")) return prev;
      const lvl = prev.buildings[buildingId] ?? 0;
      if (lvl >= def.maxLevel) return prev;
      const recruitedRoster = prev.companions.filter((c) => c.recruited && !c.staysInDomain);
      const assignedMaster = prev.buildingMasters?.[buildingId];
      // Once you have recruited at least one companion (and tutorial is not actively forcing a step),
      // restoring or upgrading a hall requires an assigned Companion Hall Master!
      if (
        recruitedRoster.length > 0 &&
        prev.tutorial.status !== "active" &&
        !assignedMaster?.companionId
      ) {
        return prev;
      }
      const cost = getBuildingUpgradeCost(buildingId, lvl);
      if (!canPay(prev, cost)) return prev;
      sound.meditate();
      const nextLvl = lvl + 1;
      const masterComp = assignedMaster?.companionId
        ? prev.companions.find((c) => c.id === assignedMaster.companionId)
        : null;
      const fit = masterComp
        ? getCompanionHallFit(masterComp, buildingId, assignedMaster?.mode, nextLvl)
        : null;
      const speedFactor =
        fit?.tier === "S"
          ? assignedMaster?.mode === "ordered"
            ? 0.72
            : 0.8
          : fit?.tier === "A"
          ? assignedMaster?.mode === "ordered"
            ? 0.8
            : 0.88
          : assignedMaster?.mode === "ordered"
          ? 0.86
          : 1;
      const durationMs = Math.max(4000, Math.round(buildDurationMs(nextLvl) * speedFactor));
      const job = createJob(
        "build",
        buildingId,
        `${lvl === 0 ? "Restore" : "Reconstruct"} ${def.name} Lv.${nextLvl}`,
        durationMs
      );
      return {
        ...payCost(prev, cost),
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(
          prev.log,
          prev.day,
          `${masterComp ? `${masterComp.name}` : "Workers"} began ${
            lvl === 0 ? "restoring the ruins of" : "reconstructing"
          } ${def.name} to Lv.${nextLvl}.`
        ),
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
    setGame((prev) => ({ ...prev, selectedSeed: key }));
  };

  const handleBuySeed = (key: CropKey) => {
    const crop = CROPS[key];
    setGame((prev) => {
      if (prev.stones < crop.cost) return prev;
      return {
        ...prev,
        stones: prev.stones - crop.cost,
        seeds: { ...prev.seeds, [key]: prev.seeds[key] + 1 },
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
      const nextPlots = prev.plots.map((p) => {
        if (!p.crop || now < p.endTime) return p;
        harvestedTotal += 1;
        const res = harvestPlot(p, terraceLvl, doubleChance);
        if (res) {
          nextHerbs[res.crop] += res.herbs;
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
      return {
        ...prev,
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
          prev.log,
          prev.day,
          `Harvested ${harvestedTotal} plot(s): +${herbTotal} herbs${seedTotal > 0 ? `, +${seedTotal} seeds back` : ""}.`
        ),
      };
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

  const handleStartStudy = (studyId: string) => {
    const def = LIBRARY_STUDIES.find((d) => d.id === studyId);
    if (!def) return;
    setGame((prev) => {
      if (getJob(prev, "library")) return prev;
      const lvl = prev.buildings.scripture_tower ?? 0;
      if (lvl < def.minLevel || !canPay(prev, def.cost)) return prev;
      sound.meditate();
      const job = createJob("library", def.id, def.name, stationDurationMs(def.durationSec, lvl));
      return {
        ...payCost(prev, def.cost),
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(prev.log, prev.day, `Began studying ${def.name} in the Library.`),
      };
    });
  };

  const handleBrewPill = (type: PillKey) => {
    const def = PILLS.find((p) => p.key === type);
    if (!def) return;
    setGame((prev) => {
      if (stationFull(prev, "alchemy")) return prev;
      const startAt = nextJobStart(prev, "alchemy");
      const alchemyLvl = prev.buildings.alchemy_hall ?? 0;
      if (alchemyLvl < def.minAlchemyLevel) return prev;
      const entries = Object.entries(def.recipe) as [CropKey, number][];
      if (!entries.every(([k, req]) => prev.herbs[k] >= req)) return prev;

      sound.meditate();
      const nextHerbs = { ...prev.herbs };
      for (const [k, req] of entries) {
        nextHerbs[k] -= req;
      }
      const job = createJob(
        "alchemy",
        type,
        def.name,
        brewDurationMs(def.minAlchemyLevel, alchemyLvl),
        startAt
      );
      return {
        ...prev,
        herbs: nextHerbs,
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(prev.log, prev.day, startAt > Date.now() + 500 ? `Queued ${def.name} in the cauldron.` : `Began refining ${def.name} in the cauldron.`),
      };
    });
  };

  const handleConsumePill = (type: PillKey) => {
    setGame((prev) => {
      if ((prev.pills[type] ?? 0) <= 0) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      sound.meditate();
      const nextPills = { ...prev.pills, [type]: prev.pills[type] - 1 };

      if (type === "qiPill") {
        const qiGain = Math.ceil(r.maxQi * 0.45);
        queueRewardBurst("qi", qiGain, 0);
        return {
          ...prev,
          pills: nextPills,
          qi: Math.min(r.maxQi, prev.qi + qiGain),
          log: appendLog(prev.log, prev.day, "Consumed a Spirit Qi Pill."),
        };
      }
      if (type === "breakPill") {
        return {
          ...prev,
          pills: nextPills,
          breakBonus: prev.breakBonus + 25,
          righteous: prev.righteous + 3,
          log: appendLog(
            prev.log,
            prev.day,
            "Consumed a Jade Breakthrough Elixir (+25% Breakthrough chance)."
          ),
        };
      }
      if (type === "demonPill") {
        const qiGain = Math.ceil(r.maxQi * 0.85);
        queueRewardBurst("qi", qiGain, 0);
        return {
          ...prev,
          pills: nextPills,
          qi: Math.min(r.maxQi, prev.qi + qiGain),
          demon: prev.demon + 5,
          log: appendLog(
            prev.log,
            prev.day,
            "Consumed a Blood-Marrow Pill. Dark Qi floods your meridians."
          ),
        };
      }
      if (type === "meridianPill") {
        const nextMeridian = prev.meridianLevel + 1;
        return {
          ...prev,
          pills: nextPills,
          meridianLevel: nextMeridian,
          log: appendLog(
            prev.log,
            prev.day,
            `Consumed Nine-Star Meridian Pill! Meridians reached Rank ${nextMeridian}.`
          ),
        };
      }
      if (type === "tribulationPill") {
        const qiGain = Math.ceil(r.maxQi * 0.2);
        queueRewardBurst("qi", qiGain, 0);
        return {
          ...prev,
          pills: nextPills,
          breakBonus: prev.breakBonus + 50,
          qi: Math.min(r.maxQi, prev.qi + qiGain),
          log: appendLog(
            prev.log,
            prev.day,
            "Consumed Heaven-Defying Pill (+50% Breakthrough chance & +20% Qi)."
          ),
        };
      }
      return prev;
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
            ...c,
            affection: clampStat(c.affection + affGain),
            trust: clampStat(c.trust + 2),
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
        ...prev,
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
          unlockedCostumes: nextUnlocked,
        },
        log: appendLog(
          prev.log,
          prev.day,
          alreadyUnlocked
            ? `Changed vestments to ${costume.name}.`
            : `Unlocked & donned ${costume.name}!`
        ),
      };
    });
  };

  const handleStartGather = (nodeId: string) => {
    const node = GATHERING_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    sound.meditate();
    setGame((prev) => ({
      ...prev,
      activeTask: { kind: "gather", nodeId, progressMs: 0 },
      log: appendLog(prev.log, prev.day, `Started idle gathering at ${node.name}.`),
    }));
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

  const handleForgeItem = (recipeId: string) => {
    const recipe = FORGE_RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return;
    setGame((prev) => {
      if (stationFull(prev, "forge")) return prev;
      const startAt = nextJobStart(prev, "forge");
      if (recipe.cityExclusive && !prev.unlockedRecipes.includes(recipe.id)) {
        return prev;
      }
      const forgeLvl = prev.buildings.artifact_forge ?? 0;
      const skillLvl = getIdleSkillLevel(prev.skillXp.forging ?? 0);
      if (forgeLvl < recipe.minForgeLevel || skillLvl < recipe.reqSkillLevel) {
        return prev;
      }
      if (prev.stones < recipe.costStones) return prev;
      const hasMats = Object.entries(recipe.materials).every(
        ([k, amt]) => (prev.resources[k as ResourceKey] ?? 0) >= (amt ?? 0)
      );
      if (!hasMats) return prev;

      const nextResources = { ...prev.resources };
      Object.entries(recipe.materials).forEach(([k, amt]) => {
        nextResources[k as ResourceKey] -= amt ?? 0;
      });
      sound.meditate();
      const job = createJob(
        "forge",
        recipe.id,
        recipe.name,
        forgeDurationMs(recipe.minForgeLevel, forgeLvl),
        startAt
      );
      return {
        ...prev,
        stones: prev.stones - recipe.costStones,
        resources: nextResources,
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(prev.log, prev.day, `The forge fires roar: crafting ${recipe.name}.`),
      };
    });
  };

  const handleEquipProtagonist = (slot: EquipSlot, uid: string | null) => {
    sound.harvest();
    setGame((prev) => {
      const nextProtoGear = { ...prev.protagonistGear };
      const nextCompGear = { ...prev.companionGear };
      if (uid) {
        // Unequip from any companion holding it first
        Object.keys(nextCompGear).forEach((cid) => {
          if (nextCompGear[cid]?.[slot] === uid) {
            nextCompGear[cid] = { ...nextCompGear[cid], [slot]: undefined };
          }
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
            const updated = { ...c, affection: clampStat(c.affection + 2) };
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
    setGame((prev) => {
      const item = prev.inventoryGear.find((g) => g.uid === uid);
      if (!item || item.temperLevel >= 10) return prev;
      const essenceCost = (item.temperLevel + 1) * 2;
      const stoneCost = (item.temperLevel + 1) * 25;
      if (
        (prev.resources.refining_essence ?? 0) < essenceCost ||
        prev.stones < stoneCost
      ) {
        return prev;
      }
      sound.harvest();
      return {
        ...prev,
        stones: prev.stones - stoneCost,
        resources: {
          ...prev.resources,
          refining_essence: prev.resources.refining_essence - essenceCost,
        },
        inventoryGear: prev.inventoryGear.map((g) =>
          g.uid === uid ? { ...g, temperLevel: g.temperLevel + 1 } : g
        ),
        log: appendLog(
          prev.log,
          prev.day,
          `Tempered ${item.name} to +${item.temperLevel + 1}!`
        ),
      };
    });
  };

  const handleSalvageGear = (uid: string) => {
    setGame((prev) => {
      const item = prev.inventoryGear.find((g) => g.uid === uid);
      if (!item) return prev;
      const yieldEssence = getGearSalvageEssence(item);
      sound.harvest();
      return {
        ...prev,
        resources: {
          ...prev.resources,
          refining_essence: (prev.resources.refining_essence ?? 0) + yieldEssence,
        },
        inventoryGear: prev.inventoryGear.filter((g) => g.uid !== uid),
        log: appendLog(
          prev.log,
          prev.day,
          `Salvaged ${item.name} into +${yieldEssence} Refining Essence.`
        ),
      };
    });
  };

  const handleScribeScroll = (key: ScrollKey) => {
    const recipe = SCROLL_RECIPES.find((s) => s.key === key);
    if (!recipe) return;
    setGame((prev) => {
      if (stationFull(prev, "scribe")) return prev;
      const startAt = nextJobStart(prev, "scribe");
      const workshopLvl = prev.buildings.talisman_pavilion ?? 0;
      const skillLvl = getIdleSkillLevel(prev.skillXp.scribing ?? 0);
      if (workshopLvl < recipe.minWorkshopLevel || skillLvl < recipe.reqSkillLevel) {
        return prev;
      }
      if (prev.stones < recipe.costStones) return prev;
      const hasMats = Object.entries(recipe.materials).every(
        ([k, amt]) => (prev.resources[k as ResourceKey] ?? 0) >= (amt ?? 0)
      );
      if (!hasMats) return prev;

      const saveMats = Math.random() < workshopLvl * 0.05;
      const nextResources = { ...prev.resources };
      if (!saveMats) {
        Object.entries(recipe.materials).forEach(([k, amt]) => {
          nextResources[k as ResourceKey] -= amt ?? 0;
        });
      }
      sound.meditate();
      const job = createJob(
        "scribe",
        key,
        recipe.name,
        scribeDurationMs(recipe.minWorkshopLevel, workshopLvl),
        startAt
      );
      return {
        ...prev,
        stones: prev.stones - recipe.costStones,
        resources: nextResources,
        jobs: [...(prev.jobs ?? []), job],
        log: appendLog(
          prev.log,
          prev.day,
          `Began scribing ${recipe.name}${saveMats ? " (Materials Preserved!)" : ""}.`
        ),
      };
    });
  };

  const handleUseUtilityScroll = (key: ScrollKey, companionId?: string) => {
    setGame((prev) => {
      if ((prev.scrolls[key] ?? 0) <= 0) return prev;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      sound.breakthrough();

      if (key === "breakTalisman") {
        return {
          ...prev,
          scrolls: { ...prev.scrolls, breakTalisman: prev.scrolls.breakTalisman - 1 },
          breakBonus: prev.breakBonus + 16,
          log: appendLog(
            prev.log,
            prev.day,
            "Activated Heaven-Stabilizing Ward (+16% Breakthrough Chance)."
          ),
        };
      }
      if (key === "spiritArrayScroll") {
        const qiGain = Math.ceil(r.maxQi * 0.4);
        queueRewardBurst("qi", qiGain, 0);
        queueRewardBurst("insight", 1, 110);
        return {
          ...prev,
          scrolls: {
            ...prev.scrolls,
            spiritArrayScroll: prev.scrolls.spiritArrayScroll - 1,
          },
          qi: Math.min(r.maxQi, prev.qi + qiGain),
          insightPoints: prev.insightPoints + 1,
          log: appendLog(
            prev.log,
            prev.day,
            `Unfurled Spirit-Gathering Array (+${qiGain} Qi, +1 Dao Insight).`
          ),
        };
      }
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
            const next = {
              ...c,
              level: c.level + 1,
              affection: clampStat(c.affection + 6),
              trust: clampStat(c.trust + 5),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }),
          log: appendLog(
            prev.log,
            prev.day,
            `Bestowed Dao-Heart Manual on ${target.name} (+1 Level, +6 Affection, +5 Trust).`
          ),
        };
      }
      return prev;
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

      const nextCompanions = prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const updated =
          mode === "ordered"
            ? {
                ...c,
                awe: clampStat(c.awe + 6),
                corruption: clampStat(c.corruption + 4),
              }
            : {
                ...c,
                affection: clampStat(c.affection + 5),
                trust: clampStat(c.trust + 5),
              };
        updated.romanceStage = computeRomanceStage(updated);
        return updated;
      });

      return {
        ...prev,
        buildingMasters: nextMasters,
        companions: nextCompanions,
        righteous: prev.righteous + (mode === "asked" ? 3 : 0),
        demon: prev.demon + (mode === "ordered" ? 4 : 0),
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
      const pet = generateHallPetition(prev);
      if (!pet) return prev;
      sound.message();
      return {
        ...prev,
        activeHallPetition: pet,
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
      const qiBonus = Math.ceil((r.maxQi * pet.rewardQiPct) / 100);
      sound.harvest();
      queueRewardBurst("stones", pet.rewardStones, 0);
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
                ...c,
                affection: clampStat(c.affection + pet.affBonus + 4),
                trust: clampStat(c.trust + 6),
              };
        updated.romanceStage = computeRomanceStage(updated);
        return updated;
      });

      return {
        ...prev,
        stones: prev.stones + pet.rewardStones,
        qi: Math.min(r.maxQi, prev.qi + qiBonus),
        righteous: prev.righteous + (mode === "asked" ? 4 : 0),
        demon: prev.demon + (mode === "ordered" ? 5 : 0),
        buildingMasters: nextMasters,
        companions: nextCompanions,
        activeHallPetition: null,
        log: appendLog(
          prev.log,
          prev.day,
          `Granted ${comp.name}'s petition to oversee ${def.name} (+${pet.rewardStones} Stones, +${qiBonus} Qi).`
        ),
      };
    });
  };

  return {
    handleUpgradeBuilding,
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
    handleTemperGear,
    handleSalvageGear,
    handleScribeScroll,
    handleUseUtilityScroll,
  };
}
