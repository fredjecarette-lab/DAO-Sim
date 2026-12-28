// Breakthrough requirements and tuning. Edit freely to balance progression.

import { CropKey, PillKey, GameState, ScrollKey } from "../types/game";
import { CROPS, PILLS, REALMS, TECHNIQUES } from "./gameData";
import { SCROLL_RECIPES } from "./craftingData";
import { REALM_UNLOCK_ROADMAP } from "./storyQuests";
import { featureOpen, type StoryFeature } from "../game/storyUnlocks";

export const BREAKTHROUGH_TUNING = {
  /** Base success chance before bonuses (matches the original game). */
  baseChance: 80,
  maxChance: 95,
  minChance: 10,
  /** Tribulation challenge: change in success chance per bolt withstood / missed. */
  perBoltBlocked: 6,
  perBoltMissed: -12,
  /** Number of lightning bolts = boltsBase + floor(targetRealm / boltsPerRealm), capped. */
  boltsBase: 3,
  boltsPerRealm: 3,
  boltsMax: 6,
  /** "Let fate decide" (skip the challenge) applies this to the chance. */
  skipPenalty: -10,
  /** Legacy: a failed attempt now drops you to CULTIVATION_TUNING.failLayer (≈ 60% of the realm). */
  failQiKeep: 0.6,
  /** Pills and wards eaten before a breakthrough add at most this much (review: they stacked without limit). */
  itemBonusCap: 50,
  /** Each failed attempt steadies the next: +X points, up to pityMax, until a success. */
  pityPerFail: 6,
  pityMax: 18,
  /** A failure costs this share of the realm's Qi (never below the fail layer's start). */
  failLossPct: 0.15,
  /** A chance this far above maxChance makes a flawless breakthrough (+flawlessInsight Dao Insight). */
  flawlessMargin: 15,
  flawlessInsight: 2,
};

export type BreakthroughItemKind = "pill" | "herb" | "scroll" | "gear";

/** Where the player makes a missing item (Sect screen id). */
export type BreakthroughSource = "alchemy" | "farm" | "scrolls" | "forge";

export interface BreakthroughRequirement {
  kind: BreakthroughItemKind;
  /** Pill / herb / scroll key. For gear: unused ("gear"). */
  key: string;
  need: number;
}

/**
 * What the breakthrough INTO targetRealmIndex needs. Pills, herbs and scrolls are consumed;
 * gear is a check only ("wear an artifact of at least this tier").
 * Garden -> Alchemy / Workshop / Forge -> Breakthrough.
 */
const LATE_OFFERING: Record<number, BreakthroughRequirement> = {
  7: { kind: "herb", key: "orchid", need: 2 },
  8: { kind: "herb", key: "ginseng", need: 2 },
  9: { kind: "herb", key: "dewflower", need: 2 },
  10: { kind: "herb", key: "flameberry", need: 2 },
  11: { kind: "herb", key: "flameberry", need: 3 },
  12: { kind: "herb", key: "goldmillet", need: 2 },
  13: { kind: "herb", key: "goldmillet", need: 3 },
  14: { kind: "herb", key: "nightlotus", need: 3 },
  15: { kind: "herb", key: "thundershoot", need: 3 },
  16: { kind: "herb", key: "cloudrice", need: 3 },
  17: { kind: "herb", key: "chrysanthemum", need: 3 },
};

/** The Beyond stage asks more: two of each pill and ward, and an artifact of the late grounds. */
const BEYOND_GEAR: Record<number, number> = { 14: 8, 15: 9, 16: 10, 17: 12 };

export function getBreakthroughRequirements(targetRealmIndex: number): BreakthroughRequirement[] {
  const t = targetRealmIndex;
  if (t <= 1) return [];
  if (t === 2) return [{ kind: "pill", key: "qiPill", need: 1 }, { kind: "herb", key: "grass", need: 2 }];
  if (t === 3) return [{ kind: "pill", key: "qiPill", need: 1 }, { kind: "herb", key: "lotus", need: 1 }];
  if (t === 4)
    return [
      { kind: "pill", key: "breakPill", need: 1 },
      { kind: "herb", key: "lotus", need: 2 },
      { kind: "gear", key: "gear", need: 1 },
    ];
  if (t === 5)
    return [
      { kind: "pill", key: "breakPill", need: 1 },
      { kind: "pill", key: "meridianPill", need: 1 },
      { kind: "scroll", key: "breakTalisman", need: 1 },
    ];
  if (t === 6)
    return [
      { kind: "pill", key: "breakPill", need: 1 },
      { kind: "pill", key: "meridianPill", need: 1 },
      { kind: "scroll", key: "breakTalisman", need: 1 },
      { kind: "gear", key: "gear", need: 2 },
    ];
  // Realm 7+: tribulation pills, a ward, rare herbs and ever stronger artifacts.
  const each = BEYOND_GEAR[t] ? 2 : 1;
  return [
    { kind: "pill", key: "breakPill", need: each },
    { kind: "pill", key: "tribulationPill", need: each },
    { kind: "scroll", key: "breakTalisman", need: each },
    // A different garden offering for each late realm (they were the same starter herbs every time), from
    // crops a gardener reaches without a high Farming level, so no realm waits on a far-off skill.
    LATE_OFFERING[t] ?? { kind: "herb", key: "orchid", need: 2 },
    // Artifact tier rises every two realms: T2 at 7-8, T3 at 9-10, T4 at 11-12, T5 at 13.
    { kind: "gear", key: "gear", need: BEYOND_GEAR[t] ?? Math.min(5, 2 + Math.floor((t - 7) / 2)) },
  ];
}

export interface BreakthroughItem {
  kind: BreakthroughItemKind;
  key: string;
  name: string;
  need: number;
  have: number;
  ok: boolean;
  consumed: boolean;
  source: BreakthroughSource;
}

export interface BreakthroughCheck {
  targetRealmIndex: number;
  qiReady: boolean;
  isMaxRealm: boolean;
  items: BreakthroughItem[];
  ready: boolean;
}

/** Highest tier among the protagonist's equipped gear (0 = nothing equipped). */
export function equippedGearTier(state: GameState): number {
  const uids = Object.values(state.protagonistGear ?? {}).filter(Boolean);
  return (state.inventoryGear ?? [])
    .filter((g) => uids.includes(g.uid))
    .reduce((max, g) => Math.max(max, g.tier), 0);
}

export function checkBreakthrough(state: GameState): BreakthroughCheck {
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const targetRealmIndex = state.realmIndex + 1;
  const isMaxRealm = state.realmIndex >= REALMS.length - 1;
  const qiReady = state.qi >= realm.maxQi;
  const gearTier = equippedGearTier(state);
  const items: BreakthroughItem[] = getBreakthroughRequirements(targetRealmIndex).map((req) => {
    if (req.kind === "pill") {
      const have = state.pills[req.key as PillKey] ?? 0;
      return {
        ...req,
        name: PILLS.find((p) => p.key === req.key)?.name ?? req.key,
        have,
        ok: have >= req.need,
        consumed: true,
        source: "alchemy" as const,
      };
    }
    if (req.kind === "herb") {
      const have = state.herbs[req.key as CropKey] ?? 0;
      return {
        ...req,
        name: CROPS[req.key as CropKey]?.name ?? req.key,
        have,
        ok: have >= req.need,
        consumed: true,
        source: "farm" as const,
      };
    }
    if (req.kind === "scroll") {
      const have = state.scrolls[req.key as ScrollKey] ?? 0;
      return {
        ...req,
        name: SCROLL_RECIPES.find((r) => r.key === req.key)?.name ?? req.key,
        have,
        ok: have >= req.need,
        consumed: true,
        source: "scrolls" as const,
      };
    }
    return {
      ...req,
      name: `Equipped artifact of Tier ${req.need}+`,
      have: gearTier,
      ok: gearTier >= req.need,
      consumed: false,
      source: "forge" as const,
    };
  });
  return {
    targetRealmIndex,
    qiReady,
    isMaxRealm,
    items,
    ready: !isMaxRealm && qiReady && items.every((i) => i.ok),
  };
}

/**
 * One answer for every "can I break through?" prompt in the app:
 *   none    Qi not full yet (or peak realm): nothing to show
 *   prepare Qi is full but an offering is missing: a calm prompt naming what's missing
 *   ready   everything is in hand: the bright "Breakthrough Ready"
 */
export function breakthroughStage(state: GameState): { stage: "none" | "prepare" | "ready"; missing: string[] } {
  const check = checkBreakthrough(state);
  if (check.isMaxRealm || !check.qiReady) return { stage: "none", missing: [] };
  const missing = check.items
    .filter((i) => !i.ok)
    .map((i) => (i.kind === "gear" ? i.name : i.need > 1 ? `${i.name} ×${i.need - Math.min(i.have, i.need)}` : i.name));
  return { stage: missing.length ? "prepare" : "ready", missing };
}

/** Where each kind of offering is made: the Sect screen to open, and the button's words. */
export const BREAKTHROUGH_PLACE: Record<BreakthroughSource, { sub: string; cta: string; place: string }> = {
  alchemy: { sub: "alchemy", cta: "Alchemy Hall", place: "the Alchemy Hall" },
  farm: { sub: "farm", cta: "Herb Terrace", place: "the Herb Terrace" },
  scrolls: { sub: "scrolls", cta: "Workshop", place: "the Talisman Workshop" },
  forge: { sub: "forge", cta: "Forge", place: "the Artifact Forge" },
};

export interface BreakthroughReadiness {
  stage: "none" | "prepare" | "ready";
  /** Every requirement, the peak layer first: what the Abode's chips, the Path and the slip all count. */
  parts: { key: string; label: string; ok: boolean; item?: BreakthroughItem }[];
  readyCount: number;
  /** Everything in hand, the Qi included (the only "ready to ascend"). */
  ready: boolean;
  qiReady: boolean;
  /** Offerings still missing, in words ("Foundation Pill", "Spirit Lotus ×2"). */
  missing: string[];
  /** The first offering still missing (to send you where it is made). */
  firstMissing: BreakthroughItem | null;
  isMaxRealm: boolean;
}

/**
 * The one reading of "can I break through?" for every screen (the Abode's ring and card, the Path's milestone, the
 * Next-step slip): the peak layer and each offering, how many are in hand, and the first one still missing.
 */
export function breakthroughReadiness(state: GameState): BreakthroughReadiness {
  const check = checkBreakthrough(state);
  const parts = [
    { key: "qi", label: "Peak layer full", ok: check.qiReady },
    ...check.items.map((it) => ({
      key: `${it.kind}_${it.key}`,
      label: it.kind === "gear" ? it.name : it.need > 1 ? `${it.name} ×${it.need}` : it.name,
      ok: it.ok,
      item: it,
    })),
  ];
  const stage = breakthroughStage(state);
  return {
    stage: stage.stage,
    parts: check.isMaxRealm ? [] : parts,
    readyCount: parts.filter((p) => p.ok).length,
    ready: check.ready,
    qiReady: check.qiReady,
    missing: check.items
      .filter((i) => !i.ok)
      .map((i) => (i.kind === "gear" ? i.name : i.need > 1 ? `${i.name} ×${i.need - Math.min(i.have, i.need)}` : i.name)),
    firstMissing: check.items.find((i) => !i.ok) ?? null,
    isMaxRealm: check.isMaxRealm,
  };
}

/** Removes the consumed breakthrough items from the state (gear is only checked, never taken). */
export function consumeBreakthroughItems<T extends Pick<GameState, "pills" | "herbs" | "scrolls">>(
  state: T,
  check: BreakthroughCheck
): T {
  const pills = { ...state.pills };
  const herbs = { ...state.herbs };
  const scrolls = { ...state.scrolls };
  check.items.forEach((it) => {
    if (!it.consumed) return;
    if (it.kind === "pill") pills[it.key as PillKey] = Math.max(0, (pills[it.key as PillKey] ?? 0) - it.need);
    if (it.kind === "herb") herbs[it.key as CropKey] = Math.max(0, (herbs[it.key as CropKey] ?? 0) - it.need);
    if (it.kind === "scroll") scrolls[it.key as ScrollKey] = Math.max(0, (scrolls[it.key as ScrollKey] ?? 0) - it.need);
  });
  return { ...state, pills, herbs, scrolls };
}

export function getBoltCount(targetRealmIndex: number): number {
  return Math.min(
    BREAKTHROUGH_TUNING.boltsMax,
    BREAKTHROUGH_TUNING.boltsBase +
      Math.floor(targetRealmIndex / BREAKTHROUGH_TUNING.boltsPerRealm)
  );
}

/** The chance before caps (a surplus above maxChance makes a flawless breakthrough). */
export function rawBreakthroughChance(baseChance: number, blocked: number, missed: number, skipped: boolean, heartDelta = 0): number {
  const delta =
    (skipped
      ? BREAKTHROUGH_TUNING.skipPenalty
      : blocked * BREAKTHROUGH_TUNING.perBoltBlocked + missed * BREAKTHROUGH_TUNING.perBoltMissed) + heartDelta;
  return Math.round(baseChance + delta);
}

export function finalBreakthroughChance(
  baseChance: number,
  blocked: number,
  missed: number,
  skipped: boolean,
  /** Phase 8: Heart Demon trial result in chance points. */
  heartDelta = 0
): number {
  const delta =
    (skipped
      ? BREAKTHROUGH_TUNING.skipPenalty
      : blocked * BREAKTHROUGH_TUNING.perBoltBlocked + missed * BREAKTHROUGH_TUNING.perBoltMissed) + heartDelta;
  return Math.round(
    Math.min(
      BREAKTHROUGH_TUNING.maxChance,
      Math.max(BREAKTHROUGH_TUNING.minChance, baseChance + delta)
    )
  );
}

/** Which part of the game a roadmap line belongs to (a story-led game names only what the tale has opened). */
const UNLOCK_FEATURE: [RegExp, StoryFeature][] = [
  [/Meridian|Vessel/, "meridians"],
  [/Seclusion/, "path"],
  [/Wardrobe|Mask|Dao Insight/, "dao"],
  [/Companion|Dual-Harmony/, "companions"],
  [/Campaign|Domain/, "campaigns"],
  [/Gathering|Essence/, "gather"],
  [/Forge|Scrolls/, "forge"],
  [/Technique/, "sect"],
  [/Samsara/, "samsara"],
];

/**
 * What changes when reaching targetRealmIndex: stat increases and newly unlocked features. With the game, only what
 * the tale has opened is named (audit, Dec 2026: Meridians, a wardrobe and “Chapter II unlocked” while the tale was
 * still in Chapter I). Chapters are never named here: the Chronicle opens them, not the realm.
 */
export function describeRealmGains(fromIndex: number, targetRealmIndex: number, state?: Parameters<typeof featureOpen>[0]) {
  const from = REALMS[fromIndex] ?? REALMS[0];
  const to = REALMS[targetRealmIndex] ?? from;
  const stats = [
    { label: "Realm Qi (9 layers)", from: from.maxQi, to: to.maxQi },
    { label: "Qi per meditation", from: from.baseGain, to: to.baseGain },
    { label: "Passive Qi/s", from: from.passiveQi, to: to.passiveQi },
    { label: "Base Power", from: from.basePower, to: to.basePower },
  ];
  const open = (line: string) => {
    if (!state) return true;
    const f = UNLOCK_FEATURE.find(([re]) => re.test(line))?.[1];
    return !f || featureOpen(state, f);
  };
  const unlocks: string[] = [];
  const roadmap = REALM_UNLOCK_ROADMAP.find((e) => e.realmIndex === targetRealmIndex);
  if (roadmap) {
    // “Chapter II · The Exiled Genius · …”: a chapter and its title go together.
    const parts = roadmap.unlocks.split(" · ");
    const kept: string[] = [];
    for (let i = 0; i < parts.length; i++) {
      if (/^Chapters? [IVXL]/.test(parts[i])) {
        i++;
        continue;
      }
      if (open(parts[i])) kept.push(parts[i]);
    }
    if (kept.length) unlocks.push(kept.join(" · "));
  }
  TECHNIQUES.filter(
    (t) => t.unlockRealm === targetRealmIndex && !(roadmap?.unlocks ?? "").includes(t.name)
  ).forEach((t) => {
    const line =
      t.unlockTowerLevel > 0
        ? `New technique: ${t.name} (needs Archive Pavilion Lv.${t.unlockTowerLevel})`
        : `New technique: ${t.name}`;
    if (open(line)) unlocks.push(line);
  });
  if (open("Dao Insight")) unlocks.push("+2 Dao Insight · Dao Tree");
  return { realm: to, stats, unlocks };
}

/**
 * One line of story on the breakthrough result (Session 6): the idle game's biggest moment, told
 * in the Script's terms. Success is keyed by the realm reached; a failure is a Correction.
 */
export const BREAKTHROUGH_LINES: { success: Record<number, string>; failure: string[]; heartDemon: string } = {
  success: {
    1: "The first thread of qi you were never written to have. Somewhere above the clouds, a page turns over by itself.",
    2: "Your meridians widen like a river after rain. The margin of the Script beside your name grows a little crowded.",
    3: "The disciples on the stair stop talking when you pass, and could not tell you why.",
    4: "Your foundation sets like stone poured into a mountain's root. The villain of the Script was never meant to stand this firmly.",
    5: "A core forms in your dantian, round and bright, and the sky considers it for a long moment before deciding not to strike.",
    6: "A second, smaller self opens its eyes inside you, and looks straight up, as if it already knows where the trouble lives.",
    7: "Your soul steps half out of your body and back again, at ease in both. The ink around your name has begun to run.",
    8: "The void tried you and found nothing missing. Heaven's lightning goes home with its sleeves singed.",
    9: "Your Dao takes a shape the world can feel: grass leans towards you, and cultivators three valleys away look up from their meditation.",
    10: "The great vehicle carries you past the last written stars. Fewer and fewer pages of the Script mention anyone above you.",
    11: "Half a step from immortality, you find the other half is only a matter of time, and time has started asking your permission.",
    12: "The mortal coil slips off like a cloak in spring. You are what the Script calls a god, and it has no lines written for you.",
    13: "There is nothing left above you but the sky itself, and the sky has gone very quiet.",
  },
  failure: [
    "The sky called it a Correction: a little thunder in the wrong place, at the wrong breath. The Script prefers its villains to stall.",
    "Your qi turned on itself at the last gate. You know an 'accident' when you see one, and this one had very neat handwriting.",
    "The lightning found the one meridian you had not warded. Heaven reads, too.",
    "You fall back, bleeding qi, and somewhere a page settles smugly into place. Rest. Pages can be torn.",
  ],
  heartDemon:
    "The heart demon wore a face you know, and you hesitated for half a breath. Half a breath was all it was written to need.",
};
