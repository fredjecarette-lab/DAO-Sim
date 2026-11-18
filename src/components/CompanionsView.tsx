import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Gift,
  MessageSquare,
  Flame,
  Shield,
  Sparkles,
  Heart,
  Moon,
  ChevronLeft,
  ChevronRight,
  Check,
  Crown,
  UserPlus,
  Compass,
  Users,
  Activity,
  Lock,
  Bookmark,
  Clock,
} from "lucide-react";
import {
  COMPANION_GIFT_CATALOG,
  CROPS,
  REALM_TARGETS,
  STORY_FLAG_META,
  TailoredGiftKey,
  getCompanionArrivalInfo,
  getCompanionCourtingProfile,
  getCompanionLine,
  getCompanionMilestones,
  getCompanionRecruitSteps,
  getFlagDisplayName,
} from "../data/gameData";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { getCompanionBondQuest } from "../data/storyQuests";
import { DAILY_GIFT_LIMIT } from "../game/engine";
import {
  RESOURCES,
  SCROLL_RECIPES,
  computeCompanionGearStats,
  getEffectiveGearStats,
  isCompanionFavoredGear,
} from "../data/craftingData";
import {
  AlignmentInfo,
  Companion,
  CropKey,
  DialogueOption,
  EquipSlot,
  GameState,
  GatheringOccasion,
  GatheringSession,
  MilestoneSceneDef,
  ResourceKey,
  ScrollKey,
  SectPulseChoice,
  SectPulseEvent,
} from "../types/game";
import { PavilionGatheringPanel } from "./PavilionGatheringPanel";
import { getDynamicCompanionOverviewArt } from "../data/companionIllustrations";
import { getGiftIllustration } from "../data/itemIllustrations";
import { DaoImg } from "./DaoImg";

export type CompSubTab = "roster" | "pavilion" | "pulse";
export type RosterFilter = "visitors" | "active" | "upcoming" | "domains";

interface CompanionsViewProps {
  gameState: GameState;
  companions: Companion[];
  alignment: AlignmentInfo;
  realmIndex: number;
  stones: number;
  herbs: Record<CropKey, number>;
  playerPower: number;
  qiPillCount: number;
  incenseCount: number;
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">;
  domainBenefitCooldowns: Record<string, number>;
  maidenQuests: Record<string, number>;
  activeChatId: string | null;
  gathering: GatheringSession | null;
  isHostingGathering: boolean;
  gatheringError: string | null;
  subTab?: CompSubTab;
  onChangeSubTab?: (tab: CompSubTab) => void;
  rosterFilter?: RosterFilter;
  onChangeRosterFilter?: (filter: RosterFilter) => void;
  onGiftPill: (companionId: string) => void;
  onUseIncense: (companionId: string) => void;
  onMentorCompanion: (companionId: string, mode: "train" | "corrupt") => void;
  onKissCompanion: (companionId: string) => void;
  onFadeToBlackTryst: (companionId: string) => void;
  onAdvanceRecruitQuest: (companionId: string) => void;
  onReapDomainBenefit: (realmId: string) => void;
  onAdvanceMaidenQuest: (companionId: string) => void;
  onAdvanceCompanionBondQuest?: (companionId: string) => void;
  onOpenChat: (companionId: string) => void;
  onToggleAiFreshProse: () => void;
  onStartGathering: (invitedIds: string[], occasion: GatheringOccasion) => Promise<void>;
  onAdvanceGathering: (option: DialogueOption) => Promise<void>;
  onEndGathering: () => void;
  onGeneratePulse: () => void;
  onResolvePulse: (eventId: string, choice: SectPulseChoice) => void;
  onEquipCompanionGear?: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  /** Companion whose full page (tabs) is open; null shows the roster list. */
  openCompanionId?: string | null;
  onOpenCompanion?: (companionId: string | null) => void;
  onTriggerMilestone?: (companionId: string, milestone: MilestoneSceneDef) => void;
  onReplayMilestone?: (companionId: string, milestone: MilestoneSceneDef) => void;
  onToggleFavoriteCompanion?: (companionId: string) => void;
  onGiftItem?: (companionId: string, giftKey: TailoredGiftKey) => void;
}

export type CompanionPageTab = "stats" | "gifts" | "quests" | "history";

export const CompanionsView: React.FC<CompanionsViewProps> = ({
  gameState,
  companions,
  alignment,
  realmIndex,
  stones,
  herbs,
  playerPower,
  qiPillCount,
  incenseCount,
  realmStatus,
  domainBenefitCooldowns,
  maidenQuests,
  activeChatId,
  gathering,
  isHostingGathering,
  gatheringError,
  subTab: controlledSubTab,
  onChangeSubTab,
  rosterFilter: controlledFilter,
  onChangeRosterFilter,
  onGiftPill,
  onUseIncense,
  onMentorCompanion,
  onKissCompanion,
  onFadeToBlackTryst,
  onAdvanceRecruitQuest,
  onReapDomainBenefit,
  onAdvanceMaidenQuest,
  onAdvanceCompanionBondQuest,
  onOpenChat,
  onToggleAiFreshProse,
  onStartGathering,
  onAdvanceGathering,
  onEndGathering,
  onGeneratePulse,
  onResolvePulse,
  onEquipCompanionGear,
  openCompanionId: controlledOpenId,
  onOpenCompanion,
  onTriggerMilestone,
  onReplayMilestone,
  onToggleFavoriteCompanion,
  onGiftItem,
}) => {
  const [internalOpenId, setInternalOpenId] = useState<string | null>(null);
  const openId = controlledOpenId !== undefined ? controlledOpenId : internalOpenId;
  const setOpenId = onOpenCompanion ?? setInternalOpenId;
  const [pageTab, setPageTab] = useState<CompanionPageTab>("stats");
  const pageTopRef = useRef<HTMLButtonElement | null>(null);
  const [internalSubTab, setInternalSubTab] = useState<CompSubTab>("roster");
  const subTab = controlledSubTab ?? internalSubTab;
  const setSubTab = onChangeSubTab ?? setInternalSubTab;

  const arrivedInitial = companions.some(
    (c) =>
      getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus)
        .arrived
  );
  const [internalFilter, setInternalFilter] = useState<RosterFilter>(
    companions.some((c) => c.recruited && !c.staysInDomain)
      ? "active"
      : arrivedInitial
      ? "visitors"
      : "upcoming"
  );
  const filter = controlledFilter ?? internalFilter;
  const setFilter = onChangeRosterFilter ?? setInternalFilter;

  const [realmFilter, setRealmFilter] = useState<string>("all");
  const [genderFilter, setGenderFilter] = useState<"all" | "female" | "male">("all");
  const [showFilters, setShowFilters] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const livingEvents: SectPulseEvent[] = gameState.livingEvents;

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const compMap = new Map(companions.map((c) => [c.id, c]));
  const canMentor = realmIndex >= 2;

  const isRealmDomainOpen = (realmId: string) => {
    const st = realmStatus[realmId];
    return st === "allied" || st === "dominated";
  };

  const arrivedCompanions = companions.filter(
    (c) =>
      getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus)
        .arrived
  );
  const activeCompanions = companions.filter((c) => c.recruited && !c.staysInDomain);
  const upcomingCompanions = companions.filter(
    (c) =>
      !c.recruited &&
      !c.staysInDomain &&
      !getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus)
        .arrived
  );
  const domainCompanions = companions.filter((c) => Boolean(c.staysInDomain));

  const gatheringEligible = companions.filter(
    (c) => c.recruited || (c.staysInDomain && isRealmDomainOpen(c.homeRealmId))
  );

  const filteredCompanions = companions.filter((c) => {
    if (realmFilter !== "all" && c.homeRealmId !== realmFilter) return false;
    if (genderFilter !== "all" && c.gender !== genderFilter) return false;
    if (filter === "visitors") {
      return getCompanionArrivalInfo(
        c,
        gameState.buildings,
        realmIndex,
        realmStatus
      ).arrived;
    }
    if (filter === "active") return c.recruited && !c.staysInDomain;
    if (filter === "upcoming") {
      return (
        !c.recruited &&
        !c.staysInDomain &&
        !getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus)
          .arrived
      );
    }
    if (filter === "domains") return Boolean(c.staysInDomain);
    return true;
  });

  const unresolvedPulses = livingEvents.filter((e) => !e.resolved).length;

  const openCompanion = openId ? compMap.get(openId) ?? null : null;

  const prevOpenIdRef = useRef(openId);
  const prevSubTabRef = useRef(subTab);
  const prevPageTabRef = useRef(pageTab);

  // Each time a companion page opens, start on the most useful tab and reset scroll to page top.
  useEffect(() => {
    if (!openId) return;
    const c = compMap.get(openId);
    if (!c) return;
    const talkable = (c.recruited && !c.staysInDomain) || Boolean(c.staysInDomain && isRealmDomainOpen(c.homeRealmId));
    setPageTab(talkable ? "stats" : "quests");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openId]);

  useLayoutEffect(() => {
    const openChanged = prevOpenIdRef.current !== openId;
    const subChanged = prevSubTabRef.current !== subTab;
    prevOpenIdRef.current = openId;
    prevSubTabRef.current = subTab;
    if (!openChanged && !subChanged) return;
    if (gameState.tutorial?.status === "active") return;
    const resetTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    resetTop();
    const raf = window.requestAnimationFrame(resetTop);
    return () => window.cancelAnimationFrame(raf);
  }, [openId, subTab, gameState.tutorial?.status]);

  useEffect(() => {
    if (prevPageTabRef.current === pageTab) return;
    prevPageTabRef.current = pageTab;
    if (window.scrollY > 180) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pageTab]);

  const isMilestoneMet = (m: MilestoneSceneDef, c: Companion): boolean => {
    if (c.affection < m.reqAffection) return false;
    if (c.trust < m.reqTrust) return false;
    if (
      m.reqQuestStage !== undefined &&
      (gameState.companionQuests?.[c.id] ?? 0) < m.reqQuestStage
    ) {
      return false;
    }
    if (m.reqAwe !== undefined && c.awe < m.reqAwe) return false;
    if (m.reqRenown !== undefined && gameState.fame.renown < m.reqRenown)
      return false;
    if (m.reqDread !== undefined && gameState.fame.dread < m.reqDread)
      return false;
    if (m.reqAlignment && !m.reqAlignment.includes(alignment.type))
      return false;
    return true;
  };

  // Inner Court Sisterhoods, Rivalries & Pillow-Sisters (female-only romance web)
  const seenPairs = new Set<string>();
  const interRomancePairs: {
    a: Companion;
    b: Companion;
    note: string;
    status: string;
  }[] = [];
  for (const c of companions) {
    if (c.gender !== "female" || !c.interRomance) continue;
    const partner = compMap.get(c.interRomance.partnerId);
    if (!partner || partner.gender !== "female") continue;
    const key = [c.id, partner.id].sort().join("_");
    if (seenPairs.has(key)) continue;
    seenPairs.add(key);
    interRomancePairs.push({
      a: c,
      b: partner,
      note: c.interRomance.note,
      status: "Pillow-Sisters",
    });
  }
  const recruitedLadies = companions.filter(
    (c) => c.gender === "female" && (c.recruited || (c.staysInDomain && isRealmDomainOpen(c.homeRealmId)))
  );
  for (let i = 0; i < recruitedLadies.length; i++) {
    for (let j = i + 1; j < recruitedLadies.length; j++) {
      const a = recruitedLadies[i];
      const b = recruitedLadies[j];
      const key = [a.id, b.id].sort().join("_");
      if (seenPairs.has(key)) continue;
      if (a.dislikes.includes(b.id) || b.dislikes.includes(a.id)) {
        seenPairs.add(key);
        interRomancePairs.push({
          a,
          b,
          note: `Sharp harem rivalry over your evening favor in the Crimson-Jade Inner Pavilion.`,
          status: "Harem Rivals",
        });
      } else if (a.likes.includes(b.id) || b.likes.includes(a.id)) {
        seenPairs.add(key);
        interRomancePairs.push({
          a,
          b,
          note: `Close Inner-Court sisters who share tea and scheme together for Cloudpeak's glory.`,
          status: "Court Sisters",
        });
      }
    }
  }

  const favoriteComp = gameState.favoriteCompanionId
    ? compMap.get(gameState.favoriteCompanionId) ?? null
    : null;
  const unreadIds = gameState.unreadCompanionIds ?? [];

  const renderStatRow = (label: string, value: number, accentClass: string) => (
    <div>
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="text-[#5c5243]">{label}</span>
        <span className="font-mono font-medium tabular-nums text-[#221d18]">
          {value}/100
        </span>
      </div>
      <div className="dao-progress-track h-1.5 w-full overflow-hidden rounded-full">
        <div
          className={`h-full rounded-full transition-[width] duration-150 ease-out ${accentClass}`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );

  const getMilestoneGaps = (m: MilestoneSceneDef, c: Companion): string[] => {
    const gaps: string[] = [];
    const affLabel = c.gender === "male" ? "Brotherhood" : "Affection";
    if (c.affection < m.reqAffection) gaps.push(`${affLabel} ${c.affection}/${m.reqAffection}`);
    if (c.trust < m.reqTrust) gaps.push(`Trust ${c.trust}/${m.reqTrust}`);
    if (
      m.reqQuestStage !== undefined &&
      (gameState.companionQuests?.[c.id] ?? 0) < m.reqQuestStage
    ) {
      gaps.push(`Quest Ch. ${m.reqQuestStage}`);
    }
    if (m.reqAwe !== undefined && c.awe < m.reqAwe) gaps.push(`Awe ${c.awe}/${m.reqAwe}`);
    if (m.reqRenown !== undefined && gameState.fame.renown < m.reqRenown)
      gaps.push(`Renown ${gameState.fame.renown}/${m.reqRenown}`);
    if (m.reqDread !== undefined && gameState.fame.dread < m.reqDread)
      gaps.push(`Dread ${gameState.fame.dread}/${m.reqDread}`);
    if (m.reqAlignment && !m.reqAlignment.includes(alignment.type))
      gaps.push(`Path: ${m.reqAlignment.join(" or ")}`);
    return gaps;
  };

  /** Bond scenes for the History tab: next scene (with unlock needs) + replayable memories. */
  const renderMilestoneHistory = (c: Companion) => {
    const all = getCompanionMilestones(c);
    const done = all.filter((m) => (c.completedMilestones ?? []).includes(m.id));
    const pending = all.filter(
      (m) => !(c.completedMilestones ?? []).includes(m.id) && !(m.elevationRank && c.formalRank)
    );
    const next = pending.find((m) => isMilestoneMet(m, c)) ?? pending[0] ?? null;
    const talkable = (c.recruited && !c.staysInDomain) || Boolean(c.staysInDomain && isRealmDomainOpen(c.homeRealmId));
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#221d18]">Bond Scenes</span>
          <span className="font-mono font-semibold text-[#593b8b]">
            {done.length} / {all.length}
          </span>
        </div>
        {next && talkable && (
          <div className="rounded-lg border border-[#d9b97e] bg-[#f9efdc] p-3">
            <div className="text-[10.5px] font-semibold text-[#a46a10]">
              Next scene · Stage {next.stageNum}/{all.length}
            </div>
            <div className="text-sm font-semibold text-[#221d18]" style={{ fontFamily: "var(--font-display)" }}>
              {next.title}
            </div>
            {isMilestoneMet(next, c) ? (
              onTriggerMilestone && (
                <button
                  type="button"
                  onClick={() => onTriggerMilestone(c.id, next)}
                  className="mt-2 min-h-[40px] w-full rounded-lg bg-[#9e2433] px-3 text-xs font-semibold text-white hover:bg-[#7d1b28]"
                >
                  {next.elevationRank ? `View Scene & Crown ${next.elevationRank}` : "View Scene"}
                </button>
              )
            ) : (
              <p className="mt-1 font-mono text-[10.5px] font-medium text-[#851c29]">
                Needs: {getMilestoneGaps(next, c).join(" · ")}
              </p>
            )}
          </div>
        )}
        {done.length > 0 && (
          <div className="space-y-1.5">
            {done.map((ms) => (
              <div
                key={ms.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] px-3 py-2"
              >
                <span className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-[#221d18]">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#1b7a58]" />
                  <span className="truncate">{ms.title}</span>
                </span>
                {onReplayMilestone && (
                  <button
                    type="button"
                    onClick={() => onReplayMilestone(c.id, ms)}
                    className="shrink-0 rounded border border-[#9ecdb9] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-semibold text-[#145c42]"
                  >
                    Replay
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        {!next && done.length === all.length && all.length > 0 && (
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#1b7a58]">
            <Crown className="h-3.5 w-3.5" /> Every bond scene unlocked.
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Top Sub-Navigation */}
      <div className="dao-tablist grid grid-cols-3 gap-1.5 rounded-xl p-1.5">
        <button
          type="button"
          onClick={() => setSubTab("roster")}
          className={`flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
            subTab === "roster"
              ? "dao-tab-active text-[#a46a10]"
              : "text-[#3d3326] hover:text-[#1c1610]"
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5 shrink-0" />
          <span>Sect &amp; Gate ({activeCompanions.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab("pavilion")}
          className={`flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
            subTab === "pavilion"
              ? "dao-tab-active text-[#9e2433]"
              : "text-[#3d3326] hover:text-[#1c1610]"
          }`}
        >
          <Users className="h-3.5 w-3.5 shrink-0" />
          <span>Pavilion Gatherings</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab("pulse")}
          className={`flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
            subTab === "pulse"
              ? "dao-tab-active text-[#593b8b]"
              : "text-[#3d3326] hover:text-[#1c1610]"
          }`}
        >
          <Activity className="h-3.5 w-3.5 shrink-0" />
          <span>
            Living Pulse{unresolvedPulses > 0 ? ` (${unresolvedPulses})` : ""}
          </span>
        </button>
      </div>

      {subTab === "roster" && (
        <>
          {openCompanion && (
            <button
              ref={pageTopRef}
              type="button"
              onClick={() => setOpenId(null)}
              className="dao-paper-btn flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold text-[#4a4033] hover:text-[#221d18]"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>All companions</span>
            </button>
          )}

          {!openCompanion && (recruitedLadies.length > 0 || unreadIds.length > 0) && (
            <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  {favoriteComp ? (
                    <DaoImg
                      src={favoriteComp.portraitUrl}
                      alt={favoriteComp.name}
                      className="h-12 w-12 shrink-0 rounded-xl border-2 border-[#a46a10] object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d9b97e] bg-[#f9efdc] text-[#a46a10]">
                      <Crown className="h-5 w-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#a46a10]">
                      <span>Crimson-Jade Inner Court</span>
                      <span>·</span>
                      <span className="font-mono text-[#221d18]">
                        {recruitedLadies.length} Consorts &amp; Ladies
                      </span>
                    </div>
                    {favoriteComp ? (
                      <p className="mt-0.5 text-xs text-[#221d18]">
                        Crowned Favorite:{" "}
                        <strong className="text-[#9e2433]">{favoriteComp.name}</strong>{" "}
                        <span className="font-mono text-[11px] font-semibold text-[#1b7a58]">
                          (+16% Passive Qi · +85 Power · +0.8 Stones/s)
                        </span>
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#5c5243]">
                        No Crowned Favorite set yet — open any recruited lady&apos;s page or dialogue to bestow the Phoenix Hairpin (+16% Qi &amp; +85 Power).
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onGeneratePulse}
                    className="flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#593b8b] bg-[#593b8b] px-3 py-1.5 text-xs font-semibold text-[#faf7ff] shadow-sm hover:bg-[#472e70]"
                  >
                    <Activity className="h-3.5 w-3.5" />
                    <span>Listen In on Inner Court</span>
                  </button>
                  {favoriteComp && (
                    <button
                      type="button"
                      onClick={() => onOpenChat(favoriteComp.id)}
                      className="btn-amber-sheen flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1.5 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b]"
                    >
                      <Heart className="h-3.5 w-3.5" />
                      <span>Visit {favoriteComp.name}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Active Overheard Concubine Mini-Event & Conversation right in the Inner Court Card */}
              {(() => {
                const activeConcubineEvent = livingEvents[0] ?? null;
                if (!activeConcubineEvent) return null;
                const actorComp = compMap.get(activeConcubineEvent.actorId);
                const targetComp = compMap.get(activeConcubineEvent.targetId);
                return (
                  <div className="mt-3 rounded-xl border border-[#c8b5e3] bg-[#efe9f7]/90 p-3.5 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {actorComp && targetComp && (
                          <div className="flex shrink-0 -space-x-2">
                            <DaoImg
                              src={actorComp.portraitUrl}
                              alt={actorComp.name}
                              className="h-8 w-8 rounded-full border-2 border-[#faf5ea] object-cover object-top"
                            />
                            <DaoImg
                              src={targetComp.portraitUrl}
                              alt={targetComp.name}
                              className="h-8 w-8 rounded-full border-2 border-[#faf5ea] object-cover object-top"
                            />
                          </div>
                        )}
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-[#593b8b]">
                            Overheard Inner-Court Mini-Event · Day {activeConcubineEvent.day}
                          </div>
                          <h4 className="text-xs font-semibold text-[#221d18]">
                            {activeConcubineEvent.title}
                          </h4>
                        </div>
                      </div>
                      {activeConcubineEvent.bondContextTag && (
                        <span className="rounded-full border border-[#b69cd9] bg-[#faf5ea] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#492f75]">
                          {activeConcubineEvent.bondContextTag}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#383028]">
                      {activeConcubineEvent.summary}
                    </p>

                    {/* Back-and-Forth Overheard Dialogue Lines Between the Concubines */}
                    {activeConcubineEvent.dialogueLines &&
                      activeConcubineEvent.dialogueLines.length > 0 && (
                        <div className="mt-2.5 space-y-2 rounded-xl border border-[#d6c5eb] bg-[#faf5ea]/90 p-2.5">
                          {activeConcubineEvent.dialogueLines.map((line, idx) => {
                            const spk = compMap.get(line.speakerId);
                            const isSecond = line.speakerId === activeConcubineEvent.targetId;
                            return (
                              <div
                                key={idx}
                                className={`flex items-start gap-2 ${
                                  isSecond ? "flex-row-reverse" : ""
                                }`}
                              >
                                {spk && (
                                  <DaoImg
                                    src={spk.portraitUrl}
                                    alt={spk.name}
                                    className="mt-0.5 h-7 w-7 shrink-0 rounded-full border border-[#a46a10] object-cover object-top"
                                  />
                                )}
                                <div
                                  className={`max-w-[86%] rounded-xl border px-3 py-1.5 text-xs leading-relaxed ${
                                    isSecond
                                      ? "border-[#d8c08a] bg-[#f9efdc] text-[#221d18]"
                                      : "border-[#dcd0b6] bg-[#f1e9d7] text-[#221d18]"
                                  }`}
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold text-[#7c4d08]">
                                    <span>{line.speakerName}</span>
                                    {line.emotion && (
                                      <span className="font-mono text-[9.5px] text-[#593b8b]">
                                        {line.emotion}
                                      </span>
                                    )}
                                  </div>
                                  <p className="mt-0.5 italic text-[#2d251c]">{line.text}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                    {activeConcubineEvent.resolved ? (
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#d6c5eb] pt-2">
                        <p className="text-xs font-medium italic text-[#1b7a58]">
                          {activeConcubineEvent.resolutionText}
                        </p>
                        <button
                          type="button"
                          onClick={onGeneratePulse}
                          className="rounded-lg border border-[#593b8b] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-semibold text-[#593b8b] hover:bg-[#e6dcf5]"
                        >
                          Listen In Again ▸
                        </button>
                      </div>
                    ) : (
                      <div className="mt-2.5 space-y-1.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#593b8b]">
                          Step In &amp; Respond:
                        </div>
                        {activeConcubineEvent.choices.map((ch, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => onResolvePulse(activeConcubineEvent.id, ch)}
                            className="dao-dialogue-choice group flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-semibold text-[#221d18]"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#a46a10]/50 bg-[#f9efdc] font-mono text-[10px] font-bold text-[#7c4d08] group-hover:bg-[#a46a10] group-hover:text-[#faf5ea]">
                                {i + 1}
                              </span>
                              <span className="leading-snug">{ch.label}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[10.5px] font-semibold text-[#145c42]">
                              {ch.actorAff || ch.targetAff
                                ? `+${Math.max(ch.actorAff ?? 0, ch.targetAff ?? 0)} ♥`
                                : ""}{" "}
                              {ch.actorTrust || ch.targetTrust
                                ? `+${Math.max(ch.actorTrust ?? 0, ch.targetTrust ?? 0)} Trust`
                                : ""}{" "}
                              ▸
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              {unreadIds.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3 py-2">
                  <span className="text-xs font-semibold text-[#851c29]">
                    Companions Seeking Your Attention ({unreadIds.length}):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {unreadIds.map((uid) => {
                      const c = compMap.get(uid);
                      if (!c) return null;
                      return (
                        <button
                          key={uid}
                          type="button"
                          onClick={() => onOpenChat(uid)}
                          className="flex min-h-[32px] items-center gap-1.5 rounded-lg border border-[#9e2433] bg-[#9e2433] px-2.5 py-1 text-xs font-semibold text-[#fff5f7] hover:bg-[#7d1b28]"
                        >
                          <MessageSquare className="h-3 w-3" />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Roster Filters */}
          {!openCompanion && (
          <section className="dao-scroll-panel rounded-xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    {
                      id: "visitors",
                      label: `Gate Visitors (${arrivedCompanions.length})`,
                    },
                    {
                      id: "active",
                      label: `My Sect (${activeCompanions.length})`,
                    },
                    {
                      id: "upcoming",
                      label: `Coming Soon (${upcomingCompanions.length})`,
                    },
                    {
                      id: "domains",
                      label: `Realm Sovereigns (${domainCompanions.length})`,
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`min-h-[36px] whitespace-nowrap rounded-xl px-3 py-1 text-xs font-semibold transition-colors ${
                      filter === item.id
                        ? item.id === "visitors" && arrivedCompanions.length > 0
                          ? "btn-cinnabar-sheen border border-[#9e2433] bg-[#9e2433] text-[#fff5f7]"
                          : "btn-amber-sheen border border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                        : "dao-paper-btn text-[#4a4033]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowFilters((prev) => !prev)}
                  className="dao-paper-btn min-h-[36px] rounded-xl px-2.5 text-xs font-semibold text-[#5c5243] hover:text-[#221d18]"
                >
                  {showFilters ? "Hide Filters" : "Filter"}
                </button>
              </div>
            </div>

            {showFilters && (
              <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-[#9b8056]/25 pt-2.5">
                <select
                  value={genderFilter}
                  onChange={(e) =>
                    setGenderFilter(e.target.value as "all" | "female" | "male")
                  }
                  aria-label="Filter by gender"
                  className="dao-input min-h-[36px] rounded-xl px-2.5 text-xs text-[#221d18]"
                >
                  <option value="all">All Companions</option>
                  <option value="female">Ladies Only</option>
                  <option value="male">Sworn Brothers</option>
                </select>

                <select
                  value={realmFilter}
                  onChange={(e) => setRealmFilter(e.target.value)}
                  aria-label="Filter by Home Realm"
                  className="dao-input min-h-[36px] rounded-xl px-2.5 text-xs text-[#221d18]"
                >
                  <option value="all">All 10 Realms</option>
                  {REALM_TARGETS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </section>
          )}

          {!openCompanion && filteredCompanions.length === 0 ? (
            <section className="dao-scroll-panel rounded-xl p-6 sm:p-8 text-center text-xs text-[#5c5243]">
              {filter === "active" && activeCompanions.length === 0 ? (
                <>
                  Your sect begins with zero recruited companions. Build halls on the Sect Map or ascend Realms to draw travelers to your{" "}
                  <button
                    type="button"
                    onClick={() => setFilter("visitors")}
                    className="font-semibold text-[#9e2433] underline"
                  >
                    Gate Visitors ({arrivedCompanions.length})
                  </button>{" "}
                  or preview unlock triggers in{" "}
                  <button
                    type="button"
                    onClick={() => setFilter("upcoming")}
                    className="font-semibold text-[#a46a10] underline"
                  >
                    Coming Soon ({upcomingCompanions.length})
                  </button>
                  .
                </>
              ) : (
                <>
                  No companions match this filter right now. Check{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setFilter("visitors");
                      setRealmFilter("all");
                      setGenderFilter("all");
                    }}
                    className="font-semibold text-[#9e2433] underline"
                  >
                    Gate Visitors
                  </button>{" "}
                  or{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setFilter("upcoming");
                      setRealmFilter("all");
                      setGenderFilter("all");
                    }}
                    className="font-semibold text-[#a46a10] underline"
                  >
                    Coming Soon
                  </button>
                  .
                </>
              )}
            </section>
          ) : (
            <div
              className={`grid grid-cols-1 gap-4 ${
                openCompanion ? "" : "md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
              }`}
            >
              {(openCompanion ? [openCompanion] : filteredCompanions).map((c) => {
                const isActiveChat = activeChatId === c.id;
                const isOpen = openCompanion?.id === c.id;
                const corruptionPct = ((c.corruption + 100) / 200) * 100;
                const mentorReady = canMentor || c.awe >= 40;
                const homeRealm = REALM_TARGETS.find((r) => r.id === c.homeRealmId);
                const rStatus = realmStatus[c.homeRealmId];
                const domainOpen = rStatus === "allied" || rStatus === "dominated";

                const arrivalInfo = getCompanionArrivalInfo(
                  c,
                  gameState.buildings,
                  realmIndex,
                  realmStatus
                );
                const recruitSteps = getCompanionRecruitSteps(c, realmStatus);
                const recruitStepIdx = gameState.recruitProgress[c.id] ?? 0;
                const currentRecruitStep = recruitSteps[recruitStepIdx];
                const canAdvanceRecruit = currentRecruitStep
                  ? (currentRecruitStep.reqStones === undefined ||
                      stones >= currentRecruitStep.reqStones) &&
                    (currentRecruitStep.reqPower === undefined ||
                      playerPower >= currentRecruitStep.reqPower) &&
                    (currentRecruitStep.reqPills === undefined ||
                      qiPillCount >= currentRecruitStep.reqPills) &&
                    (!currentRecruitStep.reqHerbs ||
                      (
                        Object.entries(currentRecruitStep.reqHerbs) as [
                          CropKey,
                          number
                        ][]
                      ).every(([k, req]) => (herbs[k] ?? 0) >= req))
                  : false;

                const questDef = MAIDEN_QUESTLINES.find(
                  (q) => q.companionId === c.id
                );
                const questStage = maidenQuests[c.id] ?? 0;
                const activeQuestStep =
                  questDef && questStage < 3 ? questDef.steps[questStage] : null;

                const canAffordQuest = activeQuestStep
                  ? c.affection >= activeQuestStep.reqAffection &&
                    (activeQuestStep.reqStones === undefined ||
                      stones >= activeQuestStep.reqStones) &&
                    (activeQuestStep.reqIncense === undefined ||
                      incenseCount >= activeQuestStep.reqIncense) &&
                    (activeQuestStep.reqPower === undefined ||
                      playerPower >= activeQuestStep.reqPower) &&
                    (!activeQuestStep.reqHerbs ||
                      (
                        Object.entries(activeQuestStep.reqHerbs) as [
                          CropKey,
                          number
                        ][]
                      ).every(([k, req]) => (herbs[k] ?? 0) >= req))
                  : false;

                const cooldownSec = Math.max(
                  0,
                  Math.ceil(
                    ((domainBenefitCooldowns[c.homeRealmId] ?? 0) - now) / 1000
                  )
                );

                const likeNames = c.likes
                  .map((id) => compMap.get(id)?.name)
                  .filter(Boolean)
                  .join(", ");
                const dislikeNames = c.dislikes
                  .map((id) => compMap.get(id)?.name)
                  .filter(Boolean)
                  .join(", ");
                const sparkPartner = c.interRomance
                  ? compMap.get(c.interRomance.partnerId)?.name
                  : null;

                const milestoneReady = getCompanionMilestones(c).some(
                  (m) =>
                    !(c.completedMilestones ?? []).includes(m.id) &&
                    !(m.elevationRank && c.formalRank) &&
                    isMilestoneMet(m, c)
                );

                const canTalk =
                  (c.recruited && !c.staysInDomain) || Boolean(c.staysInDomain && domainOpen);
                const bondStageForCard = gameState.companionQuests?.[c.id] ?? 0;
                const personalBondQuest =
                  c.recruited && !c.staysInDomain
                    ? getCompanionBondQuest(c, gameState)
                    : null;
                const hasAnyQuest =
                  (!c.recruited && !c.staysInDomain && arrivalInfo.arrived && Boolean(currentRecruitStep)) ||
                  Boolean(c.staysInDomain && questDef) ||
                  Boolean(
                    personalBondQuest &&
                      onAdvanceCompanionBondQuest &&
                      bondStageForCard < personalBondQuest.steps.length
                  );

                return (
                  <article
                    key={c.id}
                    className={`dao-scroll-panel flex flex-col justify-between overflow-hidden rounded-xl transition-colors ${
                      isActiveChat ? "ring-2 ring-[#9e2433]/65" : ""
                    }`}
                  >
                    <div>
                      <div
                        className={`flex gap-4 p-5 pb-4 ${isOpen ? "" : "cursor-pointer"}`}
                        onClick={isOpen ? undefined : () => setOpenId(c.id)}
                      >
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#c9b99c] bg-[#f1e9d7]">
                          {(() => {
                            const dynamicArt = getDynamicCompanionOverviewArt(
                              c,
                              gameState.chatHistory?.[c.id] ?? []
                            );
                            return (
                              <DaoImg
                                src={dynamicArt.portraitUrl}
                                alt={`${c.name} (${dynamicArt.moodLabel})`}
                                className="h-full w-full object-cover object-top"
                                fallback={
                                  <div
                                    className="flex h-full w-full items-center justify-center text-lg font-semibold text-[#faf5ea]"
                                    style={{
                                      backgroundColor: c.bg,
                                      fontFamily: "var(--font-display)",
                                    }}
                                  >
                                    {c.name.slice(0, 2)}
                                  </div>
                                }
                              />
                            );
                          })()}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-1">
                            <h3
                              className="text-base font-semibold text-[#221d18]"
                              style={{ fontFamily: "var(--font-display)" }}
                            >
                              {c.name}
                              {gameState.favoriteCompanionId === c.id && (
                                <span className="ml-1.5 text-xs font-semibold text-[#9e2433]">
                                  ★ Favorite
                                </span>
                              )}
                              {unreadIds.includes(c.id) && (
                                <span className="ml-1.5 text-xs font-semibold text-[#a46a10]">
                                  · Whisper Waiting
                                </span>
                              )}
                            </h3>
                            <span className="font-mono text-[11px] tabular-nums text-[#5c5243]">
                              Lv.{c.level} · {c.combatRole}
                            </span>
                          </div>
                          {(() => {
                            const court = getCompanionCourtingProfile(c, gameState);
                            return (
                              <>
                                <p className="text-xs font-semibold text-[#a46a10]">
                                  {c.title} · Karma Tier {court.confidantRoman} ({court.arcanaTitle})
                                  {c.formalRank ? (
                                    <span className="text-[#1b7a58]">
                                      {" "}
                                      · {c.formalRank}
                                    </span>
                                  ) : null}
                                </p>
                                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
                                  <span className="font-mono tracking-tight text-[#d9385a]">
                                    {"♥".repeat(court.hearts)}
                                    <span className="text-[#c5b69b]">
                                      {"♡".repeat(Math.max(0, 10 - court.hearts))}
                                    </span>{" "}
                                    <span className="text-[10.5px] font-bold text-[#7c4d08]">
                                      {court.hearts}/10
                                    </span>
                                  </span>
                                  <span className="rounded border border-[#d8c08a] bg-[#f9efdc] px-1.5 py-0.2 text-[10px] font-semibold text-[#7c4d08]">
                                    {court.archetypeLabel}: {court.dispositionStage}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-[11px] text-[#5c5243]">
                                  {unreadIds.includes(c.id) ? (
                                    <span className="font-semibold text-[#9e2433]">
                                      Reached out to you — open Talk to reply
                                    </span>
                                  ) : milestoneReady ? (
                                    <span className="font-semibold text-[#9e2433]">
                                      New Heart Event ready — open Talk or History
                                    </span>
                                  ) : (c.completedMilestones ?? []).length >= 5 ? (
                                    <span className="font-medium text-[#1b7a58]">
                                      All 5 Bond Milestones Awakened
                                    </span>
                                  ) : (
                                    <span>
                                      Loved Gifts:{" "}
                                      <strong className="text-[#8a570b]">
                                        {court.lovedGiftNames.join(", ")}
                                      </strong>
                                    </span>
                                  )}
                                </p>
                              </>
                            );
                          })()}
                          {c.personalityTags && c.personalityTags.length > 0 && (
                            <p className="mt-0.5 text-[11px] font-medium text-[#593b8b]">
                              {c.personalityTags.join(" · ")}
                            </p>
                          )}
                          {(c.recruited || (c.staysInDomain && domainOpen)) && (
                            <div className="mt-1.5 flex flex-wrap gap-1 font-mono text-[10.5px] tabular-nums">
                              <span className="rounded bg-[#fae9ec] px-1.5 py-0.5 text-[#851c29]">
                                <Heart className="mr-0.5 inline h-3 w-3" />
                                {c.affection}
                              </span>
                              <span className="rounded bg-[#e4f2eb] px-1.5 py-0.5 text-[#145c42]">
                                Trust {c.trust}
                              </span>
                              <span className="rounded bg-[#f9efdc] px-1.5 py-0.5 text-[#7c4d08]">
                                Awe {c.awe}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Companion page: Talk + Crowned Favorite + info tabs */}
                      {isOpen && (
                        <div className="space-y-3.5 px-5 pb-4">
                          {canTalk && (
                            <div className="flex flex-wrap gap-2.5">
                              <button
                                type="button"
                                data-tutorial={`companion-talk-${c.id}`}
                                onClick={() => onOpenChat(c.id)}
                                className="btn-amber-sheen flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#a46a10] bg-[#a46a10] px-4 text-sm font-semibold text-[#fffaf0] shadow-sm transition-colors hover:bg-[#8a570b]"
                              >
                                <MessageSquare className="h-4 w-4" />
                                <span>{c.staysInDomain ? "Visit & Talk" : "Talk"}</span>
                                {milestoneReady && (
                                  <span className="rounded-full bg-[#fffaf0] px-2 py-0.5 text-[10px] font-bold text-[#9e2433]">
                                    Scene ready
                                  </span>
                                )}
                              </button>

                              {c.gender === "female" && onToggleFavoriteCompanion && (
                                <button
                                  type="button"
                                  onClick={() => onToggleFavoriteCompanion(c.id)}
                                  title="Crown as your First Favorite Consort (+16% Passive Qi, +85 Power, +0.8 Stones/s)"
                                  className={`flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                                    gameState.favoriteCompanionId === c.id
                                      ? "btn-cinnabar-sheen border border-[#9e2433] bg-[#9e2433] text-[#fff5f7]"
                                      : "dao-paper-btn text-[#4a4033]"
                                  }`}
                                >
                                  <Crown className="h-4 w-4" />
                                  <span>
                                    {gameState.favoriteCompanionId === c.id
                                      ? "Crowned Favorite ★"
                                      : "Crown as Favorite"}
                                  </span>
                                </button>
                              )}
                            </div>
                          )}
                          <div className="dao-tablist grid grid-cols-4 gap-1.5 rounded-xl p-1.5">
                            {(
                              [
                                { id: "stats", label: "Stats" },
                                { id: "gifts", label: "Gifts" },
                                { id: "quests", label: "Quests" },
                                { id: "history", label: "History" },
                              ] as const
                            ).map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setPageTab(t.id)}
                                className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors ${
                                  pageTab === t.id
                                    ? "dao-tab-active text-[#a46a10]"
                                    : "text-[#3d3326] hover:text-[#1c1610]"
                                }`}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* HISTORY TAB: bio, background & bond scenes */}
                      {isOpen && pageTab === "history" && (
                        <div className="space-y-3 px-4 pb-3">
                          <p className="text-xs leading-relaxed text-[#4b4135]">{c.bio}</p>
                          {renderMilestoneHistory(c)}
                          <p className="text-[11px] text-[#5c5243]">
                            Conversation log: {(gameState.chatHistory[c.id] ?? []).length} messages exchanged.
                          </p>
                        </div>
                      )}

                      {/* Background, Likes & Secrets (History tab) */}
                      {isOpen && pageTab === "history" && (
                        <div className="px-4 pb-3">
                          <h4 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#5c5243]">
                            Background, Likes &amp; Secrets
                          </h4>
                          <div className="dao-scroll-inset space-y-1.5 rounded-xl p-3 text-[11px] leading-relaxed text-[#383028]">
                            {c.backstory && (
                              <p>
                                <span className="font-semibold text-[#a46a10]">
                                  Origin:
                                </span>{" "}
                                {c.backstory}
                              </p>
                            )}
                            {c.favoriteThings && c.favoriteThings.length > 0 && (
                              <p>
                                <span className="font-semibold text-[#1b7a58]">
                                  Favorites:
                                </span>{" "}
                                {c.favoriteThings.join(" · ")}
                              </p>
                            )}
                            {c.petPeeves && c.petPeeves.length > 0 && (
                              <p>
                                <span className="font-semibold text-[#9e2433]">
                                  Pet Peeves:
                                </span>{" "}
                                {c.petPeeves.join(" · ")}
                              </p>
                            )}
                            {c.spicyQuirk && (
                              <p className="italic text-[#593b8b]">
                                <span className="font-semibold not-italic text-[#593b8b]">
                                  Intimate Quirk:
                                </span>{" "}
                                {c.spicyQuirk}
                              </p>
                            )}
                            {likeNames && (
                              <p>
                                <span className="font-semibold text-[#1b7a58]">
                                  Allies:
                                </span>{" "}
                                {likeNames}
                              </p>
                            )}
                            {dislikeNames && (
                              <p>
                                <span className="font-semibold text-[#9e2433]">
                                  Rivals:
                                </span>{" "}
                                {dislikeNames}
                              </p>
                            )}
                            {sparkPartner && c.interRomance && c.gender === "female" && (
                              <p className="text-[#593b8b]">
                                <span className="font-semibold">
                                  Pillow-Sister Bond ({sparkPartner}):
                                </span>{" "}
                                {c.interRomance.note}
                              </p>
                            )}
                          </div>
                        </div>
                      )}

                      {/* QUESTS TAB */}
                      {isOpen && pageTab === "quests" && !c.recruited && !c.staysInDomain && !arrivalInfo.arrived && (
                        <div className="mx-4 mb-3 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2.5 text-xs text-[#4a4033]">
                          <Clock className="mr-1.5 inline h-3.5 w-3.5 text-[#a46a10]" />
                          <span className="font-semibold text-[#221d18]">Arrival Trigger:</span>{" "}
                          {arrivalInfo.requirementHint}
                        </div>
                      )}
                      {isOpen && pageTab === "quests" && !hasAnyQuest && (arrivalInfo.arrived || c.recruited || c.staysInDomain) && (
                        <p className="mx-4 mb-3 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2.5 text-xs text-[#5c5243]">
                          No open quests with {c.name} right now.
                        </p>
                      )}

                      {/* Gate Visitor 2-Step Recruitment Questline */}
                      {isOpen && pageTab === "quests" && !c.recruited && !c.staysInDomain && arrivalInfo.arrived && currentRecruitStep && (
                        <div className="mx-4 mb-3 rounded-lg border border-[#d9b97e] bg-[#f9efdc] p-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#7c4d08]">
                              Gate Questline: {currentRecruitStep.title}
                            </span>
                            <span className="font-mono text-[11px] font-semibold tabular-nums text-[#9e2433]">
                              Step {recruitStepIdx + 1}/{recruitSteps.length}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#4a4033]">
                            {currentRecruitStep.desc}
                          </p>
                          <p className="mt-1 rounded bg-[#faf5ea] px-2.5 py-1.5 text-[11px] italic text-[#593b8b]">
                            {currentRecruitStep.dialogueLine}
                          </p>
                          {(currentRecruitStep.reqStones ||
                            currentRecruitStep.reqPower ||
                            currentRecruitStep.reqPills ||
                            currentRecruitStep.reqHerbs) && (
                            <p className="mt-1.5 font-mono text-[10px] font-medium tabular-nums text-[#5c5243]">
                              Needs:
                              {currentRecruitStep.reqStones
                                ? ` ${currentRecruitStep.reqStones} Stones`
                                : ""}
                              {currentRecruitStep.reqPower
                                ? ` · ${currentRecruitStep.reqPower} Power`
                                : ""}
                              {currentRecruitStep.reqPills
                                ? ` · ${currentRecruitStep.reqPills} Qi Pill`
                                : ""}
                              {currentRecruitStep.reqHerbs
                                ? ` · ${(
                                    Object.entries(
                                      currentRecruitStep.reqHerbs
                                    ) as [CropKey, number][]
                                  )
                                    .map(([k, amt]) => `${amt} ${CROPS[k].name}`)
                                    .join(", ")}`
                                : ""}
                            </p>
                          )}
                          <button
                            type="button"
                            disabled={!canAdvanceRecruit}
                            data-tutorial={`companion-recruit-${c.id}`}
                            onClick={() => onAdvanceRecruitQuest(c.id)}
                            className="mt-2 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#9e2433] bg-[#9e2433] px-3 py-1.5 text-xs font-semibold text-[#fff5f7] hover:bg-[#801c28] disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <UserPlus className="h-3.5 w-3.5" />
                            <span>
                              {recruitStepIdx + 1 >= recruitSteps.length
                                ? "Seal Sect Oath & Recruit"
                                : "Complete Step 1"}
                            </span>
                          </button>
                        </div>
                      )}

                      {/* Realm Maiden 3-Stage Invitation Questline */}
                      {isOpen && pageTab === "quests" && c.staysInDomain && questDef && (
                        <div className="mx-4 mb-3 rounded-lg border border-[#c8b5e3] bg-[#efe9f7] p-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#492f75]">
                              Maiden Questline: {questDef.title}
                            </span>
                            <span className="font-mono text-[11px] font-semibold tabular-nums text-[#a46a10]">
                              {questStage}/3
                            </span>
                          </div>
                          {!domainOpen ? (
                            <p className="mt-1 text-[11px] text-[#5c5243]">
                              Support or Dominate{" "}
                              <span className="font-semibold text-[#221d18]">
                                {homeRealm?.name}
                              </span>{" "}
                              in Expeditions first to unlock her 3-stage invitation questline.
                            </p>
                          ) : activeQuestStep ? (
                            <div className="mt-1.5 space-y-1.5">
                              <div className="text-xs font-semibold text-[#a46a10]">
                                {activeQuestStep.title}
                              </div>
                              <p className="text-[11px] leading-relaxed text-[#383028]">
                                {activeQuestStep.desc}
                              </p>
                              <p className="font-mono text-[10px] tabular-nums text-[#5c5243]">
                                Req: Aff {activeQuestStep.reqAffection}
                                {activeQuestStep.reqStones
                                  ? ` · ${activeQuestStep.reqStones} Stones`
                                  : ""}
                                {activeQuestStep.reqIncense
                                  ? ` · ${activeQuestStep.reqIncense} Incense`
                                  : ""}
                                {activeQuestStep.reqPower
                                  ? ` · ${activeQuestStep.reqPower} Power`
                                  : ""}
                                {activeQuestStep.reqHerbs
                                  ? ` · ${(
                                      Object.entries(activeQuestStep.reqHerbs) as [
                                        CropKey,
                                        number
                                      ][]
                                    )
                                      .map(([k, amt]) => `${amt} ${CROPS[k].name}`)
                                      .join(", ")}`
                                  : ""}
                              </p>
                              <p className="text-[11px] font-medium text-[#1b7a58]">
                                Reward: {activeQuestStep.rewardText}
                              </p>
                              <button
                                type="button"
                                disabled={!canAffordQuest}
                                onClick={() => onAdvanceMaidenQuest(c.id)}
                                className="mt-1 min-h-[36px] w-full rounded-lg border border-[#593b8b] bg-[#593b8b] px-3 py-1.5 text-xs font-semibold text-[#faf7ff] hover:bg-[#472e70] disabled:cursor-not-allowed disabled:opacity-45"
                              >
                                {canAffordQuest
                                  ? `Complete Stage ${questStage + 1}/3`
                                  : "Requirements Not Met"}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      )}

                      {/* Companion Personal 5-Stage Bond Questline */}
                      {isOpen && pageTab === "quests" && c.recruited && !c.staysInDomain && onAdvanceCompanionBondQuest && (() => {
                        const bondDef = getCompanionBondQuest(c, gameState);
                        const totalBondStages = bondDef.steps.length;
                        const bondStage = gameState.companionQuests?.[c.id] ?? 0;
                        const bondStep = bondStage < totalBondStages ? bondDef.steps[bondStage] : null;
                        if (!bondStep) {
                          return (
                            <div className="mx-4 mb-3 flex items-center justify-between rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] px-3 py-2 text-[11px]">
                              <span className="font-semibold text-[#145c42]">
                                Personal Saga Complete: {bondDef.title}
                              </span>
                              <span className="font-mono font-semibold text-[#1b7a58]">
                                {totalBondStages}/{totalBondStages}
                              </span>
                            </div>
                          );
                        }
                        const forgedCount = Math.max(
                          gameState.counters?.forged ?? 0,
                          gameState.inventoryGear?.length ?? 0
                        );
                        const canCompleteBond =
                          c.affection >= bondStep.reqAffection &&
                          (bondStep.reqTrust === undefined || c.trust >= bondStep.reqTrust) &&
                          (bondStep.reqStones === undefined || stones >= bondStep.reqStones) &&
                          (bondStep.reqPills === undefined || qiPillCount >= bondStep.reqPills) &&
                          (bondStep.reqIncense === undefined || incenseCount >= bondStep.reqIncense) &&
                          (bondStep.reqPower === undefined || playerPower >= bondStep.reqPower) &&
                          (bondStep.reqForgedCount === undefined ||
                            forgedCount >= bondStep.reqForgedCount) &&
                          (!bondStep.reqHerbs ||
                            (Object.entries(bondStep.reqHerbs) as [CropKey, number][]).every(
                              ([k, amt]) => (herbs[k] ?? 0) >= amt
                            )) &&
                          (!bondStep.reqResources ||
                            (
                              Object.entries(bondStep.reqResources) as [ResourceKey, number][]
                            ).every(([k, amt]) => (gameState.resources?.[k] ?? 0) >= amt)) &&
                          (!bondStep.reqScrolls ||
                            (Object.entries(bondStep.reqScrolls) as [ScrollKey, number][]).every(
                              ([k, amt]) => (gameState.scrolls?.[k] ?? 0) >= amt
                            ));

                        const reqChips: string[] = [
                          `${c.gender === "male" ? "Brotherhood" : "Aff"} ${bondStep.reqAffection}`,
                        ];
                        if (bondStep.reqTrust) reqChips.push(`Trust ${bondStep.reqTrust}`);
                        if (bondStep.reqStones) reqChips.push(`${bondStep.reqStones} Stones`);
                        if (bondStep.reqPills) reqChips.push(`${bondStep.reqPills} Qi Pill`);
                        if (bondStep.reqIncense) reqChips.push(`${bondStep.reqIncense} Incense`);
                        if (bondStep.reqPower) reqChips.push(`${bondStep.reqPower} Pwr`);
                        if (bondStep.reqForgedCount) {
                          reqChips.push(`${bondStep.reqForgedCount} Forged`);
                        }
                        if (bondStep.reqHerbs) {
                          (Object.entries(bondStep.reqHerbs) as [CropKey, number][]).forEach(
                            ([k, amt]) => reqChips.push(`${amt} ${CROPS[k].name}`)
                          );
                        }
                        if (bondStep.reqResources) {
                          (
                            Object.entries(bondStep.reqResources) as [ResourceKey, number][]
                          ).forEach(([k, amt]) =>
                            reqChips.push(`${amt} ${RESOURCES[k].name}`)
                          );
                        }
                        if (bondStep.reqScrolls) {
                          (Object.entries(bondStep.reqScrolls) as [ScrollKey, number][]).forEach(
                            ([k, amt]) => {
                              const sDef = SCROLL_RECIPES.find((sr) => sr.key === k);
                              reqChips.push(`${amt} ${sDef?.name ?? k}`);
                            }
                          );
                        }

                        return (
                          <div className="mx-4 mb-3 rounded-lg border border-[#d8c08a] bg-[#f9efdc] p-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#7c4d08]">
                                {bondStep.title}
                              </span>
                              <span className="font-mono text-[11px] font-semibold tabular-nums text-[#9e2433]">
                                {bondStage}/{totalBondStages}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] leading-relaxed text-[#383028]">
                              {bondStep.storyPrompt}
                            </p>
                            <p className="mt-1 font-mono text-[10px] tabular-nums text-[#5c5243]">
                              Req: {reqChips.join(" · ")}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-[#1b7a58]">
                              +{bondStep.rewardInsight} Dao Insight · +{bondStep.rewardStones} Stones · +
                              {bondStep.affGain} {c.gender === "male" ? "Brotherhood" : "Aff"} · +{bondStep.trustGain} Trust
                            </p>
                            <button
                              type="button"
                              disabled={!canCompleteBond}
                              onClick={() => onAdvanceCompanionBondQuest(c.id)}
                              className="mt-2 min-h-[34px] w-full rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1.5 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
                            >
                              {canCompleteBond
                                ? `Complete Chapter ${bondStage + 1}/${totalBondStages}`
                                : "Requirements Not Met"}
                            </button>
                          </div>
                        );
                      })()}

                      {/* Stats + Alignment Spectrum */}
                      {isOpen && pageTab === "stats" && !canTalk && (
                        <p className="mx-4 mb-3 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2.5 text-xs text-[#5c5243]">
                          {c.name}'s bond stats appear once {c.gender === "male" ? "he joins" : "she joins"} your sect or you open {c.gender === "male" ? "his" : "her"} domain. See the Quests tab.
                        </p>
                      )}
                      {isOpen && pageTab === "stats" && (c.recruited || (c.staysInDomain && domainOpen)) && (
                        <div className="px-5 pb-5">
                          <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                            {renderStatRow(
                              c.gender === "male" ? "Brotherhood" : "Affection",
                              c.affection,
                              "bg-[#9e2433]"
                            )}
                            {renderStatRow("Trust", c.trust, "bg-[#1b7a58]")}
                            {renderStatRow("Awe", c.awe, "bg-[#a46a10]")}
                            {c.gender === "female" ? (
                              renderStatRow("Jealousy", c.jealousy, "bg-[#593b8b]")
                            ) : (
                              <div className="flex flex-col justify-end text-[11px] text-[#5c5243]">
                                <span>Sworn Skill</span>
                                <span className="font-mono font-medium text-[#221d18]">
                                  {c.signatureSkill}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="mt-3.5">
                            <div className="mb-1 flex justify-between text-[11px] text-[#5c5243]">
                              <span className="font-medium text-[#1b7a58]">
                                {c.gender === "male" ? "Honorable" : "Pure Disciple"}
                              </span>
                              <span className="font-mono tabular-nums text-[#221d18]">
                                Alignment ({c.corruption > 0 ? `+${c.corruption}` : c.corruption})
                              </span>
                              <span className="font-medium text-[#9e2433]">
                                {c.gender === "male" ? "Ruthless" : "Corrupted"}
                              </span>
                            </div>
                            <div className="dao-progress-track h-1.5 w-full overflow-hidden rounded-full">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] via-[#a46a10] to-[#9e2433] transition-[width] duration-150 ease-out"
                                style={{
                                  width: `${Math.min(100, Math.max(4, corruptionPct))}%`,
                                }}
                              />
                            </div>
                          </div>

                          <div className="dao-scroll-inset mt-3 rounded-xl p-2.5 text-xs italic leading-relaxed text-[#383028]">
                            {getCompanionLine(c, alignment.type)}
                          </div>

                          {/* Persona Confidant Rank & Multi-Layered Disposition Card */}
                          {(() => {
                            const court = getCompanionCourtingProfile(c, gameState);
                            return (
                              <div className="mt-3 rounded-lg border border-[#d8c08a] bg-[#f9efdc] p-3">
                                <div className="flex flex-wrap items-center justify-between gap-1">
                                  <span className="text-xs font-semibold text-[#7c4d08]">
                                    Karma Tier {court.confidantRoman} · {court.arcanaTitle}
                                  </span>
                                  <span className="font-mono text-[11px] font-bold text-[#9e2433]">
                                    {court.hearts}/10 ♥ · {court.archetypeLabel}
                                  </span>
                                </div>
                                <p className="mt-1 text-[11px] leading-relaxed text-[#383028]">
                                  <strong>{court.dispositionStage}:</strong> {court.dispositionDesc}
                                </p>
                                <p className="mt-1 text-[10.5px] font-medium text-[#145c42]">
                                  {court.pacingHint} · Loved Gifts: {court.lovedGiftNames.join(", ")}
                                </p>
                                <div className="mt-2 space-y-1 border-t border-[#e5d2ab] pt-2">
                                  {court.activePerks.map((p) => (
                                    <div
                                      key={p.rank}
                                      className={`flex items-center gap-1.5 text-[10.5px] ${
                                        p.unlocked
                                          ? "font-semibold text-[#145c42]"
                                          : "text-[#7a6f5d]"
                                      }`}
                                    >
                                      {p.unlocked ? (
                                        <Check className="h-3 w-3 shrink-0 text-[#1b7a58]" />
                                      ) : (
                                        <Lock className="h-3 w-3 shrink-0 text-[#b5a383]" />
                                      )}
                                      <span>{p.label}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })()}

                          {c.recruited && !c.staysInDomain && onEquipCompanionGear && (
                            <div className="dao-scroll-inset mt-3 rounded-xl p-2.5">
                              {(() => {
                                const gearBonuses = computeCompanionGearStats(
                                  c,
                                  gameState.companionGear ?? {},
                                  gameState.inventoryGear ?? []
                                );
                                const slots = gameState.companionGear?.[c.id] ?? {};
                                return (
                                  <>
                                    <div className="mb-1.5 flex items-center justify-between text-[11px]">
                                      <span className="font-semibold text-[#221d18]">
                                        Gear Loadout
                                      </span>
                                      <span className="font-mono font-semibold text-[#1b7a58]">
                                        +{gearBonuses.power} Pwr
                                        {gearBonuses.favoredCount > 0
                                          ? ` · ${gearBonuses.favoredCount} Favored (+15%)`
                                          : ""}
                                      </span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-1.5">
                                      {(["weapon", "armor", "treasure"] as EquipSlot[]).map(
                                        (slot) => {
                                          const currentUid = slots[slot] ?? "";
                                          const candidates = (
                                            gameState.inventoryGear ?? []
                                          ).filter((g) => g.slot === slot);
                                          return (
                                            <select
                                              key={slot}
                                              value={currentUid}
                                              aria-label={`${c.name} ${slot}`}
                                              onChange={(e) =>
                                                onEquipCompanionGear(
                                                  c.id,
                                                  slot,
                                                  e.target.value || null
                                                )
                                              }
                                              className="dao-input min-h-[34px] w-full rounded-lg px-1.5 text-[10px] font-medium text-[#221d18]"
                                            >
                                              <option value="">
                                                {slot === "weapon"
                                                  ? "No Weapon"
                                                  : slot === "armor"
                                                  ? "No Robe"
                                                  : "No Relic"}
                                              </option>
                                              {candidates.map((g) => {
                                                const eff = getEffectiveGearStats(g);
                                                const fav = isCompanionFavoredGear(c, g);
                                                return (
                                                  <option key={g.uid} value={g.uid}>
                                                    {fav ? "★ " : ""}
                                                    {g.name} ({g.rarity} +{eff.power})
                                                  </option>
                                                );
                                              })}
                                            </select>
                                          );
                                        }
                                      )}
                                    </div>
                                  </>
                                );
                              })()}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Roster card footer (list mode): Talk + open page */}
                    {!isOpen && (
                      <div className="grid grid-cols-2 gap-2.5 p-5 pt-1">
                        {canTalk ? (
                          <button
                            type="button"
                            data-tutorial={`companion-talk-${c.id}`}
                            onClick={() => onOpenChat(c.id)}
                            className="btn-amber-sheen flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#a46a10] bg-[#a46a10] px-2.5 py-2 text-xs font-semibold text-[#fffaf0] transition-colors hover:bg-[#8a570b]"
                          >
                            <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{c.staysInDomain ? "Visit & Talk" : "Talk"}</span>
                          </button>
                        ) : (
                          <div className="dao-scroll-inset flex min-h-[40px] items-center rounded-xl px-3 text-[11px] leading-tight text-[#5c5243]">
                            {!arrivalInfo.arrived && !c.staysInDomain ? "Not arrived yet" : hasAnyQuest ? "Quest available" : "Locked"}
                          </div>
                        )}
                        <button
                          type="button"
                          data-tutorial={`companion-open-${c.id}`}
                          onClick={() => setOpenId(c.id)}
                          className="dao-paper-btn flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-[#221d18]"
                        >
                          <span>Profile &amp; Gifts</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    {/* GIFTS TAB: gifts, training & intimacy actions */}
                    {isOpen && pageTab === "gifts" && (
                    <div className="mt-1 space-y-2.5 p-5 pt-0">
                      {!c.recruited && !c.staysInDomain && !arrivalInfo.arrived ? (
                        <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2.5 text-xs text-[#4a4033]">
                          <Clock className="mr-1.5 inline h-3.5 w-3.5 text-[#a46a10]" />
                          <span className="font-semibold text-[#221d18]">
                            Arrival Trigger:
                          </span>{" "}
                          {arrivalInfo.requirementHint}
                        </div>
                      ) : !c.recruited && !c.staysInDomain ? (
                        <p className="text-[11px] text-[#5c5243]">
                          Complete the Gate Questline above to induct {c.name} into Cloudpeak Sect.
                        </p>
                      ) : c.staysInDomain && !domainOpen ? (
                        <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2.5 text-xs text-[#4a4033]">
                          <Compass className="mr-1.5 inline h-3.5 w-3.5 text-[#a46a10]" />
                          {c.recruitHint}
                        </div>
                      ) : (
                        <>
                          {/* Stardew-Style Tailored Gift Tastes Grid & Daily Quota */}
                          {(() => {
                            const court = getCompanionCourtingProfile(c, gameState);
                            const giftQuota = gameState.companionGiftQuota?.[c.id];
                            const giftsUsedToday =
                              giftQuota && giftQuota.day === gameState.day ? giftQuota.count : 0;
                            const giftLimitReached = giftsUsedToday >= DAILY_GIFT_LIMIT;
                            const getCount = (k: TailoredGiftKey) => {
                              if (k === "qiPill") return qiPillCount;
                              if (k === "lotusIncense") return incenseCount;
                              return herbs[k as CropKey] ?? 0;
                            };
                            return (
                              <>
                                {onGiftItem && (
                                  <div className="rounded-lg border border-[#d8c08a] bg-[#f9efdc] p-2.5">
                                    <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                                      <span className="font-semibold text-[#7c4d08]">
                                        Personal Gift Tastes (Loved: {court.lovedGiftNames.join(", ")})
                                      </span>
                                      <span
                                        className={`font-mono text-[10px] font-semibold ${
                                          giftLimitReached ? "text-[#9e2433]" : "text-[#145c42]"
                                        }`}
                                      >
                                        Gifts Today: {giftsUsedToday}/{DAILY_GIFT_LIMIT}
                                      </span>
                                    </div>
                                    <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                                      {COMPANION_GIFT_CATALOG.map((item) => {
                                        const count = getCount(item.key);
                                        const isLoved = court.lovedGifts.includes(item.key);
                                        const isLiked = !isLoved && court.likedGifts.includes(item.key);
                                        return (
                                          <button
                                            key={item.key}
                                            type="button"
                                            disabled={count <= 0 || giftLimitReached}
                                            onClick={() => onGiftItem(c.id, item.key)}
                                            className={`flex flex-col justify-between rounded-lg border p-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                                              isLoved
                                                ? "border-[#a46a10] bg-[#faf5ea] shadow-sm hover:bg-[#fffdf7]"
                                                : isLiked
                                                ? "border-[#9ecdb9] bg-[#e4f2eb]/70 hover:bg-[#e4f2eb]"
                                                : "border-[#dcd0b6] bg-[#f1e9d7] hover:bg-[#faf5ea]"
                                            }`}
                                          >
                                            <div className="flex items-center gap-2">
                                              <DaoImg
                                                src={getGiftIllustration(item.key)}
                                                alt={item.shortName}
                                                className="h-8 w-8 shrink-0 rounded-md border border-[#c9b99c] bg-[#faf5ea] object-cover"
                                              />
                                              <div className="min-w-0 flex-1">
                                                <div className="flex items-center justify-between gap-1">
                                                  <span className="truncate text-[11px] font-semibold text-[#221d18]">
                                                    {item.shortName}
                                                  </span>
                                                  <span className="font-mono text-[10px] font-bold text-[#a46a10]">
                                                    ×{count}
                                                  </span>
                                                </div>
                                                <div className="mt-0.5 flex items-center justify-between text-[10px]">
                                                  <span
                                                    className={
                                                      isLoved
                                                        ? "font-bold text-[#9e2433]"
                                                        : isLiked
                                                        ? "font-semibold text-[#145c42]"
                                                        : "text-[#5c5243]"
                                                    }
                                                  >
                                                    {isLoved ? "★★ Loved" : isLiked ? "★ Liked" : "Gift"}
                                                  </span>
                                                  <span className="font-semibold text-[#7c4d08]">
                                                    {giftLimitReached ? "Limit" : "Give ▸"}
                                                  </span>
                                                </div>
                                              </div>
                                            </div>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}

                                <button
                                  type="button"
                                  disabled={qiPillCount <= 0 || giftLimitReached}
                                  onClick={() => onGiftPill(c.id)}
                                  className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                                >
                                  <Gift className="h-3.5 w-3.5 shrink-0" />
                                  <span className="truncate">
                                    {giftLimitReached
                                      ? `Daily Gift Limit Reached (${DAILY_GIFT_LIMIT}/${DAILY_GIFT_LIMIT})`
                                      : `Gift Qi Pill (${qiPillCount})`}
                                  </span>
                                </button>

                                <div className="grid grid-cols-3 gap-1.5">
                                  <button
                                    type="button"
                                    disabled={!mentorReady}
                                    onClick={() => onMentorCompanion(c.id, "train")}
                                    className="flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] px-2 py-1.5 text-[11px] font-semibold text-[#145c42] hover:bg-[#d5ebe0] disabled:cursor-not-allowed disabled:opacity-45"
                                  >
                                    <Shield className="h-3 w-3 shrink-0" />
                                    <span>Train</span>
                                  </button>

                                  <button
                                    type="button"
                                    disabled={!mentorReady}
                                    onClick={() => onMentorCompanion(c.id, "corrupt")}
                                    className="flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-2 py-1.5 text-[11px] font-semibold text-[#851c29] hover:bg-[#f4d6dc] disabled:cursor-not-allowed disabled:opacity-45"
                                  >
                                    <Flame className="h-3 w-3 shrink-0" />
                                    <span>Corrupt</span>
                                  </button>

                                  <button
                                    type="button"
                                    disabled={incenseCount <= 0}
                                    onClick={() => onUseIncense(c.id)}
                                    className="flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[#c8b5e3] bg-[#efe9f7] px-2 py-1.5 text-[11px] font-semibold text-[#492f75] hover:bg-[#e3d7f2] disabled:cursor-not-allowed disabled:opacity-45"
                                  >
                                    <Sparkles className="h-3 w-3 shrink-0" />
                                    <span>Incense ({incenseCount})</span>
                                  </button>
                                </div>

                                {c.gender === "female" && (
                                  <div className="space-y-1">
                                    <div className="grid grid-cols-2 gap-1.5">
                                      <button
                                        type="button"
                                        disabled={!court.kissUnlocked}
                                        title={court.intimacyGateReason}
                                        onClick={() => onKissCompanion(c.id)}
                                        className="flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-2 py-1.5 text-[11px] font-semibold text-[#851c29] hover:bg-[#f4d6dc] disabled:cursor-not-allowed disabled:opacity-45"
                                      >
                                        <Heart className="h-3 w-3 shrink-0" />
                                        <span>
                                          {court.kissUnlocked ? "Kiss Her" : "Kiss (5♥ & Ch. II)"}
                                        </span>
                                      </button>

                                      <button
                                        type="button"
                                        disabled={!court.trystUnlocked}
                                        title={court.intimacyGateReason}
                                        onClick={() => onFadeToBlackTryst(c.id)}
                                        className="flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[#c8b5e3] bg-[#efe9f7] px-2 py-1.5 text-[11px] font-semibold text-[#492f75] hover:bg-[#e3d7f2] disabled:cursor-not-allowed disabled:opacity-45"
                                      >
                                        <Moon className="h-3 w-3 shrink-0" />
                                        <span>
                                          {court.trystUnlocked
                                            ? "Tryst (Fade to Black)"
                                            : "Tryst (7♥ & Ch. III)"}
                                        </span>
                                      </button>
                                    </div>
                                    <p className="text-[10px] text-[#5c5243]">
                                      {court.intimacyGateReason}
                                    </p>
                                  </div>
                                )}
                              </>
                            );
                          })()}

                          {c.staysInDomain && domainOpen && (
                            <button
                              type="button"
                              disabled={cooldownSec > 0}
                              onClick={() => onReapDomainBenefit(c.homeRealmId)}
                              className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#d9b97e] bg-[#f9efdc] px-3 py-1.5 text-xs font-semibold text-[#7c4d08] hover:bg-[#f2e1bf] disabled:cursor-not-allowed disabled:opacity-45"
                            >
                              <Sparkles className="h-3.5 w-3.5" />
                              <span>
                                {cooldownSec > 0
                                  ? `Domain Tribute Cooldown (${cooldownSec}s)`
                                  : `Reap Domain Gift (${c.domainBenefitLabel})`}
                              </span>
                            </button>
                          )}
                        </>
                      )}
                    </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}

      {subTab === "pavilion" && (
        <PavilionGatheringPanel
          availableCompanions={gatheringEligible}
          gameState={gameState}
          gathering={gathering}
          isHosting={isHostingGathering}
          gatheringError={gatheringError}
          onStartGathering={onStartGathering}
          onAdvanceGathering={onAdvanceGathering}
          onEndGathering={onEndGathering}
          onToggleAiFreshProse={onToggleAiFreshProse}
        />
      )}

      {subTab === "pulse" && (
        <div className="space-y-5">
          <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3
                  className="text-base font-semibold text-[#221d18]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Living Sect Pulse
                </h3>
                <p className="mt-0.5 text-xs text-[#5c5243]">
                  Companions mingle, spar, clash over jealousy, and pursue unspoken crushes across the courtyard on their own.
                </p>
              </div>
              <button
                type="button"
                onClick={onGeneratePulse}
                className="btn-fate-mystic flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#593b8b] bg-[#593b8b] px-3.5 py-2 text-xs font-semibold text-[#faf7ff] hover:bg-[#472e70]"
              >
                <Activity className="h-3.5 w-3.5" />
                <span>Observe Sect Courtyard</span>
              </button>
            </div>

            {livingEvents.length === 0 ? (
              <p className="mt-4 text-xs text-[#5c5243]">
                The courtyard is quiet right now. Recruit companions or observe the sect courtyard to witness autonomous interactions.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {livingEvents.map((ev) => {
                  const actorComp = compMap.get(ev.actorId);
                  const targetComp = compMap.get(ev.targetId);
                  return (
                    <article
                      key={ev.id}
                      className={`rounded-xl border p-3.5 ${
                        ev.resolved
                          ? "dao-scroll-inset opacity-85"
                          : "border-[#c8b5e3] bg-[#efe9f7]/85"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {actorComp && targetComp && (
                            <div className="flex shrink-0 -space-x-2">
                              <DaoImg
                                src={actorComp.portraitUrl}
                                alt={actorComp.name}
                                className="h-8 w-8 rounded-full border-2 border-[#faf5ea] object-cover object-top"
                              />
                              <DaoImg
                                src={targetComp.portraitUrl}
                                alt={targetComp.name}
                                className="h-8 w-8 rounded-full border-2 border-[#faf5ea] object-cover object-top"
                              />
                            </div>
                          )}
                          <h4 className="text-sm font-semibold text-[#221d18]">
                            {ev.title}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2">
                          {ev.bondContextTag && (
                            <span className="rounded-full border border-[#b69cd9] bg-[#faf5ea] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#492f75]">
                              {ev.bondContextTag}
                            </span>
                          )}
                          <span className="font-mono text-[11px] text-[#5c5243]">
                            Day {ev.day}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#383028]">
                        {ev.summary}
                      </p>

                      {ev.dialogueLines && ev.dialogueLines.length > 0 && (
                        <div className="mt-2.5 space-y-2 rounded-xl border border-[#d6c5eb] bg-[#faf5ea]/90 p-2.5">
                          {ev.dialogueLines.map((line, idx) => {
                            const spk = compMap.get(line.speakerId);
                            const isSecond = line.speakerId === ev.targetId;
                            return (
                              <div
                                key={idx}
                                className={`flex items-start gap-2 ${
                                  isSecond ? "flex-row-reverse" : ""
                                }`}
                              >
                                {spk && (
                                  <DaoImg
                                    src={spk.portraitUrl}
                                    alt={spk.name}
                                    className="mt-0.5 h-7 w-7 shrink-0 rounded-full border border-[#a46a10] object-cover object-top"
                                  />
                                )}
                                <div
                                  className={`max-w-[86%] rounded-xl border px-3 py-1.5 text-xs leading-relaxed ${
                                    isSecond
                                      ? "border-[#d8c08a] bg-[#f9efdc] text-[#221d18]"
                                      : "border-[#dcd0b6] bg-[#f1e9d7] text-[#221d18]"
                                  }`}
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold text-[#7c4d08]">
                                    <span>{line.speakerName}</span>
                                    {line.emotion && (
                                      <span className="font-mono text-[9.5px] text-[#593b8b]">
                                        {line.emotion}
                                      </span>
                                    )}
                                  </div>
                                  <p className="mt-0.5 italic text-[#2d251c]">{line.text}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {ev.resolved ? (
                        <p className="mt-2 border-t border-[#9b8056]/25 pt-2 text-xs font-medium italic text-[#1b7a58]">
                          {ev.resolutionText}
                        </p>
                      ) : (
                        <div className="mt-3 space-y-1.5 rounded-xl border border-[#d6c5eb] bg-[#e6dcf5]/60 p-2.5">
                          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#593b8b]">
                            Choose How You Intervene:
                          </p>
                          {ev.choices.map((ch, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => onResolvePulse(ev.id, ch)}
                              className="dao-dialogue-choice group flex min-h-[42px] w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#221d18]"
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#a46a10]/50 bg-[#f9efdc] font-mono text-[10px] font-bold text-[#7c4d08] group-hover:bg-[#a46a10] group-hover:text-[#faf5ea]">
                                  {i + 1}
                                </span>
                                <span className="leading-snug">{ch.label}</span>
                              </span>
                              <span className="shrink-0 font-mono text-[11px] font-bold text-[#145c42] transition-transform group-hover:translate-x-0.5">
                                {ch.actorAff || ch.targetAff
                                  ? `+${Math.max(ch.actorAff ?? 0, ch.targetAff ?? 0)} ♥`
                                  : ""}{" "}
                                ▸
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <h3
              className="text-sm font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Inner Court Sisterhoods, Rivalries &amp; Harem Web
            </h3>
            <p className="mt-0.5 text-xs text-[#5c5243]">
              Every lady in the Crimson-Jade Inner Pavilion is devoted exclusively to you—yet their sisterly alliances and rivalries over your Crowned Favorite decree shape court life.
            </p>
            <div className="mt-3.5 space-y-3">
              {interRomancePairs.map((pair, i) => (
                <div
                  key={i}
                  className="dao-scroll-inset flex items-start gap-3 rounded-xl p-3.5"
                >
                  <div className="flex shrink-0 -space-x-2">
                    <DaoImg
                      src={pair.a.portraitUrl}
                      alt={pair.a.name}
                      className="h-9 w-9 rounded-full border-2 border-[#faf5ea] object-cover object-top"
                    />
                    <DaoImg
                      src={pair.b.portraitUrl}
                      alt={pair.b.name}
                      className="h-9 w-9 rounded-full border-2 border-[#faf5ea] object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#221d18]">
                      {pair.a.name} &amp; {pair.b.name}{" "}
                      <span className="font-medium text-[#593b8b]">
                        · {pair.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#5c5243]">{pair.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-[#a46a10]" />
              <h3
                className="text-sm font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Recorded Story Flags &amp; World Canon ({gameState.storyFlags.length})
              </h3>
            </div>
            {gameState.storyFlags.length === 0 ? (
              <p className="mt-2 text-xs text-[#5c5243]">
                No major story flags recorded yet. Your guided choices in Sect Encounters, Realm Conquests, and Companion Chambers will unlock flag-specific dialogue options here.
              </p>
            ) : (
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {gameState.storyFlags.map((flag) => (
                  <div
                    key={flag}
                    className="dao-scroll-inset rounded-xl p-2.5"
                  >
                    <div className="text-xs font-semibold text-[#221d18]">
                      {getFlagDisplayName(flag)}
                    </div>
                    {STORY_FLAG_META[flag]?.desc && (
                      <p className="mt-0.5 text-[11px] text-[#5c5243]">
                        {STORY_FLAG_META[flag].desc}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
