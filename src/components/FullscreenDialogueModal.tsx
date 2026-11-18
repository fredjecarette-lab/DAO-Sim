import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Crown,
  Eye,
  EyeOff,
  Flame,
  Gift,
  Heart,
  Lock,
  MessageSquare,
  Moon,
  Send,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import {
  AlignmentInfo,
  ChatMessage,
  Companion,
  CropKey,
  DialogueOption,
  DialogueTone,
  GameState,
  MilestoneSceneDef,
} from "../types/game";
import {
  COMPANION_GIFT_CATALOG,
  TailoredGiftKey,
  checkOptionRequirements,
  getCompanionCourtingProfile,
  getCompanionLine,
  getCompanionMilestones,
  getDynamicConversationBeat,
} from "../data/gameData";
import { DAILY_GIFT_LIMIT } from "../game/engine";
import { DaoImg } from "./DaoImg";
import { resolveConversationMoodIllustration } from "../data/companionIllustrations";
import { getGiftIllustration } from "../data/itemIllustrations";

export type CompanionChatMode = "scripted" | "ai";

export interface AiFollowUpChoice {
  tone: DialogueTone;
  label: string;
  prompt: string;
}

interface FullscreenDialogueModalProps {
  companion: Companion;
  gameState: GameState;
  alignment: AlignmentInfo;
  messages: ChatMessage[];
  followUps: AiFollowUpChoice[];
  isSendingChat: boolean;
  chatError: string | null;
  /** How many times this companion's chat was opened before — picks the rotating illustration. */
  artIndex: number;
  chatMode: CompanionChatMode;
  /** AI chat messages left today that can still change stats (daily limit per companion). */
  aiStatChatsLeft: number;
  aiStatChatsLimit: number;
  onChangeChatMode: (mode: CompanionChatMode) => void;
  onClose: () => void;
  onOpenProfile: (companionId: string) => void;
  onSelectDialogueOption: (
    companionId: string,
    option: DialogueOption,
    episodeMeta?: { episodeId: string; isFinalBeat: boolean }
  ) => Promise<void> | void;
  /** Free-typed AI message. Resolves true if accepted; false keeps the typed draft. */
  onSendFreeMessage: (
    companionId: string,
    text: string,
    tone: DialogueTone
  ) => Promise<boolean>;
  onTriggerMilestone: (companionId: string, milestone: MilestoneSceneDef) => void;
  onToggleAiFreshProse: () => void;
  onClearChat: (companionId: string) => void;
  onToggleFavorite?: (companionId: string) => void;
  onGiftItem?: (companionId: string, giftKey: TailoredGiftKey) => void;
}

const TONE_STYLE: Record<DialogueTone, { label: string; cls: string }> = {
  noble: { label: "Righteous Dao", cls: "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]" },
  charm: { label: "Silver Tongue", cls: "border-[#d9b97e] bg-[#f9efdc] text-[#7c4d08]" },
  villain: { label: "Fated Villain", cls: "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]" },
  intimate: { label: "Dual Heart", cls: "border-[#c8b5e3] bg-[#efe9f7] text-[#492f75]" },
};

/**
 * Full-screen companion conversation:
 * - Prominent fade-in character illustration at top of the viewport
 * - Chat bubbles smoothly fade in as they appear and fade at the top scroll edge so the portrait remains clearly visible
 * - Dialogue choices start collapsed so you can read the scene & chat bubbles first, and open when clicking the last companion bubble
 */
export const FullscreenDialogueModal: React.FC<FullscreenDialogueModalProps> = ({
  companion,
  gameState,
  alignment,
  messages,
  followUps,
  isSendingChat,
  chatError,
  artIndex: _artIndex,
  chatMode,
  aiStatChatsLeft,
  aiStatChatsLimit,
  onChangeChatMode,
  onClose,
  onOpenProfile,
  onSelectDialogueOption,
  onSendFreeMessage,
  onTriggerMilestone,
  onToggleAiFreshProse,
  onClearChat,
  onToggleFavorite,
  onGiftItem,
}) => {
  const [lastTurnMoodTone, setLastTurnMoodTone] = useState<DialogueTone | null>(null);
  const [lastTurnFade, setLastTurnFade] = useState(false);
  const [usedOptionIds, setUsedOptionIds] = useState<string[]>([]);
  const [episodeBeatStep, setEpisodeBeatStep] = useState(0);
  const [activeChatTab, setActiveChatTab] = useState<"chat" | "details">("chat");

  // Reading-first: choices drawer starts collapsed so the player can read the conversation clearly first,
  // and opens when clicking the last companion chat bubble (or the bottom response bar).
  const [isResponseOpen, setIsResponseOpen] = useState(false);
  const [isGiftDrawerOpen, setIsGiftDrawerOpen] = useState(false);

  useEffect(() => {
    setEpisodeBeatStep(0);
    setUsedOptionIds([]);
    setLastTurnMoodTone(null);
    setLastTurnFade(false);
    setActiveChatTab("chat");
  }, [companion.id, gameState.day]);

  const dynamicBeat = getDynamicConversationBeat(
    companion,
    gameState,
    usedOptionIds,
    episodeBeatStep
  );

  const [portraitFailed, setPortraitFailed] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [selectedTone, setSelectedTone] = useState<DialogueTone>("charm");
  const [showThoughts, setShowThoughts] = useState(true);
  const [confirmClear, setConfirmClear] = useState(false);
  const [draft, setDraft] = useState("");
  const feedRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const chatSettledRef = useRef(false);

  const art = resolveConversationMoodIllustration(companion, {
    beatTitle: dynamicBeat.sceneTitle,
    beatNarrative: dynamicBeat.sceneNarrative,
    beatTheme: dynamicBeat.episodeId,
    messages,
    explicitTone:
      lastTurnMoodTone ?? (chatMode === "ai" ? selectedTone : null),
    isFadeToBlack: lastTurnFade,
  });

  const courtingProfile = getCompanionCourtingProfile(companion, gameState);

  // Subtle floating stat notifications whenever Affection/Brotherhood, Trust, or Awe increase during conversation
  const prevStatsRef = useRef({
    id: companion.id,
    affection: companion.affection,
    trust: companion.trust,
    awe: companion.awe,
    hearts: courtingProfile.hearts,
  });
  const [floatingStatBatches, setFloatingStatBatches] = useState<
    Array<{
      id: string;
      chips: Array<{
        key: string;
        label: string;
        cls: string;
      }>;
    }>
  >([]);
  const [pulsingStats, setPulsingStats] = useState<{
    affection?: boolean;
    trust?: boolean;
    awe?: boolean;
  }>({});

  useEffect(() => {
    const prev = prevStatsRef.current;
    if (prev.id !== companion.id) {
      prevStatsRef.current = {
        id: companion.id,
        affection: companion.affection,
        trust: companion.trust,
        awe: companion.awe,
        hearts: courtingProfile.hearts,
      };
      setFloatingStatBatches([]);
      return;
    }

    const affDelta = companion.affection - prev.affection;
    const trustDelta = companion.trust - prev.trust;
    const aweDelta = companion.awe - prev.awe;
    const heartsDelta = courtingProfile.hearts - prev.hearts;

    prevStatsRef.current = {
      id: companion.id,
      affection: companion.affection,
      trust: companion.trust,
      awe: companion.awe,
      hearts: courtingProfile.hearts,
    };

    const chips: Array<{ key: string; label: string; cls: string }> = [];
    if (affDelta > 0) {
      chips.push({
        key: "affection",
        label: `♥ +${affDelta} ${companion.gender === "male" ? "Brotherhood" : "Affection"}`,
        cls: "border-[#ff8fa6]/80 bg-[#4a1824]/92 text-[#ffd6df]",
      });
    }
    if (trustDelta > 0) {
      chips.push({
        key: "trust",
        label: `✦ +${trustDelta} Trust`,
        cls: "border-[#7ee3bc]/80 bg-[#133829]/92 text-[#d2faea]",
      });
    }
    if (aweDelta > 0) {
      chips.push({
        key: "awe",
        label: `👑 +${aweDelta} Awe`,
        cls: "border-[#f4d58d]/85 bg-[#3d2b12]/92 text-[#fff0c2]",
      });
    }
    if (heartsDelta > 0) {
      chips.push({
        key: "hearts",
        label: `♥ Karma Tier ${courtingProfile.confidantRoman} (${courtingProfile.hearts}/10)`,
        cls: "border-[#e8b954] bg-[#6e1c2b]/95 text-[#fff3d1]",
      });
    }

    if (chips.length === 0) return;

    const batchId = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setFloatingStatBatches((curr) => [...curr.slice(-2), { id: batchId, chips }]);
    setPulsingStats({
      affection: affDelta > 0,
      trust: trustDelta > 0,
      awe: aweDelta > 0,
    });

    const pulseTimer = window.setTimeout(() => {
      setPulsingStats({});
    }, 650);
    const removeTimer = window.setTimeout(() => {
      setFloatingStatBatches((curr) => curr.filter((b) => b.id !== batchId));
    }, 2250);

    return () => {
      window.clearTimeout(pulseTimer);
      window.clearTimeout(removeTimer);
    };
  }, [
    companion.id,
    companion.affection,
    companion.trust,
    companion.awe,
    companion.gender,
    courtingProfile.hearts,
    courtingProfile.confidantRoman,
  ]);

  useEffect(() => {
    setPortraitFailed(false);
    setBackdropFailed(false);
  }, [art.portraitUrl, art.backdropUrl]);

  // Position Details at the very top and position Chat cleanly at the latest message before first paint
  // so opening a companion or switching tabs never flickers or scrolls from top to bottom.
  useLayoutEffect(() => {
    if (activeChatTab === "details") {
      chatSettledRef.current = false;
      if (detailsRef.current) {
        detailsRef.current.scrollTop = 0;
      }
      return;
    }
    const el = feedRef.current;
    if (!el) return;
    if (!chatSettledRef.current) {
      el.scrollTop = el.scrollHeight;
      chatSettledRef.current = true;
    }
  }, [activeChatTab, companion.id]);

  useEffect(() => {
    if (activeChatTab !== "chat" || !chatSettledRef.current) return;
    const el = feedRef.current;
    if (!el) return;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeChatTab, messages.length, isSendingChat, chatError, isResponseOpen, isGiftDrawerOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const giftQuota = gameState.companionGiftQuota?.[companion.id];
  const giftsUsedToday =
    giftQuota && giftQuota.day === gameState.day ? giftQuota.count : 0;
  const giftLimitReached = giftsUsedToday >= DAILY_GIFT_LIMIT;

  const milestones = getCompanionMilestones(companion);
  const readyMilestones = milestones.filter(
    (m) =>
      !(companion.completedMilestones ?? []).includes(m.id) &&
      !(m.elevationRank && companion.formalRank) &&
      companion.affection >= m.reqAffection &&
      companion.trust >= m.reqTrust &&
      (m.reqQuestStage === undefined ||
        (gameState.companionQuests?.[companion.id] ?? 0) >= m.reqQuestStage) &&
      (m.reqAwe === undefined || companion.awe >= m.reqAwe) &&
      (m.reqRenown === undefined || gameState.fame.renown >= m.reqRenown) &&
      (m.reqDread === undefined || gameState.fame.dread >= m.reqDread) &&
      (!m.reqAlignment || m.reqAlignment.includes(alignment.type))
  );

  const availableTones: DialogueTone[] =
    companion.gender === "female"
      ? ["charm", "noble", "villain", "intimate"]
      : ["charm", "noble", "villain"];

  const getOwnedGiftCount = (key: TailoredGiftKey): number => {
    if (key === "qiPill") return gameState.pills.qiPill ?? 0;
    if (key === "lotusIncense") return gameState.pills.lotusIncense ?? 0;
    return gameState.herbs[key as CropKey] ?? 0;
  };

  const totalOwnedGifts = COMPANION_GIFT_CATALOG.reduce(
    (sum, g) => sum + getOwnedGiftCount(g.key),
    0
  );

  const sendFree = async (text: string, toneOverride?: DialogueTone) => {
    const trimmed = text.trim();
    if (!trimmed || isSendingChat) return;
    const toneToUse = toneOverride ?? selectedTone;
    setLastTurnMoodTone(toneToUse);
    setLastTurnFade(false);
    setDraft("");
    // Collapse response drawer so the player can read the new reply first
    setIsResponseOpen(false);
    const ok = await onSendFreeMessage(companion.id, trimmed, toneToUse);
    if (!ok) {
      setDraft(trimmed);
      setIsResponseOpen(true);
    }
  };

  const handleSelectScripted = (opt: DialogueOption) => {
    setLastTurnMoodTone(opt.tone);
    setLastTurnFade(Boolean(opt.isFadeToBlack));
    if (opt.id) {
      setUsedOptionIds((prev) => [...prev, opt.id!]);
    }
    const isFinalBeat = dynamicBeat.beatNumber >= dynamicBeat.totalBeats;
    const episodeId = dynamicBeat.episodeId;
    setEpisodeBeatStep((s) => s + 1);
    // Collapse response drawer after choosing so the player reads the companion's reaction first
    setIsResponseOpen(false);
    void onSelectDialogueOption(companion.id, opt, { episodeId, isFinalBeat });
  };

  const handleOfferGift = (key: TailoredGiftKey) => {
    if (!onGiftItem || getOwnedGiftCount(key) <= 0 || giftLimitReached) return;
    onGiftItem(companion.id, key);
    setIsGiftDrawerOpen(false);
    setIsResponseOpen(false);
  };

  const fadeMask = "linear-gradient(to bottom, #000 0%, #000 54%, transparent 96%)";

  // Collapse any consecutive proactive messages from earlier saves so "Sought You Out" never repeats back-to-back
  const displayMessages = messages.filter((msg, idx, arr) => {
    if (!msg.isProactive) return true;
    const next = arr[idx + 1];
    if (next?.isProactive) return false;
    return true;
  });

  // Find index of the last companion message so clicking it toggles the response drawer
  let lastCompanionMsgIndex = -1;
  for (let i = displayMessages.length - 1; i >= 0; i -= 1) {
    if (displayMessages[i].role === "companion") {
      lastCompanionMsgIndex = i;
      break;
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center bg-[#120e0a]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="companion-chat-name"
    >
      <div className="relative flex h-[100dvh] w-full max-w-2xl flex-col overflow-hidden bg-[#16110c]">
        {/* ===== Prominent Fade-In Character Illustration ===== */}
        <div
          key={`${art.portraitUrl}_${art.mood}`}
          className="anim-panel-enter pointer-events-none absolute inset-x-0 top-0 h-[68dvh]"
          aria-hidden="true"
        >
          {!backdropFailed && (
            <DaoImg
              src={art.backdropUrl}
              alt=""
              onError={() => setBackdropFailed(true)}
              className="absolute inset-0 h-full w-full object-cover opacity-45"
              style={{ WebkitMaskImage: fadeMask, maskImage: fadeMask }}
            />
          )}
          {!portraitFailed ? (
            <DaoImg
              src={art.portraitUrl}
              alt=""
              onError={() => setPortraitFailed(true)}
              className={`absolute inset-0 h-full w-full ${art.imageClassName}`}
              style={{
                filter: art.imageFilter,
                WebkitMaskImage: fadeMask,
                maskImage: fadeMask,
              }}
            />
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${companion.bg} 0%, #16110c 75%)`,
              }}
            >
              <span
                className="text-7xl font-semibold text-[#faf5ea]/70"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {companion.name.slice(0, 2)}
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#120e0a]/80 via-[#120e0a]/25 to-transparent" />
        </div>

        {/* ===== Clean Top Header (Only Name & Affection + Compact Controls & Tab Switcher) ===== */}
        <header className="relative z-10 px-3 pt-2.5 pb-1">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close conversation"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#4a3d30] bg-[#16110d]/88 text-[#faf5ea] hover:border-[#e8b954]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="min-w-0 flex-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
              <div className="flex items-center gap-2">
                <h2
                  id="companion-chat-name"
                  className="truncate text-lg font-semibold leading-tight text-[#faf5ea]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {companion.name}
                </h2>
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full border border-[#e8b954]/45 bg-[#16110d]/88 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                    pulsingStats.affection
                      ? "anim-counter-pop border-[#ff8fa6] bg-[#9e2433]/92 text-[#ffe4ea]"
                      : "text-[#ff9fb4]"
                  }`}
                >
                  <Heart className="h-3 w-3 fill-current" />
                  <span>
                    {companion.gender === "male" ? "Bond" : "Affection"} {companion.affection}
                  </span>
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              {onGiftItem && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveChatTab("chat");
                    setIsResponseOpen(false);
                    setIsGiftDrawerOpen((v) => !v);
                  }}
                  aria-label={`Offer gift to ${companion.name}`}
                  title={`Offer Spirit Herb, Qi Pill, or Lotus Incense (${totalOwnedGifts} owned)`}
                  className={`flex h-9 items-center gap-1 rounded-full border px-2.5 text-[11px] font-semibold transition-colors ${
                    isGiftDrawerOpen
                      ? "border-[#e8b954] bg-[#e8b954] text-[#1c140a]"
                      : "border-[#4a3d30] bg-[#16110d]/88 text-[#f4d58d] hover:border-[#e8b954] hover:bg-[#16110d]/95"
                  }`}
                >
                  <Gift className="h-3.5 w-3.5" />
                  <span className="font-mono">{totalOwnedGifts}</span>
                </button>
              )}
              {companion.gender === "female" &&
                (companion.recruited || companion.staysInDomain) &&
                onToggleFavorite && (
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(companion.id)}
                    aria-label={
                      gameState.favoriteCompanionId === companion.id
                        ? "Uncrown Favorite Consort"
                        : "Crown as Favorite Consort"
                    }
                    title={
                      gameState.favoriteCompanionId === companion.id
                        ? "Crowned Favorite Consort (+16% Qi, +85 Power)"
                        : "Crown as Favorite Consort (+16% Qi, +85 Power)"
                    }
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                      gameState.favoriteCompanionId === companion.id
                        ? "border-[#f4d58d] bg-[#9e2433] text-[#f4d58d]"
                        : "border-[#4a3d30] bg-[#16110d]/88 text-[#faf5ea] hover:bg-[#16110d]/95"
                    }`}
                  >
                    <Crown className="h-4 w-4" />
                  </button>
                )}
              <button
                type="button"
                onClick={() => setShowThoughts((v) => !v)}
                aria-label={showThoughts ? "Hide inner thoughts" : "Show inner thoughts"}
                title={showThoughts ? "Hide inner thoughts" : "Show inner thoughts"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#4a3d30] bg-[#16110d]/88 text-[#faf5ea] hover:border-[#e8b954]"
              >
                {showThoughts ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Slim Chat / Profile & Desires Tab Switcher */}
          <div
            role="tablist"
            aria-label="Companion conversation view"
            className="mt-1.5 grid w-full max-w-[260px] grid-cols-2 gap-1 rounded-lg border border-[#4a3d30]/90 bg-[#16110d]/88 p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeChatTab === "chat"}
              onClick={() => setActiveChatTab("chat")}
              className={`flex min-h-[28px] items-center justify-center gap-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                activeChatTab === "chat"
                  ? "bg-[#e8b954] text-[#1c140a]"
                  : "text-[#e5d8bf] hover:text-white"
              }`}
            >
              <MessageSquare className="h-3 w-3" />
              <span>Dialogue</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeChatTab === "details"}
              onClick={() => {
                setIsGiftDrawerOpen(false);
                setIsResponseOpen(false);
                setActiveChatTab("details");
              }}
              className={`flex min-h-[28px] items-center justify-center gap-1.5 rounded-md text-[11px] font-semibold transition-colors ${
                activeChatTab === "details"
                  ? "bg-[#e8b954] text-[#1c140a]"
                  : "text-[#e5d8bf] hover:text-white"
              }`}
            >
              <BookOpen className="h-3 w-3" />
              <span>State &amp; Desires</span>
            </button>
          </div>
        </header>

        {/* ===== Subtle Floating Stat Notification Overlay (Affection, Trust, Awe, Karma Tier) ===== */}
        {activeChatTab === "chat" && floatingStatBatches.length > 0 && (
          <div
            className="pointer-events-none absolute inset-x-0 top-[92px] z-30 flex flex-col items-center gap-1.5 px-4"
            aria-live="polite"
          >
            {floatingStatBatches.map((batch) => (
              <div
                key={batch.id}
                className="anim-stat-float-up flex flex-wrap items-center justify-center gap-1.5"
              >
                {batch.chips.map((chip) => (
                  <span
                    key={chip.key}
                    className={`rounded-full border px-2.5 py-1 font-mono text-xs font-bold shadow-[0_6px_18px_rgba(0,0,0,0.55)] ${chip.cls}`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}

        {activeChatTab === "details" ? (
          /* ===== Dedicated State, Description & Desires Tab ===== */
          <div
            key="details-tab"
            ref={detailsRef}
            className="dao-scroll anim-panel-enter relative z-10 mt-2 flex-1 space-y-3 overflow-y-auto px-3 pb-6 pt-1"
          >
            {/* Bond & Karma Tier Card */}
            <section className="rounded-xl border border-[#4a3d30] bg-[#1b1510]/96 p-4 shadow-xl">
              <div className="flex items-start gap-3">
                <DaoImg
                  src={art.portraitUrl}
                  alt={companion.name}
                  className="h-20 w-16 shrink-0 rounded-xl border border-[#c9a565]/60 object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3
                      className="text-base font-semibold text-[#faf5ea]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {companion.name}
                    </h3>
                    {companion.formalRank && (
                      <span className="rounded border border-[#e8b954]/60 bg-[#3a2416] px-1.5 py-0.5 text-[10px] font-semibold text-[#f4d58d]">
                        {companion.formalRank}
                      </span>
                    )}
                    {gameState.favoriteCompanionId === companion.id && (
                      <span className="rounded bg-[#9e2433] px-1.5 py-0.5 text-[10px] font-semibold text-[#f4d58d]">
                        ★ Crowned Favorite
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[#d5c4a1]">
                    {companion.title} · {companion.sectRole}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded border border-[#e8b954]/50 bg-[#2a1d0d] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#f4d58d]">
                      Karma Tier {courtingProfile.confidantRoman} · {courtingProfile.arcanaTitle}
                    </span>
                    <span className="font-mono text-xs text-[#ff8fa6]">
                      {"♥".repeat(courtingProfile.hearts)}
                      <span className="text-[#6d5d4b]">
                        {"♡".repeat(Math.max(0, 10 - courtingProfile.hearts))}
                      </span>{" "}
                      <span className="text-[11px] font-semibold text-[#f4d58d]">
                        {courtingProfile.hearts}/10
                      </span>
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#f4e2bc]">
                    {courtingProfile.archetypeLabel}:{" "}
                    <strong className="text-[#fff5d6]">{courtingProfile.dispositionStage}</strong>
                  </p>
                </div>
              </div>

              <p className="mt-2.5 text-xs italic leading-relaxed text-[#cbbda2]">
                {courtingProfile.dispositionDesc}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#e8b954]">
                {courtingProfile.pacingHint}
              </p>

              {/* State Metrics Grid */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="rounded-lg border border-[#4a3d30] bg-[#140f0b] px-2.5 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-[#cbbda2]">
                    {companion.gender === "male" ? "Brotherhood" : "Affection"}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#ff9fb4]">
                    {companion.affection}/100
                  </div>
                </div>
                <div className="rounded-lg border border-[#4a3d30] bg-[#140f0b] px-2.5 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-[#cbbda2]">Trust</div>
                  <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#7ee3bc]">
                    {companion.trust}/100
                  </div>
                </div>
                <div className="rounded-lg border border-[#4a3d30] bg-[#140f0b] px-2.5 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-[#cbbda2]">Awe</div>
                  <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#f4d58d]">
                    {companion.awe}/100
                  </div>
                </div>
                <div className="rounded-lg border border-[#4a3d30] bg-[#140f0b] px-2.5 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-[#cbbda2]">
                    {companion.gender === "female" ? "Jealousy" : "Combat Rank"}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#d5b87c]">
                    {companion.gender === "female"
                      ? `${companion.jealousy}/100`
                      : `Lv.${companion.level}`}
                  </div>
                </div>
              </div>

              {/* Active Mood & Atmosphere */}
              <div className="mt-3 rounded-lg border border-[#4a3d30] bg-[#261d15] px-3 py-2 text-xs">
                <div className="font-semibold text-[#f4d58d]">
                  Current Mood: {art.sceneName} · {art.moodReason}
                </div>
                <p className="mt-0.5 text-[11px] text-[#d9ccb3]">{art.atmosphereNote}</p>
              </div>
            </section>

            {/* Description & Chronicle */}
            <section className="rounded-xl border border-[#4a3d30] bg-[#1b1510]/96 p-4 shadow-xl">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#e8b954]">
                Description &amp; Background
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#ece2ce]">
                {companion.bio}
              </p>
              {companion.backstory && companion.backstory !== companion.bio && (
                <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-[#cbbda2]">
                  {companion.backstory}
                </p>
              )}
            </section>

            {/* Desires, Quirks & Preferences */}
            <section className="rounded-xl border border-[#4a3d30] bg-[#1b1510]/96 p-4 shadow-xl">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#e8b954]">
                {companion.gender === "female"
                  ? "Desires, Quirks & Preferences"
                  : "Oath, Quirks & Preferences"}
              </h4>

              {companion.spicyQuirk && (
                <div className="mt-2 rounded-lg border border-[#9e2433]/55 bg-[#2d161c]/85 px-3 py-2 text-xs text-[#ffe3e8]">
                  <span className="font-semibold text-[#ff9fb4]">
                    {companion.gender === "female" ? "Private Desire: " : "Personal Code: "}
                  </span>
                  {companion.spicyQuirk}
                </div>
              )}

              <div className="mt-3 space-y-2 text-xs">
                {companion.personalityTags && companion.personalityTags.length > 0 && (
                  <p className="text-[#ece2ce]">
                    <span className="font-semibold text-[#f4d58d]">Temperament: </span>
                    {companion.personalityTags.join(" · ")}
                  </p>
                )}
                {companion.favoriteThings && companion.favoriteThings.length > 0 && (
                  <p className="text-[#d2faea]">
                    <span className="font-semibold text-[#7ee3bc]">Treasures &amp; Pleasures: </span>
                    {companion.favoriteThings.join(" · ")}
                  </p>
                )}
                {companion.petPeeves && companion.petPeeves.length > 0 && (
                  <p className="text-[#ffd6df]">
                    <span className="font-semibold text-[#ff9fb4]">Dislikes &amp; Pet Peeves: </span>
                    {companion.petPeeves.join(" · ")}
                  </p>
                )}
                {companion.likes.length > 0 && (
                  <p className="text-[#d5c4a1]">
                    <span className="font-semibold text-[#f4d58d]">Inner Court Friends: </span>
                    {companion.likes
                      .map((id) => gameState.companions.find((x) => x.id === id)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                )}
                {companion.dislikes.length > 0 && (
                  <p className="text-[#d5c4a1]">
                    <span className="font-semibold text-[#ff9fb4]">Rivals: </span>
                    {companion.dislikes
                      .map((id) => gameState.companions.find((x) => x.id === id)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOpenProfile(companion.id)}
                className="mt-4 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#e8b954]/70 bg-[#2a1d0d] px-3 py-2 text-xs font-semibold text-[#f4d58d] hover:bg-[#3a2812]"
              >
                <User className="h-3.5 w-3.5" />
                <span>Open Full Roster Profile, Equipment &amp; Quests →</span>
              </button>
            </section>
          </div>
        ) : (
          /* ===== Chat Feed (Starts below character face & fades smoothly at top edge) ===== */
          <div
            key="chat-tab"
            ref={feedRef}
            className="dao-scroll relative z-10 mt-[26dvh] flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-3 pt-6"
            style={{
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 42px)",
              maskImage: "linear-gradient(to bottom, transparent 0, #000 42px)",
            }}
          >
            <div className="anim-chat-settle mt-auto space-y-3">
              {/* Current Scene Context Card */}
              <div className="anim-panel-enter rounded-xl border border-[#4a3d30]/90 bg-[#1e1711]/94 px-3.5 py-2.5 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[#f4d58d]">
                    <Flame className="h-3.5 w-3.5 text-[#e8b954]" />
                    {dynamicBeat.sceneTitle}
                  </span>
                  <span className="text-[10.5px] font-medium text-[#d5b87c]">
                    {art.moodReason}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#ece2ce]">
                  {dynamicBeat.sceneNarrative}
                </p>
              </div>

              {/* Chat Bubbles */}
              {displayMessages.length === 0 ? (
                <Bubble
                  speaker={companion.name}
                  tone="companion"
                  text={getCompanionLine(companion, alignment.type)}
                  thought={
                    showThoughts
                      ? companion.lastThought ||
                        `${courtingProfile.dispositionStage} — waiting to hear what you say.`
                      : undefined
                  }
                  italic
                  isLastCompanionBubble={!isSendingChat}
                  isResponseOpen={isResponseOpen}
                  choiceCount={
                    chatMode === "scripted" && dynamicBeat.episodeConcluded
                      ? 0
                      : dynamicBeat.options.length
                  }
                  episodeConcluded={chatMode === "scripted" && dynamicBeat.episodeConcluded}
                  onToggleResponse={() => {
                    setIsGiftDrawerOpen(false);
                    setIsResponseOpen((v) => !v);
                  }}
                />
              ) : (
                displayMessages.map((msg, idx) => {
                  const isLastCompanion = idx === lastCompanionMsgIndex && !isSendingChat;
                  return (
                    <Bubble
                      key={msg.id}
                      speaker={msg.role === "user" ? gameState.protagonist.name : companion.name}
                      tone={msg.isFadeToBlack ? "fade" : msg.role === "user" ? "user" : "companion"}
                      text={msg.text}
                      thought={showThoughts && msg.role === "companion" ? msg.innerThought : undefined}
                      stats={msg.statSummary}
                      isProactive={msg.isProactive}
                      isLastCompanionBubble={isLastCompanion}
                      isResponseOpen={isResponseOpen}
                      choiceCount={
                        chatMode === "scripted" && dynamicBeat.episodeConcluded
                          ? 0
                          : dynamicBeat.options.length
                      }
                      episodeConcluded={chatMode === "scripted" && dynamicBeat.episodeConcluded}
                      floatingBatch={
                        isLastCompanion && floatingStatBatches.length > 0
                          ? floatingStatBatches[floatingStatBatches.length - 1]
                          : undefined
                      }
                      onToggleResponse={
                        isLastCompanion
                          ? () => {
                              setIsGiftDrawerOpen(false);
                              setIsResponseOpen((v) => !v);
                            }
                          : undefined
                      }
                    />
                  );
                })
              )}

              {isSendingChat && (
                <div className="anim-panel-enter w-fit rounded-2xl bg-[#faf5ea]/90 px-3.5 py-2 text-xs italic text-[#5c5243]">
                  {companion.name} considers your words…
                </div>
              )}
              {chatError && (
                <div className="anim-panel-enter rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3 py-2 text-xs text-[#851c29]">
                  {chatError}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===== Collapsible Bottom Drawer (Only rendered in Chat tab when active) ===== */}
        {activeChatTab === "chat" && (readyMilestones.length > 0 || isGiftDrawerOpen || isResponseOpen) && (
          <div
            className="relative z-10 border-t border-[#3d3228] bg-[#1b1510]/97 px-3 pt-2.5"
            style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 10px)" }}
          >
            {/* Ready Milestone / Heart Event Banner */}
            {readyMilestones.length > 0 && (
              <div className="mb-2 space-y-1.5">
                {readyMilestones.slice(0, 1).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onTriggerMilestone(companion.id, m)}
                    className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl border-2 border-[#e8b954] bg-gradient-to-r from-[#4a202a] via-[#3a2416] to-[#2e1d3a] px-3.5 py-2 text-left text-xs font-semibold text-[#fff3d1] shadow-md transition-transform hover:scale-[1.005]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Crown className="h-4 w-4 shrink-0 text-[#f4d58d]" />
                      <span className="truncate">
                        {m.elevationRank
                          ? `Heart Event Ready — Claim as ${m.elevationRank}: ${m.title}`
                          : `Heart Event Unlocked: ${m.title}`}
                      </span>
                    </span>
                    <span className="shrink-0 rounded bg-[#e8b954] px-2 py-0.5 text-[10.5px] font-bold text-[#1c140a]">
                      Begin Scene ▸
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* ===== Collapsible Gift Pouch Drawer ===== */}
            {isGiftDrawerOpen && onGiftItem && (
              <div className="anim-panel-enter rounded-xl border border-[#4a3d30] bg-[#251d16] p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#f4d58d]">
                      <span>Offer Personal Gift to {companion.name}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                          giftLimitReached
                            ? "bg-[#9e2433]/40 text-[#ffb3be]"
                            : "bg-[#1b7a58]/35 text-[#9ecdb9]"
                        }`}
                      >
                        Gifts Today: {giftsUsedToday}/{DAILY_GIFT_LIMIT}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10.5px] text-[#cbbda2]">
                      {giftLimitReached
                        ? `You have already given ${companion.name} ${DAILY_GIFT_LIMIT} gifts today. Return on a new Sect Day to offer more.`
                        : `Loved gifts (★★) grant +3 ${companion.gender === "male" ? "Brotherhood" : "Affection"} & +2 Trust. Max ${DAILY_GIFT_LIMIT} gifts per day.`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsGiftDrawerOpen(false)}
                    className="text-[11px] font-semibold text-[#cbbda2] hover:text-white"
                  >
                    Close
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {COMPANION_GIFT_CATALOG.map((item) => {
                    const count = getOwnedGiftCount(item.key);
                    const isLoved = courtingProfile.lovedGifts.includes(item.key);
                    const isLiked =
                      !isLoved && courtingProfile.likedGifts.includes(item.key);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        disabled={count <= 0 || giftLimitReached}
                        onClick={() => handleOfferGift(item.key)}
                        className={`flex flex-col justify-between rounded-lg border p-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                          isLoved
                            ? "border-[#e8b954] bg-[#3a2a14] hover:bg-[#4a361a]"
                            : isLiked
                            ? "border-[#9ecdb9]/50 bg-[#23302a] hover:bg-[#2c3d35]"
                            : "border-[#3d3228] bg-[#1d1712] hover:border-[#6e5d49]"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <DaoImg
                            src={getGiftIllustration(item.key)}
                            alt={item.shortName}
                            className="h-8 w-8 shrink-0 rounded-md border border-[#6e5d49] bg-[#faf5ea] object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate text-[11px] font-semibold text-[#faf5ea]">
                                {item.shortName}
                              </span>
                              <span className="font-mono text-[10px] font-bold text-[#f4d58d]">
                                ×{count}
                              </span>
                            </div>
                            <div className="mt-0.5 flex items-center justify-between text-[10px]">
                              <span
                                className={
                                  isLoved
                                    ? "font-bold text-[#ff9aa8]"
                                    : isLiked
                                    ? "font-semibold text-[#9ecdb9]"
                                    : "text-[#8f826d]"
                                }
                              >
                                {isLoved ? "★★ Loved" : isLiked ? "★ Liked" : "Gift"}
                              </span>
                              <span className="text-[#cbbda2]">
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

            {/* ===== Collapsible Dialogue Choice Wheel / Free AI Chat Drawer (Opened by clicking the last companion bubble) ===== */}
            {isResponseOpen && (
              <div className="anim-panel-enter space-y-2">
                {/* Mode Switcher + New Topic + AI Wording + Clear */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="grid flex-1 grid-cols-2 gap-1 rounded-lg bg-[#2b231b] p-1"
                    role="tablist"
                    aria-label="Conversation mode"
                  >
                    {(
                      [
                        { id: "scripted", label: "Story Choices", Icon: MessageSquare },
                        { id: "ai", label: "Free AI Chat", Icon: Sparkles },
                      ] as const
                    ).map(({ id, label, Icon }) => (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={chatMode === id}
                        onClick={() => onChangeChatMode(id)}
                        className={`flex min-h-[32px] items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition-colors ${
                          chatMode === id ? "bg-[#e8b954] text-[#1c1610]" : "text-[#cbbda2]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {chatMode === "scripted" && (
                      <>
                        <span className="rounded-lg border border-[#4a3d30] bg-[#2b231b] px-2.5 py-1.5 font-mono text-[10.5px] font-semibold text-[#f4d58d]">
                          {dynamicBeat.episodeConcluded
                            ? "Scene Complete"
                            : `Part ${dynamicBeat.beatNumber}/${dynamicBeat.totalBeats}`}
                        </span>
                        <button
                          type="button"
                          onClick={onToggleAiFreshProse}
                          title="Let the AI re-word scripted replies"
                          className={`flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-[10.5px] font-semibold ${
                            gameState.aiFreshProse
                              ? "border-[#c8b5e3] bg-[#c8b5e3]/15 text-[#ddd0f0]"
                              : "border-[#4a3d30] bg-[#2b231b] text-[#8f826d]"
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          AI prose {gameState.aiFreshProse ? "on" : "off"}
                        </button>
                      </>
                    )}
                    {messages.length > 0 && !confirmClear && (
                      <button
                        type="button"
                        onClick={() => setConfirmClear(true)}
                        aria-label="Clear chat history"
                        title="Clear chat history"
                        className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg border border-[#3d3228] bg-[#2b231b] text-[#cbbda2] hover:text-[#faf5ea]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                    {messages.length > 0 && confirmClear && (
                      <div className="flex shrink-0 items-center gap-1 rounded-lg border border-[#deb1b7]/40 bg-[#2b1a1c] p-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmClear(false);
                            onClearChat(companion.id);
                          }}
                          className="min-h-[28px] rounded bg-[#9e2433] px-2 text-[10.5px] font-semibold text-white"
                        >
                          Clear
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClear(false)}
                          className="min-h-[28px] rounded px-1.5 text-[10.5px] font-medium text-[#cbbda2]"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              {chatMode === "scripted" ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10.5px] text-[#d5b87c]">
                    <span className="flex items-center gap-1 font-medium">
                      <Heart className="h-3 w-3 text-[#e06c88]" />
                      {dynamicBeat.nextGoalHint}
                    </span>
                  </div>

                  {dynamicBeat.episodeConcluded ? (
                    <div className="rounded-xl border border-[#4a3d30] bg-[#251d16] p-3 text-xs text-[#ece2ce]">
                      <div className="font-semibold text-[#f4d58d]">
                        Today&apos;s Story Scene Concluded
                      </div>
                      <p className="mt-1 leading-relaxed text-[#cbbda2]">
                        {dynamicBeat.conclusionSummary}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => onChangeChatMode("ai")}
                          className="flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#c8b5e3]/60 bg-[#492f75] px-3 py-1.5 text-[11px] font-semibold text-[#faf5ea] hover:bg-[#593b8b]"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Free AI Chat</span>
                        </button>
                        {onGiftItem && !giftLimitReached && (
                          <button
                            type="button"
                            onClick={() => {
                              setIsResponseOpen(false);
                              setIsGiftDrawerOpen(true);
                            }}
                            className="flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#e8b954]/60 bg-[#3a2a14] px-3 py-1.5 text-[11px] font-semibold text-[#f4d58d] hover:bg-[#4a361a]"
                          >
                            <Gift className="h-3.5 w-3.5" />
                            <span>Offer Gift ({giftsUsedToday}/{DAILY_GIFT_LIMIT})</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenProfile(companion.id)}
                          className="flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#4a3d30] bg-[#2b231b] px-3 py-1.5 text-[11px] font-semibold text-[#faf5ea] hover:border-[#e8b954]"
                        >
                          <User className="h-3.5 w-3.5" />
                          <span>Profile &amp; Quests</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="dao-scroll-dark grid max-h-[34dvh] grid-cols-1 gap-2 overflow-y-auto pr-0.5">
                      {dynamicBeat.options.map((opt, i) => {
                        const badge = TONE_STYLE[opt.tone] ?? TONE_STYLE.charm;
                        const check = checkOptionRequirements(opt.req, companion, gameState);
                        return (
                          <button
                            key={opt.id ?? `${episodeBeatStep}_${i}`}
                            type="button"
                            disabled={isSendingChat || !check.met}
                            onClick={() => handleSelectScripted(opt)}
                            className="dao-dialogue-choice-dark group flex min-h-[48px] w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left disabled:cursor-not-allowed disabled:opacity-45"
                          >
                            <div className="flex min-w-0 flex-1 items-start gap-2.5">
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#e8b954]/70 bg-[#e8b954]/20 font-mono text-xs font-bold text-[#f4d58d] group-hover:bg-[#e8b954] group-hover:text-[#1c140a]">
                                {i + 1}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span
                                    className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${badge.cls}`}
                                  >
                                    {badge.label}
                                  </span>
                                  {opt.isFadeToBlack && (
                                    <span className="shrink-0 rounded border border-[#c8b5e3] bg-[#492f75] px-1.5 py-0.5 text-[10px] font-semibold text-[#faf5ea]">
                                      Bedchamber Tryst
                                    </span>
                                  )}
                                  <span className="text-[13px] font-semibold leading-snug text-[#faf5ea] group-hover:text-[#ffe8b3]">
                                    {opt.label}
                                  </span>
                                </div>
                                {opt.prompt && (
                                  <p className="mt-0.5 line-clamp-1 text-[11px] italic text-[#d5c4a1]">
                                    “{opt.prompt.replace(/^\*|\*$/g, "")}”
                                  </p>
                                )}
                                {!check.met && check.reason && (
                                  <span className="mt-1 flex items-center gap-1 text-[10.5px] font-semibold text-[#ff9aa8]">
                                    <Lock className="h-3 w-3" />
                                    {check.reason}
                                  </span>
                                )}
                              </div>
                            </div>
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e8b954]/40 bg-[#e8b954]/10 text-[#f4d58d] transition-transform group-hover:translate-x-0.5 group-hover:border-[#e8b954] group-hover:bg-[#e8b954]/25">
                              <ChevronRight className="h-4 w-4" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  {followUps.length > 0 && (
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#e8b954]">
                        <MessageSquare className="h-3 w-3" />
                        <span>Reactive AI Dialogue Choices</span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
                        {followUps.map((f, i) => {
                          const badge = TONE_STYLE[f.tone] ?? TONE_STYLE.charm;
                          return (
                            <button
                              key={i}
                              type="button"
                              disabled={isSendingChat}
                              onClick={() => {
                                setSelectedTone(f.tone);
                                void sendFree(f.prompt, f.tone);
                              }}
                              title={f.prompt}
                              className="dao-dialogue-choice-dark group flex min-h-[40px] items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left disabled:opacity-50"
                            >
                              <span className="flex min-w-0 items-center gap-1.5">
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#e8b954]/60 bg-[#e8b954]/15 font-mono text-[10px] font-bold text-[#f4d58d]">
                                  {i + 1}
                                </span>
                                <span
                                  className={`shrink-0 rounded border px-1 py-0.2 text-[9.5px] font-semibold ${badge.cls}`}
                                >
                                  {badge.label}
                                </span>
                                <span className="truncate text-xs font-semibold text-[#faf5ea]">
                                  {f.label}
                                </span>
                              </span>
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#e8b954]" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 overflow-x-auto">
                    <span className="text-[10px] font-medium text-[#8f826d]">Tone:</span>
                    {availableTones.map((tone) => {
                      const active = selectedTone === tone;
                      return (
                        <button
                          key={tone}
                          type="button"
                          onClick={() => {
                            setSelectedTone(tone);
                            setLastTurnMoodTone(tone);
                          }}
                          className={`min-h-[26px] shrink-0 rounded-full border px-2.5 text-[10.5px] font-semibold transition-colors ${
                            active
                              ? "border-[#e8b954] bg-[#e8b954]/20 text-[#f4d58d]"
                              : "border-[#3d3228] text-[#cbbda2]"
                          }`}
                        >
                          {TONE_STYLE[tone].label}
                        </button>
                      );
                    })}
                  </div>
                  <form
                    className="flex items-end gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      void sendFree(draft);
                    }}
                  >
                    <textarea
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          void sendFree(draft);
                        }
                      }}
                      rows={1}
                      maxLength={400}
                      placeholder={`Say something to ${companion.name}…`}
                      aria-label={`Message ${companion.name}`}
                      className="dao-input max-h-28 min-h-[44px] flex-1 resize-none rounded-2xl px-3.5 py-2.5 text-[16px] leading-snug text-[#221d18] placeholder:text-[#8f826d]"
                    />
                    <button
                      type="submit"
                      disabled={isSendingChat || !draft.trim()}
                      aria-label="Send"
                      className="btn-amber-sheen flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-2xl bg-[#e8b954] text-[#1c1610] disabled:opacity-40"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </form>
                  <p className="text-[10px] text-[#8f826d]">
                    {aiStatChatsLeft > 0 ? (
                      <>
                        Free chat uses the AI and can shift{" "}
                        {companion.gender === "male" ? "Brotherhood" : "Affection"}, Trust and Awe.{" "}
                        <span className="font-semibold text-[#cbbda2]">
                          Stat changes left today: {aiStatChatsLeft}/{aiStatChatsLimit}
                        </span>
                      </>
                    ) : (
                      <span className="font-semibold text-[#e8b954]">
                        Daily limit reached: chat freely, but stats won't change until tomorrow.
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
};

interface BubbleProps {
  speaker: string;
  tone: "user" | "companion" | "fade";
  text: string;
  thought?: string;
  stats?: string;
  italic?: boolean;
  isProactive?: boolean;
  isLastCompanionBubble?: boolean;
  isResponseOpen?: boolean;
  choiceCount?: number;
  episodeConcluded?: boolean;
  floatingBatch?: {
    id: string;
    chips: Array<{ key: string; label: string; cls: string }>;
  };
  onToggleResponse?: () => void;
}

const Bubble: React.FC<BubbleProps> = ({
  speaker,
  tone,
  text,
  thought,
  stats,
  italic,
  isProactive,
  isLastCompanionBubble,
  isResponseOpen,
  choiceCount = 4,
  episodeConcluded = false,
  floatingBatch,
  onToggleResponse,
}) => {
  const isUser = tone === "user";
  const clickable = Boolean(isLastCompanionBubble && onToggleResponse);

  return (
    <div className={`anim-panel-enter relative flex flex-col ${isUser ? "items-end" : "items-start"}`}>
      {floatingBatch && (
        <div
          key={floatingBatch.id}
          className="anim-stat-float-up pointer-events-none mb-1 flex flex-wrap items-center gap-1.5"
        >
          {floatingBatch.chips.map((chip) => (
            <span
              key={chip.key}
              className={`rounded-full border px-2 py-0.5 font-mono text-[11px] font-bold shadow-md ${chip.cls}`}
            >
              {chip.label}
            </span>
          ))}
        </div>
      )}
      <div
        role={clickable ? "button" : undefined}
        tabIndex={clickable ? 0 : undefined}
        onClick={clickable ? onToggleResponse : undefined}
        onKeyDown={
          clickable
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggleResponse?.();
                }
              }
            : undefined
        }
        className={`max-w-[92%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed shadow-md transition-colors ${
          tone === "fade"
            ? "rounded-bl-md bg-[#fae9ec]/96 text-[#611521]"
            : isUser
            ? "rounded-br-md bg-[#e4f2eb]/96 text-[#114230]"
            : "rounded-bl-md bg-[#faf5ea]/96 text-[#221d18]"
        } ${
          clickable
            ? "cursor-pointer ring-2 ring-[#e8b954] hover:bg-[#fffaf0] hover:shadow-lg"
            : ""
        }`}
      >
        <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-semibold opacity-75">
          <span>
            {speaker}
            {isProactive ? " · Sought You Out" : ""}
          </span>
          {clickable && (
            <span className="rounded-full bg-[#a46a10]/15 px-2 py-0.5 text-[10px] font-bold text-[#8a570b]">
              {isResponseOpen
                ? "Choices Open"
                : episodeConcluded
                ? "Scene Complete"
                : "Awaiting Reply"}
            </span>
          )}
        </div>
        {tone === "fade" && (
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#9e2433]">
            <Moon className="h-3.5 w-3.5" /> Fade to Black
          </div>
        )}
        <p className={`whitespace-pre-wrap ${italic ? "italic" : ""}`}>{text}</p>
        {thought && (
          <p className="mt-2 border-t border-[#e5dac2] pt-1.5 text-xs italic text-[#593b8b]">
            Inner thought: {thought}
          </p>
        )}
        {stats && (
          <p className="mt-1.5 font-mono text-[10.5px] font-semibold tabular-nums text-[#145c42]">
            {stats}
          </p>
        )}

        {/* Interactive Click-on-Last-Bubble Response Trigger */}
        {clickable && (
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#d8c08a] bg-[#f9efdc] px-3 py-1.5 text-xs font-semibold text-[#8a570b] transition-colors hover:bg-[#f3e3c3]">
            <span className="flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5 text-[#a46a10]" />
              <span>
                {isResponseOpen
                  ? "Tap bubble to collapse choices & view portrait"
                  : episodeConcluded
                  ? "Story scene complete — Tap for AI Chat, Gifts & Quests"
                  : `Response demanded — Tap bubble to choose reply (${choiceCount})`}
              </span>
            </span>
            {isResponseOpen ? (
              <ChevronDown className="h-4 w-4 shrink-0 text-[#a46a10]" />
            ) : (
              <ChevronUp className="h-4 w-4 shrink-0 text-[#a46a10]" />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
