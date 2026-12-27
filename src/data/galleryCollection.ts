// The Gallery as a collection (components/archive/CollectionAlbum.tsx): every painting is a card, every companion an
// album, and the share you have seen gives you a collector's rank. Counts only pictures that exist (a painting not yet
// made is not a card yet), so the totals grow as new art arrives.
import type { LoreArchiveEntry } from "./loreArchive";
import { realmHallOf } from "./realmHalls";

const realmOf = (id: string) => realmHallOf(id)?.realmId;

/** The kinds of card, in the order the Collection lists them: the Gallery's sections, by their entries' subCategory. */
export const CARD_KINDS: { sub: string; label: string; glyph: string }[] = [
  { sub: "Companion Portraits & Attire", label: "Portraits", glyph: "像" },
  { sub: "Boudoir", label: "Boudoir", glyph: "閨" },
  { sub: "Milestone Event Scenes", label: "Bond scenes", glyph: "緣" },
  { sub: "Tales", label: "Talks & tales", glyph: "話" },
  { sub: "Book Illustrations", label: "Books", glyph: "書" },
  { sub: "The Spirit Walk", label: "The Walk", glyph: "行" },
  { sub: "Weddings", label: "Weddings", glyph: "囍" },
  { sub: "Dreams Come True", label: "Dreams", glyph: "夢" },
  { sub: "The Concord", label: "The Concord", glyph: "合" },
  { sub: "Entwined Fates", label: "Entwined", glyph: "雙" },
  { sub: "Her Realm", label: "Her realm", glyph: "域" },
  { sub: "The Unwritten", label: "The Unwritten", glyph: "破" },
  { sub: "The Seasons", label: "Seasons", glyph: "季" },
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
  /** How more of it is found: a compact line (never what the painting shows), and where to go. */
  find: string;
  go?: { tab: string; sub?: string };
}
export interface Album {
  id: string;
  sets: AlbumSet[];
  seen: number;
  total: number;
}

const SET_LABEL: Record<string, string> = {
  "Companion Portraits & Attire": "Portraits",
  Boudoir: "Boudoir",
  "Milestone Event Scenes": "Bond scenes",
  Weddings: "Wedding",
  "Dreams Come True": "Dream",
  "Book Illustrations": "Book",
  "The Spirit Walk": "Walk",
};

/**
 * How each kind of set is filled, by the entry's key (`art_<key>_<companion id>`; `art_comp_` is her portraits):
 * where it happens, told by stage and place, never by what the painting shows.
 */
function findOf(key: string, c: { id: string; gender?: string; staysInDomain?: boolean }): { find: string; go?: AlbumSet["go"] } {
  const her = c.gender === "male" ? "his" : "her";
  const bond = c.gender === "male" ? "Brotherhood" : "Affection";
  const page = c.staysInDomain ? { tab: "sovereigns", sub: `page:${c.id}` } : { tab: "companions", sub: `page:${c.id}` };
  const realmId = realmOf(c.id);
  const hall = c.staysInDomain && realmId ? { tab: "sovereigns", sub: `court:${realmId}` } : page;
  switch (key) {
    case "comp":
      return { find: `${bond}, Trust, the seasons, ${her} wardrobe`, go: page };
    case "boudoir":
      return { find: "Your nights together, the seasons", go: page };
    case "bond":
      return { find: `As Trust and ${bond} rise`, go: page };
    case "talk":
      return { find: `Each new talk with ${c.gender === "male" ? "him" : "her"}`, go: page };
    case "tale":
      return { find: `Each chapter of ${her} tale`, go: page };
    case "book":
      return { find: `Reading ${her} book; tap each new plate`, go: page };
    case "walk":
      return { find: "Walking the Spirit Walk together", go: { tab: "cultivate", sub: "walk" } };
    case "realm":
      return { find: "Strolls, notes and regalia in her realm", go: hall };
    case "realmnight":
      return { find: "Her Chambers, after your first night", go: hall };
    case "unwritten":
      return { find: `${c.gender === "male" ? "His" : "Her"} thread turning, the Unwritten`, go: page };
    case "lantern":
      return { find: "The Lantern Festival, the week it is hers" };
    case "wed":
      return { find: "Once you wed her", go: page };
    case "dream":
      return { find: "Each step of her dream", go: page };
    default:
      return { find: "Found as your story unfolds", go: page };
  }
}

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
    const kind = e.id.startsWith("art_comp_") ? "comp" : e.id.slice(4, e.id.length - id.length - 1);
    a.sets.push({ key: e.id, label, cards, total, ...findOf(kind, e.companionRef) });
    a.seen += cards.length;
    a.total += total;
    out.set(id, a);
  }
  return out;
}
