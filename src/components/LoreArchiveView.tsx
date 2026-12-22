import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LORE_CATEGORY_META,
  LoreArchiveEntry,
  LoreCategoryId,
  buildLoreArchiveEntries,
  hasMetCompanion,
} from "../data/loreArchive";
import { AlbumShelf, CollectionPanel } from "./archive/CollectionAlbum";
import { TOTAL_COMPENDIUM_TARGETS, compendiumCount, getCompendiumMilestones } from "../data/craftingData";
import { GameState } from "../types/game";
import { DaoImg } from "./DaoImg";
import {
  Button,
  EmptyState,
  FadeSwitch,
  FilterChips,
  InkIcon,
  Panel,
  ProgressBar,
  ScrollHeader,
  Seal,
  Sheet,
  Stagger,
  cx,
} from "./ui";
import { About, ArtThumb } from "./world/parts";
import { Lightbox, LightboxPlate } from "./world/Lightbox";
import { pauseArtSeen } from "../game/artSeen";
import { thumbFor } from "../data/artRegistry";
import { smallArt } from "../utils/smallArt";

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

/** A tile shows the painting's tile copy (432 px short side) or the portrait's small copy; the lightbox opens the original. */
const tileArt = (url: string) => smallArt(thumbFor(url)) ?? url;

interface LoreArchiveViewProps {
  game: GameState;
  initialCategory?: LoreCategoryId;
  /** Only offer these categories (the Archive Pavilion splits Archive, Bestiary and Gallery into tabs). */
  categories?: LoreCategoryId[];
  /** Hide the compendium-mastery header (the Journal shows it once). */
  hideHeader?: boolean;
  onOpenSamsara?: () => void;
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
  className?: string;
  onOpen: () => void;
}> = ({ src, alt, title, sub, aspect, filter, top, className, onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    className={cx(
      "pressable group block overflow-hidden rounded-lg border border-ink-2/20 bg-paper-4 text-left hover:border-gold",
      className
    )}
  >
    <span className={cx("relative block w-full overflow-hidden bg-[#18191e]", aspect)}>
      <DaoImg
        noFade
        src={tileArt(src)}
        alt={alt}
        style={filter ? { filter } : undefined}
        className={cx(
          "h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]",
          top && "object-top"
        )}
      />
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
  onOpenSamsara,
  onOpenCompanionChat,
}) => {
  const categoryList = useMemo(
    () => LORE_CATEGORY_META.filter((c) => !categories || categories.includes(c.id)),
    [categories]
  );
  const [activeCategory, setActiveCategory] = useState<LoreCategoryId>(
    initialCategory ?? categoryList.find((c) => c.id === "companions")?.id ?? categoryList[0]?.id ?? "companions"
  );
  const [subFilter, setSubFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);
  const [catPick, setCatPick] = useState(false);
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
  const canSamsara = game.realmIndex >= 7;

  const categoryMeta =
    LORE_CATEGORY_META.find((c) => c.id === activeCategory) ??
    LORE_CATEGORY_META[0];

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
  // The gallery fills up: plates seen so far, of all it can hold.
  const galleryTotal = categoryEntries.reduce((n, e) => n + (e.galleryTotal ?? 0), 0);
  const gallerySeen = categoryEntries.reduce((n, e) => n + (e.unlocked ? e.galleryImages?.length ?? 1 : 0), 0);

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
            entry.subCategory === "Companion Portraits & Attire"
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

  const artCompanionEntries = useMemo(
    () =>
      filteredEntries.filter(
        (e) => e.subCategory === "Companion Portraits & Attire"
      ),
    [filteredEntries]
  );
  const artMilestoneEntries = useMemo(
    () =>
      filteredEntries.filter((e) => e.subCategory === "Milestone Event Scenes"),
    [filteredEntries]
  );
  const artVistaEntries = useMemo(
    () =>
      filteredEntries.filter(
        (e) => e.subCategory === "Sect & Nine Provinces Vistas"
      ),
    [filteredEntries]
  );
  const artArchitectureEntries = useMemo(
    () =>
      filteredEntries.filter(
        (e) => e.subCategory === "Sect Architecture & Restoration"
      ),
    [filteredEntries]
  );
  const artTaleEntries = useMemo(() => filteredEntries.filter((e) => e.subCategory === "Tales"), [filteredEntries]);
  const artWeddingEntries = useMemo(() => filteredEntries.filter((e) => e.subCategory === "Weddings"), [filteredEntries]);
  const artDreamEntries = useMemo(() => filteredEntries.filter((e) => e.subCategory === "Dreams Come True"), [filteredEntries]);
  const artBookEntries = useMemo(() => filteredEntries.filter((e) => e.subCategory === "Book Illustrations"), [filteredEntries]);
  const artWalkEntries = useMemo(() => filteredEntries.filter((e) => e.subCategory === "The Spirit Walk"), [filteredEntries]);
  const artRealmEntries = useMemo(() => filteredEntries.filter((e) => e.subCategory === "Her Realm"), [filteredEntries]);
  const artStoryEntries = useMemo(() => filteredEntries.filter((e) => e.subCategory === "Story Paintings"), [filteredEntries]);
  const artConcordEntries = useMemo(() => filteredEntries.filter((e) => e.subCategory === "The Concord"), [filteredEntries]);
  const artItemEntries = useMemo(
    () =>
      filteredEntries.filter((e) => e.subCategory === "Items, Alchemy & Relics"),
    [filteredEntries]
  );



  const gallerySection = (
    title: string,
    entries: LoreArchiveEntry[],
    unit: string,
    gridClass: string,
    aspect: string
  ) =>
    entries.length > 0 && (
      <Panel>
        <ScrollHeader title={title} meta={`${entries.filter((e) => e.unlocked).length}/${entries.length} ${unit}`} />
        <Stagger className={gridClass}>
          {entries.filter((e) => e.unlocked).map((entry) =>
            entry.imageUrl ? (
              <PlateTile
                key={entry.id}
                src={entry.imageUrl}
                alt={entry.title}
                title={entry.title}
                sub={entry.subtitle}
                aspect={aspect}
                filter={entry.imageFilter}
                onOpen={() =>
                  (entry.galleryImages?.length ?? 0) > 1
                    ? openEntryLightbox(entry)
                    : openPlateInGalleryLightbox(entry.imageUrl!, entry.galleryImages?.[0]?.label || entry.title)
                }
              />
            ) : null
          )}
          {entries.some((e) => !e.unlocked) && <LockedTile key="locked" aspect={aspect} count={entries.filter((e) => !e.unlocked).length} />}
        </Stagger>
      </Panel>
    );

  const catIndex = Math.max(0, categoryList.findIndex((c) => c.id === activeCategory));
  const pickCategory = (id: LoreCategoryId) => {
    setActiveCategory(id);
    setSubFilter("ALL");
    setSearchQuery("");
    setSelectedEntryId(null);
    setCatPick(false);
  };

  return (
    // data-no-art-seen: browsing the archive never counts as having seen a picture (game/artSeen.ts).
    <div className="space-y-4" data-no-art-seen>
      {!hideHeader && (
        <Panel>
          <ScrollHeader
            title="Compendium"
            meta={`${compendiumCount(game.discoveredIds)}/${TOTAL_COMPENDIUM_TARGETS}`}
            right={
              <span className="text-[11.5px] font-semibold text-jade">
                +{Math.round((milestone.powerMult - 1) * 100)}% Power &amp; Qi
              </span>
            }
          />
          <ProgressBar tone="gold" value={milestone.pct / 100} label="Compendium mastery" />
          <div className="mt-2 flex items-center gap-2">
            <p className="min-w-0 flex-1 text-[12px] text-ink-3">
              +{Math.round(milestone.gatherSpeedBonus * 100)}% gathering from your records
            </p>
            {onOpenSamsara && (
              <Button variant="gold" size="sm" onClick={onOpenSamsara} icon={<InkIcon name="wheel" size={16} />} className="shrink-0">
                {canSamsara ? "Reincarnate" : `Samsara · ${game.daoMarks} Marks`}
              </Button>
            )}
          </div>
        </Panel>
      )}

      <FadeSwitch switchKey={activeCategory} index={catIndex} className="space-y-4">
        {/* Category banner, intro, filters */}
        <Panel padding="none">
          <div className="relative h-32 w-full">
            <DaoImg src={categoryMeta.bannerUrl} alt="" className="h-full w-full object-cover" fallback={<div className="h-full w-full bg-paper-3" />} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16171c]/90 via-[#16171c]/40 to-transparent" />
            <div className="absolute inset-x-3.5 bottom-3 flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] text-[#e3dfd4]">{categoryMeta.subtitle}</p>
                <h3 className="line-clamp-2 font-heading text-[19px] font-extrabold leading-tight text-[#fbfaf6]">{categoryMeta.shortLabel ?? categoryMeta.label}</h3>
              </div>
              <span className="shrink-0 rounded-full border border-gold-2/50 bg-[#16171c]/60 px-2.5 py-1 text-[11.5px] font-semibold tabular-nums text-gold-2">
                {activeCategory === "art_gallery"
                  ? `${gallerySeen}/${galleryTotal} plates seen`
                  : `${unlockedInCategory}/${categoryEntries.length} recorded`}
              </span>
            </div>
          </div>
          <div className="px-3.5 pb-3 pt-1">
            <About>{categoryMeta.loreIntro}</About>
            {/* The category is a picker chip at the head of the filter row, so the Archive has two rows of tabs at
                most (audit: four rows). */}
            {(categoryList.length > 1 || subCategories.length > 2) && (
              <div className="mb-2 flex items-center gap-1">
                {categoryList.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setCatPick(true)}
                    aria-label={`Archive category: ${categoryMeta.shortLabel}`}
                    className="pressable inline-flex min-h-[44px] shrink-0 items-center px-0.5 text-[12.5px] font-semibold"
                  >
                    <span className="inline-flex h-8 items-center gap-1 rounded-full border border-gold/50 bg-gold/10 px-3 text-ink">
                      {categoryMeta.shortLabel}
                      <span aria-hidden="true" className="text-[11px] text-ink-3">▾</span>
                    </span>
                  </button>
                )}
                {subCategories.length > 2 && (
                  <div className="min-w-0 flex-1 [&>div]:mb-0">
                    <FilterChips
                      label="Filter records"
                      value={subFilter}
                      onChange={(v) => {
                        setSubFilter(v);
                        setSelectedEntryId(null);
                      }}
                      options={subCategories.map((sub) => ({ id: sub, label: sub === "ALL" ? "All" : SHORT_SUB[sub] ?? sub }))}
                    />
                  </div>
                )}
              </div>
            )}
            <label className="relative block">
              <span className="sr-only">Search the archive</span>
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3">
                <InkIcon name="archive" size={15} />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={activeCategory === "art_gallery" ? "Search plates…" : "Search records…"}
                className="dao-input min-h-[44px] w-full rounded-lg pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-3"
              />
            </label>
          </div>
        </Panel>

        {activeCategory === "art_gallery" ? (
          <>
            {filteredEntries.length === 0 && (
              <Panel>
                <EmptyState glyph="畫" title="No plates found" />
              </Panel>
            )}
            {subFilter === "ALL" && !searchQuery.trim() && (
              <>
                <CollectionPanel
                  entries={categoryEntries}
                  onPickKind={(sub) => {
                    setSubFilter(sub);
                    setSelectedEntryId(null);
                  }}
                />
                <AlbumShelf
                  entries={categoryEntries}
                  companions={gameRef.current.companions}
                  met={(c) => hasMetCompanion(gameRef.current, c)}
                  onOpenPlates={(plates, index) => setLightbox({ plates, index })}
                />
              </>
            )}
            {gallerySection("Milestone scenes", artMilestoneEntries, "scenes", "grid grid-cols-1 gap-2.5 sm:grid-cols-2", "aspect-video")}
            {gallerySection("Tales", artTaleEntries, "tales", "grid grid-cols-1 gap-2.5 sm:grid-cols-2", "aspect-video")}
            {gallerySection("Weddings", artWeddingEntries, "brides", "grid grid-cols-2 gap-2.5 sm:grid-cols-3", "aspect-[4/5]")}
            {gallerySection("Dreams come true", artDreamEntries, "dreams", "grid grid-cols-2 gap-2.5 sm:grid-cols-3", "aspect-[4/5]")}
            {gallerySection("Book illustrations", artBookEntries, "books", "grid grid-cols-3 gap-2", "aspect-[9/16]")}
            {gallerySection("The Spirit Walk", artWalkEntries, "sets", "grid grid-cols-1 gap-2.5 sm:grid-cols-2", "aspect-video")}
            {gallerySection("Her realm", artRealmEntries, "maidens", "grid grid-cols-2 gap-2.5 sm:grid-cols-3", "aspect-[4/5]")}
            {gallerySection("The Concord", artConcordEntries, "scenes", "grid grid-cols-2 gap-2.5 sm:grid-cols-3", "aspect-[4/3]")}
            {gallerySection("Story paintings", artStoryEntries, "paintings", "grid grid-cols-1 gap-2.5 sm:grid-cols-2", "aspect-video")}

            {artCompanionEntries.some((e) => e.unlocked) && (
              <Panel>
                <ScrollHeader title="Companion folios" meta={`${artCompanionEntries.filter((e) => e.unlocked).length} characters`} />
                <ul className="divide-y divide-[color:var(--hairline)]">
                  {artCompanionEntries.filter((e) => e.unlocked).map((entry) => {
                    const plates = entry.galleryImages ?? [];
                    return (
                      <li key={entry.id} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex items-center gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="line-clamp-2 leading-snug font-heading text-[14.5px] font-extrabold text-ink">{entry.title}</div>
                            <div className="text-[11.5px] leading-snug text-ink-3">
                              {entry.subtitle}
                            </div>
                          </div>
                        </div>
                        <div className="no-scrollbar smooth-scroll -mx-1 mt-2 flex snap-x gap-2 overflow-x-auto px-1 pb-0.5">
                          {plates.map((plate, pIdx) => (
                            <PlateTile
                              key={`${entry.id}_${pIdx}`}
                              src={plate.imageUrl}
                              alt={`${entry.title}: ${plate.label}`}
                              title={plate.label}
                              sub={`Plate ${pIdx + 1}/${entry.galleryTotal ?? plates.length}`}
                              aspect="aspect-[3/4]"
                              top
                              className="w-[104px] shrink-0 snap-start"
                              onOpen={() => openPlateInGalleryLightbox(plate.imageUrl, `${entry.title} · ${plate.label}`)}
                            />
                          ))}
                          {(entry.galleryTotal ?? 0) > plates.length && (
                            <LockedTile aspect="aspect-[3/4]" count={(entry.galleryTotal ?? 0) - plates.length} className="w-[104px] shrink-0 snap-start" />
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Panel>
            )}

            {gallerySection("Vistas", artVistaEntries, "vistas", "grid grid-cols-2 gap-2.5 sm:grid-cols-3", "aspect-[16/10]")}
            {gallerySection("Sect architecture", artArchitectureEntries, "plates", "grid grid-cols-2 gap-2.5 sm:grid-cols-3", "aspect-video")}
            {gallerySection("Items & relics", artItemEntries, "plates", "grid grid-cols-3 gap-2 sm:grid-cols-4", "aspect-square")}
          </>
        ) : (
          <Panel padding="sm">
            {filteredEntries.length === 0 ? (
              <EmptyState glyph="錄" title="No records found" />
            ) : (
              <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                {filteredEntries.map((entry) => (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedEntryId(entry.id)}
                      className="pressable flex min-h-[64px] w-full items-center gap-3 py-2.5 text-left"
                    >
                      {entry.imageUrl ? (
                        <ArtThumb
                          src={tileArt(entry.imageUrl)}
                          alt=""
                          style={entry.imageFilter ? { filter: entry.imageFilter } : undefined}
                          className={cx("h-12 w-12", !entry.unlocked && "opacity-60 grayscale")}
                          imgClassName="object-top"
                        />
                      ) : (
                        <Seal glyph="錄" tone="muted" size={48} />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 leading-snug font-heading text-[14px] font-extrabold text-ink">{entry.title}</span>
                        <span className="block text-[11.5px] font-medium leading-snug text-[#8a6418]">{entry.subtitle}</span>
                        <span className="block text-[11.5px] leading-snug text-ink-3">{entry.summary}</span>
                      </span>
                      <span className="shrink-0 text-ink-3">
                        {entry.unlocked ? <Seal glyph="錄" tone="jade" size={20} label="Recorded" /> : <InkIcon name="lock" size={18} />}
                      </span>
                    </button>
                  </li>
                ))}
              </Stagger>
            )}
          </Panel>
        )}
      </FadeSwitch>

      <Sheet open={catPick} onClose={() => setCatPick(false)} title="Records">
        <ul className="divide-y divide-[color:var(--hairline)]">
          {categoryList.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={c.id === activeCategory}
                onClick={() => pickCategory(c.id)}
                className="pressable flex min-h-[52px] w-full items-center gap-3 py-2 text-left"
              >
                <span className="min-w-0 flex-1">
                  <span className={cx("block text-[13.5px] font-semibold", c.id === activeCategory ? "text-gold" : "text-ink")}>{c.label}</span>
                  <span className="block truncate text-[11.5px] text-ink-3">{c.subtitle}</span>
                </span>
                {c.id === activeCategory && <span className="shrink-0 text-[13px] font-bold text-gold">✓</span>}
              </button>
            </li>
          ))}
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
                className="pressable relative block h-52 w-full overflow-hidden rounded-lg border border-ink-2/20 bg-[#18191e]"
              >
                <DaoImg
                  src={sheetEntry.imageUrl}
                  alt={sheetEntry.title}
                  style={sheetEntry.imageFilter ? { filter: sheetEntry.imageFilter } : undefined}
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute bottom-2 right-2 rounded-full bg-[#16171c]/70 px-2.5 py-1 text-[11px] font-semibold text-[#fbfaf6]">
                  Tap to enlarge
                </span>
              </button>
            )}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#8a6418]">
                {sheetEntry.subCategory} · {sheetEntry.regionOrOrigin}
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

            <p className="rounded-md bg-jade/10 px-3 py-2 text-[12.5px] leading-snug text-jade">
              <b>Spoils &amp; effects:</b> <span className="tabular-nums">{sheetEntry.spoilsOrEffects}</span>
            </p>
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
