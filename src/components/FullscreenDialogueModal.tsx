import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Heart,
  Moon,
  Eye,
  EyeOff,
  Sparkles,
  Crown,
  Lock,
  Check,
  Image as ImageIcon,
  MessageSquare,
  User,
} from "lucide-react";
import {
  AlignmentInfo,
  ChatMessage,
  Companion,
  CostumeDef,
  DialogueOption,
  DialogueTone,
  GameState,
  MilestoneSceneDef,
} from "../types/game";
import {
  checkOptionRequirements,
  getCompanionLine,
  getCompanionMilestones,
  getFlagDisplayName,
  getGuidedDialogueTopics,
} from "../data/gameData";
import {
  CharacterIllustrationMood,
  getCharacterIllustrationSet,
  getDefaultMoodForCompanion,
} from "../data/companionIllustrations";
import { getActiveBondCommissions } from "../data/storyQuests";

interface FullscreenDialogueModalProps {
  companion: Companion;
  gameState: GameState;
  playerPower: number;
  alignment: AlignmentInfo;
  protagonistCostume: CostumeDef;
  messages: ChatMessage[];
  isSendingChat: boolean;
  chatError: string | null;
  onClose: () => void;
  onSelectDialogueOption: (companionId: string, option: DialogueOption) => Promise<void> | void;
  onTriggerMilestone: (companionId: string, milestone: MilestoneSceneDef) => void;
  onReplayMilestone: (companionId: string, milestone: MilestoneSceneDef) => void;
  onKissCompanion: (companionId: string) => void;
  onFadeToBlackTryst: (companionId: string) => void;
  onToggleAiFreshProse: () => void;
  onClearChat: (companionId: string) => void;
  onAdvanceCompanionBondQuest?: (companionId: string) => void;
}

const TONE_STYLE: Record<DialogueTone, { label: string; cls: string }> = {
  noble: {
    label: "Noble",
    cls: "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]",
  },
  charm: {
    label: "Charm",
    cls: "border-[#d9b97e] bg-[#f9efdc] text-[#7c4d08]",
  },
  villain: {
    label: "Villain",
    cls: "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]",
  },
  intimate: {
    label: "Intimate",
    cls: "border-[#c8b5e3] bg-[#efe9f7] text-[#492f75]",
  },
};

type RightPaneTab = "dialogue" | "milestone" | "bond";

export const FullscreenDialogueModal: React.FC<FullscreenDialogueModalProps> = ({
  companion,
  gameState,
  playerPower,
  alignment,
  protagonistCostume,
  messages,
  isSendingChat,
  chatError,
  onClose,
  onSelectDialogueOption,
  onTriggerMilestone,
  onReplayMilestone,
  onKissCompanion,
  onFadeToBlackTryst,
  onToggleAiFreshProse,
  onClearChat,
  onAdvanceCompanionBondQuest,
}) => {
  const [rightTab, setRightTab] = useState<RightPaneTab>("dialogue");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("");
  const [showThoughts, setShowThoughts] = useState(true);
  const [mood, setMood] = useState<CharacterIllustrationMood>(() =>
    getDefaultMoodForCompanion(companion)
  );
  const feedEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMood(getDefaultMoodForCompanion(companion));
    setSelectedTopicId("");
    setRightTab("dialogue");
  }, [companion.id]);

  useEffect(() => {
    if (rightTab === "dialogue") {
      feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages.length, isSendingChat, rightTab]);

  const variants = getCharacterIllustrationSet(companion);
  const activeVariant = variants.find((v) => v.mood === mood) ?? variants[0];

  const topics = getGuidedDialogueTopics(companion, gameState);
  const currentTopic = topics.find((t) => t.id === selectedTopicId) ?? topics[0];
  const milestones = getCompanionMilestones(companion);

  const isMilestoneMet = (m: MilestoneSceneDef): boolean => {
    if (companion.affection < m.reqAffection) return false;
    if (companion.trust < m.reqTrust) return false;
    if (m.reqAwe !== undefined && companion.awe < m.reqAwe) return false;
    if (m.reqRenown !== undefined && gameState.fame.renown < m.reqRenown)
      return false;
    if (m.reqDread !== undefined && gameState.fame.dread < m.reqDread)
      return false;
    if (m.reqAlignment && !m.reqAlignment.includes(alignment.type))
      return false;
    return true;
  };

  const completedMilestones = milestones.filter((m) =>
    (companion.completedMilestones ?? []).includes(m.id)
  );
  const pendingMilestones = milestones.filter(
    (m) =>
      !(companion.completedMilestones ?? []).includes(m.id) &&
      !(m.elevationRank && companion.formalRank)
  );
  const readyMilestone = pendingMilestones.find((m) => isMilestoneMet(m)) ?? null;
  const nextLockedMilestone = readyMilestone ?? pendingMilestones[0] ?? null;

  const activeBond = getActiveBondCommissions(gameState, playerPower).find(
    (b) => b.companionId === companion.id
  );

  const handleOptionClick = (opt: DialogueOption) => {
    if (opt.tone === "intimate" || opt.isFadeToBlack) setMood("candlelight");
    else if (opt.tone === "villain") setMood("arena");
    else if (opt.tone === "charm") setMood("pavilion");
    else setMood("courtyard");
    void onSelectDialogueOption(companion.id, opt);
  };

  const getUnlockGaps = (m: MilestoneSceneDef): string[] => {
    const gaps: string[] = [];
    if (companion.affection < m.reqAffection) {
      gaps.push(
        `+${m.reqAffection - companion.affection} ${
          companion.gender === "male" ? "Brotherhood" : "Affection"
        } (${companion.affection}/${m.reqAffection})`
      );
    }
    if (companion.trust < m.reqTrust) {
      gaps.push(`+${m.reqTrust - companion.trust} Trust (${companion.trust}/${m.reqTrust})`);
    }
    if (m.reqAwe !== undefined && companion.awe < m.reqAwe) {
      gaps.push(`+${m.reqAwe - companion.awe} Awe (${companion.awe}/${m.reqAwe})`);
    }
    if (m.reqRenown !== undefined && gameState.fame.renown < m.reqRenown) {
      gaps.push(`+${m.reqRenown - gameState.fame.renown} Renown`);
    }
    if (m.reqDread !== undefined && gameState.fame.dread < m.reqDread) {
      gaps.push(`+${m.reqDread - gameState.fame.dread} Dread`);
    }
    if (m.reqAlignment && !m.reqAlignment.includes(alignment.type)) {
      gaps.push(`Path: ${m.reqAlignment.join(" or ")}`);
    }
    return gaps;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18130e]/90 p-1.5 backdrop-blur-sm sm:p-3"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fullscreen-dialogue-name"
    >
      <div className="flex h-[96dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#c4b18e] bg-[#faf5ea] shadow-2xl lg:grid lg:grid-cols-12">
        {/* LEFT: Full-Height Illustrated Character Canvas */}
        <div className="relative h-60 shrink-0 overflow-hidden bg-[#1e1813] sm:h-72 lg:col-span-5 lg:h-full">
          <img
            src={activeVariant.backdropUrl}
            alt={activeVariant.sceneName}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-55 transition-all duration-300"
          />

          <img
            src={activeVariant.portraitUrl}
            alt={companion.name}
            referrerPolicy="no-referrer"
            className={`relative z-10 h-full w-full transition-all duration-300 ${activeVariant.imageClassName}`}
            style={
              activeVariant.imageFilter
                ? { filter: activeVariant.imageFilter }
                : undefined
            }
          />

          <div
            className="absolute inset-0 z-20"
            style={{ background: activeVariant.overlayGradient }}
          />

          {/* Scene Mood Switcher */}
          <div className="absolute left-3 right-3 top-3 z-30 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1 rounded-lg border border-[#dfd2ba]/35 bg-[#1b1510]/75 p-1 backdrop-blur-sm">
              {variants.map((v) => (
                <button
                  key={v.mood}
                  type="button"
                  onClick={() => setMood(v.mood)}
                  className={`flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                    mood === v.mood
                      ? "bg-[#e8b954] text-[#1c1610]"
                      : "text-[#f2e7d3] hover:bg-white/10"
                  }`}
                >
                  <ImageIcon className="h-3 w-3" />
                  <span>{v.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen conversation"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfd2ba]/40 bg-[#1b1510]/80 text-[#faf5ea] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Caption & Protagonist Inset */}
          <div className="absolute bottom-3 left-3 right-3 z-30 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#e8d2a6]">
                {activeVariant.sceneName} · {companion.title}
              </p>
              <h2
                id="fullscreen-dialogue-name"
                className="truncate text-2xl font-semibold text-[#faf5ea]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {companion.name}
              </h2>
              <p className="mt-0.5 text-xs text-[#e8decb]">
                {companion.formalRank
                  ? `${companion.formalRank} · ${companion.romanceStage}`
                  : companion.romanceStage}
              </p>
            </div>

            <div className="hidden shrink-0 overflow-hidden rounded-lg border border-[#d9b97e] bg-[#1a1410] sm:block">
              <img
                src={protagonistCostume.portraitUrl}
                alt={gameState.protagonist.name}
                referrerPolicy="no-referrer"
                className="h-14 w-11 object-cover object-top"
                style={
                  protagonistCostume.portraitFilter
                    ? { filter: protagonistCostume.portraitFilter }
                    : undefined
                }
              />
            </div>
          </div>
        </div>

        {/* RIGHT: Clean 3-Tab Visual Novel Workspace */}
        <div className="flex min-h-0 flex-1 flex-col bg-[#faf5ea] lg:col-span-7">
          {/* Top Navigation Tabs + Close */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dfd3bc] bg-[#f4ecdb] px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setRightTab("dialogue")}
                className={`flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                  rightTab === "dialogue"
                    ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                    : "border-[#d5c7ad] bg-[#faf5ea] text-[#5c5243] hover:text-[#221d18]"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Dialogue</span>
              </button>

              <button
                type="button"
                onClick={() => setRightTab("milestone")}
                className={`flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                  rightTab === "milestone"
                    ? "border-[#9e2433] bg-[#9e2433] text-white"
                    : "border-[#d5c7ad] bg-[#faf5ea] text-[#5c5243] hover:text-[#221d18]"
                }`}
              >
                <Crown className="h-3.5 w-3.5" />
                <span>
                  Next Milestone{readyMilestone ? " (Ready!)" : ""}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRightTab("bond")}
                className={`flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors ${
                  rightTab === "bond"
                    ? "border-[#593b8b] bg-[#593b8b] text-white"
                    : "border-[#d5c7ad] bg-[#faf5ea] text-[#5c5243] hover:text-[#221d18]"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>
                  Bond &amp; Stats{activeBond?.canComplete ? " (!)" : ""}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowThoughts((v) => !v)}
                title={showThoughts ? "Hide inner thoughts" : "Show inner thoughts"}
                className="flex min-h-[34px] items-center gap-1 rounded-lg border border-[#d5c7ad] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-medium text-[#5c5243] hover:text-[#221d18]"
              >
                {showThoughts ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">Thoughts</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen conversation"
                className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#faf5ea] text-[#221d18] hover:bg-[#e5dac2] lg:flex"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* TAB 1: SPACIOUS DIALOGUE & COMPACT CHOICES */}
          {rightTab === "dialogue" && (
            <>
              {/* Large, Airy Dialogue Transcript */}
              <div className="dao-scroll min-h-0 flex-1 space-y-3.5 overflow-y-auto bg-[#efe7d6]/45 p-5">
                {messages.length === 0 ? (
                  <div className="rounded-xl border border-[#dcd0b6] bg-[#faf5ea] p-5 text-[15px] italic leading-relaxed text-[#383028] shadow-sm">
                    <p className="mb-1.5 text-xs font-semibold not-italic text-[#a46a10]">
                      {companion.name}
                    </p>
                    {getCompanionLine(companion, alignment.type)}
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[92%] rounded-xl px-4 py-3 text-[14.5px] leading-relaxed shadow-xs ${
                          msg.isFadeToBlack
                            ? "border border-[#deb1b7] bg-[#fae9ec] text-[#611521]"
                            : msg.role === "user"
                            ? "border border-[#9ecdb9] bg-[#e4f2eb] text-[#114230]"
                            : "border border-[#d5c7ad] bg-[#faf5ea] text-[#221d18]"
                        }`}
                      >
                        <div className="mb-1 text-[11px] font-semibold opacity-75">
                          {msg.role === "user" ? gameState.protagonist.name : companion.name}
                        </div>
                        {msg.isFadeToBlack && (
                          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#9e2433]">
                            <Moon className="h-3.5 w-3.5" />
                            <span>Crimson Silk Curtain · Fade to Black</span>
                          </div>
                        )}
                        <p className="whitespace-pre-wrap">{msg.text}</p>

                        {msg.role === "companion" && showThoughts && msg.innerThought && (
                          <p className="mt-2.5 border-t border-[#e5dac2] pt-2 text-xs italic text-[#593b8b]">
                            Inner thought: {msg.innerThought}
                          </p>
                        )}

                        {msg.statSummary && (
                          <p className="mt-1.5 font-mono text-[11px] tabular-nums text-[#736654]">
                            {msg.statSummary}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                )}

                {isSendingChat && (
                  <div className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] px-4 py-3 text-sm text-[#5c5243]">
                    {companion.name} considers your words quietly...
                  </div>
                )}
                {chatError && (
                  <div className="rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3 py-2 text-xs text-[#851c29]">
                    {chatError}
                  </div>
                )}
                <div ref={feedEndRef} />
              </div>

              {/* Compact Bottom Response Bar */}
              <div className="border-t border-[#dfd3bc] bg-[#f4ecdb] px-4 py-3">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-[#5c5243]">
                      Topic:
                    </span>
                    {topics.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={`min-h-[28px] rounded-md border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                          currentTopic?.id === topic.id
                            ? "border-[#1b7a58] bg-[#e4f2eb] text-[#145c42]"
                            : "border-[#d5c7ad] bg-[#faf5ea] text-[#5c5243] hover:text-[#221d18]"
                        }`}
                      >
                        {topic.title}
                      </button>
                    ))}
                  </div>

                  {readyMilestone && (
                    <button
                      type="button"
                      onClick={() => setRightTab("milestone")}
                      className="flex items-center gap-1 rounded-md border border-[#9e2433] bg-[#fae9ec] px-2.5 py-0.5 text-[11px] font-semibold text-[#9e2433] hover:bg-[#f5d5dc]"
                    >
                      <Crown className="h-3 w-3" />
                      <span>Milestone Ready!</span>
                    </button>
                  )}
                </div>

                {currentTopic && (
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {currentTopic.options.map((opt, i) => {
                      const badge = TONE_STYLE[opt.tone] ?? TONE_STYLE.charm;
                      const check = checkOptionRequirements(opt.req, companion, gameState);
                      return (
                        <button
                          key={opt.id ?? i}
                          type="button"
                          disabled={isSendingChat || !check.met}
                          onClick={() => handleOptionClick(opt)}
                          className="flex min-h-[40px] flex-col justify-center gap-0.5 rounded-lg border border-[#d5c7ad] bg-[#faf5ea] px-3 py-1.5 text-left transition-colors hover:border-[#a46a10] hover:bg-[#fffdf7] disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${badge.cls}`}
                            >
                              {badge.label}
                            </span>
                            <span className="text-xs font-medium text-[#221d18]">
                              {opt.label}
                            </span>
                          </div>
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
              </div>
            </>
          )}

          {/* TAB 2: NEXT MILESTONE ONLY (No Spoiler Wall!) */}
          {rightTab === "milestone" && (
            <div className="dao-scroll flex-1 space-y-4 overflow-y-auto p-5">
              {nextLockedMilestone ? (
                <section className="rounded-xl border border-[#d9b97e] bg-[#f9efdc] p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#a46a10]">
                      Next Unlockable Scene (Stage {nextLockedMilestone.stageNum}/4)
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#593b8b]">
                      {completedMilestones.length} / {milestones.length} Unlocked
                    </span>
                  </div>

                  <h3
                    className="mt-1 text-lg font-semibold text-[#221d18]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {nextLockedMilestone.title}
                  </h3>

                  {isMilestoneMet(nextLockedMilestone) ? (
                    <div className="mt-3 space-y-3">
                      <p className="text-xs leading-relaxed text-[#145c42]">
                        All bond requirements met! Trigger this pivotal illustrated scene now.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setMood("candlelight");
                          onTriggerMilestone(companion.id, nextLockedMilestone);
                        }}
                        className="min-h-[44px] w-full rounded-lg bg-[#9e2433] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7d1b28]"
                      >
                        {nextLockedMilestone.elevationRank
                          ? `View Illustrated Scene & Crown ${nextLockedMilestone.elevationRank}`
                          : "View Illustrated Milestone Scene"}
                      </button>
                    </div>
                  ) : (
                    <div className="mt-3 space-y-2 rounded-lg border border-[#dcd0b6] bg-[#faf5ea] p-3">
                      <p className="text-xs font-semibold text-[#221d18]">
                        Needed to Unlock Next Scene:
                      </p>
                      <ul className="space-y-1 text-xs text-[#5c5243]">
                        {getUnlockGaps(nextLockedMilestone).map((gap, idx) => (
                          <li key={idx} className="font-mono font-medium text-[#851c29]">
                            • {gap}
                          </li>
                        ))}
                      </ul>
                      <p className="pt-1 text-[11px] text-[#5c5243]">
                        Tip: Converse in Dialogue, gift Qi Pills, or complete Bond Requests to raise Affection &amp; Trust.
                      </p>
                    </div>
                  )}
                </section>
              ) : (
                <section className="rounded-xl border border-[#9ecdb9] bg-[#e4f2eb] p-4 text-xs text-[#145c42]">
                  All milestone scenes with {companion.name} have been unlocked! You can replay any memory below.
                </section>
              )}

              {completedMilestones.length > 0 && (
                <section className="space-y-2">
                  <h4 className="text-xs font-semibold text-[#5c5243]">
                    Completed Memories ({completedMilestones.length})
                  </h4>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {completedMilestones.map((ms) => (
                      <div
                        key={ms.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] p-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#221d18]">
                            <Check className="h-3.5 w-3.5 text-[#1b7a58]" />
                            <span className="truncate">{ms.title}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onReplayMilestone(companion.id, ms)}
                          className="shrink-0 rounded border border-[#9ecdb9] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-semibold text-[#145c42] hover:bg-white"
                        >
                          Replay
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {/* TAB 3: BOND, STATS, INTIMACY & SETTINGS */}
          {rightTab === "bond" && (
            <div className="dao-scroll flex-1 space-y-4 overflow-y-auto p-5">
              {/* Relationship Stats */}
              <section className="rounded-xl border border-[#d5c7ad] bg-[#f4ede0] p-4">
                <h4 className="text-xs font-semibold text-[#a46a10]">
                  Relationship Standing · {companion.romanceStage}
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <div className="rounded-lg border border-[#dcd0b6] bg-[#faf5ea] p-2.5">
                    <span className="text-[#5c5243]">
                      {companion.gender === "male" ? "Brotherhood" : "Affection"}
                    </span>
                    <div className="font-mono text-base font-semibold text-[#9e2433]">
                      {companion.affection}/100
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#dcd0b6] bg-[#faf5ea] p-2.5">
                    <span className="text-[#5c5243]">Trust</span>
                    <div className="font-mono text-base font-semibold text-[#1b7a58]">
                      {companion.trust}/100
                    </div>
                  </div>
                  <div className="rounded-lg border border-[#dcd0b6] bg-[#faf5ea] p-2.5">
                    <span className="text-[#5c5243]">Awe</span>
                    <div className="font-mono text-base font-semibold text-[#a46a10]">
                      {companion.awe}/100
                    </div>
                  </div>
                  {companion.gender === "female" && (
                    <div className="rounded-lg border border-[#dcd0b6] bg-[#faf5ea] p-2.5">
                      <span className="text-[#5c5243]">Jealousy</span>
                      <div className="font-mono text-base font-semibold text-[#593b8b]">
                        {companion.jealousy}/100
                      </div>
                    </div>
                  )}
                </div>

                {/* Intimacy & Dialogue Controls */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {companion.gender === "female" && (
                    <>
                      <button
                        type="button"
                        disabled={companion.affection < 45}
                        onClick={() => {
                          setMood("candlelight");
                          onKissCompanion(companion.id);
                          setRightTab("dialogue");
                        }}
                        className="flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3 py-1.5 text-xs font-semibold text-[#851c29] hover:bg-[#f4d6dc] disabled:opacity-45"
                      >
                        <Heart className="h-3.5 w-3.5" />
                        <span>
                          {companion.affection >= 45 ? "Kiss Her" : "Kiss (Needs Aff 45)"}
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={companion.affection < 65}
                        onClick={() => {
                          setMood("candlelight");
                          onFadeToBlackTryst(companion.id);
                          setRightTab("dialogue");
                        }}
                        className="flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#c8b5e3] bg-[#efe9f7] px-3 py-1.5 text-xs font-semibold text-[#492f75] hover:bg-[#e3d7f2] disabled:opacity-45"
                      >
                        <Moon className="h-3.5 w-3.5" />
                        <span>
                          {companion.affection >= 65
                            ? "Silken Curtain Tryst"
                            : "Tryst (Needs Aff 65)"}
                        </span>
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={onToggleAiFreshProse}
                    className={`flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      gameState.aiFreshProse
                        ? "border-[#593b8b] bg-[#efe9f7] text-[#492f75]"
                        : "border-[#d5c7ad] bg-[#faf5ea] text-[#5c5243]"
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{gameState.aiFreshProse ? "AI Prose: ON" : "Canon Prose"}</span>
                  </button>

                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onClearChat(companion.id)}
                      className="min-h-[38px] rounded-lg border border-[#d5c7ad] bg-[#faf5ea] px-3 py-1.5 text-xs font-medium text-[#5c5243] hover:text-[#221d18]"
                    >
                      Clear Chat History
                    </button>
                  )}
                </div>
              </section>

              {activeBond && (
                <section className="rounded-xl border border-[#d8c08a] bg-[#f9efdc] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-semibold text-[#a46a10]">
                      Bond Commission (Stage {activeBond.stageNum}/3): {activeBond.stepTitle}
                    </h4>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#4a4033]">
                    {activeBond.stepPrompt}
                  </p>
                  {onAdvanceCompanionBondQuest && (
                    <button
                      type="button"
                      disabled={!activeBond.canComplete}
                      onClick={() => onAdvanceCompanionBondQuest(companion.id)}
                      className="mt-3 min-h-[38px] rounded-lg bg-[#9e2433] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#7d1b28] disabled:opacity-45"
                    >
                      {activeBond.canComplete ? "Fulfill Commission" : "Requirements Pending"}
                    </button>
                  )}
                </section>
              )}

              {(companion.backstory || companion.favoriteThings || companion.petPeeves) && (
                <section className="space-y-2 rounded-xl border border-[#d5c7ad] bg-[#f4ede0] p-4 text-xs text-[#383028]">
                  {companion.backstory && (
                    <p>
                      <strong className="text-[#a46a10]">Background:</strong>{" "}
                      {companion.backstory}
                    </p>
                  )}
                  {companion.favoriteThings && companion.favoriteThings.length > 0 && (
                    <p>
                      <strong className="text-[#1b7a58]">Favors:</strong>{" "}
                      {companion.favoriteThings.join(" · ")}
                    </p>
                  )}
                  {companion.petPeeves && companion.petPeeves.length > 0 && (
                    <p>
                      <strong className="text-[#9e2433]">Dislikes:</strong>{" "}
                      {companion.petPeeves.join(" · ")}
                    </p>
                  )}
                  {gameState.storyFlags.length > 0 && (
                    <p className="text-[11px] text-[#593b8b]">
                      Active Flags:{" "}
                      {gameState.storyFlags.map((f) => getFlagDisplayName(f)).join(", ")}
                    </p>
                  )}
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
