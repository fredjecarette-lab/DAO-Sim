import { promptPreview } from "../utils/promptPreview";
import { formalRankTitle } from "../data/companionsRoster";
import { LoreScope, companionLoreId } from "./ui/LoreText";
import { bondScenePace } from "../game/bondPacing";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { artFor } from "../data/artRegistry";
import { sceneText } from "./ui/SceneText";
import { hasMetCompanion } from "../data/companions/costars";
import { knownTastes } from "../game/giftKnowledge";
import { chatOrigin } from "../game/livingTogether";
import { bondGate, knownLovedGifts, type BondGateNeed } from "../data/guidedDialogue";
import { createPortal } from "react-dom";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Crown,
  Eye,
  EyeOff,
  Gift,
  Heart,
  Image as ImageIcon,
  Lock,
  MessageSquare,
  Moon,
  Sparkles,
  User,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  X as XIcon,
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
import { isStatDelta, usePref, withoutStatNumbers } from "../game/prefs";
import { isChoiceFlag } from "../data/guidedDialogue";
import { aiReady } from "../ai/transport";
import { personalize } from "../game/playerName";
import { useWindowReady } from "./ui/useWindowReady";
import { DaoImg } from "./DaoImg";
import { Tea as Scene, TeaWardrobe } from "./tea/Tea";
import { looksNow, lingerieUnlocked } from "../data/companionIllustrations";
import { scenes } from "./tea/story";
import { seasonFor } from "./tea/wardrobe";
import { ArtView } from "./ArtView";
import { nightPainting, resolveConversationMoodIllustration } from "../data/companionIllustrations";
import { Button, DaoWait, FoldToggle, InkIcon, Panel, ProgressBar, ScrollHeader, Seal, StatTile, useSceneLayer } from "./ui";
import { Collapse, GiftTile, InfoRow, InkChoice } from "./companions/shared";
import "./world/campaign.css";
import { maidenLook, ThemeCorner } from "./companions/maidenLook";
import { useLacquer } from "./companions/lacquer";
import { ThemeDivider, type PageTheme } from "./companions/bookThemes";

/** Talks whose title card has played this session (a realm maiden's talk opens on one, once). */
const TITLED_TALKS = new Set<string>();

/** One chip of the next-step checklist: "Trust 18 of 24" until met, then "Trust 24" with a tick. */
function gateNeedLabel(n: BondGateNeed): string {
  if (n.label === "Hearts") return n.met ? `${n.need}♥` : `${n.have}/${n.need}♥`;
  if (n.label.endsWith("tale")) return n.met ? `${n.label}, step ${n.need}` : `${n.label}: finish step ${n.need}`;
  return n.met ? `${n.label} ${n.need}` : `${n.label} ${n.have}/${n.need}`;
}

interface FullscreenDialogueModalProps {
  companion: Companion;
  gameState: GameState;
  alignment: AlignmentInfo;
  messages: ChatMessage[];
  isSendingChat: boolean;
  chatError: string | null;
  /** How many times this companion's chat was opened before — picks the rotating illustration. */
  artIndex: number;
  /** Opens Free talk (its own screen and thread, apart from the story). */
  onOpenFreeTalk: () => void;
  onClose: () => void;
  onOpenProfile: (companionId: string) => void;
  onSelectDialogueOption: (
    companionId: string,
    option: DialogueOption,
    episodeMeta?: { episodeId: string; isFinalBeat: boolean; beatNarrative?: string }
  ) => Promise<void> | void;
  onTriggerMilestone: (companionId: string, milestone: MilestoneSceneDef) => void;
  onToggleAiFreshProse: () => void;
  onToggleFavorite?: (companionId: string) => void;
  onGiftItem?: (companionId: string, giftKey: TailoredGiftKey) => void;
}

const TONE_STYLE: Record<DialogueTone, { label: string; cls: string }> = {
  noble: { label: "Righteous Dao", cls: "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]" },
  charm: { label: "Silver Tongue", cls: "border-[#d9b97e] bg-[#f6f3ec] text-[#7c4d08]" },
  villain: { label: "Fated Villain", cls: "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]" },
  intimate: { label: "Dual Heart", cls: "border-[#c8b5e3] bg-[#efe9f7] text-[#492f75]" },
  sultry: { label: "Sultry", cls: "border-[#d48b9c] bg-[#faeaee] text-[#7f1833]" },
};

/** Lines kept in older saves' talk histories, in today's words (“Gate Quest Step 1/2 Complete”). */
const oldWording = (s: string | undefined) =>
  s?.replace(/Gate Quest Step (\d+)\/(\d+) Complete/, "At the gate · $1/$2").replace(/Remembered: /g, "Remembered · ");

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
  isSendingChat,
  chatError,
  artIndex: _artIndex,
  onOpenFreeTalk,
  onClose,
  onOpenProfile,
  onSelectDialogueOption,
  onTriggerMilestone,
  onToggleAiFreshProse,
  onToggleFavorite,
  onGiftItem,
}) => {
  const [lastTurnMoodTone, setLastTurnMoodTone] = useState<DialogueTone | null>(null);
  const [lastTurnFade, setLastTurnFade] = useState(false);
  /** The illustration on its own, conversation hidden (picture button in the header). */
  const [artOnly, setArtOnly] = useState(false);
  // A talk left half-way picks up where it stopped (saved in companionStoryProgress.inEpisode), as long as
  // it is still the talk she has for you now.
  const savedPlace = () => {
    const saved = gameState.companionStoryProgress?.[companion.id]?.inEpisode;
    if (!saved) return null;
    return getDynamicConversationBeat(companion, gameState, [], 0).episodeId === saved.id ? saved : null;
  };
  const [usedOptionIds, setUsedOptionIds] = useState<string[]>(() => savedPlace()?.used ?? []);
  const [episodeBeatStep, setEpisodeBeatStep] = useState(() => savedPlace()?.step ?? 0);
  const [activeChatTab, setActiveChatTab] = useState<"chat" | "details">("chat");

  // Reading-first: choices drawer starts collapsed so the player can read the conversation clearly first,
  // and opens when clicking the last companion chat bubble (or the bottom response bar).
  const [isResponseOpen, setIsResponseOpen] = useState(false);
  const [isGiftDrawerOpen, setIsGiftDrawerOpen] = useState(false);

  useEffect(() => {
    const place = savedPlace();
    setEpisodeBeatStep(place?.step ?? 0);
    setUsedOptionIds(place?.used ?? []);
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
  // What the next step of the bond needs, as a checklist (the heart line under the replies).
  const gate = bondGate(companion, gameState);
  const lovedGiftNames = knownLovedGifts(companion, gameState);

  const [portraitFailed, setPortraitFailed] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [showThoughts, setShowThoughts] = useState(true);
  // The header's tools (gift, about, thoughts, the whole picture) fold behind one button so the illustration
  // keeps the room (playtest); they slide out to the left when it is tapped.
  const [toolsOpen, setToolsOpen] = useState(false);
  // Stat changes ("+3 Affection") only when the player asked for them in Settings.
  const showChoiceEffects = usePref("showChoiceEffects");
  const [sceneExpanded, setSceneExpanded] = useState(false);
  const feedRef = useRef<HTMLDivElement | null>(null);
  // The talk opens once her picture and the scene behind her are decoded (it used to open on bare
  // paper, then the scene and then her portrait faded in one after the other).
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ready = useWindowReady(rootRef);
  // The one scene entrance and exit; the page beneath rests while the talk covers it (ui/useSceneLayer).
  const { sceneClass, leave: closeScene } = useSceneLayer(onClose);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const chatSettledRef = useRef(false);

  const moodArt = resolveConversationMoodIllustration(companion, {
    beatTitle: dynamicBeat.sceneTitle,
    beatNarrative: dynamicBeat.sceneNarrative,
    beatTheme: dynamicBeat.episodeId,
    messages,
    explicitTone:
      lastTurnMoodTone,
    isFadeToBlack: lastTurnFade,
  });
  // A turning-point talk's own CG (art/gemini/talks/<talk id>, 4:5) fills the screen while it plays; once the
  // talk has ended (its closing line showing) her mood portraits come back at once, without leaving the
  // conversation (playtest: the CG stayed until the conversation was reopened).
  // Match the exact reply, including resumed conversations and closing lines.
  const episode = dynamicBeat.episodeId ?? "";
  const direction = companion.id === "yunxi" ? scenes[episode] : undefined;
  const liveScene = !!direction && !lastTurnFade && (!direction.private || lingerieUnlocked(companion));
  const fitting = React.useContext(TeaWardrobe);
  const season = liveScene ? seasonFor(looksNow(companion)) : undefined;
  const teaLook = fitting ?? (season === "summer" ? "summer" : "guardian");
  const acting = {episode, choice:usedOptionIds[usedOptionIds.length - 1],season, outfit:teaLook};
  const talkCg = dynamicBeat.episodeConcluded && !liveScene ? undefined : artFor("talks", dynamicBeat.episodeId);
  // When a turn draws the curtain (after her first night), one of her night paintings fills the screen instead.
  const nightCg = lastTurnFade ? nightPainting(companion, (companion.trystCount ?? 0) + messages.length) : undefined;
  const sceneCg = nightCg ?? talkCg;
  const art = sceneCg ? { ...moodArt, portraitUrl: sceneCg, imageClassName: "object-cover object-top", imageFilter: undefined } : moodArt;
  const artKey = liveScene ? dynamicBeat.episodeId : `${art.portraitUrl}_${art.mood}`;
  const firstArtKey = useRef(artKey);
  // A realm maiden talks in her own colours (her book's paper, ink and flourishes), as her campaign and scenes do;
  // a new talk of hers opens on a title card: her seal, the talk's name, her divider.
  const look = maidenLook(companion.id);
  useLacquer(companion.id);
  const titleKey = `${companion.id}:${dynamicBeat.episodeId}:${gameState.day}`;
  const freshTalk =
    Boolean(look) && !dynamicBeat.episodeConcluded && dynamicBeat.beatNumber === 1 && dynamicBeat.options.length > 0 && Boolean(dynamicBeat.sceneTitle);
  const [, setTitleTick] = useState(0);
  const showTitle = freshTalk && ready && !TITLED_TALKS.has(titleKey);
  const terraceSince = React.useMemo(() => performance.now(), [episodeBeatStep, showTitle, artKey]);
  const endTitle = () => {
    TITLED_TALKS.add(titleKey);
    setTitleTick((n) => n + 1);
  };
  useEffect(() => {
    if (!showTitle) return;
    const t = window.setTimeout(endTitle, 2400);
    return () => window.clearTimeout(t);
  }, [showTitle, titleKey]);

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
        label: `◆ +${aweDelta} Awe`,
        cls: "border-[#f4d58d]/85 bg-[#3d2b12]/92 text-[#fff0c2]",
      });
    }
    if (heartsDelta > 0) {
      chips.push({
        key: "hearts",
        label: `♥ Affinity Rank ${courtingProfile.confidantRoman} (${courtingProfile.hearts}/10)`,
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
      el.scrollTo({ top: el.scrollHeight, behavior: "instant" });
      chatSettledRef.current = true;
    }
  }, [activeChatTab, companion.id]);

  // Playtest: opening the answers made the feed jump up and down (a smooth scroll aimed at a target that moved
  // while the answer sheet slid up). Now: (1) only new content scrolls, smoothly; (2) while the feed resizes
  // (a sheet opening or closing, a card growing), it stays pinned to the latest line instantly, frame by frame,
  // as long as you were at the bottom; scrolled up to reread, it leaves you where you are.
  const stickRef = useRef(true);
  useEffect(() => {
    const el = feedRef.current;
    if (!el || activeChatTab !== "chat") return;
    const onScroll = () => {
      stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 56;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(() => {
          // "instant": the feed's .smooth-scroll would otherwise animate this and lag behind the layout.
          if (stickRef.current) el.scrollTo({ top: el.scrollHeight, behavior: "instant" });
        })
      : null;
    ro?.observe(el);
    for (const child of Array.from(el.children)) ro?.observe(child);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro?.disconnect();
    };
  }, [activeChatTab, companion.id, messages.length]);

  useEffect(() => {
    if (activeChatTab !== "chat" || !chatSettledRef.current) return;
    const el = feedRef.current;
    if (!el) return;
    stickRef.current = true;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeChatTab, messages.length, isSendingChat, chatError]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeScene();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeScene]);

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
      (!m.reqTalk || (gameState.companionStoryProgress?.[companion.id]?.completedEpisodes ?? []).includes(m.reqTalk)) &&
      (m.reqAwe === undefined || companion.awe >= m.reqAwe) &&
      (m.reqRenown === undefined || gameState.fame.renown >= m.reqRenown) &&
      (m.reqDread === undefined || gameState.fame.dread >= m.reqDread) &&
      (!m.reqAlignment || m.reqAlignment.includes(alignment.type)) &&
      // Her talks first, and a rest between scenes (game/bondPacing.ts).
      !bondScenePace(m, companion, gameState)
  );

  const getOwnedGiftCount = (key: TailoredGiftKey): number => {
    if (key === "qiPill") return gameState.pills.qiPill ?? 0;
    if (key === "lotusIncense") return gameState.pills.lotusIncense ?? 0;
    return gameState.herbs[key as CropKey] ?? 0;
  };

  const totalOwnedGifts = COMPANION_GIFT_CATALOG.reduce(
    (sum, g) => sum + getOwnedGiftCount(g.key),
    0
  );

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
    // The beat's scene goes into the history with the reply, so the log reads in order later.
    void onSelectDialogueOption(companion.id, opt, { episodeId, isFinalBeat, beatNarrative: dynamicBeat.sceneNarrative });
  };

  const handleOfferGift = (key: TailoredGiftKey) => {
    if (!onGiftItem || getOwnedGiftCount(key) <= 0 || giftLimitReached) return;
    onGiftItem(companion.id, key);
    setIsGiftDrawerOpen(false);
    setIsResponseOpen(false);
  };

  const fadeMask = "linear-gradient(to bottom, #000 0%, #000 54%, transparent 96%)";

  // Collapse any consecutive proactive messages from earlier saves so "Sought You Out" never repeats back-to-back
  const shownStatBatches = showChoiceEffects
    ? floatingStatBatches
    : floatingStatBatches
        .map((b) => ({ ...b, chips: b.chips.filter((c) => !isStatDelta(c.label)) }))
        .filter((b) => b.chips.length > 0);

  // Visits ("sought you out") live in her History, not in the conversation (older saves filed them here).
  const displayMessages = messages.filter((msg) => !msg.isProactive);

  // Earlier days fold into "▸ Day" dividers so the screen stays tidy while every scene stays re-readable.
  // The most recent day with messages stays open (even if that was yesterday).
  const dayKey = (t: number) => new Date(t).toDateString();
  const latestDay = displayMessages.length ? dayKey(displayMessages[displayMessages.length - 1].timestamp) : "";
  const firstOpenIdx = displayMessages.findIndex((m) => dayKey(m.timestamp) === latestDay);
  const foldedDays: { key: string; label: string; msgs: ChatMessage[] }[] = [];
  displayMessages.slice(0, Math.max(0, firstOpenIdx)).forEach((m) => {
    const k = dayKey(m.timestamp);
    const last = foldedDays[foldedDays.length - 1];
    if (last?.key === k) last.msgs.push(m);
    else
      foldedDays.push({
        key: k,
        label: new Date(m.timestamp).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" }),
        msgs: [m],
      });
  });

  // Find index of the last companion message so clicking it toggles the response drawer
  let lastCompanionMsgIndex = -1;
  for (let i = displayMessages.length - 1; i >= 0; i -= 1) {
    if (displayMessages[i].role === "companion") {
      lastCompanionMsgIndex = i;
      break;
    }
  }

  const headerShell =
    "pressable shrink-0 items-center justify-center rounded-full";
  const headerIdle = "round-lacquer";
  const headerBtn = `${headerShell} ${headerIdle} grid h-11 w-11`;
  const segBtn = (active: boolean, dark: boolean) =>
    `pressable flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-3 text-[12.5px] font-semibold transition-colors ${
      active
        ? dark
          ? "bg-[#f1eee6] text-[#18191e]"
          : "bg-ink text-paper-2"
        : dark
        ? "text-[#e9dcc0] hover:text-white"
        : "text-ink-2 hover:text-ink"
    }`;
  const choiceCount = dynamicBeat.episodeConcluded ? 0 : dynamicBeat.options.length;
  const episodeDone = dynamicBeat.episodeConcluded;
  // A talk is waiting on the player: its current beat is shown as her latest bubble, at the bottom of
  // the feed right above the replies (it used to sit above all the history, so a reach-out that
  // arrived meanwhile looked like the line the player was answering).
  const activePrompt = !episodeDone && choiceCount > 0 && Boolean(dynamicBeat.sceneNarrative);
  const affName = companion.gender === "male" ? "Brotherhood" : "Affection";

  return createPortal(
    <LoreScope skip={[companionLoreId(companion.id)]}>
    <div
      ref={rootRef}
      className={`fixed inset-0 z-[56] flex justify-center bg-[#120e0a] ${ready ? sceneClass : "opacity-0"}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="companion-chat-name"
    >
      <div
        className={`relative flex h-[100dvh] w-full max-w-2xl flex-col overflow-hidden${look ? ` maiden-talk ${look.paper}` : ""}`}
        style={
          look
            ? look.style
            : {
                backgroundColor: "var(--paper)",
                backgroundImage:
                  "var(--paper-noise), radial-gradient(120% 70% at 50% 100%, var(--paper-2) 0%, var(--paper) 55%, var(--paper-3) 100%)",
              }
        }
      >
        {showTitle && (
          <button
            type="button"
            onClick={endTitle}
            aria-label="Go on"
            className="cs-window cs-dark cs-veil absolute inset-0 z-40 flex flex-col items-center justify-center px-8 text-center"
          >
            <span className="relative grid place-items-center">
              <span aria-hidden className="cq-ray cs-ray absolute h-56 w-56 rounded-full" />
              <span className="cq-seal book-seal relative grid h-20 w-20 place-items-center rounded-[6px] font-heading text-[40px]">{look?.glyph ?? "緣"}</span>
            </span>
            <p className="cq-rise relative mt-6 text-[12px] font-bold uppercase tracking-[0.3em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.7s" }}>
              {companion.name}
            </p>
            <h2 className="cq-rise relative mt-2 font-heading text-[28px] leading-tight text-white" style={{ animationDelay: "0.9s" }}>
              {dynamicBeat.sceneTitle}
            </h2>
            {look && <ThemeDivider theme={look.theme} className="cq-rise relative mt-4" />}
          </button>
        )}
        {/* ===== Character illustration: ink-washed scene that fades into the paper below ===== */}
        <div
          key={artKey}
          // Fades only when her mood changes the picture; the first one arrives with the window.
          className={`${artKey !== firstArtKey.current ? "anim-fade " : ""}pointer-events-none absolute inset-x-0 top-0 h-[68dvh] overflow-hidden`}
          aria-hidden="true"
        >
          {liveScene ? (
            <div className="absolute inset-0" style={{ WebkitMaskImage: fadeMask, maskImage: fadeMask }}>
              <Scene {...acting} since={terraceSince} compact={isResponseOpen || isGiftDrawerOpen} step={episodeBeatStep} tone={lastTurnMoodTone} paused={showTitle || artOnly || activeChatTab !== "chat"}/>
              {/* Keep the original story plate discoverable in the existing archive. */}
              <img src={talkCg} hidden alt="" />
            </div>
          ) : <>
          {!backdropFailed && (
            <DaoImg
              src={art.backdropUrl}
              alt=""
              onError={() => setBackdropFailed(true)}
              className="absolute inset-0 h-full w-full object-cover opacity-50"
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
                background: `radial-gradient(circle at 50% 35%, ${companion.bg} 0%, transparent 72%)`,
                WebkitMaskImage: fadeMask,
                maskImage: fadeMask,
              }}
            >
              <span className="font-heading text-7xl font-bold text-[#fbfaf6]/80">{companion.name.slice(0, 2)}</span>
            </div>
          )}
          </>}
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#120e0a]/80 via-[#120e0a]/30 to-transparent" />
        </div>

        {/* ===== Header, one row: back, name & affection, gift, about, thoughts, the whole picture ===== */}
        <header className="relative z-10 px-3 pb-1" style={{ paddingTop: "calc(var(--safe-top) + 8px)" }}>
          <div className="relative flex items-center gap-2">
            <button type="button" onClick={closeScene} aria-label="Close conversation" className={headerBtn}>
              <InkIcon name="back" size={22} />
            </button>

            {/* Her name gives way to the tools while they are out (playtest: they ran into it). */}
            <div className={`min-w-0 flex-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)] ${toolsOpen ? "invisible" : ""}`}>
              <h2
                id="companion-chat-name"
                className="flex items-center gap-1.5 truncate font-heading text-[19px] font-extrabold leading-tight text-[#fcfbf8]"
              >
                {look?.glyph && (
                  <span aria-hidden className="book-seal grid h-6 w-6 shrink-0 place-items-center rounded-[3px] text-[13px] font-normal">
                    {look.glyph}
                  </span>
                )}
                <span className="truncate">{companion.name}</span>
              </h2>
              <span
                className={`mt-0.5 inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-px text-[11.5px] font-semibold tabular-nums ${
                  pulsingStats.affection
                    ? "anim-counter-pop border-[#ff8fa6] bg-[#9e2433]/92 text-[#ffe4ea]"
                    : "border-[#ff9fb4]/40 bg-[#18191e]/70 text-[#ffb3c3]"
                }`}
              >
                <Heart className="h-3 w-3 fill-current" />
                <span>
                  {companion.gender === "male" ? "Bond" : "Affection"} {companion.affection}
                </span>
              </span>
            </div>

            {toolsOpen && (
              <div className="tools-expand absolute inset-y-0 right-[3.25rem] flex items-center gap-2">
            {onGiftItem && (
              <button
                type="button"
                onClick={() => {
                  setActiveChatTab("chat");
                  setIsResponseOpen(false);
                  setIsGiftDrawerOpen((v) => !v);
                }}
                aria-label={`Offer gift to ${companion.name}`}
                aria-pressed={isGiftDrawerOpen}
                title={`Gifts · ${totalOwnedGifts} owned`}
                className={`${headerShell} flex h-11 gap-1 px-3 ${
                  isGiftDrawerOpen ? "border-[1.5px] border-gold-2 bg-gold-2 text-[#16171c]" : headerIdle
                }`}
              >
                <Gift className="h-4 w-4" />
                <span className="text-[12px] font-bold tabular-nums">{totalOwnedGifts}</span>
              </button>
            )}
            {/* About (her state, background, desires) as one toggle in the row (it used to be a second row over her face). */}
            <button
              type="button"
              onClick={() => {
                setIsGiftDrawerOpen(false);
                setIsResponseOpen(false);
                setActiveChatTab(activeChatTab === "details" ? "chat" : "details");
              }}
              aria-label={activeChatTab === "details" ? "Back to the dialogue" : `About ${companion.name}`}
              aria-pressed={activeChatTab === "details"}
              title={activeChatTab === "details" ? "Back" : "About"}
              className={`${headerShell} grid h-11 w-11 ${activeChatTab === "details" ? "border-[1.5px] border-gold-2 bg-gold-2 text-[#16171c]" : headerIdle}`}
            >
              <BookOpen className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setShowThoughts((v) => !v)}
              aria-label={showThoughts ? "Hide inner thoughts" : "Show inner thoughts"}
              aria-pressed={showThoughts}
              title={showThoughts ? "Hide inner thoughts" : "Show inner thoughts"}
              className={headerBtn}
            >
              {showThoughts ? <Eye className="h-[18px] w-[18px]" /> : <EyeOff className="h-[18px] w-[18px]" />}
            </button>
            <button
              type="button"
              onClick={() => setArtOnly(true)}
              aria-label="Show the whole illustration"
              title="Whole picture"
              className={headerBtn}
            >
              <ImageIcon className="h-[18px] w-[18px]" />
            </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setToolsOpen((v) => !v)}
              aria-expanded={toolsOpen}
              aria-label={toolsOpen ? "Fold the tools away" : "Show the tools: gifts, about, thoughts, the whole picture"}
              title={toolsOpen ? "Fold away" : "Tools"}
              className={headerBtn}
            >
              {/* ⋯ to open, ✕ to fold away: never the back button's chevron. */}
              {toolsOpen ? <XIcon className="h-5 w-5" /> : <MoreHorizontal className="h-5 w-5" />}
            </button>
          </div>

        </header>

        {/* ===== Floating stat notifications (Affection, Trust, Awe, Affinity Rank) ===== */}
        {activeChatTab === "chat" && shownStatBatches.length > 0 && (
          <div
            className="pointer-events-none absolute inset-x-0 top-[124px] z-30 flex flex-col items-center gap-1.5 px-4"
            aria-live="polite"
          >
            {shownStatBatches.map((batch) => (
              <div key={batch.id} className="anim-stat-float-up flex flex-wrap items-center justify-center gap-1.5">
                {batch.chips.map((chip) => (
                  <span
                    key={chip.key}
                    className={`rounded-full border px-2.5 py-1 text-xs font-bold tabular-nums shadow-[0_6px_18px_rgba(0,0,0,0.45)] ${chip.cls}`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}

        {activeChatTab === "details" ? (
          /* ===== About tab: state, background and desires ===== */
          <div
            key="details-tab"
            ref={detailsRef}
            className="smooth-scroll relative z-10 mt-2 flex-1 space-y-3 overflow-y-auto overscroll-contain px-3 pt-1"
            style={{ paddingBottom: "calc(var(--safe-bottom) + 24px)" }}
          >
            <Panel animate>
              <div className="flex items-start gap-3">
                <DaoImg
                  src={liveScene ? companion.portraitUrl : art.portraitUrl}
                  alt={companion.name}
                  className="h-24 w-[72px] shrink-0 rounded-md border border-[color:var(--thread)] object-cover object-top shadow-[0_2px_8px_rgba(20,20,30,0.25)]"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start gap-1.5">
                    <h3 className="min-w-0 flex-1 font-heading text-[18px] font-extrabold leading-tight text-ink">
                      {companion.name}
                    </h3>
                    {gameState.favoriteCompanionId === companion.id && (
                      <Seal glyph="后" size={22} label="Crowned Favourite" />
                    )}
                  </div>
                  <p className="mt-0.5 text-[12px] font-semibold leading-snug text-gold">
                    {companion.title} · {companion.sectRole}
                  </p>
                  {companion.formalRank && (
                    <p className="text-[11.5px] font-semibold text-jade">{formalRankTitle(companion)}</p>
                  )}
                  <div className="mt-1.5 text-[11.5px] font-bold text-ink-2">
                    Affinity Rank {courtingProfile.confidantRoman} · {courtingProfile.arcanaTitle}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 shrink-0 fill-vermilion text-vermilion" aria-hidden="true" />
                    <ProgressBar
                      value={courtingProfile.hearts / 10}
                      tone="vermilion"
                      size="sm"
                      label={`${courtingProfile.hearts} of 10 hearts`}
                    />
                    <span className="shrink-0 text-[11.5px] font-bold tabular-nums text-vermilion">
                      {courtingProfile.hearts}/10
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-2">
                <strong className="text-ink">
                  {courtingProfile.archetypeLabel}: {courtingProfile.dispositionStage}.
                </strong>{" "}
                <span className="italic">{courtingProfile.dispositionDesc}</span>
              </p>
              <p className="mt-1 text-[12px] font-medium text-jade">{courtingProfile.pacingHint}</p>

              <div className="mt-3 grid grid-cols-4 gap-2">
                <StatTile label={affName} value={companion.affection} tone="vermilion" />
                <StatTile label="Trust" value={companion.trust} tone="jade" />
                <StatTile label="Awe" value={companion.awe} tone="gold" />
                <StatTile
                  label={companion.gender === "female" ? "Jealousy" : "Rank"}
                  value={companion.gender === "female" ? companion.jealousy : `Lv.${companion.level}`}
                />
              </div>

              <div className="mt-3 rounded-md bg-paper-4 px-3 py-2">
                <div className="text-[12px] font-semibold text-ink">
                  Mood: {art.sceneName} · <span className="text-gold">{art.moodReason}</span>
                </div>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-3">{art.atmosphereNote}</p>
              </div>
            </Panel>

            <Panel>
              <ScrollHeader
                title={companion.gender === "female" ? "Desires & preferences" : "Oath & preferences"}
              />
              {companion.spicyQuirk && (
                <div className="mb-1 rounded-md bg-vermilion/8 px-3 py-2 text-[12.5px] leading-relaxed text-[#611521]">
                  <span className="font-bold text-vermilion">
                    {companion.gender === "female" ? "Private Desire: " : "Personal Code: "}
                  </span>
                  {companion.spicyQuirk}
                </div>
              )}
              <div className="divide-y divide-[color:var(--hairline)]">
                {companion.personalityTags && companion.personalityTags.length > 0 && (
                  <InfoRow label="Temperament" tone="text-[#593b8b]">
                    {companion.personalityTags.join(" · ")}
                  </InfoRow>
                )}
                {companion.favoriteThings && companion.favoriteThings.length > 0 && (
                  <InfoRow label="Treasures & pleasures" tone="text-jade">
                    {companion.favoriteThings.join(" · ")}
                  </InfoRow>
                )}
                {companion.petPeeves && companion.petPeeves.length > 0 && (
                  <InfoRow label="Dislikes & pet peeves" tone="text-vermilion">
                    {companion.petPeeves.join(" · ")}
                  </InfoRow>
                )}
                {companion.likes.some((id) => hasMetCompanion(gameState, id)) && (
                  <InfoRow label="Inner Court friends" tone="text-gold">
                    {companion.likes
                      .filter((id) => hasMetCompanion(gameState, id))
                      .map((id) => gameState.companions.find((x) => x.id === id)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </InfoRow>
                )}
                {companion.dislikes.some((id) => hasMetCompanion(gameState, id)) && (
                  <InfoRow label="Rivals" tone="text-vermilion">
                    {companion.dislikes
                      .filter((id) => hasMetCompanion(gameState, id))
                      .map((id) => gameState.companions.find((x) => x.id === id)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </InfoRow>
                )}
              </div>
            </Panel>

            <Panel padding="sm">
              <Collapse title="Background">
                <p className="text-[12.5px] leading-relaxed text-ink-2">{companion.bio}</p>
                {companion.backstory && companion.backstory !== companion.bio && (
                  <p className="mt-2 whitespace-pre-line text-[12.5px] leading-relaxed text-ink-3">
                    {companion.backstory}
                  </p>
                )}
              </Collapse>
            </Panel>

            <Button
              variant="ghost"
              size="md"
              block
              onClick={() => onOpenProfile(companion.id)}
              icon={<User className="h-4 w-4" />}
            >
              Profile
            </Button>
          </div>
        ) : (
          /* ===== Chat feed: starts below the face, fades softly at its top edge ===== */
          <div
            key="chat-tab"
            ref={feedRef}
            className={`smooth-scroll relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-3 pt-6 ${
              isResponseOpen || isGiftDrawerOpen ? "mt-[8dvh]" : "mt-[26dvh]"
            }`}
            style={{
              // The last note keeps clear of the gesture bar and the screen's rounded corners (playtest).
              paddingBottom: isResponseOpen || isGiftDrawerOpen ? 12 : "calc(var(--safe-bottom-ui) + 22px)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 42px)",
              maskImage: "linear-gradient(to bottom, transparent 0, #000 42px)",
            }}
          >
            <div className="anim-chat-settle mt-auto space-y-3">
              {/* Current scene (tap to read it all) */}
              {!activePrompt && (
              <button
                type="button"
                onClick={() => setSceneExpanded((v) => !v)}
                aria-expanded={sceneExpanded}
                className="talk-her anim-panel-enter relative block w-full rounded-lg border border-[color:var(--thread)] bg-paper-2/94 px-3.5 py-2.5 text-left shadow-[0_3px_12px_rgba(40,25,10,0.22)]"
              >
                {look && <ThemeCorner theme={look.theme} className="absolute -left-px -top-px h-7 w-7 opacity-60" />}
                {/* Her flourish hugs the corner; the first line starts beside it, not on it. */}
                <span className={`flex items-start gap-2 ${look ? "pl-4" : ""}`}>
                  <Seal glyph="景" size={20} className="mt-px" />
                  <span className="min-w-0 flex-1">
                    <span className="talk-her-name block text-[11px] font-bold uppercase leading-snug tracking-[0.08em] text-vermilion">
                      {dynamicBeat.sceneTitle}
                    </span>
                    <span className="block text-[11px] text-ink-3">{art.moodReason}</span>
                  </span>
                  <ChevronDown
                    className={`mt-0.5 h-4 w-4 shrink-0 text-ink-3 transition-transform ${sceneExpanded ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </span>
                <span
                  className={`mt-1.5 block text-[12.5px] leading-relaxed text-ink-2 ${sceneExpanded ? "" : "line-clamp-3"}`}
                >
                  <Actions text={dynamicBeat.sceneNarrative} />
                </span>
              </button>
              )}

              {/* Chat bubbles */}
              {displayMessages.length === 0 && activePrompt ? null : displayMessages.length === 0 ? (
                <Bubble
                  speaker={companion.name}
                  tone="companion"
                  text={
                    dynamicBeat.sceneNarrative
                      ? `${companion.name} waits for your answer.`
                      : getCompanionLine(companion, alignment.type)
                  }
                  thought={showThoughts ? companion.lastThought || courtingProfile.dispositionStage : undefined}
                  // Her last real thought is an inner thought; the fallback is a mood label (Session 7).
                  thoughtLabel={companion.lastThought ? "Inner thought" : "Mood"}
                  theme={look?.theme}
                  italic
                  isLastCompanionBubble={!isSendingChat}
                  isResponseOpen={isResponseOpen}
                  choiceCount={choiceCount}
                  episodeConcluded={episodeDone}
                  onToggleResponse={() => {
                    setIsGiftDrawerOpen(false);
                    setIsResponseOpen((v) => !v);
                  }}
                />
              ) : (
                <>
                {foldedDays.map((d) => (
                  <details key={d.key} className="group rounded-lg border border-[color:var(--hairline)] bg-paper-3/50">
                    <summary className="pressable flex min-h-[40px] cursor-pointer list-none items-center gap-2 px-3 text-[12px] font-semibold text-ink-3 [&::-webkit-details-marker]:hidden">
                      <FoldToggle size="sm" />
                      <span className="flex-1">{d.label}</span>
                      <span className="tabular-nums">{d.msgs.length} lines</span>
                    </summary>
                    <div className="space-y-2.5 px-2 pb-2.5">
                      {d.msgs.map((msg) => (
                        <Bubble
                          key={msg.id}
                          speaker={msg.role === "user" ? gameState.protagonist.name : companion.name}
                          tone={msg.isFadeToBlack ? "fade" : msg.role === "user" ? "user" : "companion"}
                          text={msg.text}
                          thought={showThoughts && msg.role === "companion" ? msg.innerThought : undefined}
                          stats={oldWording(showChoiceEffects ? msg.statSummary : withoutStatNumbers(msg.statSummary))}
                          isProactive={msg.isProactive}
                          origin={chatOrigin(companion.id, msg)}
                          theme={look?.theme}
                          quiet
                        />
                      ))}
                    </div>
                  </details>
                ))}
                {displayMessages.map((msg, idx) => {
                  if (idx < firstOpenIdx) return null;
                  const isLastCompanion = idx === lastCompanionMsgIndex && !isSendingChat && !activePrompt;
                  return (
                    <Bubble
                      key={msg.id}
                      speaker={msg.role === "user" ? gameState.protagonist.name : companion.name}
                      tone={msg.isFadeToBlack ? "fade" : msg.role === "user" ? "user" : "companion"}
                      text={msg.text}
                      thought={showThoughts && msg.role === "companion" ? msg.innerThought : undefined}
                      stats={oldWording(showChoiceEffects ? msg.statSummary : withoutStatNumbers(msg.statSummary))}
                      isProactive={msg.isProactive}
                      origin={chatOrigin(companion.id, msg)}
                      theme={look?.theme}
                      isLastCompanionBubble={isLastCompanion}
                      isResponseOpen={isResponseOpen}
                      choiceCount={choiceCount}
                      episodeConcluded={episodeDone}
                      floatingBatch={
                        isLastCompanion && shownStatBatches.length > 0
                          ? shownStatBatches[shownStatBatches.length - 1]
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
                })}
                </>
              )}

              {/* The talk's current beat, as her latest line (tap to open the replies) */}
              {activePrompt && !isSendingChat && (
                <Bubble
                  key={`beat_${dynamicBeat.episodeId}_${dynamicBeat.beatNumber}`}
                  speaker={`${companion.name} · ${dynamicBeat.sceneTitle}`}
                  tone="companion"
                  text={dynamicBeat.sceneNarrative}
                  theme={look?.theme}
                  isLastCompanionBubble
                  isResponseOpen={isResponseOpen}
                  choiceCount={choiceCount}
                  episodeConcluded={episodeDone}
                  onToggleResponse={() => {
                    setIsGiftDrawerOpen(false);
                    setIsResponseOpen((v) => !v);
                  }}
                />
              )}

              {isSendingChat && (
                <div className="anim-panel-enter w-fit rounded-lg rounded-tl-sm border border-[color:var(--thread)] bg-paper-4/95 py-1.5 pl-2 pr-3.5 text-[12.5px] italic text-ink-3 shadow-[0_2px_8px_rgba(40,25,10,0.18)]">
                  <span className="flex items-center gap-2">
                    <DaoWait size={30} />
                    {companion.name} considers your words…
                  </span>
                </div>
              )}
              {chatError && (
                <div className="anim-panel-enter rounded-lg border border-vermilion/30 bg-[#f8e4e0] px-3 py-2 text-[12.5px] text-[#611521]">
                  {chatError}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===== Bottom drawer (chat tab): heart event, gift pouch, reply choices / AI input ===== */}
        {activeChatTab === "chat" && (readyMilestones.length > 0 || isGiftDrawerOpen || isResponseOpen) && (
          <div
            className={`anim-sheet-up relative z-10 rounded-t-2xl border-t border-[color:var(--thread)] bg-paper-2 px-3 pt-2.5 shadow-[0_-10px_28px_rgba(40,25,10,0.22)]${
              look ? ` talk-drawer ${look.paper}` : ""
            }`}
            style={{
              paddingBottom: "calc(var(--safe-bottom-ui) + 14px)",
              backgroundImage: "var(--paper-noise)",
            }}
          >
            {look && <ThemeDivider theme={look.theme} small className="-mt-1 mb-1" />}
            {/* Ready milestone / heart event */}
            {readyMilestones.length > 0 && (
              <div className="mb-2 space-y-1.5">
                {readyMilestones.slice(0, 1).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onTriggerMilestone(companion.id, m)}
                    className="pressable flex min-h-[48px] w-full items-center justify-between gap-2 rounded-lg bg-[linear-gradient(#b23b30,#8f2a22)] px-3 py-2 text-left text-[13px] font-semibold text-[#fffaf2] shadow-[0_2px_0_#6c1e18,inset_0_0_0_1px_rgba(255,255,255,0.15)]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <Crown className="h-4 w-4 shrink-0 text-gold-2" />
                      <span className="truncate">
                        {m.elevationRank
                          ? `${m.title} · rise to ${m.elevationRank}`
                          : `${m.title} · ready`}
                      </span>
                    </span>
                    <span className="shrink-0 rounded-full bg-gold-2 px-2.5 py-0.5 text-[11px] font-bold text-[#16171c]">
                      Begin ›
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Gift pouch */}
            {isGiftDrawerOpen && onGiftItem && (
              <div className="anim-panel-enter">
                <div className="flex items-center gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading text-[15px] font-extrabold text-ink">Offer a gift</span>
                      <span
                        className={`text-[11.5px] font-bold tabular-nums ${
                          giftLimitReached ? "text-vermilion" : "text-jade"
                        }`}
                      >
                        Today {giftsUsedToday}/{DAILY_GIFT_LIMIT}
                      </span>
                    </div>
                    <p className="text-[11.5px] leading-snug text-ink-3">
                      {giftLimitReached
                        ? "Daily limit reached · more on a new Sect Day"
                        : `Loved gifts +3 ${affName}, +2 Trust`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsGiftDrawerOpen(false)}
                    aria-label="Close gifts"
                    className="pressable -mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-2"
                  >
                    <InkIcon name="close" size={18} />
                  </button>
                </div>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                  {COMPANION_GIFT_CATALOG.map((item) => {
                    const count = getOwnedGiftCount(item.key);
                    const tastes = knownTastes(gameState, companion.id, courtingProfile);
                    const isLoved = tastes.loved.includes(item.key);
                    const isLiked = !isLoved && tastes.liked.includes(item.key);
                    return (
                      <GiftTile
                        key={item.key}
                        giftKey={item.key}
                        name={item.shortName}
                        count={count}
                        loved={isLoved}
                        liked={isLiked}
                        disabled={count <= 0 || giftLimitReached}
                        onGive={() => handleOfferGift(item.key)}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reply choices (scripted) or free AI chat — opened by tapping the last companion bubble */}
            {isResponseOpen && (
              <div className="anim-panel-enter space-y-2">
                <div className="flex items-center gap-1.5">
                  <div
                    className="grid min-w-0 flex-1 grid-cols-2 gap-0.5 rounded-full border border-ink/20 bg-paper-4 p-0.5"
                    role="tablist"
                    aria-label="Conversation mode"
                  >
                    {(
                      [
                        { id: "scripted", label: "Story choices", Icon: MessageSquare },
                        { id: "ai", label: "Free talk", Icon: Sparkles },
                      ] as const
                    ).map(({ id, label, Icon }) => (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={id === "scripted"}
                        onClick={() => {
                          setLastTurnMoodTone(null);
                          // Free talk has its own screen and thread, apart from the story.
                          if (id === "ai") onOpenFreeTalk();
                        }}
                        className={segBtn(id === "scripted", false)}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {(
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {/* How far the moment has gone, as quiet ink dots (no "Part 2/3"). */}
                      {dynamicBeat.episodeConcluded ? (
                        <span className="px-1 text-[11.5px] italic text-ink-3">The moment settles</span>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 px-1"
                          aria-label={`${dynamicBeat.beatNumber} of ${dynamicBeat.totalBeats}`}
                        >
                          {Array.from({ length: dynamicBeat.totalBeats }, (_, i) => (
                            <span
                              key={i}
                              className={`h-1.5 w-1.5 rounded-full ${i < dynamicBeat.beatNumber ? "bg-vermilion/80" : "bg-ink/20"}`}
                            />
                          ))}
                        </span>
                      )}
                      {aiReady() && <button
                        type="button"
                        onClick={onToggleAiFreshProse}
                        aria-pressed={gameState.aiFreshProse}
                        title="Fresh wording each telling"
                        className="pressable inline-flex min-h-[36px] items-center"
                      >
                        <span
                          className={`tap-40 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                            gameState.aiFreshProse
                              ? "border-[#593b8b] bg-[#593b8b] text-white"
                              : "border-ink/20 text-ink-3"
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          Varied wording {gameState.aiFreshProse ? "on" : "off"}
                        </span>
                      </button>}
                    </div>
                    <div className="text-[12px] leading-snug text-ink-2">
                      <p className="flex items-center gap-1.5">
                        <Heart className="h-3 w-3 shrink-0 fill-vermilion text-vermilion" />
                        {gate.note ? (
                          <span className="font-semibold text-ink">{gate.note}</span>
                        ) : gate.needs.length ? (
                          <span>
                            Next up: <span className="font-semibold text-ink">{gate.title}</span>
                          </span>
                        ) : (
                          <span className="font-semibold text-ink">{gate.title}</span>
                        )}
                      </p>
                      {!gate.note && gate.needs.length > 0 && (
                        <ul className="mt-1.5 flex flex-wrap gap-1.5 pl-[18px]" aria-label={`What ${gate.title.toLowerCase()} needs`}>
                          {gate.needs.map((n) => (
                            <li
                              key={n.label}
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11.5px] ${
                                n.met ? "border-jade/40 bg-jade/10 text-jade" : "border-ink/20 bg-paper-4/60 text-ink-2"
                              }`}
                            >
                              {n.met && <Check className="h-3 w-3" aria-label="done" />}
                              {gateNeedLabel(n)}
                            </li>
                          ))}
                        </ul>
                      )}
                      {lovedGiftNames.length > 0 && (
                        <p className="mt-1 pl-[18px] text-ink-3">Loved gifts: {lovedGiftNames.join(", ")}</p>
                      )}
                    </div>

                    {dynamicBeat.episodeConcluded ? (
                      <div className="rounded-lg bg-paper-4 p-3">
                        <div className="font-heading text-[14.5px] font-bold text-ink">
                          The moment draws to a close
                        </div>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-ink-2">
                          {dynamicBeat.conclusionSummary}
                        </p>
                        {/* Free talk lives in the Story choices | Free talk switch just above. */}
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {onGiftItem && !giftLimitReached && (
                            <Button
                              variant="gold"
                              size="sm"
                              onClick={() => {
                                setIsResponseOpen(false);
                                setIsGiftDrawerOpen(true);
                              }}
                              icon={<Gift className="h-4 w-4" />}
                            >
                              Gift ({giftsUsedToday}/{DAILY_GIFT_LIMIT})
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onOpenProfile(companion.id)}
                            icon={<User className="h-4 w-4" />}
                          >
                            Profile
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="smooth-scroll max-h-[min(50dvh,460px)] space-y-1.5 overflow-y-auto overscroll-contain pr-0.5">
                        {dynamicBeat.options.map((opt, i) => {
                          const badge = TONE_STYLE[opt.tone] ?? TONE_STYLE.charm;
                          const check = checkOptionRequirements(opt.req, companion, gameState);
                          return (
                            <InkChoice
                              key={opt.id ?? `${episodeBeatStep}_${i}`}
                              index={i + 1}
                              disabled={isSendingChat || !check.met}
                              onClick={() => handleSelectScripted(opt)}
                              className="anim-stagger"
                              badge={
                                <>
                                  <span className={`rounded border px-1.5 py-px text-[10px] font-semibold ${badge.cls}`}>
                                    {badge.label}
                                  </span>
                                  {opt.isFadeToBlack && (
                                    <span className="rounded border border-[#c8b5e3] bg-[#492f75] px-1.5 py-px text-[10px] font-semibold text-[#fbfaf6]">
                                      A night together
                                    </span>
                                  )}
                                  {/* An option that exists because of an earlier choice says so (Session 6). */}
                                  {check.met && opt.req?.flag && isChoiceFlag(opt.req.flag) && (
                                    <span className="rounded border border-gold/50 bg-gold/15 px-1.5 py-px text-[10px] font-semibold text-[#7c5410]">
                                      Remembers what you did
                                    </span>
                                  )}
                                </>
                              }
                              label={opt.label}
                              sub={
                                <>
                                  {opt.prompt && (
                                    <span className="mt-0.5 line-clamp-1 block text-[11.5px] italic text-ink-3">
                                      {/* An action (*…*) is shown as narration; speech gets its quotes. */}
                                      {promptPreview(opt.prompt)}
                                    </span>
                                  )}
                                  {!check.met && check.reason && (
                                    <span className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-vermilion">
                                      <Lock className="h-3 w-3" />
                                      {check.reason}
                                    </span>
                                  )}
                                </>
                              }
                            />
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
      {artOnly && (
        <ArtView images={[{ src: art.portraitUrl, alt: companion.name, filter: art.imageFilter }]} onClose={() => setArtOnly(false)}>
          {liveScene ? <Scene {...acting} full since={terraceSince} step={episodeBeatStep} tone={lastTurnMoodTone} /> : null}
        </ArtView>
      )}
    </div>
    </LoreScope>,
    document.body
  );
};

interface BubbleProps {
  speaker: string;
  tone: "user" | "companion" | "fade";
  text: string;
  thought?: string;
  /** Prefix for the thought line (default "Inner thought"). */
  thoughtLabel?: string;
  stats?: string;
  italic?: boolean;
  isProactive?: boolean;
  /** Where the line came from, when not the talk itself ("Herb walk"). */
  origin?: string;
  isLastCompanionBubble?: boolean;
  isResponseOpen?: boolean;
  choiceCount?: number;
  episodeConcluded?: boolean;
  floatingBatch?: {
    id: string;
    chips: Array<{ key: string; label: string; cls: string }>;
  };
  onToggleResponse?: () => void;
  /** Re-reading an archived day: no entrance animation. */
  quiet?: boolean;
  /** A realm maiden's design: her notes take her ink and a corner of her flourish. */
  theme?: PageTheme;
}

/** One chat message as a paper note (companion), jade-ink note (you) or crimson note (fade to black). */
/** House style: *asterisks* mark actions; show them as italics instead of raw markup (Session 6). */
const Actions: React.FC<{ text: string }> = ({ text }) => (
  <>
    {/* Saved chat history may predate the name variables: fill in the chosen name here too. */}
    {sceneText(personalize(text), "opacity-80")}
  </>
);

const Bubble: React.FC<BubbleProps> = ({
  speaker,
  tone,
  text,
  thought,
  thoughtLabel,
  stats,
  italic,
  isProactive,
  origin,
  isLastCompanionBubble,
  isResponseOpen,
  choiceCount = 4,
  episodeConcluded = false,
  floatingBatch,
  onToggleResponse,
  quiet = false,
  theme,
}) => {
  const isUser = tone === "user";
  const clickable = Boolean(isLastCompanionBubble && onToggleResponse);

  return (
    <div className={`${quiet ? "" : "anim-panel-enter "}relative flex flex-col ${isUser ? "items-end" : "items-start"}`}>
      {floatingBatch && (
        <div
          key={floatingBatch.id}
          className="anim-stat-float-up pointer-events-none mb-1 flex flex-wrap items-center gap-1.5"
        >
          {floatingBatch.chips.map((chip) => (
            <span
              key={chip.key}
              className={`rounded-full border px-2 py-0.5 text-[11px] font-bold tabular-nums shadow-md ${chip.cls}`}
            >
              {chip.label}
            </span>
          ))}
        </div>
      )}
      <div
        role={clickable ? "button" : undefined}
        tabIndex={clickable ? 0 : undefined}
        aria-expanded={clickable ? Boolean(isResponseOpen) : undefined}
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
        className={`relative max-w-[92%] rounded-lg border px-3.5 py-2.5 text-[14.5px] leading-relaxed shadow-[0_3px_12px_rgba(40,25,10,0.2)] transition-shadow ${
          tone === "fade"
            ? "rounded-tl-sm border-vermilion/30 bg-[#f8e4e0]/96 text-[#611521]"
            : isUser
            ? "rounded-tr-sm border-jade/30 bg-[#e6f0e6]/96 text-[#123d2d]"
            : "talk-her rounded-tl-sm border-[color:var(--thread)] bg-paper-4/96 text-ink"
        } ${clickable ? "pressable cursor-pointer ring-1 ring-gold/70 hover:shadow-[0_6px_18px_rgba(40,25,10,0.28)]" : ""}`}
      >
        {theme && tone === "companion" && <ThemeCorner theme={theme} className="absolute -left-px -top-px h-7 w-7 opacity-60" />}
        <div className={`mb-0.5 flex items-center justify-between gap-2 ${theme && tone === "companion" ? "pl-4" : ""}`}>
          <span
            className={`truncate font-heading text-[12.5px] font-bold ${
              isUser ? "text-jade" : tone === "fade" ? "text-vermilion" : "talk-her-name text-gold"
            }`}
          >
            {isUser ? (
              <>
                <span className="mr-1 rounded-sm bg-jade px-1 py-px font-body text-[10px] font-bold uppercase tracking-wide text-[#eef6ef]">You</span>
                {speaker}
              </>
            ) : (
              speaker
            )}
            {isProactive ? <span className="font-body font-semibold text-ink-3"> · sought you out</span> : null}
            {origin ? <span className="font-body font-semibold text-ink-3"> · {origin}</span> : null}
          </span>

        </div>
        {tone === "fade" && (
          <div className="mb-1 flex items-center gap-1.5 text-[11.5px] font-semibold text-vermilion">
            <Moon className="h-3.5 w-3.5" /> Fade to Black
          </div>
        )}
        <p className={`whitespace-pre-wrap ${italic ? "italic" : ""}`}><Actions text={text} /></p>
        {thought && (
          <p className="mt-2 border-t border-[color:var(--hairline)] pt-1.5 text-[12.5px] italic leading-relaxed text-[#593b8b]">
            {thoughtLabel ?? "Inner thought"}: {personalize(thought)}
          </p>
        )}
        {stats && <p className="mt-1.5 text-[11px] font-semibold tabular-nums text-jade">{stats}</p>}

        {/* Tap the last companion note to open / close the reply drawer */}
        {clickable && (
          <div className="talk-answer mt-2.5 flex min-h-[40px] items-center justify-between gap-2 rounded-md bg-ink px-3 py-1.5 text-[12.5px] font-semibold text-paper-2">
            <span className="flex min-w-0 items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5 shrink-0 text-gold-2" />
              <span className="truncate">
                {isResponseOpen
                  ? "Hold your words"
                  : episodeConcluded
                  ? "Linger a while"
                  : "Answer"}
              </span>
            </span>
            {isResponseOpen ? (
              <ChevronDown className="h-4 w-4 shrink-0 text-gold-2" />
            ) : (
              <ChevronUp className="h-4 w-4 shrink-0 text-gold-2" />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
