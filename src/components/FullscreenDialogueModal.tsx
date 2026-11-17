import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  Crown,
  Eye,
  EyeOff,
  Lock,
  MessageSquare,
  Moon,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import {
  AlignmentInfo,
  ChatMessage,
  Companion,
  DialogueOption,
  DialogueTone,
  GameState,
  MilestoneSceneDef,
} from "../types/game";
import {
  checkOptionRequirements,
  getCompanionLine,
  getCompanionMilestones,
  getGuidedDialogueTopics,
} from "../data/gameData";
import { DaoImg } from "./DaoImg";
import {
  CharacterIllustrationMood,
  getCharacterIllustrationSet,
  getCompanionPoseCount,
  getRotatingIllustration,
} from "../data/companionIllustrations";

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
  onSelectDialogueOption: (companionId: string, option: DialogueOption) => Promise<void> | void;
  /** Free-typed AI message. Resolves true if accepted; false keeps the typed draft. */
  onSendFreeMessage: (
    companionId: string,
    text: string,
    tone: DialogueTone
  ) => Promise<boolean>;
  onTriggerMilestone: (companionId: string, milestone: MilestoneSceneDef) => void;
  onToggleAiFreshProse: () => void;
  onClearChat: (companionId: string) => void;
}

const TONE_STYLE: Record<DialogueTone, { label: string; cls: string }> = {
  noble: { label: "Noble", cls: "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]" },
  charm: { label: "Charm", cls: "border-[#d9b97e] bg-[#f9efdc] text-[#7c4d08]" },
  villain: { label: "Villain", cls: "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]" },
  intimate: { label: "Intimate", cls: "border-[#c8b5e3] bg-[#efe9f7] text-[#492f75]" },
};

/** Full-screen companion conversation: illustration on top, chat + input at the bottom. */
export const FullscreenDialogueModal: React.FC<FullscreenDialogueModalProps> = ({
  companion,
  gameState,
  alignment,
  messages,
  followUps,
  isSendingChat,
  chatError,
  artIndex,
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
}) => {
  // Starts at the visit's rotating illustration; player can flip poses/scenes anytime.
  const [artStep, setArtStep] = useState(0);
  const [sceneMoodOverride, setSceneMoodOverride] = useState<CharacterIllustrationMood | null>(null);
  const baseArt = getRotatingIllustration(companion, artIndex + artStep);
  const moodVariant = sceneMoodOverride
    ? getCharacterIllustrationSet(companion).find((v) => v.mood === sceneMoodOverride)
    : undefined;
  const art = moodVariant
    ? { ...moodVariant, portraitUrl: baseArt.portraitUrl }
    : baseArt;
  const poseCount = getCompanionPoseCount(companion.id);
  const currentPoseNum = ((artIndex + artStep) % poseCount) + 1;
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState("");
  const [selectedTone, setSelectedTone] = useState<DialogueTone>("charm");
  const [showThoughts, setShowThoughts] = useState(true);
  const [confirmClear, setConfirmClear] = useState(false);
  const [draft, setDraft] = useState("");
  const feedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setPortraitFailed(false);
    setBackdropFailed(false);
  }, [art.portraitUrl, art.backdropUrl]);

  useEffect(() => {
    const el = feedRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, isSendingChat, chatError]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const topics = getGuidedDialogueTopics(companion, gameState);
  const currentTopic = topics.find((t) => t.id === selectedTopicId) ?? topics[0];

  const milestones = getCompanionMilestones(companion);
  const readyMilestone =
    milestones.find(
      (m) =>
        !(companion.completedMilestones ?? []).includes(m.id) &&
        !(m.elevationRank && companion.formalRank) &&
        companion.affection >= m.reqAffection &&
        companion.trust >= m.reqTrust &&
        (m.reqAwe === undefined || companion.awe >= m.reqAwe) &&
        (m.reqRenown === undefined || gameState.fame.renown >= m.reqRenown) &&
        (m.reqDread === undefined || gameState.fame.dread >= m.reqDread) &&
        (!m.reqAlignment || m.reqAlignment.includes(alignment.type))
    ) ?? null;

  const availableTones: DialogueTone[] =
    companion.gender === "female"
      ? ["charm", "noble", "villain", "intimate"]
      : ["charm", "noble", "villain"];

  const sendFree = async (text: string, toneOverride?: DialogueTone) => {
    const trimmed = text.trim();
    if (!trimmed || isSendingChat) return;
    const toneToUse = toneOverride ?? selectedTone;
    if (toneToUse === "intimate" && companion.gender === "female") {
      setSceneMoodOverride("candlelight");
    }
    setDraft("");
    const ok = await onSendFreeMessage(companion.id, trimmed, toneToUse);
    if (!ok) {
      setDraft(trimmed); // keep what the player typed so they can retry
    }
  };

  const handleSelectScripted = (opt: DialogueOption) => {
    if (opt.tone === "intimate" || opt.isFadeToBlack) {
      setSceneMoodOverride("candlelight");
    } else if (opt.tone === "villain") {
      setSceneMoodOverride("arena");
    }
    void onSelectDialogueOption(companion.id, opt);
  };

  const fadeMask = "linear-gradient(to bottom, #000 0%, #000 52%, transparent 96%)";

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center bg-[#120e0a]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="companion-chat-name"
    >
      <div className="relative flex h-[100dvh] w-full max-w-2xl flex-col overflow-hidden bg-[#16110c]">
        {/* ===== Illustration (top), fading out toward the bottom ===== */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[66dvh]" aria-hidden="true">
          {!backdropFailed && (
            <DaoImg
              src={art.backdropUrl}
              alt=""
              onError={() => setBackdropFailed(true)}
              className="absolute inset-0 h-full w-full object-cover opacity-40"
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
            // Placeholder block until the companion's art exists.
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
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#120e0a]/80 to-transparent" />
        </div>

        {/* ===== Header ===== */}
        <header className="relative z-10 flex items-start gap-2 px-3 pt-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close conversation"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/40 text-[#faf5ea] backdrop-blur-sm"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1 pt-0.5">
            <h2
              id="companion-chat-name"
              className="truncate text-xl font-semibold leading-tight text-[#faf5ea] drop-shadow"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {companion.name}
            </h2>
            <p className="truncate text-[11px] text-[#e8d2a6] drop-shadow">
              {companion.title} · {companion.formalRank ?? companion.romanceStage}
            </p>
            <p className="truncate text-[10.5px] italic text-[#cbbda2] drop-shadow">
              {art.sceneName}
              {poseCount > 1 ? ` · Look ${currentPoseNum}/${poseCount}` : ""}
            </p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSceneMoodOverride(null);
                setArtStep((n) => n + 1);
              }}
              aria-label={poseCount > 1 ? "Switch companion pose and scene" : "Switch scene mood"}
              title={poseCount > 1 ? "Switch pose & scene" : "Switch scene mood"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-[#faf5ea] backdrop-blur-sm transition-colors hover:bg-black/60"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowThoughts((v) => !v)}
              aria-label={showThoughts ? "Hide inner thoughts" : "Show inner thoughts"}
              title={showThoughts ? "Hide inner thoughts" : "Show inner thoughts"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-[#faf5ea] backdrop-blur-sm"
            >
              {showThoughts ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => onOpenProfile(companion.id)}
              aria-label={`Open ${companion.name}'s profile`}
              title="Profile, stats & gifts"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-[#faf5ea] backdrop-blur-sm"
            >
              <User className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* ===== Chat history ===== */}
        <div
          ref={feedRef}
          className="dao-scroll relative z-10 mt-[22dvh] flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-2 pt-6"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 28px)",
            maskImage: "linear-gradient(to bottom, transparent 0, #000 28px)",
          }}
        >
          <div className="mt-auto space-y-2.5">
            {messages.length === 0 ? (
              <Bubble
                speaker={companion.name}
                tone="companion"
                text={getCompanionLine(companion, alignment.type)}
                italic
              />
            ) : (
              messages.map((msg) => (
                <Bubble
                  key={msg.id}
                  speaker={msg.role === "user" ? gameState.protagonist.name : companion.name}
                  tone={msg.isFadeToBlack ? "fade" : msg.role === "user" ? "user" : "companion"}
                  text={msg.text}
                  thought={showThoughts && msg.role === "companion" ? msg.innerThought : undefined}
                  stats={msg.statSummary}
                />
              ))
            )}
            {isSendingChat && (
              <div className="w-fit rounded-2xl bg-[#faf5ea]/85 px-3.5 py-2 text-xs italic text-[#5c5243]">
                {companion.name} considers your words…
              </div>
            )}
            {chatError && (
              <div className="rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3 py-2 text-xs text-[#851c29]">
                {chatError}
              </div>
            )}
          </div>
        </div>

        {/* ===== Controls (bottom) ===== */}
        <div
          className="relative z-10 space-y-2 border-t border-[#3d3228] bg-[#1d1712] px-3 pt-2.5"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 10px)" }}
        >
          {readyMilestone && (
            <button
              type="button"
              onClick={() => onTriggerMilestone(companion.id, readyMilestone)}
              className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#e8b954] bg-[#3a2a14] px-3 text-xs font-semibold text-[#f4d58d]"
            >
              <Crown className="h-3.5 w-3.5" />
              <span className="truncate">Bond scene ready: {readyMilestone.title}</span>
            </button>
          )}

          {/* Scripted / AI toggle + inline clear confirmation */}
          <div className="flex items-center gap-2">
            <div className="grid flex-1 grid-cols-2 gap-1 rounded-lg bg-[#2b231b] p-1" role="tablist" aria-label="Conversation mode">
              {(
                [
                  { id: "scripted", label: "Scripted", Icon: MessageSquare },
                  { id: "ai", label: "AI", Icon: Sparkles },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={chatMode === id}
                  onClick={() => {
                    setConfirmClear(false);
                    onChangeChatMode(id);
                  }}
                  className={`flex min-h-[34px] items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition-colors ${
                    chatMode === id ? "bg-[#e8b954] text-[#1c1610]" : "text-[#cbbda2]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
            {messages.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                aria-label="Clear chat history"
                title="Clear chat history"
                className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-lg bg-[#2b231b] text-[#cbbda2] hover:text-[#faf5ea]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
            {messages.length > 0 && confirmClear && (
              <div className="flex shrink-0 items-center gap-1 rounded-lg border border-[#deb1b7]/40 bg-[#2b1a1c] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmClear(false);
                    onClearChat(companion.id);
                  }}
                  className="min-h-[32px] rounded bg-[#9e2433] px-2.5 text-[11px] font-semibold text-white"
                >
                  Clear Chat
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[32px] rounded px-2 text-[11px] font-medium text-[#cbbda2]"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          {chatMode === "scripted" ? (
            <>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`min-h-[30px] shrink-0 rounded-full border px-3 text-[11px] font-semibold ${
                      currentTopic?.id === topic.id
                        ? "border-[#e8b954] bg-[#e8b954]/15 text-[#f4d58d]"
                        : "border-[#4a3d30] text-[#cbbda2]"
                    }`}
                  >
                    {topic.title}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={onToggleAiFreshProse}
                  title="Let the AI re-word scripted replies"
                  className={`ml-auto flex min-h-[30px] shrink-0 items-center gap-1 rounded-full border px-2.5 text-[10.5px] font-semibold ${
                    gameState.aiFreshProse
                      ? "border-[#c8b5e3] bg-[#c8b5e3]/15 text-[#ddd0f0]"
                      : "border-[#4a3d30] text-[#8f826d]"
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  AI wording {gameState.aiFreshProse ? "on" : "off"}
                </button>
              </div>
              {currentTopic && (
                <div className="dao-scroll grid max-h-[30dvh] grid-cols-1 gap-1.5 overflow-y-auto">
                  {currentTopic.options.map((opt, i) => {
                    const badge = TONE_STYLE[opt.tone] ?? TONE_STYLE.charm;
                    const check = checkOptionRequirements(opt.req, companion, gameState);
                    return (
                      <button
                        key={opt.id ?? i}
                        type="button"
                        disabled={isSendingChat || !check.met}
                        onClick={() => handleSelectScripted(opt)}
                        className="flex min-h-[44px] flex-col justify-center gap-0.5 rounded-lg border border-[#d5c7ad] bg-[#faf5ea] px-3 py-1.5 text-left transition-colors hover:border-[#a46a10] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <span className="flex items-center gap-2">
                          <span className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${badge.cls}`}>
                            {badge.label}
                          </span>
                          <span className="text-[13px] font-medium leading-snug text-[#221d18]">{opt.label}</span>
                        </span>
                        {!check.met && check.reason && (
                          <span className="flex items-center gap-1 text-[10px] text-[#9e2433]">
                            <Lock className="h-3 w-3" />
                            {check.reason}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <>
              {followUps.length > 0 && (
                <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                  {followUps.map((f, i) => (
                    <button
                      key={i}
                      type="button"
                      disabled={isSendingChat}
                      onClick={() => {
                        setSelectedTone(f.tone);
                        void sendFree(f.prompt, f.tone);
                      }}
                      title={f.prompt}
                      className="min-h-[30px] shrink-0 rounded-full border border-[#4a3d30] px-3 text-[11px] font-semibold text-[#e8decb] disabled:opacity-50"
                    >
                      {f.label}
                    </button>
                  ))}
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
                        if (tone === "intimate") setSceneMoodOverride("candlelight");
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
                  className="max-h-28 min-h-[44px] flex-1 resize-none rounded-xl border border-[#4a3d30] bg-[#faf5ea] px-3 py-2.5 text-[16px] leading-snug text-[#221d18] placeholder:text-[#8f826d] focus:border-[#e8b954] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSendingChat || !draft.trim()}
                  aria-label="Send"
                  className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl bg-[#e8b954] text-[#1c1610] disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <p className="text-[10px] text-[#8f826d]">
                {aiStatChatsLeft > 0 ? (
                  <>
                    Free chat uses the AI and can shift {companion.gender === "male" ? "Brotherhood" : "Affection"}, Trust and Awe a little.{" "}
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
            </>
          )}
        </div>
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
}

const Bubble: React.FC<BubbleProps> = ({ speaker, tone, text, thought, stats, italic }) => {
  const isUser = tone === "user";
  return (
    <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
      <div
        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed shadow-sm ${
          tone === "fade"
            ? "rounded-bl-md bg-[#fae9ec]/95 text-[#611521]"
            : isUser
            ? "rounded-br-md bg-[#e4f2eb]/95 text-[#114230]"
            : "rounded-bl-md bg-[#faf5ea]/93 text-[#221d18]"
        }`}
      >
        <div className="mb-0.5 text-[10.5px] font-semibold opacity-70">{speaker}</div>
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
        {stats && <p className="mt-1 font-mono text-[10.5px] tabular-nums opacity-70">{stats}</p>}
      </div>
    </div>
  );
};
