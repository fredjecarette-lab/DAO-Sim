import React from "react";
import { breakthroughStage } from "../data/breakthrough";
import {
  Zap,
  Users,
  Sprout,
  CheckCircle2,
  Castle,
  Crown,
  ChevronRight,
  BookOpen,
  ScrollText,
} from "lucide-react";
import {
  BUILDINGS,
  REALMS,
  REALM_TARGETS,
  calculateEconomyRates,
  getCompanionArrivalInfo,
} from "../data/gameData";
import { MAIN_STORY_CHAPTERS, evaluateStoryObjective } from "../data/storyQuests";
import { GameState, TabId } from "../types/game";

interface ActionCompassStripProps {
  game: GameState;
  onJump: (tab: TabId, subTab?: string) => void;
  onOpenLatestDispatch?: () => void;
  /** Rendered inside the status bar (no card of its own). */
  embedded?: boolean;
  /** Starts the breakthrough attempt directly (same flow as the Abode button). */
  onBreakthrough: () => void;
}

export const ActionCompassStrip: React.FC<ActionCompassStripProps> = ({
  game,
  onJump,
  embedded = false,
  onOpenLatestDispatch,
  onBreakthrough,
}) => {
  const now = Date.now();
  const realm = REALMS[game.realmIndex] ?? REALMS[0];
  const breakStage = breakthroughStage(game);

  const arrivedVisitorsCount = game.companions.filter(
    (c) =>
      getCompanionArrivalInfo(c, game.buildings, game.realmIndex, game.realmStatus)
        .arrived
  ).length;

  const readyHerbsCount = game.plots.filter(
    (p) => p.crop && now >= p.endTime
  ).length;

  const claimableMandates = game.dailyQuests.filter(
    (q) => !q.claimed && q.progress >= q.target
  ).length;

  const readyDomains = REALM_TARGETS.filter((t) => {
    const st = game.realmStatus[t.id];
    const open = st === "allied" || st === "dominated";
    return open && (game.domainBenefitCooldowns[t.id] ?? 0) <= now;
  }).length;

  const currentChapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex] ?? null;
  const currentBeat = currentChapter
    ? currentChapter.beats[game.storyBeatIndex] ?? null
    : null;
  const { playerPower } = calculateEconomyRates(game);
  const storyStatus = currentBeat
    ? evaluateStoryObjective(currentBeat, game, playerPower)
    : null;
  const pendingDispatchCount = game.pendingDispatches?.length ?? 0;

  const affordableBuilding = BUILDINGS.find((b) => {
    const lvl = game.buildings[b.id] ?? 0;
    if (lvl >= b.maxLevel) return false;
    const cost = Math.round(b.baseCostStones * Math.pow(b.costMult, lvl));
    return game.stones >= cost;
  });

  const actions: {
    id: string;
    label: string;
    sublabel: string;
    tone: string;
    icon: typeof Zap;
    onClick: () => void;
  }[] = [];

  if (pendingDispatchCount > 0) {
    actions.push({
      id: "dispatch",
      label: `${pendingDispatchCount} Story Event${pendingDispatchCount > 1 ? "s" : ""}`,
      sublabel: "Open dispatch",
      tone: "btn-fate-mystic border-[#593b8b] bg-[#efe9f7] text-[#492f75]",
      icon: ScrollText,
      onClick: () =>
        onOpenLatestDispatch
          ? onOpenLatestDispatch()
          : onJump("cultivate", "quests"),
    });
  }

  if (storyStatus?.met && currentBeat) {
    actions.push({
      id: "story_ready",
      label: "Story Stage Complete",
      sublabel: currentBeat.title,
      tone: "btn-amber-sheen border-[#a46a10] bg-[#f9efdc] text-[#7c4d08]",
      icon: BookOpen,
      onClick: () => onJump("cultivate", "quests"),
    });
  }

  if (breakStage.stage === "ready") {
    actions.push({
      id: "breakthrough",
      label: "Breakthrough Ready",
      sublabel: "Ascend realm",
      tone: "btn-breakthrough-ascend border-[#a46a10] bg-[#a46a10] text-[#fffaf0]",
      icon: Zap,
      onClick: () => {
        onJump("cultivate", "abode");
        onBreakthrough();
      },
    });
  } else if (breakStage.stage === "prepare") {
    // Qi is full but an offering is missing: a calm prompt, no flashing.
    actions.push({
      id: "breakthrough",
      label: "Prepare for Breakthrough",
      sublabel: `Missing: ${breakStage.missing.join(", ")}`,
      tone: "border-[#a46a10]/40 bg-[#f9efdc] text-[#7c4d08]",
      icon: Zap,
      onClick: () => onJump("cultivate", "abode"),
    });
  }

  if (arrivedVisitorsCount > 0) {
    actions.push({
      id: "visitors",
      label: `${arrivedVisitorsCount} Gate Visitor${arrivedVisitorsCount > 1 ? "s" : ""}`,
      sublabel: "Waiting at the gate",
      tone: "btn-cinnabar-sheen border-[#9e2433] bg-[#fae9ec] text-[#851c29]",
      icon: Users,
      onClick: () => onJump("companions", "visitors"),
    });
  }

  if (readyHerbsCount > 0) {
    actions.push({
      id: "herbs",
      label: `${readyHerbsCount} Herb${readyHerbsCount > 1 ? "s" : ""} Ready`,
      sublabel: "Harvest garden",
      tone: "btn-jade-sheen border-[#1b7a58] bg-[#e4f2eb] text-[#145c42]",
      icon: Sprout,
      onClick: () => onJump("sect", "farm"),
    });
  }

  if (claimableMandates > 0) {
    actions.push({
      id: "mandates",
      label: `${claimableMandates} Mandate${claimableMandates > 1 ? "s" : ""} Done`,
      sublabel: "Claim reward",
      tone: "btn-amber-sheen border-[#a46a10] bg-[#f9efdc] text-[#7c4d08]",
      icon: CheckCircle2,
      onClick: () => onJump("cultivate", "quests"),
    });
  }

  if (readyDomains > 0) {
    actions.push({
      id: "domains",
      label: `${readyDomains} Domain Gift${readyDomains > 1 ? "s" : ""}`,
      sublabel: "Reap tribute",
      tone: "btn-fate-mystic border-[#593b8b] bg-[#efe9f7] text-[#492f75]",
      icon: Crown,
      onClick: () => onJump("expeditions", "raids"),
    });
  }

  if (actions.length < 3 && affordableBuilding) {
    const lvl = game.buildings[affordableBuilding.id] ?? 0;
    actions.push({
      id: "build",
      label:
        lvl === 0
          ? `Build ${affordableBuilding.name.split(" ")[0]}`
          : `Upgrade ${affordableBuilding.name.split(" ")[0]}`,
      sublabel: "Sect map",
      tone: "dao-paper-btn text-[#221d18]",
      icon: Castle,
      onClick: () => onJump("sect", "city"),
    });
  }

  if (actions.length === 0) {
    actions.push({
      id: "meditate",
      label: "Cultivate or Seek Fate",
      sublabel: "Gather Qi & Stones",
      tone: "dao-paper-btn text-[#221d18]",
      icon: Zap,
      onClick: () => onJump("cultivate", "abode"),
    });
  }

  const storyChip =
    currentBeat && storyStatus && !storyStatus.met
      ? `${currentBeat.objectiveLabel} (${storyStatus.current}/${storyStatus.target})`
      : null;

  return (
    <section
      aria-label="Recommended Next Actions"
      className={
        embedded
          ? "-mx-4 mt-3.5 border-t border-[#9b8056]/25 px-4 pt-3 sm:-mx-5 sm:px-5"
          : "dao-scroll-panel rounded-xl px-4 py-3.5 sm:px-5"
      }
    >
      {/* One scrollable row: suggested actions first, then story goal and unspent insight */}
      <div className="dao-scroll -mb-1 flex items-center gap-2.5 overflow-x-auto pb-1">
        <span className="shrink-0 text-[11px] font-semibold text-[#5c5243]">Next</span>
        {actions.slice(0, 3).map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              type="button"
              onClick={act.onClick}
              className={`flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-2xs ${act.tone}`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap">{act.label}</span>
            </button>
          );
        })}
        {storyChip && (
          <button
            type="button"
            onClick={() => onJump("cultivate", "quests")}
            className="flex min-h-[36px] max-w-[230px] shrink-0 items-center gap-1.5 rounded-lg border border-[#b9a0de]/75 bg-[#efe8f7] px-3 py-1.5 text-xs font-medium text-[#492f75] hover:border-[#593b8b]"
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{storyChip}</span>
          </button>
        )}
        {game.insightPoints > 0 && (
          <button
            type="button"
            onClick={() => onJump("character", "skills")}
            className="flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[#8ec4ad]/80 bg-[#e3f1ea] px-3 py-1.5 text-xs font-semibold text-[#145c42] hover:border-[#1b7a58]"
          >
            <span className="whitespace-nowrap">{game.insightPoints} Insight</span>
            <ChevronRight className="h-3 w-3 shrink-0" />
          </button>
        )}
      </div>
    </section>
  );
};
