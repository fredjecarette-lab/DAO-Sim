import { shareUnwritten } from "./game/unwritten";
import { spendUnwrittenNight } from "./game/unwrittenNights";
import { gearArtKey } from "./game/gearArt";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { markLoreSeen, tallyGains } from "./game/itemTally";
import { ItemInfoSheet } from "./components/character/ItemInfoSheet";
import { ItemFinderSheet } from "./components/shell/ItemFinderSheet";
import { GlossarySheet } from "./components/shell/GlossarySheet";
import { reignSignature, syncReign } from "./game/reign";
import { chapterHeirloom, grantChapterHeirloom } from "./game/storyHeirloom";
import { SmoothCollapse } from "./components/ui/SmoothCollapse";
import { awardDuelXp, companionWeaponAttack, findDuelTarget, findMonster, isVentureDuel, getMartial, grantCampaignWrit, huntProfile } from "./game/martialEngine";
import { heavensFavour, invaderFall } from "./game/invaderVoice";
import { applyWarSpoils, rollWarSpoils, type WarSpoils } from "./game/campaignSpoils";
import { WarSpoilsCard } from "./components/world/WarSpoilsCard";
import { TributeCard } from "./components/world/TributeCard";
import { foeRating, hitDamage, landChance } from "./game/combatMath";
import { MARTIAL_TUNING } from "./data/martial/tuning";
import { SKILL_TUNING } from "./data/skills/tuning";
import { openGuide } from "./data/handbook";
import { AcquiredStamp, showAcquisitions } from "./components/AcquiredStamp";
import { acquisitionsBetween } from "./game/acquisitions";
import { CreatureArt } from "./components/world/HuntStage";
import { gatherNodeId } from "./data/skills/state";
import { BUILDINGS, CROPS, ENCOUNTERS, PILLS, pavilionGatheringWarmth, pavilionGatheringSeats, ORIGINS, REALMS, REALM_TARGETS, requestPersistentStorage, clearSavedGame, TECHNIQUES, TRAITS, calculateEconomyRates, checkOptionRequirements, computeRomanceStage, newGameState, generateProactiveReachOut, generateSectPulseEvent, getAlignment, getCompanionArrivalInfo, getCompanionCourtingProfile, getCompanionRecruitSteps, getFlagDisplayName, getProtagonistPortraitUrl, getPublicFameTitle, PROTAGONIST_POSES, loadState, milestoneFlag, withFreshCompanionText, saveState, trimChatHistory } from "./data/gameData";
import { getBuildingStageArt } from "./data/buildingIllustrations";
import { worldScreenArt } from "./components/world/art";
import { admitStoryCompanions, buildLocalGatheringTurn } from "./data/companionsRoster";
import { MAIN_STORY_CHAPTERS, evaluateStoryObjective, getCompanionBondQuest, pickEligibleDispatch, laterText, promisedStoryStones, syncStoryBase } from "./data/storyQuests";
import { taleRestLeft } from "./game/taleRest";
import {
  SCENE_BACKDROPS,
  MILESTONE_SCENE_CGS,
  PivotalSceneData,
  getCompanionArtByStage,
  keepsakeOf,
  lingeriePortrait,
  resolveJointSceneCg,
  resolveMilestoneIllustration,
} from "./data/companionIllustrations";
import { GATHERING_NODES, RESOURCES, SCROLL_RECIPES, SECRET_GROVES } from "./data/craftingData";
import { CITIES, REALM_OUTPOSTS, SECT_HOME_TRAVEL_SEC, getLocationDisplayName } from "./data/worldData";
import { ChatMessage, CombatState, Companion, CropKey, DialogueOption, DialogueTone, GameState, GatheringOccasion, GearInstance, JumpTarget, MilestoneSceneDef, PillKey, ResourceKey, ScrollKey, StoryDispatchEvent, TabId } from "./types/game";
import { sound } from "./utils/sound";
import { useLinger } from "./utils/useLinger";
import { breakthroughHeld } from "./game/breakthroughHold";
import { canonNameTaken } from "./game/canonNames";
import { deliverAllCommissions } from "./game/commissions";
import { ABODE_IMAGE, CultivateView, CultivateSubView, CULTIVATE_SUBVIEWS, StoryFlashNotice } from "./components/CultivateView";
import { StartupScreen } from "./components/StartupScreen";
import { ZONES } from "./data/martial/zones";
import { ITEM_ART } from "./data/itemIllustrations";
import { getDynamicCompanionOverviewArt } from "./data/companionIllustrations";
import { SectAndAlchemyView, SectSubView } from "./components/SectAndAlchemyView";
import { ExpeditionsView, ExpSubView } from "./components/ExpeditionsView";
import { GlossaryContext } from "./components/ui/LoreText";
import { LoreSheet } from "./components/shell/LoreSheet";
import { buildGlossary, glossaryKey } from "./game/glossary";
import { CompanionsView, CompSubTab, RosterFilter, type CompanionPageTab } from "./components/CompanionsView";
import { PavilionGatheringPanel } from "./components/PavilionGatheringPanel";
import { GameNavContext } from "./components/shell/navContext";
import { SettingsModal } from "./components/SettingsModal";
import { pickFresh, remember } from "./game/freshPick";
import { queueReactions, shareCloseness, spendTime } from "./game/livingTogether";
import { SOCIAL_PACING, canAutoWhisper, canMessage, canRumor, countSocial, socialToday, talkedRecently } from "./game/socialClock";
import { encounterFits, getArrivalScene, nextAuthoredTalk } from "./data/guidedDialogue";
import { answerTrouble, fundVenture, markTroubleSeen, troubleToAnnounce, venturesKnown } from "./game/patronage";
import { collectAllParcels, collectParcel, stepVentures } from "./game/ventureReturns";
import { DeliveriesCard } from "./components/companions/Deliveries";
import { ventureDuelCompanion } from "./game/ventureDuel";
import type { TroubleChoice } from "./types/patronage";
import { KEEPSAKE_CHAPTER, grantKeepsake, grantMissedKeepsakes, hasKeepsake, makeKeepsake } from "./game/taleKeepsake";
import { combatLevel } from "./game/martialEngine";
import { TroubleCard, TroubleScene } from "./components/companions/VentureScenes";
import { ThroneHallSheet } from "./components/sect/ThroneHall";
import { AudienceScene, SealScene } from "./components/sect/AudienceScene";
import { answerVeto, appoint as appointOffice, audiencesWaiting, deferToEmpress, dismiss as dismissOffice, holdAudience, markClimaxSeen, nextPetition, stepThrone, storyChoicePressure } from "./game/throne";
import { throneCampaignBonus } from "./game/throneBonus";
import { PETITIONS } from "./data/throne/petitions";
import type { OfficeId } from "./types/throne";

import { VenturesLedger } from "./components/companions/VenturesLedger";
import { StonesSheet } from "./components/shell/StonesSheet";
import { SamsaraModal } from "./components/SamsaraModal";
import { RewardFlyOverlay, msSinceTap, setLootCountResolver } from "./components/RewardFlyOverlay";
import { heldCountByName } from "./game/heldCount";
import { SKILL_PLACE } from "./components/skills/skillPlaces";
import { emitCraftLoot, emitFuseCelebration } from "./components/skills/craftLoot";
import { CharacterCreatorModal } from "./components/CharacterCreatorModal";
import { FullscreenDialogueModal } from "./components/FullscreenDialogueModal";
import { PivotalSceneModal } from "./components/PivotalSceneModal";
import { GameplayGuideModal } from "./components/GameplayGuideModal";
import { StoryDispatchModal } from "./components/StoryDispatchModal";
import { CharacterView, CharacterSubView, normalizeCharacterSubView } from "./components/CharacterView";
import { TopBar, type ActiveGatherInfo } from "./components/shell/TopBar";
import type { LifeSkillsViewProps } from "./components/skills/LifeSkillsView";
import { BottomNav } from "./components/shell/BottomNav";
import { PROLOGUE_BODY, PROLOGUE_HOOKS, PROLOGUE_THOUGHT, PROLOGUE_TITLE, rebornPrologue } from "./data/story/prologue";
import { beatNarration } from "./components/story/storyShared";
import { featureOpen, freshTabs, openSub, placeOpen, placeOpensWith, sectScreenOpen, tabOpen } from "./game/storyUnlocks";
import { MenuSheet } from "./components/shell/MenuSheet";
import { SkillScreen } from "./components/skills/LifeSkillsView";
import { Sheet } from "./components/ui";
import { NextStepSlip } from "./components/shell/NextStepSlip";
import { DiscoveryCard } from "./components/shell/DiscoveryCard";
import { MomentDialog } from "./components/shell/MomentDialog";
import { resolveMoment } from "./game/gatheringLore";
import { fateCharges, spendFate } from "./game/fateCharges";
import { VisitCard } from "./components/companions/VisitCard";
import { storyWaiting } from "./components/companions/storyWaiting";
import { CallingCard } from "./components/companions/CallingCard";
import { ShadowCard } from "./components/shadow/ShadowCard";
import { WordOfYouSheet, wordDeck } from "./components/rumours/WordOfYou";
import { answerThreat, arriveThreat, closeShadowOutcome, expireThreat, leaveThreat, nextThreat } from "./game/shadow";
import { netLevel, soughtPerDay, stepNetwork } from "./game/shadowNet";
import { stepPavilion } from "./game/pavilion";
import { stepHeartPaths } from "./game/heartPath";
import { heartDelta } from "./data/heart";
import { answerCalling, arriveCalling, dismissCalling, nextCalling, seedCallings } from "./game/callings";
import { EveScene, FestivalScene, SeasonCard, SeasonSheet } from "./components/seasons/SeasonScenes";
import { eveTaken, festivalTaken, markSeasonGreeted, seasonGreetDue, seasonGreeter, seasonNow } from "./game/seasons";
import { eveCompanions, lanternHost, shareEve, takeFestival } from "./game/seasonFeasts";
import { FreeTalkScreen } from "./components/companions/FreeTalkScreen";
import { CompanionWordCard, CompanionWordModal } from "./components/cultivate/CompanionWord";
import { GateMeetingModal } from "./components/companions/GateMeetingModal";
import { toggleInnerCircle } from "./game/innerCircle";
import { claimExpedition, dismissExpeditionReport, startExpedition } from "./game/expeditions";
import { Discovery, markDiscoverySeen, nextDiscovery } from "./data/discoveries";
import { getJournalCounts, journalTabFor } from "./components/shell/nextStep";
import { DaoJournal, JOURNAL_TABS, JournalTab } from "./components/journal/DaoJournal";
import { FadeSwitch, InkIcon, Seal } from "./components/ui";

const TAB_ORDER: TabId[] = ["cultivate", "sect", "expeditions", "sovereigns", "companions", "character"];
import { MinigameHost } from "./components/minigames/MinigameHost";
import { BreakthroughModal, BreakthroughOutcome, BreakthroughPerformance } from "./components/BreakthroughModal";
import { BREAKTHROUGH_TUNING, checkBreakthrough, consumeBreakthroughItems, finalBreakthroughChance, rawBreakthroughChance } from "./data/breakthrough";
import { emptyPlot, harvestPlot, plotOpen, plotUnlockTerrace } from "./data/garden";
import { craftParamsForJob } from "./components/minigames/craftIngredients";
import { MinigameId, MinigameParams, MinigameResult } from "./components/minigames/types";
import { ActiveJobsStrip } from "./components/JobProgressCard";
import { AwaySummaryCard } from "./components/AwaySummaryCard";
import { AwaySummary, buildAwaySummary, hasAnythingToReport } from "./data/awaySummary";
import { WaitingRow, type QuietKind, type WaitingItem } from "./components/shell/WaitingRow";
import { ACTION_TUNING, JobStation, STATION_MINIGAME, formatDuration, getJob, injuryDurationMs } from "./data/timedActions";

/** AI free chat: messages per companion per calendar day that can still change stats. */
import { useCultivationActions } from "./hooks/useCultivationActions";
import { useSectActions } from "./hooks/useSectActions";
import { useMiscActions } from "./hooks/useMiscActions";
import "./data/nameVariables";
import { loadCompanionTalks } from "./data/companions";
import { setPlayerName } from "./game/playerName";
import { onArtSeen, seedSeenArt } from "./game/artSeen";
import { useMartialActions } from "./hooks/useMartialActions";
import { addMendProgress, applyChoiceConsequence, ENDING_FLAGS, endingFlag, mendBond } from "./game/consequences";
import { useDomainActions } from "./hooks/useDomainActions";
import { addToInbox, clearInboxHints, markInboxRead, pruneInbox } from "./game/inbox";
import { courtTaleArt, taleArt } from "./components/companions/taleArt";
import { bookEventsBetween } from "./game/companionBook";
import { journalGathering } from "./game/bookJournal";
import { useWorldActions } from "./hooks/useWorldActions";
import { useCompanionActions } from "./hooks/useCompanionActions";
import { addSkillXp, canPlantCrop, gainFarmingHarvest, meditationTapXp } from "./game/skillsEngine";
import { autoDuelPicks, spendDuelSupply } from "./game/duelSupplies";
import { useLifeSkillActions } from "./hooks/useLifeSkillActions";
import { SKILL_DEFS } from "./data/skills/skillDefs";
import { levelForXp, levelProgress } from "./data/skills/xp";
import { getMeditationSpot } from "./data/skills/inner";
import { useLevelUpAnnouncement, useMasteryCard } from "./components/skills/LevelUpToast";
import { useCardTurn } from "./hooks/useCardTurn";
import { getPref, setPref } from "./game/prefs";
import { holdCards, holdSceneCover, onJumpRequest } from "./utils/windowNav";
import { bondScenePace } from "./game/bondPacing";
import { MasteryCard } from "./components/skills/MasteryCard";
import { OutfitFindCard, useOutfitFind } from "./components/skills/Outfits";
import { CollectionLogHost } from "./components/collection/CollectionLog";
import { TrailsHost } from "./components/trails/Trails";
import { TotalLevelCard } from "./components/skills/TotalLevelCard";
import { grantPetition } from "./game/petitions";
import { MAIDEN_QUESTLINES } from "./data/skillsAndQuests";
import { claimableLooks, freshLooks, useWardrobeAnnouncement } from "./components/character/useWardrobeNews";
import type { GatheringSkillId, IdleSkillId } from "./types/game";
import { setCraftLootListener, stepGateVisitors } from "./game/engine";
import { addTechniqueMastery, clampStat, appendLog, advanceQuestProgress, stepGatheringAndStewards, stepTravel, completeFinishedJobs, queueRewardBurst, tickStepMs } from "./game/engine";
import { useDeepCultivationActions } from "./hooks/useDeepCultivationActions";
import { RootChoiceSheet } from "./components/cultivation/RootChoiceSheet";
import { addPillToxicity, comprehendReady, inSeclusion, recordPerfectMeditation, spendLayerQi } from "./game/cultivationEngine";
import { travelPlan } from "./data/worldTravel";
import { formatQi } from "./components/cultivation/format";
import { writeInscription, afterBreakthroughFailure, afterBreakthroughSuccess, cultivationBreakModifier, gainQi, qiFromPct, qiGainFields, stepCultivation } from "./game/cultivationEngine";
import { realmQiTotal } from "./data/cultivation/layers";
import { heartOutcomeChance } from "./data/cultivation/tribulations";
import { foundationScore } from "./data/cultivation/bonuses";
import { CULTIVATION_TUNING } from "./data/cultivation/tuning";
import { writeLaw } from "./data/cultivation/laws";
import { aiFetch, aiReady } from "./ai/transport";
import { preloadImages, preloadNow } from "./game/imagePreload";
import { smallArt } from "./utils/smallArt";
import { warmFonts } from "./game/fontWarmup";
import paperNoiseUrl from "./art/paper-noise.webp";
import parchmentGrainUrl from "./art/parchment-grain.webp";
import inkMistUrl from "./art/ink-mist.webp";
import inkMountainsUrl from "./art/ink-mountains.webp";
const CSS_TEXTURES = [paperNoiseUrl, parchmentGrainUrl, inkMistUrl, inkMountainsUrl];
import { walkSceneArt } from "./components/walk/InkLandscape";
import { artFor, artUrls, setArtSwaps } from "./data/artRegistry";
import { StoryScroll } from "./components/story/StoryScroll";
import { Chronicle } from "./components/story/Chronicle";
import { ChapterCard } from "./components/story/ChapterCard";
import { chapterArt, hasStoryArt, roman, sceneCompanions, storyArt } from "./components/story/storyShared";
import { EpilogueScene } from "./components/story/EpilogueScene";
import { bondSceneDone } from "./ai/freeTalk";
import { holdWedding, markMomentSeen, prepare, propose, takeConsort } from "./game/household";
import { JOINT_SCENES, getCompanionPack } from "./data/companions";
import { personalize } from "./game/playerName";
import { maidenOath } from "./data/domains/oath";
import { domainStage, getDomainCourtByCompanion } from "./data/domains";
import { faceSwaps, hallHasNews, hallWaiting, journeyToRealm } from "./game/realmHall";
import { concordOpen, concordReady } from "./game/concord";
import { journeyLine } from "./data/realmJourneys";
import { OathScene, type OathSceneData } from "./components/companions/OathScene";

/** Throne Audience petitions by id (the audience scene keeps its case after the ruling marks it heard). */
const PETITIONS_BY_ID = new Map(PETITIONS.map((p) => [p.id, p]));
/** The fewest rounds a realm's Son of Destiny lasts in his showdown, however strong you are (runCombatRound). */
const SHOWDOWN_MIN_ROUNDS = 8;


/**
 * Applies the time since `prev.lastTickAt` (capped at SKILL_TUNING.offlineCapHours): stones, technique mastery, life skills,
 * cultivation, background auto-battle, finished jobs, travel and gate arrivals. Returns the away
 * report when the player was gone for an hour or more.
 */
const AWAY_REPORT_SEC = 3600;

function catchUpTimeAway(
  prev: GameState,
  now: number,
  runCombatRound: (s: GameState, action: undefined, silent: boolean) => GameState
): { next: GameState; summary: AwaySummary | null } {
  const elapsedSec = Math.floor((now - prev.lastTickAt) / 1000);
  const hasIdleCombat = prev.activeCombat?.outcome === "ongoing";
  if (!(elapsedSec >= 20 || (hasIdleCombat && elapsedSec >= 2))) {
    // Timed actions that finished while the app was closed
    return { next: tallyGains(prev, stepTravel(completeFinishedJobs(prev, now), now)), summary: null };
  }
  const cappedSec = Math.min(elapsedSec, SKILL_TUNING.offlineCapHours * 3600);
  const rates = calculateEconomyRates(prev);
  const rawStones = Math.floor(rates.stonesPerSec * cappedSec);
  const mins = Math.floor(cappedSec / 60);
  const elapsedText = mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60}m` : mins > 0 ? `${mins}m` : `${cappedSec}s`;
  // Say so when the time away ran past the cap (it used to be silently cut).
  const overCap = elapsedSec > cappedSec + 60;

  let next: GameState = {
    ...prev,
    stones: prev.stones + rawStones,
    techniqueMastery: addTechniqueMastery(prev, cappedSec),
    lastTickAt: now,
  };
  // Life skills first (they need to see the seclusion window), then Phase 8 cultivation:
  // idle Qi, seclusion, acupoints, toxicity and layer-ups for the time away.
  next = stepGatheringAndStewards(next, cappedSec * 1000, false);
  next = stepCultivation(next, cappedSec * 1000, now);
  // Court patronage: troubles that came and deliveries made while away (wall clock, not capped).
  next = stepVentures(next, now);
  // The Throne: an audience convenes each local day (two can wait).
  next = stepThrone(next, now);
  let combatSummary: string | undefined;
  if (next.activeCombat?.outcome === "ongoing") {
    const stepSec = (next.activeCombat.speed ?? 1) === 2 ? 0.5 : 0.95;
    const maxRounds = Math.min(180, Math.floor(cappedSec / stepSec));
    let roundsDone = 0;
    for (let i = 0; i < maxRounds; i += 1) {
      if (!next.activeCombat || next.activeCombat.outcome !== "ongoing") break;
      next = runCombatRound(next, undefined, true);
      roundsDone += 1;
    }
    if (roundsDone > 0) {
      combatSummary =
        next.activeCombat?.outcome === "victory"
          ? `Idle battle won in ${roundsDone} background rounds!`
          : next.activeCombat?.outcome === "defeat"
          ? `Idle battle ended in defeat after ${roundsDone} background rounds.`
          : `Idle battle advanced +${roundsDone} rounds.`;
    }
  }
  const finalState = tallyGains(prev, stepGateVisitors(stepTravel(completeFinishedJobs(next, now), now), now));
  // The report only after an hour away (owner: a dimmed screen or a quick switch of apps made it pop up
  // all the time); shorter gaps still pay out everything, quietly.
  const built = elapsedSec >= AWAY_REPORT_SEC ? buildAwaySummary(prev, finalState, elapsedText, now, combatSummary) : null;
  const summary = built && overCap ? { ...built, capHours: SKILL_TUNING.offlineCapHours } : built;
  return { next: finalState, summary };
}

/** Sub-tab orders, for the first open one in a story-led game (game/storyUnlocks.ts openSub). */
const CHARACTER_ORDER = ["hero", "bag", "life", "pets", "skills", "arts"] as const satisfies readonly CharacterSubView[];
const EXP_ORDER = ["world", "raids", "groves"] as const satisfies readonly ExpSubView[];
const COMP_ORDER = ["roster", "pavilion", "pulse"] as const satisfies readonly CompSubTab[];
const MAIN_TABS: TabId[] = ["cultivate", "sect", "expeditions", "sovereigns", "companions", "character"];

export default function App() {
  const [game, setGame] = useState<GameState>(() => loadState());
  // Chi Yue's face from before the grey, if she wears it (game/realmHall.ts): set before anything below draws a painting.
  const faceKey = JSON.stringify(faceSwaps(game));
  useMemo(() => setArtSwaps(JSON.parse(faceKey)), [faceKey]);
  // Authored conversations load in the background; re-render once they're in.
  const [, setTalksReady] = useState(false);
  // Away two real days or more: the closest companions say welcome back (once content has loaded).
  const awayOnLoadMs = useRef(Date.now() - (game.lastTickAt ?? Date.now()));
  // The gallery fills up with what has been shown (src/game/artSeen.ts): load the save's list, and
  // save each newly seen picture.
  useEffect(() => {
    seedSeenArt(game.seenArt ?? []);
    onArtSeen((keys) => setGame((prev) => ({ ...prev, seenArt: [...new Set([...(prev.seenArt ?? []), ...keys])] })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Her book keeps when each story event happened and every note she left (game/companionBook.ts).
  const bookPrev = useRef(game);
  useEffect(() => {
    const prev = bookPrev.current;
    bookPrev.current = game;
    if (prev === game) return;
    const rec = bookEventsBetween(prev, game);
    if (rec) setGame((g) => ({ ...g, ...rec }));
  }, [game]);
  // The annals of your reign: realms taken, rulings, arrivals, weddings, breakthroughs (game/reign.ts).
  const reignSig = reignSignature(game);
  useEffect(() => {
    setGame((g) => syncReign(g, Date.now()));
  }, [reignSig]);
  // Start-up screen: prepare every picture the main screens need before the game shows, so nothing
  // pops in while playing (maps, halls, portraits kept decoded; every small icon loaded). At least a
  // moment on screen so it doesn't flash, at most ~15 s on a slow phone, then it fades out.
  const [boot, setBoot] = useState<{ phase: "loading" | "leaving" | "done"; done: number; total: number }>({
    phase: "loading",
    done: 0,
    total: 1,
  });
  const bootWork = useRef<Promise<unknown> | null>(null);
  const bootStarted = useRef(0);
  useEffect(() => {
    const g = latestGame.current;
    if (!bootStarted.current) bootStarted.current = performance.now();
    const started = bootStarted.current;
    const critical = [
      artFor("maps", `sect_${g.sectStyle ?? ""}`) ?? artFor("maps", "sect"),
      artFor("maps", "world"),
      ABODE_IMAGE,
      // The textures the stylesheet paints panels and sheets with (in the dark theme the first sheet
      // fetched its paper texture as it opened).
      ...CSS_TEXTURES,
      // The story tile and scroll: the current chapter's picture and the faces in the current scene.
      ...(() => {
        const ch = MAIN_STORY_CHAPTERS[g.storyChapterIndex];
        const bt = ch?.beats[g.storyBeatIndex];
        return ch && bt ? [chapterArt(ch.id), ...sceneCompanions(bt, g.companions).map((c) => c.portraitUrl)] : [];
      })(),
      ...BUILDINGS.map((b) => getBuildingStageArt(b.id, g.buildings[b.id] ?? 0)?.imageUrl),
      getProtagonistPortraitUrl(g.protagonist?.equippedCostumeId ?? "", g.protagonist?.poseId),
      ...worldScreenArt(),
      // Your companions as the roster shows them (their current mood) and their portraits: Inner Circle
      // first, at most 16 pictures (a portrait is ~4 MB decoded; a full roster would be too much for a
      // phone's memory). Anyone beyond fades in softly as before.
      ...[...new Set(
        [...g.companions.filter((c) => c.recruited)]
          .sort((a, b) => Number((g.innerCircle ?? []).includes(b.id)) - Number((g.innerCircle ?? []).includes(a.id)))
          .flatMap((c) => [getDynamicCompanionOverviewArt(c, g.chatHistory?.[c.id] ?? []).portraitUrl, c.portraitUrl])
      )].slice(0, 16),
    ];
    // The icons the first screens are made of; creatures and region paintings (big, and growing with
    // every art batch) only for the regions you've reached and the next one. Item icons (about 300,
    // painted at up to 1024 px: over a gigabyte decoded) warm up after start-up instead, a few at a
    // time (below), so the phone never holds them all in memory at once.
    const reached = ZONES.filter((z) => z.realmIndex <= (g.realmIndex ?? 0) + 1);
    // Their 192 px icon copies, the size lists draw them at (a phone profile, Dec 2026: warming the 1024 px paintings
    // kept hundreds of megabytes decoded and scrolling stuttered while they were re-decoded).
    const small = [
      ...artUrls(["gear", "techniques", "spots", "blessings", "skills", "roots", "outfits"], true),
      ...reached.flatMap((z) => [artFor("zones", z.id, "mid"), ...[...z.monsters, z.elite, z.boss].filter(Boolean).map((m) => artFor("creatures", m.id, true))]),
    ];
    const parts = { fonts: [0, 1], critical: [0, 0], small: [0, 0] };
    const report = () =>
      setBoot((b) =>
        b.phase === "loading"
          ? {
              ...b,
              done: parts.fonts[0] + parts.critical[0] + parts.small[0],
              total: Math.max(1, parts.fonts[1] + parts.critical[1] + parts.small[1]),
            }
          : b
      );
    // Started once (React's strict mode runs this effect twice in development).
    const work = (bootWork.current ??= Promise.all([
      // Every font piece the game's lettering needs (src/game/fontWarmup.ts), then whatever else the
      // first screen asked for.
      warmFonts((d, t) => ((parts.fonts = [d, Math.max(1, t)]), report()))
        .then(() => document.fonts?.ready)
        .then(() => {
          parts.fonts = [Math.max(1, parts.fonts[1]), Math.max(1, parts.fonts[1])];
          report();
        }),
      preloadNow(critical, (d, t) => ((parts.critical = [d, t]), report()), { pin: true }),
      preloadNow(small, (d, t) => ((parts.small = [d, t]), report()), { concurrency: 12 }),
    ]));
    let cancelled = false;
    const timers: number[] = [];
    // Behind the start-up screen, open the Sect and World screens once and wait until their pictures
    // are decoded: the first time a screen is built and its big paintings drawn costs a phone a moment
    // (playtest: "the first time you open world map and sect map it still loads in a split second").
    // Done here, every later opening is as quick as a second one.
    const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
    const sleep = (ms: number) => new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));
    // Set when the warm-up runs out of time: it must stop switching screens before the start-up screen
    // fades (playtest: on a slower phone it was still flipping to the World map as the game appeared).
    let stopWarm = false;
    const warmScreens = async () => {
      for (const tab of ["sect", "expeditions"] as TabId[]) {
        if (cancelled || stopWarm) return;
        setCurrentTab(tab);
        await nextFrame();
        await sleep(120); // the page-turn swap
        const imgs = [...document.querySelectorAll<HTMLImageElement>("main img")];
        await Promise.race([Promise.all(imgs.map((i) => i.decode().catch(() => undefined))), sleep(1500)]);
        await nextFrame();
      }
    };
    // The pictures load while the Sect and World screens are opened behind the start-up screen: a
    // picture's decode waits for it to arrive anyway, so the two run side by side (they took turns,
    // ~2–3 s longer on a phone).
    void Promise.all([
      Promise.race([work, new Promise((r) => timers.push(window.setTimeout(r, 15000)))]),
      Promise.race([warmScreens(), sleep(4000)]),
    ])
      // Whatever the warm-up got through, it stops here and the home screen is shown and painted (two
      // frames) before the start-up screen starts to fade, so no other screen can flash past.
      .then(async () => {
        stopWarm = true;
        if (cancelled) return;
        setCurrentTab("cultivate");
        await nextFrame();
        await nextFrame();
      })
      .then(() => {
      if (cancelled) return;
      const wait = Math.max(0, 900 - (performance.now() - started));
      timers.push(
        window.setTimeout(() => {
          setBoot((b) => ({ ...b, phase: "leaving", done: b.total }));
          timers.push(window.setTimeout(() => setBoot((b) => ({ ...b, phase: "done" })), 720));
        }, wait)
      );
    });
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Warm up the pictures most windows open with (your companions' portraits, the maps), one at a
  // time in idle moments after the game has settled, so they don't pop in on first opening.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const g = latestGame.current;
      const mine = g.companions.filter((c) => c.recruited);
      // The map screens first, kept decoded for good: the paintings, every hall's picture on the sect
      // map at its current level, and your portrait that travels the world map (playtest: halls and
      // icons popped in when the maps opened).
      preloadImages(
        [
          artFor("maps", `sect_${g.sectStyle ?? ""}`) ?? artFor("maps", "sect"),
          artFor("maps", "world"),
          // The halls as the map shows them (small copies: src/utils/smallArt.ts).
          ...BUILDINGS.map((b) => smallArt(getBuildingStageArt(b.id, g.buildings[b.id] ?? 0)?.imageUrl)),
          ...mine.filter((c) => !c.staysInDomain).slice(0, 4).map((c) => smallArt(c.portraitUrl)),
          getProtagonistPortraitUrl(g.protagonist?.equippedCostumeId ?? "", g.protagonist?.poseId),
          ...worldScreenArt(),
        ],
        { pin: true }
      );
      preloadImages([...mine.map((c) => c.portraitUrl), ...g.companions.filter((c) => !c.recruited).slice(0, 6).map((c) => c.portraitUrl)]);
      // The pictures other windows open with (measured: each was fetched only when its window first
      // opened): the Spirit Walk's painted layers, the meridian figure, your poses in the Wardrobe.
      preloadImages([
        ...walkSceneArt(),
        // A hall's own window shows its full painting.
        ...BUILDINGS.map((b) => getBuildingStageArt(b.id, g.buildings[b.id] ?? 0)?.imageUrl),
        artFor("cultivation", "meridian_body"),
        ...PROTAGONIST_POSES.map((pz) => getProtagonistPortraitUrl(g.protagonist?.equippedCostumeId ?? "", pz.id)),
      ]);
      // Item icons (bag, crafting, rewards), one at a time in idle moments.
      preloadImages([...artUrls(["items"], true), ...Object.values(ITEM_ART)]);
      // The next regions' paintings and creatures, quietly, one at a time in idle moments.
      preloadImages(
        ZONES.filter((z) => z.realmIndex <= (g.realmIndex ?? 0) + 3).flatMap((z) => [
          artFor("zones", z.id, "mid"),
          ...[...z.monsters, z.elite, z.boss].filter(Boolean).map((m) => artFor("creatures", m.id, true)),
        ])
      );
    }, 1200);
    return () => window.clearTimeout(t);
  }, []);
  // A hall that grows to its next look gets its new picture ready too.
  useEffect(() => {
    preloadImages(
      BUILDINGS.map((b) => smallArt(getBuildingStageArt(b.id, game.buildings[b.id] ?? 0)?.imageUrl)),
      { pin: true }
    );
  }, [game.buildings]);
  useEffect(() => {
    loadCompanionTalks()
      .then(() => {
        setTalksReady(true);
        if (awayOnLoadMs.current >= 2 * 86_400_000) setGame((prev) => queueReactions(prev, "welcomeBack"));
      })
      .catch(() => undefined);
  }, []);
  // Action handlers that only touch the game state live in src/hooks/.
  const {
    handleSpiritWalkStride,
    handleStartJourney,
    handleToggleWalkTask,
    handleResolveWalkEncounter,
    handleReadWalkDigest,
    handleResolveWalkTale,
    handleSetWalkMood,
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
  } = useCultivationActions(game, setGame);
  const {
    handleUpgradeBuilding,
    handleHurryBuild,
    handleUnqueueBuild,
    handleHireCrew,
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

    gearCare,
    handleScribeScroll,
    handleUseUtilityScroll,
    handleAssignBuildingMaster,
    handleRequestHallPetition,
    handleResolveHallPetition,
    bountyActions,
  } = useSectActions(game, setGame);
  const {
    handleFocusJob,
    handleStartDrill,
    handleStopDrill,
    handleToggleAiFreshProse,
    handleToggleGatheringAiProse,
    handleImportSave,
    handleSelectPose,
  } = useMiscActions(game, setGame);
  // Phase 7: Life Skills & Inner Arts
  const lifeActions = useLifeSkillActions(setGame);
  const deepActions = useDeepCultivationActions(setGame);
  const {
    handleTogglePartyMember,
    handleStartCombat,
    handleBuyMerchantItem,
    handleBuyCityRecipe,
    handleToggleRealmOutpost,
    handleStartCampaign,
    handleLaunchCampaignBoss,
    handleAbandonCampaign,
    handleStartVentureDuel,
    handleResolveGroveVictory,
    handleToggleCombatSpeed,
    handleStartMission,
    handleClaimMission,
    handleReapDomainBenefit,
    handleReapAllDomainBenefits,
    tribute,
    closeTribute,
  } = useWorldActions(game, setGame);
  const domainActions = useDomainActions(game, setGame);
  const martialActions = useMartialActions(setGame);
  const {
    handleUseIncense,
    handleHeartPath,
    handleGeneratePulse,
    handleResolvePulse,
    handleAdvancePairArc,
    handleToggleFavoriteCompanion,
    handleGiftTailoredItem,
  } = useCompanionActions(game, setGame, {
    onJointSceneResolved: ({ event, choice, actor, target }) => {
      const sceneSample = `${event.title} ${choice.sceneText ?? ""}`;
      const isBathOrWater = /\b(bath|spring|steam|petals|boat|river|water|pool)\b/i.test(sceneSample);
      const statParts: string[] = [];
      if (choice.actorAff || choice.targetAff) {
        statParts.push(`+${choice.actorAff ?? choice.targetAff} Affection`);
      }
      if (choice.actorTrust || choice.targetTrust) {
        statParts.push(`+${choice.actorTrust ?? choice.targetTrust} Trust`);
      }

      // The scene's own painting is filed under its id (sceneKey "joint_<id>"), not the event's stamped id.
      const jointCg = resolveJointSceneCg(
        actor.id,
        target.id,
        isBathOrWater,
        event.sceneKey?.replace(/^joint_/, "") ?? event.id,
        event.title.replace(/ \(again\)$/, "")
      );

      setPivotalScene({
        id: `joint_${event.id}_${Date.now()}`,
        kind: "joint",
        title: event.title,
        subtitle: `${actor.name} & ${target.name} · Shared Night`,
        backdropUrl: jointCg.backdropUrl,
        isFullEventCg: true,
        sceneBadge: jointCg.sceneBadge,
        companionId: actor.id,
        companionName: actor.name,
        companionPortrait: lingeriePortrait(actor, actor.trystCount ?? 0),
        secondCompanionId: target.id,
        secondCompanionName: target.name,
        secondCompanionPortrait: lingeriePortrait(target, target.trystCount ?? 0),
        protagonistPortrait: protagonistPortraitUrl,
        protagonistFilter: economy.costume.portraitFilter,
        protagonistName: game.protagonist.name,
        narrative: choice.sceneText ?? choice.outcomeText,
        statLine: statParts.length > 0 ? statParts.join(" · ") : choice.outcomeText,
        sealText: "Shared Night",
        isFadeToBlack: Boolean(choice.isFadeToBlack ?? true),
      });
    },
  });
  const [currentTab, setCurrentTab] = useState<TabId>("cultivate");
  const prevMainTabRef = useRef<TabId>(currentTab);
  useLayoutEffect(() => {
    if (prevMainTabRef.current === currentTab) return;
    prevMainTabRef.current = currentTab;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [currentTab]);
  const [cultivateSubView, setCultivateSubView] =
    useState<CultivateSubView>("abode");
  const [sectSubView, setSectSubView] = useState<SectSubView>("city");
  const [sectInnerReq, setSectInnerReq] = useState<string | null>(null);
  const [characterSubView, setCharacterSubView] =
    useState<CharacterSubView>("hero");
  /** Character › Life: which skill screen is open (null = the skill grid). */
  const [lifeSkillOpen, setLifeSkillOpen] = useState<IdleSkillId | null>(null);
  // Dao Journal (full-screen page) and the ☰ menu sheet: UI-only state.
  const [journalOpen, setJournalOpen] = useState(false);
  const [journalTab, setJournalTab] = useState<JournalTab>("path");
  const [menuOpen, setMenuOpen] = useState(false);
  // Court patronage: the ventures ledger, the Spirit Stones sheet and a trouble opened from its card.
  const [venturesOpen, setVenturesOpen] = useState(false);
  // Once shown, the Ventures button stays (a purse spent back under the mark must not take it away again).
  const venturesShown = useMemo(() => {
    try {
      // A life begun anew on this phone starts without it.
      if (!game.companions.some((c) => c.recruited)) {
        localStorage.removeItem("fated-dao:ventures-known");
        return false;
      }
      if (localStorage.getItem("fated-dao:ventures-known") === "1") return true;
      if (!venturesKnown(game)) return false;
      localStorage.setItem("fated-dao:ventures-known", "1");
    } catch {
      return venturesKnown(game);
    }
    return true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.stones >= 30_000, game.patronage, game.companions]);
  const [stonesOpen, setStonesOpen] = useState(false);
  const [troubleSceneId, setTroubleSceneId] = useState<string | null>(null);
  // The Throne (game/throne.ts): the Hall of the Sovereign's sheet, a Seal scene, the audience being held.
  const [throneOpen, setThroneOpen] = useState(false);
  // The seasons (game/seasons.ts): the season sheet, a Lantern Festival (or its replay) and Season's Eve.
  const [seasonOpen, setSeasonOpen] = useState(false);
  const [festivalWith, setFestivalWith] = useState<{ id: string; replay: boolean } | null>(null);
  const [eveWith, setEveWith] = useState<string | null>(null);
  const [sealScene, setSealScene] = useState<{ office: OfficeId; companionId: string } | null>(null);
  const [audienceId, setAudienceId] = useState<string | null>(null);
  const [breakthroughOpen, setBreakthroughOpen] = useState(false);
  const [minigame, setMinigame] = useState<{
    id: MinigameId;
    title: string;
    bonusLabel: string;
    params?: MinigameParams;
    autoCloseMs?: number;
    onDone: (result: MinigameResult) => void;
  } | null>(null);
  const [compSubTab, setCompSubTab] = useState<CompSubTab>("roster");
  // Dev only: open any minigame from the console or a test script (window.__daoMinigame("fish")).
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    (window as unknown as { __daoMinigame?: unknown }).__daoMinigame = (id: MinigameId, params?: MinigameParams) =>
      setMinigame({ id, title: `Test: ${id}`, bonusLabel: "a test", params, onDone: () => {} });
  }, []);
  // Tales finished before keepsakes existed leave theirs once, on load (game/taleKeepsake.ts).
  useEffect(() => {
    setGame((prev) => grantMissedKeepsakes(prev));
  }, []);
  const [compRosterFilter, setCompRosterFilter] = useState<RosterFilter>("active");
  const [expSubView, setExpSubView] = useState<ExpSubView>("world");
  // The Realms tab: a sovereign's hall open (with her escort's journey there when just arrived), or her page.
  const [realmHallOpen, setRealmHallOpen] = useState<{ realmId: string; journey?: string; quiet?: boolean } | null>(null);
  const [realmPageId, setRealmPageId] = useState<string | null>(null);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [samsaraOpen, setSamsaraOpen] = useState(false);
  // The epilogue scene: opens after the ending's outcome scene closes, and from the story scroll / Chronicle.
  const [epilogueOpen, setEpilogueOpen] = useState(false);
  const epilogueNext = useRef(false);
  const openEpilogue = () => {
    setEpilogueOpen(true);
    setGame((prev) => (prev.epilogueSeen ? prev : { ...prev, epilogueSeen: true }));
  };
  const [creatorTab, setCreatorTab] = useState<"identity" | "wardrobe">("identity");
  const [creatorOpen, setCreatorOpen] = useState<boolean>(
    () => !game.protagonist.customized
  );
  // Kept mounted a moment after shutting so they slide away like every other window.
  const creatorMounted = useLinger(creatorOpen);
  const samsaraMounted = useLinger(samsaraOpen);
  const [guideOpen, setGuideOpen] = useState(false);
  const [finderOpen, setFinderOpen] = useState(false);
  const closeFinder = useCallback(() => setFinderOpen(false), []);
  const [namesOpen, setNamesOpen] = useState(false);
  const closeNames = useCallback(() => setNamesOpen(false), []);
  // “About the Script ›” and other links open the Guide at one chapter (handbook.ts openGuide), above any scene.
  const [guideChapter, setGuideChapter] = useState<string | null>(null);
  useEffect(() => {
    const on = (e: Event) => {
      setGuideChapter((e as CustomEvent<{ chapter: string }>).detail.chapter);
      setGuideOpen(true);
    };
    window.addEventListener("dao:open-guide", on);
    return () => window.removeEventListener("dao:open-guide", on);
  }, []);
  // A tap that bought, learned or began something gets its moment (playtest: buying a blueprint only greyed
  // the button): items fly into the loot feed, arts and upgrades get a seal stamp. game/acquisitions.ts.
  const acqPrev = useRef(game);
  useEffect(() => {
    const prev = acqPrev.current;
    acqPrev.current = game;
    if (prev === game || msSinceTap() > 1500) return;
    const got = acquisitionsBetween(prev, game);
    if (got.length) showAcquisitions(got);
  }, [game]);
  // Phase 8: one-time spirit root awakening (new characters after creation; old saves on load).

  const [pivotalScene, setPivotalScene] = useState<PivotalSceneData | null>(null);
  const [oathScene, setOathScene] = useState<OathSceneData | null>(null);
  /** A won campaign's spoils of war, shown in their card once the verdict scene closes (game/campaignSpoils.ts). */
  const [warSpoils, setWarSpoils] = useState<WarSpoils | null>(null);
  // Main story: the scroll to read and continue the current scene, the Chronicle (the story so far)
  // and the full-screen title card when a new chapter begins.
  const [storyOpen, setStoryOpen] = useState(false);
  const [chronicleOpen, setChronicleOpen] = useState(false);
  const [chapterCardIdx, setChapterCardIdx] = useState<number | null>(null);
  const lastChapterIdx = useRef(game.storyChapterIndex);
  useEffect(() => {
    const prevIdx = lastChapterIdx.current;
    lastChapterIdx.current = game.storyChapterIndex;
    if (game.storyChapterIndex > prevIdx && MAIN_STORY_CHAPTERS[game.storyChapterIndex]) {
      setStoryOpen(false);
      setChapterCardIdx(game.storyChapterIndex);
    }
  }, [game.storyChapterIndex]);
  // Phase 8: one-time spirit root awakening (new characters after the prologue; old saves on load).
  const [rootOpen, setRootOpen] = useState(false);
  const rootPromptShown = useRef(false);
  useEffect(() => {
    if (creatorOpen || pivotalScene || !game.protagonist.customized || !game.cultivation.rootChoicePending || rootPromptShown.current) return;
    // A story-led game chooses its root in its own scene (Cultivate › Path, opened by the tale).
    if (game.storyLed) return;
    rootPromptShown.current = true;
    setRootOpen(true);
  }, [creatorOpen, pivotalScene, game.protagonist.customized, game.cultivation.rootChoicePending, game.storyLed]);
  const [muted, setMuted] = useState(() => {
    const m = Boolean(getPref("muted"));
    sound.muted = m;
    return m;
  });

  const [offlineGainNotice, setOfflineGainNotice] = useState<AwaySummary | null>(null);
  // Filled by the offline-progress updater, shown by the effect below.
  const awaySummaryRef = useRef<AwaySummary | null>(null);
  useEffect(() => {
    if (awaySummaryRef.current) {
      const summary = awaySummaryRef.current;
      awaySummaryRef.current = null;
      if (hasAnythingToReport(summary)) {
        setOfflineGainNotice(summary);
        // Read what happened first: nothing opens by itself for a minute, or until the report is closed.
        holdCards(60_000);
      }
    }
  }, [game]);

  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [companionPageId, setCompanionPageId] = useState<string | null>(null);
  /** Which tab a companion page should open on, when a link asks for one (e.g. "quests"). */
  const [companionPageTabReq, setCompanionPageTabReq] = useState<CompanionPageTab | null>(null);
  // A realm whose court a companion's Next up asked to open (World › that realm › Her Court).
  const [courtReq, setCourtReq] = useState<string | null>(null);

  // Reset open companion page when switching away from the Companions tab so returning lands on the roster.
  useEffect(() => {
    if (currentTab !== "companions") {
      setCompanionPageId(null);
    }
  }, [currentTab]);

  // Any new line from a companion whose chat is not open (a bond step, a recruit beat, a reaction, a
  // reach-out) marks her unread, so the Companions badge and her card say there is something to read.
  // Playtest: whole exchanges arrived in the log while the player was elsewhere, unannounced.
  const activeChatRef = useRef<string | null>(null);
  activeChatRef.current = activeChatId;
  const seenChatRef = useRef<Record<string, number> | null>(null);
  useEffect(() => {
    const lastCompanionAt = (msgs: ChatMessage[] | undefined) => {
      if (!msgs) return 0;
      for (let i = msgs.length - 1; i >= 0; i -= 1) if (msgs[i].role === "companion") return msgs[i].timestamp || 0;
      return 0;
    };
    const history = game.chatHistory ?? {};
    if (!seenChatRef.current) {
      // First run: what is already in the save counts as seen.
      seenChatRef.current = Object.fromEntries(Object.keys(history).map((id) => [id, lastCompanionAt(history[id])]));
      return;
    }
    const seen = seenChatRef.current;
    const fresh: string[] = [];
    for (const id of Object.keys(history)) {
      const at = lastCompanionAt(history[id]);
      if (at > (seen[id] ?? 0)) {
        seen[id] = at;
        if (id !== activeChatRef.current) fresh.push(id);
      }
    }
    if (fresh.length === 0) return;
    setGame((prev) => {
      const unread = prev.unreadCompanionIds ?? [];
      const add = fresh.filter((id) => !unread.includes(id));
      return add.length ? { ...prev, unreadCompanionIds: [...add, ...unread] } : prev;
    });
  }, [game.chatHistory]);

  // Each time a companion's chat opens, advance their illustration rotation and clear unread reach-out badge.
  useEffect(() => {
    if (!activeChatId) return;
    setGame((prev) => ({
      ...prev,
      unreadCompanionIds: (prev.unreadCompanionIds ?? []).filter(
        (id) => id !== activeChatId
      ),
      companionArtRotation: {
        ...prev.companionArtRotation,
        [activeChatId]: (prev.companionArtRotation?.[activeChatId] ?? 0) + 1,
      },
    }));
  }, [activeChatId]);
  // Whoever you're with right now (her chat or her page) never carries an unread badge: anything that
  // lands while you're on her screen (a scene's reactions, a reach-out) counts as read, so backing
  // out never re-fires a notification for a scene you just finished.
  const openCompanionId = activeChatId ?? (currentTab === "sovereigns" ? realmPageId : companionPageId);
  const openCompanionRef = useRef<string | null>(null);
  openCompanionRef.current = openCompanionId;
  useEffect(() => {
    if (!openCompanionId || !(game.unreadCompanionIds ?? []).includes(openCompanionId)) return;
    setGame((prev) => ({
      ...prev,
      unreadCompanionIds: (prev.unreadCompanionIds ?? []).filter((id) => id !== openCompanionId),
    }));
  }, [openCompanionId, game.unreadCompanionIds]);
  const [isSendingChat, setIsSendingChat] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);

  const [isGeneratingFate, setIsGeneratingFate] = useState(false);
  const [fateError, setFateError] = useState<string | null>(null);
  const [isHostingGathering, setIsHostingGathering] = useState(false);
  const [gatheringError, setGatheringError] = useState<string | null>(null);
  const [activeDispatch, setActiveDispatch] = useState<StoryDispatchEvent | null>(null);
  const [storyFlash, setStoryFlash] = useState<StoryFlashNotice | null>(null);

  // Ask the browser to keep this game's save even when the phone is low on storage.
  useEffect(() => requestPersistentStorage(), []);

  // Time away (app closed, or suspended in the background): idle gains, background combat and the
  // away report. Runs on start, when the app comes back to the foreground, and whenever the tick finds
  // a gap (playtest: time spent with the app in the background was simply lost, and no report showed).
  useEffect(() => {
    setGame((prev) => {
      const { next, summary } = catchUpTimeAway(prev, Date.now(), runCombatRound);
      if (summary) awaySummaryRef.current = summary;
      return next;
    });
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      setGame((prev) => {
        if (Date.now() - prev.lastTickAt < 20_000) return prev;
        const { next, summary } = catchUpTimeAway(prev, Date.now(), runCombatRound);
        if (summary) awaySummaryRef.current = summary;
        return next;
      });
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, []);

  // The story calls its people: a companion the main story brings in reaches the Mountain Gate as soon as the
  // scene that introduces her has been read, never on the visitor timer (playtest). data/companionsRoster.ts.
  useEffect(() => {
    setGame((prev) => {
      if (!prev.protagonist.customized) return prev;
      const next = admitStoryCompanions(prev);
      if (next === prev) return prev;
      const come = prev.companions.filter((c) => next.gateArrivals?.[c.id] != null && prev.gateArrivals?.[c.id] == null);
      return { ...next, log: come.reduce((log, c) => appendLog(log, prev.day, `${c.name} has arrived at the Mountain Gate.`), prev.log) };
    });
  }, [game.storyChapterIndex, game.storyBeatIndex, game.realmIndex, game.storyBeatsSeen?.length, game.buildings, game.realmStatus]);

  // Real-time 1-second Idle Tick (Qi, Stones, Gathering Progress & 10s Steward Pulse)
  useEffect(() => {
    let secCount = 0;
    const id = window.setInterval(() => {
      // In the background nothing needs drawing: skip the tick (the time is caught up on return).
      if (document.hidden) return;
      secCount += 1;
      const runSteward = secCount % 10 === 0;
      const tickNow = Date.now();
      setGame((prev) => {
        // Before the tale begins (the creator still open on a new game) nothing runs: the realm stood at its peak and
        // Meditation at Lv.3 before the first task. The clock still moves, so that time is not paid on "Begin Story".
        if (!prev.protagonist.customized) return { ...prev, lastTickAt: tickNow };
        // A long gap (timers paused in the background): catch up the real time away instead.
        if (tickNow - prev.lastTickAt >= 20_000) {
          const { next, summary } = catchUpTimeAway(prev, tickNow, runCombatRound);
          if (summary) awaySummaryRef.current = summary;
          return next;
        }
        const stepMs = tickStepMs(prev.lastTickAt, tickNow);
        const rates = calculateEconomyRates(prev);
        const nextStones = prev.stones + (rates.stonesPerSec * stepMs) / 1000;
        const baseTick: GameState = {
          ...prev,
          stones: nextStones,
          techniqueMastery: addTechniqueMastery(prev, stepMs / 1000),
          // Never back in time: with the clock set back an hour and then right again, that hour was paid twice.
          lastTickAt: Math.max(prev.lastTickAt, tickNow),
        };
        // Life skills, then Phase 8 cultivation (idle Qi, layer-ups, seclusion, acupoints, toxicity).
        // What the second brought in counts toward each item's lore (game/itemTally.ts).
        const ticked = tallyGains(
          prev,
          stepTravel(
            completeFinishedJobs(
              stepGateVisitors(stepCultivation(stepGatheringAndStewards(baseTick, stepMs, runSteward), stepMs, tickNow), tickNow),
              tickNow
            ),
            tickNow
          )
        );
        // Court patronage (deliveries and troubles run on the wall clock): every ten seconds is plenty.
        // The Throne's daily audience runs on the local date (game/throne.ts).
        return runSteward ? stepThrone(stepVentures(ticked, tickNow), tickNow) : ticked;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const latestGameRef = useRef(game);
  latestGameRef.current = game;
  // The loot feed shows how many of an item you now hold, and finished crafts fly into it.
  useEffect(() => {
    setLootCountResolver((name) => heldCountByName(latestGameRef.current, name));
    setCraftLootListener((job, qty, gear, failed) => emitCraftLoot(job, qty, gear, failed));
    return () => {
      setLootCountResolver(null);
      setCraftLootListener(null);
    };
  }, []);
  const lastSaveAtRef = useRef(0);
  const SAVE_EVERY_MS = 15_000;
  useEffect(() => {
    const now = Date.now();
    const elapsed = now - lastSaveAtRef.current;
    // Every 15 s (the save is about 900 KB of text: every 5 s cost the phone a 45 ms hitch each time; perf audit,
    // Dec 2026), and always when the app goes to the background (below).
    if (elapsed >= SAVE_EVERY_MS) {
      lastSaveAtRef.current = now;
      saveState(game);
      return;
    }
    const timer = window.setTimeout(() => {
      lastSaveAtRef.current = Date.now();
      saveState(latestGameRef.current);
    }, Math.max(900, SAVE_EVERY_MS - elapsed));
    return () => window.clearTimeout(timer);
  }, [game]);

  useEffect(() => {
    const flush = () => saveState(latestGameRef.current);
    const onVis = () => {
      if (document.visibilityState === "hidden") flush();
    };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVis);
      flush();
    };
  }, []);

  // Occasional Spontaneous Living Sect / Inner Court Pulse events (checked every 2 min, 4-minute minimum cooldown, max 1 waiting)
  useEffect(() => {
    const id = window.setInterval(() => {
      setGame((prev) => {
        if (!prev.protagonist.customized) return prev;
        // No whispers before the tale opens the Living Pulse (they would wait where you can't reach them).
        if (!featureOpen(prev, "pulse")) return prev;
        const unresolved = prev.livingEvents.filter((e) => !e.resolved).length;
        if (unresolved >= SOCIAL_PACING.maxWaitingWhispers) return prev;
        const now = Date.now();
        // A couple of court whispers per real day, a few hours apart (see socialClock).
        if (!canAutoWhisper(prev, now)) return prev;
        if (prev.lastPulseAt && now - prev.lastPulseAt < 3 * 3600_000) return prev;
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
          ...countSocial(prev, "whisper", now),
          lastPulseAt: now,
          livingEvents: [ev, ...prev.livingEvents].slice(0, 10),
        };
      });
    }, 120000);
    return () => window.clearInterval(id);
  }, []);

  // Someone comes to you (game/callings.ts): to a craft you let lie, to walk with you, with the court's unread notes,
  // or with a word on your record. A few a day, an hour or more apart, never while a visit waits.
  useEffect(() => {
    const tick = () =>
      setGame((prev) => {
        if (!prev.protagonist.customized || prev.pendingVisit) return prev;
        const seeded = seedCallings(prev);
        const call = nextCalling(seeded);
        return call ? arriveCalling(seeded, call) : seeded;
      });
    const first = window.setTimeout(tick, 45_000);
    const id = window.setInterval(tick, 150_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  // Under your shadow (game/shadow.ts): a threat to someone you protect, every few hours; unanswered, it passes.
  useEffect(() => {
    const tick = () =>
      setGame((prev) => {
        if (!prev.protagonist.customized) return prev;
        const now = Date.now();
        // The days' standing work first (the hearts you guide, the Inner Pavilion's burners, the Shadow Hall's
        // informants), then what became of a threat left waiting.
        const after = expireThreat(stepNetwork(stepPavilion(stepHeartPaths(prev, now), now), now), now);
        const t = nextThreat(after, now);
        return t ? arriveThreat(after, t) : after;
      });
    const first = window.setTimeout(tick, 60_000);
    const id = window.setInterval(tick, 180_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  // Proactive Companion Reach-Outs (every 3 min check, with a 4-minute minimum cooldown so it feels organic)
  useEffect(() => {
    const id = window.setInterval(() => {
      setGame((prev) => {
        if (!prev.protagonist.customized) return prev;
        // One unread per companion (the generator skips anyone who already has one).
        const now = Date.now();
        // A few messages per real day, hours apart (see socialClock).
        if (!canMessage(prev, now)) return prev;
        // One visit at a time: the next waits until you've answered this one.
        if (prev.pendingVisit) return prev;
        // Never "seek you out" while you're already with her (it would land in the open chat).
        const withHer = openCompanionRef.current;
        const reach = generateProactiveReachOut(
          withHer ? { ...prev, unreadCompanionIds: [withHer, ...(prev.unreadCompanionIds ?? [])] } : prev
        );
        if (!reach) return prev;
        // Never drop a note into the conversation the player is reading right now (it would land
        // between a talk's line and the reply); she will write again later.
        if (reach.companionId === activeChatRef.current) return prev;
        const comp = prev.companions.find((c) => c.id === reach.companionId);
        if (!comp) return prev;
        // Her dream's notes and a sovereign's letters wait in Journal › Messages (and on her page), not as a pop-up.
        if (reach.dream) {
          const filed = {
            ...countSocial(prev, "message", now),
            lastReachOutAt: now,
            visitLog: { ...(prev.visitLog ?? {}), [reach.companionId]: [...(prev.visitLog?.[reach.companionId] ?? []), { text: reach.text, thought: reach.innerThought, at: now }].slice(-30) },
          };
          return addToInbox(filed, { kind: reach.dream, companionId: reach.companionId, text: reach.text, thought: reach.innerThought, at: now });
        }
        // The visit arrives as its own card (VisitCard), not inside her chat log; answering
        // the card files it into her history. (No chime: the card is notice enough.)
        return {
          ...countSocial(prev, "message", now),
          lastReachOutAt: now,
          pendingVisit: { companionId: reach.companionId, text: reach.text, thought: reach.innerThought, at: now },
          log: appendLog(
            prev.log,
            prev.day,
            `${reach.companionName} sought you out at your abode.`
          ),
        };
      });
    }, 180000);
    return () => window.clearInterval(id);
  }, []);

  // Gentle Mountain Rumor dispatches every 3 minutes (never interrupts via auto-popup)
  useEffect(() => {
    const id = window.setInterval(() => {
      setGame((prev) => {
        if (!prev.protagonist.customized) return prev;
        // One waiting at a time, a couple a day (see socialClock).
        if ((prev.pendingDispatches?.length ?? 0) >= SOCIAL_PACING.maxWaitingRumors) return prev;
        if (!canRumor(prev)) return prev;
        const ev = pickEligibleDispatch(prev);
        if (!ev) return prev;
        return {
          ...countSocial(prev, "rumor"),
          pendingDispatches: [...(prev.pendingDispatches ?? []), ev],
        };
      });
    }, 180000);
    return () => window.clearInterval(id);
  }, []);

  // The story slip fades away by itself after 6.5 s (the story tile keeps glowing).
  useEffect(() => {
    if (!storyFlash) return;
    const id = window.setTimeout(() => setStoryFlash(null), 6500);
    return () => window.clearTimeout(id);
  }, [storyFlash]);

  const realm = REALMS[game.realmIndex] ?? REALMS[0];
  const alignment = useMemo(
    () => getAlignment(game.righteous, game.demon),
    [game.righteous, game.demon]
  );
  const publicTitle = useMemo(() => getPublicFameTitle(game), [game]);
  const economy = useMemo(() => calculateEconomyRates(game), [game]);

  const protagonistPortraitUrl = getProtagonistPortraitUrl(
    economy.costume.id,
    game.protagonist.poseId
  );

  // A story goal that asks for fresh progress counts from where you stood when its scene began (storyQuests.ts).
  useEffect(() => {
    setGame((prev) => {
      const rates = calculateEconomyRates(prev);
      return syncStoryBase(prev, rates.playerPower, rates.stonesPerSec);
    });
  }, [game.storyChapterIndex, game.storyBeatIndex, game.samsaraCount]);

  // The main story waits for the player to read on (the story tile glows); when a scene becomes
  // ready, a slip says so once, on whichever screen the player is on, and opens the story scroll.
  const storyReadyNotified = useRef<string | null>(getPref("storyFlashFor") || null);
  // While a scene waits to be read on, the Cultivate tab says so (the slip lapses after 6.5 s; away from the Abode
  // nothing else pointed back to the tale).
  const storyWaits = useMemo(() => {
    const bt = MAIN_STORY_CHAPTERS[game.storyChapterIndex]?.beats[game.storyBeatIndex];
    return Boolean(bt && game.protagonist.customized && evaluateStoryObjective(bt, game, economy.playerPower).met);
  }, [game, economy.playerPower]);
  useEffect(() => {
    const ch = MAIN_STORY_CHAPTERS[game.storyChapterIndex];
    const bt = ch?.beats[game.storyBeatIndex];
    if (!ch || !bt) return;
    if (storyReadyNotified.current === bt.id) return;
    if (!evaluateStoryObjective(bt, game, economy.playerPower).met) return;
    storyReadyNotified.current = bt.id;
    setPref("storyFlashFor", bt.id);
    sound.message();
    setStoryFlash({
      title: bt.title,
      chapterTitle: ch.title,
      text: beatNarration(bt, game.storyFlags, game),
      rewardLine: "",
    });
  }, [
    game.storyChapterIndex,
    game.storyBeatIndex,
    game.realmIndex,
    game.counters,
    game.buildings,
    game.companions,
    game.realmStatus,
    game.inventoryGear.length,
    game.skillXp,
    // Phase 8 story objectives: layers (qi), acupoints & heart demons (cultivation), flags.
    game.qi,
    game.cultivation,
    game.storyFlags,
    economy.playerPower,
  ]);

  const toggleSound = () => {
    const next = !muted;
    sound.muted = next;
    setMuted(next);
    setPref("muted", next);
  };

  // Jumps asked for from deep inside a sheet (utils/windowNav › requestJump).
  const jumpRef = useRef<(target: JumpTarget, subTab?: string) => void>(() => {});
  useEffect(() => onJumpRequest((tab, sub) => jumpRef.current(tab as JumpTarget, sub)), []);
  const [shutNote, setShutNote] = useState<string | null>(null);
  const shutTimer = useRef<number | undefined>(undefined);
  const showShutNote = (text: string) => {
    setShutNote(text);
    window.clearTimeout(shutTimer.current);
    shutTimer.current = window.setTimeout(() => setShutNote(null), 2600);
  };
  // Dev only: jump anywhere from a test script (window.__daoJump("sect", "compendium")).
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    (window as unknown as { __daoJump?: unknown }).__daoJump = (t: JumpTarget, s?: string) => jumpRef.current(t, s);
  }, []);
  const handleActionJump = (target: JumpTarget, subTab?: string) => {
    // Any navigation closes an in-place skill sheet.
    setSkillSheet(null);
    let tab: JumpTarget = target;
    let sub = subTab;
    // Backward-compatible routes for screens that moved in the redesign.
    // Gate visitors live at the Grand Gate on the Sect map (one home per system).
    if (tab === "companions" && sub === "visitors") {
      tab = "sect";
      sub = "gate";
    }
    if (tab === "companions" && sub === "domains") {
      tab = "sovereigns";
      sub = undefined;
    }
    if (tab === "cultivate" && sub === "quests") {
      tab = "journal";
      sub = "path";
    } else if (tab === "cultivate" && sub === "mandates") {
      tab = "journal";
    } else if (tab === "cultivate" && (sub === "skills" || sub === "techniques")) {
      tab = "character";
    } else if (tab === "character" && sub === "unlocks") {
      tab = "journal";
    }
    // The Bestiary, the Collection and the Lore live in the Archive Pavilion in the Sect (not the Journal).
    if ((tab === "journal" || tab === "character") && (sub === "bestiary" || sub === "collection" || sub === "lore" || sub === "archive")) {
      tab = "sect";
      sub = sub === "lore" || sub === "archive" ? "compendium" : sub;
    } else if (tab === "expeditions" && sub === "fame") {
      tab = "character";
      sub = "hero";
    } else if (tab === "expeditions" && (sub === "raids" || sub?.startsWith("court:"))) {
      // The campaigns and the sovereigns' courts have a tab of their own (owner, Dec 2026).
      tab = "sovereigns";
      sub = sub === "raids" ? undefined : sub;
    }
    // The spirit root: the Path, with its choice open while the root still waits to be chosen.
    let openRoot = false;
    if (tab === "cultivate" && sub === "root") {
      sub = "path";
      openRoot = game.cultivation.rootChoicePending === true;
    }
    // The Samsara Wheel is a window of its own (the menu's, opened by the tale in a story-led game).
    if (tab === "journal" && sub === "samsara") {
      if (featureOpen(game, "samsara")) setSamsaraOpen(true);
      return;
    }
    // A place the tale hasn't opened yet (a story-led game) stays shut, with a short note of when it opens
    // (owner, Dec 2026: a tap that did nothing read as broken).
    if (game.storyLed && !placeOpen(game, tab, sub)) {
      const when = placeOpensWith(game, tab, sub);
      // Within the chapter you are in, name the scene that opens it (“opens in Chapter I” read wrong in Chapter I).
      const here = when && when.chapter === game.storyChapterIndex + 1;
      showShutNote(when ? (here ? `${when.label} · opens with ‘${when.title}’` : `${when.label} · opens in Chapter ${roman(when.chapter)}`) : "Opens later in the tale");
      return;
    }
    if (openRoot) setRootOpen(true);
    setMenuOpen(false);
    // The Chronicle is a full page: left open, it covered the place a “Go there ›” sent you to.
    setChronicleOpen(false);
    if (tab === "journal") {
      setJournalTab(JOURNAL_TABS.includes(sub as JournalTab) ? (sub as JournalTab) : "path");
      setJournalOpen(true);
      return;
    }
    setJournalOpen(false);
    setCurrentTab(tab);
    if (tab === "cultivate" && sub && (CULTIVATE_SUBVIEWS as string[]).includes(sub)) {
      setCultivateSubView(sub as CultivateSubView);
    } else if (tab === "character" && sub) {
      const view = normalizeCharacterSubView(sub);
      if (view) setCharacterSubView(view);
      if (view === "life") {
        const skill = sub.startsWith("life:") ? (sub.slice(5) as IdleSkillId) : null;
        setLifeSkillOpen(skill && SKILL_DEFS[skill] ? skill : null);
      }
    } else if (tab === "sect" && sub === "throne") {
      // The Hall of the Sovereign: the sect map, with its sheet open.
      setSectSubView("city");
      setThroneOpen(true);
    } else if (tab === "sect" && sub) {
      // "gather:mining", "training:temper": a hall opened on one of its skills or tabs (skillPlaces.ts).
      const [view, inner] = sub.split(":");
      setSectSubView(view as SectSubView);
      setSectInnerReq(inner ?? null);
    } else if (tab === "sovereigns" && sub?.startsWith("page:")) {
      // A sovereign's own page (her story, her Concord), e.g. from a Gallery album.
      setRealmHallOpen(null);
      setRealmPageId(sub.slice(5));
    } else if (tab === "sovereigns") {
      setRealmPageId(null);
      const realmId = sub?.startsWith("court:") ? sub.slice(6) : null;
      if (realmId && domainStage(game, realmId)) openRealmHall(realmId);
      else setRealmHallOpen(null);
    } else if (tab === "expeditions" && sub) {
      setExpSubView(sub as ExpSubView);
    } else if (tab === "companions") {
      if (sub?.startsWith("page:")) {
        // Her page, on its first tab (her story), e.g. from a Gallery album.
        setCompSubTab("roster");
        setCompanionPageId(sub.slice(5));
      } else if (sub?.startsWith("quest:")) {
        // A companion's request: open her page on the Quests tab.
        setCompSubTab("roster");
        setCompanionPageTabReq("quests");
        setCompanionPageId(sub.slice(6));
      } else if (sub === "pavilion" || sub === "pulse") {
        setCompSubTab(sub);
      } else {
        setCompSubTab("roster");
        if (sub === "visitors" || sub === "active" || sub === "upcoming" || sub === "domains") {
          setCompRosterFilter(sub);
        }
      }
    }
  };

  // Story-led games (game/storyUnlocks.ts): which bottom tabs stand, and which glow while their new scene's task is open.
  const navOpen = useMemo(
    () => Object.fromEntries(MAIN_TABS.map((t) => [t, tabOpen(game, t)])) as Record<TabId, boolean>,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [game.storyLed, game.storyChapterIndex, game.storyBeatIndex]
  );
  const storyBeatNow = MAIN_STORY_CHAPTERS[game.storyChapterIndex]?.beats[game.storyBeatIndex];
  const storyBeatDone = storyBeatNow ? evaluateStoryObjective(storyBeatNow, game, economy.playerPower).conditions.every((c) => c.met) : true;
  const navFresh = useMemo(() => (game.storyLed ? freshTabs(storyBeatNow, storyBeatDone) : new Set<TabId>()), [game.storyLed, storyBeatNow, storyBeatDone]);
  // A tab the tale hasn't reached (a link from elsewhere) shows the Abode instead.
  useEffect(() => {
    if (!navOpen[currentTab]) setCurrentTab("cultivate");
  }, [navOpen, currentTab]);

  const handleSelectTab = (tab: TabId) => {
    setJournalOpen(false);
    setMenuOpen(false);
    // The bottom bar opens an area's main page (the sect map, the world map, the roster…), not the
    // last page visited inside it (playtest, Nov 2026).
    if (tab === "cultivate") setCultivateSubView("abode");
    if (tab === "sect") setSectSubView("city");
    if (tab === "expeditions") setExpSubView("world");
    if (tab === "sovereigns") {
      setRealmHallOpen(null);
      setRealmPageId(null);
    }
    if (tab === "companions") {
      setCompSubTab("roster");
      setCompanionPageId(null);
    }
    if (tab === "character") {
      setCharacterSubView("hero");
      setLifeSkillOpen(null);
    }
    setCurrentTab(tab);
  };

  const arrivedVisitorsCount = useMemo(
    () =>
      game.companions.filter(
        (c) =>
          getCompanionArrivalInfo(
            c,
            game.buildings,
            game.realmIndex,
            game.realmStatus,
            game.gateArrivals ?? {}
          ).arrived
      ).length,
    [game.companions, game.buildings, game.realmIndex, game.realmStatus, game.gateArrivals]
  );

  // --- Cultivation Actions & Spirit Walk ---
  // Active cultivation: every meditation is a short qi-meter minigame.
  // A hit gives +activeBonus Qi (more for a perfect release); a miss still gives base Qi.
  const handleMeditate = () => {
    if (minigame || inSeclusion(game)) return;
    setMinigame({
      id: "cultivate",
      title: "Meditate",
      bonusLabel: `+${Math.round(ACTION_TUNING.activeBonus * 100)}% Qi from this meditation`,
      params: { difficulty: Math.min(0.8, game.realmIndex * 0.06) },
      autoCloseMs: 1100,
      onDone: (result) => {
        if (result.detail === "Cancelled") return;
        const mult = result.success
          ? 1 +
            ACTION_TUNING.activeBonus +
            (result.quality > 0.9 ? ACTION_TUNING.meditatePerfectExtra : 0)
          : 1;
        applyMeditation(mult);
        // Phase 7: every meditation also trains the Meditation skill.
        setGame((prev) => {
          const next = meditationTapXp(prev, result.success, result.quality);
          // Phase 8: perfect releases strengthen your foundation.
          return result.success && result.quality > 0.9 ? recordPerfectMeditation(next) : next;
        });
      },
    });
  };

  /** Phase 8: live Breathing Rhythm meditation (bonus Qi for keeping the rhythm). */
  const handleBreathe = () => {
    if (minigame || inSeclusion(game)) return;
    setMinigame({
      id: "breath",
      title: "Breathing Rhythm",
      bonusLabel: `up to +${Math.round(CULTIVATION_TUNING.breathBonus * 100)}% Qi from this meditation`,
      params: { difficulty: Math.min(0.8, game.realmIndex * 0.06) },
      autoCloseMs: 1300,
      onDone: (result) => {
        if (result.detail === "Cancelled") return;
        const q = Math.max(0, Math.min(1, result.quality));
        applyMeditation(result.success ? 1 + CULTIVATION_TUNING.breathBonus * q : 1);
        setGame((prev) => {
          const next = meditationTapXp(prev, result.success, q);
          return result.success && q > 0.9 ? recordPerfectMeditation(next) : next;
        });
      },
    });
  };

  /** Phase 8: Dao Comprehension (connect the constellation). */
  const handleComprehend = () => {
    if (minigame || !comprehendReady(game) || inSeclusion(game)) return;
    setMinigame({
      id: "comprehend",
      title: "Ponder the Dao",
      bonusLabel: "Comprehension and a chance of Dao Insight",
      params: { difficulty: Math.min(0.9, 0.15 + game.realmIndex * 0.05) },
      onDone: (result) => {
        if (result.detail === "Cancelled") return;
        deepActions.comprehend(result.success, result.quality);
      },
    });
  };

  /** Live gathering: a short minigame for the running gathering action. */
  const openLiveGather = (skill: GatheringSkillId) => {
    if (minigame || inSeclusion(game)) return;
    const def = SKILL_DEFS[skill];
    const id = (def.minigame ?? "mine") as MinigameId;
    const lvl = levelForXp(game.skillXp[skill] ?? 0);
    setMinigame({
      id,
      title: `${def.verb}: live`,
      bonusLabel: "an instant haul of materials and XP",
      params: { difficulty: Math.min(0.7, 0.15 + lvl / 200) },
      onDone: (result) => {
        if (result.success) lifeActions.liveGather(result.quality);
      },
    });
  };

  const applyMeditation = (focusMult: number) => {
    sound.meditate();
    setGame((prev) => {
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const rates = calculateEconomyRates(prev);
      const isCrit = Math.random() < rates.skillBonuses.tapCritChance;
      const qiGain = Math.round((isCrit ? rates.tapQi * 3 : rates.tapQi) * focusMult);
      const foundStones = Math.random() < 0.25 ? 2 : 0;
      const nextMeditates = (prev.counters?.meditates ?? 0) + 1;
      queueRewardBurst("qi", qiGain, 0);
      queueRewardBurst("stones", foundStones, 100);

      let nextPending = prev.pendingDispatches ?? [];
      let storyNote = "";
      let rumorCounted = false;
      if (
        prev.protagonist.customized &&
        nextMeditates >= 4 &&
        nextPending.length < 1 &&
        canRumor(prev) &&
        Math.random() < 0.04
      ) {
        const ev = pickEligibleDispatch(prev);
        if (ev) {
          nextPending = [...nextPending, ev];
          rumorCounted = true;
          storyNote = ` Mid-meditation resonance stirred a sect rumor (${ev.title}).`;
        }
      }

      return {
        ...prev,
        ...qiGainFields(prev, qiGain),
        stones: prev.stones + foundStones,
        pendingDispatches: nextPending,
        ...(rumorCounted ? { socialDay: countSocial(prev, "rumor").socialDay } : {}),
        counters: {
          ...prev.counters,
          meditates: nextMeditates,
        },
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "meditate", 1),
        log:
          isCrit || storyNote
            ? appendLog(
                prev.log,
                prev.day,
                `${
                  isCrit
                    ? `Epiphany! Lotus focus tripled your Qi gain (+${qiGain}).`
                    : `Meditation gathered +${qiGain} Qi.`
                }${storyNote}`
              )
            : prev.log,
      };
    });
  };

  const computeBaseBreakChance = (g: GameState): number => {
    const rates = calculateEconomyRates(g);
    const tech = TECHNIQUES.find((t) => t.id === g.activeTechniqueId) ?? TECHNIQUES[0];
    // Not capped here: the cap applies to the final chance, and a surplus makes a flawless breakthrough.
    return (
      BREAKTHROUGH_TUNING.baseChance +
        Math.min(BREAKTHROUGH_TUNING.itemBonusCap, g.breakBonus) +
        (g.breakPity ?? 0) +
        tech.breakBonus +
        rates.blessing.breakBonus +
        rates.skillBonuses.breakBonus +
        rates.domainBonuses.breakBonus +
        rates.protoGearBonus.breakBonus +
        rates.lifeBonuses.breakBonus +
        // Phase 8: foundation, Dao Heart, toxicity, core grade… minus the realm's difficulty.
        cultivationBreakModifier(g, g.realmIndex + 1)
    );
  };

  /** Opens the full-screen breakthrough event (requirements → challenge → result). */
  const handleBreakthrough = () => {
    if (game.realmIndex >= REALMS.length - 1) return;
    const held = breakthroughHeld(game);
    if (held) {
      showShutNote(`Breakthrough · opens with ‘${held}’`);
      return;
    }
    setBreakthroughOpen(true);
  };

  /** Rolls the breakthrough using the challenge performance and applies the outcome. */
  const performBreakthrough = (
    perf: BreakthroughPerformance
  ): BreakthroughOutcome | null => {
    const check = checkBreakthrough(game);
    if (!check.ready) return null;
    const r = REALMS[game.realmIndex] ?? REALMS[0];
    const rates = calculateEconomyRates(game);
    const chance = finalBreakthroughChance(
      computeBaseBreakChance(game),
      perf.blocked,
      perf.missed,
      perf.skipped,
      perf.heart ? heartOutcomeChance(perf.heart) : 0
    );
    const cleanTrib = !perf.skipped && perf.missed === 0 && perf.blocked > 0;
    const succeeded = Math.random() * 100 < chance;
    // A surplus well past the cap: a flawless breakthrough, worth a little more Insight.
    const flawless =
      succeeded &&
      rawBreakthroughChance(computeBaseBreakChance(game), perf.blocked, perf.missed, perf.skipped, perf.heart ? heartOutcomeChance(perf.heart) : 0) >=
        BREAKTHROUGH_TUNING.maxChance + BREAKTHROUGH_TUNING.flawlessMargin;
    const insightGain = 2 + (flawless ? BREAKTHROUGH_TUNING.flawlessInsight : 0);
    const qiLostPct = succeeded
      ? 0
      : Math.round(
          ((game.qi - afterBreakthroughFailure(game, perf.heart ?? null).qi) / Math.max(1, realmQiTotal(game.realmIndex))) * 100
        );
    // Items are only used up when the breakthrough succeeds (a failure already costs Qi + an injury).
    const paid = consumeBreakthroughItems(game, check);
    const nextPills = paid.pills;
    const nextHerbs = paid.herbs;
    const nextScrolls = paid.scrolls;
    const injuryMs = Math.round(injuryDurationMs(game.realmIndex) * (1 - rates.lifeBonuses.injuryReduce));

    if (succeeded) {
      sound.breakthrough();
      queueRewardBurst("insight", insightGain, 120);
      const nextRealmIdx = game.realmIndex + 1;
      const nextRealm = REALMS[nextRealmIdx];
      setGame((prev) => {
        const nextDay = prev.day + 3;
        const nextState: GameState = {
          ...prev,
          realmIndex: nextRealmIdx,
          qi: 0,
          pills: nextPills,
          herbs: nextHerbs,
          scrolls: nextScrolls,
          breakBonus: 0,
          breakPity: 0,
          insightPoints: prev.insightPoints + insightGain,
          day: nextDay,
          fame: {
            ...prev.fame,
            renown: prev.fame.renown + Math.round(5 * rates.skillBonuses.fameMult),
            influence: prev.fame.influence + Math.round(3 * rates.skillBonuses.fameMult),
          },
          companions: prev.companions.map((c) => {
            const updated = {
              ...c,
              awe: clampStat(c.awe + 8),
            };
            updated.romanceStage = computeRomanceStage(updated);
            return updated;
          }),
          log: appendLog(
            prev.log,
            nextDay,
            flawless
              ? `A flawless breakthrough! Heaven bows as you rise to ${nextRealm.name} (+${insightGain} Dao Insight).`
              : `Heaven & Earth tremble! You broke through to ${nextRealm.name} (+${insightGain} Dao Insight).`
          ),
        };
        if ((nextState.pendingDispatches?.length ?? 0) < SOCIAL_PACING.maxWaitingRumors && canRumor(nextState)) {
          const ev = pickEligibleDispatch(nextState);
          if (ev) {
            nextState.pendingDispatches = [...(nextState.pendingDispatches ?? []), ev];
            nextState.socialDay = countSocial(nextState, "rumor").socialDay;
          }
        }
        // Phase 8: dantian reserve pours in, Golden Core grade, heart demon, Dao Heart.
        // The people closest to you notice (Living Together reactions).
        return queueReactions(
          afterBreakthroughSuccess(nextState, { targetRealm: nextRealmIdx, clean: cleanTrib, heart: perf.heart ?? null }),
          "breakthrough"
        );
      });
    } else {
      sound.backlash();
      setGame((prev) => {
        const nextDay = prev.day + 1;
        const failed = queueReactions(afterBreakthroughFailure(prev, perf.heart ?? null), "breakthroughFailed");
        return {
          ...failed,
          // Remembered by the story: some talks recall the night a breakthrough went wrong.
          storyFlags: failed.storyFlags.includes("breakthrough_failed") ? failed.storyFlags : [...failed.storyFlags, "breakthrough_failed"],
          injuryUntil: Date.now() + injuryMs,
          // The next attempt is steadier for this one (until a success).
          breakPity: Math.min(BREAKTHROUGH_TUNING.pityMax, (prev.breakPity ?? 0) + BREAKTHROUGH_TUNING.pityPerFail),
          day: nextDay,
          log: appendLog(
            prev.log,
            nextDay,
            `Qi backlash! The breakthrough failed and left you injured (${formatDuration(injuryMs)}).`
          ),
        };
      });
    }
    const predictedCore =
      succeeded && game.realmIndex + 1 === 5 && game.cultivation.coreGrade === 0
        ? Math.max(
            1,
            Math.min(
              9,
              Math.round(foundationScore(game) / CULTIVATION_TUNING.coreGradeDiv) + (cleanTrib ? 1 : 0) + (perf.heart === "win" ? 1 : 0)
            )
          )
        : 0;
    return {
      success: succeeded,
      chance,
      fromRealmIndex: game.realmIndex,
      targetRealmIndex: game.realmIndex + 1,
      injuryMs,
      qiKeptPct: Math.round(BREAKTHROUGH_TUNING.failQiKeep * 100),
      heart: perf.heart ?? null,
      coreGrade: predictedCore,
      failLayer: CULTIVATION_TUNING.failLayer,
      qiLostPct,
      flawless,
      pityNext: succeeded ? 0 : Math.min(BREAKTHROUGH_TUNING.pityMax, (game.breakPity ?? 0) + BREAKTHROUGH_TUNING.pityPerFail),
    };
  };

  // --- Fate Encounters ---
  const handleSeekFate = () => {
    if (game.activeEvent) return;
    // Three draws, one returning every few hours (game/fateCharges.ts).
    if (fateCharges(game).have <= 0) return;
    setFateError(null);
    // Something you haven't seen lately, and nothing that no longer fits the story.
    const pool = ENCOUNTERS.filter((e) => encounterFits(e, game));
    const chosen = pickFresh(pool, (e) => `fate:${e.title}`, game.recentEventIds, 12) ?? ENCOUNTERS[0];
    setGame((prev) => ({ ...spendFate(prev), activeEvent: chosen, recentEventIds: remember(prev.recentEventIds, `fate:${chosen.title}`) }));
  };

  const handleWeaveDynamicFate = async () => {
    if (game.activeEvent || isGeneratingFate || fateCharges(game).have <= 0) return;
    setIsGeneratingFate(true);
    setFateError(null);
    try {
      const response = await aiFetch("/api/encounter/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          realmName: realm.name,
          maxQi: realm.maxQi,
          alignmentLabel: alignment.label,
          righteous: game.righteous,
          demon: game.demon,
          day: game.day,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Failed to weave fate encounter.");
      }
      setGame((prev) => ({
        ...spendFate(prev),
        activeEvent: {
          title: data.title,
          text: data.text,
          choices: data.choices,
          isDynamic: true,
        },
      }));
    } catch (err: unknown) {
      setFateError(
        err instanceof Error ? err.message : "Could not weave dynamic encounter."
      );
    } finally {
      setIsGeneratingFate(false);
    }
  };

  // --- Sect Buildings, Farm & Alchemy ---
  const openStationFocus = (station: JobStation, jobId?: string) => {
    if (minigame) return;
    const job = jobId ? (game.jobs ?? []).find((j) => j.id === jobId) : getJob(game, station);
    if (!job || job.focused) return;
    setMinigame({
      id: STATION_MINIGAME[station],
      title: station === "build" ? `Reinforce: ${job.label}` : `Focus: ${job.label}`,
      bonusLabel: `+${Math.round(ACTION_TUNING.activeBonus * 100)}% speed on this job`,
      params: STATION_MINIGAME[station] === "craft" ? craftParamsForJob(job) : { difficulty: 0.3 },
      onDone: (result) => handleFocusJob(station, result.success, job.id),
    });
  };

  /** Active mode: winning a station's minigame speeds up its running job once. */
  const handleTapPlot = (index: number) => {
    const now = Date.now();
    const tapped = game.plots[index];
    if (tapped?.crop && now < tapped.endTime && !tapped.watered) {
      openGardenTend();
      return;
    }
    setGame((prev) => {
      const plot = prev.plots[index];
      if (!plot) return prev;
      const rates = calculateEconomyRates(prev);
      const terraceLvl = prev.buildings.herb_terrace ?? 0;

      if (!plot.crop) {
        const key = prev.selectedSeed;
        if (!plotOpen(index, terraceLvl)) {
          return {
            ...prev,
            log: appendLog(prev.log, prev.day, `Plot ${index + 1} is still overgrown: restore the Herb Terrace to Lv.${plotUnlockTerrace(index)} to clear it.`),
          };
        }
        if (!canPlantCrop(prev, key)) {
          return {
            ...prev,
            log: appendLog(prev.log, prev.day, `${CROPS[key].name} needs Farming Lv.${CROPS[key].reqLevel}.`),
          };
        }
        if ((prev.seeds[key] ?? 0) <= 0) {
          return {
            ...prev,
            log: appendLog(prev.log, prev.day, `Out of ${CROPS[key].name} seeds.`),
          };
        }
        const growDuration = Math.round(CROPS[key].time * rates.growTimeMult);
        const nextPlots = prev.plots.map((p, i) =>
          i === index
            ? { crop: key, watered: false, endTime: now + growDuration, level: p.level ?? 0 }
            : p
        );
        return {
          ...prev,
          seeds: { ...prev.seeds, [key]: (prev.seeds[key] ?? 0) - 1 },
          plots: nextPlots,
        };
      }

      if (now >= plot.endTime) {
        sound.harvest();
        const harvested = plot.crop;
        const doubleChance = Math.min(
          0.95,
          0.25 + terraceLvl * 0.12 + rates.skillBonuses.doubleHarvestBonus
        );
        const res = harvestPlot(plot, terraceLvl, doubleChance);
        const yieldCount = res?.herbs ?? 1;
        const seedBack = res?.seedBack ?? 0;
        queueRewardBurst("herbs", yieldCount, 0);
        const nextPlots = prev.plots.map((p, i) => (i === index ? emptyPlot(p) : p));
        const trained = gainFarmingHarvest(prev, [{ crop: harvested, grade: res?.grade }]);
        // Hand harvests count toward the herb's lore (game/itemTally.ts).
        const tally = { ...(prev.itemTally ?? {}), [`crop:${harvested}`]: (prev.itemTally?.[`crop:${harvested}`] ?? 0) + yieldCount };
        return {
          ...trained,
          itemTally: tally,
          herbs: {
            ...prev.herbs,
            [harvested]: (prev.herbs[harvested] ?? 0) + yieldCount,
          },
          seeds: { ...prev.seeds, [harvested]: (prev.seeds[harvested] ?? 0) + seedBack },
          righteous: prev.righteous + (harvested === "lotus" ? 2 : 0),
          demon: prev.demon + (harvested === "orchid" ? 2 : 0),
          plots: nextPlots,
          counters: {
            ...prev.counters,
            harvested: (prev.counters?.harvested ?? 0) + 1,
          },
          dailyQuests: advanceQuestProgress(prev.dailyQuests, "harvest", 1),
          log: appendLog(
            trained.log,
            prev.day,
            `Harvested ${yieldCount}x ${res?.grade ?? "Common"} ${CROPS[harvested].name}${res?.inSeason ? ` (${res.inSeason} in season)` : ""}${seedBack > 0 ? ` (+${seedBack} seed)` : ""}.`
          ),
        };
      }

      return prev;
    });
  };

  // Gardening active mode: the tending minigame speeds up every growing, untended plot
  // and can add bonus herbs at harvest.
  const openGardenTend = () => {
    if (minigame) return;
    const now = Date.now();
    if (!game.plots.some((p) => p.crop && now < p.endTime && !p.watered)) return;
    setMinigame({
      id: "garden",
      title: "Tend the Herb Terraces",
      bonusLabel: `+${Math.round((ACTION_TUNING.gardenTendSpeed - 1) * 100)}% growth · better crops`,
      onDone: (result) => handleTendGarden(result),
    });
  };

  // Care (minigame score) sets crop quality; only a full success also speeds up growth.
  /** Soil upgrade for one garden plot (raises crop quality). */
  // --- Party Combat, Idle Training & Fame ---
  // --- Phase 6: World Travel, Cities, Outposts & Multi-Stage Campaigns ---
  const handleStartTravel = (
    targetId: string,
    kind: "sect" | "city" | "realm",
    teleport = false
  ) => {
    setGame((prev) => {
      if (prev.activeTravel || prev.currentLocationId === targetId) return prev;
      if (kind === "city") {
        const city = CITIES.find((c) => c.id === targetId);
        if (!city || (prev.buildings.grand_gate ?? 0) < city.minGateLevel) return prev;
      } else if (kind === "realm") {
        const outpost = REALM_OUTPOSTS[targetId];
        const unlocked =
          prev.conqueredRealms.includes(targetId) ||
          Boolean(prev.realmStatus?.[targetId]);
        if (!outpost || !unlocked) return prev;
      }
      // Phase 8 travel: walking takes time, Sword Flight halves it, Shrink the Earth teleports for Qi.
      const rates = calculateEconomyRates(prev);
      const plan = travelPlan(prev, targetId, rates.qiPerSec / Math.max(1, rates.cultivation.seclusionMult));
      if (teleport) {
        if (!plan.teleport.unlocked) return prev;
        const paid = spendLayerQi(prev, plan.teleport.qi);
        if (!paid) return prev;
        sound.breakthrough();
        return {
          ...paid,
          currentLocationId: targetId,
          log: appendLog(
            prev.log,
            prev.day,
            `Shrank the earth to an inch and stepped into ${getLocationDisplayName(targetId)} (−${formatQi(plan.teleport.qi)} Qi).`
          ),
        };
      }
      const travelSec = plan.seconds;
      sound.meditate();
      const now = Date.now();
      return {
        ...prev,
        activeTravel: {
          targetId,
          kind,
          startedAt: now,
          endsAt: now + travelSec * 1000,
        },
        log: appendLog(
          prev.log,
          prev.day,
          `${plan.flight ? "Flew on your sword" : "Set off"} toward ${getLocationDisplayName(targetId)} (${formatDuration(travelSec * 1000)}).`
        ),
      };
    });
  };

  const runCombatRound = (
    prev: GameState,
    forcedAction?: "strike" | "palm" | "guard" | "dodge" | "combo",
    silent = false
  ): GameState => {
    const combat = prev.activeCombat;
    if (!combat || combat.outcome !== "ongoing") return prev;
    // Safety net (owner, Dec 2026: no fight that goes on at 0): a side already at 0 ends the duel now.
    if (combat.enemyHp <= 0) return { ...prev, activeCombat: { ...combat, enemyHp: 0, outcome: "victory" } };
    if (combat.playerHp <= 0) return { ...prev, activeCombat: { ...combat, playerHp: 0, outcome: "defeat" } };

    const isGrove = combat.mode === "grove";
    const target = !isGrove
      ? REALM_TARGETS.find((t) => t.id === combat.targetId) ?? null
      : null;
    const grove = isGrove
      ? findDuelTarget(combat.targetId, combat.foeLevel)
      : null;
    if (!target && !grove) return { ...prev, activeCombat: null };

    const enemyName = target ? target.enemyName : grove!.enemyName;
    const enemyAtk = target ? target.enemyAtk : grove!.enemyAtk;
    const rates = calculateEconomyRates(prev);
    // Duels are fought with your Combat Power (your fighting levels and gear; game/martialEngine.ts), not your realm
    // or sect: playtest, Nov 2026, a Combat Lv.2 cultivator felled a grove beast in three blows on Power alone.
    // The Martial overhaul (game/combatMath.ts): your blow from your style's level and weapon, both sides rolling to
    // land by level and gear, the foe a duel foe of its Combat Level.
    const prof = huntProfile(prev, rates);
    const foeLevel = target?.recommendedLevel ?? grove?.recommendedLevel ?? 1;
    const heroLand = landChance(prof.accRating, foeRating(foeLevel));
    const foeLand = landChance(foeRating(foeLevel), prof.def, true);
    const cp = prof.atk;
    const partyComps = prev.companions.filter((c) => combat.partyIds.includes(c.id));

    // Active Cultivation Technique + Mastery element resonance
    const techElem = rates.tech.element ?? "Earth";
    const masteryBonusSteps = Math.max(0, rates.masteryLevel - 1);
    const metalStrikeBonus = techElem === "Metal" ? 0.06 + masteryBonusSteps * 0.01 : 0;
    const metalCritBonus = techElem === "Metal" ? 0.04 + masteryBonusSteps * 0.008 : 0;
    const waterLeechBonus = techElem === "Water" ? 0.02 + masteryBonusSteps * 0.004 : 0;
    const waterCounterBonus = techElem === "Water" ? 0.08 : 0;
    const fireSkillBonus = techElem === "Fire" ? 0.08 + masteryBonusSteps * 0.012 : 0;
    const woodRegenPct = techElem === "Wood" ? 0.02 + masteryBonusSteps * 0.003 : 0;
    const earthDmgRedPct = techElem === "Earth" ? 0.06 + masteryBonusSteps * 0.008 : 0;

    let curHp = combat.playerHp;
    let curShield = Boolean(combat.shielded);
    let heroSpirit = combat.heroSpirit ?? 25;
    let palmCd = Math.max(0, (combat.palmCd ?? 0) - 1);
    let guardCd = Math.max(0, (combat.guardCd ?? 0) - 1);
    let dodgeCd = Math.max(0, (combat.dodgeCd ?? 0) - 1);

    const safetyLogs: string[] = [];
    let totalHeal = 0;
    let playerMaxHp = combat.playerMaxHp;
    // Healing stops at full health, but a campaign that marched in above it (its squad at up to 120%) keeps the extra
    // until blows wear it down (it used to be cut back to full on the first round).
    const hpCap = () => Math.max(playerMaxHp, curHp);

    if (woodRegenPct > 0) {
      totalHeal += Math.max(2, Math.round(playerMaxHp * woodRegenPct));
    }

    // Duel supplies with Auto-heal on (game/duelSupplies.ts): food when hurt (your chosen dish, else the best you
    // hold), a Qi Pill when still low, a ward or a strike talisman, and a war pill or seal, each from the bag.
    let supplyState: GameState = prev;
    let supplyDmg = 0;
    let supplyWeaken = combat.supplyWeakenPct ?? 0;
    const suppliesUsed = { ...(combat.suppliesUsed ?? {}) };
    if (combat.autoUseScrolls !== false) {
      const now = Date.now();
      const picks = autoDuelPicks(prev, {
        hp: curHp,
        maxHp: playerMaxHp,
        foeHp: combat.enemyHp,
        foeMaxHp: combat.enemyMaxHp,
        shielded: curShield,
        heavyNext: Boolean(combat.enemyTelegraph),
        campaign: !isGrove,
        used: suppliesUsed,
        now,
      });
      for (const pick of picks) {
        const used = spendDuelSupply(supplyState, pick, playerMaxHp, cp, now, pick.key === "qiPill" ? undefined : addPillToxicity);
        if (!used) continue;
        supplyState = used.state;
        suppliesUsed[pick.kind] = (suppliesUsed[pick.kind] ?? 0) + 1;
        playerMaxHp += used.maxHpGain;
        curHp += used.maxHpGain;
        // Counted once, with the round's other healing (it used to land twice).
        totalHeal += used.heal;
        supplyDmg += used.dmg;
        if (used.shield) curShield = true;
        // The strongest weakening talisman holds (they do not stack).
        supplyWeaken = Math.max(supplyWeaken, used.weaken);
        safetyLogs.push(used.line);
      }
    }

    // Decide Protagonist Martial Art
    const canDodge = (combat.dodgeCd ?? 0) <= 0;
    const canGuard = heroSpirit >= 40 && (combat.guardCd ?? 0) <= 0;
    const canPalm = heroSpirit >= 50 && (combat.palmCd ?? 0) <= 0;

    let heroArt: "strike" | "palm" | "guard" | "dodge" = "strike";
    if (forcedAction === "dodge" && canDodge) {
      heroArt = "dodge";
    } else if (forcedAction === "guard" && canGuard) {
      heroArt = "guard";
    } else if (forcedAction === "palm" && canPalm) {
      heroArt = "palm";
    } else if (!forcedAction) {
      if (curHp < playerMaxHp * 0.58 && !curShield && canGuard) {
        heroArt = "guard";
      } else if (canPalm && combat.enemyHp > cp * 2) {
        heroArt = "palm";
      }
    }

    const campaignBaseWeaken =
      !isGrove && prev.activeCampaign
        ? (prev.activeCampaign.bossWeakenPct ?? 0) / 100
        : 0;
    // A campaign's morale (its stage tactics) sharpens every blow in the throne duel; so does the Marshal of Hosts.
    const moraleMult = !isGrove && prev.activeCampaign ? 1 + (prev.activeCampaign.heroAtkBuffPct ?? 0) / 100 + throneCampaignBonus(prev) : 1;
    let weakenPct = techElem === "Fire" ? 0.06 : 0;
    let heroDmgMult = 1 + metalStrikeBonus;
    let heroActionLabel = "Qi Sword Slash";
    let didDodge = false;
    let nextCounterReady = Boolean(combat.counterReady);
    let lastActionKind: CombatState["lastActionKind"] = "strike";

    if (heroArt === "dodge") {
      dodgeCd = 2;
      heroSpirit = Math.min(100, heroSpirit + 20);
      didDodge = true;
      nextCounterReady = true;
      heroDmgMult = 0;
      lastActionKind = "dodge";
      heroActionLabel = "Cloud-Step Dodge";
    } else if (heroArt === "guard") {
      heroSpirit = Math.max(0, heroSpirit - 40);
      guardCd = 3;
      const guardHeal = Math.round(playerMaxHp * 0.2);
      totalHeal += guardHeal;
      curShield = true;
      heroDmgMult = 0.55;
      lastActionKind = "guard";
      heroActionLabel = "Jade Body Guard";
    } else if (heroArt === "palm") {
      heroSpirit = Math.max(0, heroSpirit - 50);
      palmCd = 2;
      heroDmgMult = 1.75 + fireSkillBonus;
      weakenPct = Math.min(0.45, weakenPct + 0.18);
      lastActionKind = "palm";
      heroActionLabel = "Azure Lotus Palm";
    } else {
      heroSpirit = Math.min(100, heroSpirit + 25);
    }

    // Active Focus bonus when player manually triggers an offensive action
    const activeFocusMult = forcedAction && !didDodge ? 1.15 : 1;
    // Counter bonus primed by a previous Dodge
    const counterMult = !didDodge && nextCounterReady ? 1.35 + waterCounterBonus : 1;
    if (!didDodge && nextCounterReady) {
      nextCounterReady = false;
    }

    // Your blow rolls to land (a Lotus Palm, a counter and a guarded strike find their mark more often).
    const landBonus = heroArt === "palm" || counterMult > 1 ? 0.15 : 0;
    const heroMissed = !didDodge && Math.random() >= Math.min(0.98, heroLand + landBonus);
    let totalDmg =
      didDodge || heroMissed
        ? 0
        : Math.round(cp * (0.85 + Math.random() * 0.3) * heroDmgMult * moraleMult * activeFocusMult * counterMult);

    const effectiveCritChance = prof.crit + metalCritBonus;
    const critRoll = !didDodge && !heroMissed && (heroArt === "palm" || Math.random() < effectiveCritChance);
    if (critRoll) totalDmg = Math.round(totalDmg * prof.critMult);
    if (heroMissed) heroActionLabel = `${heroActionLabel}, and misses`;

    // Lifesteal heals a share of the damage you deal.
    const lifesteal = prof.lifesteal + waterLeechBonus;
    if (!didDodge && lifesteal > 0 && totalDmg > 0) {
      totalHeal += Math.round(totalDmg * lifesteal);
    }

    // Deployed Companion Role Actions
    const compActions: string[] = [];
    let actingId = "protagonist";

    partyComps.forEach((c) => {
      if (c.combatRole === "Vanguard") {
        // Companions fight at their own level (a typical fighter of it), not with your strength.
        const burst = Math.round(hitDamage(c.level, companionWeaponAttack(prev, c)) * MARTIAL_TUNING.duelCompanionHits[0]);
        if (!didDodge) totalDmg += burst;
        compActions.push(`${c.name} [${c.signatureSkill}]${didDodge ? " covers" : ` +${burst}`}`);
      } else if (c.combatRole === "Tactician") {
        const strike = Math.round(hitDamage(c.level, companionWeaponAttack(prev, c)) * MARTIAL_TUNING.duelCompanionHits[1]);
        if (!didDodge) totalDmg += strike;
        weakenPct = Math.min(0.45, weakenPct + 0.18);
        compActions.push(`${c.name} weakens enemy (-18% ATK${didDodge ? "" : `, +${strike}`})`);
      } else {
        const wardHeal = Math.round(playerMaxHp * MARTIAL_TUNING.duelSupportHeal);
        const bolt = Math.round(hitDamage(c.level, companionWeaponAttack(prev, c)) * MARTIAL_TUNING.duelCompanionHits[2]);
        totalHeal += wardHeal;
        if (!didDodge) totalDmg += bolt;
        compActions.push(`${c.name} heals +${wardHeal} HP${didDodge ? "" : ` & +${bolt}`}`);
      }
    });

    const totalWeakenPct = Math.max(-0.25, Math.min(0.6, campaignBaseWeaken + weakenPct + supplyWeaken));

    const useCombo =
      forcedAction === "combo" && combat.comboReady && partyComps.length > 0;

    let nextComboReady = !combat.comboReady ? combat.turn % 2 === 0 : true;
    let skillBanner = didDodge
      ? `${prev.protagonist.name} evades with ${heroActionLabel}! (+20 Spirit · Counter +35% Ready)`
      : `${critRoll ? "CRIT! " : ""}${counterMult > 1 ? "COUNTER! " : ""}${prev.protagonist.name} casts ${heroActionLabel} (${totalDmg} DMG)`;

    if (useCombo) {
      const multiplier =
        (1.45 + partyComps.length * 0.2) * rates.skillBonuses.comboBonusMult;
      totalDmg = Math.round(totalDmg * multiplier);
      const skillNames = partyComps.map((c) => c.signatureSkill).join(" + ");
      skillBanner = `Squad Combo [${skillNames}] deals ${totalDmg} DMG!`;
      actingId = partyComps[combat.turn % partyComps.length]?.id ?? "protagonist";
      nextComboReady = false;
      lastActionKind = "combo";
    } else if (heroArt === "strike" && partyComps.length > 0 && combat.turn % 2 === 0) {
      const rotComp = partyComps[(combat.turn - 1) % partyComps.length];
      actingId = rotComp.id;
      skillBanner = `${prev.protagonist.name} & ${rotComp.name} [${rotComp.signatureSkill}] deal ${totalDmg} DMG!`;
    }

    // A strike talisman's blow lands on top of the round's (a dodge or a miss does not stop it).
    totalDmg += supplyDmg;
    const roundLine = `R${combat.turn}: ${skillBanner}${
      compActions.length > 0 ? ` (${compActions.join("; ")})` : ""
    }${totalHeal > 0 ? ` · +${totalHeal} HP` : ""}`;

    const stamp = Date.now();
    // A Son of Destiny's showdown lasts at least SHOWDOWN_MIN_ROUNDS rounds however strong you are (owner, Dec 2026:
    // the realm's fall should not be over in a second): each round he can lose at most his share of them, so the
    // taunt, his luck's flare at half health and his last word all play.
    const showdownFloor = target ? Math.ceil(combat.enemyMaxHp * Math.max(0, 1 - combat.turn / SHOWDOWN_MIN_ROUNDS)) : 0;
    const rawEnemyHp = Math.max(Math.min(combat.enemyHp, showdownFloor), Math.max(0, combat.enemyHp - totalDmg));
    if (rawEnemyHp <= 0) {
      if (!silent) sound.breakthrough();
      // The Son of Destiny's last word (data/invaderLines.ts).
      const fall = target ? invaderFall(target, stamp) : null;
      return {
        ...supplyState,
        activeCombat: {
          ...combat,
          playerMaxHp,
          supplyWeakenPct: supplyWeaken,
          suppliesUsed,
          roundStamp: stamp,
          lastHitDmg: totalDmg,
          lastEnemyDmg: 0,
          lastHealAmt: totalHeal,
          wasCrit: critRoll,
          lastPlayerDodged: didDodge,
          lastActionKind,
          counterReady: false,
          enemyTelegraph: false,
          heroSpirit,
          palmCd,
          guardCd,
          dodgeCd,
          enemyHp: 0,
          playerHp: Math.min(hpCap(), curHp + totalHeal),
          activeActorId: actingId,
          lastSkillText: `${enemyName} falls before ${prev.protagonist.name}'s blade!`,
          enemyWeakenPct: totalWeakenPct,
          outcome: "victory",
          ...(fall ? { speech: fall.speech } : {}),
          battleLog: [
            ...(fall?.log ?? []),
            `${enemyName} collapses!`,
            roundLine,
            ...safetyLogs,
            ...combat.battleLog,
          ].slice(0, 14),
        },
      };
    }

    // At half health his luck flares once: Heaven's favour mends him, unless your gear is up to his tier.
    const favour = target ? heavensFavour(prev, combat, target, rawEnemyHp, stamp) : null;
    const nextEnemyHp = favour ? favour.enemyHp : rawEnemyHp;
    const favourState: Partial<CombatState> = favour ? { favourSpent: true, speech: favour.speech } : {};
    const favourLog = favour?.log ?? [];

    const wasTelegraphed = Boolean(combat.enemyTelegraph);
    const heavyMult = wasTelegraphed ? 1.6 : 1;
    const rawEnemyDmg = Math.max(
      1,
      Math.round(
        enemyAtk *
          heavyMult *
          (1 - totalWeakenPct) *
          (1 - earthDmgRedPct) *
          (0.85 + Math.random() * 0.3)
      )
    );
    // Its blow rolls to land too, against your guard (Iron Body and armour); a telegraphed Heavy Strike lands more often.
    const foeMissed = !didDodge && !curShield && Math.random() >= Math.min(0.98, foeLand + (wasTelegraphed ? 0.1 : 0));
    const enemyDmg = didDodge || curShield || foeMissed ? 0 : rawEnemyDmg;
    const nextPlayerHp = Math.max(
      0,
      Math.min(hpCap(), curHp + totalHeal) - enemyDmg
    );
    const counterLine = didDodge
      ? `Sidestepped ${enemyName}'s ${wasTelegraphed ? "Heavy Strike" : "attack"} completely!`
      : curShield
      ? `Jade Shield absorbs ${enemyName}'s ${rawEnemyDmg}-damage strike!`
      : foeMissed
      ? `${enemyName}${wasTelegraphed ? "'s Heavy Strike" : "'s blow"} misses you.`
      : `${enemyName}${wasTelegraphed ? " unleashes a Heavy Strike" : " strikes back"} for ${enemyDmg} damage.`;

    const nextTelegraph = (combat.turn + 1) % 3 === 0;

    if (nextPlayerHp <= 0) {
      if (!silent) sound.backlash();
      return {
        ...supplyState,
        activeCombat: {
          ...combat,
          playerMaxHp,
          supplyWeakenPct: supplyWeaken,
          suppliesUsed,
          roundStamp: stamp,
          lastHitDmg: totalDmg,
          lastEnemyDmg: enemyDmg,
          lastHeroMissed: heroMissed,
          lastFoeMissed: foeMissed,
          lastHealAmt: totalHeal,
          wasCrit: critRoll,
          lastPlayerDodged: didDodge,
          lastActionKind,
          counterReady: nextCounterReady,
          enemyTelegraph: false,
          heroSpirit,
          palmCd,
          guardCd,
          dodgeCd,
          playerHp: 0,
          enemyHp: nextEnemyHp,
          shielded: false,
          activeActorId: "enemy",
          lastSkillText: `${enemyName} overwhelmed your guard!`,
          enemyWeakenPct: totalWeakenPct,
          outcome: "defeat",
          ...favourState,
          battleLog: [
            "You were forced to fall back!",
            counterLine,
            ...favourLog,
            roundLine,
            ...safetyLogs,
            ...combat.battleLog,
          ].slice(0, 14),
        },
      };
    }

    return {
      ...supplyState,
      activeCombat: {
        ...combat,
        playerMaxHp,
        supplyWeakenPct: supplyWeaken,
        suppliesUsed,
        roundStamp: stamp,
        lastHitDmg: totalDmg,
        lastEnemyDmg: enemyDmg,
        lastHealAmt: totalHeal,
        wasCrit: critRoll,
        lastPlayerDodged: didDodge,
        lastActionKind,
        counterReady: nextCounterReady,
        enemyTelegraph: nextTelegraph,
        heroSpirit,
        palmCd,
        guardCd,
        dodgeCd,
        playerHp: nextPlayerHp,
        enemyHp: nextEnemyHp,
        shielded: false,
        turn: combat.turn + 1,
        comboReady: nextComboReady,
        activeActorId: actingId,
        lastSkillText: skillBanner,
        enemyWeakenPct: totalWeakenPct,
        ...favourState,
        battleLog: [counterLine, ...favourLog, roundLine, ...safetyLogs, ...combat.battleLog].slice(0, 14),
      },
    };
  };

  // Real Auto-Battle Interval (runs automatically while engaged)
  useEffect(() => {
    const combat = game.activeCombat;
    if (!combat || combat.outcome !== "ongoing") {
      return;
    }
    const intervalMs = (combat.speed ?? 1) === 2 ? 500 : 950;
    // A short breath before the first blow, so the duel is seen to begin (every duel fights itself: no manual battle).
    const firstDelay = combat.turn <= 1 ? 700 : 0;
    let id = 0;
    const start = window.setTimeout(() => {
      if (firstDelay) setGame((prev) => runCombatRound(prev));
      id = window.setInterval(() => {
        setGame((prev) => runCombatRound(prev));
      }, intervalMs);
    }, firstDelay);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [game.activeCombat?.outcome, game.activeCombat?.speed]);

  const handleCombatAction = (
    action: "strike" | "palm" | "guard" | "dodge" | "combo" | "retreat"
  ) => {
    setGame((prev) => {
      const combat = prev.activeCombat;
      if (!combat) return prev;
      if (action === "retreat") {
        // Losing or leaving a campaign's throne duel breaks the march: the foe is not fought again for free.
        const marchBroken = prev.activeCampaign?.realmId === combat.targetId;
        const target = marchBroken ? REALM_TARGETS.find((t) => t.id === combat.targetId) : undefined;
        return {
          ...prev,
          activeCombat: null,
          ...(marchBroken ? { activeCampaign: null } : {}),
          log: appendLog(
            prev.log,
            prev.day,
            target ? `Your banner falls back from ${target.name}. ${target.enemyName} holds the throne hall until you march again.` : "Withdrew back to Cloudpeak Sect."
          ),
        };
      }
      if (action === "palm" || action === "guard" || action === "combo" || action === "dodge") {
        sound.breakthrough();
      } else {
        sound.meditate();
      }
      return runCombatRound(prev, action);
    });
  };

  const handleResolveVictory = (verdict: "help" | "takeover" | "destroy") => {
    const combat = game.activeCombat;
    if (!combat || combat.outcome !== "victory") return;
    const target = REALM_TARGETS.find((t) => t.id === combat.targetId);
    if (!target) return;

    sound.harvest();
    // The campaign's last duel teaches you a lot (style and Iron Body XP, three duels' worth).
    setGame((prev) => (prev.activeCombat?.outcome === "victory" ? awardDuelXp(prev, target.recommendedPower, 3) : prev));
    const rulerComp = game.companions.find((c) => c.id === target.linkedCompanionId);
    const verdictText =
      verdict === "help"
        ? target.outcomes.help.summary
        : verdict === "takeover"
        ? target.outcomes.takeover.summary
        : target.outcomes.destroy.summary;
    const verdictTitle =
      verdict === "help"
        ? target.outcomes.help.title
        : verdict === "takeover"
        ? target.outcomes.takeover.title
        : target.outcomes.destroy.title;
    // The spoils of war, rolled once from the state before the verdict (game/campaignSpoils.ts), granted below and
    // shown in their card once the verdict scene closes.
    const spoils = rollWarSpoils(game, target, verdict);

    setGame((prev) => {
      const cbt = prev.activeCombat;
      if (!cbt || cbt.outcome !== "victory") return prev;

      const rates = calculateEconomyRates(prev);
      const shadowLvl = prev.buildings.shadow_hall ?? 0;
      const gateLvl = prev.buildings.grand_gate ?? 0;
      const fameMult = (1 + gateLvl * 0.15) * rates.skillBonuses.fameMult;
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const firstConquest = !prev.conqueredRealms.includes(target.id);

      // A return campaign is a patrol: the verdict stands, nothing about the realm or its ruler changes, no
      // levels, Qi, alignment or bond; it pays half the aid spoils, now and then an echo of the relic (review: verdicts could be re-picked forever,
      // even razing a wed consort's realm, at full reward).
      if (!firstConquest) {
        const patrolStones = spoils.stones;
        queueRewardBurst("stones", patrolStones, 0);
        return applyWarSpoils(
          {
            ...prev,
            stones: prev.stones + patrolStones,
            patrolDays: { ...(prev.patrolDays ?? {}), [target.id]: prev.day },
            activeCombat: null,
            activeCampaign: null,
            log: appendLog(
              prev.log,
              prev.day,
              `Patrolled ${target.name}: order kept, ${patrolStones} Spirit Stones in spoils${spoils.relic ? `, and an ${spoils.relic.gear.name} in the dust` : ""}.`
            ),
          },
          spoils
        );
      }

      let stonesEarned = 0;
      let nextQi = prev.qi;
      let nextRight = prev.righteous;
      let nextDemon = prev.demon;
      let nextHerbs = { ...prev.herbs };
      const nextFame = { ...prev.fame };
      let nextRecruited = [...prev.recruitedRulers];
      let nextDestroyed = [...prev.destroyedRealms];
      let verdictMsg = "";

      if (verdict === "help") {
        const out = target.outcomes.help;
        stonesEarned = spoils.stones;
        const fameGain = Math.round(out.fame * fameMult);
        nextRight += out.righteous;
        nextFame.renown += fameGain;
        nextDestroyed = nextDestroyed.filter((id) => id !== target.id);
        verdictMsg = `Aided ${target.name} and supported ${target.rulerName} (+${stonesEarned} Stones, +${fameGain} Renown${firstConquest ? ", +2 Dao Insight" : ""}).`;
      } else if (verdict === "takeover") {
        const out = target.outcomes.takeover;
        stonesEarned = spoils.stones;
        const infGain = Math.round((out.influence + shadowLvl * 2) * rates.skillBonuses.fameMult);
        nextRight += out.righteous;
        nextDemon += out.demon;
        nextFame.influence += infGain;
        if (!nextRecruited.includes(target.id)) {
          nextRecruited.push(target.id);
        }
        nextDestroyed = nextDestroyed.filter((id) => id !== target.id);
        verdictMsg = `Took over ${target.name} and persuaded ${target.rulerName} (+${stonesEarned} Stones, +${target.tributePerSec} Stones/s${firstConquest ? ", +2 Dao Insight" : ""}).`;
      } else {
        const out = target.outcomes.destroy;
        stonesEarned = spoils.stones;
        const dreadGain = Math.round(out.dread * fameMult);
        const qiGain = qiFromPct(prev, out.qiPct / 100);
        nextQi = gainQi(prev, qiGain).qi;
        nextDemon += out.demon;
        nextFame.dread += dreadGain;
        nextHerbs = {
          ...nextHerbs,
          grass: nextHerbs.grass + out.herbs,
          lotus: nextHerbs.lotus + Math.max(1, Math.floor(out.herbs / 3)),
          orchid: nextHerbs.orchid + Math.max(1, Math.floor(out.herbs / 2)),
        };
        if (!nextDestroyed.includes(target.id)) {
          nextDestroyed.push(target.id);
        }
        nextRecruited = nextRecruited.filter((id) => id !== target.id);
        verdictMsg = `Destroyed ${target.name}'s spirit veins (+${stonesEarned} Stones, +${out.herbs} Herbs, +${dreadGain} Dread${firstConquest ? ", +2 Dao Insight" : ""}).`;
      }

      const nextRealmStatus: GameState["realmStatus"] = {
        ...prev.realmStatus,
        [target.id]:
          verdict === "help"
            ? "allied"
            : verdict === "takeover"
            ? "dominated"
            : "destroyed",
      };

      const nextFlags =
        verdict !== "destroy" && !prev.storyFlags.includes("conquered_first_realm")
          ? [...prev.storyFlags, "conquered_first_realm"]
          : prev.storyFlags;

      queueRewardBurst("stones", stonesEarned, 0);
      if (firstConquest) {
        queueRewardBurst("insight", 2, 120);
      }
      if (nextQi > prev.qi) {
        queueRewardBurst("qi", nextQi - prev.qi, 180);
      }

      const won: GameState = {
        ...prev,
        stones: prev.stones + stonesEarned,
        qi: nextQi,
        herbs: nextHerbs,
        righteous: nextRight,
        demon: nextDemon,
        insightPoints: prev.insightPoints + (firstConquest ? 2 : 0),
        fame: nextFame,
        storyFlags: nextFlags,
        conqueredRealms: firstConquest
          ? [...prev.conqueredRealms, target.id]
          : prev.conqueredRealms,
        recruitedRulers: nextRecruited,
        destroyedRealms: nextDestroyed,
        realmStatus: nextRealmStatus,
        companions: prev.companions.map((c) => {
          const isRuler = c.id === target.linkedCompanionId;
          const inParty = cbt.partyIds.includes(c.id);
          if (!isRuler && !inParty) return c;

          const next = { ...c };
          if (inParty) {
            next.level += 1;
            next.awe = clampStat(next.awe + 5);
          }
          if (isRuler && verdict === "help") {
            next.domainStatus = "allied";
            next.trust = clampStat(next.trust + 12);
            next.affection = clampStat(next.affection + 8);
            next.corruption = clampStat(next.corruption - 6, -100, 100);
          } else if (isRuler && verdict === "takeover") {
            next.domainStatus = "dominated";
            next.affection = clampStat(next.affection + 14);
            next.awe = clampStat(next.awe + 14);
            next.corruption = clampStat(next.corruption + 15, -100, 100);
          } else if (isRuler && verdict === "destroy") {
            next.domainStatus = undefined;
            next.trust = clampStat(next.trust - 12);
            next.awe = clampStat(next.awe + 12);
          }
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        activeCombat: null,
        activeCampaign: null,
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "combat", 1),
        log: appendLog(
          prev.log,
          prev.day,
          `${verdictMsg}${spoils.relic ? ` · ${target.enemyName}'s relic: ${spoils.relic.gear.name}` : ""}${
            firstConquest ? ` · ${target.name} unlocked as a World Destination & Idle Outpost!` : ""
          }`
        ),
      };
      // A first conquest opens the hunting ground of the campaign's level (a writ from its new ruler): the
      // campaign leads on to the next hunt (owner, Dec 2026: “campaign, hunting and crafting need to work together”).
      const withSpoils = applyWarSpoils(won, spoils);
      return firstConquest ? grantCampaignWrit(withSpoils, target.recommendedPower) : withSpoils;
    });

    // A patrol has no verdict scene (the realm's verdict was given on the first conquest); its card shows only an echo.
    if (game.conqueredRealms.includes(target.id)) {
      if (spoils.relic) setWarSpoils(spoils);
      return;
    }
    setWarSpoils(spoils);
    setPivotalScene({
      id: `verdict_${target.id}_${Date.now()}`,
      kind: "verdict",
      title: verdictTitle,
      subtitle: target.name,
      // The realm's own painting (the ink dragon while it has none).
      backdropUrl: artFor("domains", target.id) ?? SCENE_BACKDROPS.dragon,
      companionId: rulerComp?.id,
      companionName: target.rulerName,
      companionPortrait: rulerComp?.portraitUrl,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      // Her own word on your verdict (data/domains/oath), after what became of her realm.
      narrative: maidenOath(target.linkedCompanionId)?.verdict[verdict]
        ? `${verdictText}\n\n${personalize(maidenOath(target.linkedCompanionId)!.verdict[verdict])}`
        : verdictText,
      statLine:
        verdict === "takeover"
          ? `Domain Dominated · ${target.rulerName} Pledges Tribute`
          : verdict === "help"
          ? `Domain Allied · ${target.rulerName} Opens Her Sanctuary`
          : "Spirit Veins Plundered",
      sealText: "Realm Verdict",
    });
  };

  // --- Companion Romance, Quests, Domains, Pavilion & Living Pulse ---
  const handleAdvanceRecruitQuest = (companionId: string) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp || comp.recruited || comp.staysInDomain) return;
    const arrival = getCompanionArrivalInfo(
      comp,
      game.buildings,
      game.realmIndex,
      game.realmStatus,
      game.gateArrivals ?? {}
    );
    if (!arrival.arrived) return;

    const steps = getCompanionRecruitSteps(comp, game.realmStatus, game.storyFlags);
    const stepIdx = game.recruitProgress[companionId] ?? 0;
    const step = steps[stepIdx];
    if (!step) return;

    if (step.reqStones && game.stones < step.reqStones) return;
    if (step.reqPower && economy.playerPower < step.reqPower) return;
    if (step.reqPills && (game.pills.qiPill ?? 0) < step.reqPills) return;
    if (step.reqHerbs) {
      const entries = Object.entries(step.reqHerbs) as [CropKey, number][];
      if (!entries.every(([k, req]) => (game.herbs[k] ?? 0) >= req)) return;
    }

    const isFinalStep = stepIdx + 1 >= steps.length;
    sound.breakthrough();

    const userBeat: ChatMessage = {
      id: `rec_u_${Date.now()}`,
      role: "user",
      text: step.dialogueLine,
      tone: "noble",
      timestamp: Date.now(),
    };
    const compBeat: ChatMessage = {
      id: `rec_c_${Date.now() + 1}`,
      role: "companion",
      text: step.replyLine,
      innerThought: step.innerThought,
      timestamp: Date.now() + 1,
      statSummary: isFinalStep
        ? `Inducted into Cloudpeak Sect`
        : `At the gate · ${stepIdx + 1}/${steps.length}`,
    };

    setGame((prev) => {
      const nextHerbs = { ...prev.herbs };
      if (step.reqHerbs) {
        for (const [k, req] of Object.entries(step.reqHerbs) as [
          CropKey,
          number
        ][]) {
          nextHerbs[k] -= req;
        }
      }
      const maxParty = calculateEconomyRates(prev).skillBonuses.maxPartySize;
      const nextPartyIds =
        isFinalStep && prev.partyIds.length < maxParty && !prev.partyIds.includes(companionId)
          ? [...prev.partyIds, companionId]
          : prev.partyIds;

      const nextState: GameState = {
        ...prev,
        stones: prev.stones - (step.reqStones ?? 0),
        herbs: nextHerbs,
        pills: step.reqPills
          ? { ...prev.pills, qiPill: (prev.pills.qiPill ?? 0) - step.reqPills }
          : prev.pills,
        recruitProgress: {
          ...prev.recruitProgress,
          [companionId]: stepIdx + 1,
        },
        partyIds: nextPartyIds,
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next: Companion = {
            ...c,
            recruited: isFinalStep ? true : c.recruited,
            trust: clampStat(c.trust + (isFinalStep ? 6 : 3)),
            affection: clampStat(c.affection + (isFinalStep ? 6 : 3)),
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        chatHistory: {
          ...prev.chatHistory,
          [companionId]: trimChatHistory([...(prev.chatHistory[companionId] ?? []), userBeat, compBeat]),
        },
        log: appendLog(
          prev.log,
          prev.day,
          isFinalStep
            ? `${comp.name} (${comp.title}) swore an oath at the Mountain Gate and joined Cloudpeak Sect!`
            : `At the Mountain Gate with ${comp.name}: ${step.title}.`
        ),
      };

      if (isFinalStep && (nextState.pendingDispatches?.length ?? 0) < SOCIAL_PACING.maxWaitingRumors && canRumor(nextState)) {
        const ev = pickEligibleDispatch(nextState);
        if (ev) {
          nextState.pendingDispatches = [...(nextState.pendingDispatches ?? []), ev];
          nextState.socialDay = countSocial(nextState, "rumor").socialDay;
        }
      }
      return nextState;
    });

    if (isFinalStep) {
      setCompRosterFilter("active");
      setPivotalScene({
        id: `recruit_${comp.id}_${Date.now()}`,
        kind: "recruit",
        title: `${comp.name} Enters Cloudpeak Sect`,
        subtitle: comp.name,
        backdropUrl: SCENE_BACKDROPS.village,
        companionId: comp.id,
        companionName: comp.name,
        companionPortrait: comp.portraitUrl,
        protagonistPortrait: protagonistPortraitUrl,
        protagonistFilter: economy.costume.portraitFilter,
        protagonistName: game.protagonist.name,
        // Her last gate line is not repeated here (audit: the oath read it back word for word).
        narrative: "",
        innerThought: step.innerThought,
        statLine: `Sworn to Cloudpeak · ${comp.combatRole} · ${comp.signatureSkill}`,
        sealText: "Sect Oath",
      });
    }
  };

  /** Go to a sovereign from the Realms tab: her escort carries you to her realm (game/realmHall › journeyToRealm) and
   *  her hall opens, the journey there first. */
  function openRealmHall(realmId: string, arrival: "journey" | "arrive" | "quiet" = "journey") {
    if (!domainStage(game, realmId)) return;
    setGame((prev) => journeyToRealm(prev, realmId) ?? prev);
    setRealmPageId(null);
    setRealmHallOpen({ realmId, journey: arrival === "journey" ? journeyLine(realmId, domainStage(game, realmId) ?? undefined) : undefined, quiet: arrival === "quiet" });
    setCurrentTab("sovereigns");
  }
  /** Talk with a sovereign: in her hall (the talk opens over it); her chat alone if her realm isn't yours. */
  const handleVisitDomain = (companionId: string) => {
    setChatError(null);
    const realmId = getDomainCourtByCompanion(companionId)?.realmId;
    // The talk opens at once over her hall (no journey hidden under it).
    if (realmId && domainStage(game, realmId)) openRealmHall(realmId, "quiet");
    setActiveChatId(companionId);
  };

  const applyGatheringDeltas = (
    companions: Companion[],
    deltas: Record<string, { affection: number; trust: number; awe: number; jealousy: number }>,
    affectionMult: number,
    jealousyMult: number
  ) => {
    return companions.map((c) => {
      const d = deltas[c.id];
      if (!d) return c;
      const next = {
        ...c,
        affection: clampStat(c.affection + Math.round(d.affection * affectionMult)),
        trust: clampStat(c.trust + d.trust),
        awe: clampStat(c.awe + d.awe),
        jealousy: clampStat(
          c.jealousy + (d.jealousy > 0 ? Math.round(d.jealousy * jealousyMult) : d.jealousy)
        ),
      };
      next.romanceStage = computeRomanceStage(next);
      return next;
    });
  };

  const handleStartGathering = async (
    invitedIds: string[],
    occasion: GatheringOccasion
  ) => {
    const invited = game.companions.filter((c) => invitedIds.includes(c.id));
    if (invited.length < 2 || invited.length > pavilionGatheringSeats(game) || isHostingGathering) return;
    setGatheringError(null);
    setIsHostingGathering(true);

    const recordPavilionFlag = (flags: string[]) =>
      flags.includes("secret_pavilion_pact") ? flags : [...flags, "secret_pavilion_pact"];

    // The written version decides the turn (stat changes, next choices); Gemini only re-words it.
    const written = buildLocalGatheringTurn(invited, occasion, undefined, alignment.type, game.favoriteCompanionId);

    try {
      if (!aiReady() || !(game.gatheringAiProse ?? true)) {
        throw new Error("Prebaked canon mode");
      }
      const res = await aiFetch("/api/companion/gathering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companions: invited,
          canonicalBeats: written.turn.beats,
          occasion,
          gameState: {
            protagonistName: game.protagonist.name,
            originName: economy.origin.name,
            costumeName: economy.costume.name,
            realmName: realm.name,
            alignmentLabel: alignment.label,
            renown: game.fame.renown,
            dread: game.fame.dread,
            influence: game.fame.influence,
            storyFlags: game.storyFlags,
            favoriteCompanionId: game.favoriteCompanionId,
            favoriteCompanionName: economy.favoriteCompanion?.name,
          },
        }),
      });
      if (!res.ok) throw new Error("Falling back to local scene");
      const data = await res.json();
      const turn = {
        id: `turn_${Date.now()}`,
        narratorNote: data.narratorNote,
        isFadeToBlack: occasion === "tryst",
        beats: data.beats ?? [],
        timestamp: Date.now(),
      };
      sound.message();
      setGame((prev) => {
        const rates = calculateEconomyRates(prev);
        return {
          ...journalGathering(prev),
          storyFlags: recordPavilionFlag(prev.storyFlags),
          counters: { ...prev.counters, gatherings: (prev.counters.gatherings ?? 0) + 1 },
          companions: applyGatheringDeltas(
            prev.companions,
            written.deltas,
            rates.skillBonuses.affectionMult * pavilionGatheringWarmth(prev),
            rates.skillBonuses.jealousyMult
          ),
          gathering: {
            invitedIds,
            occasion,
            turns: [turn],
            followUpChoices: written.followUpChoices,
          },
        };
      });
    } catch {
      const local = written;
      sound.message();
      setGame((prev) => {
        const rates = calculateEconomyRates(prev);
        return {
          ...journalGathering(prev),
          storyFlags: recordPavilionFlag(prev.storyFlags),
          counters: { ...prev.counters, gatherings: (prev.counters.gatherings ?? 0) + 1 },
          companions: applyGatheringDeltas(
            prev.companions,
            local.deltas,
            rates.skillBonuses.affectionMult * pavilionGatheringWarmth(prev),
            rates.skillBonuses.jealousyMult
          ),
          gathering: {
            invitedIds,
            occasion,
            turns: [local.turn],
            followUpChoices: local.followUpChoices,
          },
        };
      });
    } finally {
      setIsHostingGathering(false);
    }
  };

  const handleAdvanceGathering = async (option: DialogueOption) => {
    if (!game.gathering || isHostingGathering) return;
    const invited = game.companions.filter((c) =>
      game.gathering?.invitedIds.includes(c.id)
    );
    const occasion = game.gathering.occasion;
    // Strained guests: a shared evening helps win them back.
    invited.filter((c) => c.strained).forEach((c) => setGame((prev) => addMendProgress(prev, c.id, "gathering")));
    const isCurtainTurn = occasion === "tryst" || Boolean(option.isFadeToBlack);
    setGatheringError(null);
    setIsHostingGathering(true);

    // The written version decides the turn: stat changes and the next choices. With Varied wording
    // on, Gemini only re-words what the guests say (same story, different words).
    const written = buildLocalGatheringTurn(
      invited,
      isCurtainTurn ? "tryst" : occasion,
      option.prompt,
      alignment.type,
      game.favoriteCompanionId,
      (game.gathering?.turns ?? []).flatMap((t) => [
        ...(t.playerLine ? [t.playerLine] : []),
        ...t.beats.flatMap((b) => [b.text, ...(b.innerThought ? [b.innerThought] : [])]),
      ]),
      game.gathering?.turns.length ?? 0
    );

    try {
      if (!aiReady() || !(game.gatheringAiProse ?? true)) {
        throw new Error("Prebaked canon mode");
      }
      const res = await aiFetch("/api/companion/gathering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companions: invited,
          canonicalBeats: written.turn.beats,
          occasion: isCurtainTurn ? "tryst" : occasion,
          playerLine: option.prompt,
          previousTurns: game.gathering.turns.slice(-3),
          gameState: {
            protagonistName: game.protagonist.name,
            originName: economy.origin.name,
            costumeName: economy.costume.name,
            realmName: realm.name,
            alignmentLabel: alignment.label,
            renown: game.fame.renown,
            dread: game.fame.dread,
            influence: game.fame.influence,
            storyFlags: game.storyFlags,
            favoriteCompanionId: game.favoriteCompanionId,
            favoriteCompanionName: economy.favoriteCompanion?.name,
          },
        }),
      });
      if (!res.ok) throw new Error("Falling back to local scene");
      const data = await res.json();
      const turn = {
        id: `turn_${Date.now()}`,
        playerLine: option.prompt,
        narratorNote: data.narratorNote,
        isFadeToBlack: isCurtainTurn,
        beats: data.beats ?? [],
        timestamp: Date.now(),
      };
      sound.message();
      setGame((prev) => {
        if (!prev.gathering) return prev;
        const rates = calculateEconomyRates(prev);
        return {
          ...prev,
          companions: applyGatheringDeltas(
            prev.companions,
            written.deltas,
            rates.skillBonuses.affectionMult * pavilionGatheringWarmth(prev),
            rates.skillBonuses.jealousyMult
          ),
          gathering: {
            ...prev.gathering,
            turns: [...prev.gathering.turns, turn],
            followUpChoices: written.followUpChoices,
          },
        };
      });
    } catch {
      const local = written;
      sound.message();
      setGame((prev) => {
        if (!prev.gathering) return prev;
        const rates = calculateEconomyRates(prev);
        return {
          ...prev,
          companions: applyGatheringDeltas(
            prev.companions,
            local.deltas,
            rates.skillBonuses.affectionMult * pavilionGatheringWarmth(prev),
            rates.skillBonuses.jealousyMult
          ),
          gathering: {
            ...prev.gathering,
            turns: [...prev.gathering.turns, local.turn],
            followUpChoices: local.followUpChoices,
          },
        };
      });
    } finally {
      setIsHostingGathering(false);
    }
  };

  const handleEndGathering = () => {
    setGatheringError(null);
    setGame((prev) => ({ ...journalGathering(prev), gathering: null }));
  };

  const handleSelectDialogueOption = async (
    companionId: string,
    option: DialogueOption,
    episodeMeta?: { episodeId: string; isFinalBeat: boolean; beatNarrative?: string }
  ) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp || isSendingChat) return;
    if (!checkOptionRequirements(option.req, comp, game).met) return;
    // A strained bond: talking with her each day helps win her back.
    if (comp.strained) setGame((prev) => addMendProgress(prev, companionId, "talk"));

    const rawDeltas = option.deltas ?? {};
    const isFemale = comp.gender === "female";
    const courtProfile = getCompanionCourtingProfile(comp, game);
    const effAff =
      rawDeltas.affection && rawDeltas.affection > 0
        ? Math.max(
            1,
            Math.round(
              rawDeltas.affection *
                courtProfile.affMult *
                (isFemale ? economy.skillBonuses.affectionMult : 1)
            )
          )
        : rawDeltas.affection ?? 0;
    const effTrust =
      rawDeltas.trust && rawDeltas.trust > 0
        ? Math.max(1, Math.round(rawDeltas.trust * courtProfile.trustMult))
        : rawDeltas.trust ?? 0;
    const effAwe =
      rawDeltas.awe && rawDeltas.awe > 0
        ? Math.max(1, Math.round(rawDeltas.awe * courtProfile.aweMult))
        : rawDeltas.awe ?? 0;
    const effJeal =
      !isFemale
        ? 0
        : rawDeltas.jealousy && rawDeltas.jealousy > 0
        ? Math.max(1, Math.round(rawDeltas.jealousy * economy.skillBonuses.jealousyMult))
        : rawDeltas.jealousy ?? 0;
    const deltas = {
      ...rawDeltas,
      affection: effAff,
      trust: effTrust,
      awe: effAwe,
      jealousy: effJeal,
    };

    const affLabel = isFemale ? "Affection" : "Brotherhood";
    const statParts: string[] = [];
    if (deltas.affection) statParts.push(`${deltas.affection > 0 ? "+" : ""}${deltas.affection} ${affLabel}`);
    if (deltas.trust) statParts.push(`${deltas.trust > 0 ? "+" : ""}${deltas.trust} Trust`);
    if (deltas.awe) statParts.push(`${deltas.awe > 0 ? "+" : ""}${deltas.awe} Awe`);
    if (deltas.jealousy) statParts.push(`${deltas.jealousy > 0 ? "+" : ""}${deltas.jealousy} Jealousy`);
    if (deltas.corruption) statParts.push(heartDelta(deltas.corruption));
    if (option.setFlag) statParts.push(`Remembered · ${getFlagDisplayName(option.setFlag)}`);

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: "user",
      text: option.prompt,
      tone: option.tone,
      timestamp: Date.now(),
    };
    // The beat the player answered goes into the history first, so the log keeps its context
    // (playtest: a reply read as if it answered a reach-out that arrived in between).
    const beatText = episodeMeta?.beatNarrative?.trim();
    const withBeat = (history: ChatMessage[]): ChatMessage[] =>
      beatText && history[history.length - 1]?.text !== beatText
        ? [...history, { id: `beat_${Date.now()}`, role: "companion", text: beatText, timestamp: Date.now() - 1 }]
        : history;

    let replyText =
      option.localReply ??
      "She meets your gaze for a long moment before answering softly.";
    let thoughtText = option.localThought;

    if (aiReady() && game.aiFreshProse) {
      setIsSendingChat(true);
      setChatError(null);
      try {
        const otherComps = game.companions.filter((c) => c.id !== companionId);
        const existingHistory = game.chatHistory[companionId] ?? [];
        const response = await aiFetch("/api/companion/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            companion: { ...comp, voice: personalize(getCompanionPack(comp.id)?.voice ?? "") },
            otherCompanions: otherComps,
            tone: option.tone,
            guidedBeat: {
              prompt: option.prompt,
              canonicalReply: replyText,
              canonicalThought: thoughtText ?? "",
              setFlag: option.setFlag,
            },
            gameState: {
              realmName: realm.name,
              publicTitle,
              protagonistName: game.protagonist.name,
              originName: economy.origin.name,
              costumeName: economy.costume.name,
              day: game.day,
              questStage: game.companionQuests?.[companionId] ?? 0,
              kissDone: bondSceneDone(comp, "kiss"),
              nightDone: bondSceneDone(comp, "night"),
              righteous: game.righteous,
              demon: game.demon,
              renown: game.fame.renown,
              dread: game.fame.dread,
              influence: game.fame.influence,
              storyFlags: game.storyFlags,
              alignmentLabel: alignment.label,
              recentLogs: game.log.slice(0, 5),
              favoriteCompanionId: game.favoriteCompanionId,
              favoriteCompanionName: economy.favoriteCompanion?.name,
            },
            history: existingHistory.slice(-8),
            message: option.prompt,
          }),
        });
        if (response.ok) {
          const data = await response.json();
          if (typeof data.reply === "string" && data.reply.trim()) {
            replyText = data.reply.trim();
          }
          if (typeof data.innerThought === "string" && data.innerThought.trim()) {
            thoughtText = data.innerThought.trim();
          }
        }
      } catch {
        // Fallback smoothly to canonical prebaked reply
      } finally {
        setIsSendingChat(false);
      }
    }

    sound.message();

    const replyMsg: ChatMessage = {
      id: `c_${Date.now() + 1}`,
      role: "companion",
      text: replyText,
      innerThought: thoughtText,
      isFadeToBlack: option.isFadeToBlack,
      timestamp: Date.now() + 1,
      statSummary: statParts.length > 0 ? statParts.join(" · ") : undefined,
    };

    setGame((prev) => {
      const nextFlags =
        option.setFlag && !prev.storyFlags.includes(option.setFlag)
          ? [...prev.storyFlags, option.setFlag]
          : prev.storyFlags;
      const prevProg = prev.companionStoryProgress?.[companionId] ?? {
        lastCompletedEpisodeDay: 0,
        completedEpisodes: [],
      };
      // A talk's place is saved as it goes, so leaving half-way (to answer a visit, say) and coming back
      // carries on from the same part instead of starting the talk over (playtest).
      const inEp = prevProg.inEpisode?.id === episodeMeta?.episodeId ? prevProg.inEpisode : undefined;
      const nextStoryProgress = episodeMeta?.isFinalBeat
        ? {
            ...(prev.companionStoryProgress ?? {}),
            [companionId]: {
              lastCompletedEpisodeDay: prev.day,
              lastCompletedAt: Date.now(),
              completedEpisodes: prevProg.completedEpisodes.includes(episodeMeta.episodeId)
                ? prevProg.completedEpisodes
                : [...prevProg.completedEpisodes, episodeMeta.episodeId],
              inEpisode: undefined,
            },
          }
        : episodeMeta
        ? {
            ...(prev.companionStoryProgress ?? {}),
            [companionId]: {
              ...prevProg,
              inEpisode: {
                id: episodeMeta.episodeId,
                step: (inEp?.step ?? 0) + 1,
                used: [...(inEp?.used ?? []), ...(option.id ? [option.id] : [])],
              },
            },
          }
        : prev.companionStoryProgress;

      // Your reply in each part, kept for her book (game/companionBook.ts).
      const talkReplies =
        episodeMeta?.isFinalBeat && option.id
          ? { ...(prev.talkReplies ?? {}), [episodeMeta.episodeId]: [...(inEp?.used ?? []), option.id] }
          : prev.talkReplies;
      return {
        ...prev,
        righteous: prev.righteous + (deltas.righteous ?? 0),
        demon: prev.demon + (deltas.demon ?? 0),
        storyFlags: nextFlags,
        companionStoryProgress: nextStoryProgress,
        talkReplies,
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next = {
            ...c,
            affection: clampStat(c.affection + (deltas.affection ?? 0)),
            trust: clampStat(c.trust + (deltas.trust ?? 0)),
            awe: clampStat(c.awe + (deltas.awe ?? 0)),
            jealousy: clampStat(c.jealousy + (deltas.jealousy ?? 0)),
            corruption: clampStat(
              c.corruption + (deltas.corruption ?? 0),
              -100,
              100
            ),
            lastThought: thoughtText || c.lastThought,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        counters: {
          ...prev.counters,
          chats: (prev.counters?.chats ?? 0) + 1,
        },
        dailyQuests: advanceQuestProgress(prev.dailyQuests, "chat", 1),
        chatHistory: {
          ...prev.chatHistory,
          [companionId]: trimChatHistory([...withBeat(prev.chatHistory[companionId] ?? []), userMsg, replyMsg]),
        },
      };
    });
  };

  const handleTriggerMilestone = (
    companionId: string,
    milestone: MilestoneSceneDef
  ) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp) return;
    if ((comp.completedMilestones ?? []).includes(milestone.id)) return;
    if (milestone.elevationRank && comp.formalRank) return;
    // Bond scenes follow her talks and rest between them (game/bondPacing.ts); the UI says when.
    if (bondScenePace(milestone, comp, game)) return;
    if (comp.affection < milestone.reqAffection || comp.trust < milestone.reqTrust) {
      return;
    }
    if (
      milestone.reqQuestStage !== undefined &&
      (game.companionQuests?.[companionId] ?? 0) < milestone.reqQuestStage
    ) {
      return;
    }
    if (milestone.reqTalk && !(game.companionStoryProgress?.[companionId]?.completedEpisodes ?? []).includes(milestone.reqTalk)) {
      return;
    }

    sound.breakthrough();

    const d = milestone.deltas;
    const parts: string[] = [];
    if (d.affection) parts.push(`+${d.affection} ${comp.gender === "male" ? "Brotherhood" : "Affection"}`);
    if (d.trust) parts.push(`+${d.trust} Trust`);
    if (d.awe) parts.push(`+${d.awe} Awe`);
    if (d.jealousy) parts.push(`${d.jealousy} Jealousy`);
    if (milestone.elevationRank) parts.push(`Crowned: ${milestone.elevationRank}`);

    const sceneMsg: ChatMessage = {
      id: `ms_${Date.now()}`,
      role: "companion",
      text: milestone.sceneText,
      innerThought: milestone.innerThought,
      isFadeToBlack: milestone.isFadeToBlack,
      timestamp: Date.now(),
      statSummary: parts.join(" · "),
    };

    const logMsg = milestone.elevationRank
      ? `Crowned ${comp.name} as ${milestone.elevationRank}!`
      : `Experienced "${milestone.title}" with ${comp.name}.`;

    setGame((prev) => ({
      ...prev,
      righteous: prev.righteous + (d.righteous ?? 0),
      demon: prev.demon + (d.demon ?? 0),
      storyFlags: [...prev.storyFlags, milestoneFlag(companionId, (comp.completedMilestones?.length ?? 0) + 1)],
      companions: prev.companions.map((c) => {
        if (c.id !== companionId) return c;
        const next: Companion = {
          ...c,
          affection: clampStat(c.affection + (d.affection ?? 0)),
          trust: clampStat(c.trust + (d.trust ?? 0)),
          awe: clampStat(c.awe + (d.awe ?? 0)),
          jealousy: clampStat(c.jealousy + (d.jealousy ?? 0)),
          corruption: clampStat(c.corruption + (d.corruption ?? 0), -100, 100),
          kissCount:
            milestone.kind === "kiss" ? (c.kissCount ?? 0) + 1 : c.kissCount,
          trystCount: milestone.isFadeToBlack
            ? (c.trystCount ?? 0) + 1
            : c.trystCount,
          formalRank: milestone.elevationRank ?? c.formalRank,
          completedMilestones: [...(c.completedMilestones ?? []), milestone.id],
          lastThought: milestone.innerThought,
        };
        next.romanceStage = computeRomanceStage(next);
        return next;
      }),
      dailyQuests: advanceQuestProgress(prev.dailyQuests, "chat", 1),
      // The scene plays as its own pop-up and is replayed from her page (Story); it no longer repeats in her chat.
      chatHistory: prev.chatHistory,
      log: appendLog(prev.log, prev.day, logMsg),
    }));

    const resolvedVisual = resolveMilestoneIllustration(comp, milestone);

    setPivotalScene({
      id: `ms_${comp.id}_${milestone.id}_${Date.now()}`,
      kind: milestone.elevationRank
        ? "elevation"
        : milestone.isFadeToBlack
        ? "tryst"
        : milestone.kind === "kiss"
        ? "kiss"
        : "recruit",
      title: milestone.title,
      // A short eyebrow (playtest: the scene's whole summary sat here in capitals, three lines long).
      subtitle: comp.name,
      backdropUrl: resolvedVisual.backdropUrl,
      isFullEventCg: resolvedVisual.isFullEventCg,
      sceneBadge: resolvedVisual.sceneBadge,
      companionId: comp.id,
      companionName: comp.name,
      companionPortrait: resolvedVisual.companionPortrait,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: milestone.sceneText,
      innerThought: milestone.innerThought,
      statLine: parts.join(" · "),
      sealText: milestone.elevationRank
        ? milestone.elevationRank
        : milestone.isFadeToBlack
        ? "Crimson Curtain"
        : milestone.kind === "kiss"
        ? "Stolen Kiss"
        : "Bond scene",
      isFadeToBlack: milestone.isFadeToBlack,
    });
  };

  const handleReplayMilestone = (
    companionId: string,
    milestone: MilestoneSceneDef
  ) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp) return;
    const resolvedVisual = resolveMilestoneIllustration(comp, milestone);
    setPivotalScene({
      id: `replay_${comp.id}_${milestone.id}_${Date.now()}`,
      kind: milestone.elevationRank
        ? "elevation"
        : milestone.isFadeToBlack
        ? "tryst"
        : milestone.kind === "kiss"
        ? "kiss"
        : "recruit",
      title: milestone.title,
      subtitle: comp.name,
      backdropUrl: resolvedVisual.backdropUrl,
      isFullEventCg: resolvedVisual.isFullEventCg,
      sceneBadge: resolvedVisual.sceneBadge,
      companionId: comp.id,
      companionName: comp.name,
      companionPortrait: resolvedVisual.companionPortrait,
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: milestone.sceneText,
      innerThought: milestone.innerThought,
      sealText: milestone.elevationRank ?? "Memory Scroll",
      isFadeToBlack: milestone.isFadeToBlack,
    });
  };

  /** A shared night already lived, replayed from either woman's Story page (no rewards, nothing changes). */
  const handleReplayJoint = (jointId: string) => {
    const js = JOINT_SCENES.find((j) => j.id === jointId);
    const host = js && game.companions.find((c) => c.id === js.hostId);
    const guest = js && game.companions.find((c) => c.id === js.guestId);
    if (!js || !host || !guest) return;
    const jointCg = resolveJointSceneCg(host.id, guest.id, false, js.id, js.title);
    setPivotalScene({
      id: `replay_joint_${js.id}_${Date.now()}`,
      kind: "joint",
      title: js.title,
      subtitle: `${host.name} & ${guest.name} · Shared Night`,
      backdropUrl: jointCg.backdropUrl,
      isFullEventCg: true,
      sceneBadge: jointCg.sceneBadge,
      companionId: host.id,
      companionName: host.name,
      companionPortrait: lingeriePortrait(host, host.trystCount ?? 0),
      secondCompanionId: guest.id,
      secondCompanionName: guest.name,
      secondCompanionPortrait: lingeriePortrait(guest, guest.trystCount ?? 0),
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: js.scene,
      sealText: "Memory Scroll",
      isFadeToBlack: true,
    });
  };

  /** Free-typed AI chat (AI mode). Keeps the player's text on failure. */
  const handleSaveProfile = (name: string, originId: string, traitId: string) => {
    const typed = name.trim().slice(0, 28);
    // A name the Script already holds (Lin Feng, a companion) would make the tale call you someone else.
    const cleanName = typed && !canonNameTaken(typed) ? typed : "Mo Xuanye";
    const origin = ORIGINS.find((o) => o.id === originId) ?? ORIGINS[0];
    const trait = TRAITS.find((t) => t.id === traitId) ?? TRAITS[0];
    const isOpeningCreation = !game.protagonist.customized;
    sound.harvest();
    // The story calls the Sovereign by this name from now on (game/playerName.ts).
    setPlayerName(cleanName);
    setGame((prev) => {
      const firstCustom = !prev.protagonist.customized;
      return {
        ...prev,
        companions: withFreshCompanionText(prev.companions),
        stones: firstCustom
          ? prev.stones + Math.max(0, origin.startingStones - 20)
          : prev.stones,
        // A new game is story-led: tabs and systems open as the tale reaches them (game/storyUnlocks.ts).
        ...(firstCustom && !prev.protagonist.customized ? { storyLed: true } : {}),
        righteous: firstCustom ? origin.startingRighteous : prev.righteous,
        demon: firstCustom ? origin.startingDemon : prev.demon,
        protagonist: {
          ...prev.protagonist,
          name: cleanName,
          originId: origin.id,
          traitId: trait.id,
          customized: true,
        },
        log: appendLog(
          prev.log,
          prev.day,
          firstCustom
            ? `Chronicle begins for ${cleanName}, ${origin.name} (${trait.name}). Cloudpeak Courtyard awaits your cultivation.`
            : `Dao Identity inscribed: ${cleanName} (${origin.name}).`
        ),
      };
    });

    if (isOpeningCreation) {
      setCreatorOpen(false);
      setCurrentTab("cultivate");
      setCultivateSubView("abode");
      setPivotalScene({
        id: `prologue_${Date.now()}`,
        kind: "breakthrough",
        title: PROLOGUE_TITLE,
        subtitle: `${origin.name} · ${trait.name}`,
        backdropUrl: SCENE_BACKDROPS.abode,
        protagonistPortrait: protagonistPortraitUrl,
        protagonistFilter: economy.costume.portraitFilter,
        protagonistName: cleanName,
        // The reborn founder, cast as this era's villain again (data/story/prologue.ts).
        narrative: personalize(`${PROLOGUE_HOOKS[origin.id] ?? PROLOGUE_HOOKS.fallen_noble}\n\n${PROLOGUE_BODY}`),
        innerThought: personalize(PROLOGUE_THOUGHT),
        statLine: `${origin.bonusLabel} · Trait: ${trait.name}`,
        sealText: "Prologue Begins",
      });
    }
  };

  const handleResetSave = () => {
    clearSavedGame();
    const fresh = newGameState();
    setActiveChatId(null);
    setChatError(null);
    setFateError(null);
    setGatheringError(null);
    setIsHostingGathering(false);
    setOfflineGainNotice(null);
    setPivotalScene(null);
    setActiveDispatch(null);
    setSettingsOpen(false);
    setCurrentTab("cultivate");
    setCultivateSubView("abode");
    setSectSubView("city");
    setCompSubTab("roster");
    setCompRosterFilter("active");
    setExpSubView("world");
    setGame(fresh);
    setCreatorOpen(true);
  };

  // --- Main Story Saga, Companion Bond Questlines & Pop-Up Dispatches ---
  /** The extra spoils of a story scene (pills, herbs, seeds, materials, scrolls), named. */
  const storyExtras = (bt: (typeof MAIN_STORY_CHAPTERS)[number]["beats"][number]): string =>
    [
      ...Object.entries(bt.rewardPills ?? {}).map(([k, n]) => `${n} ${PILLS.find((p) => p.key === k)?.name ?? k}`),
      ...Object.entries(bt.rewardHerbs ?? {}).map(([k, n]) => `${n} ${CROPS[k as CropKey]?.name ?? k}`),
      ...Object.entries(bt.rewardSeeds ?? {}).map(([k, n]) => `${n} ${CROPS[k as CropKey]?.name ?? k} seeds`),
      ...Object.entries(bt.rewardResources ?? {}).map(([k, n]) => `${n} ${RESOURCES[k as ResourceKey]?.name ?? k}`),
      ...Object.entries(bt.rewardScrolls ?? {}).map(([k, n]) => `${n} ${SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k}`),
    ].join(", ");

  const handleClaimStoryBeat = (choiceIndex?: number) => {
    const chapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex];
    if (!chapter) return;
    const beat = chapter.beats[game.storyBeatIndex];
    if (!beat) return;
    if (!evaluateStoryObjective(beat, game, economy.playerPower).met) return;

    const chosen =
      beat.choices && choiceIndex !== undefined ? beat.choices[choiceIndex] : undefined;
    if (beat.choices && !chosen) return;
    const isChapterEnd = game.storyBeatIndex >= chapter.beats.length - 1;
    // Closing a chapter leaves its heirloom (game/storyHeirloom.ts): rolled once here, so the reveal shows the piece given.
    const heirloom = isChapterEnd ? chapterHeirloom(game, chapter.id) : null;

    sound.breakthrough();

    setGame((prev) => {
      const ch = MAIN_STORY_CHAPTERS[prev.storyChapterIndex];
      const bt = ch?.beats[prev.storyBeatIndex];
      if (!ch || !bt) return prev;

      const nextHerbs = { ...prev.herbs };
      if (bt.rewardHerbs) {
        (Object.entries(bt.rewardHerbs) as [CropKey, number][]).forEach(([k, amt]) => {
          nextHerbs[k] = (nextHerbs[k] ?? 0) + amt;
        });
      }
      const nextSeeds = { ...prev.seeds };
      if (bt.rewardSeeds) {
        (Object.entries(bt.rewardSeeds) as [CropKey, number][]).forEach(([k, amt]) => {
          nextSeeds[k] = (nextSeeds[k] ?? 0) + amt;
        });
      }
      const nextResources = { ...prev.resources };
      if (bt.rewardResources) {
        (Object.entries(bt.rewardResources) as [ResourceKey, number][]).forEach(([k, amt]) => {
          nextResources[k] = (nextResources[k] ?? 0) + amt;
        });
      }
      const nextPills = { ...prev.pills };
      if (bt.rewardPills) {
        (Object.entries(bt.rewardPills) as [PillKey, number][]).forEach(([k, amt]) => {
          nextPills[k] = (nextPills[k] ?? 0) + amt;
        });
      }
      const nextScrolls = { ...prev.scrolls };
      if (bt.rewardScrolls) {
        (Object.entries(bt.rewardScrolls) as [ScrollKey, number][]).forEach(([k, amt]) => {
          nextScrolls[k] = (nextScrolls[k] ?? 0) + amt;
        });
      }

      const nextFlags =
        chosen?.setFlag && !prev.storyFlags.includes(chosen.setFlag)
          ? [...prev.storyFlags, chosen.setFlag]
          : prev.storyFlags;

      let nextChapterIdx = prev.storyChapterIndex;
      let nextBeatIdx = prev.storyBeatIndex + 1;
      if (nextBeatIdx >= ch.beats.length) {
        nextChapterIdx = prev.storyChapterIndex + 1;
        nextBeatIdx = 0;
      }

      const extras = [storyExtras(bt), isChapterEnd && heirloom ? `the ${heirloom.name}` : ""].filter(Boolean).join(", ");
      // Stones scale with your income (a flat 220 meant nothing mid-game), as settled when the scene began.
      const storyStones = promisedStoryStones(bt, prev, calculateEconomyRates(prev).stonesPerSec);
      const summaryMsg = chosen
        ? `${bt.title}: ${chosen.outcomeText} (+${bt.rewardInsight} Dao Insight, +${storyStones.toLocaleString()} Stones${extras ? `, ${extras}` : ""})`
        : `${bt.title}, written into your story. +${bt.rewardInsight} Dao Insight, +${storyStones.toLocaleString()} Stones${extras ? `, ${extras}` : ""}.`;

      queueRewardBurst("stones", storyStones, 0);
      queueRewardBurst("insight", bt.rewardInsight, 110);

      const consequenced = applyChoiceConsequence(grantChapterHeirloom(prev, ch.id, isChapterEnd ? heirloom : null), chosen?.setFlag);
      return {
        ...consequenced,
        // A demonic stance stirs the Righteous Alliance (game/throne.ts).
        throne: storyChoicePressure(prev, chosen?.type),
        companions: consequenced.companions,
        lastReactions: chosen?.setFlag ? consequenced.lastReactions : prev.lastReactions,
        stones: prev.stones + storyStones,
        insightPoints: prev.insightPoints + bt.rewardInsight,
        righteous: prev.righteous + (chosen?.r ?? 0),
        demon: prev.demon + (chosen?.d ?? 0),
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (chosen?.fame ?? 0),
          dread: prev.fame.dread + (chosen?.infamy ?? 0),
          influence: prev.fame.influence + (chosen?.influence ?? 0),
        },
        herbs: nextHerbs,
        seeds: nextSeeds,
        resources: nextResources,
        pills: nextPills,
        scrolls: nextScrolls,
        storyFlags: nextFlags,
        storyBeatAt: Date.now(),
        storyLog: [...(prev.storyLog ?? []), { beatId: bt.id, choice: chosen ? choiceIndex : undefined, at: Date.now() }],
        storyChapterIndex: nextChapterIdx,
        storyBeatIndex: nextBeatIdx,
        log: appendLog(prev.log, prev.day, summaryMsg),
      };
    });

    if (heirloom) {
      // The heirloom's grade moment, over the chapter's closing scene.
      window.setTimeout(() => emitFuseCelebration([{ name: heirloom.name, rarity: heirloom.rarity, recipeId: gearArtKey(heirloom), slot: heirloom.slot }]), 900);
    }
    if (chosen) {
      const isEnding = Boolean(chosen.setFlag && (ENDING_FLAGS as string[]).includes(chosen.setFlag));
      const shortTitle = chapter.title.replace(/^Chapter [IVXLC]+ · /, "");
      if (isEnding) epilogueNext.current = true;
      setPivotalScene({
        id: `story_${beat.id}_${Date.now()}`,
        kind: "breakthrough",
        // The moment is the title, the eyebrow where it belongs (as the prologue reads).
        title: isEnding ? "Your ending" : beat.title,
        subtitle: `Chapter ${roman(chapter.chapterNum)} · ${shortTitle}`,
        // The moment's own CG (or the chapter's painting), shown whole when it is painted.
        backdropUrl: storyArt(chapter.id, beat.id),
        isFullEventCg: hasStoryArt(beat.id),
        protagonistPortrait: protagonistPortraitUrl,
        protagonistFilter: economy.costume.portraitFilter,
        protagonistName: game.protagonist.name,
        // What came of the choice only: the moment itself was just read in the scroll, above the choices.
        narrative: chosen.outcomeText || beatNarration(beat, game.storyFlags, game),
        statLine: `+${beat.rewardInsight} Dao Insight · +${promisedStoryStones(beat, game, economy.stonesPerSec).toLocaleString()} Spirit Stones${
          storyExtras(beat) ? ` · ${storyExtras(beat)}` : ""
        }${heirloom ? ` · Heirloom: ${heirloom.name}` : ""}${chosen.setFlag ? ` · Remembered · ${getFlagDisplayName(chosen.setFlag)}` : ""}`,
        sealText: isEnding
          ? `${getFlagDisplayName(chosen.setFlag!).replace(/^Ending: /, "")}, written`
          : isChapterEnd
          ? `${shortTitle}, written`
          : `Chapter ${roman(chapter.chapterNum)}`,
      });
    }
  };

  /** A chapter of her tale as a full-screen scene (also replayed from her page): her own painting, never cards. */
  const showTaleScene = (comp: Companion, stepIndex: number, replay = false, stonesPaid?: number, keepsake?: GearInstance | null) => {
    const questDef = getCompanionBondQuest(comp, game);
    const step = questDef.steps[stepIndex];
    if (!step) return;
    const totalStages = questDef.steps.length;
    const stageNum = stepIndex + 1;
    const painted = taleArt(comp, stageNum);
    setPivotalScene({
      id: `bond_scene_${comp.id}_${stepIndex}_${Date.now()}`,
      kind: stageNum >= totalStages ? "elevation" : "recruit",
      // "TALE II · LIN YUE" above the chapter's own title (it read "Chapter 1/4 · … (1/4)" before).
      title: step.title.replace(/^[IVXL]+\.\s*/, ""),
      subtitle: replay ? `${comp.name} · Tale ${roman(stageNum)}` : comp.name,
      backdropUrl: painted ?? SCENE_BACKDROPS.pavilion,
      isFullEventCg: Boolean(painted),
      companionId: comp.id,
      companionName: comp.name,
      // Bond-quest steps never show lingerie (pose 4): the first night belongs to milestone 4.
      companionPortrait: getCompanionArtByStage(comp, Math.min(3, Math.max(0, stageNum - 1))),
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      // The whole chapter in one place: how it began, then how it ends (the tale's page shows only its needs).
      narrative: `${step.storyPrompt}\n\n${step.completionReply}`,
      innerThought: step.innerThought,
      statLine: replay
        ? undefined
        : `+${step.rewardInsight} Dao Insight · +${stonesPaid ?? step.rewardStones} Stones · +${step.affGain} ${comp.gender === "male" ? "Brotherhood" : "Affection"}`,
      sealText: replay ? "Memory Scroll" : stageNum >= totalStages ? "Covenant Fulfilled" : `Tale ${roman(stageNum)}`,
      ...(keepsake ? { keepsake: keepsakeOf(keepsake), celebrate: true } : {}),
    });
  };

  /** A sovereign's court tale, one stage a day (useCultivationActions.handleAdvanceMaidenQuest): its scene, full
   *  screen like her tale; the last stage is her oath, with her keepsake and the way to her court for the pact. */
  const showCourtTaleScene = (comp: Companion, stepIndex: number, keepsake?: GearInstance | null) => {
    const questDef = MAIDEN_QUESTLINES.find((q) => q.companionId === comp.id);
    const step = questDef?.steps[stepIndex];
    if (!questDef || !step) return;
    const stageNum = stepIndex + 1;
    const sworn = stageNum >= questDef.steps.length;
    const painted = courtTaleArt(comp, stageNum);
    const domain = artFor("domains", questDef.realmId, "mid");
    const affWord = comp.gender === "male" ? "Brotherhood" : "Affection";
    const statLine = `+${step.insightGain} Dao Insight · +${step.affGain} ${affWord}${step.trustGain ? ` · +${step.trustGain} Trust` : ""}`;
    // Written as scenes (data/domains/oath): pages over the stage's painting, and the Sworn ceremony after the vow.
    const writing = maidenOath(comp.id);
    const pages = writing?.stages[stepIndex];
    if (writing && pages?.length) {
      setOathScene({
        companion: comp,
        stepIndex,
        stageTitle: step.title.replace(/^[IVXL]+\.\s*/, ""),
        pages,
        art: painted ?? domain,
        statLine,
        sworn: sworn
          ? {
              title: writing.swornTitle,
              line: writing.swornLine,
              realmName: REALM_TARGETS.find((t) => t.id === questDef.realmId)?.name ?? "",
              realmArt: artFor("domains", questDef.realmId),
              art: artFor("sworn", comp.id),
              keepsake: keepsake ? keepsakeOf(keepsake) : null,
              onToCourt: () => handleActionJump("expeditions", `court:${questDef.realmId}`),
            }
          : undefined,
      });
      return;
    }
    setPivotalScene({
      id: `court_scene_${comp.id}_${stepIndex}_${Date.now()}`,
      kind: sworn ? "elevation" : "recruit",
      title: step.title.replace(/^[IVXL]+\.\s*/, ""),
      subtitle: `${comp.name} · ${questDef.title}`,
      backdropUrl: painted ?? domain ?? SCENE_BACKDROPS.pavilion,
      isFullEventCg: Boolean(painted),
      companionId: comp.id,
      companionName: comp.name,
      companionPortrait: getCompanionArtByStage(comp, Math.min(3, Math.max(0, stageNum - 1))),
      protagonistPortrait: protagonistPortraitUrl,
      protagonistFilter: economy.costume.portraitFilter,
      protagonistName: game.protagonist.name,
      narrative: step.desc,
      statLine: `+${step.insightGain} Dao Insight · +${step.affGain} ${comp.gender === "male" ? "Brotherhood" : "Affection"}${step.trustGain ? ` · +${step.trustGain} Trust` : ""}`,
      sealText: sworn ? "Sworn" : `Court ${roman(stageNum)}`,
      ...(keepsake ? { keepsake: keepsakeOf(keepsake), celebrate: true } : {}),
      ...(sworn
        ? {
            action: {
              label: "To her court",
              run: () => handleActionJump("expeditions", `court:${questDef.realmId}`),
            },
          }
        : {}),
    });
  };

  // Dev only: open a realm sovereign's court stage from the console or a test script (window.__daoOath("yunxi", 2)).
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    (window as unknown as { __daoOath?: unknown }).__daoOath = (id: string, stepIndex: number) => {
      const comp = game.companions.find((c) => c.id === id);
      if (comp) showCourtTaleScene(comp, stepIndex, null);
    };
  });

  // Every ready commission at once (game/commissions.ts): each pays from what the ones before it left.
  const handleDeliverAllCommissions = (ids: string[]) => {
    const ctx = { playerPower: economy.playerPower, stoneMult: economy.skillBonuses.bondQuestStoneMult };
    const at = Date.now();
    const preview = deliverAllCommissions(game, ids, ctx, at);
    if (!preview.delivered.length) return;
    sound.breakthrough();
    queueRewardBurst("stones", preview.delivered.reduce((n, d) => n + d.stones, 0), 0);
    queueRewardBurst("insight", preview.delivered.reduce((n, d) => n + d.insight, 0), 110);
    setGame((prev) => deliverAllCommissions(prev, ids, ctx, at).state);
    // Each chapter replays from her page; play the one that left a keepsake (or the only one).
    const shown = preview.delivered.find((d) => d.keepsake) ?? (preview.delivered.length === 1 ? preview.delivered[0] : undefined);
    const comp = shown && game.companions.find((c) => c.id === shown.companionId);
    if (shown && comp) showTaleScene(comp, shown.stepIndex, false, shown.stones, shown.keepsake);
    // Several at once with no scene to play: one line says what went out (the sheet used to just close).
    else {
      const stones = preview.delivered.reduce((n, d) => n + d.stones, 0);
      showShutNote(`${preview.delivered.length} tales delivered${stones > 0 ? ` · +${formatQi(stones)} Spirit Stones` : ""}`);
    }
  };
  const handleAdvanceCompanionBondQuest = (companionId: string) => {
    const comp = game.companions.find((c) => c.id === companionId);
    if (!comp || !comp.recruited) return;
    const questDef = getCompanionBondQuest(comp, game);
    const totalStages = questDef.steps.length;

    const stage = game.companionQuests?.[companionId] ?? 0;
    if (stage >= totalStages) return;
    const step = questDef.steps[stage];
    if (!step) return;
    // A rest between chapters (game/taleRest.ts).
    if (taleRestLeft(game, companionId) > 0) return;

    const forgedCount = Math.max(
      game.counters?.forged ?? 0,
      game.inventoryGear?.length ?? 0
    );
    if (comp.affection < step.reqAffection) return;
    if (step.reqTrust !== undefined && comp.trust < step.reqTrust) return;
    if (step.reqStones && game.stones < step.reqStones) return;
    if (step.reqPills && (game.pills.qiPill ?? 0) < step.reqPills) return;
    if (step.reqIncense && (game.pills.lotusIncense ?? 0) < step.reqIncense) return;
    if (step.reqPower && economy.playerPower < step.reqPower) return;
    if (step.reqForgedCount && forgedCount < step.reqForgedCount) return;

    if (step.reqHerbs) {
      const ok = (Object.entries(step.reqHerbs) as [CropKey, number][]).every(
        ([k, amt]) => (game.herbs[k] ?? 0) >= amt
      );
      if (!ok) return;
    }
    if (step.reqResources) {
      const ok = (Object.entries(step.reqResources) as [ResourceKey, number][]).every(
        ([k, amt]) => (game.resources[k] ?? 0) >= amt
      );
      if (!ok) return;
    }
    if (step.reqScrolls) {
      const ok = (Object.entries(step.reqScrolls) as [ScrollKey, number][]).every(
        ([k, amt]) => (game.scrolls[k] ?? 0) >= amt
      );
      if (!ok) return;
    }

    sound.breakthrough();
    const stonesReward = Math.round(
      step.rewardStones * economy.skillBonuses.bondQuestStoneMult
    );
    queueRewardBurst("stones", stonesReward, 0);
    queueRewardBurst("insight", step.rewardInsight, 110);
    const nextStage = stage + 1;
    // Chapter IV leaves a piece of her: a named keepsake to wear (game/taleKeepsake.ts).
    const keepsake = nextStage === KEEPSAKE_CHAPTER && !hasKeepsake(game, "tale", companionId) ? makeKeepsake(game, comp, "tale") : null;

    const sceneMsg: ChatMessage = {
      id: `bond_${companionId}_${Date.now()}`,
      role: "companion",
      text: step.completionReply,
      innerThought: step.innerThought,
      timestamp: Date.now(),
      statSummary: `Bond Stage ${nextStage}/${totalStages} · +${step.affGain} ${comp.gender === "male" ? "Brotherhood" : "Affection"} · +${step.trustGain} Trust · +${step.rewardInsight} Dao Insight`,
    };

    setGame((prev) => {
      const nextHerbs = { ...prev.herbs };
      if (step.reqHerbs) {
        (Object.entries(step.reqHerbs) as [CropKey, number][]).forEach(([k, amt]) => {
          nextHerbs[k] -= amt;
        });
      }
      const nextResources = { ...prev.resources };
      if (step.reqResources) {
        (Object.entries(step.reqResources) as [ResourceKey, number][]).forEach(([k, amt]) => {
          nextResources[k] -= amt;
        });
      }
      const nextScrolls = { ...prev.scrolls };
      if (step.reqScrolls) {
        (Object.entries(step.reqScrolls) as [ScrollKey, number][]).forEach(([k, amt]) => {
          nextScrolls[k] -= amt;
        });
      }
      const nextPills = { ...prev.pills };
      if (step.reqPills) {
        nextPills.qiPill = Math.max(0, (nextPills.qiPill ?? 0) - step.reqPills);
      }
      if (step.reqIncense) {
        nextPills.lotusIncense = Math.max(
          0,
          (nextPills.lotusIncense ?? 0) - step.reqIncense
        );
      }
      const nextFlags =
        step.setFlag && !prev.storyFlags.includes(step.setFlag)
          ? [...prev.storyFlags, step.setFlag]
          : prev.storyFlags;

      const after: GameState = {
        ...prev,
        stones: prev.stones - (step.reqStones ?? 0) + stonesReward,
        herbs: nextHerbs,
        resources: nextResources,
        scrolls: nextScrolls,
        pills: nextPills,
        insightPoints: prev.insightPoints + step.rewardInsight,
        storyFlags: nextFlags,
        companionQuests: {
          ...prev.companionQuests,
          [companionId]: nextStage,
        },
        taleFinishedAt: { ...(prev.taleFinishedAt ?? {}), [companionId]: Date.now() },
        companions: prev.companions.map((c) => {
          if (c.id !== companionId) return c;
          const next: Companion = {
            ...c,
            affection: clampStat(c.affection + step.affGain),
            trust: clampStat(c.trust + step.trustGain),
            awe: clampStat(c.awe + (step.aweGain ?? 0)),
            lastThought: step.innerThought,
          };
          next.romanceStage = computeRomanceStage(next);
          return next;
        }),
        // The chapter plays as its own pop-up and is replayed from her page (Story); not repeated in her chat.
        chatHistory: prev.chatHistory,
        log: appendLog(
          prev.log,
          prev.day,
          `${comp.name}’s tale (${nextStage}/${totalStages}): “${step.title.replace(/^[IVXL]+\.\s*/, "")}” · +${step.rewardInsight} Dao Insight, +${stonesReward} Stones`
        ),
      };
      // Skill XP through addSkillXp, so a level it crosses is announced and its milestone paid (added raw, it never was).
      const withXp = step.xpBonus ? addSkillXp(after, step.xpBonus.skill, step.xpBonus.amount) : after;
      return keepsake ? grantKeepsake(withXp, companionId, "tale", keepsake) : withXp;
    });

    showTaleScene(comp, nextStage - 1, false, stonesReward, keepsake);
  };

  const handleResolveDispatch = (dispatchId: string, choiceIndex: number) => {
    const dispatch =
      (activeDispatch?.id === dispatchId ? activeDispatch : null) ??
      game.pendingDispatches.find((d) => d.id === dispatchId);
    if (!dispatch) return;
    const ch = dispatch.choices[choiceIndex];
    if (!ch) return;

    sound.harvest();
    // The dialog stays open to show how the decree turned out; closing it is the player's (Session 7).

    setGame((prev) => {
      const r = REALMS[prev.realmIndex] ?? REALMS[0];
      const nextFlags =
        ch.setFlag && !prev.storyFlags.includes(ch.setFlag)
          ? [...prev.storyFlags, ch.setFlag]
          : prev.storyFlags;
      // Most recent last, so repeats can avoid what you just read.
      const nextSeen = [...prev.seenDispatchIds.filter((id) => id !== dispatch.defId), dispatch.defId];

      queueRewardBurst("stones", ch.stones, 0);
      queueRewardBurst("qi", ch.qi, 100);

      return {
        ...prev,
        righteous: prev.righteous + ch.r,
        demon: prev.demon + ch.d,
        ...qiGainFields(prev, ch.qi),
        stones: prev.stones + ch.stones,
        fame: {
          ...prev.fame,
          renown: prev.fame.renown + (ch.fame ?? 0),
          dread: prev.fame.dread + (ch.infamy ?? 0),
        },
        storyFlags: nextFlags,
        seenDispatchIds: nextSeen,
        pendingDispatches: prev.pendingDispatches.filter((d) => d.id !== dispatchId),
        companions: prev.companions.map((c) => {
          if (dispatch.speakerId && c.id === dispatch.speakerId) {
            const next = {
              ...c,
              affection: clampStat(c.affection + (ch.type === "demon" ? 5 : 4)),
              trust: clampStat(c.trust + (ch.type === "right" ? 5 : 2)),
            };
            next.romanceStage = computeRomanceStage(next);
            return next;
          }
          return c;
        }),
        log: appendLog(prev.log, prev.day, `${dispatch.title}: ${laterText(ch.msg, ch.msgAfter, prev.storyFlags)}`),
      };
    });
  };

  const handleTriggerManualDispatch = () => {
    const existing = game.pendingDispatches[0];
    if (existing) {
      sound.message();
      setActiveDispatch(existing);
      return;
    }
    // So many sought a day (the Shadow Hall's informants: game/shadowNet.ts); it had no limit, while the rumours
    // that come by themselves keep to one a day.
    if ((socialToday(game).sought ?? 0) >= soughtPerDay(netLevel(game))) return showShutNote("No more word today");
    const ev = pickEligibleDispatch(game);
    // No rumour fits yet (a new game): say so, the button answered with nothing.
    if (!ev) return showShutNote("No rumours on the mountain yet");
    sound.message();
    setGame((prev) => ({
      ...countSocial(prev, "sought"),
      pendingDispatches: [ev, ...prev.pendingDispatches].slice(0, 3),
    }));
    setActiveDispatch(ev);
  };

  // --- App shell: top bar, bottom nav, Journal, menu ---
  // A sovereign's unread lines show on the Realms tab (her card), everyone else's on Companions.
  const unreadIdsNow = game.unreadCompanionIds ?? [];
  const sovereignIds = new Set(REALM_TARGETS.map((t) => t.linkedCompanionId));
  const unreadCompCount = unreadIdsNow.filter((id) => !sovereignIds.has(id)).length;
  // Each realm's hall news scans the whole gear bag once per regalia slot: worked out at most every 10 s, or when the
  // unread list or the realm halls change, not on every tick (perf audit, Dec 2026).
  const realmsBadgeRef = useRef<{ at: number; deps: unknown[]; n: number }>({ at: 0, deps: [], n: 0 });
  const realmsBadgeDeps = [unreadIdsNow.join(","), game.domainCourts, game.inventoryGear, game.concord, game.currentLocationId];
  if (Date.now() - realmsBadgeRef.current.at > 10_000 || realmsBadgeDeps.some((d, i) => d !== realmsBadgeRef.current.deps[i])) {
    realmsBadgeRef.current = {
      at: Date.now(),
      deps: realmsBadgeDeps,
      n:
        REALM_TARGETS.filter((t) => unreadIdsNow.includes(t.linkedCompanionId ?? "") || hallHasNews(hallWaiting(game, t.id, Date.now()))).length +
        // A summit of the Concord ready to hold.
        (concordOpen(game) && concordReady(game).length > 0 ? 1 : 0),
    };
  }
  const realmsBadge = realmsBadgeRef.current.n;
  const journalCounts = getJournalCounts(game);


  // First-time feature cards: one at a time, only when nothing else is open.
  const [discovery, setDiscovery] = useState<Discovery | null>(null);
  const latestGame = useRef(game);
  latestGame.current = game;
  // Skill shortcuts from Cultivate, Sect halls and elsewhere open the skill page right where you
  // are (a sheet) instead of jumping to Character › Life, which stays the overview ledger.
  const [skillSheet, setSkillSheet] = useState<IdleSkillId | null>(null);
  // A visitor being met at the Grand Gate (the gate meeting pop-up).
  const [gateGreetId, setGateGreetId] = useState<string | null>(null);
  // Companions' word after a breakthrough: reopened from its Cultivate card.
  const [wordOpen, setWordOpen] = useState(false);
  // Free talk with a companion (its own screen, over her story chat).
  const [freeTalkId, setFreeTalkId] = useState<string | null>(null);
  const gateGreetCompanion = gateGreetId ? game.companions.find((c) => c.id === gateGreetId && !c.recruited) ?? null : null;
  /**
   * Open a companion from anywhere. A visitor still waiting at the gate is always met in the gate
   * pop-up (portrait, arrival, her gate steps); everyone else opens on her page.
   */
  const openCompanion = (cid: string) => {
    const v = game.companions.find((c) => c.id === cid);
    if (v && !v.recruited && !v.staysInDomain) {
      setJournalOpen(false);
      setGateGreetId(cid);
      return;
    }
    setJournalOpen(false);
    if (v?.staysInDomain) {
      // A sovereign's page opens in the Realms tab.
      setRealmHallOpen(null);
      setRealmPageId(cid);
      setCurrentTab("sovereigns");
      return;
    }
    setCompanionPageId(cid);
    setCompSubTab("roster");
    setCurrentTab("companions");
  };
  jumpRef.current = handleActionJump;
  const openSkillInPlace = (skill: IdleSkillId) => {
    setSkillSheet(skill);
  };

  // While a breakthrough or a minigame covers the whole screen, the page beneath stops drawing and its loops pause
  // (owner, Dec 2026: the breakthrough stuttered; the hidden page cost about a third of each frame). A beat after it
  // opens, so it covers the page first; at once when it closes.
  const sceneCover = breakthroughOpen || Boolean(minigame);
  // Counted with every other open scene (utils/windowNav.ts), so closing one never lifts another's cover.
  useEffect(() => (sceneCover ? holdSceneCover() : undefined), [sceneCover]);
  const somethingOpen =
    journalOpen || menuOpen || breakthroughOpen || Boolean(minigame) || settingsOpen || samsaraOpen || creatorOpen ||
    guideOpen || Boolean(pivotalScene) || rootOpen || Boolean(activeChatId) || Boolean(activeDispatch) ||
    Boolean(lifeSkillOpen) || Boolean(skillSheet) || Boolean(gateGreetId) || Boolean(freeTalkId) ||
    storyOpen || chronicleOpen || chapterCardIdx !== null || venturesOpen || stonesOpen || Boolean(troubleSceneId) ||
    throneOpen || Boolean(sealScene) || Boolean(audienceId) || seasonOpen || Boolean(festivalWith) || Boolean(eveWith);
  // The breakthrough word pops up by itself once (after the breakthrough screen closes).
  // It no longer pops up by itself (playtest: too many pop-ups): it waits in Journal › Messages.
  const wordAuto = false;
  const wordShown = wordOpen || wordAuto;
  const closeWord = () => {
    setWordOpen(false);
    setGame((prev) =>
      prev.companionWord && !prev.companionWord.seen ? { ...prev, companionWord: { ...prev.companionWord, seen: true } } : prev
    );
  };
  // A gathering moment or a masterwork (game.pendingMoment) shows once nothing bigger is open; it may sit over
  // a skill page, since that is where you gather and forge.
  const momentBlocked =
    journalOpen || menuOpen || breakthroughOpen || Boolean(minigame) || settingsOpen || samsaraOpen || creatorOpen ||
    guideOpen || Boolean(pivotalScene) || rootOpen || Boolean(activeChatId) || Boolean(activeDispatch) || Boolean(gateGreetId) ||
    Boolean(freeTalkId) || storyOpen || chronicleOpen || chapterCardIdx !== null || Boolean(discovery) || wordShown ||
    // Scenes of the court (a venture's trouble, a seal rite, an audience) are never interrupted either.
    Boolean(troubleSceneId) || Boolean(sealScene) || Boolean(audienceId);
  // Moments that come by themselves (a hall memory, a gathering moment, a scene at work) take their turn like the
  // other cards, so hall memories don't chain one straight after another; the ones you just caused open at once.
  const pm = game.pendingMoment;
  const momentKey = !pm || momentBlocked ? null : pm.kind === "hall" ? `hall:${pm.buildingId}` : pm.kind === "hallStage" ? `hallStage:${pm.buildingId}:${pm.stage}` : pm.kind === "gather" ? `gather:${pm.nodeId}` : pm.kind === "work" ? `work:${pm.companionId}:${pm.index}` : pm.kind === "parcel" ? `parcel:${pm.itemId}` : null;
  const momentTurn = useCardTurn(momentKey);
  const momentOpen = Boolean(pm) && !momentBlocked && (momentKey == null || momentTurn);
  const closeMoment = () => setGame((prev) => resolveMoment(prev));
  useEffect(() => {
    if (discovery || somethingOpen || wordShown || momentOpen) return;
    // Something newly unlocked waits in Journal › Messages instead of popping up.
    const t = window.setInterval(() => {
      const d = nextDiscovery(latestGame.current);
      if (d) setGame((prev) => markDiscoverySeen(addToInbox(prev, { kind: "discovery", discoveryId: d.id, at: Date.now() }), d.id));
    }, 4000);
    return () => window.clearInterval(t);
  }, [discovery, somethingOpen, wordShown, momentOpen]);
  const closeDiscovery = () => {
    if (discovery) setGame((prev) => markDiscoverySeen(prev, discovery.id));
    setDiscovery(null);
  };
  const followDiscovery = (d: Discovery) => {
    closeDiscovery();
    const companionId = d.cta?.companion?.(game);
    if (companionId) {
      openCompanion(companionId);
    } else if (d.cta?.guide) {
      openGuide(d.cta.guide);
    } else if (d.cta?.tab) {
      handleActionJump(d.cta.tab, d.cta.sub);
    }
  };

  const openLatestDispatch = () => {
    const latest = game.pendingDispatches[0];
    if (latest) {
      setActiveDispatch(latest);
    } else {
      handleTriggerManualDispatch();
    }
  };

  // Combat numbers shared by the Character stat tiles and the World battle screen.
  const critChancePct = Math.round(
    (0.06 +
      economy.protoGearBonus.critChanceBonus +
      ((economy.tech.element ?? "Earth") === "Metal"
        ? 0.04 + Math.max(0, economy.masteryLevel - 1) * 0.008
        : 0)) *
      100
  );
  const lifestealPct =
    Math.round(
      (economy.skillBonuses.lifestealPct * 100 +
        economy.protoGearBonus.lifestealPct +
        ((economy.tech.element ?? "Earth") === "Water"
          ? 2 + Math.max(0, economy.masteryLevel - 1) * 0.4
          : 0)) *
        10
    ) / 10;
  const totalBreakBonus =
    Math.min(BREAKTHROUGH_TUNING.itemBonusCap, game.breakBonus) +
    (game.breakPity ?? 0) +
    economy.blessing.breakBonus +
    economy.skillBonuses.breakBonus +
    economy.domainBonuses.breakBonus +
    economy.protoGearBonus.breakBonus +
    economy.lifeBonuses.breakBonus;

  const openCompanionChat = (cid: string) => {
    setJournalOpen(false);
    // A sovereign is talked with in her hall.
    if (game.companions.find((c) => c.id === cid)?.staysInDomain) return handleVisitDomain(cid);
    setChatError(null);
    // The talk is a scene over the page: closing it returns you where you opened it (the Abode's “Answer ›” used to
    // land on the roster).
    setActiveChatId(cid);
  };

  /** Answer a "seeks you out" card: file the visit into her history, then (optionally) go to her. */
  const answerVisit = (go: boolean | "story", arrived?: string) => {
    const v = game.pendingVisit;
    if (!v) return;
    setGame((prev) => {
      if (!prev.pendingVisit) return prev;
      const pv = prev.pendingVisit;
      // Filed under her visits (Companion page › History), not into her conversation, so a talk left
      // half-way reads on cleanly (playtest). Going to her when she asked you somewhere files her arrival after it.
      const filed = [{ text: pv.text, thought: pv.thought, at: pv.at }, ...(arrived ? [{ text: arrived, thought: "", at: Date.now() }] : [])];
      return {
        ...prev,
        pendingVisit: null,
        visitLog: {
          ...(prev.visitLog ?? {}),
          [pv.companionId]: [...(prev.visitLog?.[pv.companionId] ?? []), ...filed].slice(-30),
        },
      };
    });
    // Goes to her: a ready talk, or her chat when none is ready (VisitCard).
    if (go === "story") openCompanion(v.companionId);
    else if (go) openCompanionChat(v.companionId);
  };
  const visitComp = game.pendingVisit ? game.companions.find((c) => c.id === game.pendingVisit!.companionId) ?? null : null;
  // Court patronage: trouble at a venture announces itself once with a small card, taking its turn like the others.
  const troubleAnnounce = troubleToAnnounce(game);
  // Cards that are not urgent (someone seeking you, an invitation, a venture's trouble, the season's greeting, a found
  // outfit piece) no longer open by themselves: they wait on the Abode (WaitingRow) and open when tapped (owner, Dec
  // 2026: too many pop-ups, too fast). quietOpen is the one the player tapped.
  const [quietOpen, setQuietOpen] = useState<QuietKind | null>(null);
  const troubleKey = troubleAnnounce && quietOpen === "trouble" && !troubleSceneId && !venturesOpen ? troubleAnnounce : null;
  const troubleCardComp = troubleKey ? game.companions.find((c) => c.id === troubleKey) ?? null : null;
  const seasonDue = boot.phase === "done" && featureOpen(game, "gatherings") && seasonGreetDue(game);
  const seasonKey = seasonDue && quietOpen === "season" ? `season-${seasonNow().week}` : null;
  const callKey = game.pendingCalling && quietOpen === "call" ? `call-${game.pendingCalling.at}` : null;
  const [outfitFind, closeOutfitFind] = useOutfitFind(game);
  const wordFresh = useMemo(() => wordDeck(game, 20).filter((c) => c.fresh).length, [game.reign?.events, game.rumoursSeen]); // eslint-disable-line react-hooks/exhaustive-deps
  // What waits on the Abode (WaitingRow), in the order it is shown.
  const CALL_LABEL: Record<string, string> = { walk: "A walk", work: "Work", notes: "Notes", notice: "Noticed" };
  const waitingItems: WaitingItem[] = [];
  if (game.pendingVisit && visitComp) waitingItems.push({ kind: "visit", c: visitComp, label: "Seeks you" });
  if (game.pendingCalling) {
    const c = game.companions.find((x) => x.id === game.pendingCalling!.companionId) ?? null;
    waitingItems.push({ kind: "call", c, label: CALL_LABEL[game.pendingCalling.kind] ?? "Calls" });
  }
  if (troubleAnnounce) waitingItems.push({ kind: "trouble", c: game.companions.find((x) => x.id === troubleAnnounce) ?? null, label: "Trouble" });
  if (seasonDue) {
    const sn = seasonNow().season;
    waitingItems.push({ kind: "season", c: seasonGreeter(game), label: sn.charAt(0).toUpperCase() + sn.slice(1) });
  }
  if (outfitFind) waitingItems.push({ kind: "outfit", glyph: "衣", label: "Outfit piece" });
  // What used to stand as full-width slips above the Abode (a threat, the Lantern Festival, the season's Eve, the
  // Word of you) waits here as chips too (audit, Dec 2026: the first screen was all notices, the cave below the fold).
  const threat = game.shadow?.threat;
  if (threat) waitingItems.push({ kind: "threat", glyph: "護", urgent: true, label: `Threat · ${Math.max(0, Math.ceil((threat.until - Date.now()) / 3_600_000))}h`, onTap: () => { setShadowDeferred(threat.at); setShadowReopen(true); } });
  const sNow = seasonNow();
  const festivalHost = sNow.festival && !festivalTaken(game) ? lanternHost(game) : null;
  if (festivalHost) waitingItems.push({ kind: "festival", c: festivalHost, label: "Lanterns", onTap: () => setFestivalWith({ id: festivalHost.id, replay: false }) });
  if (sNow.eve && !eveTaken(game) && eveCompanions(game).length) waitingItems.push({ kind: "eve", glyph: "夜", label: "The Eve", onTap: () => setSeasonOpen(true) });
  if (wordFresh) waitingItems.push({ kind: "word", glyph: "聞", label: `Word · ${wordFresh >= 20 ? "20+" : wordFresh}`, onTap: () => setWordSheetOpen(true) });
  // Venture parcels: one chip for all of them, collected in one tap (owner, Dec 2026: the list had grown huge).
  const parcelsWaiting = (game.inbox ?? []).some((m) => m.kind === "parcel" && !m.claimed);
  if (parcelsWaiting) waitingItems.push({ kind: "parcels", glyph: "貨", label: "Deliveries" });
  const waitingKinds = waitingItems.map((w) => w.kind).join(",");
  useEffect(() => {
    // The card the player opened has been answered (or gone): nothing is open any more.
    if (quietOpen && !waitingKinds.split(",").includes(quietOpen)) setQuietOpen(null);
  }, [quietOpen, waitingKinds]);
  const answerCall = () => {
    const call = game.pendingCalling;
    if (!call) return;
    setGame((prev) => answerCalling(prev));
    if (call.kind === "work" && call.skill) handleActionJump(SKILL_PLACE[call.skill].tab, SKILL_PLACE[call.skill].sub);
    else if (call.kind === "walk") handleActionJump("cultivate", "walk");
    else if (call.kind === "notes") setWordOpen(true);
  };
  // A threat under your shadow (ShadowCard): its card takes its turn once; closed, it waits on the Abode.
  const [shadowDeferred, setShadowDeferred] = useState<number | null>(null);
  const [shadowReopen, setShadowReopen] = useState(false);
  const [wordSheetOpen, setWordSheetOpen] = useState(false);
  const threatAt = game.shadow?.threat?.at ?? null;
  const shadowKey =
    threatAt && threatAt !== shadowDeferred && !somethingOpen && !discovery && !wordShown && !momentOpen && !quietOpen
      ? `shadow-${threatAt}`
      : null;
  const shadowTurn = useCardTurn(shadowKey);
  const troubleSceneComp = troubleSceneId ? game.companions.find((c) => c.id === troubleSceneId) ?? null : null;
  /** Answer a venture's trouble; steel is a real duel, fought in the Hunt (game/ventureDuel.ts). */
  const handleTroubleAnswer = (id: string, kind: TroubleChoice) => {
    if (kind !== "duel") {
      setGame((prev) => answerTrouble(prev, id, kind, combatLevel(prev)));
      return;
    }
    if (!handleStartVentureDuel(id)) return;
    setTroubleSceneId(null);
    setVenturesOpen(false);
    handleActionJump("expeditions", "groves");
  };
  /** From the ledger: her page, scrolled to her venture. */
  const goToVenture = (cid: string) => {
    setVenturesOpen(false);
    openCompanion(cid);
    window.setTimeout(() => document.getElementById("venture-panel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 450);
  };
  const visitTalkReady = Boolean(visitComp && nextAuthoredTalk(visitComp, game) && !talkedRecently(game, visitComp.id));
  const visitStoryReady = Boolean(visitComp && !visitTalkReady && storyWaiting(game, visitComp, alignment, economy.playerPower));

  const activeDialogueCompanion =
    game.companions.find((c) => c.id === activeChatId) ?? null;

  // Transient notices (story auto-claim, background battle, timed jobs) as slim slips.
  const storyFlashSlip = storyFlash && (
    <div className="anim-unroll mb-3 flex items-stretch rounded-[2px_8px_8px_2px] border-l-4 border-gold bg-paper-4 shadow-[0_1px_3px_rgba(20,20,30,0.15)]">
      <button
        type="button"
        onClick={() => {
          setStoryFlash(null);
          setStoryOpen(true);
        }}
        className="pressable flex min-h-[52px] min-w-0 flex-1 items-center gap-2.5 py-2 pl-3 text-left"
      >
        <Seal glyph="章" tone="gold" size={28} stamp />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-bold uppercase tracking-[0.08em] text-[#8a6418]">
            The story continues
          </span>
          <span className="block truncate text-[13px] font-bold leading-snug text-ink">{storyFlash.title}</span>
        </span>
        <span className="shrink-0 whitespace-nowrap pl-1 text-[13px] font-bold text-vermilion">Read on ›</span>
      </button>
      <button
        type="button"
        onClick={() => setStoryFlash(null)}
        aria-label="Dismiss"
        className="grid w-11 shrink-0 place-items-center text-ink-3"
      >
        <InkIcon name="close" size={16} />
      </button>
    </div>
  );

  // The Realms tab is the campaigns' (World without them) and the sovereigns' halls; her page opens there too.
  const [prepFor, setPrepFor] = useState<string | null>(null);
  const realmsTabProps: Partial<React.ComponentProps<typeof ExpeditionsView>> = {
    section: "realms",
    subView: "raids",
    onChangeSubView: undefined,
    realmHall: realmHallOpen,
    onEnterRealm: (realmId) => openRealmHall(realmId),
    onCloseRealmHall: () => setRealmHallOpen(null),
    onHerPage: (companionId) => {
      setRealmHallOpen(null);
      setRealmPageId(companionId);
    },
    onRealmRuins: (realmId) => {
      setCurrentTab("expeditions");
      setExpSubView("world");
      setCourtReq(realmId);
    },
    onOpenHunt: () => handleActionJump("expeditions", "groves"),
  };
  const realmPageProps = (companionId: string): Partial<React.ComponentProps<typeof CompanionsView>> => ({
    subTab: "roster",
    onChangeSubTab: () => {},
    pageBackLabel: "Her hall",
    openCompanionId: companionId,
    // Back from her page: her hall again (no journey: you are there).
    onOpenCompanion: (id) => {
      if (id) return setRealmPageId(id);
      const realmId = getDomainCourtByCompanion(companionId)?.realmId;
      setRealmPageId(null);
      if (realmId && domainStage(game, realmId)) setRealmHallOpen({ realmId, quiet: true });
    },
    onGoToCourt: (realmId) => {
      setRealmPageId(null);
      if (domainStage(game, realmId)) openRealmHall(realmId, "arrive");
    },
  });

  const onRealmDuel = game.activeCombat && game.activeCombat.mode !== "grove";
  const combatSlip = currentTab !== (onRealmDuel ? "sovereigns" : "expeditions") && game.activeCombat && (
    <button
      type="button"
      onClick={() => (onRealmDuel ? handleActionJump("sovereigns") : handleActionJump("expeditions", "groves"))}
      className="pressable mb-3 flex min-h-[52px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-vermilion bg-paper-4 px-3 py-2 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]"
    >
      <Seal glyph="戰" tone="vermilion" size={26} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-bold text-ink">
          {game.activeCombat.outcome === "victory"
            ? "Battle won · claim spoils"
            : game.activeCombat.outcome === "defeat"
            ? "Battle lost"
            : "Battle raging in the background"}
        </span>
        <span className="block truncate text-[11.5px] tabular-nums text-ink-3">
          Round {game.activeCombat.turn} · You{" "}
          {Math.max(0, Math.round((game.activeCombat.playerHp / game.activeCombat.playerMaxHp) * 100))}% · Foe{" "}
          {Math.max(0, Math.round((game.activeCombat.enemyHp / game.activeCombat.enemyMaxHp) * 100))}%
        </span>
      </span>
      <span className="shrink-0 text-[13px] font-bold text-vermilion">
        {game.activeCombat.outcome === "ongoing" ? "Watch ›" : "Resolve ›"}
      </span>
    </button>
  );

  const jobsStrip = currentTab !== "sect" && (
    <ActiveJobsStrip
      jobs={game.jobs ?? []}
      onOpen={(station) =>
        handleActionJump(
          "sect",
          station === "alchemy"
            ? "alchemy"
            : station === "forge"
            ? "forge"
            : station === "scribe"
            ? "scrolls"
            : station === "library"
            ? "library"
            : station === "training"
            ? "training"
            : "city"
        )
      }
    />
  );

  // Phase 8: while secluded, other tabs say what is paused.
  const seclusionSlip = inSeclusion(game) && game.cultivation.seclusion && (
    <button
      type="button"
      onClick={() => handleActionJump("cultivate", "abode")}
      className="pressable mb-3 flex min-h-[52px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-vermilion bg-paper-4 px-3 py-2 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]"
    >
      <Seal glyph="閉" tone="vermilion" size={26} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-bold text-ink">In seclusion · {formatDuration(game.cultivation.seclusion.endsAt - Date.now())} left</span>
        <span className="block text-[11.5px] leading-snug text-ink-3">Battles, expeditions and your gathering wait. Crafting keeps going.</span>
      </span>
      <span className="shrink-0 text-[13px] font-bold text-vermilion">Abode ›</span>
    </button>
  );

  const notices = (
    <>
      {seclusionSlip}
      {/* Folds away smoothly when it lapses (it used to vanish and snap the page up). */}
      <SmoothCollapse open={Boolean(storyFlash)}>{storyFlashSlip}</SmoothCollapse>
      {combatSlip}
      {jobsStrip}
    </>
  );

  // Top of Cultivate: away report, then the single next-step slip.
  // The away report: on whichever screen the player returns to (it used to show on Cultivate only).
  const awayCard = offlineGainNotice ? (
    <AwaySummaryCard
      summary={offlineGainNotice}
      onDismiss={() => {
        setOfflineGainNotice(null);
        holdCards(0);
      }}
      onHarvest={() => {
        setOfflineGainNotice(null);
        handleActionJump("sect", "farm");
      }}
      onCollectMissions={() => {
        setOfflineGainNotice(null);
        handleActionJump("expeditions", "training");
      }}
    />
  ) : null;

  const cultivateHeader = (
    <>
      {/* The away report belongs to the Abode only (not Path, Meridians or Walk). */}
      {cultivateSubView === "abode" && awayCard}
      {cultivateSubView === "abode" && <WaitingRow items={waitingItems} onOpen={setQuietOpen} />}
      <NextStepSlip
        game={game}
        // The Abode shows these itself (the hero breakthrough button, the mandate slip, the Chronicle tile
        // with the story's goal: playtest, two windows for going on with the story).
        skip={cultivateSubView === "abode" ? ["breakthrough", "mandates", "story_ready", "story"] : undefined}
        onJump={handleActionJump}
        onBreakthrough={handleBreakthrough}
        onOpenLatestDispatch={openLatestDispatch}
        onOpenSettings={() => setSettingsOpen(true)}
        onOpenEpilogue={openEpilogue}
        onOpenStory={() => setStoryOpen(true)}
        // Patronage before anyone is met showed "0/41 · Not yet met 31" at minute 15 (audit, Dec 2026).
        onOpenVentures={featureOpen(game, "companions") && venturesShown ? () => setVenturesOpen(true) : undefined}
      />
      <DiscoveryCard discovery={discovery} onClose={closeDiscovery} onGo={followDiscovery} />
      <MomentDialog game={game} open={momentOpen} onClose={closeMoment} />
      {/* The Abode shows the seclusion itself, and the story tile glows when the story can go on. */}
      {combatSlip}
      {jobsStrip}
    </>
  );

  // A skill levels up: the top bar announces it for a moment (TopBar).
  const levelUpNews = useLevelUpAnnouncement(game);
  const [masteryNews, closeMasteryNews] = useMasteryCard(levelUpNews);
  // Cards that open by themselves take turns, with a breath between them (useCardTurn).
  const masteryTurn = useCardTurn(masteryNews ? masteryNews.key : null);
  const wardrobeNews = useWardrobeAnnouncement(game, setGame, boot.phase === "done");
  // Looks already earned when the game opens are announced quietly (the log and the Wardrobe badge): the
  // banner covered the top bar for seconds after every launch. Only vestments that arrive in play get it.
  const launchLooks = useRef<Set<string> | null>(null);
  if (boot.phase === "done" && !launchLooks.current) launchLooks.current = new Set(freshLooks(game));
  const shownWardrobeNews = wardrobeNews && !launchLooks.current?.has(wardrobeNews.costumeId) ? wardrobeNews : null;

  // Life-skill screens (Character › Life), also shown inside a Sect building (Spirit Vein, Kitchen).
  const lifeViewProps: Omit<LifeSkillsViewProps, "openSkill" | "onOpenSkill"> = {
    game,
    onDeliverAllCommissions: handleDeliverAllCommissions,
    playerPower: economy.playerPower,
    actions: lifeActions,
    onPlayLive: openLiveGather,
    onEquipGear: handleEquipProtagonist,
    onMeditate: handleMeditate,
    onFocusJob: openStationFocus,
    onConsumePill: handleConsumePill,
    onUseUtilityScroll: handleUseUtilityScroll,
    onDeliverCommission: handleAdvanceCompanionBondQuest,
    onManageGear: () => handleActionJump("character", "hero"),
    onGoHunt: () => handleActionJump("expeditions", "groves"),
    heroPortrait: protagonistPortraitUrl,
  };

  // The running gathering action, for the top-bar shortcut (hidden on its own skill page).
  const activeGatherNode = (() => {
    const id = gatherNodeId(game.activeTask);
    return id ? GATHERING_NODES.find((n) => n.id === id) ?? null : null;
  })();
  // Gathering is worked at the Spirit Vein (fishing at the Kitchen pond): no top-bar reminder while there.
  // (The Kitchen only for fishing: trapping's reminder vanished at the stove.)
  const onOwnGatherPage =
    currentTab === "sect" && (sectSubView === "gather" || (sectSubView === "kitchen" && activeGatherNode?.skill === "fishing"));
  // The running hunt, too: it carries on in the background, so it shows in the top bar like gathering
  // (playtest: "I was hunting in the background and I had no idea"). Hidden on the Hunt tab itself.
  const huntTask = game.activeTask?.kind === "hunt" ? game.activeTask : null;
  const huntTarget = huntTask ? findMonster(huntTask.monsterId) : null;
  const huntMonster = huntTarget?.monster ?? null;
  const onHuntPage = currentTab === "expeditions" && expSubView === "groves";
  const activeHuntInfo: ActiveGatherInfo | null =
    huntTask && huntMonster && !onHuntPage
      ? {
          itemKey: huntMonster.id,
          // A grove hunt names its grove (martialEngine.groveHunt).
          label: huntTarget?.grove ? `Grove · ${huntTarget.grove.name}` : `Hunting · ${huntMonster.name}`,
          owned: getMartial(game).kills[huntMonster.id] ?? 0,
          picture: <CreatureArt monster={huntMonster} size={32} tone="vermilion" />,
          onOpen: () => handleActionJump("expeditions", "groves"),
        }
      : null;
  // Walking while away (game/walkEngine.ts): the road you are on, or the ridge.
  const walkTask = game.activeTask?.kind === "walk";
  const onWalkPage = currentTab === "cultivate" && cultivateSubView === "walk";
  const activeWalkInfo: ActiveGatherInfo | null =
    walkTask && !onWalkPage
      ? {
          itemKey: "spirit_walk",
          label: game.walkJourney ? `Walking · ${ZONES.find((z) => z.id === game.walkJourney?.zoneId)?.name ?? "the road"}` : "Walking · Cloudpeak ridge",
          owned: game.spiritWalkSteps ?? 0,
          picture: <Seal glyph="行" size={28} tone="jade" />,
          onOpen: () => handleActionJump("cultivate", "walk"),
        }
      : null;
  const activeGatherInfo: ActiveGatherInfo | null =
    activeHuntInfo ??
    activeWalkInfo ??
    (activeGatherNode && !onOwnGatherPage
      ? {
          itemKey: activeGatherNode.primaryDrop.key,
          label: `${SKILL_DEFS[activeGatherNode.skill]?.name ?? "Gathering"} · ${RESOURCES[activeGatherNode.primaryDrop.key]?.name ?? activeGatherNode.name}`,
          owned: game.resources?.[activeGatherNode.primaryDrop.key] ?? 0,
          // To where it is gathered (the Spirit Vein, or the Kitchen pond for fishing).
          onOpen: () => handleActionJump(SKILL_PLACE[activeGatherNode.skill].tab, SKILL_PLACE[activeGatherNode.skill].sub),
        }
      : null);

  // Names you can tap in the story, books and talks (game/glossary.ts): rebuilt only when what it shows changes.
  const glossaryDeps = glossaryKey(game);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const glossary = useMemo(() => buildGlossary(game), [glossaryDeps]);

  return (
    <GameNavContext.Provider value={{ jump: handleActionJump, canGo: (tab, sub) => !game.storyLed || placeOpen(game, tab, sub) }}>
    <GlossaryContext.Provider value={glossary}>
    <div className="dao-xuan-canvas flex min-h-dvh flex-col text-ink">
      <TopBar
        name={game.protagonist.name}
        portraitUrl={protagonistPortraitUrl}
        portraitFilter={economy.costume.portraitFilter}
        realmName={realm.name}
        alignmentLabel={
          alignment.type === "right"
            ? "Immortal Path"
            : alignment.type === "demon"
            ? "Heavenly Demon"
            : alignment.type === "villain"
            ? "Fated Villain"
            : "Unaligned"
        }
        stones={game.stones}
        qi={game.qi}
        maxQi={realm.maxQi}
        journalCount={journalCounts.total}
        onOpenCharacter={() => handleActionJump("character", "hero")}
        onOpenJournal={() => handleActionJump("journal", journalTabFor(journalCounts))}
        onOpenMenu={() => setMenuOpen(true)}
        onOpenStones={() => setStonesOpen(true)}
        activeGather={activeGatherInfo}
        levelUp={game.protagonist.customized ? levelUpNews : null}
        onOpenLevelUp={(skill) => openSkillInPlace(skill)}
        wardrobeNews={shownWardrobeNews}
        onOpenWardrobe={() => {
          setCreatorTab("wardrobe");
          setCreatorOpen(true);
        }}
      />

      <main
        data-under-scene=""
        className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-4 pt-3"
        style={{ paddingBottom: "calc(var(--nav-h) + var(--safe-bottom) + 20px)" }}
      >
        <div
          aria-hidden="true"
          className="ink-mountains pointer-events-none absolute inset-x-0 top-0 -z-10 aspect-[20/9] opacity-50"
        />

        {currentTab !== "cultivate" && notices}

        {/* The away report shows on Cultivate only (playtest: it sat on top of every screen). */}
        <FadeSwitch switchKey={currentTab} index={TAB_ORDER.indexOf(currentTab)}>
        {currentTab === "cultivate" && (
          <CultivateView
            header={cultivateHeader}
            gameState={game}
            protagonistCostume={economy.costume}
            playerPower={economy.playerPower}
            realm={realm}
            realmIndex={game.realmIndex}
            onOpenStory={() => setStoryOpen(true)}
            onOpenMandates={() => handleActionJump("journal", "mandates")}
            onOpenSeason={() => setSeasonOpen(true)}
            breakHeld={breakthroughHeld(game)}
            totalRealms={REALMS.length}
            qi={game.qi}
            tapQi={economy.tapQi}
            qiPerSec={economy.qiPerSec}
            breakBonus={totalBreakBonus}
            activeTechniqueId={game.activeTechniqueId}
            activeEvent={game.activeEvent}
            isGeneratingFate={isGeneratingFate}
            fateError={fateError}
            domainQiMult={economy.domainBonuses.qiMult}
            domainPowerBonus={economy.domainBonuses.powerBonus}
            subView={openSub(game, "cultivate", cultivateSubView, CULTIVATE_SUBVIEWS)}
            onChangeSubView={setCultivateSubView}
            onMeditate={handleMeditate}
            onBreakthrough={handleBreakthrough}
            onInscribe={() => {
              sound.breakthrough();
              setGame((prev) => writeInscription(prev) ?? prev);
            }}
            onWriteLaw={(realm, id) => {
              sound.breakthrough();
              setGame((prev) => writeLaw(prev, realm, id) ?? prev);
            }}
            lifeStrip={(() => {
              const mp = levelProgress(game.skillXp.meditation ?? 0);
              const node = game.activeTask ? GATHERING_NODES.find((n) => n.id === gatherNodeId(game.activeTask)) : null;
              return {
                meditationLevel: mp.level,
                meditationPct: mp.pct / 100,
                spotName: getMeditationSpot(game.lifeSkills.meditationSpot).name,
                activity: node
                  ? {
                      skill: node.skill,
                      glyph: SKILL_DEFS[node.skill].glyph,
                      label: `${SKILL_DEFS[node.skill].verb}: ${node.name}${inSeclusion(game) ? " (paused in seclusion)" : ""}`,
                    }
                  : null,
                onOpen: (skill: IdleSkillId) => openSkillInPlace(skill),
              };
            })()}
            cult={{
              actions: deepActions,
              onBreathe: handleBreathe,
              onComprehend: handleComprehend,
              onOpenRootChoice: () => setRootOpen(true),
              onOpenArts: () => handleActionJump("character", "arts"),
            }}
            onSeekFate={handleSeekFate}
            fateCharges={fateCharges(game)}
            onWeaveDynamicFate={handleWeaveDynamicFate}
            onResolveChoice={handleResolveChoice}
            onSpiritWalkStride={(auto) => {
              if (!inSeclusion(game)) handleSpiritWalkStride(auto);
            }}
            onReadWalkDigest={handleReadWalkDigest}
            onResolveWalkTale={handleResolveWalkTale}
            onSetWalkMood={handleSetWalkMood}
            onResolveWalkEncounter={handleResolveWalkEncounter}
            onSetWalkWith={handleSetWalkWith}
            onStartJourney={handleStartJourney}
            onToggleWalkTask={handleToggleWalkTask}
            onOpenCompanionChat={openCompanionChat}
          />
        )}

        {currentTab === "character" && (
          <CharacterView
            subView={openSub(game, "character", characterSubView, CHARACTER_ORDER)}
            onOpenWord={() => setWordSheetOpen(true)}
            onChangeSubView={setCharacterSubView}
            game={game}
            stats={{
              power: economy.playerPower,
              qiPerSec: economy.qiPerSec,
              tapQi: economy.tapQi,
              critPct: critChancePct,
              breakBonus: totalBreakBonus,
              lifestealPct,
            }}
            portraitUrl={protagonistPortraitUrl}
            portraitFilter={economy.costume.portraitFilter}
            costumeName={economy.costume.name}
            alignment={alignment}
            publicTitle={publicTitle}
            onOpenWardrobe={() => {
              setCreatorTab("wardrobe");
              setCreatorOpen(true);
            }}
            wardrobeClaimable={claimableLooks(game)}
            onEquip={handleEquipProtagonist}
            onSetStyle={martialActions.setStyle}
            onAutoEquip={handleAutoEquipHero}
            onWearSet={handleWearSet}
            onEquipCompanion={handleEquipCompanion}
            gearCare={gearCare}
            onLoreSeen={(kind, id) => setGame((prev) => markLoreSeen(prev, kind, id))}
            onConsumePill={handleConsumePill}
            onUseScroll={handleUseUtilityScroll}
            onJump={handleActionJump}
            onSelectTechnique={handleSelectTechnique}
            onTemperMeridian={handleTemperMeridian}
            onUpgradeSkill={handleUpgradeSkill}
            onRefineInsight={handleRefineInsight}
            life={{ ...lifeViewProps, openSkill: lifeSkillOpen, onOpenSkill: setLifeSkillOpen }}
          />
        )}

        {currentTab === "sect" && (
          <SectAndAlchemyView
            onOpenChronicle={() => setChronicleOpen(true)}
            game={game}
            onEquipGear={handleEquipProtagonist}
            playerPower={economy.playerPower}
            stones={game.stones}
            buildings={game.buildings}
            sectStyle={game.sectStyle}
            companions={game.companions}
            arrivedVisitorsCount={arrivedVisitorsCount}
            selectedSeed={game.selectedSeed}
            seeds={game.seeds}
            herbs={game.herbs}
            pills={game.pills}
            plots={game.plots}
            growTimeMult={economy.growTimeMult}
            gatherSpeedMult={economy.gatherSpeedMult}
            subView={sectScreenOpen(game, sectSubView) ? sectSubView : "city"}
            onChangeSubView={setSectSubView}
            innerReq={sectInnerReq}
            onSetGardenMandate={(seeds, plan) => setGame((prev) => ({ ...prev, gardenMandate: { ...prev.gardenMandate, seeds, ...(plan ? { plan } : {}) } }))}
            onInnerReqUsed={() => setSectInnerReq(null)}
            gearCare={gearCare}
            jobs={game.jobs ?? []}
            onFocusJob={openStationFocus}
            onChangeSectStyle={handleChangeSectStyle}
            onUpgradeBuilding={handleUpgradeBuilding}
            onHurryBuild={handleHurryBuild}
            onUnqueueBuild={handleUnqueueBuild}
            onHireCrew={handleHireCrew}
            onSelectSeed={handleSelectSeed}
            onTapPlot={handleTapPlot}
            onWaterAll={openGardenTend}
            onHarvestAll={handleHarvestAllPlots}
            onBuySeed={handleBuySeed}
            onUpgradeSoil={handleUpgradeSoil}
            onStartStudy={handleStartStudy}
            onStopStudy={handleStopStudy}
            onStartDrill={handleStartDrill}
            onStopDrill={handleStopDrill}
            onBrewPill={handleBrewPill}
            onConsumePill={handleConsumePill}
            onVisitGate={() => handleActionJump("sect", "gate")}
            onOpenThrone={() => setThroneOpen(true)}
            onOpenCompanionPage={openCompanion}
            bountyActions={bountyActions}
            onStartGather={handleStartGather}
            onStopGather={handleStopGather}
            onAssignSteward={handleAssignSteward}
            onForgeItem={handleForgeItem}
            onManageGear={() => handleActionJump("character", "hero")}
            onScribeScroll={handleScribeScroll}
            onUseUtilityScroll={handleUseUtilityScroll}
            onOpenCompanionChat={openCompanionChat}
            onAdvanceCompanionBondQuest={handleAdvanceCompanionBondQuest}
            onAssignBuildingMaster={handleAssignBuildingMaster}
            onRequestHallPetition={handleRequestHallPetition}
            onResolveHallPetition={handleResolveHallPetition}
            onOpenPavilion={() => handleActionJump("companions", "pavilion")}
            gatheringPanel={
              <PavilionGatheringPanel
                availableCompanions={game.companions.filter(
                  (c) => c.recruited || (c.staysInDomain && ["allied", "dominated"].includes(game.realmStatus?.[c.homeRealmId ?? ""] ?? ""))
                )}
                gameState={game}
                gathering={game.gathering}
                isHosting={isHostingGathering}
                gatheringError={gatheringError}
                onStartGathering={handleStartGathering}
                onAdvanceGathering={handleAdvanceGathering}
                onEndGathering={handleEndGathering}
                onToggleAiFreshProse={handleToggleGatheringAiProse}
              />
            }
            onOpenExpeditions={(view) => handleActionJump("expeditions", view)}
            onSeekRumor={handleTriggerManualDispatch}
            onOpenThreat={() => {
              if (game.shadow?.threat) setShadowDeferred(game.shadow.threat.at);
              setShadowReopen(true);
            }}
            onOpenWord={() => setWordSheetOpen(true)}
            lifeActions={lifeActions}
            lifeView={lifeViewProps}
            onOpenLifeSkill={openSkillInPlace}
          />
        )}

        {(currentTab === "expeditions" || (currentTab === "sovereigns" && !realmPageId)) && (
          <ExpeditionsView
            key={currentTab}
            protagonistName={game.protagonist.name}
            protagonistPortrait={protagonistPortraitUrl}
            protagonistFilter={economy.costume.portraitFilter}
            protagonistCostumeId={economy.costume.id}
            protagonistWeaponName={(() => {
              const uid = game.protagonistGear.weapon;
              const item = uid
                ? game.inventoryGear.find((g) => g.uid === uid)
                : null;
              return item ? item.name : "Bare Spirit Blade";
            })()}
            activeTechniqueName={economy.tech.name}
            activeTechniqueElement={economy.tech.element ?? "Earth"}
            activeTechniqueMasteryLevel={economy.masteryLevel}
            critChancePct={critChancePct}
            lifestealPct={lifestealPct}
            companions={game.companions}
            partyIds={game.partyIds}
            maxPartySize={economy.skillBonuses.maxPartySize}
            playerPower={economy.playerPower}
            partySynergy={economy.partySynergy}
            grandGateLevel={game.buildings.grand_gate ?? 0}
            missionTimeMult={economy.missionTimeMult}
            expeditionActions={{
              start: (id, squadIds) => {
                if (inSeclusion(game)) return;
                setGame((prev) => {
                  const next = startExpedition(prev, id, calculateEconomyRates(prev).missionTimeMult, Date.now(), squadIds);
                  if (!next) return prev;
                  sound.meditate();
                  return next;
                });
              },
              claim: () =>
                setGame((prev) => {
                  const next = claimExpedition(prev);
                  if (!next) return prev;
                  sound.harvest();
                  return next;
                }),
              dismiss: () => setGame((prev) => dismissExpeditionReport(prev)),
            }}
            activeMissions={game.activeMissions}
            activeCombat={game.activeCombat}
            conqueredRealms={game.conqueredRealms}
            destroyedRealms={game.destroyedRealms}
            recruitedRulers={game.recruitedRulers}
            realmStatus={game.realmStatus}
            domainBenefitCooldowns={game.domainBenefitCooldowns}
            maidenQuests={game.maidenQuests}
            domainBonuses={economy.domainBonuses}
            scrolls={game.scrolls}
            pills={game.pills}
            storyCombatHint={(() => {
              const beat =
                MAIN_STORY_CHAPTERS[game.storyChapterIndex]?.beats[
                  game.storyBeatIndex
                ];
              return beat &&
                (beat.objectiveType === "conquered" || beat.objectiveType === "groves")
                ? { title: beat.title, objectiveLabel: beat.objectiveLabel }
                : null;
            })()}
            subView={openSub(game, "expeditions", expSubView, EXP_ORDER)}
            onChangeSubView={setExpSubView}
            onTogglePartyMember={handleTogglePartyMember}
            onStartCombat={handleStartCombat}
            martialActions={martialActions}
            onOpenCooking={() => openSkillInPlace("cooking")}
            onOpenSkill={openSkillInPlace}
            onCombatAction={handleCombatAction}
            onToggleCombatSpeed={handleToggleCombatSpeed}
            onToggleAutoScrolls={handleToggleAutoScrolls}
            onResolveVictory={handleResolveVictory}
            onResolveGroveVictory={() => {
              // A venture's trouble-maker felled: the trouble's outcome plays next (game/ventureDuel.ts).
              const c = game.activeCombat;
              handleResolveGroveVictory();
              if (c?.outcome === "victory" && isVentureDuel(c.targetId)) setTroubleSceneId(ventureDuelCompanion(c.targetId));
            }}
            onStartMission={handleStartMission}
            onClaimMission={handleClaimMission}
            onVisitDomain={handleVisitDomain}
            onTalkHere={(id) => {
              setChatError(null);
              setActiveChatId(id);
            }}
            domainActions={domainActions}
            openCourt={courtReq}
            onCourtOpened={() => setCourtReq(null)}
            onReapDomainBenefit={handleReapDomainBenefit}
            onReapAllDomainBenefits={handleReapAllDomainBenefits}
            gameState={game}
            onStartTravel={handleStartTravel}
            onBuyMerchantItem={handleBuyMerchantItem}
            onSellItem={lifeActions.sell}
            onBuyCityRecipe={handleBuyCityRecipe}
            onLearnCityTechnique={handleLearnCityTechnique}
            onCompleteSideQuest={handleCompleteSideQuest}
            onToggleRealmOutpost={handleToggleRealmOutpost}
            onStartCampaign={handleStartCampaign}
            onResolveCampaignChoice={handleResolveCampaignChoice}
            onLaunchCampaignBoss={handleLaunchCampaignBoss}
            onAbandonCampaign={handleAbandonCampaign}
            // A realm on the map: her hall (the journey there), else the Realms tab where her campaign waits.
            onOpenRealm={(realmId) => {
              if (domainStage(game, realmId)) return openRealmHall(realmId);
              // A realm still to be won: its campaign's preparation, not just the Realms list.
              setPrepFor(realmId);
              setCurrentTab("sovereigns");
            }}
            openPrepFor={currentTab === "sovereigns" ? prepFor : null}
            onPrepOpened={() => setPrepFor(null)}
            {...(currentTab === "sovereigns" ? realmsTabProps : {})}
          />
        )}

        {(currentTab === "companions" || (currentTab === "sovereigns" && realmPageId)) && (
          <CompanionsView
            key={currentTab}
            gameState={game}
            companions={game.companions}
            alignment={alignment}
            realmIndex={game.realmIndex}
            stones={game.stones}
            herbs={game.herbs}
            playerPower={economy.playerPower}
            qiPillCount={game.pills.qiPill ?? 0}
            incenseCount={game.pills.lotusIncense ?? 0}
            realmStatus={game.realmStatus}
            domainBenefitCooldowns={game.domainBenefitCooldowns}
            maidenQuests={game.maidenQuests}
            activeChatId={activeChatId}
            gathering={game.gathering}
            isHostingGathering={isHostingGathering}
            gatheringError={gatheringError}
            subTab={openSub(game, "companions", compSubTab, COMP_ORDER)}
            onChangeSubTab={setCompSubTab}
            rosterFilter={compRosterFilter}
            onChangeRosterFilter={setCompRosterFilter}
            onGiftPill={handleGiftPill}
            onUseIncense={handleUseIncense}
            onHeartPath={handleHeartPath}
            onAdvanceRecruitQuest={handleAdvanceRecruitQuest}
            onReapDomainBenefit={handleReapDomainBenefit}
            onAdvanceMaidenQuest={(cid) => {
              const comp = game.companions.find((x) => x.id === cid);
              const done = handleAdvanceMaidenQuest(cid);
              if (comp && done) showCourtTaleScene(comp, done.stepIndex, done.keepsake);
            }}
            onAdvanceCompanionBondQuest={handleAdvanceCompanionBondQuest}
            onOpenChat={(id) => {
              setChatError(null);
              setActiveChatId(id);
            }}
            onOpenFreeTalk={(id) => setFreeTalkId(id)}
            onToggleAiFreshProse={handleToggleGatheringAiProse}
            onStartGathering={handleStartGathering}
            onAdvanceGathering={handleAdvanceGathering}
            onEndGathering={handleEndGathering}
            onGeneratePulse={handleGeneratePulse}
            onResolvePulse={handleResolvePulse}
            onAdvancePairArc={handleAdvancePairArc}
            onEquipCompanionGear={handleEquipCompanion}
            onAutoEquipCompanion={handleAutoEquipCompanion}
            onMendBond={(id, i) => setGame((prev) => mendBond(prev, id, i))}
            onFundVenture={(id, answer) =>
              answer ? handleTroubleAnswer(id, answer) : setGame((prev) => fundVenture(prev, id))
            }
            onOpenVentures={venturesShown ? () => setVenturesOpen(true) : undefined}
            onSpendTime={(id, activity, i) => setGame((prev) => spendTime(prev, id, activity, i))}
            onCloseness={(id, kind, i) => setGame((prev) => shareCloseness(prev, id, kind, i))}
            openCompanionId={companionPageId}
            onOpenCompanion={setCompanionPageId}
            requestedPageTab={companionPageTabReq}
            onRequestedPageTabUsed={() => setCompanionPageTabReq(null)}
            onTriggerMilestone={handleTriggerMilestone}
            onReplayMilestone={handleReplayMilestone}
            onReplayJoint={handleReplayJoint}
            onSpendUnwrittenNight={(id, answer) => setGame((prev) => spendUnwrittenNight(prev, id, answer))}
            household={{
              onPropose: (id) => { sound.breakthrough(); setGame((prev) => propose(prev, id) ?? prev); },
              onPrepare: () => setGame((prev) => prepare(prev) ?? prev),
              onHoldWedding: (vow) => { sound.breakthrough(); setGame((prev) => holdWedding(prev, vow) ?? prev); },
              onTakeConsort: (id) => setGame((prev) => takeConsort(prev, id) ?? prev),
              onSeeMoment: () => setGame((prev) => markMomentSeen(prev)),
            }}
            dreams={{ onTell: domainActions.handleTellDream, onAdvance: domainActions.handleAdvanceDream }}
            onShareUnwritten={(cid, choice) => {
              sound.breakthrough();
              setGame((prev) => shareUnwritten(prev, cid, choice));
            }}
            onGoToCourt={(realmId) => handleActionJump("expeditions", `court:${realmId}`)}
            onReplayTale={(cid, i) => {
              const comp = game.companions.find((x) => x.id === cid);
              if (comp) showTaleScene(comp, i, true);
            }}
            onToggleFavoriteCompanion={handleToggleFavoriteCompanion}
            onToggleInnerCircle={(cid) => setGame((prev) => toggleInnerCircle(prev, cid) ?? prev)}
            onGiftItem={handleGiftTailoredItem}
            {...(currentTab === "sovereigns" && realmPageId ? realmPageProps(realmPageId) : {})}
          />
        )}
        </FadeSwitch>
      </main>

      {shutNote && (
        // A place the tale hasn't opened yet: when it opens, just above the bottom bar (over an open window, which a
        // jump from inside it leaves open).
        <div
          role="status"
          className="anim-fade pointer-events-none fixed inset-x-0 z-[51] flex justify-center px-4"
          style={{ bottom: "calc(var(--nav-h) + max(var(--safe-bottom), 8px) + 10px)" }}
        >
          <span className="flex items-center gap-2 rounded-full border border-gold/50 bg-[#1f1a16] px-3.5 py-2 text-[12.5px] font-semibold text-[#f3e9d6] shadow-lg">
            <span className="font-seal text-[14px] leading-none text-gold" aria-hidden="true">鎖</span>
            {shutNote}
          </span>
        </div>
      )}
      <BottomNav
        current={currentTab}
        onSelect={handleSelectTab}
        badges={{ companions: unreadCompCount, sovereigns: realmsBadge, cultivate: waitingItems.length + (storyWaits ? 1 : 0) }}
        open={navOpen}
        fresh={navFresh}
      />

      <DaoJournal
        open={journalOpen}
        tab={journalTab}
        onChangeTab={setJournalTab}
        onClose={() => setJournalOpen(false)}
        game={game}
        playerPower={economy.playerPower}
        onOpenStory={() => setStoryOpen(true)}
        onOpenChronicle={() => setChronicleOpen(true)}
        onClaimQuest={handleClaimQuest}
        onGrantPetition={(id) =>
          setGame((prev) => {
            const next = grantPetition(prev, id);
            if (!next) return prev;
            sound.breakthrough();
            return next;
          })
        }
        onRefreshQuests={handleRefreshQuests}
        onOpenDispatch={(d) => setActiveDispatch(d)}
        onTriggerManualDispatch={handleTriggerManualDispatch}
        onAdvanceCompanionBondQuest={handleAdvanceCompanionBondQuest}
        onOpenCompanionChat={openCompanionChat}
        onDismissReactions={() => setGame((prev) => ({ ...prev, lastReactions: null }))}
        onOpenCompanionPage={openCompanion}
        onOpenSamsara={() => setSamsaraOpen(true)}
        onJump={handleActionJump}
        onMarkMessagesRead={() => setGame((prev) => markInboxRead(pruneInbox(prev)))}
        onClearReadMessages={() => setGame((prev) => clearInboxHints(prev))}
        onCollectParcel={(id) => setGame((prev) => collectParcel(prev, id))}
        onCollectAllParcels={() => setGame((prev) => collectAllParcels(prev))}
      />

      <MenuSheet
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        muted={muted}
        onToggleSound={toggleSound}
        onOpenGuide={() => {
          setMenuOpen(false);
          setGuideOpen(true);
        }}
        onOpenSettings={() => {
          setMenuOpen(false);
          setSettingsOpen(true);
        }}
        onOpenWardrobe={() => {
          setMenuOpen(false);
          setCreatorTab("wardrobe");
          setCreatorOpen(true);
        }}
        onOpenSamsara={
          featureOpen(game, "samsara")
            ? () => {
                setMenuOpen(false);
                setSamsaraOpen(true);
              }
            : undefined
        }
        // The Archive Pavilion stands once the tale reaches it (its note of when hid under the menu: a tap did nothing).
        onOpenCodex={!game.storyLed || placeOpen(game, "sect", "compendium") ? () => handleActionJump("sect", "compendium") : undefined}
        onOpenFinder={() => {
          setMenuOpen(false);
          setFinderOpen(true);
        }}
        onOpenNames={() => {
          setMenuOpen(false);
          setNamesOpen(true);
        }}
        // Shut until someone is met, as on the next-step slip (the ledger read “0/41 funded · Locked (10)” at minute 3).
        onOpenVentures={
          featureOpen(game, "companions") && venturesShown
            ? () => {
                setMenuOpen(false);
                setVenturesOpen(true);
              }
            : undefined
        }
      />
      <VenturesLedger open={venturesOpen} game={game} onClose={() => setVenturesOpen(false)} onGo={goToVenture} onCollectAll={() => setGame((prev) => collectAllParcels(prev))} />
      <StonesSheet
        open={stonesOpen}
        game={game}
        onClose={() => setStonesOpen(false)}
        onJump={handleActionJump}
        onOpenVentures={() => setVenturesOpen(true)}
      />
      <SeasonCard
        game={game}
        open={Boolean(seasonKey)}
        onLater={() => setGame((prev) => markSeasonGreeted(prev))}
        onSeason={() => {
          setGame((prev) => markSeasonGreeted(prev));
          setSeasonOpen(true);
        }}
      />
      <SeasonSheet
        game={game}
        open={seasonOpen}
        onClose={() => setSeasonOpen(false)}
        onFestival={() => {
          const host = lanternHost(game);
          if (!host) return;
          setSeasonOpen(false);
          setFestivalWith({ id: host.id, replay: false });
        }}
        onReplayFestival={(id) => {
          setSeasonOpen(false);
          setFestivalWith({ id, replay: true });
        }}
        onEve={(id) => {
          setSeasonOpen(false);
          setEveWith(id);
        }}
      />
      {festivalWith && game.companions.some((c) => c.id === festivalWith.id) && (
        <FestivalScene
          game={game}
          host={game.companions.find((c) => c.id === festivalWith.id)!}
          replay={festivalWith.replay}
          onWish={(wish) => setGame((prev) => takeFestival(prev, festivalWith.id, wish))}
          onClose={() => setFestivalWith(null)}
        />
      )}
      {eveWith && game.companions.some((c) => c.id === eveWith) && (
        <EveScene
          her={game.companions.find((c) => c.id === eveWith)!}
          season={seasonNow().season}
          first={!eveTaken(game)}
          onDone={(answer) => setGame((prev) => shareEve(prev, eveWith, answer))}
          onClose={() => setEveWith(null)}
        />
      )}
      <TroubleCard
        c={troubleCardComp}
        onLater={() => troubleKey && setGame((prev) => markTroubleSeen(prev, troubleKey))}
        onFace={() => {
          if (!troubleKey) return;
          setGame((prev) => markTroubleSeen(prev, troubleKey));
          setTroubleSceneId(troubleKey);
        }}
      />
      <ThroneHallSheet
        open={throneOpen}
        game={game}
        onClose={() => setThroneOpen(false)}
        onGoToCourt={(realmId) => {
          setThroneOpen(false);
          handleActionJump("expeditions", `court:${realmId}`);
        }}
        onAudience={() => {
          const p = nextPetition(game);
          if (p && audiencesWaiting(game) > 0) setAudienceId(p.id);
        }}
        onAppoint={(office, id) => {
          setGame((prev) => appointOffice(prev, office, id));
          setSealScene({ office, companionId: id });
        }}
        onDismiss={(office) => setGame((prev) => dismissOffice(prev, office))}
      />
      {sealScene && game.companions.some((c) => c.id === sealScene.companionId) && (
        <SealScene
          c={game.companions.find((c) => c.id === sealScene.companionId)!}
          office={sealScene.office}
          onClose={() => setSealScene(null)}
        />
      )}
      {audienceId && PETITIONS_BY_ID.get(audienceId) && (
        <AudienceScene
          game={game}
          petition={PETITIONS_BY_ID.get(audienceId)!}
          onRule={(id, i) => setGame((prev) => holdAudience(prev, id, i))}
          onDefer={(id) => setGame((prev) => deferToEmpress(prev, id))}
          onAnswerVeto={(id, i, yieldToHer) => setGame((prev) => answerVeto(prev, id, i, yieldToHer))}
          onClose={() => setAudienceId(null)}
        />
      )}
      {troubleSceneComp && (
        <TroubleScene
          c={troubleSceneComp}
          game={game}
          onAnswer={handleTroubleAnswer}
          onClose={() => setTroubleSceneId(null)}
        />
      )}

      {activeDialogueCompanion && (
        <FullscreenDialogueModal
          key={activeDialogueCompanion.id}
          companion={activeDialogueCompanion}
          gameState={game}
          alignment={alignment}
          messages={game.chatHistory[activeDialogueCompanion.id] ?? []}
          isSendingChat={isSendingChat}
          chatError={chatError}
          artIndex={game.companionArtRotation[activeDialogueCompanion.id] ?? 0}
          onOpenFreeTalk={() => setFreeTalkId(activeDialogueCompanion.id)}
          onClose={() => setActiveChatId(null)}
          onOpenProfile={(cid) => {
            setActiveChatId(null);
            openCompanion(cid);
          }}
          onSelectDialogueOption={handleSelectDialogueOption}
          onTriggerMilestone={handleTriggerMilestone}
          onToggleAiFreshProse={handleToggleAiFreshProse}
          onToggleFavorite={handleToggleFavoriteCompanion}
          onGiftItem={handleGiftTailoredItem}
        />
      )}

      {breakthroughOpen && (
        <BreakthroughModal
          game={game}
          baseChance={computeBaseBreakChance(game)}
          onAttempt={performBreakthrough}
          onGoTo={(source) => {
            setBreakthroughOpen(false);
            handleActionJump("sect", source);
          }}
          onUsePrep={(it) => {
            if (it.kind === "pill") handleConsumePill(it.key as PillKey);
            else if (it.kind === "scroll") handleUseUtilityScroll(it.key as ScrollKey);
            else lifeActions.eatDish(it.key);
          }}
          onClose={() => setBreakthroughOpen(false)}
        />
      )}

      {minigame && (
        <MinigameHost
          key={`${minigame.id}_${minigame.title}`}
          id={minigame.id}
          title={minigame.title}
          bonusLabel={minigame.bonusLabel}
          params={minigame.params}
          autoCloseMs={minigame.autoCloseMs}
          onFinish={(result) => {
            const done = minigame.onDone;
            setMinigame(null);
            done(result);
          }}
        />
      )}

      <TributeCard tribute={tribute} game={game} onClose={closeTribute} />
      <WarSpoilsCard
        spoils={warSpoils}
        open={Boolean(warSpoils) && !pivotalScene}
        onClose={() => setWarSpoils(null)}
        onOpenHunt={() => {
          setWarSpoils(null);
          handleActionJump("expeditions", "groves");
        }}
      />
      {oathScene && <OathScene scene={oathScene} onClose={() => setOathScene(null)} />}
      <PivotalSceneModal
        scene={pivotalScene}
        onClose={() => {
          const wasPrologue = pivotalScene?.id.startsWith("prologue_");
          setPivotalScene(null);
          // A story-led game goes from its prologue straight into the first scene (one clear next step).
          if (wasPrologue && game.storyLed) setStoryOpen(true);
          if (epilogueNext.current) {
            epilogueNext.current = false;
            openEpilogue();
          }
        }}
      />
      <EpilogueScene
        open={epilogueOpen}
        onClose={() => setEpilogueOpen(false)}
        game={game}
        onOpenSamsara={() => {
          setEpilogueOpen(false);
          setSamsaraOpen(true);
        }}
      />

      <StoryScroll
        onSeenBeat={(id) =>
          setGame((prev) => (prev.storyBeatsSeen?.includes(id) ? prev : { ...prev, storyBeatsSeen: [...(prev.storyBeatsSeen ?? []), id] }))
        }
        onClimaxSeen={(id) => setGame((prev) => markClimaxSeen(prev, id))}
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
        game={game}
        playerPower={economy.playerPower}
        onClaim={(choice) => {
          setStoryFlash(null);
          handleClaimStoryBeat(choice);
        }}
        onOpenChronicle={() => {
          setStoryOpen(false);
          setChronicleOpen(true);
        }}
        onOpenEpilogue={() => {
          setStoryOpen(false);
          openEpilogue();
        }}
      />
      <Chronicle
        open={chronicleOpen}
        onClose={() => setChronicleOpen(false)}
        game={game}
        onOpenCurrent={() => setStoryOpen(true)}
        onOpenEpilogue={() => {
          setChronicleOpen(false);
          openEpilogue();
        }}
      />
      {chapterCardIdx !== null && !pivotalScene && MAIN_STORY_CHAPTERS[chapterCardIdx] && (
        <ChapterCard chapter={MAIN_STORY_CHAPTERS[chapterCardIdx]} onDone={() => setChapterCardIdx(null)} />
      )}

      <StoryDispatchModal
        dispatch={activeDispatch}
        companions={game.companions}
        storyFlags={game.storyFlags}
        onResolve={handleResolveDispatch}
        onDefer={() => setActiveDispatch(null)}
      />

      <ItemFinderSheet open={finderOpen} game={game} onClose={closeFinder} />
      <GlossarySheet open={namesOpen} onClose={closeNames} />
      <ItemInfoSheet game={game} onLoreSeen={(kind, id) => setGame((prev) => markLoreSeen(prev, kind, id))} />
      <LoreSheet />
      <GameplayGuideModal
        isOpen={guideOpen}
        onClose={() => {
          setGuideOpen(false);
          setGuideChapter(null);
        }}
        chapter={guideChapter}
        z={guideChapter ? 60 : undefined}
      />

      <SettingsModal
        isOpen={settingsOpen}
        serializedSave={settingsOpen ? JSON.stringify(game) : ""}
        onClose={() => setSettingsOpen(false)}
        onImportSave={handleImportSave}
        onResetSave={handleResetSave}
        muted={muted}
        onToggleSound={toggleSound}
      />

      {creatorMounted && (
        <CharacterCreatorModal
          isOpen={creatorOpen}
          game={game}
          initialTab={creatorTab}
          onClose={() => {
            // On a new game the ✕ still begins the tale (it skipped the prologue and opened every tab at once).
            if (!game.protagonist.customized) {
              handleSaveProfile(game.protagonist.name || "Mo Xuanye", game.protagonist.originId ?? ORIGINS[0].id, game.protagonist.traitId ?? TRAITS[0].id);
              return;
            }
            setCreatorOpen(false);
            setCreatorTab("identity");
          }}
          onSaveProfile={handleSaveProfile}
          onEquipCostume={handleEquipCostume}
          onSelectPose={handleSelectPose}
        />
      )}

      {samsaraMounted && (
        <SamsaraModal
          open={samsaraOpen}
          game={game}
          onConfirmRebirth={(heirloomUid) => {
            // The Wheel turns back: the opening scene again, told as the last life ended (data/story/prologue.ts).
            const reborn = rebornPrologue(game.storyFlags, game.storyChapterIndex + 1);
            handleTriggerSamsara(heirloomUid);
            setSamsaraOpen(false);
            setCurrentTab("cultivate");
            setCultivateSubView("abode");
            setPivotalScene({
              id: `prologue_reborn_${Date.now()}`,
              kind: "breakthrough",
              title: reborn.title,
              subtitle: `Samsara · Cycle ${game.samsaraCount + 2}`,
              backdropUrl: SCENE_BACKDROPS.abode,
              protagonistPortrait: protagonistPortraitUrl,
              protagonistFilter: economy.costume.portraitFilter,
              protagonistName: game.protagonist.name,
              narrative: personalize(`${PROLOGUE_HOOKS[game.protagonist.originId] ?? PROLOGUE_HOOKS.fallen_noble}\n\n${reborn.body}`),
              innerThought: personalize(reborn.thought),
              sealText: "The Wheel Turns",
            });
          }}
          onClose={() => setSamsaraOpen(false)}
        />
      )}

      <RootChoiceSheet
        open={rootOpen}
        onClose={() => setRootOpen(false)}
        onConfirm={(roots) => {
          deepActions.chooseRoots(roots);
          setGame((prev) => ({ ...prev, rootRoll: undefined }));
          setRootOpen(false);
        }}
        savedRoll={game.rootRoll}
        onRoll={(roots) => setGame((prev) => ({ ...prev, rootRoll: roots }))}
      />

      <Sheet
        open={Boolean(skillSheet)}
        onClose={() => setSkillSheet(null)}
        title={skillSheet ? SKILL_DEFS[skillSheet].name : ""}
      >
        {skillSheet && (
          <SkillScreen {...lifeViewProps} openSkill={skillSheet} skill={skillSheet} onOpenSkill={(sk) => setSkillSheet(sk)} inSheet record onJump={handleActionJump}
            here={{ tab: currentTab, sub: currentTab === "cultivate" ? cultivateSubView : currentTab === "sect" ? sectSubView : undefined }} />
        )}
      </Sheet>
      <GateMeetingModal
        companion={gateGreetCompanion}
        arrivalScene={gateGreetCompanion ? getArrivalScene(gateGreetCompanion, game) : undefined}
        playerName={game.protagonist.name}
        stepIndex={gateGreetCompanion ? game.recruitProgress[gateGreetCompanion.id] ?? 0 : 0}
        realmStatus={game.realmStatus}
        storyFlags={game.storyFlags}
        stones={game.stones}
        herbs={game.herbs}
        playerPower={economy.playerPower}
        qiPillCount={game.pills.qiPill ?? 0}
        onAdvance={handleAdvanceRecruitQuest}
        onClose={() => setGateGreetId(null)}
      />
      <ShadowCard
        game={game}
        open={Boolean((shadowKey && shadowTurn) || (shadowReopen && threatAt))}
        onGo={() => {
          setShadowReopen(false);
          setGame((prev) => answerThreat(prev));
        }}
        onLeave={() => {
          setShadowReopen(false);
          setGame((prev) => leaveThreat(prev));
        }}
        onLater={() => {
          setShadowReopen(false);
          setShadowDeferred(threatAt);
        }}
        onDone={() => setGame((prev) => closeShadowOutcome(prev))}
      />
      <WordOfYouSheet
        game={game}
        open={wordSheetOpen}
        onClose={() => {
          setWordSheetOpen(false);
          setGame((prev) => {
            const top = Math.max(0, ...(prev.reign?.events ?? []).map((e) => e.at));
            return top > (prev.rumoursSeen ?? 0) ? { ...prev, rumoursSeen: top } : prev;
          });
        }}
      />
      <CallingCard
        game={game}
        call={callKey ? game.pendingCalling ?? null : null}
        onLater={() => setGame((prev) => dismissCalling(prev))}
        onAnswer={answerCall}
      />
      <VisitCard
        visit={quietOpen === "visit" ? game.pendingVisit ?? null : null}
        companion={visitComp}
        talkReady={visitTalkReady}
        storyReady={visitStoryReady}
        onLater={(arrived) => answerVisit(false, arrived)}
        onGo={() => answerVisit(true)}
        onStory={(arrived) => answerVisit("story", arrived)}
      />
      <FreeTalkScreen
        companion={freeTalkId ? game.companions.find((c) => c.id === freeTalkId) ?? null : null}
        game={game}
        alignmentLabel={alignment.label}
        setGame={setGame}
        onClose={() => setFreeTalkId(null)}
        onOpenSettings={() => {
          setFreeTalkId(null);
          setActiveChatId(null);
          setSettingsOpen(true);
        }}
      />
      <CompanionWordModal
        open={wordShown}
        word={game.companionWord ?? null}
        companions={game.companions}
        onClose={closeWord}
        onVisit={(cid) => {
          closeWord();
          openCompanionChat(cid);
        }}
      />
      <OutfitFindCard game={game} find={quietOpen === "outfit" ? outfitFind : null} onClose={closeOutfitFind} />
      <DeliveriesCard game={game} open={quietOpen === "parcels"} onClose={() => setQuietOpen(null)} onCollectAll={() => setGame((prev) => collectAllParcels(prev))} />
      <TotalLevelCard game={game} setGame={setGame} hold={Boolean(masteryNews) || quietOpen === "outfit" || Boolean(game.activeCombat)} />
      <CollectionLogHost game={game} setGame={setGame} hold={Boolean(masteryNews) || quietOpen === "outfit" || Boolean(game.activeCombat)} />
      <TrailsHost game={game} setGame={setGame} onJump={handleActionJump} hold={Boolean(masteryNews) || quietOpen === "outfit" || Boolean(game.activeCombat)} />
      <MasteryCard
        news={masteryTurn ? masteryNews : null}
        onClose={closeMasteryNews}
        onOpenSkill={(skill) => openSkillInPlace(skill)}
      />
      <RewardFlyOverlay />
      <AcquiredStamp />
      {boot.phase !== "done" && <StartupScreen done={boot.done} total={boot.total} leaving={boot.phase === "leaving"} />}
    </div>
    </GlossaryContext.Provider>
    </GameNavContext.Provider>
  );
}
