// =============================================================================
// Story-led unlocks (Dec 2026, owner: "introducing all elements based on story and making you do them as well").
//
// In a game begun after the restructure (GameState.storyLed), tabs, halls and places open as the main story reaches
// them: a scene's `opens` lists what it brings, and it opens as that scene begins, so the scene can send you there
// with a do-it task (objective "did", a StoryDeed below). Older saves keep everything open.
// =============================================================================

import type { GameState, JumpTarget, MainStoryBeatDef, TabId } from "../types/game";
import { MAIN_STORY_CHAPTERS } from "../data/mainStory";

export type StoryFeature =
  | "path"
  | "meridians"
  | "dao"
  | "sect"
  | "garden"
  | "companions"
  | "walk"
  | "forge"
  | "training"
  | "hunt"
  | "gather"
  | "campaigns"
  | "alchemy"
  | "kitchen"
  | "travel"
  | "throne"
  | "talisman"
  | "gatherings"
  | "pulse"
  | "shadow"
  | "archive"
  | "refine"
  | "realms"
  | "samsara";

/** What each feature is called when it opens, the seal on its card, and where it is. */
export const FEATURE_INFO: Record<StoryFeature, { label: string; glyph: string; tab: JumpTarget; sub: string }> = {
  path: { label: "Your Path", glyph: "根", tab: "cultivate", sub: "path" },
  meridians: { label: "Meridians", glyph: "脈", tab: "cultivate", sub: "meridians" },
  dao: { label: "Dao Tree", glyph: "道", tab: "character", sub: "skills" },
  sect: { label: "The Sect", glyph: "宗", tab: "sect", sub: "city" },
  garden: { label: "Herb Terrace", glyph: "草", tab: "sect", sub: "farm" },
  companions: { label: "Companions", glyph: "友", tab: "companions", sub: "roster" },
  walk: { label: "Spirit Walk", glyph: "行", tab: "cultivate", sub: "walk" },
  forge: { label: "Forge & Gear", glyph: "鍛", tab: "sect", sub: "forge" },
  training: { label: "Training Grounds", glyph: "武", tab: "sect", sub: "training" },
  hunt: { label: "Hunt", glyph: "獵", tab: "expeditions", sub: "groves" },
  gather: { label: "Spirit Vein", glyph: "礦", tab: "sect", sub: "gather" },
  campaigns: { label: "Realms", glyph: "征", tab: "sovereigns", sub: "" },
  alchemy: { label: "Alchemy Hall", glyph: "丹", tab: "sect", sub: "alchemy" },
  kitchen: { label: "Kitchen", glyph: "膳", tab: "sect", sub: "kitchen" },
  travel: { label: "World Map", glyph: "圖", tab: "expeditions", sub: "world" },
  throne: { label: "Throne Hall", glyph: "王", tab: "sect", sub: "throne" },
  talisman: { label: "Talismans", glyph: "符", tab: "sect", sub: "scrolls" },
  gatherings: { label: "Gatherings", glyph: "宴", tab: "companions", sub: "pavilion" },
  pulse: { label: "Living Pulse", glyph: "脈", tab: "companions", sub: "pulse" },
  shadow: { label: "Shadow Hall", glyph: "影", tab: "sect", sub: "shadow" },
  archive: { label: "Archive & Arts", glyph: "經", tab: "sect", sub: "library" },
  refine: { label: "Refinery", glyph: "煉", tab: "sect", sub: "forge:refine" },
  realms: { label: "Secret Realms", glyph: "秘", tab: "expeditions", sub: "training" },
  samsara: { label: "Samsara Wheel", glyph: "輪", tab: "journal", sub: "samsara" },
};

/** Where each scene sits in the whole tale (chapter, scene) and the scene that opens each feature. */
const ORDER: { ch: number; bi: number; beat: MainStoryBeatDef }[] = MAIN_STORY_CHAPTERS.flatMap((c, ch) =>
  c.beats.map((beat, bi) => ({ ch, bi, beat }))
);
const OPENED_AT = new Map<StoryFeature, number>();
ORDER.forEach((o, i) => o.beat.opens?.forEach((f) => (OPENED_AT.has(f) ? null : OPENED_AT.set(f, i))));

/** The scene you stand at, as a place in the whole tale (past the end when the tale is done). */
export function storyPosition(state: Pick<GameState, "storyChapterIndex" | "storyBeatIndex">): number {
  if (state.storyChapterIndex >= MAIN_STORY_CHAPTERS.length) return ORDER.length;
  const at = ORDER.findIndex((o) => o.ch === state.storyChapterIndex && o.bi === state.storyBeatIndex);
  return at < 0 ? ORDER.length : at;
}

type StoryPlace = Pick<GameState, "storyLed" | "storyChapterIndex" | "storyBeatIndex" | "storyKept"> & { buildings?: GameState["buildings"] };

/**
 * What a hall's own level opens, wherever the tale stands: a hall that lists a power as earned has it. The Forge at
 * Lv.3 earns the Refinery's first art (game/refinery.ts REFINE_TUNING.passAt), so the Refine tab is there from then on;
 * a save of Dec 2026 stood at Forge Lv.6 with "Refinery: pass on temper" earned and no Refine tab, a chapter early.
 * The tale's scene still comes in its turn (its task is met at once if a piece is already tempered).
 */
export const HALL_OPENS: Partial<Record<StoryFeature, { hall: string; level: number }>> = {
  refine: { hall: "artifact_forge", level: 3 },
};
export function hallEarned(state: Pick<StoryPlace, "buildings">, f: StoryFeature): boolean {
  const by = HALL_OPENS[f];
  return Boolean(by) && (state.buildings?.[by!.hall] ?? 0) >= by!.level;
}

/** Is this part of the game open? Always, in a save from before the story-led tale. */
export function featureOpen(state: StoryPlace, f: StoryFeature): boolean {
  if (!state.storyLed) return true;
  if (hallEarned(state, f)) return true;
  const at = OPENED_AT.get(f);
  return at === undefined || at <= storyPosition(state) || (state.storyKept?.includes(f) ?? false);
}

/** The scene that brings a feature (for "opens with the tale" hints). */
export function featureScene(f: StoryFeature): MainStoryBeatDef | undefined {
  const at = OPENED_AT.get(f);
  return at === undefined ? undefined : ORDER[at].beat;
}

/** Bottom tabs: which feature opens each (any of them). The Cultivate tab is always there. */
const TAB_FEATURES: Partial<Record<TabId, StoryFeature[]>> = {
  sect: ["sect", "garden"],
  expeditions: ["hunt", "campaigns", "travel"],
  sovereigns: ["campaigns"],
  companions: ["companions"],
  character: ["dao", "forge"],
};
export function tabOpen(state: StoryPlace, tab: TabId): boolean {
  const fs = TAB_FEATURES[tab];
  return !fs || fs.some((f) => featureOpen(state, f));
}

/** Sub-tabs under a bottom tab, by feature (sub-tabs not listed are always open). */
const SUB_FEATURES: Record<string, Record<string, StoryFeature[]>> = {
  cultivate: { path: ["path"], root: ["path"], meridians: ["meridians"], walk: ["walk"] },
  character: { hero: ["forge"], bag: ["forge"], life: ["gather"], pets: ["hunt"], skills: ["dao"], arts: ["archive"] },
  companions: { roster: ["companions"], stories: ["companions"], pavilion: ["gatherings"], pulse: ["pulse"] },
  expeditions: { world: ["travel", "campaigns", "realms"], groves: ["hunt"], training: ["realms"] },
};
export function subTabOpen(state: StoryPlace, tab: string, sub: string): boolean {
  const fs = SUB_FEATURES[tab]?.[sub];
  return !fs || fs.some((f) => featureOpen(state, f));
}

/** Halls on the Sect mountain, by feature. Halls not listed stand from the start. */
const HALL_FEATURE: Record<string, StoryFeature> = {
  herb_terrace: "garden",
  grand_gate: "companions",
  spirit_vein: "gather",
  artifact_forge: "forge",
  martial_arena: "training",
  alchemy_hall: "alchemy",
  spirit_kitchen: "kitchen",
  talisman_pavilion: "talisman",
  jade_pavilion: "gatherings",
  shadow_hall: "shadow",
  scripture_tower: "archive",
};
export function hallOpen(state: StoryPlace, hallId: string): boolean {
  const f = HALL_FEATURE[hallId];
  return !f || featureOpen(state, f);
}

/**
 * A companion's ask without what a hall the tale hasn't opened would make (owner, Dec 2026: Chapter II tales and oaths
 * asked for pills, talismans and dishes before the Alchemy Hall, Talisman Pavilion and Kitchen stood). Those items are
 * left out until the hall opens; everything else stays.
 */
export function withoutClosedAsks<T extends object>(state: StoryPlace | undefined, step: T): T {
  if (!state?.storyLed) return step;
  const out = { ...step } as Record<string, unknown>;
  if (!featureOpen(state, "alchemy")) {
    delete out.reqPills;
    delete out.reqIncense;
  }
  if (!featureOpen(state, "talisman")) delete out.reqScrolls;
  if (!featureOpen(state, "kitchen")) delete out.reqDishes;
  return out as T;
}

/** The features a scene opens that you didn't have before it (for its "Opened" seals). With `state`, without those
 *  a hall's level had already opened. */
export function featuresOpenedBy(beat: MainStoryBeatDef, state?: Pick<StoryPlace, "buildings">): StoryFeature[] {
  const i = ORDER.findIndex((o) => o.beat.id === beat.id);
  return (beat.opens ?? []).filter((f) => OPENED_AT.get(f) === i && !(state && hallEarned(state, f)));
}

// -----------------------------------------------------------------------------
// Do-it tasks: a system tried once (objective "did", targetId = a deed).
// -----------------------------------------------------------------------------

export type StoryDeed =
  | "root"
  | "dao"
  | "equip"
  | "hunt"
  | "gather"
  | "walk"
  | "cook"
  | "scribe"
  | "audience"
  | "gathering"
  | "refine"
  | "expedition"
  | "bounty"
  | "art"
  | "train";

/** What each deed asks, in the scene's goal line. */
export const DEED_WORDS: Record<StoryDeed, string> = {
  root: "Choose your spirit root",
  dao: "Grow one branch of the Dao Tree",
  equip: "Wear a piece of forged gear",
  hunt: "Fell a creature on the hunting grounds",
  gather: "Gather at the Spirit Vein",
  walk: "Walk the Spirit Walk",
  cook: "Cook a dish in the Kitchen",
  scribe: "Scribe a talisman",
  audience: "Hold an audience on the throne",
  gathering: "Host a gathering",
  refine: "Refine a piece of gear",
  expedition: "Send a party into a secret realm",
  bounty: "Finish a bounty",
  art: "Learn a new art",
  train: "Train at the Training Grounds",
};

/** Where a deed is done (the scene's "Go" button and the next-step slip). */
export const DEED_PLACE: Record<StoryDeed, { tab: JumpTarget; sub: string }> = {
  root: { tab: "cultivate", sub: "root" },
  dao: { tab: "character", sub: "skills" },
  equip: { tab: "character", sub: "hero" },
  hunt: { tab: "expeditions", sub: "groves" },
  gather: { tab: "sect", sub: "gather" },
  walk: { tab: "cultivate", sub: "walk" },
  cook: { tab: "sect", sub: "kitchen" },
  scribe: { tab: "sect", sub: "scrolls" },
  audience: { tab: "sect", sub: "throne" },
  gathering: { tab: "companions", sub: "pavilion" },
  refine: { tab: "sect", sub: "forge:refine" },
  expedition: { tab: "expeditions", sub: "training" },
  bounty: { tab: "sect", sub: "shadow" },
  art: { tab: "character", sub: "arts" },
  train: { tab: "sect", sub: "training" },
};

const GATHER_SKILLS = ["mining", "logging", "foraging", "fishing", "hunting"] as const;

/** 1 once the deed is done, else 0. Read from what the save already records, so an older save counts what it did. */
export function storyDeedDone(state: GameState, deed: string | undefined): number {
  const xp = (state.skillXp ?? {}) as Record<string, number>;
  const yes = (b: unknown) => (b ? 1 : 0);
  switch (deed as StoryDeed) {
    case "root":
      return yes((state.cultivation?.roots?.length ?? 0) > 0);
    case "dao":
      return yes(Object.values(state.skills ?? {}).some((v) => (v ?? 0) > 0));
    case "equip":
      return yes(Object.values(state.protagonistGear ?? {}).some(Boolean));
    case "hunt":
      return yes((state.martial?.totals?.kills ?? 0) > 0 || Object.keys(state.martial?.kills ?? {}).length > 0);
    case "gather":
      return yes(GATHER_SKILLS.some((k) => (xp[k] ?? 0) > 0));
    case "walk":
      return yes((state.spiritWalkSteps ?? 0) > 0);
    case "cook":
      return yes((xp.cooking ?? 0) > 0);
    case "scribe":
      return yes((state.counters?.scribed ?? 0) > 0 || (xp.scribing ?? 0) > 0);
    case "audience":
      return yes((state.throne?.heard?.length ?? 0) > 0);
    case "gathering":
      return yes((state.counters?.gatherings ?? 0) > 0);
    case "refine":
      return yes((state.inventoryGear ?? []).some((g) => (g.temperLevel ?? 0) > 0));
    case "expedition":
      return yes(Boolean(state.expeditions?.active) || Object.values(state.expeditions?.runs ?? {}).some((n) => n > 0));
    case "bounty":
      return yes((state.bounties?.completed ?? 0) > 0);
    case "art":
      return yes((state.unlockedTechniques?.length ?? 0) > 1);
    case "train":
      return yes((xp.might ?? 0) > 0 || (xp.ironbody ?? 0) > 0 || (xp.tempering ?? 0) > 0);
  }
  return 0;
}

// -----------------------------------------------------------------------------
// Saves from before the restructure: their story indices point into the old beat order.
// -----------------------------------------------------------------------------

/** The beat order the story indices now refer to (GameState.storyVersion). */
export const STORY_VERSION = 3;

/**
 * Where an older save stands in today's chapters: the same scene it was on (scenes added before it are behind you, so
 * a save never replays what it read; scenes added after it come in their turn).
 */
export function migrateStoryPlace(chapterIndex: number, beatIndex: number, legacy: string[][]): { chapterIndex: number; beatIndex: number } {
  const ids = legacy[chapterIndex];
  const chapter = MAIN_STORY_CHAPTERS[chapterIndex];
  if (!ids?.[beatIndex] || !chapter) return { chapterIndex, beatIndex };
  // The same scene; if it moved to another chapter, the next scene of the old order that stayed (it comes in its turn).
  for (let i = beatIndex; i < ids.length; i++) {
    const at = chapter.beats.findIndex((b) => b.id === ids[i]);
    if (at >= 0) return { chapterIndex, beatIndex: at };
  }
  return { chapterIndex, beatIndex: Math.min(beatIndex, chapter.beats.length - 1) };
}

/**
 * What a story-led save had open in an older order that the new order would close again (a scene moved later):
 * those stay open, so nothing a player already uses disappears.
 */
export function keptFeatures(chapterIndex: number, beatIndex: number, legacy: string[][], now: StoryPlace): StoryFeature[] {
  const byId = new Map(ORDER.map((o) => [o.beat.id, o.beat]));
  const had = new Set<StoryFeature>();
  legacy.forEach((ids, ci) =>
    ids.forEach((id, bi) => {
      if (ci < chapterIndex || (ci === chapterIndex && bi <= beatIndex)) byId.get(id)?.opens?.forEach((f) => had.add(f));
    })
  );
  return [...had].filter((f) => !featureOpen({ ...now, storyKept: undefined }, f));
}

/** The sub-tab to show: the one asked for when it is open, else the first open one of the tab's own order. */
export function openSub<T extends string>(state: StoryPlace, tab: string, sub: T, order: readonly T[]): T {
  if (subTabOpen(state, tab, sub)) return sub;
  return order.find((s) => subTabOpen(state, tab, s)) ?? sub;
}

/** The bottom tabs a scene's new features live on, while its do-it task is still open (they glow). */
export function freshTabs(beat: MainStoryBeatDef | undefined, met: boolean): Set<TabId> {
  const out = new Set<TabId>();
  if (!beat || met) return out;
  for (const f of featuresOpenedBy(beat)) {
    const t = FEATURE_INFO[f].tab;
    if (t !== "journal") out.add(t);
  }
  return out;
}

/** Sect screens and their hall (the Bestiary and Collection stay open: hunting and its finds lead there). */
const SECT_SCREEN_HALL: Record<string, string> = {
  farm: "herb_terrace",
  gather: "spirit_vein",
  alchemy: "alchemy_hall",
  forge: "artifact_forge",
  scrolls: "talisman_pavilion",
  compendium: "scripture_tower",
  library: "scripture_tower",
  training: "martial_arena",
  gate: "grand_gate",
  pavilion: "jade_pavilion",
  shadow: "shadow_hall",
  kitchen: "spirit_kitchen",
};
export function sectScreenOpen(state: StoryPlace, screen: string): boolean {
  if (!tabOpen(state, "sect")) return screen === "bestiary" || screen === "collection";
  const hall = SECT_SCREEN_HALL[screen];
  return !hall || hallOpen(state, hall);
}

/** The Sect screen of a hall ("artifact_forge" → "forge"). */
export function hallScreen(hallId: string): string | undefined {
  if (hallId === "scripture_tower") return "library";
  return Object.keys(SECT_SCREEN_HALL).find((k) => SECT_SCREEN_HALL[k] === hallId);
}

/** Is a place (a jump target and its sub-tab) open in this game? */
export function placeOpen(state: StoryPlace, tab: JumpTarget, sub?: string): boolean {
  if (tab === "journal") return true;
  if (!tabOpen(state, tab)) return false;
  if (!sub) return true;
  if (tab === "sect") {
    const [screen, inner] = sub.split(":");
    if (screen === "throne") return featureOpen(state, "throne");
    if (inner === "refine") return featureOpen(state, "refine");
    return screen === "city" || sectScreenOpen(state, screen);
  }
  return subTabOpen(state, tab, sub.split(":")[0]);
}

/** For a place the tale hasn't opened: the scene that opens it and its chapter (a short "opens with" note). */
export function placeOpensWith(state: StoryPlace, tab: JumpTarget, sub?: string): { label: string; chapter: number; title: string } | null {
  if (!state.storyLed || placeOpen(state, tab, sub)) return null;
  // Any one of a tab's (or sub-tab's) features opens it, so the first of them to come is the one that counts.
  const first = (fs: StoryFeature[]) =>
    fs.filter((f) => OPENED_AT.has(f)).reduce<StoryFeature | null>((a, b) => (!a || OPENED_AT.get(b)! < OPENED_AT.get(a)! ? b : a), null);
  let f: StoryFeature | null = null;
  if (tab !== "journal" && !tabOpen(state, tab as TabId)) f = first(TAB_FEATURES[tab as TabId] ?? []);
  else if (sub && tab === "sect") {
    const [screen, inner] = sub.split(":");
    const hall = SECT_SCREEN_HALL[screen];
    f = screen === "throne" ? "throne" : inner === "refine" ? "refine" : hall ? HALL_FEATURE[hall] ?? null : null;
  } else if (sub) f = first(SUB_FEATURES[tab]?.[sub.split(":")[0]] ?? []);
  const at = f ? OPENED_AT.get(f) : undefined;
  if (!f || at === undefined) return null;
  return { label: FEATURE_INFO[f].label, chapter: ORDER[at].ch + 1, title: ORDER[at].beat.title };
}
