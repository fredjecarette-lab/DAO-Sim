// The seasons (owner, Dec 2026): winter, spring, summer and autumn, one real week each, in that order. The week of
// Monday 14 December 2026 is winter; a season turns at local midnight on a Monday. In each season her two outfits of
// it join her looks, in-season herbs bear more in the Spirit Garden, and each week has its feasts:
//   · the season's turning: a card where the companion closest to you greets the new season (once a season);
//   · Season's Eve, the season's first three days: a night with a woman who has shared her first night with you;
//   · the Lantern Festival, the week's last two days: a different companion takes you each week.
// Words in src/data/seasons/<companion id>.ts; state in GameState.seasons (all optional, so old saves load).
import type { Companion, CropKey, GameState } from "../types/game";
import type { Season } from "../data/seasons/types";

export type { Season };

export const SEASON_ORDER: Season[] = ["winter", "spring", "summer", "autumn"];

export const SEASON_INFO: Record<Season, { name: string; glyph: string; tone: "jade" | "vermilion" | "gold" | "ink" }> = {
  winter: { name: "Winter", glyph: "冬", tone: "ink" },
  spring: { name: "Spring", glyph: "春", tone: "jade" },
  summer: { name: "Summer", glyph: "夏", tone: "vermilion" },
  autumn: { name: "Autumn", glyph: "秋", tone: "gold" },
};

export const SEASON_TUNING = {
  /** Days of the week (1 = Monday) on which Season's Eve may be shared. */
  eveDays: [1, 2, 3],
  /** Days of the week on which the Lantern Festival is held. */
  festivalDays: [6, 7],
  /** In-season herbs: this share more at harvest (at least one more). */
  herbBonus: 0.25,
  /** The festival's wishes: hours of stone income; share of the realm's Qi (as a Qi pill reckons it); bond. */
  wishStoneHours: 2,
  wishQiPct: 0.6,
  wishAffection: 5,
  wishTrust: 3,
  /** Season's Eve: Affection and Trust. */
  eveAffection: 4,
  eveTrust: 2,
};

/** Local days since 1970 (so the week turns at the player's midnight, not UTC's). */
function localDay(now: number): number {
  const d = new Date(now);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
}
/** Monday 14 December 2026, the first winter. */
const ANCHOR_DAY = Math.floor(Date.UTC(2026, 11, 14) / 86_400_000);

export interface SeasonNow {
  season: Season;
  /** Weeks since the first winter (negative before it); a season's identity. */
  week: number;
  /** 1 (Monday) to 7 (Sunday). */
  day: number;
  /** Days left in this season, counting today. */
  daysLeft: number;
  festival: boolean;
  eve: boolean;
  next: Season;
}

export function seasonNow(now = Date.now()): SeasonNow {
  const days = localDay(now) - ANCHOR_DAY;
  const week = Math.floor(days / 7);
  const day = days - week * 7 + 1;
  const idx = ((week % 4) + 4) % 4;
  return {
    season: SEASON_ORDER[idx],
    week,
    day,
    daysLeft: 8 - day,
    festival: SEASON_TUNING.festivalDays.includes(day),
    eve: SEASON_TUNING.eveDays.includes(day),
    next: SEASON_ORDER[(idx + 1) % 4],
  };
}

export const currentSeason = (now = Date.now()): Season => seasonNow(now).season;

/** About when a season's week fell (its Monday, plus `day` − 1 days, at noon UTC): for records kept without a time. */
export const seasonWeekTime = (week: number, day = 1): number => (ANCHOR_DAY + week * 7 + day - 1) * 86_400_000 + 43_200_000;

// ---------------------------------------------------------------------------------------------- the garden
/** Each herb's season: four a season, one of the three founding herbs in three of them. */
export const CROP_SEASON: Record<CropKey, Season> = {
  orchid: "winter",
  frostplum: "winter",
  ashpepper: "winter",
  nightlotus: "winter",
  grass: "spring",
  dewflower: "spring",
  thundershoot: "spring",
  pantao: "spring",
  lotus: "summer",
  flameberry: "summer",
  wyrmfruit: "summer",
  chaoslotus: "summer",
  ginseng: "autumn",
  goldmillet: "autumn",
  cloudrice: "autumn",
  chrysanthemum: "autumn",
};

export const cropInSeason = (crop: CropKey, now = Date.now()): boolean => CROP_SEASON[crop] === currentSeason(now);

/** The extra herbs an in-season harvest of `herbs` brings (0 out of season). */
export function seasonHerbBonus(crop: CropKey, herbs: number, now = Date.now()): number {
  if (!cropInSeason(crop, now)) return 0;
  return Math.max(1, Math.round(herbs * SEASON_TUNING.herbBonus));
}

export const cropsOfSeason = (s: Season): CropKey[] => (Object.keys(CROP_SEASON) as CropKey[]).filter((k) => CROP_SEASON[k] === s);

// ---------------------------------------------------------------------------------------------- the turning
export type SeasonState = NonNullable<GameState["seasons"]>;

const seasonsOf = (state: Pick<GameState, "seasons">): SeasonState => state.seasons ?? {};

/** The companion who greets a season: your consort first, then whoever is closest to you. */
export function seasonGreeter(state: Pick<GameState, "companions" | "storyFlags">): Companion | null {
  const mine = state.companions.filter((c) => c.recruited);
  if (!mine.length) return null;
  const wed = (c: Companion) => Number(state.storyFlags.includes(`wed_${c.id}`) || state.storyFlags.includes(`consort_${c.id}`));
  return [...mine].sort((a, b) => wed(b) - wed(a) || b.affection - a.affection || b.trust - a.trust)[0];
}

/** Whether this season's turning card is still to be shown: a season not yet greeted, and someone to greet it. */
export function seasonGreetDue(state: Pick<GameState, "seasons" | "companions" | "storyFlags">, now = Date.now()): boolean {
  const s = seasonNow(now);
  if (seasonsOf(state).greeted === s.week) return false;
  return Boolean(seasonGreeter(state));
}

export function markSeasonGreeted(state: GameState, now = Date.now()): GameState {
  return { ...state, seasons: { ...seasonsOf(state), greeted: seasonNow(now).week } };
}

// ---------------------------------------------------------------------------------------------- the Lantern Festival
export const festivalTaken = (state: Pick<GameState, "seasons">, now = Date.now()) =>
  (seasonsOf(state).festivals ?? []).some((f) => f.week === seasonNow(now).week);

/**
 * Who takes you to this week's festival: the companion already chosen for it, else the closest one who has not yet
 * taken you (once everyone has, the round starts again).
 */
export function festivalHost(state: Pick<GameState, "seasons" | "companions">, now = Date.now(), hasWriting: (id: string) => boolean = () => true): Companion | null {
  const week = seasonNow(now).week;
  const done = seasonsOf(state).festivals ?? [];
  const thisWeek = done.find((f) => f.week === week);
  const mine = state.companions.filter((c) => c.recruited && hasWriting(c.id));
  if (thisWeek) return mine.find((c) => c.id === thisWeek.id) ?? null;
  if (!mine.length) return null;
  const counts = new Map<string, number>();
  for (const f of done) counts.set(f.id, (counts.get(f.id) ?? 0) + 1);
  const least = Math.min(...mine.map((c) => counts.get(c.id) ?? 0));
  const pool = mine.filter((c) => (counts.get(c.id) ?? 0) === least);
  return [...pool].sort((a, b) => b.affection - a.affection || b.trust - a.trust || a.id.localeCompare(b.id))[0];
}

/** The festival can be joined now: a festival day, not yet taken this week, and someone to take you. */
export function festivalOpen(state: Pick<GameState, "seasons" | "companions">, now = Date.now(), hasWriting?: (id: string) => boolean): boolean {
  return seasonNow(now).festival && !festivalTaken(state, now) && Boolean(festivalHost(state, now, hasWriting));
}

export type FestivalWishKind = 0 | 1 | 2;

/** The lanterns kept: one per companion who has taken you, in the order they did. */
export function keptLanterns(state: Pick<GameState, "seasons">): string[] {
  const out: string[] = [];
  for (const f of seasonsOf(state).festivals ?? []) if (!out.includes(f.id)) out.push(f.id);
  return out;
}

// ---------------------------------------------------------------------------------------------- Season's Eve
export const eveTaken = (state: Pick<GameState, "seasons">, now = Date.now()) =>
  (seasonsOf(state).nights ?? []).some((n) => n.week === seasonNow(now).week);

/** Whether she has seen this season in with you before (any year). */
export const eveShared = (state: Pick<GameState, "seasons">, id: string, season: Season) =>
  (seasonsOf(state).nights ?? []).some((n) => n.id === id && n.season === season);

/** Season's Eve can be shared now: one of the first three days, not yet this season, and `eligible` women. */
export function eveOpen(state: Pick<GameState, "seasons">, eligible: Companion[], now = Date.now()): boolean {
  return seasonNow(now).eve && !eveTaken(state, now) && eligible.length > 0;
}
