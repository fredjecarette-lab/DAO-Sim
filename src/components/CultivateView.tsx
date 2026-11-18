import { todayKey } from "../game/engine";
import React, { useLayoutEffect, useRef, useState } from "react";
import {
  Compass,
  Sparkles,
  Zap,
  Flame,
  CheckCircle2,
  RefreshCw,
  BookOpen,
  Heart,
  ScrollText,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { CROPS, TECHNIQUES } from "../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../data/craftingData";
import {
  MAIN_STORY_CHAPTERS,
  evaluateStoryObjective,
  getCompanionBondQuest,
} from "../data/storyQuests";
import {
  CostumeDef,
  CropKey,
  DailyQuest,
  Encounter,
  GameState,
  Realm,
  ResourceKey,
  ScrollKey,
  StoryDispatchEvent,
} from "../types/game";
import { SpiritWalkPanel } from "./SpiritWalkPanel";
import { formatDuration } from "../data/timedActions";
import { DaoImg } from "./DaoImg";

const ABODE_IMAGE = "/src/assets/images/abode_meditation_cave_1794843100710.webp";

// "quests" is the Dao Path screen (main story, rumors, bond arcs, daily mandates).
export type CultivateSubView = "abode" | "walk" | "quests";

export interface StoryFlashNotice {
  title: string;
  chapterTitle: string;
  rewardLine: string;
  text: string;
}

interface CultivateViewProps {
  subView?: CultivateSubView;
  onChangeSubView?: (view: CultivateSubView) => void;
  gameState: GameState;
  protagonistCostume: CostumeDef;
  playerPower: number;
  realm: Realm;
  realmIndex: number;
  totalRealms: number;
  qi: number;
  stones: number;
  tapQi: number;
  qiPerSec: number;
  breakBonus: number;
  activeTechniqueId: string;
  activeEvent: Encounter | null;
  dailyQuests: DailyQuest[];
  isGeneratingFate: boolean;
  fateError: string | null;
  domainQiMult?: number;
  domainPowerBonus?: number;
  onMeditate: () => void;
  onBreakthrough: () => void;
  onSeekFate: () => void;
  onWeaveDynamicFate: () => void;
  onResolveChoice: (index: number) => void;
  onSpiritWalkStride: () => void;
  onResolveWalkEncounter: (choiceIdx: number) => void;
  onClaimQuest: (questId: string) => void;
  onRefreshQuests: () => void;
  onClaimStoryBeat: (choiceIndex?: number) => void;
  onAdvanceCompanionBondQuest: (companionId: string) => void;
  onOpenDispatch: (dispatch: StoryDispatchEvent) => void;
  onTriggerManualDispatch: () => void;
  onOpenCompanionChat: (companionId: string) => void;
}

export const CultivateView: React.FC<CultivateViewProps> = ({
  subView: controlledSubView,
  onChangeSubView,
  gameState,
  protagonistCostume,
  playerPower,
  realm,
  realmIndex,
  totalRealms,
  qi,
  stones,
  tapQi,
  qiPerSec,
  breakBonus,
  activeTechniqueId,
  activeEvent,
  dailyQuests,
  isGeneratingFate,
  fateError,
  domainQiMult = 1,
  domainPowerBonus = 0,
  onMeditate,
  onBreakthrough,
  onSeekFate,
  onWeaveDynamicFate,
  onResolveChoice,
  onSpiritWalkStride,
  onResolveWalkEncounter,
  onClaimQuest,
  onRefreshQuests,
  onClaimStoryBeat,
  onAdvanceCompanionBondQuest,
  onOpenDispatch,
  onTriggerManualDispatch,
  onOpenCompanionChat,
}) => {
  const [internalSubView, setInternalSubView] =
    useState<CultivateSubView>("abode");
  const subView = controlledSubView ?? internalSubView;
  const setSubView = (view: CultivateSubView) => {
    setInternalSubView(view);
    onChangeSubView?.(view);
  };
  const prevSubViewRef = useRef(subView);
  useLayoutEffect(() => {
    if (prevSubViewRef.current === subView) return;
    prevSubViewRef.current = subView;
    if (gameState.tutorial?.status === "active") return;
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [subView, gameState.tutorial?.status]);
  const [abodeImgError, setAbodeImgError] = useState(false);

  const activeTech =
    TECHNIQUES.find((t) => t.id === activeTechniqueId) ?? TECHNIQUES[0];
  const canBreak = qi >= realm.maxQi && realmIndex < totalRealms - 1;
  const breakChance = Math.min(95, 65 + breakBonus + activeTech.breakBonus);
  const isMaxRealm = realmIndex >= totalRealms - 1;

  const unclaimedQuests = dailyQuests.filter(
    (q) => !q.claimed && q.progress >= q.target
  ).length;
  const allClaimed = dailyQuests.every((q) => q.claimed);
  const domainQiPct = Math.round((domainQiMult - 1) * 100);
  const injuryLeftMs = Math.max(0, (gameState.injuryUntil ?? 0) - Date.now());

  // Story Chapter state
  const currentChapter =
    MAIN_STORY_CHAPTERS[gameState.storyChapterIndex] ?? null;
  const currentBeat = currentChapter
    ? currentChapter.beats[gameState.storyBeatIndex] ?? null
    : null;
  const storyProgress = currentBeat
    ? evaluateStoryObjective(currentBeat, gameState, playerPower)
    : null;
  const storyActionCount =
    (storyProgress?.met ? 1 : 0) +
    (gameState.pendingDispatches?.length ?? 0) +
    unclaimedQuests;

  // Companion Bond Quest eligibility helper (5-stage personal saga for every recruited companion)
  const recruitedWithBondQuests = gameState.companions
    .filter((comp) => comp.recruited && !comp.staysInDomain)
    .map((comp) => {
      const q = getCompanionBondQuest(comp, gameState);
      const stage = gameState.companionQuests?.[comp.id] ?? 0;
      const step = stage < q.steps.length ? q.steps[stage] : null;
      if (!step) return { quest: q, comp, stage, step: null, canComplete: false };

      let met = comp.affection >= step.reqAffection;
      if (step.reqTrust && comp.trust < step.reqTrust) met = false;
      if (step.reqStones && stones < step.reqStones) met = false;
      if (step.reqPower && playerPower < step.reqPower) met = false;
      if (step.reqPills && (gameState.pills.qiPill ?? 0) < step.reqPills) met = false;
      if (step.reqIncense && (gameState.pills.lotusIncense ?? 0) < step.reqIncense)
        met = false;
      if (
        step.reqForgedCount &&
        Math.max(gameState.counters?.forged ?? 0, gameState.inventoryGear.length) <
          step.reqForgedCount
      ) {
        met = false;
      }
      if (step.reqHerbs) {
        for (const [k, amt] of Object.entries(step.reqHerbs) as [CropKey, number][]) {
          if ((gameState.herbs[k] ?? 0) < amt) met = false;
        }
      }
      if (step.reqResources) {
        for (const [k, amt] of Object.entries(step.reqResources) as [
          ResourceKey,
          number
        ][]) {
          if ((gameState.resources?.[k] ?? 0) < amt) met = false;
        }
      }
      if (step.reqScrolls) {
        for (const [k, amt] of Object.entries(step.reqScrolls) as [
          ScrollKey,
          number
        ][]) {
          if ((gameState.scrolls?.[k] ?? 0) < amt) met = false;
        }
      }

      return { quest: q, comp, stage, step, canComplete: met };
    });

  const partyCompanions = gameState.companions.filter((c) =>
    gameState.partyIds.includes(c.id)
  );

  return (
    <div className="space-y-5">
      <div className="dao-tablist grid grid-cols-3 gap-1.5 rounded-xl p-1.5">
        {(
          [
            { id: "abode", label: "Abode", activeText: "text-[#9c610b]" },
            {
              id: "walk",
              label: `Spirit Walk${gameState.activeWalkEvent ? " (!)" : ""}`,
              activeText: "text-[#1b7a58]",
            },
            {
              id: "quests",
              label: `Dao Path${storyActionCount > 0 ? ` (${storyActionCount})` : ""}`,
              activeText: "text-[#9c610b]",
            },
          ] as { id: CultivateSubView; label: string; activeText: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubView(tab.id)}
            className={`min-h-[40px] whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              subView === tab.id
                ? `dao-tab-active ${tab.activeText}`
                : "text-[#3d3326] hover:text-[#1c1610]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subView === "abode" && (
        <div className="anim-panel-enter space-y-5">
          {activeEvent && (
            <section className="dao-scroll-panel rounded-xl border-[#b49be0]/60 bg-gradient-to-br from-[#f6f1fc] via-[#efe8f8] to-[#e7dcf6] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h3
                  className="text-base font-semibold text-[#593b8b]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Fate Encounter: {activeEvent.title}
                </h3>
                <span className="text-xs font-medium text-[#6f559e]">
                  {activeEvent.isDynamic ? "Woven Fate" : "Sect Chronicle"}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#221d18]">
                {activeEvent.text}
              </p>

              <div className="mt-3 space-y-2 rounded-xl border border-[#c6b1e6]/55 bg-[#e6dcf5]/55 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#593b8b]">
                  Choose Your Path Through Fate:
                </p>
                {activeEvent.choices.map((ch, idx) => {
                  const toneClass =
                    ch.type === "right"
                      ? "text-[#145c42]"
                      : ch.type === "demon"
                      ? "text-[#851c29]"
                      : "text-[#7c4d08]";
                  const sealCls =
                    ch.type === "right"
                      ? "border-[#1b7a58]/50 bg-[#e4f2eb] text-[#145c42]"
                      : ch.type === "demon"
                      ? "border-[#9e2433]/50 bg-[#fae9ec] text-[#851c29]"
                      : "border-[#a46a10]/50 bg-[#f9efdc] text-[#7c4d08]";

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onResolveChoice(idx)}
                      className="dao-dialogue-choice group flex min-h-[46px] w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${sealCls}`}
                        >
                          {idx + 1}
                        </span>
                        <span className={`font-semibold leading-snug ${toneClass}`}>
                          {ch.tag}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-sm font-bold text-[#a46a10] transition-transform group-hover:translate-x-0.5">
                        ▸
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Illustrated Immortal Cave Abode */}
          <section className="dao-scroll-panel overflow-hidden rounded-xl">
            <div className="relative h-44 w-full sm:h-52">
              {!abodeImgError ? (
                <DaoImg
                  src={ABODE_IMAGE}
                  alt="Immortal Cave Abode overlooking misty peaks with glowing jade spirit-vein runes"
                  onError={() => setAbodeImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e7dcc4] via-[#dcd0b6] to-[#cfc0a3] text-xs text-[#5c5243]">
                  Immortal Cave Abode
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/90 via-[#1c1712]/40 to-transparent" />
              <div className="absolute bottom-3.5 left-5 right-5 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-[#e8d5b0]">
                    Active Method · {activeTech.name}
                  </p>
                  <h3
                    className="text-lg font-semibold text-[#faf5ea]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Immortal Cave Abode
                  </h3>
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#7ee3bc]">
                  +{tapQi} Qi/tap · +{qiPerSec.toFixed(1)} Qi/s
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {gameState.favoriteCompanionId && (() => {
                const fav = gameState.companions.find(
                  (c) => c.id === gameState.favoriteCompanionId && c.recruited && c.gender === "female"
                );
                if (!fav) return null;
                return (
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#d9b97e] bg-[#f9efdc] px-3 py-1.5 text-xs text-[#7c4d08]">
                    <span>
                      ★ Crowned Favorite Consort:{" "}
                      <strong className="text-[#9e2433]">{fav.name}</strong>{" "}
                      <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
                        (+16% Passive Qi · +85 Power · +0.8 Stones/s)
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenCompanionChat(fav.id)}
                      className="font-semibold text-[#a46a10] underline hover:text-[#7c4d08]"
                    >
                      Visit →
                    </button>
                  </div>
                );
              })()}

              {(gameState.unreadCompanionIds?.length ?? 0) > 0 && (() => {
                const firstId = gameState.unreadCompanionIds![0];
                const comp = gameState.companions.find((c) => c.id === firstId);
                if (!comp) return null;
                const history = gameState.chatHistory[firstId] ?? [];
                const latestMsg = history[history.length - 1];
                return (
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#deb1b7] bg-[#fae9ec] p-3 shadow-sm">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <DaoImg
                        src={comp.portraitUrl}
                        alt={comp.name}
                        className="h-11 w-11 shrink-0 rounded-lg border border-[#c9b99c] object-cover object-top"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-[#851c29]">
                          {comp.name} Sought You Out at Your Abode
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs italic text-[#4a4033]">
                          {latestMsg?.text ?? "She waits outside your lantern screen with a private word for you..."}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenCompanionChat(comp.id)}
                      className="flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#9e2433] bg-[#9e2433] px-3 py-1.5 text-xs font-semibold text-[#fff5f7] hover:bg-[#7d1b28]"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>Answer {comp.name}</span>
                    </button>
                  </div>
                );
              })()}

              {(domainQiPct > 0 || domainPowerBonus > 0) && (
                <p className="mb-2.5 rounded-lg border border-[#c8b5e3] bg-[#efe9f7] px-3 py-1.5 text-xs text-[#492f75]">
                  Sovereign Domain Resonance active:{" "}
                  <span className="font-mono font-semibold tabular-nums text-[#593b8b]">
                    +{domainQiPct}% Passive Qi · +{domainPowerBonus} Power
                  </span>
                </p>
              )}

              {/* Idle cultivation progress (runs in the background and offline) */}
              <div data-tutorial="idle-qi" className="mb-4">
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#5c5243]">
                  <span>
                    Idle cultivation{" "}
                    <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
                      +{qiPerSec.toFixed(1)} Qi/s
                    </span>
                  </span>
                  <span className="font-mono tabular-nums">
                    {qi >= realm.maxQi
                      ? "Qi full"
                      : qiPerSec > 0
                      ? `Full in ${formatDuration(((realm.maxQi - qi) / qiPerSec) * 1000)}`
                      : ""}
                  </span>
                </div>
                <div className="dao-progress-track h-2.5 w-full overflow-hidden rounded-full">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] via-[#2fa379] to-[#74d6af] transition-[width] duration-150 ease-out"
                    style={{ width: `${Math.min(100, (qi / realm.maxQi) * 100)}%` }}
                  />
                </div>
              </div>

              {injuryLeftMs > 0 && (
                <p className="mb-4 rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3.5 py-2.5 text-xs text-[#851c29]">
                  <strong>Injured</strong> by a failed breakthrough: Qi gain is halved for{" "}
                  <span className="font-mono font-semibold tabular-nums">
                    {formatDuration(injuryLeftMs)}
                  </span>
                  .
                </p>
              )}

              <div className="space-y-3">
                {canBreak && (
                  <button
                    type="button"
                    data-tutorial="breakthrough"
                    onClick={onBreakthrough}
                    className="btn-breakthrough-ascend flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg border border-[#a46a10] bg-[#a46a10] px-4 py-2.5 text-sm font-semibold text-[#fffaf0] shadow-sm hover:bg-[#8a570b]"
                  >
                    <Zap className="h-4 w-4 shrink-0" />
                    <span>Prepare Breakthrough</span>
                  </button>
                )}

                <button
                  type="button"
                  data-tutorial="meditate"
                  onClick={onMeditate}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold ${
                    canBreak
                      ? "btn-jade-sheen dao-paper-btn min-h-[44px] border-[#1b7a58]/70 text-[#145c42]"
                      : "btn-meditate-qi min-h-[52px] border-[#1b7a58] bg-gradient-to-r from-[#176b4d] via-[#1b7a58] to-[#238863] text-white"
                  }`}
                >
                  <Flame className="h-4 w-4 shrink-0" />
                  <span>Meditate (+{tapQi} Qi, more if focused)</span>
                </button>

                {!canBreak && (
                  <p className="text-center text-[11px] text-[#5c5243]">
                    {isMaxRealm ? (
                      "Peak realm reached."
                    ) : (
                      <>
                        <Zap className="mr-1 inline h-3 w-3 text-[#a46a10]" />
                        Breakthrough unlocks at{" "}
                        <span className="font-mono font-semibold tabular-nums text-[#221d18]">
                          {realm.maxQi.toLocaleString()} Qi
                        </span>
                      </>
                    )}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    disabled={Boolean(activeEvent) || isGeneratingFate}
                    onClick={onSeekFate}
                    className="btn-amber-sheen dao-paper-btn flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#221d18] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Compass className="h-3.5 w-3.5 shrink-0 text-[#a46a10]" />
                    <span className="whitespace-nowrap">Seek Fate</span>
                  </button>

                  <button
                    type="button"
                    disabled={Boolean(activeEvent) || isGeneratingFate}
                    onClick={onWeaveDynamicFate}
                    className="btn-fate-mystic flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#b9a0de]/75 bg-gradient-to-b from-[#f5effc] to-[#e9dff6] px-3 py-2 text-xs font-semibold text-[#492f75] hover:border-[#7d5cb5] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span className="whitespace-nowrap">
                      {isGeneratingFate ? "Weaving..." : "Dynamic Encounter"}
                    </span>
                  </button>
                </div>

                {fateError && (
                  <p className="rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3.5 py-2.5 text-xs text-[#851c29]">
                    {fateError}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Compact pointer to the current Dao Path stage (full details live in the Dao Path tab) */}
          {currentChapter && currentBeat && storyProgress && (
            <button
              type="button"
              onClick={() => setSubView("quests")}
              className={`flex w-full items-center justify-between gap-3 rounded-xl px-5 py-3.5 text-left transition-colors ${
                storyProgress.met
                  ? "btn-amber-sheen border border-[#cfa85f] bg-gradient-to-r from-[#fcf3df] to-[#f7e7c4] shadow-sm"
                  : "dao-scroll-panel hover:border-[#a46a10]"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <BookOpen className="h-4 w-4 shrink-0 text-[#a46a10]" />
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-[#221d18]">
                    Dao Path · {currentBeat.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-[#5c5243]">
                    {storyProgress.met
                      ? "Stage complete. Tap to claim."
                      : currentBeat.objectiveLabel}
                  </span>
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-1 font-mono text-xs tabular-nums text-[#1b7a58]">
                {storyProgress.current}/{storyProgress.target}
                <ChevronRight className="h-3.5 w-3.5 text-[#a46a10]" />
              </span>
            </button>
          )}
        </div>
      )}

      {subView === "walk" && (
        <SpiritWalkPanel
          walkSteps={gameState.spiritWalkSteps ?? 0}
          protagonistName={gameState.protagonist.name}
          protagonistCostume={protagonistCostume}
          protagonistPoseId={gameState.protagonist.poseId}
          partyCompanions={partyCompanions}
          allCompanions={gameState.companions}
          activeEncounter={gameState.activeWalkEvent ?? null}
          storyBeatTitle={currentBeat?.title}
          storyObjectiveLabel={currentBeat?.objectiveLabel}
          onStride={onSpiritWalkStride}
          onResolveEncounter={onResolveWalkEncounter}
        />
      )}

      {subView === "quests" && (
        <div className="anim-panel-enter space-y-5">
          {/* 1. Main Story Saga */}
          <section data-tutorial="story-panel" className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#a46a10]" />
                <h3
                  className="text-base font-semibold text-[#a46a10]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {currentChapter
                    ? currentChapter.title
                    : "Chronicles Complete · Eternal Dao Sovereign"}
                </h3>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#5c5243]">
                {currentChapter
                  ? `Stage ${gameState.storyBeatIndex + 1}/${currentChapter.beats.length} · Ch.${currentChapter.chapterNum}/${MAIN_STORY_CHAPTERS.length}`
                  : "All 10 Chapters Completed"}
              </span>
            </div>

            {currentChapter && currentBeat && storyProgress ? (
              <div className="mt-4 space-y-3.5">
                <p className="text-[11px] font-medium text-[#593b8b]">
                  {currentChapter.realmTheme} · {currentChapter.unlockSummary}
                </p>

                <div className="dao-scroll-inset rounded-lg p-4">
                  <div className="text-sm font-semibold text-[#221d18]">
                    {currentBeat.title}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#383028]">
                    {currentBeat.narrator}
                  </p>

                  <div className="mt-3.5">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#221d18]">
                        Objective: {currentBeat.objectiveLabel}
                      </span>
                      <span className="font-mono tabular-nums text-[#1b7a58]">
                        {storyProgress.current} / {storyProgress.target}
                      </span>
                    </div>
                    <div className="dao-progress-track mt-2 h-2 w-full overflow-hidden rounded-full">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#a46a10] to-[#d99d36] transition-[width] duration-150 ease-out"
                        style={{
                          width: `${Math.min(
                            100,
                            (storyProgress.current / Math.max(1, storyProgress.target)) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <p className="mt-3 font-mono text-[11px] font-medium text-[#1b7a58]">
                    Reward: +{currentBeat.rewardInsight} Dao Insight · +
                    {currentBeat.rewardStones.toLocaleString()} Spirit Stones
                    {currentBeat.rewardResources
                      ? ` · ${Object.entries(currentBeat.rewardResources)
                          .map(([k, amt]) => `+${amt} ${RESOURCES[k as ResourceKey].name}`)
                          .join(", ")}`
                      : ""}
                    {currentBeat.rewardScrolls
                      ? ` · ${Object.entries(currentBeat.rewardScrolls)
                          .map(
                            ([k, amt]) =>
                              `+${amt} ${
                                SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k
                              }`
                          )
                          .join(", ")}`
                      : ""}
                  </p>
                </div>

                {storyProgress.met ? (
                  currentBeat.choices && currentBeat.choices.length > 0 ? (
                    <div className="space-y-2.5 rounded-lg border border-[#c6b1e6]/60 bg-[#efe8f8] p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#593b8b]">
                        Chapter Climax — Choose Your Stance to Complete:
                      </p>
                      {currentBeat.choices.map((ch, idx) => {
                        const toneColor =
                          ch.type === "right"
                            ? "text-[#145c42]"
                            : ch.type === "demon"
                            ? "text-[#851c29]"
                            : "text-[#7c4d08]";
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => onClaimStoryBeat(idx)}
                            className="dao-dialogue-choice group flex min-h-[46px] w-full items-center justify-between gap-2.5 rounded-lg px-4 py-2.5 text-left text-xs font-semibold"
                          >
                            <span className="flex min-w-0 items-center gap-2.5">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#a46a10]/50 bg-[#f9efdc] font-mono text-[11px] font-bold text-[#7c4d08] group-hover:bg-[#a46a10] group-hover:text-[#faf5ea]">
                                {idx + 1}
                              </span>
                              <span className={toneColor}>{ch.label}</span>
                            </span>
                            <span className="shrink-0 font-mono text-sm font-bold text-[#a46a10] transition-transform group-hover:translate-x-0.5">
                              ▸
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onClaimStoryBeat()}
                      className="btn-amber-sheen min-h-[44px] w-full rounded-lg border border-[#a46a10] bg-[#a46a10] px-4 py-2.5 text-xs font-semibold text-[#fffaf0] transition-colors hover:bg-[#8a570b]"
                    >
                      Complete Story Stage &amp; Claim Rewards
                    </button>
                  )
                ) : (
                  <p className="text-xs text-[#5c5243]">
                    Fulfill the objective above to unlock the next Chronicle scene and Dao Insight reward.
                  </p>
                )}
              </div>
            ) : (
              <p className="mt-2.5 text-xs leading-relaxed text-[#5c5243]">
                You have forged an immortal legend across all ten chapters of the Nine Provinces! Continue deepening companion covenants, mastering every artifact tier, or enter Samsara Reincarnation.
              </p>
            )}
          </section>

          {/* 2. Sect Rumors & Optional Chronicles */}
          <section className="dao-scroll-panel rounded-xl border-[#b49be0]/55 bg-gradient-to-br from-[#f6f1fc] to-[#ece3f7] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ScrollText className="h-4 w-4 text-[#593b8b]" />
                <h3
                  className="text-sm font-semibold text-[#492f75]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Sect Rumors &amp; Chronicles ({gameState.pendingDispatches?.length ?? 0} Waiting)
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onTriggerManualDispatch}
                  className="btn-fate-mystic min-h-[36px] rounded-lg border border-[#593b8b] bg-[#593b8b] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#472e70]"
                >
                  Seek Mountain Rumor
                </button>
              </div>
            </div>

            {(gameState.pendingDispatches?.length ?? 0) === 0 ? (
              <p className="mt-2.5 text-xs text-[#492f75]/85">
                Optional side encounters wait peacefully here without interrupting your training—click Seek Mountain Rumor whenever you want a story scene.
              </p>
            ) : (
              <div className="mt-3.5 space-y-2.5">
                {gameState.pendingDispatches.map((d) => (
                  <div
                    key={d.id}
                    className="dao-scroll-panel flex flex-wrap items-center justify-between gap-2.5 rounded-lg border-[#c6b1e6]/60 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#221d18]">
                        {d.title}
                      </p>
                      <p className="text-[11px] text-[#593b8b]">{d.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenDispatch(d)}
                      className="btn-fate-mystic min-h-[36px] shrink-0 rounded-lg border border-[#593b8b] bg-[#593b8b] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#472e70]"
                    >
                      Open Scene
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 3. Companion Bond Questlines */}
          <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-[#9e2433]" />
                <h3
                  className="text-base font-semibold text-[#221d18]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Companion Bond Questlines
                </h3>
              </div>
              <span className="text-xs text-[#5c5243]">
                {recruitedWithBondQuests.length} Active Arcs
              </span>
            </div>

            {recruitedWithBondQuests.length === 0 ? (
              <p className="mt-2 text-xs text-[#5c5243]">
                Recruit companions from Gate Visitors in the Companions tab to unlock their personal 5-stage Bond Questlines here.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {recruitedWithBondQuests.map(({ quest, comp, stage, step, canComplete }) => (
                  <div
                    key={comp.id}
                    className="dao-scroll-inset rounded-xl p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <DaoImg
                          src={comp.portraitUrl}
                          alt={comp.name}
                          className="h-9 w-9 rounded-lg border border-[#c9b99c] object-cover object-top"
                        />
                        <div>
                          <div className="text-xs font-semibold text-[#221d18]">
                            {comp.name} · {quest.title}
                          </div>
                          <div className="text-[11px] text-[#5c5243]">
                            {step
                              ? `Chapter ${stage + 1}/${quest.steps.length}: ${step.title}`
                              : `All ${quest.steps.length} Chapters Complete`}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenCompanionChat(comp.id)}
                        className="dao-paper-btn flex min-h-[32px] items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-semibold text-[#221d18]"
                      >
                        <MessageSquare className="h-3 w-3 text-[#a46a10]" />
                        <span>Talk</span>
                      </button>
                    </div>

                    {step && (
                      <div className="mt-2 space-y-1.5 border-t border-[#9b8056]/20 pt-2">
                        <p className="text-xs leading-relaxed text-[#383028]">
                          {step.storyPrompt}
                        </p>
                        <p className="font-mono text-[10px] tabular-nums text-[#5c5243]">
                          Req: {comp.gender === "male" ? "Brotherhood" : "Aff"} {step.reqAffection} (Have {comp.affection})
                          {step.reqTrust ? ` · Trust ${step.reqTrust} (${comp.trust})` : ""}
                          {step.reqStones ? ` · ${step.reqStones} Stones` : ""}
                          {step.reqPower ? ` · ${step.reqPower} Power` : ""}
                          {step.reqPills ? ` · ${step.reqPills} Qi Pill` : ""}
                          {step.reqIncense ? ` · ${step.reqIncense} Incense` : ""}
                          {step.reqForgedCount ? ` · ${step.reqForgedCount}+ Artifacts Forged` : ""}
                          {step.reqHerbs
                            ? ` · ${(
                                Object.entries(step.reqHerbs) as [CropKey, number][]
                              )
                                .map(([k, amt]) => `${amt} ${CROPS[k].name}`)
                                .join(", ")}`
                            : ""}
                          {step.reqResources
                            ? ` · ${(
                                Object.entries(step.reqResources) as [
                                  ResourceKey,
                                  number
                                ][]
                              )
                                .map(([k, amt]) => `${amt} ${RESOURCES[k].name}`)
                                .join(", ")}`
                            : ""}
                          {step.reqScrolls
                            ? ` · ${(
                                Object.entries(step.reqScrolls) as [ScrollKey, number][]
                              )
                                .map(
                                  ([k, amt]) =>
                                    `${amt} ${
                                      SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k
                                    }`
                                )
                                .join(", ")}`
                            : ""}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <span className="font-mono text-[11px] font-medium text-[#1b7a58]">
                            Reward: +{step.rewardInsight} Insight · +{step.rewardStones} Stones · +{step.affGain} Aff
                          </span>
                          <button
                            type="button"
                            disabled={!canComplete}
                            onClick={() => onAdvanceCompanionBondQuest(comp.id)}
                            className={`min-h-[34px] rounded-xl border border-[#9e2433] bg-[#9e2433] px-3 py-1 text-xs font-semibold text-white hover:bg-[#7d1b28] disabled:cursor-not-allowed disabled:opacity-45 ${
                              canComplete ? "btn-cinnabar-sheen" : ""
                            }`}
                          >
                            {canComplete ? "Complete Stage" : "Requirements Pending"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 4. Daily Sect Mandates */}
          <section className="dao-scroll-panel rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3
                  className="text-base font-semibold text-[#a46a10]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Daily Sect Mandates
                </h3>
                <p className="mt-0.5 text-xs text-[#5c5243]">
                  Rotating daily tasks spanning cultivation, gathering, forging, scribing, and raids.
                </p>
              </div>

              {allClaimed && (
                <button
                  type="button"
                  disabled={gameState.lastMandateRefresh === todayKey()}
                  onClick={onRefreshQuests}
                  className="btn-jade-sheen flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#1b7a58] bg-[#1b7a58] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>
                    {gameState.lastMandateRefresh === todayKey()
                      ? "New mandates tomorrow"
                      : "Next Day Mandates"}
                  </span>
                </button>
              )}
            </div>

            <div className="mt-3 divide-y divide-[#9b8056]/20">
              {dailyQuests.map((q) => {
                const ready = !q.claimed && q.progress >= q.target;
                const pct = Math.min(100, (q.progress / q.target) * 100);
                return (
                  <div
                    key={q.id}
                    className="flex flex-col gap-3 py-3 first:pt-1 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-[#221d18]">
                          {q.title}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#5c5243]">
                          {Math.min(q.progress, q.target)} / {q.target}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5c5243]">{q.desc}</p>
                      <div className="dao-progress-track mt-2 h-1.5 w-full overflow-hidden rounded-full">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] to-[#5ec499] transition-[width] duration-150 ease-out"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="mt-1.5 font-mono text-[11px] font-medium tabular-nums text-[#1b7a58]">
                        Reward: +{q.rewardStones} Stones · +{q.rewardQiPct}% Max Qi · +{q.rewardFame} Fame
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={!ready}
                      onClick={() => onClaimQuest(q.id)}
                      className={`flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                        q.claimed
                          ? "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
                          : ready
                          ? "btn-amber-sheen border-[#a46a10] bg-[#a46a10] text-[#fffaf0] hover:bg-[#8a570b]"
                          : "dao-paper-btn text-[#736654] opacity-70"
                      }`}
                    >
                      {q.claimed ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#1b7a58]" />
                          <span>Claimed</span>
                        </>
                      ) : (
                        <span>{ready ? "Claim" : "In Progress"}</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

        </div>
      )}
    </div>
  );
};
