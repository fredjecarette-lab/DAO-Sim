import { subTabOpen } from "../game/storyUnlocks";
import { bringToTop, scrollPageTop, settle } from "../utils/pageScroll";
import { hasMetCompanion } from "../data/companions/costars";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SlidersHorizontal, Landmark } from "lucide-react";
import {
  REALM_TARGETS,
  TailoredGiftKey,
  getCompanionArrivalInfo,
  getCompanionMilestones,
  getCompanionRecruitSteps,
} from "../data/gameData";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { getCompanionBondQuest } from "../data/storyQuests";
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
  SectPulseChoice,
  SectPulseEvent,
} from "../types/game";
import { PavilionGatheringPanel } from "./PavilionGatheringPanel";
import { Button, Chip, EmptyState, FadeSwitch, Panel, RibbonTabs, ribbonTapJustHappened, Sheet, Stagger, cx } from "./ui";
import { CompanionCard, companionStatus, keeps, sameCard, type RosterEntryProps } from "./companions/CompanionCard";
import { RosterGrid, type RosterView } from "./companions/RosterGrid";

const ROSTER_VIEW_KEY = "dao:roster-view";
const ROSTER_VIEW_LABEL: Record<RosterView, string> = { list: "List", grid2: "Portraits · 2 a row", grid3: "Portraits · 3 a row", grid4: "Portraits · 4 a row" };
import { CompanionPage, type CompanionPageTab } from "./companions/CompanionPage";
import { GateMeetingModal } from "./companions/GateMeetingModal";
import { getArrivalScene } from "../data/guidedDialogue";
import { InnerCourtPanel } from "./companions/InnerCourtPanel";
import { HouseholdPanel, householdSummary } from "./companions/HouseholdPanel";
import { PulseTab, type CourtPair } from "./companions/PulseTab";
import { ReignTalesPanel } from "./reign/ReignTalesPanel";
import { FavoursPanel } from "./visit/FavourCard";
import { UndertakingsPanel } from "./undertakings/UndertakingsPanel";
import { storiesWaiting } from "../game/stories";
import { WaitsOnYou } from "./companions/WaitsOnYou";
import { TiesPanel } from "./ties/TiesPanel";
import { isMilestoneMet } from "./companions/shared";

export type CompSubTab = "roster" | "stories" | "pavilion" | "pulse";
export type RosterFilter = "visitors" | "active" | "upcoming" | "domains";
export type { CompanionPageTab };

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
  onHeartPath: (companionId: string, side: "light" | "shadow" | null) => void;
  onAdvanceRecruitQuest: (companionId: string) => void;
  onReapDomainBenefit: (realmId: string) => void;
  onAdvanceMaidenQuest: (companionId: string) => void;
  onAdvanceCompanionBondQuest?: (companionId: string) => void;
  onOpenChat: (companionId: string) => void;
  onOpenFreeTalk?: (companionId: string) => void;
  onToggleAiFreshProse: () => void;
  onStartGathering: (invitedIds: string[], occasion: GatheringOccasion) => Promise<void>;
  onAdvanceGathering: (option: DialogueOption) => Promise<void>;
  onEndGathering: () => void;
  onGeneratePulse: () => void;
  onResolvePulse: (eventId: string, choice: SectPulseChoice) => void;
  onAdvancePairArc?: (arcId: string, choiceIdx: number) => void;
  onEquipCompanionGear?: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  onAutoEquipCompanion?: (companionId: string) => void;
  onMendBond?: (companionId: string, optionIndex: number) => void;
  onFundVenture?: (companionId: string, answer?: import("../types/patronage").TroubleChoice) => void;
  /** The ventures ledger (a button by the roster's filters). */
  onOpenVentures?: () => void;
  onSpendTime?: (companionId: string, activity: import("../types/companionStory").HangoutId, optionIndex: number) => void;
  onCloseness?: (companionId: string, kind: import("../game/livingTogether").ClosenessKind, optionIndex: number) => void;
  /** Companion whose full page (tabs) is open; null shows the roster list. */
  openCompanionId?: string | null;
  onOpenCompanion?: (companionId: string | null) => void;
  onTriggerMilestone?: (companionId: string, milestone: MilestoneSceneDef) => void;
  onReplayMilestone?: (companionId: string, milestone: MilestoneSceneDef) => void;
  /** Replay a shared night already lived (her Story page). */
  onReplayJoint?: (jointId: string) => void;
  /** Her Unwritten night spent, with the answer you gave (game/unwrittenNights.ts). */
  onSpendUnwrittenNight?: (companionId: string, answer: number) => void;
  onToggleFavoriteCompanion?: (companionId: string) => void;
  /** The Sovereign's household (game/household.ts): propose, prepare, wed, take a consort, look in. */
  household?: {
    onPropose: (id: string) => void;
    onPrepare: () => void;
    onHoldWedding: (vowIndex: number) => void;
    onTakeConsort: (id: string) => void;
    onSeeMoment: () => void;
  };
  onReplayTale?: (companionId: string, stepIndex: number) => void;
  onGoToCourt?: (realmId: string) => void;
  /** Her dream (game/dreams.ts): she tells it; you help with the next chapter. */
  dreams?: { onTell: (id: string) => void; onAdvance: (id: string) => void };
  /** Share the waiting step of a companion's Unwritten arc (game/unwritten.ts). */
  onShareUnwritten?: (companionId: string, choice: number) => void;
  /** Pin / unpin a companion in your Inner Circle. */
  onToggleInnerCircle?: (companionId: string) => void;
  onGiftItem?: (companionId: string, giftKey: TailoredGiftKey) => void;
  /** Open the companion page on this tab (set by links such as a commission), then cleared. */
  requestedPageTab?: CompanionPageTab | null;
  /** Her page's back link (the Realms tab: back to her hall). */
  pageBackLabel?: string;
  onRequestedPageTabUsed?: () => void;
}

const SUB_TABS: CompSubTab[] = ["roster", "stories", "pavilion", "pulse"];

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
  onHeartPath,
  onAdvanceRecruitQuest,
  onReapDomainBenefit,
  onAdvanceMaidenQuest,
  onAdvanceCompanionBondQuest,
  onOpenChat,
  onOpenFreeTalk,
  onToggleAiFreshProse,
  onStartGathering,
  onAdvanceGathering,
  onEndGathering,
  onGeneratePulse,
  onResolvePulse,
  onAdvancePairArc,
  onEquipCompanionGear,
  onAutoEquipCompanion,
  onMendBond,
  onFundVenture,
  onOpenVentures,
  onSpendTime,
  onCloseness,
  openCompanionId: controlledOpenId,
  onOpenCompanion,
  onTriggerMilestone,
  onReplayMilestone,
  onReplayJoint,
  onSpendUnwrittenNight,
  onToggleFavoriteCompanion,
  household,
  dreams,
  onShareUnwritten,
  onReplayTale,
  onGoToCourt,
  onToggleInnerCircle,
  onGiftItem,
  requestedPageTab,
  onRequestedPageTabUsed,
  pageBackLabel,
}) => {
  const [internalOpenId, setInternalOpenId] = useState<string | null>(null);
  const openId = controlledOpenId !== undefined ? controlledOpenId : internalOpenId;
  const setOpenId = onOpenCompanion ?? setInternalOpenId;
  const [pageTab, setPageTab] = useState<CompanionPageTab>("quests");
  // The gate visitor being met in the gate pop-up (closes once the oath is sealed).
  const [greetId, setGreetId] = useState<string | null>(null);
  const greetCompanion = greetId ? companions.find((c) => c.id === greetId && !c.recruited) ?? null : null;
  const [internalSubTab, setInternalSubTab] = useState<CompSubTab>("roster");
  const subTab = controlledSubTab ?? internalSubTab;
  const setSubTab = onChangeSubTab ?? setInternalSubTab;

  const arrivedInitial = companions.some(
    (c) => getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus, gameState.gateArrivals ?? {}).arrived
  );
  const [internalFilter, setInternalFilter] = useState<RosterFilter>(
    companions.some((c) => c.recruited && !c.staysInDomain) || arrivedInitial ? "active" : "upcoming"
  );
  // Gate visitors are greeted at the Grand Gate (Sect map) now; an old "visitors" filter shows My Sect.
  const rawFilter = controlledFilter ?? internalFilter;
  // The sovereigns have the Realms tab now (owner, Dec 2026): an old "domains" filter shows My Sect.
  const filter: RosterFilter = rawFilter === "visitors" || rawFilter === "domains" ? "active" : rawFilter;
  const setFilter = onChangeRosterFilter ?? setInternalFilter;

  const [realmFilter, setRealmFilter] = useState<string>("all");
  const [genderFilter, setGenderFilter] = useState<"all" | "female" | "male">("all");
  const [showFilters, setShowFilters] = useState(false);
  // List, or portraits 2 or 4 a row (kept on this device).
  const [rosterView, setRosterViewState] = useState<RosterView>(() => {
    try {
      const v = localStorage.getItem(ROSTER_VIEW_KEY);
      return v === "grid2" || v === "grid3" || v === "grid4" ? v : "list";
    } catch {
      return "list";
    }
  });
  const setRosterView = (v: RosterView) => {
    setRosterViewState(v);
    try {
      localStorage.setItem(ROSTER_VIEW_KEY, v);
    } catch {
      // private window: kept until the app closes
    }
  };
  const [now, setNow] = useState(() => Date.now());

  const livingEvents: SectPulseEvent[] = gameState.livingEvents;

  // The clock only runs while a companion's page is open (its countdowns): the roster itself needs none, and a
  // second re-render a second rebuilt every card (perf audit, Dec 2026).
  const pageOpen = Boolean(openId);
  useEffect(() => {
    if (!pageOpen) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [pageOpen]);

  const compMap = new Map(companions.map((c) => [c.id, c]));

  const isRealmDomainOpen = (realmId: string) => {
    const st = realmStatus[realmId];
    return st === "allied" || st === "dominated";
  };

  const arrivedCompanions = companions.filter(
    (c) => getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus, gameState.gateArrivals ?? {}).arrived
  );
  const activeCompanions = companions.filter((c) => c.recruited && !c.staysInDomain);
  const upcomingCompanions = companions.filter(
    (c) =>
      !c.recruited &&
      !c.staysInDomain &&
      !getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus, gameState.gateArrivals ?? {}).arrived
  );
  // A realm's sovereign is only listed once you know of her: you have held court with her, begun her
  // questline, or her realm is yours (playtest: all ten showed after meeting the first).
  const sovereignKnown = (c: Companion) =>
    hasMetCompanion(gameState, c.id) || (maidenQuests[c.id] ?? 0) > 0 || isRealmDomainOpen(c.homeRealmId);

  const gatheringEligible = companions.filter(
    (c) => c.recruited || (c.staysInDomain && isRealmDomainOpen(c.homeRealmId))
  );

  const filteredCompanions = companions.filter((c) => {
    if (c.staysInDomain && !sovereignKnown(c)) return false;
    if (realmFilter !== "all" && c.homeRealmId !== realmFilter) return false;
    if (genderFilter !== "all" && c.gender !== genderFilter) return false;
    if (filter === "active") return c.recruited && !c.staysInDomain;
    if (filter === "upcoming") {
      return (
        !c.recruited &&
        !c.staysInDomain &&
        !getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus, gameState.gateArrivals ?? {}).arrived
      );
    }
    if (filter === "domains") return Boolean(c.staysInDomain);
    return true;
  });

  const unresolvedPulses = livingEvents.filter((e) => !e.resolved).length;

  const openCompanion = openId ? compMap.get(openId) ?? null : null;

  const prevOpenIdRef = useRef(openId);
  const rosterScrollRef = useRef(0);
  const waitingSeen = useRef(new Map<string, { entry: RosterEntryProps; waiting: boolean }>());
  const prevSubTabRef = useRef(subTab);
  const prevPageTabRef = useRef(pageTab);
  const pageOpenedRef = useRef<string | null>(null);

  const taleWanted = useRef(false);
  // Each time a companion page opens, start on the most useful tab and reset scroll to page top.
  useEffect(() => {
    if (!openId) return;
    const c = compMap.get(openId);
    if (!c) return;
    const talkable = (c.recruited && !c.staysInDomain) || Boolean(c.staysInDomain && isRealmDomainOpen(c.homeRealmId));
    // A link can ask for a tab (a commission opens her Quests tab); otherwise a new page starts on the default.
    if (requestedPageTab) {
      setPageTab(requestedPageTab);
      // Her request ("Ready to fulfil · Open"): bring the chapter to hand, not the page's top (it sat a screen below).
      if (requestedPageTab === "quests") taleWanted.current = true;
      onRequestedPageTabUsed?.();
    } else if (pageOpenedRef.current !== openId) {
      // Her story first (playtest: story and quests matter most, bond numbers and the day's pastimes less).
      void talkable;
      setPageTab("quests");
    }
    pageOpenedRef.current = openId;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openId, requestedPageTab]);
  // (After the effect above, which sets the wish in the same pass.)
  useEffect(() => {
    if (!taleWanted.current || !openId || pageTab !== "quests") return;
    taleWanted.current = false;
    // After the page's own jump to its top and the tab's first layout.
    const t = window.setTimeout(() => bringToTop(document.querySelector("[data-tale-step]")), 120);
    return () => window.clearTimeout(t);
  }, [openId, pageTab]);

  useLayoutEffect(() => {
    const wasOpen = Boolean(prevOpenIdRef.current);
    const openChanged = prevOpenIdRef.current !== openId;
    const subChanged = prevSubTabRef.current !== subTab;
    prevOpenIdRef.current = openId;
    prevSubTabRef.current = subTab;
    if (!openChanged && !subChanged) return;
    if (!openChanged && ribbonTapJustHappened()) return;
    // A profile opens at its top; back from it returns to where you were in the roster (playtest: it jumped to the top).
    if (openChanged && !subChanged && !openId && wasOpen) {
      const y = rosterScrollRef.current;
      return settle(() => window.scrollTo({ top: y, left: 0, behavior: "auto" }));
    }
    if (openChanged && openId && !wasOpen) rosterScrollRef.current = window.scrollY;
    return settle(() => scrollPageTop());
  }, [openId, subTab]);

  useEffect(() => {
    if (prevPageTabRef.current === pageTab) return;
    prevPageTabRef.current = pageTab;
    if (ribbonTapJustHappened()) return;
    scrollPageTop();
  }, [pageTab]);

  // Inner Court Sisterhoods, Rivalries & Pillow-Sisters (female-only romance web).
  const seenPairs = new Set<string>();
  const interRomancePairs: CourtPair[] = [];
  // Only women the player has in the court (or an open domain) are listed: the web fills in as they arrive.
  const inCourt = (c: Companion) => c.recruited || Boolean(c.staysInDomain && isRealmDomainOpen(c.homeRealmId));
  for (const c of companions) {
    if (c.gender !== "female" || !c.interRomance || !inCourt(c)) continue;
    const partner = compMap.get(c.interRomance.partnerId);
    if (!partner || partner.gender !== "female" || !inCourt(partner)) continue;
    const key = [c.id, partner.id].sort().join("_");
    if (seenPairs.has(key)) continue;
    seenPairs.add(key);
    // The closer of the two sides' feelings names the pair.
    const rank = { secret_crush: 0, courting: 1, bonded: 2 } as const;
    const theirs = partner.interRomance?.partnerId === c.id ? partner.interRomance.status : "secret_crush";
    const best = rank[theirs] > rank[c.interRomance.status] ? theirs : c.interRomance.status;
    const label = best === "bonded" ? "Lovers" : best === "courting" ? "Courting" : "Secret Crush";
    interRomancePairs.push({ a: c, b: partner, note: c.interRomance.note, status: label });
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
          note: `Sharp harem rivalry over your evening favour in the Crimson-Jade Inner Pavilion.`,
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

  const favoriteComp = gameState.favoriteCompanionId ? compMap.get(gameState.favoriteCompanionId) ?? null : null;
  // A sovereign's unread lines wait on her card in the Realms tab.
  const unreadIds = (gameState.unreadCompanionIds ?? []).filter((id) => !compMap.get(id)?.staysInDomain);
  const circle = gameState.innerCircle ?? [];

  /** Per-card summary (quest available, milestone ready, talkable). */
  const cardInfo = (c: Companion) => {
    const domainOpen = isRealmDomainOpen(c.homeRealmId);
    const arrived = getCompanionArrivalInfo(c, gameState.buildings, realmIndex, realmStatus, gameState.gateArrivals ?? {}).arrived;
    const recruitSteps = getCompanionRecruitSteps(c, realmStatus, gameState.storyFlags);
    const currentRecruitStep = recruitSteps[gameState.recruitProgress[c.id] ?? 0];
    const questDef = MAIDEN_QUESTLINES.find((q) => q.companionId === c.id);
    const bondStage = gameState.companionQuests?.[c.id] ?? 0;
    const personalBondQuest = c.recruited ? getCompanionBondQuest(c, gameState) : null;
    const hasQuest =
      (!c.recruited && !c.staysInDomain && arrived && Boolean(currentRecruitStep)) ||
      // A sovereign's questline starts once her domain is yours (allied or conquered on the World map).
      Boolean(c.staysInDomain && questDef && domainOpen) ||
      Boolean(personalBondQuest && onAdvanceCompanionBondQuest && bondStage < personalBondQuest.steps.length);
    const milestoneReady = getCompanionMilestones(c).some(
      (m) =>
        !(c.completedMilestones ?? []).includes(m.id) &&
        !(m.elevationRank && c.formalRank) &&
        isMilestoneMet(m, c, gameState, alignment)
    );
    const canTalk = (c.recruited && !c.staysInDomain) || Boolean(c.staysInDomain && domainOpen);
    return { arrived: arrived || c.recruited || Boolean(c.staysInDomain), hasQuest, milestoneReady, canTalk };
  };

  const allFilterOptions: { id: RosterFilter; label: string; count: number }[] = [
    { id: "active", label: "My Sect", count: activeCompanions.length },
    { id: "upcoming", label: "Yet to meet", count: upcomingCompanions.length },
  ];
  // Empty chips hide (the one you're on stays).
  const filterOptions = allFilterOptions.filter((o) => o.count > 0 || o.id === filter);
  const refined = realmFilter !== "all" || genderFilter !== "all";
  const resetRefine = () => {
    setRealmFilter("all");
    setGenderFilter("all");
  };

  // One household block: the Sovereign's household sits inside the Inner Court panel when both show (playtest).
  // A court of one read "Inner Court · No favourite · 1 lady" the minute the first refugee joined.
  const showCourt = recruitedLadies.length > 1 || Boolean(favoriteComp) || unreadIds.length > 0;
  const householdPanel = household ? <HouseholdPanel game={gameState} embedded={showCourt} {...household} /> : null;

  // Someone who needs you (someone waits on them, a heart event, her thread, at the gate) comes first, then the Inner
  // Circle. A new talk is no reason to move up: it keeps.
  const waitingIds = new Set(
    filteredCompanions
      .filter((c) => {
        // Looked up again only when her card would be (sameCard), not on every tick of the game.
        const entry: RosterEntryProps = { c, gameState, unread: unreadIds.includes(c.id), ...cardInfo(c), onOpen: () => {} };
        const last = waitingSeen.current.get(c.id);
        if (last && sameCard(last.entry, entry)) return last.waiting;
        const status = companionStatus(c, gameState, entry);
        const waiting = status !== null && !keeps(status);
        waitingSeen.current.set(c.id, { entry, waiting });
        return waiting;
      })
      .map((c) => c.id)
  );
  const rosterOrder = (a: Companion, b: Companion) =>
    Number(waitingIds.has(b.id)) - Number(waitingIds.has(a.id)) || Number(circle.includes(b.id)) - Number(circle.includes(a.id));

  const rosterList = (
    <div className="space-y-4">
      <WaitsOnYou game={gameState} onPerson={setOpenId} />
      {showCourt ? (
        <InnerCourtPanel
          ladiesCount={recruitedLadies.length}
          favorite={favoriteComp}
          unread={unreadIds.map((id) => compMap.get(id)).filter((c): c is Companion => Boolean(c))}
          latestEvent={livingEvents[0] ?? null}
          compMap={compMap}
          onOpenChat={onOpenChat}
          onListenIn={() => {
            onGeneratePulse();
            setSubTab("pulse");
          }}
          onOpenPulse={() => setSubTab("pulse")}
          household={household ? householdSummary(gameState) : null}
        >
          {householdPanel}
        </InnerCourtPanel>
      ) : (
        householdPanel
      )}

      {/* The filters, Ventures and the refine button wrap as one row: nothing scrolls sideways or gets cut (owner,
          Dec 2026). */}
      <div role="group" aria-label="Roster filter" className="-mx-0.5 flex flex-wrap items-center gap-x-1">
        {filterOptions.map((o) => (
          <Chip key={o.id} selected={o.id === filter} count={o.count} onClick={() => setFilter(o.id)}>
            {o.label}
          </Chip>
        ))}
        {onOpenVentures && (
          <button
            type="button"
            onClick={onOpenVentures}
            className="pressable inline-flex min-h-[44px] shrink-0 items-center px-0.5 text-[12.5px] font-semibold"
          >
            <span className="inline-flex h-8 items-center gap-1.5 rounded-full border border-gold/45 bg-gold/10 px-3 text-gold">
              <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
              Ventures
            </span>
          </button>
        )}
        {/* View (list or portraits) lives in the Refine sheet, so the chips never clip (audit). */}
        <button
          type="button"
          onClick={() => setShowFilters(true)}
          aria-label="Refine roster"
          className={cx(
            "pressable relative grid h-11 w-10 shrink-0 place-items-center rounded-full",
            refined ? "text-vermilion" : "text-ink-2"
          )}
        >
          <SlidersHorizontal className="h-[18px] w-[18px]" />
          {refined && <span className="absolute right-1.5 top-2 h-2 w-2 rounded-full bg-vermilion" aria-hidden="true" />}
        </button>
      </div>

      {filteredCompanions.length === 0 ? (
        <Panel>
          {filter === "active" && activeCompanions.length === 0 ? (
            <EmptyState
              glyph="門"
              title="No companions yet"
              body={
                arrivedCompanions.length > 0
                  ? `${arrivedCompanions.length === 1 ? "A traveller waits" : `${arrivedCompanions.length} travellers wait`} at the Grand Gate`
                  : "Build halls or ascend to draw travellers"
              }
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setFilter("upcoming")}>
                    Yet to meet ({upcomingCompanions.length})
                  </Button>
                </div>
              }
            />
          ) : (
            <EmptyState
              glyph="空"
              title="No one matches"
              body="None here"
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setFilter("upcoming");
                      resetRefine();
                    }}
                  >
                    Yet to meet
                  </Button>
                </div>
              }
            />
          )}
        </Panel>
      ) : rosterView !== "list" ? (
        <RosterGrid
          key={`${filter}_${realmFilter}_${genderFilter}_${rosterView}`}
          cols={rosterView === "grid4" ? 4 : rosterView === "grid3" ? 3 : 2}
          tiles={[...filteredCompanions]
            .sort(rosterOrder)
            .map((c) => {
              const info = cardInfo(c);
              return {
                c,
                gameState,
                unread: unreadIds.includes(c.id),
                ...info,
                inCircle: circle.includes(c.id),
                onOpen: () =>
                  !c.recruited && !c.staysInDomain && info.arrived && info.hasQuest ? setGreetId(c.id) : setOpenId(c.id),
              };
            })}
        />
      ) : (
        <Stagger key={`${filter}_${realmFilter}_${genderFilter}`} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {[...filteredCompanions]
            .sort(rosterOrder)
            .map((c) => {
            const info = cardInfo(c);
            return (
              <CompanionCard
                key={c.id}
                c={c}
                gameState={gameState}
                isActiveChat={activeChatId === c.id}
                isFavorite={gameState.favoriteCompanionId === c.id}
                unread={unreadIds.includes(c.id)}
                milestoneReady={info.milestoneReady}
                canTalk={info.canTalk}
                arrived={info.arrived}
                hasQuest={info.hasQuest}
                onTalk={() => onOpenChat(c.id)}
                onOpen={() =>
                  // A visitor still at the gate is met in the gate pop-up, not on a profile page.
                  !c.recruited && !c.staysInDomain && info.arrived && info.hasQuest
                    ? setGreetId(c.id)
                    : setOpenId(c.id)
                }
              />
            );
          })}
        </Stagger>
      )}

      <GateMeetingModal
        companion={greetCompanion}
        arrivalScene={greetCompanion ? getArrivalScene(greetCompanion, gameState) : undefined}
        playerName={gameState.protagonist.name}
        stepIndex={greetCompanion ? gameState.recruitProgress[greetCompanion.id] ?? 0 : 0}
        realmStatus={realmStatus}
        storyFlags={gameState.storyFlags}
        stones={stones}
        herbs={herbs}
        playerPower={playerPower}
        qiPillCount={qiPillCount}
        onAdvance={onAdvanceRecruitQuest}
        onClose={() => setGreetId(null)}
      />

      <Sheet
        open={showFilters}
        onClose={() => setShowFilters(false)}
        title="Refine roster"
        footer={
          <div className="flex gap-2">
            <Button variant="ghost" size="md" className="flex-1" disabled={!refined} onClick={resetRefine}>
              Reset
            </Button>
            <Button variant="primary" size="md" className="flex-1" onClick={() => setShowFilters(false)}>
              Show {filteredCompanions.length}
            </Button>
          </div>
        }
      >
        <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">View</div>
        <div className="mb-3 flex flex-wrap gap-x-1">
          {(["list", "grid2", "grid3", "grid4"] as const).map((v) => (
            <Chip key={v} selected={rosterView === v} onClick={() => setRosterView(v)}>
              {ROSTER_VIEW_LABEL[v]}
            </Chip>
          ))}
        </div>
        <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Companions</div>
        <div className="flex flex-wrap gap-x-1">
          {(
            [
              { id: "all", label: "All" },
              { id: "female", label: "Ladies" },
              { id: "male", label: "Sworn Brothers" },
            ] as const
          ).map((o) => (
            <Chip key={o.id} selected={genderFilter === o.id} onClick={() => setGenderFilter(o.id)}>
              {o.label}
            </Chip>
          ))}
        </div>
        <div className="mb-1 mt-3 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Home realm</div>
        <div className="flex flex-wrap gap-x-1">
          <Chip selected={realmFilter === "all"} onClick={() => setRealmFilter("all")}>
            All realms
          </Chip>
          {REALM_TARGETS.map((r) => (
            <Chip key={r.id} selected={realmFilter === r.id} onClick={() => setRealmFilter(r.id)}>
              {r.name}
            </Chip>
          ))}
        </div>
      </Sheet>
    </div>
  );

  const rosterBody = openCompanion ? (
    <CompanionPage
      c={openCompanion}
      gameState={gameState}
      alignment={alignment}
      compMap={compMap}
      realmIndex={realmIndex}
      stones={stones}
      herbs={herbs}
      playerPower={playerPower}
      qiPillCount={qiPillCount}
      incenseCount={incenseCount}
      realmStatus={realmStatus}
      domainBenefitCooldowns={domainBenefitCooldowns}
      maidenQuests={maidenQuests}
      now={now}
      isActiveChat={activeChatId === openCompanion.id}
      tab={pageTab}
      onTab={setPageTab}
      onBack={() => setOpenId(null)}
      backLabel={pageBackLabel}
      onOpenChat={onOpenChat}
      onOpenFreeTalk={onOpenFreeTalk}
      onGiftPill={onGiftPill}
      onUseIncense={onUseIncense}
      onHeartPath={onHeartPath}
      onAdvanceRecruitQuest={onAdvanceRecruitQuest}
      onReapDomainBenefit={onReapDomainBenefit}
      onAdvanceMaidenQuest={onAdvanceMaidenQuest}
      onAdvanceCompanionBondQuest={onAdvanceCompanionBondQuest}
      dreams={dreams}
      onShareUnwritten={onShareUnwritten}
      onReplayTale={onReplayTale}
      onGoToCourt={onGoToCourt}
      onEquipCompanionGear={onEquipCompanionGear}
      onAutoEquipCompanion={onAutoEquipCompanion}
      onMendBond={onMendBond}
      onFundVenture={onFundVenture}
      onOpenVentures={onOpenVentures}
      onSpendTime={onSpendTime}
      onCloseness={onCloseness}
      onTriggerMilestone={onTriggerMilestone}
      onReplayMilestone={onReplayMilestone}
      onReplayJoint={onReplayJoint}
      onSpendUnwrittenNight={onSpendUnwrittenNight}
      onToggleFavoriteCompanion={onToggleFavoriteCompanion}
      onToggleInnerCircle={onToggleInnerCircle}
      onGiftItem={onGiftItem}
    />
  ) : (
    rosterList
  );

  return (
    <div>
      {/* Inside a companion page only the back link stays above her header (the section ribbon hid it ~100px down). */}
      {!(subTab === "roster" && openCompanion) && (
      <RibbonTabs<CompSubTab>
        tabs={[
          { id: "roster", label: "Roster", badge: unreadIds.length },
          { id: "stories", label: "Stories", badge: storiesWaiting(gameState, Date.now()) },
          { id: "pavilion", label: "Gatherings" },
          { id: "pulse", label: "Pulse", badge: unresolvedPulses },
        ].filter((t) => subTabOpen(gameState, "companions", t.id)) as { id: CompSubTab; label: string; badge?: number }[]}
        value={subTab}
        onChange={setSubTab}
        label="Companions sections"
      />
      )}

      <FadeSwitch switchKey={subTab} index={SUB_TABS.indexOf(subTab)}>
        {subTab === "roster" && (
          <FadeSwitch switchKey={openCompanion ? `page_${openCompanion.id}` : "list"} index={openCompanion ? 1 : 0}>
            {rosterBody}
          </FadeSwitch>
        )}

        {subTab === "stories" && (
          <div className="space-y-4">
            <TiesPanel game={gameState} />
            <UndertakingsPanel game={gameState} />
            <FavoursPanel game={gameState} />
            <ReignTalesPanel game={gameState} />
          </div>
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
          <PulseTab
            gameState={gameState}
            events={livingEvents}
            pairs={interRomancePairs}
            compMap={compMap}
            onGenerate={onGeneratePulse}
            onResolve={onResolvePulse}
            onAdvanceArc={onAdvancePairArc}
          />
        )}
      </FadeSwitch>
    </div>
  );
};
