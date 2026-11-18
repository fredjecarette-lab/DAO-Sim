// Interactive story-themed onboarding tutorial: one entry per chapter, in order.
//
// Each step combines:
//   speaker  – in-world sect mentor / companion speaking to the player
//   sceneUrl – illustrated Xianxia backdrop shown in the scroll banner
//   visualKey – compact vector diagram illustrating the core mechanic
//   storyQuote – short atmospheric line immersing the player in Cloudpeak Sect
//   body     – concise, clear explanation of how the mechanic works
//   nav      – opens the right tab / sub-screen when the step starts
//   targets  – data-tutorial ids to spotlight, in priority order

import type { CropKey, GameState, JumpTarget, ResourceKey } from "../types/game";
import { CROPS, REALMS } from "./gameData";
import { getBuildingUpgradeCost } from "./sectBuildings";
import { FORGE_RECIPES, RESOURCES } from "./craftingData";
import { getCompanionRecruitSteps } from "./companionsRoster";

export type TutorialVisualKey =
  | "status"
  | "meditate"
  | "idle_qi"
  | "breakthrough"
  | "skills"
  | "build"
  | "garden"
  | "alchemy"
  | "forge"
  | "companions"
  | "groves"
  | "equip"
  | "world"
  | "dao_path"
  | "life"
  | "finish";

export interface TutorialSpeaker {
  name: string;
  role: string;
  portraitUrl: string;
}

export interface TutorialTarget {
  /** Matches a data-tutorial="…" attribute in the UI. */
  id: string;
  /** What to tap right now (shown on the action seal). */
  hint?: string;
}

export interface TutorialGrant {
  patch: Partial<GameState>;
  /** Shown on the scroll card when the sect elders gift starter supplies. */
  note: string;
}

export interface TutorialStep {
  id: string;
  chapterLabel: string;
  title: string;
  speaker: TutorialSpeaker;
  sceneUrl: string;
  visualKey: TutorialVisualKey;
  storyQuote: string;
  body: string;
  /** "info": advance with a button. "action": advance when the player did it. */
  kind: "info" | "action";
  nav?: { tab: JumpTarget; sub?: string } | ((g: GameState) => { tab: JumpTarget; sub?: string });
  targets?: TutorialTarget[];
  grant?: (g: GameState) => TutorialGrant | null;
  measure?: (g: GameState) => number;
  isDone?: (g: GameState, base: number) => boolean;
  explainIf?: (g: GameState) => boolean;
  /** Short line shown after the action is done. */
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

const MENTOR_SHENLIAN: TutorialSpeaker = {
  name: "Elder Shen Lian",
  role: "Starfall Alchemist Elder",
  portraitUrl: "/src/assets/images/char_shenlian_base_1794906494588.webp",
};

const MENTOR_QINGCHENG: TutorialSpeaker = {
  name: "Elder Gu Qingcheng",
  role: "Phoenix Pavilion Matriarch",
  portraitUrl: "/src/assets/images/char_qingcheng_base_1794906496558.webp",
};

const MENTOR_YANMING: TutorialSpeaker = {
  name: "Master Yan Ming",
  role: "Grandmaster Forge Smith",
  portraitUrl: "/src/assets/images/char_yanming_forge_1794843250025.webp",
};

const MENTOR_LINYUE: TutorialSpeaker = {
  name: "Lin Yue",
  role: "Lotus Gate Visitor",
  portraitUrl: "/src/assets/images/char_linyue_base_1794906396551.webp",
};

const MENTOR_RUOXI: TutorialSpeaker = {
  name: "Bai Ruoxi",
  role: "Frostveil Vanguard",
  portraitUrl: "/src/assets/images/char_ruoxi_base_1794906494014.webp",
};

const SCENES = {
  gate: "/src/assets/images/sect_village_vista_1794841687084.webp",
  cave: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
  garden: "/src/assets/images/spirit_herb_garden_1794843101433.webp",
  alchemy: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
  arena: "/src/assets/images/sect_arena_hall_1794843100248.webp",
  pavilion: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
  frontier: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
  panorama: "/src/assets/images/sect_map_panorama_1794845936313.webp",
} as const;

// --- small helpers ----------------------------------------------------------

/** Collects "top up to at least N" gifts into one patch + one atmospheric sentence. */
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
    return { patch: this.patch, note: `The Cloudpeak elders gift you ${list}.` };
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
    chapterLabel: "Scroll I · Cloudpeak Gate",
    title: "Return to Cloudpeak Ridge",
    speaker: MENTOR_SHENLIAN,
    sceneUrl: SCENES.gate,
    visualKey: "status",
    storyQuote:
      "\"The mountain mist parts for its rightful heir. Take heart—our spirit veins still pulse beneath these ancient eaves.\"",
    body:
      "The top bar shows your Realm, your Qi bar and your Spirit Stones. The scroll button opens your Dao Journal, and your sect keeps cultivating even while you are away.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [{ id: "status-bar" }],
    buttonLabel: "Begin Initiation",
  },
  {
    id: "meditate",
    kind: "action",
    chapterLabel: "Scroll II · Awakening the Dantian",
    title: "Draw Heaven & Earth Qi",
    speaker: MENTOR_SHENLIAN,
    sceneUrl: SCENES.cave,
    visualKey: "meditate",
    storyQuote:
      "\"Steady your breath inside the meditation cave. Gather ambient Qi, then release your palm right as the meridian turns gold.\"",
    body:
      "Meditating grants an immediate surge of Qi. Timing your release inside the golden zone yields bonus essence.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [
      {
        id: "meditate",
        hint: "Tap Meditate, hold to gather breath, and release in the gold zone.",
      },
    ],
    measure: (g) => g.counters?.meditates ?? 0,
    doneText: "Pure Qi flows cleanly through your meridians.",
  },
  {
    id: "idle-qi",
    kind: "info",
    chapterLabel: "Scroll III · Endless Spirit Vein",
    title: "The Vein Flows Unceasingly",
    speaker: MENTOR_SHENLIAN,
    sceneUrl: SCENES.cave,
    visualKey: "idle_qi",
    storyQuote:
      "\"Even when you step away from the peak, Cloudpeak's veins never sleep—they pour essence into your dantian day and night.\"",
    body:
      "Every realm has 9 layers. Qi flows in every second, even offline, and each full layer stamps the next one by itself. Fill Layer 9 (the peak) and you are ready to shatter your bottleneck.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [{ id: "idle-qi" }],
    buttonLabel: "Understood",
  },
  {
    id: "breakthrough",
    kind: "action",
    chapterLabel: "Scroll IV · Tribulation Sky",
    title: "Shatter the Mortal Shackle",
    speaker: MENTOR_SHENLIAN,
    sceneUrl: SCENES.arena,
    visualKey: "breakthrough",
    storyQuote:
      "\"Heaven tests every rising sovereign with thunder. Raise your jade ward when lightning falls, and step into a higher realm!\"",
    body:
      "Breakthroughs raise your Realm and Power and unlock new systems. Withstand the tribulation to boost your odds; from Foundation on, a Heart Demon tests you first.",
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
        note: "Elder Shen Lian channels pure spirit Qi until your dantian brims.",
      };
    },
    measure: (g) => g.realmIndex * 1e13 + (g.injuryUntil ?? 0),
    doneText: "You weathered the heavens' test and felt a realm's weight.",
  },
  {
    id: "skills",
    kind: "action",
    chapterLabel: "Scroll V · Starlight Dao Manual",
    title: "Awaken a Dao Constellation",
    speaker: MENTOR_QINGCHENG,
    sceneUrl: SCENES.pavilion,
    visualKey: "skills",
    storyQuote:
      "\"Raw Qi fades without scripture to shape it. Inscribe your breakthrough insight upon our Starlight Manual, Sovereign.\"",
    body:
      "Layers 3, 6 and 9 and every breakthrough award Dao Insight. Spend it on permanent passives in five branches; deeper ranks cost more and open at higher realms.",
    nav: { tab: "character", sub: "skills" },
    targets: [
      { id: "skill-learn", hint: "Tap Learn to inscribe this constellation." },
      { id: "skill-node-available", hint: "Tap Learn on the glowing node." },
      { id: "skill-tree", hint: "Pick a branch, then tap Learn on a glowing node." },
    ],
    grant: (g) => new Gift(g).insight(1).done(),
    measure: (g) => sum(g.skills),
    doneText: "That scripture is etched permanently into your Dao soul.",
  },
  {
    id: "build",
    kind: "action",
    chapterLabel: "Scroll VI · Restoring the Mountain",
    title: "Rebuild the Spirit Garden",
    speaker: MENTOR_QINGCHENG,
    sceneUrl: SCENES.panorama,
    visualKey: "build",
    storyQuote:
      "\"A single cave cannot nourish a dynasty. Let us first restore the terraced herb beds below the waterfall.\"",
    body:
      "Sect halls grant passive bonuses and unlock new arts. Construction runs on real time and completes even while offline.",
    nav: { tab: "sect", sub: "city" },
    targets: [
      { id: `upgrade-${TUTORIAL_BUILDING_ID}`, hint: "Tap Construct to raise the terrace." },
      { id: `building-tab-${TUTORIAL_BUILDING_ID}-upgrades`, hint: "Open the Upgrades tab." },
      { id: `sect-row-${TUTORIAL_BUILDING_ID}`, hint: "Tap Spirit Garden to enter." },
    ],
    explainIf: (g) =>
      (g.buildings[TUTORIAL_BUILDING_ID] ?? 0) >= 1 || Boolean(jobAt(g, "build")),
    grant: (g) =>
      new Gift(g)
        .stones(getBuildingUpgradeCost(TUTORIAL_BUILDING_ID, g.buildings[TUTORIAL_BUILDING_ID] ?? 0).stones ?? 0)
        .done(),
    measure: (g) => sum(g.buildings) + (jobAt(g, "build") ? 1 : 0),
    doneText: "Artisans have laid the foundation stones.",
  },
  {
    id: "garden",
    kind: "action",
    chapterLabel: "Scroll VII · Dew & Spirit Flora",
    title: "Sow & Tend Spirit Grass",
    speaker: MENTOR_SHENLIAN,
    sceneUrl: SCENES.garden,
    visualKey: "garden",
    storyQuote:
      "\"Every immortal elixir begins as a humble sprout. Press seeds into warm loam and draw mountain dew across the beds.\"",
    body:
      "Plant seeds to grow herbs for pills and breakthroughs. Tending speeds growth and raises yield; gold plots are ready to harvest.",
    nav: { tab: "sect", sub: "farm" },
    targets: [
      { id: "garden-tend", hint: "Tap Tend Garden, then tap plots needing dew." },
      { id: "garden-plot-empty", hint: "Tap an empty soil plot to sow Spirit Grass." },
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
    doneText: "Morning dew settles over the beds—they will bloom soon.",
  },
  {
    id: "alchemy",
    kind: "action",
    chapterLabel: "Scroll VIII · Bronze Cauldron",
    title: "Refine Elixirs & Focus Fire",
    speaker: MENTOR_SHENLIAN,
    sceneUrl: SCENES.alchemy,
    visualKey: "alchemy",
    storyQuote:
      "\"Come to the bronze cauldron. Drop the herbs in strict harmony—a true alchemist cuts the brew time in half.\"",
    body:
      "Pills heal you in battle, fuel breakthroughs, and win allies' hearts. Timed jobs run offline, or you can play Focus to speed them up by 50%.",
    nav: { tab: "sect", sub: "alchemy" },
    targets: [
      {
        id: "job-focus-alchemy",
        hint: "Tap Focus and add ingredients in order for a 50% speed boost.",
      },
      { id: "brew-qiPill", hint: "Tap Brew on Spirit Qi Pill." },
    ],
    explainIf: (g) => Boolean(jobAt(g, "alchemy")),
    grant: (g) => new Gift(g).herb("grass", 2).done(),
    measure: (g) => g.counters?.brewed ?? 0,
    isDone: (g, base) => Boolean(jobAt(g, "alchemy")?.focused) || (g.counters?.brewed ?? 0) > base,
    doneText: "Steady flame! Every workshop has a Focus ritual like this.",
  },
  {
    id: "forge",
    kind: "action",
    chapterLabel: "Scroll IX · Celestial Anvil",
    title: "Temper Your First Spirit Blade",
    speaker: MENTOR_YANMING,
    sceneUrl: SCENES.arena,
    visualKey: "forge",
    storyQuote:
      "\"A cultivator without steel walks bare-handed into ambush! Toss spirit iron into the kiln—let us ring the anvil.\"",
    body:
      "Use ores, wood, and beast cores to forge weapons, armor, and relics. Equipped gear permanently boosts Power and Qi flow.",
    nav: { tab: "sect", sub: "forge" },
    targets: [
      { id: `forge-${TUTORIAL_RECIPE.id}`, hint: `Tap Forge Artifact on ${TUTORIAL_RECIPE.name}.` },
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
    doneText: "Sparks fly from the anvil—we will claim the blade shortly.",
  },
  {
    id: "companions",
    kind: "action",
    chapterLabel: "Scroll X · Fated Encounters",
    title: "Welcome Guests at the Gate",
    speaker: MENTOR_LINYUE,
    sceneUrl: SCENES.pavilion,
    visualKey: "companions",
    storyQuote:
      "\"Senior! I heard Cloudpeak's lantern was relit and hurried up the stone steps. Might I walk this cultivation path beside you?\"",
    body:
      "Talented maidens and sworn brothers arrive at your Mountain Gate as your renown spreads. Recruit them, converse, and gift elixirs to deepen bonds.",
    nav: (g) => ({
      tab: "companions",
      sub: tutorialCompanion(g)?.recruited ? "active" : "visitors",
    }),
    targets: [
      { id: `companion-talk-${TUTORIAL_COMPANION_ID}`, hint: "She joined! Tap Talk to speak with Lin Yue." },
      {
        id: `companion-recruit-${TUTORIAL_COMPANION_ID}`,
        hint: "Tap the red quest button (twice) to welcome her into the sect.",
      },
      { id: `companion-open-${TUTORIAL_COMPANION_ID}`, hint: "Tap Profile on Lin Yue's card." },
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
    measure: (g) => sum(g.companionArtRotation),
    doneText: "Lin Yue smiles beneath the lantern light—your words shape her trust.",
  },
  {
    id: "groves",
    kind: "action",
    chapterLabel: "Scroll XI · Secret Beast Groves",
    title: "Blood-Test Your Blade",
    speaker: MENTOR_RUOXI,
    sceneUrl: SCENES.frontier,
    visualKey: "groves",
    storyQuote:
      "\"Mist beasts prowl the outer valleys hoarding spirit ores. Let your squad duel while you command—or take up the sword yourself.\"",
    body:
      "Hunt Secret Groves to farm Spirit Stones, monster cores, and rare gear. Battles continue automatically even as you browse other halls.",
    nav: { tab: "expeditions", sub: "groves" },
    targets: [{ id: `grove-hunt-${TUTORIAL_GROVE_ID}`, hint: "Tap Hunt Secret Grove." }],
    explainIf: (g) => Boolean(g.activeCombat),
    measure: (g) => g.counters?.groves ?? 0,
    isDone: (g, base) => Boolean(g.activeCombat) || (g.counters?.groves ?? 0) > base,
    doneText: "Steel meets claw—your squad fights on in the mist.",
  },
  {
    id: "equip",
    kind: "action",
    chapterLabel: "Scroll XII · Drawing Cold Steel",
    title: "Equip Your Forged Gear",
    speaker: MENTOR_YANMING,
    sceneUrl: SCENES.arena,
    visualKey: "equip",
    storyQuote:
      "\"A blade left cooling in the vault saves no one. Bind it to your waist and feel your martial aura surge!\"",
    body:
      "Forged weapons, armor, and relics grant their Power and Qi bonuses only once equipped. Your equipment lives in Character › Hero, everything you own in the Bag.",
    nav: { tab: "character", sub: "hero" },
    targets: [
      { id: "gear-equip", hint: "Tap Equip on your newly forged blade." },
      { id: "gear-slot", hint: "Tap the empty Weapon slot beside your portrait." },
      {
        id: "jobstrip-forge",
        hint: "Still cooling on the anvil—wait a moment and the blade will appear in your Bag.",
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
    doneText: "Equipped! Your aura sharpens visibly.",
  },
  {
    id: "world",
    kind: "info",
    chapterLabel: "Scroll XIII · Nine Provinces",
    title: "Cities, Realms & Sovereignty",
    speaker: MENTOR_QINGCHENG,
    sceneUrl: SCENES.frontier,
    visualKey: "world",
    storyQuote:
      "\"Beyond these peaks lie nine bustling cities and ten rival realms. Trade rare blueprints, or conquer their thrones under your banner.\"",
    body:
      "The World tab holds the map of cities and merchants, Campaigns to ally, dominate or plunder the 10 Outer Realms, the Secret Groves and Training.",
    nav: { tab: "expeditions", sub: "raids" },
    targets: [{ id: "exp-tabs" }],
    buttonLabel: "Continue",
  },
  {
    id: "dao-path",
    kind: "info",
    chapterLabel: "Scroll XIV · Chronicle of Fate",
    title: "Follow the Dao Path",
    speaker: MENTOR_QINGCHENG,
    sceneUrl: SCENES.pavilion,
    visualKey: "dao_path",
    storyQuote:
      "\"Whenever the mountain mist leaves you unsure where to tread next, unroll the Dao Path—destiny marks every milestone there.\"",
    body:
      "Your Main Story lives in the Dao Journal (the scroll button in the top bar), with daily Mandates, the Bestiary and Lore. Reach each objective to unlock the next twist and claim rewards.",
    nav: { tab: "journal", sub: "path" },
    targets: [{ id: "story-panel" }],
    buttonLabel: "Continue",
  },
  {
    id: "life-skills",
    kind: "action",
    chapterLabel: "Scroll XV · The Hundred Arts",
    title: "Learn the Life Skills",
    speaker: MENTOR_YANMING,
    sceneUrl: SCENES.panorama,
    visualKey: "life",
    storyQuote:
      "\"A sovereign who cannot swing a pick, cast a line or tend a fire depends on others for everything. Learn the hundred arts—each one feeds your cultivation.\"",
    body:
      "Character › Life holds 12 skills that level to 99: Meditation, Tempering and Rites, five gathering skills and four crafts. Start one gathering action—it keeps working while you're away.",
    nav: { tab: "character", sub: "life" },
    targets: [
      { id: "life-start-mine_copper", hint: "Tap Start on Spirit Copper Seam." },
      { id: "life-card-mining", hint: "Tap the Mining card." },
    ],
    explainIf: (g) => Boolean(g.activeTask),
    isDone: (g) => Boolean(g.activeTask),
    doneText: "The pick rings on spirit copper. Gathering continues even while you sleep.",
  },
  {
    id: "seclusion",
    kind: "info",
    chapterLabel: "Scroll XVI · The Closed Door",
    title: "Layers, Spots & Seclusion",
    speaker: MENTOR_SHENLIAN,
    sceneUrl: SCENES.cave,
    visualKey: "idle_qi",
    storyQuote:
      "\"A true cultivator seals the cave door and lets a night pass like a breath. Only guard against your Qi turning on you.\"",
    body:
      "Pick a denser meditation spot, Breathe for bonus Qi, or absorb Spirit Stones. From Qi Condensation, Seclusion (1–8 hours) multiplies your Qi: perfect overnight. Path shows your roots and next goals; Meridians opens acupoints.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [{ id: "cultivate-more" }, { id: "idle-qi" }],
    buttonLabel: "Understood",
  },
  {
    id: "finish",
    kind: "info",
    chapterLabel: "Scroll XVII · Seal of Cloudpeak",
    title: "Your Legend Begins",
    speaker: MENTOR_SHENLIAN,
    sceneUrl: SCENES.gate,
    visualKey: "finish",
    storyQuote:
      "\"The cauldron burns, the garden blooms, and your banner flies once more over Cloudpeak. Walk the Immortal or Heavenly Demon path—as Sovereign.\"",
    body:
      "You have mastered the essentials of cultivation, sect craft, bonds, and battle. You can replay this initiation any time from the menu (top right).",
    nav: { tab: "cultivate", sub: "abode" },
    buttonLabel: "Complete Initiation",
  },
];

/** True once the current action step's goal has been reached. */
export function isTutorialStepDone(step: TutorialStep, g: GameState, base: number): boolean {
  if (step.isDone) return step.isDone(g, base);
  if (step.measure) return step.measure(g) > base;
  return false;
}
