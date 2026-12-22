// The Gallery as a collection (components/archive/CollectionAlbum.tsx): every painting is a card, every companion an
// album, and the share you have seen gives you a collector's rank. Counts only pictures that exist (a painting not yet
// made is not a card yet), so the totals grow as new art arrives.
import type { LoreArchiveEntry } from "./loreArchive";

/** The kinds of card, in the order the Collection lists them: the Gallery's sections, by their entries' subCategory. */
export const CARD_KINDS: { sub: string; label: string; glyph: string }[] = [
  { sub: "Companion Portraits & Attire", label: "Portraits", glyph: "像" },
  { sub: "Milestone Event Scenes", label: "Bond scenes", glyph: "緣" },
  { sub: "Tales", label: "Talks & tales", glyph: "話" },
  { sub: "Book Illustrations", label: "Books", glyph: "書" },
  { sub: "The Spirit Walk", label: "The Walk", glyph: "行" },
  { sub: "Weddings", label: "Weddings", glyph: "囍" },
  { sub: "Dreams Come True", label: "Dreams", glyph: "夢" },
  { sub: "The Concord", label: "The Concord", glyph: "合" },
  { sub: "Story Paintings", label: "Story", glyph: "史" },
  { sub: "Sect & Nine Provinces Vistas", label: "Vistas", glyph: "景" },
  { sub: "Sect Architecture & Restoration", label: "Architecture", glyph: "樓" },
  { sub: "Items, Alchemy & Relics", label: "Items", glyph: "寶" },
];

/** A collector's ranks, by the share of every card seen. */
export const COLLECTOR_RANKS: { at: number; title: string; glyph: string }[] = [
  { at: 0, title: "Ink Grinder", glyph: "墨" },
  { at: 0.1, title: "Scroll Keeper", glyph: "卷" },
  { at: 0.25, title: "Collector of Plates", glyph: "藏" },
  { at: 0.5, title: "Curator of the Pavilion", glyph: "館" },
  { at: 0.75, title: "Master of the Gallery", glyph: "畫" },
  { at: 1, title: "Keeper of Every Painting", glyph: "全" },
];

export function collectorRank(share: number) {
  let i = 0;
  COLLECTOR_RANKS.forEach((r, k) => {
    if (share >= r.at - 1e-9) i = k;
  });
  return { rank: COLLECTOR_RANKS[i], next: COLLECTOR_RANKS[i + 1] };
}

/** Cards seen in an entry, and how many it can hold. */
export const entrySeen = (e: LoreArchiveEntry) => (e.unlocked ? e.galleryImages?.length ?? (e.imageUrl ? 1 : 0) : 0);
export const entryTotal = (e: LoreArchiveEntry) => Math.max(e.galleryTotal ?? 1, entrySeen(e));

export interface KindCount {
  sub: string;
  label: string;
  glyph: string;
  seen: number;
  total: number;
}

/** The whole collection and each kind, from the Gallery's entries. */
export function collectionCounts(entries: LoreArchiveEntry[]): { seen: number; total: number; kinds: KindCount[] } {
  const gallery = entries.filter((e) => e.category === "art_gallery");
  const kinds = CARD_KINDS.map((k) => {
    const es = gallery.filter((e) => e.subCategory === k.sub);
    return { ...k, seen: es.reduce((n, e) => n + entrySeen(e), 0), total: es.reduce((n, e) => n + entryTotal(e), 0) };
  }).filter((k) => k.total > 0);
  return { seen: kinds.reduce((n, k) => n + k.seen, 0), total: kinds.reduce((n, k) => n + k.total, 0), kinds };
}

/** One set in a companion's album: its cards seen (with pictures) and how many more wait. */
export interface AlbumSet {
  key: string;
  label: string;
  cards: { url: string; label: string }[];
  total: number;
}
export interface Album {
  id: string;
  sets: AlbumSet[];
  seen: number;
  total: number;
}

const SET_LABEL: Record<string, string> = {
  "Companion Portraits & Attire": "Portraits",
  "Milestone Event Scenes": "Bond scenes",
  Weddings: "Wedding",
  "Dreams Come True": "Dream",
  "Book Illustrations": "Book",
  "The Spirit Walk": "Walk",
};

/** Each companion's album: every set of theirs in the Gallery (portraits, bond scenes, talks, tale, book, walk, wedding, dream). */
export function companionAlbums(entries: LoreArchiveEntry[]): Map<string, Album> {
  const out = new Map<string, Album>();
  for (const e of entries) {
    if (e.category !== "art_gallery" || !e.companionRef) continue;
    const id = e.companionRef.id;
    const total = entryTotal(e);
    if (!total) continue;
    const a = out.get(id) ?? { id, sets: [], seen: 0, total: 0 };
    const label = e.id.startsWith("art_talk_") ? "Talks" : e.id.startsWith("art_tale_") ? "Tale" : SET_LABEL[e.subCategory] ?? e.subCategory;
    const cards = e.unlocked ? (e.galleryImages ?? []).map((g) => ({ url: g.imageUrl, label: g.label })) : [];
    a.sets.push({ key: e.id, label, cards, total });
    a.seen += cards.length;
    a.total += total;
    out.set(id, a);
  }
  return out;
}
