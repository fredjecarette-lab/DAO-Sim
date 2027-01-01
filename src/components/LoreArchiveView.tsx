import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LORE_CATEGORY_META,
  LoreArchiveEntry,
  LoreCategoryId,
  buildLoreArchiveEntries,
  hasMetCompanion,
} from "../data/loreArchive";
import { AlbumShelf, CollectionPanel } from "./archive/CollectionAlbum";
import { CARD_KINDS, collectionCounts } from "../data/galleryCollection";
import { compendiumCount, getCompendiumMilestones } from "../data/craftingData";
import { GameState } from "../types/game";
import { DaoImg } from "./DaoImg";
import { EmptyState, FadeSwitch, FilterChips, InkIcon, Panel, ProgressBar, ScrollHeader, Seal, Sheet, Stagger, cx, FoldToggle, HoloFoil } from "./ui";
import { ArtThumb } from "./world/parts";
import { Segmented } from "./ui/Segmented";
import { bringToTop } from "../utils/pageScroll";
import { Lightbox, LightboxPlate } from "./world/Lightbox";
import { pauseArtSeen } from "../game/artSeen";
import { faceFor, thumbFor } from "../data/artRegistry";
import { smallArt } from "../utils/smallArt";
import { ItemLink } from "./shell/ItemLink";

/** The filter chips' short names (the long ones spilled out of their pills at phone width). */
const SHORT_SUB: Record<string, string> = {
  "Companion Portraits & Attire": "Portraits",
  "Milestone Event Scenes": "Milestones",
  "Book Illustrations": "Books",
  "Dreams Come True": "Dreams",
  "Story Paintings": "Story",
  "Sect & Nine Provinces Vistas": "Vistas",
  "Items, Alchemy & Relics": "Items",
  "Sect Architecture & Restoration": "Halls",
  "The Unwritten": "Unwritten",
  "The Seasons": "Seasons",
  "The Concord": "Concord",
  "Entwined Fates": "Entwined",
  "The Spirit Walk": "Spirit Walk",
  "Factions & Histories": "Factions",
  "Forged Spirit Artifacts": "Artifacts",
  "Gatherer's Notes": "Gatherers",
  "Heavenly Cultivation Ladder": "Cultivation",
  "Nine-Provinces Raw Materials": "Materials",
  "Nine-Tripod Elixirs & Incense": "Elixirs",
  "Recorded World Canon & Decrees": "Canon",
  "Runic Scrolls & Talismans": "Talismans",
  "Sacred Cultivation Manuals": "Manuals",
  "Secret Grove Alpha Beasts": "Grove beasts",
  "Sovereign Realm Antagonists": "Antagonists",
  "Sovereign Sanctuary": "Sanctuary",
  "Spirit Herb Flora": "Herbs",
  "Ten Sovereign Domains": "Domains",
  "Trade Cities": "Cities",
  "Wild Spirit Fauna": "Beasts",
  "The Heavenly Script": "The Script",
};

/** The Archive's four kinds of record, short enough to sit side by side on a phone. */
const CATEGORY_TAB: Partial<Record<LoreCategoryId, string>> = {
  companions: "Companions",
  world: "World",
  alchemy_relics: "Relics",
  chronicles: "Chronicles",
};

const TAB_ORDER: LoreCategoryId[] = ["companions", "world", "alchemy_relics", "chronicles", "bestiary", "art_gallery"];
/** A kind's name: the Gallery's own card names first (the hub and its sections say the same thing). */
const subLabel = (sub: string) =>
  CARD_KINDS.find((k) => k.sub === sub)?.label ??
  SHORT_SUB[sub] ??
  // The Bestiary's kinds are all hunting grounds: the ground's own name is enough ("Bamboo Hollows").
  sub.replace(/^Hunting grounds · /, "").replace(/^The /, "");

/** How each kind of painting is laid out in the Gallery (2 across on a phone; books tall, items small). */
const DEFAULT_LOOK = { grid: "grid grid-cols-2 gap-2", aspect: "aspect-[4/5]", top: true };
const GALLERY_LOOK: Record<string, { grid: string; aspect: string; top?: boolean }> = {
  "Milestone Event Scenes": { grid: "grid grid-cols-2 gap-2", aspect: "aspect-video" },
  Tales: { grid: "grid grid-cols-2 gap-2", aspect: "aspect-video" },
  "The Spirit Walk": { grid: "grid grid-cols-2 gap-2", aspect: "aspect-video" },
  "Story Paintings": { grid: "grid grid-cols-2 gap-2", aspect: "aspect-video" },
  "Sect Architecture & Restoration": { grid: "grid grid-cols-2 gap-2", aspect: "aspect-video" },
  "Sect & Nine Provinces Vistas": { grid: "grid grid-cols-2 gap-2", aspect: "aspect-[16/10]" },
  "The Concord": { grid: "grid grid-cols-2 gap-2", aspect: "aspect-[4/3]" },
  "Entwined Fates": { grid: "grid grid-cols-2 gap-2", aspect: "aspect-[4/3]" },
  "Book Illustrations": { grid: "grid grid-cols-3 gap-2", aspect: "aspect-[9/16]" },
  "Items, Alchemy & Relics": { grid: "grid grid-cols-3 gap-2", aspect: "aspect-square" },
  "The Unwritten": { grid: "grid grid-cols-2 gap-2", aspect: "aspect-[3/4]", top: true },
};

/** A tile shows the painting's tile copy (432 px short side) or the portrait's small copy; the lightbox opens the original. */
const tileArt = (url: string) => smallArt(thumbFor(url)) ?? url;
/** A 48 px row medal: the icon copy where the picture has one (a region's painting came in its 1080 px copy). */
const rowArt = (url: string) => { const face = faceFor(url); return face !== url ? face : tileArt(url); };

interface LoreArchiveViewProps {
  game: GameState;
  initialCategory?: LoreCategoryId;
  /** Only offer these categories (the Archive Pavilion splits Archive, Bestiary and Gallery into tabs). */
  categories?: LoreCategoryId[];
  /** Hide the compendium-mastery header (the Journal shows it once). */
  hideHeader?: boolean;
  onOpenCompanionChat?: (companionId: string) => void;
}

/** One illustrated plate tile (gallery grids and entry folios). */
/** A plate not yet seen in the game: a blank sheet that fills in once you have seen it (Session 7). */
const LockedTile: React.FC<{ aspect: string; count: number; className?: string }> = ({ aspect, count, className }) => (
  <div className={cx("block overflow-hidden rounded-lg border border-dashed border-ink-2/25 bg-paper-3/60", className)}>
    <span className={cx("relative grid w-full place-items-center", aspect)}>
      <span className="font-heading text-[22px] text-ink-3/60" aria-hidden="true">?</span>
    </span>
    <span className="block px-2 py-1.5 text-[11px] font-semibold text-ink-3">
      {count === 1 ? "1 more to discover" : `${count} more to discover`}
    </span>
  </div>
);

const PlateTile: React.FC<{
  src: string;
  alt: string;
  title: string;
  sub?: string;
  aspect: string;
  filter?: string;
  top?: boolean;
  /** A cut-out: shown whole, not cropped to fill. */
  contain?: boolean;
  className?: string;
  onOpen: () => void;
}> = ({ src, alt, title, sub, aspect, filter, top, contain, className, onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    className={cx(
      // A column from the top: a button centres what it holds, so a tile stretched to its row's height had an empty band
      // above the painting (owner, Dec 2026).
      "pressable group flex flex-col justify-start overflow-hidden rounded-lg border border-ink-2/20 bg-paper-4 text-left hover:border-gold",
      className
    )}
  >
    <span className={cx("relative block w-full shrink-0 overflow-hidden bg-[#18191e]", aspect)}>
      <DaoImg
        noFade
        src={tileArt(src)}
        alt={alt}
        style={filter ? { filter } : undefined}
        className={cx(
          "h-full w-full transition-transform duration-300 group-hover:scale-[1.04]",
          contain ? "object-contain p-2" : "object-cover",
          top && !contain && "object-top"
        )}
      />
      <HoloFoil url={src} />
    </span>
    <span className="block px-2 py-1.5">
      <span className="block truncate text-[12px] font-semibold text-ink">{title}</span>
      {sub && <span className="block truncate text-[10.5px] text-ink-3">{sub}</span>}
    </span>
  </button>
);

export const LoreArchiveView: React.FC<LoreArchiveViewProps> = ({
  game,
  initialCategory,
  categories,
  hideHeader = false,
  onOpenCompanionChat,
}) => {
  const categoryList = useMemo(
    () =>
      LORE_CATEGORY_META.filter((c) => !categories || categories.includes(c.id)).sort(
        (a, b) => TAB_ORDER.indexOf(a.id) - TAB_ORDER.indexOf(b.id)
      ),
    [categories]
  );
  const [activeCategory, setActiveCategory] = useState<LoreCategoryId>(
    initialCategory ?? categoryList.find((c) => c.id === "companions")?.id ?? categoryList[0]?.id ?? "companions"
  );
  const [subFilter, setSubFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ plates: LightboxPlate[]; index: number } | null>(null);

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
      setSubFilter("ALL");
      setSelectedEntryId(null);
    }
  }, [initialCategory]);

  // The game state changes every second; rebuilding every record (and re-rendering an open bio while its
  // pictures load) each tick made the detail sheet stutter. Take a snapshot when the Archive opens, when
  // the shelf changes and when a record closes; reading a record never needs live numbers.
  const gameRef = useRef(game);
  gameRef.current = game;
  const [snapshot, setSnapshot] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const allEntries = useMemo(() => buildLoreArchiveEntries(gameRef.current), [snapshot, activeCategory]);
  useEffect(() => {
    if (selectedEntryId === null) setSnapshot((n) => n + 1);
  }, [selectedEntryId]);
  // Browsing the archive never counts as seeing a picture (game/artSeen.ts).
  useEffect(() => {
    pauseArtSeen(true);
    return () => pauseArtSeen(false);
  }, []);
  const milestone = getCompendiumMilestones(compendiumCount(game.discoveredIds));

  const categoryEntries = useMemo(
    () => allEntries.filter((e) => e.category === activeCategory),
    [allEntries, activeCategory]
  );

  const subCategories = useMemo(() => {
    const set = new Set<string>();
    for (const e of categoryEntries) set.add(e.subCategory);
    return ["ALL", ...Array.from(set)];
  }, [categoryEntries]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categoryEntries.filter((e) => {
      if (subFilter !== "ALL" && e.subCategory !== subFilter) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.subtitle.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.loreText.toLowerCase().includes(q) ||
        e.regionOrOrigin.toLowerCase().includes(q)
      );
    });
  }, [categoryEntries, subFilter, searchQuery]);

  // The detail sheet keeps showing the last entry while it animates closed.
  const selectedEntry = selectedEntryId ? allEntries.find((e) => e.id === selectedEntryId) ?? null : null;
  const lastEntry = useRef<LoreArchiveEntry | null>(null);
  if (selectedEntry) lastEntry.current = selectedEntry;
  const sheetEntry = selectedEntry ?? lastEntry.current;

  const unlockedInCategory = categoryEntries.filter((e) => e.unlocked).length;

  // Flattened plates list for the currently filtered Art Gallery view so Lightbox arrows browse everything smoothly
  const galleryAllPlates = useMemo<LightboxPlate[]>(() => {
    if (activeCategory !== "art_gallery") return [];
    const out: LightboxPlate[] = [];
    for (const entry of filteredEntries) {
      if (!entry.unlocked) continue;
      const plates = entry.galleryImages?.length
        ? entry.galleryImages
        : entry.imageUrl
        ? [{ label: entry.title, imageUrl: entry.imageUrl, caption: entry.subtitle }]
        : [];
      for (const p of plates) {
        out.push({
          title:
            entry.subCategory === "Companion Portraits & Attire" || entry.subCategory === "Boudoir"
              ? `${entry.title} · ${p.label}`
              : p.label || entry.title,
          subtitle: p.caption ?? entry.subtitle,
          imageUrl: p.imageUrl,
          imageFilter: p.imageFilter ?? entry.imageFilter,
        });
      }
    }
    return out;
  }, [activeCategory, filteredEntries]);

  const openPlateInGalleryLightbox = (imageUrl: string, titleHint?: string) => {
    const idx = galleryAllPlates.findIndex(
      (p) => p.imageUrl === imageUrl && (!titleHint || p.title === titleHint)
    );
    if (idx >= 0) {
      setLightbox({ plates: galleryAllPlates, index: idx });
    } else if (galleryAllPlates.length > 0) {
      setLightbox({ plates: galleryAllPlates, index: 0 });
    }
  };

  const openEntryLightbox = (entry: LoreArchiveEntry, startIndex = 0) => {
    const plates: LightboxPlate[] = entry.galleryImages?.length
      ? entry.galleryImages.map((g) => ({
          title: `${entry.title} · ${g.label}`,
          subtitle: g.caption ?? entry.subtitle,
          imageUrl: g.imageUrl,
          imageFilter: g.imageFilter ?? entry.imageFilter,
        }))
      : entry.imageUrl
      ? [
          {
            title: entry.title,
            subtitle: entry.subtitle,
            imageUrl: entry.imageUrl,
            imageFilter: entry.imageFilter,
          },
        ]
      : [];
    if (plates.length > 0) {
      setLightbox({
        plates,
        index: Math.max(0, Math.min(plates.length - 1, startIndex)),
      });
    }
  };

  // The Gallery, one kind at a time: the hub (kinds and albums) until a kind is picked or a search is typed.
  const galleryKinds = useMemo(() => {
    const by = new Map<string, LoreArchiveEntry[]>();
    for (const e of filteredEntries) {
      const list = by.get(e.subCategory) ?? [];
      list.push(e);
      by.set(e.subCategory, list);
    }
    return by;
  }, [filteredEntries]);

  const gallerySection = (sub: string, entries: LoreArchiveEntry[]) => {
    if (entries.length === 0) return null;
    if (sub === "Companion Portraits & Attire" || sub === "Boudoir") return portraitFolios(entries, sub);
    const look = GALLERY_LOOK[sub] ?? DEFAULT_LOOK;
    const unlocked = entries.filter((e) => e.unlocked);
    const { seen, total } = collectionCounts(entries); // paintings, as the hub counts them
    return (
      <Panel key={sub}>
        <ScrollHeader title={subLabel(sub)} meta={total ? `${seen}/${total}` : undefined} />
        <Stagger className={look.grid}>
          {unlocked.map((entry) =>
            entry.imageUrl ? (
              <PlateTile
                key={entry.id}
                src={entry.imageUrl}
                alt={entry.title}
                title={entry.title}
                sub={entry.subtitle}
                aspect={look.aspect}
                filter={entry.imageFilter}
                top={look.top}
                onOpen={() =>
                  (entry.galleryImages?.length ?? 0) > 1
                    ? openEntryLightbox(entry)
                    : openPlateInGalleryLightbox(entry.imageUrl!, entry.galleryImages?.[0]?.label || entry.title)
                }
              />
            ) : null
          )}
          {unlocked.length < entries.length && <LockedTile key="locked" aspect={look.aspect} count={entries.length - unlocked.length} />}
        </Stagger>
      </Panel>
    );
  };

  const portraitFolios = (entries: LoreArchiveEntry[], sub: string) => {
    const shown = entries.filter((e) => e.unlocked);
    // None seen yet: the kind still says so, with what waits to be found (it was a blank page).
    if (shown.length === 0) {
      const { total } = collectionCounts(entries);
      return (
        <Panel key={`folios_${sub}`}>
          <ScrollHeader title={subLabel(sub)} meta={total ? `0/${total}` : undefined} />
          <p className="mb-3 text-[12.5px] text-ink-3">None seen yet</p>
          <LockedTile aspect="aspect-[3/4]" count={total || entries.length} className="w-[112px]" />
        </Panel>
      );
    }
    return (
      <Panel key={`folios_${sub}`}>
        <ScrollHeader title={subLabel(sub)} meta={`${shown.length} ${shown.length === 1 ? "character" : "characters"}`} />
        <ul className="divide-y divide-[color:var(--hairline)]">
          {shown.map((entry) => {
            const plates = entry.galleryImages ?? [];
            return (
              <li key={entry.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-baseline gap-2">
                  <span className="min-w-0 flex-1 truncate font-heading text-[14.5px] font-extrabold text-ink">{entry.title}</span>
                  <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">
                    {plates.length}/{entry.galleryTotal ?? plates.length}
                  </span>
                </div>
                <div className="no-scrollbar smooth-scroll -mx-1 mt-2 flex snap-x gap-2 overflow-x-auto px-1 pb-0.5">
                  {plates.map((plate, pIdx) => (
                    <PlateTile
                      key={`${entry.id}_${pIdx}`}
                      src={plate.imageUrl}
                      alt={`${entry.title}: ${plate.label}`}
                      title={plate.label}
                      aspect="aspect-[3/4]"
                      top
                      className="w-[112px] shrink-0 snap-start"
                      onOpen={() => openPlateInGalleryLightbox(plate.imageUrl, `${entry.title} · ${plate.label}`)}
                    />
                  ))}
                  {(entry.galleryTotal ?? 0) > plates.length && (
                    <LockedTile aspect="aspect-[3/4]" count={(entry.galleryTotal ?? 0) - plates.length} className="w-[112px] shrink-0 snap-start" />
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Panel>
    );
  };

  // Records grouped by their kind (a header per group) while nothing narrows the list.
  const recordGroups = useMemo(() => {
    const groups: { sub: string; entries: LoreArchiveEntry[] }[] = [];
    for (const e of filteredEntries) {
      const g = groups.find((x) => x.sub === e.subCategory);
      if (g) g.entries.push(e);
      else groups.push({ sub: e.subCategory, entries: [e] });
    }
    return groups;
  }, [filteredEntries]);

  const catIndex = Math.max(0, categoryList.findIndex((c) => c.id === activeCategory));
  const toolbarRef = useRef<HTMLDivElement>(null);
  const pickCategory = (id: LoreCategoryId) => {
    setActiveCategory(id);
    setSubFilter("ALL");
    setSearchQuery("");
    setSelectedEntryId(null);
  };
  const pickSub = (sub: string) => {
    setSubFilter(sub);
    setSelectedEntryId(null);
    setFilterOpen(false);
    // The chosen kind opens under the toolbar, not wherever the hub had been scrolled to.
    requestAnimationFrame(() => bringToTop(toolbarRef.current));
  };

  const isGallery = activeCategory === "art_gallery";
  const searching = searchQuery.trim().length > 0;
  const galleryHub = isGallery && subFilter === "ALL" && !searching;
  const subCounts = (sub: string) => {
    const es = categoryEntries.filter((e) => e.subCategory === sub);
    return { got: es.filter((e) => e.unlocked).length, all: es.length };
  };

  const recordRow = (entry: LoreArchiveEntry) => (
    <li key={entry.id}>
      <button
        type="button"
        onClick={() => setSelectedEntryId(entry.id)}
        className={cx("pressable flex min-h-[64px] w-full items-center gap-3 py-2.5 text-left", !entry.unlocked && "opacity-70")}
      >
        {entry.imageUrl && entry.cutout ? (
          // A cut-out stands free on the page, no frame behind it (owner, Dec 2026: grove beasts looked uncut in their box).
          <span className={cx("relative grid h-12 w-12 shrink-0 place-items-center", !entry.unlocked && "grayscale")}>
            <DaoImg
              src={rowArt(entry.imageUrl)}
              alt=""
              style={entry.imageFilter ? { filter: entry.imageFilter } : undefined}
              className="h-[112%] w-[112%] max-w-none object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
              fallback={<Seal glyph="錄" tone="muted" size={40} />}
            />
          </span>
        ) : entry.imageUrl ? (
          <ArtThumb
            src={rowArt(entry.imageUrl)}
            alt=""
            style={entry.imageFilter ? { filter: entry.imageFilter } : undefined}
            className={cx("h-12 w-12 shrink-0", !entry.unlocked && "grayscale")}
            imgClassName="object-top"
          />
        ) : (
          <Seal glyph="錄" tone="muted" size={48} />
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate font-heading text-[14px] font-extrabold leading-snug text-ink">{entry.title}</span>
          <span className="block truncate text-[11.5px] font-medium leading-snug text-[#8a6418]">{entry.subtitle}</span>
          <span className="line-clamp-2 text-[11.5px] leading-snug text-ink-3">{entry.summary}</span>
        </span>
        {!entry.unlocked && (
          <span className="shrink-0 text-ink-3">
            <InkIcon name="lock" size={16} />
          </span>
        )}
      </button>
    </li>
  );

  return (
    // data-no-art-seen: browsing the archive never counts as having seen a picture (game/artSeen.ts).
    <div className="space-y-4" data-no-art-seen>
      {/* One toolbar: the kind of record (when there are several), search and a filter. No banners, no wheel. */}
      <div ref={toolbarRef}>
      <Panel padding="sm" className="space-y-2.5">
        {categoryList.length > 1 && (
          <Segmented
            label="Records"
            value={activeCategory}
            onChange={pickCategory}
            options={categoryList.map((c) => ({ id: c.id, label: CATEGORY_TAB[c.id] ?? c.shortLabel }))}
          />
        )}
        <div className="flex items-center gap-2">
          <label className="relative block min-w-0 flex-1">
            <span className="sr-only">Search the archive</span>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3">
              <InkIcon name="archive" size={15} />
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isGallery ? "Search paintings" : "Search records"}
              className="dao-input min-h-[44px] w-full rounded-lg pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-3"
            />
          </label>
          {/* The Archive's folds already group its records; the filter is for the Gallery's and Bestiary's many kinds. */}
          {subCategories.length > 2 && (isGallery || activeCategory === "bestiary") && (
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              aria-label="Filter"
              className={cx(
                "pressable inline-flex min-h-[44px] max-w-[46%] shrink-0 items-center gap-1 rounded-lg border px-3 text-[12.5px] font-semibold",
                subFilter === "ALL" ? "border-ink-2/20 bg-paper-4 text-ink-2" : "border-gold/60 bg-gold/10 text-ink"
              )}
            >
              <span className="truncate">{subFilter === "ALL" ? "Filter" : subLabel(subFilter)}</span>
              <InkIcon name="chevronRight" size={13} className="shrink-0 rotate-90 text-ink-3" />
            </button>
          )}
        </div>
        {!isGallery && !hideHeader && (
          <div className="flex items-center gap-2 text-[11.5px] tabular-nums text-ink-3">
            <span className="shrink-0 font-semibold text-ink-2">
              {unlockedInCategory}/{categoryEntries.length} recorded
            </span>
            <ProgressBar tone="gold" size="sm" value={categoryEntries.length ? unlockedInCategory / categoryEntries.length : 0} label="Recorded" className="min-w-0 flex-1" />
            <span className="shrink-0 font-semibold text-jade">+{Math.round((milestone.powerMult - 1) * 100)}% Power &amp; Qi</span>
          </div>
        )}
      </Panel>
      </div>

      <FadeSwitch switchKey={`${activeCategory}|${subFilter}`} index={catIndex} className="space-y-4">
        {isGallery ? (
          galleryHub ? (
            <>
              <CollectionPanel entries={categoryEntries} onPickKind={pickSub} />
              <AlbumShelf
                entries={categoryEntries}
                companions={gameRef.current.companions}
                met={(c) => hasMetCompanion(gameRef.current, c)}
                onOpenPlates={(plates, index) => setLightbox({ plates, index })}
              />
            </>
          ) : (
            <>
              {subFilter !== "ALL" && (
                <button type="button" onClick={() => pickSub("ALL")} className="pressable inline-flex min-h-[44px] items-center gap-1 text-[13px] font-semibold cta-link text-vermilion">
                  ‹ All paintings
                </button>
              )}
              {filteredEntries.length === 0 ? (
                <Panel>
                  <EmptyState glyph="畫" title="No paintings found" />
                </Panel>
              ) : (
                Array.from(galleryKinds.entries()).map(([sub, es]) => gallerySection(sub, es))
              )}
            </>
          )
        ) : (
          <Panel padding="sm">
            {filteredEntries.length === 0 ? (
              <EmptyState glyph="錄" title="No records found" />
            ) : subFilter === "ALL" && !searching && recordGroups.length > 1 ? (
              <div className="space-y-4">
                {recordGroups.map((g) => {
                  const got = g.entries.filter((e) => e.unlocked).length;
                  // Every group folds; a finished one starts folded (owner, Dec 2026), so what is left to find leads.
                  return (
                    <details key={`${activeCategory}_${g.sub}`} className="group" open={got < g.entries.length}>
                      <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center gap-2 border-b border-[color:var(--hairline)] pb-1.5 pt-1 [&::-webkit-details-marker]:hidden">
                        <h4 className="min-w-0 flex-1 truncate text-[11px] font-bold uppercase tracking-[0.1em] text-[#8a6418]">{subLabel(g.sub)}</h4>
                        <span className={cx("shrink-0 text-[11px] tabular-nums", got === g.entries.length ? "font-semibold text-jade" : "text-ink-3")}>
                          {got}/{g.entries.length}
                        </span>
                        <FoldToggle open={false} className="h-6 w-6 group-open:rotate-180" />
                      </summary>
                      <ul className="divide-y divide-[color:var(--hairline)]">{g.entries.map(recordRow)}</ul>
                    </details>
                  );
                })}
              </div>
            ) : (
              <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                {filteredEntries.map(recordRow)}
              </Stagger>
            )}
          </Panel>
        )}
      </FadeSwitch>

      <Sheet open={filterOpen} onClose={() => setFilterOpen(false)} title="Filter">
        <ul className="divide-y divide-[color:var(--hairline)]">
          {subCategories.map((sub) => {
            const on = sub === subFilter;
            const n = sub === "ALL" ? null : subCounts(sub);
            return (
              <li key={sub}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickSub(sub)}
                  className="pressable flex min-h-[52px] w-full items-center gap-3 py-2 text-left"
                >
                  <span className={cx("min-w-0 flex-1 truncate text-[13.5px] font-semibold", on ? "text-gold" : "text-ink")}>
                    {sub === "ALL" ? "All" : subLabel(sub)}
                  </span>
                  {n && <span className="shrink-0 text-[12px] tabular-nums text-ink-3">{n.got}/{n.all}</span>}
                  <span aria-hidden className={cx("w-4 shrink-0 text-[13px] font-bold text-gold", !on && "invisible")}>✓</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Sheet>

      {/* Record detail */}
      <Sheet
        open={Boolean(selectedEntry)}
        onClose={() => setSelectedEntryId(null)}
        title={sheetEntry?.title ?? ""}
        subtitle={sheetEntry?.subtitle}
        leading={
          sheetEntry ? (
            <Seal glyph={sheetEntry.unlocked ? "錄" : "秘"} tone={sheetEntry.unlocked ? "jade" : "muted"} size={30} />
          ) : undefined
        }
      >
        {sheetEntry && (
          <div className="space-y-4">
            {sheetEntry.imageUrl && (
              <button
                type="button"
                onClick={() => openEntryLightbox(sheetEntry, 0)}
                aria-label={`Enlarge artwork: ${sheetEntry.title}`}
                className={cx(
                  "pressable relative block w-full overflow-hidden rounded-lg border border-ink-2/20",
                  sheetEntry.cutout ? "h-60 bg-paper-3" : "h-56 bg-[#18191e]"
                )}
              >
                {sheetEntry.cutout && (
                  // A cut-out stands whole in a soft glow, as on the hunting grounds (owner: creatures were cropped).
                  <span
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(185,140,60,0.22), transparent 70%)" }}
                  />
                )}
                {sheetEntry.cutout ? (
                  <DaoImg
                    src={sheetEntry.imageUrl}
                    alt={sheetEntry.title}
                    style={sheetEntry.imageFilter ? { filter: sheetEntry.imageFilter } : undefined}
                    className="relative h-full w-full object-contain p-3 drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)]"
                  />
                ) : (
                  <BannerArt key={sheetEntry.imageUrl} src={sheetEntry.imageUrl} alt={sheetEntry.title} filter={sheetEntry.imageFilter} />
                )}
                <span className="absolute bottom-2 right-2 rounded-full bg-[#16171c]/70 px-2.5 py-1 text-[11px] font-semibold text-[#fbfaf6]">
                  Tap to enlarge
                </span>
              </button>
            )}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#8a6418]">
                {subLabel(sheetEntry.subCategory) === sheetEntry.regionOrOrigin.replace(/^The /, "")
                  ? sheetEntry.regionOrOrigin
                  : `${subLabel(sheetEntry.subCategory)} · ${sheetEntry.regionOrOrigin}`}
              </div>
              <div className="mt-0.5 text-[12.5px] font-semibold tabular-nums text-jade">{sheetEntry.threatOrTier}</div>
            </div>
            {!sheetEntry.unlocked && (
              <p className="flex items-start gap-2 rounded-md bg-gold/10 px-3 py-2 text-[12px] leading-snug text-[#7c4d08]">
                <span className="mt-0.5 shrink-0">
                  <InkIcon name="lock" size={14} />
                </span>
                <span>
                  <b>To discover:</b> {sheetEntry.unlockHint}
                </span>
              </p>
            )}
            <p className="whitespace-pre-line text-[13.5px] leading-relaxed text-ink">{sheetEntry.loreText}</p>

            {sheetEntry.galleryImages && sheetEntry.galleryImages.length > 0 && (
              <div>
                <ScrollHeader title="Illustrations" meta={`${sheetEntry.galleryImages.length}`} level={4} />
                <div className="grid grid-cols-3 gap-2">
                  {sheetEntry.galleryImages.map((plate, idx) => (
                    <PlateTile
                      key={`${sheetEntry.id}_plate_${idx}`}
                      src={plate.imageUrl}
                      alt={plate.label}
                      title={plate.label}
                      aspect="aspect-[3/4]"
                      filter={plate.imageFilter}
                      top
                      contain={sheetEntry.cutout}
                      onOpen={() => openEntryLightbox(sheetEntry, idx)}
                    />
                  ))}
                </div>
              </div>
            )}

            {sheetEntry.traitsOrSpecs.length > 0 && (
              <div>
                <ScrollHeader title="Field notes" level={4} />
                <ul className="space-y-1 text-[12.5px] leading-snug text-ink-2">
                  {sheetEntry.traitsOrSpecs.map((spec, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {sheetEntry.spoilsItems?.length ? (
              // Each spoil is a chip you can hit with a thumb (they were 15 px text links on 17 px lines); its sheet
              // says where else to find it.
              <div className="rounded-md bg-jade/10 px-3 py-2.5 text-[12.5px] leading-snug text-jade">
                <p>
                  <b>Spoils &amp; effects</b>
                  {sheetEntry.spoilsLead && <span className="tabular-nums"> · {sheetEntry.spoilsLead}</span>}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-1.5 gap-y-2">
                  {sheetEntry.spoilsItems.map((it) => (
                    <ItemLink
                      key={it.key}
                      kind={it.kind}
                      itemKey={it.key}
                      chip
                      className="pressable tap-40 inline-flex min-h-[30px] items-center rounded-full border border-jade/35 bg-paper-4/60 px-2.5 text-[12px] font-semibold tabular-nums"
                    >
                      {it.name}
                      {it.note ? ` ${it.note}` : ""}
                    </ItemLink>
                  ))}
                </div>
              </div>
            ) : sheetEntry.spoilsOrEffects ? (
              <p className="rounded-md bg-jade/10 px-3 py-2 text-[12.5px] leading-snug text-jade">
                <b>Spoils &amp; effects:</b> <span className="tabular-nums">{sheetEntry.spoilsOrEffects}</span>
              </p>
            ) : null}
          </div>
        )}
      </Sheet>

      <Lightbox
        plates={lightbox?.plates ?? null}
        index={lightbox?.index ?? 0}
        onIndex={(index) => setLightbox((prev) => (prev ? { ...prev, index } : prev))}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
};

/**
 * The record's banner. A wide painting fills it; a tall one (a portrait) would lose her face to the crop (owner, Dec
 * 2026: “the image does not make sense”), so it stands whole in a frame, over a soft wash of its own colours.
 */
const BannerArt: React.FC<{ src: string; alt: string; filter?: string }> = ({ src, alt, filter }) => {
  const [tall, setTall] = useState<boolean | null>(null);
  const style = filter ? { filter } : undefined;
  return (
    <>
      {tall && (
        <img
          aria-hidden="true"
          src={smallArt(src) ?? src}
          alt=""
          decoding="async"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-[14px]"
          style={style}
        />
      )}
      {tall && <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_40%,rgba(0,0,0,0.45))]" />}
      <img
        src={src}
        alt={alt}
        decoding="async"
        onLoad={(e) => setTall(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth * 1.05)}
        style={style}
        className={cx(
          "relative",
          tall
            ? "mx-auto h-[calc(100%-16px)] w-auto translate-y-2 rounded-[6px] object-contain shadow-[0_6px_18px_rgba(0,0,0,0.5)] ring-1 ring-[#d9b46a]/60"
            : "h-full w-full object-cover object-center",
          tall === null && "opacity-0"
        )}
      />
    </>
  );
};
