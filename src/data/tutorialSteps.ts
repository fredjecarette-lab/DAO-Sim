// Interactive onboarding tutorial: one entry per step, in order.
//
// Each step can:
//   nav      – open a tab / sub-screen when the step starts (same ids as handleActionJump).
//   targets  – data-tutorial ids to spotlight, in priority order. The first one that is on
//              screen (and not disabled) is highlighted; its hint says what to tap.
//   grant    – top up what the step needs so a new player can never get stuck.
//   measure  – a number that goes up once the player has done the action.
//   isDone   – custom completion check (base = measure when the step started).
//   explainIf – when true at the start, the step only explains (shows "Got it").
//
// Text is meant to stay short and friendly: 1–3 sentences per card.

import type { CropKey, GameState, ResourceKey, TabId } from "../types/game";
import { CROPS, REALMS } from "./gameData";
import { getBuildingUpgradeCost } from "./sectBuildings";
import { FORGE_RECIPES, RESOURCES } from "./craftingData";
import { getCompanionRecruitSteps } from "./companionsRoster";

export interface TutorialTarget {
  /** Matches a data-tutorial="…" attribute in the UI. */
  id: string;
  /** What to tap right now (shown in bold on the card). */
  hint?: string;
}

export interface TutorialGrant {
  patch: Partial<GameState>;
  /** Shown on the card, e.g. "The sect elders gift you 2 Spirit Grass." */
  note: string;
}

export interface TutorialStep {
  id: string;
  title: string;
  body: string;
  /** "info": advance with a button. "action": advance when the player did it. */
  kind: "info" | "action";
  nav?: { tab: TabId; sub?: string } | ((g: GameState) => { tab: TabId; sub?: string });
  targets?: TutorialTarget[];
  grant?: (g: GameState) => TutorialGrant | null;
  measure?: (g: GameState) => number;
  isDone?: (g: GameState, base: number) => boolean;
  explainIf?: (g: GameState) => boolean;
  /** Short line shown for a moment after the action is done. */
  doneText?: string;
  /** Label of the button on info steps. */
  buttonLabel?: string;
}

/** Spirit Stones paid once when the tutorial is finished for the first time. */
export const TUTORIAL_REWARD_STONES = 100;

/** Companion used for the recruit / talk step (arrives at the gate on a fresh save). */
export const TUTORIAL_COMPANION_ID = "linyue";
const TUTORIAL_BUILDING_ID = "herb_terrace";
const TUTORIAL_GROVE_ID = "grove_mist_den";
const TUTORIAL_RECIPE = FORGE_RECIPES[0];

// --- small helpers ----------------------------------------------------------

/** Collects "top up to at least N" gifts into one patch + one friendly sentence. */
class Gift {
  patch: Partial<GameState> = {};
  parts: string[] = [];
  constructor(private g: GameState) {}

  stones(min: number) {
    const have = this.g.stones;
    if (have < min) {
      this.patch.stones = min;
      this.parts.push(`${min - have} Spirit Stones`);
    }
    return this;
  }
  herb(key: CropKey, min: number) {
    const herbs = this.patch.herbs ?? this.g.herbs;
    const have = herbs[key] ?? 0;
    if (have < min) {
      this.patch.herbs = { ...herbs, [key]: min };
      this.parts.push(`${min - have} ${CROPS[key].name}`);
    }
    return this;
  }
  seed(key: CropKey, min: number) {
    const seeds = this.patch.seeds ?? this.g.seeds;
    const have = seeds[key] ?? 0;
    if (have < min) {
      this.patch.seeds = { ...seeds, [key]: min };
      this.parts.push(`${min - have} ${CROPS[key].name} seed${min - have > 1 ? "s" : ""}`);
    }
    return this;
  }
  resource(key: ResourceKey, min: number) {
    const res = this.patch.resources ?? this.g.resources;
    const have = res[key] ?? 0;
    if (have < min) {
      this.patch.resources = { ...res, [key]: min };
      this.parts.push(`${min - have} ${RESOURCES[key]?.name ?? key}`);
    }
    return this;
  }
  insight(min: number) {
    if (this.g.insightPoints < min) {
      this.patch.insightPoints = min;
      this.parts.push(`${min - this.g.insightPoints} Dao Insight`);
    }
    return this;
  }
  done(): TutorialGrant | null {
    if (this.parts.length === 0) return null;
    const list =
      this.parts.length === 1
        ? this.parts[0]
        : `${this.parts.slice(0, -1).join(", ")} and ${this.parts[this.parts.length - 1]}`;
    return { patch: this.patch, note: `The sect elders gift you ${list}.` };
  }
}

const jobAt = (g: GameState, station: string) => (g.jobs ?? []).find((j) => j.station === station);
const sum = (rec: Record<string, number | undefined> | undefined) =>
  Object.values(rec ?? {}).reduce<number>((a, b) => a + (typeof b === "number" ? b : 0), 0);
const tutorialCompanion = (g: GameState) => g.companions.find((c) => c.id === TUTORIAL_COMPANION_ID);

// --- the steps ----------------------------------------------------------------

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: "welcome",
    kind: "info",
    title: "Welcome, young cultivator!",
    body:
      "Your sect keeps growing even while you're away. This bar shows your realm, Qi and Power; your Spirit Stones (money) are at the top right. Let's try every main feature once.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [{ id: "status-bar" }],
    buttonLabel: "Let's begin",
  },
  {
    id: "meditate",
    kind: "action",
    title: "Meditate",
    body: "Meditating gives you a burst of Qi, the energy you need to grow stronger.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [
      {
        id: "meditate",
        hint: "Tap Meditate. Hold the button and let go while the bar is in the gold zone.",
      },
    ],
    measure: (g) => g.counters?.meditates ?? 0,
    doneText: "Qi gathered! A good release gives extra Qi.",
  },
  {
    id: "idle-qi",
    kind: "info",
    title: "Qi also grows by itself",
    body:
      "This bar fills every second on its own, even while the game is closed. When it's full, you can attempt a breakthrough.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [{ id: "idle-qi" }],
    buttonLabel: "Got it",
  },
  {
    id: "breakthrough",
    kind: "action",
    title: "Your first breakthrough",
    body:
      "Breakthroughs raise your realm: more Qi, more Power and new features. It's a lightning trial: hold to block the bolts and raise your chance.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [
      {
        id: "breakthrough",
        hint: "Tap Prepare Breakthrough, then Begin Breakthrough.",
      },
    ],
    explainIf: (g) => g.realmIndex > 0 || g.realmIndex >= REALMS.length - 1,
    grant: (g) => {
      const max = (REALMS[g.realmIndex] ?? REALMS[0]).maxQi;
      if (g.qi >= max) return null;
      return {
        patch: { qi: max },
        note: "The sect elders pour their Qi into you: your bar is full.",
      };
    },
    // Success raises the realm; a failure sets a new injury time. Either one counts.
    measure: (g) => g.realmIndex * 1e13 + (g.injuryUntil ?? 0),
    doneText: "Whatever the outcome, you know how breakthroughs work now.",
  },
  {
    id: "skills",
    kind: "action",
    title: "Skill Tree",
    body:
      "Breakthroughs give Dao Insight. Spend it here on permanent bonuses: faster Qi, stronger attacks, better crafting.",
    nav: { tab: "character", sub: "skills" },
    targets: [
      { id: "skill-tree", hint: "Tap a glowing node in the tree, then tap Learn." },
    ],
    grant: (g) => new Gift(g).insight(1).done(),
    measure: (g) => sum(g.skills),
    doneText: "Learned! That bonus is permanent.",
  },
  {
    id: "build",
    kind: "action",
    title: "Build your sect",
    body:
      "Buildings give passive bonuses and unlock new activities. Building takes real time and keeps going while you're offline.",
    nav: { tab: "sect", sub: "city" },
    targets: [
      { id: `upgrade-${TUTORIAL_BUILDING_ID}`, hint: "Tap Construct." },
      { id: `building-tab-${TUTORIAL_BUILDING_ID}-upgrades`, hint: "Open the Upgrades tab." },
      { id: `sect-row-${TUTORIAL_BUILDING_ID}`, hint: "Tap the Garden to go inside." },
    ],
    explainIf: (g) =>
      (g.buildings[TUTORIAL_BUILDING_ID] ?? 0) >= 1 || Boolean(jobAt(g, "build")),
    grant: (g) =>
      new Gift(g)
        .stones(getBuildingUpgradeCost(TUTORIAL_BUILDING_ID, g.buildings[TUTORIAL_BUILDING_ID] ?? 0).stones ?? 0)
        .done(),
    measure: (g) => sum(g.buildings) + (jobAt(g, "build") ? 1 : 0),
    doneText: "Construction started. It finishes on its own, even offline.",
  },
  {
    id: "garden",
    kind: "action",
    title: "Spirit Garden",
    body:
      "Plant seeds to grow herbs for pills and breakthroughs. Tending makes crops better and faster. When a plot glows gold, tap it to harvest.",
    nav: { tab: "sect", sub: "farm" },
    targets: [
      { id: "garden-tend", hint: "Tap Tend Garden, then tap the tiles that need care." },
      { id: "garden-plot-empty", hint: "Tap an empty plot to plant Spirit Grass." },
      { id: `building-tab-${TUTORIAL_BUILDING_ID}-plots`, hint: "Open the Plots tab." },
    ],
    explainIf: (g) => {
      const now = Date.now();
      return !g.plots.some((p) => !p.crop || (p.crop && !p.watered && now < p.endTime));
    },
    grant: (g) => {
      const gift = new Gift(g).seed("grass", 2).done();
      if (g.selectedSeed === "grass") return gift;
      return {
        patch: { ...(gift?.patch ?? {}), selectedSeed: "grass" },
        note: gift?.note ?? "",
      };
    },
    measure: (g) => g.plots.filter((p) => p.crop && p.watered).length,
    doneText: "Tended! Herbs grow while you do other things.",
  },
  {
    id: "alchemy",
    kind: "action",
    title: "Alchemy",
    body:
      "Pills restore Qi, help breakthroughs and make good gifts. Brewing takes time and finishes even while you're away.",
    nav: { tab: "sect", sub: "alchemy" },
    targets: [
      {
        id: "job-focus-alchemy",
        hint: "Tap Focus and add the ingredients in the order shown: a win makes it 50% faster.",
      },
      { id: "brew-qiPill", hint: "Tap Brew on the Spirit Qi Pill." },
    ],
    explainIf: (g) => Boolean(jobAt(g, "alchemy")),
    grant: (g) => new Gift(g).herb("grass", 2).done(),
    measure: (g) => g.counters?.brewed ?? 0,
    // Done once the brew is focused, or already finished.
    isDone: (g, base) => Boolean(jobAt(g, "alchemy")?.focused) || (g.counters?.brewed ?? 0) > base,
    doneText: "Focused! Every timed job has a Focus button like this.",
  },
  {
    id: "forge",
    kind: "action",
    title: "Artifact Forge",
    body:
      "Forge weapons, armor and treasures from materials you gather or win in battle. Gear adds Power and Qi speed.",
    nav: { tab: "sect", sub: "forge" },
    targets: [
      { id: `forge-${TUTORIAL_RECIPE.id}`, hint: `Tap Forge Artifact on the ${TUTORIAL_RECIPE.name}.` },
    ],
    explainIf: (g) => Boolean(jobAt(g, "forge")),
    grant: (g) => {
      const gift = new Gift(g).stones(TUTORIAL_RECIPE.costStones);
      (Object.entries(TUTORIAL_RECIPE.materials) as [ResourceKey, number][]).forEach(([k, n]) =>
        gift.resource(k, n)
      );
      return gift.done();
    },
    measure: (g) => (g.counters?.forged ?? 0) + (jobAt(g, "forge") ? 1 : 0),
    doneText: "The forge is lit. We'll come back to equip it.",
  },
  {
    id: "companions",
    kind: "action",
    title: "Companions",
    body:
      "Travellers arrive at your gate as your sect grows. Recruit them to fight beside you, then talk and give gifts to grow your bond.",
    nav: (g) => ({
      tab: "companions",
      sub: tutorialCompanion(g)?.recruited ? "active" : "visitors",
    }),
    targets: [
      { id: `companion-talk-${TUTORIAL_COMPANION_ID}`, hint: "She joined! Tap Talk to chat with her." },
      {
        id: `companion-recruit-${TUTORIAL_COMPANION_ID}`,
        hint: "Tap the red quest button (twice) to recruit her.",
      },
      { id: `companion-open-${TUTORIAL_COMPANION_ID}`, hint: "Tap Profile & Gifts on Lin Yue's card." },
    ],
    explainIf: (g) => {
      const c = tutorialCompanion(g);
      return !c || Boolean(c.staysInDomain);
    },
    grant: (g) => {
      const c = tutorialCompanion(g);
      if (!c || c.recruited) return null;
      const steps = getCompanionRecruitSteps(c, g.realmStatus).slice(g.recruitProgress[c.id] ?? 0);
      const needStones = steps.reduce((a, s) => a + (s.reqStones ?? 0), 0);
      const needHerbs: Partial<Record<CropKey, number>> = {};
      steps.forEach((s) =>
        (Object.entries(s.reqHerbs ?? {}) as [CropKey, number][]).forEach(([k, n]) => {
          needHerbs[k] = (needHerbs[k] ?? 0) + n;
        })
      );
      const gift = new Gift(g).stones(needStones);
      (Object.entries(needHerbs) as [CropKey, number][]).forEach(([k, n]) => gift.herb(k, n));
      return gift.done();
    },
    // Opening a companion chat bumps their illustration rotation.
    measure: (g) => sum(g.companionArtRotation),
    doneText: "Chat any time: choices change her trust and affection.",
  },
  {
    id: "groves",
    kind: "action",
    title: "Monster Groves",
    body:
      "Hunt beasts for stones, materials and gear. Battles play out on their own; companions in your party fight with you.",
    nav: { tab: "expeditions", sub: "groves" },
    targets: [{ id: `grove-hunt-${TUTORIAL_GROVE_ID}`, hint: "Tap Hunt Secret Grove." }],
    explainIf: (g) => Boolean(g.activeCombat),
    measure: (g) => g.counters?.groves ?? 0,
    isDone: (g, base) => Boolean(g.activeCombat) || (g.counters?.groves ?? 0) > base,
    doneText: "The hunt is on! It keeps fighting while you look around.",
  },
  {
    id: "equip",
    kind: "action",
    title: "Equip your gear",
    body: "Gear only helps once it's equipped, on you or on a companion.",
    nav: { tab: "sect", sub: "forge" },
    targets: [
      { id: "gear-equip", hint: "Tap Equip on your new blade." },
      {
        id: "job-forge",
        hint: "Your blade is still on the anvil. Wait a moment, or tap Focus to speed it up.",
      },
    ],
    explainIf: (g) => {
      const worn = new Set<string>(Object.values(g.protagonistGear ?? {}).filter(Boolean) as string[]);
      Object.values(g.companionGear ?? {}).forEach((slots) =>
        Object.values(slots ?? {}).forEach((uid) => uid && worn.add(uid))
      );
      return !jobAt(g, "forge") && !g.inventoryGear.some((it) => !worn.has(it.uid));
    },
    measure: (g) => Object.values(g.protagonistGear ?? {}).filter(Boolean).length,
    doneText: "Equipped! Your Power went up.",
  },
  {
    id: "world",
    kind: "info",
    title: "World & Campaigns",
    body:
      "When you're stronger: travel the World to visit cities, merchants and new recipes, and use Campaigns to conquer the 10 outer realms with your party.",
    nav: { tab: "expeditions", sub: "raids" },
    targets: [{ id: "exp-tabs" }],
    buttonLabel: "Got it",
  },
  {
    id: "dao-path",
    kind: "info",
    title: "The Dao Path",
    body:
      "Your story lives here. Each chapter has a goal; reach it to unlock the next part and its rewards. Not sure what to do next? Look here.",
    nav: { tab: "cultivate", sub: "quests" },
    targets: [{ id: "story-panel" }],
    buttonLabel: "Got it",
  },
  {
    id: "finish",
    kind: "info",
    title: "You're ready!",
    body:
      "You've tried every main feature. Keep meditating, building, brewing and hunting: your sect grows even while you're away. Replay this tutorial any time from the Guide.",
    nav: { tab: "cultivate", sub: "abode" },
    buttonLabel: "Finish",
  },
];

/** True once the current action step's goal has been reached. */
export function isTutorialStepDone(step: TutorialStep, g: GameState, base: number): boolean {
  if (step.isDone) return step.isDone(g, base);
  if (step.measure) return step.measure(g) > base;
  return false;
}
