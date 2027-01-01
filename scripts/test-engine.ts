import { DEED_WORDS, FEATURE_INFO, STORY_VERSION, featureOpen, featureScene, hallOpen, migrateStoryPlace, placeOpensWith, tabOpen, type StoryFeature } from "../src/game/storyUnlocks";
import { CONCORD_COUPLES, CONCORD_SCENES } from "../src/data/concord";
import { CONCORD_ORDER, CONCORD_TUNING, concordBlock, concordEffects, concordMet, concordOpen, concordScene, concordSeen, concordWeight, couplesSealed, holdSummit, partnerOf } from "../src/game/concord";
import { BEAT_ORDER_V2, LEGACY_BEAT_ORDER } from "../src/data/story/legacyBeatOrder";
import { applyWarSpoils, campaignStones, rollWarSpoils } from "../src/game/campaignSpoils";
import { HEAVENS_FAVOUR_HEAL, heavensFavour, withInvaderTaunt, wornGearAvgTier } from "../src/game/invaderVoice";
import { INVADER_LINES } from "../src/data/invaderLines";
import { HERO_POSITIONS } from "../src/data/martial/slots";
import { tierForLevel as cmTierForLevel } from "../src/game/combatMath";
import { COURT_ORDER_GAIN, REALM_REGION, realmCourtsAtThrone, withCourtOrder } from "../src/game/realmCourts";
import { chapterHeirloom, grantChapterHeirloom } from "../src/game/storyHeirloom";
import { STORY_HEIRLOOMS } from "../src/data/storyHeirlooms";
import { spawnSync } from "node:child_process";
// Engine tests: save loading, story consequences and mending, epilogue coverage, hunting and
// offline progress. No browser needed.
//
//   npm test        (or: npx tsx scripts/test-engine.ts)

import { TRAIL_LINES, TRAIL_RIDDLES, TRAIL_TREASURES } from "../src/data/trails";
import { TRAIL_SKILL_GAIN, TRAIL_TIER, TRAIL_TUNING, abandonTrail, handOver, knowsCraft, makeSteps, openSlip, rollSlipForGathering, rollSlipForKills, searchNeeded, stepRiddle, stepTrail } from "../src/game/trails";
import { DOMAIN_TRIBUTE_QI_PCT, applyTribute, domainTributeCooldownMs, readyTributes, reapAllTributes, tributeFor } from "../src/game/domainTribute";
import { mandateStones } from "../src/game/mandateReward";
import { offerSurplus, surplusOf } from "../src/game/surplus";
import { WORK_TOGETHER } from "../src/data/companions/workTogether";
import { WORK_CRAFTS, setWorkmate, stepWorkTogether, workXpBonus } from "../src/game/workTogether";
import { combatLevel, findDuelTarget, guardianMarkOnWin } from "../src/game/martialEngine";
import { totalLevelMilestonesReached } from "../src/data/skills/totalLevel";
import { SKILL_ORDER } from "../src/data/skills/skillDefs";
import { LOG_SLOTS, TROPHIES } from "../src/data/collection";
import { collectionProgress, markFindsShown, recordFinds, syncCollection, unshownFinds } from "../src/game/collectionLog";
import { formatNum } from "../src/utils/formatNum";
import { canWear, grantCombatXp, setCombatStance, huntProfile, fightPreview, idleEndurance, monsterStats, setHuntCompanion } from "../src/game/martialEngine";
import { dishHeal, duelFoe, typicalHp } from "../src/game/combatMath";
import { DUEL_AUTO, autoDuelPicks, campaignSupplyCounts, duelBelt, duelDish, duelSupplyOf, spendDuelSupply, type DuelMoment } from "../src/game/duelSupplies";
import { MARTIAL_TUNING } from "../src/data/martial/tuning";
import { bestHeroLoadout } from "../src/data/martial/autoEquip";
import { buyGroundWrit, companionWeaponAttack, gearFightStats, getMartial, groundWritCost, zoneUnlocked } from "../src/game/martialEngine";
import { HUNT_PERKS, huntPerks } from "../src/data/martial/huntCompanions";
import assert from "node:assert/strict";
import { addFreeTalk, allowedMoods, romanceLevel, clampMood, freeTalkIllustration, buildFreeTalkPrompt, FREE_TALK_KEEP, FREE_TALK_WINDOW, needsSummary, storySoFar, unsummarised } from "../src/ai/freeTalk";
import { generateQuick, isModelMissing, pickModel, rankModels, withModel } from "../src/ai/models";
import { addGroupTalk, buildGroupTalkPrompt, groupKey, parseGroupReply } from "../src/ai/groupTalk";
import { companionChat, companionGathering, encounterGenerate, type AiClient } from "../src/ai/handlers";
import { COURT_SCENES } from "../src/data/companions/courtScenes";
import { COMPANION_GIFT_CATALOG, generateProactiveReachOut, idleThought } from "../src/data/guidedDialogue";
import { IDLE_NEEDS } from "../src/data/companions/idleNeeds";
import { buildCatalogue, existingArt } from "./art-catalogue";
import { REALMS, COSTUMES, PROTAGONIST_POSES, blessingCostume, calculateEconomyRates, clearSavedGame, defaultState, loadState, SAVE_STORAGE_KEY, getProtagonistPortraitUrl, isCostumeEligible, normalizeState } from "../src/data/gameData";
import { WARDROBE_OUTFITS } from "../src/data/wardrobe";
import { admitGateVisitors, admitStoryCompanions, eligibleJointScenes, getCompanionArrivalInfo, jointSceneNeeds } from "../src/data/companionsRoster";
import { JOINT_SCENES } from "../src/data/companions";
import { CHAPTER_RECALLS, MAIN_STORY_CHAPTERS } from "../src/data/mainStory";
import { DISPATCH_TEMPLATES } from "../src/data/storyQuests";
import { campaignMarchStart, evaluateCampaignPrep } from "../src/data/worldData";
import { NAME_VARIABLE_ROOTS } from "../src/data/nameVariables";
import { COMPANION_ART_SETS, COMPANION_LINGERIE, LINGERIE_POSE_INDEX, lingeriePortraits, resolveConversationMoodIllustration } from "../src/data/companionIllustrations";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { VENTURE_ART_FOCUS } from "../src/data/patronage/ventureArtFocus";
import { artKey, hasSeenArt, isNewArt, markArtSeen, setGalleryUniverse } from "../src/game/artSeen";
import { artFor, rawArt, setArtSwaps } from "../src/data/artRegistry";
import { KEPT_ART } from "../src/data/companionWardrobe";
import { buildLoreArchiveEntries, galleryUniverse } from "../src/data/loreArchive";
import { DEFAULT_PLAYER_NAME, installNameVariables, nameParts, personalize, setPlayerName } from "../src/game/playerName";
import { CHOICE_CONSEQUENCES } from "../src/data/consequences/choices";
import { MEND_SCENES } from "../src/data/consequences/mends";
import { COMPANION_ENDINGS } from "../src/data/consequences/endings";
import { EPILOGUE_TEXT } from "../src/data/consequences/epilogue";
import { REALM_TARGETS, PILLS, createDailyQuests } from "../src/data/gameData";
import { GATHERING_NODES, FORGE_RECIPES, gearRarityOdds } from "../src/data/craftingData";
import { DISHES } from "../src/data/skills/recipes";
import { EXTRA_MATERIALS } from "../src/data/skills/secondSpots";
import { GATHERER_NOTES, GATHERING_MOMENTS } from "../src/data/gatheringLore";
import { regionNotes, resolveMoment, rollGatheringMoment } from "../src/game/gatheringLore";
import { HALL_STAGE_GIFT, hallStageOf, hallStageRange, hallStagesFor } from "../src/game/hallStages";
import { breakDownGear, breakdownYield, holdCost, passSources, passTemper, passedTemper, rerollHolding, temperCostAt, temperGear } from "../src/game/refinery";
import { HALL_SIGNATURE_COMPANIONS } from "../src/data/sectBuildings";
import { GEAR_LINE_LORE } from "../src/data/martial/gearLore";
import { ITEM_LORE } from "../src/data/itemLore";
import { hasNewLore, itemLoreView, markLoreSeen, tallyGains } from "../src/game/itemTally";
import { REALM_OUTPOSTS } from "../src/data/worldData";
import { completeFinishedJobs, setCraftLootListener, stepGatheringAndStewards } from "../src/game/engine";
import { GARDEN_MANDATE, gardenPlan, mandateStatus, plantingOrder } from "../src/game/gardenMandate";
import { getCompanionHallFit } from "../src/data/sectBuildings";
import { BULK_ORDER, createJob, forgeOrderUnits, stationBatchMax } from "../src/data/timedActions";
import { craftFailChance, planCraft, startCraft } from "../src/game/skillsEngine";
import { failChance, sureLevel } from "../src/data/skills/failure";
import { outgrownDropMult, outgrownXpMult } from "../src/data/skills/xp";
import { huntXpFade } from "../src/game/martialEngine";
import { hunter } from "./simProfiles";
import { unlocksFor } from "../src/data/skills/unlocks";
import { armsLadder } from "../src/game/armsLadder";
import { xpRate } from "../src/game/xpTracker";
import { unlocksBetween } from "../src/data/skills/unlocks";
import { grantLanterns, lightLantern } from "../src/game/lanterns";
import { claimGazetteer, gazetteerGatherSpeed, gazetteerReady, gazetteerTasks } from "../src/game/gazetteers";
import { PETITIONS } from "../src/data/petitions";
import { grantPetition, openPetitions } from "../src/game/petitions";
import { ownedCount } from "../src/game/skillsEngine";
import { outfitOwned, outfitXpBonus } from "../src/data/skills/outfits";
import { SKILL_TUNING } from "../src/data/skills/tuning";
import { asMasterwork, masterworkOf } from "../src/data/masterworks";
import { FATE_TUNING, fateCharges, spendFate } from "../src/game/fateCharges";
import { regionIndexOf } from "../src/data/regions";
import {
  ENDING_FLAGS,
  MEND_TUNING,
  addMendProgress,
  applyChoiceConsequence,
  CONSEQUENCE_BY_FLAG,
  ledgerEffects,
  mendBond,
  mendReady,
} from "../src/game/consequences";
import { ZONES } from "../src/data/martial/zones";
import { MASTERY_KILLS, groundMastered, masteryXpBonus, setMoveOnMastered, startHunt, stepHunt, zoneCreatures } from "../src/game/martialEngine";
import { HUNT_FOCUS, WEEKLY_HUNT, askLabel, askMet, countWeekly, focusOf, scaledQty, setHuntFocus, weekOf, weeklyAsk, weeklyProgress, weeklyReward } from "../src/game/huntFocus";
import { hurryBuildCost } from "../src/data/timedActions";
import { groveHunt, groveRespawnMs, groveStats, groveGroundIndex, huntFoeStats, rollGroveKill, startGroveHunt } from "../src/game/martialEngine";
import { rollGroveSpoils } from "../src/game/groveSpoils";
import { stepLifeSkills } from "../src/game/skillsEngine";
import { CULTIVATION_TUNING } from "../src/data/cultivation/tuning";
import type { Companion, DialogueTone, GameState, GearInstance, GearRarity } from "../src/types/game";
import { COMPANION_TALKS, REACH_OUTS, loadCompanionTalks } from "../src/data/companions";
import { CHOICE_PASSAGES, COMPANION_BOOKS, COMPANION_BOOK_EXTRAS, COMPANION_BOOK_FLAVOUR } from "../src/data/companionBooks";
import { CHRONICLE_BOOK } from "../src/data/chronicleBook";
import { ANNALS } from "../src/data/chronicleBook/annals";
import { BOOK_PLATES, CHRONICLE_PLATES, bookPlateId, chroniclePlateId } from "../src/data/bookArt";
import { BOOK_PROMPTS } from "../src/data/bookArt/prompts";
import { annalEntries, syncReign } from "../src/game/reign";
import { collectionCounts, collectorRank, companionAlbums } from "../src/data/galleryCollection";
const BOOK_PLATE_PROMPTS: Record<string, string> = BOOK_PROMPTS;
import { BOOK_THEMES } from "../src/components/companions/bookThemes";
import { journal, journalGathering } from "../src/game/bookJournal";
import { PAIR_ARCS } from "../src/data/companions";
import { arcOpen } from "../src/data/pairArcs";
import { CONCORD_PAIRS, COUPLE_PAINTINGS, coupleArtIds, coupleEarned, coupleKey, coupleOf, couplePaintings, couples } from "../src/game/couples";
import { bookEventsBetween, buildCompanionBook } from "../src/game/companionBook";
import { pictureLook, spineOf } from "../src/game/bookSpine";
import { seasonWeekTime } from "../src/game/seasons";
import { BOOK_BRIDGES } from "../src/data/companionBooks/bridges";
import { WEDDING_BOND_SCENES } from "../src/data/domains";
import { REALM_HALLS } from "../src/data/realmHalls";
import { REGALIA_RECIPES, regaliaId } from "../src/data/martial/regalia";
import { askTopic, claimCourt, claimRegalia, faceOf, faceSwaps, holdCourt, hallPortraits, heldRegalia, nightBlock, nightSeen, realmNights, setFace, spendNight, notesOpen, readPlaceNote, regaliaBlock, regaliaCost, takeStroll } from "../src/game/realmHall";
import { buildBlocker, getNextSteps, huntStep } from "../src/components/shell/nextStep";
import { CATCH_UP_REST_MS, REACHED_GOALS, STORY_REST_MS, evaluateStoryObjective, promisedStoryStones, storyConditionStatus, storyConditions, storyRestLeft, syncStoryBase } from "../src/data/storyQuests";
import { campaignStance, getActiveBondCommissions, getCompanionBondQuest } from "../src/data/storyQuests";
import { taleRestLabel, taleRestLeft, taleRestMs } from "../src/game/taleRest";
import { WEDDING_LINES } from "../src/data/household";
import { DREAMS, installDreams } from "../src/data/dreams";
import { advanceDream, dreamNeed, dreamProgress, dreamReady, nextDreamBeat, tellDream } from "../src/game/dreams";
import { getDomainCourtByCompanion } from "../src/data/domains";
import { consortReaction, courtReactions, eligibleBrides, getHousehold, holdWedding, prepare, propose, takeConsort } from "../src/game/household";
import { REPLY_REACTIONS } from "../src/data/companions/gatheringReactions";
import { GATHERING_REPLIES } from "../src/data/companions/gatheringLines";
import { computeMarks, effectiveMarks, marksBonuses } from "../src/game/daoMarks";
import { rebirthState } from "../src/hooks/useCultivationActions";
import { BREAKTHROUGH_FAIL_LOSS, afterBreakthroughFailure, inscriptionCost, writeInscription } from "../src/game/cultivationEngine";
import { nextQueuedAcupoint, setOpenInTurn, startOpenAcupoint, stepCultivation } from "../src/game/cultivationEngine";
import { qiAtLayerStart, realmQiTotal } from "../src/data/cultivation/layers";
import { BREAKTHROUGH_TUNING, checkBreakthrough, finalBreakthroughChance, rawBreakthroughChance } from "../src/data/breakthrough";
import { BUILDINGS } from "../src/data/gameData";
import { bondGate, bondGateText, checkOptionRequirements, flagClosed, getCompanionMilestones, nextAuthoredTalk, openOptions } from "../src/data/guidedDialogue";
import { DOMAIN_COURTS } from "../src/data/domains";
import { namedCompanions } from "../src/data/companions/costars";
import { reforgeCost, rerollGear, upgradeGear } from "../src/game/reforge";
import { HEART, heartHallMult, heartOf, heartPowerMult } from "../src/data/heart";
import { HEART_PATH, setHeartPath, stepHeartPaths } from "../src/game/heartPath";
import { SMELT_TUNING, canSmelt, duplicateGear, forgeLevelOf, fuseAll, fuseAllWithPieces, fuseGear, fuseGroups, fuseOutcome, fusePickFor, fusePlan, fusePlans, settleMade, smeltGear, smeltXp, smeltXpFor, smeltYield, spareGear, toggleGearLock } from "../src/game/gearSmelt";
import {
  PATRONAGE_RULES,
  answerTrouble,
  fundVenture,
  grandOpening,
  markTroubleSeen,
  patronageEffects,
  tierScene,
  troubleBlocks,
  troubleOpen,
  troubleToAnnounce,
  venturesKnown,
} from "../src/game/patronage";
import { collectAllParcels, collectParcel, deliveryPreview, goodExists, stepVentures, waitingParcels } from "../src/game/ventureReturns";
import { canDuelTrouble, ventureDuelCombat, ventureDuelSpoils, winVentureDuel } from "../src/game/ventureDuel";
import { grantKeepsake, grantMissedKeepsakes, keepsakeLevel, keepsakeObject, keepsakeRecipe, makeKeepsake } from "../src/game/taleKeepsake";
import { COMPANION_SLOTS } from "../src/data/martial/slots";
import { MAIDEN_QUESTLINES } from "../src/data/skillsAndQuests";
import { tierForLevel } from "../src/game/combatMath";
import { VENTURE_STORIES } from "../src/data/patronage/ventureTroubles";
import { TRAINING_RULES, drillXp, startTraining, stopTraining, xpOf } from "../src/game/training";
import { TRAINING_DRILLS } from "../src/data/sectBuildings";
import { stationDurationMs } from "../src/data/timedActions";
import { clearReadInbox, markInboxRead, unreadMessages } from "../src/game/inbox";
import { itemSellPrice, type OfferKind } from "../src/game/skillsEngine";
import { VENTURES } from "../src/data/patronage/ventures";
import { collectLifeBonuses } from "../src/data/skills/bonuses";
import { OFFICES, REALM_MAIDENS } from "../src/data/throne/offices";
import { PETITIONS as AUDIENCES } from "../src/data/throne/petitions";
import {
  answerVeto,
  appoint,
  audiencesWaiting,
  candidates,
  courtVoices,
  deferToEmpress,
  dismiss,
  empressLean,
  empressSay,
  holdAudience,
  holderOf,
  markClimaxSeen,
  nextPetition,
  officeOpen,
  petitionAvailable,
  petitionCase,
  resolveClimax,
  rulingFacts,
  rulingResult,
  rulingsShown,
  sealLine,
  serveBlock,
  stepThrone,
  storyChoicePressure,
  THRONE_RULES,
  vetoDue,
} from "../src/game/throne";
import { getPressure, peakPressure, regionOrder, throneCampaignBonus, throneTributeMult, withPressure } from "../src/game/throneBonus";
import { getBuildingUpgradeCost } from "../src/data/sectBuildings";
import { CLIMAXES } from "../src/data/throne/climaxes";
import { cabinetEpilogue } from "../src/data/throne/cabinetEpilogue";
import type { AudiencePetition, ClimaxScene } from "../src/types/throne";

import { REGION_SPECIALTIES } from "../src/data/regionSpecialties";
import { gatheringInRegion } from "../src/data/regions";
import { RESOURCES, RESOURCE_LIST, SCROLL_RECIPES } from "../src/data/craftingData";
import { DISCOVERIES, DISCOVERY_COOLDOWN_MS, markDiscoverySeen, nextDiscovery } from "../src/data/discoveries";
import { buildLocalGatheringTurn, generateSectPulseEvent } from "../src/data/companionsRoster";
import type { SectPulseEvent } from "../src/types/game";
import { SOCIAL_PACING, canAutoWhisper, canMessage, canObserve, countSocial, talkedRecently } from "../src/game/socialClock";
import { PAVILION_RULES, incensePerDay, stepPavilion, talkEveryLabel, talkEveryMs } from "../src/game/pavilion";
import { COMPANION_LIVING } from "../src/data/companions";
import { chatOrigin, closenessContent, closenessKinds, hangoutToday, queueReactions, shareCloseness, spendTime } from "../src/game/livingTogether";
import { GEAR_LINE_RECIPES, LINE_GROUND_LEVEL } from "../src/data/martial/gearLines";
import { refillBounties, getBounties, bountyDef, bountyAmount, bountySpareGear, claimBounty, swapBounty, bountyAvailable, bountyReward, bountiesNeedRefill, BOUNTY_TUNING } from "../src/game/bounties";
import { BOUNTY_POOL } from "../src/data/bounties";
import { BOND_LADDER } from "../src/data/companions/bondLadder";
import { getCompanionPack } from "../src/data/companions";
import { bondRung } from "../src/game/bondLadder";
import { toggleInnerCircle } from "../src/game/innerCircle";
import { claimExpedition, expeditionCost, startExpedition } from "../src/game/expeditions";
import { EXPEDITIONS } from "../src/data/expeditions";
import { whereToFind, type SourceKind } from "../src/data/itemSources";
import { CROPS as GARDEN_CROPS } from "../src/data/gameData";
import { SECRET_GROVES as ALL_GROVES } from "../src/data/craftingData";
import { CITIES as ALL_CITIES } from "../src/data/worldData";
import { MASTERY, masteryTotals } from "../src/data/skills/mastery";
import { XP_TABLE, levelForXp } from "../src/data/skills/xp";
import { skillOwnSpeed } from "../src/data/skills/bonuses";
import { SKILL_DEFS } from "../src/data/skills/skillDefs";

import { createGearInstance, getEffectiveGearStats, getGearSalvageEssence, RARITY_MULT, RESOURCES as ALL_RESOURCES } from "../src/data/craftingData";
import { courtReq, courtStones, oathNeeds, oathStep, payOath } from "../src/game/realmOath";
import { maidenOath } from "../src/data/domains/oath";
import { getDish } from "../src/data/skills/recipes";
import { TOOLS as ALL_TOOLS, FORGED_TOOL_SPEED, isOwnMake, toolSpeedOf } from "../src/data/skills/tools";
import { acquisitionsBetween } from "../src/game/acquisitions";
import { hallBuildFactor, UNMASTERED_BUILD_FACTOR } from "../src/data/timedActions";
import { passesGate } from "../src/game/storyGate";
import { storyBringsIn, storyIntroOf } from "../src/data/storyIntro";
import { DISHES as ALL_DISHES } from "../src/data/skills/recipes";
import { SPIRIT_PETS as ALL_PETS } from "../src/data/skills/milestones";
import { sectWalkers } from "../src/game/sectWalkers";
import { BOND_PACING, bondScenePace, mainTalksHeard, stampBondScenes, talkOutgrown, talkWaitsForCostar } from "../src/game/bondPacing";
import { taleBand, taleStepGate } from "../src/game/taleGates";
import { COMPANION_PACKS } from "../src/data/companions";
import { pairPick, pulseKey } from "../src/data/companionsRoster";
import { evaluateTailoredGift, isTalkUnlocked, joinChapter, reachOutNotes, talkLockHint, talkPassed } from "../src/data/guidedDialogue";
import { computeRomanceStage } from "../src/data/gameData";

let passed = 0;
const failures: string[] = [];
/** Async tests are awaited before the report (an unawaited one could fail unseen). */
const pending: Promise<void>[] = [];
/** `ONLY=<words> npm test` runs the tests with those words in their names. */
function test(name: string, fn: () => void | Promise<void>) {
  if (process.env.ONLY && !name.includes(process.env.ONLY)) return;
  const fail = (e: unknown): void => void failures.push(`✗ ${name}\n    ${(e as Error).message.split("\n").join("\n    ")}`);
  try {
    const r = fn();
    if (r && typeof (r as Promise<void>).then === "function") pending.push((r as Promise<void>).then(() => void passed++, fail));
    else passed++;
  } catch (e) {
    fail(e);
  }
}

/** Every number anywhere in the value is finite (catches NaN creeping into a save). */
function assertFinite(value: unknown, where = "state") {
  const bad: string[] = [];
  const walk = (v: unknown, p: string) => {
    if (bad.length > 5) return;
    if (typeof v === "number" && !Number.isFinite(v)) bad.push(p);
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${p}[${i}]`));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, `${p}.${k}`);
  };
  walk(value, where);
  assert.equal(bad.length, 0, `non-finite numbers at ${bad.join(", ")}`);
}

const fresh = () => normalizeState(JSON.parse(JSON.stringify(defaultState())));
const storyFlags = [...JSON.stringify(MAIN_STORY_CHAPTERS).matchAll(/"setFlag":"([^"]+)"/g)].map((m) => m[1]);
const companionIds = new Set(defaultState().companions.map((c) => c.id));

// ----------------------------------------------------------------------------- saves
test("a realm outpost gathers for the whole time away, not one hour of it", () => {
  const s = fresh();
  const [rid, op] = Object.entries(REALM_OUTPOSTS)[0];
  const key = op.primaryDrop.key;
  const base = { ...s, realmOutposts: { [rid]: { active: true, progressMs: 0 } }, resources: { ...s.resources, [key]: 0 } } as typeof s;
  const away = 12 * 3600_000;
  const after = stepGatheringAndStewards(base, away, false);
  const cycles = Math.floor(away / (op.gatherCycleSec * 1000));
  assert.ok(cycles > 300, "twelve hours is more than 300 cycles");
  assert.ok((after.resources[key as keyof typeof after.resources] ?? 0) >= op.primaryDrop.qty * cycles, "every cycle paid");
  assert.equal(after.realmOutposts?.[rid]?.progressMs, away - cycles * op.gatherCycleSec * 1000);
});
test("a new game survives a save/load round trip", () => {
  const a = fresh();
  const b = normalizeState(JSON.parse(JSON.stringify(a)));
  assert.deepEqual(b.companions.map((c) => c.id), a.companions.map((c) => c.id));
  assertFinite(b);
  assertFinite(calculateEconomyRates(b), "rates");
});

test("starting over removes every copy of the save, so the old game can't come back", () => {
  const mem = new Map<string, string>();
  const g = globalThis as { localStorage?: unknown };
  const had = g.localStorage;
  g.localStorage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, String(v)), removeItem: (k: string) => void mem.delete(k) };
  try {
    const old = fresh();
    old.stones = 123456;
    for (const k of [SAVE_STORAGE_KEY, `${SAVE_STORAGE_KEY}_backup`, `${SAVE_STORAGE_KEY}_daily`]) mem.set(k, JSON.stringify(old));
    mem.set("dao:prefs", "{}");
    clearSavedGame();
    assert.notEqual(loadState().stones, 123456, "an old copy came back after starting over");
    assert.ok(mem.has("dao:prefs"), "settings (and the Gemini key) should survive starting over");
  } finally {
    g.localStorage = had;
  }
});

test("a companion never sends the same note twice, even though visits are filed outside her chat", () => {
  // A fresh save: low affection, so each companion has only her first note or two to send.
  const base = defaultState();
  const ids = ["linyue", "sutang"];
  let state = { ...base, innerCircle: [], companions: base.companions.map((c) => ({ ...c, recruited: ids.includes(c.id), affection: 5, jealousy: 0 })) } as typeof base;
  const sent: Record<string, string[]> = {};
  for (let i = 0; i < 40; i++) {
    const r = generateProactiveReachOut(state);
    if (!r) continue;
    assert.ok(!(sent[r.companionId] ?? []).includes(r.text), `${r.companionId} sent the same note again`);
    (sent[r.companionId] ??= []).push(r.text);
    // Answered with "Until later" (filed in her visit history, her chat untouched), or a note in the Messages inbox.
    state = i % 2
      ? { ...state, visitLog: { ...(state.visitLog ?? {}), [r.companionId]: [...(state.visitLog?.[r.companionId] ?? []), { text: r.text, at: i }] } }
      : { ...state, inbox: [...(state.inbox ?? []), { id: `n${i}`, kind: "note" as const, companionId: r.companionId, text: r.text, at: i }] };
  }
  assert.ok(Object.keys(sent).length > 0, "nobody had a note to send");
});

test("forge rarity: each rarity rarer than the one below, all rising slowly with luck", () => {
  const order = ["Common", "Spirit", "Earth", "Heaven", "Immortal"] as const;
  let prev: ReturnType<typeof gearRarityOdds> | null = null;
  for (let L = 0; L <= 2.6; L += 0.05) {
    const o = gearRarityOdds(L);
    const sum = order.reduce((a, r) => a + o[r], 0);
    assert.ok(Math.abs(sum - 1) < 1e-9, `odds sum to ${sum} at luck ${L}`);
    // Above Common, every rarity is no likelier than the one below it.
    for (let i = 2; i < order.length; i++) assert.ok(o[order[i]] <= o[order[i - 1]] + 1e-9, `${order[i]} beats ${order[i - 1]} at luck ${L.toFixed(2)}`);
    // Better luck never makes a good piece rarer.
    if (prev) for (const r of ["Earth", "Heaven", "Immortal"] as const) assert.ok(o[r] >= prev[r] - 1e-9, `${r} fell at luck ${L.toFixed(2)}`);
    prev = o;
  }
  // A day in (forge Lv.4, forging ~15, a Hall Master): mostly Common and Spirit, a few blue, purple rare.
  const day = gearRarityOdds(4 * 0.04 + 15 * 0.015 + 0.08);
  assert.ok(day.Earth + day.Heaven + day.Immortal < 0.25, "too many blue or purple pieces early");
  assert.ok(day.Heaven < 0.06, "purple too common early");
});

test("a roster quote never brings in a companion you haven't met, even by an epithet", () => {
  const base = defaultState();
  for (const [id, lines] of Object.entries(IDLE_NEEDS)) {
    const all = getCompanionPack(id)?.idleThoughts ?? [];
    for (const i of Object.keys(lines)) assert.ok(all[Number(i)], `${id}#${i} is not an idle thought`);
    // Only she has joined, at full affection (every line open): no line that needs someone else may show.
    const state = { ...base, companions: base.companions.map((c) => ({ ...c, recruited: c.id === id, affection: c.id === id ? 100 : 0 })) } as typeof base;
    const me = state.companions.find((c) => c.id === id)!;
    const blocked = new Set(Object.keys(lines).map((i) => all[Number(i)]));
    for (let d = 0; d < 40; d++) {
      const t = idleThought(me, state, d * 86_400_000);
      assert.ok(!t || !blocked.has(t), `${id}: “${t?.slice(0, 40)}” shown before its people joined`);
    }
  }
});

test("campaign preparation counts: a full kit and supplies, each gap costs on the march", () => {
  const base = defaultState();
  const target = REALM_TARGETS[0];
  const bare = evaluateCampaignPrep({ ...base, pills: { ...base.pills, qiPill: 0 } }, target, 10);
  assert.ok(!bare.gearOk && !bare.suppliesOk && !bare.provisionsOk, "a bare cultivator passes nothing");
  const marchBare = campaignMarchStart(bare);
  // Two pieces are not a kit; a piece of the boss's tier or the one below counts, only once you can wear it.
  const tier = bare.gearTier;
  assert.equal(tier, 1, "the first campaign boss (Lv.11, tier 2) takes tier 1 or better");
  // Pieces one tier above the asked one (they count, and need Lv.12 to wear).
  const recipes = FORGE_RECIPES.filter((r) => r.tier === tier + 1 && !r.legendary && r.slot);
  const bySlot = new Map<string, (typeof recipes)[number]>();
  for (const r of recipes) if (!bySlot.has(r.slot)) bySlot.set(r.slot, r);
  const kit = (n: number) => {
    const inv = [...bySlot.values()].slice(0, n).map((r) => createGearInstance(r, "Spirit"));
    const lv = XP_TABLE[12];
    return { ...base, skillXp: { ...base.skillXp, blade: lv, flyingsword: lv, spellcraft: lv, ironbody: lv }, inventoryGear: inv, protagonistGear: Object.fromEntries(inv.map((g) => [g.slot, g.uid])) } as typeof base;
  };
  const unworn = kit(6);
  assert.ok(!evaluateCampaignPrep({ ...unworn, skillXp: base.skillXp }, target, 10).gearOk, "pieces above your level counted");
  assert.ok(!evaluateCampaignPrep(kit(2), target, 10).gearOk, "two pieces passed the gear check");
  const fed = { ...kit(6), lifeSkills: { ...base.lifeSkills, provisionDishId: "grilled_minnow", dishes: { ...base.lifeSkills.dishes, grilled_minnow: 9 } } } as typeof base;
  const ready = evaluateCampaignPrep({ ...fed, pills: { ...base.pills, qiPill: 9 }, scrolls: { ...base.scrolls, shieldTalisman: 3 } }, target, 10);
  assert.ok(ready.gearOk && ready.suppliesOk && ready.provisionsOk, JSON.stringify({ g: ready.gearPieces, n: ready.needPieces, d: ready.dishCount }));
  const marchReady = campaignMarchStart(ready);
  assert.ok(marchReady.heroHpPct > marchBare.heroHpPct && marchReady.bossWeakenPct > marchBare.bossWeakenPct, "preparing changed nothing");
});

test("duel supplies: food first, a pill when still low, a ward before a Heavy Strike, strikes only when losing", () => {
  const base = defaultState();
  const kit = {
    ...base,
    pills: { ...base.pills, qiPill: 5, furyPill: 2 },
    scrolls: { ...base.scrolls, shieldTalisman: 3, mountainWard: 2, lightningScroll: 2, fiveThunderSeal: 1, bloodSeal: 2, huntersMark: 1 },
    lifeSkills: { ...base.lifeSkills, provisionDishId: "grilled_minnow", dishes: { ...base.lifeSkills.dishes, grilled_minnow: 3, roast_game: 2 } },
  } as typeof base;
  const maxHp = 2000;
  const at = (hp: number, foe: number, extra: Partial<DuelMoment> = {}) =>
    autoDuelPicks(kit, { hp: hp * maxHp, maxHp, foeHp: foe * 5000, foeMaxHp: 5000, shielded: false, heavyNext: false, campaign: false, now: 0, ...extra }).map((s) => s.key);
  // A fair fight going well uses nothing.
  assert.deepEqual(at(0.85, 0.6), []);
  // Hurt: food first, the food you chose while you hold it; once it runs out, the best dish in the bag.
  const hurt = at(0.4, 0.5);
  assert.equal(hurt[0], "grilled_minnow", JSON.stringify(hurt));
  const noMinnow = { ...kit, lifeSkills: { ...kit.lifeSkills, dishes: { ...kit.lifeSkills.dishes, grilled_minnow: 0 } } } as typeof base;
  assert.equal(duelDish(noMinnow, maxHp)?.key, "roast_game", "the best dish once the chosen one is gone");
  // Still low after eating: a Qi Pill too; with nothing to eat or swallow, the best ward.
  const low = at(0.05, 0.5);
  assert.deepEqual(low, ["grilled_minnow", "qiPill"]);
  const bare = { ...kit, pills: { ...kit.pills, qiPill: 0, furyPill: 0 }, lifeSkills: { ...kit.lifeSkills, dishes: {} } } as typeof base;
  assert.equal(autoDuelPicks(bare, { hp: 600, maxHp, foeHp: 2500, foeMaxHp: 5000, shielded: false, heavyNext: false, campaign: false, now: 0 })[0]?.key, "mountainWard");
  // A Heavy Strike coming: the best ward, not before it is needed.
  assert.deepEqual(at(0.65, 0.5, { heavyNext: true }), ["mountainWard"]);
  assert.deepEqual(at(0.65, 0.5, { heavyNext: true, shielded: true }), []);
  // Losing the race: a strike (the strongest), a siphon when hurt; and a war pill once none is working.
  assert.deepEqual(at(0.7, 0.95), ["fiveThunderSeal", "furyPill"]);
  assert.ok(at(0.5, 0.95).includes("bloodSeal"));
  // A campaign's throne duel takes a war pill at once; not while a pill's buff is working.
  assert.deepEqual(at(0.95, 1, { campaign: true }), ["furyPill"]);
  const buffed = { ...kit, lifeSkills: { ...kit.lifeSkills, buffs: [{ source: "pill" as const, itemId: "clarityPill", label: "", effects: { skillXp: 0.1 }, endsAt: 99 }] } };
  assert.deepEqual(autoDuelPicks(buffed, { hp: 1900, maxHp, foeHp: 5000, foeMaxHp: 5000, shielded: false, heavyNext: false, campaign: true, now: 0 }).map((s) => s.key), ["huntersMark"]);
  // A duel leaves time for a few of each.
  assert.ok(!at(0.3, 0.5, { used: { dish: DUEL_AUTO.perDuel.dish } }).some((k) => k === "roast_game" || k === "grilled_minnow"));
  assert.ok(!at(0.1, 0.5, { used: { pill: DUEL_AUTO.perDuel.pill } }).includes("qiPill"));
  // Using one: it leaves the bag and does what it says.
  const thunder = duelSupplyOf("scroll", "fiveThunderSeal")!;
  const hit = spendDuelSupply(kit, thunder, maxHp, 100, 0)!;
  assert.equal(hit.state.scrolls.fiveThunderSeal, 0);
  assert.equal(hit.dmg, 480);
  const siphon = spendDuelSupply(kit, duelSupplyOf("scroll", "bloodSeal")!, maxHp, 100, 0)!;
  assert.equal(siphon.heal, Math.round(275 * 0.35));
  const war = spendDuelSupply(kit, duelSupplyOf("pill", "furyPill")!, maxHp, 100, 0)!;
  assert.ok(war.state.lifeSkills.buffs.some((b) => b.itemId === "furyPill" && (b.effects.huntAttack ?? 0) > 0) && war.state.pills.furyPill === 1);
  // Higher Scribing tiers hit harder than the first talismans.
  assert.ok(thunder.rank > duelSupplyOf("scroll", "lightningScroll")!.rank);
  assert.ok(duelSupplyOf("scroll", "heavenSwordEdict")!.rank > thunder.rank);
  // The belt shows what you hold, best of each kind, one row.
  const belt = duelBelt(kit, maxHp).map((b) => b.supply.key);
  assert.ok(belt.length <= 6 && belt.includes("qiPill") && belt.includes("mountainWard") && !belt.includes("shieldTalisman"), JSON.stringify(belt));
  // The campaign check counts war pills, every fighting or war talisman, and every fit dish.
  const sup = campaignSupplyCounts(kit);
  assert.equal(sup.pills, 7);
  assert.equal(sup.scrolls, 11);
  const prep = evaluateCampaignPrep({ ...kit, lifeSkills: { ...kit.lifeSkills, provisionDishId: null } }, REALM_TARGETS[0], 10);
  assert.equal(prep.dishCount, 5, "every fit dish in the bag counts");
});

test("Martial overhaul: a fair fight at your level, quick work once you outgrow it, gear tiers ask a level", () => {
  const base = defaultState();
  const at = (lvl: number) => ({ ...base, skillXp: { ...base.skillXp, blade: XP_TABLE[lvl], might: XP_TABLE[lvl], ironbody: XP_TABLE[Math.max(1, lvl - 3)], vitality: XP_TABLE[Math.max(1, lvl - 3)] } }) as typeof base;
  const mon = ZONES[0].monsters[4];
  const ms = monsterStats(0, mon.rank);
  const even = fightPreview(huntProfile(at(ms.level)), { ...mon, weak: undefined, resist: undefined }, ms);
  const ahead = fightPreview(huntProfile(at(ms.level + 16)), { ...mon, weak: undefined, resist: undefined }, ms);
  assert.ok(even.accuracy > 0.55 && even.accuracy < 0.8, `even match lands ${even.accuracy}`);
  assert.ok(even.hits >= 8 && even.hits <= 30, `even fight ${even.hits} swings`);
  assert.ok(ahead.accuracy > 0.9 && ahead.killsPerHour > even.killsPerHour * 1.8, "outlevelling barely helps");
  // Realm and sect stay out of fighting.
  const realm = { ...at(ms.level), realmIndex: 9, buildings: Object.fromEntries(Object.keys(base.buildings).map((k) => [k, 10])) } as typeof base;
  assert.equal(Math.round(huntProfile(realm).atk), Math.round(huntProfile(at(ms.level)).atk), "realm changed your blows");
  // A tier 3 weapon waits for Lv.15 in its style.
  const t3 = FORGE_RECIPES.find((r) => r.slot === "weapon" && r.tier === 3 && r.style === "blade") ?? FORGE_RECIPES.find((r) => r.slot === "weapon" && r.tier === 3)!;
  const sword = createGearInstance(t3, "Spirit");
  assert.ok(!canWear({ ...at(5), inventoryGear: [sword] } as typeof base, sword), "a tier 3 weapon at Lv.5");
  assert.ok(!canWear({ ...at(14), inventoryGear: [sword] } as typeof base, sword), "a tier 3 weapon at Lv.14");
  assert.ok(canWear({ ...at(15), inventoryGear: [sword] } as typeof base, sword), "a tier 3 weapon at Lv.15");
  // Dishes heal fixed amounts, more for higher dishes.
  const dishes = DISHES.filter((d) => d.heal > 0).sort((a, b) => a.reqLevel - b.reqLevel);
  assert.ok(dishHeal(dishes[dishes.length - 1]) > dishHeal(dishes[0]) * 5, "late dishes should heal far more");
});

test("duels: a campaign boss expects a party, and both hit far harder than a hunt", () => {
  const grove = duelFoe(24);
  const boss = duelFoe(24, MARTIAL_TUNING.campaignRounds, 3, MARTIAL_TUNING.campaignHitsToFell);
  assert.ok(boss.hp > grove.hp * 1.5, "a campaign boss should outlast a grove beast");
  assert.ok(boss.atk > grove.atk, "a campaign boss should hit harder");
  // A duel foe fells a fighter of its level in a handful of blows.
  const blows = (typicalHp(24) * MARTIAL_TUNING.duelHpOfHunt) / grove.atk;
  assert.ok(blows <= 6, `a grove foe takes ${blows} blows to fell you`);
});

test("gear: no older forge piece outclasses its tier by more than two-fifths, and a companion's weapon counts", () => {
  for (const r of FORGE_RECIPES.filter((x) => !x.legendary)) {
    const ref = FORGE_RECIPES.find((x) => x.tier === r.tier && x.slot === r.slot && x.line !== undefined && !x.legendary);
    if (!ref) continue;
    // Bare pieces (affixes are random).
    const bare = (x: typeof r) => ({ ...createGearInstance(x, "Spirit"), affixes: [] });
    const a = gearFightStats(bare(r));
    const b = gearFightStats(bare(ref));
    if (b.attack) assert.ok(a.attack <= b.attack * 1.45, `${r.id}: ${a.attack} attack vs ${b.attack}`);
    if (b.hp) assert.ok(a.hp <= b.hp * 1.45, `${r.id}: ${a.hp} health vs ${b.hp}`);
  }
  const base = defaultState();
  const c = base.companions[0];
  const blade = FORGE_RECIPES.find((r) => r.slot === "weapon" && r.tier === 2 && r.line !== undefined)!;
  const g = createGearInstance(blade, "Spirit");
  const armed = { ...base, inventoryGear: [g], companionGear: { ...base.companionGear, [c.id]: { weapon: g.uid } } } as typeof base;
  assert.ok(companionWeaponAttack(armed, { id: c.id, level: 12 }) > companionWeaponAttack(base, { id: c.id, level: 12 }), "arming a companion changed nothing");
  assert.equal(companionWeaponAttack(armed, { id: c.id, level: 3 }), companionWeaponAttack(base, { id: c.id, level: 3 }), "a weapon above her level counted");
});

test("hunting writs: stones open a ground early once its guardian falls, never before", () => {
  const base = defaultState();
  const m = getMartial(base);
  assert.equal(groundWritCost(base, 1), null, "a writ before the guardian falls");
  const beaten = { ...base, realmIndex: 0, stones: 10_000_000, martial: { ...m, bossesDefeated: [ZONES[0].id] } } as typeof base;
  assert.ok(!zoneUnlocked(beaten, 1), "the second ground opened without its realm");
  const cost = groundWritCost(beaten, 1)!;
  assert.ok(cost > 0, "no price for the writ");
  const bought = buyGroundWrit(beaten, 1)!;
  assert.ok(zoneUnlocked(bought, 1) && bought.stones === beaten.stones - cost, "the writ did not open the ground");
  assert.equal(buyGroundWrit({ ...beaten, stones: cost - 1 } as typeof base, 1), null, "a writ bought without the stones");
  assert.equal(groundWritCost({ ...beaten, realmIndex: ZONES[1].realmIndex } as typeof base, 1), null, "a writ offered when the realm already reaches it");
});

test("crafting: a bulk station takes all you can afford (up to the offline window), the forge keeps its batch", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const rich = { ...base, skillXp: { ...base.skillXp, cooking: 1e9 }, resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 1e6])) } as typeof base;
  const dish = DISHES[0];
  const q = startCraft(rich, "cooking", dish.id, BULK_ORDER)!;
  const job = q.jobs![0];
  assert.ok((job.count ?? 1) > 100, `All made only ${job.count}`);
  assert.ok(job.durationMs <= SKILL_TUNING.offlineCapHours * 3_600_000 + 1000, "an order outlasts the offline window");
  // The forge keeps a ceiling per order (each piece rolls its own rarity), far above the old 13, and an order stops at
  // its share of the offline window.
  const forgeCap = stationBatchMax("forge", base);
  assert.ok(forgeCap >= 50 && forgeCap <= 250, `forge order ceiling ${forgeCap}`);
  assert.ok(forgeOrderUnits(60_000, base) === forgeCap, "a quick recipe fills the ceiling");
  assert.ok(forgeOrderUnits(30 * 60_000, base) * 30 * 60_000 <= (SKILL_TUNING.offlineCapHours * 3_600_000) / 3, "a slow order outlasts its share of time away");
});

// ----------------------------------------------------------------------------- a speciality per craft
import { SPECIALITY_CRAFTS, SPECIALITY_RULES, SPECIALITY_TEXT, chooseSpeciality, hasSpeciality, specialityFailMult, specialityGearRarity, specialityNames, specialityOffer, specialityPending, specialityPlenty, specialitySwapCost, specialityThrift, specialityTimeMult, specialityXp, type SpecialityCraft, type SpecialityPicks } from "../src/game/speciality";
import { finishJob as specFinishJob } from "../src/game/engine";
import { skillXpMult as specXpMult } from "../src/game/skillsEngine";
import type { JobStation as SpecStation } from "../src/data/timedActions";

/** Everything in plenty, the four station crafts at `lvl`, and these picks. */
const specAt = (lvl: number, picks?: SpecialityPicks, buildings: Record<string, number> = {}) => {
  const base = fresh();
  return {
    ...base,
    stones: 1e9,
    skillXp: { ...base.skillXp, alchemy: XP_TABLE[lvl], forging: XP_TABLE[lvl], scribing: XP_TABLE[lvl], cooking: XP_TABLE[lvl] },
    resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 1e6])),
    herbs: Object.fromEntries(Object.keys(base.herbs).map((k) => [k, 1e6])),
    buildings: { ...base.buildings, ...buildings },
    specialities: picks,
  } as typeof base;
};
const specAll = (tier: "t1" | "t2", id: string): SpecialityPicks => Object.fromEntries(SPECIALITY_CRAFTS.map((c) => [c, { [tier]: id }]));
/** A first recipe of each craft: at Lv.25 and up it never fails. */
const SPEC_EASY: Record<SpecialityCraft, [SpecStation, string]> = {
  alchemy: ["alchemy", "qiPill"],
  forging: ["forge", "bamboo_sword"],
  scribing: ["scribe", "shieldTalisman"],
  cooking: ["cooking", "grilled_minnow"],
};
const specRandom = <T,>(rnd: () => number, fn: () => T): T => {
  const real = Math.random;
  Math.random = rnd;
  try {
    return fn();
  } finally {
    Math.random = real;
  }
};
const specSeeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
/** The first `n` rolls come up `roll`, the rest run on (a fine piece's bonus stats never settle on one fixed roll). */
const specLead = (roll: number, n: number) => {
  const after = specSeeded(3);
  return () => (n-- > 0 ? roll : after());
};
/** One round started and finished through the real engine, every roll coming up `roll` (or as `roll` deals them). */
const specUnit = (s: ReturnType<typeof specAt>, station: SpecStation, id: string, roll: number | (() => number)) => {
  const q = startCraft(s, station, id, 1);
  assert.ok(q, `could not start ${id}`);
  return { q, done: specRandom(typeof roll === "number" ? () => roll : roll, () => specFinishJob(q, q.jobs![0])) };
};
/** How many of a craft's item a state holds (pieces for the forge). */
const specMade = (s: ReturnType<typeof specAt>, craft: SpecialityCraft, id: string): number =>
  craft === "alchemy" ? (s.pills as Record<string, number>)[id] ?? 0 : craft === "scribing" ? (s.scrolls as Record<string, number>)[id] ?? 0 : craft === "cooking" ? s.lifeSkills.dishes[id] ?? 0 : s.inventoryGear.length;

test("speciality: nothing below Lv.25, the first pick is free, the other way costs stones that grow with the realm", () => {
  const low = specAt(24);
  for (const c of SPECIALITY_CRAFTS) {
    assert.deepEqual(specialityOffer(low, c).map((t) => t.open), [false, false], `${c} offered below Lv.25`);
    assert.equal(specialityPending(low, c), 0);
    assert.equal(chooseSpeciality(low, c, "swift"), null, `${c} picked below Lv.25`);
  }
  // Only the four station crafts have one.
  for (const other of ["tempering", "farming", "mining", "meditation"] as const) {
    assert.deepEqual(specialityOffer(specAt(99), other), []);
    assert.equal(chooseSpeciality({ ...specAt(99), skillXp: { ...specAt(99).skillXp, [other]: XP_TABLE[99] } }, other, "swift"), null, `${other} took a speciality`);
  }
  // Lv.25: the first tier is open, the second waits for Lv.60.
  const at25 = { ...specAt(25), stones: 500 };
  assert.deepEqual(specialityOffer(at25, "alchemy").map((t) => [t.level, t.open, t.chosen]), [[25, true, null], [60, false, null]]);
  assert.equal(specialityPending(at25, "alchemy"), 1);
  assert.equal(chooseSpeciality(at25, "alchemy", "plenty"), null, "the second tier picked at Lv.25");
  const picked = chooseSpeciality(at25, "alchemy", "swift")!;
  assert.ok(picked && hasSpeciality(picked, "alchemy", "swift"), "the first pick failed");
  assert.equal(picked.stones, 500, "the first pick cost stones");
  assert.equal(specialityPending(picked, "alchemy"), 0);
  assert.equal(specialityPending(picked, "cooking"), 1, "one craft's pick answered another's");
  assert.deepEqual(specialityNames(picked, "alchemy"), [SPECIALITY_TEXT.alchemy.swift.name]);
  assert.equal(chooseSpeciality(picked, "alchemy", "swift"), null, "the same way picked twice");
  // The other way: stones, by the realm, and not without them.
  const cost = specialitySwapCost(picked);
  assert.equal(cost, SPECIALITY_RULES.swapStonesPerRealm * (picked.realmIndex + 1));
  assert.ok(specialitySwapCost({ realmIndex: 8 }) === SPECIALITY_RULES.swapStonesPerRealm * 9 && specialitySwapCost({ realmIndex: 8 }) > cost, "the swap does not grow with the realm");
  assert.equal(chooseSpeciality(picked, "alchemy", "thrifty"), null, "swapped without the stones");
  assert.equal(chooseSpeciality({ ...picked, stones: cost - 1 }, "alchemy", "thrifty"), null, "swapped one stone short");
  const swapped = chooseSpeciality({ ...picked, stones: cost + 7 }, "alchemy", "thrifty")!;
  assert.ok(swapped && hasSpeciality(swapped, "alchemy", "thrifty") && !hasSpeciality(swapped, "alchemy", "swift"));
  assert.equal(swapped.stones, 7, "the swap took the wrong stones");
  // Lv.60 opens the second tier; each tier keeps its own pick, and a save keeps both.
  const at60 = specAt(60, swapped.specialities);
  assert.equal(specialityPending(at60, "alchemy"), 1);
  const both = chooseSpeciality(at60, "alchemy", "sure")!;
  assert.equal(both.stones, at60.stones, "the second tier's first pick cost stones");
  const loaded = normalizeState(JSON.parse(JSON.stringify(both)));
  assert.deepEqual(loaded.specialities?.alchemy, { t1: "thrifty", t2: "sure" }, "a save lost the picks");
  assert.ok(hasSpeciality(loaded, "alchemy", "thrifty") && hasSpeciality(loaded, "alchemy", "sure"));
  // A pick the level doesn't allow, or a word the game doesn't know, does nothing.
  const forged = specAt(24, { alchemy: { t1: "swift", t2: "sure" }, cooking: { t1: "plenty" } });
  assert.equal(specialityTimeMult(forged, "alchemy"), 1);
  assert.equal(specialityFailMult(forged, "alchemy"), 1);
  assert.equal(specialityOffer(specAt(70, { cooking: { t1: "plenty", t2: "nonsense" } }), "cooking").some((t) => t.chosen), false, "a wrong word counted as a pick");
  // Every label stays short: a name of one or two words, an effect of two to four.
  for (const c of SPECIALITY_CRAFTS) {
    for (const t of Object.values(SPECIALITY_TEXT[c])) {
      assert.ok(t.name.split(" ").length <= 2, `${t.name} is long`);
      const words = t.effect.split(" ").filter((w) => w !== "·").length;
      assert.ok(words >= 2 && words <= 4 && t.effect.length <= 26, `“${t.effect}” is not a short line`);
      assert.ok(!/[\u2014"']/.test(t.name + t.effect), `${t.name}: house style`);
    }
  }
});

test("speciality: Swift takes 12% off the real round of its craft, and only of its craft", () => {
  for (const c of SPECIALITY_CRAFTS) {
    const [station, id] = SPEC_EASY[c];
    const plain = planCraft(specAt(25), station, id)!;
    const swift = specAt(25, { [c]: { t1: "swift" } });
    const quick = planCraft(swift, station, id)!;
    assert.ok(Math.abs(quick.unitMs - plain.unitMs * (1 - SPECIALITY_RULES.swiftTime)) <= 1, `${c}: ${plain.unitMs} ms became ${quick.unitMs} ms`);
    // The order that is started runs at that pace (the job keeps it, away too).
    const job = startCraft(swift, station, id, 1)!.jobs![0];
    assert.equal(job.durationMs, quick.unitMs, `${c}: the job does not run at the previewed pace`);
    const five = c === "forging" ? null : startCraft(swift, station, id, 5)!.jobs![0];
    if (five) assert.equal(five.endsAt - five.startedAt, quick.unitMs * 5);
    // Another craft's round is untouched, and so is the other way of the tier.
    for (const o of SPECIALITY_CRAFTS.filter((x) => x !== c)) assert.equal(planCraft(swift, ...SPEC_EASY[o])!.unitMs, planCraft(specAt(25), ...SPEC_EASY[o])!.unitMs, `${c}'s Swift sped ${o}`);
    assert.equal(planCraft(specAt(25, { [c]: { t1: "thrifty" } }), station, id)!.unitMs, plain.unitMs);
  }
  assert.equal(planCraft(specAt(25, { tempering: { t1: "swift" } }), "tempering", "iron_sand_bath")!.unitMs, planCraft(specAt(25), "tempering", "iron_sand_bath")!.unitMs, "a craft without a speciality sped up");
});

test("speciality: Thrifty gives a round's materials back (not its stones) 12% of the time, in every craft", () => {
  const p = SPECIALITY_RULES.thriftChance;
  for (const c of SPECIALITY_CRAFTS) {
    const [station, id] = SPEC_EASY[c];
    const cost = planCraft(specAt(25), station, id)!.unitCost;
    const mats = Object.entries({ ...cost.resources }) as [string, number][];
    const herbs = Object.entries({ ...cost.herbs }) as [string, number][];
    assert.ok(mats.length + herbs.length > 0, `${id} takes no materials`);
    const plain = specUnit(specAt(25), station, id, p - 0.01).done;
    const thrifty = specUnit(specAt(25, { [c]: { t1: "thrifty" } }), station, id, p - 0.01).done;
    for (const [k, n] of mats) assert.equal((thrifty.resources as Record<string, number>)[k] - (plain.resources as Record<string, number>)[k], n, `${c}: ${k} did not come back`);
    for (const [k, n] of herbs) assert.equal((thrifty.herbs as Record<string, number>)[k] - (plain.herbs as Record<string, number>)[k], n, `${c}: ${k} did not come back`);
    assert.equal(thrifty.stones, plain.stones, `${c}: the stones came back too`);
    assert.equal(specMade(thrifty, c, id), specMade(plain, c, id), `${c}: a spared round made a different amount`);
    // A roll at the chance or above keeps nothing, and another craft's Thrifty is not this one's.
    const miss = specUnit(specAt(25, { [c]: { t1: "thrifty" } }), station, id, p).done;
    const others = specUnit(specAt(25, Object.fromEntries(SPECIALITY_CRAFTS.filter((x) => x !== c).map((x) => [x, { t1: "thrifty" }]))), station, id, p - 0.01).done;
    for (const [k] of mats) {
      assert.equal((miss.resources as Record<string, number>)[k], (plain.resources as Record<string, number>)[k], `${c}: kept on a miss`);
      assert.equal((others.resources as Record<string, number>)[k], (plain.resources as Record<string, number>)[k], `${c}: another craft's Thrifty returned its materials`);
    }
  }
  // A whole order through the engine, as after time away: about one round in eight gives back, the rest are paid;
  // a running order keeps the tally for its card.
  const s = specAt(30, { cooking: { t1: "thrifty" } });
  const q = startCraft(s, "cooking", "grilled_minnow", 2000)!;
  const job = q.jobs![0];
  const [[key, per]] = Object.entries(job.unitCost!.resources!) as [string, number][];
  const { half, done } = specRandom(specSeeded(11), () => {
    const half = completeFinishedJobs(q, job.startedAt + Math.floor(job.durationMs / 2));
    return { half, done: completeFinishedJobs(half, job.endsAt + 1) };
  });
  const back = ((done.resources as Record<string, number>)[key] - (q.resources as Record<string, number>)[key]) / per;
  assert.ok(back / job.count! > 0.09 && back / job.count! < 0.15, `${back} of ${job.count} rounds gave back`);
  const spared = half.jobs!.find((j) => j.id === job.id)?.spared ?? 0;
  assert.ok(spared > 0 && spared <= back, `the running order counts ${spared} spared`);
  const plainOrder = startCraft(specAt(30), "cooking", "grilled_minnow", 2000)!;
  const paid = specRandom(specSeeded(11), () => completeFinishedJobs(plainOrder, plainOrder.jobs![0].endsAt + 1));
  assert.equal((paid.resources as Record<string, number>)[key], (q.resources as Record<string, number>)[key], "materials came back without the speciality");
});

test("speciality: Plenty makes a second pill, talisman or dish 12% of the time; at the forge, a grade finer", () => {
  const p = SPECIALITY_RULES.plentyChance;
  assert.equal(specialityPlenty(specAt(59, specAll("t2", "plenty")), "alchemy"), 0, "Plenty before Lv.60");
  for (const c of ["alchemy", "scribing", "cooking"] as const) {
    const [station, id] = SPEC_EASY[c];
    const plenty = specAt(60, { [c]: { t2: "plenty" } });
    const made = (s: ReturnType<typeof specAt>, roll: number) => {
      const { q, done } = specUnit(s, station, id, roll);
      return specMade(done, c, id) - specMade(q, c, id);
    };
    assert.equal(made(plenty, p - 0.01) - made(specAt(60), p - 0.01), 1, `${c}: no second one`);
    assert.equal(made(plenty, p) - made(specAt(60), p), 0, `${c}: a second one on a miss`);
    assert.ok(made(specAt(60), 0.6) === 1 && made(plenty, 0.6) === 1, `${c}: a plain round made more than one`);
    assert.equal(made(specAt(60, { [c]: { t2: "sure" } }), p - 0.01), made(specAt(60), p - 0.01), `${c}: the other way made two`);
  }
  // A whole order through the engine: about 12% more pills, and the loot feed counts them.
  const s = specAt(60, { alchemy: { t2: "plenty" } });
  const q = startCraft(s, "alchemy", "qiPill", 2000)!;
  const job = q.jobs![0];
  const fed: number[] = [];
  const g = globalThis as { window?: unknown };
  const had = g.window;
  g.window = { setTimeout: (f: () => void) => f() };
  setCraftLootListener((_job, qty) => fed.push(qty));
  let done: typeof s;
  try {
    done = specRandom(specSeeded(5), () => completeFinishedJobs(q, job.endsAt));
  } finally {
    setCraftLootListener(null);
    g.window = had;
  }
  const pills = done.pills.qiPill - q.pills.qiPill;
  assert.ok(pills / job.count! > 1.09 && pills / job.count! < 1.15, `${pills} pills from ${job.count} rounds`);
  assert.deepEqual(fed, [pills], "the loot feed missed the second pills");
  // The forge: a second piece makes little sense, so Fine Finish lifts the grade one step, never past Immortal.
  const fine = specAt(60, { forging: { t2: "plenty" } });
  const grades = ["Common", "Spirit", "Earth", "Heaven", "Immortal"] as const;
  grades.forEach((r, i) => {
    assert.equal(specialityGearRarity(fine, r, () => p - 0.01), grades[Math.min(4, i + 1)], `${r} was not lifted`);
    assert.equal(specialityGearRarity(fine, r, () => p), r, `${r} lifted on a miss`);
    assert.equal(specialityGearRarity(specAt(60), r, () => 0), r, "lifted without the speciality");
  });
  assert.equal(specialityGearRarity(fine, "Legendary", () => 0), "Legendary");
  // And the piece the forge really makes (its first rolls: does it fail, its grade, the lift): low enough for the
  // lift, then the same rolls too high for it.
  const piece = (st: ReturnType<typeof specAt>, roll: number) => specUnit(st, "forge", "bamboo_sword", specLead(roll, 3)).done.inventoryGear[0].rarity;
  const plainLow = piece(specAt(60), p - 0.01);
  assert.ok(plainLow !== "Immortal" && plainLow !== "Common", `a roll of ${p - 0.01} forged ${plainLow}`);
  assert.equal(piece(fine, p - 0.01), grades[grades.indexOf(plainLow as (typeof grades)[number]) + 1], "the forged piece is not a grade finer");
  assert.equal(piece(fine, 0.5), piece(specAt(60), 0.5), "a finer piece on a miss");
});

test("speciality: Sure hand halves the real fail chance and teaches a tenth more; at the forge, no piece is Common", () => {
  const edge: Record<"alchemy" | "scribing" | "cooking", [SpecStation, string]> = {
    alchemy: ["alchemy", "thunderWarPill"],
    scribing: ["scribe", "thunderDrumTalisman"],
    cooking: ["cooking", "thunder_haunch_roast"],
  };
  const halls = { talisman_pavilion: 4, artifact_forge: 10 };
  const plain = specAt(64, undefined, halls);
  for (const c of ["alchemy", "scribing", "cooking"] as const) {
    const [station, id] = edge[c];
    const sure = specAt(64, { [c]: { t2: "sure" } }, halls);
    const p0 = craftFailChance(plain, station, id);
    assert.ok(p0 > 0.05, `${id} never fails at Lv.64 (${p0})`);
    assert.ok(Math.abs(craftFailChance(sure, station, id) - p0 * SPECIALITY_RULES.sureFailMult) < 1e-12, `${c}: ${p0} became ${craftFailChance(sure, station, id)}`);
    assert.ok(Math.abs(craftFailChance(sure, station, id, true) - craftFailChance(plain, station, id, true) / 2) < 1e-12, `${c}: not halved under Focus`);
    assert.equal(craftFailChance(specAt(64, { [c]: { t2: "plenty" } }, halls), station, id), p0, `${c}: the other way steadied the hand`);
    // A roll between the two chances: the plain round is lost, the sure one is made.
    const roll = p0 * 0.75;
    const lost = specUnit(plain, station, id, roll);
    const kept = specUnit(sure, station, id, roll);
    assert.equal(specMade(lost.done, c, id) - specMade(lost.q, c, id), 0, `${c}: a failed round made something`);
    assert.equal((lost.done.counters.failedCrafts ?? 0) - (lost.q.counters.failedCrafts ?? 0), 1);
    assert.ok(specMade(kept.done, c, id) - specMade(kept.q, c, id) >= 1, `${c}: the sure hand still failed at ${roll}`);
    assert.equal(kept.done.counters.failedCrafts ?? 0, kept.q.counters.failedCrafts ?? 0);
  }
  // Experience: the multiplier the previews read, and what a finished round really adds, in all four crafts.
  const forgeId = FORGE_RECIPES.filter((r) => r.slot && !r.legendary && !r.cityExclusive && r.reqSkillLevel <= 64 && r.minForgeLevel <= 10).sort((a, b) => b.reqSkillLevel - a.reqSkillLevel)[0].id;
  const rounds: Record<SpecialityCraft, [SpecStation, string]> = { ...edge, forging: ["forge", forgeId] };
  for (const c of SPECIALITY_CRAFTS) {
    const [station, id] = rounds[c];
    const sure = specAt(64, { [c]: { t2: "sure" } }, halls);
    assert.equal(specialityXp(sure, c), SPECIALITY_RULES.sureXp);
    assert.ok(Math.abs(specXpMult(sure, c) / specXpMult(plain, c) - 1.1) < 1e-9, `${c}: the XP multiplier is ×${specXpMult(sure, c) / specXpMult(plain, c)}`);
    const gain = (st: ReturnType<typeof specAt>) => {
      const { q, done } = specUnit(st, station, id, 0.999);
      return done.skillXp[c] - q.skillXp[c];
    };
    const g0 = gain(plain);
    const g1 = gain(sure);
    assert.ok(g0 >= 20, `${id} teaches only ${g0} XP`);
    assert.ok(Math.abs(g1 - g0 * 1.1) <= 1, `${c}: ${g0} XP became ${g1}`);
    for (const o of SPECIALITY_CRAFTS.filter((x) => x !== c)) assert.equal(specXpMult(sure, o), specXpMult(plain, o), `${c}'s Sure hand taught ${o}`);
  }
  // The forge has no failures to halve: True Strike never leaves a piece Common.
  const strike = specAt(64, { forging: { t2: "sure" } }, halls);
  assert.equal(craftFailChance(plain, "forge", "bamboo_sword"), 0);
  assert.equal(specialityGearRarity(strike, "Common", () => 0), "Spirit");
  assert.equal(specialityGearRarity(strike, "Heaven", () => 0), "Heaven");
  const piece = (st: ReturnType<typeof specAt>) => specUnit(st, "forge", "bamboo_sword", 0.97).done.inventoryGear[0].rarity;
  assert.equal(piece(plain), "Common", "a roll of 0.97 no longer forges a Common piece");
  assert.equal(piece(strike), "Spirit", "True Strike left a piece Common");
});

test("speciality: a save from before it loads, offers the choice and crafts as it always did", () => {
  const old = normalizeState(JSON.parse(JSON.stringify(specAt(70))));
  assert.equal(old.specialities, undefined);
  let draws = 0;
  const counting = (roll: number) => () => (draws++, roll);
  for (const c of SPECIALITY_CRAFTS) {
    const [station, id] = SPEC_EASY[c];
    // Open and waiting (the dot in the Life grid), with nothing in effect.
    assert.equal(specialityPending(old, c), 2);
    assert.deepEqual([specialityTimeMult(old, c), specialityThrift(old, c), specialityPlenty(old, c), specialityFailMult(old, c), specialityXp(old, c)], [1, 0, 0, 1, 0]);
    assert.equal(specialityGearRarity(old, "Common", () => assert.fail("a roll without a speciality")), "Common");
    // The same round as a save that says so in full, to the number; and no roll more than it ever drew.
    const empty = { ...old, specialities: { [c]: {} } };
    assert.equal(planCraft(old, station, id)!.unitMs, planCraft(empty, station, id)!.unitMs);
    assert.ok(Math.abs(planCraft(old, station, id)!.unitMs * (1 - SPECIALITY_RULES.swiftTime) - planCraft({ ...old, specialities: { [c]: { t1: "swift" } } }, station, id)!.unitMs) <= 1);
    const run = (s: typeof old, roll: number) => {
      const q = startCraft(s, station, id, 1)!;
      draws = 0;
      const done = specRandom(counting(roll), () => specFinishJob(q, q.jobs![0]));
      return { n: draws, made: specMade(done, c, id) - specMade(q, c, id), xp: done.skillXp[c] - q.skillXp[c], mats: JSON.stringify([done.resources, done.herbs]) === JSON.stringify([q.resources, q.herbs]) };
    };
    const was = run(old, 0.5);
    const thrifty = run({ ...old, specialities: { [c]: { t1: "thrifty" } } }, 0.5);
    assert.equal(was.mats, true, `${c}: an old save got materials back`);
    assert.equal(thrifty.n, was.n + 1, `${c}: an old save draws ${was.n} rolls, Thrifty ${thrifty.n}`);
    assert.deepEqual([thrifty.made, thrifty.xp, thrifty.mats], [was.made, was.xp, true]);
    assert.deepEqual(run(empty, 0.5), was);
  }
});

test("outgrown work teaches less, and weak food doesn't count for a campaign", () => {
  assert.equal(outgrownXpMult(11, 1), 1, "full XP within ten levels");
  assert.ok(outgrownXpMult(16, 1) < 1 && outgrownXpMult(16, 1) > 0.1, "no fade five levels past the grace");
  assert.equal(outgrownXpMult(99, 1), 0.1, "the floor is a tenth");
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const minnow = DISHES[0];
  const at = (lvl: number) => planCraft({ ...base, skillXp: { ...base.skillXp, cooking: XP_TABLE[lvl] } } as typeof base, "cooking", minnow.id)!.xp;
  assert.ok(at(60) < at(10), "a Lv.60 cook learns as much from minnows as a Lv.10");
  const late = REALM_TARGETS.find((t) => t.recommendedPower >= 40)!;
  const fed = { ...base, lifeSkills: { ...base.lifeSkills, provisionDishId: minnow.id, dishes: { ...base.lifeSkills.dishes, [minnow.id]: 999 } } } as typeof base;
  const r = evaluateCampaignPrep(fed, late, 50);
  assert.ok(r.dishTooWeak && !r.provisionsOk, "minnows passed the provisions check for a late boss");
});

test("outgrown creatures teach less: fitting prey is the best hunting XP", () => {
  assert.equal(huntXpFade(30, 30 - MARTIAL_TUNING.huntXpGrace), 1, "full XP within the grace");
  assert.equal(huntXpFade(99, 1), MARTIAL_TUNING.huntXpFloor, "the floor holds");
  const g = hunter(9) as GameState;
  g.skillXp = { ...g.skillXp, blade: XP_TABLE[60], might: XP_TABLE[60], ironbody: XP_TABLE[57], vitality: XP_TABLE[57] };
  const p = huntProfile(g);
  const rate = (zi: number) => {
    const m = ZONES[zi].monsters[3];
    return fightPreview(p, m, monsterStats(zi, m.rank), 0).xpPerHour;
  };
  const fitting = rate(8);
  for (const zi of [0, 2, 4, 6]) assert.ok(rate(zi) < fitting, `zone ${zi} out-teaches fitting prey at Combat Lv.60`);
});

test("a kill pays for the time it took: felling the first creature in seconds never beats the next ground", () => {
  const g = hunter(1) as GameState;
  g.skillXp = { ...g.skillXp, blade: XP_TABLE[13], might: XP_TABLE[13], ironbody: XP_TABLE[11], vitality: XP_TABLE[9] };
  const p = huntProfile(g);
  const prev = (zi: number, rank: number) => {
    const m = ZONES[zi].monsters.find((x) => x.rank === rank)!;
    return fightPreview(p, m, monsterStats(zi, rank), 0);
  };
  const kit = prev(0, 1);
  assert.ok(kit.xpPace < 1, "a creature felled far faster than built pays less per kill");
  assert.ok(kit.xpPerHour < prev(1, 1).xpPerHour, "the next ground teaches more per hour than the first creature");
  assert.ok(prev(0, 1).xpPerHour < prev(0, 4).xpPerHour, "tougher prey on the same ground teaches more");
});

test("outgrown spots yield fewer materials, never below the floor", () => {
  assert.equal(outgrownDropMult(11, 1), 1, "full yield within ten levels");
  assert.equal(outgrownDropMult(99, 1), SKILL_TUNING.outgrownDropFloor, "the floor holds");
  assert.ok(outgrownDropMult(20, 4) > outgrownDropMult(32, 4), "fewer the further you outgrow it");
});

test("Might and Vitality open stance arts that count on the hunt", () => {
  const g = hunter(5) as GameState;
  const at = (might: number, vit: number) => huntProfile({ ...g, skillXp: { ...g.skillXp, might: XP_TABLE[might], vitality: XP_TABLE[vit] } } as GameState);
  const low = at(9, 11);
  const high = at(94, 96);
  assert.ok(high.critMult > low.critMult && high.crit > low.crit, "Might's arts did not sharpen critical blows");
  assert.ok(high.mendPerKill > low.mendPerKill, "Vitality's arts did not mend between fights");
  assert.ok(unlocksFor("might").size >= 8 && unlocksFor("vitality").size >= 8, "the stance skills open nothing on their record");
});

test("the Ladder of Arms reads your tier, the next one and what each asks", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const l0 = armsLadder(base);
  assert.equal(l0.tiers.length, 14);
  assert.ok(l0.tiers.every((t) => t.pieces.length === 11), "a tier is one weapon of your style and ten other pieces");
  assert.equal(l0.yours, 0);
  assert.equal(l0.reach, 1, "a fresh fighter reaches the first tier");
  assert.ok(l0.tiers[13].set.defense > l0.tiers[0].set.defense * 5, "the top tier is not much stronger than the first");
  // Wear three pieces of the third line: that is your tier.
  const recs = l0.tiers[2].pieces.filter((r) => r.slot !== "weapon").slice(0, 3);
  const gear = recs.map((r) => createGearInstance(r, "Common"));
  const worn = { ...base, inventoryGear: [...base.inventoryGear, ...gear], protagonistGear: Object.fromEntries(gear.map((g) => [g.slot, g.uid])) } as typeof base;
  const l = armsLadder(worn);
  assert.equal(l.yours, 3);
  assert.equal(l.next, 4);
  assert.equal(l.tiers[2].owned.size, 3);
  assert.equal(l.tiers[2].worn, 3);
});

test("the XP tracker reads the work under way, and level-ups know what they open", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  assert.equal(xpRate(base, "cooking"), null, "an idle kitchen has a pace");
  const rich = { ...base, resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 1e6])) } as typeof base;
  const cooking = startCraft(rich, "cooking", DISHES[0].id, 10)!;
  const r = xpRate(cooking, "cooking", Date.now() + 10)!;
  assert.ok(r && r.perHour > 1000 && r.msToNext !== null && r.msToNext > 0, `pace ${JSON.stringify(r)}`);
  const opens = unlocksBetween("cooking", 1, 3).map((u) => u.name);
  assert.ok(opens.includes(DISHES.find((d) => d.reqLevel === 3)!.name), `Lv.3 opens ${opens.join(", ")}`);
  assert.ok(unlocksBetween("flyingsword", 7, 8).some((u) => u.name === "tier 2 weapons"), "a style level opens its weapons");
});

test("failure fades with level: a new recipe burns, a mastered one never does, and a burnt unit gives nothing", () => {
  assert.ok(failChance("cooking", 1, 1) > 0.3, "a first dish hardly burns");
  assert.ok(failChance("cooking", 13, 1) < failChance("cooking", 2, 1), "levels don't steady the hand");
  assert.equal(failChance("cooking", sureLevel("cooking", 1), 1), 0, "it still burns at its sure level");
  assert.ok(failChance("cooking", 1, 1, 10) < failChance("cooking", 1, 1, 0), "a higher kitchen changes nothing");
  assert.equal(failChance("forge", 1, 1), 0, "the forge burns gear");
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const rich = { ...base, resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 1e6])) } as typeof base;
  const q = startCraft(rich, "cooking", DISHES[0].id, 400)!;
  const done = completeFinishedJobs(q, q.jobs![0].endsAt + 1);
  const made = (done.lifeSkills.dishes[DISHES[0].id] ?? 0) - (rich.lifeSkills.dishes[DISHES[0].id] ?? 0);
  const failed = done.counters.failedCrafts ?? 0;
  assert.ok(failed > 40 && failed < 220, `${failed} of 400 burnt`);
  assert.ok(made >= 400 - failed && made < 400, `made ${made} with ${failed} burnt`);
});

test("a finished forge celebrates the piece it made, not the oldest in the bag", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const recipes = FORGE_RECIPES.filter((r) => r.tier === 1 && r.slot && !r.legendary);
  const old = createGearInstance(recipes[0], "Spirit");
  const r = recipes.find((x) => x.slot !== recipes[0].slot) ?? recipes[1];
  const rich = { ...base, stones: 1e9, inventoryGear: [old], resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 1e6])) } as typeof base;
  const q = startCraft(rich, "forge", r.id, 1);
  assert.ok(q, `could not forge ${r.id}`);
  const seen: { recipeId?: string }[][] = [];
  const g = globalThis as { window?: unknown };
  const had = g.window;
  g.window = { setTimeout: (f: () => void) => f() };
  setCraftLootListener((_job, _qty, gear) => seen.push(gear));
  try {
    completeFinishedJobs(q!, q!.jobs![0].endsAt);
  } finally {
    setCraftLootListener(null);
    g.window = had;
  }
  assert.equal(seen.length, 1, "no celebration");
  assert.deepEqual(seen[0].map((x) => x.recipeId), [r.id], "celebrated the wrong piece");
});

test("every hunting-ground piece has its own line of lore", () => {
  const lines = FORGE_RECIPES.filter((r) => r.id.startsWith("line_"));
  assert.ok(lines.length >= 182);
  for (const r of lines) assert.ok(GEAR_LINE_LORE[r.id], `${r.id} has no lore`);
  for (const id of Object.keys(GEAR_LINE_LORE)) assert.ok(lines.some((r) => r.id === id), `lore for a piece that doesn't exist: ${id}`);
  assert.equal(new Set(Object.values(GEAR_LINE_LORE)).size, Object.keys(GEAR_LINE_LORE).length, "two pieces share a line");
});

test("item lore: the tally counts what comes in, opens notes II and III, and every item has its notes", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  assert.ok(base.itemTally, "a fresh save has no tally");
  const more = { ...base, resources: { ...base.resources, copper_ore: (base.resources.copper_ore ?? 0) + 150 } } as typeof base;
  const t = tallyGains(base, more);
  assert.equal((t.itemTally?.["resource:copper_ore"] ?? 0) - (base.itemTally?.["resource:copper_ore"] ?? 0), 150);
  assert.equal(tallyGains(base, base), base, "nothing came in, yet the state changed");
  const v = itemLoreView({ itemTally: { "resource:copper_ore": 150 } }, "resource", "copper_ore")!;
  assert.equal(v.tier, 1);
  assert.equal(v.notes.length, 1);
  assert.deepEqual(v.next, { have: 150, need: 1000 });
  assert.ok(hasNewLore({ itemTally: { "resource:copper_ore": 150 } }, "resource", "copper_ore"));
  const seen = markLoreSeen({ ...base, itemTally: { "resource:copper_ore": 150 } } as typeof base, "resource", "copper_ore");
  assert.ok(!hasNewLore(seen, "resource", "copper_ore"));
  // Gear counts by recipe when a new piece arrives.
  const r = FORGE_RECIPES.find((x) => x.slot && x.tier === 1)!;
  const g = tallyGains(base, { ...base, inventoryGear: [createGearInstance(r, "Spirit"), ...base.inventoryGear] } as typeof base);
  assert.equal(g.itemTally?.[`gear:${r.id}`], (base.itemTally?.[`gear:${r.id}`] ?? 0) + 1);
  // An older save starts from what it holds.
  const old = normalizeState({ ...JSON.parse(JSON.stringify(defaultState())), itemTally: undefined, herbs: { grass: 640 } });
  assert.equal(old.itemTally?.["crop:grass"], 640);
  // Every item has notes II and III, and every note belongs to an item.
  const ids = [
    ...RESOURCE_LIST.map((x) => `resource:${x.key}`),
    ...Object.keys(GARDEN_CROPS).map((k) => `crop:${k}`),
    ...PILLS.map((p) => `pill:${p.key}`),
    ...SCROLL_RECIPES.map((x) => `scroll:${x.key}`),
    ...DISHES.map((d) => `dish:${d.id}`),
    ...FORGE_RECIPES.filter((x) => x.slot).map((x) => `gear:${x.id}`),
  ];
  for (const id of ids) assert.ok(ITEM_LORE[id]?.length === 2 && ITEM_LORE[id].every((n) => n.length > 20), `${id} has no lore`);
  const known = new Set(ids);
  for (const k of Object.keys(ITEM_LORE)) assert.ok(known.has(k), `lore for no item: ${k}`);
});

test("lanterns, gazetteers and petitions: earned, sealed, granted", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  // A lantern gives a share of the level gap, and is spent.
  const lit = lightLantern(grantLanterns(base, { insight: 2 }), "insight", "cooking")!;
  assert.ok(lit && (lit.lanterns?.insight ?? 0) === 1 && (lit.skillXp.cooking ?? 0) > (base.skillXp.cooking ?? 0), "the lantern did nothing");
  assert.equal(lightLantern(base, "insight", "cooking"), null, "a lantern lit from nothing");
  // A gazetteer chapter seals only when every task is done, and its perk then speeds the region's gathering.
  assert.equal(claimGazetteer(base, 0), null, "a blank chapter sealed");
  const m = getMartial(base);
  const z = ZONES[0];
  const spots = gatheringInRegion(0).slice(0, 3);
  const done = {
    ...base,
    skillXp: { ...base.skillXp, blade: XP_TABLE[12], might: XP_TABLE[12], ironbody: XP_TABLE[9], vitality: XP_TABLE[9] },
    martial: { ...m, kills: { ...m.kills, [z.monsters[0].id]: 120 } },
    lifeSkills: { ...base.lifeSkills, mastery: { ...base.lifeSkills.mastery, ...Object.fromEntries(spots.map((n) => [n.id, 5])) } },
  } as typeof base;
  assert.ok(gazetteerReady(done, 0), JSON.stringify(gazetteerTasks(0, 0).map((t) => t.progress(done))));
  const sealed = claimGazetteer(done, 0)!;
  assert.ok(sealed.gazetteers?.[z.id] === 1 && (sealed.lanterns?.insight ?? 0) === 1, "the seal gave nothing");
  assert.ok(gazetteerGatherSpeed(sealed, spots[0].id) > 0 && gazetteerGatherSpeed(base, spots[0].id) === 0, "no gathering perk");
  // Petitions: every key is real, and one is granted only with its levels and goods.
  for (const p of PETITIONS) {
    for (const d of p.deliver) assert.ok(ownedCount(base, d.kind, d.key) >= 0 && (d.kind !== "dish" || DISHES.some((x) => x.id === d.key)), `${p.id}: ${d.key}`);
  }
  const first = openPetitions(base)[0];
  assert.ok(first, "no petition open at the start");
  assert.equal(grantPetition(base, first.id), null, "a petition granted with nothing");
});

test("skilling outfits turn up while you work and add experience", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  assert.equal(outfitXpBonus(base, "cooking"), 0, "an empty garb gives experience");
  // Cooking at your level turns up pieces (about one per twenty hours); a night of Lv.1 minnows at Lv.40 hardly any.
  const at = (lvl: number) => ({ ...base, skillXp: { ...base.skillXp, cooking: XP_TABLE[lvl] }, resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 1e6])), herbs: Object.fromEntries(Object.keys(base.herbs).map((k) => [k, 1e6])) }) as typeof base;
  const cookFor = (s0: typeof base, dishId: string, orders: number) => {
    let s = s0;
    for (let i = 0; i < orders; i++) {
      // Each order starts at the cook's original level: a bulk order levels fast, and an outgrown dish finds less.
      s = { ...s, skillXp: { ...s.skillXp, cooking: s0.skillXp.cooking } };
      const q = startCraft(s, "cooking", dishId, BULK_ORDER)!;
      s = completeFinishedJobs(q, q.jobs![0].endsAt + 1);
    }
    return s;
  };
  // A dish at the cook's level, kept at Lv.40: about seven pieces' worth of chances.
  const fitting = DISHES.filter((d) => d.reqLevel <= 40).at(-1)!;
  // The finds are rolls: a fixed run of them, so a build never fails on one unlucky week (about 1 run in 300 found
  // nothing in twelve orders, and a release build did, Dec 2026).
  const real = Math.random;
  let seed = 7;
  Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let done: typeof base;
  let outgrown = 0;
  try {
    done = cookFor(at(40), fitting.id, 12);
    for (let t = 0; t < 20; t++) outgrown += outfitOwned(cookFor(at(60), DISHES[0].id, 1), "cooking").length;
  } finally {
    Math.random = real;
  }
  assert.ok(outfitOwned(done, "cooking").length >= 1, "six days of fitting cooking found nothing");
  assert.ok(outfitXpBonus(done, "cooking") >= 0.01, "a piece gave no experience");
  assert.ok(outgrown <= 16, `twenty nights of outgrown minnows found ${outgrown} pieces (about 6 expected)`);
  const full = { ...base, lifeSkills: { ...base.lifeSkills, outfits: { cooking: ["head", "body", "sash", "feet"] } } } as typeof base;
  assert.ok(Math.abs(outfitXpBonus(full, "cooking") - 0.06) < 1e-9, "the whole garb should give 6%");
  // Found pieces, lanterns, gazetteers and petitions survive a save and a load.
  const saved = normalizeState(JSON.parse(JSON.stringify({ ...full, lanterns: { insight: 2 }, gazetteers: { bamboo_hollows: 1 }, petitionsDone: ["x"] })));
  assert.equal(outfitOwned(saved, "cooking").length, 4, "outfits lost on load");
  assert.ok(saved.lanterns?.insight === 2 && saved.gazetteers?.bamboo_hollows === 1 && saved.petitionsDone?.[0] === "x", "lanterns, gazetteers or petitions lost on load");
});

test("mastery: a lasting XP bonus, and (when chosen) an idle hunt moves on once its creature is mastered and outgrown", () => {
  const z0 = ZONES[0];
  const [kit, viper] = z0.monsters;
  const g = hunter(2) as GameState;
  g.martial = { ...g.martial!, kills: { [kit.id]: MASTERY_KILLS - 1 } };
  assert.equal(masteryXpBonus(g), 0);
  const hunting = startHunt(setMoveOnMastered(g, true), z0.id, kit.id)!;
  assert.ok(hunting, "could not start the hunt");
  const after = stepLifeSkills(hunting, 10 * 60_000);
  assert.ok((after.martial!.kills[kit.id] ?? 0) >= MASTERY_KILLS, "the first creature was not mastered");
  assert.equal(after.activeTask?.kind === "hunt" && after.activeTask.monsterId, viper.id, "the hunt did not move on");
  assert.ok((after.martial!.kills[viper.id] ?? 0) > 0, "the rest of the time was not spent on the next creature");
  assert.ok(Math.abs(masteryXpBonus(after) - 0.01) < 1e-9, "one mastered creature should add 1% hunting XP");
  // Off (the default), it stays on the mastered creature.
  const stay = stepLifeSkills(startHunt(g, z0.id, kit.id)!, 10 * 60_000);
  assert.equal(stay.activeTask?.kind === "hunt" && stay.activeTask.monsterId, kit.id, "it moved on while turned off");
  // The bonus is capped.
  const many = { ...g, martial: { ...g.martial!, kills: Object.fromEntries(ZONES.flatMap((z) => z.monsters.map((m) => [m.id, MASTERY_KILLS]))) } } as GameState;
  assert.equal(masteryXpBonus(many), 0.5);
});

test("move on when mastered goes on to the guardian, and past it to the next ground", () => {
  // Every creature of the first ground mastered but its guardian, never fought: the hunt sat on the elite for good and
  // the next ground never opened (Dec 2026).
  const z0 = ZONES[0];
  const g = hunter(3) as GameState;
  const all = Object.fromEntries([...z0.monsters, z0.elite].map((mon) => [mon.id, MASTERY_KILLS]));
  g.martial = { ...g.martial!, bossesDefeated: [], kills: all };
  assert.ok(!zoneUnlocked(g, 1), "the test expects the next ground shut");
  const onElite = startHunt(setMoveOnMastered(g, true), z0.id, z0.elite.id)!;
  const real = Math.random;
  let seed = 11;
  Math.random = () => 0.3 + 0.7 * ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let after: GameState, done: GameState;
  try {
    after = stepLifeSkills(onElite, 60 * 60_000);
    const nearly = { ...after, martial: { ...after.martial!, kills: { ...after.martial!.kills, [z0.boss.id]: MASTERY_KILLS - 1 } } } as GameState;
    done = stepLifeSkills(nearly, 60 * 60_000);
  } finally {
    Math.random = real;
  }
  assert.equal(after.activeTask?.kind === "hunt" && after.activeTask.monsterId, z0.boss.id, "the hunt did not go on to the guardian");
  assert.ok((after.martial!.kills[z0.boss.id] ?? 0) > 0, "the guardian was not hunted");
  assert.ok(zoneUnlocked(after, 1), "the guardian's fall did not open the next ground");
  // The guardian one kill from mastered: the ground is done and the hunt goes on to the next one.
  assert.ok(groundMastered(done, 0), "the ground was not mastered");
  const task = done.activeTask?.kind === "hunt" ? done.activeTask : null;
  assert.equal(task?.zoneId, ZONES[1].id, "the hunt did not move on to the next ground");
});

test("the breakthrough slip says when Qi brims over and what to do about a missing herb", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const now = 2_000_000_000_000;
  const full = { ...base, realmIndex: 2, qi: CULTIVATION_TUNING.realmQi[2], pills: { ...base.pills, qiPill: 3 }, herbs: { ...base.herbs, lotus: 0 }, seeds: { ...base.seeds, lotus: 2 } } as GameState;
  assert.ok(checkBreakthrough(full).items.some((i) => i.key === "lotus" && !i.ok), "the test expects a missing Jade Lotus");
  const calm = getNextSteps({ ...full, cultivation: { ...full.cultivation!, reserve: 0 } }, now).find((x) => x.id === "breakthrough");
  assert.equal(calm?.title, "Prepare for breakthrough");
  assert.match(calm!.sub, /Jade Lotus · plant one · 18 min/);
  const waste = getNextSteps({ ...full, cultivation: { ...full.cultivation!, reserve: 1e12 } }, now).find((x) => x.id === "breakthrough");
  assert.equal(waste?.title, "Qi brims over");
  const ready = getNextSteps({ ...full, plots: [{ crop: "lotus", watered: false, endTime: now - 1, level: 0 }] } as GameState, now).find((x) => x.id === "breakthrough");
  assert.match(ready!.sub, /harvest it/);
});

test("hurrying the builders costs a premium that grows with the hall's level", () => {
  const now = 1_000_000;
  const job = (h: number) => ({ endsAt: now + h * 3_600_000, durationMs: h * 3_600_000 });
  // An hour still to go costs at least three hours of income, and at least the floor when income is low.
  assert.ok(hurryBuildCost(job(1), 10, now, 3) >= 3 * 10 * 3600);
  assert.ok(hurryBuildCost(job(4), 1, now, 5) > 40_000, "a Lv.5 hall was too cheap to rush");
  assert.ok(hurryBuildCost(job(0.05), 0.5, now, 1) >= 500, "even the first restoration has a price");
  assert.ok(hurryBuildCost(job(1), 1, now, 6) > hurryBuildCost(job(1), 1, now, 2));
});

test("a tool you forge works better than one bought, and a bought one can still be forged", () => {
  const base = fresh();
  const copper = ALL_TOOLS.find((t) => t.tier === 1 && t.buyPrice)!;
  // Merchants charge well over the forge's price.
  for (const t of ALL_TOOLS) if (t.buyPrice) assert.ok(t.buyPrice >= t.stones * 10, `${t.id} sells too cheap`);
  const bought = { ...base, lifeSkills: { ...base.lifeSkills, toolsOwned: [copper.id], toolsBought: [copper.id] } } as typeof base;
  const forged = { ...base, lifeSkills: { ...base.lifeSkills, toolsOwned: [copper.id], toolsBought: [] } } as typeof base;
  // Older saves (no bought list) count what they own as forged.
  const old = { ...base, lifeSkills: { ...base.lifeSkills, toolsOwned: [copper.id], toolsBought: undefined } } as typeof base;
  assert.ok(!isOwnMake(bought, copper.id) && isOwnMake(forged, copper.id) && isOwnMake(old, copper.id));
  assert.ok(Math.abs(toolSpeedOf(forged, copper) - toolSpeedOf(bought, copper) - FORGED_TOOL_SPEED) < 1e-9);
  const rich = { ...bought, stones: 1e6, resources: { ...bought.resources, ...Object.fromEntries(Object.keys(copper.materials).map((k) => [k, 99])) } } as typeof base;
  assert.ok(!planCraft(rich, "forge", copper.id)?.blocked, "a bought tool should be forgeable anew");
  assert.equal(planCraft({ ...rich, lifeSkills: forged.lifeSkills } as typeof base, "forge", copper.id)?.blocked, "Already owned");
});

test("a realm sovereign's oath, pact and wedding cost a real offering, and every oath is written as scenes", () => {
  const base = fresh();
  for (const q of MAIDEN_QUESTLINES) {
    const court = getDomainCourtByCompanion(q.companionId)!;
    assert.ok(court, `no court for ${q.companionId}`);
    const steps = [0, 1, 2].map((i) => oathStep(base, q.companionId, i)!);
    steps.forEach((st, i) => assert.ok((st.reqStones ?? 0) >= (q.steps[i].reqStones ?? 0) * 5, `${q.companionId} stage ${i + 1} too cheap`));
    assert.ok(steps[0].reqResources && Object.keys(steps[0].reqResources).length > 0, `${q.companionId}: no realm materials`);
    assert.ok(steps[1].reqDishes && Object.keys(steps[1].reqDishes).every((d) => getDish(d)), `${q.companionId}: no real dish`);
    assert.ok(steps[2].reqPills || steps[2].reqScrolls, `${q.companionId}: nothing crafted for the vow`);
    assert.ok(courtReq(base, court, "pact").stones >= court.pact.req.stones * 2.5);
    assert.ok(courtReq(base, court, "wedding").stones >= court.wedding.req.stones * 2.5);
    // Paying spends exactly what the needs list asks.
    const rich = { ...base, stones: 1e9, resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 999])), pills: Object.fromEntries(Object.keys(base.pills).map((k) => [k, 99])), scrolls: Object.fromEntries(Object.keys(base.scrolls).map((k) => [k, 99])), herbs: Object.fromEntries(Object.keys(base.herbs).map((k) => [k, 99])), lifeSkills: { ...base.lifeSkills, dishes: Object.fromEntries(Object.keys(steps[1].reqDishes!).map((k) => [k, 9])) } } as unknown as typeof base;
    for (const st of steps) {
      assert.ok(oathNeeds(rich, st, 100, 1e9).every((n) => n.met), `${q.companionId}: needs unmet for a rich sect`);
      const after = payOath(rich, st);
      assert.equal(after.stones, rich.stones - (st.reqStones ?? 0));
      assert.ok(!oathNeeds(after, st, 100, 1e9).every((n) => n.met) || (st.reqStones ?? 0) * 2 <= rich.stones);
    }
    // Written as scenes: 3 pages, 3 pages, then 4 for the vow; a voice for each verdict; the ceremony's words.
    const w = maidenOath(q.companionId);
    assert.ok(w, `${q.companionId}: oath not written`);
    assert.deepEqual(w!.stages.map((p) => p.length), [3, 3, 4], `${q.companionId}: page counts`);
    for (const v of ["help", "takeover", "destroy"] as const) assert.ok(w!.verdict[v]?.length > 20, `${q.companionId}: no ${v} voice`);
    assert.ok(w!.swornTitle.split(/\s+/).length <= 6 && w!.swornLine.length > 10);
  }
  // Income raises the price: a sect earning a hundred times more pays more for the same stage.
  assert.ok(courtStones({ ...base, stones: 0 } as typeof base, 100, 5, 3) >= 500);
});

test("the Collection Log: keepsakes from the hunt, gear from the bag, ranks and the rare-find card", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  for (const z of ZONES) for (const mon of [...z.monsters, z.elite, z.boss]) assert.ok(TROPHIES[mon.id], `no keepsake for ${mon.id}`);
  assert.equal(new Set(LOG_SLOTS.map((s) => s.id)).size, LOG_SLOTS.length, "two log slots share an id");
  assert.ok(LOG_SLOTS.length > 350, `only ${LOG_SLOTS.length} slots`);
  // A lucky hunt (every roll succeeds): the first keepsake fills its slot and goes on the card; the rest sell for stones.
  const z0 = ZONES[0];
  const hunting = startHunt(base, z0.id, z0.monsters[0].id);
  assert.ok(hunting, "could not start a hunt in the first ground");
  const real = Math.random;
  Math.random = () => 0;
  const { state: after, report } = stepHunt(hunting!, 120_000);
  Math.random = real;
  assert.ok(report.kills >= 2, `only ${report.kills} kills`);
  const slot = `trophy:${z0.monsters[0].id}`;
  assert.equal(after.collection?.got[slot], report.kills, "every lucky kill should count a keepsake");
  assert.equal(unshownFinds(after).length, 1, "only the first keepsake is news");
  assert.equal(after.martial?.lastSpoils?.trophy, "new");
  const again = recordFinds(markFindsShown(after), [slot], Date.now()).state;
  assert.equal(unshownFinds(again).length, 0, "a repeat keepsake made news");
  // Gear of a line counts the moment it is in the bag.
  const piece = GEAR_LINE_RECIPES[0];
  const bagged = syncCollection({ ...base, inventoryGear: [createGearInstance(piece, "Common"), ...base.inventoryGear] } as typeof base);
  assert.equal(bagged.collection?.got[`gear:${piece.id}`], 1, "a line piece in the bag did not fill its slot");
  assert.equal(syncCollection(bagged), bagged, "syncing twice made a new state");
  // Ten slots: the first collector's rank, and its bonus reaches the life bonuses.
  const ten = { ...base, collection: { got: Object.fromEntries(LOG_SLOTS.filter((s) => s.kind === "trophy").slice(0, 10).map((s) => [s.id, 1])) } } as typeof base;
  assert.equal(collectionProgress(ten).rank?.at, 10);
  assert.ok(collectLifeBonuses(ten).skillXp - collectLifeBonuses(base).skillXp > 0.009, "the collector's rank gave no skill XP");
  assert.equal(normalizeState(JSON.parse(JSON.stringify(ten))).collection?.got[LOG_SLOTS[0].id], 1, "the log was lost on load");
});

test("a creature no food can carry you through: the hunt falls back and keeps the larder", () => {
  const dish = DISHES.filter((d) => d.heal > 0)[0];
  const base = { ...fresh(), buildings: { ...fresh().buildings, grand_gate: 99 } } as GameState;
  const fed = { ...base, lifeSkills: { ...base.lifeSkills, dishes: { [dish.id]: 500 } } } as GameState;
  const strong = { ...fed, skillXp: { ...fed.skillXp, blade: 200_000, might: 200_000, ironbody: 200_000, vitality: 200_000 } } as GameState;
  const cost = (g: GameState, id: string) => fightPreview(huntProfile(g), groveHunt(id)!.monster, huntFoeStats(groveHunt(id)!)).dmgPerFight;
  const far = ALL_GROVES.map((g) => g.id).find((id) => cost(fed, id) >= huntProfile(fed).maxHp)!;
  const near = ALL_GROVES.map((g) => g.id).find((id) => cost(strong, id) < huntProfile(strong).maxHp * 0.5)!;
  assert.ok(far && near, "need one grove far beyond a new cultivator and one within a seasoned hunter's reach");
  // Far beyond you: you fall back at once, and not one dish is eaten (it used to eat all of them first).
  const { state: fled, report } = stepHunt(startGroveHunt(fed, far)!, 1000);
  assert.equal(fled.activeTask, null, "the hunt went on against a creature that outmatches you");
  assert.equal(report.eaten, 0, `ate ${report.eaten} dishes before falling back`);
  assert.equal(fled.lifeSkills.dishes[dish.id], 500);
  // Within reach but hurt: you still eat to fight on.
  const hurt = startGroveHunt(strong, near)!;
  const { state: fought, report: r2 } = stepHunt({ ...hurt, martial: { ...hurt.martial!, hp: 1 } } as GameState, 1000);
  assert.ok(r2.eaten > 0 && fought.activeTask?.kind === "hunt", "a hurt hunter with food fell back instead of eating");
});

test("guardian marks, cubs and total level milestones", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const z0 = ZONES[0];
  const withKills = (n: number) => ({ ...base, martial: { ...getMartial(base), kills: { [z0.boss.id]: n } } }) as typeof base;
  // The 25th fall earns Mark I: the win before shows it coming, and the ground's creatures take more damage after.
  assert.equal(guardianMarkOnWin(withKills(23), z0.id), null);
  const mark = guardianMarkOnWin(withKills(24), z0.id);
  assert.equal(mark?.mark.roman, "I");
  assert.ok(!mark?.line || !/\{(guardian|region)\}/.test(mark.line), "the memory line kept a placeholder");
  assert.ok((huntProfile(withKills(25)).zoneBonus[0]?.dmg ?? 0) >= 0.04, "Mark I gave no damage on its ground");
  assert.ok((huntProfile(withKills(500)).zoneBonus[0]?.spoils ?? 0) >= 0.2, "three marks should give +20% spoils");
  // A cub follows you: hunting attack, and a slot in the log.
  const cub = recordFinds(base, [`cub:${z0.id}`], Date.now()).state;
  assert.ok(collectLifeBonuses(cub).huntAttack - collectLifeBonuses(base).huntAttack > 0.009, "a cub gave no hunting attack");
  assert.ok(LOG_SLOTS.some((s) => s.id === `cub:${z0.id}`), "the cub has no log slot");
  // Total level 200: the first title, +1% Qi and skill XP.
  const skilled = { ...base, skillXp: Object.fromEntries(SKILL_ORDER.map((k) => [k, XP_TABLE[11]])) } as typeof base;
  assert.ok(totalLevelMilestonesReached(SKILL_ORDER.length * 11).length >= 1);
  assert.ok(collectLifeBonuses(skilled).skillXp - collectLifeBonuses(base).skillXp > 0.009, "total level 200 gave no skill XP");
});

test("working side by side: XP, hours, bond, scenes and the keepsake", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  assert.ok(Object.keys(WORK_TOGETHER).length >= 40, "companions without a favoured craft");
  for (const [id, d] of Object.entries(WORK_TOGETHER)) assert.ok(WORK_CRAFTS.includes(d.craft) && d.scenes.length === 2, `${id}: bad work data`);
  const id = "linyue";
  const def = WORK_TOGETHER[id];
  const node = GATHERING_NODES.find((n) => n.skill === def.craft)!;
  const s0 = {
    ...base,
    companions: base.companions.map((c) => (c.id === id ? { ...c, recruited: true, affection: 10 } : c)),
    activeTask: { kind: "gather", nodeId: node.id, progressMs: 0 },
  } as typeof base;
  const s1 = setWorkmate(s0, def.craft, id);
  assert.ok(Math.abs(workXpBonus(s1, def.craft) - 0.1) < 1e-9, "no XP at her own craft");
  assert.equal(workXpBonus(s1, "alchemy"), 0, "beside you at one craft only");
  // One companion per craft, each in one place: asking her at Alchemy takes her from her own craft.
  const moved = setWorkmate(s1, "alchemy", id);
  assert.ok(Math.abs(workXpBonus(moved, "alchemy") - 0.03) < 1e-9, "no XP at another craft");
  assert.equal(workXpBonus(moved, def.craft), 0, "she should have left her own craft");
  // An older save's single companion stands at her own craft.
  const legacy = { ...s0, lifeSkills: { ...s0.lifeSkills, work: { mate: id } } } as typeof base;
  assert.ok(Math.abs(workXpBonus(legacy, def.craft) - 0.1) < 1e-9, "an older save lost its companion");
  assert.equal(workXpBonus(legacy, "alchemy"), 0, "an older save's companion should stand at her own craft only");
  assert.equal(workXpBonus(s1, "blade"), 0, "a fighting art should not gain");
  // Two and a half hours foraging together: bond (capped at 3 a day) and the first scene.
  const now = Date.now();
  const s2 = stepWorkTogether(s1, 2.5 * 3_600_000, now);
  assert.equal(s2.companions.find((c) => c.id === id)!.affection, 12, "two whole hours should give 2 bond");
  assert.deepEqual(s2.pendingMoment, { kind: "work", companionId: id, index: 0 });
  const s3 = stepWorkTogether(resolveMoment(s2, now), 8 * 3_600_000, now);
  assert.equal(s3.companions.find((c) => c.id === id)!.affection, 16, "bond should stop at 3 a day (+3 for the scene)");
  assert.equal(s3.pendingMoment?.kind, "work");
  // The second scene: the keepsake goes in the log, quietly, and lasts.
  const s4 = resolveMoment(s3, now);
  assert.equal(s4.collection?.got[`joint:${id}`], 1, "the keepsake missed the log");
  assert.equal(unshownFinds(s4).length, 0, "the keepsake should not pop a second card");
  const alone = setWorkmate(s4, def.craft, null);
  assert.ok(Math.abs(workXpBonus(alone, def.craft) - 0.02) < 1e-9, "the keepsake gave no lasting XP");
  // Not working her craft: no hours.
  const resting = { ...s1, activeTask: null } as typeof base;
  assert.equal(stepWorkTogether(resting, 3_600_000, now), resting, "hours counted while idle");
  const loaded = normalizeState(JSON.parse(JSON.stringify({ ...s4, lifeSkills: { ...s4.lifeSkills, totalMilestone: 400 } })));
  assert.equal(loaded.lifeSkills.work?.scenes?.[id], 2, "work lost on load");
  assert.equal(loaded.lifeSkills.work?.mates?.[def.craft], id, "the workmate was lost on load");
  assert.equal(loaded.lifeSkills.totalMilestone, 400, "the announced total level was lost on load (its card would show again)");
});

test("one place at a time: an overseer can't also work beside you, nor someone beside you oversee", async () => {
  const { assignOverseer } = await import("../src/game/skillsEngine");
  const { mateCraft, overseerCraft } = await import("../src/game/workTogether");
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const id = "linyue";
  const s0 = { ...base, companions: base.companions.map((c) => (c.id === id ? { ...c, recruited: true } : c)) } as typeof base;
  const over = assignOverseer(s0, "mining", id);
  assert.equal(overseerCraft(over, id), "mining");
  assert.equal(setWorkmate(over, "mining", id), over, "an overseer was set beside you too");
  assert.equal(setWorkmate(over, "alchemy", id), over, "an overseer was set beside you at another craft");
  const beside = setWorkmate(s0, "mining", id);
  assert.equal(mateCraft(beside, id), "mining");
  assert.equal(assignOverseer(beside, "logging", id), beside, "someone beside you was made an overseer too");
  // Dismissed from the post, they can come.
  const freed = assignOverseer(over, "mining", null);
  assert.equal(mateCraft(setWorkmate(freed, "mining", id), id), "mining");
  // An older save with both: on load the overseer stays at the post and leaves your side.
  const both = { ...over, lifeSkills: { ...over.lifeSkills, work: { mates: { mining: id } } } } as typeof base;
  const loaded = normalizeState(JSON.parse(JSON.stringify(both)));
  assert.equal(overseerCraft(loaded, id), "mining");
  assert.equal(mateCraft(loaded, id), undefined, "still beside you after load");
});

test("deliver all: every ready commission, each paid from what the ones before left", async () => {
  const { deliverAllCommissions, deliverCommission } = await import("../src/game/commissions");
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const ids = base.companions.filter((c) => !c.staysInDomain).slice(0, 3).map((c) => c.id);
  const ctx = { playerPower: 1e9, stoneMult: 1 };
  const recruited = { ...base, companions: base.companions.map((c) => (ids.includes(c.id) ? { ...c, recruited: true, affection: 100, trust: 100 } : c)) } as typeof base;
  // Exactly the goods all three first chapters ask for (each companion's differs).
  const supply = (drop?: string) => {
    const s = JSON.parse(JSON.stringify(recruited)) as typeof base;
    s.stones = 0;
    for (const id of ids) {
      const st = getCompanionBondQuest(s.companions.find((c) => c.id === id)!, s).steps[0];
      const add = (bag: Record<string, number>, req?: Partial<Record<string, number>>) =>
        Object.entries(req ?? {}).forEach(([k, n]) => (bag[k] = (bag[k] ?? 0) + (n ?? 0)));
      add(s.resources as Record<string, number>, st.reqResources);
      add(s.herbs as Record<string, number>, st.reqHerbs);
      add(s.scrolls as Record<string, number>, st.reqScrolls);
      add(s.pills as Record<string, number>, { qiPill: st.reqPills ?? 0, lotusIncense: st.reqIncense ?? 0 });
      s.stones += st.reqStones ?? 0;
      const first = Object.keys(st.reqResources ?? {})[0];
      if (id === drop && first) (s.resources as Record<string, number>)[first] -= 1;
    }
    return s;
  };
  const s0 = supply();
  // One at a time and all at once end the same.
  let one = s0;
  for (const id of ids) one = deliverCommission(one, id, ctx, 1000)?.state ?? assert.fail(`${id}: could not deliver`);
  const all = deliverAllCommissions(s0, ids, ctx, 1000);
  assert.equal(all.delivered.length, ids.length, "all three should be delivered");
  for (const id of ids) assert.equal(all.state.companionQuests?.[id], 1, `${id}: tale not advanced`);
  assert.equal(all.state.stones, one.stones);
  assert.equal(all.state.insightPoints, one.insightPoints);
  assert.deepEqual(all.state.resources, one.resources);
  for (const [k, n] of Object.entries(all.state.resources)) assert.ok((n ?? 0) >= 0, `${k} below 0`);
  // Already delivered: a second "Deliver all" does nothing until the rest has passed.
  assert.equal(deliverAllCommissions(all.state, ids, ctx, 2000).delivered.length, 0, "delivered twice");
  // One piece short: the others go, one waits, nothing goes below 0.
  const needy = ids.find((id) => Object.keys(getCompanionBondQuest(s0.companions.find((c) => c.id === id)!, s0).steps[0].reqResources ?? {}).length);
  if (needy) {
    const r = deliverAllCommissions(supply(needy), ids, ctx, 1000);
    assert.equal(r.delivered.length, ids.length - 1, "one short of goods should wait");
    for (const [k, n] of Object.entries(r.state.resources)) assert.ok((n ?? 0) >= 0, `${k} below 0`);
  }
});

test("treasure trails: slips drop, riddles lead on, the casket pays and fills the log", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  for (const z of ZONES) assert.ok(TRAIL_RIDDLES.hunt[z.id] && TRAIL_RIDDLES.gather[z.id], `no riddle for ${z.id}`);
  assert.equal(TRAIL_TREASURES.length, 24);
  for (const id of Object.keys(WORK_TOGETHER)) assert.ok(TRAIL_LINES[id]?.hints.every((h) => h.includes("{place}")), `${id}: trail lines`);
  const real = Math.random;
  Math.random = () => 0;
  const got = rollSlipForKills(base, 0, 1);
  assert.equal(got.trails?.slips?.bamboo, 1, "a lucky kill gave no slip");
  assert.equal(rollSlipForKills(got, 0, 1), got, "a second Bamboo slip while holding one");
  // Read it with Lin Yue; every riddle is answered in turn.
  const withHer = { ...got, companions: got.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true, affection: 10 } : c)) } as typeof base;
  let s = openSlip(withHer, "bamboo", "linyue", () => true)!;
  Math.random = real;
  assert.ok(s.trails?.active && s.trails.active.steps.length === 3, "a Bamboo trail has three riddles");
  for (const step of s.trails!.active!.steps) assert.ok(stepRiddle(step).length > 10 && !stepRiddle(step).includes("{n}"), "a riddle is missing words");
  const now = Date.now();
  for (let guard = 0; guard < 10 && s.trails?.active; guard += 1) {
    const step = s.trails.active.steps[s.trails.active.at];
    if (step.kind === "item") s = handOver({ ...s, resources: { ...s.resources, [step.key]: step.n } } as typeof base, now)!;
    else if (step.kind === "skill") s = stepTrail({ ...s, skillXp: { ...s.skillXp, [step.skill]: XP_TABLE[step.n] } } as typeof base, 1000, now);
    else {
      const node = step.kind === "gather" ? GATHERING_NODES.find((n) => ZONES[regionIndexOf(n)].id === step.zone)! : undefined;
      const task = step.kind === "hunt" ? { kind: "hunt", zoneId: step.zone, monsterId: "x", progressMs: 0 } : { kind: "gather", nodeId: node!.id, progressMs: 0 };
      s = stepTrail({ ...s, activeTask: task } as typeof base, TRAIL_TUNING.searchMs, now);
    }
  }
  assert.ok(!s.trails?.active && s.trails?.casket, "the trail did not reach its casket");
  assert.ok(s.stones > withHer.stones, "the casket held no stones");
  assert.equal(s.pendingMoment?.kind, "trail");
  assert.equal(s.trails?.done?.bamboo, 1);
  assert.equal(s.companions.find((c) => c.id === "linyue")!.affection, 10 + TRAIL_TUNING.bond);
  const shown = resolveMoment(s, now);
  assert.ok(shown.trails?.casket?.shown && !shown.pendingMoment, "the casket scene did not close");
  assert.equal(normalizeState(JSON.parse(JSON.stringify(shown))).trails?.done?.bamboo, 1, "trails lost on load");
});

test("treasure trails: a craft's slip asks for it, and a companion who knows the craft helps", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const [id, def] = Object.entries(WORK_TOGETHER).find(([, d]) => d.craft === "mining")!;
  const other = Object.keys(WORK_TOGETHER).find((k) => k !== id && WORK_TOGETHER[k].craft !== "mining")!;
  const real = Math.random;
  Math.random = () => 0;
  let s = rollSlipForGathering(base, 0, 1, 3_600_000, Date.now(), "mining");
  assert.equal(s.trails?.crafts?.bamboo, "mining", "the slip forgot where it was found");
  s = { ...s, companions: s.companions.map((c) => (c.id === id || c.id === other ? { ...c, recruited: true } : c)) } as typeof base;
  assert.ok(knowsCraft(s, id, def.craft) && !knowsCraft(s, other, "mining"), "who knows mining");
  const withHer = openSlip(s, "bamboo", id, () => true)!;
  const alone = openSlip(s, "bamboo", other, () => true)!;
  Math.random = real;
  const a = withHer.trails!.active!;
  assert.ok(a.craft === "mining" && a.knows && !alone.trails!.active!.knows, "the craft bonus was not set");
  assert.ok(!withHer.trails?.crafts?.bamboo, "the open slip kept its craft in hand");
  assert.ok(
    a.steps.some((st) => (st.kind === "skill" && st.skill === "mining") || (st.kind === "item" && GATHERING_NODES.some((n) => n.skill === "mining" && n.primaryDrop.key === st.key))),
    "no riddle asks for mining"
  );
  assert.equal(searchNeeded(a), TRAIL_TUNING.searchMs * TRAIL_TUNING.knowSearch);
  const back = abandonTrail(withHer);
  assert.equal(back.trails?.crafts?.bamboo, "mining", "a slip set aside lost its craft");
});

test("treasure trails: a skill riddle asks a few levels above yours, and an old stuck one comes within reach", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  // A smith at Forging 6 (the owner's save, Dec 2026: a Bamboo slip asked Forging Lv.15 and sat for five days).
  const smith = { ...base, skillXp: { ...base.skillXp, forging: XP_TABLE[6], mining: XP_TABLE[20] } } as typeof base;
  for (let i = 0; i < 40; i += 1) {
    for (const st of makeSteps(smith, "bamboo", () => true, "forging")) {
      if (st.kind !== "skill") continue;
      const cur = levelForXp(smith.skillXp[st.skill] ?? 0);
      assert.ok(st.n <= Math.max(cur, Math.min(TRAIL_TIER.bamboo.skillLevel, cur + TRAIL_SKILL_GAIN.bamboo)), `asked ${st.skill} Lv.${st.n} at ${cur}`);
    }
  }
  const stuck = {
    ...smith,
    trails: { active: { tier: "bamboo", steps: [{ kind: "hunt", zone: ZONES[0].id }, { kind: "skill", skill: "forging", n: 15 }], at: 1, startedAt: 0 } },
  } as typeof base;
  const eased = stepTrail(stuck, 1000, Date.now());
  const step = eased.trails!.active!.steps[1];
  assert.ok(step.kind === "skill" && step.n === 6 + TRAIL_SKILL_GAIN.bamboo, "the old riddle was not brought within reach");
  const reached = stepTrail({ ...eased, skillXp: { ...eased.skillXp, forging: XP_TABLE[8] } } as typeof base, 1000, Date.now());
  assert.ok(!reached.trails?.active && reached.trails?.casket, "reaching the eased level did not finish the trail");
});

test("domain tribute: hours apart and a small share of Qi (no longer every 90 seconds)", () => {
  assert.ok(domainTributeCooldownMs(0) >= 3 * 3_600_000, "the wait is a few hours");
  assert.ok(domainTributeCooldownMs(5 * 15 * 60) >= 2.5 * 3_600_000, "the Dao Tree shortens it, within bounds");
  assert.ok(domainTributeCooldownMs(1e9) >= 2.5 * 3_600_000, "never down to minutes");
  assert.ok(DOMAIN_TRIBUTE_QI_PCT <= 0.05, "the Qi share stays small");
});

test("Reap all: every ready sovereign's gift at once, on one card, and none twice", () => {
  const base = fresh();
  const now = 2_000_000_000_000;
  const [a, b, c] = REALM_TARGETS;
  const s = {
    ...base,
    realmStatus: { ...base.realmStatus, [a.id]: "allied", [b.id]: "dominated", [c.id]: "allied" },
    domainBenefitCooldowns: { [c.id]: now + 60_000 },
  } as GameState;
  assert.deepEqual(readyTributes(s, now), [a.id, b.id], "the waiting realm counted as ready");
  const { state: after, spoils } = reapAllTributes(s, now);
  assert.equal(spoils?.shares?.length, 2, "one card should hold both shares");
  assert.equal(after.stones - s.stones, spoils!.stones, "the card's stones and the purse disagree");
  assert.equal(spoils!.stones, spoils!.shares!.reduce((n, t) => n + t.stones, 0));
  assert.equal(readyTributes(after, now).length, 0, "a reaped gift was still ready");
  assert.equal(reapAllTributes(after, now).spoils, null, "a second Reap all took something");
  const one = tributeFor(s, a.id, now)!;
  assert.equal(applyTribute(applyTribute(s, one, now), one, now).stones, s.stones + one.stones, "one gift was taken twice");
});

test("sect bounties: only reachable jobs are offered, stale ones rotate, and the pay keeps up with income", () => {
  const base = refillBounties(defaultState());
  const dew = BOUNTY_POOL.find((b) => b.id === "b_deliver_dewflower")!;
  const grown = { ...base, realmIndex: Math.max(base.realmIndex, dew.minRealm) } as typeof base;
  assert.ok(!bountyAvailable(grown, dew), "a dewflower delivery offered with Farming 1");
  assert.ok(bountyAvailable({ ...grown, herbs: { ...grown.herbs, dewflower: bountyAmount(dew) } } as typeof base, dew), "goods in hand make it reachable");
  assert.ok(bountyAvailable({ ...grown, skillXp: { ...grown.skillXp, farming: XP_TABLE[20] } } as typeof base, dew), "the craft at its level makes it reachable");
  for (let i = 0; i < 20; i += 1) {
    for (const sl of getBounties(refillBounties({ ...grown, bounties: undefined } as typeof base)).slots) {
      assert.ok(bountyAvailable(grown, bountyDef(sl.id)!), `${sl.id} offered out of reach`);
    }
  }
  // An offer left a day goes; one half met stays.
  const now = Date.now();
  const old = getBounties(base).slots.map((sl) => ({ ...sl, since: now - BOUNTY_TUNING.staleMs - 1000 }));
  const staleState = { ...base, bounties: { ...getBounties(base), slots: old } } as typeof base;
  assert.ok(bountiesNeedRefill(staleState, now), "a day-old board does not ask to refill");
  const rotated = refillBounties(staleState, now);
  const kept = getBounties(rotated).slots.filter((sl) => old.some((o) => o.id === sl.id && o.since === sl.since));
  assert.equal(kept.length, 0, "stale offers stayed on the board");
  assert.equal(getBounties(rotated).slots.length, 3);
  // Pay: about an hour and a quarter of income.
  const rich = { ...base, buildings: { ...base.buildings, spirit_vein: 12 } } as typeof base;
  const perSec = calculateEconomyRates(rich).stonesPerSec;
  const job = BOUNTY_POOL.find((b) => b.kind === "slay")!;
  assert.ok(bountyReward(job, rich).stones >= perSec * 60 * 70, "a bounty pays well under an hour of income");
});

test("mandates pay minutes of income, never less than their old price", () => {
  const base = defaultState();
  const q = base.dailyQuests[0];
  assert.ok(mandateStones(base, q) >= q.rewardStones);
  const rich = { ...base, buildings: { ...base.buildings, spirit_vein: 12 } } as typeof base;
  const perSec = calculateEconomyRates(rich).stonesPerSec;
  assert.ok(mandateStones(rich, q) >= Math.floor(perSec * 60 * q.rewardStones * 0.5 * 0.95), "a mandate pays far below its income share");
});

test("surplus: offer all but N at the Shrine, treasures untouched", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const treasure = (Object.keys(RESOURCES) as (keyof typeof RESOURCES)[]).find((k) => RESOURCES[k].category === "Treasure")!;
  const s = { ...base, resources: { ...base.resources, pheasant_plume: 52_667, beast_hide: 900, [treasure]: 5000 } } as typeof base;
  assert.deepEqual(surplusOf(s, 1000).map((l) => l.key), ["pheasant_plume"], "only piles above the mark, no treasures");
  const after = offerSurplus(s, 1000)!;
  assert.equal(after.resources.pheasant_plume, 1000, "keeps what you asked to keep");
  assert.equal(after.resources.beast_hide, 900);
  assert.equal(after.resources[treasure], 5000, "a treasure was offered");
  assert.ok(after.lifeSkills.devotion > s.lifeSkills.devotion, "no Devotion for the offering");
  assert.ok((after.skillXp.rites ?? 0) > (s.skillXp.rites ?? 0), "no Dao Rites XP");
  assert.equal(offerSurplus(after, 1000), null, "nothing left above the mark");
});

test("sect map: those holding a post stroll first, then the closest bonds, never more than the map holds", () => {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const ids = base.companions.slice(0, 8).map((c) => c.id);
  const s = {
    ...base,
    companions: base.companions.map((c, i) => (i < 8 ? { ...c, recruited: true, staysInDomain: false, affection: i * 10, trust: 0 } : c)),
    stewards: { ...base.stewards, garden: ids[0] },
  } as typeof base;
  const w = sectWalkers(s, s.companions, 4).map((c) => c.id);
  assert.equal(w.length, 4);
  assert.equal(w[0], ids[0], "the garden steward should walk first");
  assert.deepEqual(w.slice(1), [ids[7], ids[6], ids[5]], "then the warmest bonds");
});

test("stances: Might and Vitality carry over from older saves, and a stance steers the XP", () => {
  const base = defaultState();
  const old = JSON.parse(JSON.stringify({ ...base, skillXp: { ...base.skillXp, blade: 5000, flyingsword: 800, ironbody: 2000 } }));
  delete old.skillXp.might;
  delete old.skillXp.vitality;
  const loaded = normalizeState(old);
  assert.equal(loaded.skillXp.might, 5000, "Might should start at the best style");
  assert.equal(loaded.skillXp.vitality, 2000, "Vitality should start at Iron Body");
  const fierce = grantCombatXp(setCombatStance(base, "fierce"), 1000);
  assert.ok(fierce.skillXp.might > fierce.skillXp.blade * 3, "Fierce should feed Might");
  const guarded = grantCombatXp(setCombatStance(base, "guarded"), 1000);
  assert.ok(guarded.skillXp.ironbody > guarded.skillXp.might * 3 && guarded.skillXp.vitality > 0, "Guarded should feed Iron Body, Vitality always");
});

test("an empty or very old save loads without crashing", () => {
  const s = normalizeState({} as Partial<GameState>);
  assert.ok(s.companions.length > 0);
  assertFinite(s);
  const old = normalizeState({ realmIndex: 2, qi: 50, stones: 900, day: 12, martial: undefined } as Partial<GameState>);
  assert.equal(old.realmIndex, 2);
  assert.ok(old.martial);
});

test("garbage fields in a save are cleaned up", () => {
  const s = normalizeState({ stones: "lots" as unknown as number, qi: NaN, companions: "x" as unknown as never } as Partial<GameState>);
  assertFinite({ stones: s.stones, qi: s.qi });
  assert.ok(Array.isArray(s.companions));
});

// ----------------------------------------------------------------------------- consequences
test("every consequence belongs to a real story choice and real companions", () => {
  for (const c of CHOICE_CONSEQUENCES) {
    assert.ok(storyFlags.includes(c.flag), `consequence for unknown flag ${c.flag}`);
    for (const r of c.reactions) assert.ok(companionIds.has(r.companionId), `${c.flag}: unknown companion ${r.companionId}`);
  }
  // Every story choice (the endings aside) weighs on the world and the court: none is left without a consequence.
  const withConsequence = new Set(CHOICE_CONSEQUENCES.map((c) => c.flag));
  for (const f of storyFlags.filter((f) => !ENDING_FLAGS.includes(f as never)))
    assert.ok(withConsequence.has(f), `story choice ${f} has no consequence (CHOICE_CONSEQUENCES)`);
});

test("mend scenes and endings point at real companions and fill every tier", () => {
  for (const m of MEND_SCENES) {
    assert.ok(companionIds.has(m.companionId), `mend: unknown companion ${m.companionId}`);
    assert.ok(m.options.length >= 2, `mend ${m.companionId}: needs at least 2 options`);
  }
  for (const e of COMPANION_ENDINGS) {
    assert.ok(companionIds.has(e.companionId), `ending: unknown companion ${e.companionId}`);
    for (const t of ["devoted", "bonded", "friend", "strained", "absent"] as const)
      assert.ok(e.endings[t]?.trim(), `ending ${e.companionId}: missing ${t}`);
  }
});

test("the epilogue covers every story choice, ending and realm", () => {
  for (const f of storyFlags.filter((f) => !ENDING_FLAGS.includes(f as never)))
    assert.ok(EPILOGUE_TEXT.flagFates[f]?.trim(), `epilogue: no fate line for ${f}`);
  for (const f of ENDING_FLAGS) {
    assert.ok(EPILOGUE_TEXT.pathIntro[f]?.trim(), `epilogue: no intro for ${f}`);
    assert.ok(EPILOGUE_TEXT.closing[f]?.trim(), `epilogue: no closing for ${f}`);
  }
  for (const r of REALM_TARGETS)
    for (const k of ["ruled", "allied", "dominated", "destroyed", "untouched"] as const)
      assert.ok(EPILOGUE_TEXT.realmFates[r.id]?.[k]?.trim(), `epilogue: realm ${r.id} missing ${k}`);
});

test("a straining choice can always be mended through gifts and talks over a few days", () => {
  const straining = CHOICE_CONSEQUENCES.find((c) => c.reactions.some((r) => r.strain && r.affection < 0));
  if (!straining) return; // no straining choice written yet
  const target = straining.reactions.find((r) => r.strain && r.affection < 0)!;
  let s = fresh();
  s = { ...s, companions: s.companions.map((c) => (c.id === target.companionId ? { ...c, recruited: true, affection: 50 } : c)) };
  s = applyChoiceConsequence(s, straining.flag, 1000);
  const strained = () => s.companions.find((c) => c.id === target.companionId)!;
  assert.ok(strained().strained, "should be strained after the choice");
  assert.ok(!mendReady(strained()));
  // Not ready after one day's worth of attention; the daily limits hold.
  const DAY = 86_400_000;
  const t0 = Date.UTC(2026, 0, 10, 12);
  for (let i = 0; i < 5; i++) s = addMendProgress(s, target.companionId, "gift", t0);
  s = addMendProgress(s, target.companionId, "talk", t0);
  s = addMendProgress(s, target.companionId, "talk", t0);
  assert.equal(strained().strained!.progress, MEND_TUNING.gift * MEND_TUNING.giftsPerDay + MEND_TUNING.talk);
  let days = 1;
  while (!mendReady(strained()) && days < 20) {
    s = { ...s, day: s.day + 1 };
    days++;
    const t = t0 + (days - 1) * DAY;
    s = addMendProgress(s, target.companionId, "lovedGift", t);
    s = addMendProgress(s, target.companionId, "gift", t);
    s = addMendProgress(s, target.companionId, "talk", t);
  }
  assert.ok(mendReady(strained()), "mending never completed");
  assert.ok(days >= 2 && days <= 8, `mending took ${days} days (aim: a few)`);
  const before = strained().affection;
  s = mendBond(s, target.companionId, 0);
  assert.equal(strained().strained, undefined);
  assert.ok(strained().affection >= before);
});

test("Fate Ledger effects are well-formed", () => {
  for (const e of ledgerEffects(storyFlags)) assertFinite(e, "ledger");
});

// ----------------------------------------------------------------------------- hunting
test("every zone has 8 regulars, an elite and a guardian with unique ids and full lore", () => {
  const ids = new Set<string>();
  for (const z of ZONES) {
    const all = zoneCreatures(z);
    assert.equal(all.length, 10, `${z.id}: ${all.length} creatures`);
    for (const m of all) {
      assert.ok(!ids.has(m.id), `duplicate creature id ${m.id}`);
      ids.add(m.id);
      assert.equal(m.lore.length, 3, `${m.id}: lore`);
      assert.ok(m.lore.every((l) => l.trim().length > 20), `${m.id}: thin lore`);
    }
  }
});

test("a finished gathering action records what it brought in (the gathering scene shows it)", () => {
  const s = { ...fresh(), activeTask: { kind: "gather" as const, nodeId: "mine_copper", progressMs: 0 } };
  const before = s.resources.copper_ore ?? 0;
  const now = Date.now();
  const after = stepLifeSkills(s, 10_000, now);
  const g = after.lifeSkills.lastGather;
  assert.ok(g, "lastGather is set after a completed action");
  assert.equal(g!.nodeId, "mine_copper");
  assert.equal(g!.at, now);
  assert.ok(g!.actions >= 1);
  const got = Object.values(g!.resources).reduce<number>((a, b) => a + (b ?? 0), 0);
  assert.ok(got > 0, "it lists the items");
  assert.ok((after.resources.copper_ore ?? 0) > before || got > 0);
  // A step too short to finish an action leaves the record alone.
  const idle = stepLifeSkills({ ...s, lifeSkills: { ...s.lifeSkills, lastGather: undefined } }, 100, now);
  assert.equal(idle.lifeSkills.lastGather, undefined);
});

test("an hour of hunting live and eight hours offline stay sane", () => {
  const z = ZONES[0];
  let s = startHunt(fresh(), z.id, z.monsters[0].id);
  assert.ok(s, "could not start the first hunt");
  const live = stepHunt(s!, 60 * 60 * 1000, Date.now());
  assert.ok(live.report.kills > 0, "no kills in an hour");
  assertFinite(live.state.martial, "martial");
  const away = stepLifeSkills(s!, 8 * 60 * 60 * 1000, Date.now());
  assertFinite(away.martial, "martial (offline)");
  assertFinite(calculateEconomyRates(away), "rates (offline)");
});

test("guardians are hunted like any creature: first fall opens the next ground and drops the legendary", () => {
  const z = ZONES[0];
  const base = fresh();
  const m = getMartial(base);
  const strong = {
    ...base,
    skillXp: { ...base.skillXp, blade: 2_000_000, ironbody: 2_000_000, might: 2_000_000, vitality: 2_000_000 },
    martial: { ...m, kills: { ...m.kills, [z.monsters[0].id]: 200, [z.elite.id]: MARTIAL_TUNING.bossUnlockEliteKills } },
  } as typeof base;
  const s = startHunt(strong, z.id, z.boss.id);
  assert.ok(s, "could not start hunting the guardian");
  const fp = fightPreview(huntProfile(s!), z.boss, monsterStats(0, 10));
  assert.ok(fp.killsPerHour < 3_600_000 / MARTIAL_TUNING.guardianRespawnMs, "a guardian rose again too fast");
  // Rolls that never land a rare drop (gear, cub, keepsake), but still vary (some pickers loop until they differ).
  const real = Math.random;
  let seed = 7;
  Math.random = () => 0.3 + 0.7 * ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const { state: after, report } = stepHunt(s!, 20 * 60 * 1000, Date.now());
  Math.random = real;
  assert.ok(report.kills >= 1, `no guardian kills (deaths ${report.deaths})`);
  assert.ok(getMartial(after).bossesDefeated.includes(z.id), "its first fall did not open the next ground");
  assert.ok(after.inventoryGear.some((g) => g.rarity === "Legendary"), "its first fall dropped no legendary");
  assert.equal(after.inventoryGear.length - s!.inventoryGear.length, 1, "only the first fall is sure of gear");
  assert.equal(getMartial(after).kills[z.boss.id], report.kills);
});

test("a ground's focus trades spoils, experience and finds; the week's hunt counts the asked way and pays itself", () => {
  const base = fresh();
  const z = ZONES[0];
  const mon = z.monsters[0];
  const strong = { ...base, skillXp: { ...base.skillXp, blade: 200_000, ironbody: 200_000, might: 200_000, vitality: 200_000 } } as GameState;
  const hunting = startHunt(strong, z.id, mon.id)!;
  assert.ok(hunting, "the hunt did not start");
  assert.equal(focusOf(hunting, z.id), "even");
  assert.equal(setHuntFocus(hunting, z.id, "even"), hunting, "no change: the same state");
  assert.equal(setHuntFocus(hunting, "no_such_ground", "spoils"), hunting);
  // The same rolls under each focus: only the focus differs.
  const run = (f: "even" | "spoils" | "training" | "trophies", t = Date.UTC(2026, 11, 28, 12)) => {
    const real = Math.random;
    let seed = 11;
    Math.random = () => 0.3 + 0.7 * ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const out = stepHunt(setHuntFocus(hunting, z.id, f), 3_600_000, t);
    Math.random = real;
    return out;
  };
  const even = run("even");
  const spoils = run("spoils");
  const training = run("training");
  const trophies = run("trophies");
  assert.ok(even.report.kills > 20 && even.report.kills === spoils.report.kills && even.report.kills === training.report.kills, "a focus changed the pace of the fight");
  const near = (a: number, b: number, tol = 0.02) => Math.abs(a / b - 1) <= tol;
  assert.ok(near(spoils.report.stones, even.report.stones * HUNT_FOCUS.spoils.stones), `spoils: ${spoils.report.stones} stones against ${even.report.stones}`);
  assert.ok(near(spoils.report.xp, even.report.xp * HUNT_FOCUS.spoils.xp), "spoils gave up no experience");
  assert.ok(near(training.report.xp, even.report.xp * HUNT_FOCUS.training.xp), `training: ${training.report.xp} XP against ${even.report.xp}`);
  assert.ok(near(training.report.stones, even.report.stones * HUNT_FOCUS.training.stones), "training gave up no stones");
  assert.ok(near(trophies.report.xp, even.report.xp * HUNT_FOCUS.trophies.xp) && near(trophies.report.stones, even.report.stones * HUNT_FOCUS.trophies.stones));
  // Drops are rolled (a scaled quantity's fraction is a chance of one more), so they are compared over many hours.
  const dropSum = (f: "even" | "spoils" | "training") => {
    let n = 0;
    const st = setHuntFocus(hunting, z.id, f);
    for (let i = 0; i < 24; i += 1) n += Object.values(stepHunt(st, 3_600_000).report.drops).reduce((a: number, v) => a + (v ?? 0), 0);
    return n;
  };
  const [dS, dE, dT] = [dropSum("spoils"), dropSum("even"), dropSum("training")];
  assert.ok(dS > dE * 1.1 && dE > dT * 1.1, `drops ${dS} / ${dE} / ${dT}`);
  // Finds: with rolls just above the plain gear chance, only the trophy hunt finds gear.
  {
    const real = Math.random;
    Math.random = () => MARTIAL_TUNING.gearChance * 1.2;
    const plain = stepHunt(hunting, 3_600_000);
    const keen = stepHunt(setHuntFocus(hunting, z.id, "trophies"), 3_600_000);
    Math.random = real;
    assert.equal(plain.state.inventoryGear.length, hunting.inventoryGear.length, "a plain hunt found gear on a roll above its chance");
    assert.ok(keen.state.inventoryGear.length > hunting.inventoryGear.length, "hunting for trophies found no more gear");
  }
  assert.equal(scaledQty(4, 1.25, () => 0.99), 5);
  assert.equal(scaledQty(1, 0.75, () => 0.8), 0);
  assert.equal(scaledQty(1, 0.75, () => 0.5), 1);
  // A focus is kept per ground, and an old save has none.
  const kept = setHuntFocus(setHuntFocus(hunting, z.id, "spoils"), ZONES[1].id, "trophies");
  assert.equal(focusOf(kept, z.id), "spoils");
  assert.equal(focusOf(kept, ZONES[1].id), "trophies");
  assert.equal(focusOf(normalizeState(JSON.parse(JSON.stringify(kept))), z.id), "spoils", "the focus was lost on load");
  assert.equal(getMartial(setHuntFocus(kept, z.id, "even")).focus?.[z.id], undefined);
  assert.equal(focusOf(normalizeState(JSON.parse(JSON.stringify(base))), z.id), "even");

  // The week's hunt: a week's ask differs from the next week's and from the next ground's.
  const t0 = Date.UTC(2026, 11, 28, 12);
  const week = weekOf(t0);
  assert.equal(weekOf(t0 + 7 * 86_400_000), week + 1);
  for (let zi = 0; zi < ZONES.length; zi += 1) {
    assert.notDeepEqual(weeklyAsk(week, zi), weeklyAsk(week + 1, zi), `ground ${zi} asks the same two weeks running`);
    if (zi > 0) assert.notDeepEqual(weeklyAsk(week, zi), weeklyAsk(week, zi - 1), `grounds ${zi - 1} and ${zi} ask the same`);
    assert.ok(askLabel(weeklyAsk(week, zi)).length <= 24);
    assert.ok(weeklyReward(zi).stones > 0 && weeklyReward(zi).essence > 0);
  }
  // Kills made another way do not count; made the asked way they do, and at the count the reward is paid once.
  const ask = weeklyAsk(week, 0);
  const asked = (st: GameState): GameState =>
    ask.kind === "stance" ? ({ ...st, martial: { ...st.martial!, stance: ask.stance } } as GameState) : ask.kind === "focus" ? setHuntFocus(st, z.id, ask.focus) : st;
  const sets: Record<number, number> = ask.kind === "set" ? { 0: WEEKLY_HUNT.setPieces } : {};
  const other: GameState = ask.kind === "stance" ? ({ ...hunting, martial: { ...hunting.martial!, stance: "balanced" } } as GameState) : hunting;
  assert.equal(countWeekly(other, 0, 50, {}, t0), other, "kills made another way counted");
  const ready = asked(hunting);
  assert.ok(askMet(ready, 0, ask, sets));
  const part = countWeekly(ready, 0, 120, sets, t0);
  assert.deepEqual([weeklyProgress(part, 0, t0).kills, weeklyProgress(part, 0, t0).done], [120, false]);
  const done = countWeekly(part, 0, WEEKLY_HUNT.kills, sets, t0);
  const r = weeklyReward(0);
  assert.equal(done.stones - part.stones, r.stones);
  assert.equal((done.resources.refining_essence ?? 0) - (part.resources.refining_essence ?? 0), r.essence);
  assert.equal((done.resources[r.material!.key] ?? 0) - (part.resources[r.material!.key] ?? 0), r.material!.amount);
  assert.ok(weeklyProgress(done, 0, t0).done);
  assert.match(done.log[0], /week’s hunt/);
  assert.equal(countWeekly(done, 0, 500, sets, t0), done, "the week's hunt paid twice");
  // Next week it starts afresh, with a new ask.
  assert.deepEqual([weeklyProgress(done, 0, t0 + 7 * 86_400_000).kills, weeklyProgress(done, 0, t0 + 7 * 86_400_000).done], [0, false]);
  // Through the real hunt: an hour hunted the asked way counts its kills (a "set" week needs the gear worn, so only
  // check the count there when the ask is a stance or a focus).
  if (ask.kind !== "set") {
    const live = stepHunt(ready, 3_600_000, t0);
    assert.equal(weeklyProgress(live.state, 0, t0).kills, Math.min(WEEKLY_HUNT.kills, live.report.kills));
    const off = stepHunt(other, 3_600_000, t0);
    assert.equal(weeklyProgress(off.state, 0, t0).kills, 0, "an hour hunted another way counted");
  }
});

test("groves on the idle hunt: kills yield a duel's spoils, run offline, and fall back without food", () => {
  const base = fresh();
  const strong = { ...base, skillXp: { ...base.skillXp, blade: 200_000, ironbody: 200_000, might: 200_000, vitality: 200_000 } } as GameState;
  const grove = ALL_GROVES.find((g) => g.id === "grove_mist_den")!;
  // Every grove is a hunt target, in a real ground, with a wait that keeps its stones an hour level with that ground's elite.
  for (const g of ALL_GROVES) {
    const t = groveHunt(g.id);
    assert.ok(t && t.grove === g && ZONES.includes(t.zone), `${g.id} is no hunt target`);
    const gz = groveGroundIndex(g);
    const elite = monsterStats(gz, 9);
    const groveH = (g.rewardStones * 3_600_000) / ((groveStats(g).designMs ?? 0) + groveRespawnMs(g));
    const eliteH = (MARTIAL_TUNING.refPower[gz] * MARTIAL_TUNING.stonesPerKill * 1.9 * 3_600_000) / ((elite.designMs ?? 0) + MARTIAL_TUNING.respawnMs);
    assert.ok(Math.abs(groveH / eliteH - 1) < 0.05, `${g.id}: ${Math.round(groveH)} stones/h against its ground's ${Math.round(eliteH)}`);
    assert.ok(groveRespawnMs(g) >= MARTIAL_TUNING.guardianRespawnMs, `${g.id} rises again faster than a guardian`);
  }
  assert.equal(startHunt(strong, ZONES[0].id, grove.id), null, "a grove went through the ground's startHunt");
  assert.equal(startGroveHunt(base, "grove_immortal_ruins"), null, "a grove opened below its Mountain Gate level");
  const s = startGroveHunt(strong, grove.id)!;
  assert.ok(s?.activeTask?.kind === "hunt" && s.activeTask.monsterId === grove.id && s.activeTask.zoneId === "bamboo_hollows", "the grove hunt did not start");
  // A save keeps the grove hunt.
  assert.equal(normalizeState(JSON.parse(JSON.stringify(s))).activeTask?.kind, "hunt", "a grove hunt was dropped on load");
  // Two hours live: kills at its pace, each a duel win's stones, its materials, combat XP, groves cleared.
  const fp = fightPreview(huntProfile(s), groveHunt(grove.id)!.monster, huntFoeStats(groveHunt(grove.id)!));
  const live = stepHunt(s, 2 * 3_600_000);
  assert.ok(Math.abs(live.report.kills - fp.killsPerHour * 2) <= 1, `${live.report.kills} kills in two hours, ${fp.killsPerHour.toFixed(1)}/h expected`);
  const perKill = rollGroveKill(s, grove, () => 0.99).stones;
  assert.equal(live.report.stones, perKill * live.report.kills, "a grove kill paid other than a duel win's stones");
  assert.ok((live.report.drops.beast_hide ?? 0) >= 2 * live.report.kills, "a grove kill missed its sure hides");
  assert.ok(live.report.xp > 0 && (live.state.skillXp.blade ?? 0) > (s.skillXp.blade ?? 0), "the grove hunt taught nothing");
  assert.equal(live.state.counters.groves - (s.counters.groves ?? 0), live.report.kills, "grove kills did not count as groves cleared");
  assert.equal(getMartial(live.state).kills[grove.id], live.report.kills);
  assert.equal(live.report.trophies, undefined, "a grove beast left a keepsake");
  // Lucky rolls: every kill finds a piece of the grove's tier, as a duel's gear chance would.
  const real = Math.random;
  Math.random = () => 0;
  const lucky = stepHunt(s, 3_600_000);
  Math.random = real;
  assert.equal(lucky.state.inventoryGear.length - s.inventoryGear.length, lucky.report.kills, "a lucky grove kill found no gear");
  // The duel rolls the same spoils table (game/groveSpoils.ts).
  const duel = rollGroveSpoils(s, { targetId: grove.id, mode: "grove" } as GameState["activeCombat"] & object);
  assert.ok(duel && duel.stones === perKill && duel.resources.some((r) => r.key === "beast_hide"), "the grove duel's spoils changed");
  // Eight hours offline (the app's catch-up): the kills that time holds.
  const away = stepLifeSkills(s, 8 * 3_600_000, Date.now());
  const awayKills = getMartial(away).kills[grove.id] ?? 0;
  assert.ok(Math.abs(awayKills - fp.killsPerHour * 8) <= 1.5, `${awayKills} grove kills in eight hours offline`);
  assert.ok(away.stones - s.stones >= perKill * awayKills, "the offline grove hunt paid no stones");
  assertFinite(away.martial, "martial (offline grove)");
  // A middling fighter: without food the alpha wears them down and they fall back; with dishes they eat and hunt on.
  const mid = { ...base, skillXp: { ...base.skillXp, blade: 2500, ironbody: 2500, might: 2500, vitality: 2500 } } as GameState;
  const dish = DISHES.filter((d) => d.heal > 0)[0];
  const hungry = stepHunt(startGroveHunt({ ...mid, lifeSkills: { ...mid.lifeSkills, dishes: {} } } as GameState, grove.id)!, 6 * 3_600_000);
  assert.ok(hungry.report.deaths === 1 && hungry.state.activeTask === null, "a grove hunt without food did not fall back");
  const fed = stepHunt(startGroveHunt({ ...mid, lifeSkills: { ...mid.lifeSkills, dishes: { [dish.id]: 200 } } } as GameState, grove.id)!, 6 * 3_600_000);
  assert.ok(fed.report.eaten > 0 && fed.report.kills > hungry.report.kills && fed.state.activeTask?.kind === "hunt", "food did not carry the grove hunt on");
  // Live, a second at a time: no fight begins on health it cannot survive (the scene showed 0 and fought on, the food
  // eaten only once the fight was over). Eat first, or fall back before stepping in.
  let tick = startGroveHunt({ ...mid, lifeSkills: { ...mid.lifeSkills, dishes: { [dish.id]: 6 } } } as GameState, grove.id)!;
  // Its blows land softer as the hunt trains you, so the fight's cost is read afresh each second.
  const gfp = () => fightPreview(huntProfile(tick), groveHunt(grove.id)!.monster, huntFoeStats(groveHunt(grove.id)!));
  let fellBack = false;
  for (let i = 0; i < 4 * 3600 && tick.activeTask?.kind === "hunt"; i++) {
    tick = stepHunt(tick, 1000).state;
    if (tick.activeTask?.kind !== "hunt") fellBack = true;
    else if (tick.activeTask.progressMs >= 0) assert.ok(getMartial(tick).hp > gfp().dmgPerFight, `a fight began on ${Math.round(getMartial(tick).hp)} health, ${Math.round(gfp().dmgPerFight)} needed`);
  }
  assert.ok(fellBack, "six dishes carried a middling fighter through four hours of the alpha");
});

test("romances on load: the bible's pairs win, arc-made pairs stay, a break-up stays broken", () => {
  const base = JSON.parse(JSON.stringify(defaultState())) as GameState;
  const set = (id: string, v: unknown) => {
    base.companions = base.companions.map((c) => (c.id === id ? ({ ...c, interRomance: v } as typeof c) : c));
  };
  set("sutang", { partnerId: "mingyue", status: "courting", note: "old" }); // pre-bible pairing
  set("mingyue", { partnerId: "sutang", status: "courting", note: "old" });
  set("fengling", { partnerId: "lengshuang", status: "secret_crush", note: "arc" }); // made by a pair arc
  set("waner", null); // broken up by a pair arc
  const s = normalizeState(base);
  const by = (id: string) => s.companions.find((c) => c.id === id)!;
  assert.equal(by("sutang").interRomance ?? undefined, undefined, "Su Tang has no bible partner");
  assert.equal(by("mingyue").interRomance?.partnerId, "liuqing");
  assert.equal(by("fengling").interRomance?.partnerId, "lengshuang");
  assert.equal(by("waner").interRomance ?? undefined, undefined, "a break-up must survive a reload");
  assert.equal(by("qingxue").interRomance?.partnerId, "waner");
});

test("discovery cards: one at a time, each only once", () => {
  for (const d of DISCOVERIES) d.when(fresh()); // conditions never throw on a new game
  let s: GameState = { ...fresh(), realmIndex: 2 };
  s = { ...s, companions: s.companions.map((c, i) => (i < 3 ? { ...c, recruited: true } : c)) };
  const first = nextDiscovery(s, 1e12);
  assert.ok(first, "a card should be ready");
  s = markDiscoverySeen(s, first!.id, 1e12);
  assert.equal(nextDiscovery(s, 1e12 + 1000), null, "cooldown between cards");
  const second = nextDiscovery(s, 1e12 + DISCOVERY_COOLDOWN_MS + 1);
  assert.ok(second && second.id !== first!.id, "the next card is a different one");
  assert.equal(markDiscoverySeen(s, first!.id), s, "marking twice changes nothing");
});

test("at most one new authored court scene a day", () => {
  const ids = ["linyue", "sutang", "waner", "qingxue", "shenlian", "ruoxi", "mingyue", "qingcheng"];
  const comps = fresh().companions.map((c) =>
    ids.includes(c.id) ? { ...c, recruited: true, affection: 70, trust: 60 } : { ...c, recruited: false, staysInDomain: false }
  );
  let events: SectPulseEvent[] = [];
  let log: Record<string, { count: number; last: number }> = {};
  let fresh_ = 0;
  for (let i = 0; i < 40; i++) {
    const ev = generateSectPulseEvent(comps, 8, null, 5, [], log, events);
    if (!ev) break;
    if (ev.sceneKey?.startsWith("court_") && !log[ev.sceneKey]) fresh_++;
    events = [{ ...ev, resolved: true }, ...events].slice(0, 10);
    log = { ...log, [ev.sceneKey!]: { count: (log[ev.sceneKey!]?.count ?? 0) + 1, last: Date.now() } };
  }
  assert.ok(fresh_ <= 1, `${fresh_} new authored court scenes in one day`);
});

test("the Living Pulse doesn't repeat itself and only shows people who joined", () => {
  const ids = ["linyue", "sutang", "waner", "qingxue"];
  const base = fresh();
  const comps = base.companions.map((c) =>
    // Each has shared her first night with him, so the scenes that plan an evening can come too.
    ids.includes(c.id) ? { ...c, recruited: true, affection: 66, trust: 58, trystCount: 1 } : { ...c, recruited: false, staysInDomain: false }
  );
  let events: SectPulseEvent[] = [];
  let log: Record<string, { count: number; last: number }> = {};
  const keys: string[] = [];
  for (let i = 0; i < 25; i++) {
    const ev = generateSectPulseEvent(comps, 8, null, 3, [], log, events);
    if (!ev) break;
    for (const id of [ev.actorId, ev.targetId]) assert.ok(ids.includes(id), `${id} hasn't joined but appears in "${ev.title}"`);
    const key = ev.sceneKey!;
    assert.ok(!keys.includes(key), `repeated scene: ${ev.title}`);
    const kind = (t: string) => t.split(":")[0];
    if (events[0]) assert.notEqual(kind(ev.title), kind(events[0].title), `same kind twice in a row: ${ev.title}`);
    keys.push(key);
    events = [{ ...ev, resolved: true }, ...events].slice(0, 10);
    log = { ...log, [key]: { count: 1, last: Date.now() } };
  }
  assert.ok(keys.length >= 6, `only ${keys.length} distinct scenes before the courtyard went quiet`);
  const solo = base.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true } : { ...c, recruited: false, staysInDomain: false }));
  assert.equal(generateSectPulseEvent(solo, 1, null, 1, [], {}, []), null, "one companion: no courtyard scenes with gate visitors");
});

test("gathering guests never share a line, and a gathering never repeats one", () => {
  const ids = ["waner", "sutang", "linyue"];
  const guests = fresh().companions.filter((c) => ids.includes(c.id));
  for (const occ of ["hotspring", "banquet", "council", "tryst"] as const) {
    const history: string[] = [];
    for (let turn = 0; turn < 4; turn++) {
      const { turn: t, followUpChoices } = buildLocalGatheringTurn(guests, occ, undefined, "neutral", null, history, turn);
      const lines = t.beats.map((b) => b.text);
      assert.equal(new Set(lines).size, lines.length, `${occ} turn ${turn}: two guests said the same thing`);
      for (const l of lines) assert.ok(!history.includes(l), `${occ}: repeated "${l.slice(0, 50)}"`);
      assert.ok(!lines.some((l) => /\{\w+\}/.test(l)), `${occ}: unfilled placeholder`);
      assert.equal(followUpChoices.length, 3);
      history.push(...lines);
    }
  }
});

test("the social clock runs on real time: whispers, messages and conversations are paced per real day", () => {
  const t0 = new Date(2026, 4, 3, 9, 0).getTime();
  let s: GameState = fresh();
  for (let i = 0; i < SOCIAL_PACING.autoWhispersPerDay; i++) {
    assert.ok(canAutoWhisper(s, t0));
    s = countSocial(s, "whisper", t0);
  }
  assert.ok(!canAutoWhisper(s, t0), "no more whispers on their own today");
  for (let i = 0; i < SOCIAL_PACING.observedWhispersPerDay; i++) s = countSocial(s, "observed", t0);
  assert.ok(!canObserve(s, t0), "Observe is capped for the day");
  assert.ok(canAutoWhisper(s, t0 + 24 * 3600_000) && canObserve(s, t0 + 24 * 3600_000), "a new day resets the counters");
  s = countSocial(s, "message", t0);
  assert.ok(!canMessage(s, t0 + 3600_000), "messages are hours apart");
  assert.ok(canMessage(s, t0 + SOCIAL_PACING.minMessageGapMs + 1));
  // Sect days don't matter: a conversation 1 hour ago still counts, however many sect days passed.
  s = { ...s, day: s.day + 30, companionStoryProgress: { linyue: { lastCompletedEpisodeDay: 1, lastCompletedAt: t0, completedEpisodes: [] } } };
  assert.ok(talkedRecently(s, "linyue", t0 + 3600_000));
  assert.ok(!talkedRecently(s, "linyue", t0 + SOCIAL_PACING.conversationEveryMs + 1));
  // The Inner Pavilion from Lv.5: talks come half an hour sooner a level (to six hours), and the burners make incense.
  {
    const hall = (lv: number): GameState => ({ ...s, buildings: { ...s.buildings, jade_pavilion: lv } });
    assert.deepEqual([0, 4, 5, 6, 12, 40].map((lv) => talkEveryMs(hall(lv)) / 3600_000), [10, 10, 9.5, 9, 6, 6]);
    assert.equal(talkEveryLabel(hall(5)), "9½ h");
    assert.equal(talkEveryLabel(hall(6)), "9 h");
    assert.ok(talkedRecently(hall(4), "linyue", t0 + 9.2 * 3600_000));
    assert.ok(!talkedRecently(hall(6), "linyue", t0 + 9.2 * 3600_000));
    assert.deepEqual([0, 4, 5, 6, 7, 9, 11, 12].map(incensePerDay), [0, 0, 1, 1, 2, 3, 4, 4]);
    const low = hall(4);
    assert.equal(stepPavilion(low, t0), low, "unlit under Lv.5");
    const lit = stepPavilion(hall(7), t0);
    assert.equal(lit.pavilion?.at, t0, "the first step only starts the count");
    assert.equal(stepPavilion(lit, t0 + 86_400_000 - 1), lit);
    const three = stepPavilion(lit, t0 + 3 * 86_400_000 + 5);
    assert.equal((three.pills.lotusIncense ?? 0) - (lit.pills.lotusIncense ?? 0), 3 * 2);
    assert.equal(three.pavilion?.at, t0 + 3 * 86_400_000);
    const year = stepPavilion(lit, t0 + 365 * 86_400_000);
    assert.equal((year.pills.lotusIncense ?? 0) - (lit.pills.lotusIncense ?? 0), PAVILION_RULES.maxDays * 2, "a long absence is made up to a month");
  }
});

test("one waiting slot per companion: old saves trimmed, busy companions skipped", () => {
  const base = JSON.parse(JSON.stringify(defaultState())) as GameState;
  const ev = (n: number, a: string, b: string, resolved = false) =>
    ({ id: `e${n}`, title: `Scene ${n}`, summary: `s${n}`, actorId: a, targetId: b, resolved }) as unknown as SectPulseEvent;
  // Newest first: e6 and e5 share Lin Yue, so e5 goes; e4, e3 fit; e2 would be a 4th waiting.
  base.livingEvents = [ev(6, "linyue", "sutang"), ev(5, "linyue", "waner"), ev(4, "qingxue", "shenlian"), ev(3, "ruoxi", "mingyue"), ev(2, "yunxi", "huaqian"), ev(1, "a", "b", true)];
  base.pendingDispatches = [{ id: "d1" }, { id: "d2" }, { id: "d3" }] as unknown as GameState["pendingDispatches"];
  const s = normalizeState(base);
  assert.deepEqual(s.livingEvents.filter((e) => !e.resolved).map((e) => e.id), ["e6", "e4", "e3"]);
  assert.equal(s.livingEvents.filter((e) => e.resolved).length, 1, "answered scenes stay in the history");
  assert.deepEqual(s.pendingDispatches.map((d) => d.id), ["d2", "d3"]);
  // A companion already in a waiting scene never appears in a new one.
  const ids = ["linyue", "sutang", "waner", "qingxue"];
  const comps = fresh().companions.map((c) => (ids.includes(c.id) ? { ...c, recruited: true, affection: 60, trust: 50 } : { ...c, recruited: false, staysInDomain: false }));
  const waiting = [ev(9, "linyue", "sutang")];
  for (let i = 0; i < 20; i++) {
    const e = generateSectPulseEvent(comps, 3, null, 3, [], {}, waiting);
    if (!e) continue;
    assert.ok(!["linyue", "sutang"].includes(e.actorId) && !["linyue", "sutang"].includes(e.targetId), `busy companion in "${e.title}"`);
  }
});

test("living together: one activity a day, first kiss then vignettes, reactions never stack", () => {
  const opt = (tone: "noble" | "charm" | "intimate", a = 2) => ({ tone, label: tone, prompt: "p", reply: `r-${tone}`, thought: "t", deltas: { affection: a } });
  const scene = (title: string) => ({ title, scene: `s-${title}`, options: [opt("noble"), opt("charm"), opt("intimate")] });
  const acts = ["tea", "spar", "herbwalk", "cooking", "stargazing", "market"] as const;
  const saved = COMPANION_LIVING.linyue;
  COMPANION_LIVING.linyue = {
    companionId: "linyue",
    hangouts: acts.map((a, i) => ({ activity: a, feeling: i < 2 ? "loves" : i === 2 ? "dislikes" : "likes", ...scene(a) })),
    firstKiss: scene("first kiss"),
    kisses: [{ title: "k1", text: "kiss one", thought: "t" }, { title: "k2", text: "kiss two", thought: "t" }],
    firstNight: scene("first night"),
    nights: [{ title: "n1", text: "night one", thought: "t" }],
    reactions: { breakthrough: { text: "proud", thought: "t" }, breakthroughFailed: { text: "here", thought: "t" }, welcomeBack: { text: "back", thought: "t" }, guardianWon: { text: "won", thought: "t" } },
  };
  try {
    const t0 = new Date(2026, 5, 1, 10).getTime();
    let s: GameState = { ...fresh(), storyChapterIndex: 4, companionQuests: { linyue: 4 } };
    s = { ...s, companions: s.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true, affection: 90, trust: 80, completedMilestones: ["linyue_m1", "linyue_m2", "linyue_m3", "linyue_m4"] } : c)) };
    const aff = () => s.companions.find((c) => c.id === "linyue")!.affection;
    const a0 = aff();
    s = spendTime(s, "linyue", "tea", 1, t0);
    assert.ok(aff() > a0 && hangoutToday(s, "linyue", t0));
    const once = spendTime(s, "linyue", "spar", 0, t0 + 3600_000);
    assert.equal(once, s, "one activity per real day");
    assert.ok(!hangoutToday(s, "linyue", t0 + 86_400_000), "tomorrow is a new day");
    assert.deepEqual(s.living?.linyue?.tried, ["tea"], "their page remembers what you tried");
    // The talk log labels the activity, also for lines saved before the label existed.
    const teaLine = s.chatHistory.linyue!.at(-1)!;
    assert.equal(teaLine.origin, "Tea");
    assert.equal(chatOrigin("linyue", { ...teaLine, origin: undefined }), "Tea", "older saves: found by the scene");
    assert.equal(chatOrigin("linyue", { id: "u_1", role: "user", text: "Hello", timestamp: 1 }), undefined);
    // Closeness: the night only after the first kiss; first a scene, then vignettes, once a day.
    const c = () => s.companions.find((x) => x.id === "linyue")!;
    const kinds = closenessKinds(s, c());
    assert.ok(kinds.includes("kiss") && !kinds.includes("night"), JSON.stringify(kinds));
    assert.equal(closenessContent(s, "linyue", "kiss")!.first, true);
    s = shareCloseness(s, "linyue", "kiss", 2, t0);
    assert.equal(shareCloseness(s, "linyue", "kiss", 0, t0 + 60_000), s, "once a day");
    const v = closenessContent(s, "linyue", "kiss")!;
    assert.ok(!v.first && v.vignette.text === "kiss one");
    assert.ok(closenessKinds(s, c()).includes("night"), "the night opens after the first kiss");
    // Breakthrough word arrives as its own pop-up, never in the chat log (it could bury a waiting talk).
    const before = s.chatHistory.linyue?.length ?? 0;
    const bt = queueReactions(s, "breakthrough", t0);
    assert.equal(bt.companionWord?.notes[0]?.companionId, "linyue", "her note waits in the breakthrough pop-up");
    assert.equal(bt.companionWord?.seen, false);
    assert.equal(bt.chatHistory.linyue?.length ?? 0, before, "and not in her chat log");
    assert.ok(bt.saidNotes?.linyue?.length, "remembered, so she won't repeat it");
    // Unread word gathers new notes without duplicating anyone; one note per companion per day.
    const more = queueReactions(bt, "guardianWon", t0 + 1000);
    assert.equal(more.companionWord?.notes.filter((x) => x.companionId === "linyue").length, 1, "one note each");
    assert.equal(more.companionWord?.event, "breakthrough", "the unread word keeps its heading");
  } finally {
    if (saved) COMPANION_LIVING.linyue = saved;
    else delete COMPANION_LIVING.linyue;
  }
});

// ----------------------------------------------------------------------------- re-forging
test("re-forging raises rarity step by step, costs what it says, and re-rolls bonus stats", () => {
  const recipe = GEAR_LINE_RECIPES.find((r) => r.line === 3 && r.slot === "armor")!;
  let g = createGearInstance(recipe, "Common");
  let s: GameState = { ...fresh(), stones: 1e9, inventoryGear: [g], resources: { ...fresh().resources, refining_essence: 999 } };
  const mat = reforgeCost(g, "upgrade").material!;
  s = { ...s, resources: { ...s.resources, [mat.key]: 999 } };
  const steps = ["Spirit", "Earth", "Heaven", "Immortal"];
  for (const want of steps) {
    const before = s.inventoryGear[0];
    const cost = reforgeCost(before, "upgrade");
    const stones = s.stones;
    s = upgradeGear(s, before.uid);
    const after = s.inventoryGear[0];
    assert.equal(after.rarity, want);
    assert.equal(stones - s.stones, cost.stones);
    assert.ok((getEffectiveGearStats(after).defense ?? 0) > (getEffectiveGearStats(before).defense ?? 0), "defense should grow");
    assertFinite(after, "gear");
  }
  assert.equal(upgradeGear(s, s.inventoryGear[0].uid), s, "Immortal is the top crafted grade");
  const r = rerollGear(s, s.inventoryGear[0].uid);
  assert.ok(r.stones < s.stones);
  assert.ok((r.inventoryGear[0].affixes?.length ?? 0) >= 2);
  const broke = { ...s, stones: 0 };
  assert.equal(rerollGear(broke, s.inventoryGear[0].uid), broke, "can't re-forge without the stones");
});

// ----------------------------------------------------------------------------- pair arcs that build on a scene
test("a pair arc with afterScenes waits for those scenes (Bai Ke's letter after M3 and t09)", () => {
  const arc = PAIR_ARCS.find((a) => a.id === "pa_bai_ke_letter")!;
  assert.deepEqual(arc.afterScenes, ["baizhan_m3", "baizhan_t09"]);
  const base = fresh();
  const up = (c: GameState["companions"][number]) =>
    c.id === arc.a || c.id === arc.b ? { ...c, recruited: true, strained: false, affection: 90, trust: 90 } : c;
  const s = { ...base, storyChapterIndex: 11, companions: base.companions.map(up) } as GameState;
  assert.equal(arcOpen(s, arc), false, "opens before the letter was first read");
  const m3 = { ...s, companions: s.companions.map((c) => (c.id === "baizhan" ? { ...c, completedMilestones: ["baizhan_m3"] } : c)) };
  assert.equal(arcOpen(m3, arc), false, "opens before t09");
  const both = { ...m3, companionStoryProgress: { ...(m3.companionStoryProgress ?? {}), baizhan: { ...(m3.companionStoryProgress?.baizhan ?? {}), completedEpisodes: ["baizhan_t09"] } } } as GameState;
  assert.equal(arcOpen(both, arc), true, "should open after both");
  for (const a of PAIR_ARCS) for (const id of a.afterScenes ?? []) assert.ok(id.startsWith(`${a.a}_`) || id.startsWith(`${a.b}_`), `${a.id}: ${id} is neither companion's`);
});

// ----------------------------------------------------------------------------- smelting and fusing
{
  const line0 = (slot: string) => GEAR_LINE_RECIPES.find((r) => r.line === 0 && r.slot === slot)!;
  const piece = (slot: string, rarity: GearRarity, power: number, temperLevel = 0) => {
    const g = createGearInstance(line0(slot), rarity);
    return { ...g, temperLevel, stats: { ...g.stats, power } };
  };
  const bag = (inventoryGear: GearInstance[]): GameState => ({ ...fresh(), inventoryGear, protagonistGear: {}, companionGear: {} });

  test("smelting never takes a worn or kept piece, and pays essence, creature material and stones", () => {
    const worn = piece("weapon", "Common", 50);
    const kept = { ...piece("weapon", "Common", 50), locked: true };
    const byHer = piece("armor", "Common", 50);
    const free = piece("weapon", "Spirit", 50, 4);
    let s = bag([worn, kept, byHer, free]);
    const cid = s.companions[0].id;
    s = { ...s, protagonistGear: { weapon: worn.uid }, companionGear: { [cid]: { armor: byHer.uid } } };
    const y = smeltYield(free);
    assert.equal(y.essence, getGearSalvageEssence(free));
    assert.equal(y.material!.amount, SMELT_TUNING.material.Spirit + 1, "a point of material per three temper levels");
    const mat = y.material!.key;
    const after = smeltGear(s, [worn.uid, kept.uid, byHer.uid, free.uid]);
    assert.deepEqual(after.inventoryGear.map((g) => g.uid).sort(), [worn.uid, kept.uid, byHer.uid].sort());
    assert.equal(after.resources.refining_essence - (s.resources.refining_essence ?? 0), y.essence);
    assert.equal((after.resources[mat] ?? 0) - (s.resources[mat] ?? 0), y.material!.amount);
    assert.equal(after.stones - s.stones, y.stones);
    assert.match(after.log[0], /Smelted/);
    assert.equal(smeltGear(s, [worn.uid, kept.uid]), s, "nothing to smelt: unchanged");
  });

  test("the anvil's other work teaches Forging: smelting, breaking down and fusing", () => {
    const common = piece("weapon", "Common", 50);
    const earth = { ...piece("weapon", "Earth", 50), recipeId: common.recipeId };
    assert.ok(smeltXp(common) > 0);
    assert.ok(smeltXp(earth) > smeltXp(common), "a finer piece teaches more");
    const s = bag([common, earth]);
    const melted = smeltGear(s, [common.uid, earth.uid]);
    const gained = (melted.skillXp.forging ?? 0) - (s.skillXp.forging ?? 0);
    assert.equal(gained, smeltXpFor(s, [common, earth]));
    assert.ok(gained > 0);
    assert.match(melted.log[0], /Forging XP/);
    assert.ok(smeltXp(common) < (FORGE_RECIPES.find((r) => r.id === common.recipeId)?.xp ?? 0), "less than forging it");
    const apart = breakDownGear(s, [common.uid]);
    if (apart !== s) assert.equal((apart.skillXp.forging ?? 0) - (s.skillXp.forging ?? 0), smeltXpFor(s, [common]));
    const three = [piece("weapon", "Common", 50), piece("weapon", "Common", 50), piece("weapon", "Common", 50)].map((g) => ({ ...g, recipeId: common.recipeId }));
    const fs = bag(three);
    const fused = fuseGear(fs, three.map((g) => g.uid));
    assert.equal(fused.inventoryGear.length, 1);
    assert.ok((fused.skillXp.forging ?? 0) - (fs.skillXp.forging ?? 0) > smeltXpFor(fs, [three[0]]), "a fuse teaches more than a smelt");
    assert.ok((fuseAll(fs).skillXp.forging ?? 0) > (fs.skillXp.forging ?? 0));
    assert.equal(smeltXp({ ...common, recipeId: "no_such_blueprint" }), 0);
  });

  test("the Refinery: a higher Forge tempers cheaper and smelts more Essence", () => {
    const g = piece("weapon", "Spirit", 50, 3);
    const low = { ...bag([g]), buildings: { ...fresh().buildings, artifact_forge: 0 } };
    const high = { ...low, buildings: { ...low.buildings, artifact_forge: 10 } };
    assert.deepEqual(temperCostAt(low, g), { essence: 8, stones: 100 });
    assert.deepEqual(temperCostAt(high, g), { essence: 6, stones: 70 }, "−30% at Forge Lv.10");
    assert.ok(smeltYield(g, 10).essence > smeltYield(g, 0).essence);
    const rich = { ...high, stones: 1e6, resources: { ...high.resources, refining_essence: 100 } };
    const t = temperGear(rich, g.uid);
    assert.equal(t.inventoryGear[0].temperLevel, 4);
    assert.equal(rich.stones - t.stones, 70);
    assert.equal(temperGear({ ...rich, inventoryGear: [{ ...g, temperLevel: 10 }] }, g.uid).inventoryGear[0].temperLevel, 10, "+10 is the top");
  });

  test("the Refinery: passing temper folds the old piece in, keeps 80%, and waits for Forge Lv.3", () => {
    const old = piece("weapon", "Common", 50, 10);
    const fresh2 = piece("weapon", "Spirit", 80, 2);
    const kept = { ...piece("weapon", "Common", 50, 9), locked: true };
    const base = { ...bag([old, fresh2, kept]), stones: 1e6 };
    base.resources = { ...base.resources, refining_essence: 1000 };
    const lv2 = { ...base, buildings: { ...base.buildings, artifact_forge: 2 } };
    assert.equal(passTemper(lv2, old.uid, fresh2.uid), lv2, "Forge Lv.3 first");
    const lv3 = { ...base, buildings: { ...base.buildings, artifact_forge: 3 } };
    assert.equal(passedTemper(old, fresh2), 8);
    assert.deepEqual(passSources(lv3, fresh2).map((g) => g.uid), [old.uid], "never a kept piece");
    const after = passTemper(lv3, old.uid, fresh2.uid);
    assert.deepEqual(after.inventoryGear.map((g) => g.uid).sort(), [fresh2.uid, kept.uid].sort());
    assert.equal(after.inventoryGear.find((g) => g.uid === fresh2.uid)!.temperLevel, 8);
    assert.equal(passTemper(lv3, fresh2.uid, old.uid), lv3, "nothing to gain: unchanged");
  });

  test("the Refinery: holding a stat keeps it through a re-forge, from Forge Lv.5", () => {
    const g = piece("weapon", "Heaven", 80);
    const held = g.affixes![0];
    const s = { ...bag([g]), stones: 1e9, buildings: { ...fresh().buildings, artifact_forge: 5 } };
    s.resources = Object.fromEntries(Object.keys(s.resources).map((k) => [k, 1e6])) as typeof s.resources;
    for (let i = 0; i < 20; i++) {
      const r = rerollHolding(s, g.uid, held.stat);
      const a = r.inventoryGear[0].affixes!;
      assert.deepEqual(a[0], held);
      assert.equal(new Set(a.map((x) => x.stat)).size, a.length, "no stat twice");
      assert.ok(a.length <= 3, "no more bonus stats than a Heaven piece rolls");
    }
    const lv4 = { ...s, buildings: { ...s.buildings, artifact_forge: 4 } };
    assert.equal(rerollHolding(lv4, g.uid, held.stat), lv4);
    assert.ok(holdCost(g).stones > 0 && holdCost(g).essence > 0);
  });

  test("the Refinery: breaking down gives part of the blueprint's materials, never from worn or kept pieces", () => {
    const a = piece("weapon", "Common", 50);
    const worn = piece("armor", "Common", 50);
    const s = { ...bag([a, worn]), protagonistGear: { armor: worn.uid } };
    const y = breakdownYield(a, forgeLevelOf(s));
    const recipe = GEAR_LINE_RECIPES.find((r) => r.id === a.recipeId)!;
    for (const [k, n] of Object.entries(y)) assert.ok(n! >= 1 && n! < (recipe.materials as Record<string, number>)[k]);
    const after = breakDownGear(s, [a.uid, worn.uid]);
    assert.deepEqual(after.inventoryGear.map((g) => g.uid), [worn.uid]);
    for (const [k, n] of Object.entries(y)) assert.equal((after.resources[k as keyof typeof after.resources] ?? 0) - (s.resources[k as keyof typeof after.resources] ?? 0), n);
    assert.match(after.log[0], /Broke down/);
  });

  test("smelt spares leaves the best unworn piece of each slot, and never kept, legendary or finer pieces", () => {
    const best = piece("weapon", "Common", 100);
    const w2 = piece("weapon", "Common", 50, 1);
    const w3 = piece("weapon", "Common", 50);
    const lone = piece("armor", "Common", 40);
    const kept = { ...piece("weapon", "Common", 30), locked: true };
    const spirit = piece("weapon", "Spirit", 60);
    let s = bag([best, w2, w3, lone, kept, spirit]);
    assert.deepEqual(spareGear(s, "Common").map((g) => g.uid).sort(), [w2.uid, w3.uid].sort());
    assert.deepEqual(spareGear(s, "Spirit").map((g) => g.uid).sort(), [w2.uid, w3.uid, spirit.uid].sort());
    // A finer spare in the slot covers it: every plain one may go.
    const finer = piece("weapon", "Earth", 300);
    s = bag([best, w2, w3, lone, kept, finer]);
    assert.deepEqual(spareGear(s, "Common").map((g) => g.uid).sort(), [best.uid, w2.uid, w3.uid].sort());
    // A worn piece is not your spare.
    s = { ...bag([best, w2, lone]), protagonistGear: { weapon: best.uid } };
    assert.deepEqual(spareGear(s, "Common").map((g) => g.uid), []);
  });

  test("smelt duplicates melts copies no better than the one that stays, never worn, kept or finer ones", () => {
    const best = piece("weapon", "Spirit", 100);
    const copy = piece("weapon", "Common", 50);
    const copy2 = piece("weapon", "Common", 40);
    const kept = { ...piece("weapon", "Common", 30), locked: true };
    const lone = piece("armor", "Common", 40);
    let s = bag([best, copy, copy2, kept, lone]);
    assert.deepEqual(duplicateGear(s, "Earth").map((g) => g.uid), [copy2.uid, copy.uid], "plainest first; the best, the kept and a lone piece stay");
    assert.deepEqual(duplicateGear(s, "Common").length, 2);
    // The worn piece is the one that stays when it is the strongest; a worn copy is never melted.
    s = { ...bag([best, copy, copy2]), protagonistGear: { weapon: copy.uid } };
    assert.deepEqual(duplicateGear(s, "Earth").map((g) => g.uid), [copy2.uid]);
    // A copy of a higher grade than the strongest stays (a tempered Common can outweigh a raw Spirit).
    const strongCommon = piece("weapon", "Common", 200);
    s = bag([strongCommon, best]);
    assert.deepEqual(duplicateGear(s, "Earth").map((g) => g.uid), [], "the finer grade stays");
    // A copy with a bonus stat the staying one lacks fights better than its Power says: it stays, whatever the bag's
    // order. One the staying copy matches in every stat goes.
    const plain = { ...piece("weapon", "Earth", 100), affixes: [] };
    const keen = { ...piece("weapon", "Earth", 100), affixes: [{ stat: "attack" as const, value: 14 }] };
    const dull = { ...piece("weapon", "Common", 60), affixes: [{ stat: "attack" as const, value: 2 }] };
    for (const order of [[plain, keen, dull], [keen, dull, plain], [dull, plain, keen]]) {
      const gone = duplicateGear(bag(order), "Earth").map((g) => g.uid);
      assert.ok(!gone.includes(keen.uid), "the copy with the Attack bonus stays");
      assert.deepEqual([...gone].sort(), [plain.uid, dull.uid].sort(), "the copies the keen one matches in every stat go");
    }
    // Equal copies weighed in any order leave one: nothing that stays is matched in every stat by another that stays.
    const twins = [100, 100, 120, 120, 100].map((p) => ({ ...piece("weapon", "Earth", p), affixes: [] }));
    const melted = new Set(duplicateGear(bag(twins), "Earth").map((g) => g.uid));
    assert.equal(twins.filter((g) => !melted.has(g.uid)).length, 1, "one copy stays");
    // Smelting them through the engine leaves the one that stays.
    s = bag([best, copy, copy2, lone]);
    const after = smeltGear(s, duplicateGear(s, "Earth").map((g) => g.uid));
    assert.deepEqual(after.inventoryGear.map((g) => g.uid).sort(), [best.uid, lone.uid].sort());
  });

  test("fusing three alike makes the next rarity on the best base with the highest temper", () => {
    const a = piece("weapon", "Common", 100, 0);
    const b = piece("weapon", "Common", 80, 5);
    const c = piece("weapon", "Common", 60, 2);
    const s = bag([a, b, c, piece("armor", "Common", 40)]);
    const after = fuseGear(s, [a.uid, b.uid, c.uid]);
    assert.equal(after.inventoryGear.length, 2);
    const made = after.inventoryGear.find((g) => g.uid === a.uid)!;
    assert.equal(made.rarity, "Spirit");
    assert.equal(made.temperLevel, 5);
    assert.equal(made.stats.power, Math.round(100 * (RARITY_MULT.Spirit / RARITY_MULT.Common)));
    assertFinite(made, "fused");
    assert.equal(fuseGear(s, [a.uid, b.uid]), s, "takes exactly three");
    const mixed = bag([a, b, piece("weapon", "Spirit", 60)]);
    assert.equal(fuseGear(mixed, mixed.inventoryGear.map((g) => g.uid)), mixed, "same rarity only");
    const worn = { ...s, protagonistGear: { weapon: a.uid } };
    assert.equal(fuseGear(worn, [a.uid, b.uid, c.uid]), worn, "never a worn piece");
    // Three Heaven pieces make an Immortal masterwork, announced.
    const h = [0, 1, 2].map(() => piece("weapon", "Heaven", 200));
    const top = fuseGear(bag(h), h.map((g) => g.uid));
    assert.equal(top.inventoryGear[0].rarity, "Immortal");
    assert.equal(top.pendingMoment?.kind, "masterwork");
    // fusePickFor keeps your better spares: the piece itself plus the two plainest.
    const five = [100, 90, 80, 70, 60].map((p) => piece("weapon", "Common", p));
    assert.deepEqual(fusePickFor(bag(five), five[0].uid), [five[0].uid, five[3].uid, five[4].uid]);
  });

  test("a fuse plan shows what goes in and what is sure to come out", () => {
    const crit = { stat: "critChanceBonus" as const, value: 0.03 };
    const atk = { stat: "attack" as const, value: 12 };
    const a = { ...piece("weapon", "Spirit", 100, 1), affixes: [crit] };
    const b = { ...piece("weapon", "Spirit", 80, 4), affixes: [atk] };
    const c = { ...piece("weapon", "Spirit", 60, 0), affixes: [] };
    const s = bag([c, b, a]);
    const plan = fusePlan(s, [a.uid, b.uid, c.uid])!;
    assert.equal(plan.base.uid, a.uid);
    assert.deepEqual(plan.pieces.map((g) => g.uid), [a.uid, b.uid, c.uid], "the base first");
    assert.deepEqual(plan.lost, [atk]);
    assert.equal(plan.made.temperLevel, 4);
    assert.deepEqual(plan.made.affixes, [crit], "new bonus stats are not guessed at");
    // Every roll keeps to the plan.
    for (let i = 0; i < 40; i++) {
      const made = fuseOutcome(s, [a.uid, b.uid, c.uid])!;
      const n = made.affixes?.length ?? 0;
      assert.ok(n >= plan.bonus[0] && n <= plan.bonus[1], `${n} bonus stats, planned ${plan.bonus}`);
      assert.equal(made.stats.power, plan.made.stats.power);
      assert.equal(made.rarity, plan.to);
    }
    // "Fuse all" makes exactly the listed plans, and the piece shown is the piece in the bag.
    const many = bag([0, 1, 2, 3, 4, 5, 6].map((i) => piece("weapon", "Common", 50 + i)));
    const plans = fusePlans(many);
    const done = fuseAllWithPieces(many);
    assert.deepEqual(plans.map((x) => x.base.uid), done.pieces.map((g) => g.uid));
    const again = settleMade(fuseAll(many), done.pieces);
    done.pieces.forEach((g) => assert.deepEqual(again.inventoryGear.find((x) => x.uid === g.uid), g));
  });

  test("a heart in Light helps its hall, one in Shadow fights harder, and a path runs by itself", () => {
    assert.deepEqual(heartOf({ corruption: 24 }), { side: null, step: 0 });
    assert.deepEqual(heartOf({ corruption: -25 }), { side: "light", step: 1 });
    assert.deepEqual(heartOf({ corruption: 65 }), { side: "shadow", step: 2 });
    assert.equal(heartHallMult({ corruption: -80 }), 1 + HEART.bonus[2]);
    assert.equal(heartHallMult({ corruption: 80 }), 1);
    assert.equal(heartPowerMult({ corruption: 80 }), 1 + HEART.bonus[2]);
    assert.equal(heartPowerMult({ corruption: -80 }), 1);
    const base = fresh();
    const ids = base.companions.slice(0, 2).map((c) => c.id);
    const day = 86_400_000;
    const t = new Date(2026, 11, 10, 12).getTime();
    const s0 = { ...base, realmIndex: 3, trainedOn: { [ids[0]]: "2026-12-01" }, companions: base.companions.map((c) => (ids.includes(c.id) ? { ...c, recruited: true, corruption: 0, level: 5 } : c)) };
    const at = (s: GameState, i: number) => s.companions.find((c) => c.id === ids[i])!;
    let s = setHeartPath(s0, ids[0], "shadow", t);
    assert.equal(at(s, 0).corruption, HEART_PATH.perDay.shadow, "the days before the path was chosen don't count");
    assert.equal(at(s, 0).level, 6);
    assert.equal(s.demon - s0.demon, HEART_PATH.yours.shadow);
    s = setHeartPath(s, ids[1], "shadow", t);
    assert.equal(s.demon - s0.demon, HEART_PATH.yours.shadow, "you lean once a day, however many you guide");
    assert.equal(stepHeartPaths(s, t + 3600_000), s, "once a day");
    // Changing the path the same day gives no second session.
    const turned = setHeartPath(s, ids[0], "light", t + 1000);
    assert.equal(at(turned, 0).level, 6);
    const later = stepHeartPaths(s, t + 3 * day);
    assert.equal(at(later, 0).level, 9, "days away are made up");
    assert.equal(at(stepHeartPaths(s, t + 60 * day), 0).level, 6 + HEART_PATH.maxDays);
    const rested = setHeartPath(later, ids[0], null, t + 3 * day);
    assert.equal(at(stepHeartPaths(rested, t + 5 * day), 0).level, 9, "at rest, nothing moves");
  });

  test("fuse groups count only free pieces, and fuse all goes one pass", () => {
    const x = [0, 1, 2, 3, 4].map(() => piece("weapon", "Common", 50));
    const y = [0, 1].map(() => piece("armor", "Common", 50));
    const xs = [piece("weapon", "Spirit", 70), piece("weapon", "Spirit", 70), { ...piece("weapon", "Spirit", 70), locked: true }];
    const s = bag([...x, ...y, ...xs]);
    const groups = fuseGroups(s);
    assert.equal(groups.length, 1);
    assert.equal(groups[0].count, 5);
    assert.equal(groups[0].rarity, "Common");
    const after = fuseAll(s);
    assert.match(after.log[0], /Fused 3 pieces into 1: 1 Spirit/);
    // The pieces it made (for the grade moment) match the state, and a preview of one fuse changes nothing.
    const withPieces = fuseAllWithPieces(s);
    assert.deepEqual(withPieces.pieces.map((g) => g.rarity), ["Spirit"]);
    assert.equal(withPieces.state.inventoryGear.length, after.inventoryGear.length);
    const three = x.slice(0, 3).map((g) => g.uid);
    assert.equal(fuseOutcome(s, three)?.rarity, "Spirit");
    assert.equal(fuseOutcome(s, three.slice(0, 2)), null);
    assert.equal(after.inventoryGear.length, s.inventoryGear.length - 2);
    const next = fuseGroups(after);
    assert.equal(next.length, 1, "the new Spirit piece makes three free Spirit pieces, for the next call");
    assert.equal(next[0].rarity, "Spirit");
    const two = bag(y);
    assert.equal(fuseAll(two), two, "nothing to fuse: unchanged");
  });

  test("keeping a piece is optional on old saves and toggles on and off", () => {
    const g = piece("weapon", "Common", 50);
    const old = JSON.parse(JSON.stringify(bag([g, piece("weapon", "Common", 40)])));
    for (const x of old.inventoryGear) delete x.locked;
    const s = normalizeState(old);
    assert.equal(s.inventoryGear[0].locked, undefined);
    assert.ok(canSmelt(s, s.inventoryGear[0]));
    const kept = toggleGearLock(s, g.uid);
    assert.equal(kept.inventoryGear[0].locked, true);
    assert.ok(!canSmelt(kept, kept.inventoryGear[0]));
    assert.equal(spareGear(kept, "Common").length, 1, "the kept piece is the slot's spare, so the plainer one may go");
    const freed = toggleGearLock(kept, g.uid);
    assert.ok(!("locked" in freed.inventoryGear[0]), "unkept drops the field");
    assertFinite(normalizeState(JSON.parse(JSON.stringify(kept))), "kept save");
  });
}

// ----------------------------------------------------------------------------- patronage
test("every companion has a venture with three tiers, a keepsake, returns and a story", () => {
  if (VENTURES.length === 0) return; // content not written yet
  const ids = new Set(VENTURES.map((v) => v.companionId));
  for (const c of fresh().companions) assert.ok(ids.has(c.id), `no venture for ${c.id}`);
  assert.equal(ids.size, VENTURES.length, "duplicate venture");
  const here = new Set(fresh().companions.map((c) => c.id));
  for (const v of VENTURES) {
    assert.equal(v.tiers.length, 3, `${v.companionId}: tiers`);
    for (const t of v.tiers) {
      assert.ok(t.scene.trim() && t.title.trim() && t.effectText.trim(), `${v.companionId}: empty text`);
      // Felt, but within reason beside the other bonus sources (a full Bond Ladder perk is +12–16%).
      for (const [k, x] of Object.entries(t.effects)) assert.ok((k === "breakBonus" ? x <= 4 : x <= 0.12) && x > 0, `${v.companionId}: ${k}=${x} out of range`);
    }
    assert.ok(v.special.name.trim() && v.special.text.trim() && v.special.effectText.trim(), `${v.companionId}: keepsake`);
    for (const [k, x] of Object.entries(v.special.effects)) assert.ok((k === "breakBonus" ? x <= 2 : x <= 0.08) && x > 0, `${v.companionId}: keepsake ${k}=${x}`);
    // Every venture gives back, in goods that exist, with three notes in her voice.
    assert.ok(v.returns.goods.length > 0, `${v.companionId}: no returns`);
    for (const g of v.returns.goods) assert.ok(goodExists(g) && g.n > 0, `${v.companionId}: bad good ${g.kind}:${g.id}`);
    assert.equal(v.returns.notes.length, 3, `${v.companionId}: notes`);
    // Its story: a trouble with three different answers, and a grand opening.
    const st = VENTURE_STORIES[v.companionId];
    assert.ok(st, `${v.companionId}: no trouble or grand opening`);
    assert.ok(st.trouble.scene.trim() && st.trouble.rival.trim() && st.trouble.title.trim(), `${v.companionId}: trouble text`);
    assert.equal(new Set(st.trouble.options.map((o) => o.kind)).size, 3, `${v.companionId}: three different answers`);
    for (const o of st.trouble.options) assert.ok(o.label && o.outcome && o.memory && o.echo, `${v.companionId}: ${o.kind} text`);
    assert.ok(st.opening.crowd && st.opening.comeuppance, `${v.companionId}: grand opening`);
    for (const g of st.opening.guests) assert.ok(here.has(g.id) && g.id !== v.companionId, `${v.companionId}: guest ${g.id}`);
  }
  assert.equal(Object.keys(VENTURE_STORIES).length, VENTURES.length, "a story for a venture that does not exist");
});

/** A state where the first venture's companion trusts you and you are rich. */
function patron(stones = 1e8): { s: GameState; id: string } {
  const v = VENTURES[0];
  const s0: GameState = { ...fresh(), stones };
  return { s: { ...s0, companions: s0.companions.map((c) => (c.id === v.companionId ? { ...c, recruited: true, affection: 50 } : c)) }, id: v.companionId };
}
const HOUR_MS = 3600 * 1000;

test("funding a venture costs stones, needs affection, and adds its bonus and keepsake", () => {
  const v = VENTURES[0];
  if (!v) return;
  let { s } = patron();
  const low = { ...s, companions: s.companions.map((c) => (c.id === v.companionId ? { ...c, affection: 10 } : c)) };
  assert.equal(fundVenture(low, v.companionId), low, "too little affection");
  const before = collectLifeBonuses(s);
  const t0 = Date.now();
  s = fundVenture(s, v.companionId, t0);
  assert.equal(s.patronage?.[v.companionId], 1);
  // The trouble blocks the second tier until it is answered.
  assert.equal(fundVenture(s, v.companionId, t0), s, "trouble on its way: tier two waits");
  s = stepVentures(s, t0 + 9 * HOUR_MS, () => 0.5);
  s = answerTrouble(s, v.companionId, "trust", 0, t0 + 9 * HOUR_MS);
  s = fundVenture(fundVenture(s, v.companionId, t0), v.companionId, t0);
  assert.equal(s.patronage?.[v.companionId], 3);
  assert.equal(1e8 - s.stones, PATRONAGE_RULES.costs.reduce((a, b) => a + b, 0));
  assert.equal(fundVenture(s, v.companionId), s, "only three tiers");
  assert.equal(patronageEffects(s).length, 4, "three tiers and the keepsake (trust leaves no bonus)");
  const after = collectLifeBonuses(s);
  const field = Object.keys(v.tiers[0].effects)[0] as keyof typeof after;
  assert.ok(((after[field] as number) ?? 0) > ((before[field] as number) ?? 0), `${String(field)} should grow`);
  // The grand opening names the rival's comeuppance and plays her own scene last.
  const lines = grandOpening(s, v.companionId);
  assert.ok(lines.includes(VENTURE_STORIES[v.companionId].opening.comeuppance));
  assert.equal(lines[lines.length - 1], v.tiers[2].scene);
  assert.ok(lines.length >= 3 && lines.length <= 5);
});

test("venture troubles come one at a time, hours apart", () => {
  const ids = VENTURES.filter((v) => VENTURE_STORIES[v.companionId]).slice(0, 5).map((v) => v.companionId);
  assert.ok(ids.length >= 3);
  const t0 = 1_800_000_000_000;
  let s: GameState = { ...fresh(), stones: 1e9 };
  s = { ...s, companions: s.companions.map((c) => (ids.includes(c.id) ? { ...c, recruited: true, affection: 50 } : c)) };
  for (const id of ids) s = fundVenture(s, id, t0);
  const open = (g: GameState) => ids.filter((id) => troubleOpen(g, id));
  // A day away: all are due, one has come.
  s = stepVentures(s, t0 + 24 * HOUR_MS, () => 0.5);
  assert.equal(open(s).length, 1, "one trouble, not five");
  const first = open(s)[0];
  // Those waiting their turn no longer hold their venture's next tier.
  const other = ids.find((id) => id !== first)!;
  assert.ok(!troubleBlocks(s, other, t0 + 24 * HOUR_MS));
  assert.ok(troubleBlocks(s, first, t0 + 24 * HOUR_MS));
  // Still one for as long as it is unanswered.
  assert.deepEqual(open(stepVentures(s, t0 + 72 * HOUR_MS, () => 0.5)), [first]);
  // Answered: quiet for the gap, then the next.
  const at = t0 + 25 * HOUR_MS;
  s = answerTrouble(s, first, "trust", 0, at);
  assert.equal(open(stepVentures(s, at + (PATRONAGE_RULES.troubleGapHours - 1) * HOUR_MS, () => 0.5)).length, 0, "quiet after an answer");
  s = stepVentures(s, at + PATRONAGE_RULES.troubleGapHours * HOUR_MS, () => 0.5);
  assert.equal(open(s).length, 1);
  assert.notEqual(open(s)[0], first);
  // A save from before the rule, with several open: one stays, the rest go back to waiting.
  const old: GameState = { ...s, ventures: Object.fromEntries(Object.entries(s.ventures ?? {}).map(([id, vs]) => [id, vs.trouble && !vs.trouble.choice ? { ...vs, trouble: { ...vs.trouble, open: true } } : vs])) };
  assert.ok(open(old).length >= 2);
  assert.equal(open(stepVentures(old, at + 7 * HOUR_MS, () => 0.5)).length, 1);
});

test("a drill is an order of rounds of battle experience, for one or for the whole sect", () => {
  let s: GameState = { ...fresh(), stones: 1e6 };
  const three = s.companions.filter((c) => !c.staysInDomain).slice(0, 3).map((c) => c.id);
  s = {
    ...s,
    buildings: { ...s.buildings, martial_arena: 1 },
    pills: { ...s.pills, qiPill: 50 },
    companions: s.companions.map((c) => (three.includes(c.id) ? { ...c, recruited: true, level: c.id === three[0] ? 5 : 1, combatXp: 0 } : { ...c, recruited: false })),
  };
  const def = TRAINING_DRILLS[0];
  const t0 = 1_800_000_000_000;
  const unit = stationDurationMs(def.durationSec, 1);
  // Ten rounds for one companion: paid up front, delivered round by round.
  let a = startTraining(s, def.id, three[1], 10, t0);
  assert.equal(a.pills.qiPill, 40);
  assert.equal(startTraining(a, def.id, three[2], 1, t0), a, "one order at a time");
  a = completeFinishedJobs(a, t0 + unit * 4 + 5);
  const c1 = a.companions.find((c) => c.id === three[1])!;
  assert.equal(c1.combatXp, drillXp(def, 1) * 4);
  assert.ok(c1.level > 1, "experience becomes levels");
  // Stopping gives back the six rounds not run.
  const job = a.jobs!.find((j) => j.station === "training")!;
  const stopped = stopTraining(a, job.id, t0 + unit * 4 + 10);
  assert.equal(stopped.pills.qiPill, 46);
  assert.ok(!stopped.jobs!.some((j) => j.station === "training"));
  // The whole sect: every round goes to whoever is lowest, so nobody is left behind.
  let b = startTraining(s, def.id, TRAINING_RULES.wholeSect, 12, t0);
  b = completeFinishedJobs(b, t0 + unit * 12 + 5);
  const lv = (id: string) => b.companions.find((c) => c.id === id)!;
  assert.equal(lv(three[0]).level, 5, "the strongest waits");
  assert.ok(lv(three[1]).level > 1 && lv(three[2]).level > 1);
  assert.ok(Math.abs(lv(three[1]).level - lv(three[2]).level) <= 1);
  // A level given flat in older saves keeps its worth: experience starts from the level's floor.
  assert.equal(xpOf({ level: 5, combatXp: 0 }), XP_TABLE[5]);
  // Nobody trains past the top.
  const top = { ...s, companions: s.companions.map((c) => (three.includes(c.id) ? { ...c, level: 99 } : c)) };
  assert.equal(startTraining(top, def.id, TRAINING_RULES.wholeSect, 5, t0), top);
});

test("venture trouble arrives offline, blocks the next tier, and remembers your answer", () => {
  const { s: s0, id } = patron();
  const t0 = 1_800_000_000_000;
  let s = fundVenture(s0, id, t0);
  const due = s.ventures?.[id]?.trouble?.dueAt ?? 0;
  assert.ok(due - t0 >= PATRONAGE_RULES.troubleHours[0] * HOUR_MS && due - t0 <= PATRONAGE_RULES.troubleHours[1] * HOUR_MS, "comes hours later");
  assert.ok(!troubleOpen(stepVentures(s, due - 1000), id), "not yet");
  assert.equal(troubleToAnnounce(stepVentures(s, due - 1000)), null);
  // Away for a day: it has come, waits for its card, and still blocks.
  s = stepVentures(s, t0 + 24 * HOUR_MS, () => 0.5);
  assert.ok(troubleOpen(s, id));
  assert.equal(troubleToAnnounce(s), id);
  assert.ok(troubleBlocks(s, id));
  s = markTroubleSeen(s, id);
  assert.equal(troubleToAnnounce(s), null, "the card shows once");
  // Answers: their requirements, costs and what they leave.
  const poor = { ...s, fame: { ...s.fame, dread: 0, renown: 0 } };
  const opts = VENTURE_STORIES[id].trouble.options.map((o) => o.kind);
  for (const k of opts.filter((k) => k === "dread" || k === "renown")) assert.equal(answerTrouble(poor, id, k, 99), poor, `${k} needs a name`);
  if (opts.includes("duel")) assert.equal(answerTrouble(s, id, "duel", 1), s, "duel needs combat level");
  const notOffered = (["pay", "dread", "renown", "duel", "trust"] as const).find((k) => !opts.includes(k))!;
  assert.equal(answerTrouble({ ...s, fame: { ...s.fame, dread: 100, renown: 100 } }, id, notOffered, 99).ventures?.[id]?.trouble?.choice, undefined, "an answer the story does not offer");
  const kind = opts.includes("pay") ? "pay" : opts[0];
  const rich = { ...s, fame: { ...s.fame, dread: 100, renown: 100 } };
  const answered = answerTrouble(rich, id, kind, 99, t0 + 25 * HOUR_MS);
  assert.equal(answered.ventures?.[id]?.trouble?.choice, kind);
  assert.ok(!troubleBlocks(answered, id));
  if (kind === "pay") assert.equal(rich.stones - answered.stones, PATRONAGE_RULES.troublePay);
  assert.equal(answerTrouble(answered, id, kind, 99), answered, "answered once");
  // Remembered: the second tier's scene opens with its echo; saves keep it.
  const opt = VENTURE_STORIES[id].trouble.options.find((o) => o.kind === kind)!;
  assert.ok(tierScene(answered, id, 1).startsWith(opt.echo));
  assert.equal(normalizeState(JSON.parse(JSON.stringify(answered))).ventures?.[id]?.trouble?.choice, kind);
  // An old save with tiers funded before troubles existed never gets one, and starts its deliveries now.
  const old = { ...s0, patronage: { [id]: 2 }, ventures: undefined };
  const stepped = stepVentures(normalizeState(JSON.parse(JSON.stringify(old))), t0);
  assert.ok(!stepped.ventures?.[id]?.trouble, "no trouble for old tiers");
  assert.equal(stepped.ventures?.[id]?.lastReturnAt, t0);
  assert.notEqual(fundVenture(stepped, id, t0), stepped, "old save can fund its third tier");
});

test("ventures send goods back over time, offline too, and stay well below their cost", () => {
  const { s: s0, id } = patron();
  const t0 = 1_800_000_000_000;
  let s = fundVenture(s0, id, t0);
  const every = PATRONAGE_RULES.returnEveryHours * HOUR_MS;
  const parcel = (st: GameState) => (st.inbox ?? []).find((m) => m.kind === "parcel" && m.companionId === id && !m.claimed);
  assert.ok(!parcel(stepVentures(s, t0 + every - 1000)), "nothing before the first delivery");
  s = stepVentures(s, t0 + every + 1000, () => 0);
  assert.equal(parcel(s)?.count, 1, "one delivery after one interval");
  // A week away: the storeroom fills, then waits (no flood).
  s = stepVentures(s, t0 + 7 * 24 * HOUR_MS, () => 0);
  assert.equal(parcel(s)?.count, PATRONAGE_RULES.maxWaiting);
  assert.equal((s.inbox ?? []).filter((m) => m.kind === "parcel").length, 1, "one parcel per venture");
  // Collecting puts the goods in the bag, once.
  const p = parcel(s)!;
  const got = collectParcel(s, p.id);
  for (const g of p.goods ?? []) {
    if (g.kind === "pill") assert.equal((got.pills as Record<string, number>)[g.id!], ((s.pills as Record<string, number>)[g.id!] ?? 0) + g.n);
    if (g.kind === "stones") assert.equal(got.stones, s.stones + g.n);
  }
  assert.equal(collectParcel(got, p.id), got, "collected once");
  assert.ok(!parcel(got));
  // Collect all: every waiting parcel at once, the totals summed beforehand.
  const second = { ...p, id: "parcel_2", companionId: "other", goods: [{ kind: "stones" as const, n: 500 }] };
  const two = { ...s, inbox: [second, ...(s.inbox ?? [])] };
  const sum = waitingParcels(two);
  assert.equal(sum.parcels.length, 2);
  assert.equal(sum.deliveries, (p.count ?? 1) * 2);
  assert.equal(unreadMessages({ companionWord: null, inbox: two.inbox ?? [] }), 0, "parcels have their own chip, not the Messages badge");
  const all = collectAllParcels(two);
  assert.equal(waitingParcels(all).parcels.length, 0, "all collected");
  assert.ok(all.stones >= s.stones + 500);
  // Uncollected parcels survive pruning and clearing.
  assert.ok(parcel(clearReadInbox(markInboxRead(s))));
  // Every venture's returns at full funding, a month of daily collecting, stay far below what it cost.
  const invested = PATRONAGE_RULES.costs.reduce((a, b) => a + b, 0);
  for (const v of VENTURES) {
    const perDelivery = deliveryPreview(v, 3, true).reduce((sum, g) => {
      const chance = g.chance ?? 1;
      if (g.kind === "stones") return sum + g.n * chance;
      if (g.kind === "insight") return sum + g.n * chance * 2_000;
      if (g.kind === "gear") return sum + chance * 5_000;
      if (g.kind === "seed") return sum + g.n * chance * 50;
      return sum + g.n * chance * itemSellPrice(g.kind as OfferKind, g.id!) * 5;
    }, 0);
    const month = perDelivery * (24 / PATRONAGE_RULES.returnEveryHours) * 30;
    assert.ok(month < invested * 0.25, `${v.companionId}: a month of returns (${Math.round(month)}) is too close to its cost`);
  }
});

test("a venture's delivery with gear or a note comes as one card at a time; plain parcels stay in Messages", () => {
  const { s: s0, id } = patron();
  const t0 = 1_800_000_000_000;
  const every = PATRONAGE_RULES.returnEveryHours * HOUR_MS;
  const funded = fundVenture(s0, id, t0);
  // The first delivery carries her note: it becomes the waiting card.
  let s = stepVentures(funded, t0 + every + 1000, () => 0.99);
  const p = (s.inbox ?? []).find((m) => m.kind === "parcel" && m.companionId === id)!;
  assert.ok(p.text, "the first delivery brings a note");
  assert.deepEqual(s.pendingMoment, { kind: "parcel", itemId: p.id });
  // Closing the card collects it, once.
  const shut = resolveMoment(s);
  assert.equal(shut.pendingMoment, undefined);
  assert.ok((shut.inbox ?? []).find((m) => m.id === p.id)?.claimed);
  // A plain delivery (no gear, no note) never pops up.
  const plain = stepVentures(shut, t0 + 2 * every + 1000, () => 0.99);
  assert.equal(plain.pendingMoment, undefined, "plain goods wait in Messages");
  // Never over another moment: it waits its turn, then comes.
  const busy = stepVentures({ ...funded, pendingMoment: { kind: "hall", buildingId: "x" } }, t0 + every + 1000, () => 0.99);
  assert.equal(busy.pendingMoment?.kind, "hall");
  const freed = stepVentures({ ...busy, pendingMoment: undefined }, t0 + every + 2000, () => 0.99);
  assert.equal(freed.pendingMoment?.kind, "parcel");
  // Collected from Messages first: its card goes too.
  const p2 = (freed.inbox ?? []).find((m) => m.kind === "parcel" && !m.claimed)!;
  assert.equal(collectParcel(freed, p2.id).pendingMoment, undefined);
});

test("a venture's trouble settled with steel is a real duel: won, it answers and drops gear; lost, it waits", () => {
  const { s: s0, id } = patron();
  const story = VENTURE_STORIES[id];
  const duelId = VENTURE_STORIES[id]?.trouble.options.some((o) => o.kind === "duel")
    ? id
    : Object.keys(VENTURE_STORIES).find((k) => VENTURE_STORIES[k].trouble.options.some((o) => o.kind === "duel"));
  assert.ok(story && duelId, "some venture offers the duel");
  const cid = duelId!;
  const t0 = 1_800_000_000_000;
  let s: GameState = { ...s0, companions: s0.companions.map((c) => (c.id === cid ? { ...c, recruited: true, affection: 60 } : c)) };
  s = stepVentures(fundVenture(s, cid, t0), t0 + 24 * HOUR_MS, () => 0.99);
  assert.ok(troubleOpen(s, cid));
  // No flat gate any more, and no answer without the fight.
  assert.equal(answerTrouble(s, cid, "duel", 99), s, "the duel answer comes only from winning it");
  assert.ok(canDuelTrouble(s, cid));
  const fight = ventureDuelCombat(s, cid, 500, [], 1, t0)!;
  assert.equal(fight.targetId, `venture_${cid}`);
  assert.equal(fight.mode, "grove");
  assert.equal(fight.foeLevel, combatLevel(s) + PATRONAGE_RULES.duelLevelAbove, "about your own level");
  const def = findDuelTarget(fight.targetId, fight.foeLevel)!;
  assert.ok(def && def.enemyName.includes(VENTURE_STORIES[cid].trouble.rival));
  assert.ok(findDuelTarget(fight.targetId, 60)!.enemyMaxHp > def.enemyMaxHp, "the champion scales with your level");
  const inFight: GameState = { ...s, activeCombat: fight };
  assert.ok(!canDuelTrouble(inFight, cid), "one fight at a time");
  // Never a grove's or a guardian's spoils.
  assert.equal(rollGroveSpoils(inFight, { ...fight, outcome: "victory" }), null);
  // Lost: nothing changes but the fight; the trouble still waits.
  const lost = { ...inFight, activeCombat: { ...fight, outcome: "defeat" as const } };
  assert.equal(winVentureDuel(lost), lost);
  assert.ok(troubleOpen({ ...lost, activeCombat: null }, cid));
  // Won: answered with steel, its buff, and one piece of elite-table gear (the one the card showed).
  const won: GameState = { ...inFight, activeCombat: { ...fight, outcome: "victory" } };
  const shown = ventureDuelSpoils(won, fight)!;
  const after = winVentureDuel(won);
  assert.equal(after.activeCombat, null);
  assert.equal(after.ventures?.[cid]?.trouble?.choice, "duel");
  assert.equal(after.inventoryGear.length, won.inventoryGear.length + 1);
  assert.equal(after.inventoryGear[0].recipeId, shown.recipe.id);
  assert.equal(after.inventoryGear[0].rarity, shown.rarity);
  assert.ok(patronageEffects(after).some((e) => (e.huntAttack ?? 0) > 0), "the duel's buff");
  assert.equal(after.counters?.groves ?? 0, won.counters?.groves ?? 0, "not counted as a grove");
});

test("tale keepsakes: chapter IV and a sworn court leave a named piece to wear, once, sized by the chapter's gate", () => {
  const base = fresh();
  // Every companion has a keepsake of their own, on a slot a companion can wear, at every tier.
  for (const c of base.companions) {
    const obj = keepsakeObject(c.id, "tale");
    assert.ok(obj.object !== "Keepsake Pendant", `${c.id}: no keepsake object`);
    assert.ok(COMPANION_SLOTS.includes(obj.slot), `${c.id}: ${obj.slot} can't be worn by a companion`);
    for (let t = 1; t <= 14; t++) assert.ok(keepsakeRecipe(obj, t), `${c.id}: no recipe at tier ${t}`);
  }
  for (const q of MAIDEN_QUESTLINES) assert.ok(keepsakeObject(q.companionId, "court").object !== "Court Seal", `${q.companionId}: no court keepsake`);
  const ly = base.companions.find((c) => c.id === "linyue")!;
  const g = makeKeepsake(base, ly, "tale")!;
  assert.equal(g.name, "Lin Yue’s Jade Hairpin");
  assert.equal(g.rarity, "Heaven");
  assert.ok(g.locked && g.masterLore, "kept, with its line of story");
  assert.equal(g.tier, tierForLevel(keepsakeLevel(base, ly, "tale")), "tier from the chapter's gate level");
  let s = grantKeepsake(base, "linyue", "tale", g);
  assert.equal(s.inventoryGear.length, base.inventoryGear.length + 1);
  assert.equal(grantKeepsake(s, "linyue", "tale", makeKeepsake(s, ly, "tale")!), s, "once only");
  const yx = base.companions.find((c) => c.id === "yunxi")!;
  assert.equal(makeKeepsake(base, yx, "court")!.rarity, "Immortal");
  // Saves from before: tales past chapter IV and sworn courts get theirs once on load; the rest nothing.
  const old: GameState = { ...base, companionQuests: { linyue: 4, waner: 3 }, maidenQuests: { yunxi: 3, chilian: 2 } };
  const got = grantMissedKeepsakes(old);
  assert.deepEqual([...(got.taleKeepsakes ?? [])].sort(), ["court:yunxi", "tale:linyue"]);
  assert.equal(got.inventoryGear.length, old.inventoryGear.length + 2);
  assert.equal(grantMissedKeepsakes(got), got, "only once");
  assert.equal(normalizeState(JSON.parse(JSON.stringify(got))).taleKeepsakes?.length, 2, "saves keep the record");
});

// ----------------------------------------------------------------------------- who's in a scene
test("every venture painting has a hand-set crop focus", () => {
  const dir = "src/art/gemini/ventures";
  const ids = existsSync(dir) ? readdirSync(dir).filter((f) => /\.(webp|png)$/.test(f)).map((f) => f.replace(/\.\w+$/, "")) : [];
  const missing = ids.filter((id) => VENTURE_ART_FOCUS[id] == null);
  assert.deepEqual(missing, [], `add a focus in src/data/patronage/ventureArtFocus.ts for: ${missing.join(", ")}`);
});

async function costarTests() {
  await loadCompanionTalks();
  test("every turning-point talk CG slot names a real talk", () => {
    const ids = new Set(Object.values(COMPANION_TALKS).flat().map((t) => t.id));
    const slots = buildCatalogue().talks;
    assert.ok(slots.length >= 120);
    for (const id of slots) assert.ok(ids.has(id), `${id} is a talk`);
  });
  test("the last life talks wait for the ending they answer", () => {
    // A talk that answers the ending (its replies keyed to the ending flags) never opens before one exists.
    const life10 = Object.values(COMPANION_TALKS).flat().filter((t) => JSON.stringify(t).includes('"ending_'));
    assert.ok(life10.length >= 15);
    for (const t of life10) assert.ok((t.unlock.minChapter ?? 0) > 12, `${t.id} waits for the ending`);
  });
  test("talks never bring in a companion who hasn't joined, and never stall because of one", () => {
    const base = fresh();
    for (const self of base.companions.filter((c) => !c.staysInDomain).slice(0, 12)) {
      // Only this companion has joined; everything else about the story is unlocked.
      let s: GameState = {
        ...base,
        storyChapterIndex: 12, // after the ending
        companions: base.companions.map((c) =>
          c.id === self.id ? { ...c, recruited: true, affection: 100, trust: 100, completedMilestones: ["1", "2", "3", "4", "5"] } : { ...c, recruited: false }
        ),
        companionQuests: { [self.id]: 9 },
        storyFlags: (getCompanionPack(self.id)?.bondQuest.steps ?? []).flatMap((st) => (st.setFlag ? [st.setFlag] : [])),
      };
      const done = new Set<string>();
      for (let i = 0; i < 200; i++) {
        const comp = s.companions.find((c) => c.id === self.id)!;
        const t = nextAuthoredTalk(comp, s, done);
        if (!t) break;
        const named = namedCompanions(`talk:${t.id}`, t.stages.map((st) => st.narrative).join("\n"), s.companions, [self.id]);
        const unjoined = named.filter((id) => !s.companions.find((c) => c.id === id)!.staysInDomain);
        assert.equal(unjoined.length, 0, `${self.id}: talk ${t.id} brings in ${unjoined.join(", ")} before they joined`);
        done.add(t.id);
      }
      // With everyone recruited, the waiting talks become available.
      s = { ...s, companions: s.companions.map((c) => ({ ...c, recruited: true })) };
      const comp = s.companions.find((c) => c.id === self.id)!;
      // (By the last chapter a talk whose co-star never came has been let go for good: guidedDialogue talkPassed.)
      const waiting = (COMPANION_TALKS[self.id] ?? []).filter(
        (t) => !done.has(t.id) && !t.unlock.pastLife && !t.unlock.pastFlag && !t.unlock.flag && !t.unlock.alignment && !t.unlock.notFlag && !talkPassed(t, comp, s, done)
      );
      if (waiting.length) assert.ok(nextAuthoredTalk(comp, s, done), `${self.id}: waiting talks never open once everyone joins`);
    }
  });
  test("a locked option that remembers a road not taken is hidden; one that can still open stays", () => {
    // Lin Yue's thread: a talk option sets a flag; a later option calls back to it.
    let setter: { cid: string; talk: string; flag: string } | null = null;
    for (const [cid, talks] of Object.entries(COMPANION_TALKS))
      for (const t of talks) for (const st of t.stages) for (const o of st.options) if (!setter && o.setFlag && !t.unlock.pastLife) setter = { cid, talk: t.id, flag: o.setFlag };
    assert.ok(setter, "no talk sets a flag");
    const s0 = fresh();
    assert.equal(flagClosed(setter!.flag, s0), false, "a flag whose talk hasn't played is still open");
    const done: GameState = { ...s0, companionStoryProgress: { [setter!.cid]: { lastCompletedEpisodeDay: 1, completedEpisodes: [setter!.talk] } } };
    assert.equal(flagClosed(setter!.flag, done), true, "a flag whose talk ended without it is closed");
    const chosen: GameState = { ...done, storyFlags: [setter!.flag] };
    assert.equal(flagClosed(setter!.flag, chosen), false, "a flag that was set is not closed");
    const opts = [{ label: "plain" }, { label: "callback", req: { flag: setter!.flag } }, { label: "stat", req: { affection: 99 } }];
    assert.deepEqual(openOptions(opts, "x", 0, done).map((o) => o.label), ["plain", "stat"]);
    assert.deepEqual(openOptions(opts, "x", 0, chosen).map((o) => o.label), ["plain", "callback", "stat"]);
    // A main-story choice is closed once its beat is behind you.
    const late: GameState = { ...s0, storyChapterIndex: 3, storyBeatIndex: 0 };
    assert.equal(flagClosed("lin_feng_harvested", late), true);
    assert.equal(flagClosed("lin_feng_harvested", s0), false);
    // A choice still ahead says where it is made (Lin Yue's first talk can come before her gate beat is claimed).
    const lin = s0.companions.find((c) => c.id === "linyue")!;
    assert.match(checkOptionRequirements({ flag: "lin_yue_anchor_held" }, lin, s0).reason ?? "", /^Opens with a choice in “The Thread That Stayed Black”$/);
    // A domain court's answer: closed once that petition is judged the other way.
    const pet = DOMAIN_COURTS.flatMap((c) => c.petitions).find((p) => p.options.some((o) => o.setFlag))!;
    const petFlag = pet.options.find((o) => o.setFlag)!.setFlag!;
    assert.equal(flagClosed(petFlag, s0), false, "a petition not yet judged keeps its answer open");
    assert.equal(flagClosed(petFlag, { ...s0, storyFlags: [`petition_${pet.id}`] }), true, "a petition judged the other way closes it");
  });
  test("the Sovereign's name follows character creation everywhere", () => {
    assert.deepEqual(nameParts("Li Wei"), { full: "Li Wei", surname: "Li", given: "Wei" });
    assert.deepEqual(nameParts("Kai"), { full: "Kai", surname: "Kai", given: "Kai" });
    assert.equal(personalize("“{name}.” Sect Master {surname}. {fullName}.", nameParts("Li Wei")), "“Wei.” Sect Master Li. Li Wei.");
    assert.equal(personalize("Big Brother Mo! Xuanye!", nameParts("Li Wei")), "Big Brother Li! Wei!", "old saved text is filled in too");
    for (const root of [COMPANION_TALKS, REACH_OUTS]) installNameVariables(root);
    setPlayerName("Li Wei");
    try {
      // Nothing left unresolved, and the old name nowhere, in any registry.
      const left: string[] = [];
      const scan = (node: unknown, path: string, depth = 0) => {
        if (depth > 12 || left.length > 5) return;
        if (typeof node === "string") {
          if (/\{(name|fullName|surname)\}|\bXuanye\b/.test(node)) left.push(`${path}: ${node.slice(0, 60)}`);
        } else if (node && typeof node === "object") for (const [k, v] of Object.entries(node)) scan(v, `${path}.${k}`, depth + 1);
      };
      [...NAME_VARIABLE_ROOTS, COMPANION_TALKS, REACH_OUTS].forEach((r, i) => scan(r, `root${i}`));
      assert.deepEqual(left, [], "unresolved name variables");
      // A talk that used to say "Xuanye" now says the chosen name.
      const spoken = JSON.stringify(COMPANION_TALKS.linyue);
      assert.ok(spoken.includes("Wei") && !spoken.includes("{name}"), "Lin Yue's talks use the chosen name");
      // A save loads with its own name, and the companions' copied texts follow it.
      const loaded = normalizeState(JSON.parse(JSON.stringify({ ...defaultState(), protagonist: { ...defaultState().protagonist, name: "Zhao Ren" } })));
      const backstories = JSON.stringify(loaded.companions.map((c) => [c.bio, c.backstory, c.recruitSteps]));
      assert.ok(!/\bXuanye\b|\{name\}/.test(backstories), "companion texts copied into the save use the save's name");
    } finally {
      setPlayerName(DEFAULT_PLAYER_NAME);
    }
  });
  test("every companion note can be checked for who it names", () => {
    for (const [id, notes] of Object.entries(REACH_OUTS)) for (const n of notes) namedCompanions(`note:${n.text.slice(0, 60)}`, n.text, fresh().companions, [id]);
  });
}

test("each chapter recalls every outcome of the last chapter's decisive choice", () => {
  MAIN_STORY_CHAPTERS.forEach((ch, ci) => {
    if (ci === MAIN_STORY_CHAPTERS.length - 1) return;
    const last = [...ch.beats].reverse().find((b) => b.choices?.length)!;
    for (const c of last.choices!) assert.ok(CHAPTER_RECALLS[ci + 2]?.[c.setFlag!], `chapter ${ci + 2} has no recall for ${c.setFlag}`);
  });
});

test("a rumour about a Son of Destiny stops once his chapter is decided", () => {
  const rumour = DISPATCH_TEMPLATES.find((d) => d.id === "pop_rumor_peach_blossom")!;
  const s0 = { ...defaultState(), realmIndex: 4, storyChapterIndex: 2 };
  assert.ok(rumour.condition(s0), "the rumour plays during chapter 3");
  assert.ok(!rumour.condition({ ...s0, storyFlags: ["chu_tianming_released"] }), "not after the climax");
  assert.ok(!rumour.condition({ ...s0, storyChapterIndex: 3 }), "not in a later chapter");
});

test("older saves get a flag for every milestone already reached", () => {
  const s0 = defaultState();
  const saved = { ...s0, companions: s0.companions.map((c) => (c.id === "linyue" ? { ...c, completedMilestones: ["a", "b", "c", "d"] } : c)) };
  const loaded = normalizeState(JSON.parse(JSON.stringify(saved)));
  for (const n of [1, 2, 3, 4]) assert.ok(loaded.storyFlags.includes(`ms_linyue_${n}`), `ms_linyue_${n} missing`);
  assert.ok(!loaded.storyFlags.includes("ms_linyue_5"));
});

test("portrait lists keep their shape: lingerie at pose 4, extra lingerie only in COMPANION_LINGERIE", () => {
  const women = new Map(defaultState().companions.map((c) => [c.id, c.gender]));
  for (const [id, set] of Object.entries(COMPANION_ART_SETS)) {
    for (const url of set!) assert.ok(existsSync(`.${url}`), `${id}: missing ${url}`);
    if (women.get(id) !== "female") continue;
    assert.ok(set!.length === 5 || set!.length === 6, `${id}: a woman's ladder has 5 poses (6 for a sovereign), not ${set!.length}`);
    assert.match(set![LINGERIE_POSE_INDEX], /lingerie/, `${id}: pose 4 must be her lingerie portrait`);
    set!.forEach((url, i) => i !== LINGERIE_POSE_INDEX && assert.doesNotMatch(url, /lingerie/, `${id}: lingerie at pose ${i} would show in ordinary talks; use COMPANION_LINGERIE`));
  }
  for (const [id, list] of Object.entries(COMPANION_LINGERIE)) {
    assert.equal(women.get(id), "female", `${id}: lingerie is for women only`);
    assert.ok(list!.length <= 3, `${id}: at most 3 extra lingerie portraits`);
    for (const url of list!) assert.ok(existsSync(`.${url}`), `${id}: missing ${url}`);
    // An extra must be a new picture, not a copy of pose 4 (or of another extra) under another name.
    const bytes = [COMPANION_ART_SETS[id]?.[LINGERIE_POSE_INDEX], ...list!].filter(Boolean).map((u) => readFileSync(`.${u}`).toString("base64"));
    assert.equal(new Set(bytes).size, bytes.length, `${id}: an extra lingerie portrait is a copy of one she already has`);
  }
});

test("lingerie shows only in a chosen intimacy after her first night, and rotates", () => {
  const base = defaultState().companions.filter((c) => c.gender === "female" && (COMPANION_ART_SETS[c.id]?.length ?? 0) >= 5);
  for (const c0 of base) {
    const silk = new Set(lingeriePortraits(c0));
    for (const ms of [0, 3, 4, 5]) {
      const c = { ...c0, affection: 100, trust: 100, recruited: true, completedMilestones: Array.from({ length: ms }, (_, i) => `m${i + 1}`) };
      const msgs = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `${i}`, role: "companion" as const, text: "…", timestamp: i }));
      for (let n = 0; n < 8; n++) {
        const everyday = resolveConversationMoodIllustration(c, { messages: msgs(n) }).portraitUrl;
        assert.ok(!silk.has(everyday), `${c.id}: lingerie in an ordinary talk (milestones ${ms})`);
        const sultry = resolveConversationMoodIllustration(c, { messages: msgs(n), explicitTone: "sultry", isFadeToBlack: true }).portraitUrl;
        if (ms < 4) assert.ok(!silk.has(sultry), `${c.id}: lingerie before the first night (milestones ${ms})`);
        else assert.ok(silk.has(sultry), `${c.id}: no lingerie in a fade after the first night`);
      }
    }
  }
});

test("the gallery fills up: a plate shows only once its picture has been seen", () => {
  assert.equal(artKey("http://localhost:3000/src/assets/images/a%20b.webp?v=2"), "/src/assets/images/a b.webp");
  setGalleryUniverse(galleryUniverse());
  markArtSeen("http://localhost:3000/src/assets/images/not_a_gallery_icon.svg");
  assert.ok(!hasSeenArt("/src/assets/images/not_a_gallery_icon.svg"), "only gallery pictures are recorded");
  const base = { ...defaultState(), seenArt: [] as string[] };
  const art = (s: GameState) => buildLoreArchiveEntries(s).filter((e) => e.category === "art_gallery");
  assert.equal(art(base).filter((e) => e.unlocked).length, 0, "a fresh gallery is empty");
  assert.ok(art(base).reduce((n, e) => n + (e.galleryTotal ?? 0), 0) > 100, "but it counts what it can hold");
  const ly = COMPANION_ART_SETS.linyue!;
  const seenUnmet = { ...base, seenArt: [`http://localhost:3000${ly[0]}`] };
  assert.ok(!art(seenUnmet).find((e) => e.id === "art_comp_linyue")!.unlocked, "someone you haven't met stays out of the gallery");
  const met = { ...base, recruitProgress: { ...base.recruitProgress, linyue: 1 } };
  const seen = { ...met, seenArt: [`http://localhost:3000${ly[0]}`] };
  const folio = art(seen).find((e) => e.id === "art_comp_linyue")!;
  assert.ok(folio.unlocked && folio.galleryImages?.length === 1, "one seen portrait unlocks her folio with that plate only");
  assert.equal(folio.galleryTotal, ly.length - 1, "her lingerie is not counted before her first night");
  const sneak = { ...met, seenArt: [ly[LINGERIE_POSE_INDEX]] };
  assert.ok(!art(sneak).find((e) => e.id === "art_comp_linyue")!.unlocked, "a lingerie plate stays out before her first night even if seen");
});

test("the books' and the Walk's paintings wait to be tapped, then fill the Walk's gallery sets", () => {
  setGalleryUniverse(galleryUniverse());
  const story = artFor("walkstories", (WALK_TIDBITS.linyue ?? [])[0]?.id ?? "");
  const road = artFor("roads", `${WALK_ROUTES[0].zoneId}_1`);
  for (const url of [story, road]) {
    if (!url) continue;
    assert.ok(isNewArt(url), `${url} is not marked new before it is tapped`);
    markArtSeen(url);
    assert.ok(!isNewArt(url) && hasSeenArt(url), "seen whole, it is kept");
  }
  const met = { ...defaultState(), recruitProgress: { ...defaultState().recruitProgress, linyue: 1 } };
  const art = buildLoreArchiveEntries({ ...met, seenArt: [story, road].filter(Boolean) as string[] });
  if (story) assert.ok(art.find((e) => e.id === "art_walk_linyue")?.unlocked, "her road set opens with a seen story");
  if (road) assert.ok(art.find((e) => e.id === `art_road_${WALK_ROUTES[0].zoneId}`)?.unlocked, "the road's set opens with a seen waypoint");
});

test("a shared night waits for the first night with both women (order of firsts)", () => {
  const all = defaultState().companions.map((c) => ({ ...c, recruited: true, affection: 100, strained: undefined }));
  const none = eligibleJointScenes(all.map((c) => ({ ...c, completedMilestones: ["a", "b", "c"] })), 12, [], {}, Date.now());
  assert.equal(none.length, 0, `joint scenes offered before milestone 4: ${none.map((j) => j.id).join(", ")}`);
  const some = eligibleJointScenes(all.map((c) => ({ ...c, completedMilestones: ["a", "b", "c", "d"] })), 12, [], {}, Date.now());
  assert.ok(some.length > 0, "no joint scene opens after milestone 4");
});

test("her Story page and the Pulse agree on which shared nights are ready", () => {
  const all = defaultState().companions.map((c) => ({ ...c, recruited: true, affection: 100, strained: undefined, completedMilestones: ["a", "b", "c", "d"] }));
  const now = Date.now();
  const offered = new Set(eligibleJointScenes(all, 12, [], {}, now).map((j) => j.id));
  for (const js of JOINT_SCENES) {
    const r = jointSceneNeeds(js, all, 12, [], {}, now);
    assert.equal(r.ready, offered.has(js.id), `${js.id}: page says ${r.ready ? "ready" : "not ready"} (${r.needs.filter((n) => !n.met).map((n) => n.label).join(", ")})`);
  }
  const first = [...offered][0];
  const js = JOINT_SCENES.find((j) => j.id === first)!;
  const behind = all.map((c) => (c.id === js.guestId ? { ...c, completedMilestones: ["a", "b", "c"] } : c));
  const gaps = jointSceneNeeds(js, behind, 12, [], {}, now).needs.filter((n) => !n.met).map((n) => n.label);
  assert.ok(gaps.some((g) => g.startsWith("First night with")), `the missing first night is named: ${gaps.join(", ")}`);
  const rested = jointSceneNeeds(js, all, 12, [`joint_${js.id}`], { [`joint_${js.id}`]: { count: 1, last: now - 86_400_000 } }, now);
  assert.ok(!rested.ready && rested.againAt && rested.againAt > now, "an answered invitation rests before it can come again");
});

test("rival gathering guests never say the same line or thought with the names swapped", () => {
  const base = defaultState().companions;
  const ly = { ...base.find((c) => c.id === "linyue")!, dislikes: ["waner"] };
  const wa = { ...base.find((c) => c.id === "waner")!, dislikes: ["linyue"] };
  const strip = (x: string) => x.replace(/Lin Yue|Ye Wan'er/g, "X");
  let history: string[] = [];
  let reply: string | undefined;
  const thoughts = new Set<string>();
  const replies = new Set<string>();
  for (let t = 0; t < 5; t++) {
    const r = buildLocalGatheringTurn([ly, wa], "hotspring", reply, "neutral", null, history, t);
    const [a, b] = r.turn.beats;
    assert.notEqual(strip(a.text), strip(b.text), `turn ${t}: both guests said "${a.text.slice(0, 50)}"`);
    for (const beat of r.turn.beats) {
      if (!beat.innerThought) continue;
      assert.ok(!thoughts.has(strip(beat.innerThought)), `thought repeated: ${beat.innerThought}`);
      thoughts.add(strip(beat.innerThought));
    }
    reply = r.followUpChoices[0].prompt;
    assert.ok(!replies.has(reply), `reply offered again: ${reply}`);
    replies.add(reply);
    history = [...history, ...(r.turn.playerLine ? [r.turn.playerLine] : []), ...r.turn.beats.flatMap((x) => [x.text, x.innerThought ?? ""])];
  }
});

test("sect bounties: three on the board, claiming pays, takes the items and refills", () => {
  let s = refillBounties(defaultState());
  assert.equal(getBounties(s).slots.length, 3, "a fresh board offers three");
  for (const sl of getBounties(s).slots) assert.ok(bountyDef(sl.id)!.minRealm <= s.realmIndex, "only jobs for your realm");
  // Force a known gather bounty into slot 0 and stock the stores.
  const onBoard = new Set(getBounties(s).slots.map((x) => x.id));
  const gather = BOUNTY_POOL.find((b) => b.kind === "gather" && b.minRealm === 0 && !onBoard.has(b.id))!;
  s = { ...s, bounties: { ...getBounties(s), slots: [{ id: gather.id, baseline: 0, since: 0 }, ...getBounties(s).slots.slice(1)] } };
  const need = bountyAmount(gather);
  s = { ...s, resources: { ...s.resources, [gather.target]: need + 2 } };
  const before = s.stones;
  const after = claimBounty(s, 0)!;
  assert.ok(after, "a stocked bounty can be handed in");
  assert.equal((after.resources as Record<string, number>)[gather.target], 2, "the items are taken");
  assert.ok(after.stones > before, "stones are paid");
  assert.equal(getBounties(after).slots.length, 3, "a new offer takes its place");
  assert.ok(!getBounties(after).slots.some((x) => x.id === gather.id), "not the same job straight back");
  const swapped = swapBounty(after, 1)!;
  assert.ok(swapped && !swapBounty(swapped, 1), "one free swap per day");
});

test("sect bounties: a forged hand-in gives the plainest unworn, unkept spare first", () => {
  const job = BOUNTY_POOL.find((b) => b.id === "b_craft_bamboo_sword")!;
  const recipe = FORGE_RECIPES.find((r) => r.id === job.target)!;
  const mk = (rarity: GearRarity, temperLevel = 0, extra: Partial<GearInstance> = {}) => ({ ...createGearInstance(recipe, rarity), temperLevel, ...extra });
  const heaven = mk("Heaven");
  const spirit = mk("Spirit");
  const temperedCommon = mk("Common", 6);
  const plainCommon = mk("Common");
  const keptCommon = mk("Common", 0, { locked: true });
  const wornCommon = mk("Common");
  let s = refillBounties(defaultState());
  s = {
    ...s,
    inventoryGear: [heaven, spirit, temperedCommon, keptCommon, wornCommon, plainCommon],
    protagonistGear: { weapon: wornCommon.uid },
    companionGear: {},
    bounties: { ...getBounties(s), slots: [{ id: job.id, baseline: 0, since: 0 }, ...getBounties(s).slots.slice(1)] },
  };
  assert.deepEqual(
    bountySpareGear(s, recipe.id).map((g) => g.uid),
    [plainCommon.uid, temperedCommon.uid, spirit.uid, heaven.uid],
    "plainest first; kept and worn pieces never offered"
  );
  const after = claimBounty(s, 0)!;
  const gone = s.inventoryGear.filter((g) => !after.inventoryGear.some((x) => x.uid === g.uid)).map((g) => g.uid);
  assert.deepEqual(gone, [plainCommon.uid], "the plain untempered Common goes, not the Heaven piece");
});

test("where to find: every item names a source, and every ingredient can really be got", () => {
  const kinds: [SourceKind, string[]][] = [
    ["resource", Object.keys(RESOURCES)],
    ["crop", Object.keys(GARDEN_CROPS)],
    ["seed", Object.keys(GARDEN_CROPS)],
    ["pill", PILLS.map((p) => p.key)],
    ["scroll", SCROLL_RECIPES.map((r) => r.key)],
    ["dish", DISHES.map((d) => d.id)],
    ["tool", ALL_TOOLS.map((t) => t.id)],
    ["gear", FORGE_RECIPES.map((r) => r.id)],
  ];
  const none = kinds.flatMap(([kind, keys]) => keys.filter((k) => whereToFind(kind, k).length === 0).map((k) => `${kind}:${k}`));
  assert.deepEqual(none, [], "items with no source");
  // The sources come from the data: a resource someone needs must drop, be gathered, won, brought back or sold somewhere.
  const real = new Set<string>(["refining_essence"]);
  for (const n of GATHERING_NODES) {
    real.add(n.primaryDrop.key);
    if (n.bonusDrop) real.add(n.bonusDrop.key);
    n.extraDrops?.forEach((d) => (d.kind ?? "resource") === "resource" && d.key && real.add(d.key));
  }
  ZONES.forEach((z) => [z.material, ...[...z.monsters, z.elite, z.boss].flatMap((m) => m.drops.map((d) => d.key))].forEach((k) => real.add(k)));
  ALL_GROVES.forEach((g) => g.drops.forEach((d) => real.add(d.key)));
  EXPEDITIONS.forEach((e) => e.loot.forEach((l) => real.add(l.key)));
  ALL_CITIES.forEach((c) => c.merchantStock.forEach((m) => m.kind === "resource" && real.add(m.itemKey)));
  const needs = [
    ...FORGE_RECIPES.map((r) => r.materials),
    ...SCROLL_RECIPES.map((r) => r.materials),
    ...PILLS.map((p) => p.materials ?? {}),
    ...DISHES.map((d) => d.materials),
    ...ALL_TOOLS.map((t) => t.materials),
  ].flatMap((m) => Object.keys(m));
  const unobtainable = [...new Set(needs.filter((k) => !real.has(k)))];
  assert.deepEqual(unobtainable, [], "ingredients nothing gives");
});

test("bond ladder: a companion's milestones grow her signature perk", () => {
  const st = defaultState();
  const entry = BOND_LADDER.find((e) => e.perk === "qi_gain")!;
  const pack = getCompanionPack(entry.companionId)!;
  const withRungs = (n: number) => ({
    ...st,
    companions: st.companions.map((c) =>
      c.id === entry.companionId ? { ...c, recruited: true, completedMilestones: pack.milestones.slice(0, n).map((m) => m.id) } : c
    ),
  });
  const qi = (n: number) => collectLifeBonuses(withRungs(n)).qiMult;
  assert.equal(qi(1), qi(0), "no perk on the first rung");
  assert.ok(qi(2) > qi(1), "the perk starts at rung 2");
  assert.ok(qi(5) > qi(3), "and grows to the top");
  assert.equal(bondRung(withRungs(5).companions.find((c) => c.id === entry.companionId)!), 5);
});

test("inner circle: at most five, and only pinned companions raise reaction badges", () => {
  let st = defaultState();
  const ids = st.companions.slice(0, 6).map((c) => c.id);
  for (const id of ids.slice(0, 5)) st = toggleInnerCircle(st, id)!;
  assert.equal(toggleInnerCircle(st, ids[5]), null, "a sixth pin is refused");
  assert.deepEqual(toggleInnerCircle(st, ids[0])!.innerCircle, ids.slice(1, 5), "unpinning works");
  // Everyone recruited, two pinned: a breakthrough's notes badge only the pinned ones.
  const base = defaultState();
  const all = { ...base, companions: base.companions.map((c) => ({ ...c, recruited: true })), innerCircle: ["linyue", "waner"], unreadCompanionIds: [] };
  for (let i = 0; i < 10; i++) {
    const after = queueReactions({ ...all, reactionDay: {} }, "breakthrough");
    for (const id of after.unreadCompanionIds ?? []) assert.ok(["linyue", "waner"].includes(id), `outsider badge: ${id}`);
  }
});

test("skill mastery: checkpoints add to that skill's speed and XP as levels are reached", () => {
  const st = defaultState();
  const at = (lvl: number) => ({ ...st, skillXp: { ...st.skillXp, mining: XP_TABLE[lvl - 1] } });
  assert.equal(masteryTotals(at(10), "mining").speed + masteryTotals(at(10), "mining").xp + masteryTotals(at(10), "mining").double, 0, "nothing below Lv 15");
  const hi = masteryTotals(at(95), "mining");
  assert.ok(hi.speed + hi.xp + hi.double + hi.rare > 0.1, "all four checkpoints count at Lv 95");
  assert.ok(skillOwnSpeed(at(95), "mining") >= skillOwnSpeed(at(10), "mining"), "speed hook includes mastery");
  for (const skill of Object.keys(MASTERY)) assert.ok(skill in SKILL_DEFS, `unknown skill ${skill}`);
});

test("expeditions: pay, send a squad, come home with loot and a tale", () => {
  const base = defaultState();
  let st = {
    ...base,
    stones: 100000,
    companions: base.companions.map((c) => (["linyue", "sutang", "waner", "qingxue"].includes(c.id) ? { ...c, recruited: true } : c)),
  };
  const first = EXPEDITIONS[0];
  const t0 = 1_000_000;
  const sent = startExpedition(st, first.id, 1, t0)!;
  assert.ok(sent, "an open expedition can start");
  assert.equal(sent.stones, st.stones - expeditionCost(first), "its cost is paid");
  assert.ok(sent.expeditions!.active!.squad.length > 0 && sent.expeditions!.active!.squad.length <= 3, "a squad of up to three");
  assert.equal(startExpedition(sent, first.id, 1, t0), null, "one expedition at a time");
  assert.equal(claimExpedition(sent, t0 + 1000), null, "not home before it ends");
  const home = claimExpedition(sent, sent.expeditions!.active!.endsAt)!;
  assert.ok(home.expeditions!.report && home.expeditions!.report.tale.length > 20, "they bring a tale");
  assert.ok(!home.expeditions!.report!.tale.includes("{squad}"), "squad names are filled in");
  assert.ok(Object.values(home.expeditions!.report!.loot).some((n) => (n ?? 0) > 0), "and materials");
  assert.equal(home.expeditions!.active, null);
  assert.equal(startExpedition({ ...st, realmIndex: 0 }, EXPEDITIONS[5].id, 1, t0), null, "higher realms stay closed");
});

test("free talk reads the story but never changes it", () => {
  const base = fresh();
  const c = { ...base.companions.find((x) => x.id === "linyue")!, recruited: true, affection: 10, trust: 5 };
  const st: GameState = {
    ...base,
    companions: base.companions.map((x) => (x.id === c.id ? c : x)),
    chatHistory: { ...base.chatHistory, linyue: [{ id: "s1", role: "companion", text: "The lotus pond froze last night.", timestamp: 1 }] },
  };
  const court = COURT_SCENES.find((sc) => sc.actorId === "linyue" || sc.targetId === "linyue")!;
  const remembered: GameState = {
    ...st,
    giftsTried: { linyue: ["lotus"] },
    companionQuests: { ...st.companionQuests, linyue: 1 },
    living: { linyue: { tried: ["tea"], firstKiss: true } },
    sceneLog: { [`court_${court.id}`]: { count: 1, last: 5 } },
  };
  const memory = storySoFar(c, remembered);
  const lotus = COMPANION_GIFT_CATALOG.find((g) => g.key === "lotus")!.name;
  assert.ok(memory.includes(lotus), "she remembers the gifts");
  assert.ok(memory.includes("tea on the terrace") && memory.includes("first kiss"), "the days together and the firsts");
  assert.ok(memory.includes(court.title), "the court scenes she was in");
  assert.ok(/personal quest/.test(memory) && /not yet happened/.test(memory), "how far her quest is, and what hasn't happened");
  assert.ok(/main story is at Chapter/.test(memory), "and where the main story is");
  const p = buildFreeTalkPrompt(c, st, [{ id: "a", role: "user", text: "Hello", at: 1 }], "Walk with me?", { alignmentLabel: "Immortal" });
  assert.ok(p.systemInstruction.includes("Lin Yue") && p.systemInstruction.includes("lotus pond froze"), "she knows the story so far");
  assert.ok(/refuse, deflect or tease/.test(p.systemInstruction), "the romance follows the story's pace");
  assert.ok(p.contents.includes("Walk with me?") && p.contents.includes("Hello"), "and the talk so far");
  const after = addFreeTalk(st, "linyue", [
    { id: "u", role: "user", text: "Walk with me?", at: 2 },
    { id: "r", role: "companion", text: "Gladly.", at: 3 },
  ]);
  assert.equal(after.freeTalk?.linyue?.length, 2, "kept in its own thread");
  assert.deepEqual(after.chatHistory, st.chatHistory, "the story chat is untouched");
  assert.deepEqual(after.companions, st.companions, "no bond or stat changes");
  assert.equal(after.log, st.log, "nothing in the chronicle");
  const long = addFreeTalk(after, "linyue", Array.from({ length: 200 }, (_, i) => ({ id: `m${i}`, role: "user" as const, text: "x", at: i })));
  assert.equal(long.freeTalk?.linyue?.length, FREE_TALK_KEEP, "the thread stays a sensible size");
});

test("free talk pictures follow her mood, within what the story has unlocked", () => {
  const base = fresh();
  const her = { ...base.companions.find((x) => x.id === "linyue")!, recruited: true, affection: 10, trust: 5, completedMilestones: [] };
  const st: GameState = { ...base, companions: base.companions.map((x) => (x.id === her.id ? her : x)) };
  assert.deepEqual(allowedMoods(her, st), ["noble", "charm", "villain"], "no intimate moods before the story opens them");
  assert.equal(clampMood(her, st, "sultry"), "charm", "an unearned mood softens to charm");
  assert.equal(clampMood(her, st, "villain"), "villain");
  assert.equal(clampMood(her, st, "nonsense"), "charm");
  const line = (mood: DialogueTone) => [{ id: "c", role: "companion" as const, text: "…", mood, at: 1 }];
  const lingerie = new Set(lingeriePortraits(her));
  assert.ok(!lingerie.has(freeTalkIllustration(her, line("sultry")).portraitUrl), "never the candlelit art before it's unlocked");
  const devoted = {
    ...her,
    affection: 90,
    trust: 80,
    awe: 60,
    kissCount: 3,
    completedMilestones: ["linyue_m1", "linyue_m2", "linyue_m3", "linyue_m4"],
  };
  const st2: GameState = { ...st, companions: st.companions.map((x) => (x.id === her.id ? devoted : x)), companionQuests: { ...st.companionQuests, linyue: 4 } };
  assert.ok(allowedMoods(devoted, st2).includes("sultry"), "a devoted bond opens every mood");
  const calm = freeTalkIllustration(devoted, line("noble")).portraitUrl;
  const heated = freeTalkIllustration(devoted, line("sultry")).portraitUrl;
  assert.notEqual(calm, heated, "and the picture changes with her mood");
  const bro = base.companions.find((x) => x.gender === "male")!;
  assert.equal(clampMood(bro, st, "intimate"), "charm", "sworn brothers stay brothers");
});

test("group free talk: everyone's story, how they get along, and no changes to the game", () => {
  const base = fresh();
  const lin = { ...base.companions.find((x) => x.id === "linyue")!, recruited: true, affection: 20, trust: 10 };
  const other = base.companions.find((x) => x.gender === "female" && x.id !== "linyue")!;
  const wan = { ...other, recruited: true, likes: ["linyue"], dislikes: [] as string[] };
  const st: GameState = {
    ...base,
    companions: base.companions.map((x) => (x.id === lin.id ? lin : x.id === wan.id ? wan : x)),
    giftsTried: { linyue: ["lotus"] },
  };
  assert.equal(groupKey([wan.id, lin.id]), groupKey([lin.id, wan.id]), "one thread per set of people");
  const p = buildGroupTalkPrompt([lin, wan], st, [], "Tea, both of you?", { alignmentLabel: "Immortal" });
  assert.ok(p.systemInstruction.includes(`speakerId "${lin.id}"`) && p.systemInstruction.includes(`speakerId "${wan.id}"`), "both voices");
  assert.ok(p.systemInstruction.includes(COMPANION_GIFT_CATALOG.find((g) => g.key === "lotus")!.name), "each one's memories with him");
  assert.ok(p.systemInstruction.includes(`${wan.name} is fond of ${lin.name}`), "and how they feel about each other");
  const reply = parseGroupReply(
    JSON.stringify({
      lines: [
        { speakerId: lin.id, text: "Gladly.", mood: "sultry" },
        { speakerId: "stranger", text: "Who let me in?" },
        { speakerId: wan.name, text: "Only if I pour.", mood: "charm" },
      ],
      suggestions: ["Pour, then."],
    }),
    [lin, wan],
    st
  );
  assert.deepEqual(reply.lines.map((l) => l.speakerId), [lin.id, wan.id], "only the people present speak (a name works too)");
  assert.equal(reply.lines[0].mood, "charm", "moods stay within what each bond allows");
  assert.throws(() => parseGroupReply(JSON.stringify({ lines: [] }), [lin, wan], st), /say nothing/);
  const after = addGroupTalk(st, groupKey([lin.id, wan.id]), [{ id: "u", role: "user", text: "Tea?", at: 1 }]);
  assert.equal(after.groupTalk?.[groupKey([lin.id, wan.id])]?.length, 1);
  assert.deepEqual(after.companions, st.companions, "no bond or stat changes");
  assert.deepEqual(after.freeTalk ?? {}, st.freeTalk ?? {}, "one-on-one threads untouched");
});

test("free talk memory folds older talk into her notes", () => {
  const msgs = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `m${i}`, role: (i % 2 ? "companion" : "user") as "user" | "companion", text: `line ${i}`, at: i + 1 }));
  assert.equal(needsSummary(msgs(FREE_TALK_WINDOW + 9)), false, "not until enough has slipped out of view");
  assert.equal(needsSummary(msgs(FREE_TALK_WINDOW + 10)), true);
  const t = msgs(FREE_TALK_WINDOW + 12);
  assert.equal(unsummarised(t).length, 12, "only what's outside her word-for-word window");
  assert.equal(unsummarised(t, { summary: "x", through: 5 }).length, 7, "and not already in her notes");
  const base = fresh();
  const c = base.companions.find((x) => x.id === "linyue")!;
  const st: GameState = { ...base, freeTalkMemory: { linyue: { summary: "You promised to show him the night-blooming lotus.", through: 3 } } };
  const p = buildFreeTalkPrompt(c, st, msgs(20), "Is it blooming yet?", { alignmentLabel: "Immortal" });
  assert.ok(p.contents.includes("night-blooming lotus"), "her notes come with every message");
  assert.equal(p.contents.split("\n").filter((l) => /^(Mo Xuanye|Lin Yue): line/.test(l)).length, FREE_TALK_WINDOW, "plus the latest lines word for word");
});

/** Async: run from the report chain at the end. */
async function aiHandlerTests() {
  try {
    await aiHandlerBody();
    passed++;
  } catch (e) {
    failures.push(`✗ the AI prompts run the same in the app and on the server\n    ${(e as Error).message}`);
  }
}
async function aiHandlerBody() {
  // A stand-in Gemini that answers with fixed JSON: checks the handlers moved out of server.ts still
  // build a request and shape the reply.
  const seen: { model?: string; contents?: string }[] = [];
  const fake = (reply: unknown): AiClient => ({
    models: { generateContent: async (req: { model?: string; contents?: string }) => (seen.push(req), { text: JSON.stringify(reply) }) },
  });
  const base = fresh();
  const [a, b] = base.companions.filter((c) => c.gender === "female").slice(0, 2);
  const chat = (await companionChat(
    { companion: a, otherCompanions: [b], gameState: { day: 3 }, history: [], message: "Hello", tone: "charm", guidedBeat: { canonicalReply: "Hi", canonicalThought: "t" } },
    fake({ reply: "Good evening.", innerThought: "He came.", affectionDelta: 9, trustDelta: 0, aweDelta: 0, jealousyDelta: 0, corruptionDelta: 0, followUpChoices: [] })
  )) as { reply: string; deltas: { affection: number } };
  assert.equal(chat.reply, "Good evening.");
  assert.ok(chat.deltas.affection <= 2, "stat shifts stay clamped");
  const gath = (await companionGathering(
    { companions: [a, b], occasion: "banquet", gameState: {}, previousTurns: [] },
    fake({ narratorNote: "Lanterns.", beats: [{ speakerId: a.id, speakerName: a.name, text: "A toast." }], deltas: [], followUpChoices: [] })
  )) as { beats: { speakerId: string }[] };
  assert.equal(gath.beats[0].speakerId, a.id);
  await assert.rejects(() => companionGathering({ companions: [a] }, fake({})), /At least 2/, "bad requests are refused");
  const before = seen.length;
  await companionGathering(
    { companions: [a, b], occasion: "banquet", gameState: {}, canonicalBeats: [{ speakerId: a.id, speakerName: a.name, text: "The plum wine is sour tonight." }] },
    fake({ narratorNote: "", beats: [], deltas: [], followUpChoices: [] })
  );
  assert.ok(String(seen[before].contents).includes("The plum wine is sour tonight."), "gatherings re-voice the written turn");
  const enc = (await encounterGenerate(
    { realmName: "Mortal Body", maxQi: 100, day: 1 },
    fake({ title: "A Fork", text: "Two paths.", choices: [1, 2, 3].map((i) => ({ tag: `c${i}`, type: "neutral", r: 99, d: 0, qi: 10, stones: 5, msg: "ok" })) })
  )) as { choices: { r: number }[] };
  assert.equal(enc.choices.length, 3);
  assert.ok(enc.choices.every((ch) => ch.r <= 18), "rewards stay clamped");
  assert.ok(seen.every((r) => typeof r.contents === "string" && r.contents.length > 20), "every handler sends a real prompt");
  // Quick calls go to Gemini's REST API, ask for light thinking, and drop it for a model that refuses.
  const bodies: { url: string; body: { generationConfig?: { thinkingConfig?: unknown }; systemInstruction?: unknown; contents?: unknown } }[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: { body?: string; signal?: AbortSignal }) => {
    const body = JSON.parse(init.body ?? "{}");
    bodies.push({ url: String(url), body });
    assert.ok(init.signal, "every call can be cut off");
    const refuse = Boolean(body.generationConfig?.thinkingConfig);
    return new Response(
      JSON.stringify(
        refuse
          ? { error: { code: 400, status: "INVALID_ARGUMENT", message: "Thinking level is not supported for this model." } }
          : { candidates: [{ content: { parts: [{ text: "pondering", thought: true }, { text: "ok" }] } }] }
      ),
      { status: refuse ? 400 : 200 }
    );
  }) as typeof fetch;
  try {
    const quick = await generateQuick("AQ.test", { model: "gemini-3.8-flash", contents: "hi", config: { systemInstruction: "be brief", temperature: 0.9 } });
    assert.equal(quick.text, "ok", "thought parts are left out");
    assert.ok(bodies[0].body.generationConfig?.thinkingConfig && !bodies[1].body.generationConfig?.thinkingConfig, "retried without thinking");
    assert.ok(bodies[1].url.endsWith("/models/gemini-3.8-flash:generateContent"));
    assert.deepEqual(bodies[1].body.systemInstruction, { parts: [{ text: "be brief" }] }, "SDK-style requests become REST bodies");
  } finally {
    globalThis.fetch = realFetch;
  }
  // A busy model (503) gets one more try, then the next-best model from the key's list.
  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({ models: ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"].map((id) => ({ name: `models/${id}`, supportedGenerationMethods: ["generateContent"] })) }),
      { status: 200 }
    )) as typeof fetch;
  try {
    const tried: string[] = [];
    const answer = await withModel("AQ.test", async (model) => {
      tried.push(model);
      if (model === "gemini-3.8-flash") throw new Error("503 UNAVAILABLE This model is currently experiencing high demand.");
      return `answered by ${model}`;
    });
    assert.equal(answer, "answered by gemini-3.6-flash");
    assert.deepEqual(tried, ["gemini-3.8-flash", "gemini-3.6-flash"], "no repeat on a busy model: straight to the next-best (saves free quota)");
    await assert.rejects(() => withModel("AQ.test", async () => { throw new Error("400 API key not valid"); }), /API key/, "other errors aren't retried");
    // The saved model is now resting after being busy: the next message goes straight to a stand-in.
    const next: string[] = [];
    await withModel("AQ.test", async (model) => (next.push(model), "ok"));
    assert.equal(next[0], "gemini-3.6-flash", "a resting model isn't waited on again");
    // A slow stand-in (timeout) isn't retried; the next one takes over and the slow one rests.
    const slow: string[] = [];
    const out = await withModel("AQ.test", async (model) => {
      slow.push(model);
      if (model === "gemini-3.6-flash") throw new Error("timeout");
      return model;
    });
    assert.equal(out, "gemini-3.5-flash-lite");
    // Out of quota (429) on a stand-in: it rests too, and another model answers.
    const quota: string[] = [];
    await assert.rejects(
      () =>
        withModel("AQ.test", async (model) => {
          quota.push(model);
          throw new Error("429 RESOURCE_EXHAUSTED You exceeded your current quota");
        }),
      /429/
    );
    assert.ok(quota.length >= 1 && quota.length <= 4, "a bounded number of requests, never a storm");
    assert.deepEqual(slow, ["gemini-3.6-flash", "gemini-3.5-flash-lite"], "no second wait on a slow model");
  } finally {
    globalThis.fetch = realFetch;
  }
}

test("Gemini model picker finds a fast, current model from the key's own list", () => {
  const listed = [
    "gemini-2.0-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.6-flash", "gemini-3.8-flash",
    "gemini-3-flash-preview", "gemini-3.8-flash-tts", "gemini-4-hydrogen", "gemini-4-carbon-preview",
  ];
  assert.equal(pickModel(listed), "gemini-3.8-flash", "the newest stable Flash");
  assert.equal(pickModel(["gemini-4-hydrogen", "gemini-3.5-flash-lite"]), "gemini-4-hydrogen", "a stable model when there's no Flash");
  assert.equal(pickModel(["gemini-3-flash-preview"]), "gemini-3-flash-preview", "a preview as a last resort");
  assert.equal(pickModel([]), null);
  assert.deepEqual(rankModels(listed).slice(0, 3), ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-4-hydrogen"], "fallbacks in order");
  assert.ok(isModelMissing(new Error('{"error":{"code":404,"message":"models/gemini-2.5-flash is not found for API version v1beta"}}')));
  assert.ok(!isModelMissing(new Error("API key not valid")));
});

test("each pair the game recognises has one painting slot, whichever of the two is named first", () => {
  const all = couples();
  const ids = new Set(fresh().companions.map((c) => c.id));
  assert.ok(all.length >= 39, "the arcs' pairs and the pairs that only share a night");
  assert.equal(new Set(all.map((c) => c.key)).size, all.length, "each pair once");
  for (const c of all) {
    assert.ok(ids.has(c.a) && ids.has(c.b), `${c.key}: both are companions`);
    assert.ok(c.a < c.b && c.key === `${c.a}_${c.b}`, `${c.key}: alphabetical`);
    assert.equal(coupleKey(c.b, c.a), c.key);
    assert.equal(coupleOf(c.b, c.a), c);
    assert.ok(c.arcs.length + c.nights.length > 0, `${c.key}: a story or a night`);
    assert.equal(coupleArtIds(c.key).length, COUPLE_PAINTINGS);
  }
  // The slot is known to the art checks (art-intake, the orphan test), extras included.
  const slots = buildCatalogue().couples;
  assert.ok(slots.includes("qingxue_waner") && slots.includes("qingxue_waner_2") && !slots.includes("waner_qingxue"));
  // The pairs the Concord painted are real pairs, and their Concord scenes exist.
  for (const [key, scene] of Object.entries(CONCORD_PAIRS)) {
    assert.ok(all.some((c) => c.key === key), `${key} is a pair`);
    assert.ok(concordScene(scene), `${scene} is a Concord scene`);
  }
  // Outside the app there is no art: nothing shows.
  assert.deepEqual(couplePaintings("qingxue_waner"), []);
  // Kept once their story is woven, or once their night has happened.
  const base = fresh();
  const woven = all.find((c) => c.arcs.length && !c.nights.length)!;
  const arc = woven.arcs[0];
  assert.equal(coupleEarned(base, woven), false);
  assert.equal(coupleEarned({ ...base, pairArcs: { [arc.id]: { step: arc.steps.length - 1, lastAt: 0, choices: [] } } }, woven), false, "not before the last step");
  assert.equal(coupleEarned({ ...base, pairArcs: { [arc.id]: { step: arc.steps.length, lastAt: 0, choices: [] } } }, woven), true);
  const night = all.find((c) => !c.arcs.length)!;
  assert.equal(coupleEarned(base, night), false);
  assert.equal(coupleEarned({ ...base, sceneLog: { [`joint_${night.nights[0].id}`]: { count: 1, last: 0 } } }, night), true);
});

test("every drop-in picture fills a slot the game looks up", () => {
  // A picture whose id was renamed in the data never shows; npm run art-intake checks new zips the same way.
  const cat = buildCatalogue();
  const orphans: string[] = [];
  for (const [c, ids] of existingArt()) {
    const known = new Set(cat[c] ?? []);
    for (const id of ids) if (!known.has(id)) orphans.push(`${c}/${id}`);
  }
  assert.deepEqual(orphans, [], "pictures in src/art/gemini with no matching id");
});

test("every region has a specialty made from all five crafts there and its trophy", () => {
  assert.equal(REGION_SPECIALTIES.length, ZONES.length, "one specialty per region");
  for (const [zi, z] of ZONES.entries()) {
    const spec = REGION_SPECIALTIES.find((s) => s.regionId === z.id);
    assert.ok(spec, `${z.id} has a specialty`);
    const recipe = SCROLL_RECIPES.find((r) => r.key === spec!.key);
    assert.ok(recipe, `${spec!.key} is a Talisman Desk recipe`);
    const mats = Object.keys(recipe!.materials);
    for (const n of gatheringInRegion(zi)) assert.ok(mats.includes(n.primaryDrop.key), `${spec!.key} needs ${n.primaryDrop.key}`);
    assert.ok(mats.includes(z.material), `${spec!.key} needs the trophy ${z.material}`);
    for (const k of mats) assert.ok(RESOURCES[k as keyof typeof RESOURCES], `${k} is a real material`);
  }
});

test("a regional specialty's first writing keeps its bonus for good", () => {
  const g = normalizeState(defaultState());
  const before = collectLifeBonuses(g).gatherSpeed;
  const after = collectLifeBonuses({ ...g, specialtiesMade: ["spec_bamboo_hollows"] }).gatherSpeed;
  assert.ok(Math.abs(after - before - 0.02) < 1e-9, "Mist-Fox Bamboo Charm: +2% gathering speed");
  assert.equal(collectLifeBonuses({ ...g, specialtiesMade: ["not_a_specialty"] }).gatherSpeed, before, "unknown keys are ignored");
});

test("a hunting companion helps in their own way, grows with you, and can only hunt when free", () => {
  const Z = ZONES;
  const base = normalizeState(defaultState());
  const withCompanions = { ...base, companions: base.companions.map((c) => ({ ...c, recruited: c.id === "qingxue" || c.id === "linyue" ? true : c.recruited, staysInDomain: false })) };
  const mon = Z[0].monsters[0];
  const ms = monsterStats(0, mon.rank);
  const alone = huntProfile(withCompanions);
  assert.equal(alone.companionId, null, "no companion by default");
  // Qingxue (strike + blade): more damage per swing with the blade.
  const qx = huntProfile(setHuntCompanion(withCompanions, "qingxue"));
  assert.equal(qx.companionId, "qingxue");
  assert.ok(fightPreview(qx, mon, ms).hit > fightPreview(alone, mon, ms).hit, "a Vanguard adds damage");
  // Lin Yue (mend + insight): longer idle hunts and more XP.
  const ly = huntProfile(setHuntCompanion(withCompanions, "linyue"));
  assert.ok(ly.mendPerKill > 0 && ly.xpBonus > 0, "a Support mends and shares lessons");
  assert.ok(fightPreview(ly, mon, ms).xpPerHour > fightPreview(alone, mon, ms).xpPerHour, "more XP per hour");
  assert.ok(idleEndurance(withCompanions, ly, fightPreview(ly, mon, ms)).hours >= idleEndurance(withCompanions, alone, fightPreview(alone, mon, ms)).hours, "lasts at least as long");
  // Away on a mission: the hunt goes on alone.
  const away = { ...setHuntCompanion(withCompanions, "qingxue"), activeMissions: [{ ...(withCompanions.activeMissions[0] ?? {}), companionIds: ["qingxue"] } as never] };
  assert.equal(huntProfile(away).companionId, null, "a companion on a mission doesn't hunt");
  // Effects grow with level and bond.
  const q = withCompanions.companions.find((c) => c.id === "qingxue")!;
  assert.ok(huntPerks({ ...q, level: 60, affection: 100 })[0].value > huntPerks({ ...q, level: 1, affection: 0 })[0].value, "stronger when seasoned and close");
  // Every companion in the roster has their own pair.
  for (const c of withCompanions.companions) assert.ok(HUNT_PERKS[c.id], `${c.id} has hunting effects`);
  const pairs = Object.values(HUNT_PERKS).map((ps) => ps.map((x) => x.kind + (x.target ?? "") + (x.style ?? "")).sort().join("+"));
  assert.equal(new Set(pairs).size, pairs.length, "no two companions share the same pair");
});

// ----------------------------------------------------------------------------- the Wardrobe
test("every Wardrobe outfit has all five stances painted, and a look never changes stats", () => {
  assert.equal(PROTAGONIST_POSES.length, 5, "five stances");
  assert.equal(COSTUMES.length, 5 + WARDROBE_OUTFITS.length, "every look with art is in the Wardrobe");
  const keys = ["jade", "marshal", "snow", "obsidian", "monarch", ...WARDROBE_OUTFITS.map((o) => o.artKey)];
  for (const k of keys)
    for (const p of PROTAGONIST_POSES) {
      const painted = existsSync(`src/art/gemini/hero/hero_${k}_${p.id}.webp`);
      const older = COSTUMES.some((c) => c.posePortraits?.[p.id]?.includes(`hero_${k}_${p.id}`));
      assert.ok(painted || older, `hero_${k}_${p.id} is painted`);
    }
  assert.equal(getProtagonistPortraitUrl("novice_jade", "nonsense"), getProtagonistPortraitUrl("novice_jade", "sovereign"), "an unknown stance falls back");
  const g = fresh();
  assert.ok(!isCostumeEligible("wardrobe_farmer", g), "a look starts locked");
  assert.ok(isCostumeEligible("wardrobe_reborn", { ...g, samsaraCount: 1 }), "the reborn robes after a Samsara");
  const monarch = { ...g, protagonist: { ...g.protagonist, equippedCostumeId: "nine_heavens_monarch", unlockedCostumes: ["novice_jade", "nine_heavens_monarch", "wardrobe_reborn"] } };
  const inLook = { ...monarch, protagonist: { ...monarch.protagonist, equippedCostumeId: "wardrobe_reborn", blessingCostumeId: "nine_heavens_monarch" } };
  assert.equal(blessingCostume(inLook).id, "nine_heavens_monarch", "the last blessing stays");
  assert.equal(calculateEconomyRates(inLook).playerPower, calculateEconomyRates(monarch).playerPower, "same Power in a look");
  const reloaded = normalizeState(JSON.parse(JSON.stringify({ ...inLook, protagonist: { ...inLook.protagonist, poseId: "tea" } })));
  assert.equal(reloaded.protagonist.poseId, "tea", "a new stance survives a reload");
});

test("every lingerie portrait in the rotation exists, up to three extras per woman", () => {
  // Up to three: a misshapen or off-model one is taken out (portrait audits, Dec 2026) until its redraw lands, which
  // can leave a woman none for a while (Gu Qingcheng and Yao Ling after the likeness audit; LIKENESS_BRIEF.md).
  for (const [id, list] of Object.entries(COMPANION_LINGERIE)) {
    assert.ok(list!.length <= 3, `${id} has at most three extra portraits`);
    for (const url of list!) assert.ok(existsSync(url.replace(/^\//, "")), `${url} exists`);
  }
});

test("shorter story realms: an old save past the new total loads full, ready to break through", () => {
  for (let r = 1; r < REALMS.length; r++) assert.ok(REALMS[r].maxQi > REALMS[r - 1].maxQi, `${REALMS[r].name} still needs more Qi than the realm before`);
  const a = fresh();
  a.realmIndex = 12; // True Immortal, holding more Qi than the realm now needs
  a.qi = REALMS[12].maxQi * 2;
  const b = normalizeState(JSON.parse(JSON.stringify(a)));
  assert.equal(b.qi, REALMS[12].maxQi);
  assertFinite(b);
});

test("realm Qi recalibration (Dec 2026): an older save keeps its share of the realm, once", () => {
  const a = fresh();
  a.realmIndex = 5;
  a.qi = CULTIVATION_TUNING.realmQiNov2026[5] * 0.6;
  delete (a as Partial<GameState>).realmQiRev;
  const b = normalizeState(JSON.parse(JSON.stringify(a)));
  assert.ok(Math.abs(b.qi / REALMS[5].maxQi - 0.6) < 1e-9, "same fraction of Golden Core");
  assert.equal(b.realmQiRev, 1);
  const c = normalizeState(JSON.parse(JSON.stringify(b)));
  assert.equal(c.qi, b.qi, "no second rescale");
  assert.equal(fresh().realmQiRev, 1, "a new game is already on the new totals");
});

test("the visitor timer never brings someone the main story introduces", () => {
  const H = 3_600_000;
  let s = fresh();
  s.buildings = Object.fromEntries(Object.keys(s.buildings).map((k) => [k, 20]));
  s.realmIndex = 13;
  s.storyChapterIndex = 8;
  s.storyBeatIndex = 4;
  s.gateArrivals = {};
  for (let h = 0; h < 400; h += 9) s = admitGateVisitors(s, 1_700_000_000_000 + h * H);
  const came = Object.keys(s.gateArrivals ?? {});
  const fromStory = came.filter((id) => storyBringsIn(s.companions.find((c) => c.id === id)!));
  assert.deepEqual(fromStory, [], "story companions arrive with their scene");
});

test("a companion the story introduces arrives with that scene, once it has been read", () => {
  let s = fresh();
  s.buildings = Object.fromEntries(Object.keys(s.buildings).map((k) => [k, 20]));
  s.realmIndex = 13;
  s.storyChapterIndex = 8;
  s.storyBeatIndex = 0;
  s.gateArrivals = {};
  const intro = storyIntroOf(s.companions, "shenyi")!;
  assert.ok(intro && intro.chapterIndex === 8, JSON.stringify(intro));
  s = admitStoryCompanions(s, 1);
  assert.equal(s.gateArrivals!.shenyi, undefined, "not before her scene");
  // Earlier chapters' people are behind you: they have all come.
  assert.ok(s.companions.filter((c) => (getCompanionPack(c.id)?.chapter ?? 99) <= 2 && !c.staysInDomain).every((c) => s.gateArrivals![c.id] != null || c.id === "linyue"));
  s.storyBeatsSeen = [intro.beatId];
  s = admitStoryCompanions(s, 2);
  assert.notEqual(s.gateArrivals!.shenyi, undefined, "the moment it is read");
});

test("a story companion comes with her scene even before her hall or realm rule (Su Tang, chapter 1)", () => {
  let s = fresh();
  s.realmIndex = 0;
  s.buildings = Object.fromEntries(Object.keys(s.buildings).map((k) => [k, 0]));
  s.storyChapterIndex = 0;
  s.storyBeatIndex = 0;
  s.gateArrivals = {};
  const intro = storyIntroOf(s.companions, "sutang")!;
  assert.ok(intro && intro.chapterIndex === 0, JSON.stringify(intro));
  s = admitStoryCompanions(s, 1);
  assert.equal(s.gateArrivals!.sutang, undefined, "not before her scene");
  s.storyBeatIndex = intro.beatIndex + 1;
  s = admitStoryCompanions(s, 2);
  assert.notEqual(s.gateArrivals!.sutang, undefined, "her scene read: she is at the gate (still mortal, no Grand Gate)");
  const c = s.companions.find((x) => x.id === "sutang")!;
  assert.ok(getCompanionArrivalInfo(c, s.buildings, s.realmIndex, s.realmStatus, s.gateArrivals).arrived, "and shows as waiting");
});

test("the next bond step reads as a checklist with where you stand", () => {
  const s = fresh();
  const c = s.companions.find((x) => x.id === "linyue")!;
  Object.assign(c, { recruited: true, affection: 30, trust: 18, awe: 0 });
  s.companionQuests = { ...(s.companionQuests ?? {}), linyue: 1 };
  const g = bondGate(c, s);
  assert.equal(g.title, "Flirting");
  assert.deepEqual(g.needs.map((n) => [n.label, n.need, n.met]), [["Affection", 28, true], ["Trust", 24, false], ["Her tale", 1, true]]);
  assert.equal(bondGateText(g), "Next: Flirting · Affection 28 · Trust 24 · Her tale, step 1");
  Object.assign(c, { affection: 95, trust: 90, awe: 90, kissCount: 0, completedMilestones: ["linyue_m1"] });
  s.companionQuests = { ...s.companionQuests, linyue: 4 };
  // The kiss (scene 2) waits for her third talk.
  s.companionStoryProgress = { linyue: { lastCompletedEpisodeDay: 1, completedEpisodes: ["linyue_t01"] } };
  assert.equal(bondGate(c, s).note, "Ready after 2 more talks");
  s.companionStoryProgress = { linyue: { lastCompletedEpisodeDay: 1, completedEpisodes: ["linyue_t01", "linyue_t02", "linyue_t03"] } };
  assert.equal(bondGate(c, s).note, "Ready: share your first kiss");
});

test("the bond line, Free talk and the bond scenes agree on the romance stages", () => {
  const s = fresh();
  const c = s.companions.find((x) => x.id === "linyue")!;
  Object.assign(c, { recruited: true, affection: 95, trust: 90, awe: 90, kissCount: 3, completedMilestones: ["linyue_m1"] });
  s.companionQuests = { ...(s.companionQuests ?? {}), linyue: 5 };
  // High stats and kisses counted elsewhere don't open the night: the bond scenes do.
  assert.equal(romanceLevel(c, s), "flirt");
  c.completedMilestones = ["linyue_m1", "linyue_m2", "linyue_m3"];
  assert.equal(romanceLevel(c, s), "kiss");
  assert.equal(bondGate(c, s).title, "A night together");
  c.completedMilestones.push("linyue_m4");
  assert.equal(romanceLevel(c, s), "night");
  assert.equal(bondGate(c, s).title, "Concubine or Dao Partner");
  assert.notEqual(bondGate(c, s).title, "Her heart is wholly yours", "not complete while a scene waits");
  c.completedMilestones.push("linyue_m5");
  assert.equal(bondGate(c, s).title, "Her heart is wholly yours");
  // A sworn brother: his own words, and the sworn-brother step from his elevation scene.
  const t = s.companions.find((x) => x.id === "tieshan")!;
  Object.assign(t, { recruited: true, affection: 40, trust: 30, completedMilestones: ["tieshan_m1"] });
  s.companionQuests = { ...s.companionQuests, tieshan: 2 };
  const tg = bondGate(t, s);
  assert.equal(tg.title, "Moonlit blade spar");
  assert.ok(tg.needs.some((n) => n.label === "Brotherhood") && !tg.needs.some((n) => n.label === "Affection"));
  t.completedMilestones = ["tieshan_m1", "tieshan_m2", "tieshan_m3"];
  assert.equal(bondGate(t, s).title, "Sworn brother");
});

// ----------------------------------------------------------------------------- gathering: second spots
test("every region has its main spot per craft, extras by its land, and each extra material is wanted and reachable", () => {
  // 70 main spots, 62 extra, 6 hidden.
  assert.equal(GATHERING_NODES.length, 138);
  const counts = new Set<number>();
  for (const skill of ["mining", "logging", "foraging", "fishing", "hunting"] as const) {
    for (let zi = 0; zi < 14; zi++) {
      const here = GATHERING_NODES.filter((n) => n.skill === skill && regionIndexOf(n) === zi && !n.hiddenSpot);
      assert.ok(here.length >= 1 && here.length <= 3, `${skill} region ${zi} has ${here.length} spots`);
      assert.equal(here.filter((n) => !n.secondSpot).length, 1, `${skill} region ${zi} has one main spot`);
      counts.add(here.length);
    }
  }
  assert.deepEqual([...counts].sort(), [1, 2, 3], "regions differ in how much they yield");
  // Where each material is needed, and the level of the recipe that needs it.
  const needs = new Map<string, number[]>();
  const add = (mats: Record<string, number> | undefined, level: number) =>
    Object.keys(mats ?? {}).forEach((k) => needs.set(k, [...(needs.get(k) ?? []), level]));
  // A gear line answers to its ground's level (its Forging ask is three quarters of it).
  FORGE_RECIPES.forEach((r) => add(r.materials as Record<string, number>, r.line !== undefined && !r.legendary ? LINE_GROUND_LEVEL[r.line] : r.reqSkillLevel));
  SCROLL_RECIPES.forEach((r) => add(r.materials as Record<string, number>, r.reqSkillLevel));
  PILLS.forEach((p) => add((p as { materials?: Record<string, number> }).materials, p.reqSkillLevel));
  DISHES.forEach((d) => add(d.materials as Record<string, number>, d.reqLevel));
  for (const e of EXTRA_MATERIALS) {
    const lv = needs.get(e.material.key) ?? [];
    const opens = GATHERING_NODES.find((n) => n.primaryDrop.key === e.material.key)?.reqLevel ?? 0;
    assert.ok(lv.length >= 2, `${e.material.key} is used ${lv.length} time(s)`);
    // A recipe may ask for it a few levels before it opens (a reason to level the craft), never far before.
    assert.ok(Math.min(...lv) >= opens - 6, `${e.material.key} is needed at Lv.${Math.min(...lv)}, opens at Lv.${opens}`);
    assert.ok(GATHERING_NODES.some((n) => n.primaryDrop.key === e.material.key), `${e.material.key} has a spot`);
  }
});

test("gatherer's notes open with region mastery, and each region's moment happens once and pays", () => {
  assert.equal(GATHERER_NOTES.length, 14);
  assert.ok(GATHERER_NOTES.every((r) => r.length === 3));
  assert.equal(GATHERING_MOMENTS.length, 14);
  const s0 = defaultState();
  for (const m of GATHERING_MOMENTS) if (m.companionId) assert.ok(s0.companions.some((c) => c.id === m.companionId), `${m.companionId} exists`);
  assert.equal(regionNotes(s0, 0).filter((n) => n.open).length, 0);
  // One spot mastered to the top (mastery 20 = 19 above 1) opens the first note only.
  const s1 = { ...s0, lifeSkills: { ...s0.lifeSkills, mastery: { ...s0.lifeSkills.mastery, mine_copper: 1e9 } } };
  assert.deepEqual(regionNotes(s1, 0).map((n) => n.open), [true, false, false]);
  const node = GATHERING_NODES.find((n) => n.id === "mine_copper")!;
  const rolled = rollGatheringMoment(s1, node, 10, () => 0);
  assert.deepEqual(rolled.pendingMoment, { kind: "gather", region: 0, nodeId: "mine_copper" });
  const before = rolled.resources.copper_ore ?? 0;
  const done = resolveMoment(rolled);
  assert.equal(done.pendingMoment, undefined);
  assert.deepEqual(done.gatherMomentsSeen, [0]);
  assert.equal(done.resources.copper_ore, before + 5);
  assert.ok(done.lifeSkills.buffs.some((b) => b.itemId === "moment_0"));
  // Never twice.
  assert.equal(rollGatheringMoment(done, node, 10, () => 0).pendingMoment, undefined);
});

test("an Immortal piece is a masterwork with a stable name and lore; legendaries and lesser pieces are not", () => {
  const r = FORGE_RECIPES.find((x) => x.id === "line_bamboo_hollows_weapon_blade")!;
  const g = createGearInstance(r, "Immortal");
  assert.ok(g.masterLore && g.baseName === r.name && g.name !== r.name);
  assert.deepEqual(masterworkOf(g), { name: g.name, lore: g.masterLore });
  assert.equal(createGearInstance(r, "Heaven").masterLore, undefined);
  const leg = FORGE_RECIPES.find((x) => x.legendary)!;
  assert.equal(asMasterwork({ ...createGearInstance(leg, "Legendary"), rarity: "Immortal" }).masterLore, undefined);
});

test("a hall rebuilds without a Hall Master, only slower; the next-step card offers it below the story, then above it", () => {
  const s = fresh();
  s.stones = 1e9;
  s.resources = Object.fromEntries(Object.keys(s.resources).map((k) => [k, 1e6])) as typeof s.resources;
  s.herbs = Object.fromEntries(Object.keys(s.herbs).map((k) => [k, 1e6])) as typeof s.herbs;
  s.companions = s.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true } : c));
  const b = BUILDINGS[0];
  // No master: it can start (playtest save: six halls stuck at Lv.1 with 119,000 stones), at the unmastered pace.
  assert.equal(buildBlocker(s, b.id), null);
  assert.equal(hallBuildFactor(s, b.id, null), UNMASTERED_BUILD_FACTOR);
  const ids = getNextSteps(s).map((x) => x.id);
  assert.ok(ids.includes("build"), "a build is offered without a Hall Master");
  if (ids.includes("story")) assert.ok(ids.indexOf("story") < ids.indexOf("build"), "the first realms: the story leads");
  // Later the story often waits hours on a brew: a build that can start goes first (save review, Dec 2026).
  const later = getNextSteps({ ...s, realmIndex: 4 }).map((x) => x.id);
  if (later.includes("story")) assert.ok(later.indexOf("build") < later.indexOf("story"));
  // A master who fits makes it faster than the plain pace.
  s.buildingMasters = { ...(s.buildingMasters ?? {}), [b.id]: { companionId: "linyue", mode: "asked" } } as typeof s.buildingMasters;
  assert.ok(hallBuildFactor(s, b.id, "S") < 1);
});

test("Dao Marks: the story and a first ending count, and later Marks give less", () => {
  const s = fresh();
  s.realmIndex = 7;
  s.storyChapterIndex = 5;
  assert.deepEqual([computeMarks(s).realm, computeMarks(s).story, computeMarks(s).ending], [1, 1, 0]);
  s.realmIndex = 13;
  s.storyChapterIndex = 12;
  s.storyFlags = [...s.storyFlags, "ending_pen_kept"];
  const done = computeMarks(s);
  assert.equal(done.total, 7 + 4 + 5, "finishing is worth far more than looping at Soul Transformation");
  s.endingsSeen = ["ending_pen_kept"];
  assert.equal(computeMarks(s).ending, 0, "an ending pays once");
  assert.equal(effectiveMarks(5), 5);
  assert.equal(effectiveMarks(15), 10);
  assert.equal(effectiveMarks(19), 11);
  assert.ok(marksBonuses(20).qiMult < 1 + 20 * 0.2);
});

test("rebirth keeps what the soul should keep", () => {
  const s = fresh();
  assert.equal(rebirthState(s), null, "the Wheel opens at Soul Transformation");
  s.realmIndex = 13;
  s.storyChapterIndex = 12;
  s.storyFlags = [...s.storyFlags, "ending_pen_broken"];
  s.daoMarks = 2;
  s.seenArt = ["a"];
  s.seenDiscoveries = ["d"];
  s.aiFreshProse = true;
  s.lifeSkills = { ...s.lifeSkills, pets: ["fox"] };
  s.collection = { got: { "cub:misty_thickets": 1, "trophy:x": 3 }, seen: ["cub:misty_thickets", "trophy:x"] };
  s.builderCrews = 2;
  s.companions = s.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true, affection: 80 } : c));
  const n = rebirthState(s)!;
  // Cubs are pets and crews are hired for good; the rest of the Collection Log starts over.
  assert.deepEqual(n.collection, { got: { "cub:misty_thickets": 1 }, seen: ["cub:misty_thickets"] });
  assert.equal(n.builderCrews, 2);
  assert.equal(n.realmIndex, 0);
  assert.equal(n.daoMarks, 2 + 7 + 4 + 5);
  assert.deepEqual(n.endingsSeen, ["ending_pen_broken"]);
  assert.deepEqual(n.lifeSkills.pets, ["fox"]);
  assert.deepEqual([n.seenArt, n.seenDiscoveries, n.aiFreshProse], [["a"], ["d"], true]);
  const life = n.pastLives!.at(-1)!;
  assert.equal(life.ending, "ending_pen_broken");
  assert.equal(life.endingTiers?.linyue, "bonded");
  assert.ok(!n.storyFlags.includes("ending_pen_broken"), "the new life starts its own story");
});

test("breakthrough stakes: bounded loss, a cap on eaten bonuses, flawless surplus", () => {
  assert.equal(BREAKTHROUGH_FAIL_LOSS, BREAKTHROUGH_TUNING.failLossPct);
  const s = fresh();
  s.realmIndex = 11;
  s.qi = realmQiTotal(11);
  const after = afterBreakthroughFailure(s, null);
  const lost = (s.qi - after.qi) / realmQiTotal(11);
  assert.ok(Math.abs(lost - 0.15) < 0.01, `a failure costs 15% of the realm, not ${Math.round(lost * 100)}%`);
  // With little Qi past layer 7, the loss stops there.
  s.qi = qiAtLayerStart(11, 7) + 10;
  assert.equal(afterBreakthroughFailure(s, null).qi, qiAtLayerStart(11, 7));
  assert.equal(rawBreakthroughChance(100, 3, 0, false), 118);
  assert.equal(finalBreakthroughChance(100, 3, 0, false), BREAKTHROUGH_TUNING.maxChance);
});

test("at the top of the path, Qi writes pages of the Unwritten", () => {
  const s = fresh();
  const top = REALMS.length - 1;
  s.realmIndex = top - 1;
  assert.equal(inscriptionCost(s), null, "only in the last realm");
  s.realmIndex = top;
  const cost = inscriptionCost(s)!;
  assert.ok(cost > 0);
  s.qi = qiAtLayerStart(top, 9);
  assert.equal(writeInscription(s), null, "the peak must be full");
  s.qi = realmQiTotal(top);
  s.cultivation = { ...s.cultivation, reserve: cost };
  const n = writeInscription(s)!;
  assert.equal(n.cultivation.inscriptions, 1);
  assert.equal(n.cultivation.reserve, 0, "the reserve pays first");
  assert.ok(inscriptionCost(n)! > cost, "each page costs a little more");
  assert.ok(calculateEconomyRates(n).playerPower > calculateEconomyRates(s).playerPower);
});

test("everything keeps its place late: the arts past the Script beat Taiyi, meditation keeps up, raised goals count from their start", async () => {
  const { newGameState, TECHNIQUES } = await import("../src/data/gameData");
  const { shownCount, conditionWords } = await import("../src/components/story/storyShared");
  const s0 = newGameState();
  const mastery = Object.fromEntries(TECHNIQUES.map((t) => [t.id, 1e9]));
  const court = (aff: number) => ({ ...s0, realmIndex: 17, techniqueMastery: mastery, companions: s0.companions.map((c) => ({ ...c, recruited: true, affection: aff })) });
  const qi = (s: GameState, id: string) => calculateEconomyRates({ ...s, activeTechniqueId: id }).qiPerSec;
  // Even with every heart at 100, each new art is a step up from the Taiyi method, and from the one before it.
  let last = qi(court(100), "taiyi_harmony");
  for (const id of ["open_sky_thunder", "inner_world_garden", "origin_tide", "nameless_breath"]) {
    const now = qi(court(100), id);
    assert.ok(now > last, `${id} is a step up`);
    last = now;
  }
  // An art of the late realms is a real choice beside Taiyi, not a tenth of it.
  assert.ok(qi(court(100), "unwritten_heart_sutra") > qi(court(100), "taiyi_harmony") * 0.75);
  // A meditation is worth a share of a second of idle Qi at least; a new game's is as written.
  const late = calculateEconomyRates({ ...court(100), activeTechniqueId: "taiyi_harmony" });
  assert.ok(late.tapQi >= late.qiPerSec * CULTIVATION_TUNING.meditateIdleSec * 0.99, `${late.tapQi} of ${late.qiPerSec}`);
  const early = calculateEconomyRates(s0);
  assert.ok(early.tapQi > early.qiPerSec, "early on a meditation is worth seconds of idle Qi");
  // “Brew 3 more pills · 0/3”, not “Brew 2,692 pills in total · 2,689/2,692”.
  const c = { objectiveType: "brewed", current: 2690, target: 2692, met: false, raised: true, from: 2689 } as const;
  assert.deepEqual(shownCount(c), { current: 1, target: 3 });
  assert.equal(conditionWords(c, s0), "Brew 3 more pills");
});

test("past the Script: four realms the ending opens, each with its own words, method and law", async () => {
  const { breakthroughHeld, STORY_LAST_REALM } = await import("../src/game/breakthroughHold");
  const { LAWS, LAW_REWRITE_STONES, lawsPending, lawWritten, writeLaw } = await import("../src/data/cultivation/laws");
  const { ASCENT_REALMS, STAGE_GLYPHS } = await import("../src/data/cultivation/ascent");
  const { REALM_NAMES_SHORT, REALM_STAGES } = await import("../src/data/cultivation/names");
  const { REALM_UNLOCK_ROADMAP } = await import("../src/data/storyQuests");
  const { prepareHeartDemon } = await import("../src/data/cultivation/tribulations");
  const { getBreakthroughRequirements, describeRealmGains } = await import("../src/data/breakthrough");
  const { collectLifeBonuses: bonuses } = await import("../src/data/skills/bonuses");
  // Every list indexed by realm goes as far as the realms do.
  assert.equal(CULTIVATION_TUNING.realmQi.length, REALMS.length);
  assert.deepEqual(REALM_NAMES_SHORT, REALMS.map((r) => r.name));
  assert.equal(ASCENT_REALMS.length, REALMS.length);
  assert.equal(REALM_STAGES.at(-1)!.to, REALMS.length - 1);
  assert.equal(STAGE_GLYPHS.length, REALM_STAGES.length);
  assert.deepEqual(LAWS.map((l) => l.realm), [14, 15, 16, 17]);
  for (let r = STORY_LAST_REALM + 1; r < REALMS.length; r++) {
    assert.ok(REALM_UNLOCK_ROADMAP.some((e) => e.realmIndex === r), `realm ${r}: what it unlocks`);
    assert.ok(describeRealmGains(r - 1, r).unlocks.some((u) => /technique/i.test(u)), `realm ${r}: a method of its own`);
    const vision = prepareHeartDemon({ alignment: "right", targetRealm: r, name: "Mo", samsaraCount: 0, crushedCount: 0, daoHeart: 40, wardBonus: 0 });
    assert.equal(vision.scene.id, `realm_${r}`, `realm ${r}: a vision of its own`);
    const gear = (t: number) => getBreakthroughRequirements(t).find((q) => q.kind === "gear")!.need;
    assert.ok(gear(r) > gear(r - 1) && gear(r) <= 14, `realm ${r}: a stronger artifact`);
  }
  // The way opens with the ending, whichever it was, in old saves too.
  const s = { ...fresh(), realmIndex: STORY_LAST_REALM };
  assert.equal(breakthroughHeld(s), MAIN_STORY_CHAPTERS.at(-1)!.beats.at(-1)!.title);
  assert.equal(breakthroughHeld({ ...s, storyFlags: ["ending_pen_kept"] }), null);
  assert.equal(breakthroughHeld({ ...s, realmIndex: 12 }), null);
  // A law: free on a blank page, stones to write over it, kept in the save, and really counted.
  assert.equal(lawsPending(s).length, 0);
  assert.equal(writeLaw(s, 14, "made"), null, "its realm not reached");
  const at15 = { ...s, realmIndex: 15, stones: 100 };
  assert.equal(lawsPending(at15).length, 2);
  const one = writeLaw(at15, 14, "made")!;
  assert.equal(one.stones, 100, "the first writing is free");
  assert.ok(Math.abs(bonuses(one).craftSpeed - bonuses(at15).craftSpeed - 0.25) < 1e-9);
  assert.equal(writeLaw(one, 14, "made"), null);
  assert.equal(writeLaw(one, 14, "sown"), null, "not enough stones");
  assert.equal(writeLaw(one, 14, "nothing"), null);
  const two = writeLaw({ ...one, stones: LAW_REWRITE_STONES }, 14, "sown")!;
  assert.equal(two.stones, 0);
  assert.equal(bonuses(two).craftSpeed, bonuses(at15).craftSpeed, "the old law no longer holds");
  const loaded = normalizeState(JSON.parse(JSON.stringify(two)));
  assert.equal(loaded.realmIndex, 15);
  assert.equal(lawWritten(loaded, 14)?.id, "sown");
  assert.equal(lawWritten({ ...loaded, realmIndex: 3 }, 14), null, "nothing holds below its realm");
  assertFinite(loaded);
});

test("Open in turn: when an acupoint finishes, the next ready one starts and is paid for", () => {
  const now = 1_800_000_000_000;
  const s = fresh();
  s.qi = realmQiTotal(0);
  s.stones = 1e12;
  s.cultivation = { ...s.cultivation, reserve: 1e12 };
  const one = startOpenAcupoint(s, nextQueuedAcupoint(s)!, now)!;
  const plain = stepCultivation(one, 6 * 3600_000, now + 6 * 3600_000);
  assert.equal(plain.cultivation.acupoints.length, 1, "without the queue, one at a time");
  assert.equal(plain.cultivation.opening, null);
  const on = setOpenInTurn(s, true, now);
  assert.ok(on.cultivation.opening, "turning it on starts the next ready acupoint");
  assert.ok(on.stones < s.stones, "and pays for it");
  const after = stepCultivation(on, 6 * 3600_000, now + 6 * 3600_000);
  assert.ok(after.cultivation.acupoints.length >= 3, `the queue keeps opening (${after.cultivation.acupoints.length})`);
  // (Qi past the full reserve hardens into a few stones meanwhile: the same for both.)
  assert.ok(after.stones - on.stones < plain.stones - one.stones, "each one paid as a tap on Open would");
  const r = normalizeState(JSON.parse(JSON.stringify(after)));
  assert.equal(r.cultivation.openInTurn, true, "the choice survives a reload");
  const off = setOpenInTurn(after, false, now);
  assert.equal(off.cultivation.openInTurn, undefined);
  assert.equal(normalizeState(JSON.parse(JSON.stringify(s))).cultivation.openInTurn, undefined, "old saves load without it");
  const bare = { ...s, cultivation: { ...s.cultivation, reserve: 0 } };
  assert.ok(startOpenAcupoint(bare, "lung:0", now), "by hand it can be paid from the peak's Qi");
  assert.equal(nextQueuedAcupoint(bare), null, "the queue never takes a ready breakthrough's Qi");
});

test("the new save fields survive a reload", () => {
  const s = fresh() as GameState;
  Object.assign(s, {
    fateCharge: { have: 1, at: 5 },
    petitionAskedDay: 3,
    hallAppointments: ["a:b"],
    patrolDays: { x: 2 },
    epilogueSeen: true,
    endingsSeen: ["ending_pen_kept"],
    breakPity: 6,
    pastLives: [{ cycle: 1, bonds: {}, flags: [], chapter: 13, ending: "ending_pen_kept", endingTiers: { linyue: "devoted" } }],
  });
  s.cultivation = { ...s.cultivation, inscriptions: 3, recentSeclusions: [{ at: 1, hours: 8 }] };
  const r = normalizeState(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(r.fateCharge, { have: 1, at: 5 });
  assert.equal(r.petitionAskedDay, 3);
  assert.deepEqual(r.hallAppointments, ["a:b"]);
  assert.deepEqual(r.patrolDays, { x: 2 });
  assert.equal(r.epilogueSeen, true);
  assert.deepEqual(r.endingsSeen, ["ending_pen_kept"]);
  assert.equal(r.breakPity, 6);
  assert.equal(r.pastLives?.[0].ending, "ending_pen_kept");
  assert.equal(r.pastLives?.[0].endingTiers?.linyue, "devoted");
  assert.equal(r.cultivation.inscriptions, 3);
  assert.deepEqual(r.cultivation.recentSeclusions, [{ at: 1, hours: 8 }]);
});

test("a hall restored for the first time brings back a memory, one after another", () => {
  let s = fresh();
  const j1 = { ...createJob("build", "spirit_kitchen", "Restore", 1000, 0), endsAt: 1 };
  s = completeFinishedJobs({ ...s, jobs: [j1] }, 10);
  assert.deepEqual(s.pendingMoment, { kind: "hall", buildingId: "spirit_kitchen" });
  const j2 = { ...createJob("build", "artifact_forge", "Restore", 1000, 0), endsAt: 1 };
  s = completeFinishedJobs({ ...s, jobs: [j2] }, 10);
  assert.deepEqual(s.hallMemoryQueue, ["artifact_forge"], "a second waits its turn");
  const before = s.insightPoints;
  s = resolveMoment(s);
  assert.equal(s.insightPoints, before + 1);
  assert.deepEqual(s.pendingMoment, { kind: "hall", buildingId: "artifact_forge" });
  s = resolveMoment(s);
  assert.equal(s.pendingMoment, undefined);
});

test("a hall reaching a new look (Lv.4, 7, 10) plays its moment and gives Insight; levels between are quiet", () => {
  assert.deepEqual([0, 1, 3, 4, 6, 7, 9, 10, 15].map(hallStageOf), [0, 1, 1, 2, 2, 3, 3, 4, 4]);
  assert.equal(hallStageRange(2, 12), "Lv.4–6");
  assert.equal(hallStageRange(4, 12), "Lv.10+");
  assert.equal(hallStagesFor(6).length, 3, "a hall that stops before Lv.7 has no later look");
  let s = fresh();
  s.buildings = { ...s.buildings, spirit_kitchen: 2 };
  const quiet = { ...createJob("build", "spirit_kitchen", "Upgrade", 1000, 0), endsAt: 1 };
  s = completeFinishedJobs({ ...s, jobs: [quiet] }, 10);
  assert.equal(s.pendingMoment, undefined, "Lv.3 is no new look");
  const up = { ...createJob("build", "spirit_kitchen", "Upgrade", 1000, 0), endsAt: 1 };
  s = completeFinishedJobs({ ...s, jobs: [up] }, 10);
  assert.equal(s.buildings.spirit_kitchen, 4);
  assert.deepEqual(s.pendingMoment, { kind: "hallStage", buildingId: "spirit_kitchen", stage: 2 });
  const before = s.insightPoints;
  s = resolveMoment(s);
  assert.equal(s.insightPoints, before + HALL_STAGE_GIFT[2]);
  assert.equal(s.pendingMoment, undefined);
  // A stage-up behind another moment waits in the hall queue and comes back as itself.
  s.buildings = { ...s.buildings, spirit_kitchen: 9, artifact_forge: 0 };
  const a = { ...createJob("build", "artifact_forge", "Restore", 1000, 0), endsAt: 1 };
  const b = { ...createJob("build", "spirit_kitchen", "Upgrade", 1000, 0), endsAt: 1 };
  s = completeFinishedJobs({ ...s, jobs: [a, b] }, 10);
  s = resolveMoment(s);
  assert.deepEqual(s.pendingMoment, { kind: "hallStage", buildingId: "spirit_kitchen", stage: 4 });
});

test("the verdict screen knows the stance you took in the campaign's chapter", () => {
  const s = fresh();
  const ch = MAIN_STORY_CHAPTERS[1];
  const beat = ch.beats.find((b) => b.choices?.some((c) => c.type === "demon"))!;
  const idx = beat.choices!.findIndex((c) => c.type === "demon");
  assert.equal(campaignStance(s, 2), null);
  s.storyLog = [{ beatId: beat.id, choice: idx, at: 1 }];
  assert.equal(campaignStance(s, 2)?.verdict, "destroy");
});

test("at a gathering, the first guest answers what you said", () => {
  const s = fresh();
  const guests = s.companions.filter((c) => c.gender === "female").slice(0, 3);
  const reply = GATHERING_REPLIES.banquet.find((r) => r.label.startsWith("Start a game"))!;
  const t = buildLocalGatheringTurn(guests, "banquet", reply.prompt, "right", null, [], 1);
  const leads = REPLY_REACTIONS.secrets.lead.map((l) => l.replace(/\{other\}/g, ""));
  assert.ok(leads.some((l) => t.turn.beats[0].text.replace(new RegExp(guests[1].name, "g"), "").startsWith(l.slice(0, 30))), "the lead answers the secret game");
  const echoes = REPLY_REACTIONS.secrets.echo.map((l) => l.slice(0, 12));
  assert.ok(echoes.some((e) => t.turn.beats[1].text.startsWith(e)), "the second guest picks it up");
});

test("the household: a Principal Consort's wedding, then consorts with her blessing", () => {
  let s = fresh();
  const allMs = (id: string) => getCompanionMilestones(s.companions.find((c) => c.id === id)!).map((m) => m.id);
  s.companions = s.companions.map((c) =>
    ["linyue", "waner", "sutang"].includes(c.id) ? { ...c, recruited: true, affection: 95, trust: 90, completedMilestones: allMs(c.id) } : c
  );
  for (const id of Object.keys(WEDDING_LINES)) {
    const l = WEDDING_LINES[id];
    assert.ok(l.proposal && l.vow && l.night && l.morning && l.consortVow, `${id} has every line`);
    for (const k of ["bless", "grudging", "object"] as const) assert.ok(l.blessing[k].includes("{consort}"), `${id} ${k} names the consort`);
  }
  assert.deepEqual(eligibleBrides(s).map((c) => c.id).sort(), ["linyue", "sutang", "waner"]);
  s = propose(s, "linyue")!;
  assert.equal(getHousehold(s).wedding?.step, "proposed");
  assert.equal(prepare(s), null, "the preparations must be paid");
  s = { ...s, stones: 1e7, herbs: { ...s.herbs, lotus: 10 }, pills: { ...s.pills, lotusIncense: 5 } };
  s = prepare(s, 1000)!;
  assert.equal(holdWedding(s, 0, 2000), null, "the sect needs its hours");
  assert.ok(courtReactions(s, "linyue").length > 0);
  s = holdWedding(s, 0, 1000 + 7 * 3600_000)!;
  assert.equal(getHousehold(s).principalId, "linyue");
  assert.ok(s.storyFlags.includes("wed_linyue"));
  const before = calculateEconomyRates({ ...s, household: undefined }).qiPerSec;
  assert.ok(calculateEconomyRates(s).qiPerSec > before, "the Principal Consort raises Qi");
  const r = consortReaction(s, "waner");
  s = takeConsort(s, "waner")!;
  assert.deepEqual(getHousehold(s).consorts, ["waner"]);
  assert.ok(["bless", "grudging", "object"].includes(r));
  assert.ok(!eligibleBrides(s).some((c) => c.id === "waner" || c.id === "linyue"));
});

test("her dream: every dream is whole, and one plays from telling to the celebration", () => {
  const roster = new Map(fresh().companions.map((c) => [c.id, c]));
  const ids = Object.keys(DREAMS);
  assert.equal(ids.length, 31, "all 31 women have a dream");
  for (const id of ids) {
    const d = DREAMS[id];
    const realm = getDomainCourtByCompanion(id);
    assert.equal(roster.get(id)?.gender, "female", `${id} is a woman of the roster`);
    assert.equal(d.steps.length, 5, `${id}: five chapters`);
    assert.deepEqual(d.beats.map((b) => b.stage), [0, 1, 2, 2, 3, 4, 5, 5, 5, 5], `${id}: beats in stage order`);
    assert.deepEqual(d.beats.filter((b) => b.stage === 5).map((b) => b.daysAfter ?? 0), [0, 3, 7, 14], `${id}: life after the dream`);
    assert.deepEqual(d.notes.map((n) => n.stage), [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5], `${id}: two notes per stage`);
    for (const b of d.beats) {
      assert.equal(b.options.length, 3, `${id} "${b.title}": three replies`);
      assert.equal(new Set(b.options.map((o) => o.tone)).size, 3, `${id} "${b.title}": three tones`);
    }
    const courts = d.steps.filter((x) => x.need.kind === "court").length;
    if (realm) {
      assert.equal(courts, 2, `${id}: a sovereign's dream needs her court twice`);
      assert.equal(d.courtGreetings?.length, 6, `${id}: six court greetings`);
      assert.deepEqual(d.homeNotes?.map((n) => n.stage), [0, 1, 2, 3, 4, 5], `${id}: notes for when she lives at Cloudpeak`);
      assert.ok((realm.wedding.morning ?? "").length > 300, `${id}: a written morning after the wedding`);
    } else assert.equal(courts, 0, `${id}: a sect woman has no court`);
    assert.ok(["qi", "power", "gather"].includes(d.celebration.boon), `${id}: a known boon`);
    for (let i = 0; i < 5; i++) {
      const st = d.steps[i];
      if (st.need.kind === "materials") assert.ok(RESOURCE_LIST.some((r) => r.category === (st.need as { category: string }).category), `${id}: materials exist`);
    }
  }

  const play = (id: string) => {
    let s = fresh();
    const realm = getDomainCourtByCompanion(id);
    s.companions = s.companions.map((c) =>
      c.id === id ? { ...c, recruited: true, affection: 95, trust: 90, completedMilestones: getCompanionMilestones(c).map((m) => m.id) } : c
    );
    const her = () => s.companions.find((c) => c.id === id)!;
    assert.equal(dreamReady(s, her()), false, `${id}: not before her tale is told`);
    s.storyFlags = [...s.storyFlags, `bond_${id}_complete`];
    assert.ok(dreamReady(s, her()), `${id}: ready once the tale is told`);
    let t = 1_000_000;
    s = tellDream(s, id, t)!;
    assert.ok(nextDreamBeat(s, her(), new Set(), t), `${id}: a first everyday beat`);
    const rich = (x: GameState): GameState => ({
      ...x,
      stones: 1e12,
      realmIndex: 13,
      resources: Object.fromEntries(RESOURCE_LIST.map((r) => [r.key, 9999])) as GameState["resources"],
      buildings: Object.fromEntries(Object.keys(x.buildings).map((k) => [k, 12])),
      currentLocationId: realm?.realmId ?? x.currentLocationId,
    });
    s = rich(s);
    assert.ok(dreamNeed(s, id, 0, t)?.ok, `${id}: the first chapter can be done at once`);
    for (let i = 0; i < 5; i++) {
      if (i > 0) assert.equal(advanceDream(s, id, t + 3600_000), null, `${id}: chapters are days apart`);
      t += i > 0 ? 41 * 3600_000 : 0;
      s = rich(advanceDream(s, id, t)!);
      assert.equal(dreamProgress(s, id).step, i + 1);
    }
    assert.ok(dreamProgress(s, id).done, `${id}: it comes true`);
    assert.ok(s.storyFlags.includes(`dream_${id}_done`));
    const before = calculateEconomyRates({ ...s, dreams: {} });
    const after = calculateEconomyRates(s);
    const b = DREAMS[id].celebration.boon;
    if (b === "qi") assert.ok(after.qiPerSec > before.qiPerSec, `${id}: the gift raises Qi`);
    if (b === "power") assert.ok(after.playerPower > before.playerPower, `${id}: the gift raises Power`);
    const done = new Set(DREAMS[id].beats.slice(0, 7).map((_, k) => `${id}_dream_b${k}`));
    assert.equal(nextDreamBeat(s, her(), done, t + 3600_000), null, `${id}: the next beat waits three days`);
    assert.ok(nextDreamBeat(s, her(), done, t + 4 * 86400_000), `${id}: ...and then comes`);
  };
  play(ids.find((id) => !getDomainCourtByCompanion(id))!);
  play(ids.find((id) => getDomainCourtByCompanion(id))!);

  installDreams();
  const someId = ids[0];
  assert.ok((REACH_OUTS[someId] ?? []).some((n) => n.priority && n.flag === `dream_${someId}_told`), "her messages follow the dream");
});

test("the dark theme covers every hard-coded colour class", () => {
  const r = spawnSync("npx", ["tsx", "scripts/dark-theme.ts", "--check"], { encoding: "utf8" });
  assert.equal(r.status, 0, `${r.stderr || r.stdout}`.trim());
});

test("the ending leads to the epilogue", () => {
  const s = fresh();
  assert.ok(!getNextSteps(s).some((x) => x.id === "epilogue"));
  s.storyFlags = [...s.storyFlags, "ending_pen_broken"];
  assert.equal(getNextSteps(s)[0].id, "epilogue", "the epilogue comes first once the ending is written");
  s.epilogueSeen = true;
  assert.ok(!getNextSteps(s).some((x) => x.id === "epilogue"));
});

test("Seek Fate draws: three, spent one at a time, one back every few hours", () => {
  const t0 = 1_000_000_000_000;
  let s = defaultState();
  assert.equal(fateCharges(s, t0).have, FATE_TUNING.max);
  for (let i = 0; i < FATE_TUNING.max; i++) s = spendFate(s, t0);
  assert.equal(fateCharges(s, t0).have, 0);
  assert.equal(spendFate(s, t0), s, "no draw left: unchanged");
  const back = t0 + FATE_TUNING.regenHours * 3600_000;
  assert.equal(fateCharges(s, back).have, 1);
  assert.equal(fateCharges(s, t0 + 10 * FATE_TUNING.regenHours * 3600_000).have, FATE_TUNING.max, "capped");
});

test("numbers in the UI: plain under 1,000, compact from there, never rounding up", () => {
  assert.equal(formatNum(999), "999");
  assert.equal(formatNum(1000), "1K");
  assert.equal(formatNum(1234), "1.23K");
  assert.equal(formatNum(12_560), "12.5K");
  assert.equal(formatNum(999_999), "999K");
  assert.equal(formatNum(1_250_000), "1.25M");
  assert.equal(formatNum(3_100_000_000), "3.1B");
  assert.equal(formatNum(1200, { fixed: true }), "1.20K");
  assert.equal(formatNum(-1500), "-1.5K");
});

test("garden mandate: an S-rank master close to you harvests and replants, also over time away", () => {
  const s0 = defaultState();
  const sig = HALL_SIGNATURE_COMPANIONS.herb_terrace;
  const id = sig.tierS[0];
  const comps = s0.companions.map((c) => (c.id === id ? { ...c, recruited: true, affection: 100, trust: 100, awe: 100 } : c));
  const plots = s0.plots.map((p) => ({ ...p, crop: "grass" as const, endTime: 1, watered: true }));
  let s: GameState = {
    ...s0,
    companions: comps,
    companionQuests: { ...(s0.companionQuests ?? {}), [id]: 5 },
    buildings: { ...s0.buildings, herb_terrace: GARDEN_MANDATE.minTerrace },
    buildingMasters: { herb_terrace: { companionId: id, mode: "asked" as const, assignedDay: 1 } },
    seeds: { ...s0.seeds, grass: 500 },
    plots,
    gardenMandate: { seeds: ["grass"] },
  };
  assert.equal(mandateStatus(s).ok, true, JSON.stringify(mandateStatus(s).needs));
  const before = s.herbs.grass ?? 0;
  s = stepGatheringAndStewards(s, 12 * 3600_000, false);
  assert.ok((s.herbs.grass ?? 0) > before, "herbs harvested");
  assert.ok(s.plots.some((p) => p.crop === "grass" && p.endTime > Date.now() - 1000), "replanted");
  // Out of seeds: she buys them with stones.
  const broke = stepGatheringAndStewards({ ...s, seeds: { ...s.seeds, grass: 0 }, plots: s.plots.map((p) => ({ ...p, crop: null, endTime: 0 })), stones: 1000 }, 60_000, true);
  assert.ok(broke.stones < 1000, "bought seeds with stones");
  assert.ok(broke.plots.some((p) => p.crop === "grass" && p.endTime > Date.now()), "replanted from bought seeds");
  // Without the S-rank master (and no Keeper) nothing is tended.
  const off = { ...s, buildingMasters: {} };
  assert.equal(mandateStatus(off).ok, false);
  assert.equal(gardenPlan(off).tends, false);
  const ripe = { ...off, plots: off.plots.map((p) => ({ ...p, crop: "grass" as const, endTime: 1 })) };
  assert.deepEqual(stepGatheringAndStewards(ripe, 3600_000, false).plots, ripe.plots, "an unkept garden stays as it is");
});

test("a Garden Keeper plants the lowest stock among the seeds held, with no list and no Terrace level", () => {
  const s0 = fresh();
  const keeper = s0.companions[0].id;
  const open = (extra: Partial<GameState>): GameState => ({
    ...s0,
    companions: s0.companions.map((c) => (c.id === keeper ? { ...c, recruited: true } : c)),
    skillXp: { ...s0.skillXp, farming: XP_TABLE[60] },
    buildings: { ...s0.buildings, herb_terrace: 5 },
    stewards: { ...s0.stewards, garden: keeper },
    plots: s0.plots.map((p) => ({ ...p, crop: "grass" as const, endTime: 1, watered: true })),
    herbs: { ...s0.herbs, grass: 9000, lotus: 4000, orchid: 0, ginseng: 0, goldmillet: 0 },
    seeds: { ...s0.seeds, grass: 50, lotus: 50, orchid: 0, ginseng: 40, goldmillet: 40, frostplum: 0 },
    stones: 5000,
    ...extra,
  });
  const s = open({});
  assert.equal(gardenPlan(s).plan, "low", "no setup: lowest stock leads");
  assert.equal(gardenPlan(s).buys, false, "a Keeper spends no stones");
  assert.deepEqual(plantingOrder(s).slice(0, 2).sort(), ["ginseng", "goldmillet"], "the crops at no stock come first");
  const after = stepGatheringAndStewards(s, 60_000, true);
  const planted = after.plots.filter((p, i) => i < 9 && p.crop).map((p) => p.crop);
  assert.equal(planted.length, 9, "every open plot replanted");
  assert.ok(planted.includes("ginseng") && planted.includes("goldmillet"), `both empty crops planted (${planted.join(",")})`);
  assert.ok(!planted.includes("orchid"), "no seed, no stones spent: orchid is not planted");
  assert.equal(after.stones, s.stones, "the Keeper buys nothing");
  assert.ok(planted.filter((c) => c === "grass").length <= 1, "the fullest crop is left for last");
  // A list or the one selected seed, when you want them.
  const listed = stepGatheringAndStewards(open({ gardenMandate: { seeds: ["lotus", "ginseng"], plan: "list" } }), 60_000, true);
  assert.deepEqual([...new Set(listed.plots.filter((p) => p.crop).map((p) => p.crop))].sort(), ["ginseng", "lotus"]);
  const one = stepGatheringAndStewards(open({ gardenMandate: { seeds: [], plan: "one" }, selectedSeed: "lotus" }), 60_000, true);
  assert.ok(one.plots.filter((p, i) => i < 9).every((p) => p.crop === "lotus"), "one seed: the selected one");
  // An older save with a list already handed over keeps it; an empty list falls back to the lowest stock.
  assert.equal(gardenPlan(open({ gardenMandate: { seeds: ["lotus"] } })).plan, "list");
  assert.equal(gardenPlan(open({ gardenMandate: { seeds: [], plan: "list" } })).plan, "low");
  // Away for hours, the Keeper keeps the rotation going.
  const away = stepGatheringAndStewards(s, 6 * 3600_000, false);
  assert.ok((away.herbs.ginseng ?? 0) > 0 && (away.herbs.goldmillet ?? 0) > 0, "the empty crops came in while away");
});

test("every Archive collection item has a description", () => {
  const missing = [
    ...ALL_TOOLS.filter((t) => !t.desc).map((t) => t.id),
    ...Object.entries(ALL_RESOURCES).filter(([, r]) => !r?.desc).map(([k]) => k),
    ...ALL_DISHES.filter((d) => !d.desc).map((d) => d.id),
    ...ALL_PETS.filter((p) => !p.desc).map((p) => p.id),
  ];
  assert.deepEqual(missing, []);
});

test("a purchase is noticed; idle income and free gains are not", () => {
  const s0 = fresh();
  const recipe = FORGE_RECIPES[0].id;
  const bought = { ...s0, stones: s0.stones - 50, unlockedRecipes: [...s0.unlockedRecipes, recipe], resources: { ...s0.resources, copper_ore: (s0.resources.copper_ore ?? 0) + 3 } };
  const got = acquisitionsBetween(s0, bought);
  assert.ok(got.some((a) => a.type === "learned" && a.recipeId === recipe), JSON.stringify(got));
  assert.ok(got.some((a) => a.type === "item" && a.key === "copper_ore" && a.qty === 3), JSON.stringify(got));
  // Income and drops with nothing spent: no moment.
  assert.deepEqual(acquisitionsBetween(s0, { ...s0, stones: s0.stones + 100, resources: { ...s0.resources, copper_ore: 9 } }), []);
});

test("a message that refers to someone not yet met waits (by name, in its thought, or by epithet)", () => {
  const s0 = fresh();
  const notMet = s0.companions.find((c) => c.id === "qingxue")!;
  assert.equal(notMet.recruited, false);
  assert.equal(passesGate(s0, "waner", { needs: ["qingxue"] }), false);
  const met = { ...s0, companions: s0.companions.map((c) => (c.id === "qingxue" ? { ...c, recruited: true } : c)) };
  assert.equal(passesGate(met, "waner", { needs: ["qingxue"] }), true);
  // Her own tale and the main story.
  assert.equal(passesGate(s0, "waner", { minTale: 2 }), false);
  assert.equal(passesGate({ ...s0, companionQuests: { waner: 2 } }, "waner", { minTale: 2, maxTale: 2 }), true);
  assert.equal(passesGate({ ...s0, companionQuests: { waner: 3 } }, "waner", { maxTale: 2 }), false);
  assert.equal(passesGate({ ...s0, storyFlags: ["b"] }, "waner", { notFlag: ["a", "b"] }), false);
});


// ----------------------------------------------------------------------------- companion pacing
async function pacingTests() {
  await loadCompanionTalks();
  const heard = (id: string, n: number) => ({
    [id]: { lastCompletedEpisodeDay: 1, completedEpisodes: Array.from({ length: n }, (_, i) => `${id}_t${String(i + 1).padStart(2, "0")}`) },
  });
  test("her book: every companion has one, scenes in order, your replies, her notes, times kept from now on", () => {
    const s0 = fresh();
    for (const c of s0.companions) {
      const b = COMPANION_BOOKS[c.id];
      assert.ok(b, `no book prose for ${c.id}`);
      assert.ok(b.title && b.prologue && b.epilogue && b.parts.length === 6 && b.parts.every((p) => p.title && p.text), `book prose for ${c.id} is incomplete`);
    }
    const t01 = COMPANION_TALKS.linyue.find((t) => t.id === "linyue_t01")!;
    const picks = t01.stages.map((st) => st.options[0].id);
    const ly = (st: typeof s0, ms: string[]) => ({ ...st, companions: st.companions.map((c) => (c.id === "linyue" ? { ...c, completedMilestones: ms } : c)) });
    const s1 = {
      ...ly(s0, ["linyue_m1"]),
      companionStoryProgress: { linyue: { lastCompletedEpisodeDay: 1, completedEpisodes: ["linyue_t01", "linyue_m01"] } },
      talkReplies: { linyue_t01: picks },
      visitLog: { linyue: [{ text: "A note under the teacup.", at: 5 }] },
    } as typeof s0;
    const lin = s1.companions.find((c) => c.id === "linyue")!;
    const book = buildCompanionBook(s1, lin);
    const chapters = book.parts.flatMap((p) => p.items.filter((x) => x.type === "chapter").map((x) => (x as { chapter: { key: string; blocks: { kind: string; text: string }[] } }).chapter));
    assert.deepEqual(chapters.map((c) => c.key), ["ep:linyue_t01", "ep:linyue_m01", "bond:linyue_m1"], "chapters out of story order");
    assert.ok(chapters[0].blocks.some((b) => b.kind === "you" && b.text === personalize(t01.stages[0].options[0].prompt)), "your reply is missing");
    const note = book.parts.flatMap((p) => p.items.flatMap((x) => (x.type === "interlude" ? x.interlude.pieces : []))).find((x) => x.kind === "quote");
    assert.ok(note?.kind === "quote" && note.text === "A note under the teacup." && note.lead, "her note is missing, or how it came");
    // From now on each new scene and note carries its time; a scene heard later reads after the older ones.
    const s2 = {
      ...s1,
      companionStoryProgress: { linyue: { lastCompletedEpisodeDay: 2, completedEpisodes: ["linyue_t01", "linyue_m01", "linyue_m02"] } },
      saidNotes: { linyue: ["Please eat."] },
    } as typeof s0;
    const rec = bookEventsBetween(s1, s2, 1000)!;
    assert.equal(rec.bookLog?.linyue?.["ep:linyue_m02"], 1000, "the new moment's time was not kept");
    assert.equal(rec.bookNotes?.linyue?.[0]?.text, "Please eat.", "her new note was not kept");
    assert.equal(bookEventsBetween(s2, s2), null, "nothing happened, yet something was recorded");
    const book2 = buildCompanionBook({ ...s2, ...rec }, lin);
    const keys2 = book2.parts.flatMap((p) => p.items.filter((x) => x.type === "chapter").map((x) => (x as { chapter: { key: string } }).chapter.key));
    assert.equal(keys2.at(-1), "ep:linyue_m02", "the timed moment should come last");
    // The book's records survive a save and a load.
    const back = normalizeState(JSON.parse(JSON.stringify({ ...s2, ...rec })));
    assert.equal(back.bookLog?.linyue?.["ep:linyue_m02"], 1000, "book times lost on load");
    assert.deepEqual(back.talkReplies?.linyue_t01, picks, "talk replies lost on load");
  });

  test("her book, as you live it: a rift and its mending, her court, gatherings, days together, pair tales, her own look", () => {
    // Every companion: a rift, its mending, every tie the scenes call for, and a readable ink in both themes.
    const lum = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const contrast = (a: string, b: string) => {
      const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
      return (x + 0.05) / (y + 0.05);
    };
    const s0 = fresh();
    for (const c of s0.companions) {
      const e = COMPANION_BOOK_EXTRAS[c.id];
      assert.ok(e?.rift && e.mended, `book extras missing for ${c.id}`);
      // Every book has its own ink, ornament and seal; the realm maidens' have pages of their own too.
      assert.ok(e.design, `${c.id}'s book has no look of its own`);
      if (REALM_MAIDENS.includes(c.id)) assert.ok(BOOK_THEMES[c.id], `${c.id}'s book has no pages of its own`);
      if (e.design) assert.ok(e.design.glyph && e.design.motif && contrast(e.design.accent, "#f4ecdc") >= 4.5 && contrast(e.design.accentDark, "#1b1712") >= 4.5, `${c.id}'s book ink is hard to read`);
    }
    // Every story choice she reacts to is told in her book's prose.
    for (const cons of CHOICE_CONSEQUENCES)
      for (const r of cons.reactions) {
        const t = CHOICE_PASSAGES[cons.flag]?.[r.companionId];
        assert.ok(t && t.split(/[.!?…]["”’]?\s/).length >= 3, `no passage for ${r.companionId} after ${cons.flag}`);
      }
    for (const [flag, by] of Object.entries(CHOICE_PASSAGES))
      for (const who of Object.keys(by)) assert.ok(CONSEQUENCE_BY_FLAG.get(flag)?.reactions.some((r) => r.companionId === who), `a passage for ${who} after ${flag}, who has no reaction there`);
    // Her own words for gifts and gatherings, and the Chronicle told in full.
    for (const c of s0.companions) {
      const f = COMPANION_BOOK_FLAVOUR[c.id];
      assert.ok(f && f.gifts.one.length >= 2 && f.gifts.many.length >= 2, `no gift lines for ${c.id}`);
      for (const t of f.gifts.one) assert.equal(t.split("{item}").length, 2, `${c.id}: one {item} per gift line`);
      for (const t of f.gifts.many) assert.equal(t.split("{items}").length, 2, `${c.id}: one {items} per gift line`);
      const occ = c.gender === "male" ? ["banquet", "hotspring", "council"] : ["banquet", "hotspring", "council", "tryst"];
      assert.deepEqual(Object.keys(f.gatherings).sort(), occ.sort(), `${c.id}'s gathering openers`);
    }
    assert.ok(CHRONICLE_BOOK.prologue, "the Chronicle has no prologue");
    for (const ch of MAIN_STORY_CHAPTERS) {
      assert.ok(CHRONICLE_BOOK.chapters[ch.id]?.opening && CHRONICLE_BOOK.chapters[ch.id]?.closing, `the Chronicle's ${ch.id} has no opening or closing`);
      for (const b of ch.beats) {
        assert.ok(CHRONICLE_BOOK.beats[b.id], `the Chronicle does not tell ${b.id}`);
        (b.choices ?? []).forEach((_, i) => assert.ok(CHRONICLE_BOOK.choices[`${b.id}:${i}`], `the Chronicle does not tell choice ${b.id}:${i}`));
      }
    }
    const tieNeeded = new Set<string>();
    for (const a of PAIR_ARCS) tieNeeded.add(`${a.a}>${a.b}`).add(`${a.b}>${a.a}`);
    for (const k of tieNeeded) {
      const [a, b] = k.split(">");
      assert.ok(COMPANION_BOOK_EXTRAS[a]?.ties?.[b], `no tie for ${a} about ${b}`);
    }

    // Lin Yue: a choice that hurts her, three things you do to win her back, then making amends.
    const hurt = CHOICE_CONSEQUENCES.find((x) => x.reactions.some((r) => r.companionId === "linyue" && r.strain && r.affection < 0))!;
    let s = { ...s0, companions: s0.companions.map((c) => (c.id === "linyue" || c.id === "sutang" ? { ...c, recruited: true, affection: 60, trust: 60 } : c)) } as GameState;
    s = applyChoiceConsequence(s, hurt.flag, 1000);
    assert.ok(s.companions.find((c) => c.id === "linyue")!.strained, "the choice should strain her");
    s = addMendProgress(s, "linyue", "lovedGift", 2000);
    s = addMendProgress(s, "linyue", "talk", 3000);
    for (let d = 1; !mendReady(s.companions.find((c) => c.id === "linyue")!) && d < 20; d++) {
      s = addMendProgress(s, "linyue", "talk", 3000 + d * 86_400_000);
      s = addMendProgress(s, "linyue", "gathering", 3000 + d * 86_400_000);
    }
    s = mendBond(s, "linyue", 0, 5_000_000_000);
    assert.equal(s.companions.find((c) => c.id === "linyue")!.strained, undefined, "amends should end the rift");
    // A court scene with Su Tang, then a gathering, then a day together.
    s = journal(journal(s, "linyue", { k: "court", otherId: "sutang", kind: "tea", title: "Osmanthus", summary: "Cakes and rumours.", lines: [{ who: "sutang", name: "Su Tang", text: "Eat." }, { who: "linyue", name: "Lin Yue", text: "What's the third?" }], you: "Sit down.", outcome: "She laughs.", at: 6_000_000_000 }), "sutang", { k: "court", otherId: "linyue", kind: "tea", title: "Osmanthus", summary: "Cakes and rumours.", outcome: "She laughs.", at: 6_000_000_000 });
    s = journalGathering({ ...s, gathering: { invitedIds: ["linyue", "sutang"], occasion: "council", turns: [{ id: "t", playerLine: "Speak freely.", beats: [{ id: "b", speakerId: "sutang", speakerName: "Su Tang", text: "Then I will." }], timestamp: 1 }], followUpChoices: [] } }, 7_000_000_000);
    s = spendTime({ ...s, gathering: null }, "linyue", "tea", 0, 8_000_000_000);
    const lin = s.companions.find((c) => c.id === "linyue")!;
    const book = buildCompanionBook(s, lin);
    const chapters = book.parts.flatMap((p) => p.items.flatMap((x) => (x.type === "chapter" ? [x.chapter] : [])));
    const labels = chapters.map((c) => c.label);
    assert.deepEqual(labels.slice(-5), ["A rift", "Making amends", "The inner court · with Su Tang", "A council of the court", "A day together"], `book order: ${labels.join(" / ")}`);
    const mend = chapters.find((c) => c.variant === "mend")!;
    assert.ok(/^It took a gift, .*talks and .*evening/.test(mend.blocks[0].text), `what it took: ${mend.blocks[0].text}`);
    assert.ok(mend.blocks.some((b) => b.text === personalize(COMPANION_BOOK_EXTRAS.linyue.mended)), "her mending passage is missing");
    const court = chapters.find((c) => c.variant === "court")!;
    assert.equal(court.blocks[0].text, personalize(COMPANION_BOOK_EXTRAS.linyue.ties.sutang), "the tie should open her first scene with Su Tang");
    assert.ok(court.blocks.some((b) => b.kind === "say" && b.name === "Su Tang") && court.blocks.some((b) => b.kind === "her"), "court lines: hers and Su Tang's");
    assert.ok(book.design && !book.cover, "Lin Yue's book has her ink but the shared pages");
    const rift = chapters.find((c) => c.variant === "rift")!;
    assert.equal(rift.blocks[0].text, personalize(CHOICE_PASSAGES[hurt.flag].linyue), "the rift opens with how she took it");
    const yx = s.companions.find((c) => c.id === "yunxi")!;
    const yb = buildCompanionBook(s, yx);
    assert.ok(yb.design?.glyph, "a realm maiden's book has her own look");
    // Her word after your breakthrough: told with the moment it answered, once.
    let sw = queueReactions({ ...s, companions: s.companions.map((c) => (c.id === "linyue" ? c : { ...c, recruited: false })) }, "breakthrough", 9_000_000_000, 1);
    sw = { ...sw, reactionDay: {} };
    const pieces = buildCompanionBook(sw, sw.companions.find((c) => c.id === "linyue")!).parts.flatMap((p) => p.items.flatMap((x) => (x.type === "interlude" ? x.interlude.pieces : [])));
    const word = sw.saidNotes?.linyue?.at(-1);
    if (word) {
      const told = pieces.filter((x) => x.kind === "quote" && x.text === personalize(word));
      assert.equal(told.length, 1, "her word should be told once");
      assert.ok(told[0].kind === "quote" && /breakthrough/.test(told[0].lead ?? ""), `how her word came: ${told[0].kind === "quote" ? told[0].lead : ""}`);
    }
    // The pair tale: each step you took with another companion, with your choice.
    const arc = PAIR_ARCS.find((a) => a.a === "linyue" || a.b === "linyue")!;
    const sa = { ...s, pairArcs: { [arc.id]: { step: 1, lastAt: 1, choices: [0] } } } as GameState;
    const arcCh = buildCompanionBook(sa, lin).parts.flatMap((p) => p.items.flatMap((x) => (x.type === "chapter" ? [x.chapter] : []))).find((c) => c.key === `arc:${arc.id}:0`);
    assert.ok(arcCh?.blocks.some((b) => b.kind === "you" && b.text === arc.steps[0].choices[0].label), "the pair tale's step and your choice");
    // The journal survives a save and a load.
    const back = normalizeState(JSON.parse(JSON.stringify(s)));
    assert.equal(back.bookJournal?.linyue?.length, s.bookJournal?.linyue?.length, "journal lost on load");
  });

  test("her book reads as one novel: datelines in the world's seasons, bridges across the days, never twice", () => {
    const H = 3_600_000;
    const D = 24 * H;
    // A long book: a few untimed chapters, then timed ones two days and more apart across many seasons.
    const chs: { key: string; at?: number; part: number; variant?: string }[] = [{ key: "old1", part: 0 }, { key: "old2", part: 0 }];
    for (let i = 0; i < 70; i++) chs.push({ key: `c${i}`, at: seasonWeekTime(Math.floor(i / 3), 1 + (i % 3) * 3), part: Math.min(5, Math.floor(i / 12)), variant: i === 30 ? "rift" : i === 33 ? "mend" : undefined });
    chs.push({ key: "same", at: (chs.at(-1)!.at as number) + H, part: 5 });
    const both = [false, true].map((he) => spineOf(chs, { id: "linyue", he, name: "Lin Yue", epoch: chs[2].at }));
    for (const spine of both) {
      // Untimed chapters get neither a dateline nor a bridge; every timed one has a dateline.
      assert.ok(!spine.get("old1") && !spine.get("old2"), "an untimed chapter was dated or bridged");
      assert.ok(chs.filter((c) => c.at).every((c) => spine.get(c.key)?.dateline), "a timed chapter has no dateline");
      assert.ok(!spine.get("c0")?.bridge, "the first timed chapter after untimed ones should have no bridge");
      assert.match(spine.get("c0")!.dateline!, /^Winter of the first year · the \w+ day$/, "the first dateline");
      assert.match(spine.get("same")!.dateline!, /same day|^Later|^That same|^Still|^Before/, "a later chapter of the same day");
      assert.ok(!spine.get("same")!.bridge, "no bridge within a day");
      // Bridges come across turned seasons and gaps of days, and never repeat within a book.
      const bridges = [...spine.values()].map((m) => m.bridge).filter(Boolean) as string[];
      assert.ok(bridges.length >= 40, `too few bridges: ${bridges.length}`);
      assert.equal(new Set(bridges).size, bridges.length, "a bridge repeats within one book");
      for (const b of bridges) assert.ok(!/\{\w+\}/.test(b), `a placeholder left in a bridge: ${b}`);
      // The same book always reads the same.
      assert.deepEqual([...spineOf(chs, { id: "linyue", he: spine === both[1], name: "Lin Yue", epoch: chs[2].at })], [...spine], "the spine is not deterministic");
    }
    assert.ok([...both[1].values()].every((m) => !/\b(she|her)\b/i.test(m.bridge ?? "")), "a sworn brother's bridge says she");
    // Every pool has many lines, none twice.
    const all = [...Object.values(BOOK_BRIDGES.turn).flat(), ...BOOK_BRIDGES.seasons, ...BOOK_BRIDGES.year, ...BOOK_BRIDGES.days, ...BOOK_BRIDGES.longer, ...Object.values(BOOK_BRIDGES.band).flat(), ...BOOK_BRIDGES.rift];
    assert.equal(new Set(all).size, all.length, "a bridge is written twice");
    // In a real book: timed walks across the seasons, with their pictures pasted in and the bond scene printed.
    let s = fresh();
    s = { ...s, companions: s.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true, completedMilestones: ["linyue_m1"] } : c)) } as GameState;
    for (let i = 0; i < 12; i++)
      s = journal(s, "linyue", { k: "walk", kind: "story", title: `Walk ${i}`, scene: "The trail.", you: "Walk on.", outcome: "She walked on.", art: { category: "walkstories", id: "linyue_moss_bandages", wide: true }, at: seasonWeekTime(i, 2) });
    const book = buildCompanionBook(s, s.companions.find((c) => c.id === "linyue")!);
    const chapters = book.parts.flatMap((p) => p.items.flatMap((x) => (x.type === "chapter" ? [x.chapter] : [])));
    const walks = chapters.filter((c) => c.title.startsWith("Walk "));
    assert.equal(walks.length, 12, "the walks are missing from her book");
    assert.ok(walks.every((c) => c.dateline), "a timed walk has no dateline");
    const told = walks.map((c) => c.bridge).filter(Boolean);
    assert.equal(told.length, 11, "each walk after the first should be bridged (a season turned)");
    assert.equal(new Set(told).size, told.length, "a bridge repeats in her book");
    const bond = chapters.find((c) => c.key === "bond:linyue_m1")!;
    assert.ok(!bond.at && !bond.dateline && !bond.bridge, "an untimed bond scene was dated");
    assert.equal(pictureLook("bond"), "printed");
    assert.equal(pictureLook("talk"), "pasted");
    if (bond.art) assert.ok(bond.plateNo && bond.paste === undefined, "the bond scene's painting should be a numbered plate");
    if (walks[0].art) assert.ok(walks[0].paste !== undefined && !walks[0].plateNo, "a walk's picture should be pasted in");
  });

  test("Cardinal Yin meets one fate: Hua Qian's cell and Leng Shuang's judgment exclude each other", () => {
    const s = fresh();
    const done = new Set<string>();
    const talk = (cid: string, id: string) => (COMPANION_TALKS[cid] ?? []).find((t) => t.id === id)!;
    const hq = talk("huaqian", "huaqian_life07");
    const ls = talk("lengshuang", "lengshuang_life06");
    assert.ok(hq && ls, "the two talks exist");
    const comp = (id: string) => s.companions.find((c) => c.id === id)!;
    const flagged = (f: string) => ({ ...s, storyFlags: [...s.storyFlags, f] }) as GameState;
    assert.equal(talkPassed(ls, comp("lengshuang"), flagged("huaqian_life_yin_dead"), done), "closed", "Leng Shuang found him alive after Hua Qian killed him");
    assert.equal(talkPassed(hq, comp("huaqian"), flagged("lengshuang_life_yin_frozen"), done), "closed", "Hua Qian found him in the cell after he was frozen");
    assert.equal(talkPassed(hq, comp("huaqian"), flagged("lengshuang_life_yin_judged"), done), "closed", "Hua Qian found him in the cell after he was taken to Frostveil");
    assert.notEqual(talkPassed(ls, comp("lengshuang"), flagged("huaqian_life_yin_spared"), done), "closed", "a spared Cardinal can still face Leng Shuang");
  });
  test("a bond scene waits for her talks and rests after the one before", () => {
    const s = fresh();
    const c = s.companions.find((x) => x.id === "linyue")!;
    Object.assign(c, { recruited: true, affection: 99, trust: 99, awe: 99, completedMilestones: [] });
    const [m1, m2] = getCompanionMilestones(c);
    s.companionStoryProgress = {};
    assert.equal(bondScenePace(m1, c, s), "After her next talk");
    s.companionStoryProgress = heard("linyue", 1);
    assert.equal(bondScenePace(m1, c, s), null);
    assert.equal(bondScenePace(m2, c, s), "After 2 more talks");
    s.companionStoryProgress = heard("linyue", 3);
    // An older save (no record of when) holds nothing back; a scene just shared rests.
    c.completedMilestones = [m1.id];
    assert.equal(bondScenePace(m2, c, s), null);
    const now = Date.now();
    const stamped = stampBondScenes(s, now);
    assert.deepEqual(stamped.bondSceneAt?.linyue, { count: 1, at: 0 });
    assert.equal(stampBondScenes(stamped, now), stamped, "nothing new: same state");
    // A save that already tracks scenes: a companion's first one starts the gap too (it was stamped 0, so the
    // second scene never waited).
    const tracked = stampBondScenes({ ...s, bondSceneAt: { hanfeng: { count: 0, at: 0 } } }, now);
    assert.deepEqual(tracked.bondSceneAt?.linyue, { count: 1, at: now });
    const later = { ...stamped, companions: stamped.companions.map((x) => (x.id === "linyue" ? { ...x, completedMilestones: [m1.id, m2.id] } : x)) };
    const lc = later.companions.find((x) => x.id === "linyue")!;
    const m3 = getCompanionMilestones(lc)[2];
    later.companionStoryProgress = heard("linyue", 5);
    assert.match(bondScenePace(m3, lc, later, now) ?? "", /In about 10h/, "a scene just played (not yet stamped) counts as now");
    const after = stampBondScenes(later, now - 3600_000);
    assert.equal(after.bondSceneAt?.linyue.count, 2);
    assert.match(bondScenePace(m3, lc, after, now) ?? "", /In about 9h/);
    assert.equal(bondScenePace(m3, lc, after, now - 3600_000 + BOND_PACING.sceneGapMs + 1), null);
    // He reads as his.
    const hf = s.companions.find((x) => x.id === "hanfeng")!;
    assert.equal(bondScenePace(getCompanionMilestones(hf)[0], hf, { ...s, companionStoryProgress: {} }), "After his next talk");
  });
  test("talks play strictly in order: one waiting for a co-star holds the rest until he joins or his time runs out", () => {
    const s = fresh();
    s.storyChapterIndex = 1; // Chapter 2, when both can join
    s.companions = s.companions.map((c) => (c.id === "luchen" ? { ...c, recruited: true, affection: 60, trust: 60 } : c.id === "hanfeng" ? { ...c, recruited: false } : c));
    const lc = s.companions.find((c) => c.id === "luchen")!;
    const talk = (id: string) => COMPANION_TALKS.luchen.find((t) => t.id === id)!;
    // His first two talks name Han Feng; the third doesn't, and still waits its turn.
    assert.equal(talkWaitsForCostar(talk("luchen_t01"), lc, s), true);
    assert.equal(isTalkUnlocked(talk("luchen_t01"), lc, s, new Set()), false);
    assert.equal(isTalkUnlocked(talk("luchen_t03"), lc, s, new Set()), false, "the third talk never goes ahead of the first");
    assert.equal(talkLockHint(talk("luchen_t03"), lc, s, new Set()), "after an earlier conversation");
    assert.equal(nextAuthoredTalk(lc, s), null);
    // Han Feng joins: the first talk plays next.
    const joined = { ...s, companions: s.companions.map((c) => (c.id === "hanfeng" ? { ...c, recruited: true } : c)) };
    const lcJ = joined.companions.find((c) => c.id === "luchen")!;
    assert.equal(nextAuthoredTalk(lcJ, joined)?.id, "luchen_t01");
    // He never joins: two chapters on, the talks naming him are let go for good and the next one plays.
    const late = { ...s, storyChapterIndex: 3 };
    assert.equal(talkPassed(talk("luchen_t01"), lc, { ...s, storyChapterIndex: 2 }, new Set()), null, "one chapter on, still waiting");
    assert.equal(talkPassed(talk("luchen_t01"), lc, late, new Set()), "lost");
    assert.equal(nextAuthoredTalk(lc, late)?.id, "luchen_t03");
    // The talks let go count for his bond scenes, so a missing co-star can't hold them back.
    late.companionStoryProgress = { luchen: { lastCompletedEpisodeDay: 1, completedEpisodes: ["luchen_t03"] } };
    assert.ok(mainTalksHeard(lc, late) >= 3);
    assert.equal(bondScenePace(getCompanionMilestones(lc)[1], { ...lc, completedMilestones: ["m1"] }, late), null);
    // An older save that heard a later talk first: the earlier one is passed by for good, never played after it.
    const old = { ...joined, companionStoryProgress: { luchen: { lastCompletedEpisodeDay: 1, completedEpisodes: ["luchen_t03"] } } };
    assert.equal(talkPassed(talk("luchen_t01"), lcJ, old, new Set(["luchen_t03"])), "later");
    assert.notEqual(nextAuthoredTalk(lcJ, old)?.id, "luchen_t01");
    assert.notEqual(nextAuthoredTalk(lcJ, old)?.id, "luchen_t02");
  });
  test("a playthrough with everyone recruited on time: every talk in order, none waiting on a co-star", () => {
    // Chapter by chapter, each companion joins (a sovereign: you hold court) in the first chapter she can; every
    // companion's stats are full, a sovereign weds you after bond scene 4, tales move on whenever her talks and
    // scenes are stuck, rests are skipped. Talks and bond scenes play as fast as the rules let them. No talk may play before an earlier one in its line, and none may be
    // held back by a co-star (or `waitsFor` flag) still to come.
    const base = fresh();
    const line = (id: string) => COMPANION_TALKS[id].filter((t) => !t.unlock.pastLife && !t.unlock.pastFlag);
    const flags = new Set<string>();
    const s = { ...base, fame: { ...base.fame, renown: 9999, dread: 9999 }, chatHistory: {} as GameState["chatHistory"] };
    s.companions = s.companions.map((c) => ({ ...c, recruited: false, affection: 100, trust: 100, awe: 100, completedMilestones: [] }));
    s.companionQuests = {};
    s.companionStoryProgress = {};
    const order: Record<string, string[]> = {};
    const waits: string[] = [];
    for (let k = 1; k <= 13; k++) {
      s.storyChapterIndex = k - 1; // 13: after the ending
      for (const c of s.companions) {
        if (joinChapter(c) > k) continue;
        if (c.staysInDomain) s.chatHistory[c.id] = s.chatHistory[c.id]?.length ? s.chatHistory[c.id] : [{ id: "x", role: "user", text: "", timestamp: 0 }];
        else c.recruited = true;
      }
      for (let pass = 0; pass < 4; pass++) {
        for (const c of s.companions) {
          if (!c.recruited && !(c.staysInDomain && s.chatHistory[c.id]?.length)) continue;
          const pack = getCompanionPack(c.id);
          const steps = pack?.bondQuest.steps ?? [];
          s.companionStoryProgress[c.id] ??= { lastCompletedEpisodeDay: 0, completedEpisodes: [] };
          const heard = s.companionStoryProgress[c.id].completedEpisodes;
          const ms = getCompanionMilestones(c);
          for (let guard = 0; guard < 60; guard++) {
            const done = new Set(heard);
            const t = nextAuthoredTalk(c, s, done);
            if (t) {
              heard.push(t.id);
              (order[c.id] ??= []).push(t.id);
              for (const sg of t.stages) {
                const o = sg.options.find((x) => x.setFlag && !x.req);
                if (o?.setFlag) flags.add(o.setFlag);
              }
              s.storyFlags = [...flags];
              continue;
            }
            const m = ms.find((x) => !(c.completedMilestones ?? []).includes(x.id));
            s.bondSceneAt = {};
            if (m && !bondScenePace(m, c, s) && (!m.reqTalk || done.has(m.reqTalk))) {
              c.completedMilestones = [...(c.completedMilestones ?? []), m.id];
              continue;
            }
            // A sovereign weds you (and so joins) once bond scene 4 has played.
            if (c.staysInDomain && !c.recruited && (c.completedMilestones?.length ?? 0) >= WEDDING_BOND_SCENES) {
              c.recruited = true;
              continue;
            }
            // Stuck: her tale moves on a chapter.
            const stage = s.companionQuests[c.id] ?? 0;
            const st = steps[stage];
            if (st) {
              s.companionQuests = { ...s.companionQuests, [c.id]: stage + 1 };
              if (st.setFlag) flags.add(st.setFlag);
              s.storyFlags = [...flags];
              continue;
            }
            break;
          }
        }
      }
      // Anything held back by a co-star (or a `waitsFor` flag) at the end of the chapter is a wait.
      for (const c of s.companions) {
        const done = new Set(s.companionStoryProgress[c.id]?.completedEpisodes ?? []);
        const next = line(c.id).find((t) => !done.has(t.id) && !talkPassed(t, c, s, done));
        if (next && isTalkUnlocked(next, c, s, done, true) && !isTalkUnlocked(next, c, s, done)) waits.push(`${next.id} (ch${k})`);
      }
    }
    assert.deepEqual(waits, [], "talks held back by a co-star who should have joined");
    for (const [id, heard] of Object.entries(order)) {
      const pos = heard.map((tid) => line(id).findIndex((t) => t.id === tid));
      pos.forEach((p, i) => assert.ok(i === 0 || p > pos[i - 1], `${id}: ${heard[i]} played after ${heard[i - 1]}`));
    }
    // And everyone's story is heard to the end (bar a talk closed by a choice).
    for (const c of s.companions) {
      const done = new Set<string>(s.companionStoryProgress[c.id]?.completedEpisodes ?? []);
      const left: { id: string }[] = line(c.id).filter((t) => !done.has(t.id) && !talkPassed(t, c, s, done));
      assert.deepEqual(left.map((t) => t.id), [], `${c.id}: talks never reached`);
    }
  });
  test("no companion's talks or bond scenes stall while the companions they mention are away", () => {
    // Each companion alone in the sect, stats full, story at its end, tale told, rests skipped: everything she
    // reaches with the whole roster present she reaches alone, except talks naming someone absent.
    const mainNo = (id: string, tid: string) => (new RegExp(`^${id}_t\\d+$`).test(tid) ? Number(tid.slice(id.length + 2)) : null);
    const play = (id: string, everyone: boolean) => {
      const s = fresh();
      s.storyChapterIndex = 11;
      const pack = getCompanionPack(id);
      s.storyFlags = [...(pack?.bondQuest.steps ?? []).flatMap((st) => (st.setFlag ? [st.setFlag] : [])), `bond_${id}_complete`];
      s.fame = { ...s.fame, renown: 9999, dread: 9999 };
      s.companions = s.companions.map((c) =>
        c.id === id
          ? { ...c, recruited: true, staysInDomain: false, affection: 100, trust: 100, awe: 100, completedMilestones: [] }
          : { ...c, recruited: everyone && !c.staysInDomain }
      );
      if (!everyone) s.chatHistory = {};
      s.companionQuests = { [id]: pack?.bondQuest.steps.length ?? 4 };
      s.companionStoryProgress = { [id]: { lastCompletedEpisodeDay: 0, completedEpisodes: [] } };
      const c = s.companions.find((x) => x.id === id)!;
      const ms = getCompanionMilestones(c);
      const heard = s.companionStoryProgress[id].completedEpisodes;
      for (let guard = 0; guard < 120; guard++) {
        const done = new Set(heard);
        const t = nextAuthoredTalk(c, s, done);
        if (t && mainNo(id, t.id) !== null) {
          heard.push(t.id);
          for (const st of t.stages) {
            const o = st.options.find((x) => x.setFlag);
            if (o?.setFlag && !s.storyFlags.includes(o.setFlag)) s.storyFlags.push(o.setFlag);
          }
          continue;
        }
        const m = ms.find((x) => !(c.completedMilestones ?? []).includes(x.id));
        s.bondSceneAt = {};
        if (m && !bondScenePace(m, c, s) && (!m.reqTalk || done.has(m.reqTalk))) {
          c.completedMilestones = [...(c.completedMilestones ?? []), m.id];
          continue;
        }
        if (t) {
          heard.push(t.id);
          continue;
        }
        break;
      }
      return { s, c, heard: new Set(heard) };
    };
    for (const id of Object.keys(COMPANION_TALKS)) {
      if (!COMPANION_TALKS[id].some((t) => mainNo(id, t.id) !== null)) continue;
      const all = play(id, true);
      const alone = play(id, false);
      assert.ok((alone.c.completedMilestones ?? []).length >= (all.c.completedMilestones ?? []).length, `${id}: bond scenes stall without co-stars`);
      for (const t of COMPANION_TALKS[id]) {
        if (mainNo(id, t.id) === null || !all.heard.has(t.id) || alone.heard.has(t.id)) continue;
        assert.ok(talkWaitsForCostar(t, alone.c, alone.s), `${id}: ${t.id} stalls although it names no one absent`);
      }
    }
  });
  test("each chapter of a tale opens near its peers: no item gate far above the chapter's median", () => {
    // A step's gate is the craft level its hardest item needs (a realm counts as 7 levels, a hall level adds 7):
    // game/taleGates.ts. Companions are compared with those who join in the same stretch of the story, and
    // anything a player can reach by that story chapter (Lv.7 per chapter) never counts as late.
    const rows = Object.values(COMPANION_PACKS).flatMap((p) =>
      p.bondQuest.steps.map((st, i) => ({ id: p.id, ch: p.chapter, band: taleBand(p.chapter), step: i, ...taleStepGate(st) }))
    );
    const median = (a: number[]) => {
      const v = [...a].sort((x, y) => x - y);
      return v.length % 2 ? v[v.length >> 1] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2;
    };
    for (const r of rows) {
      const peers = rows.filter((q) => q.band === r.band && q.step === r.step);
      if (peers.length < 3) continue;
      const m = median(peers.map((q) => q.level));
      assert.ok(r.level <= m + 14 || r.level <= 7 * r.ch, `${r.id} Tale ${r.step + 1}: Lv.${r.level} for ${r.hardest} (chapter median ${m})`);
    }
  });
  test("a tale chapter waits out a rest after the last, which runs while you're away; old saves start rested", () => {
    const s = fresh();
    const h = 3_600_000;
    const t0 = 1_900_000_000_000;
    // No chapter finished yet: nothing to wait for.
    assert.equal(taleRestLeft({ ...s, companionQuests: {} }, "linyue", t0), 0);
    // Tale I done at t0: Tale II opens 8 hours later, counted from the stamp alone (no ticks needed while offline).
    const done1 = { ...s, companionQuests: { linyue: 1 }, taleFinishedAt: { linyue: t0 } };
    assert.equal(taleRestLeft(done1, "linyue", t0), 8 * h);
    assert.equal(taleRestLabel(done1, "linyue", t0 + 3 * h), "Tale II · in 5h");
    assert.ok(taleRestLeft(done1, "linyue", t0 + 8 * h - 1) > 0, "not a moment before");
    assert.equal(taleRestLeft(done1, "linyue", t0 + 8 * h), 0);
    assert.equal(taleRestLabel(done1, "linyue", t0 + 8 * h), null);
    assert.ok(taleRestMs(4) > taleRestMs(1), "later chapters rest longer");
    // The request shows the wait and can't be handed over during it, whatever is in the bag.
    const now = Date.now();
    const resting = { ...done1, taleFinishedAt: { linyue: now }, companions: s.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true, affection: 100, trust: 100 } : c)) };
    const cm = getActiveBondCommissions(resting, 1e9).find((x) => x.companionId === "linyue")!;
    assert.equal(cm.canComplete, false);
    assert.equal(cm.restIn, "in 8h");
    const rested = { ...resting, taleFinishedAt: { linyue: now - 9 * h } };
    assert.equal(getActiveBondCommissions(rested, 1e9).find((x) => x.companionId === "linyue")!.restIn, undefined);
    // An older save mid-tale, with no stamps, starts rested; a stamp survives a save and load.
    const old = normalizeState(JSON.parse(JSON.stringify({ ...s, companionQuests: { linyue: 2 }, taleFinishedAt: undefined })));
    assert.equal(taleRestLeft(old, "linyue", t0), 0);
    assert.equal(normalizeState(JSON.parse(JSON.stringify(done1))).taleFinishedAt?.linyue, t0);
  });
  test("an early talk she has long outgrown is skipped, never one that records a choice", () => {
    const s = fresh();
    const c = s.companions.find((x) => x.id === "sutang")!;
    Object.assign(c, { recruited: true, affection: 99, trust: 99, completedMilestones: ["m1", "m2", "m3", "m4", "m5"] });
    const t = (id: string) => COMPANION_TALKS.sutang.find((x) => x.id === id)!;
    assert.equal(talkOutgrown(t("sutang_t03"), c, s), true, "the “who are you sweet on” talk after the crown");
    assert.equal(talkOutgrown(t("sutang_t02"), c, s), false, "a talk with a story choice still plays");
    assert.equal(talkOutgrown(t("sutang_t06"), c, s), false, "only the first meetings");
    c.completedMilestones = ["m1"];
    assert.equal(talkOutgrown(t("sutang_t03"), c, s), false, "in step: nothing skipped");
  });
  test("visits never fall back to an earlier stage, and intimate notes wait for the scene", () => {
    const s = fresh();
    const pick = (c: Companion, st: typeof s) => reachOutNotes(c, st).filter((n) => !n.priority).map((n) => n.minAffection);
    const c = { ...s.companions.find((x) => x.id === "linyue")!, recruited: true, affection: 95, trust: 80, kissCount: 0, trystCount: 0, completedMilestones: [] as string[] };
    s.storyChapterIndex = 12;
    const st = { ...s, companions: s.companions.map((x) => (x.id === c.id ? c : x)) };
    assert.ok(pick(c, st).every((b) => b < 60), `no intimate note before the kiss: ${pick(c, st)}`);
    assert.ok(pick(c, st).every((b) => b >= 30), `only her nearest bands: ${pick(c, st)}`);
    const close = { ...c, kissCount: 1, trystCount: 1, completedMilestones: ["m1", "m2", "m3", "m4"] };
    const st2 = { ...st, companions: st.companions.map((x) => (x.id === c.id ? close : x)) };
    const top = (REACH_OUTS.linyue ?? []).filter((n) => n.minAffection === 75);
    const sent = { ...st2, visitLog: { linyue: top.map((n, i) => ({ text: n.text, at: i })) } };
    const left = pick(close, sent);
    assert.ok(left.every((b) => b >= 75), `after a 75 note, never back to a lower band: ${left}`);
    // Every note of hers sent: she stays quiet rather than repeat or regress.
    const all = { ...st2, visitLog: { linyue: (REACH_OUTS.linyue ?? []).map((n, i) => ({ text: n.text, at: i })) } };
    assert.deepEqual(pick(close, all), []);
  });
  test("court pair scenes: one exchange per pair, the same whichever speaks first, intimate only after both nights", () => {
    const list = [{ id: 0 }, { id: 1 }, { id: 2, intimate: true }, { id: 3 }, { id: 4 }];
    for (const [a, b] of [["linyue", "sutang"], ["waner", "qingxue"], ["yunxi", "mingyue"]]) {
      assert.equal(pairPick(list, a, b), pairPick(list, b, a));
      assert.notEqual(pairPick(list, a, b, 0), pairPick(list, a, b, 1), "a repeat brings another exchange");
      for (let k = 0; k < 6; k++) assert.ok(!pairPick(list, a, b, k, false).intimate);
    }
    assert.equal(pulseKey("Martial Spar", "a", "b"), pulseKey("Martial Spar", "b", "a"));
    // Two women who have not shared a night with him never plan one together.
    const ids = ["linyue", "sutang"];
    const comps = fresh().companions.map((c) => (ids.includes(c.id) ? { ...c, recruited: true, affection: 80, trust: 70, trystCount: 0 } : { ...c, recruited: false, staysInDomain: false }));
    for (let i = 0; i < 60; i++) {
      const ev = generateSectPulseEvent(comps, 8, null, 3, [], {}, []);
      assert.ok(!ev?.title.startsWith("Velvet Pavilion Pact"), "a night planned before either woman's first night");
    }
  });
  test("the same gift twice in a row gets a new reply; the stage label follows the bond scenes", () => {
    const s = fresh();
    const c = { ...s.companions.find((x) => x.id === "waner")!, recruited: true };
    const key = COMPANION_GIFT_CATALOG[0].key;
    const a = evaluateTailoredGift(c, key, { ...s, giftsGiven: { waner: 3 } }).replyText;
    const b = evaluateTailoredGift(c, key, { ...s, giftsGiven: { waner: 4 } }).replyText;
    assert.notEqual(a, b);
    const w = { ...c, affection: 85, trust: 60, awe: 0, corruption: 0, kissCount: 0, trystCount: 0, completedMilestones: [] as string[] };
    assert.notEqual(computeRomanceStage(w), "Dao Companion", "no Dao Companion before a kiss");
    assert.notEqual(computeRomanceStage(w), "Entangled");
    assert.equal(computeRomanceStage({ ...w, completedMilestones: ["m1", "m2", "m3", "m4"], kissCount: 1, trystCount: 1 }), "Dao Companion");
  });
}
// ----------------------------------------------------------------------------- story goals and the slip
test("the books' own paintings and the annals of the reign are all written, and the reign is recorded", () => {
  const s0 = fresh();
  for (const c of s0.companions) {
    const ps = BOOK_PLATES[c.id] ?? [];
    const want = c.gender === "male" ? 7 : REALM_MAIDENS.includes(c.id) ? 13 : 12;
    assert.ok(ps.length >= want, `${c.id}: ${ps.length} paintings in the book, want ${want}`);
    assert.deepEqual(ps.map((p) => p.n), ps.map((_, i) => i + 1), `${c.id}: paintings numbered in order`);
    for (const p of ps) {
      assert.ok(p.part >= 0 && p.part <= 5, `${c.id}_${p.n}: part ${p.part}`);
      assert.ok(p.title && p.caption, `${c.id}_${p.n}: title and caption`);
      assert.ok(BOOK_PLATE_PROMPTS[bookPlateId(c.id, p.n)], `${c.id}_${p.n}: no prompt for Gemini`);
      if (p.after) assert.match(p.after, /^(open|wed|(bond|tale|court|dream|kiss|night|joint|tryst):\d+)$/, `${c.id}_${p.n}: anchor ${p.after}`);
    }
    assert.ok(ps.some((p) => p.after === "open"), `${c.id}: a frontispiece`);
    if (c.gender !== "male") for (const a of ["kiss:1", "night:1", "night:2", "wed"]) assert.ok(ps.some((p) => p.after === a), `${c.id}: a painting after ${a}`);
    else assert.ok(!ps.some((p) => p.kind === "intimate" || /^(kiss|night)/.test(p.after ?? "")), `${c.id}: brotherhood only`);
    assert.ok(ANNALS.arrival[c.id], `no annal for ${c.id}'s arrival`);
  }
  const beats = new Set(MAIN_STORY_CHAPTERS.flatMap((c) => c.beats.map((b) => b.id)));
  assert.ok(CHRONICLE_PLATES.some((p) => p.id === "prologue"), "the Chronicle's prologue painting");
  for (const p of CHRONICLE_PLATES) {
    assert.ok(p.id === "prologue" || (p.beatId && beats.has(p.beatId)), `Chronicle painting ${p.id}: beat ${p.beatId}`);
    assert.ok(BOOK_PLATE_PROMPTS[chroniclePlateId(p)], `Chronicle painting ${p.id}: no prompt`);
  }
  for (const id of [...REALM_MAIDENS, "chronicle"]) assert.ok(BOOK_PLATE_PROMPTS[`${id}_page`] && BOOK_PLATE_PROMPTS[`${id}_page_dark`], `${id}: painted page prompts`);
  for (const r of REALM_TARGETS) assert.ok(ANNALS.conquest[r.id], `no annal for the conquest of ${r.id}`);
  for (const p of AUDIENCES) p.rulings.forEach((_, i) => assert.ok(ANNALS.ruling[`${p.id}:${i}`], `no annal for ruling ${p.id}:${i}`));
  for (const o of OFFICES) assert.ok(ANNALS.office[o.id]?.includes("{who}"), `office ${o.id}: an annal with {who}`);
  for (let i = 1; i < REALMS.length; i++) assert.ok(ANNALS.realm[String(i)], `no annal for realm ${i}`);
  assert.ok(ANNALS.wedding.principal.length >= 2 && ANNALS.wedding.consort.length >= 2, "wedding annals");
  // An old save starts its annals with what it holds and no events; what comes after is recorded with its time.
  const seeded = syncReign(s0, 1000);
  assert.deepEqual(seeded.reign?.events, [], "nothing recorded for what came before");
  assert.equal(syncReign(seeded, 2000), seeded, "nothing new, the same state");
  const won = syncReign({ ...seeded, conqueredRealms: [REALM_TARGETS[0].id] }, 5000);
  assert.deepEqual(won.reign?.events, [{ key: `conquest:${REALM_TARGETS[0].id}`, at: 5000 }]);
  assert.equal(annalEntries(won)[0]?.text, ANNALS.conquest[REALM_TARGETS[0].id]);
});

test("the Gallery counts as a collection: kinds, albums and a collector's rank", () => {
  const s0 = fresh();
  const entries = buildLoreArchiveEntries(s0);
  const { seen, total, kinds } = collectionCounts(entries);
  assert.ok(total > 0 && seen <= total, `collection ${seen}/${total}`);
  assert.equal(kinds.reduce((n, k) => n + k.total, 0), total, "the kinds add up to the whole");
  const albums = companionAlbums(entries);
  for (const a of albums.values()) {
    assert.equal(a.sets.reduce((n, x) => n + x.total, 0), a.total, `${a.id}: sets add up`);
    for (const x of a.sets) assert.ok(x.cards.length <= x.total, `${a.id} ${x.label}: no more cards than the set holds`);
  }
  assert.equal(collectorRank(0).rank.title, "Ink Grinder");
  assert.equal(collectorRank(0.3).rank.title, "Collector of Plates");
  assert.equal(collectorRank(1).next, undefined, "the last rank has none after it");
});


test("Ventures wait for a first one within reach", () => {
  const base = fresh();
  const id = VENTURES[0].companionId;
  const met = (stones: number, affection: number): GameState => ({
    ...base,
    stones,
    companions: base.companions.map((c) => (c.id === id ? { ...c, recruited: true, affection } : c)),
  });
  assert.equal(venturesKnown(base), false, "nobody met");
  assert.equal(venturesKnown(met(1_300, 60)), false, "a purse of 1,300 before a 60,000 venture");
  assert.equal(venturesKnown(met(30_000, 20)), false, "nobody trusts you with a dream yet");
  assert.equal(venturesKnown(met(30_000, PATRONAGE_RULES.minAffection)), true, "half the first venture in the purse");
  assert.equal(venturesKnown({ ...met(0, 0), patronage: { [id]: 1 } }), true, "one funded: it stays");
});

test("a scene pays the Stones it promised when it began", () => {
  const ci = MAIN_STORY_CHAPTERS.findIndex((c) => c.beats.some((b) => b.id === "ch1_b6"));
  const bi = MAIN_STORY_CHAPTERS[ci].beats.findIndex((b) => b.id === "ch1_b6");
  const beat = MAIN_STORY_CHAPTERS[ci].beats[bi];
  const began = syncStoryBase({ ...fresh(), storyChapterIndex: ci, storyBeatIndex: bi }, 0, 2);
  const promised = began.storyBase?.stones;
  assert.ok(promised && promised >= beat.rewardStones, "settled as the scene begins, never under the written amount");
  assert.equal(promisedStoryStones(beat, began, 2), promised);
  assert.equal(promisedStoryStones(beat, { ...began, realmIndex: 5 }, 500), promised, "a breakthrough and more income later change nothing");
  assert.equal(syncStoryBase({ ...began, realmIndex: 5 }, 0, 500).storyBase?.stones, promised, "nor does a second sync");
  const old = syncStoryBase({ ...began, storyBase: { key: began.storyBase!.key, at: {} } }, 0, 2);
  assert.equal(old.storyBase?.stones, promised, "an older save's scene is settled at its next sync");
  assert.ok(promisedStoryStones(beat, { ...began, realmIndex: 5, samsaraCount: 1 }, 500) > promised!, "a new life reckons it afresh");
});

test("a scene of two goals shows and routes by the first one still open", () => {
  let s = fresh();
  const ci = MAIN_STORY_CHAPTERS.findIndex((c) => c.beats.some((b) => b.id === "ch2_b5"));
  s = { ...s, storyChapterIndex: ci, storyBeatIndex: MAIN_STORY_CHAPTERS[ci].beats.findIndex((b) => b.id === "ch2_b5") };
  s.companions = s.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true, affection: 60 } : c));
  s = syncStoryBase(s, 0);
  const ev = evaluateStoryObjective(MAIN_STORY_CHAPTERS[ci].beats[s.storyBeatIndex], s, 0);
  assert.equal(ev.focus.objectiveType, "acupoints", "Lin Yue's affection is met; the acupoints are not");
  assert.equal(ev.current, 0);
  const story = getNextSteps(s).find((x) => x.id === "story")!;
  assert.deepEqual(story.action, { kind: "jump", tab: "cultivate", sub: "meridians" }, "the slip goes to the meridians, not the Journal");
  assert.ok(story.sub.includes("Acupoints 0/"), story.sub);
});

test("the story never asks more realm, layers or halls than its written goal, and catches up when you are ahead", () => {
  // It asked “one more realm” from wherever you stood, a realm at every chapter's end (owner, Dec 2026).
  MAIN_STORY_CHAPTERS.forEach((ch) =>
    ch.beats.forEach((b) => storyConditions(b).forEach((c) => assert.ok(!c.more || !REACHED_GOALS.includes(c.objectiveType), `${b.id} asks fresh ${c.objectiveType}`)))
  );
  const ci = MAIN_STORY_CHAPTERS.findIndex((c) => c.beats.some((b) => b.id === "ch5_b6"));
  const bi = MAIN_STORY_CHAPTERS[ci].beats.findIndex((b) => b.id === "ch5_b6");
  const beat = MAIN_STORY_CHAPTERS[ci].beats[bi];
  // At realm 10 with the tale at realm 5: met, even in a save whose scene had begun under the old rule.
  const ahead: GameState = { ...fresh(), realmIndex: 10, storyChapterIndex: ci, storyBeatIndex: bi, storyBase: { key: `${beat.id}#0`, at: { "realm:": 10 } } };
  assert.ok(storyConditionStatus(beat, ahead, 0).every((c) => c.met && !c.raised));
  assert.ok(!storyConditionStatus(beat, { ...ahead, realmIndex: 4 }, 0)[0].met, "its own realm is still asked");
  // Ahead of the chapter's realm the scenes come every ten minutes, in step every hour.
  const at = 1_000_000;
  assert.equal(storyRestLeft({ ...ahead, storyBeatAt: at }, at), CATCH_UP_REST_MS);
  assert.equal(storyRestLeft({ ...ahead, realmIndex: 5, storyBeatAt: at }, at), STORY_REST_MS);
});

test("a small deed already done asks a fresh one when its scene begins; an old save's finished scene stays finished", () => {
  const base = fresh();
  const strong = { ...base, realmIndex: 8, counters: { ...base.counters, brewed: 500, forged: 500, chats: 500, groves: 500 } };
  let asked = 0;
  MAIN_STORY_CHAPTERS.forEach((ch, ci) =>
    ch.beats.forEach((b, bi) => {
      if (!storyConditions(b).some((c) => c.more && c.objectiveType !== "bond_scenes")) return;
      const s = syncStoryBase({ ...strong, storyChapterIndex: ci, storyBeatIndex: bi, storyBase: { key: "earlier", at: {} } }, 0);
      assert.ok(!evaluateStoryObjective(b, s, 0).met, `${b.id} is done the moment it begins`);
      asked++;
    })
  );
  assert.ok(asked >= 5);
  // A save from before baselines, its scene already done: still done.
  const ci = MAIN_STORY_CHAPTERS.findIndex((c) => c.beats.some((b) => b.id === "ch6_b3"));
  const bi = MAIN_STORY_CHAPTERS[ci].beats.findIndex((b) => b.id === "ch6_b3");
  const old = syncStoryBase({ ...strong, storyChapterIndex: ci, storyBeatIndex: bi, storyBase: undefined }, 0);
  assert.ok(evaluateStoryObjective(MAIN_STORY_CHAPTERS[ci].beats[bi], old, 0).met);
  // At the last realm the last scene can be written.
  const last = MAIN_STORY_CHAPTERS.length - 1;
  const top = syncStoryBase({ ...base, realmIndex: REALMS.length - 1, storyChapterIndex: last, storyBeatIndex: MAIN_STORY_CHAPTERS[last].beats.length - 1, storyBase: { key: "earlier", at: {} } }, 0);
  assert.ok(evaluateStoryObjective(MAIN_STORY_CHAPTERS[last].beats[top.storyBeatIndex], top, 0).met);
});

test("a hall's master speeds its own work, in full, whoever keeps the other halls", async () => {
  const { HALL_WORK, HALL_MASTER_CAPS, hallWorkMult, getCompanionHallFit: fitOf } = await import("../src/data/sectBuildings");
  const { roundMs } = await import("../src/game/training");
  const { talkEveryMs } = await import("../src/game/pavilion");
  const { orderPerDay } = await import("../src/game/shadowNet");
  const { gateGapMs } = await import("../src/data/companionsRoster");
  const base: GameState = { ...fresh(), skillXp: { ...fresh().skillXp, alchemy: XP_TABLE[30] }, buildings: Object.fromEntries(BUILDINGS.map((b) => [b.id, 5])) };
  const c = { ...base.companions.find((x) => x.id === "shenlian")!, recruited: true, level: 21, affection: 100, trust: 100 };
  const led = (hall: string): GameState => ({ ...base, companions: base.companions.map((x) => (x.id === c.id ? c : x)), buildingMasters: { [hall]: { companionId: c.id, mode: "asked", assignedDay: 1 } } });
  // Every hall gives its master something of its own.
  for (const b of BUILDINGS) {
    const f = fitOf(c, b.id, "asked", 5);
    assert.ok(f.workPct + f.growSpeedPct + f.gatherSpeedPct > 0, `${b.id} gives its master nothing of its own`);
    assert.ok(f.workPct <= HALL_MASTER_CAPS.workPct && (f.workPct > 0) === Boolean(HALL_WORK[b.id]));
  }
  const unit = (s: GameState) => planCraft(s, "alchemy", PILLS[0].key)!.unitMs;
  assert.equal(hallWorkMult(base, "alchemy_hall"), 1);
  assert.ok(Math.abs(unit(base) / unit(led("alchemy_hall")) - hallWorkMult(led("alchemy_hall"), "alchemy_hall")) < 0.01);
  assert.equal(unit(led("artifact_forge")), unit(base), "only their own hall");
  assert.ok(roundMs(led("martial_arena"), TRAINING_DRILLS[0]) < roundMs(base, TRAINING_DRILLS[0]));
  assert.ok(talkEveryMs(led("jade_pavilion")) < talkEveryMs(base));
  assert.ok(orderPerDay(led("shadow_hall")) > orderPerDay(base));
  assert.ok(gateGapMs(12, 1.25) < gateGapMs(12));
});

test("builder crews: hired for good, each raises a hall of its own, away too, and never two on one hall", async () => {
  const q = await import("../src/game/buildQueue");
  const { buildJobs } = await import("../src/data/timedActions");
  const t0 = 1_000_000;
  const plenty = <T extends Record<string, number>>(o: T): T => Object.fromEntries(Object.keys(o).map((k) => [k, 1e7])) as T;
  const f = fresh();
  const rich: GameState = { ...f, stones: 1e9, resources: plenty(f.resources), herbs: plenty(f.herbs), pills: plenty(f.pills), scrolls: plenty(f.scrolls) };
  assert.equal(q.crews(rich), 1);
  assert.equal(q.hireCrew({ ...rich, stones: q.CREW_COSTS[0] - 1 }).builderCrews, undefined, "not without the stones");
  // One at work, two waiting: the crew hired takes the first of them at once.
  let s = q.startBuild(rich, "spirit_vein", t0);
  s = ["spirit_vein", "spirit_kitchen", "artifact_forge"].reduce(q.queueBuild, s);
  const before = s.stones;
  s = q.hireCrew(s, t0);
  assert.equal(q.crews(s), 2);
  assert.ok(before - s.stones >= q.CREW_COSTS[0]);
  assert.deepEqual(buildJobs(s).map((j) => j.targetId), ["spirit_vein", "spirit_kitchen"], "the Vein is under work, so the Kitchen goes first");
  assert.deepEqual(q.buildQueue(s), ["spirit_vein", "artifact_forge"]);
  assert.equal(q.startBuild({ ...s, builderCrews: 2 }, "spirit_vein", t0).jobs!.length, 2, "never two crews on one hall");
  assert.equal(q.freeCrews(s), 0);
  // The first to end hands its crew the next hall from that moment.
  const [vein, kitchen] = buildJobs(s);
  const firstEnd = Math.min(vein.endsAt, kitchen.endsAt);
  const mid = completeFinishedJobs(s, Math.max(vein.endsAt, kitchen.endsAt) + 1000);
  assert.ok(buildJobs(mid).some((j) => j.startedAt === firstEnd) || mid.buildings.artifact_forge > (s.buildings.artifact_forge ?? 0) || mid.buildings.spirit_vein > (s.buildings.spirit_vein ?? 0) + 1);
  // A long time away: everything is built, and both crews are free.
  const back = completeFinishedJobs(s, t0 + 60 * 24 * 3_600_000);
  assert.equal(back.buildings.spirit_vein, (rich.buildings.spirit_vein ?? 0) + 2);
  assert.equal(back.buildings.spirit_kitchen, (rich.buildings.spirit_kitchen ?? 0) + 1);
  assert.equal(back.buildings.artifact_forge, (rich.buildings.artifact_forge ?? 0) + 1);
  assert.equal(q.freeCrews(back), 2);
  // The third is the last.
  const all = q.hireCrew(back);
  assert.equal(q.crews(all), 3);
  assert.equal(q.nextCrewCost(all), null);
  assert.equal(q.hireCrew(all), all);
});

test("a standing order: the station makes it by itself, an hour at a time, to its mark, and for no more than the time away counts", async () => {
  const st = await import("../src/game/standingCraft");
  const { SKILL_TUNING } = await import("../src/data/skills/tuning");
  const now = 1_800_000_000_000;
  const f = fresh();
  const pill = PILLS[0].key;
  const base: GameState = {
    ...f,
    buildings: { ...f.buildings, alchemy_hall: 5 },
    skillXp: { ...f.skillXp, alchemy: XP_TABLE[60] },
    herbs: Object.fromEntries(Object.keys(f.herbs).map((k) => [k, 100_000])) as typeof f.herbs,
    resources: Object.fromEntries(Object.keys(f.resources).map((k) => [k, 100_000])) as typeof f.resources,
  };
  assert.equal(st.startStandingCrafts(base, now), base, "none set, nothing changes");
  assert.equal(st.setStandingCraft(base, "alchemy", { id: "no_such" }), base);
  // Set: it starts, with about an hour of work and no more taken from the bag.
  const open = st.setStandingCraft(base, "alchemy", { id: pill });
  const going = completeFinishedJobs(open, now);
  const job = going.jobs!.find((j) => j.station === "alchemy")!;
  assert.equal(job.startedAt, now);
  assert.ok(job.durationMs <= 3_600_000 * 1.01 && job.durationMs > 3_600_000 * 0.8);
  // Away five hours: it went on back to back and is still at work.
  const later = completeFinishedJobs(going, now + 5 * 3_600_000);
  const made = (s: GameState) => s.pills[pill] - base.pills[pill];
  assert.ok(made(later) > 4 * (job.count ?? 1), `${made(later)} made of ${job.count} an hour`);
  assert.ok(later.jobs!.some((j) => j.station === "alchemy" && j.endsAt > now + 5 * 3_600_000));
  // Away a month: one time-away's worth, not a month of brewing.
  const month = completeFinishedJobs(going, now + 30 * 24 * 3_600_000);
  assert.ok(made(month) <= (job.count ?? 1) * (SKILL_TUNING.offlineCapHours + 3) * 1.6, `${made(month)}`);
  // A mark: it stops there, and goes on when some are used.
  const marked = st.setStandingCraft({ ...base, pills: { ...base.pills, [pill]: 0 } }, "alchemy", { id: pill, keep: 7 });
  const full = completeFinishedJobs(completeFinishedJobs(marked, now), now + 3 * 3_600_000);
  assert.ok(full.pills[pill] >= 7 && !full.jobs!.length, `${full.pills[pill]} held, ${full.jobs!.length} at work`);
  assert.equal(st.standingRests(full, "alchemy"), "stocked");
  assert.equal(completeFinishedJobs({ ...full, pills: { ...full.pills, [pill]: 2 } }, now + 4 * 3_600_000).jobs!.length, 1);
  // Short of materials it waits; lifted, it makes no more.
  const bare = { ...open, herbs: f.herbs, resources: Object.fromEntries(Object.keys(f.resources).map((k) => [k, 0])) as typeof f.resources };
  const none = { ...bare, herbs: Object.fromEntries(Object.keys(f.herbs).map((k) => [k, 0])) as typeof f.herbs };
  assert.equal(st.standingRests(none, "alchemy"), "short");
  assert.equal(completeFinishedJobs(none, now), none);
  assert.equal(st.setStandingCraft(open, "alchemy", null).standingCraft?.alchemy, undefined);
  // The forge always has a mark, and a tool is never a standing order.
  const smith = { ...base, buildings: { ...base.buildings, artifact_forge: 5 }, skillXp: { ...base.skillXp, forging: XP_TABLE[60] }, stones: 1e8 };
  const arm = FORGE_RECIPES.find((r) => !planCraft(smith, "forge", r.id)?.blocked)!;
  assert.equal(st.setStandingCraft(smith, "forge", { id: arm.id }).standingCraft?.forge?.keep, st.STANDING_RULES.forgeKeep);
});

test("the slip says when a hunting ground is outgrown, and names an elite or guardian ready and unbeaten", () => {
  const s = fresh();
  const lv = XP_TABLE[25];
  const hunter = {
    ...s,
    realmIndex: 4,
    skillXp: { ...s.skillXp, blade: lv, might: lv, ironbody: lv, vitality: lv },
    martial: { ...getMartial(s), kills: { [ZONES[0].monsters[0].id]: 900, [ZONES[0].elite.id]: 10 }, bossesDefeated: [ZONES[0].id], recent: [{ at: 1, monsterId: ZONES[0].monsters[0].id, text: "" }] },
  } as typeof s;
  const out = huntStep(hunter)!;
  assert.equal(out?.id, "hunt_outgrown");
  assert.deepEqual(out.action, { kind: "jump", tab: "expeditions", sub: "groves" });
  assert.ok(getNextSteps(hunter).some((x) => x.id === "hunt_outgrown"));
  // The guardian is ready (its elite felled often enough) but still stands.
  const ready = { ...hunter, martial: { ...hunter.martial!, bossesDefeated: [] } } as typeof s;
  assert.equal(huntStep(ready)?.id, "hunt_guardian");
  // A fresh fighter on the first ground: nothing to say about it.
  const novice = { ...s, martial: { ...getMartial(s), kills: { [ZONES[0].monsters[0].id]: 3 }, recent: [{ at: 1, monsterId: ZONES[0].monsters[0].id, text: "" }] } } as typeof s;
  assert.ok(!["hunt_outgrown", "hunt_guardian", "hunt_elite"].includes(huntStep(novice)?.id ?? ""));
});


// ----------------------------------------------------------------------------- the Throne Audience
/** Two test cases (the real petitions are written separately). */
const TEST_CASES: AudiencePetition[] = [
  {
    id: "t_first",
    title: "Test case",
    region: 0,
    minChapter: 3,
    petitioner: { name: "Old farmer", figure: "farmer_elder" },
    text: "A case.",
    offices: ["envoy", "justice", "chancellor"],
    voices: { envoy: { line: "Envoy.", leans: 0 }, justice: { line: "Justice.", leans: 1 } },
    overrides: { duguxue: { line: "Dugu Xue.", leans: 2 } },
    empress: { pure: "Pure.", grey: "Grey.", wicked: "Wicked.", brides: { qingxue: "Qingxue's own." } },
    rulings: [
      { label: "Be kind", path: "right", outcome: "Kind.", renown: 4, order: 30 },
      { label: "Be hard", path: "demon", outcome: "Hard.", dread: 4, order: -10, trust: { xiewuyou: 3 }, setFlag: "aud_t_first_hard" },
      { label: "Pay", outcome: "Paid.", stones: -1000, influence: 2 },
      { label: "Spy", outcome: "Spied.", influence: 5, req: { office: "spymaster" } },
    ],
  },
  {
    id: "t_later",
    title: "Later case",
    region: 0,
    minChapter: 4,
    needs: { recruited: ["luchen"] },
    petitioner: { name: "Merchant", figure: "merchant" },
    text: "Another.",
    offices: ["chancellor"],
    voices: {},
    overrides: {},
    rulings: [{ label: "Yes", outcome: "Yes." }],
  },
];

/** A companion able to serve: recruited, at Cloudpeak, Trust 50, her first bond scene shared. */
function serving(s: GameState, ...ids: string[]): GameState {
  return {
    ...s,
    companions: s.companions.map((c) => {
      if (!ids.includes(c.id)) return c;
      const first = getCompanionPack(c.id)?.milestones.find((m) => m.stageNum === 1)?.id;
      return { ...c, recruited: true, staysInDomain: false, strained: undefined, trust: 50, completedMilestones: first ? [first] : [] };
    }),
  };
}
const atChapter = (s: GameState, n: number): GameState => ({ ...s, storyChapterIndex: n - 1 });
const trustOf = (s: GameState, id: string) => s.companions.find((c) => c.id === id)!.trust;

test("throne: offices fit real companions, each with a seal line", () => {
  const ids = new Set(fresh().companions.map((c) => c.id));
  assert.equal(OFFICES.length, 8);
  for (const o of OFFICES) {
    assert.ok(o.sealLines.generic && o.perk && o.seal.length === 1, o.id);
    for (const f of o.fits) {
      assert.ok(ids.has(f), `${o.id}: unknown fit ${f}`);
      assert.ok(o.sealLines[f], `${o.id}: no seal line for ${f}`);
      assert.equal(sealLine(o.id, f), o.sealLines[f]);
    }
  }
});

test("throne: the court's heart is its women: every office has women among its best fits, listed first", () => {
  const byId = new Map(fresh().companions.map((c) => [c.id, c]));
  const woman = (id: string) => byId.get(id)?.gender === "female";
  for (const o of OFFICES) {
    const women = o.fits.filter(woman);
    assert.ok(women.length >= 3, `${o.id}: only ${women.length} women among its fits`);
    assert.ok(women.length > o.fits.length - women.length, `${o.id}: the men outnumber the women`);
    assert.ok(woman(o.fits[0]), `${o.id}: a woman should head its fits`);
  }
  // Every realm maiden suits at least one office, and her seal line knows her (the realm sits at Cloudpeak).
  assert.equal(REALM_MAIDENS.length, 10);
  for (const id of REALM_MAIDENS) {
    assert.ok(byId.get(id)?.staysInDomain && woman(id), `${id}: not a realm maiden`);
    assert.ok(OFFICES.some((o) => o.fits.includes(id) && o.sealLines[id]), `${id}: fits no office`);
  }
});

test("throne: every case lets the women speak: two or more women's own lines among its offices' fits", () => {
  const byId = new Map(fresh().companions.map((c) => [c.id, c]));
  for (const p of AUDIENCES) {
    const fits = new Set(p.offices.flatMap((o) => OFFICES.find((x) => x.id === o)!.fits));
    const women = Object.keys(p.overrides).filter((id) => byId.get(id)?.gender === "female" && fits.has(id));
    assert.ok(women.length >= 2, `${p.id}: only ${women.length} women's lines among its offices`);
    for (const [id, v] of Object.entries(p.overrides)) assert.ok(v.leans !== undefined && v.leans >= 0 && v.leans < p.rulings.length, `${p.id}: ${id} has no valid lean`);
  }
});

test("throne: petitions are well formed (indices, regions, offices, speakers)", () => {
  const ids = new Set(fresh().companions.map((c) => c.id));
  const offices = new Set(OFFICES.map((o) => o.id));
  const seen = new Set<string>();
  for (const p of [...AUDIENCES, ...TEST_CASES]) {
    assert.ok(!seen.has(p.id), `duplicate petition ${p.id}`);
    seen.add(p.id);
    assert.ok(p.region >= 0 && p.region < ZONES.length, `${p.id}: region`);
    assert.ok(p.minChapter >= 3, `${p.id}: before the hall stands`);
    assert.ok(p.rulings.length >= 1 && p.text.trim(), `${p.id}: empty`);
    for (const o of p.offices) assert.ok(offices.has(o), `${p.id}: office ${o}`);
    const ok = (n?: number) => n === undefined || (n >= 0 && n < p.rulings.length);
    for (const v of Object.values(p.voices)) assert.ok(ok(v?.leans), `${p.id}: lean out of range`);
    for (const [id, v] of Object.entries(p.overrides)) {
      assert.ok(ids.has(id), `${p.id}: override for unknown ${id}`);
      assert.ok(ok(v.leans), `${p.id}: ${id} lean out of range`);
    }
    for (const id of Object.keys(p.empress?.brides ?? {})) assert.ok(ids.has(id), `${p.id}: bride ${id}`);
    for (const r of p.rulings) {
      assert.ok(r.label && r.outcome, `${p.id}: ruling text`);
      for (const k of Object.keys(r.trust ?? {})) assert.ok(offices.has(k as never) || ids.has(k), `${p.id}: trust for ${k}`);
      if (r.req?.office) assert.ok(offices.has(r.req.office), `${p.id}: req office`);
    }
  }
});

test("throne: who can serve, and when offices open", () => {
  let s = atChapter(serving(fresh(), "xiewuyou"), 2);
  const xie = () => s.companions.find((c) => c.id === "xiewuyou")!;
  assert.ok(!officeOpen(s, "chancellor"), "the hall stands from Chapter III");
  s = atChapter(s, 3);
  assert.ok(officeOpen(s, "chancellor") && officeOpen(s, "justice") && officeOpen(s, "physician"));
  assert.ok(!officeOpen(s, "spymaster") && !officeOpen(s, "envoy"));
  assert.ok(officeOpen(atChapter(s, 4), "envoy"));
  assert.equal(serveBlock(xie()), null);
  assert.ok(serveBlock({ ...xie(), trust: 20 }));
  assert.ok(serveBlock({ ...xie(), strained: { line: "", since: 0 } }));
  assert.ok(serveBlock({ ...xie(), completedMilestones: [] }), "needs a bond scene");
  assert.ok(serveBlock({ ...xie(), staysInDomain: true }));
  assert.ok(serveBlock({ ...xie(), recruited: false }));
  assert.equal(candidates(s, "chancellor")[0].c.id, "xiewuyou");
  assert.ok(!candidates(s, "chancellor")[0].fit, "the best fits are all women; a man serves at 60%");
  // The picker: best fits first in the office's order (women first), then women before men where tied.
  const both = atChapter(serving(fresh(), "xiewuyou", "zhaolinyu", "luchen", "linyue"), 3);
  assert.deepEqual(candidates(both, "chancellor").slice(0, 4).map((x) => x.c.id), ["zhaolinyu", "linyue", "luchen", "xiewuyou"]);
  assert.equal(appoint(s, "envoy", "xiewuyou"), s, "an office not open yet");
});

test("throne: a realm maiden sits at court once her realm is won, though she keeps her domain", () => {
  const s0 = atChapter(fresh(), 6);
  const first = getCompanionPack("lengshuang")?.milestones.find((m) => m.stageNum === 1)?.id;
  const ready = (s: GameState): GameState => ({
    ...s,
    companions: s.companions.map((c) => (c.id === "lengshuang" ? { ...c, trust: 50, completedMilestones: first ? [first] : [] } : c)),
  });
  const queen = (s: GameState) => s.companions.find((c) => c.id === "lengshuang")!;
  const away = ready(s0);
  assert.ok(queen(away).staysInDomain && !queen(away).recruited);
  assert.equal(serveBlock(queen(away), away), "Realm not won");
  assert.ok(!candidates(away, "justice").some((x) => x.c.id === "lengshuang"), "unwon: not in the picker");
  assert.equal(appoint(away, "justice", "lengshuang"), away);
  const won: GameState = { ...away, realmStatus: { ...away.realmStatus, frostveil_domain: "allied" } };
  assert.equal(serveBlock(queen(won), won), null);
  const top = candidates(won, "justice")[0];
  assert.deepEqual([top.c.id, top.fit, top.block], ["lengshuang", true, null], "a won realm's queen heads the Justice picker");
  const seated = appoint(won, "justice", "lengshuang");
  assert.equal(seated.throne?.offices.justice, "lengshuang");
  assert.equal(holderOf(seated, "justice")?.id, "lengshuang");
  assert.ok(queen(seated).staysInDomain, "she keeps her own court");
  // The other rules still hold: Trust, a bond scene, not strained.
  assert.ok(serveBlock({ ...queen(won), trust: 10 }, won));
  assert.ok(serveBlock({ ...queen(won), completedMilestones: [] }, won));
  // Without the realm: only when wed to you (Affection alone doesn't seat her; her court and seat open together).
  assert.ok(serveBlock({ ...queen(away), affection: 90 }, away));
  assert.equal(serveBlock({ ...queen(away), recruited: true }, away), null);
  // A realm lost again: she no longer sits at court, and her seat is empty.
  const lost: GameState = { ...seated, realmStatus: { ...seated.realmStatus, frostveil_domain: "destroyed" } };
  assert.equal(holderOf(lost, "justice"), undefined);
  // Her climax page plays once she sits at court.
  const scene: ClimaxScene = { beatId: "t_q", pages: [{ speaker: "lengshuang", text: "The Queen.", fallback: "Frost." }] };
  assert.equal(resolveClimax(away, scene)[0].text, "Frost.");
  assert.equal(resolveClimax(won, scene)[0].c?.id, "lengshuang");
  // Her realm's case (Frostveil): following her counsel warms her; another realm's case doesn't.
  const deserters = AUDIENCES.find((x) => x.id === "aud_b_deserters")!;
  const lean = deserters.overrides?.lengshuang?.leans;
  assert.ok(lean !== undefined, "the Snow Queen speaks in Frostveil's case");
  const ready5 = { ...seated, throne: { ...seated.throne!, banked: 2 } };
  assert.equal(rulingResult(ready5, deserters, lean!).affection.lengshuang, THRONE_RULES.counselAffection);
  const other = (lean! + 1) % deserters.rulings.length;
  assert.equal(rulingResult(ready5, deserters, other).affection.lengshuang, undefined);
  // A case judged at her own court steadies Frostveil's Order at the Throne.
  const zi = REALM_REGION.frostveil_domain;
  assert.equal(regionOrder(withCourtOrder(seated, "frostveil_domain"), zi), regionOrder(seated, zi) + COURT_ORDER_GAIN);
  assert.deepEqual(realmCourtsAtThrone(won, Date.now()).map((r) => r.realmId), ["frostveil_domain"]);
});

test("throne: one office each; replacing and dismissing cost Trust", () => {
  let s = atChapter(serving(fresh(), "xiewuyou", "zhaolinyu"), 3);
  s = appoint(s, "chancellor", "xiewuyou");
  assert.equal(s.throne?.offices.chancellor, "xiewuyou");
  assert.equal(appoint(s, "justice", "xiewuyou"), s, "one office per companion");
  const before = trustOf(s, "xiewuyou");
  s = appoint(s, "chancellor", "zhaolinyu");
  assert.equal(s.throne?.offices.chancellor, "zhaolinyu");
  assert.equal(trustOf(s, "xiewuyou"), before + THRONE_RULES.dismissTrust);
  s = dismiss(s, "chancellor");
  assert.equal(s.throne?.offices.chancellor, undefined);
  assert.equal(trustOf(s, "zhaolinyu"), 50 + THRONE_RULES.dismissTrust);
});

test("throne: office bonuses reach the economy, scaled by fit", () => {
  const s0 = atChapter(serving(fresh(), "zhaolinyu", "luchen", "shenlian"), 3);
  assert.equal(throneTributeMult(s0), 1);
  const fit = appoint(s0, "chancellor", "zhaolinyu");
  const other = appoint(s0, "chancellor", "luchen");
  assert.ok(Math.abs(throneTributeMult(fit) - 1.1) < 1e-9);
  assert.ok(Math.abs(throneTributeMult(other) - 1.06) < 1e-9, "60% for someone else");
  const withVein = (x: GameState) => ({ ...x, buildings: { ...x.buildings, spirit_vein: 3 } });
  assert.ok(calculateEconomyRates(withVein(fit)).stonesPerSec > calculateEconomyRates(withVein(s0)).stonesPerSec);
  const doc = appoint(s0, "physician", "shenlian");
  assert.ok(Math.abs(collectLifeBonuses(doc).injuryReduce - collectLifeBonuses(s0).injuryReduce - 0.15) < 1e-9);
});

test("throne: one audience a local day once the hall stands, two at most", () => {
  const day = (d: number) => new Date(2027, 0, d, 12).getTime();
  const early = atChapter(fresh(), 2);
  assert.equal(stepThrone(early, day(1)), early, "no hall yet");
  let s = stepThrone(atChapter(fresh(), 3), day(1));
  assert.equal(s.throne?.banked, 1, "the first comes at once");
  assert.equal(stepThrone(s, day(1) + 3600e3), s, "same day: nothing new");
  s = stepThrone(stepThrone(stepThrone(s, day(2)), day(3)), day(4));
  assert.equal(s.throne?.banked, THRONE_RULES.bankMax);
  assert.equal(audiencesWaiting(s, TEST_CASES), 2);
  assert.equal(audiencesWaiting(s, []), 0, "no case, nothing waiting");
});

test("throne: the next case is the earliest open one whose needs are met", () => {
  let s = stepThrone(atChapter(fresh(), 4), Date.now());
  s = { ...s, companions: s.companions.map((c) => (c.id === "luchen" ? { ...c, recruited: false } : c)) };
  assert.equal(nextPetition(s, TEST_CASES)?.id, "t_first");
  const heard = { ...s, throne: { ...s.throne!, heard: ["t_first"] } };
  assert.equal(nextPetition(heard, TEST_CASES), null, "Lu Chen not met yet");
  const met = serving(heard, "luchen");
  assert.equal(nextPetition(met, TEST_CASES)?.id, "t_later");
  assert.equal(nextPetition(atChapter(met, 3), TEST_CASES), null, "a later chapter's case waits");
  // A region not open yet keeps its cases back.
  const far = [{ ...TEST_CASES[0], id: "t_far", region: 5 }];
  assert.equal(nextPetition(s, far), null);
});

test("throne: a ruling moves fame, Order, Trust and flags; costs and hidden rulings are kept", () => {
  let s = atChapter(serving(fresh(), "luchen", "duguxue", "xiewuyou"), 4);
  s = stepThrone(appoint(appoint(s, "envoy", "luchen"), "justice", "duguxue"), Date.now());
  const p = TEST_CASES[0];
  const voices = courtVoices(s, p);
  assert.deepEqual(voices.map((v) => [v.office, v.c.id, v.leans]), [["envoy", "luchen", 0], ["justice", "duguxue", 2]], "Dugu Xue speaks her own line; no Chancellor");
  assert.equal(rulingsShown(s, p).length, 3, "the Spymaster's ruling stays hidden");
  assert.equal(empressSay(s, p), null, "no Empress yet");
  const wed = { ...s, household: { consorts: [], principalId: "qingxue" } };
  assert.equal(empressSay(wed, p)?.line, "Qingxue's own.");
  // Ruling 1 (hard): Dread +25% from Dugu Xue, Order loss halved, both holders overruled, Xie Wuyou's own +3.
  const r = rulingResult(s, p, 1);
  assert.equal(r.dread, 5);
  assert.equal(r.order, -5);
  assert.deepEqual(r.trust, { luchen: -1, duguxue: -1, xiewuyou: 3 });
  const after = holdAudience(s, p.id, 1, TEST_CASES);
  assert.equal(after.fame.dread, s.fame.dread + 5);
  assert.equal(regionOrder(after, 0), 45);
  assert.equal(trustOf(after, "xiewuyou"), 53);
  assert.ok(after.storyFlags.includes("aud_t_first_1") && after.storyFlags.includes("aud_t_first_hard"));
  assert.equal(after.throne?.banked, 0);
  assert.deepEqual(after.throne?.heard, ["t_first"]);
  assert.equal(after.throne?.rulings.t_first, 1);
  assert.equal(holdAudience(after, p.id, 0, TEST_CASES), after, "heard once");
  // Ruling 0 (kind): Renown +25% from the Envoy, Order clamped at 100, the Envoy backed.
  const high = { ...s, throne: { ...s.throne!, order: [90] } };
  const kind = holdAudience(high, p.id, 0, TEST_CASES);
  assert.equal(kind.fame.renown, s.fame.renown + 5);
  assert.equal(regionOrder(kind, 0), 100);
  assert.equal(trustOf(kind, "luchen"), 50 + THRONE_RULES.backedTrust);
  // A ruling that costs stones waits for them; the hidden one can't be given.
  const poor = { ...s, stones: 500 };
  assert.equal(holdAudience(poor, p.id, 2, TEST_CASES), poor);
  assert.equal(holdAudience({ ...s, stones: 5000 }, p.id, 2, TEST_CASES).stones, 4000);
  assert.equal(holdAudience(s, p.id, 3, TEST_CASES), s, "no Spymaster");
  // No audience waiting: nothing happens.
  const none = { ...s, throne: { ...s.throne!, banked: 0 } };
  assert.equal(holdAudience(none, p.id, 0, TEST_CASES), none);
});

test("throne: an old save loads with an empty court; a bad one is made safe", () => {
  const old = JSON.parse(JSON.stringify(defaultState()));
  delete old.throne;
  const loaded = normalizeState(old);
  assert.deepEqual(loaded.throne, { offices: {}, banked: 0, heard: [], rulings: {} });
  const bad = normalizeState({ ...old, throne: { offices: { chancellor: 5, envoy: "luchen", marshal: "x" }, banked: 9, heard: "no", rulings: { a: 1, b: "x" }, order: [120, -4, "x"] } });
  assert.deepEqual(bad.throne, { offices: { envoy: "luchen", marshal: "x" }, banked: 2, heard: [], rulings: { a: 1 }, order: [100, 0, 50] });
  const s = atChapter(serving(fresh(), "luchen"), 4);
  const kept = normalizeState(JSON.parse(JSON.stringify(appoint(s, "envoy", "luchen"))));
  assert.equal(kept.throne?.offices.envoy, "luchen");
});


// ── Throne phases 2-3: the full cabinet, the Alliance, grave and unrest cases, the Empress, climaxes ──
/** Two more cases: a grave Alliance one and an unrest one (the real ones are written separately). */
const POLITICS: AudiencePetition[] = [
  {
    id: "t_warrant",
    title: "Warrant",
    region: 5,
    minChapter: 4,
    alliance: 30,
    grave: true,
    petitioner: { name: "Envoy Lan", figure: "righteous_envoy" },
    text: "A warrant.",
    offices: ["envoy"],
    voices: { envoy: { line: "Envoy.", leans: 1 } },
    overrides: {},
    rulings: [
      { label: "Refuse", path: "demon", outcome: "Refused.", pressure: 12 },
      { label: "Trial", path: "right", outcome: "Tried.", pressure: -8 },
      { label: "Receipts", path: "villain", outcome: "Published.", pressure: -4 },
      { label: "Hand over", outcome: "Given.", pressure: -15 },
    ],
  },
  {
    id: "t_conclave",
    title: "Conclave",
    region: 0,
    minChapter: 9,
    alliance: 90,
    grave: true,
    petitioner: { name: "Envoy Lan", figure: "righteous_envoy" },
    text: "The Conclave.",
    offices: [],
    voices: {},
    overrides: {},
    rulings: [{ label: "Answer", outcome: "Answered." }],
  },
  {
    id: "t_unrest",
    title: "Riot in {region}",
    region: 0,
    minChapter: 3,
    unrest: true,
    petitioner: { name: "Headman of {region}", figure: "farmer_elder" },
    text: "The granaries of {region} burn.",
    offices: [],
    voices: {},
    overrides: {},
    rulings: [
      { label: "Feed {region}", path: "right", outcome: "Fed.", order: 20 },
      { label: "Hang the ringleaders", path: "demon", outcome: "Hanged.", order: 10, dread: 3 },
    ],
  },
];
const withOrder = (s: GameState, zi: number, n: number): GameState => {
  const order = Array.from({ length: ZONES.length }, (_, i) => (i === zi ? n : regionOrder(s, i)));
  return { ...s, throne: { ...(s.throne ?? { offices: {}, banked: 0, heard: [], rulings: {} }), order } };
};
const wedTo = (s: GameState, id: string): GameState => ({
  ...serving(s, id),
  household: { consorts: [], principalId: id },
  companions: serving(s, id).companions.map((c) => (c.id === id ? { ...c, affection: 60 } : c)),
});
const affOf = (s: GameState, id: string) => s.companions.find((c) => c.id === id)!.affection;

test("throne: the Marshal, the Master of Works and the Astrologer give their bonuses", () => {
  const s0 = atChapter(serving(fresh(), "qinshuang", "yanming", "shuyao", "luchen"), 6);
  assert.ok(officeOpen(s0, "marshal") && officeOpen(s0, "works") && !officeOpen(s0, "astrologer"));
  assert.ok(officeOpen(atChapter(s0, 9), "astrologer"));
  assert.equal(throneCampaignBonus(s0), 0);
  assert.ok(Math.abs(throneCampaignBonus(appoint(s0, "marshal", "qinshuang")) - 0.08) < 1e-9);
  assert.ok(Math.abs(throneCampaignBonus(appoint(s0, "marshal", "luchen")) - 0.048) < 1e-9, "60% for someone else");
  const works = appoint(s0, "works", "yanming");
  const base = getBuildingUpgradeCost("spirit_vein", 4).stones ?? 0;
  assert.equal(getBuildingUpgradeCost("spirit_vein", 4, works).stones, Math.round(base * 0.92));
  assert.equal(getBuildingUpgradeCost("spirit_vein", 4, s0).stones, base, "no Master of Works: full price");
  const sky = appoint(atChapter(s0, 9), "astrologer", "shuyao");
  assert.ok(Math.abs(collectLifeBonuses(sky).breakBonus - collectLifeBonuses(atChapter(s0, 9)).breakBonus - 3) < 1e-9);
  for (const id of ["marshal", "works", "astrologer"] as const) assert.ok(OFFICES.find((o) => o.id === id)!.perk);
});

test("throne: Alliance pressure moves with rulings, demonic stances and the Envoy", () => {
  let s = stepThrone(atChapter(serving(fresh(), "qingxue", "xiewuyou"), 4), new Date(2027, 0, 1, 12).getTime());
  const p = TEST_CASES[0];
  assert.equal(rulingResult(s, p, 1).pressure, THRONE_RULES.demonRulingPressure, "a demon ruling without its own pressure: +2");
  assert.equal(rulingResult(s, p, 0).pressure, 0);
  assert.equal(rulingResult(s, POLITICS[0], 0).pressure, 12, "its own pressure wins");
  const ruled = holdAudience(s, p.id, 1, TEST_CASES);
  assert.equal(getPressure(ruled), 2);
  assert.ok(rulingFacts(s, p, rulingResult(s, p, 1)).includes("Alliance +2"));
  assert.equal(storyChoicePressure(s, "demon")?.pressure, 3);
  assert.equal(storyChoicePressure(s, "right"), s.throne);
  // The Envoy eases it by one each new audience day (60% from someone else); never below 0.
  s = { ...s, throne: withPressure(s.throne!, 10) };
  const day2 = new Date(2027, 0, 2, 12).getTime();
  assert.equal(getPressure(stepThrone(appoint(s, "envoy", "qingxue"), day2)), 9);
  assert.ok(Math.abs(getPressure(stepThrone(appoint(s, "envoy", "xiewuyou"), day2)) - 9.4) < 1e-9);
  assert.equal(getPressure(stepThrone(s, day2)), 10, "no Envoy");
  assert.equal(withPressure(s.throne!, -50).pressure, 0);
  assert.equal(withPressure(s.throne!, 500).pressure, 100);
});

test("throne: Alliance cases come by the peak pressure, from any region; the Conclave waits for Chapter IX", () => {
  const s = atChapter(fresh(), 4);
  assert.ok(!petitionAvailable(s, POLITICS[0]), "no pressure yet");
  const hot = { ...s, throne: withPressure(s.throne!, 30) };
  assert.ok(petitionAvailable(hot, POLITICS[0]), "region 5 isn't open, but Alliance cases ignore regions");
  const eased = { ...hot, throne: withPressure(hot.throne!, -20) };
  assert.equal(getPressure(eased), 10);
  assert.equal(peakPressure(eased), 30);
  assert.ok(petitionAvailable(eased, POLITICS[0]), "easing the pressure keeps the case");
  const boiling = { ...s, throne: withPressure(s.throne!, 95) };
  assert.ok(!petitionAvailable(boiling, POLITICS[1]), "the Conclave waits for Chapter IX");
  assert.ok(petitionAvailable(atChapter(boiling, 9), POLITICS[1]));
});

test("throne: a grave case jumps the queue and sends one letter", () => {
  const now = new Date(2027, 0, 3, 12).getTime();
  let s = atChapter(fresh(), 4);
  s = { ...s, inbox: [], throne: withPressure(s.throne!, 40) };
  const pool = [...TEST_CASES, ...POLITICS];
  assert.equal(nextPetition(s, pool)?.id, "t_warrant", "grave before the earlier chapter's case");
  s = stepThrone(s, now, pool);
  const letters = (s.inbox ?? []).filter((m) => m.petitionId === "t_warrant");
  assert.equal(letters.length, 1);
  assert.equal(letters[0].kind, "letter");
  assert.ok(letters[0].text && !letters[0].text.includes("{"));
  s = stepThrone(stepThrone(s, now + 1000, pool), now + 86400e3, pool);
  assert.equal((s.inbox ?? []).filter((m) => m.petitionId === "t_warrant").length, 1, "once per case");
  assert.deepEqual(s.throne?.letters, ["t_warrant"]);
});

test("throne: an unrest case comes for a region in unrest, named in its texts, and moves that Order", () => {
  const s0 = stepThrone(atChapter(fresh(), 3), Date.now());
  const p = POLITICS[2];
  assert.ok(!petitionAvailable(s0, p), "no region in unrest");
  const s = withOrder(s0, 0, 20);
  assert.ok(petitionAvailable(s, p));
  const c = petitionCase(s, p);
  assert.equal(c.region, 0);
  assert.equal(c.title, `Riot in ${ZONES[0].name}`);
  assert.ok(c.rulings[0].label.includes(ZONES[0].name) && !JSON.stringify(c).includes("{region}"));
  const after = holdAudience(s, p.id, 0, POLITICS);
  assert.equal(regionOrder(after, 0), 40);
  assert.equal(after.throne?.unrestFor?.t_unrest, 0);
  assert.equal(petitionCase(after, p).region, 0, "still set where it was heard");
});

test("throne: the Empress decides by her nature when left to", () => {
  const s = stepThrone(atChapter(fresh(), 4), Date.now());
  const p = TEST_CASES[0];
  assert.equal(empressLean(s, p), null, "no Empress");
  assert.equal(empressLean(wedTo(s, "qingxue"), p), 0, "pure: the Immortal ruling");
  assert.equal(empressLean(wedTo(s, "chilian"), p), 1, "wicked: the Heavenly Demon's");
  assert.equal(empressLean({ ...wedTo(s, "fengzhi"), stones: 5000 }, p), 2, "grey: no Fated Villain ruling, so the plain one");
  assert.equal(empressLean({ ...wedTo(s, "fengzhi"), stones: 0 }, p), 0, "can't pay: the next she would give");
  const wed = wedTo(s, "chilian");
  const after = deferToEmpress(wed, p.id, TEST_CASES);
  assert.equal(after.throne?.rulings.t_first, 1);
  assert.equal(affOf(after, "chilian"), 60 + THRONE_RULES.deferAffection);
  assert.deepEqual(after.throne?.deferred, ["t_first"]);
  assert.equal(deferToEmpress(s, p.id, TEST_CASES), s, "no Empress, nothing happens");
});

test("throne: the Empress stays a grave ruling once a chapter", () => {
  let s = atChapter(fresh(), 4);
  s = stepThrone(wedTo({ ...s, throne: withPressure(s.throne!, 40) }, "qingxue"), new Date(2027, 0, 4, 12).getTime());
  s = { ...s, throne: { ...s.throne!, banked: 2 } };
  const p = POLITICS[0];
  assert.equal(empressLean(s, p), 1);
  assert.ok(vetoDue(s, p, 0) && !vetoDue(s, p, 1), "only against her lean");
  assert.ok(!vetoDue(s, TEST_CASES[0], 1), "only on a grave case");
  const ruled = answerVeto(s, p.id, 0, false, POLITICS);
  assert.equal(ruled.throne?.rulings.t_warrant, 0);
  assert.equal(affOf(ruled, "qingxue"), 60 + THRONE_RULES.vetoAffection);
  assert.equal(ruled.throne?.vetoChapter, 4);
  const other = { ...p, id: "t_warrant2" };
  assert.ok(!vetoDue(ruled, other, 0), "once a chapter");
  assert.ok(vetoDue(atChapter(ruled, 5), other, 0), "again next chapter");
  const yielded = answerVeto(s, p.id, 0, true, POLITICS);
  assert.equal(yielded.throne?.rulings.t_warrant, 1, "her ruling");
  assert.equal(trustOf(yielded, "qingxue"), 50 + THRONE_RULES.yieldTrust);
  assert.deepEqual(yielded.throne?.deferred, ["t_warrant"]);
});

test("throne: climax pages resolve their speakers at play time, with fallbacks", () => {
  const scene: ClimaxScene = {
    beatId: "t_beat",
    pages: [
      { speaker: "narrator", text: "Dawn." },
      { speaker: "qingmo", text: "Qing Mo by name.", fallback: "A chronicler speaks." },
      { speaker: "astrologer", text: "The Astrologer.", fallback: "The stars are read." },
      { speaker: "marshal", text: "The Marshal." },
      { speaker: "empress", text: "The Empress.", fallback: "The second seat is empty." },
    ],
  };
  const empty = atChapter(fresh(), 10);
  const bare = resolveClimax({ ...empty, companions: empty.companions.map((c) => (c.id === "qingmo" ? { ...c, recruited: false } : c)) }, scene);
  assert.deepEqual(bare.map((l) => [l.c?.id, l.text]), [[undefined, "Dawn."], [undefined, "A chronicler speaks."], [undefined, "The stars are read."], [undefined, "The second seat is empty."]], "no Marshal, no fallback: skipped");
  let s = appoint(appoint(serving(empty, "qingmo", "tieshan"), "astrologer", "qingmo"), "marshal", "tieshan");
  s = wedTo(s, "chilian");
  const full = resolveClimax(s, scene);
  assert.equal(full.length, 4, "Qing Mo by name and as Astrologer: one page");
  assert.equal(full[1].c?.id, "qingmo");
  assert.equal(full[1].role, "Court Astrologer");
  assert.ok(full[1].text.includes("Qing Mo by name.") && full[1].text.includes("The Astrologer."));
  assert.equal(full[2].c?.id, "tieshan");
  assert.deepEqual([full[3].c?.id, full[3].role], ["chilian", "Empress"]);
  assert.ok(markClimaxSeen(s, "t_beat").throne?.climaxSeen?.includes("t_beat"));
  // The written climaxes: real beats, every speaking page with a narration to fall back on.
  for (const c of CLIMAXES) {
    assert.ok(MAIN_STORY_CHAPTERS.some((ch) => ch.beats.some((b) => b.id === c.beatId)), `climax for unknown beat ${c.beatId}`);
    for (const pg of c.pages) assert.ok(pg.speaker === "narrator" || pg.fallback, `${c.beatId}: ${pg.speaker} has no fallback`);
    assert.ok(resolveClimax(empty, c).length > 0);
  }
});

test("throne: the epilogue names the cabinet", () => {
  let s = appoint(atChapter(serving(fresh(), "xiewuyou"), 4), "chancellor", "xiewuyou");
  s = { ...s, throne: { ...s.throne!, heard: ["x"], pressure: 70 } };
  const rows = cabinetEpilogue(s);
  assert.ok(rows.some((r) => r.office === "chancellor" && r.text.includes(s.companions.find((c) => c.id === "xiewuyou")!.name)));
  assert.ok(rows.every((r) => !r.text.includes("{")));
  assert.equal(cabinetEpilogue(atChapter(fresh(), 4)).length, 0, "an unused throne says nothing");
});

test("throne: a phase-1 save loads and keeps the new fields", () => {
  const old = JSON.parse(JSON.stringify(defaultState()));
  old.throne = { offices: { chancellor: "xiewuyou" }, day: "2027-01-01", banked: 1, heard: ["aud_toad"], rulings: { aud_toad: 2 }, order: [55] };
  const loaded = normalizeState(old);
  assert.deepEqual(loaded.throne, old.throne);
  assert.equal(getPressure(loaded), 0);
  const later = { ...old.throne, pressure: 34.4, pressurePeak: 50, vetoChapter: 9, deferred: ["a"], letters: ["b"], climaxSeen: ["ch10_b5"], unrestFor: { u: 3 } };
  assert.deepEqual(normalizeState({ ...old, throne: later }).throne, later);
});

test("campaigns: each Son of Destiny's Fated Relic, the war chest, income-scaled stones, his words and Heaven's favour", () => {
  const base = fresh();
  // One relic per realm, at the tier its campaign boss asks; a shattered one a tier lower; ids known to the forge.
  for (const t of REALM_TARGETS) {
    const tier = cmTierForLevel(t.recommendedPower);
    const rel = FORGE_RECIPES.find((r) => r.id === `relic_${t.id}`);
    const shard = FORGE_RECIPES.find((r) => r.id === `relic_${t.id}_shattered`);
    assert.ok(rel && shard, `${t.id} has a relic and its shattered form`);
    assert.equal(rel!.tier, tier, `${t.id}: the relic is the boss's tier`);
    assert.equal(shard!.tier, Math.max(1, tier - 1), `${t.id}: shattered is a tier lower`);
    assert.ok(rel!.legendary && rel!.dropOnly && rel!.relicOf === t.id);
    assert.ok(INVADER_LINES[t.id]?.taunt && INVADER_LINES[t.id].surge && INVADER_LINES[t.id].fall, `${t.id} speaks`);
  }
  const t = REALM_TARGETS[0];
  // The first conquest: the relic by verdict, a war chest of the tier's materials and one piece of its gear.
  const given = rollWarSpoils(base, t, "help");
  const claimed = rollWarSpoils(base, t, "takeover");
  const shattered = rollWarSpoils(base, t, "destroy");
  assert.equal(given.relic?.kind, "given");
  assert.equal(given.relic?.gear.rarity, "Legendary");
  assert.equal(given.relic?.gear.tier, cmTierForLevel(t.recommendedPower));
  assert.deepEqual(given.relic?.gear.affixes?.map((a) => a.stat), ["attack", "defense", "hp"], "Support leaves it balanced");
  assert.equal(claimed.relic?.gear.affixes?.[0].stat, "power", "Take over claims a strong Power bonus");
  const powerAffix = claimed.relic!.gear.affixes![0].value;
  assert.ok(powerAffix > given.relic!.gear.affixes!.reduce((m, a) => Math.max(m, a.stat === "attack" ? a.value : 0), 0), "the claimed Power is strong");
  assert.equal(shattered.relic?.kind, "shattered");
  assert.equal(shattered.relic?.gear.tier, cmTierForLevel(t.recommendedPower) - 1, "Destroy shatters it a tier lower");
  const qty = (sp: typeof given) => sp.chest.reduce((n, c) => n + c.qty, 0);
  assert.ok(qty(shattered) > qty(given), "and adds rare materials");
  assert.ok(given.chest.every((c) => c.qty > 0) && given.gear?.tier === cmTierForLevel(t.recommendedPower), "a war chest of the realm's tier");
  assert.ok(given.nextZone, "the campaign leads to a hunting ground");
  const won = applyWarSpoils(base, given);
  assert.equal(won.inventoryGear.length, base.inventoryGear.length + 2, "relic and chest gear in the bag");
  for (const c of given.chest) assert.equal(won.resources[c.key], (base.resources[c.key] ?? 0) + c.qty);
  // A prepared march (4/4) bumps the chest's gear a grade: with a roll of 0.99 an elite drop is Common, so Spirit.
  const marched = { ...base, activeCampaign: { realmId: t.id, stageIndex: 2, preparedScore: 4, unpreparedPenalty: false, heroHpPct: 100, heroAtkBuffPct: 0, bossWeakenPct: 0, bonusStones: 0, stageLog: [] } };
  assert.equal(rollWarSpoils(marched, t, "help", () => 0.99).gear?.rarity, "Spirit");
  assert.equal(rollWarSpoils(base, t, "help", () => 0.99).gear?.rarity, "Common");
  // A patrol: stones, and only now and then an echo of the relic at Heaven grade.
  const held = { ...base, conqueredRealms: [t.id] };
  assert.equal(rollWarSpoils(held, t, "help", () => 0.5).relic, undefined);
  const echo = rollWarSpoils(held, t, "help", () => 0.01).relic;
  assert.ok(echo?.kind === "echo" && echo.gear.rarity === "Heaven" && !echo.gear.legendary, "a patrol's echo");
  // Stones keep pace with income once it outgrows the written amount (never below it).
  assert.ok(campaignStones(base, t, "help") >= t.outcomes.help.stones);
  const rich = { ...base, realmIndex: 6, stones: 0 };
  const rates = calculateEconomyRates(rich);
  assert.ok(campaignStones(rich, t, "help") >= Math.round(rates.stonesPerSec * 90 * 60 * 0.9), "a verdict is worth an hour and a half of income at a high realm");
  assert.ok(campaignStones(rich, t, "patrol") < campaignStones(rich, t, "help"), "a patrol pays less");
  // Heaven's favour: once, at half health, a heal unless your worn gear averages his tier.
  const duel = { targetId: t.id, playerHp: 100, playerMaxHp: 100, enemyHp: 600, enemyMaxHp: 1000, turn: 3, partyIds: [], comboReady: false, battleLog: [], outcome: "ongoing" as const, postResolved: false };
  assert.equal(heavensFavour(base, duel, t, 600), null, "not above half");
  const surge = heavensFavour(base, duel, t, 450);
  assert.ok(surge && !surge.shrugged && surge.enemyHp === 450 + Math.round(1000 * HEAVENS_FAVOUR_HEAL), JSON.stringify(surge));
  assert.equal(heavensFavour(base, { ...duel, favourSpent: true }, t, 450), null, "only once");
  assert.equal(heavensFavour(base, duel, t, 0), null, "not on the killing blow");
  const tier = cmTierForLevel(t.recommendedPower);
  const lv = XP_TABLE[40];
  const kit = HERO_POSITIONS.map((pos) => createGearInstance(FORGE_RECIPES.find((r) => r.tier === tier && r.slot === (pos === "ring2" ? "ring" : pos) && !r.legendary)!, "Common"));
  const geared = { ...base, skillXp: { ...base.skillXp, blade: lv, flyingsword: lv, spellcraft: lv, ironbody: lv }, inventoryGear: kit, protagonistGear: Object.fromEntries(HERO_POSITIONS.map((pos, i) => [pos, kit[i].uid])) } as typeof base;
  assert.ok(wornGearAvgTier(geared) >= tier);
  const shrug = heavensFavour(geared, duel, t, 450);
  assert.ok(shrug?.shrugged && shrug.enemyHp === 450 && shrug.heal === 0, "your gear shrugs it off");
  // His taunt opens the duel, in the log too.
  const opened = withInvaderTaunt(duel, t);
  assert.equal(opened.speech?.kind, "taunt");
  assert.ok(opened.battleLog[0].startsWith(t.enemyName));
});

// ----------------------------------------------------------------------------- the idle engine (Dec 2026 audit)
test("gathering XP keeps its fraction: one action a tick earns what the same actions in one go do", async () => {
  const { performGatherActions, skillLevel } = await import("../src/game/skillsEngine");
  const base = fresh();
  // A spot well below the level, so each action is worth a fraction of XP (outgrown work) and no level is crossed.
  const node = GATHERING_NODES.find((n) => n.skill === "mining" && n.reqLevel === 1)!;
  const s = { ...base, skillXp: { ...base.skillXp, mining: XP_TABLE[40] } } as typeof base;
  const lv = skillLevel(s, "mining");
  let one = s;
  for (let i = 0; i < 200; i += 1) one = performGatherActions(one, node, 1, { player: true }).state;
  const batch = performGatherActions(s, node, 200, { player: true }).state;
  assert.equal(skillLevel(one, "mining"), lv, "no level crossed (the test assumes one XP rate)");
  const a = (one.skillXp.mining ?? 0) - (s.skillXp.mining ?? 0);
  const b = (batch.skillXp.mining ?? 0) - (s.skillXp.mining ?? 0);
  assert.ok(Math.abs(a - b) <= 1, `one at a time ${a} XP, in one go ${b}`);
  const carry = one.lifeSkills.gatherXpCarry?.mining ?? 0;
  assert.ok(carry >= 0 && carry < 1, `carry ${carry}`);
  // Older saves load without it, and it survives a save.
  assert.equal(normalizeState(JSON.parse(JSON.stringify(one))).lifeSkills.gatherXpCarry?.mining, carry);
});

test("a long absence at the fastest gathering pace is paid in the catch-up, not on the next tick", async () => {
  const { gatherActionMs } = await import("../src/game/skillsEngine");
  const node = GATHERING_NODES.find((n) => n.id === "mine_copper")!;
  const s = { ...fresh(), activeTask: { kind: "gather" as const, nodeId: node.id, progressMs: 0 } };
  const actionMs = gatherActionMs(s, node);
  // Twelve hours of 600 ms actions (72,000), handed over as banked progress: a cap of 50,000 kept a third back.
  const banked = { ...s, activeTask: { ...s.activeTask, progressMs: 72_000 * actionMs } };
  const after = stepLifeSkills(banked, 1000, Date.now());
  assert.ok((after.activeTask as { progressMs: number }).progressMs < actionMs * 2, "progress held back for the next tick");
});

// ----------------------------------------------------------------------------- overseer queues (owner, Dec 2026)
/** A mining overseer who may work copper and cold iron, the bag empty of both. */
async function overseerSetup(queue?: { nodeId: string; cap?: number }[]) {
  const { assignOverseer, setOverseerQueue } = await import("../src/game/skillsEngine");
  const base = fresh();
  const comp = base.companions[0];
  let s = {
    ...base,
    realmIndex: Math.max(base.realmIndex, 1),
    skillXp: { ...base.skillXp, mining: XP_TABLE[10] },
    companions: base.companions.map((c) => (c.id === comp.id ? { ...c, recruited: true } : c)),
    resources: { ...base.resources, copper_ore: 0, cold_iron: 0 },
  } as GameState;
  s = assignOverseer(s, "mining", comp.id, "mine_copper");
  if (queue) s = setOverseerQueue(s, "mining", queue);
  return s;
}

test("an overseer works the first spot to its cap, then the next", async () => {
  const { overseerTarget } = await import("../src/game/skillsEngine");
  let s = await overseerSetup([{ nodeId: "mine_copper", cap: 20 }, { nodeId: "mine_iron" }]);
  assert.equal(s.lifeSkills.overseers.mining?.queue?.length, 2);
  assert.equal(overseerTarget(s, "mining")?.id, "mine_copper");
  const now = Date.now();
  for (let i = 0; i < 40 && (s.resources.copper_ore ?? 0) < 20; i += 1) s = stepLifeSkills(s, 60_000, now + i * 60_000);
  assert.ok((s.resources.copper_ore ?? 0) >= 20, "copper reached its cap");
  assert.equal(overseerTarget(s, "mining")?.id, "mine_iron", "on to the next spot");
  const copper = s.resources.copper_ore ?? 0;
  s = stepLifeSkills(s, 10 * 60_000, now + 3_600_000);
  assert.equal(s.lifeSkills.overseers.mining?.nodeId, "mine_iron", "nodeId names the spot worked now");
  assert.ok((s.resources.cold_iron ?? 0) > 0, "iron gathered");
  assert.ok((s.resources.copper_ore ?? 0) <= copper + 2, "copper left alone (only a stray bonus find)");
});

test("an overseer rests when every spot is stocked, and goes back when stock is used", async () => {
  const { overseerTarget, canUseNode, currentActivity } = await import("../src/game/skillsEngine");
  let s = await overseerSetup([{ nodeId: "mine_copper", cap: 30 }, { nodeId: "mine_iron", cap: 30 }]);
  // Everything they can mine is at the queue's mark (30): only then do they rest.
  const stocked: Record<string, number> = {};
  for (const n of GATHERING_NODES) if (n.skill === "mining" && canUseNode(s, n)) stocked[n.primaryDrop.key] = 30;
  s = { ...s, resources: { ...s.resources, ...stocked, copper_ore: 30, cold_iron: 40 } };
  assert.equal(overseerTarget(s, "mining"), null, "all stocked: resting");
  assert.equal(currentActivity(s, "mining"), "Overseer at rest · all stocked", "the line says why");
  const rested = stepLifeSkills(s, 30 * 60_000, Date.now());
  assert.equal(rested.resources.copper_ore, 30, "no copper while resting");
  assert.equal(rested.resources.cold_iron, 40, "no iron while resting");
  // You spend some copper: they go back to it by themselves.
  const used = { ...rested, resources: { ...rested.resources, copper_ore: 5 } };
  assert.equal(overseerTarget(used, "mining")?.id, "mine_copper");
  const back = stepLifeSkills(used, 30 * 60_000, Date.now());
  assert.ok((back.resources.copper_ore ?? 0) >= 30, "copper topped up again");
  assert.ok((back.resources.copper_ore ?? 0) <= 34, `stops near the cap (${back.resources.copper_ore})`);
  // The queue survives a save.
  assert.deepEqual(normalizeState(JSON.parse(JSON.stringify(back))).lifeSkills.overseers.mining?.queue, back.lifeSkills.overseers.mining?.queue);
});

test("an overseer whose queue is stocked moves on to the lowest stock of the craft, up to the queue's highest cap", async () => {
  const { overseerTarget, overseerWork, canUseNode } = await import("../src/game/skillsEngine");
  let s = await overseerSetup([{ nodeId: "mine_copper", cap: 20 }, { nodeId: "mine_iron", cap: 40 }]);
  s = { ...s, realmIndex: 4, skillXp: { ...s.skillXp, mining: XP_TABLE[40] } };
  const others = GATHERING_NODES.filter((n) => n.skill === "mining" && canUseNode(s, n) && n.id !== "mine_copper" && n.id !== "mine_iron");
  assert.ok(others.length >= 2, "the setup needs other spots to move on to");
  const stock: Record<string, number> = {};
  others.forEach((n, i) => (stock[n.primaryDrop.key] = i === 0 ? 3 : 500));
  s = { ...s, resources: { ...s.resources, ...stock, copper_ore: 20, cold_iron: 40 } };
  const work = overseerWork(s, "mining");
  assert.equal(work?.node.id, others[0].id, "the lowest stock of the craft");
  assert.equal(work?.spare, true);
  assert.equal(work?.cap, 40, "filled to the queue's highest cap");
  const key = others[0].primaryDrop.key;
  const now = Date.now();
  for (let i = 0; i < 60 && (s.resources[key] ?? 0) < 40; i += 1) s = stepLifeSkills(s, 60_000, now + i * 60_000);
  assert.ok((s.resources[key] ?? 0) >= 40, "the spare spot reached the mark");
  assert.ok((s.resources[key] ?? 0) <= 46, `and stopped near it (${s.resources[key]})`);
  assert.equal(overseerTarget(s, "mining"), null, "nothing below the mark: resting");
  // The queue comes first again as soon as one of its spots is below its cap.
  assert.equal(overseerTarget({ ...s, resources: { ...s.resources, copper_ore: 2, [key]: 0 } }, "mining")?.id, "mine_copper");
});

test("the Spirit Vein master's line names the gathering speed it grants", () => {
  const s = fresh();
  const fit = getCompanionHallFit(s.companions[0], "spirit_vein", "asked", 4);
  assert.ok(fit.gatherSpeedPct > 0);
  assert.ok(fit.effectLabel.includes(`+${fit.gatherSpeedPct}% Gather Speed`), fit.effectLabel);
});

test("an overseer from an older save (no queue) works their one spot as before", async () => {
  const { overseerTarget } = await import("../src/game/skillsEngine");
  const s = await overseerSetup();
  const old = normalizeState(JSON.parse(JSON.stringify({ ...s, lifeSkills: { ...s.lifeSkills, overseers: { mining: { companionId: s.companions.find((c) => c.recruited)!.id, nodeId: "mine_copper", progressMs: 0 } } } })));
  assert.equal(old.lifeSkills.overseers.mining?.queue, undefined);
  assert.equal(overseerTarget(old, "mining")?.id, "mine_copper");
  const after = stepLifeSkills({ ...old, resources: { ...old.resources, copper_ore: 1_000_000 } }, 30 * 60_000, Date.now());
  assert.ok((after.resources.copper_ore ?? 0) > 1_000_000, "no cap: works on however much is held");
  assert.equal(after.lifeSkills.overseers.mining?.nodeId, "mine_copper");
});

test("twelve hours away don't run an overseer far past a cap", async () => {
  const { gatherActionMs, overseerSpeed } = await import("../src/game/skillsEngine");
  const s = await overseerSetup([{ nodeId: "mine_copper", cap: 150 }, { nodeId: "mine_iron", cap: 100 }]);
  const node = GATHERING_NODES.find((n) => n.id === "mine_copper")!;
  const comp = s.companions.find((c) => c.recruited)!;
  // One 10-minute chunk at this pace would be dozens of actions; the cap must hold well inside that.
  const perChunk = Math.floor(600_000 / (gatherActionMs(s, node) / overseerSpeed(comp.level)));
  assert.ok(perChunk > 20, `a chunk is ${perChunk} actions`);
  const away = stepLifeSkills(s, 12 * 3_600_000, Date.now());
  const copper = away.resources.copper_ore ?? 0;
  const iron = away.resources.cold_iron ?? 0;
  assert.ok(copper >= 150 && copper <= 150 + 6, `copper ${copper} for a cap of 150`);
  assert.ok(iron >= 100 && iron <= 100 + 6, `iron ${iron} for a cap of 100`);
  assertFinite(away.lifeSkills.overseers, "overseers");
  // A queue keeps at most five spots, only ones you can use, each once.
  const { setOverseerQueue, OVERSEER_QUEUE_MAX } = await import("../src/game/skillsEngine");
  const q = setOverseerQueue(s, "mining", [
    { nodeId: "mine_copper", cap: 10 },
    { nodeId: "mine_copper" },
    { nodeId: "mine_starsteel" },
    { nodeId: "log_bamboo" },
    { nodeId: "mine_iron", cap: -3 },
  ]);
  assert.deepEqual(q.lifeSkills.overseers.mining?.queue, [{ nodeId: "mine_copper", cap: 10 }, { nodeId: "mine_iron" }]);
  assert.equal(OVERSEER_QUEUE_MAX, 5);
});

test("time away pays what the same time played does, levels gained on the way included", () => {
  const s: GameState = { ...fresh(), activeTask: { kind: "gather", nodeId: "mine_copper", progressMs: 0 } };
  const now = Date.now();
  // No lucky finds (a spirit pet or a piece of garb speeds the work): the two runs see the same luck.
  const random = Math.random;
  Math.random = () => 0.999;
  let away: GameState, played: GameState;
  try {
    away = stepLifeSkills(s, 12 * 3_600_000, now);
    played = s;
    for (let i = 719; i >= 0; i -= 1) played = stepLifeSkills(played, 60_000, now - i * 60_000);
  } finally {
    Math.random = random;
  }
  const a = away.lifeSkills.actions.mining ?? 0;
  const p = played.lifeSkills.actions.mining ?? 0;
  // One 12 h step kept the level-1 speed throughout: 5,932 actions against 7,429 played.
  assert.ok(Math.abs(a - p) <= p * 0.01, `away ${a} actions, played ${p}`);
});

test("cancelling an order in the middle of a queue brings the next one forward", async () => {
  const { cancelJob } = await import("../src/game/skillsEngine");
  const { finishJob } = await import("../src/game/engine");
  const base = fresh();
  const rich = { ...base, skillXp: { ...base.skillXp, cooking: 1e9 }, resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 1e6])), herbs: Object.fromEntries(Object.keys(base.herbs).map((k) => [k, 1e6])) } as typeof base;
  let q = startCraft(rich, "cooking", DISHES[0].id, 3)!;
  q = startCraft(q, "cooking", DISHES[0].id, 3)!;
  q = startCraft(q, "cooking", DISHES[0].id, 3)!;
  const [a, b, c] = q.jobs!;
  assert.equal(c.startedAt, b.endsAt);
  const after = cancelJob(q, b.id, finishJob, a.startedAt + 10);
  const c2 = after.jobs!.find((j) => j.id === c.id)!;
  assert.equal(c2.startedAt, a.endsAt, "the third order still waits out the cancelled one's time");
  assert.equal(c2.endsAt - c2.startedAt, c.durationMs);
});

test("a twelve-hour crafting order catches up quickly", () => {
  const base = fresh();
  const rich = { ...base, skillXp: { ...base.skillXp, cooking: 1e9 }, resources: Object.fromEntries(Object.keys(base.resources).map((k) => [k, 1e6])), herbs: Object.fromEntries(Object.keys(base.herbs).map((k) => [k, 1e6])) } as typeof base;
  const q = startCraft(rich, "cooking", DISHES[0].id, BULK_ORDER)!;
  const job = q.jobs![0];
  const t = performance.now();
  const done = completeFinishedJobs(q, job.endsAt + 1);
  const ms = performance.now() - t;
  assert.equal(done.jobs!.length, 0);
  // Each unit recomputed the economy (a 4,000-dish order: 2.4 s on a desktop, far more on a phone).
  assert.ok(ms < 1500, `${job.count} units took ${Math.round(ms)} ms`);
  assertFinite(done.lifeSkills, "lifeSkills");
});

test("a study's skill XP pays the levels it crosses", async () => {
  const { finishJob } = await import("../src/game/engine");
  const { LIBRARY_STUDIES } = await import("../src/data/sectBuildings");
  const def = LIBRARY_STUDIES.find((d) => d.reward.skillXp?.skill === "forging")!;
  const base = fresh();
  const s = { ...base, skillXp: { ...base.skillXp, forging: XP_TABLE[2] - 1 } } as typeof base;
  const job = createJob("library", def.id, def.name, 1000, 0);
  const after = finishJob(s, job);
  const lv = levelForXp(after.skillXp.forging ?? 0);
  assert.ok(lv >= 2, "the study crossed a level");
  assert.equal(after.lifeSkills.rewardedLevels.forging, lv, "the level was never paid");
  assert.ok(after.lifeSkills.levelUps.some((u) => u.skill === "forging" && u.level === lv), "the level was never announced");
});

test("a study is an order of rounds: paid up front, stopped with a refund, bounded by what it can give", async () => {
  const { startStudy, stopStudy, maxStudyRounds, insightLeftToday, insightMeasure, studyRests, studySkillXp, studyTechnique, masteredSec, STUDY_RULES } = await import("../src/game/study");
  const { LIBRARY_STUDIES } = await import("../src/data/sectBuildings");
  const by = (id: string) => LIBRARY_STUDIES.find((d) => d.id === id)!;
  const t0 = new Date(2027, 0, 5, 9, 0, 0).getTime();
  const base = fresh();
  let s: GameState = {
    ...base,
    stones: 1e6,
    buildings: { ...base.buildings, scripture_tower: 4 },
    herbs: { ...base.herbs, grass: 500, lotus: 500 },
    resources: { ...base.resources, spirit_ink: 5000, spirit_bamboo: 5000, copper_ore: 500, runic_sand: 500 },
  };
  // Insight: a daily measure that grows faster than the Archive's level; an order holds no more than is left of it.
  const slips = by("copy_jade_slips");
  assert.deepEqual([0, 1, 2, 3, 4, 6, 10].map(insightMeasure), [3, 3, 8, 13, 20, 36, 80]);
  assert.ok(STUDY_RULES.insightPerDayPerLevel > 0);
  assert.equal(insightLeftToday(s, t0), 20);
  assert.equal(maxStudyRounds(s, slips, t0), 20);
  let a = startStudy(s, slips.id, 1000, t0);
  const job = a.jobs!.find((j) => j.station === "library")!;
  assert.equal(job.count, 20);
  assert.equal(s.resources.spirit_ink! - a.resources.spirit_ink!, 20 * 3, "paid up front");
  assert.equal(startStudy(a, by("smithing_manuals").id, 1, t0), a, "one desk");
  const unit = stationDurationMs(slips.durationSec, 4);
  a = completeFinishedJobs(a, t0 + unit * 5 + 5);
  assert.equal(a.insightPoints - s.insightPoints, 5);
  // Stopped: the rounds not run come back.
  const stopped = stopStudy(a, job.id, t0 + unit * 5 + 10);
  assert.equal(s.resources.spirit_ink! - stopped.resources.spirit_ink!, 5 * 3);
  assert.ok(!stopped.jobs!.some((j) => j.station === "library"));
  // The whole order through: today's measure is taken, tomorrow's is fresh.
  const done = completeFinishedJobs(a, t0 + unit * 20 + 5);
  assert.equal(done.insightPoints - s.insightPoints, 20);
  assert.equal(studyRests(done, slips, t0 + unit * 20 + 10), "insight");
  assert.equal(startStudy(done, slips.id, 1, t0 + unit * 20 + 10), done);
  assert.equal(insightLeftToday(done, t0 + 24 * 3600_000), 20);
  // Mastery goes to the technique you cultivate, then to the next you know; with all mastered the study rests
  // and takes nothing (it used to take the herbs for seconds past the cap).
  const herbal = by("herbal_contemplation");
  const known = [s.activeTechniqueId, ...(s.unlockedTechniques ?? [])];
  assert.equal(studyTechnique(s), s.activeTechniqueId);
  const allDone = { ...s, techniqueMastery: Object.fromEntries(known.map((id) => [id, masteredSec()])) };
  assert.equal(studyRests(allDone, herbal, t0), "mastered");
  assert.equal(startStudy(allDone, herbal.id, 5, t0), allDone);
  const nearly = { ...s, techniqueMastery: { ...allDone.techniqueMastery, [s.activeTechniqueId]: masteredSec() - 900 } };
  assert.equal(maxStudyRounds(nearly, herbal, t0), 2, "no more rounds than it takes to master");
  let m = startStudy(nearly, herbal.id, 50, t0);
  m = completeFinishedJobs(m, t0 + stationDurationMs(herbal.durationSec, 4) * 2 + 5);
  assert.equal(m.techniqueMastery[s.activeTechniqueId], masteredSec());
  // A manual is worth more the higher the craft.
  const manual = by("smithing_manuals");
  const low = studySkillXp(s, manual);
  const high = studySkillXp({ ...s, skillXp: { ...s.skillXp, forging: XP_TABLE[60] } }, manual);
  assert.equal(low, manual.reward.skillXp!.amount);
  assert.ok(high > low * 3, `${high} vs ${low}`);
});

test("the Shadow Hall's informants settle regions, lengthen a threat's wait and send off those who would flee", async () => {
  const { NET_RULES, informants, soughtPerDay, stepNetwork, watchedRegions } = await import("../src/game/shadowNet");
  const { expireThreat, threatWaitHours, SHADOW_TUNING } = await import("../src/game/shadow");
  const { regionOrder, THRONE_RULES } = await import("../src/game/throneBonus");
  const DAY = 86_400_000;
  const t0 = 1_800_000_000_000;
  const base = fresh();
  assert.deepEqual([0, 1, 2, 4, 6, 10].map(informants), [0, 1, 2, 3, 4, 6]);
  assert.deepEqual([0, 1, 2, 4, 6, 9].map(soughtPerDay), [1, 1, 2, 3, 4, 5]);
  // No hall: nothing watched, nothing changed, the wait as it was.
  assert.equal(stepNetwork(base, t0), base);
  assert.equal(threatWaitHours(base), SHADOW_TUNING.waitHours);
  const hall = { ...base, buildings: { ...base.buildings, shadow_hall: 4 } };
  assert.equal(threatWaitHours(hall), SHADOW_TUNING.waitHours + 4 * NET_RULES.warnHoursPerLevel);
  // Only the grounds you can reach are watched (a new game: the first).
  assert.deepEqual(watchedRegions(hall), [0]);
  // The first step only starts the count; whole days then raise Order, away too, to the cap and no further.
  const started = stepNetwork(hall, t0);
  assert.equal(started.shadowNet?.at, t0);
  assert.equal(stepNetwork(started, t0 + DAY - 1), started);
  const three = stepNetwork(started, t0 + 3 * DAY + 5);
  assert.equal(regionOrder(three, 0), THRONE_RULES.orderBase + 3 * NET_RULES.orderPerDay);
  assert.equal(regionOrder(three, 1), THRONE_RULES.orderBase, "a ground not reached is not watched");
  assert.equal(three.shadowNet?.at, t0 + 3 * DAY, "the part of a day carries over");
  const long = stepNetwork(started, t0 + 40 * DAY);
  assert.equal(regionOrder(long, 0), NET_RULES.orderTo);
  assert.deepEqual(watchedRegions(long), [], "settled: nothing left to watch");
  // A threat left waiting: a foe that would flee at your name is sent off in it from Lv.3; below, it passes as before.
  const threat = { kind: "beast_tide", zi: 0, foe: "a tide of boars", foeLevel: 1, at: t0, until: t0 + 1000 };
  const strong = (s: GameState): GameState => ({ ...s, skillXp: { ...s.skillXp, blade: XP_TABLE[60], might: XP_TABLE[60], ironbody: XP_TABLE[60], vitality: XP_TABLE[60] }, shadow: { threat } });
  const sentOff = expireThreat(strong(hall), t0 + 2000);
  assert.equal(sentOff.shadow?.records?.at(-1)?.outcome, "fled");
  assert.ok(sentOff.stones > hall.stones, "its spoils came home");
  assert.equal(sentOff.shadow?.showing, undefined, "quietly: no card");
  const noHall = expireThreat(strong(base), t0 + 2000);
  assert.equal(noHall.shadow?.records?.at(-1)?.outcome, "left");
  const close = expireThreat({ ...strong(hall), shadow: { threat: { ...threat, foeLevel: 99 } } }, t0 + 2000);
  assert.equal(close.shadow?.records?.at(-1)?.outcome, "left", "a real fight is yours to answer");
});

test("the Forge's own level opens the Refinery; its lines say what each level really opens", async () => {
  const { featureOpen, featuresOpenedBy, placeOpen, HALL_OPENS } = await import("../src/game/storyUnlocks");
  const { REFINE_TUNING } = await import("../src/game/refinery");
  const { MAIN_STORY_CHAPTERS } = await import("../src/data/mainStory");
  const { getBuildingPerks } = await import("../src/data/sectBuildings");
  const { forgeTopTier } = await import("../src/data/gameData");
  assert.equal(HALL_OPENS.refine!.level, REFINE_TUNING.passAt, "the tab opens with the Refinery's first earned art");
  // A story-led game before the Refinery's scene: closed at Forge Lv.2, open at Lv.3, whatever the tale says.
  const early = { ...fresh(), storyLed: true, storyChapterIndex: 0, storyBeatIndex: 0, storyKept: undefined };
  const at = (lvl: number) => ({ ...early, buildings: { ...early.buildings, artifact_forge: lvl } });
  assert.equal(featureOpen(at(2), "refine"), false);
  assert.equal(featureOpen(at(3), "refine"), true);
  assert.equal(placeOpen(at(2), "sect", "forge:refine"), false);
  assert.equal(featureOpen(at(9), "throne"), false, "only what the hall itself earns");
  // The tale's scene still comes, without a second "Opened" seal for what the hall had opened.
  const beat = MAIN_STORY_CHAPTERS.flatMap((c) => c.beats).find((b) => b.id === "ch4_refine")!;
  assert.deepEqual(featuresOpenedBy(beat), ["refine"]);
  assert.deepEqual(featuresOpenedBy(beat, at(3)), []);
  assert.deepEqual(featuresOpenedBy(beat, at(2)), ["refine"]);
  // The hall's line follows the blueprints (it stopped at "Tier 5" from Lv.4 on).
  const forge = BUILDINGS.find((b) => b.id === "artifact_forge")!;
  assert.equal(forgeTopTier(6), 9);
  assert.ok(forge.effectSummary(6).includes("tier 9"), forge.effectSummary(6));
  assert.ok(forgeTopTier(10) > forgeTopTier(6));
  assert.ok(getBuildingPerks("artifact_forge").milestones.some((m) => m.level === 6 && m.text === "Ladder of Arms: to tier 9"));
  assert.ok(BUILDINGS.find((b) => b.id === "talisman_pavilion")!.effectSummary(4).includes("20% chance"));
});

test("a Dao-Heart manual gives battle experience, never a flat level", async () => {
  const { TRAINING_RULES, withBattleXp, xpOf } = await import("../src/game/training");
  const low = withBattleXp({ level: 5, combatXp: XP_TABLE[5] }, TRAINING_RULES.manualXp);
  assert.ok(low.level > 5, "worth levels to a beginner");
  assert.equal(low.combatXp, XP_TABLE[5] + TRAINING_RULES.manualXp);
  const high = withBattleXp({ level: 60, combatXp: XP_TABLE[60] }, TRAINING_RULES.manualXp);
  assert.equal(high.level, 60, "not a level at Lv.60");
  // A level once given flat came without experience: the gain counts from what the level stands for.
  const flat = withBattleXp({ level: 20, combatXp: 0 }, TRAINING_RULES.manualXp);
  assert.equal(flat.combatXp, XP_TABLE[20] + TRAINING_RULES.manualXp);
  assert.equal(xpOf(flat), flat.combatXp);
  assert.equal(withBattleXp({ level: 99, combatXp: XP_TABLE[99] }, 1e12).level, 99);
});

test("selling or offering a non-number amount changes nothing", async () => {
  const { sellItems, offerItems } = await import("../src/game/skillsEngine");
  const s = { ...fresh(), resources: { ...fresh().resources, copper_ore: 10 } };
  assert.equal(sellItems(s, "resource", "copper_ore", NaN), null);
  assert.equal(offerItems(s, "resource", "copper_ore", NaN), null);
  assert.ok(Number.isFinite(sellItems(s, "resource", "copper_ore", 3)!.stones));
});

test("shrine: out of Devotion the chosen blessings go dormant, and the next offering relights them", async () => {
  const { stepLifeSkills, offerItems, toggleBlessing, blessingsDormant } = await import("../src/game/skillsEngine");
  const { collectLifeBonuses } = await import("../src/data/skills/bonuses");
  const base = fresh();
  const lit = { ...base, lifeSkills: { ...base.lifeSkills, devotion: 10, activeBlessings: ["ancestor_breath"] } } as typeof base;
  const qi = (g: typeof base) => collectLifeBonuses(g).qiMult ?? 0;
  assert.ok(qi(lit) > qi(base), "a burning blessing gives its bonus");
  // 0.5 Devotion a minute: ten last twenty minutes; an hour away runs the shrine dry.
  const now = Date.now();
  const dry = stepLifeSkills(lit, 3_600_000, now);
  // The same hour's end with nothing chosen (Meditation levels in that hour add Qi of their own, by luck: a second
  // hour played for comparison ended a level apart now and then).
  const plain = { ...dry, lifeSkills: { ...dry.lifeSkills, activeBlessings: [] } } as typeof base;
  assert.equal(dry.lifeSkills.devotion, 0);
  assert.deepEqual(dry.lifeSkills.activeBlessings, ["ancestor_breath"], "the chosen blessing is kept");
  assert.ok(blessingsDormant(dry));
  assert.equal(qi(dry), qi(plain), "a dormant blessing gives nothing");
  // More time away changes nothing (no log line every tick, Devotion never below 0).
  const later = stepLifeSkills(dry, 3_600_000, Date.now());
  assert.equal(later.lifeSkills.devotion, 0);
  const told = (g: typeof base) => JSON.stringify(g.log).split("lie dormant").length - 1;
  assert.equal(told(dry), 1, "the log says so once");
  assert.equal(told(later), 1, "and not again while it stays empty");
  // One offering and it burns again, by itself.
  const fed = offerItems({ ...dry, resources: { ...dry.resources, copper_ore: 50 } }, "resource", "copper_ore", 50)!;
  assert.ok(fed.lifeSkills.devotion > 0 && !blessingsDormant(fed));
  assert.ok(qi(fed) > qi(plain), "relit with the offering");
  // A blessing can be chosen with an empty shrine: it waits dormant. Ending one still works.
  const chosen = toggleBlessing(base, "ancestor_breath")!;
  assert.deepEqual(chosen.lifeSkills.activeBlessings, ["ancestor_breath"]);
  assert.ok(blessingsDormant(chosen));
  assert.deepEqual(toggleBlessing(dry, "ancestor_breath")!.lifeSkills.activeBlessings, []);
});

test("shrine: Devotion's cap grows with Dao Rites, and a surplus offering fills it", async () => {
  const { devotionCap, devotionLastsHours, blessingDrain } = await import("../src/game/skillsEngine");
  const base = fresh();
  assert.equal(devotionCap(base), 5000, "a new shrine holds what it always did");
  const master = { ...base, realmIndex: 8, skillXp: { ...base.skillXp, rites: XP_TABLE[99] } } as typeof base;
  assert.equal(devotionCap(master), 29_500);
  // The four dearest blessings at Lv.99 burn 12.5 a minute: a full shrine lasts between 36 and 48 hours.
  const four = { ...master, lifeSkills: { ...master.lifeSkills, devotion: devotionCap(master), activeBlessings: ["sovereign_mandate", "hearth_of_ancestors", "thunder_ward", "bountiful_earth"] } } as typeof base;
  assert.equal(blessingDrain(four), 12.5);
  const hours = devotionLastsHours(four)!;
  assert.ok(hours >= 36 && hours <= 48, `a full shrine lasts ${hours} h`);
  assert.equal(devotionLastsHours(master), null, "nothing chosen, nothing to last");
  // A big surplus fills the larger cap (it stopped at 5,000), and never goes past it.
  const rich = { ...master, resources: { ...master.resources, pheasant_plume: 500_000 } } as typeof base;
  const after = offerSurplus(rich, 1000)!;
  assert.equal(after.lifeSkills.devotion, devotionCap(after));
  assert.ok(after.lifeSkills.devotion > 5000);
  // At Lv.1 the same pile still stops at the old cap (plus what the levels it earned add).
  const novice = offerSurplus({ ...base, resources: { ...base.resources, pheasant_plume: 2000 } } as typeof base, 1000)!;
  assert.ok(novice.lifeSkills.devotion <= devotionCap(novice));
});

test("gate: with nobody waiting, the tab names who comes next and what brings them", async () => {
  const { gateNextLine } = await import("../src/game/gateNext");
  const base = fresh();
  const line = gateNextLine(base);
  assert.ok(line && line.startsWith("Next · "), String(line));
  // Everyone recruited: nothing more to say.
  const all = { ...base, companions: base.companions.map((c) => ({ ...c, recruited: true })) } as typeof base;
  assert.equal(gateNextLine(all), null);
  // Only people the story brings in are left: the earliest chapter and how many come with it.
  const { storyBringsIn, introOf } = await import("../src/data/storyIntro");
  const story = base.companions.filter((c) => !c.staysInDomain && storyBringsIn(c));
  assert.ok(story.length > 0);
  const firstCh = Math.min(...story.map((c) => introOf(c)!.chapterIndex));
  const count = story.filter((c) => introOf(c)!.chapterIndex === firstCh).length;
  const onlyStory = { ...base, storyChapterIndex: 0, storyBeatIndex: 0, storyBeatsSeen: [], storyLog: [], companions: base.companions.map((c) => (story.includes(c) ? c : { ...c, recruited: true })) } as typeof base;
  const { MAIN_STORY_CHAPTERS } = await import("../src/data/mainStory");
  assert.equal(gateNextLine(onlyStory), `Next · Chapter ${MAIN_STORY_CHAPTERS[firstCh].chapterNum} · ${count} guest${count > 1 ? "s" : ""}`);
});

test("the 1 s tick covers the real time since the last one", async () => {
  const { tickStepMs } = await import("../src/game/engine");
  assert.equal(tickStepMs(1_000_000, 1_001_000), 1000);
  assert.equal(tickStepMs(1_000_000, 1_001_350), 1350, "a late tick lost the extra");
  assert.equal(tickStepMs(1_000_000, 1_012_000), 12_000, "a glance away under 20 s was lost");
  assert.equal(tickStepMs(1_000_000, 400_000), 1000, "a clock set back still moves on a second");
});

// ----------------------------------------------------------------------------- report
costarTests().then(aiHandlerTests).then(pacingTests).then(() => Promise.all(pending)).then(() => {
  for (const f of failures) console.log(f);
  console.log(`\n${passed} passed, ${failures.length} failed`);
  process.exit(failures.length ? 1 : 0);
});

test("story: closing a chapter leaves its named heirloom once, worth wearing", () => {
  for (const ch of MAIN_STORY_CHAPTERS) assert.ok(STORY_HEIRLOOMS[ch.id], `${ch.id} has an heirloom`);
  const s = fresh();
  const piece = chapterHeirloom(s, "ch1_ashes_of_cloudpeak");
  assert.ok(piece);
  assert.equal(piece!.name, "Cloudpeak Ash-Sword");
  assert.equal(piece!.rarity, "Immortal");
  assert.equal(piece!.slot, "weapon");
  assert.ok(piece!.masterLore);
  const after = grantChapterHeirloom(s, "ch1_ashes_of_cloudpeak", piece);
  assert.equal(after.inventoryGear.length, s.inventoryGear.length + 1);
  assert.equal(chapterHeirloom(after, "ch1_ashes_of_cloudpeak"), null, "only once");
  assert.equal(grantChapterHeirloom(after, "ch1_ashes_of_cloudpeak", piece), after);
  const loaded = normalizeState(JSON.parse(JSON.stringify(after)));
  assert.deepEqual(loaded.storyHeirlooms, ["ch1_ashes_of_cloudpeak"]);
});

// The Walk (Dec 2026): rarer encounters, rewards grown to your realm, moments with the one beside you.
import { WALK_MEMORY_FRAMES, WALK_MOMENTS, generateWalkMoment, isWalkSeenKey, memoryLately, memoryRef, walkIntimate, walkIntimatePool, walkMemories, walkTidbitsFor } from "../src/data/walkMoments";
import { WALK_TIDBITS } from "../src/data/walkTidbits";
import { WALK_REWARD_TUNING, scaleWalkChoice, walkEncounterDue, walkMessage } from "../src/game/walkRewards";
import { generateSpiritWalkEncounter } from "../src/data/spiritWalkData";
import { hasLingeriePose, LINGERIE_MIN_MILESTONES } from "../src/data/companionIllustrations";

test("windows that stop taking touches as they close take them again when reopened", () => {
  // Dec 2026: the Walk's next moment, opened while the last was still closing, could not be tapped until a restart.
  for (const f of ["cultivate/ParchmentDialog", "ui/Sheet", "world/Lightbox"]) {
    const src = readFileSync(`src/components/${f}.tsx`, "utf8");
    for (const part of src.split("animate={").slice(1)) {
      const own = part.split("exit={");
      if (own.length > 1 && own[1].split("\n")[0].includes('pointerEvents: "none"')) assert.ok(own[0].includes('pointerEvents: "auto"'), `${f}: a closing window reopened would ignore touches`);
    }
  }
});

test("walk: encounters come after a gap, the first one early", () => {
  const T = WALK_REWARD_TUNING;
  assert.equal(walkEncounterDue({ spiritWalkSteps: 0 }, 1, 0), false);
  assert.equal(walkEncounterDue({ spiritWalkSteps: 2 }, T.firstAt, 0.99), true, "the first comes at once");
  for (let gap = 1; gap < T.minGap; gap += 1) assert.equal(walkEncounterDue({ spiritWalkSteps: 10, walkLastEncounterAt: 10 }, 10 + gap, 0), false);
  assert.equal(walkEncounterDue({ spiritWalkSteps: 20, walkLastEncounterAt: 10 }, 10 + T.minGap, 0), true);
  assert.equal(walkEncounterDue({ spiritWalkSteps: 20, walkLastEncounterAt: 10 }, 10 + T.minGap, 0.99), false);
  // Rarer than before (every 4th stride): about one in nine on average.
  let st: { spiritWalkSteps: number; walkLastEncounterAt?: number } = { spiritWalkSteps: 0 };
  let hits = 0;
  for (let n = 1; n <= 9000; n += 1) {
    if (walkEncounterDue(st, n)) { hits += 1; st = { spiritWalkSteps: n, walkLastEncounterAt: n }; } else st = { ...st, spiritWalkSteps: n };
  }
  assert.ok(hits > 700 && hits < 1300, `about 1000 encounters in 9000 strides, got ${hits}`);
});

test("walk: rewards grow with the realm, never below what is written", () => {
  const written = { label: "x", tone: "neutral" as const, msg: "x", qi: 25, stones: 30, skillXp: { skill: "might" as const, amount: 30 }, herbs: { grass: 2 }, affection: 5 };
  const early = fresh();
  const late = { ...fresh(), realmIndex: 6, qi: 1e9 };
  const a = scaleWalkChoice(early, written);
  const b = scaleWalkChoice(late, written);
  for (const ch of [a, b]) {
    assert.ok((ch.qi ?? 0) >= 25 && (ch.stones ?? 0) >= 30 && (ch.skillXp?.amount ?? 0) >= 30);
    assert.equal(ch.affection, 5, "bonds stay as written");
  }
  assert.ok((b.qi ?? 0) > (a.qi ?? 0), `Qi grows: ${a.qi} → ${b.qi}`);
  assert.ok(((b.herbs as Record<string, number>).grass ?? 0) > 2, "herbs grow with the realm");
});

test("walk: the old reward note leaves the message", () => {
  assert.equal(walkMessage("She smiles. (+5 Affection, +20 Stones)"), "She smiles.");
  assert.equal(walkMessage("You rest by the stream (+15 Qi)"), "You rest by the stream.");
  assert.equal(walkMessage("Nothing to strip here."), "Nothing to strip here.");
});

test("walk: every moment is well formed", () => {
  for (const [tier, list] of Object.entries(WALK_MOMENTS)) {
    assert.ok(list.length >= 4, `${tier} has moments`);
    const ids = new Set<string>();
    for (const m of list) {
      assert.ok(!ids.has(m.id), `unique ${m.id}`);
      ids.add(m.id);
      const c = fresh().companions.find((x) => x.gender === (tier === "himEveryday" ? "male" : "female"))!;
      const b = m.build(c);
      assert.ok(b.title && b.text && b.choices.length >= 2, `${m.id} builds`);
      for (const ch of b.choices) assert.ok(ch.label && ch.tone && ch.msg, `${m.id} choice`);
    }
  }
});

test("walk: moments follow how far she has come", () => {
  const s = fresh();
  const man = { ...s.companions.find((c) => c.gender === "male")!, recruited: true, kissCount: 9 };
  for (let i = 0; i < 40; i += 1) {
    const m = generateWalkMoment(s, man, i / 40, 0.5);
    assert.ok(m && !m.intimate && WALK_MOMENTS.himEveryday.some((x) => `walkwith:${x.id}` === m.templateKey));
  }
  const base = s.companions.find((c) => c.gender === "female" && hasLingeriePose(c))!;
  const stranger = { ...base, recruited: true, kissCount: 0, formalRank: undefined, completedMilestones: [] };
  for (let i = 0; i < 40; i += 1) {
    const k = generateWalkMoment(s, stranger, i / 40, 0.5)?.templateKey;
    assert.ok(WALK_MOMENTS.herEveryday.some((x) => `walkwith:${x.id}` === k), `${stranger.id} at ${i}: ${k}`);
  }
  const kissed = { ...stranger, kissCount: 1 };
  const rk = generateWalkMoment(s, kissed, 0.01, 0.5)?.templateKey;
  assert.ok(WALK_MOMENTS.romance.some((x) => `walkwith:${x.id}` === rk), `a kissed woman can walk in romance (${rk})`);
  const lover = { ...kissed, completedMilestones: Array.from({ length: LINGERIE_MIN_MILESTONES }, (_, i) => `m${i}`) };
  assert.ok(walkIntimate(lover));
  const night = generateWalkMoment(s, lover, 0.01, 0.5)!;
  assert.ok(night.intimate && night.withId === lover.id);
  if (night.art) assert.ok(["boudoir", "nights"].includes(night.art.category));
  assert.ok(!generateWalkMoment(s, lover, 0.99, 0.5)?.intimate, "not every time");
});

test("walk: no chance meeting with the one beside you; walkWith survives a reload", () => {
  const s = fresh();
  const mate = s.companions.find((c) => c.gender === "female")!;
  const st = { ...s, walkWith: mate.id, companions: s.companions.map((c) => ({ ...c, recruited: true })) };
  for (let i = 0; i < 200; i += 1) {
    const e = generateSpiritWalkEncounter(st);
    if (!e.withId) assert.notEqual(e.speakerId, mate.id);
  }
  assert.equal(normalizeState(JSON.parse(JSON.stringify(st))).walkWith, mate.id);
});

test("walk: every companion has eight stories of their own, well formed", () => {
  const s = fresh();
  const ids = new Set<string>();
  for (const c of s.companions) {
    const list = WALK_TIDBITS[c.id] ?? [];
    assert.equal(list.length, 8, `${c.id} has eight stories`);
    assert.deepEqual(list.map((t) => t.minAffection).sort((x, y) => x - y), [0, 0, 15, 35, 45, 60, 75, 90], `${c.id} opens 0, 0, 15, 35, 45, 60, 75, 90`);
    for (const t of list) {
      assert.ok(t.id.startsWith(`${c.id}_`) && !ids.has(t.id), `unique id ${t.id}`);
      ids.add(t.id);
      assert.ok(t.title && t.text.length > 120, `${t.id} has a story`);
      assert.ok(!t.look || ["festival", "winter", "summer", "travel", "battle"].includes(t.look), `${t.id} look`);
      assert.deepEqual(t.choices.map((ch) => ch.tone).sort(), ["demon", "neutral", "right"], `${t.id} one choice per tone`);
      for (const ch of t.choices) assert.ok(ch.label && ch.msg && !/\(\+\d/.test(ch.msg), `${t.id} choice`);
    }
  }
});

test("walk: untold stories come first, then now and then again", () => {
  const s = fresh();
  const c = { ...s.companions.find((x) => x.gender === "male")!, recruited: true, affection: 80 };
  const all = walkTidbitsFor(c);
  assert.equal(all.length, 7, "all but the one at 90");
  assert.equal(walkTidbitsFor({ ...c, affection: 10 }).length, 2, "two at first meeting");
  assert.equal(walkTidbitsFor({ ...c, affection: 95 }).length, 8, "all eight when closest");
  const m = generateWalkMoment(s, c, 0.9, 0.01)!;
  assert.ok(m.templateKey?.startsWith("walktid:") && isWalkSeenKey(m.templateKey!) && m.choices.every((ch) => ch.companionId === c.id));
  const told = { ...s, walkSeen: all.map((t) => `walktid:${t.id}`) };
  assert.ok(!generateWalkMoment(told, c, 0.9, 0.2)!.templateKey!.startsWith("walktid:"), "all told: not at 0.2");
  assert.ok(generateWalkMoment(told, c, 0.9, 0.01)!.templateKey!.startsWith("walktid:"), "but retold now and then");
  assert.deepEqual(walkMemories(s, c), [], "nothing lived yet, nothing to remember");
  for (const f of WALK_MEMORY_FRAMES) for (const who of [c, { ...c, gender: "female" as const }]) {
    const w = who.gender === "female" ? { she: "she", She: "She", her: "her", hers: "her", him: "her" } : { she: "he", She: "He", her: "his", hers: "his", him: "him" };
    assert.ok(f.text(who, w, "the first time you took my side").toLowerCase().includes("the first time you took my side"));
  }
  // A memory is spoken of in their own words, never by a chapter's title (“Do you remember ‘I. …’” read like a menu).
  for (const m of [{ category: "tale" as const, id: "x_1", label: "I. Whetstone and Wine" }, { category: "talks" as const, id: "x_t03", label: "Old Scars" }]) {
    const ref = memoryRef(m);
    assert.ok(!ref.includes(m.label) && !/[‘’]|\b[IVX]+\./.test(ref), `no title in the memory: ${ref}`);
  }
  assert.ok(memoryLately(["walkart:tale/x_1", "walk:a"]) && !memoryLately(["walk:a"]), "one memory per stretch of road");
});

test("walk: a moment on the ridge is written into their book", async () => {
  const { journal } = await import("../src/game/bookJournal");
  const { buildCompanionBook } = await import("../src/game/companionBook");
  const s = fresh();
  const c = { ...s.companions[0], recruited: true };
  const st = journal({ ...s, companions: s.companions.map((x) => (x.id === c.id ? c : x)) }, c.id, {
    k: "walk", kind: "story", title: "The Yellow Dog Test", scene: "A dog follows you.", you: "Feed the dog", outcome: "It followed you home.", at: Date.now(),
  });
  const book = JSON.stringify(buildCompanionBook(st, c));
  assert.ok(book.includes("The Yellow Dog Test") && book.includes("Feed the dog") && book.includes("It followed you home."), "the walk chapter is in the book");
});

test("walk: her private pictures take turns, none repeats before the rest have shown", () => {
  const s = fresh();
  const base = s.companions.find((c) => c.gender === "female" && hasLingeriePose(c))!;
  const lover = { ...base, recruited: true, kissCount: 3, completedMilestones: Array.from({ length: LINGERIE_MIN_MILESTONES }, (_, i) => `m${i}`) };
  let st = { ...s, walkSeen: [] as string[] };
  const shown: string[] = [];
  // The scenes that fit her this season (some are left out for a royal, a shy one, a snowbound hut in summer).
  const eligible = walkIntimatePool(lover);
  assert.ok(eligible.length >= 8 && eligible.length <= WALK_MOMENTS.intimate.length, `enough scenes take turns: ${eligible.length}`);
  for (let i = 0; i < eligible.length; i += 1) {
    const m = generateWalkMoment(st, lover, 0.01, 0.5)!;
    assert.ok(m.intimate);
    assert.ok(eligible.some((x) => `walkwith:${x.id}` === m.templateKey), `only scenes that fit her: ${m.templateKey}`);
    // Without painted art (tests run outside the app) each scene stands for its picture.
    const k = m.seenKey ?? m.templateKey!;
    assert.ok(!shown.includes(k), `no repeat before all have shown: ${k}`);
    shown.push(k);
    st = { ...st, walkSeen: [...st.walkSeen.filter((x) => x !== k), k], recentEventIds: [...(st.recentEventIds ?? []), m.templateKey!] };
  }
  const again = generateWalkMoment(st, lover, 0.01, 0.5)!;
  assert.equal(again.seenKey ?? again.templateKey, shown[0], "then the one shown longest ago");
});

test("walk: intimate scenes leave out who and when they don't fit", () => {
  const s = fresh();
  const her = (id: string) => s.companions.find((c) => c.id === id)!;
  const ids = (c: Companion, o: { road?: string; season?: "spring" | "summer" | "autumn" | "winter" }) => walkIntimatePool(c, o).map((m) => m.id);
  assert.ok(!ids(her("huaqing"), { season: "spring" }).includes("her_silk_lamplight"), "no empress mistaken for the lord’s hospitality");
  assert.ok(ids(her("waner"), { season: "spring" }).includes("her_silk_lamplight"));
  assert.ok(!ids(her("linyue"), { season: "spring" }).includes("her_red_ribbon"), "no ribbon game for a shy one");
  assert.ok(!ids(her("waner"), { season: "summer" }).includes("her_mountain_hut"), "no snowbound hut in summer");
  assert.ok(ids(her("waner"), { season: "winter" }).includes("her_mountain_hut"));
  assert.ok(!ids(her("waner"), { season: "winter" }).includes("her_river_night"), "no wading in a winter river");
  const road = ids(her("waner"), { season: "spring", road: "The Salt Road" });
  assert.ok(road.length >= 8 && !road.includes("her_red_pavilion") && !road.includes("her_ridge_dawn"), "on a journey, no ridge scenes");
});

test("while you were away: everyone has words of their own; a sovereign speaks after a walk; “Brother” waits for the oath", () => {
  const s = fresh();
  for (const c of s.companions) {
    for (const k of ["fell", "rise", "level", "hunt", "walk", "quiet"] as const) {
      const line = AWAY_VOICES[c.id]?.[k];
      assert.ok(line && line.length > 30, `${c.id} ${k}`);
      assert.ok(!/\{(?!realm\}|skill\}|n\}|season\}|bro\})/.test(line), `${c.id} ${k}: known placeholders only`);
    }
  }
  const sov = s.companions.find((c) => c.staysInDomain)!;
  const withHer = { ...s, walkWith: sov.id, spiritWalkSteps: 10, companions: s.companions.map((c) => (c.id === sov.id ? { ...c, recruited: true } : c)) };
  assert.equal(buildAwaySummary(withHer, { ...withHer, spiritWalkSteps: 60 }, "1h", Date.now()).voice?.companionId, sov.id, "she walked the road with you");
  assert.notEqual(buildAwaySummary(withHer, { ...withHer }, "1h", Date.now()).voice?.companionId, sov.id, "no walk: she is on her own throne");
  const gw = { ...s, walkWith: "guwen", spiritWalkSteps: 0, companions: s.companions.map((c) => (c.id === "guwen" ? { ...c, recruited: true } : c)) };
  const before = buildAwaySummary(gw, { ...gw, spiritWalkSteps: 5 }, "1h", Date.now()).voice?.text ?? "";
  assert.ok(before.includes("Sect Master") && !/Brother|\{bro\}/.test(before), before);
  const sworn = { ...gw, storyFlags: [...gw.storyFlags, "ms_guwen_4"] };
  assert.ok((buildAwaySummary(sworn, { ...sworn, spiritWalkSteps: 5 }, "1h", Date.now()).voice?.text ?? "").includes("Brother"));
});

test("the world's tellings of an office or a turned thread are a woman's or a man's, dealt in turn", () => {
  const RUMOURS = RUMOUR_BOOK;
  const rumoursOf = rumoursOfState;
  const s = fresh();
  const her = s.companions.find((c) => c.gender === "female")!;
  const him = s.companions.find((c) => c.gender === "male")!;
  for (const kind of ["office", "unwritten"] as const) {
    for (const side of ["women", "men"] as const) {
      const xs = RUMOURS[kind][side];
      assert.ok(xs.length >= 6 && xs.length <= 8, `${kind}.${side}: six to eight`);
    }
    const all = [...RUMOURS[kind].women, ...RUMOURS[kind].men].map((t) => t.road);
    assert.equal(new Set(all).size, all.length, `${kind}: no telling in both pools`);
  }
  const events = Array.from({ length: 7 }, (_, i) => ({ key: `unwritten:${i % 2 ? him.id : her.id}`, at: 1000 + i }));
  // Seven turns of one woman's pool: no telling twice.
  const hers = Array.from({ length: RUMOURS.unwritten.women.length }, (_, i) => ({ key: `office:o${i}:${her.id}`, at: 1000 + i }));
  const told = rumoursOf({ ...s, reign: { ...(s.reign ?? {}), events: hers } } as GameState).map((r) => r.road);
  assert.equal(new Set(told).size, told.length, "no repeats within a woman's pool");
  for (const r of told) assert.ok(RUMOURS.office.women.some((t) => r.includes(t.road.slice(-20))), "from the women's pool");
  const mixed = rumoursOf({ ...s, reign: { ...(s.reign ?? {}), events } } as GameState);
  for (const r of mixed) {
    const pool = r.key.endsWith(him.id) ? RUMOURS.unwritten.men : RUMOURS.unwritten.women;
    assert.ok(pool.some((t) => r.road.includes(t.road.slice(-20))), `${r.key}: the right pool`);
  }
});

import { AWAY_VOICES } from "../src/data/awayVoices";
import { buildAwaySummary } from "../src/data/awaySummary";
import { RUMOURS as RUMOUR_BOOK } from "../src/data/rumours";
import { rumoursOf as rumoursOfState } from "../src/game/rumours";

// Walk III (Dec 2026): roads to the regions, finds on the way, li together, walking while away.
import { WALK_ROUTES, routeFor } from "../src/data/walkRoutes";
import { WALK_TOGETHER } from "../src/data/walkTogether";
import { WALK_JOURNEY_TUNING, applyWalkOutcome, journeyLength, startJourney, steleKey, stepWalkTask, walkStride } from "../src/game/walkEngine";
import { bountyProgress } from "../src/game/bounties";

/** Strides until the road is walked, taking each encounter's first choice as it comes. */
function walkOn(start: GameState, strides: number, onEncounter?: (e: NonNullable<GameState["activeWalkEvent"]>) => void): GameState {
  let st = start;
  for (let i = 0; i < strides; i += 1) {
    while (st.activeWalkEvent) {
      const ev = st.activeWalkEvent;
      onEncounter?.(ev);
      st = applyWalkOutcome(st, ev, ev.choices[0]);
    }
    st = walkStride(st, { tapQi: 10 }).state;
  }
  while (st.activeWalkEvent) {
    const ev = st.activeWalkEvent;
    onEncounter?.(ev);
    st = applyWalkOutcome(st, ev, ev.choices[0]);
  }
  return st;
}

test("walk III: a road to every region, well formed", () => {
  assert.deepEqual(WALK_ROUTES.map((r) => r.zoneId), ZONES.map((z) => z.id));
  for (const r of WALK_ROUTES) {
    assert.ok(r.road && r.departure.length > 150 && r.arrival.text.length > 300, `${r.zoneId} is told`);
    assert.equal(r.waypoints.length, 2);
    assert.equal(r.steles.length, 2);
    for (const s of r.steles) assert.ok(s.title && s.inscription.length > 20 && s.note.length > 100, `${r.zoneId} stele ${s.title}`);
    assert.ok(r.fitLine.includes("{mate}"), `${r.zoneId} fit line names the companion`);
  }
});

test("walk III: every companion has three road scenes at 100, 300 and 1,000 li", () => {
  for (const c of fresh().companions) {
    const list = WALK_TOGETHER[c.id] ?? [];
    assert.deepEqual(list.map((m) => m.li), [100, 300, 1000], `${c.id}`);
    for (const m of list) {
      assert.ok(m.title && m.text.length > 400, `${c.id} ${m.li} is a scene`);
      assert.deepEqual(m.choices.map((ch) => ch.tone).sort(), ["demon", "neutral", "right"], `${c.id} ${m.li} one choice per tone`);
      assert.equal(Boolean(m.keepsake), m.li === 1000, `${c.id} keepsake only at 1,000 li`);
    }
  }
});

test("walk III: a journey is told as you set out, at two waypoints and at its end, then pays its chest", () => {
  const s = fresh();
  assert.equal(startJourney(s, "unwritten_edge"), null, "a road opens with its region");
  let st = startJourney(s, "bamboo_hollows")!;
  assert.ok(st && st.walkJourney && st.activeWalkEvent?.kind === "road", "setting out comes first");
  const len = journeyLength(0);
  const stages: string[] = [];
  const stones0 = st.stones;
  const insight0 = st.insightPoints;
  const gear0 = st.inventoryGear.length;
  st = walkOn(st, len, (e) => {
    if (e.kind === "road") stages.push(e.title);
  });
  const r = routeFor("bamboo_hollows")!;
  assert.deepEqual(stages, [r.road, r.waypoints[0].name, r.waypoints[1].name, r.arrival.name]);
  assert.equal(st.walkJourney, null, "the road is walked");
  assert.equal(st.walkFinds?.journeys?.bamboo_hollows, 1);
  assert.ok(st.stones > stones0 && st.inventoryGear.length === gear0 + 1, "the chest: stones and a piece of the region's gear");
  assert.ok(st.insightPoints >= insight0 + 1, "the first arrival brings Insight");
  assert.ok((st.resources[ZONES[0].material] ?? 0) > 0, "and the region's material");
});

test("walk III: li together bring their scene once each, the keepsake at 1,000", () => {
  const s = fresh();
  const mate = s.companions[0];
  let st: GameState = { ...s, walkWith: mate.id, companions: s.companions.map((c) => (c.id === mate.id ? { ...c, recruited: true } : c)) };
  const scenes: string[] = [];
  st = walkOn(st, 1000, (e) => {
    if (e.kind === "together") scenes.push(e.milestone!);
  });
  assert.deepEqual(scenes, [`${mate.id}:100`, `${mate.id}:300`, `${mate.id}:1000`]);
  assert.equal(st.walkTogether?.[mate.id], 1000);
  assert.ok(st.walkFinds?.keepsakes?.[mate.id]?.name, "what they gave you is kept");
});

test("walk III: walking while away strides on, keeps what waits within bounds, counts for the mandate", () => {
  const s = fresh();
  let st: GameState = { ...s, activeTask: { kind: "walk", progressMs: 0 }, dailyQuests: [{ id: "q_walk", title: "", desc: "", action: "walk", target: 30, progress: 0, claimed: false, rewardStones: 1, rewardQiPct: 1, rewardFame: 1 }] };
  st = startJourney(st, "bamboo_hollows")!;
  const steps0 = st.spiritWalkSteps ?? 0;
  st = stepWalkTask(st, 2 * 3600_000);
  const walked = (st.spiritWalkSteps ?? 0) - steps0;
  assert.equal(walked, (2 * 3600_000) / WALK_JOURNEY_TUNING.idleMsPerLi);
  assert.ok((st.walkQueue?.length ?? 0) <= WALK_JOURNEY_TUNING.queueHardMax);
  assert.equal(st.walkJourney, null, "the road was walked to its end");
  assert.ok(st.activeWalkEvent && st.walkQueue?.some((e) => e.spoils), "its end waits for you, chest and all");
  assert.equal(st.dailyQuests[0].progress, 30);
  assert.equal(st.activeTask?.kind, "walk");
  const back = normalizeState(JSON.parse(JSON.stringify(st)));
  assert.equal(back.activeTask?.kind, "walk", "and survives a reload");
  assertFinite(back);
});

test("walk III: a journey bounty counts arrivals from when it was posted", () => {
  const b = BOUNTY_POOL.find((x) => x.kind === "journey" && x.target === "bamboo_hollows")!;
  assert.ok(b && bountyAvailable(fresh(), b));
  const s = { ...fresh(), walkFinds: { journeys: { bamboo_hollows: 2 } } };
  const slot = { id: b.id, baseline: 2, since: 0 };
  assert.equal(bountyProgress(s, slot).ready, false);
  assert.equal(bountyProgress({ ...s, walkFinds: { journeys: { bamboo_hollows: 3 } } }, slot).ready, true);
});

// The Walk overhaul (Dec 2026): only your companion, no repeats until all have come, Auto settles finds, ranks and roads.
import { ROAD_MASTERY_TUNING, WALK_RANKS, roadBonuses, roadProgress, walkRank } from "../src/game/walkMastery";
import { isWalkMoment, resolveActiveWalk, resolveWalkTale } from "../src/game/walkEngine";
import { walkFork } from "../src/data/walkForks";
import { walkScenes } from "../src/data/walkMoments";

test("walk: with someone beside you, nobody else walks into the road", () => {
  const s = fresh();
  const mate = s.companions[0];
  let st: GameState = { ...s, walkWith: mate.id, companions: s.companions.map((c) => ({ ...c, recruited: true })) };
  for (let i = 0; i < 400; i += 1) {
    const e = generateSpiritWalkEncounter(st);
    assert.ok(!e.speakerId || e.speakerId === mate.id, `${e.title} brought ${e.speakerId} on ${mate.id}'s walk`);
    const k = e.seenKey ?? e.templateKey;
    if (k && isWalkSeenKey(k)) st = { ...st, walkSeen: [...(st.walkSeen ?? []).filter((x) => x !== k), k] };
  }
});

test("walk: an encounter comes back only after every other has had its turn", () => {
  let st: GameState = { ...fresh(), walkWith: undefined };
  const titles: string[] = [];
  for (let i = 0; i < 60; i += 1) {
    const e = generateSpiritWalkEncounter(st);
    titles.push(e.templateKey ?? e.title);
    const k = e.templateKey;
    if (k) st = { ...st, walkSeen: [...(st.walkSeen ?? []).filter((x) => x !== k), k] };
  }
  const first = titles.indexOf(titles[0], 1);
  const distinct = new Set(titles.slice(0, first)).size;
  assert.ok(first === -1 || distinct === first, "a repeat came before the others had their turn");
  assert.ok(distinct >= 10, `only ${distinct} different encounters before the first came back`);
});

test("walk: on Auto finds settle themselves into the digest; moments wait; the walk goes on", () => {
  const s = fresh();
  const mate = s.companions[0];
  let st: GameState = { ...s, walkWith: mate.id, companions: s.companions.map((c) => (c.id === mate.id ? { ...c, recruited: true } : c)) };
  for (let i = 0; i < 600; i += 1) st = walkStride(st, { auto: true, tapQi: 10, stonesPerSec: 1 }).state;
  assert.equal(st.spiritWalkSteps, 600, "Auto walks on while a moment waits");
  assert.ok((st.walkDigest?.entries.length ?? 0) > 10, "finds settled themselves");
  assert.ok(st.walkDigest!.entries.length <= WALK_JOURNEY_TUNING.digestMax);
  const waiting = [st.activeWalkEvent, ...(st.walkQueue ?? [])].filter(Boolean) as NonNullable<GameState["activeWalkEvent"]>[];
  assert.ok(waiting.length > 0 && waiting.every(isWalkMoment), "only moments wait");
  assert.ok(waiting.length <= WALK_JOURNEY_TUNING.queueHardMax);
  const r = resolveActiveWalk(st, 0)!;
  assert.ok(r && r.state.activeWalkEvent?.id !== st.activeWalkEvent!.id, "choosing brings the next one into view");
  assertFinite(r.state);
});

test("walk: romance and intimate scenes are told apart, and one mood asks for both", () => {
  const s = fresh();
  const her = { ...s.companions.find((c) => c.gender === "female")!, recruited: true, affection: 100, trust: 100, formalRank: undefined, completedMilestones: [], kissCount: 0 };
  assert.equal(walkScenes(s, her).romance.length, 0, "nothing before a kiss");
  const kissed = walkScenes(s, { ...her, kissCount: 1 }).romance;
  assert.ok(kissed.length > 0 && kissed.every((x) => !x.intimate && x.title), "a kiss opens the tender ones only");
  const night = walkScenes(s, { ...her, kissCount: 1, completedMilestones: ["m1", "m2", "m3", "m4", "m5"] }).romance;
  assert.equal(night.filter((x) => !x.intimate).length, kissed.length);
  assert.ok(night.some((x) => x.intimate), "her first night opens the others");
  // Each tender scene shows one of her own outfit paintings (owner, 31 Dec 2026: seals stood where pictures should be).
  for (const m of WALK_MOMENTS.romance) {
    const looks = [m.look ?? []].flat();
    assert.ok(looks.length && looks.at(-1) !== "court", `${m.id} has a painting before she is raised in the court`);
    for (const c of s.companions.filter((x) => x.gender === "female"))
      for (const l of looks) assert.ok(existsSync(`src/art/gemini/looks/${c.id}_${l}.webp`), `${c.id}_${l}`);
  }
});

test("walk: a mood brings their unseen scenes first; away, they are kept as tales to read", () => {
  const s = fresh();
  const mate = { ...s.companions.find((c) => c.gender === "male")!, recruited: true, affection: 100 };
  const base: GameState = { ...s, walkWith: mate.id, walkMood: "stories", companions: s.companions.map((c) => (c.id === mate.id ? mate : c)) };
  assert.ok(walkScenes(base, mate).stories.length === 8 && walkScenes(base, mate).stories.every((x) => !x.seen && x.opensAt === undefined));
  assert.equal(walkScenes(base, { ...mate, affection: 50 }).stories.filter((x) => x.opensAt !== undefined).length, 3, "the closer ones say when they open");
  assert.ok(generateWalkMoment(base, mate, 0.9, 0.6, { mood: "stories" })!.templateKey!.startsWith("walktid:"));
  // A night away: all eight stories, within the list's bounds, and the road is not blocked.
  const night = stepWalkTask({ ...base, activeTask: { kind: "walk", progressMs: 0 } }, 8 * 3600_000);
  const tales = night.walkTales ?? [];
  assert.equal(tales.filter((e) => e.templateKey?.startsWith("walktid:")).length, 8, "every story of theirs came");
  assert.ok(tales.length <= WALK_JOURNEY_TUNING.talesMax && tales.every((e) => e.kind === "companion"));
  assert.ok([night.activeWalkEvent, ...(night.walkQueue ?? [])].every((e) => !e || e.kind === "together"), "only the li together wait on the road");
  assert.ok(walkScenes(night, mate).stories.every((x) => x.waiting && !x.seen), "kept, not yet seen");
  const back = normalizeState(JSON.parse(JSON.stringify(night)));
  assert.equal(back.walkTales?.length, tales.length, "tales survive a reload");
  const r = resolveWalkTale(back, tales[0].id, 0)!;
  assert.equal(r.state.walkTales?.length, tales.length - 1);
  assert.equal(walkScenes(r.state, mate).stories.filter((x) => x.seen).length, tales[0].templateKey?.startsWith("walktid:") ? 1 : 0);
  assertFinite(r.state);
});

test("walk: a fork leads to the kind of scene its path hints at, and never comes while away", () => {
  const s = fresh();
  const mate = { ...s.companions.find((c) => c.gender === "male")!, recruited: true, affection: 100 };
  const base: GameState = { ...s, walkWith: mate.id, companions: s.companions.map((c) => (c.id === mate.id ? mate : c)) };
  for (let i = 0; i < 30; i += 1) {
    const fork = { ...walkFork(mate, ["stories"], undefined), id: `f${i}` };
    assert.equal(fork.choices.length, 2);
    assert.ok(!/\{mate\}/.test(JSON.stringify(fork)));
    const to = fork.choices.findIndex((c) => c.path === "stories");
    const st = resolveActiveWalk({ ...base, activeWalkEvent: fork }, to)!.state;
    assert.equal(st.activeWalkEvent?.moment, "story", "the path keeps its word");
    const other = resolveActiveWalk({ ...base, activeWalkEvent: fork }, 1 - to)!.state;
    assert.equal(other.activeWalkEvent?.moment, "everyday");
  }
  let forks = 0;
  let st = base;
  for (let i = 0; i < 400; i += 1) {
    st = walkStride(st, { tapQi: 1, stonesPerSec: 1 }).state;
    if (st.activeWalkEvent?.kind === "fork") forks += 1;
    st = { ...st, activeWalkEvent: null, walkQueue: [], walkSeen: [] };
  }
  assert.ok(forks > 0, "forks come when you walk");
  const away = stepWalkTask({ ...base, activeTask: { kind: "walk", progressMs: 0 } }, 3600_000);
  assert.ok(![away.activeWalkEvent, ...(away.walkQueue ?? []), ...(away.walkTales ?? [])].some((e) => e?.kind === "fork"));
});

test("walk: total li raise the walking rank, which walks faster while away", () => {
  assert.equal(walkRank(0).name, WALK_RANKS[0].name);
  assert.ok(walkRank(30000).msPerLi < walkRank(0).msPerLi);
  for (let i = 1; i < WALK_RANKS.length; i += 1) assert.ok(WALK_RANKS[i].li > WALK_RANKS[i - 1].li && WALK_RANKS[i].msPerLi < WALK_RANKS[i - 1].msPerLi);
  let st: GameState = { ...fresh(), spiritWalkSteps: 10000, activeTask: { kind: "walk", progressMs: 0 } };
  st = stepWalkTask(st, 3600_000);
  assert.equal((st.spiritWalkSteps ?? 0) - 10000, Math.floor(3600_000 / walkRank(10000).msPerLi));
});

test("walk: a road known end to end gives Insight once and a lasting gift", () => {
  const z = ZONES[0].id;
  const r = routeFor(z)!;
  const base = fresh();
  const p0 = roadProgress(base, z);
  assert.equal(p0.known, false);
  const known: GameState = {
    ...base,
    walkFinds: { journeys: { [z]: 1 }, steles: r.steles.map((_, i) => steleKey(z, i)), beasts: [...ZONES[0].monsters.map((m) => m.id), ...(ZONES[0].elite ? [ZONES[0].elite.id] : [])] },
  };
  const p = roadProgress(known, z);
  assert.ok(p.arrived && p.steles === p.totalSteles && p.beasts === p.totalBeasts && p.known, JSON.stringify(p));
  assert.ok(roadBonuses(known).qiMult > 1 && roadBonuses(known).gather > 0);
  assert.equal(roadBonuses(base).roads, 0);
  assert.ok(ROAD_MASTERY_TUNING.insight > 0);
});

test("auto-equip takes your stance's own weapon over a stronger one of another stance", () => {
  const best = bestHeroLoadout;
  const base = fresh();
  const blade = FORGE_RECIPES.filter((r) => r.slot === "weapon" && r.style === "blade" && (r.tier ?? 1) <= 2).sort((a, b) => (b.tier ?? 1) - (a.tier ?? 1))[0];
  const fly = FORGE_RECIPES.find((r) => r.slot === "weapon" && r.style === "flyingsword" && (r.tier ?? 1) === 1)!;
  assert.ok(blade && fly, "a blade and a flying sword to try");
  const strongBlade = createGearInstance(blade, "Immortal");
  const plainFly = createGearInstance(fly, "Common");
  const s = (style: "blade" | "flyingsword" | "spellcraft") =>
    ({
      ...base,
      skillXp: { ...base.skillXp, blade: 200_000, flyingsword: 200_000, spellcraft: 200_000, ironbody: 200_000 },
      inventoryGear: [strongBlade, plainFly],
      protagonistGear: {},
      martial: { ...getMartial(base), style },
    }) as typeof base;
  assert.equal(best(s("flyingsword"), "flyingsword").weapon, plainFly.uid, "flying swords: its own weapon");
  assert.equal(best(s("blade"), "blade").weapon, strongBlade.uid, "blade: the blade");
  // No weapon of your stance: the best you have rather than none.
  assert.ok(best(s("spellcraft"), "spellcraft").weapon, "spellcraft: still a weapon");
});

test("realm halls: every realm maiden has a hall with five places, eight topics, six strolls and five regalia", () => {
  assert.equal(REALM_HALLS.length, DOMAIN_COURTS.length);
  for (const h of REALM_HALLS) {
    assert.ok(DOMAIN_COURTS.some((c) => c.realmId === h.realmId && c.companionId === h.companionId), `${h.realmId}: its court`);
    assert.equal(h.places.length, 5, `${h.realmId} places`);
    // Eight topics for everyone (two at each stage); more may wait on a condition (the reveal, her Son's fate, her partner).
    const always = h.topics.filter((t) => !t.req);
    assert.equal(always.length, 8, `${h.realmId} topics`);
    for (const st of ["aligned", "sworn", "pact", "wed"]) assert.equal(always.filter((t) => t.stage === st).length, 2, `${h.realmId}: two topics at ${st}`);
    assert.equal(h.strolls.length, 6, `${h.realmId} strolls`);
    for (const s of h.strolls) assert.ok(h.places.some((p) => p.id === s.placeId), `${h.realmId}: stroll ${s.id} at a real place`);
    assert.deepEqual(h.regalia.pieces.map((p) => p.slot), ["weapon", "head", "armor", "cape", "hands"]);
    assert.equal(new Set([...h.places.map((p) => p.id), ...h.topics.map((t) => t.id), ...h.strolls.map((s) => s.id)]).size, 11 + h.topics.length, `${h.realmId}: ids unique`);
    for (const p of h.places) assert.ok(!["hall", "throne", "chamber", "treasury"].includes(p.id), `${h.realmId}: place id ${p.id} clashes with a room's painting`);
  }
  assert.equal(REGALIA_RECIPES.length, REALM_HALLS.length * 15);
});

/**
 * Paintings taken out for looking like someone else (likeness audit, 25 Dec 2026) and asked of Gemini again
 * (docs/gemini-content/LIKENESS_BRIEF.md). Until they land, a test of "every night is painted" lets these be missing.
 * Remove each line as its redraw is placed.
 */
const AWAITING_REDRAW = new Set<string>([
]);
const painted = (path: string) => existsSync(path) || AWAITING_REDRAW.has(path);

test("realm nights: three per realm maiden, each painted, opening with the bond after the first night", () => {
  for (const h of REALM_HALLS) {
    const nights = realmNights(h.realmId);
    // Chi Yue keeps a fifth, after her first: the face from before the grey (her earlier paintings, kept).
    assert.deepEqual(nights.map((n) => n.set), ["robe", "silk", "couture", "mirror", ...(h.companionId === "chiyue" ? ["ledge"] : [])], h.companionId);
    for (const n of nights) {
      assert.equal(n.id, `${h.companionId}_${n.set}`);
      assert.equal(n.pages.length, 4, n.id);
      assert.equal(n.answers.length, 3, n.id);
      assert.ok(n.ask && n.close && n.answers.every((a) => a.label && a.reply), n.id);
      assert.ok(["front", "back"].some((v) => painted(`src/art/gemini/realmnights/${h.companionId}_${n.set}_${v}.webp`)), `${n.id} painted`);
    }
  }
  const h = REALM_HALLS.find((x) => x.realmId === "azure_mist_valley")!;
  const realmId = h.realmId;
  const base = fresh();
  let s: GameState = {
    ...base,
    realmStatus: { ...base.realmStatus, [realmId]: "allied" },
    domainCourts: { [realmId]: { visits: 0, lastVisitAt: 0, pact: false, wed: false, newsRead: [], resolvedPetitions: [] } },
  };
  const robe = realmNights(realmId)[0];
  assert.equal(nightBlock(s, realmId, robe), "first", "nothing before your first night");
  s = { ...s, companions: s.companions.map((c) => (c.id === h.companionId ? { ...c, completedMilestones: ["a", "b", "c", "d"] } : c)) };
  const silk = realmNights(realmId)[1];
  assert.equal(nightBlock(s, realmId, robe), "stage", "the robe night waits for her oath");
  s = { ...s, maidenQuests: { ...(s.maidenQuests ?? {}), [h.companionId]: 99 } };
  assert.equal(nightBlock(s, realmId, silk), "stage", "the silk night waits for the pact");
  assert.equal(nightBlock(s, realmId, robe), null);
  {
    const her0 = s.companions.find((c) => c.id === h.companionId)!;
    const after = spendNight(s, realmId, robe.id)!;
    assert.ok(nightSeen(after, realmId, robe.id));
    assert.equal(after.domainCourts![realmId].favour, 25);
    assert.ok(after.companions.find((c) => c.id === h.companionId)!.affection > her0.affection);
    assert.equal(spendNight(after, realmId, robe.id), after, "again: only the memory");
  }
  assert.equal(spendNight(s, realmId, silk.id), null);
  // Her book keeps the night (with what you said), a thing you asked her, and what came before the hall wrote to it.
  {
    const t = h.topics[0];
    let b = spendNight(s, realmId, robe.id, 1, 5000)!;
    b = askTopic(b, realmId, t.id, 6000)!;
    const chaptersOf = (st: GameState) =>
      buildCompanionBook(st, st.companions.find((c) => c.id === h.companionId)!).parts.flatMap((p) =>
        p.items.flatMap((x) => (x.type === "chapter" ? [x.chapter] : []))
      );
    const ch = chaptersOf(b);
    const night = ch.find((c) => c.key === `j:realm:night:${robe.id}`);
    assert.ok(night && night.title === robe.title, "the night is missing from her book");
    assert.ok(night!.blocks.some((x) => x.kind === "you" && x.text === personalize(robe.answers[1].label)), "your answer is missing");
    assert.ok(ch.some((c) => c.key === `j:realm:topic:${t.id}`), "what you asked her is missing");
    const older = { ...b, bookJournal: {}, domainCourts: { ...b.domainCourts, [realmId]: { ...b.domainCourts![realmId], strollsTaken: [h.strolls[0].id] } } };
    const ch2 = chaptersOf(older);
    for (const k of [`night:${robe.id}`, `topic:${t.id}`, `stroll:${h.strolls[0].id}`]) assert.ok(ch2.some((c) => c.key === `j:realm:${k}`), `${k} not brought into her book`);
  }
});

test("holding court lays the tribute before the throne; claiming it pays out once", () => {
  const realmId = "azure_mist_valley";
  const base = fresh();
  let s: GameState = {
    ...base,
    currentLocationId: realmId,
    activeTravel: null,
    realmStatus: { ...base.realmStatus, [realmId]: "allied" },
    domainCourts: { [realmId]: { visits: 0, lastVisitAt: 0, pact: false, wed: false, newsRead: [], resolvedPetitions: [] } },
  };
  const stones0 = s.stones;
  s = holdCourt(s, realmId, 10_000_000)!;
  const t = s.domainCourts![realmId].pendingCourt!;
  assert.ok(t && t.stones > 0 && t.favour > 0 && t.greeting, "nothing laid before the throne");
  assert.equal(s.stones, stones0, "the tribute is paid before it is claimed");
  assert.equal(s.domainCourts![realmId].visits, 1);
  assert.equal(holdCourt(s, realmId, 10_000_001), null, "court again only later");
  const c = claimCourt(s, realmId)!;
  assert.equal(c.stones, stones0 + t.stones);
  assert.equal(c.domainCourts![realmId].favour, t.favour);
  assert.equal(c.domainCourts![realmId].pendingCourt, null);
  assert.equal(claimCourt(c, realmId), null, "claimed twice");
  // A tribute left unclaimed is taken at the next court.
  const later = holdCourt(s, realmId, 10_000_000 + 13 * 3_600_000)!;
  assert.ok(later.stones >= stones0 + t.stones, "the old tribute was lost");
});

test("kept paintings: each earlier painting has its place (dawns, Leng Shuang's third portrait, Chi Yue's face)", () => {
  for (const [cat, ids] of Object.entries(KEPT_ART)) for (const id of ids) assert.ok(existsSync(`src/art/gemini/${cat}/${id}.webp`), `${cat}/${id}`);
  assert.ok(existsSync("src/art/gemini/realmportraits/lengshuang_play3.webp"));
  const h = REALM_HALLS.find((x) => x.companionId === "chiyue")!;
  const realmId = h.realmId;
  const base = fresh();
  let s: GameState = {
    ...base,
    realmStatus: { ...base.realmStatus, [realmId]: "allied" },
    domainCourts: { [realmId]: { visits: 0, lastVisitAt: 0, pact: false, wed: false, newsRead: [], resolvedPetitions: [] } },
    maidenQuests: { ...(base.maidenQuests ?? {}), chiyue: 99 },
  };
  s = { ...s, companions: s.companions.map((c) => (c.id === "chiyue" ? { ...c, completedMilestones: ["a", "b", "c", "d"] } : c)) };
  const ledge = realmNights(realmId).find((n) => n.set === "ledge")!;
  assert.equal(nightBlock(s, realmId, ledge), "robe", "the ledge night follows her first");
  assert.equal(faceOf(s, realmId), null, "no choice of face before it");
  s = spendNight(s, realmId, "chiyue_robe")!;
  assert.equal(nightBlock(s, realmId, ledge), null);
  const kept = spendNight(s, realmId, ledge.id, 0)!;
  assert.equal(faceOf(kept, realmId), "now", "keep the grey");
  assert.deepEqual(faceSwaps(kept), {});
  const girl = spendNight(s, realmId, ledge.id, 2)!;
  assert.equal(faceOf(girl, realmId), "then", "the girl has the mornings");
  assert.equal(faceOf(setFace(girl, realmId, "now")!, realmId), "now");
  // Her paintings follow the face she wears; the Gallery lists each under its own name.
  const own = artFor("boudoir", "chiyue_spring_1");
  try {
    setArtSwaps(faceSwaps(girl));
    assert.equal(artFor("boudoir", "chiyue_spring_1"), artFor("boudoir", "chiyue_spring_1_then"));
    assert.equal(artFor("nights", "chiyue_dawn"), artFor("realmnights", "chiyue_ledge_back"));
    assert.equal(rawArt(() => artFor("boudoir", "chiyue_spring_1")), own);
  } finally {
    setArtSwaps({});
  }
  assert.equal(artFor("boudoir", "chiyue_spring_1"), own);
  // Leng Shuang's third portrait waits for her mirror night.
  const ls = REALM_HALLS.find((x) => x.companionId === "lengshuang")!;
  assert.equal(hallPortraits(fresh(), ls.realmId).find((p) => p.key === "play3")?.open, false);
});

test("realm halls: favour from notes, topics and strolls; regalia bought, ascended in place and worn as a set", () => {
  const h = REALM_HALLS.find((x) => x.realmId === "azure_mist_valley")!;
  const realmId = h.realmId;
  const base = fresh();
  let s: GameState = {
    ...base,
    currentLocationId: realmId,
    activeTravel: null,
    stones: 50_000_000,
    skillXp: { ...base.skillXp, blade: 200_000_000, flyingsword: 200_000_000, spellcraft: 200_000_000, ironbody: 200_000_000, might: 200_000_000, vitality: 200_000_000 },
    realmStatus: { ...base.realmStatus, [realmId]: "allied" },
    resources: { ...base.resources, [REALM_OUTPOSTS[realmId].primaryDrop.key]: 10_000 },
    domainCourts: { [realmId]: { visits: 0, lastVisitAt: 0, pact: false, wed: false, newsRead: [], resolvedPetitions: [] } },
  };
  // Notes: one open at first; a second read is refused.
  assert.equal(notesOpen(s, realmId), 1);
  s = readPlaceNote(s, realmId, h.places[0].id)!;
  assert.equal(s.domainCourts![realmId].favour, 4);
  assert.equal(readPlaceNote(s, realmId, h.places[0].id), null, "note II waits for the bond");
  // Topics: aligned ones open, favour once.
  const t = h.topics.find((x) => x.stage === "aligned")!;
  s = askTopic(s, realmId, t.id)!;
  s = askTopic(s, realmId, t.id)!;
  assert.equal(s.domainCourts![realmId].favour, 10);
  assert.equal(askTopic(s, realmId, h.topics.find((x) => x.stage === "wed")!.id), null, "a wedded topic waits");
  // A stroll: favour and goods, then a rest.
  const r = takeStroll(s, realmId, 1_000)!;
  assert.ok(r && r.find && r.find.qty > 0);
  s = r.state;
  assert.equal(s.domainCourts![realmId].favour, 18);
  assert.equal(takeStroll(s, realmId, 2_000), null, "she walks again later");
  // Her portraits: the walked place's is found; regalia and the secret wait.
  assert.equal(hallPortraits(s, realmId).length, 8, "five places, regalia, secret, at play");
  assert.deepEqual(hallPortraits(s, realmId).filter((x) => x.open).map((x) => x.key), [h.strolls.find((x) => x.id === s.domainCourts![realmId].strollsTaken![0])!.placeId]);
  // Regalia: the crown is open at once; the weapon waits for the pact.
  s = { ...s, domainCourts: { ...s.domainCourts, [realmId]: { ...s.domainCourts![realmId], favour: 5_000 } } };
  assert.equal(regaliaBlock(s, realmId, "weapon"), "stage");
  assert.equal(regaliaBlock(s, realmId, "head"), null);
  const c1 = regaliaCost(s, realmId, "head", 1);
  const got = claimRegalia(s, realmId, "head")!;
  assert.ok(got.gear.locked && got.gear.legendary && got.gear.rarity === "Immortal");
  assert.equal(got.state.domainCourts![realmId].favour, 5_000 - c1.favour);
  s = got.state;
  assert.equal(regaliaBlock(s, realmId, "head"), "stage", "rank II waits for the pact");
  // Pact: ascend the crown in place (same uid, temper kept).
  s = { ...s, domainCourts: { ...s.domainCourts, [realmId]: { ...s.domainCourts![realmId], pact: true } }, maidenQuests: { ...(s.maidenQuests ?? {}), [h.companionId]: 99 } };
  s = { ...s, inventoryGear: s.inventoryGear.map((g) => (g.uid === got.gear.uid ? { ...g, temperLevel: 3 } : g)) };
  const up = claimRegalia(s, realmId, "head")!;
  assert.equal(up.gear.uid, got.gear.uid);
  assert.equal(up.gear.temperLevel, 3);
  assert.equal(up.gear.recipeId, regaliaId(realmId, "head", 2));
  assert.equal(up.state.inventoryGear.filter((g) => g.recipeId.startsWith(`regalia_${realmId}_head`)).length, 1);
  s = up.state;
  for (const slot of ["hands", "cape", "armor", "weapon"] as const) s = claimRegalia(s, realmId, slot)!.state;
  assert.equal(Object.keys(heldRegalia(s, realmId)).length, 5);
  assert.ok(hallPortraits(s, realmId).find((x) => x.key === "regalia")!.open, "all five pieces find her portrait in regalia");
  assert.ok(!hallPortraits(s, realmId).find((x) => x.key === "secret")!.open);
  // Worn together they bless the hunt.
  const worn = Object.values(heldRegalia(s, realmId));
  const without = huntProfile({ ...s, protagonistGear: {} });
  const withSet = huntProfile({ ...s, protagonistGear: Object.fromEntries(worn.map((g) => [g!.slot, g!.uid])) });
  assert.ok(withSet.atk > without.atk && withSet.maxHp > without.maxHp, "the set makes you stronger");
  assertFinite(s);
});

test("a story-led game opens tabs and halls as the tale reaches them; older saves keep everything open", () => {
  const s0 = { ...defaultState(), storyLed: true } as GameState;
  assert.ok(tabOpen(s0, "cultivate"), "the Cultivate tab stands from the start");
  assert.ok(!tabOpen(s0, "sect") && !tabOpen(s0, "expeditions"), "the Sect and World wait for their scenes");
  assert.ok(!hallOpen(s0, "artifact_forge"));
  const old = { ...defaultState(), storyLed: undefined } as GameState;
  assert.ok(tabOpen(old, "sect") && tabOpen(old, "expeditions") && featureOpen(old, "throne"), "an older save keeps all open");
  // Past the end of the tale everything is open.
  const end = { ...s0, storyChapterIndex: MAIN_STORY_CHAPTERS.length, storyBeatIndex: 0 };
  for (const f of Object.keys(FEATURE_INFO) as StoryFeature[]) assert.ok(featureOpen(end, f), f);
  // Every feature is opened by exactly one scene; every do-it deed is known; teaching scenes never rest.
  const openers = new Map<string, number>();
  for (const ch of MAIN_STORY_CHAPTERS)
    for (const b of ch.beats) {
      for (const f of b.opens ?? []) openers.set(f, (openers.get(f) ?? 0) + 1);
      for (const c of [{ objectiveType: b.objectiveType, targetId: b.targetId }, ...(b.also ?? [])])
        if (c.objectiveType === "did") assert.ok(c.targetId && c.targetId in DEED_WORDS, `${b.id}: unknown deed ${c.targetId}`);
    }
  for (const f of Object.keys(FEATURE_INFO)) assert.equal(openers.get(f), 1, `${f} is opened by one scene`);
  // A scene that opens a tab is reached with that tab open.
  for (const [ci, ch] of MAIN_STORY_CHAPTERS.entries())
    ch.beats.forEach((b, bi) => {
      const at = { ...s0, storyChapterIndex: ci, storyBeatIndex: bi };
      for (const f of b.opens ?? []) assert.ok(featureOpen(at, f), `${b.id} opens ${f}`);
    });
});

test("story gates: every system opens by Chapter V (Samsara by IX), and a shut place says when it opens", () => {
  const chapterOf = (f: StoryFeature) => MAIN_STORY_CHAPTERS.findIndex((c) => c.beats.some((b) => b.id === featureScene(f)?.id)) + 1;
  for (const f of Object.keys(FEATURE_INFO) as StoryFeature[]) assert.ok(chapterOf(f) <= (f === "samsara" ? 9 : 5), `${f} opens in chapter ${chapterOf(f)}`);
  // The court's whispers come with the first companion, so a whisper never waits where you can't reach it.
  assert.equal(featureScene("pulse")?.id, featureScene("companions")?.id);
  const s0 = { ...defaultState(), storyLed: true } as GameState;
  assert.equal(placeOpensWith(s0, "sect", "shadow")?.label, "The Sect", "a shut tab names the tab first");
  const note = placeOpensWith({ ...s0, storyChapterIndex: 2, storyBeatIndex: 0 }, "sect", "shadow");
  assert.equal(note?.label, "Shadow Hall");
  assert.equal(note?.chapter, 4);
  assert.equal(placeOpensWith({ ...s0, storyLed: undefined } as GameState, "sect", "shadow"), null, "an older save has nothing shut");
});

test("an older save keeps its place in the story when scenes are added around it", () => {
  LEGACY_BEAT_ORDER.forEach((ids, ci) =>
    ids.forEach((id, bi) => {
      const to = migrateStoryPlace(ci, bi, LEGACY_BEAT_ORDER);
      assert.equal(MAIN_STORY_CHAPTERS[to.chapterIndex].beats[to.beatIndex].id, id);
    })
  );
  const saved = JSON.stringify({ ...defaultState(), storyVersion: undefined, storyChapterIndex: 1, storyBeatIndex: 3 });
  const loaded = normalizeState(JSON.parse(saved));
  assert.equal(MAIN_STORY_CHAPTERS[1].beats[loaded.storyBeatIndex].id, LEGACY_BEAT_ORDER[1][3]);
  assert.equal(loaded.storyVersion, STORY_VERSION);
  const again = normalizeState(JSON.parse(JSON.stringify(loaded)));
  assert.equal(again.storyBeatIndex, loaded.storyBeatIndex, "a migrated save is not migrated twice");
});

test("a story-led save from the first story-led order keeps its scene and everything it had open", () => {
  // Every scene of the version-2 order maps to itself, or (moved to a later chapter) to the next scene that stayed.
  BEAT_ORDER_V2.forEach((ids, ci) =>
    ids.forEach((id, bi) => {
      const to = migrateStoryPlace(ci, bi, BEAT_ORDER_V2);
      const now = MAIN_STORY_CHAPTERS[to.chapterIndex].beats[to.beatIndex].id;
      const stayed = ids.slice(bi).find((x) => MAIN_STORY_CHAPTERS[ci].beats.some((b) => b.id === x));
      assert.equal(now, stayed ?? now, `${id} → ${now}`);
    })
  );
  // A save in Chapter III past the old Throne scene: the throne stays open though its scene now comes in Chapter IV.
  const ci = 2;
  const bi = BEAT_ORDER_V2[ci].indexOf("ch3_b4");
  const saved = { ...defaultState(), storyLed: true, storyVersion: 2, storyChapterIndex: ci, storyBeatIndex: bi };
  const loaded = normalizeState(JSON.parse(JSON.stringify(saved)));
  assert.equal(MAIN_STORY_CHAPTERS[ci].beats[loaded.storyBeatIndex].id, "ch3_b4");
  assert.ok(featureOpen(loaded, "throne") && featureOpen(loaded, "talisman"), "what was open stays open");
  assert.ok(!featureOpen(loaded, "refine") && !featureOpen(loaded, "gatherings"), "what wasn't open still waits");
  // A new story-led game at the same place has the throne still closed.
  assert.ok(!featureOpen({ ...loaded, storyKept: undefined }, "throne"));
});

test("a story-led campaign asks nothing of a hall the tale hasn't opened yet", () => {
  const azure = REALM_TARGETS.find((t) => t.id === "azure_mist_valley")!;
  const at = (id: string) => {
    const ci = MAIN_STORY_CHAPTERS.findIndex((c) => c.beats.some((b) => b.id === id));
    return { ...defaultState(), storyLed: true, storyChapterIndex: ci, storyBeatIndex: MAIN_STORY_CHAPTERS[ci].beats.findIndex((b) => b.id === id) };
  };
  // The first campaign (Chapter II): the Kitchen, Alchemy Hall and Talisman Pavilion are still shut.
  const early = evaluateCampaignPrep(at("ch2_b4"), azure, 1);
  assert.deepEqual(early.waived, { dishes: true, pills: true, scrolls: true });
  assert.ok(early.provisionsOk && early.suppliesOk, "food, pills and talismans aren't held against you");
  // Once the Talisman Pavilion has opened (Chapter III) all three are asked again.
  const later = evaluateCampaignPrep(at("ch3_b4"), azure, 1);
  assert.deepEqual(later.waived, { dishes: false, pills: false, scrolls: false });
  assert.ok(!later.provisionsOk && !later.suppliesOk);
  // An older save, from before the story-led tale, keeps the full checklist.
  assert.equal(evaluateCampaignPrep({ ...at("ch2_b4"), storyLed: false }, azure, 1).waived.dishes, false);
});

test("a story-led tale and mandates ask nothing of a hall the tale hasn't opened yet", () => {
  const at = (id: string) => {
    const ci = MAIN_STORY_CHAPTERS.findIndex((c) => c.beats.some((b) => b.id === id));
    return { ...defaultState(), storyLed: true, storyChapterIndex: ci, storyBeatIndex: MAIN_STORY_CHAPTERS[ci].beats.findIndex((b) => b.id === id) };
  };
  const early = at("ch2_b4");
  const linyue = early.companions.find((c) => c.id === "linyue")!;
  const [t1, t2] = getCompanionBondQuest(linyue, early).steps;
  assert.equal(t1.reqPills, undefined, "no Qi Pill before the Alchemy Hall");
  assert.equal(t2.reqScrolls, undefined, "no talisman before the Talisman Pavilion");
  assert.ok(t1.reqResources, "the rest of the ask stays");
  const later = at("ch3_b4");
  const [l1, l2] = getCompanionBondQuest(linyue, later).steps;
  assert.ok(l1.reqPills && l2.reqScrolls, "asked again once the halls stand");
  // Mandates deal only what is open.
  for (let d = 2; d < 30; d++) {
    const qs = createDailyQuests(d, early);
    assert.ok(!qs.some((q) => q.action === "brew" || q.action === "scribe"), `day ${d}`);
  }
});

test("the seasons turn weekly, the festival goes round, in-season herbs bear more", async () => {
  const { seasonNow, seasonHerbBonus, festivalHost, CROP_SEASON } = await import("../src/game/seasons");
  const { takeFestival, wishRewards } = await import("../src/game/seasonFeasts");
  const { SEASON_WRITING } = await import("../src/data/seasons");
  const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12).getTime();
  assert.equal(seasonNow(at(2026, 12, 14)).season, "winter");
  assert.equal(seasonNow(at(2026, 12, 20)).day, 7, "Sunday closes the week");
  assert.equal(seasonNow(at(2026, 12, 21)).season, "spring");
  assert.equal(seasonNow(at(2027, 1, 4)).season, "autumn");
  assert.equal(seasonNow(at(2027, 1, 11)).season, "winter", "and round again");
  assert.equal(seasonNow(at(2026, 12, 7)).season, "autumn", "before the first winter too");
  assert.ok(seasonNow(at(2026, 12, 19)).festival && !seasonNow(at(2026, 12, 18)).festival, "lanterns on the weekend");
  // Herbs: four a season, +25% (at least one) only in season.
  for (const s of ["winter", "spring", "summer", "autumn"]) assert.equal(Object.values(CROP_SEASON).filter((x) => x === s).length, 4, s);
  assert.equal(seasonHerbBonus("orchid", 8, at(2026, 12, 15)), 2);
  assert.equal(seasonHerbBonus("orchid", 1, at(2026, 12, 15)), 1);
  assert.equal(seasonHerbBonus("orchid", 8, at(2026, 12, 22)), 0);
  // The festival: a different companion each week until all have gone.
  const base = defaultState();
  const mine = base.companions.slice(0, 3).map((c) => c.id).filter((id) => SEASON_WRITING[id]);
  if (mine.length < 2) return; // the writing isn't in yet
  let st = { ...base, companions: base.companions.map((c) => ({ ...c, recruited: mine.includes(c.id) })) };
  const seen = new Set<string>();
  for (let w = 0; w < mine.length; w++) {
    const now = at(2026, 12, 19) + w * 7 * 86_400_000;
    const host = festivalHost(st, now, (id) => Boolean(SEASON_WRITING[id]))!;
    assert.ok(!seen.has(host.id), "a new host each week");
    seen.add(host.id);
    const stones = st.stones;
    st = takeFestival(st, host.id, 0, now);
    assert.ok(st.stones >= stones + wishRewards(st)[0].stones! * 0.5, "the sect's wish pays");
    assert.equal(takeFestival(st, host.id, 0, now), st, "once a week");
  }
});

test("the Unwritten: every companion has four steps, they open with their tale and bond, and the thread turns violet", async () => {
  const { UNWRITTEN } = await import("../src/data/unwritten");
  const { shareUnwritten, unwrittenReady, threadColour, unwrittenEffects, UNWRITTEN_TUNING } = await import("../src/game/unwritten");
  const base = defaultState();
  for (const c of base.companions) {
    const arc = UNWRITTEN[c.id];
    assert.ok(arc, `${c.id} has a thread`);
    assert.equal(arc.steps.length, 4, c.id);
    for (const st of arc.steps) {
      assert.equal(st.options.length, 3, `${c.id} ${st.title}`);
      assert.equal(new Set(st.options.map((o) => o.tone)).size, 3, `${c.id} ${st.title}: three tones`);
      if (c.gender === "male") assert.ok(st.options.every((o) => ["noble", "charm", "villain"].includes(o.tone)), `${c.id}: brothers`);
    }
  }
  const lin = base.companions.find((c) => c.id === "linyue")!;
  let st = { ...base, companions: base.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true, completedMilestones: [] } : c)) };
  assert.equal(unwrittenReady(st, st.companions.find((c) => c.id === "linyue")!), null, "nothing before her tale");
  st = { ...st, companionQuests: { ...st.companionQuests, linyue: 4 }, companions: st.companions.map((c) => (c.id === "linyue" ? { ...c, completedMilestones: ["a", "b", "c"] as any } : c)) };
  const t0 = Date.parse("2026-12-20T12:00:00Z");
  const aff = st.companions.find((c) => c.id === "linyue")!.affection;
  st = shareUnwritten(st, "linyue", 0, t0);
  assert.equal(st.unwritten?.linyue?.step, 1);
  assert.equal(shareUnwritten(st, "linyue", 0, t0 + 1000), st, "a rest between steps");
  for (let i = 1; i < 4; i++) st = shareUnwritten(st, "linyue", i % 3, t0 + i * (UNWRITTEN_TUNING.restHours + 1) * 3_600_000);
  assert.equal(st.unwritten?.linyue?.step, 4);
  assert.equal(threadColour(st, "linyue"), "violet");
  assert.ok(st.storyFlags.includes("unwritten_linyue"));
  assert.ok(st.companions.find((c) => c.id === "linyue")!.affection >= Math.min(100, aff + 4 * UNWRITTEN_TUNING.affection) - 0.001);
  assert.equal(unwrittenEffects(st)?.qiMult, UNWRITTEN_TUNING.perThread);
  assert.equal(threadColour(base, lin.id), UNWRITTEN.linyue.start, "starts in the Script's colour");
});

test("callings: someone comes to you, spaced out, never over old records, and the invitation speeds the craft", async () => {
  const { CALLINGS } = await import("../src/data/callings");
  const { seedCallings, nextCalling, arriveCalling, answerCalling, dismissCalling, callingXpBonus, nextLogMoment, CALLING_TUNING } = await import("../src/game/callings");
  const { WORK_TOGETHER } = await import("../src/data/companions/workTogether");
  const base = defaultState();
  for (const c of base.companions) {
    const l = CALLINGS[c.id];
    assert.ok(l, `${c.id} has callings`);
    assert.ok(l.notice.kills.includes("{n}") && l.notice.level.includes("{skill}") && l.notice.ground.includes("{place}") && l.page.includes("{page}"), `${c.id} placeholders`);
    assert.ok(l.notes.length >= 3 && new Set(l.notes).size === l.notes.length, `${c.id}: three notes lines or more`);
    assert.ok(!/Spirit Walk/.test(l.walk ?? ""), `${c.id}: the walk asked in-world`);
  }
  const t0 = Date.parse("2026-12-20T12:00:00Z");
  let st = { ...base, companions: base.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true } : c)) } as typeof base;
  // An old save with a big record: nothing comes before seeding, and the old record is never remarked on.
  st = { ...st, martial: { ...(st.martial as any), kills: { ...(st.martial?.kills ?? {}), x: 7_000 } } };
  assert.equal(nextCalling(st, t0), null, "waits for seeding");
  st = seedCallings(st);
  assert.equal(st.callings?.tops?.kills, 5_000, "old record marked");
  const first = nextCalling(st, t0);
  assert.ok(!first || first.kind !== "notice", "no remark on an old record");
  // A new record is.
  st = { ...st, martial: { ...(st.martial as any), kills: { ...(st.martial?.kills ?? {}), x: 10_500 } } };
  const call = nextCalling(st, t0);
  assert.ok(call, "someone comes");
  st = arriveCalling(st, call!);
  assert.equal(nextCalling(st, t0 + 1000), null, "one at a time");
  st = dismissCalling(st);
  assert.equal(st.pendingCalling, null);
  assert.equal(nextCalling(st, t0 + 1000), null, "an hour or more apart");
  assert.ok((st.visitLog?.[call!.companionId] ?? []).length > 0, "kept in their history");
  // Going to work at their invitation: beside you, faster for a while.
  const craft = WORK_TOGETHER.linyue.craft as any;
  st = { ...st, pendingCalling: { kind: "work", companionId: "linyue", skill: craft, text: "x", at: t0 } };
  st = answerCalling(st, t0);
  assert.equal(callingXpBonus(st, craft, t0 + 60_000), CALLING_TUNING.workBoost);
  assert.equal(callingXpBonus(st, craft, t0 + CALLING_TUNING.workBoostMs + 1), 0, "the boost ends");
  assert.equal(nextLogMoment(seedCallings(base)), null, "no log moment for what was already found");
});

test("under your shadow: a threat is settled by real strength, won deeds reach the Chronicle and the two tellings", async () => {
  const { SHADOW_KINDS } = await import("../src/data/shadow");
  const { RUMOURS } = await import("../src/data/rumours");
  const { nextThreat, arriveThreat, answerThreat, leaveThreat, expireThreat, shadowOdds, SHADOW_TUNING } = await import("../src/game/shadow");
  const { rumoursOf } = await import("../src/game/rumours");
  const { syncReign, annalEntries } = await import("../src/game/reign");
  for (const k of SHADOW_KINDS) {
    assert.ok(k.setup.includes("{foe}") && k.setup.includes("{region}"), `${k.id} setup`);
    assert.equal(k.foes.length, 3, k.id);
    if (k.ward === "people") assert.ok(![k.setup, ...k.won, k.fled, k.lost, k.left, k.hall, k.road].some((x) => x.includes("{who}")), `${k.id}: no {who}`);
  }
  // Six or more tellings for every kind of deed (each pool dealt in turn), both versions written.
  const pools = Object.entries(RUMOURS).flatMap(([kind, ts]) => (Array.isArray(ts) ? [[kind, ts]] : Object.entries(ts).map(([p, xs]) => [`${kind}.${p}`, xs]))) as [string, { hall: string; road: string }[]][];
  for (const [kind, ts] of pools) {
    assert.ok(ts.length >= (kind.startsWith("arrival.") || kind.startsWith("realm.") ? 4 : 6), kind);
    for (const t of ts) assert.ok(t.hall.length > 40 && t.road.length > 40, kind);
  }
  const t0 = Date.parse("2026-12-20T12:00:00Z");
  const base = defaultState();
  assert.equal(nextThreat(base, t0), null, "not before the hunt and a little strength");
  // A strong fighter: everything at 60.
  const xp = (lv: number) => Math.ceil(Array.from({ length: lv - 1 }, (_, i) => Math.floor(i + 1 + 300 * 2 ** ((i + 1) / 7)) / 4).reduce((s, n) => s + n, 0)) + 10;
  let st: any = { ...base, storyFlags: [...base.storyFlags], skillXp: { ...base.skillXp, blade: xp(60), might: xp(60), ironbody: xp(60), vitality: xp(60) }, companions: base.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true } : c)) };
  // Force a threat by hand (the feature gate is the story's).
  const kind = SHADOW_KINDS.find((k) => k.ward === "people")!;
  const weak = { kind: kind.id, zi: 0, foe: kind.foes[0], foeLevel: 2, at: t0, until: t0 + 3_600_000 };
  assert.ok(shadowOdds(st, 2).flees, "a weak foe flees at your name");
  st = arriveThreat(st, weak);
  assert.equal(nextThreat(st, t0 + 1000), null, "one at a time");
  const stones = st.stones;
  st = syncReign(st, t0); // the annals already know the reign before the deed
  st = answerThreat(st);
  assert.equal(st.shadow.records.at(-1).outcome, "fled");
  assert.ok(st.stones > stones, "spoils");
  st = syncReign(st, t0 + 1);
  assert.ok(annalEntries(st).some((e) => e.key === `shadow:${t0}` && e.text.length > 10), "in the Chronicle");
  const word = rumoursOf(st).find((r) => r.key === `shadow:${t0}`);
  assert.ok(word && word.hall && word.road && !/\{(foe|region|who)\}/.test(word.hall + word.road), "told two ways");
  // A foe far above: beaten back (fixed roll, so no retrying).
  const strong = { ...weak, foeLevel: 99, at: t0 + 10 };
  assert.ok(shadowOdds(st, 99).chance <= 0.06);
  // Unanswered: it passes without you.
  let left = arriveThreat(st, strong);
  left = expireThreat(left, strong.until + 1);
  assert.equal(left.shadow!.records!.at(-1)!.outcome, "left");
  assert.equal(left.shadow!.threat, null);
  assert.equal(leaveThreat(st), st, "nothing to leave");
  assert.ok(SHADOW_TUNING.fleeGap > 0);
  // The one in danger fits the trouble: never a realm sovereign, a woman for a Son of Destiny's claim; the region reads
  // inside the sentence (“the Bamboo Hollows”) and the companion's pronouns follow.
  const { shadowWardWeights, shadowText } = await import("../src/game/shadow");
  const all: any = { ...base, companions: base.companions.map((c) => ({ ...c, recruited: true })) };
  const amb = SHADOW_KINDS.find((k) => k.id === "road_ambush")!;
  assert.ok(!shadowWardWeights(all, amb, 0).some((w) => ["huaqing", "chiyue", "yemo", "yunxi"].includes(w.id)), "no sovereign in danger");
  const claim = SHADOW_KINDS.find((k) => k.id === "destiny_retainers")!;
  assert.ok(shadowWardWeights(all, claim, 3).every((w) => all.companions.find((c: any) => c.id === w.id).gender === "female"), "a bride's claim");
  const line = shadowText(all, amb.setup, { kind: amb.id, zi: 0, ward: "luchen", foe: amb.foes[0], at: t0 });
  assert.ok(/through the Bamboo Hollows/.test(line) && /\bHe holds\b/.test(line) && !/[{}]/.test(line), line);
});

test("the Concord of Thrones: every scene written and painted, opened by bonds and earlier scenes, paid in favour", () => {
  // Written: unique ids, the right members, three answers in three tones, short labels; every couple's three steps.
  const ids = CONCORD_SCENES.map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length, "scene ids unique");
  assert.equal(CONCORD_SCENES.length, 39);
  // Written before its painting (it shows the pair's portraits until `concord/<id>` arrives).
  const UNPAINTED = new Set(["duo_lengshuang_fengling"]);
  for (const x of CONCORD_SCENES) {
    const n = { duo: 2, bath: 2, couple: 2, trio: 3, court: 10 }[x.kind];
    assert.equal(x.members.length, n, `${x.id} members`);
    if (x.kind !== "court") assert.equal(x.id.replace(/_\d$/, "").split("_").slice(1).join("_"), x.members.join("_"), `${x.id} names its members`);
    for (const m of x.members) assert.ok(CONCORD_ORDER.includes(m as (typeof CONCORD_ORDER)[number]), `${x.id}: ${m} is a realm maiden`);
    assert.ok(x.pages.length >= 3 && x.pages.length <= 4, `${x.id} pages`);
    assert.ok(x.title && x.place && x.ask && x.close, x.id);
    assert.deepEqual([...x.answers.map((a) => a.tone)].sort(), ["demon", "neutral", "righteous"], `${x.id} tones`);
    for (const a of x.answers) {
      assert.ok(a.reply.length > 100, `${x.id} reply`);
      assert.ok(a.label.split(/\s+/).length <= 7, `${x.id}: label too long: ${a.label}`);
      if (a.warms) assert.ok(x.members.includes(a.warms), `${x.id}: warms a member`);
    }
    if (!x.id.startsWith("couple_") && !UNPAINTED.has(x.id)) assert.ok(existsSync(`src/art/gemini/concord/${x.id}.webp`), `${x.id} painted`);
  }
  for (const [a, b] of CONCORD_COUPLES) for (const id of [`couple_${a}_${b}_1`, `couple_${a}_${b}_2`, `kiss_${a}_${b}`]) assert.ok(ids.includes(id), id);
  for (const id of CONCORD_ORDER) {
    assert.ok(painted(`src/art/gemini/realmportraits/${id}_play.webp`), `${id} at play`);
    for (const v of ["front", "back"]) assert.ok(painted(`src/art/gemini/realmnights/${id}_mirror_${v}.webp`), `${id} mirror ${v}`);
  }

  // Bonds: sworn opens the hall and the ties; the pact the baths, trios and courting; the court asks all ten.
  const base = fresh();
  const realms = REALM_HALLS.filter((h) => CONCORD_ORDER.includes(h.companionId as (typeof CONCORD_ORDER)[number]));
  const setStage = (st: GameState, who: string[], stage: "sworn" | "pact" | "wed"): GameState => {
    const hs = realms.filter((h) => who.includes(h.companionId));
    return {
      ...st,
      realmStatus: { ...st.realmStatus, ...Object.fromEntries(hs.map((h) => [h.realmId, "allied"])) },
      maidenQuests: { ...(st.maidenQuests ?? {}), ...Object.fromEntries(hs.map((h) => [h.companionId, 99])) },
      domainCourts: {
        ...(st.domainCourts ?? {}),
        ...Object.fromEntries(hs.map((h) => [h.realmId, { visits: 0, lastVisitAt: 0, newsRead: [], resolvedPetitions: [], favour: 500, pact: stage !== "sworn", wed: stage === "wed" }])),
      },
    };
  };
  assert.equal(concordOpen(base), false);
  let s = setStage(base, ["yunxi", "chilian"], "sworn");
  assert.equal(concordOpen(s), true);
  const duo = concordScene("duo_yunxi_chilian")!;
  const bath = concordScene("bath_yunxi_lengshuang")!;
  assert.equal(concordBlock(s, duo, 0), null);
  assert.equal(concordBlock(s, bath, 0)?.k, "stage");
  const t0 = 1_000_000_000;
  const her0 = s.companions.find((c) => c.id === "chilian")!;
  const warmIdx = duo.answers.findIndex((a) => a.warms === "chilian");
  s = holdSummit(s, duo.id, Math.max(0, warmIdx), t0)!;
  assert.ok(concordSeen(s, duo.id));
  assert.equal(s.domainCourts![realms.find((h) => h.companionId === "yunxi")!.realmId].favour, 500 - CONCORD_TUNING.favour.duo, "favour paid");
  assert.ok(s.companions.find((c) => c.id === "chilian")!.affection > her0.affection, "warmed");
  assert.equal(holdSummit(s, duo.id, undefined, t0 + 1), s, "again: only the memory");
  assert.ok(concordMet(s, "chilian") && hallPortraits(s, realms.find((h) => h.companionId === "chilian")!.realmId).some((p) => p.key === "play" && p.open), "her portrait at play");
  // The court rests after a summit.
  s = setStage(s, ["yunxi", "yemo"], "pact");
  const spark = concordScene("couple_yunxi_yemo_1")!;
  assert.equal(concordBlock(s, spark, t0 + 1000)?.k, "rest");
  assert.equal(concordBlock(s, spark, t0 + CONCORD_TUNING.restMs), null);
  // A couple's steps in order, then the kiss: a sealed couple, an annal, a bonus.
  assert.equal(concordBlock(s, concordScene("kiss_yunxi_yemo")!, 0)?.k, "after");
  s = syncReign(s, t0);
  let t = t0;
  for (const id of ["couple_yunxi_yemo_1", "couple_yunxi_yemo_2", "kiss_yunxi_yemo"]) {
    t += CONCORD_TUNING.restMs;
    const next = holdSummit(s, id, 0, t);
    assert.ok(next, `${id} held`);
    s = next!;
  }
  assert.deepEqual(couplesSealed(s), [["yunxi", "yemo"]]);
  assert.equal(partnerOf(s, "yemo"), "yunxi");
  assert.ok((concordEffects(s)?.qiMult ?? 0) > 0);
  assert.equal(concordWeight(s), 1 + 1 + 1 + 2);
  s = syncReign(s, t + 1);
  assert.ok(annalEntries(s).some((e) => e.key === "concord:kiss_yunxi_yemo" && e.text.length > 20), "in the Chronicle");
  // Too little favour: no summit.
  const poor = { ...s, domainCourts: Object.fromEntries(Object.entries(s.domainCourts!).map(([k, v]) => [k, { ...v, favour: 0 }])) };
  assert.equal(concordBlock(poor, concordScene("bath_yunxi_lengshuang")!, t + CONCORD_TUNING.restMs)?.k, "stage");
  assert.equal(concordBlock(poor, concordScene("duo_lengshuang_yemo")!, t + CONCORD_TUNING.restMs)?.k, "stage");
  const both = setStage(poor, ["lengshuang"], "sworn");
  const noFavour = { ...both, domainCourts: { ...both.domainCourts!, [realms.find((h) => h.companionId === "lengshuang")!.realmId]: { ...both.domainCourts![realms.find((h) => h.companionId === "lengshuang")!.realmId], favour: 0 } } };
  assert.equal(concordBlock(noFavour, concordScene("duo_lengshuang_yemo")!, t + CONCORD_TUNING.restMs)?.k, "favour");
  // The court: the banquet waits for all ten sworn and five ties; the last scene for all ten wed.
  const all = setStage(s, [...CONCORD_ORDER], "pact");
  assert.equal(concordBlock(all, concordScene("banquet")!, t + CONCORD_TUNING.restMs)?.k, "ties");
  assert.equal(concordBlock(all, concordScene("huddle_2")!, t + CONCORD_TUNING.restMs)?.k, "stage");
});

test("the mirror night waits for her wedding and for her to be Unwritten", () => {
  const h = REALM_HALLS.find((x) => x.realmId === "azure_mist_valley")!;
  const realmId = h.realmId;
  const base = fresh();
  const mirror = realmNights(realmId).find((n) => n.set === "mirror")!;
  assert.ok(mirror && mirror.id === `${h.companionId}_mirror`);
  let s: GameState = {
    ...base,
    realmStatus: { ...base.realmStatus, [realmId]: "allied" },
    maidenQuests: { ...(base.maidenQuests ?? {}), [h.companionId]: 99 },
    domainCourts: { [realmId]: { visits: 0, lastVisitAt: 0, pact: true, wed: true, newsRead: [], resolvedPetitions: [] } },
    companions: base.companions.map((c) => (c.id === h.companionId ? { ...c, completedMilestones: ["a", "b", "c", "d"] } : c)),
  };
  assert.equal(nightBlock(s, realmId, mirror), "unwritten");
  s = { ...s, unwritten: { [h.companionId]: { step: 4 } } };
  assert.equal(nightBlock(s, realmId, mirror), null);
});

test("each woman's Unwritten night is written, painted, and waits for her thread and your first night", async () => {
  const { UNWRITTEN_NIGHTS } = await import("../src/data/unwrittenNights");
  const { unwrittenNightBlock, spendUnwrittenNight, unwrittenNightSeen } = await import("../src/game/unwrittenNights");
  const base = fresh();
  const women = base.companions.filter((c) => c.gender === "female" && !c.staysInDomain);
  for (const c of women) {
    const n = UNWRITTEN_NIGHTS[c.id];
    if (!painted(`src/art/gemini/unwrittennights/${c.id}_front.webp`)) continue;
    assert.ok(n, `${c.id}: night written`);
    assert.equal(n.pages.length, 4, `${c.id}: four pages`);
    assert.equal(n.answers.length, 3, `${c.id}: three answers`);
    for (const v of ["front", "back"]) assert.ok(painted(`src/art/gemini/unwrittennights/${c.id}_${v}.webp`), `${c.id} ${v}`);
  }
  for (const id of Object.keys(UNWRITTEN_NIGHTS)) assert.ok(women.some((c) => c.id === id), `${id}: a woman outside the thrones`);
  const id = Object.keys(UNWRITTEN_NIGHTS)[0];
  if (!id) return;
  let s: GameState = { ...base, companions: base.companions.map((c) => (c.id === id ? { ...c, recruited: true, completedMilestones: [] } : c)) };
  const her = () => s.companions.find((c) => c.id === id)!;
  assert.equal(unwrittenNightBlock(s, her()), "first");
  s = { ...s, companions: s.companions.map((c) => (c.id === id ? { ...c, completedMilestones: ["a", "b", "c", "d", "e", "f"] } : c)) };
  assert.equal(unwrittenNightBlock(s, her()), "unwritten");
  s = { ...s, unwritten: { [id]: { step: 4 } } };
  assert.equal(unwrittenNightBlock(s, her()), null);
  const before = her().affection;
  s = spendUnwrittenNight(s, id, 1, 1000);
  assert.ok(unwrittenNightSeen(s, id));
  assert.equal(her().affection, Math.min(100, before + 4));
  assert.ok(s.bookJournal?.[id]?.some((e) => e.k === "unwrittenNight"), "kept in her book");
  const again = spendUnwrittenNight(s, id, 0, 2000);
  assert.equal(again.companions.find((c) => c.id === id)!.affection, her().affection, "only once");
});

test("the first breakthrough waits for its scene in a story-led game, and only the first", async () => {
  const { breakthroughHeld } = await import("../src/game/breakthroughHold");
  const at = (ch: number, b: number, realm = 0, storyLed = true) =>
    breakthroughHeld({ storyLed, realmIndex: realm, storyChapterIndex: ch, storyBeatIndex: b });
  assert.equal(at(0, 0), "First Breath of Qi");
  assert.equal(at(0, 7), null, "on its own scene");
  assert.equal(at(0, 6), "First Breath of Qi", "the scene before it");
  assert.equal(at(1, 0), null, "past it");
  assert.equal(at(0, 0, 0, false), null, "an old save is never held");
  assert.equal(at(0, 0, 1), null, "only the first realm");
});

test("second quality check: Absorb at full Qi, layer counts, early content, the new game", async () => {
  const { absorbInfo, absorbStones } = await import("../src/game/cultivationEngine");
  const { shownCount, conditionWords } = await import("../src/components/story/storyShared");
  const { lanternHost } = await import("../src/game/seasonFeasts");
  const { encounterFits, ENCOUNTER_DECK } = await import("../src/data/guidedDialogue");
  const { newGameState } = await import("../src/data/gameData");
  // Absorb buys nothing when neither the realm nor the reserve can hold more.
  const base = fresh();
  const cap = calculateEconomyRates(base).cultivation.reserveCap;
  const full = { ...base, stones: 1e9, qi: REALMS[base.realmIndex].maxQi, cultivation: { ...base.cultivation, reserve: cap } };
  assert.equal(absorbInfo(full).kept, 0);
  assert.equal(absorbStones(full), null, "no stones spent for nothing");
  const room = { ...full, qi: 0 };
  assert.ok(absorbInfo(room).kept > 0);
  assert.ok(absorbStones(room)!.stones < room.stones);
  // A layer goal is kept as realm × 9 + layer; it is shown as layers of the realm it names.
  assert.deepEqual(shownCount({ objectiveType: "layer", current: 10, target: 14 }), { current: 1, target: 5 });
  assert.deepEqual(shownCount({ objectiveType: "layer", current: 3, target: 14 }), { current: 0, target: 5 });
  assert.deepEqual(shownCount({ objectiveType: "layer", current: 20, target: 14 }), { current: 5, target: 5 });
  assert.deepEqual(shownCount({ objectiveType: "forged", current: 7, target: 5 }), { current: 5, target: 5 });
  // A deed's words carry no number.
  const deed = conditionWords({ objectiveType: "did", targetId: "equip", current: 0, target: 1, met: false } as never, base);
  assert.ok(!/\d/.test(deed), deed);
  // A new game is story-led from its first second, with its mandates.
  const fresh0 = newGameState();
  assert.equal(fresh0.storyLed, true);
  assert.ok(fresh0.dailyQuests.length > 0);
  // The festival and the dinner wager wait for what they speak of.
  const one = { ...fresh0, companions: fresh0.companions.map((c, i) => ({ ...c, recruited: i === 0 })) };
  assert.equal(lanternHost(one, new Date(2026, 11, 19, 12).getTime()), null, "no festival before the tale opens gatherings");
  const wager = ENCOUNTER_DECK.find((e) => e.title === "A Wager over Dinner")!;
  assert.equal(encounterFits(wager, one), false);
  const three = { ...one, buildings: { ...one.buildings, spirit_kitchen: 1 }, companions: one.companions.map((c, i) => ({ ...c, recruited: i < 3 })) };
  assert.equal(encounterFits(wager, three), true);
});

test("a patrol's stages are worded as a patrol", async () => {
  const { getCampaignStages } = await import("../src/data/worldData");
  const { REALM_TARGETS } = await import("../src/data/gameData");
  for (const t of REALM_TARGETS) {
    const [a, b] = getCampaignStages(t, true);
    for (const c of [...a.choices, ...b.choices]) {
      assert.ok(!/front gate|array core|war chest|sentr/i.test(`${c.label} ${c.resultText}`), `${t.id}: ${c.label}`);
      assert.ok(!c.label.includes(t.enemyName), `${t.id}: a patrol does not name the Son of Destiny in its moves`);
    }
    // The conquest keeps its own words.
    assert.ok(getCampaignStages(t, false)[0].choices.some((c) => c.label === "Take the front gate head-on"));
  }
});

test("the builders' queue: the next hall starts when one is done, away too, and a hall short of materials holds the line", async () => {
  const q = await import("../src/game/buildQueue");
  const { canPay } = await import("../src/data/sectBuildings");
  const { focusWorthwhile, FOCUS_MIN_LEFT_MS, STATION_MINIGAME, getJob } = await import("../src/data/timedActions");
  const { hallMasterRealLine, HALL_MASTER_CAPS, computeAllHallMasterBonuses } = await import("../src/data/sectBuildings");
  const { hallDeskStates } = await import("../src/game/hallDesks");
  // Everything a hall's next level asks for, on top of what is held.
  const grant = (s: GameState, id: string, lvl = s.buildings[id] ?? 0): GameState => {
    const cost = getBuildingUpgradeCost(id, lvl, s);
    const add = <K extends string>(have: Record<K, number>, need?: Partial<Record<K, number>>) => {
      const out = { ...have };
      for (const [k, n] of Object.entries(need ?? {}) as [K, number][]) out[k] = (out[k] ?? 0) + n;
      return out;
    };
    return { ...s, stones: s.stones + (cost.stones ?? 0), resources: add(s.resources, cost.resources), herbs: add(s.herbs, cost.herbs), pills: add(s.pills, cost.pills), scrolls: add(s.scrolls, cost.scrolls) };
  };
  const bare = (s: GameState): GameState => ({ ...s, stones: 0 });
  const t0 = 1_000_000;

  // An old save has no queue and loads as before.
  const old = fresh();
  assert.equal(old.buildQueue, undefined);
  assert.deepEqual(q.buildQueue(old), []);
  assert.equal(completeFinishedJobs(old, t0), old, "nothing queued, nothing changes");

  // The builders start on the Vein; the Kitchen and the Forge are named after it and cost nothing yet.
  let s = q.startBuild(grant(bare(fresh()), "spirit_vein"), "spirit_vein", t0);
  const first = getJob(s, "build")!;
  assert.equal(first.targetId, "spirit_vein");
  assert.equal(q.startBuild(s, "spirit_kitchen", t0), s, "one hall at a time");
  assert.ok(q.canQueueBuild(s, "spirit_kitchen"));
  const stonesBefore = s.stones;
  s = q.queueBuild(q.queueBuild(s, "spirit_kitchen"), "artifact_forge");
  assert.equal(q.queueBuild(s, "spirit_kitchen"), s, "a hall waits once");
  assert.deepEqual(q.buildQueue(s), ["spirit_kitchen", "artifact_forge"]);
  assert.equal(q.queuePlace(s, "artifact_forge"), 2);
  assert.equal(s.stones, stonesBefore, "queuing is free: a hall is paid for when its work starts");
  assert.deepEqual(q.buildQueue(q.unqueueBuild(s, "spirit_kitchen")), ["artifact_forge"]);
  // The hall under way can be queued for the level after it.
  assert.ok(q.canQueueBuild(s, "spirit_vein"));

  // The Vein is done and the Kitchen can be paid: it starts from the moment the Vein ended, and is paid then.
  s = grant(s, "spirit_kitchen");
  const paid = s.stones;
  let done = completeFinishedJobs(s, first.endsAt + 500);
  assert.equal(done.buildings.spirit_vein, (s.buildings.spirit_vein ?? 0) + 1);
  const second = getJob(done, "build")!;
  assert.equal(second.targetId, "spirit_kitchen");
  assert.equal(second.startedAt, first.endsAt, "no time lost between two builds");
  assert.ok(done.stones < paid || (getBuildingUpgradeCost("spirit_kitchen", s.buildings.spirit_kitchen ?? 0, s).stones ?? 0) === 0);
  assert.deepEqual(q.buildQueue(done), ["artifact_forge"]);

  // The Forge cannot be paid when its turn comes: it keeps the head of the line and the builders wait.
  done = completeFinishedJobs(done, second.endsAt + 1);
  assert.equal(done.buildings.spirit_kitchen, (s.buildings.spirit_kitchen ?? 0) + 1);
  assert.equal(getJob(done, "build"), null);
  assert.deepEqual(q.buildQueue(done), ["artifact_forge"]);
  assert.ok(!canPay(done, getBuildingUpgradeCost("artifact_forge", done.buildings.artifact_forge ?? 0, done)));
  assert.ok(q.queueWaitsForMaterials(done));
  assert.equal(completeFinishedJobs(done, second.endsAt + 60_000), done, "still waiting");
  // The materials come in: the next tick sets the builders to it.
  const later = completeFinishedJobs(grant(done, "artifact_forge"), second.endsAt + 120_000);
  assert.equal(getJob(later, "build")?.targetId, "artifact_forge");
  assert.deepEqual(q.buildQueue(later), []);
  assert.ok(!q.queueWaitsForMaterials(later));

  // A long time away: every queued hall that can be paid is built in turn, back to back.
  let away = q.startBuild(grant(bare(fresh()), "spirit_vein"), "spirit_vein", t0);
  away = q.queueBuild(q.queueBuild(away, "spirit_kitchen"), "artifact_forge");
  away = grant(grant(away, "spirit_kitchen"), "artifact_forge");
  const back = completeFinishedJobs(away, t0 + 30 * 24 * 3_600_000);
  assert.equal(back.buildings.spirit_vein, (away.buildings.spirit_vein ?? 0) + 1);
  assert.equal(back.buildings.spirit_kitchen, (away.buildings.spirit_kitchen ?? 0) + 1);
  assert.equal(back.buildings.artifact_forge, (away.buildings.artifact_forge ?? 0) + 1);
  assert.equal(getJob(back, "build"), null);
  assert.deepEqual(q.buildQueue(back), []);

  // With idle builders, a hall short of materials can be queued; one that can be paid simply starts.
  const short = bare(fresh());
  const lacking = BUILDINGS.find((b) => !canPay(short, getBuildingUpgradeCost(b.id, short.buildings[b.id] ?? 0, short)))!;
  assert.ok(q.canQueueBuild(short, lacking.id));
  assert.ok(!q.canQueueBuild(grant(short, lacking.id), lacking.id));

  // Focus is offered only while it saves real time, and a study is pondered, not brewed.
  const job = createJob("library", "x", "Study", FOCUS_MIN_LEFT_MS, t0);
  assert.ok(focusWorthwhile(job, t0));
  assert.ok(!focusWorthwhile(job, t0 + 1000));
  assert.ok(!focusWorthwhile({ ...job, focused: true }, t0));
  assert.equal(STATION_MINIGAME.library, "comprehend");

  // A Hall Master's line gives what the appointment really adds under the cap shared by all masters.
  const court = fresh();
  const people = court.companions.slice(0, 6).map((c) => ({ ...c, recruited: true, level: 60, affection: 100, trust: 100 }));
  const halls = ["scripture_tower", "alchemy_hall", "jade_pavilion", "talisman_pavilion", "spirit_vein", "herb_terrace"];
  const full: GameState = {
    ...court,
    companions: [...people, ...court.companions.slice(6)],
    buildings: { ...court.buildings, ...Object.fromEntries(halls.map((h) => [h, 5])) },
    buildingMasters: Object.fromEntries(halls.map((h, i) => [h, { companionId: people[i].id, mode: "asked" as const, assignedDay: 1 }])),
  };
  assert.equal(computeAllHallMasterBonuses(full).qiMult, 1 + HALL_MASTER_CAPS.qiPct / 100, "the six masters are past the cap");
  const line = hallMasterRealLine(full, "scripture_tower", people[0], "asked");
  assert.ok(line.includes(`Qi at cap (+${HALL_MASTER_CAPS.qiPct}%)`), line);
  assert.ok(/\+\d+ Power/.test(line), line);
  const alone: GameState = { ...full, buildingMasters: { scripture_tower: full.buildingMasters!.scripture_tower } };
  assert.ok(/^\+\d+% study speed · \+\d+% Qi/.test(hallMasterRealLine(alone, "scripture_tower", { ...people[0], level: 1, affection: 0, trust: 0 }, "asked")));

  // The Sect map's idle mark: a restored hall's empty desk that could take an order, and no mark for ruins.
  const ruins = hallDeskStates({ ...fresh(), buildings: {} });
  assert.ok(Object.values(ruins).every((d) => !d.idle && !d.working));
  const drilling = { ...full, buildings: { ...full.buildings, martial_arena: 3 }, jobs: [createJob("tempering", "x", "Bath", 60_000, t0)] };
  assert.equal(hallDeskStates(drilling).martial_arena.working, true);
});

test("a buff told to keep up renews itself, online and away, and stops when the bag is empty", async () => {
  const { setKeepUp, renewKeptBuffs, activeBuff, keptItem } = await import("../src/game/consumables");
  const { getDish } = await import("../src/data/skills/recipes");
  const dish = getDish("roast_game")!;
  const ms = dish.effect!.buff!.minutes * 60_000;
  const t0 = Date.now();
  const base = fresh();
  const stocked = (n: number): GameState => ({ ...base, lifeSkills: { ...base.lifeSkills, dishes: { ...base.lifeSkills.dishes, roast_game: n } } });
  // Turned on with none running: one is eaten now.
  let s = setKeepUp(stocked(5), "dish", "roast_game", t0);
  assert.equal(keptItem(s, "dish"), "roast_game");
  assert.equal(s.lifeSkills.dishes.roast_game, 4);
  assert.equal(activeBuff(s, "dish", t0)?.endsAt, t0 + ms);
  // Turned on again while it runs: nothing more is eaten.
  assert.equal(setKeepUp(s, "dish", "roast_game", t0 + 1000).lifeSkills.dishes.roast_game, 4);
  // Online: the tick after it lapses eats the next, from the moment the last ended; the journal stays quiet.
  const logBefore = s.log;
  assert.equal(renewKeptBuffs(s, t0 + ms - 1000), s, "still running");
  const renewed = renewKeptBuffs(s, t0 + ms + 500);
  assert.equal(renewed.lifeSkills.dishes.roast_game, 3);
  assert.equal(activeBuff(renewed, "dish", t0 + ms + 500)?.endsAt, t0 + 2 * ms);
  assert.equal(renewed.log, logBefore);
  // Away: the idle step over three and a half buffs' time uses three more, and the fourth is running at the return.
  const away = Math.round(ms * 3.5);
  const back = stepLifeSkills(s, away, t0 + away);
  assert.equal(back.lifeSkills.dishes.roast_game, 1, "one eaten at the start, three while away");
  assert.ok(activeBuff(back, "dish", t0 + away));
  // The bag runs dry: it stops there, the buff lapses, and the order stands for when the kitchen cooks again.
  const long = ms * 20;
  const dry = stepLifeSkills(s, long, t0 + long);
  assert.equal(dry.lifeSkills.dishes.roast_game, 0);
  assert.equal(activeBuff(dry, "dish", t0 + long), null);
  assert.equal(keptItem(dry, "dish"), "roast_game");
  const cooked = renewKeptBuffs({ ...dry, lifeSkills: { ...dry.lifeSkills, dishes: { ...dry.lifeSkills.dishes, roast_game: 2 } } }, t0 + long + 1000);
  assert.equal(cooked.lifeSkills.dishes.roast_game, 1);
  // Turned off: the running buff stays, nothing more is eaten.
  const off = setKeepUp(s, "dish", null, t0 + 1000);
  assert.equal(keptItem(off, "dish"), null);
  assert.equal(stepLifeSkills(off, long, t0 + long).lifeSkills.dishes.roast_game, 4);
  // A pill kept up pays its toxicity each time, as a tap does; the switch survives a save.
  const pills = setKeepUp({ ...base, pills: { ...base.pills, furyPill: 3 } }, "pill", "furyPill", t0);
  assert.equal(pills.pills.furyPill, 2);
  assert.ok(pills.cultivation.toxicity > base.cultivation.toxicity);
  assert.equal(normalizeState(JSON.parse(JSON.stringify(pills))).lifeSkills.keepUp?.pill, "furyPill");
  // An item with no timed buff cannot be kept up.
  assert.equal(setKeepUp(stocked(1), "pill", "qiPill", t0).lifeSkills.keepUp, undefined);
});

test("a buff counts for the part of the time away it ran in", async () => {
  const { setLifeClock, collectLifeBonuses } = await import("../src/data/skills/bonuses");
  const base = fresh();
  const t0 = Date.now();
  const s: GameState = { ...base, lifeSkills: { ...base.lifeSkills, buffs: [{ source: "pill", itemId: "furyPill", label: "Fury Pill", effects: { huntAttack: 0.12 }, endsAt: t0 - 60_000 }] } };
  assert.equal(collectLifeBonuses(s).huntAttack, 0, "lapsed by the real clock");
  setLifeClock(t0 - 120_000);
  try {
    assert.equal(collectLifeBonuses(s).huntAttack, 0.12, "running in that piece of the absence");
  } finally {
    setLifeClock(null);
  }
});

test("the food eaten first is your choice, else the best healer; an old weak choice is put right once", async () => {
  const { firstFood, foodIsAuto, healShare, dishHealFor } = await import("../src/game/provisions");
  const { getDish } = await import("../src/data/skills/recipes");
  const base = fresh();
  const bag = { grilled_minnow: 50, still_heart_tea: 5, mist_eel_rice: 10 };
  const auto: GameState = { ...base, lifeSkills: { ...base.lifeSkills, dishes: bag, provisionDishId: null } };
  assert.equal(firstFood(auto)?.id, "mist_eel_rice", "best healer first");
  assert.ok(foodIsAuto(auto));
  const chosen: GameState = { ...auto, lifeSkills: { ...auto.lifeSkills, provisionDishId: "grilled_minnow" } };
  assert.equal(firstFood(chosen)?.id, "grilled_minnow");
  assert.equal(firstFood({ ...chosen, lifeSkills: { ...chosen.lifeSkills, dishes: { ...bag, grilled_minnow: 0 } } })?.id, "mist_eel_rice", "eaten up: the best takes over");
  const rice = getDish("mist_eel_rice")!;
  assert.equal(healShare(auto, rice, dishHealFor(auto, rice) * 4), 25);
  assert.equal(healShare(auto, rice, 1), 100);
  // A save from before the picker showed shares: a tea healing a fifth of the best dish held goes back to best first...
  const old = JSON.parse(JSON.stringify({ ...auto, lifeSkills: { ...auto.lifeSkills, provisionDishId: "still_heart_tea", provisionReviewed: undefined } }));
  const loaded = normalizeState(old);
  assert.equal(loaded.lifeSkills.provisionDishId, null);
  // ...once: chosen again, it stays.
  const again = normalizeState(JSON.parse(JSON.stringify({ ...loaded, lifeSkills: { ...loaded.lifeSkills, provisionDishId: "still_heart_tea" } })));
  assert.equal(again.lifeSkills.provisionDishId, "still_heart_tea");
  // A choice near the best was never touched.
  const near = JSON.parse(JSON.stringify({ ...auto, lifeSkills: { ...auto.lifeSkills, dishes: { still_heart_tea: 5, dew_porridge: 5 }, provisionDishId: "dew_porridge", provisionReviewed: undefined } }));
  assert.equal(normalizeState(near).lifeSkills.provisionDishId, "dew_porridge");
});

test("several used at once are the same uses in a row, and stop when nothing more would come of them", async () => {
  const { consumePill, consumePills, useTalisman, useTalismans, usedInNumber } = await import("../src/game/consumables");
  const base = fresh();
  const t0 = Date.now();
  // Talismans: N at once is N single uses (Qi, Insight, stock), with one line in the journal.
  const s: GameState = { ...base, qi: 0, scrolls: { ...base.scrolls, spiritArrayScroll: 9 } };
  let one = s;
  for (let i = 0; i < 2; i += 1) one = useTalisman(one, "spiritArrayScroll", t0)!;
  const many = useTalismans(s, "spiritArrayScroll", 2, t0)!;
  assert.equal(many.used, 2);
  assert.equal(many.state.scrolls.spiritArrayScroll, 7);
  assert.equal(many.state.qi, one.qi);
  assert.equal(many.state.cultivation.reserve, one.cultivation.reserve);
  assert.equal(many.state.insightPoints, one.insightPoints);
  assert.equal(many.insight, 2);
  assert.equal(many.state.log.length, Math.min(30, s.log.length + 1));
  // Its Insight comes out of the day's measure (three a day per Archive level, shared with the desk), so "all"
  // is not a tree's worth of Insight in one tap: once the measure is taken and the Qi is full, the rest stay.
  const all = useTalismans(s, "spiritArrayScroll", 1000, t0)!;
  assert.equal(all.insight, 3);
  assert.ok(all.used >= 3 && all.used < 9, `${all.used} used`);
  assert.equal(all.state.scrolls.spiritArrayScroll, 9 - all.used);
  // Pills: the same, toxicity and all.
  const p: GameState = { ...base, qi: 0, pills: { ...base.pills, qiPill: 6 } };
  let single = p;
  for (let i = 0; i < 2; i += 1) single = consumePill(single, "qiPill", t0)!;
  const pair = consumePills(p, "qiPill", 2, t0)!;
  assert.equal(pair.state.qi, single.qi);
  assert.equal(pair.state.cultivation.toxicity, single.cultivation.toxicity);
  assert.equal(pair.state.pills.qiPill, 4);
  // Qi and the reserve full: the first is a tap as it ever was, the rest stay in the bag.
  const realm = REALMS[p.realmIndex] ?? REALMS[0];
  const cap = calculateEconomyRates(p).cultivation.reserveCap;
  const full: GameState = { ...p, qi: realm.maxQi, cultivation: { ...p.cultivation, reserve: cap } };
  const wasted = consumePills(full, "qiPill", 6, t0)!;
  assert.equal(wasted.used, 1);
  assert.equal(wasted.state.pills.qiPill, 5);
  // A timed pill is used one at a time (several would only restart its clock), and none held is no use at all.
  assert.ok(!usedInNumber("pill", "furyPill"));
  assert.equal(consumePills({ ...base, pills: { ...base.pills, furyPill: 5 } }, "furyPill", 5, t0)!.used, 1);
  assert.equal(consumePills(base, "furyPill", 1, t0), null);
  assert.equal(useTalismans(s, "companionManual", 1, t0), null, "the manual is given, not used");
});

test("a full bond's gifts become battle experience; written stones grow with income; growth parts each count", async () => {
  const { withBond, bondLine, BOND_OVERFLOW_XP } = await import("../src/game/bond");
  const { xpOf } = await import("../src/game/training");
  const { incomeStones, STONE_MINUTES } = await import("../src/game/incomeStones");
  const { scaleReward } = await import("../src/game/walkRewards");
  const f = fresh();
  const c = { ...f.companions[0], affection: 98, trust: 100, awe: 50, level: 9, combatXp: undefined };
  const up = withBond(c, { affection: 8, trust: 4, awe: 3 });
  assert.deepEqual([up.affection, up.trust, up.awe], [100, 100, 53]);
  assert.equal(xpOf(up) - xpOf(c), 10 * BOND_OVERFLOW_XP);
  assert.match(bondLine(c, { affection: 8, trust: 4 }), /^\+2 (Affection|Brotherhood) · \+1,?000 battle XP$|^\+2 (Affection|Brotherhood) · \+1K battle XP$/);
  // With room to spare nothing spills, and a loss is only a loss.
  assert.equal(xpOf(withBond({ ...c, affection: 10, trust: 10 }, { affection: 8, trust: -4 })), xpOf(c));
  assert.equal(withBond({ ...c, trust: 2 }, { trust: -4 }).trust, 0);
  // Stones: never less than written, a cost grows as a gain does.
  assert.equal(incomeStones(f, 100, STONE_MINUTES.court) >= 100, true);
  assert.equal(incomeStones(f, -1000, STONE_MINUTES.ruling), -incomeStones(f, 1000, STONE_MINUTES.ruling));
  const paid = scaleReward(f, { qi: 40, stones: -30 });
  assert.ok(paid.qi >= 40 && paid.stones === -30);
  // The Herb Terrace counts whatever Farming and its master give.
  const grow = (lvl: number) => calculateEconomyRates({ ...f, skillXp: { ...f.skillXp, farming: XP_TABLE[99] }, buildings: { ...f.buildings, herb_terrace: lvl } }).growTimeMult;
  assert.ok(grow(10) < grow(5) && grow(5) < grow(1));
});

test("away as at home: work short of materials starts when they come in, and an order leaves the next hall its own", async () => {
  const { stepAwayWork } = await import("../src/game/engine");
  const st = await import("../src/game/standingCraft");
  const { getBuildingUpgradeCost } = await import("../src/data/sectBuildings");
  const now = 1_800_000_000_000;
  const H = 3_600_000;
  const f = fresh();
  // An order that would use what the next hall needs rests, and works again once the hall is paid.
  const pill = PILLS[0];
  const herb = Object.keys(pill.recipe)[0] as keyof typeof f.herbs;
  const rich: GameState = {
    ...f,
    stones: 0,
    skillXp: { ...f.skillXp, alchemy: XP_TABLE[60] },
    buildings: { ...f.buildings, alchemy_hall: 5 },
    herbs: Object.fromEntries(Object.keys(f.herbs).map((k) => [k, 100_000])) as typeof f.herbs,
    resources: Object.fromEntries(Object.keys(f.resources).map((k) => [k, 100_000])) as typeof f.resources,
  };
  const hall = Object.keys(rich.buildings).find((id) => (getBuildingUpgradeCost(id, rich.buildings[id] || 1, rich).herbs ?? {})[herb]) ?? "alchemy_hall";
  const built = { ...rich, buildings: { ...rich.buildings, [hall]: rich.buildings[hall] || 1 } };
  const need = getBuildingUpgradeCost(hall, built.buildings[hall], built);
  const herbs = Object.fromEntries(Object.keys(f.herbs).map((k) => [k, (need.herbs as Record<string, number> | undefined)?.[k] ?? 0])) as typeof f.herbs;
  const order = st.setStandingCraft(built, "alchemy", { id: pill.key });
  if ((need.herbs as Record<string, number> | undefined)?.[herb]) {
    const tight = { ...order, herbs };
    assert.equal(st.standingRests(tight, "alchemy"), null, "no hall waits: it works");
    assert.equal(st.standingRests({ ...tight, buildQueue: [hall] }, "alchemy"), "hall");
    assert.equal(st.startStandingCrafts({ ...tight, buildQueue: [hall] }, now).jobs?.length ?? 0, 0);
  }
  // Nothing set: one pass, as before. Something set: the pieces add up to the same time.
  assert.equal(stepAwayWork(f, 2 * H, now).skillXp.meditation > f.skillXp.meditation, true);
  const pieces = stepAwayWork(order, 3 * H, now);
  assert.ok(pieces.pills[pill.key] > order.pills[pill.key], "made while away");
  assert.ok((pieces.jobs ?? []).every((j) => j.startedAt <= now));
});

test("a companion raised without hunting hunts on from there; a patrol and a taken realm never give more than a level", async () => {
  const { withBattleXp, aLevelMore, xpOf } = await import("../src/game/training");
  const { withPatrol } = await import("../src/game/patrols");
  const { TRAINING_MISSIONS } = await import("../src/data/gameData");
  const f = fresh();
  const c = { ...f.companions[0], level: 39, combatXp: 247_926 };
  assert.equal(xpOf(withBattleXp(c, 7515)), XP_TABLE[39] + 7515);
  for (const level of [1, 9, 32, 98, 99]) {
    const at = { ...c, level, combatXp: undefined };
    assert.equal(aLevelMore(at).level, Math.min(99, level + 1));
    for (const m of TRAINING_MISSIONS) assert.ok(withPatrol(at, m).level <= Math.min(99, level + 1), `${m.id} at ${level}`);
  }
});

test("the realms past Half-Step Immortal ask for preparation, and a prepared attempt can always be made", async () => {
  const { breakthroughOdds } = await import("../src/game/breakthroughOdds");
  const { getBoltCount } = await import("../src/data/breakthrough");
  const { CULTIVATION_TUNING: T } = await import("../src/data/cultivation/tuning");
  const last = REALMS.length - 1;
  const strong = { ...fresh(), breakBonus: 0 };
  const o = (g: typeof strong, t: number) => breakthroughOdds(g, t);
  // Up to Half-Step Immortal nothing changed: 4 points a realm past the third.
  for (let t = 4; t <= T.lateDropFrom; t++) assert.equal(o(strong, t - 1).base - o(strong, t).base, T.chanceDropPerRealm);
  for (let t = T.lateDropFrom + 1; t <= last; t++) {
    const plain = o(strong, t);
    assert.ok(plain.base <= o(strong, t - 1).base, "never easier than the realm before");
    // One full measure of pills and wards and a clean trial: as sure as it gets short of a point or two.
    const ready = o({ ...strong, breakBonus: BREAKTHROUGH_TUNING.itemBonusCap }, t);
    assert.equal(ready.base - plain.base, BREAKTHROUGH_TUNING.itemBonusCap, "a pill counts in full");
    assert.ok(finalBreakthroughChance(ready.base, getBoltCount(t), 0, false) >= 90, `realm ${t} can be prepared for`);
  }
  // The parts add up to what the screen shows.
  const p = o({ ...strong, breakBonus: 16, breakPity: 6 }, last);
  const cult = calculateEconomyRates(strong).cultivation.breakBonus;
  assert.ok(Math.abs(BREAKTHROUGH_TUNING.baseChance + p.standing + cult + p.items + p.pity - p.difficulty - p.base) <= 1);
});

test("every companion has words for the table, each line its own, and no portrait's cut-out is lost", async () => {
  const { TABLES } = await import("../src/data/tables");
  const { companionsData } = { companionsData: fresh().companions };
  const { readdirSync, readFileSync } = await import("node:fs");
  assert.deepEqual(TABLES.map((t) => t.id).sort(), companionsData.map((c) => c.id).sort());
  const ids = TABLES.flatMap((t) => [...t.talks, ...t.asks, ...t.hers, ...(t.wishes ?? [])].map((x) => x.id));
  assert.equal(new Set(ids).size, ids.length, "ids are unique");
  for (const t of TABLES) {
    assert.ok(t.pick.pitch, `${t.id} plays pitch-pot`);
    for (const list of [t.greet.day, t.greet.soon, t.greet.missed, t.greet.afterWin, t.greet.afterLoss, t.checkIn.ask, t.quips.yours, t.quips.hers, t.quips.think, t.quips.ahead, t.quips.behind, t.lost, t.won, t.draw, t.talks, t.asks, t.hers])
      assert.ok(list.length > 0, `${t.id} has every kind of line`);
    for (const x of [...t.talks, ...t.hers]) assert.ok(x.replies.length >= 2, x.id);
  }
  const masks = readdirSync("src/art/cutouts").map((f) => f.replace(".webp", ""));
  const faces = Object.keys(JSON.parse(readFileSync("src/data/cutouts.json", "utf8")));
  assert.deepEqual(faces.filter((f) => !masks.includes(f)), []);
});

test("the table's games follow their rules and always come to an end", async () => {
  const F = await import("../src/game/tableGames/four");
  const D = await import("../src/game/tableGames/draughts");
  const S = await import("../src/game/tableGames/shogi");
  const L = await import("../src/game/tableGames/tiles");
  let seed = 7;
  const rng = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  // Four: a full column takes no stone, and a row of four is seen.
  let b = F.fourStart();
  for (let i = 0; i < F.FOUR_H; i++) b = F.fourDrop(b, 0, i % 2 ? 1 : 2)!;
  assert.equal(F.fourDrop(b, 0, 1), null);
  b = F.fourStart();
  for (let c = 0; c < 3; c++) b = F.fourDrop(b, c, 1)!;
  assert.equal(F.fourPick(b, 2, 1, rng), 3, "a good player blocks three in a row");
  b = F.fourDrop(b, 3, 1)!;
  assert.equal(F.fourLine(b)?.length, 4);
  // Draughts: a capture must be taken.
  let d = D.drStart();
  let side: 1 | 2 = 1;
  let moves = 0;
  while (moves < 300) {
    const m = D.drPick(d, side, 0.4, rng);
    if (!m) break;
    d = D.drApply(d, m);
    side = side === 1 ? 2 : 1;
    moves++;
  }
  assert.ok(moves > 4);
  // Shogi: never a move that leaves your own king taken.
  for (const size of ["little", "court"] as const) {
    let st = S.shogiStart(size);
    for (let n = 0; n < 40 && !S.shogiWinner(st); n++) {
      const m = S.shogiPick(st, 0.3, rng);
      if (!m) break;
      const mover = st.turn;
      st = S.shogiApply(st, m);
      assert.equal(st.turn, mover === 1 ? 2 : 1);
      if (size === "court") assert.ok(!S.shogiInCheck(st, mover));
    }
  }
  // The better hand wins more, and the worst can be beaten: measured, not guessed (owner: “sometimes difficult … sometimes I want to win”).
  const draughtsWon = (you: number, her: number) => {
    let won = 0;
    for (let n = 0; n < 60; n++) {
      let bd = D.drStart();
      let who: 1 | 2 = 1;
      for (let k = 0; k < 120; k++) {
        const m = D.drPick(bd, who, who === 1 ? you : her, rng);
        if (!m) { won += who === 2 ? 1 : 0; break; }
        bd = D.drApply(bd, m);
        who = who === 1 ? 2 : 1;
      }
    }
    return won / 60;
  };
  assert.ok(draughtsWon(0.4, 0) > 0.6, "draughts: after losses they can be beaten");
  assert.ok(draughtsWon(0.4, 0.9) < 0.45, "draughts: at their best they are a fight");
  const P = await import("../src/game/tableGames/pitch");
  const arrow = (s: number) => Array.from({ length: 4000 }, () => P.pitchPoints(P.pitchThrow(s, rng)) as number).reduce((a, x) => a + x, 0) / 4000;
  assert.ok(arrow(0.12) < 0.8 && arrow(0.64) > 1.15, "pitch-pot: a bad thrower misses, a good one does not");
  // Tiles: every wall can be cleared or shuffled until it is.
  for (let i = 0; i < 6; i++) {
    let all = L.tilesStart(rng);
    let guard = 0;
    while (all.some((t) => !(t as { gone?: boolean }).gone) && all.length && guard++ < 400) {
      const p = L.tilesPick(all, 1, rng);
      if (!p) { all = L.tilesShuffle(all, rng); continue; }
      const gone = new Set(p);
      all = all.filter((t) => !gone.has(t));
    }
    assert.equal(all.length, 0, "the wall comes down");
  }
});

test("every game of the table can tell how it is played, and what it says of the shogi pieces is true", async () => {
  const { tableRules, SHOGI_HOW, RULES_FIRST } = await import("../src/data/tables/rules");
  const { TABLE_GAMES } = await import("../src/data/tables");
  const { SHOGI_MOVES } = await import("../src/game/tableGames/shogi");
  const L = await import("../src/game/tableGames/tiles");
  for (const g of TABLE_GAMES)
    for (const size of ["little", "court"] as const) {
      const r = tableRules(g.id, size);
      assert.ok(r.goal && r.tip && r.rules.length >= 2 && r.rules.length <= 6, g.id);
      assert.equal(new Set(r.rules.map((x) => x.art)).size, r.rules.length, g.id);
    }
  assert.ok(RULES_FIRST.includes("shogi") && RULES_FIRST.includes("tiles"));
  type Kind = keyof typeof SHOGI_MOVES;
  const diag = ([y, x]: readonly number[]) => y !== 0 && x !== 0;
  for (const k of Object.keys(SHOGI_MOVES) as Kind[]) {
    const { step, slide } = SHOGI_MOVES[k];
    const how = SHOGI_HOW[k];
    assert.equal(/any distance/.test(how), slide.length > 0, k);
    assert.equal(/one step/.test(how), step.length > 0, k);
    const back = step.some((m) => m[0] === 1 && diag(m));
    if (/not diagonally back/.test(how)) assert.ok(!back && step.length === 6, k);
    if (slide.length) assert.equal(/^diagonally/.test(how), slide.every(diag), k);
    if (how === "one step, any way") assert.equal(step.length, 8, k);
    if (how === "one step ahead") assert.deepEqual(step, [[-1, 0]], k);
    if (how === "one step, diagonally") assert.ok(step.length === 4 && step.every(diag), k);
    if (how === "one step, straight") assert.ok(step.length === 4 && !step.some(diag), k);
  }
  // A dark tile is either lain on or shut in on both sides, never both free and refused.
  const all = L.tilesStart(() => 0.37, 0);
  assert.ok(all.some((t) => L.tileCovered(t, all)));
  for (const t of all) if (L.tileFree(t, all)) assert.ok(!L.tileCovered(t, all));
});

test("a realm maiden remarks on the very move, and takes a prize every other time she wins", async () => {
  const { PLAYS } = await import("../src/data/tables/plays");
  const Q = await import("../src/game/tableGames/cues");
  const F = await import("../src/game/tableGames/four");
  const S = await import("../src/game/tableGames/shogi");
  const T = await import("../src/game/gameTable");
  const maidens = ["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"];
  assert.deepEqual(Object.keys(PLAYS).sort(), maidens.sort());
  const seen = new Set<string>();
  for (const p of Object.values(PLAYS)) {
    for (const [game, cues] of Object.entries(p.plays))
      for (const [cue, lines] of Object.entries(cues as Record<string, string[]>)) {
        assert.ok(lines.length >= 2, `${p.id} ${game} ${cue}: at least two`);
        for (const l of lines) {
          assert.ok(!seen.has(l), `said twice: ${l}`);
          seen.add(l);
          assert.ok(l.split(/\s+/).length <= 40, `too long for a game going on: ${l}`);
        }
      }
    assert.ok(p.claims.day.length >= 3 && p.claims.night.length >= 3);
    for (const c of [...p.claims.day, ...p.claims.night]) for (const s of c.pay) assert.ok(s.length <= 28, s);
  }
  // Four: three with the fourth open, the block, and the win walked past.
  let b = F.fourStart();
  for (const [c, s] of [[1, 1], [1, 2], [2, 1], [2, 2]] as const) b = F.fourDrop(b, c, s)!;
  assert.equal(Q.fourCue(b, 3, 1), "three");
  b = F.fourDrop(b, 3, 1)!;
  assert.deepEqual(Q.fourWins(b, 1).sort(), [0, 4]);
  assert.equal(Q.fourCue(b, 4, 2), "blockHers");
  assert.equal(Q.fourCue(b, 6, 1), "slip");
  assert.equal(Q.fourCue(b, 4, 1), "end", "a win says itself");
  // Every cue a game can send has its words.
  const words = PLAYS.yunxi.plays as unknown as Record<string, Record<string, string[]>>;
  for (let i = 0; i < 12; i++) {
    let st = S.shogiStart(i % 2 ? "court" : "little");
    for (let n = 0; n < 40 && !S.shogiWinner(st); n++) {
      const m = S.shogiPick(st, 0.5, Math.random);
      if (!m) break;
      const cue = Q.shogiCue(st, m);
      if (cue && cue !== "end") assert.ok(words.shogi[cue], cue);
      st = S.shogiApply(st, m);
    }
  }
  for (const side of [1, 2] as const) for (const pts of [0, 2, 3]) assert.ok(words.pitch[Q.pitchCue(pts, side)]);
  // Her prize and her question take turns.
  const at = (lost: number) => ({ ...fresh(), tables: { yunxi: { won: 0, lost, drawn: 0 } } }) as unknown as ReturnType<typeof fresh>;
  assert.equal(T.nextClaim(at(1), "yunxi", false), PLAYS.yunxi.claims.day[0]);
  assert.equal(T.nextClaim(at(2), "yunxi", true), undefined);
  assert.equal(T.nextClaim(at(3), "yunxi", true), PLAYS.yunxi.claims.night[1]);
  assert.equal(T.nextClaim({ ...fresh(), tables: { luchen: { won: 0, lost: 1, drawn: 0 } } } as unknown as ReturnType<typeof fresh>, "luchen", true), undefined, "no late table, no late prize");
});

test("in jade tiles her face pairs with yours", async () => {
  const L = await import("../src/game/tableGames/tiles");
  assert.ok(L.tilesMatch(8, 9) && L.tilesMatch(9, 8) && L.tilesMatch(3, 3));
  assert.ok(!L.tilesMatch(8, 8) && !L.tilesMatch(9, 9) && !L.tilesMatch(7, 8));
  for (let i = 0; i < 12; i++) {
    let all = L.tilesStart(Math.random, i % L.TILE_SHAPES.length);
    const count = (k: number) => all.filter((t) => t.kind === k).length;
    assert.equal(count(8), count(9));
    const p = L.tilesPick(all, 1, Math.random)!;
    all = L.tilesShuffle(all.filter((t) => !p.includes(t)), Math.random);
    assert.equal(count(8), count(9), "still two by two after a stir");
    for (let k = 0; k < 8; k++) assert.equal(count(k) % 2, 0);
  }
});

test("the table pays five rounds a day, remembers what you said and grants a wish once", async () => {
  const T = await import("../src/game/gameTable");
  const { tableWords } = await import("../src/data/tables");
  const now = new Date(2026, 11, 30, 21).getTime();
  const f = fresh();
  const words = tableWords("yunxi")!;
  assert.ok(!T.tableOpen(f, "yunxi"), "her realm first");
  let g: typeof f = { ...f, stones: 1e12, companions: f.companions.map((c) => (c.id === "yunxi" ? { ...c, recruited: true, affection: 40, trust: 40 } : c)) };
  const her = () => g.companions.find((c) => c.id === "yunxi")!;
  assert.equal(T.tableGreeting(g, words, false, now).line, words.greet.first);
  assert.ok(T.checkInDue(g, "yunxi", now));
  g = T.answerCheckIn(g, "yunxi", "tired", now);
  assert.ok(!T.checkInDue(g, "yunxi", now + 3_600_000));
  assert.deepEqual(T.tableGreeting(g, words, false, now), { line: words.checkIn.moods.tired!.later, remembers: true });
  g = T.satDown(g, "yunxi");
  assert.ok(!T.tableGreeting(g, words, false, now).remembers, "said once");
  const before = her().affection;
  for (let i = 0; i < 8; i++) g = T.finishRound(g, "yunxi", "four", "won", now);
  assert.equal(her().affection, before + T.TABLE_TUNING.paidADay * 1);
  assert.equal(T.tableProgress(g, "yunxi").won, 8);
  assert.ok(T.roundPays(g, "yunxi", "won", now + 86_400_000), "paid again tomorrow");
  // Eased by losses, warmed by wins; at their best a fight, at their worst a game you can win.
  const run = (n: number, won = 9) => ({ ...g, tables: { ...g.tables, yunxi: { ...T.tableProgress(g, "yunxi"), won, lost: 0, drawn: 0, run: { four: n, crane: n, tiles: n } } } });
  for (let k = 0; k < 9; k++) {
    const at = (n: number, game: "crane" | "tiles" | "four") => T.tableSkill(run(n, k), words, game);
    assert.ok(at(0, "crane") > at(0, "four") && at(0, "four") > at(0, "tiles"), "best, plain, worst");
    assert.ok(at(-1, "four") < at(0, "four") + 1e-9 && at(-3, "four") <= 0.05, "three losses and they are easy on you");
    assert.ok(at(3, "crane") <= 0.9);
  }
  assert.ok(new Set(Array.from({ length: 9 }, (_, k) => T.tableSkill(run(0, k), words, "four"))).size > 5, "no two rounds alike");
  // Her first wish slips out, and is granted once, for stones.
  const w = T.nextWish(g, words)!;
  assert.equal(T.grantWish(g, "yunxi", w.id), null, "not before you know it");
  g = T.hearWish(g, "yunxi", w.id);
  assert.equal(T.nextWish(g, words), undefined, "one at a time");
  const stones = g.stones;
  const cost = T.wishCost(g, words, w.id);
  g = T.grantWish(g, "yunxi", w.id)!;
  assert.equal(g.stones, stones - cost);
  assert.equal(T.grantWish(g, "yunxi", w.id), null);
  assert.equal(T.nextWish(g, words)?.id, words.wishes![1].id);
  // Kept by a save, and a man never has a late table.
  assert.equal(T.tableProgress(normalizeState(JSON.parse(JSON.stringify(g))), "yunxi").won, 8);
  assert.ok(g.companions.filter((c) => c.gender === "male").every((c) => !T.lateTable(c) && T.peekCards(g, c).length === 0));
});

test("the game table dresses them from the finest pictures, all cut out, a new one each sitting", async () => {
  const { dayPool, latePool, tableDress, lateDress, tableSeat, satDown } = await import("../src/game/gameTable");
  const CUT = (await import("../src/data/cutouts.json")).default as Record<string, number[]>;
  const REALM_MAIDENS = ["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"];
  let state = normalizeState(fresh());
  const keyOf = (c: string, d: { url: string; slot?: string }) => (d.slot ? `${c}_${d.slot}` : d.url.split("/").pop()!.replace(/\.\w+$/, "").replace(/-[\w-]{8}$/, ""));
  for (const c0 of state.companions) {
    const c = { ...c0, affection: 100, trust: 100 };
    for (let week = 0; week < 4; week++) {
      const now = Date.UTC(2026, 11, 30) + week * 7 * 86_400_000;
      const pool = dayPool(c, now);
      if (REALM_MAIDENS.includes(c.id)) assert.ok(pool.length >= 3, `${c.id} has only ${pool.length} pictures for the table`);
      for (const d of pool) assert.ok(CUT[keyOf(c.id, d)] || !REALM_MAIDENS.includes(c.id), `${keyOf(c.id, d)} has no cut-out`);
    }
    for (const d of REALM_MAIDENS.includes(c.id) ? latePool(c) : []) assert.ok(CUT[keyOf(c.id, d)], `${d.url} has no cut-out`);
  }
  const her = { ...state.companions.find((c) => c.id === "yunxi")!, affection: 100, trust: 100 };
  const now = Date.UTC(2026, 11, 30);
  const seen = new Set<string>();
  let last = "";
  for (let i = 0; i < 6; i++) {
    const d = tableDress(state, her, now, tableSeat(state, her.id));
    assert.notEqual(d.url, last, "the same dress twice running");
    last = d.url;
    seen.add(d.url);
    state = satDown(state, her.id);
  }
  assert.ok(seen.size >= 4);
  assert.notEqual(lateDress(state, her, now, 0).url, lateDress(state, her, now, 1).url);
});

test("the maidens painted for the table: each cut, its edge known, and only maidens", async () => {
  const INFO = (await import("../src/data/tableFigures.json")).default as Record<string, number[]>;
  const { maidenRealm, seatAtTable, tableDress, lateDress } = await import("../src/game/gameTable");
  const { tableSeatIds } = await import("../src/data/tableSeats");
  const { REALM_HALLS } = await import("../src/data/realmHalls");
  const known = new Set(REALM_HALLS.flatMap((h) => tableSeatIds(h.companionId)));
  const dir = "src/art/gemini/tablefigures";
  const files = readdirSync(dir).map((f) => f.replace(/\.webp$/, ""));
  assert.deepEqual([...files].sort(), Object.keys(INFO).sort());
  for (const [key, [ratio, edge, faceX, faceY, tall, from]] of Object.entries(INFO)) {
    assert.ok(known.has(key) && maidenRealm(key.split("_")[0]), key);
    assert.ok(ratio > 0.5 && ratio < 1.2 && edge > 0.6 && edge <= 1 && faceX > 0.2 && faceX < 0.8 && faceY > 0.05 && faceY < 0.5, `${key}: ${INFO[key]}`);
    // How she takes a game's end lies over the picture it was painted from, near enough the same size and place.
    const base = /^(.+)_(pleased|beaten)$/.exec(key)?.[1];
    assert.equal(Boolean(base), tall !== undefined, key);
    if (base) assert.ok(INFO[base] && tall > 0.7 && tall < 1.45 && Math.abs(from) < 0.3, `${key}: ${INFO[key]}`);
  }
  // Nobody loses a seat: without such a picture (none are loaded here) they sit as before.
  const state = normalizeState(fresh());
  const her = { ...state.companions.find((c) => c.id === "yunxi")!, affection: 100, trust: 100 };
  const now = Date.UTC(2026, 11, 30);
  assert.equal(seatAtTable(state, her, now, 4, false).url, tableDress(state, her, now, 4).url);
  assert.equal(seatAtTable(state, her, now, 4, true, true).url, lateDress(state, her, now, 4, true).url);
});

test("the maidens’ gossip is whole: every line keyed to what is real, and a view of everyone", async () => {
  const { GOSSIP } = await import("../src/data/tables/gossip");
  const { CHOICE_CONSEQUENCES } = await import("../src/data/consequences/choices");
  const { CONCORD_SCENES } = await import("../src/data/concord");
  const { PAIR_ARCS, JOINT_SCENES } = await import("../src/data/companions");
  const all = normalizeState(fresh()).companions;
  const ids = all.map((c) => c.id);
  const beats = new Set(MAIN_STORY_CHAPTERS.flatMap((c) => c.beats.map((b) => b.id)));
  const seen = new Set<string>();
  const vars = (x: unknown, ok: string[], at: string) => {
    for (const v of JSON.stringify(x).match(/\{\w+\}/g) ?? []) assert.ok(["{name}", "{surname}", "{fullName}", ...ok].includes(v), `${at}: ${v}`);
  };
  assert.equal(GOSSIP.length, 10);
  for (const g of GOSSIP) {
    assert.ok(g.talks.length >= 30, `${g.id}: a big library`);
    for (const t of g.talks) {
      assert.ok(t.id.startsWith(`${g.id}_g_`) && !seen.has(t.id), t.id);
      seen.add(t.id);
      assert.ok(t.replies.length >= 2 && t.replies.length <= 3, t.id);
      assert.ok(t.about.length && t.about.every((x) => ids.includes(x) && x !== g.id), `${t.id}: about`);
      // Whoever is named must be yours before she speaks of them.
      const text = JSON.stringify([t.line, t.replies]);
      for (const c of all) {
        const short = c.name.replace(/^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch) /, "");
        if (c.id !== g.id && text.includes(short)) assert.ok(t.about.includes(c.id), `${t.id} names ${short}`);
      }
      vars(t, [], t.id);
      const w = t.when ?? {};
      if (w.beat) assert.ok(beats.has(w.beat), `${t.id}: ${w.beat}`);
      for (const f of w.flag ?? []) assert.ok(CHOICE_CONSEQUENCES.some((c) => c.flag === f), `${t.id}: ${f}`);
      if (w.concord) assert.ok(CONCORD_SCENES.some((s) => s.id === w.concord), `${t.id}: ${w.concord}`);
      if (w.arc) assert.ok(PAIR_ARCS.some((s) => s.id === w.arc), `${t.id}: ${w.arc}`);
      if (w.joint) assert.ok(JOINT_SCENES.some((s) => s.id === w.joint), `${t.id}: ${w.joint}`);
    }
    for (const [k, xs] of Object.entries(g.news)) {
      assert.ok(xs.length >= 2, `${g.id} news.${k}`);
      vars(xs, k === "conquest" || k === "realm" ? ["{realm}"] : k === "shadow" || k === "ruling" ? [] : ["{who}"], `${g.id} news.${k}`);
    }
    for (const xs of [g.tables.lost, g.tables.won]) {
      assert.ok(xs.length >= 3);
      vars(xs, ["{who}", "{game}"], `${g.id} tables`);
    }
    for (const id of ids) if (id !== g.id) assert.ok(g.views[id], `${g.id} has no view of ${id}`);
  }
});

test("everyone else’s table is whole: gossip, remarks, prizes, a second game and a pastime of their own", async () => {
  // A flag of the story's choices, or one a life talk of theirs sets.
  const lifeFlags = new Set(readdirSync("src/data/companions").filter((f) => /^(life|talks)\w*\.ts$/.test(f)).flatMap((f) => [...readFileSync(`src/data/companions/${f}`, "utf8").matchAll(/setFlag: "(\w+)"/g)].map((m) => m[1])));
  const { FRIENDS } = await import("../src/data/tables/friends");
  const { GOSSIP, gossipOf } = await import("../src/data/tables/gossip");
  const { PLAYS, playLines, claimsOf } = await import("../src/data/tables/plays");
  const { tableWords } = await import("../src/data/tables");
  const { PASTIME, pastimeParams, pastimeEnd } = await import("../src/game/pastimes");
  const { CHOICE_CONSEQUENCES } = await import("../src/data/consequences/choices");
  const { PAIR_ARCS, JOINT_SCENES } = await import("../src/data/companions");
  const T = await import("../src/game/gameTable");
  const all = normalizeState(fresh()).companions;
  const ids = all.map((c) => c.id);
  const beats = new Set(MAIN_STORY_CHAPTERS.flatMap((c) => c.beats.map((b) => b.id)));
  assert.deepEqual([...FRIENDS.map((f) => f.id), ...GOSSIP.map((g) => g.id)].sort(), [...ids].sort(), "everyone has one");
  const cues = PLAYS.yunxi.plays as unknown as Record<string, Record<string, string[]>>;
  const talks = new Set<string>();
  const said = new Set<string>();
  const vars = (x: unknown, ok: string[], at: string) => {
    for (const v of JSON.stringify(x).match(/\{\w+\}/g) ?? []) assert.ok(["{name}", "{surname}", "{fullName}", ...ok].includes(v), `${at}: ${v}`);
  };
  for (const f of FRIENDS) {
    const c = all.find((x) => x.id === f.id)!;
    assert.ok(tableWords(f.id)!.pick[f.game], `${f.id}: ${f.game}`);
    assert.ok(f.plays[f.game] && f.plays.pitch, `${f.id} remarks on both games`);
    for (const [game, xs] of Object.entries(f.plays))
      for (const [cue, lines] of Object.entries(xs as Record<string, string[]>)) {
        assert.ok(cues[game][cue], `${f.id} ${game}: no such move ${cue}`);
        assert.ok(lines.length >= 2 && playLines(f.id, game, cue) === lines, `${f.id} ${game} ${cue}`);
        for (const l of lines) {
          assert.ok(!said.has(l), `said twice: ${l}`);
          said.add(l);
          assert.ok(l.split(/\s+/).length <= 40, `too long for a game going on: ${l}`);
        }
      }
    assert.ok(claimsOf(f.id, false)!.length >= 2, f.id);
    assert.equal(Boolean(f.claims.night?.length), c.gender === "female", `${f.id}: a late prize`);
    for (const x of [...f.claims.day, ...(f.claims.night ?? [])]) for (const s of x.pay) assert.ok(s.length <= 30, `${f.id}: ${s}`);
    const g = gossipOf(f.id)!;
    assert.ok(g.talks.length >= 5, `${f.id}: ${g.talks.length} talks`);
    for (const t of [...g.talks, ...f.pastime.talks]) {
      assert.ok(t.id.startsWith(`${f.id}_`) && !talks.has(t.id), t.id);
      talks.add(t.id);
      assert.ok(t.replies.length >= 2 && t.replies.length <= 3, t.id);
      vars(t, [], t.id);
    }
    for (const t of g.talks) {
      assert.ok(t.about.length && t.about.every((x) => ids.includes(x) && x !== f.id), `${t.id}: about`);
      const text = JSON.stringify([t.line, t.replies]);
      for (const o of all) {
        const short = o.name.replace(/^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch) /, "");
        if (o.id !== f.id && text.includes(short)) assert.ok(t.about.includes(o.id), `${t.id} names ${short}`);
      }
      const w = t.when ?? {};
      if (w.beat) assert.ok(beats.has(w.beat), `${t.id}: ${w.beat}`);
      for (const x of w.flag ?? []) assert.ok(CHOICE_CONSEQUENCES.some((k) => k.flag === x) || lifeFlags.has(x), `${t.id}: ${x}`);
      if (w.arc) assert.ok(PAIR_ARCS.some((s) => s.id === w.arc), `${t.id}: ${w.arc}`);
      if (w.joint) assert.ok(JOINT_SCENES.some((s) => s.id === w.joint), `${t.id}: ${w.joint}`);
    }
    for (const [k, xs] of Object.entries(g.news)) vars(xs, k === "conquest" || k === "realm" ? ["{realm}"] : k === "shadow" || k === "ruling" ? [] : ["{who}"], `${f.id} news.${k}`);
    vars(g.tables, ["{who}", "{game}"], `${f.id} tables`);
    for (const id of Object.keys(g.views)) assert.ok(ids.includes(id) && id !== f.id, `${f.id} views ${id}`);
    const p = f.pastime;
    assert.ok(PASTIME[p.kind], `${f.id}: ${p.kind}`);
    assert.ok(p.title.length <= 28 && p.place.length <= 44, `${f.id}: ${p.title}, ${p.place}`);
    assert.ok(p.start.length >= 2 && p.mid.length >= 3 && p.splendid.length >= 2 && p.fair.length >= 2 && p.poor.length >= 1 && p.talks.length >= 2, `${f.id}: pastime`);
  }
  const pot = pastimeParams("brew");
  assert.equal(new Set(pot.sequence!.map((x) => x.id)).size, 4, "four different things in the pot");
  assert.deepEqual([pastimeEnd(true, 0.9), pastimeEnd(true, 0.5), pastimeEnd(false, 0.9)], ["splendid", "fair", "poor"]);
  // Done side by side: paid with the day's rounds, five in all, and the best kept.
  const now = new Date(2026, 11, 31, 20).getTime();
  const base = fresh();
  let g: GameState = { ...base, companions: base.companions.map((c) => (c.id === "linyue" ? { ...c, recruited: true, affection: 30, trust: 30 } : c)) };
  for (let i = 0; i < 7; i++) g = T.finishPastime(g, "linyue", i ? "fair" : "splendid", i ? 0.5 : 0.9, now);
  const her = g.companions.find((c) => c.id === "linyue")!;
  assert.deepEqual([her.affection, her.trust], [30 + 2 + 4, 30 + 1 + 4]);
  assert.deepEqual(T.tableProgress(g, "linyue").pastime, { n: 7, best: 0.9 });
  assert.equal(T.pastimeLine(g, "linyue", "fair", now), "");
  assert.equal(T.pastimeTalk(g, tableWords("linyue")!, false, now)?.id.startsWith("linyue_"), true);
});

test("the duet’s tunes hold together", async () => {
  const D = await import("../src/game/tableGames/duet");
  for (let n = 0; n < 12; n++) {
    const t = D.duetTune(n);
    assert.equal(t.length, 8);
    assert.ok(t.every((x) => x >= 0 && x < D.STRINGS.length));
  }
  for (let s = 0; s < 5; s++) assert.ok(D.harmony(s) !== s && D.harmony(s) >= 0 && D.harmony(s) < 5);
  assert.ok(D.duetQuality(0) === 1 && D.duetQuality(9) > 0);
});

test("the tales of the reign are whole, begin with those you have, go on after a rest and are remembered", async () => {
  const { REIGN_TALES } = await import("../src/data/reignTales");
  const R = await import("../src/game/reignTales");
  const T = await import("../src/game/gameTable");
  const { syncReign, annalEntries } = await import("../src/game/reign");
  const { tableWords } = await import("../src/data/tables");
  const all = normalizeState(fresh()).companions;
  const ids = all.map((c) => c.id);
  assert.ok(REIGN_TALES.length >= 40);
  assert.equal(new Set(REIGN_TALES.map((t) => t.id)).size, REIGN_TALES.length);
  const talkIds = new Set<string>();
  const starring = new Map<string, number>();
  for (const t of REIGN_TALES) {
    assert.ok(/^rt_\w+$/.test(t.id) && t.cast.length >= 2 && t.cast.length <= 3 && t.cast.every((x) => ids.includes(x)) && new Set(t.cast).size === t.cast.length, t.id);
    t.cast.forEach((x) => starring.set(x, (starring.get(x) ?? 0) + 1));
    for (const p of [t.place, ...t.parts.flatMap((x) => (x.place ? [x.place] : []))]) assert.ok(existsSync(`src/art/gemini/${p.art}.webp`) || existsSync(`src/art/gemini/${p.art}.png`), `${t.id}: ${p.art}`);
    assert.ok(t.hook.split(/\s+/).length <= 14, `${t.id}: ${t.hook}`);
    t.parts.forEach((p, i) => {
      assert.ok(p.pages.length >= 2, `${t.id} part ${i + 1}`);
      assert.equal(p.answers.length, 3);
      for (const x of p.pages) if (typeof x !== "string") assert.ok(x.by < i && x.say.length === 3, `${t.id} part ${i + 1}: by an answer already given`);
      for (const a of p.answers) assert.ok(a.label.split(/\s+/).length <= 12 && (!a.warms || t.cast.includes(a.warms)), `${t.id}: ${a.label}`);
    });
    assert.ok(t.ends.length === 3 && t.later.length >= t.cast.length, t.id);
    for (const l of t.later) {
      assert.ok(t.cast.includes(l.who) && l.talk.id.startsWith(`${l.who}_rt_`) && !talkIds.has(l.talk.id), `${t.id}: ${l.talk.id}`);
      talkIds.add(l.talk.id);
    }
    for (const v of JSON.stringify(t).match(/\{\w+\}/g) ?? []) assert.ok(["{name}", "{surname}", "{fullName}"].includes(v), `${t.id}: ${v}`);
  }
  for (const id of ids) assert.ok((starring.get(id) ?? 0) >= 1, `${id} is in no tale`);
  // Nothing without its cast; with everyone, one at a time, its parts a rest apart.
  let now = Date.UTC(2026, 11, 31);
  const base = normalizeState(fresh());
  assert.equal(R.taleNow({ ...base, companions: base.companions.map((c) => ({ ...c, recruited: false })) }), null);
  let g: GameState = { ...base, storyChapterIndex: 11, realmStatus: Object.fromEntries(REALM_TARGETS.map((r) => [r.id, "dominated" as const])), companions: base.companions.map((c) => ({ ...c, recruited: true, affection: 20, trust: 20 })) };
  g = syncReign(g, now);
  const first = R.taleReady(g, now)!;
  assert.equal(first.part, 0);
  assert.equal(R.answerTale(g, "rt_nothing", 0, now), g);
  g = R.answerTale(g, first.tale.id, 2, now);
  assert.equal(R.taleReady(g, now + 60_000), null, "it rests");
  assert.equal(R.answerTale(g, first.tale.id, 0, now + 60_000), g);
  for (const i of [1, 0]) {
    now += R.REIGN_TALE_TUNING.partRestMs;
    g = R.answerTale(g, first.tale.id, i, now);
  }
  assert.deepEqual(g.reignTales!.done.map((d) => d.answers), [[2, 1, 0]]);
  assert.ok(g.stones > base.stones);
  assert.ok(first.tale.cast.every((id) => g.companions.find((c) => c.id === id)!.trust === 20 + 3 * 2));
  assert.equal(R.taleEnding(g, first.tale.id), first.tale.ends[0]);
  g = syncReign(g, now);
  assert.ok(annalEntries(g).some((e) => e.key === `tale:${first.tale.id}` && e.text.length > 20), "in the Chronicle");
  const who = first.tale.later[0].who;
  assert.equal(R.taleTalks(g, who)[0].id, first.tale.later[0].talk.id);
  const told = new Set<string>();
  for (let i = 0; i < 4; i++) {
    const t = T.nextTableTalk(g, tableWords(who)!, false, [], now)!;
    told.add(t.id);
    g = T.heardTalk(g, who, t.id, now);
  }
  assert.ok(told.has(first.tale.later[0].talk.id), "they speak of it");
  // The whole shelf can be told, those kept for the time after the ending only then.
  const open = REIGN_TALES.filter((t) => R.taleTellable(g, t)).length;
  assert.equal(open, REIGN_TALES.filter((t) => !t.after && !t.flag).length);
  let k = 0;
  g = { ...g, storyFlags: [...g.storyFlags, "ending_pen_broken", ...REIGN_TALES.flatMap((t) => t.flag ?? [])] };
  for (; k < 200; k++) {
    now += R.REIGN_TALE_TUNING.taleRestMs;
    const x = R.taleReady(g, now);
    if (!x) break;
    g = R.answerTale(g, x.tale.id, k % 3, now);
  }
  assert.equal(g.reignTales!.done.length + (R.taleNow(g) ? 1 : 0) >= REIGN_TALES.length - 12, true);
  assert.equal(normalizeState(JSON.parse(JSON.stringify(g))).reignTales!.done.length, g.reignTales!.done.length);
});

test("going to someone: everything they say is new, one thing leads to another, and the small thing they asked for is made", async () => {
  const { VISITS, visitOf } = await import("../src/data/visits");
  const { TABLES } = await import("../src/data/tables");
  const { DOMAIN_COURTS } = await import("../src/data/domains");
  const { checkVisits } = await import("./visit-check");
  const V = await import("../src/game/visits");
  const { tableProgress } = await import("../src/game/gameTable");
  const { removeItems, ownedCount, performGatherActions } = await import("../src/game/skillsEngine");
  const { GATHERING_NODES } = await import("../src/data/skills/nodes");
  const maidens = new Set<string>(Object.values(DOMAIN_COURTS).map((d) => d.companionId));
  assert.deepEqual(VISITS.flatMap((v) => checkVisits(v, maidens.has(v.id))), []);
  const ids = VISITS.flatMap((v) => [...v.scenes, ...v.topics, ...v.favours].map((x) => x.id));
  assert.equal(new Set(ids).size, ids.length);
  const id = "linyue";
  const w = visitOf(id)!;
  let now = new Date(2026, 11, 31, 12).getTime();
  const base = normalizeState(fresh());
  let g: GameState = { ...base, storyChapterIndex: 6, companions: base.companions.map((c) => ({ ...c, recruited: true, affection: 50, trust: 40 })) };
  for (const n of V.nextFavour(g, id, now)?.needs ?? []) assert.ok((GATHERING_NODES.find((x) => x.primaryDrop.key === n.key)?.reqLevel ?? 1) <= 1 + V.VISIT_TUNING.reachLevels, "nothing far past your craft");
  g = { ...g, skillXp: Object.fromEntries(["foraging", "logging", "mining", "fishing", "hunting"].map((k) => [k, 5_000_000])) as GameState["skillXp"] };
  // You walk in on something, and it happens once.
  const first = V.visitScene(g, id, now)!;
  assert.ok(first && first.hour !== "night");
  g = V.answerVisit(V.came(g, id, now), id, first.id, 0, now);
  assert.equal(V.visitScene(g, id, now), undefined, "not one after another");
  assert.equal(V.answerVisit(g, id, first.id, 1, now), g, "once");
  assert.equal(V.visitHello(g, id, now + 9e7), first.answers[0].later, "their first words next time");
  g = V.came(g, id, now);
  assert.notEqual(V.visitHello(g, id, now + 9e7), first.answers[0].later, "said once");
  // What was just said opens the next question; some only for the one who gave that answer.
  const chained = w.topics.find((t) => t.after && t.by !== undefined)!;
  const other = chained.by === 0 ? 1 : 0;
  const open = (s: GameState) => V.visitTopics(s, id).map((t) => t.id);
  assert.ok(!open(g).includes(chained.id));
  assert.equal(open(V.answerVisit(g, id, chained.after!, chained.by!, now))[0], chained.id, "it comes first");
  assert.ok(!open(V.answerVisit(g, id, chained.after!, other, now)).includes(chained.id));
  // Five at a sitting, and then again after a rest; nothing is ever offered twice.
  const heard = new Set<string>();
  let sitting = 0;
  for (let i = 0; i < 60; i++) {
    const t = V.visitTopics(g, id)[0];
    if (!t) break;
    if (V.visitSpent(g, id, now)) {
      assert.equal(sitting, V.VISIT_TUNING.topics);
      sitting = 0;
      now += V.VISIT_TUNING.topicsRestMs;
    }
    assert.ok(!heard.has(t.id));
    heard.add(t.id);
    g = V.answerVisit(g, id, t.id, i % t.replies.length, now);
    sitting++;
  }
  assert.ok(heard.size >= w.topics.length - w.topics.filter((t) => t.by !== undefined || t.when || t.night).length);
  // What is on their own mind comes from the table's store and is not told again there.
  const tell = V.visitTelling(g, id, now)!;
  g = V.answerTelling(g, id, tell.id, 0, now);
  assert.notEqual(V.visitTelling(g, id, now)?.id, tell.id);
  // The small things: one at a time, the goods go into it, and the dress is worn.
  for (const _ of w.favours) {
    const f = V.nextFavour(g, id, now)!;
    g = V.takeFavour(g, id, f.id, 1);
    assert.equal(V.nextFavour(g, id, now), undefined, "one at a time");
    assert.equal(V.doneFavour(g, id, 0, now), g, "nothing to make it of yet");
    for (const n of V.favourNow(g, id)!.needs) g = removeItems(g, n.need.kind, n.need.key, -n.qty);
    // The main material is picked out by you after they asked: a full store does not answer it.
    const choice = V.favourNow(g, id)!.needs.find((n) => n.choice);
    if (choice) {
      assert.ok(!V.favourNow(g, id)!.ready);
      assert.equal(V.doneFavour(g, id, 0, now), g, "not picked yet");
      const spot = GATHERING_NODES.find((n) => n.primaryDrop.key === choice.need.key)!;
      const foreman = performGatherActions(g, spot, 4000, { player: false }, now).state;
      assert.equal(V.favourNow(foreman, id)!.ready, false, "a foreman's sacks are not your choice");
      g = performGatherActions(g, spot, 4000, { player: true }, now).state;
    }
    assert.equal(V.visitNew(g, id, now), "favour");
    assert.equal(V.favourList(g)[0].id, id);
    const fond = g.companions.find((c) => c.id === id)!.affection;
    const had = ownedCount(g, f.needs[0].kind, f.needs[0].key);
    g = V.doneFavour(g, id, 2, now);
    assert.equal(ownedCount(g, f.needs[0].kind, f.needs[0].key), had - f.needs[0].qty!);
    assert.ok(g.companions.find((c) => c.id === id)!.affection > fond);
    if (f.look) assert.equal(tableProgress(g, id).wear, f.look);
    assert.equal(V.nextFavour(g, id, now), undefined, "not the same day");
    now += V.VISIT_TUNING.favourRestMs;
  }
  assert.equal(V.nextFavour(g, id, now), undefined);
  assert.equal(V.favoursDone(normalizeState(JSON.parse(JSON.stringify(g))), id).length, w.favours.length);
  assert.deepEqual(TABLES.map((t) => t.id).filter((id) => !visitOf(id)), [], "everyone can be gone to");
});

test("the stories between your people are whole, go from one to the next, and leave something standing", async () => {
  const { TIES, tieOf } = await import("../src/data/ties");
  const { STANDING } = await import("../src/data/standing");
  const { UNDERTAKINGS } = await import("../src/data/undertakings");
  const { VISITS } = await import("../src/data/visits");
  const { checkTie, checkStanding } = await import("./tie-check");
  const Ti = await import("../src/game/ties");
  const S = await import("../src/game/standing");
  const { standingWork } = await import("../src/game/standingWork");
  const { waitsOnYou, waitedOn } = await import("../src/game/waitingOn");
  const { hallWorkMult } = await import("../src/data/sectBuildings");
  const { syncReign, annalEntries } = await import("../src/game/reign");
  const base = normalizeState(fresh());
  const ids = new Set(base.companions.map((c) => c.id));
  assert.ok(TIES.length >= 28);
  assert.equal(new Set(TIES.map((t) => t.id)).size, TIES.length);
  assert.deepEqual(TIES.flatMap((t) => checkTie(t, ids)), []);
  const talkIds = TIES.flatMap((t) => t.later.map((l) => l.talk.id));
  assert.equal(new Set(talkIds).size, talkIds.length);
  for (const t of TIES) {
    if (t.from?.made) assert.ok(UNDERTAKINGS.some((u) => u.id === t.from!.made), t.id);
    if (t.from?.favour) assert.ok(VISITS.some((v) => v.favours.some((f) => f.id === t.from!.favour)), `${t.id}: ${t.from.favour}`);
  }
  // Everything finished has its place, its look and somebody at it.
  assert.deepEqual(UNDERTAKINGS.filter((u) => !STANDING[u.id]).map((u) => u.id), []);
  assert.deepEqual(UNDERTAKINGS.flatMap((u) => checkStanding(u.id, STANDING[u.id], u, ids)), []);
  let now = Date.UTC(2026, 11, 31, 9);
  assert.deepEqual(Ti.tieList(base, now), [], "nobody has come yet");
  let g: GameState = { ...base, storyChapterIndex: 5, realmStatus: Object.fromEntries(REALM_TARGETS.map((r) => [r.id, "dominated" as const])), companions: base.companions.map((c) => ({ ...c, recruited: true, affection: 20, trust: 20 })) };
  const offered = Ti.tieList(g, now);
  assert.ok(offered.length === 1 && offered[0].at === 0 && !offered[0].tie.from);
  const t = offered[0].tie;
  g = Ti.answerTie(g, t.id, 1, now);
  assert.equal(Ti.tieList(g, now).length, 1, "the next one does not come up at once");
  assert.equal(Ti.tieList(g, now + Ti.TIE_TUNING.gapMs).length, 2);
  // The first waits on the second, and that is what the roster says.
  const next = Ti.tieNow(g, t.id, now)!;
  assert.equal(next.waits, t.steps[0].who);
  g = syncReign(g, now); // the Chronicle is open before it ends
  now += (t.steps[1].rest ?? 0) * 3_600_000;
  assert.ok(waitedOn(g, t.steps[1].who, now));
  assert.ok(waitsOnYou(g, now).some((w) => w.tie === t.id && w.from === t.steps[0].who && w.who === t.steps[1].who));
  for (let i = 1; i < t.steps.length; i++) {
    now += (t.steps[i].rest ?? 0) * 3_600_000;
    g = Ti.answerTie(g, t.id, 2, now);
  }
  assert.ok(tieOf(t.id) && Ti.tieRun(g, t.id) && !Ti.tieNow(g, t.id, now));
  assert.equal(Ti.tieEnding(g, t.id), t.ends[2]);
  assert.ok(g.stones > base.stones);
  const at = Array.isArray(t.mark.at) ? t.mark.at[2] : t.mark.at;
  const thing = S.standingAt(g, at)[0];
  assert.ok(thing.name === t.mark.name && S.seenNow(thing, now) && thing.look.length > 30);
  assert.equal(standingWork(g, at), 0.02);
  assert.ok(Math.abs(hallWorkMult(g, at) - hallWorkMult({ ...g, ties: undefined }, at) - 0.02) < 1e-9);
  assert.ok(Ti.tieTalks(g, t.cast[0]).length > 0);
  g = syncReign(g, now);
  assert.ok(annalEntries(g).some((e) => e.key === `tie:${t.id}` && e.text.length > 20));
  assert.deepEqual(normalizeState(JSON.parse(JSON.stringify(g))).ties, g.ties);
  // Every last one can be brought home, whatever is answered.
  g = { ...g, undertakings: Object.fromEntries(UNDERTAKINGS.map((u) => [u.id, { at: u.chapters.length, phase: "open", answers: {}, readyAt: 0, doneAt: now } as never])), visits: Object.fromEntries([...ids].map((id) => [id, { n: 1, done: Object.fromEntries(TIES.flatMap((x) => (x.from?.favour?.startsWith(`${id}_`) ? [[x.from.favour, { made: 0, said: 0, at: now }]] : []))) } as never])) };
  for (let k = 0; k < 400 && Ti.tiesLeft(g); k++) {
    now += 6 * 3_600_000;
    for (const x of Ti.tieReady(g, now)) g = Ti.answerTie(g, x.tie.id, k % 3, now);
  }
  assert.equal(Ti.tiesLeft(g), 0);
  for (const place of ["grand_gate", "abode", "alchemy_hall"]) for (const x of S.standingAt(g, place)) assert.ok(x.look && !/undefined|\{nick\}/.test(x.look + x.seen.join()), x.key);
});

test("nobody has to be gone to every day: talks and the table's rounds save up", async () => {
  const { talkClockAfter, TALK_BANK } = await import("../src/game/socialClock");
  const { roundPays, finishRound } = await import("../src/game/gameTable");
  const t0 = Date.UTC(2026, 11, 20, 12);
  let s = normalizeState(fresh());
  const talk = (now: number) => (s = { ...s, companionStoryProgress: { linyue: { lastCompletedEpisodeDay: 1, completedEpisodes: [], lastCompletedAt: now, restFrom: talkClockAfter(s, "linyue", now) } } });
  talk(t0);
  assert.ok(talkedRecently(s, "linyue", t0 + 3600_000));
  const back = t0 + 5 * 86_400_000;
  let had = 0;
  while (!talkedRecently(s, "linyue", back) && had < 9) (talk(back), had++);
  assert.equal(had, TALK_BANK.keep + 1);
  let g: GameState = { ...s, companions: s.companions.map((c) => ({ ...c, recruited: true })) };
  let paid = 0;
  const play = (now: number) => {
    while (roundPays(g, "linyue", "won", now) && paid < 99) (g = finishRound(g, "linyue", "tiles" as never, "won", now), paid++);
    const n = paid;
    paid = 0;
    return n;
  };
  assert.equal(play(t0), 5);
  assert.equal(play(t0 + 86_400_000), 5);
  assert.equal(play(t0 + 9 * 86_400_000), 15);
});

test("undertakings are whole, go from the asking to the finished thing, and what you answered stays", async () => {
  const { UNDERTAKINGS, undertakingOf } = await import("../src/data/undertakings");
  const { WORK_TALK } = await import("../src/data/workTalk");
  const { MAIDEN_PASTIMES, pastimeOf } = await import("../src/data/tables/pastimes");
  const { TABLES, tableWords } = await import("../src/data/tables");
  const { DOMAIN_COURTS } = await import("../src/data/domains");
  const { checkUndertaking, checkWorkTalk, checkPastime } = await import("./story-check");
  const U = await import("../src/game/undertakings");
  const T = await import("../src/game/gameTable");
  const { syncReign, annalEntries } = await import("../src/game/reign");
  const { setWorkmate } = await import("../src/game/workTogether");
  const { removeItems } = await import("../src/game/skillsEngine");
  const maidens = new Set<string>(Object.values(DOMAIN_COURTS).map((d) => d.companionId));
  const ids = new Set(TABLES.map((t) => t.id));
  // Everyone has one, everyone talks while you work, and everyone has something of their own to do at the table.
  assert.deepEqual([...ids].filter((id) => !undertakingOf(id)), []);
  assert.deepEqual([...ids].filter((id) => !WORK_TALK.some((w) => w.id === id)), []);
  assert.deepEqual([...ids].filter((id) => !pastimeOf(id)), []);
  assert.deepEqual(UNDERTAKINGS.flatMap((u) => checkUndertaking(u, maidens.has(u.id), ids)), []);
  assert.deepEqual(WORK_TALK.flatMap((w) => checkWorkTalk(w, maidens.has(w.id))), []);
  assert.deepEqual(Object.entries(MAIDEN_PASTIMES).flatMap(([id, p]) => checkPastime(id, p)), []);
  const talkIds = [...UNDERTAKINGS.flatMap((u) => [...u.chapters.flatMap((c) => c.asides), ...u.later.map((l) => l.talk)]), ...Object.values(MAIDEN_PASTIMES).flatMap((p) => p.talks)].map((t) => t.id);
  assert.equal(new Set(talkIds).size, talkIds.length, "talk ids are unique");
  assert.equal(new Set(UNDERTAKINGS.map((u) => u.title)).size, UNDERTAKINGS.length);
  // A friend's three chapters, from the asking to the end.
  let now = new Date(2026, 11, 31, 12).getTime();
  const base = normalizeState(fresh());
  const id = "linyue";
  let g: GameState = { ...base, storyChapterIndex: 6, companions: base.companions.map((c) => ({ ...c, recruited: true, affection: 50, trust: 40 })) };
  g = syncReign(g, now);
  assert.equal(U.undertakingNow({ ...g, companions: g.companions.map((c) => ({ ...c, affection: 10 })) }, id), null, "not yet close");
  const u = undertakingOf(id)!;
  for (let ch = 0; ch < u.chapters.length; ch++) {
    now += U.UNDERTAKING_TUNING.restMs;
    if (ch > 0) assert.equal(U.answerUndertaking(g, id, 0, now - 60_000), g, "a night between two chapters");
    g = U.answerUndertaking(g, id, ch % 3, now);
    let x = U.undertakingNow(g, id)!;
    assert.equal(x.step.kind, "work");
    assert.equal(U.makeUndertaking(g, id, 1, now), g, "nothing to make it of yet");
    if (x.step.kind !== "work") return;
    for (const n of x.step.needs) {
      assert.ok(n.qty >= 1 && n.qty <= 400, `${n.need.key} ${n.qty}`);
      g = removeItems(g, n.need.kind, n.need.key, -n.qty);
    }
    g = { ...g, undertakings: { ...g.undertakings, [id]: { ...g.undertakings![id], besideMs: x.step.besideOf } } };
    const skill = x.chapter!.beside.skill;
    const xp = g.skillXp?.[skill] ?? 0;
    g = U.makeUndertaking(g, id, 0.1, now);
    assert.ok((g.skillXp?.[skill] ?? 0) > xp, "a poor making still teaches");
    x = U.undertakingNow(g, id)!;
    assert.equal(x.step.kind, "close");
    g = U.answerUndertaking(g, id, 1, now);
  }
  assert.ok(U.undertakingDone(g, id));
  assert.ok(g.companions.find((c) => c.id === id)!.affection > 50);
  assert.equal(U.undertakingEnding(g, id), u.ends[1]);
  assert.ok(U.thingLook(u, g.undertakings![id]).length > 40);
  assert.equal(U.scenesRead(u, g.undertakings![id]).length, u.chapters.length * 2);
  assert.ok(U.undertakingXpBonus(g, u.thing.lifts[0]) > 0);
  g = syncReign(g, now);
  assert.ok(annalEntries(g).some((e) => e.key === `made:${id}` && e.text.length > 20), "in the Chronicle");
  const who = u.later[0].who;
  assert.equal(U.undertakingTalks(g, who)[0].id, u.later[0].talk.id);
  assert.equal(normalizeState(JSON.parse(JSON.stringify(g))).undertakings![id].doneAt, g.undertakings![id].doneAt);
  // At work beside you nobody says a thing twice, and a conversation waits for your answer.
  const W = await import("../src/game/workTalk");
  g = setWorkmate(g, "logging", id);
  const heard = new Set<string>();
  for (let i = 0; i < 400; i++) {
    now += 26 * 60_000;
    const s = W.nextWorkTalk(g, id, "logging", now);
    if (!s) continue;
    assert.ok(!heard.has(s.key), `${s.key} again`);
    assert.ok(s.line.length > 5 && !s.line.includes("{nick}"));
    heard.add(s.key);
    g = W.heardWorkTalk(g, id, s, now);
    if (s.replies.length) g = W.answerWorkTalk(g, id, s, 0, now);
  }
  assert.ok(heard.size > 18, `${heard.size} things to say`);
  // The peek is hers to give, never a pack of cards.
  for (const t of TABLES) {
    const k = tableWords(t.id)?.peek;
    if (!k) continue;
    assert.ok((k.hints?.length ?? 0) >= 6, `${t.id}: hints`);
    assert.equal(new Set(T.peekHints(tableWords(t.id)!, 4)).size, 3);
    for (const l of [...k.offer, ...k.hints!, ...k.after]) assert.doesNotMatch(l, /\bcards?\b|face.down|\bdeck\b/i, `${t.id}: ${l}`);
  }
});

test("the Abode suggests one thing a day, another at a tap, and says how much lies ahead", async () => {
  const D = await import("../src/game/tonight");
  const R = await import("../src/game/roadAhead");
  const T = await import("../src/game/gameTable");
  const now = new Date(2026, 11, 31, 20).getTime();
  const base = normalizeState(fresh());
  let g: GameState = { ...base, storyChapterIndex: 5, companions: base.companions.map((c) => ({ ...c, recruited: ["linyue", "luchen", "waner", "sutang"].includes(c.id), affection: 60, trust: 60 })) };
  const deck = D.tonightDeck(g, now);
  assert.ok(deck.length >= 1);
  assert.deepEqual(D.tonightDeck(g, now + 60_000).map((x) => x.key), deck.map((x) => x.key), "it stands all day");
  const pastime = deck.find((x) => x.kind === "pastime")!;
  assert.ok(pastime.kind === "pastime");
  const next = D.passTonight(g, pastime, now);
  const other = D.tonightDeck(next, now).find((x) => x.kind === "pastime");
  assert.equal(other, undefined, "put by for today");
  assert.ok(D.tonightDeck(next, now + 86_400_000).some((x) => x.kind === "pastime"), "back tomorrow");
  // Someone you have just sat with is not the one who has waited longest.
  if (pastime.kind === "pastime") g = T.finishPastime(g, pastime.companionId, "fair", 0.5, now);
  const after = D.tonightDeck(g, now + 1000).find((x) => x.kind === "pastime");
  assert.ok(after && after.kind === "pastime" && pastime.kind === "pastime" && after.companionId !== pastime.companionId);
  const r = R.roadAhead(g);
  assert.equal(r.chapter, 6);
  assert.ok(r.scenes > 0 && r.scenes < MAIN_STORY_CHAPTERS.reduce((n, c) => n + c.beats.length, 0));
  assert.equal(r.people, g.companions.length - 4);
  assert.equal(R.roadAhead({ ...g, storyFlags: [...g.storyFlags, "ending_pen_broken"] }).scenes, 0);
});

test("gossip knows your court and your deeds, comes in turn, and is not told twice", async () => {
  const T = await import("../src/game/gameTable");
  const G = await import("../src/game/gossip");
  const { gossipOf } = await import("../src/data/tables/gossip");
  const { tableWords } = await import("../src/data/tables");
  const now = new Date(2026, 11, 30, 21).getTime();
  const words = tableWords("yunxi")!;
  const alone = normalizeState(fresh());
  assert.equal(G.gossipTalks({ ...alone, companions: alone.companions.map((c) => ({ ...c, recruited: false })) }, "yunxi", true).length, 0, "nobody to talk about yet");
  let g: GameState = {
    ...alone,
    realmStatus: Object.fromEntries(REALM_TARGETS.map((r) => [r.id, "dominated" as const])),
    companions: alone.companions.map((c) => ({ ...c, recruited: true })),
  };
  const open = G.gossipTalks(g, "yunxi", true);
  assert.ok(open.length > 0);
  const byId = new Map(gossipOf("yunxi")!.talks.map((t) => [t.id, t]));
  assert.ok(open.every((t) => !t.when?.beat && !t.when?.flag && !t.when?.concord), "what has not happened is not told");
  const gated = gossipOf("yunxi")!.talks.find((t) => t.when?.flag && t.about.every((x) => G.inYourCourt(g, x)))!;
  assert.ok(G.gossipReady({ ...g, storyFlags: [...g.storyFlags, gated.when!.flag![0]] }, "yunxi", gated), "your choice opens it");
  // Her own days and gossip take turns, never the same talk twice before all are told.
  const heard: string[] = [];
  for (let i = 0; i < 12; i++) {
    const t = T.nextTableTalk(g, words, false, [], now)!;
    assert.ok(!heard.includes(t.id), t.id);
    heard.push(t.id);
    g = T.heardTalk(g, "yunxi", t.id, now);
  }
  assert.ok(heard.filter((x) => byId.has(x)).length >= 4, "gossip among them");
  // A deed is news once; another table is talked about once; both filled in, neither twice in a sitting.
  g = { ...g, reign: { known: [], events: [{ key: "arrival:linyue", at: now - 3_600_000 }] } };
  const news = T.nextTableTalk(g, words, false, [], now)!;
  assert.equal(news.id, "yunxi_news_arrival:linyue");
  assert.ok(!/\{(who|realm|game)\}/.test(JSON.stringify(news)));
  assert.ok(!T.nextTableTalk(g, words, false, [news.id], now)!.id.includes("_news_"), "one a sitting");
  g = T.answerTalk(g, "yunxi", news.id, 0);
  g = T.heardTalk(g, "yunxi", news.id, now);
  assert.ok(!T.nextTableTalk(g, words, false, [], now)!.id.includes("_news_"), "told once");
  assert.equal(G.newsTalks({ ...g, tables: {} }, "yunxi", now + 8 * 86_400_000).length, 0, "old news");
  g = T.finishRound(g, "chilian", "four", "lost", now);
  const told = T.nextTableTalk(g, words, false, [], now + 60_000)!;
  assert.ok(told.id.startsWith("yunxi_tables_chilian_lost_four"));
  assert.ok(/Chi Lian/.test(JSON.stringify(told)) && !/\{(who|realm|game)\}/.test(JSON.stringify(told)));
  g = T.heardTalk(g, "yunxi", told.id, now + 60_000);
  assert.ok(!T.nextTableTalk(g, words, false, [], now + 120_000)!.id.includes("_tables_"));
  // What she thinks of someone is one of the questions a win opens, and is paid once.
  const ask = T.tableAsks(g, words, false).find((a) => a.id.includes("_view_"))!;
  assert.ok(ask.title.startsWith("About "));
  const trust = (s: GameState) => s.companions.find((c) => c.id === "yunxi")!.trust;
  const after = T.askAtTable(g, "yunxi", ask.id);
  assert.ok(trust(after) > trust(g) && trust(T.askAtTable(after, "yunxi", ask.id)) === trust(after));
  // Everyone else has a view of those they know best, and an old save has none of the new fields.
  assert.ok(G.viewAsks(g, "linyue").length > 0);
  assert.ok(T.nextTableTalk({ ...g, tables: undefined, reign: undefined }, words, false, [], now));
});

test("Qi past a full reserve hardens into stones, for Qi you earn, never for Qi you buy", async () => {
  const { gainQi, qiGainFields, spillPerHour, SPILL_SHARE } = await import("../src/game/qi");
  const f = fresh();
  const max = REALMS[f.realmIndex].maxQi;
  const cap = calculateEconomyRates({ ...f, qi: max }).cultivation.reserveCap;
  const full: GameState = { ...f, qi: max, buildings: { ...f.buildings, spirit_vein: 5 }, cultivation: { ...f.cultivation!, reserve: cap * 3 } };
  const r = calculateEconomyRates(full);
  assert.ok(r.stonesPerSec > 0 && r.qiPerSec > 0);
  const hour = r.qiPerSec * 3600;
  const due = r.stonesPerSec * 3600 * SPILL_SHARE;
  // A reserve above its cap (the cap shrank) never turns into stones itself.
  assert.ok(Math.abs(gainQi(full, hour, true).stones - full.stones - due) <= 1);
  assert.equal(gainQi(full, hour).stones, full.stones, "a pill never turns into stones");
  assert.equal(gainQi(f, 1, true).stones, f.stones, "nothing while there is room");
  assert.equal(spillPerHour(f), 0);
  assert.equal(spillPerHour(full), Math.round(due));
  // A stride keeps the caller's own stones: what hardened comes with the next gain.
  const day = hour * 24;
  const gift = { ...full, stones: full.stones + 50, ...qiGainFields(full, day, true) };
  assert.equal(gift.stones, full.stones + 50);
  assert.ok(gainQi(gift, 1, true).stones >= gift.stones + due * 24 - 2);
  let small = full;
  for (let i = 0; i < 100; i++) small = gainQi(small, day / 100, true);
  assert.ok(Math.abs(small.stones - gainQi(full, day, true).stones) <= 1, "many small gains are worth one large one");
});

test("a standing offering keeps the shrine lit for days, and takes nothing you keep", async () => {
  const { setStandingOffer } = await import("../src/game/standingOrders");
  const { stepLifeSkills, devotionCap } = await import("../src/game/skillsEngine");
  const f = fresh();
  const rich = { ...f, resources: { ...f.resources, beast_hide: 20_000 }, lifeSkills: { ...f.lifeSkills, devotion: 0, activeBlessings: [] as string[] } };
  const on = setStandingOffer(rich, 1000);
  assert.ok(on.lifeSkills.activeBlessings.length > 0, "a blessing is lit");
  assert.ok(on.lifeSkills.devotion > devotionCap(on) * 0.5);
  const later = stepLifeSkills(on, 3 * 86_400_000, 1);
  assert.ok(later.lifeSkills.devotion > 0, "still lit");
  assert.ok((later.resources.beast_hide ?? 0) < 20_000 && (later.resources.beast_hide ?? 0) >= 1000);
  assert.equal(setStandingOffer(later, null).lifeSkills.standingOffer, undefined);
  assert.equal(normalizeState(JSON.parse(JSON.stringify(on))).lifeSkills.standingOffer, 1000);
});

test("the Forge clears its racks by itself, and never a worn, kept, finer or fusable piece", async () => {
  const { stepAutoSmelt, ORDERS_TUNING } = await import("../src/game/standingOrders");
  const { fusePlans } = await import("../src/game/gearSmelt");
  const f = fresh();
  const piece = (i: number, rarity: string, more = {}) =>
    ({ uid: `x${i}`, recipeId: `made_${i}`, name: `Blade ${i}`, slot: "weapon", rarity, level: 1, temperLevel: 0, stats: { power: 10 + i }, ...more }) as unknown as (typeof f.inventoryGear)[number];
  const gear = Array.from({ length: 90 }, (_, i) => piece(i, i < 70 ? "Common" : "Heaven", i === 3 ? { locked: true } : {}));
  const g = { ...f, inventoryGear: gear, protagonistGear: { ...f.protagonistGear, weapon: "x5" } };
  assert.equal(stepAutoSmelt(g), g, "off unless set");
  const out = stepAutoSmelt({ ...g, autoSmelt: "Spirit" as const });
  assert.equal(out.inventoryGear.length, ORDERS_TUNING.racksAfter);
  for (const uid of ["x3", "x5", ...gear.filter((x) => x.rarity === "Heaven").map((x) => x.uid)]) assert.ok(out.inventoryGear.some((x) => x.uid === uid), uid);
  const few = { ...g, autoSmelt: "Spirit" as const, inventoryGear: gear.slice(0, 50) };
  assert.equal(stepAutoSmelt(few), few, "the racks have room");
  assert.ok(Array.isArray(fusePlans(out)));
});

test("What's new: a fresh game is told what opens each thing, and a full court can go to all of it", async () => {
  const { WHATS_NEW } = await import("../src/data/whatsNew");
  const { newsStatus, NEWS_LATEST } = await import("../src/game/whatsNew");
  const items = WHATS_NEW.flatMap((u) => u.items);
  assert.equal(new Set(items.map((x) => x.id)).size, items.length, "ids are unique");
  assert.equal(NEWS_LATEST, [...WHATS_NEW.map((u) => u.id)].sort().at(-1), "newest first");
  const now = Date.now();
  const f = fresh();
  for (const x of items) {
    const st = newsStatus({ ...f, storyLed: true }, x, now);
    assert.ok(!st.tried, `${x.id}: not tried in a fresh game`);
    if (!st.open) assert.ok(!st.go, `${x.id}: no button to a shut door`);
  }
  const full = { ...f, storyLed: false, storyChapterIndex: 11, companions: f.companions.map((c) => ({ ...c, recruited: true, affection: 100, trust: 100 })) };
  for (const x of items.filter((k) => k.go && k.id !== "beyond" && k.id !== "speciality")) assert.ok(newsStatus(full, x, now).go, `${x.id}: leads somewhere`);
  for (const id of ["visits", "beside", "pastimes"] as const) assert.ok(newsStatus(full, items.find((x) => x.id === id)!, now).go, `${id}: someone to go to`);
});

test("the jade figure carries every channel, its points inside the picture; every map has its night", async () => {
  const layout = (await import("../src/data/cultivation/meridianLayout.json", { with: { type: "json" } })).default as unknown as { channels: Record<string, { pts: [number, number][]; nodes: number[] }>; dantian: [number, number] };
  const { CHANNELS } = await import("../src/data/cultivation/meridians");
  assert.deepEqual(Object.keys(layout.channels).sort(), CHANNELS.map((c) => c.id).sort());
  for (const [id, c] of Object.entries(layout.channels)) {
    assert.equal(c.nodes.length, 3, `${id}: three acupoints`);
    assert.ok(c.nodes[0] < c.nodes[1] && c.nodes[1] < c.nodes[2] && c.nodes[2] < c.pts.length, `${id}: in the order of the flow`);
    for (const [x, y] of c.pts) assert.ok(x > 4 && x < 236 && y > 4 && y < 416, `${id}: on the figure (${x}, ${y})`);
  }
  const at = (id: string, i: number) => layout.channels[id].pts[layout.channels[id].nodes[i]];
  const all = CHANNELS.flatMap((c) => [0, 1, 2].map((i) => ({ k: `${c.id}:${i}`, p: at(c.id, i) })));
  for (const a of all) for (const b of all) if (a.k < b.k) assert.ok(Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1]) > 0.5, `${a.k} lies on ${b.k}`);
  const painted = readdirSync("src/art/gemini/maps").filter((f) => f.endsWith(".webp"));
  const drawn = new Set(readdirSync("src/art/maps"));
  for (const f of painted) assert.ok(drawn.has(`night_${f}`), `maps/${f} has no night version: python scripts/table-art/maps.py nights=<repo>`);
});
