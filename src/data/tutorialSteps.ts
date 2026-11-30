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
  /** Shown on the scroll card when the ruins give up starter supplies. */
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
const TUTORIAL_RECIPE = FORGE_RECIPES[0];

/** Your Fate Sight: the memory of your first life, ten thousand years ago, speaking in your head. */
const FATE_SIGHT: TutorialSpeaker = {
  name: "Fate Sight",
  role: "Memory of your first life",
  portraitUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
};

/** Lin Yue: the first soul to climb to your ruined gate (story chapter 1). */
const MENTOR_LINYUE: TutorialSpeaker = {
  name: "Lin Yue",
  role: "Lotus healer · Lin Feng's sister",
  portraitUrl: "/src/assets/images/char_linyue_base_1794906396551.webp",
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
    return { patch: this.patch, note: `Old Cloudpeak's buried stores give up ${list}.` };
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
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.gate,
    visualKey: "status",
    storyQuote:
      "“Ten thousand years ago you founded this sect and read the Heavenly Script, the story Heaven writes for every era. You refused to play its villain, and it burned Cloudpeak for it. Now you wake again among these ruins… and the Script has cast you as the villain once more.”",
    body:
      "You are the Sovereign, reborn. The top bar shows your Realm, your Qi and your Spirit Stones. The main story waits on the story tile in your Abode, and the scroll button opens your Dao Journal. Cloudpeak keeps cultivating even while you are away.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [{ id: "status-bar" }],
    buttonLabel: "Begin Initiation",
  },
  {
    id: "meditate",
    kind: "action",
    chapterLabel: "Scroll II · Awakening the Dantian",
    title: "Draw Heaven & Earth Qi",
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.cave,
    visualKey: "meditate",
    storyQuote:
      "“This body is mortal and weak, but your hands still remember the old breathing. Gather the mist's Qi, and let it go the moment the meridian turns gold.”",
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
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.cave,
    visualKey: "idle_qi",
    storyQuote:
      "“The great vein beneath Cloudpeak survived the fire. It still remembers its master; it will feed you day and night, even while you sleep.”",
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
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.arena,
    visualKey: "breakthrough",
    storyQuote:
      "“Every breakthrough is a page Heaven did not write for you. Expect its Corrections: thunder, heart demons, 'accidents'. Raise your ward when the lightning falls.”",
    body:
      "Breakthroughs raise your Realm and Power and unlock new systems. Withstand the tribulation to boost your odds; from Foundation on, a Heart Demon tests you first.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [
      {
        id: "breakthrough",
        hint: "Tap Attempt Breakthrough, then Begin Breakthrough.",
      },
    ],
    explainIf: (g) => g.realmIndex > 0 || g.realmIndex >= REALMS.length - 1,
    grant: (g) => {
      const max = (REALMS[g.realmIndex] ?? REALMS[0]).maxQi;
      if (g.qi >= max) return null;
      return {
        patch: { qi: max },
        note: "The old vein beneath Cloudpeak surges, remembering its master, until your dantian brims.",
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
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.pavilion,
    visualKey: "skills",
    storyQuote:
      "“Insight is what remains when Qi becomes understanding. Inscribe it into the Dao Tree: every branch is a choice the Script cannot take back from you.”",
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
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.panorama,
    visualKey: "build",
    storyQuote:
      "“A sect is more than one cave. Your first life began with herb terraces below the waterfall; begin there again. Halls keep building while you are away.”",
    body:
      "Sect halls grant passive bonuses and unlock new arts. Construction runs on real time and completes even while offline.",
    nav: { tab: "sect", sub: "city" },
    targets: [
      { id: `upgrade-${TUTORIAL_BUILDING_ID}`, hint: "Tap Restore to raise the terrace." },
      { id: `building-tab-${TUTORIAL_BUILDING_ID}-upgrades`, hint: "Open the Upgrades tab." },
      { id: `sect-row-${TUTORIAL_BUILDING_ID}`, hint: "Tap the Garden to enter." },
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
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.garden,
    visualKey: "garden",
    storyQuote:
      "“Seeds go into warm loam, and a tended plot grows faster. Somewhere under this black earth are the roots of the herbs your first disciples planted. A few of them are still alive.”",
    body:
      "Plant seeds to grow herbs for pills and breakthroughs. Tending speeds growth and raises yield; gold plots are ready to harvest.",
    nav: { tab: "sect", sub: "farm" },
    targets: [
      { id: "garden-tend", hint: "Tap Tend, then tend the plots that need you." },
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
    doneText: "Morning dew settles over the beds; they will bloom soon.",
  },
  {
    id: "alchemy",
    kind: "action",
    chapterLabel: "Scroll VIII · Bronze Cauldron",
    title: "Refine Elixirs & Focus Fire",
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.alchemy,
    visualKey: "alchemy",
    storyQuote:
      "“The old cauldron is cracked, not dead. Watch the flame and keep your hand steady; a careful fire halves the brewing time. You taught that to a hundred disciples once. Teach it to yourself.”",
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
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.arena,
    visualKey: "forge",
    storyQuote:
      "“The forge-hall's anvil still rings if you strike it. Your first life carried a sword the Heavens feared. Start smaller. Ore, wood and beast cores become steel.”",
    body:
      "Use ores, wood, and beast cores to forge weapons, armour, and relics. Equipped gear permanently boosts Power and Qi flow.",
    nav: { tab: "sect", sub: "forge" },
    targets: [
      { id: `forge-${TUTORIAL_RECIPE.id}`, hint: `Tap Forge on ${TUTORIAL_RECIPE.name}.` },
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
    doneText: "Sparks fly from the anvil; we will claim the blade shortly.",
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
      "*Torches below the steps; a girl with a medicine basket and frightened eyes.* “Please… they say the ruins are haunted, but my brother is worse. I'm Lin Yue. I can set bones, brew fever tea, anything. Just don't send me back.”",
    body:
      "Your Fate Sight shows her thread: black and very short, over a red one tied to her brother Lin Feng, a Son of Destiny. More visitors arrive as the main story brings them in. Recruit them, then talk every day: each has her own story, choices she remembers, gifts she loves, and secrets that unlock as trust grows. Once someone has joined, name a Hall Master in a hall’s Upgrades tab: halls rise faster under a companion’s eye.",
    // Visitors are greeted at the Grand Gate; once she has joined, her card is in Companions.
    nav: (g) => (tutorialCompanion(g)?.recruited ? { tab: "companions", sub: "active" } : { tab: "sect", sub: "gate" }),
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
    doneText: "Lin Yue smiles beneath the lantern light; your words shape her trust.",
  },
  {
    id: "groves",
    kind: "action",
    chapterLabel: "Scroll XI · The Hunting Grounds",
    title: "Blood-Test Your Blade",
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.frontier,
    visualKey: "groves",
    storyQuote:
      "“Beasts have nested in the bamboo below the ridge since Cloudpeak fell. Hunt them, take what they hoard, and learn what your blade is worth.”",
    body:
      "World › Hunt holds fourteen hunting grounds. Pick a creature and the hunt runs in your activity slot (instead of gathering), even while you're away: it trains Blade Arts, Flying Sword or Spellcraft, eats your cooked food when you're hurt, and drops materials for gear. Start with the first creature of the Bamboo Hollows.",
    nav: { tab: "expeditions", sub: "groves" },
    targets: [
      { id: "hunt-start", hint: "Tap Hunt to begin." },
      { id: "hunt-first", hint: "Tap the first creature." },
    ],
    explainIf: (g) => g.activeTask?.kind === "hunt",
    measure: (g) => g.martial?.totals?.kills ?? 0,
    isDone: (g, base) => g.activeTask?.kind === "hunt" || (g.martial?.totals?.kills ?? 0) > base,
    doneText: "The hunt is on. It runs by itself, even while you're away.",
  },
  {
    id: "equip",
    kind: "action",
    chapterLabel: "Scroll XII · Drawing Cold Steel",
    title: "Equip Your Forged Gear",
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.arena,
    visualKey: "equip",
    storyQuote:
      "“Steel in a chest protects no one. Bind it to you, and to the ones who fight beside you.”",
    body:
      "Forged weapons, armour, and relics grant their Power and Qi bonuses only once equipped. Your equipment lives in Character › Hero, everything you own in the Bag.",
    nav: { tab: "character", sub: "hero" },
    targets: [
      { id: "gear-equip", hint: "Tap Equip on your newly forged blade." },
      { id: "gear-slot", hint: "Tap the empty Weapon slot below your portrait." },
      {
        id: "jobstrip-forge",
        hint: "Still cooling on the anvil; wait a moment and the blade will appear in your Bag.",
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
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.frontier,
    visualKey: "world",
    storyQuote:
      "“Ten realms lie beyond these peaks, and the Script has written a part for each of their rulers: a bride for some fated hero, a throne for him to take, a crown for him to win. Ally with them, subdue them, or plunder them. Then travel to their courts.”",
    body:
      "The World tab holds the map with its cities and merchants, Campaigns against the 10 Outer Realms, the Hunt, and Expeditions into secret realms. Once a realm is yours, travel there and open Her Court to hold court, judge petitions, swear a pact, and one day wed its ruler.",
    nav: { tab: "expeditions", sub: "raids" },
    targets: [{ id: "exp-tabs" }],
    buttonLabel: "Continue",
  },
  {
    id: "dao-path",
    kind: "info",
    chapterLabel: "Scroll XIV · Chronicle of Fate",
    title: "Follow the Dao Path",
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.pavilion,
    visualKey: "dao_path",
    storyQuote:
      "“The Script has its chapters; so will your defiance. Read each one as it unfolds, and every thread you cut will be written down.”",
    body:
      "The Main Story waits on this tile in your Abode: twelve chapters against the Sons of Destiny. Meet a scene’s objective and the tile glows; tap it to read on and choose your stance. Every scene you live gathers in the Chronicle, and the Dao Journal (scroll button, top bar) keeps the daily Mandates; the Bestiary and Lore are kept in the Archive Pavilion in your Sect.",
    nav: { tab: "cultivate", sub: "abode" },
    targets: [{ id: "story-tile" }],
    buttonLabel: "Continue",
  },
  {
    id: "life-skills",
    kind: "action",
    chapterLabel: "Scroll XV · The Hundred Arts",
    title: "Learn the Life Skills",
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.panorama,
    visualKey: "life",
    storyQuote:
      "“In your first life you never needed to swing a pick. This life starts from nothing: learn every art, and each will feed your cultivation.”",
    body:
      "You have 17 skills that level to 99: four combat arts, Meditation, Tempering and Rites, six gathering skills and four crafts. Each is worked at its own place: gathering here at the Spirit Vein, the crafts in their halls. Character › Life keeps their records and what each level opens. Start one gathering action; it keeps working while you're away.",
    nav: { tab: "sect", sub: "gather:mining" },
    targets: [{ id: "life-start-mine_copper", hint: "Tap Start on Spirit Copper Seam." }],
    // Only gathering counts (a hunt left running from the last scroll shares the same slot).
    explainIf: (g) => g.activeTask?.kind === "gather",
    isDone: (g) => g.activeTask?.kind === "gather",
    doneText: "The pick rings on spirit copper. Gathering continues even while you sleep. One idle art runs at a time: starting another (a hunt, a craft) takes its place.",
  },
  {
    id: "seclusion",
    kind: "info",
    chapterLabel: "Scroll XVI · The Closed Door",
    title: "Layers, Spots & Seclusion",
    speaker: FATE_SIGHT,
    sceneUrl: SCENES.cave,
    visualKey: "idle_qi",
    storyQuote:
      "“Seal the cave door and let a night pass like a single breath. Only guard against your Qi turning on you.”",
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
    speaker: MENTOR_LINYUE,
    sceneUrl: SCENES.gate,
    visualKey: "finish",
    storyQuote:
      "*Lin Yue sets a cup of tea by your hand.* “The lanterns are lit on the gate again. People will come now: some to serve you, some to love you, some to kill you.” *A small smile.* “Walk whichever path you like. I'll stay.”",
    body:
      "You know the essentials. Remember to name Hall Masters: halls rise faster under a companion’s eye. From here the story trickles in: new visitors, daily conversations, court whispers, letters, invitations and the main story. Immortal, Heavenly Demon or Fated Villain: the Script reacts to your path. Replay this initiation any time from the menu (top right).",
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
