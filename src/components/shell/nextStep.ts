// "What should I do next?": one prioritised suggestion for the Next-step slip,
// plus the Journal badge count.
import { unreadMessages } from "../../game/inbox";
import {
  BUILDINGS,
  REALMS,
  REALM_TARGETS,
  calculateEconomyRates,
  getCompanionArrivalInfo,
  lastSaveExport,
} from "../../data/gameData";
import { MAIN_STORY_CHAPTERS, evaluateStoryObjective, getActiveBondCommissions } from "../../data/storyQuests";
import { taleRestLabel, taleRestLine } from "../../game/taleRest";
import { daoAffordableCount } from "../../data/skillsAndQuests";
import { breakthroughStage } from "../../data/breakthrough";
import { readyBountyCount } from "../../game/bounties";
import { expeditionDef } from "../../game/expeditions";
import type { GameState, JumpTarget } from "../../types/game";
import { ENDING_FLAGS } from "../../game/consequences";
import { canPay, getBuildingUpgradeCost } from "../../data/sectBuildings";
import { getJob } from "../../data/timedActions";
import { plotOpen } from "../../data/garden";

export type NextStepAction =
  | { kind: "jump"; tab: JumpTarget; sub?: string }
  | { kind: "dispatch" }
  | { kind: "breakthrough" }
  | { kind: "settings" }
  | { kind: "epilogue" }
  | { kind: "story" };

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
/** Counted once per state object (the shell asked several times a tick: a phone profile, Dec 2026). */
const COUNTS_CACHE = new WeakMap<GameState, ReturnType<typeof countJournal>>();
export function getJournalCounts(game: GameState): ReturnType<typeof countJournal> {
  const hit = COUNTS_CACHE.get(game);
  if (hit) return hit;
  const counts = countJournal(game);
  COUNTS_CACHE.set(game, counts);
  return counts;
}

function countJournal(game: GameState) {
  const { status } = storyState(game);
  const story = status?.met ? 1 : 0;
  // Mandates ready to claim. (Petitions you could grant are not counted: optional asks, not news; playtest, Dec 2026:
  // the badges felt like a crowd. They stay listed under Mandates.)
  const mandates = game.dailyQuests.filter((q) => !q.claimed && q.progress >= q.target).length;
  const dispatches = game.pendingDispatches?.length ?? 0;
  // Journal › Messages (game/inbox.ts): what used to pop up by itself.
  const messages = unreadMessages(game);
  return { story, mandates, dispatches, messages, total: story + mandates + dispatches + messages };
}

/** The Journal tab to open from the top bar: the one holding the badge (mandates, then messages), else the Dao Path. */
export function journalTabFor(counts: ReturnType<typeof getJournalCounts>): "mandates" | "messages" | "path" {
  if (counts.mandates > 0) return "mandates";
  if (counts.messages > 0) return "messages";
  return "path";
}

/** Where a story goal is worked on. */
function storyRoute(type: string): NextStepAction {
  const to = (tab: JumpTarget, sub: string): NextStepAction => ({ kind: "jump", tab, sub });
  if (type === "realm" || type === "layer" || type === "meditates") return to("cultivate", "abode");
  if (type === "acupoints") return to("cultivate", "meridians");
  if (type === "building") return to("sect", "city");
  if (type === "recruited") return to("sect", "gate");
  if (type === "conquered" || type === "power") return to("expeditions", "raids");
  if (type === "groves") return to("expeditions", "groves");
  if (type === "brewed") return to("sect", "alchemy");
  if (type === "forged") return to("sect", "forge");
  if (type === "harvested") return to("sect", "farm");
  if (type === "life_total") return to("character", "life");
  return to("journal", "path");
}

/** Why a hall can't start its next level now, or null when it can. */
export function buildBlocker(game: GameState, id: string): "max" | "busy" | "cost" | null {
  const def = BUILDINGS.find((b) => b.id === id);
  if (!def) return "max";
  const lvl = game.buildings[id] ?? 0;
  if (lvl >= def.maxLevel) return "max";
  if (getJob(game, "build")) return "busy";
  if (!canPay(game, getBuildingUpgradeCost(id, lvl))) return "cost";
  // A Hall Master speeds the work but is no longer required (timedActions.ts hallBuildFactor).
  return null;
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
      glyph: "章",
      tone: "vermilion",
      title: "The story goes on",
      sub: beat.title,
      cta: "Read",
      // Opens the story scroll itself (it used to send you to the Journal). The Abode's Chronicle tile shows it already.
      action: { kind: "story" },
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
      sub: "Choose or roll fate",
      cta: "Path",
      action: { kind: "jump", tab: "cultivate", sub: "path" },
    });
  }
  // (An empty activity slot used to suggest “Your hands are idle”: removed, playtest Dec 2026: “I know when I am
  // doing something or don't want to”.)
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
      sub: "Ready to fulfil",
      cta: "Open",
      action: { kind: "jump", tab: "companions", sub: `quest:${ready.companionId}` },
    });
  } else {
    // Everything gathered, and only her rest between chapters left (game/taleRest.ts): say when.
    const resting = commissions.find((cm) => cm.restIn && cm.needs.every((n) => n.have >= n.need));
    const her = resting && game.companions.find((c) => c.id === resting.companionId);
    if (resting && her) {
      out.push({
        id: `commission_${resting.companionId}`,
        glyph: "託",
        tone: "ink",
        title: `${resting.companionName}: ${taleRestLabel(game, her.id, now) ?? `Tale ${resting.stageNum}`}`,
        sub: taleRestLine(her, resting.stageNum - 1),
        cta: "Open",
        action: { kind: "jump", tab: "companions", sub: `quest:${resting.companionId}` },
      });
    }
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
  // Open garden plots with nothing growing (and no mandate tending them).
  const fallow = game.plots.filter((p, i) => plotOpen(i, game.buildings.herb_terrace ?? 0) && !p.crop).length;
  if (fallow > 0 && !(game.gardenMandate?.seeds?.length ?? 0)) {
    out.push({
      id: "fallow",
      glyph: "田",
      tone: "jade",
      title: fallow > 1 ? `${fallow} garden plots lie fallow` : "A garden plot lies fallow",
      sub: "Plant seeds on the Herb Terrace",
      cta: "Plant",
      action: { kind: "jump", tab: "sect", sub: "farm" },
    });
  }
  // Mandates ready to claim. (Petitions you could grant are not counted: optional asks, not news; playtest, Dec 2026:
  // the badges felt like a crowd. They stay listed under Mandates.)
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
      sub: `Enough for ${learnable} Dao Tree rank${learnable > 1 ? "s" : ""}`,
      cta: "Learn",
      action: { kind: "jump", tab: "character", sub: "skills" },
    });
  }
  if (beat && status && !status.met) {
    out.push({
      id: "story",
      glyph: "道",
      tone: "ink",
      title: beat.objectiveLabel,
      sub: `${beat.title} · ${status.current}/${status.target}`,
      cta: "Go",
      // Straight to where the goal is worked on (the Dao Path for the rest).
      action: storyRoute(beat.objectiveType),
    });
  }
  // A build only when it can really start: paid for in full, the builders free, and a Hall Master named
  // once you have companions (review: the slip pushed builds it couldn't start, above the story).
  const startable = BUILDINGS.find((b) => buildBlocker(game, b.id) === null);
  // A hall without a master while a companion has no post: worth naming one (the work goes faster).
  const posted = new Set(Object.values(game.buildingMasters ?? {}).map((m) => m?.companionId));
  const freeHand = game.companions.some((c) => c.recruited && !c.staysInDomain && !posted.has(c.id));
  const needsMaster = !startable && freeHand && BUILDINGS.find((b) => (game.buildings[b.id] ?? 0) < b.maxLevel && !game.buildingMasters?.[b.id]?.companionId);
  if (startable) {
    const lvl = game.buildings[startable.id] ?? 0;
    out.push({
      id: "build",
      glyph: "築",
      tone: "gold",
      title: `${lvl === 0 ? "Restore" : "Upgrade"} ${startable.name}`,
      sub: "Builders free · you can pay",
      cta: "Go",
      action: { kind: "jump", tab: "sect", sub: "city" },
    });
  } else if (needsMaster) {
    out.push({
      id: "hall_master",
      glyph: "師",
      tone: "gold",
      title: `Name a Hall Master for ${needsMaster.name}`,
      sub: "Halls rise faster with one",
      cta: "Go",
      action: { kind: "jump", tab: "sect", sub: "city" },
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
      sub: "Keep a save file · Settings",
      cta: "Save",
      action: { kind: "settings" },
    });
  }
  return out;
}
