// A realm maiden's hall (components/world/RealmHall.tsx, content in data/realmHalls): her favour, earned at her court,
// by reading her realm's places, by asking her about things and by strolling her realm with her; spent at her
// treasury on her realm's regalia (data/martial/regalia.ts), five pieces in three ranks.
// Saves keep loading: every field lives in DomainCourtProgress and is optional.

import type { DomainStage } from "../types/companionStory";
import type { GameState, GearInstance, ResourceKey } from "../types/game";
import {
  courtProgress,
  courtReadyIn,
  courtTribute,
  domainStage,
  DOMAIN_STAGE_ORDER,
  DOMAIN_TUNING,
  getDomainCourt,
  nextDomainNews,
  nextDomainPetition,
  nextGrowthGreeting,
  pick,
  stageAtLeast,
} from "../data/domains";
import { installDreams } from "../data/dreams";
import { REALM_HALLS, realmHall } from "../data/realmHalls";
import type { RealmPlaceDef, RealmStrollDef, RealmTopicDef, RegaliaSlot } from "../data/realmHalls/types";
import { REALM_OUTPOSTS } from "../data/worldData";
import { REGALIA_RARITY, REGALIA_SLOTS, regaliaId, regaliaLine, regaliaRecipe } from "../data/martial/regalia";
import { createGearInstance } from "../data/craftingData";
import { calculateEconomyRates, computeRomanceStage, REALM_TARGETS } from "../data/gameData";
import { realmNightsOf } from "../data/realmNights";
import type { RealmNightDef, RealmNightSet } from "../data/realmNights/types";
import { lingerieUnlocked } from "../data/companionIllustrations";
import { appendLog, clampStat } from "./engine";
import { journal } from "./bookJournal";
import { unwrittenProgress, unwrittenReady } from "./unwritten";
import { concordMet, partnerOf } from "./concord";
import { pastRevealed } from "./reveal";

export const HALL_TUNING = {
  /** Favour for holding court, × her stage. */
  court: 10,
  stageMult: { aligned: 1, sworn: 1.2, pact: 1.4, wed: 1.6 } as Record<DomainStage, number>,
  petition: 15,
  note: 4,
  topic: 6,
  stroll: 8,
  /** A night in her chambers, the first time. */
  night: 25,
  strollCooldownMs: 3 * 3_600_000,
  /** Courts held before a place's second and third notes open. */
  noteVisits: [0, 3, 8],
  noteStage: ["aligned", "sworn", "pact"] as DomainStage[],
};

const favourOf = (state: GameState, realmId: string) => courtProgress(state, realmId).favour ?? 0;
export { favourOf };

/** Favour added to a realm's court (both what can be spent and what was ever earned). */
export function withFavour(state: GameState, realmId: string, n: number): GameState["domainCourts"] {
  const p = courtProgress(state, realmId);
  const add = Math.max(0, Math.round(n));
  return { ...(state.domainCourts ?? {}), [realmId]: { ...p, favour: (p.favour ?? 0) + add, favourEarned: (p.favourEarned ?? 0) + add } };
}

export function courtFavour(state: GameState, realmId: string): number {
  const stage = domainStage(state, realmId) ?? "aligned";
  return Math.round(HALL_TUNING.court * HALL_TUNING.stageMult[stage]);
}

// ---------- Places and their notes ----------

/** How many notes of a place are open now (1-3). */
export function notesOpen(state: GameState, realmId: string): number {
  const stage = domainStage(state, realmId);
  const visits = courtProgress(state, realmId).visits;
  let n = 0;
  for (let i = 0; i < 3; i++) {
    if (stageAtLeast(stage, HALL_TUNING.noteStage[i]) && visits >= HALL_TUNING.noteVisits[i]) n = i + 1;
  }
  return n;
}

/** What opens the next note of a place, compactly ("Sworn · 3 courts"), or null when all are open. */
export function nextNoteNeeds(state: GameState, realmId: string): string | null {
  const open = notesOpen(state, realmId);
  if (open >= 3) return null;
  const stage = HALL_TUNING.noteStage[open];
  const need = HALL_TUNING.noteVisits[open];
  const visits = courtProgress(state, realmId).visits;
  const parts: string[] = [];
  if (!stageAtLeast(domainStage(state, realmId), stage)) parts.push(stage === "sworn" ? "Sworn" : "Pact");
  if (visits < need) parts.push(`${visits}/${need} courts`);
  return parts.join(" · ");
}

export const notesRead = (state: GameState, realmId: string, placeId: string) => courtProgress(state, realmId).placesRead?.[placeId] ?? 0;

/** Read the next open note of a place: favour the first time. */
export function readPlaceNote(state: GameState, realmId: string, placeId: string): GameState | null {
  const hall = realmHall(realmId);
  const place = hall?.places.find((p) => p.id === placeId);
  if (!hall || !place || !domainStage(state, realmId)) return null;
  const read = notesRead(state, realmId, placeId);
  if (read >= notesOpen(state, realmId)) return null;
  const p = courtProgress(state, realmId);
  const courts = withFavour(state, realmId, HALL_TUNING.note);
  const after = courts![realmId];
  return {
    ...state,
    domainCourts: { ...courts, [realmId]: { ...after, placesRead: { ...(p.placesRead ?? {}), [placeId]: read + 1 } } },
  };
}

/** Lore notes waiting to be read across her realm's places. */
export function unreadNotes(state: GameState, realmId: string): number {
  const hall = realmHall(realmId);
  if (!hall || !domainStage(state, realmId)) return 0;
  const open = notesOpen(state, realmId);
  return hall.places.reduce((n, pl) => n + Math.max(0, open - notesRead(state, realmId, pl.id)), 0);
}

// ---------- Holding court ----------

/** Hold court: she greets you, the news is told, a petition may come before you, and her realm lays its tribute
 * before the throne, waiting to be claimed (claimCourt). A tribute left unclaimed is taken at the next court. */
export function holdCourt(state: GameState, realmId: string, now: number): GameState | null {
  const court = getDomainCourt(realmId);
  const stage = domainStage(state, realmId);
  if (!court || !stage || state.currentLocationId !== realmId || state.activeTravel) return null;
  if (courtReadyIn(state, realmId, now) > 0) return null;
  const her = state.companions.find((c) => c.id === court.companionId);
  if (!her) return null;
  const s = courtProgress(state, realmId).pendingCourt ? claimCourt(state, realmId) ?? state : state;
  const p = courtProgress(s, realmId);
  const tribute = courtTribute(s, realmId, now);
  const news = nextDomainNews(s, court);
  const petition = p.openPetition ? null : nextDomainPetition(s, court);
  const missedYou = p.lastVisitAt > 0 && now - p.lastVisitAt >= 8 * 3_600_000;
  // A greeting that notices how far the Sovereign has come plays once, before the usual ones.
  const growth = nextGrowthGreeting(s, court, p.growthSeen);
  installDreams();
  const greeting = growth?.text ?? pick(court.greetings[stage], p.visits + s.day) ?? "";
  const goods = tribute.resourceKey && tribute.resourceQty > 0;
  return {
    ...s,
    domainCourts: {
      ...(s.domainCourts ?? {}),
      [realmId]: {
        ...p,
        visits: p.visits + 1,
        lastVisitAt: now,
        newsRead: news ? [...p.newsRead, news.id] : p.newsRead,
        growthSeen: growth ? [...(p.growthSeen ?? []), growth.id] : p.growthSeen,
        openPetition: p.openPetition ?? petition?.id ?? null,
        lastScene: null,
        pendingCourt: {
          greeting,
          stones: tribute.stones,
          ...(goods ? { resourceKey: tribute.resourceKey, resourceQty: tribute.resourceQty } : {}),
          favour: courtFavour(s, realmId),
          ...(news ? { news: { title: news.title, text: news.text }, insight: 1 } : {}),
          ...(missedYou ? { missed: DOMAIN_TUNING.missedYouAffection } : {}),
        },
      },
    },
    log: appendLog(s.log, s.day, `Held court at ${court.courtName}${news ? ` (news: ${news.title})` : ""}.`),
  };
}

/** Take the tribute laid before the throne: stones, her realm's goods, her favour, the news's insight, and the
 * Affection of a woman who missed you. */
export function claimCourt(state: GameState, realmId: string): GameState | null {
  const court = getDomainCourt(realmId);
  const p = courtProgress(state, realmId);
  const t = p.pendingCourt;
  if (!court || !t) return null;
  const resources = { ...state.resources };
  if (t.resourceKey && t.resourceQty) resources[t.resourceKey as ResourceKey] = (resources[t.resourceKey as ResourceKey] ?? 0) + t.resourceQty;
  return {
    ...state,
    stones: state.stones + t.stones,
    resources,
    insightPoints: state.insightPoints + (t.insight ?? 0),
    companions: t.missed
      ? state.companions.map((c) => {
          if (c.id !== court.companionId) return c;
          const next = { ...c, affection: clampStat(c.affection + t.missed!) };
          next.romanceStage = computeRomanceStage(next);
          return next;
        })
      : state.companions,
    domainCourts: {
      ...(state.domainCourts ?? {}),
      [realmId]: { ...p, favour: (p.favour ?? 0) + t.favour, favourEarned: (p.favourEarned ?? 0) + t.favour, pendingCourt: null },
    },
    log: appendLog(state.log, state.day, `Took the tribute at ${court.courtName} (+${t.stones} Stones).`),
  };
}

// ---------- Things to ask her about ----------

export const topicHeard = (state: GameState, realmId: string, id: string) => (courtProgress(state, realmId).topicsHeard ?? []).includes(id);

/** Is a topic in her list at all: no condition, its condition holds (the reveal, a flag, her Concord partner, the
 *  chapter), or it was heard already. A topic whose condition doesn't hold is not shown, not even locked. */
export function topicShown(state: GameState, realmId: string, t: RealmTopicDef): boolean {
  const r = t.req;
  if (!r || topicHeard(state, realmId, t.id)) return true;
  if (r.revealed !== undefined && pastRevealed(state) !== r.revealed) return false;
  if (r.anyFlag && !r.anyFlag.some((f) => state.storyFlags.includes(f))) return false;
  if (r.partner && partnerOf(state, realmHall(realmId)?.companionId ?? "") !== r.partner) return false;
  if (r.minChapter && state.storyChapterIndex + 1 < r.minChapter) return false;
  return true;
}

/** The topics in her list now, in order. */
export const shownTopics = (state: GameState, realmId: string): RealmTopicDef[] => (realmHall(realmId)?.topics ?? []).filter((t) => topicShown(state, realmId, t));

export function topicOpen(state: GameState, realmId: string, t: RealmTopicDef): boolean {
  return topicShown(state, realmId, t) && stageAtLeast(domainStage(state, realmId), t.stage);
}

export function unheardTopics(state: GameState, realmId: string): number {
  return shownTopics(state, realmId).filter((t) => topicOpen(state, realmId, t) && !topicHeard(state, realmId, t.id)).length;
}

/** Ask her about something: favour, Affection and Trust the first time; heard again for free. */
export function askTopic(state: GameState, realmId: string, topicId: string, now = Date.now()): GameState | null {
  const hall = realmHall(realmId);
  const t = hall?.topics.find((x) => x.id === topicId);
  if (!hall || !t || !topicOpen(state, realmId, t)) return null;
  if (topicHeard(state, realmId, topicId)) return state;
  const courts = withFavour(state, realmId, HALL_TUNING.topic);
  const after = courts![realmId];
  return journal({
    ...state,
    companions: state.companions.map((c) => {
      if (c.id !== hall.companionId) return c;
      const next = { ...c, affection: clampStat(c.affection + 1), trust: clampStat(c.trust + 1) };
      next.romanceStage = computeRomanceStage(next);
      return next;
    }),
    domainCourts: { ...courts, [realmId]: { ...after, topicsHeard: [...(after.topicsHeard ?? []), topicId] } },
  }, hall.companionId, { k: "realm", kind: "topic", realmId, id: topicId, at: now });
}

// ---------- Strolls through her realm ----------

export function strollReadyIn(state: GameState, realmId: string, now: number): number {
  const at = courtProgress(state, realmId).strollAt ?? 0;
  return at ? Math.max(0, at + HALL_TUNING.strollCooldownMs - now) : 0;
}

/** The next stroll: one not yet taken (in order), else one chosen by the day. */
export function nextStroll(state: GameState, realmId: string): RealmStrollDef | undefined {
  const hall = realmHall(realmId);
  if (!hall?.strolls.length) return undefined;
  const taken = courtProgress(state, realmId).strollsTaken ?? [];
  return hall.strolls.find((s) => !taken.includes(s.id)) ?? hall.strolls[(state.day + taken.length) % hall.strolls.length];
}

/** What a stroll finds: a few of her realm's own goods. */
export function strollFind(state: GameState, realmId: string): { key: ResourceKey; qty: number } | null {
  const drop = REALM_OUTPOSTS[realmId]?.primaryDrop;
  if (!drop) return null;
  const stage = domainStage(state, realmId) ?? "aligned";
  return { key: drop.key as ResourceKey, qty: Math.max(2, Math.round(drop.qty * 6 * HALL_TUNING.stageMult[stage])) };
}

export function takeStroll(state: GameState, realmId: string, now: number): { state: GameState; stroll: RealmStrollDef; place?: RealmPlaceDef; find: { key: ResourceKey; qty: number } | null } | null {
  const hall = realmHall(realmId);
  const stage = domainStage(state, realmId);
  if (!hall || !stage || state.currentLocationId !== realmId || state.activeTravel) return null;
  if (strollReadyIn(state, realmId, now) > 0) return null;
  const stroll = nextStroll(state, realmId);
  if (!stroll) return null;
  const find = strollFind(state, realmId);
  const courts = withFavour(state, realmId, HALL_TUNING.stroll);
  const after = courts![realmId];
  const taken = after.strollsTaken ?? [];
  const resources = { ...state.resources };
  if (find) resources[find.key] = (resources[find.key] ?? 0) + find.qty;
  const place = hall.places.find((p) => p.id === stroll.placeId);
  const her = state.companions.find((c) => c.id === hall.companionId);
  const after2: GameState = {
    ...state,
    resources,
    companions: state.companions.map((c) => {
      if (c.id !== hall.companionId) return c;
      const next = { ...c, affection: clampStat(c.affection + 2) };
      next.romanceStage = computeRomanceStage(next);
      return next;
    }),
    domainCourts: {
      ...courts,
      [realmId]: { ...after, strollAt: now, strollsTaken: taken.includes(stroll.id) ? taken : [...taken, stroll.id] },
    },
    log: appendLog(state.log, state.day, `Walked ${place?.name ?? "her realm"} with ${her?.name ?? "her"}.`),
  };
  // A walk goes into her book the first time; the same path again is only a walk.
  const kept = taken.includes(stroll.id) ? after2 : journal(after2, hall.companionId, { k: "realm", kind: "stroll", realmId, id: stroll.id, at: now });
  return { stroll, place, find, state: kept };
}

// ---------- Her realm's regalia ----------

const SLOT_WEIGHT: Record<RegaliaSlot, number> = { weapon: 1.6, armor: 1.3, head: 1, cape: 1, hands: 1 };
const SLOT_FAVOUR: Record<RegaliaSlot, number> = { weapon: 160, armor: 100, head: 60, cape: 60, hands: 60 };
const INCOME_HOURS = [0, 2, 4, 8];
/** The stage a slot's first rank opens at; ranks II and III open at the pact and the wedding. */
const SLOT_STAGE: Record<RegaliaSlot, DomainStage> = { head: "aligned", hands: "aligned", cape: "sworn", armor: "sworn", weapon: "pact" };
const RANK_STAGE: DomainStage[] = ["aligned", "aligned", "pact", "wed"];

export function regaliaStageNeeded(slot: RegaliaSlot, rank: number): DomainStage {
  const a = SLOT_STAGE[slot];
  const b = RANK_STAGE[rank] ?? "wed";
  return DOMAIN_STAGE_ORDER.indexOf(a) >= DOMAIN_STAGE_ORDER.indexOf(b) ? a : b;
}

/** Every regalia piece of a realm you hold (worn or not), by slot. */
export function heldRegalia(state: GameState, realmId: string): Partial<Record<RegaliaSlot, GearInstance>> {
  const out: Partial<Record<RegaliaSlot, GearInstance>> = {};
  for (const g of state.inventoryGear) {
    const r = regaliaRecipe(g.recipeId);
    if (!r || r.regaliaOf !== realmId) continue;
    const slot = r.slot as RegaliaSlot;
    const cur = out[slot];
    if (!cur || (regaliaRecipe(cur.recipeId)?.regaliaRank ?? 0) < (r.regaliaRank ?? 0)) out[slot] = g;
  }
  return out;
}

export const rankOf = (g?: GearInstance) => (g ? regaliaRecipe(g.recipeId)?.regaliaRank ?? 0 : 0);

export interface RegaliaCost {
  favour: number;
  stones: number;
  material?: { key: ResourceKey; qty: number };
}

export function regaliaCost(state: GameState, realmId: string, slot: RegaliaSlot, rank: number): RegaliaCost {
  const w = SLOT_WEIGHT[slot];
  const zi = regaliaLine(realmId, rank);
  const perSec = Math.max(0, calculateEconomyRates(state).stonesPerSec || 0);
  const floor = 15_000 * (zi + 1) * rank * w;
  const income = perSec * 3600 * INCOME_HOURS[rank] * w;
  const stones = Math.round(Math.max(floor, Number.isFinite(income) ? income : 0) / 500) * 500;
  const drop = REALM_OUTPOSTS[realmId]?.primaryDrop;
  return {
    favour: SLOT_FAVOUR[slot] * rank,
    stones,
    material: drop ? { key: drop.key as ResourceKey, qty: Math.round(30 * rank * w) } : undefined,
  };
}

export type RegaliaBlock = "stage" | "favour" | "stones" | "material" | "max" | "absent";

/** Why the next rank of a slot can't be had now (null: it can). */
export function regaliaBlock(state: GameState, realmId: string, slot: RegaliaSlot): RegaliaBlock | null {
  if (state.currentLocationId !== realmId || state.activeTravel) return "absent";
  const rank = rankOf(heldRegalia(state, realmId)[slot]) + 1;
  if (rank > 3) return "max";
  if (!stageAtLeast(domainStage(state, realmId), regaliaStageNeeded(slot, rank))) return "stage";
  const c = regaliaCost(state, realmId, slot, rank);
  if (favourOf(state, realmId) < c.favour) return "favour";
  if (state.stones < c.stones) return "stones";
  if (c.material && (state.resources[c.material.key] ?? 0) < c.material.qty) return "material";
  return null;
}

/** Receive (rank I) or ascend (II, III) a piece of her realm's regalia. Ascending keeps the piece: its temper, lock, wearer. */
export function claimRegalia(state: GameState, realmId: string, slot: RegaliaSlot): { state: GameState; gear: GearInstance } | null {
  if (!REGALIA_SLOTS.includes(slot) || regaliaBlock(state, realmId, slot)) return null;
  const hall = realmHall(realmId);
  const court = getDomainCourt(realmId);
  const held = heldRegalia(state, realmId)[slot];
  const rank = rankOf(held) + 1;
  const recipe = regaliaRecipe(regaliaId(realmId, slot, rank));
  if (!hall || !recipe) return null;
  const cost = regaliaCost(state, realmId, slot, rank);
  const fresh = createGearInstance(recipe, REGALIA_RARITY[rank]);
  const gear: GearInstance = held
    ? { ...fresh, uid: held.uid, temperLevel: held.temperLevel, locked: true, createdAt: held.createdAt }
    : { ...fresh, locked: true };
  const p = courtProgress(state, realmId);
  const resources = { ...state.resources };
  if (cost.material) resources[cost.material.key] = (resources[cost.material.key] ?? 0) - cost.material.qty;
  const her = state.companions.find((c) => c.id === hall.companionId);
  return {
    gear,
    state: {
      ...state,
      stones: state.stones - cost.stones,
      resources,
      inventoryGear: held ? state.inventoryGear.map((g) => (g.uid === held.uid ? gear : g)) : [...state.inventoryGear, gear],
      domainCourts: { ...(state.domainCourts ?? {}), [realmId]: { ...p, favour: (p.favour ?? 0) - cost.favour } },
      log: appendLog(
        state.log,
        state.day,
        held ? `${her?.name ?? "She"} raised your ${held.baseName ?? held.name} to ${gear.name}.` : `${her?.name ?? "She"} granted you ${gear.name} from ${court?.courtName ?? "her treasury"}.`
      ),
    },
  };
}

/** Regalia pieces of a realm held, for the set's count shown at her treasury. */
export function regaliaHeldCount(state: GameState, realmId: string): number {
  return Object.keys(heldRegalia(state, realmId)).length;
}

// ---------- Her portraits: Easter eggs of her realm ----------
// `realmportraits/<companion>_<place id | regalia | secret>` (4:5): her at each place of her realm (the first walk
// there with her, or all three of its notes read), in her realm's regalia (all five pieces held), and one unguarded
// (every note read and everything asked). Seen whole, each is kept in the Gallery (components/ArtReveal.tsx).

export interface HallPortrait {
  key: string;
  title: string;
  /** What opens it, compactly, while it is locked. */
  hint: string;
  open: boolean;
}

export function hallPortraits(state: GameState, realmId: string): HallPortrait[] {
  const hall = realmHall(realmId);
  if (!hall) return [];
  const p = courtProgress(state, realmId);
  const walked = new Set((p.strollsTaken ?? []).map((id) => hall.strolls.find((s) => s.id === id)?.placeId));
  const allNotes = hall.places.every((pl) => notesRead(state, realmId, pl.id) >= 3);
  const allTopics = shownTopics(state, realmId).every((t) => topicHeard(state, realmId, t.id));
  return [
    ...hall.places.map((pl) => ({
      key: pl.id,
      title: pl.name,
      hint: `Walk ${pl.name.replace(/^The /, "the ")} with her`,
      open: walked.has(pl.id) || notesRead(state, realmId, pl.id) >= 3,
    })),
    { key: "regalia", title: hall.regalia.setName, hint: "All five pieces of her regalia", open: regaliaHeldCount(state, realmId) >= 5 },
    { key: "secret", title: "Unguarded", hint: "Every note read, everything asked", open: allNotes && allTopics },
    ...playKeys(hall.companionId).map((key) => ({
      key,
      title: PLAY_TITLES[`${hall.companionId}_${key}`] ?? "At Play",
      hint: key === "play" ? "Her first summit of the Concord" : key === "play2" ? "Her couple sealed in the Concord" : "Her mirror night",
      // The third (Leng Shuang): an earlier painting of her at play, kept (owner, Dec 2026), for her night at the mirror.
      open: key === "play" ? concordMet(state, hall.companionId) : key === "play2" ? !!partnerOf(state, hall.companionId) : nightSeen(state, realmId, `${hall.companionId}_mirror`),
    })),
  ];
}

/** Her playful portraits (oils, 4:3), opened by the Concord of Thrones (game/concord.ts): one for each maiden, a
 *  second for Leng Shuang once her couple is sealed, and a third (kept from an earlier brush) after her mirror night. */
export const playKeys = (companionId: string): string[] => (companionId === "lengshuang" ? ["play", "play2", "play3"] : ["play"]);
const PLAY_TITLES: Record<string, string> = {
  yunxi_play: "On the Mist Swing",
  chilian_play: "Bored of Being Feared",
  fengzhi_play: "Behind the Silk",
  xuanji_play: "The Matron Unbuttoned",
  lengshuang_play: "Under the Aurora",
  lengshuang_play2: "The Blue Bed",
  lengshuang_play3: "Waiting Up",
  fengling_play: "Off Duty",
  yemo_play: "Velvet Mischief",
  huaqing_play: "An Empress Lounging",
  xinglan_play: "On the Crescent",
  chiyue_play: "The Eclipse Throne",
};

export const portraitArtId = (companionId: string, key: string) => `${companionId}_${key}`;

// ---------- Her nights in her chambers (data/realmNights) ----------

/** The bond each night waits for; every night also waits for your first night together (her lingerie portraits). */
export const NIGHT_STAGE: Record<RealmNightSet, DomainStage> = { robe: "sworn", silk: "pact", couture: "wed", mirror: "wed", ledge: "sworn" };

export function realmNights(realmId: string): RealmNightDef[] {
  const hall = realmHall(realmId);
  return hall ? realmNightsOf(hall.companionId) : [];
}

/** Why a night is not open yet: "first" (no night together yet), "stage" (her bond), "unwritten" (the mirror night
 *  waits for her to be off the Script for good), "robe" (Chi Yue's ledge night follows her robe night), or null. */
export function nightBlock(state: GameState, realmId: string, n: RealmNightDef): "first" | "stage" | "unwritten" | "robe" | null {
  const hall = realmHall(realmId);
  const her = hall && state.companions.find((c) => c.id === hall.companionId);
  if (!her || !lingerieUnlocked(her)) return "first";
  if (!stageAtLeast(domainStage(state, realmId), NIGHT_STAGE[n.set])) return "stage";
  if (n.set === "ledge" && !nightSeen(state, realmId, `${hall.companionId}_robe`)) return "robe";
  return n.set === "mirror" && unwrittenProgress(state, hall.companionId).step < 4 ? "unwritten" : null;
}
export const nightSeen = (state: GameState, realmId: string, id: string) => (courtProgress(state, realmId).nightsSeen ?? []).includes(id);

export function unspentNights(state: GameState, realmId: string): number {
  return realmNights(realmId).filter((n) => !nightBlock(state, realmId, n) && !nightSeen(state, realmId, n.id)).length;
}

/** A night spent with her: the first time favour, Affection and trust; again, only the memory. */
export function spendNight(state: GameState, realmId: string, nightId: string, answer?: number, now = Date.now()): GameState | null {
  const hall = realmHall(realmId);
  const n = realmNights(realmId).find((x) => x.id === nightId);
  if (!hall || !n || nightBlock(state, realmId, n)) return null;
  if (nightSeen(state, realmId, nightId)) return state;
  const courts = withFavour(state, realmId, HALL_TUNING.night);
  const after = courts![realmId];
  return journal({
    ...state,
    companions: state.companions.map((c) => {
      if (c.id !== hall.companionId) return c;
      const next = { ...c, affection: clampStat(c.affection + 4), trust: clampStat(c.trust + 3) };
      next.romanceStage = computeRomanceStage(next);
      return next;
    }),
    domainCourts: {
      ...courts,
      // The ledge night: her answer to which face she wakes in (the third keeps the girl's).
      [realmId]: { ...after, nightsSeen: [...(after.nightsSeen ?? []), nightId], ...(n.set === "ledge" && answer === 2 ? { face: "then" as const } : {}) },
    },
  }, hall.companionId, { k: "realm", kind: "night", realmId, id: nightId, answer, at: now });
}

// ---------- Her face (Chi Yue, after the ledge night) ----------

/** Chi Yue's paintings from before the grey, kept (owner, Dec 2026): after her ledge night she may wear that face, and
 *  these slots then show it (artRegistry setArtSwaps). */
export const THEN_FACE: Record<string, Record<string, string>> = {
  chiyue: {
    "boudoir/chiyue_spring_1": "boudoir/chiyue_spring_1_then",
    "boudoir/chiyue_summer_2": "boudoir/chiyue_summer_2_then",
    "walkintimate/chiyue_storm": "walkintimate/chiyue_storm_then",
    "nights/chiyue_dawn": "realmnights/chiyue_ledge_back",
    "realmnights/chiyue_robe_back": "realmnights/chiyue_ledge_front",
  },
};

/** Whether she may choose her face (her ledge night spent), and which she wears. */
export function faceOf(state: GameState, realmId: string): "now" | "then" | null {
  const hall = realmHall(realmId);
  if (!hall || !THEN_FACE[hall.companionId] || !nightSeen(state, realmId, `${hall.companionId}_ledge`)) return null;
  return courtProgress(state, realmId).face === "then" ? "then" : "now";
}

export function setFace(state: GameState, realmId: string, face: "now" | "then"): GameState | null {
  if (!faceOf(state, realmId)) return null;
  const p = courtProgress(state, realmId);
  return { ...state, domainCourts: { ...state.domainCourts, [realmId]: { ...p, face: face === "then" ? "then" : undefined } } };
}

/** The slots to show in their earlier paintings, for every maiden wearing her face from before. */
export function faceSwaps(state: GameState): Record<string, string> {
  const out: Record<string, string> = {};
  for (const h of REALM_HALLS) if (THEN_FACE[h.companionId] && faceOf(state, h.realmId) === "then") Object.assign(out, THEN_FACE[h.companionId]);
  return out;
}

// ---------- What waits in her hall (the Realms tab, its badge and the hall's doors) ----------

export interface HallWaiting {
  /** Her realm's tribute lies before the throne, unclaimed. */
  tribute: boolean;
  petition: boolean;
  /** Court can be held again (hourly: shown on her card, not counted in the tab's badge). */
  court: boolean;
  topics: number;
  nights: number;
  notes: number;
  /** A stroll is ready (like court: routine, not counted). */
  stroll: boolean;
  /** Regalia ranks you could take now. */
  regalia: number;
  /** Her thread is ready for its next step (the Throne Room). */
  thread?: boolean;
}

/** What waits in her hall, wherever you stand (null: no hall, or her realm isn't yours). */
export function hallWaiting(state: GameState, realmId: string, now: number): HallWaiting | null {
  if (!realmHall(realmId) || !domainStage(state, realmId)) return null;
  const p = courtProgress(state, realmId);
  // Regalia can only be taken in her hall: judge it as if you stood there.
  const there = state.currentLocationId === realmId && !state.activeTravel ? state : { ...state, currentLocationId: realmId, activeTravel: null };
  return {
    tribute: Boolean(p.pendingCourt),
    petition: Boolean(p.openPetition),
    court: courtReadyIn(state, realmId, now) === 0 && !p.openPetition,
    topics: unheardTopics(state, realmId),
    nights: unspentNights(state, realmId),
    notes: unreadNotes(state, realmId),
    stroll: strollReadyIn(state, realmId, now) === 0,
    regalia: REGALIA_SLOTS.filter((s) => !regaliaBlock(there, realmId, s)).length,
    thread: hallThreadReady(state, realmId, now),
  };
}

/** Her thread waits for its next step. */
export function hallThreadReady(state: GameState, realmId: string, now: number): boolean {
  const id = getDomainCourt(realmId)?.companionId;
  const her = id ? state.companions.find((c) => c.id === id) : undefined;
  return Boolean(her && unwrittenReady(state, her, now) !== null);
}

/** Something new in her hall (not the hourly court or stroll): her card's mark and the Realms tab's badge. */
export function hallHasNews(w: HallWaiting | null): boolean {
  return Boolean(w && (w.tribute || w.petition || w.topics > 0 || w.nights > 0 || w.notes > 0 || w.regalia > 0 || w.thread));
}

/**
 * Going to her from the Realms tab: her escort carries you to her realm at once (a journey you'd otherwise walk or
 * fly, World › Map), so her court, strolls and treasury are open to you. Null when her realm isn't yours.
 */
export function journeyToRealm(state: GameState, realmId: string): GameState | null {
  if (!getDomainCourt(realmId) || !domainStage(state, realmId)) return null;
  if (state.currentLocationId === realmId && !state.activeTravel) return state;
  const name = REALM_TARGETS.find((r) => r.id === realmId)?.name ?? realmId;
  return { ...state, currentLocationId: realmId, activeTravel: null, log: appendLog(state.log, state.day, `Carried by her escort to ${name}.`) };
}
