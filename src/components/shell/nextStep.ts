// "What should I do next?" — one prioritised suggestion for the Next-step slip,
// plus the Journal badge count. (Priority logic carried over from the old
// ActionCompassStrip chip row.)
import {
  BUILDINGS,
  REALMS,
  REALM_TARGETS,
  calculateEconomyRates,
  getCompanionArrivalInfo,
  lastSaveExport,
} from "../../data/gameData";
import { MAIN_STORY_CHAPTERS, evaluateStoryObjective, getActiveBondCommissions } from "../../data/storyQuests";
import { daoAffordableCount } from "../../data/skillsAndQuests";
import { breakthroughStage } from "../../data/breakthrough";
import { readyBountyCount } from "../../game/bounties";
import { expeditionDef } from "../../game/expeditions";
import type { GameState, JumpTarget } from "../../types/game";
import { ENDING_FLAGS } from "../../game/consequences";

export type NextStepAction =
  | { kind: "jump"; tab: JumpTarget; sub?: string }
  | { kind: "dispatch" }
  | { kind: "breakthrough" }
  | { kind: "settings" }
  | { kind: "epilogue" };

export interface NextStep {
  id: string;
  /** Seal glyph. */
  glyph: string;
  tone: "vermilion" | "jade" | "gold" | "ink";
  title: string;
  sub: string;
  /** Short link text on the right, e.g. "Claim", "Go". */
  cta: string;
  action: NextStepAction;
}

function storyState(game: GameState) {
  const chapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex] ?? null;
  const beat = chapter ? chapter.beats[game.storyBeatIndex] ?? null : null;
  const { playerPower } = calculateEconomyRates(game);
  const status = beat ? evaluateStoryObjective(beat, game, playerPower) : null;
  return { chapter, beat, status };
}

/** Items in the Journal that want attention: story stage ready, mandates to claim, dispatches. */
export function getJournalCounts(game: GameState) {
  const { status } = storyState(game);
  const story = status?.met ? 1 : 0;
  const mandates = game.dailyQuests.filter((q) => !q.claimed && q.progress >= q.target).length;
  const dispatches = game.pendingDispatches?.length ?? 0;
  return { story, mandates, dispatches, total: story + mandates + dispatches };
}

/** All current suggestions in priority order (first = most important). */
export function getNextSteps(game: GameState, now = Date.now()): NextStep[] {
  const realm = REALMS[game.realmIndex] ?? REALMS[0];
  const breakStage = breakthroughStage(game);
  const { beat, status } = storyState(game);
  const out: NextStep[] = [];

  const dispatches = game.pendingDispatches?.length ?? 0;
  if (dispatches > 0) {
    out.push({
      id: "dispatch",
      glyph: "訊",
      tone: "vermilion",
      title: dispatches > 1 ? `${dispatches} story events waiting` : "A story event awaits",
      sub: game.pendingDispatches[0]?.title ?? "Open the dispatch",
      cta: "Open",
      action: { kind: "dispatch" },
    });
  }
  // The ending is written: point to the epilogue until it has been read.
  if (!game.epilogueSeen && ENDING_FLAGS.some((f) => game.storyFlags.includes(f))) {
    out.push({
      id: "epilogue",
      glyph: "終",
      tone: "vermilion",
      title: "What became of them",
      sub: "Your ending is written · read the epilogue",
      cta: "Read",
      action: { kind: "epilogue" },
    });
  }
  if (status?.met && beat) {
    out.push({
      id: "story_ready",
      glyph: "道",
      tone: "vermilion",
      title: "Story stage complete",
      sub: `${beat.title} · claim your reward`,
      cta: "Claim",
      action: { kind: "jump", tab: "journal", sub: "path" },
    });
  }
  if (breakStage.stage === "ready") {
    out.push({
      id: "breakthrough",
      glyph: "破",
      tone: "gold",
      title: "Breakthrough ready",
      sub: `Ascend beyond ${realm.name}`,
      cta: "Ascend",
      action: { kind: "breakthrough" },
    });
  } else if (breakStage.stage === "prepare") {
    out.push({
      id: "breakthrough",
      glyph: "備",
      tone: "ink",
      title: "Prepare for breakthrough",
      sub: `Missing: ${breakStage.missing.join(", ")}`,
      cta: "Cultivate",
      action: { kind: "jump", tab: "cultivate", sub: "abode" },
    });
  }
  // Phase 8: one-time spirit root awakening.
  if (game.cultivation?.rootChoicePending && game.protagonist.customized) {
    out.push({
      id: "spirit_root",
      glyph: "根",
      tone: "vermilion",
      title: "Awaken your Spirit Root",
      sub: "Choose it, or let fate decide",
      cta: "Path",
      action: { kind: "jump", tab: "cultivate", sub: "path" },
    });
  }
  const visitors = game.companions.filter(
    (c) => getCompanionArrivalInfo(c, game.buildings, game.realmIndex, game.realmStatus, game.gateArrivals ?? {}).arrived
  ).length;
  if (visitors > 0) {
    out.push({
      id: "visitors",
      glyph: "客",
      tone: "vermilion",
      title: visitors > 1 ? `${visitors} visitors at the gate` : "A visitor at the gate",
      sub: "Welcome them into the sect",
      cta: "Go",
      action: { kind: "jump", tab: "companions", sub: "visitors" },
    });
  }
  const exp = game.expeditions?.active;
  if (exp && now >= exp.endsAt) {
    out.push({
      id: "expedition",
      glyph: "歸",
      tone: "gold",
      title: "Your expedition is home",
      sub: expeditionDef(exp.id)?.name ?? "A secret realm",
      cta: "Welcome",
      action: { kind: "jump", tab: "expeditions", sub: "training" },
    });
  }
  const bounties = readyBountyCount(game);
  if (bounties > 0) {
    out.push({
      id: "bounties",
      glyph: "賞",
      tone: "gold",
      title: bounties > 1 ? `${bounties} bounties ready` : "A bounty is ready",
      sub: "Hand it in on the Sect board",
      cta: "Claim",
      action: { kind: "jump", tab: "sect", sub: "city" },
    });
  }
  // A companion's request (her bond-quest step) that can be handed over now, or one waiting on you.
  // Playtest: a forge commission was visible only inside the forge.
  const commissions = getActiveBondCommissions(game, calculateEconomyRates(game).playerPower);
  const ready = commissions.find((cm) => cm.canComplete);
  if (ready) {
    out.push({
      id: `commission_${ready.companionId}`,
      glyph: "託",
      tone: "vermilion",
      title: `${ready.companionName}: ${ready.stepTitle.replace(/^[IVXL]+\.\s*/, "")}`,
      sub: "Her request is ready to fulfil",
      cta: "Open",
      action: { kind: "jump", tab: "companions", sub: `quest:${ready.companionId}` },
    });
  }
  const herbs = game.plots.filter((p) => p.crop && now >= p.endTime).length;
  if (herbs > 0) {
    out.push({
      id: "herbs",
      glyph: "草",
      tone: "jade",
      title: herbs > 1 ? `${herbs} herb plots ready` : "A herb plot is ready",
      sub: "Harvest the Spirit Garden",
      cta: "Harvest",
      action: { kind: "jump", tab: "sect", sub: "farm" },
    });
  }
  const mandates = game.dailyQuests.filter((q) => !q.claimed && q.progress >= q.target).length;
  if (mandates > 0) {
    out.push({
      id: "mandates",
      glyph: "令",
      tone: "jade",
      title: mandates > 1 ? `${mandates} mandates fulfilled` : "Mandate fulfilled",
      sub: "Claim the sect's reward",
      cta: "Claim",
      action: { kind: "jump", tab: "journal", sub: "mandates" },
    });
  }
  const domains = REALM_TARGETS.filter((t) => {
    const st = game.realmStatus[t.id];
    return (st === "allied" || st === "dominated") && (game.domainBenefitCooldowns[t.id] ?? 0) <= now;
  }).length;
  if (domains > 0) {
    out.push({
      id: "domains",
      glyph: "貢",
      tone: "gold",
      title: domains > 1 ? `${domains} domain tributes ready` : "Domain tribute ready",
      sub: "Reap the gift of your realms",
      cta: "Reap",
      action: { kind: "jump", tab: "expeditions", sub: "raids" },
    });
  }
  const learnable = daoAffordableCount(game);
  if (learnable > 0) {
    out.push({
      id: "insight",
      glyph: "悟",
      tone: "jade",
      title: `${game.insightPoints} Dao Insight to spend`,
      sub: `${learnable} Dao Tree node${learnable > 1 ? "s" : ""} ready to learn`,
      cta: "Learn",
      action: { kind: "jump", tab: "character", sub: "skills" },
    });
  }
  const affordable = BUILDINGS.find((b) => {
    const lvl = game.buildings[b.id] ?? 0;
    if (lvl >= b.maxLevel) return false;
    return game.stones >= Math.round(b.baseCostStones * Math.pow(b.costMult, lvl));
  });
  if (affordable) {
    const lvl = game.buildings[affordable.id] ?? 0;
    out.push({
      id: "build",
      glyph: "築",
      tone: "gold",
      title: `${lvl === 0 ? "Build" : "Upgrade"} ${affordable.name}`,
      sub: "You can afford it now",
      cta: "Go",
      action: { kind: "jump", tab: "sect", sub: "city" },
    });
  }
  if (beat && status && !status.met) {
    out.push({
      id: "story",
      glyph: "道",
      tone: "ink",
      title: beat.objectiveLabel,
      sub: `Dao Path · ${beat.title} · ${status.current}/${status.target}`,
      cta: "View",
      action: { kind: "jump", tab: "journal", sub: "path" },
    });
  }
  if (out.length === 0) {
    out.push({
      id: "meditate",
      glyph: "氣",
      tone: "ink",
      title: "Cultivate or seek fate",
      sub: "Gather Qi and Spirit Stones",
      cta: "Go",
      action: { kind: "jump", tab: "cultivate", sub: "abode" },
    });
  }
  // Lowest priority: a weekly nudge to keep a save file off the device (browsers can clear storage).
  const exported = lastSaveExport();
  if (game.day >= 5 && now - exported > 7 * 24 * 60 * 60 * 1000) {
    out.push({
      id: "backup",
      glyph: "存",
      tone: "ink",
      title: exported ? "Time for a fresh backup" : "Back up your save",
      sub: "Download a save file in Settings, in case the browser clears its data",
      cta: "Save",
      action: { kind: "settings" },
    });
  }
  return out;
}
