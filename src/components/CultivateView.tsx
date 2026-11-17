import React, { useState } from "react";
import {
  Compass,
  Sparkles,
  Zap,
  Flame,
  CheckCircle2,
  ArrowUpRight,
  RefreshCw,
  BookOpen,
  Heart,
  ScrollText,
  Award,
  MessageSquare,
} from "lucide-react";
import { CROPS, TECHNIQUES } from "../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../data/craftingData";
import {
  DAO_KEYSTONES,
  DAO_SKILLS,
  getInsightRefineCost,
} from "../data/skillsAndQuests";
import {
  COMPANION_BOND_QUESTS,
  MAIN_STORY_CHAPTERS,
  REALM_UNLOCK_ROADMAP,
  evaluateStoryObjective,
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

const ABODE_IMAGE = "/src/assets/images/abode_meditation_cave_1794843100710.jpg";

export type CultivateSubView = "abode" | "walk" | "skills" | "techniques" | "quests";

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
  meridianLevel: number;
  insightPoints: number;
  boughtInsight: number;
  skills: Record<string, number>;
  activeTechniqueId: string;
  scriptureTowerLevel: number;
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
  onSelectTechnique: (techId: string) => void;
  onTemperMeridian: () => void;
  onUpgradeSkill: (skillId: string) => void;
  onRefineInsight: () => void;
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
  meridianLevel,
  insightPoints,
  boughtInsight,
  skills,
  activeTechniqueId,
  scriptureTowerLevel,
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
  onSelectTechnique,
  onTemperMeridian,
  onUpgradeSkill,
  onRefineInsight,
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
  const [abodeImgError, setAbodeImgError] = useState(false);

  const activeTech =
    TECHNIQUES.find((t) => t.id === activeTechniqueId) ?? TECHNIQUES[0];
  const canBreak = qi >= realm.maxQi && realmIndex < totalRealms - 1;
  const breakChance = Math.min(95, 65 + breakBonus + activeTech.breakBonus);
  const isMaxRealm = realmIndex >= totalRealms - 1;

  const meridianCost = Math.round(35 * Math.pow(1.55, meridianLevel));
  const insightRefineCost = getInsightRefineCost(boughtInsight);
  const totalSkillRanks = Object.values(skills).reduce((s, r) => s + r, 0);
  const maxSkillRanks = DAO_SKILLS.reduce((s, d) => s + d.maxRank, 0);
  const unclaimedQuests = dailyQuests.filter(
    (q) => !q.claimed && q.progress >= q.target
  ).length;
  const allClaimed = dailyQuests.every((q) => q.claimed);
  const domainQiPct = Math.round((domainQiMult - 1) * 100);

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

  // Companion Bond Quest eligibility helper
  const recruitedWithBondQuests = COMPANION_BOND_QUESTS.map((q) => {
    const comp = gameState.companions.find((c) => c.id === q.companionId);
    if (!comp || !comp.recruited || comp.staysInDomain) return null;
    const stage = gameState.companionQuests?.[q.companionId] ?? 0;
    const step = stage < 3 ? q.steps[stage] : null;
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
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  const partyCompanions = gameState.companions.filter((c) =>
    gameState.partyIds.includes(c.id)
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#d5c7ad] bg-[#f1e9d7] p-1 sm:grid-cols-5">
        <button
          type="button"
          onClick={() => setSubView("abode")}
          className={`min-h-[40px] whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
            subView === "abode"
              ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
              : "text-[#5c5243] hover:text-[#221d18]"
          }`}
        >
          Abode &amp; Fate
        </button>
        <button
          type="button"
          onClick={() => setSubView("walk")}
          className={`min-h-[40px] whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
            subView === "walk"
              ? "bg-[#faf5ea] text-[#1b7a58] shadow-sm"
              : "text-[#5c5243] hover:text-[#221d18]"
          }`}
        >
          Spirit Walk{gameState.activeWalkEvent ? " (!)" : ""}
        </button>
        <button
          type="button"
          onClick={() => setSubView("quests")}
          className={`min-h-[40px] whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
            subView === "quests"
              ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
              : "text-[#5c5243] hover:text-[#221d18]"
          }`}
        >
          Story &amp; Quests{storyActionCount > 0 ? ` (${storyActionCount})` : ""}
        </button>
        <button
          type="button"
          onClick={() => setSubView("skills")}
          className={`min-h-[40px] whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
            subView === "skills"
              ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
              : "text-[#5c5243] hover:text-[#221d18]"
          }`}
        >
          Dao Skills{insightPoints > 0 ? ` (${insightPoints})` : ""}
        </button>
        <button
          type="button"
          onClick={() => setSubView("techniques")}
          className={`min-h-[40px] whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
            subView === "techniques"
              ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
              : "text-[#5c5243] hover:text-[#221d18]"
          }`}
        >
          Techniques
        </button>
      </div>

      {subView === "abode" && (
        <>
          {activeEvent && (
            <section className="rounded-xl border border-[#c8b5e3] bg-[#efe9f7] p-4 shadow-sm">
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

              <div className="mt-3 space-y-2">
                {activeEvent.choices.map((ch, idx) => {
                  const toneClass =
                    ch.type === "right"
                      ? "text-[#1b7a58]"
                      : ch.type === "demon"
                      ? "text-[#9e2433]"
                      : "text-[#a46a10]";

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onResolveChoice(idx)}
                      className="min-h-[44px] w-full rounded-lg border border-[#d5c7ad] bg-[#faf5ea] px-3.5 py-2.5 text-left text-sm transition-colors hover:border-[#a46a10] hover:bg-[#f9efdc] active:scale-[0.99]"
                    >
                      <span className={`font-semibold ${toneClass}`}>
                        {ch.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Illustrated Immortal Cave Abode */}
          <section className="overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#faf5ea] shadow-sm">
            <div className="relative h-44 w-full sm:h-52">
              {!abodeImgError ? (
                <img
                  src={ABODE_IMAGE}
                  alt="Immortal Cave Abode overlooking misty peaks with glowing jade spirit-vein runes"
                  referrerPolicy="no-referrer"
                  onError={() => setAbodeImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e7dcc4] via-[#dcd0b6] to-[#cfc0a3] text-xs text-[#5c5243]">
                  Immortal Cave Abode
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/90 via-[#1c1712]/40 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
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

            <div className="p-4 pt-3">
              {(domainQiPct > 0 || domainPowerBonus > 0) && (
                <p className="mb-2.5 rounded-lg border border-[#c8b5e3] bg-[#efe9f7] px-3 py-1.5 text-xs text-[#492f75]">
                  Sovereign Domain Resonance active:{" "}
                  <span className="font-mono font-semibold tabular-nums text-[#593b8b]">
                    +{domainQiPct}% Passive Qi · +{domainPowerBonus} Power
                  </span>
                </p>
              )}

              <p className="text-sm leading-relaxed text-[#5c5243]">
                Your active technique circulates Qi continuously even while away. Meditate on the jade lotus cushion to surge ahead, shatter bottlenecks, or seek fateful encounters across the sect.
              </p>

              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={onMeditate}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#156146] active:scale-[0.98]"
                >
                  <Flame className="h-4 w-4 shrink-0" />
                  <span>Meditate &amp; Gather Qi (+{tapQi})</span>
                </button>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <button
                    type="button"
                    disabled={!canBreak}
                    onClick={onBreakthrough}
                    className={`flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 ${
                      canBreak
                        ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0] hover:bg-[#8a570b]"
                        : "border-[#c9b99c] bg-[#f1e9d7] text-[#5c5243]"
                    }`}
                  >
                    <Zap className="h-4 w-4 shrink-0" />
                    <span className="whitespace-nowrap">
                      {isMaxRealm ? "Peak Realm" : `Breakthrough (${breakChance}%)`}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={Boolean(activeEvent) || isGeneratingFate}
                    onClick={onSeekFate}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-4 py-2 text-sm font-semibold text-[#221d18] transition-colors hover:bg-[#e7dcc4] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Compass className="h-4 w-4 shrink-0 text-[#a46a10]" />
                    <span className="whitespace-nowrap">Seek Fate</span>
                  </button>

                  <button
                    type="button"
                    disabled={Boolean(activeEvent) || isGeneratingFate}
                    onClick={onWeaveDynamicFate}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#c8b5e3] bg-[#efe9f7] px-4 py-2 text-sm font-semibold text-[#492f75] transition-colors hover:bg-[#e4daf2] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span className="whitespace-nowrap">
                      {isGeneratingFate ? "Weaving..." : "Dynamic Encounter"}
                    </span>
                  </button>
                </div>

                {fateError && (
                  <p className="rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3 py-2 text-xs text-[#851c29]">
                    {fateError}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Organically Interwoven Active Chronicle Thread Inside Cave Abode */}
          {currentChapter && currentBeat && storyProgress && (
            <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#a46a10]" />
                  <h4
                    className="text-sm font-semibold text-[#221d18]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Active Dao Thread · {currentBeat.title}
                  </h4>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#1b7a58]">
                  {storyProgress.current} / {storyProgress.target}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5c5243]">
                {currentBeat.narrator}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold text-[#a46a10]">
                {currentBeat.objectiveLabel}
              </p>

              {storyProgress.met && currentBeat.choices && currentBeat.choices.length > 0 && (
                <div className="mt-3 space-y-2 border-t border-[#e4dac4] pt-3">
                  <p className="text-xs font-semibold text-[#593b8b]">
                    Chapter Climax Awakens — Choose Your Stance:
                  </p>
                  {currentBeat.choices.map((ch, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onClaimStoryBeat(idx)}
                      className="min-h-[40px] w-full rounded-lg border border-[#c9b99c] bg-[#f9efdc] px-3 py-2 text-left text-xs font-semibold text-[#221d18] hover:border-[#a46a10] hover:bg-[#fffaf0]"
                    >
                      {ch.label}
                    </button>
                  ))}
                </div>
              )}
            </section>
          )}
        </>
      )}

      {subView === "walk" && (
        <SpiritWalkPanel
          walkSteps={gameState.spiritWalkSteps ?? 0}
          protagonistName={gameState.protagonist.name}
          protagonistCostume={protagonistCostume}
          partyCompanions={partyCompanions}
          allCompanions={gameState.companions}
          activeEncounter={gameState.activeWalkEvent ?? null}
          storyBeatTitle={currentBeat?.title}
          storyObjectiveLabel={currentBeat?.objectiveLabel}
          onStride={onSpiritWalkStride}
          onResolveEncounter={onResolveWalkEncounter}
        />
      )}

      {subView === "skills" && (
        <div className="space-y-4">
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3
                  className="text-base font-semibold text-[#a46a10]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Dao Insight &amp; Ascension Tree
                </h3>
                <p className="mt-0.5 text-xs text-[#5c5243]">
                  Available Insight:{" "}
                  <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
                    {insightPoints}
                  </span>{" "}
                  · Mastery:{" "}
                  <span className="font-mono font-semibold tabular-nums text-[#221d18]">
                    {totalSkillRanks} / {maxSkillRanks}
                  </span>{" "}
                  Ranks
                </p>
                <p className="mt-1 text-[11px] text-[#5c5243]">
                  <strong className="text-[#1b7a58]">Why upgrade:</strong> Each rank permanently boosts Qi speed, combat damage, pill potency, or crafting yields.
                </p>
              </div>

              <button
                type="button"
                disabled={stones < insightRefineCost}
                onClick={onRefineInsight}
                className="flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3.5 py-2 font-mono text-xs font-semibold tabular-nums text-[#fffaf0] transition-colors hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Refine +1 Insight ({insightRefineCost.toLocaleString()} Stones)</span>
              </button>
            </div>
          </section>

          {/* Keystone Unlocks */}
          <section className="rounded-xl border border-[#c9b99c] bg-[#f6efe0] p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#a46a10]" />
                <h4
                  className="text-sm font-semibold text-[#221d18]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Keystone Mastery Unlocks
                </h4>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#5c5243]">
                {totalSkillRanks} Ranks Invested
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {DAO_KEYSTONES.map((ks) => {
                const unlocked = totalSkillRanks >= ks.reqRanks;
                return (
                  <div
                    key={ks.id}
                    className={`rounded-lg border p-2.5 text-xs ${
                      unlocked
                        ? "border-[#9ecdb9] bg-[#e4f2eb]"
                        : "border-[#dcd0b6] bg-[#faf5ea] opacity-85"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-[#221d18]">
                        {ks.title}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          unlocked ? "text-[#145c42]" : "text-[#a46a10]"
                        }`}
                      >
                        {unlocked ? "Unlocked" : `${ks.reqRanks} Ranks`}
                      </span>
                    </div>
                    <p className="mt-0.5 font-medium text-[#1b7a58]">
                      {ks.effectSummary}
                    </p>
                    <p className="mt-1 text-[11px] text-[#5c5243]">{ks.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {(
            [
              {
                key: "qi",
                title: "Branch I · Primordial Qi & Meridian Arts",
                accent: "text-[#1b7a58]",
                barColor: "bg-[#1b7a58]",
              },
              {
                key: "guile",
                title: "Branch II · Fated Villain & Sovereign Guile",
                accent: "text-[#593b8b]",
                barColor: "bg-[#593b8b]",
              },
              {
                key: "martial",
                title: "Branch III · Martial Supremacy & Pill Mastery",
                accent: "text-[#a46a10]",
                barColor: "bg-[#a46a10]",
              },
              {
                key: "craft",
                title: "Branch IV · Sect Stewardship & Craftsmanship",
                accent: "text-[#851c29]",
                barColor: "bg-[#9e2433]",
              },
            ] as const
          ).map((branch) => {
            const branchSkills = DAO_SKILLS.filter((s) => s.branch === branch.key);
            return (
              <section
                key={branch.key}
                className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm"
              >
                <h4
                  className={`text-sm font-semibold ${branch.accent}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {branch.title}
                </h4>

                <div className="mt-3 space-y-2.5">
                  {branchSkills.map((sk) => {
                    const currentRank = skills[sk.id] ?? 0;
                    const maxed = currentRank >= sk.maxRank;
                    const reqDef = sk.requires
                      ? DAO_SKILLS.find((d) => d.id === sk.requires?.skillId)
                      : undefined;
                    const reqMet =
                      !sk.requires ||
                      (skills[sk.requires.skillId] ?? 0) >= sk.requires.rank;
                    const canUpgrade = !maxed && reqMet && insightPoints >= 1;
                    const pct = (currentRank / sk.maxRank) * 100;

                    return (
                      <div
                        key={sk.id}
                        className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center ${
                          currentRank > 0
                            ? "border-[#c9b99c] bg-[#f6efe0]"
                            : "border-[#dcd0b6] bg-[#f1e9d7]"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold text-[#221d18]">
                              {sk.name}
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#5c5243]">
                              Rank {currentRank} / {sk.maxRank}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#5c5243]">{sk.desc}</p>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dfd5be]">
                            <div
                              className={`h-full rounded-full transition-all duration-200 ${branch.barColor}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="font-mono font-medium text-[#1b7a58]">
                              {sk.effectPerRank}
                            </span>
                            {!reqMet && sk.requires && reqDef && (
                              <span className="font-medium text-[#9e2433]">
                                Requires {reqDef.name} Rank {sk.requires.rank}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!canUpgrade}
                          onClick={() => onUpgradeSkill(sk.id)}
                          className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                            maxed
                              ? "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
                              : canUpgrade
                              ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0] hover:bg-[#8a570b]"
                              : "border-[#d5c7ad] bg-[#ede4d1] text-[#736654] opacity-65"
                          }`}
                        >
                          {maxed
                            ? "Mastered"
                            : !reqMet
                            ? "Locked"
                            : "Upgrade (1 Insight)"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {subView === "techniques" && (
        <div className="space-y-4">
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3
                  className="text-base font-semibold text-[#a46a10]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Meridian Tempering
                </h3>
                <p className="mt-1 text-xs text-[#5c5243]">
                  Rank{" "}
                  <span className="font-mono font-semibold text-[#221d18]">
                    {meridianLevel}
                  </span>{" "}
                  · +{meridianLevel * 12}% Qi Rate · +{meridianLevel * 45} Combat Power
                </p>
                <p className="mt-0.5 text-[11px] text-[#5c5243]">
                  <strong className="text-[#1b7a58]">Why temper:</strong> Direct Spirit Stone investment for steady Qi &amp; Martial Power at any realm.
                </p>
              </div>

              <button
                type="button"
                disabled={stones < meridianCost}
                onClick={onTemperMeridian}
                className="flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 font-mono text-xs font-semibold tabular-nums text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                <span>Temper ({meridianCost} Stones)</span>
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <div className="flex items-baseline justify-between gap-2">
              <h3
                className="text-base font-semibold text-[#a46a10]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Cultivation Techniques
              </h3>
              <span className="text-xs text-[#5c5243]">
                Scripture Tower Lv.{scriptureTowerLevel}
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {TECHNIQUES.map((tech) => {
                const isActive = tech.id === activeTechniqueId;
                const unlocked =
                  realmIndex >= tech.unlockRealm &&
                  scriptureTowerLevel >= tech.unlockTowerLevel;
                const pathTone =
                  tech.path === "right"
                    ? "text-[#1b7a58]"
                    : tech.path === "demon"
                    ? "text-[#9e2433]"
                    : tech.path === "villain"
                    ? "text-[#593b8b]"
                    : "text-[#a46a10]";

                return (
                  <div
                    key={tech.id}
                    className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center ${
                      isActive
                        ? "border-[#a46a10] bg-[#f9efdc]"
                        : "border-[#dcd0b6] bg-[#f1e9d7]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-semibold text-[#221d18]">
                          {tech.name}
                        </span>
                        <span className={`text-xs font-semibold capitalize ${pathTone}`}>
                          ·{" "}
                          {tech.path === "right"
                            ? "Immortal"
                            : tech.path === "demon"
                            ? "Heavenly Demon"
                            : tech.path === "villain"
                            ? "Fated Villain"
                            : "Balanced"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5c5243]">{tech.desc}</p>
                      <p className="mt-1 font-mono text-[11px] tabular-nums text-[#4a4033]">
                        {tech.qiPerSecMult}x Idle Qi · {tech.tapMult}x Meditate · +
                        {tech.powerBonus} Power
                        {tech.breakBonus > 0 ? ` · +${tech.breakBonus}% Breakthrough` : ""}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={!unlocked || isActive}
                      onClick={() => onSelectTechnique(tech.id)}
                      className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                          : unlocked
                          ? "border-[#c9b99c] bg-[#faf5ea] text-[#221d18] hover:border-[#a46a10]"
                          : "border-[#d5c7ad] bg-[#ede4d1] text-[#736654] opacity-70"
                      }`}
                    >
                      {isActive
                        ? "Active"
                        : unlocked
                        ? "Cultivate"
                        : `Requires Tower Lv.${tech.unlockTowerLevel}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {subView === "quests" && (
        <div className="space-y-4">
          {/* 1. Main Story Saga */}
          <section className="rounded-xl border border-[#c9b99c] bg-[#faf5ea] p-4 shadow-sm">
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
              <div className="mt-3 space-y-3">
                <p className="text-[11px] font-medium text-[#593b8b]">
                  {currentChapter.realmTheme} · {currentChapter.unlockSummary}
                </p>

                <div className="rounded-xl border border-[#dcd0b6] bg-[#f4ede0] p-3.5">
                  <div className="text-sm font-semibold text-[#221d18]">
                    {currentBeat.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#383028]">
                    {currentBeat.narrator}
                  </p>

                  <div className="mt-3">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#221d18]">
                        Objective: {currentBeat.objectiveLabel}
                      </span>
                      <span className="font-mono tabular-nums text-[#1b7a58]">
                        {storyProgress.current} / {storyProgress.target}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#dfd5be]">
                      <div
                        className="h-full rounded-full bg-[#a46a10] transition-all duration-200"
                        style={{
                          width: `${Math.min(
                            100,
                            (storyProgress.current / Math.max(1, storyProgress.target)) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <p className="mt-2.5 font-mono text-[11px] font-medium text-[#1b7a58]">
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
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#593b8b]">
                        Chapter Climax — Choose Your Stance to Complete:
                      </p>
                      {currentBeat.choices.map((ch, idx) => {
                        const toneColor =
                          ch.type === "right"
                            ? "text-[#1b7a58]"
                            : ch.type === "demon"
                            ? "text-[#9e2433]"
                            : "text-[#a46a10]";
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => onClaimStoryBeat(idx)}
                            className="min-h-[44px] w-full rounded-xl border border-[#c9b99c] bg-[#f9efdc] px-3.5 py-2.5 text-left text-xs font-semibold transition-colors hover:border-[#a46a10] hover:bg-[#fffaf0]"
                          >
                            <span className={toneColor}>{ch.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onClaimStoryBeat()}
                      className="min-h-[44px] w-full rounded-xl border border-[#a46a10] bg-[#a46a10] px-4 py-2 text-xs font-semibold text-[#fffaf0] transition-colors hover:bg-[#8a570b]"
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
              <p className="mt-2 text-xs leading-relaxed text-[#5c5243]">
                You have forged an immortal legend across all ten chapters of the Nine Provinces! Continue deepening companion covenants, mastering every artifact tier, or enter Samsara Reincarnation.
              </p>
            )}
          </section>

          {/* 2. Sect Rumors & Optional Chronicles */}
          <section className="rounded-xl border border-[#c8b5e3] bg-[#efe9f7] p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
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
                  className="min-h-[34px] rounded-lg border border-[#593b8b] bg-[#593b8b] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#472e70]"
                >
                  Seek Mountain Rumor
                </button>
              </div>
            </div>

            {(gameState.pendingDispatches?.length ?? 0) === 0 ? (
              <p className="mt-2 text-xs text-[#492f75]/80">
                Optional side encounters wait peacefully here without interrupting your training—click Seek Mountain Rumor whenever you want a story scene.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {gameState.pendingDispatches.map((d) => (
                  <div
                    key={d.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#c8b5e3] bg-[#faf5ea] px-3 py-2"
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
                      className="min-h-[34px] shrink-0 rounded-lg border border-[#593b8b] bg-[#593b8b] px-3 py-1 text-xs font-semibold text-white hover:bg-[#472e70]"
                    >
                      Open Scene
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 3. Companion Bond Questlines */}
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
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
                Recruit companions from Gate Visitors in the Companions tab to unlock their personal 3-stage Bond Questlines here.
              </p>
            ) : (
              <div className="mt-3 space-y-2.5">
                {recruitedWithBondQuests.map(({ quest, comp, stage, step, canComplete }) => (
                  <div
                    key={comp.id}
                    className="rounded-xl border border-[#dcd0b6] bg-[#f4ede0] p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={comp.portraitUrl}
                          alt={comp.name}
                          referrerPolicy="no-referrer"
                          className="h-9 w-9 rounded-lg border border-[#c9b99c] object-cover object-top"
                        />
                        <div>
                          <div className="text-xs font-semibold text-[#221d18]">
                            {comp.name} · {quest.title}
                          </div>
                          <div className="text-[11px] text-[#5c5243]">
                            {step
                              ? `Stage ${stage + 1}/3: ${step.title}`
                              : "All 3 Stages Complete"}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenCompanionChat(comp.id)}
                        className="flex min-h-[32px] items-center gap-1 rounded-lg border border-[#c9b99c] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-semibold text-[#221d18] hover:border-[#a46a10]"
                      >
                        <MessageSquare className="h-3 w-3 text-[#a46a10]" />
                        <span>Talk</span>
                      </button>
                    </div>

                    {step && (
                      <div className="mt-2 space-y-1.5 border-t border-[#e4dac4] pt-2">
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
                            className="min-h-[34px] rounded-lg border border-[#9e2433] bg-[#9e2433] px-3 py-1 text-xs font-semibold text-white hover:bg-[#7d1b28] disabled:cursor-not-allowed disabled:opacity-45"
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
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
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
                  onClick={onRefreshQuests}
                  className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#156146]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Next Day Mandates</span>
                </button>
              )}
            </div>

            <div className="mt-3 divide-y divide-[#e4dac4]">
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
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dfd5be]">
                        <div
                          className="h-full rounded-full bg-[#1b7a58] transition-all duration-200"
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
                      className={`flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                        q.claimed
                          ? "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
                          : ready
                          ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0] hover:bg-[#8a570b]"
                          : "border-[#d5c7ad] bg-[#ede4d1] text-[#736654] opacity-70"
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

          {/* 5. Realm Unlock Roadmap */}
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <h3
              className="text-sm font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Realm Progression &amp; Feature Unlocks
            </h3>
            <div className="mt-2.5 space-y-1.5">
              {REALM_UNLOCK_ROADMAP.map((entry) => {
                const reached = realmIndex >= entry.realmIndex;
                return (
                  <div
                    key={entry.realmIndex}
                    className={`flex flex-wrap items-baseline justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                      reached
                        ? "border-[#9ecdb9] bg-[#e4f2eb]"
                        : "border-[#dcd0b6] bg-[#f4ede0]"
                    }`}
                  >
                    <span className="font-semibold text-[#221d18]">
                      {reached ? "✓ " : ""}
                      {entry.title}
                    </span>
                    <span className="text-[11px] text-[#4a4033]">{entry.unlocks}</span>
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
