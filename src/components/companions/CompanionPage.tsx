import { gearFightStats } from "../../game/martialEngine";
import { formalRankTitle } from "../../data/companionsRoster";
import { gearArtKey } from "../../game/gearArt";
import { formatDuration } from "../../data/timedActions";
import { levelForTier } from "../../game/combatMath";
import { RARITY_STYLE } from "../../data/craftingData";
import React, { useEffect, useRef, useState } from "react";
import { useSleek } from "../../utils/uiStyle";
import { Tag } from "../world/parts";
import { formatNum } from "../../utils/formatNum";
import { emitStatBurst, noteIncomingReward, useAnimatedNumber, type StatBurstKey } from "../RewardFlyOverlay";
import { sceneText } from "../ui/SceneText";
import { personalize } from "../../game/playerName";
import { Check, Crown, Heart, MessageSquare, Moon, Shield, Flame, Sparkles, Gift, Lock } from "lucide-react";
import {
  COMPANION_GIFT_CATALOG,
  CROPS,
  REALM_TARGETS,
  TailoredGiftKey,
  getCompanionArrivalInfo,
  getCompanionCourtingProfile,
  getCompanionLine,
  getCompanionMilestones,
  getCompanionRecruitSteps,
} from "../../data/gameData";
import { MAIDEN_QUESTLINES } from "../../data/skillsAndQuests";
import { courtReq, oathNeeds, oathStep } from "../../game/realmOath";
import { getCompanionBondQuest } from "../../data/storyQuests";
import { taleRestLabel, taleRestLeft, taleRestLine } from "../../game/taleRest";
import { DAILY_GIFT_LIMIT } from "../../game/engine";
import {
  RESOURCES,
  SCROLL_RECIPES,
  computeCompanionGearStats,
  getEffectiveGearStats,
  isCompanionFavoredGear,
} from "../../data/craftingData";
import { COMPANION_ART_SETS, LINGERIE_POSE_INDEX, getCharacterIllustrationSet, getDynamicCompanionOverviewArt } from "../../data/companionIllustrations";
import { preloadImages } from "../../game/imagePreload";
import type {
  AlignmentInfo,
  Companion,
  CropKey,
  EquipSlot,
  GameState,
  MilestoneSceneDef,
  ResourceKey,
  ScrollKey,
} from "../../types/game";
import { getCompanionPack } from "../../data/companions";
import { bondReadiness, getArrivalScene } from "../../data/guidedDialogue";
import { JourneyPanel } from "./JourneyPanel";
import { UnwrittenNightCard } from "./UnwrittenNightCard";
import { unwrittenNightFor, unwrittenNightWaiting } from "../../game/unwrittenNights";
import { SharedNightsPanel } from "./SharedNightsPanel";
import { CompanionBookTile } from "./CompanionBook";
import { DreamPanel } from "./DreamPanel";
import { UnwrittenPanel } from "./UnwrittenPanel";
import { unwrittenReady } from "../../game/unwritten";
import { XP_TABLE } from "../../data/skills/xp";
import { dateKey } from "../../game/socialClock";
import { showWhereToFind } from "../../data/itemSources";
import { WEDDING_BOND_SCENES, domainStage, getDomainCourtByCompanion } from "../../data/domains";
import { HALL_SIGNATURE_COMPANIONS, getCompanionHallFit } from "../../data/sectBuildings";
import { BUILDINGS } from "../../data/gameData";
import { dreamNeed, dreamProgress, dreamReady, getDream } from "../../game/dreams";
import { hasMetCompanion } from "../../data/companions/costars";
import { knownTastes } from "../../game/giftKnowledge";
import { MEND_TUNING, mendReady, mendSceneFor } from "../../game/consequences";
import { PatronagePanel } from "./PatronagePanel";
import { LivingPanel } from "./LivingPanel";
import { BondLadderPanel } from "./BondLadderPanel";
import { bondEntry } from "../../game/bondLadder";
import { INNER_CIRCLE_MAX } from "../../game/innerCircle";
import type { HangoutId } from "../../types/companionStory";
import type { ClosenessKind } from "../../game/livingTogether";
import { Prose } from "../journal/FateLedger";
import {
  BackLink,
  Button,
  EmptyState,
  FadeSwitch,
  InkIcon,
  ItemIcon,
  Panel,
  ProgressBar,
  RibbonTabs,
  focusRibbon,
  ScrollHeader,
  Seal,
  Sheet,
  Stagger,
  StatTile,
  cx,
} from "../ui";
import { rarityKey, wornByMap } from "../character/gear";
import {
  Collapse,
  GiftTile,
  InfoRow,
  Portrait,
  ReqChip,
  type ReqItem,
  getMilestoneGaps,
  giftCount,
  herbReqsMet,
  isMilestoneMet, TapClamp, BondIcon, bondTone } from "./shared";

export type CompanionPageTab = "stats" | "gifts" | "quests" | "gear" | "history";

export interface CompanionPageProps {
  c: Companion;
  gameState: GameState;
  alignment: AlignmentInfo;
  compMap: Map<string, Companion>;
  realmIndex: number;
  stones: number;
  herbs: Record<CropKey, number>;
  playerPower: number;
  qiPillCount: number;
  incenseCount: number;
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">;
  domainBenefitCooldowns: Record<string, number>;
  maidenQuests: Record<string, number>;
  now: number;
  isActiveChat: boolean;
  tab: CompanionPageTab;
  onTab: (tab: CompanionPageTab) => void;
  onBack: () => void;
  /** The back link's words ("Her hall" in the Realms tab). */
  backLabel?: string;
  onOpenChat: (companionId: string) => void;
  /** Free talk: typing freely, apart from the story (its own screen). */
  onOpenFreeTalk?: (companionId: string) => void;
  onGiftPill: (companionId: string) => void;
  onUseIncense: (companionId: string) => void;
  onMentorCompanion: (companionId: string, mode: "train" | "corrupt") => void;
  onAdvanceRecruitQuest: (companionId: string) => void;
  onReapDomainBenefit: (realmId: string) => void;
  onAdvanceMaidenQuest: (companionId: string) => void;
  onAdvanceCompanionBondQuest?: (companionId: string) => void;
  /** Open a realm's court (World › her realm › Her Court). */
  onGoToCourt?: (realmId: string) => void;
  /** Replay a finished chapter of her tale (its full-screen scene). */
  onReplayTale?: (companionId: string, stepIndex: number) => void;
  /** Her dream (game/dreams.ts). */
  dreams?: { onTell: (id: string) => void; onAdvance: (id: string) => void };
  /** Share the waiting step of their Unwritten arc (game/unwritten.ts). */
  onShareUnwritten?: (companionId: string, choice: number) => void;
  onEquipCompanionGear?: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  /** Equip her strongest weapon, robe and pendant from gear nobody else wears. */
  onAutoEquipCompanion?: (companionId: string) => void;
  /** Make amends with a strained companion (always possible). */
  onMendBond?: (companionId: string, optionIndex: number) => void;
  onFundVenture?: (companionId: string, answer?: import("../../types/patronage").TroubleChoice) => void;
  /** The Ventures ledger, where waiting deliveries are collected. */
  onOpenVentures?: () => void;
  onSpendTime?: (companionId: string, activity: HangoutId, optionIndex: number) => void;
  onCloseness?: (companionId: string, kind: ClosenessKind, optionIndex: number) => void;
  onTriggerMilestone?: (companionId: string, milestone: MilestoneSceneDef) => void;
  onReplayMilestone?: (companionId: string, milestone: MilestoneSceneDef) => void;
  /** Replay a shared night already lived. */
  onReplayJoint?: (jointId: string) => void;
  onSpendUnwrittenNight?: (companionId: string, answer: number) => void;
  onToggleFavoriteCompanion?: (companionId: string) => void;
  onToggleInnerCircle?: (companionId: string) => void;
  onGiftItem?: (companionId: string, giftKey: TailoredGiftKey) => void;
}

const COMP_SLOTS: EquipSlot[] = ["weapon", "armor", "treasure"];
const COMP_SLOT_LABEL: Partial<Record<EquipSlot, string>> = { weapon: "Weapon", armor: "Robe", treasure: "Relic" };
const SLOT_ICON: Partial<Record<EquipSlot, "weapon" | "robe" | "treasure">> = { weapon: "weapon", armor: "robe", treasure: "treasure" };

/** A companion's own page: header with Talk, then Stats / Gifts / Quests / Gear / History tabs. */
export const CompanionPage: React.FC<CompanionPageProps> = (p) => {
  const { c, gameState, alignment, compMap, realmStatus, stones, herbs, playerPower, qiPillCount, incenseCount } = p;
  const [gearSlot, setGearSlot] = useState<EquipSlot | null>(null);
  const sleek = useSleek();
  // What a gift, a pastime, incense or training just gave (playtest: there was no way of knowing): the gain
  // rises from what you tapped ("+3 ♥ Affection") while motes of its colour stream into her stat well, which
  // pops and counts up as they land (RewardFlyOverlay). It replaced a chip that sat over her stats.
  const prevStats = useRef<{ id: string; affection: number; trust: number; awe: number; level: number } | null>(null);
  useEffect(() => {
    const cur = { id: c.id, affection: c.affection, trust: c.trust, awe: c.awe, level: c.level };
    const before = prevStats.current;
    prevStats.current = cur;
    if (!before || before.id !== c.id) return;
    const stats: { key: StatBurstKey; amount: number; label: string }[] = [];
    if (cur.affection !== before.affection) stats.push({ key: "affection", amount: cur.affection - before.affection, label: c.gender === "male" ? "Brotherhood" : "Affection" });
    if (cur.trust !== before.trust) stats.push({ key: "trust", amount: cur.trust - before.trust, label: "Trust" });
    if (cur.awe !== before.awe) stats.push({ key: "awe", amount: cur.awe - before.awe, label: "Awe" });
    if (cur.level > before.level) stats.push({ key: "level", amount: cur.level - before.level, label: `Lv.${cur.level}` });
    if (!stats.length) return;
    // Her stat wells wait for the motes before counting up (only when they are on screen to receive them).
    stats.forEach((s, i) => {
      if (s.key !== "level" && s.amount > 0 && document.querySelector(`[data-reward-target="stat-${s.key}"]`)) noteIncomingReward(s.key, 120 + i * 140);
    });
    emitStatBurst(stats);
  }, [c.id, c.affection, c.trust, c.awe, c.level, c.gender]);
  const shownAffection = useAnimatedNumber(c.affection, 520, "affection");
  const shownTrust = useAnimatedNumber(c.trust, 520, "trust");
  const shownAwe = useAnimatedNumber(c.awe, 520, "awe");

  const court = getCompanionCourtingProfile(c, gameState);
  const art = getDynamicCompanionOverviewArt(c, gameState.chatHistory?.[c.id] ?? []);
  // "Talk" is the likely next tap: warm up her chat illustrations and backdrops so it opens ready.
  useEffect(() => {
    preloadImages([
      ...(COMPANION_ART_SETS[c.id] ?? []).filter((_, i) => i !== LINGERIE_POSE_INDEX),
      ...getCharacterIllustrationSet(c).map((v) => v.backdropUrl),
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c.id]);
  const rStatus = realmStatus[c.homeRealmId];
  const domainOpen = rStatus === "allied" || rStatus === "dominated";
  const homeRealm = REALM_TARGETS.find((r) => r.id === c.homeRealmId);
  const canTalk = (c.recruited && !c.staysInDomain) || Boolean(c.staysInDomain && domainOpen);
  const isFavorite = gameState.favoriteCompanionId === c.id;
  const arrivalInfo = getCompanionArrivalInfo(c, gameState.buildings, p.realmIndex, realmStatus, gameState.gateArrivals ?? {});
  const affLabel = c.gender === "male" ? "Brotherhood" : "Affection";
  const affShort = c.gender === "male" ? "Brotherhood" : "Aff";

  /* ---------- recruitment (gate visitors) */
  const recruitSteps = getCompanionRecruitSteps(c, realmStatus, gameState.storyFlags);
  const recruitStepIdx = gameState.recruitProgress[c.id] ?? 0;
  const currentRecruitStep = recruitSteps[recruitStepIdx];
  const recruitReqs: { label: string; met: boolean; item?: ReqItem }[] = [];
  if (currentRecruitStep) {
    if (currentRecruitStep.reqStones)
      recruitReqs.push({ label: `${currentRecruitStep.reqStones} Stones`, met: stones >= currentRecruitStep.reqStones });
    if (currentRecruitStep.reqPower)
      recruitReqs.push({ label: `${currentRecruitStep.reqPower} Power`, met: playerPower >= currentRecruitStep.reqPower });
    if (currentRecruitStep.reqPills)
      recruitReqs.push({ label: `${currentRecruitStep.reqPills} Qi Pill`, met: qiPillCount >= currentRecruitStep.reqPills, item: { kind: "pill", key: "qiPill" } });
    (Object.entries(currentRecruitStep.reqHerbs ?? {}) as [CropKey, number][]).forEach(([k, amt]) =>
      recruitReqs.push({ label: `${amt} ${CROPS[k].name}`, met: (herbs[k] ?? 0) >= amt, item: { kind: "crop", key: k } })
    );
  }
  const canAdvanceRecruit = currentRecruitStep
    ? (currentRecruitStep.reqStones === undefined || stones >= currentRecruitStep.reqStones) &&
      (currentRecruitStep.reqPower === undefined || playerPower >= currentRecruitStep.reqPower) &&
      (currentRecruitStep.reqPills === undefined || qiPillCount >= currentRecruitStep.reqPills) &&
      herbReqsMet(currentRecruitStep.reqHerbs, herbs)
    : false;

  /* ---------- realm maiden questline */
  const questDef = MAIDEN_QUESTLINES.find((q) => q.companionId === c.id);
  const questStage = p.maidenQuests[c.id] ?? 0;
  // The stage as it stands now (game/realmOath.ts): stones in step with income, her realm's offerings.
  const activeQuestStep = questDef && questStage < 3 ? oathStep(gameState, c.id, questStage) ?? null : null;
  const maidenReqs: { label: string; met: boolean; item?: ReqItem }[] = activeQuestStep ? oathNeeds(gameState, activeQuestStep, c.affection, playerPower) : [];
  // One step of her court quest per real day.
  const questDoneToday = gameState.maidenQuestDay?.[c.id] === dateKey();
  if (activeQuestStep && questDoneToday) maidenReqs.push({ label: "Tomorrow", met: false });
  const canAffordQuest = activeQuestStep
    ? !questDoneToday && maidenReqs.every((r) => r.met)
    : false;

  /* ---------- personal bond questline */
  const bondStage = gameState.companionQuests?.[c.id] ?? 0;
  const personalBondQuest = c.recruited ? getCompanionBondQuest(c, gameState) : null;
  /** What the current bond-quest step asks for (each with whether it is met). */
  const bondReqsFor = (step: NonNullable<ReturnType<typeof getCompanionBondQuest>>["steps"][number]) => {
    const forgedCount = Math.max(gameState.counters?.forged ?? 0, gameState.inventoryGear?.length ?? 0);
    const reqs: { label: string; met: boolean; item?: ReqItem; onFind?: () => void }[] = [
      { label: `${affShort} ${step.reqAffection}`, met: c.affection >= step.reqAffection },
    ];
    // The rest after her last chapter (game/taleRest.ts): only the start waits, the items can be gathered meanwhile.
    const rest = taleRestLabel(gameState, c.id);
    if (rest) reqs.unshift({ label: rest, met: false });
    if (step.reqTrust) reqs.push({ label: `Trust ${step.reqTrust}`, met: c.trust >= step.reqTrust });
    if (step.reqStones) reqs.push({ label: `${step.reqStones} Stones`, met: stones >= step.reqStones });
    if (step.reqPills) reqs.push({ label: `${step.reqPills} Qi Pill`, met: qiPillCount >= step.reqPills, item: { kind: "pill", key: "qiPill" } });
    if (step.reqIncense) reqs.push({ label: `${step.reqIncense} Velvet Lotus Incense`, met: incenseCount >= step.reqIncense, item: { kind: "pill", key: "lotusIncense" } });
    if (step.reqPower) reqs.push({ label: `${step.reqPower} Pwr`, met: playerPower >= step.reqPower });
    if (step.reqForgedCount) reqs.push({ label: `${step.reqForgedCount} Forged`, met: forgedCount >= step.reqForgedCount });
    (Object.entries(step.reqHerbs ?? {}) as [CropKey, number][]).forEach(([k, amt]) =>
      reqs.push({ label: `${amt} ${CROPS[k].name}`, met: (herbs[k] ?? 0) >= amt, onFind: () => showWhereToFind("crop", k, CROPS[k].name) })
    );
    (Object.entries(step.reqResources ?? {}) as [ResourceKey, number][]).forEach(([k, amt]) =>
      reqs.push({
        label: `${amt} ${RESOURCES[k].name}`,
        met: (gameState.resources?.[k] ?? 0) >= amt,
        onFind: () => showWhereToFind("resource", k, RESOURCES[k].name),
      })
    );
    (Object.entries(step.reqScrolls ?? {}) as [ScrollKey, number][]).forEach(([k, amt]) => {
      const sDef = SCROLL_RECIPES.find((sr) => sr.key === k);
      reqs.push({
        label: `${amt} ${sDef?.name ?? k}`,
        met: (gameState.scrolls?.[k] ?? 0) >= amt,
        onFind: () => showWhereToFind("scroll", k, sDef?.name ?? k),
      });
    });
    return reqs;
  };
  const hasAnyQuest =
    (!c.recruited && !c.staysInDomain && arrivalInfo.arrived && Boolean(currentRecruitStep)) ||
    Boolean(c.staysInDomain && questDef) ||
    Boolean(personalBondQuest && p.onAdvanceCompanionBondQuest && bondStage < personalBondQuest.steps.length);
  // The Quests tab lights up only when a step can be done right now (playtest: it glowed while the
  // requirements were still unmet, which read as a false alarm).
  const bondStep = personalBondQuest && bondStage < personalBondQuest.steps.length ? personalBondQuest.steps[bondStage] : null;
  // Her dream (game/dreams.ts): she is ready to tell it, or a chapter can be done now.
  const dreamP = dreamProgress(gameState, c.id);
  const dreamActionable =
    Boolean(p.dreams) &&
    c.recruited &&
    ((!dreamP.told && dreamReady(gameState, c)) || (Boolean(dreamP.told) && !dreamP.done && Boolean(dreamNeed(gameState, c.id, dreamP.step)?.ok)));
  const threadReady = Boolean(p.onShareUnwritten) && unwrittenReady(gameState, c) !== null;
  const questActionable =
    dreamActionable ||
    threadReady ||
    (!c.recruited && !c.staysInDomain && arrivalInfo.arrived && Boolean(currentRecruitStep) && canAdvanceRecruit) ||
    Boolean(c.staysInDomain && questDef && domainOpen && activeQuestStep && canAffordQuest) ||
    Boolean(bondStep && p.onAdvanceCompanionBondQuest && bondReqsFor(bondStep).every((r) => r.met));

  /* ---------- bond scenes */
  const milestones = getCompanionMilestones(c);
  const done = milestones.filter((m) => (c.completedMilestones ?? []).includes(m.id));
  const pending = milestones.filter(
    (m) => !(c.completedMilestones ?? []).includes(m.id) && !(m.elevationRank && c.formalRank)
  );
  const nextScene = pending.find((m) => isMilestoneMet(m, c, gameState, alignment)) ?? pending[0] ?? null;
  const milestoneReady = pending.some((m) => isMilestoneMet(m, c, gameState, alignment));

  const showGearTab = c.recruited && !c.staysInDomain && Boolean(p.onEquipCompanionGear);

  // Story first, then time together, the bond's numbers, gear and the record (playtest: the page felt messy,
  // with bond scenes under History and the day's pastimes above everything).
  const tabs: { id: CompanionPageTab; label: string; badge?: boolean }[] = [
    { id: "quests", label: "Story", badge: questActionable },
    { id: "gifts", label: "Together" },
    { id: "stats", label: "Bond", badge: canTalk && milestoneReady },
    ...(showGearTab ? [{ id: "gear" as const, label: "Gear" }] : []),
    { id: "history", label: "History" },
  ];
  const tab = !showGearTab && p.tab === "gear" ? "stats" : p.tab;
  const tabIndex = tabs.findIndex((t) => t.id === tab);

  // Her best sect hall at a glance (the header line), e.g. "Alchemy Hall S".
  const bestHall = (() => {
    if (!c.recruited || c.staysInDomain) return null;
    const fits = BUILDINGS.map((b) => ({ b, tier: getCompanionHallFit(c, b.id).tier }));
    const top = fits.find((x) => x.tier === "S") ?? fits.find((x) => x.tier === "A");
    const SHORT: Record<string, string> = {
      spirit_vein: "Spirit Vein",
      herb_terrace: "Herb Terrace",
      alchemy_hall: "Alchemy Hall",
      scripture_tower: "Scripture Tower",
      martial_arena: "Martial Arena",
      jade_pavilion: "Inner Pavilion",
      shadow_hall: "Shadow Hall",
      grand_gate: "Mountain Gate",
      artifact_forge: "Forge",
      talisman_pavilion: "Talisman Workshop",
      spirit_kitchen: "Spirit Kitchen",
    };
    return top ? `${SHORT[top.b.id] ?? top.b.name} ${top.tier}` : null;
  })();
  const pinned = (gameState.innerCircle ?? []).includes(c.id);
  const circleFull = (gameState.innerCircle ?? []).length >= INNER_CIRCLE_MAX;
  const pack = getCompanionPack(c.id);
  // Only people the player has met are named: the web of ties fills in as the sect grows.
  const met = (id: string) => hasMetCompanion(gameState, id);
  const likeNames = c.likes.filter(met).map((id) => compMap.get(id)?.name).filter(Boolean).join(", ");
  const dislikeNames = c.dislikes.filter(met).map((id) => compMap.get(id)?.name).filter(Boolean).join(", ");
  const sparkPartner = c.interRomance && met(c.interRomance.partnerId) ? compMap.get(c.interRomance.partnerId)?.name : null;
  const knownRelations = pack?.relations.filter((r) => met(r.id)) ?? [];
  const unknownRelations = (pack?.relations.length ?? 0) - knownRelations.length;

  /* ================================================================ tabs */

  const notJoined = (
    <Panel>
      {!c.recruited && !c.staysInDomain && !arrivalInfo.arrived ? (
        <EmptyState glyph="待" title="Not arrived yet" body={arrivalInfo.requirementHint} />
      ) : !c.recruited && !c.staysInDomain ? (
        <EmptyState
          glyph="緣"
          title="Waiting at your gate"
          body={getArrivalScene(c, gameState) ?? `Greet ${c.name} at the gate.`}
          action={
            <Button variant="primary" size="sm" onClick={() => { focusRibbon(); p.onTab("quests"); }}>
              Story ›
            </Button>
          }
        />
      ) : (
        <EmptyState glyph="域" title="Domain not open" body={c.recruitHint} />
      )}
    </Panel>
  );

  const statsTab = !canTalk ? (
    <Panel>
      <EmptyState
        glyph="緣"
        title="No bond yet"
        body={`Shown once ${c.gender === "male" ? "he joins" : "she joins"} or ${c.gender === "male" ? "his" : "her"} domain opens.`}
        action={
          <Button variant="ghost" size="sm" onClick={() => { focusRibbon(); p.onTab("quests"); }}>
            Story ›
          </Button>
        }
      />
    </Panel>
  ) : (
    <div className="space-y-4">
      {/* Which sect halls she suits as Hall Master (playtest: it was only visible inside each hall). */}
      {c.recruited && !c.staysInDomain && (() => {
        const fits = BUILDINGS.map((b) => ({ b, tier: getCompanionHallFit(c, b.id).tier, title: HALL_SIGNATURE_COMPANIONS[b.id]?.title }))
          .filter((x) => x.tier !== "B")
          .sort((a, b) => (a.tier === b.tier ? 0 : a.tier === "S" ? -1 : 1));
        const now = Object.entries(gameState.buildingMasters ?? {}).find(([, slot]) => slot?.companionId === c.id)?.[0];
        const nowName = now ? BUILDINGS.find((b) => b.id === now)?.name : undefined;
        return (
          <Panel>
            <ScrollHeader title="In the sect" meta={nowName ? `Oversees ${nowName}` : undefined} />
            {fits.length ? (
              <ul className="space-y-1">
                {fits.map((x) => (
                  <li key={x.b.id} className="flex items-center gap-2 text-[12.5px]">
                    <span className={cx("grid h-6 w-6 shrink-0 place-items-center rounded font-heading text-[12px] font-bold", x.tier === "S" ? "bg-gold/25 text-[#8a6418]" : "bg-jade/15 text-jade")}>
                      {x.tier}
                    </span>
                    <span className="min-w-0 flex-1 font-semibold text-ink">{x.b.name}</span>
                    {x.tier === "S" && x.title && <span className="shrink-0 text-[11px] italic text-ink-3">{x.title}</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[12.5px] text-ink-3">No standout hall</p>
            )}
            {!sleek && <p className="mt-2 text-[11px] leading-snug text-ink-3">S +55% · A +25% as Hall Master</p>}
          </Panel>
        );
      })()}
      <Panel>
        <ScrollHeader title="Bond" />
        {c.gender === "male" && (
          <p className="mb-3 text-[12.5px] text-ink-2">
            Sworn skill: <span className="font-semibold text-ink">{c.signatureSkill}</span>
          </p>
        )}
        {!c.strained && (
          <blockquote className="border-l-2 border-gold/60 pl-3 text-[13px] italic leading-relaxed text-ink-2">
            {getCompanionLine(c, alignment.type, gameState.storyFlags)}
          </blockquote>
        )}
      </Panel>

      <Panel>
        <ScrollHeader title={`Affinity Rank ${court.confidantRoman}`} meta={court.arcanaTitle} />
        {sleek ? (
          <>
            <div className="flex flex-wrap gap-1.5">
              <Tag>{court.dispositionStage}</Tag>
              <Tag tone="jade">{court.pacingHint}</Tag>
            </div>
            <TapClamp lines={2} className="mt-2 text-[12.5px] leading-relaxed text-ink-3">
              {court.dispositionDesc}
            </TapClamp>
          </>
        ) : (
          <>
            <p className="text-[12.5px] leading-relaxed text-ink-2">
              <strong className="text-ink">
                {court.archetypeLabel}: {court.dispositionStage}.
              </strong>{" "}
              {court.dispositionDesc}
            </p>
            <p className="mt-1.5 text-[12px] font-medium text-jade">{court.pacingHint}</p>
          </>
        )}
        <Collapse
          className="mt-1.5 border-t border-[color:var(--hairline)]"
          title={<span className="text-[13px]">Rank perks</span>}
          meta={`${court.activePerks.filter((x) => x.unlocked).length}/${court.activePerks.length}`}
        >
        <ul className="divide-y divide-[color:var(--hairline)]">
          {court.activePerks.map((perk) => (
            <li
              key={perk.rank}
              className={cx(
                "flex items-center gap-2 py-1.5 text-[12px]",
                perk.unlocked ? "font-semibold text-jade" : "text-ink-3"
              )}
            >
              {perk.unlocked ? (
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              )}
              <span>{perk.label}</span>
            </li>
          ))}
        </ul>
        </Collapse>
      </Panel>
    </div>
  );

  const giftQuota = gameState.companionGiftQuota?.[c.id];
  // Loved / liked marks only for gifts already tried with her.
  const tastes = knownTastes(gameState, c.id, court);
  const giftsUsedToday = giftQuota && giftQuota.day === gameState.day ? giftQuota.count : 0;
  const giftLimitReached = giftsUsedToday >= DAILY_GIFT_LIMIT;
  const mentorReady = p.realmIndex >= 2 || c.awe >= 40;
  const readiness = bondReadiness(c, gameState);
  // One Train / Corrupt session a day each (it was free and unlimited).
  const trainedToday = gameState.trainedOn?.[c.id] === dateKey();
  const cooldownSec = Math.max(0, Math.ceil(((p.domainBenefitCooldowns[c.homeRealmId] ?? 0) - p.now) / 1000));

  const giftsTab =
    !c.recruited && !(c.staysInDomain && domainOpen) ? (
      notJoined
    ) : (
      <div className="space-y-4">
        {p.onSpendTime && p.onCloseness && (
          <LivingPanel c={c} game={gameState} onSpendTime={p.onSpendTime} onCloseness={p.onCloseness} />
        )}
        {p.onGiftItem && (
          <Panel>
            <ScrollHeader
              title="Gifts"
              meta={
                <span className={giftLimitReached ? "text-vermilion" : "text-jade"}>
                  Today {giftsUsedToday}/{DAILY_GIFT_LIMIT}
                </span>
              }
            />
            {bondEntry(c.id)?.giftHint && (
              <p className="-mt-1 mb-1 text-[12px] italic leading-snug text-ink-2">{bondEntry(c.id)!.giftHint}</p>
            )}
            <p className="-mt-1 mb-2 text-[12px] leading-snug text-ink-3">
              {tastes.loved.length > 0 ? (
                <>
                  Loved:{" "}
                  <span className="font-semibold text-vermilion">
                    {tastes.loved.map((k) => COMPANION_GIFT_CATALOG.find((g) => g.key === k)?.shortName ?? k).join(", ")}
                  </span>
                  {" · "}
                </>
              ) : null}
              Give to learn {c.gender === "male" ? "his" : "her"} tastes
            </p>
            <Stagger className="grid grid-cols-4 gap-1.5">
              {COMPANION_GIFT_CATALOG.map((item) => {
                const count = giftCount(item.key, qiPillCount, incenseCount, herbs);
                const loved = tastes.loved.includes(item.key);
                return (
                  <GiftTile
                    key={item.key}
                    giftKey={item.key}
                    name={item.shortName}
                    count={count}
                    loved={loved}
                    liked={!loved && tastes.liked.includes(item.key)}
                    disabled={count <= 0 || giftLimitReached}
                    onGive={() => p.onGiftItem?.(c.id, item.key)}
                  />
                );
              })}
            </Stagger>
          </Panel>
        )}

        <Panel>
          <ScrollHeader title="Cultivation" />
          {/* The Qi Pill is given from Gifts when that panel shows (same daily limit; it was here twice). */}
          <div className={p.onGiftItem ? "grid-fill-3" : "grid grid-cols-2 gap-2"}>
            {!p.onGiftItem && (
              <Button
                variant="jade"
                size="sm"
                disabled={qiPillCount <= 0 || giftLimitReached}
                onClick={() => p.onGiftPill(c.id)}
                icon={<Gift className="h-4 w-4" />}
              >
                {giftLimitReached ? "Limit reached" : `Give Qi Pill · ${formatNum(qiPillCount)}`}
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              disabled={incenseCount <= 0}
              onClick={() => p.onUseIncense(c.id)}
              icon={<Sparkles className="h-4 w-4 text-[#593b8b]" />}
            >
              Incense ×{formatNum(incenseCount)}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={!mentorReady || trainedToday}
              onClick={() => p.onMentorCompanion(c.id, "train")}
              icon={<Shield className="h-4 w-4 text-jade" />}
            >
              {trainedToday ? "Trained today" : "Train"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={!mentorReady || trainedToday}
              onClick={() => p.onMentorCompanion(c.id, "corrupt")}
              icon={<Flame className="h-4 w-4 text-vermilion" />}
            >
              Truths
            </Button>
          </div>


          {c.staysInDomain && domainOpen && (
            <Button
              variant="gold"
              size="sm"
              block
              className="mt-3"
              disabled={cooldownSec > 0}
              onClick={() => p.onReapDomainBenefit(c.homeRealmId)}
              icon={<Sparkles className="h-4 w-4" />}
            >
              {cooldownSec > 0 ? `Tribute in ${formatDuration(cooldownSec * 1000)}` : `Reap ${c.domainBenefitLabel}`}
            </Button>
          )}
        </Panel>
      </div>
    );

  const taleTold = Boolean(personalBondQuest && bondStage >= personalBondQuest.steps.length);
  // Their thread (game/unwritten.ts): the turn from the Script's part to your side.
  const threadPanel = p.onShareUnwritten && (c.recruited || c.staysInDomain) ? <UnwrittenPanel key="unwritten-thread" game={gameState} c={c} onShare={p.onShareUnwritten} /> : null;
  const bondQuestPanel = (() => {
    if (!(c.recruited && p.onAdvanceCompanionBondQuest)) return null;
    const bondDef = getCompanionBondQuest(c, gameState);
    const total = bondDef.steps.length;
    const step = bondStage < total ? bondDef.steps[bondStage] : null;
    // The chapters already lived, to replay (their scene is no longer copied into her chat).
    const lived =
      bondStage > 0 && p.onReplayTale ? (
        <Collapse className="mt-2 border-t border-[color:var(--hairline)]" title={<span className="text-[13px]">Chapters</span>} meta={`${Math.min(bondStage, total)}`}>
          <ul className="divide-y divide-[color:var(--hairline)]">
            {bondDef.steps.slice(0, bondStage).map((st, i) => (
              <li key={st.id} className="flex items-center gap-2 py-1">
                <Check className="h-4 w-4 shrink-0 text-jade" aria-hidden="true" />
                <span className="min-w-0 flex-1 line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{st.title}</span>
                <Button variant="quiet" size="sm" onClick={() => p.onReplayTale?.(c.id, i)}>
                  Replay
                </Button>
              </li>
            ))}
          </ul>
        </Collapse>
      ) : null;
    if (!step) {
      return (
        <Panel>
          <ScrollHeader title={bondDef.title} meta={`${total}/${total}`} />
          <p className="flex items-center gap-1.5 text-[12.5px] font-semibold text-jade">
            <Check className="h-4 w-4" /> Tale told
          </p>
          {lived}
        </Panel>
      );
    }
    const reqs = bondReqsFor(step);
    // Which workshop the request belongs to (the same sorting as the workshops' Commissions lists).
    const workshop = step.reqScrolls
      ? "scriptorium"
      : step.reqForgedCount || step.reqResources
      ? "forge"
      : step.reqPills || step.reqIncense || step.reqHerbs
      ? "alchemy hall"
      : null;
    const canComplete = reqs.every((r) => r.met);
    const resting = taleRestLeft(gameState, c.id) > 0;
    return (
      // data-tale-step: a "Ready to fulfil · Open" link scrolls here (CompanionsView).
      <div data-tale-step="">
      <Panel>
        <ScrollHeader title={bondDef.title} meta={`${bondStage}/${total}`} />
        <ProgressBar value={bondStage / total} tone="gold" size="sm" label={`Chapter ${bondStage} of ${total}`} />
        {/* Only the chapter's title and what it needs: its story plays in full in the scene once it is done
            (playtest: reading it here first split the chapter in two). */}
        <h4 className="mt-3 font-heading text-[15px] font-bold text-ink">{step.title}</h4>
        {resting && <p className="mt-1 text-[12px] italic leading-snug text-ink-3">{taleRestLine(c, bondStage)}</p>}
        <div className="mt-2 flex flex-wrap gap-1">
          {reqs.map((r) => (
            <ReqChip key={r.label} {...r} />
          ))}
        </div>
        {sleek ? (
          <div className="mt-2 flex flex-wrap gap-1">
            <Tag tone="jade">+{step.rewardInsight} Insight</Tag>
            <Tag tone="jade">+{formatNum(step.rewardStones)} Stones</Tag>
            <Tag tone="vermilion">+{step.affGain} {affShort}</Tag>
            <Tag tone="jade">+{step.trustGain} Trust</Tag>
            {workshop && <Tag>Also in the {workshop}</Tag>}
          </div>
        ) : (
          <>
            {workshop && (
              <p className="mt-1.5 text-[11.5px] leading-snug text-ink-3">
                Also posted in the {workshop}
              </p>
            )}
            <p className="mt-2 text-[11.5px] font-medium tabular-nums text-jade">
              Reward: +{step.rewardInsight} Insight · +{step.rewardStones} Stones · +{step.affGain} {affShort} · +
              {step.trustGain} Trust
            </p>
          </>
        )}
        <Button fx={canComplete ? "shimmer" : undefined}
          variant={canComplete ? "gold" : "ghost"}
          size="md"
          block
          className="mt-3"
          disabled={!canComplete}
          onClick={() => p.onAdvanceCompanionBondQuest?.(c.id)}
        >
          {canComplete ? `Complete Chapter ${bondStage + 1}/${total}` : resting ? taleRestLabel(gameState, c.id) : "Not ready yet"}
        </Button>
        {lived}
      </Panel>
      </div>
    );
  })();

  // Her bond scenes, one list; once every scene is shared it folds away below her dream and tale.
  const bondScenesAllShared = !nextScene && milestones.length > 0 && done.length >= milestones.length;
  const bondScenesPanel = (
    <BondLadderPanel
          c={c}
          folded={bondScenesAllShared}
          scenes={milestones}
          onReplay={p.onReplayMilestone ? (ms) => p.onReplayMilestone?.(c.id, ms) : undefined}
          next={
            nextScene
              ? {
                  id: nextScene.id,
                  met: isMilestoneMet(nextScene, c, gameState, alignment),
                  gaps: getMilestoneGaps(nextScene, c, gameState, alignment),
                  label: nextScene.elevationRank ? `Share the moment & crown ${nextScene.elevationRank}` : "Share the moment",
                  ascend: Boolean(nextScene.elevationRank),
                  onShare: p.onTriggerMilestone ? () => p.onTriggerMilestone?.(c.id, nextScene) : undefined,
                }
              : null
          }
        />
  );

  const questsTab = (
    <div className="space-y-4">
      {/* Her story read back like a book, once there is a chapter to read. */}
      <CompanionBookTile c={c} game={gameState} />
      {!c.recruited && !c.staysInDomain && !arrivalInfo.arrived && (
        <Panel>
          <EmptyState glyph="待" title="Not arrived yet" body={arrivalInfo.requirementHint} />
        </Panel>
      )}

      {!c.recruited && !c.staysInDomain && arrivalInfo.arrived && currentRecruitStep && (
        <Panel animate>
          <ScrollHeader title="At the gate" meta={`Step ${recruitStepIdx + 1}/${recruitSteps.length}`} />
          <ol className="space-y-0">
            {recruitSteps.map((step, i) => {
              const state = i < recruitStepIdx ? "done" : i === recruitStepIdx ? "current" : "todo";
              return (
                <li key={i} className="relative flex gap-3 pb-3 last:pb-0">
                  {i < recruitSteps.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[13px] top-7 bottom-0 w-px bg-ink-2/25" />
                  )}
                  <Seal
                    glyph={state === "done" ? "成" : String(i + 1)}
                    tone={state === "done" ? "jade" : state === "current" ? "vermilion" : "muted"}
                    size={27}
                    className={state === "current" ? "" : "opacity-90"}
                  />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div
                      className={cx(
                        "font-heading text-[14.5px] font-bold leading-snug",
                        state === "current" ? "text-ink" : "text-ink-3"
                      )}
                    >
                      {step.title}
                    </div>
                    {state === "current" && (
                      <>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-ink-2">{step.desc}</p>
                        {step.dialogueLine && (
                          <p className="mt-2 border-l-2 border-gold/60 pl-2.5 text-[12.5px] italic leading-relaxed text-ink-2">
                            {step.dialogueLine}
                          </p>
                        )}
                        {recruitReqs.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {recruitReqs.map((r) => (
                              <ReqChip key={r.label} {...r} />
                            ))}
                          </div>
                        )}
                        <Button
                          variant="primary"
                          size="md"
                          block
                          className="mt-3"
                          disabled={!canAdvanceRecruit}
                          onClick={() => p.onAdvanceRecruitQuest(c.id)}
                        >
                          {recruitStepIdx + 1 >= recruitSteps.length
                            ? "Seal the Sect Oath"
                            : `Continue · step ${recruitStepIdx + 1}/${recruitSteps.length}`}
                        </Button>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </Panel>
      )}

      {c.staysInDomain && questDef && (
        <Panel>
          <ScrollHeader title={questDef.title} meta={`${questStage}/3`} />
          <ProgressBar value={questStage / 3} tone="violet" size="sm" label={`Stage ${questStage} of 3`} />
          {!domainOpen ? (
            <p className="mt-3 text-[12.5px] leading-relaxed text-ink-2">
              Ally with or subdue <strong className="text-ink">{homeRealm?.name}</strong> first · Expeditions
            </p>
          ) : activeQuestStep ? (
            <>
              {/* The title and what it needs, as her tale's chapter shows; the step's words fold to a line (a tap opens them). */}
              <h4 className="mt-3 font-heading text-[15px] font-bold text-ink">{activeQuestStep.title}</h4>
              <TapClamp lines={1} className="mt-0.5 text-[12px] leading-relaxed text-ink-3">{activeQuestStep.desc}</TapClamp>
              <div className="mt-2 flex flex-wrap gap-1">
                {maidenReqs.map((r) => (
                  <ReqChip key={r.label} {...r} />
                ))}
              </div>
              <p className="mt-2 text-[11.5px] font-medium text-jade">Reward: {activeQuestStep.rewardText}</p>
              <Button fx={canAffordQuest ? "shimmer" : undefined}
                variant={canAffordQuest ? "primary" : "ghost"}
                size="md"
                block
                className="mt-3"
                disabled={!canAffordQuest}
                onClick={() => p.onAdvanceMaidenQuest(c.id)}
              >
                {canAffordQuest ? `Complete Stage ${questStage + 1}/3` : "Not ready yet"}
              </Button>
            </>
          ) : (
            <>
              <p className="mt-3 flex items-center gap-1.5 text-[12.5px] font-semibold text-jade">
                <Check className="h-4 w-4" /> Sworn · the pact waits at Her Court ({homeRealm?.name})
              </p>
              {p.onGoToCourt && (
                <Button variant="gold" size="md" block className="mt-3" onClick={() => p.onGoToCourt?.(questDef.realmId)}>
                  To her court
                </Button>
              )}
            </>
          )}
        </Panel>
      )}

      {/* Story first (playtest): her tale's chapters, then her dream and her venture;
          a tale told in full drops below them. */}
      {threadReady && threadPanel}

      {!taleTold && bondQuestPanel}

      {!threadReady && threadPanel}

      {p.dreams && c.recruited && <DreamPanel game={gameState} c={c} now={Date.now()} onTell={p.dreams.onTell} onAdvance={p.dreams.onAdvance} />}

      {p.onFundVenture && (c.recruited || c.staysInDomain) && <PatronagePanel c={c} game={gameState} onFund={p.onFundVenture} onOpenVentures={p.onOpenVentures} />}

      {taleTold && bondQuestPanel}

      {!hasAnyQuest && (arrivalInfo.arrived || c.recruited || c.staysInDomain) && !(c.staysInDomain && questDef) && !bondQuestPanel && (
        <Panel>
          <EmptyState glyph="閒" title="Nothing open now" />
        </Panel>
      )}
      {/* Her story so far sits under the quests: the quest is what you act on. */}
      <JourneyPanel c={c} gameState={gameState} names={new Map([...compMap].map(([id, x]) => [id, x.name]))} />
    </div>
  );

  /* ---------- gear */
  const worn = wornByMap(gameState);
  const gearSlots = gameState.companionGear?.[c.id] ?? {};
  const gearBonuses = computeCompanionGearStats(c, gameState.companionGear ?? {}, gameState.inventoryGear ?? []);
  // How she grows (playtest: levels were hard to follow): her level, the bar of hunting XP to the next one,
  // what a level does and every way to raise one.
  const xpNow = c.combatXp ?? 0;
  const xpFrom = XP_TABLE[Math.min(c.level, XP_TABLE.length - 1)] ?? 0;
  const xpTo = XP_TABLE[Math.min(c.level + 1, XP_TABLE.length - 1)] ?? xpFrom;
  // Levels from training, expeditions or manuals can run ahead of her hunting XP; hunting then needs her XP to
  // reach the next level's mark, so the bar counts from zero in that case.
  const xpPct = xpTo <= 0 ? 1 : xpNow >= xpFrom && xpTo > xpFrom ? Math.min(1, (xpNow - xpFrom) / (xpTo - xpFrom)) : Math.min(1, xpNow / xpTo);
  const manuals = gameState.scrolls?.companionManual ?? 0;
  const growthPanel = (
    <Panel>
      <ScrollHeader title={`Level ${c.level}`} meta={`+${c.level * 28} Power`} />
      <ProgressBar value={xpPct} tone="jade" size="sm" label={`${c.name}'s hunting XP`} />
      <p className="mt-1 text-[11px] tabular-nums text-ink-3">
        {`${formatNum(Math.max(0, xpTo - xpNow))} hunting XP to Lv.${c.level + 1}`}
      </p>
      {!sleek && <ul className="mt-2 space-y-1 text-[12px] leading-snug text-ink-2">
        <li><b className="text-ink">Hunt</b> in your party: XP per kill</li>
        <li><b className="text-ink">Train</b> (Together): 1 level a day{trainedToday ? " · done today" : ""}</li>
        <li><b className="text-ink">Expeditions</b>: 1 level on return</li>
        <li><b className="text-ink">Martial Arena</b>: 1 to 3 levels for pills and materials</li>
        <li><b className="text-ink">Companion Manual</b> (Talisman Workshop): 1 level each{manuals ? ` · ${manuals} owned` : ""}</li>
      </ul>}
      {sleek ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Tag>Hunt</Tag>
          <Tag tone={trainedToday ? "jade" : "ink"}>Train{trainedToday ? " ✓" : ""}</Tag>
          <Tag>Expeditions</Tag>
          <Tag>Arena</Tag>
          <Tag>Manual{manuals ? ` ×${manuals}` : ""}</Tag>
        </div>
      ) : (
        <p className="mt-2 border-t border-[color:var(--hairline)] pt-2 text-[11px] leading-snug text-ink-3">
          Per level: +28 Power · +14% Hall Master bonus (to Lv.21) · faster overseeing (to Lv.25)
        </p>
      )}
    </Panel>
  );
  const gearTab = (
    <div className="space-y-4">
    {growthPanel}
    <Panel>
      <ScrollHeader
        title="Gear"
        meta={
          <span className="text-jade">
            +{gearBonuses.power} Pwr{gearBonuses.favoredCount > 0 ? ` · ${gearBonuses.favoredCount} favoured` : ""}
          </span>
        }
      />
      <div className="grid grid-cols-3 gap-2">
        {COMP_SLOTS.map((slot) => {
          const uid = gearSlots[slot];
          const item = uid ? (gameState.inventoryGear ?? []).find((g) => g.uid === uid) ?? null : null;
          const fav = item ? isCompanionFavoredGear(c, item) : false;
          return (
            <button
              key={slot}
              type="button"
              onClick={() => setGearSlot(slot)}
              aria-label={`${c.name} ${COMP_SLOT_LABEL[slot]}: ${item ? item.name : "empty"}`}
              className={cx(
                "pressable flex min-w-0 flex-col items-center rounded-lg p-1.5 text-center",
                item ? "border bg-paper-4" : "border-[1.5px] border-dashed border-ink-2/35 bg-paper-4/70"
              )}
              // The slot itself carries the piece's rarity (as on your own Hero page); the piece sits in it bare, with
              // no tile of its own (playtest: a square within the square looked unfinished).
              style={
                item
                  ? {
                      borderColor: RARITY_STYLE[item.rarity]?.border,
                      background: `radial-gradient(circle at 50% 42%, ${RARITY_STYLE[item.rarity]?.border}44, transparent 72%), var(--paper-4)`,
                      boxShadow: `inset 0 -3px 0 ${RARITY_STYLE[item.rarity]?.border}`,
                    }
                  : undefined
              }
            >
              {item ? (
                <ItemIcon
                  kind="gear"
                  itemKey={slot}
                  artKey={gearArtKey(item)}
                  bare
                  className="aspect-square w-full"
                  marker={fav ? <Seal glyph="愛" tone="vermilion" size={18} label="Favoured" /> : undefined}
                />
              ) : (
                <span className="grid aspect-square w-full place-items-center">
                  <InkIcon name={SLOT_ICON[slot] ?? "treasure"} size={26} className="text-ink-3" />
                </span>
              )}
              <span className={cx("mt-1 w-full truncate text-[11px] font-semibold", item ? "text-ink" : "text-ink-3")}>
                {item ? item.name : `+ ${COMP_SLOT_LABEL[slot]}`}
              </span>
              {item && (
                <span className="text-[10.5px] font-semibold tabular-nums text-jade">
                  +{getEffectiveGearStats(item).power} Pwr
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-2.5 text-[11.5px] text-ink-3">Favoured (愛) +15%</p>
      {(() => {
        // What the weapon does in a duel (martialEngine.companionWeaponAttack): their blow is their level and this.
        const wUid = gearSlots.weapon;
        const w = wUid ? (gameState.inventoryGear ?? []).find((g) => g.uid === wUid) : undefined;
        const his = c.gender === "male" ? "his" : "her";
        const needs = w ? levelForTier(w.tier ?? 1) : 0;
        const line = !w
          ? `Duels: bare-handed, well below full strength · needs a weapon of ${his} level`
          : needs > c.level
          ? `${w.name} needs Lv.${needs} · bare-handed in duels until then`
          : `Duels: +${gearFightStats(w).attack} Atk with ${w.name}`;
        return <p className="mt-1 text-[11.5px] text-ink-3">{line}</p>;
      })()}
      {p.onAutoEquipCompanion && (
        <Button variant="gold" size="sm" block className="mt-2.5" onClick={() => p.onAutoEquipCompanion?.(c.id)}>
          Equip best gear
        </Button>
      )}
    </Panel>
    </div>
  );

  const gearCandidates = gearSlot
    ? (gameState.inventoryGear ?? [])
        .filter((g) => g.slot === gearSlot)
        .sort((a, b) => getEffectiveGearStats(b).power - getEffectiveGearStats(a).power)
    : [];

  /* ---------- history */
  // Times she sought you out: answered visit cards, plus the ones older saves filed in her chat.
  const visits = [
    ...(gameState.chatHistory?.[c.id] ?? []).filter((m) => m.isProactive).map((m) => ({ text: m.text, thought: m.innerThought, at: m.timestamp })),
    ...(gameState.visitLog?.[c.id] ?? []),
  ]
    .sort((a, b) => b.at - a.at)
    .slice(0, 12);
  const historyTab = (
    <div className="space-y-4">
      {visits.length > 0 && (
        <Panel>
          <ScrollHeader title="Visits" meta={`${visits.length} · ${(gameState.chatHistory[c.id] ?? []).length} messages`} />
          <ul className="divide-y divide-[color:var(--hairline)]">
            {visits.map((v) => (
              <li key={v.at} className="py-2">
                <p className="text-[11px] text-ink-3">{new Date(v.at).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-ink-2">
                  {/* Some visits were stored as bare speech (the Walk's invitations): quote them like the rest. */}
                  {sceneText(/[“*]/.test(v.text) ? personalize(v.text) : `“${personalize(v.text).trim()}”`, "text-ink-3")}
                </p>
                {v.thought && <p className="mt-1 text-[12px] italic text-[#6a4a8a]">{personalize(v.thought)}</p>}
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <Panel>
        <Collapse title={`About ${c.name}`}>
          <div className="divide-y divide-[color:var(--hairline)]">
            {pack && (
              <InfoRow label="Age" tone="text-ink-3">
                {pack.ageText}
              </InfoRow>
            )}
            <InfoRow label="Story">{c.bio}</InfoRow>
            {c.personalityTags && c.personalityTags.length > 0 && (
              <InfoRow label="Temperament" tone="text-[#593b8b]">
                {c.personalityTags.join(" · ")}
              </InfoRow>
            )}
            {c.backstory && <InfoRow label="Origin">{c.backstory}</InfoRow>}
            {c.favoriteThings && c.favoriteThings.length > 0 && (
              <InfoRow label="Favourites" tone="text-jade">
                {c.favoriteThings.join(" · ")}
              </InfoRow>
            )}
            {(tastes.loved.length > 0 || tastes.liked.length > 0) && (
              <InfoRow label="Known gifts" tone="text-vermilion">
                {[
                  ...tastes.loved.map((k) => `${COMPANION_GIFT_CATALOG.find((g) => g.key === k)?.shortName ?? k} (loved)`),
                  ...tastes.liked.map((k) => `${COMPANION_GIFT_CATALOG.find((g) => g.key === k)?.shortName ?? k} (liked)`),
                ].join(" · ")}
              </InfoRow>
            )}
            {c.petPeeves && c.petPeeves.length > 0 && (
              <InfoRow label="Pet peeves" tone="text-vermilion">
                {c.petPeeves.join(" · ")}
              </InfoRow>
            )}
            {c.spicyQuirk && (
              <InfoRow label="Intimate quirk" tone="text-[#593b8b]">
                <span className="italic">{c.spicyQuirk}</span>
              </InfoRow>
            )}
            {knownRelations.length > 0 && (
              <InfoRow label="Bonds & rivalries" tone="text-jade">
                <ul className="space-y-0.5">
                  {knownRelations.map((r) => (
                    <li key={r.id}>
                      <b className="text-ink">{compMap.get(r.id)?.name ?? r.id}</b> · {r.note}
                    </li>
                  ))}
                  {unknownRelations > 0 && (
                    <li className="italic text-ink-3">
                      {unknownRelations === 1 ? "One more" : `${unknownRelations} more`}, not yet met
                    </li>
                  )}
                </ul>
              </InfoRow>
            )}
            {!pack && likeNames && (
              <InfoRow label="Allies" tone="text-jade">
                {likeNames}
              </InfoRow>
            )}
            {!pack && dislikeNames && (
              <InfoRow label="Rivals" tone="text-vermilion">
                {dislikeNames}
              </InfoRow>
            )}
            {sparkPartner && c.interRomance && c.gender === "female" && (
              <InfoRow label={`Pillow-sister bond · ${sparkPartner}`} tone="text-[#593b8b]">
                {c.interRomance.note}
              </InfoRow>
            )}
          </div>
        </Collapse>
      </Panel>
    </div>
  );

  // The one thing to do with her now, first come first: a bond scene, a questline step, her dream, her tale.
  const toStory = () => {
    focusRibbon();
    p.onTab("quests");
  };
  const nextWithHer: { text: string; cta: string; act: () => void } | null = (() => {
    if (canTalk && nextScene && isMilestoneMet(nextScene, c, gameState, alignment) && p.onTriggerMilestone)
      return { text: `Bond scene: ${nextScene.title}`, cta: "Share it", act: () => p.onTriggerMilestone?.(c.id, nextScene) };
    if (!c.recruited && !c.staysInDomain && arrivalInfo.arrived && currentRecruitStep && canAdvanceRecruit)
      return { text: `At the gate: ${currentRecruitStep.title}`, cta: "Go on", act: toStory };
    if (c.staysInDomain && questDef && domainOpen && activeQuestStep && canAffordQuest)
      return { text: `${questDef.title}: ${activeQuestStep.title}`, cta: "Go on", act: toStory };
    // A realm sovereign: her pact or wedding is ready at her court, or her dream needs you there in person.
    const court = getDomainCourtByCompanion(c.id);
    if (court && p.onGoToCourt) {
      const stage = domainStage(gameState, court.realmId);
      const goCourt = () => p.onGoToCourt?.(court.realmId);
      const ready = (r: { affection: number; trust: number; stones: number; resources?: Partial<Record<string, number>>; pills?: Partial<Record<string, number>> }, scenes = 0) =>
        (c.completedMilestones?.length ?? 0) >= scenes &&
        c.affection >= r.affection &&
        c.trust >= r.trust &&
        gameState.stones >= r.stones &&
        Object.entries(r.resources ?? {}).every(([k, n]) => ((gameState.resources as Record<string, number>)[k] ?? 0) >= (n ?? 0)) &&
        Object.entries(r.pills ?? {}).every(([k, n]) => ((gameState.pills as Record<string, number>)[k] ?? 0) >= (n ?? 0));
      if (stage === "sworn" && ready(courtReq(gameState, court, "pact"))) return { text: `${court.courtName}: pact ready`, cta: "Her court", act: goCourt };
      if (stage === "pact" && ready(courtReq(gameState, court, "wedding"), WEDDING_BOND_SCENES)) return { text: `${court.courtName}: wedding ready`, cta: "Her court", act: goCourt };
      if (dreamP.told && !dreamP.done && c.recruited) {
        const n = dreamNeed(gameState, c.id, dreamP.step);
        const step = getDream(c.id)?.steps[dreamP.step];
        if (n && step && n.kind === "court" && n.waitMs === 0 && !n.ok)
          return { text: `${step.title}: she needs you at ${court.courtName}`, cta: "Her court", act: goCourt };
      }
    }
    if (dreamActionable) {
      const d = getDream(c.id);
      return {
        text: dreamP.told ? `${d?.title ?? "Her dream"}: next chapter` : `${c.name} has something to tell you`,
        cta: dreamP.told ? "Help her" : "Listen",
        act: toStory,
      };
    }
    if (bondStep && p.onAdvanceCompanionBondQuest && bondReqsFor(bondStep).every((r) => r.met))
      return { text: `${c.gender === "male" ? "His" : "Her"} tale: ${bondStep.title}`, cta: "Go on", act: toStory };
    // Her Unwritten night waits (game/unwrittenNights.ts): its card sits on Stats.
    if (unwrittenNightWaiting(gameState, c))
      return { text: `Unwritten night: ${unwrittenNightFor(c)?.title ?? ""}`, cta: "Open", act: () => { focusRibbon(); p.onTab("stats"); } };
    return null;
  })();

  const nightWaits = unwrittenNightWaiting(gameState, c);
  const nightCard = c.gender === "female" && c.recruited ? <UnwrittenNightCard c={c} game={gameState} onSpend={p.onSpendUnwrittenNight} /> : null;
  const body =
    tab === "stats"
      ? (
          // Her bond scenes and shared nights sit with the bond's numbers (owner, Dec 2026): Story keeps the book,
          // her tale, dream and venture.
          <div className="space-y-4">
            {/* Her Unwritten night waiting comes first; otherwise it sits with the shared nights. */}
            {nightWaits && nightCard}
            {canTalk && !bondScenesAllShared && bondScenesPanel}
            {!nightWaits && nightCard}
            {c.gender === "female" && c.recruited && <SharedNightsPanel c={c} game={gameState} onReplay={p.onReplayJoint} />}
            {statsTab}
            {canTalk && bondScenesAllShared && bondScenesPanel}
          </div>
        )
      : tab === "gifts"
      ? giftsTab
      : tab === "quests"
      ? questsTab
      : tab === "gear"
      ? gearTab
      : historyTab;

  return (
    <div className="space-y-4">
      <BackLink label={p.backLabel ?? "All companions"} onClick={p.onBack} aria-label={`Back to ${(p.backLabel ?? "all companions").toLowerCase()}`} />

      <Panel animate padding="none" className={cx(p.isActiveChat && "ring-2 ring-vermilion/55")}>
        <div className="flex gap-3.5 p-3.5">
          <Portrait
            c={c}
            src={art.portraitUrl}
            alt={`${c.name} (${art.moodLabel})`}
            className="h-[128px] w-[96px] border border-[color:var(--thread)] bg-paper-4 shadow-[0_3px_10px_rgba(20,20,30,0.25)]"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start gap-1">
              <h2 className="min-w-0 flex-1 font-heading text-[20px] font-extrabold leading-tight text-ink">{c.name}</h2>
              {/* Pin and Crown as small toggles by her name (they used to fill a row of their own). */}
              {canTalk && p.onToggleInnerCircle && c.recruited && (
                <button
                  type="button"
                  onClick={() => p.onToggleInnerCircle?.(c.id)}
                  disabled={!pinned && circleFull}
                  aria-pressed={pinned}
                  aria-label={pinned ? "In your Inner Circle (tap to unpin)" : "Pin to your Inner Circle"}
                  title={
                    pinned
                      ? "Inner Circle · seeks you out and writes first"
                      : circleFull
                      ? `Inner Circle full (${INNER_CIRCLE_MAX})`
                      : `Pin to Inner Circle (up to ${INNER_CIRCLE_MAX})`
                  }
                  className={cx(
                    "pressable -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full disabled:opacity-40",
                    pinned ? "bg-jade/15 text-jade" : "text-ink-3 hover:bg-paper-4"
                  )}
                >
                  <Heart className={cx("h-[18px] w-[18px]", pinned && "fill-current")} />
                </button>
              )}
              {canTalk && c.gender === "female" && p.onToggleFavoriteCompanion && (
                <button
                  type="button"
                  onClick={() => p.onToggleFavoriteCompanion?.(c.id)}
                  aria-pressed={isFavorite}
                  aria-label={isFavorite ? "Your crowned favourite (tap to uncrown)" : "Crown as your favourite"}
                  title="Crown as favourite · +16% Qi · +85 Power · +0.8 Stones/s"
                  className={cx(
                    "pressable -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full",
                    isFavorite ? "bg-gold/20 text-[#8a6418]" : "text-ink-3 hover:bg-paper-4"
                  )}
                >
                  <Crown className="h-[18px] w-[18px]" />
                </button>
              )}
              {!canTalk && isFavorite && <Seal glyph="后" size={24} label="Crowned Favourite" stamp />}
            </div>
            <p className="mt-1 line-clamp-2 text-[12.5px] font-semibold leading-snug text-gold">{c.title}</p>
            {/* One line each: her rank in court on its own, so the facts never wrap a lone word (audit). */}
            <p className="mt-0.5 truncate text-[11.5px] leading-snug text-ink-3">
              Lv.{c.level} · {c.combatRole}
              {bestHall ? <span className="font-semibold text-[#8a6418]"> · {bestHall}</span> : null}
            </p>
            {c.formalRank ? <p className="truncate text-[11.5px] font-semibold leading-snug text-jade">{formalRankTitle(c)}</p> : null}
            {!sleek && (
            <div className="mt-2 flex items-center gap-1.5">
              <BondIcon c={c} className={cx("h-3.5 w-3.5", c.gender === "male" ? "text-jade" : "text-vermilion")} />
              <ProgressBar value={court.hearts / 10} tone={bondTone(c)} size="sm" label={`${court.hearts} of 10 hearts`} />
              <span className={cx("shrink-0 text-[11.5px] font-bold tabular-nums", c.gender === "male" ? "text-jade" : "text-vermilion")}>{court.hearts}/10</span>
            </div>
            )}
            {sleek ? (
              /* Sleek: hearts as one pill beside her stage; the Affection tile below holds the number (audit: shown twice). */
              <div className="mt-2 flex flex-wrap gap-1">
                <Tag tone={bondTone(c)}>
                  <BondIcon c={c} className="h-3 w-3" />
                  <span aria-label={`${court.hearts} of 10 hearts`}>{court.hearts}/10</span>
                </Tag>
                <Tag>{court.dispositionStage}</Tag>
                {readiness.rawHearts > readiness.hearts && (
                  <Tag tone="gold">Tale {["I", "II", "III", "IV", "V"][Math.min(4, readiness.questStage)]}</Tag>
                )}
              </div>
            ) : (
            <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-ink-2">
              {court.archetypeLabel}: <span className="font-semibold text-ink">{court.dispositionStage}</span>
            </p>
            )}
            {/* Hearts wait on her tale (3 before it, 5/7/8 after each chapter, 10 once told): say so when that is
                what holds them back, or 95 Affection beside 3/10 hearts reads as a contradiction (playtest). */}
            {!sleek && readiness.rawHearts > readiness.hearts && (
              <p className="mt-0.5 text-[11px] leading-snug text-ink-3">
                {c.gender === "male" ? "His" : "Her"} tale holds the next {readiness.rawHearts - readiness.hearts === 1 ? "heart" : "hearts"} · Tale {["I", "II", "III", "IV", "V"][Math.min(4, readiness.questStage)]}
              </p>
            )}
          </div>
        </div>

        {canTalk && (
          <>
            <div className={cx("grid gap-1.5 px-3.5", c.gender === "female" ? "grid-cols-4" : "grid-cols-3")}>
              <StatTile label={affLabel} value={shownAffection} tone="vermilion" rootProps={{ "data-reward-target": "stat-affection" }} />
              <StatTile label="Trust" value={shownTrust} tone="jade" rootProps={{ "data-reward-target": "stat-trust" }} />
              <StatTile label="Awe" value={shownAwe} tone="gold" rootProps={{ "data-reward-target": "stat-awe" }} />
              {c.gender === "female" && <StatTile label="Jealousy" value={c.jealousy} />}
            </div>
            {/* Talk (used most) and Free talk side by side. */}
            <div className="flex gap-2 p-3.5 pt-3">
              <Button
                variant="primary"
                size="md"
                className="flex-[2]"
                onClick={() => p.onOpenChat(c.id)}
                icon={<MessageSquare className="h-4 w-4" />}
              >
                {c.staysInDomain ? "Visit & Talk" : "Talk"}
                {milestoneReady && (
                  <span className="rounded-full bg-[#fffaf2] px-2 py-0.5 text-[10px] font-bold text-vermilion">Scene ready</span>
                )}
              </Button>
              {p.onOpenFreeTalk && (
                <Button
                  variant="ghost"
                  size="md"
                  className="flex-1"
                  onClick={() => p.onOpenFreeTalk?.(c.id)}
                  title="Free talk, away from the story"
                  icon={<Sparkles className="h-4 w-4 text-[#593b8b]" />}
                >
                  Free talk
                </Button>
              )}
            </div>
          </>
        )}
        {!canTalk && <div className="h-0.5" />}
      </Panel>

      {/* Only what acts at once or elsewhere (a bond scene, her court): steps of her tale sit on the Story tab, which
          wears a dot when one is ready (audit: the card repeated the chapter). */}
      {nextWithHer && nextWithHer.act !== toStory && (
        <Panel animate className={cx(!sleek && "border-l-4 border-gold")}>
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className={cx("text-gold", sleek ? "text-[11.5px] font-semibold" : "text-[10.5px] font-bold uppercase tracking-[0.1em]")}>Next up</p>
              <p className="mt-0.5 text-[13px] font-semibold leading-snug text-ink">{nextWithHer.text}</p>
            </div>
            {sleek ? (
              <Button variant="ghost" size="sm" className="shrink-0 !text-gold" onClick={nextWithHer.act}>
                {nextWithHer.cta}
              </Button>
            ) : (
              <Button variant="gold" size="sm" className="shrink-0" fx="shimmer" onClick={nextWithHer.act}>
                {nextWithHer.cta}
              </Button>
            )}
          </div>
        </Panel>
      )}

      {c.strained && p.onMendBond && <MendBanner c={c} day={gameState.day} onMend={(i) => p.onMendBond?.(c.id, i)} />}

      <RibbonTabs<CompanionPageTab>
        tabs={tabs}
        value={tab}
        onChange={p.onTab}
        label={`${c.name} pages`}
      />

      <FadeSwitch switchKey={tab} index={tabIndex}>
        {body}
      </FadeSwitch>

      <Sheet
        open={gearSlot !== null}
        onClose={() => setGearSlot(null)}
        title={gearSlot ? `${COMP_SLOT_LABEL[gearSlot]} for ${c.name}` : ""}
        subtitle="Favoured (愛) +15%"
      >
        {gearSlot &&
          (gearCandidates.length === 0 ? (
            <EmptyState
              glyph="鍛"
              title={`No ${(COMP_SLOT_LABEL[gearSlot] ?? "gear").toLowerCase()} yet`}
              body="From the Artifact Forge or the Secret Groves"
            />
          ) : (
            <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
              {gearCandidates.map((g) => {
                const mine = gearSlots[gearSlot] === g.uid;
                const holder = worn.get(g.uid);
                const fav = isCompanionFavoredGear(c, g);
                return (
                  <li key={g.uid} className="flex items-center gap-2.5 py-2">
                    <ItemIcon
                      kind="gear"
                      itemKey={g.slot}
                      artKey={gearArtKey(g)}
                      size={44}
                      rarity={g.rarity}
                      marker={fav ? <Seal glyph="愛" tone="vermilion" size={16} label="Favoured" /> : undefined}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
                        {g.name}
                        {g.temperLevel > 0 ? ` +${g.temperLevel}` : ""}
                      </div>
                      <div className="rarity-text truncate text-[11px] font-semibold" data-rarity={rarityKey(g.rarity)}>
                        {g.rarity} · +{getEffectiveGearStats(g).power} Pwr
                        {holder && !mine ? <span className="font-normal text-ink-3"> · worn by {holder.holder}</span> : null}
                      </div>
                    </div>
                    {mine ? (
                      <Button variant="ghost" size="sm" onClick={() => p.onEquipCompanionGear?.(c.id, gearSlot, null)}>
                        Unequip
                      </Button>
                    ) : (
                      <Button variant="jade" size="sm" onClick={() => p.onEquipCompanionGear?.(c.id, gearSlot, g.uid)}>
                        Equip
                      </Button>
                    )}
                  </li>
                );
              })}
            </Stagger>
          ))}
      </Sheet>
    </div>
  );
};

/** A strained bond: what hurt her, and how to win her back over a few days (always possible). */
const MendBanner: React.FC<{ c: Companion; day: number; onMend: (optionIndex: number) => void }> = ({ c, day, onMend }) => {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const scene = mendSceneFor(c);
  const s = c.strained;
  // The bond mends when you close the scene, so her reply stays on screen.
  const close = () => {
    setOpen(false);
    if (picked !== null) onMend(picked);
    setPicked(null);
  };
  if (!s) return null;
  const need = s.need ?? MEND_TUNING.baseNeed;
  const progress = Math.min(need, s.progress ?? 0);
  const ready = mendReady(c);
  const today = s.date === dateKey();
  const checks = [
    { label: `Gifts today ${today ? s.giftsToday ?? 0 : 0}/${MEND_TUNING.giftsPerDay}`, done: today && (s.giftsToday ?? 0) >= MEND_TUNING.giftsPerDay },
    { label: "Talked today", done: today && Boolean(s.talkedToday) },
    { label: "A gathering together", done: today && Boolean(s.gatheredToday) },
  ];
  return (
    <Panel className="border-l-4 border-vermilion">
      {/* A fact line, a bar and today's three ways; what hurt her folds to one line (tap to read it). */}
      <div className="flex items-center gap-2.5">
        <Seal glyph="隙" tone="vermilion" size={30} />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2 text-[13px] font-bold text-vermilion">
            <span>{ready ? "Ready to mend" : "Strained"}</span>
            <span className="text-[11.5px] font-semibold tabular-nums text-ink-3">
              {progress}/{need}
            </span>
          </div>
          <ProgressBar value={progress / need} tone={ready ? "jade" : "vermilion"} size="sm" label="Mending" className="mt-1" />
        </div>
      </div>
      <TapClamp lines={1} className="mt-2 text-[12px] leading-snug text-ink-2">
        {sceneText(s.line.replace(/\n+/g, " "), "text-ink-3")}
      </TapClamp>
      {!ready && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {checks.map((ch) => (
            <ReqChip key={ch.label} label={ch.label} met={ch.done} />
          ))}
        </div>
      )}
      {/* Only once she's ready: a greyed "keep showing up" button said nothing the chips don't. */}
      {ready && (
        <Button
          variant="primary"
          fx="shimmer"
          size="sm"
          block
          className="mt-2.5"
          onClick={() => {
            setReply(null);
            setOpen(true);
          }}
        >
          Make amends
        </Button>
      )}
      <Sheet open={open} onClose={close} title="Making amends">
        <div className="space-y-4">
          <Prose text={scene.opening} />
          {reply ? (
            <>
              <Prose text={reply} />
              <Button variant="jade" block onClick={close}>
                Close
              </Button>
            </>
          ) : (
            <div className="space-y-2">
              {scene.options.map((o, i) => (
                <Button
                  key={i}
                  variant="ghost"
                  block
                  className="!h-auto !min-h-[44px] whitespace-normal py-2"
                  onClick={() => {
                    setReply(o.reply);
                    setPicked(i);
                  }}
                >
                  {o.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </Sheet>
    </Panel>
  );
};
