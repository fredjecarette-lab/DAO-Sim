// "What should I do next?": one prioritised suggestion for the Next-step slip,
// plus the Journal badge count.
import { readyAcupoints } from "../../game/cultivationEngine";
import { DEED_PLACE, hallOpen, hallScreen, placeOpen, type StoryDeed } from "../../game/storyUnlocks";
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
import { breakthroughHeld } from "../../game/breakthroughHold";
import { breakthroughReadiness, BREAKTHROUGH_PLACE, type BreakthroughItem } from "../../data/breakthrough";
import { CROP_DEFS } from "../../data/skills/farming";
import type { CropKey } from "../../types/game";
import { readyBountyCount } from "../../game/bounties";
import { expeditionDef } from "../../game/expeditions";
import type { GameState, JumpTarget } from "../../types/game";
import { ENDING_FLAGS } from "../../game/consequences";
import { lawsPending } from "../../data/cultivation/laws";
import { canPay, getBuildingUpgradeCost } from "../../data/sectBuildings";
import { freeCrews, underWork } from "../../game/buildQueue";
import { plotOpen } from "../../data/garden";
import { gardenPlan } from "../../game/gardenMandate";
import { ZONES } from "../../data/martial/zones";
import { monsterLevel } from "../../data/martial/tuning";
import { combatLevel, findMonster, getMartial, huntXpFade, isGuardianUnlocked, monsterUnlocked, zoneLockReason, zoneUnlocked } from "../../game/martialEngine";
import { evaluateCampaignPrep } from "../../data/worldData";
import { tierForLevel } from "../../game/combatMath";
import { canSponsor, nextPatronageCost, patronageTier, troubleBlocks, ventureFor } from "../../game/patronage";
import { eligibleBrides, getHousehold } from "../../game/household";
import { conditionName, objectiveText, shownCount } from "../story/storyShared";
import { audiencesWaiting, emptySeal, nextPetition } from "../../game/throne";

export type NextStepAction =
  | { kind: "jump"; tab: JumpTarget; sub?: string }
  | { kind: "dispatch" }
  | { kind: "breakthrough" }
  | { kind: "settings" }
  | { kind: "epilogue" }
  | { kind: "story" }
  | { kind: "ventures" };

export interface NextStep {
  id: string;
  /** Seal glyph. */
  glyph: string;
  tone: "vermilion" | "jade" | "gold" | "ink";
  title: string;
  sub: string;
  /** Short link text on the right, e.g. "Claim", "Go". */
  cta: string;
  /** Items still missing: the slip draws them as icon + amount chips (a tap opens where to find each) in place of
   *  `sub`, followed by `hint`. */
  needs?: BreakthroughItem[];
  hint?: string;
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

/** Where a story goal is worked on (the slip routes by the first condition still open). */
export function storyRoute(type: string, targetId?: string): NextStepAction {
  const to = (tab: JumpTarget, sub: string): NextStepAction => ({ kind: "jump", tab, sub });
  // A do-it task: where that system is (game/storyUnlocks.ts); a hall goal: that hall.
  if (type === "did" && targetId && targetId in DEED_PLACE) {
    const p = DEED_PLACE[targetId as StoryDeed];
    return to(p.tab, p.sub);
  }
  if (type === "building" && targetId && hallScreen(targetId)) return to("sect", hallScreen(targetId)!);
  if (type === "realm" || type === "layer" || type === "meditates" || type === "heart_demons") return to("cultivate", "abode");
  if (type === "acupoints") return to("cultivate", "meridians");
  if (type === "building") return to("sect", "city");
  if (type === "recruited") return to("sect", "gate");
  if (type === "conquered" || type === "power") return to("sovereigns", "");
  if (type === "groves") return to("expeditions", "groves");
  if (type === "combat_level") return to("expeditions", "groves");
  if (type === "brewed") return to("sect", "alchemy");
  if (type === "forged") return to("sect", "forge");
  if (type === "scribed") return to("sect", "scrolls");
  if (type === "harvested") return to("sect", "farm");
  if (type === "life_total" || type === "gather_level") return to("character", "life");
  if (type === "bond" || type === "affection" || type === "bond_scenes" || type === "chats") return to("companions", "active");
  return to("journal", "path");
}

/** The hunting ground you are working: the hunt running now, else the last creature felled. */
function currentGround(game: GameState): number | null {
  const task = game.activeTask as { kind?: string; zoneId?: string } | null;
  if (task?.kind === "hunt" && task.zoneId) {
    const zi = ZONES.findIndex((z) => z.id === task.zoneId);
    if (zi >= 0) return zi;
  }
  const last = getMartial(game).recent?.[0]?.monsterId;
  const hit = last ? findMonster(last) : null;
  return hit ? hit.zi : null;
}

/** Below this share of a creature's XP, a ground is outgrown (martialEngine.huntXpFade). */
const OUTGROWN_XP = 0.5;

/**
 * The hunting nudge, or null: a guardian or elite ready and never beaten on your ground, the ground outgrown (its
 * strongest creature gives under half its XP) with the next one open, or the campaign ahead needing a higher Combat
 * Level or gear of a later ground's tier.
 */
export function huntStep(game: GameState): NextStep | null {
  const m = getMartial(game);
  const cl = combatLevel(game);
  const hunt: NextStepAction = { kind: "jump", tab: "expeditions", sub: "groves" };
  const zi = currentGround(game);
  if (zi !== null) {
    const zone = ZONES[zi];
    if (isGuardianUnlocked(game, zi) && !m.bossesDefeated.includes(zone.id))
      return { id: "hunt_guardian", glyph: "王", tone: "vermilion", title: `${zone.boss.name} awaits`, sub: `Guardian of ${zone.name.replace(/^The /, "the ")} · Lv.${monsterLevel(zi, 10)}`, cta: "Hunt", action: hunt };
    if (monsterUnlocked(game, zone, zone.elite) && !(m.kills[zone.elite.id] ?? 0))
      return { id: "hunt_elite", glyph: "獸", tone: "gold", title: `${zone.elite.name} stirs`, sub: `Elite of ${zone.name.replace(/^The /, "the ")} · Lv.${monsterLevel(zi, 9)}`, cta: "Hunt", action: hunt };
    const next = ZONES[zi + 1];
    if (next && huntXpFade(cl, monsterLevel(zi, 8)) < OUTGROWN_XP) {
      const open = zoneUnlocked(game, zi + 1);
      const lock = open ? null : zoneLockReason(game, zi + 1);
      return {
        id: "hunt_outgrown",
        glyph: "獵",
        tone: "jade",
        title: `${zone.name} is outgrown`,
        sub: open ? `${next.name} is open · Combat Lv.${cl}` : lock ?? `Combat Lv.${cl}`,
        cta: "Go",
        action: hunt,
      };
    }
  }
  // This chapter's campaign, while it is not yet resolved: its Combat Level and its gear tier.
  const target = REALM_TARGETS.filter((t) => !game.realmStatus?.[t.id] && !game.conqueredRealms.includes(t.id) && (t.minChapter ?? 1) <= game.storyChapterIndex + 1).sort(
    (a, b) => (a.minChapter ?? 1) - (b.minChapter ?? 1)
  )[0];
  if (target) {
    const level = target.recommendedLevel ?? target.recommendedPower;
    if (cl < level)
      return { id: "hunt_campaign", glyph: "征", tone: "ink", title: `Train for ${target.name}`, sub: `Combat Lv.${cl}/${level} · World › Hunt`, cta: "Hunt", action: hunt };
    const prep = evaluateCampaignPrep(game, target, cl);
    const ground = ZONES[Math.min(ZONES.length - 1, tierForLevel(level) - 1)];
    if (!prep.gearOk && ground && ZONES.indexOf(ground) > (zi ?? -1))
      return {
        id: "hunt_gear",
        glyph: "甲",
        tone: "ink",
        title: `Gear for ${target.name}`,
        sub: `${prep.gearPieces}/${prep.needPieces} pieces of Tier ${prep.gearTier} · ${ground.name}`,
        cta: "Hunt",
        action: hunt,
      };
  }
  return null;
}

/** The cheapest venture tier you could fund now, or null. */
export function fundableVenture(game: GameState): { id: string; name: string; tier: number; cost: number } | null {
  let best: { id: string; name: string; tier: number; cost: number } | null = null;
  for (const c of game.companions) {
    if (!ventureFor(c.id) || !canSponsor(c) || troubleBlocks(game, c.id)) continue;
    const cost = nextPatronageCost(game, c.id);
    if (cost === null || cost > game.stones || (best && best.cost <= cost)) continue;
    best = { id: c.id, name: c.name, tier: patronageTier(game, c.id) + 1, cost };
  }
  return best;
}

/** Why a hall can't start its next level now, or null when it can. */
export function buildBlocker(game: GameState, id: string): "max" | "busy" | "cost" | null {
  const def = BUILDINGS.find((b) => b.id === id);
  if (!def) return "max";
  const lvl = game.buildings[id] ?? 0;
  if (lvl >= def.maxLevel) return "max";
  if (freeCrews(game) === 0 || underWork(game, id)) return "busy";
  if (!canPay(game, getBuildingUpgradeCost(id, lvl, game))) return "cost";
  // A Hall Master speeds the work but is no longer required (timedActions.ts hallBuildFactor).
  return null;
}

/** What to do about a missing breakthrough offering, short ("plant one · 18 min", "harvest it", "growing · 12 min"). */
function missingHint(game: GameState, item: BreakthroughItem, now: number): string | null {
  if (item.source !== "farm") return item.source === "alchemy" ? "brew it" : item.source === "forge" ? "forge it" : "write it";
  const crop = CROP_DEFS[item.key as CropKey];
  if (!crop) return null;
  const plots = (game.plots ?? []).filter((p) => p.crop === item.key);
  if (plots.some((p) => p.endTime <= now)) return "harvest it";
  const growing = plots.filter((p) => p.endTime > now).map((p) => p.endTime - now);
  if (growing.length) return `growing · ${Math.max(1, Math.ceil(Math.min(...growing) / 60_000))} min`;
  return `plant one · ${Math.round(crop.time / 60_000)} min`;
}

/** All current suggestions in priority order (first = most important). */
export function getNextSteps(game: GameState, now = Date.now()): NextStep[] {
  const realm = REALMS[game.realmIndex] ?? REALMS[0];
  const breakStage = breakthroughReadiness(game);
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
  const law = lawsPending(game)[0];
  if (law) {
    out.push({
      id: "law",
      glyph: "律",
      tone: "gold",
      title: "A law of your own",
      sub: law.title,
      cta: "Write",
      action: { kind: "jump", tab: "cultivate", sub: "path" },
    });
  }
  if (breakStage.stage === "ready" && !breakthroughHeld(game)) {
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
    // To the hall that makes the first thing still missing (the Abode only shows the list), with what to do there.
    // Once the dantian reserve is full too, idle Qi is lost, so the slip says so (owner's save, Dec 2026: Qi sat full
    // for hours over one Jade Lotus while seeds waited in the bag).
    const first = breakStage.firstMissing;
    const place = first ? BREAKTHROUGH_PLACE[first.source] : null;
    const c = game.cultivation;
    const overflowing = Boolean(c) && c!.reserve >= calculateEconomyRates(game).cultivation.reserveCap - 1;
    const hint = first ? missingHint(game, first, now) : null;
    out.push({
      id: "breakthrough",
      glyph: "備",
      tone: overflowing ? "gold" : "ink",
      title: overflowing ? "Qi brims over" : "Prepare for breakthrough",
      sub: `Missing: ${breakStage.missing.join(", ")}${hint ? ` · ${hint}` : ""}`,
      needs: breakStage.parts.flatMap((p) => (p.item && !p.ok ? [p.item] : [])),
      // Beside the chips only the garden's word says something new ("growing · 12 min"); "brew it" repeats the button.
      hint: first?.source === "farm" && hint ? hint : undefined,
      cta: place ? place.cta : "Cultivate",
      action: place ? { kind: "jump", tab: "sect", sub: place.sub } : { kind: "jump", tab: "cultivate", sub: "abode" },
    });
  }
  // Several acupoints ready and nobody opening them (owner's save, Dec 2026: 28 of 60, the story soon asks 32).
  if (game.cultivation && !game.cultivation.openInTurn && !game.cultivation.opening) {
    const ready = readyAcupoints(game);
    if (ready > 1)
      out.push({
        id: "acupoints",
        glyph: "穴",
        tone: "jade",
        title: `${ready} acupoints ready`,
        sub: "Open them in turn",
        cta: "Go",
        action: { kind: "jump", tab: "cultivate", sub: "meridians" },
      });
  }
  // The Throne (game/throne.ts): an audience waiting in the Hall of the Sovereign, else an open office with no holder.
  const audiences = audiencesWaiting(game);
  const seal = audiences > 0 ? undefined : emptySeal(game);
  // A grave case (game/throne.ts) waits first, in a stronger tone.
  const grave = audiences > 0 && Boolean(nextPetition(game)?.grave);
  if (audiences > 0 || seal) {
    out.push({
      id: audiences > 0 ? "audience" : "seal",
      glyph: audiences > 0 ? "朝" : seal!.seal,
      tone: grave ? "vermilion" : "gold",
      title: audiences > 0 ? (grave ? "A grave case waits" : `Audience · ${audiences} waiting`) : "A seal waits",
      sub: audiences > 0 ? "Hall of the Sovereign" : `${seal!.name} · ${seal!.perk}`,
      cta: "Go",
      action: { kind: "jump", tab: "sect", sub: "throne" },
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
      // "root": the Path with the root's choice open (App's jump); plain "path" did nothing when already there.
      action: { kind: "jump", tab: "cultivate", sub: "root" },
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
  // A wedding to ask for (her fifth bond scene shared, no Principal Consort yet), or one ready to be held.
  const household = getHousehold(game);
  const bride = !household.principalId && !household.wedding ? eligibleBrides(game)[0] : undefined;
  if (bride) {
    out.push({
      id: "wedding",
      glyph: "囍",
      tone: "vermilion",
      title: `Ask ${bride.name} to wed`,
      sub: "Principal Consort · Household",
      cta: "Go",
      action: { kind: "jump", tab: "companions", sub: "active" },
    });
  } else if (household.wedding?.step === "prepared" && (household.wedding.readyAt ?? 0) <= now) {
    const her = game.companions.find((c) => c.id === household.wedding?.brideId);
    out.push({
      id: "wedding",
      glyph: "囍",
      tone: "vermilion",
      title: "The wedding is ready",
      sub: her ? `${her.name} · Household` : "Household",
      cta: "Go",
      action: { kind: "jump", tab: "companions", sub: "active" },
    });
  }
  const herbs = game.plots.filter((p) => p.crop && now >= p.endTime).length;
  if (herbs > 0) {
    out.push({
      id: "herbs",
      glyph: "草",
      tone: "jade",
      title: herbs > 1 ? `${herbs} herb plots ready` : "A herb plot is ready",
      sub: "Harvest the Herb Terrace",
      cta: "Harvest",
      action: { kind: "jump", tab: "sect", sub: "farm" },
    });
  }
  // Open garden plots with nothing growing (and nobody keeping them), as many as the seeds in the bag can fill
  // (audit, Dec 2026: “4 plots lie fallow” with one seed left).
  const seedsHeld = Object.values(game.seeds ?? {}).reduce((n, v) => n + Math.max(0, v ?? 0), 0);
  const fallow = Math.min(
    seedsHeld,
    game.plots.filter((p, i) => plotOpen(i, game.buildings.herb_terrace ?? 0) && !p.crop).length
  );
  // A garden that someone keeps on the lowest-stock plan (or a mandate that buys its seeds) fills itself.
  const kept = gardenPlan(game);
  if (fallow > 0 && !(kept.tends && (kept.plan === "low" || kept.buys))) {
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
      action: { kind: "jump", tab: "sovereigns", sub: "" },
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
  // Save review, Dec 2026: with the story waiting on brews, idle builders never reached the slip (it shows only the
  // first step), and eleven halls stood at Lv.1 beside 117,000 stones.
  // A build only when it can really start: paid for in full, the builders free, and a Hall Master named
  // once you have companions (review: the slip pushed builds it couldn't start, above the story).
  // Only halls the tale has opened (owner, Dec 2026: the card offered halls the Sect map still hid).
  const startable = BUILDINGS.find((b) => hallOpen(game, b.id) && buildBlocker(game, b.id) === null);
  // A hall without a master while a companion has no post: worth naming one (the work goes faster).
  const posted = new Set(Object.values(game.buildingMasters ?? {}).map((m) => m?.companionId));
  const freeHand = game.companions.some((c) => c.recruited && !c.staysInDomain && !posted.has(c.id));
  const needsMaster = !startable && freeHand && BUILDINGS.find((b) => hallOpen(game, b.id) && (game.buildings[b.id] ?? 0) < b.maxLevel && !game.buildingMasters?.[b.id]?.companionId);
  let buildStep: NextStep | null = null;
  if (startable) {
    const lvl = game.buildings[startable.id] ?? 0;
    buildStep = {
      id: "build",
      glyph: "築",
      tone: "gold",
      title: `${lvl === 0 ? "Restore" : "Upgrade"} ${startable.name}`,
      sub: "Builders free · you can pay",
      cta: "Go",
      action: { kind: "jump", tab: "sect", sub: "city" },
    };
  } else if (needsMaster) {
    buildStep = {
      id: "hall_master",
      glyph: "師",
      tone: "gold",
      title: `Name a Hall Master for ${needsMaster.name}`,
      sub: "Halls rise faster with one",
      cta: "Go",
      action: { kind: "jump", tab: "sect", sub: "city" },
    };
  }
  // In the first realms the story leads; later it often waits hours on a brew or a level, so a build that can
  // start now goes first.
  const buildFirst = game.realmIndex >= 2;
  if (buildStep && buildFirst) out.push(buildStep);
  if (beat && status && !status.met) {
    // The first condition still open: its count, and where it is worked on (a scene of two goals showed the first
    // one's “30/30” and sent you there while the other stood at 4/8).
    const f = status.focus;
    out.push({
      id: "story",
      glyph: "道",
      tone: "ink",
      title: objectiveText(beat, status, game),
      sub: `${beat.title} · ${status.conditions.length > 1 ? `${conditionName(f, game)} ` : ""}${shownCount(f).current.toLocaleString()}/${shownCount(f).target.toLocaleString()}`,
      cta: "Go",
      action: storyRoute(f.objectiveType, f.targetId),
    });
  }
  if (buildStep && !buildFirst) out.push(buildStep);
  const huntNudge = huntStep(game);
  if (huntNudge) out.push(huntNudge);
  // Stones enough for a venture's next tier (the court's big sink): to the ledger.
  const venture = fundableVenture(game);
  if (venture) {
    out.push({
      id: "venture",
      glyph: "商",
      tone: "gold",
      title: `Fund ${venture.name}'s venture`,
      sub: `Tier ${venture.tier} · ${venture.cost.toLocaleString()} Stones`,
      cta: "Fund",
      action: { kind: "ventures" },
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
  // A story-led game suggests only what the tale has opened (game/storyUnlocks.ts).
  return game.storyLed ? out.filter((st) => st.action.kind !== "jump" || placeOpen(game, st.action.tab, st.action.sub)) : out;
}
