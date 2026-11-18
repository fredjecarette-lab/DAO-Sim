import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crown,
  Flame,
  Images,
  Lock,
  Maximize2,
  MessageSquare,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Swords,
  X,
} from "lucide-react";
import {
  LORE_CATEGORY_META,
  LoreArchiveEntry,
  LoreCategoryId,
  buildLoreArchiveEntries,
} from "../data/loreArchive";
import {
  TOTAL_COMPENDIUM_TARGETS,
  getCompendiumMilestones,
} from "../data/craftingData";
import { GameState } from "../types/game";
import { DaoImg } from "./DaoImg";

interface LightboxPlate {
  title: string;
  subtitle: string;
  imageUrl: string;
  imageFilter?: string;
}

interface LoreArchiveViewProps {
  game: GameState;
  initialCategory?: LoreCategoryId;
  /** Only offer these categories (the Journal splits Bestiary from the rest). */
  categories?: LoreCategoryId[];
  /** Hide the compendium-mastery header (the Journal shows it once). */
  hideHeader?: boolean;
  onOpenSamsara?: () => void;
  onOpenCompanionChat?: (companionId: string) => void;
}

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
  const [lightbox, setLightbox] = useState<{
    plates: LightboxPlate[];
    index: number;
  } | null>(null);

  const prevCatRef = useRef(activeCategory);
  useEffect(() => {
    if (prevCatRef.current === activeCategory) return;
    prevCatRef.current = activeCategory;
    if (window.scrollY > 180) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeCategory]);

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
      setSubFilter("ALL");
      setSelectedEntryId(null);
    }
  }, [initialCategory]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.plates.length) % prev.plates.length,
              }
            : null
        );
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.plates.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const allEntries = useMemo(() => buildLoreArchiveEntries(game), [game]);
  const milestone = getCompendiumMilestones(game.discoveredIds.length);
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

  const selectedEntry: LoreArchiveEntry | null = useMemo(() => {
    if (selectedEntryId) {
      const found = filteredEntries.find((e) => e.id === selectedEntryId);
      if (found) return found;
    }
    return filteredEntries[0] ?? null;
  }, [filteredEntries, selectedEntryId]);

  const unlockedInCategory = categoryEntries.filter((e) => e.unlocked).length;

  // Flattened plates list for the currently filtered Art Gallery view so Lightbox arrows browse everything smoothly
  const galleryAllPlates = useMemo<LightboxPlate[]>(() => {
    if (activeCategory !== "art_gallery") return [];
    const out: LightboxPlate[] = [];
    for (const entry of filteredEntries) {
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
  const artItemEntries = useMemo(
    () =>
      filteredEntries.filter((e) => e.subCategory === "Items, Alchemy & Relics"),
    [filteredEntries]
  );

  return (
    <div className="space-y-5">
      {/* Compendium Mastery & Samsara Header */}
      {!hideHeader && (
      <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[#1b7a58]" />
            <div>
              <h3
                className="text-base font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Archive Pavilion · Compendium &amp; Art Gallery
              </h3>
              <p className="text-xs text-[#5c5243]">
                Compendium Mastery:{" "}
                <span className="font-mono font-semibold tabular-nums text-[#221d18]">
                  {game.discoveredIds.length}/{TOTAL_COMPENDIUM_TARGETS}
                </span>{" "}
                ({milestone.pct}%) · Permanent Bonus:{" "}
                <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
                  +{Math.round((milestone.powerMult - 1) * 100)}% All Power &amp; Qi · +
                  {Math.round(milestone.gatherSpeedBonus * 100)}% Gather
                </span>
              </p>
            </div>
          </div>

          {onOpenSamsara && (
            <button
              type="button"
              onClick={onOpenSamsara}
              className="btn-cosmic-samsara flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold"
            >
              <RefreshCw className="anim-wheel h-3.5 w-3.5 text-[#e8b954]" />
              <span>
                Samsara Cycle {game.samsaraCount + 1}
                {canSamsara ? " · Reincarnate" : ` · ${game.daoMarks} Marks`}
              </span>
            </button>
          )}
        </div>

        <div className="dao-progress-track mt-3 h-2 w-full overflow-hidden rounded-full">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] to-[#a46a10] transition-[width] duration-150 ease-out"
            style={{ width: `${milestone.pct}%` }}
          />
        </div>
      </section>
      )}

      {/* 6 Visual Lore Category Tabs */}
      {categoryList.length > 1 && (
      <div className="dao-tablist grid grid-cols-2 gap-1.5 rounded-xl p-1.5 sm:grid-cols-3 lg:grid-cols-6">
        {categoryList.map((cat) => {
          const active = activeCategory === cat.id;
          const catCount = allEntries.filter((e) => e.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                setSubFilter("ALL");
                setSelectedEntryId(null);
              }}
              className={`flex min-h-[42px] flex-col items-center justify-center rounded-lg px-2 py-1.5 text-center transition-colors ${
                active
                  ? "dao-tab-active text-[#a46a10]"
                  : "text-[#3d3326] hover:text-[#1c1610]"
              }`}
            >
              <span className="flex items-center gap-1 whitespace-nowrap text-xs font-semibold">
                {cat.id === "art_gallery" && <Images className="h-3 w-3" />}
                <span>{cat.shortLabel}</span>
              </span>
              <span className="font-mono text-[10px] tabular-nums opacity-75">
                {catCount} {cat.id === "art_gallery" ? "Folios" : "Records"}
              </span>
            </button>
          );
        })}
      </div>
      )}

      {/* Category Scenic Banner */}
      <section className="dao-scroll-panel overflow-hidden rounded-xl">
        <div className="relative h-36 w-full sm:h-44">
          <DaoImg
            src={categoryMeta.bannerUrl}
            alt={categoryMeta.label}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/92 via-[#1c1712]/45 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs text-[#e8d5b0]">{categoryMeta.subtitle}</p>
              <h3
                className="text-lg font-semibold text-[#faf5ea]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {categoryMeta.label}
              </h3>
            </div>
            <span className="dao-ink-plaque rounded-full px-3 py-1 font-mono text-xs font-semibold tabular-nums text-[#f4d898]">
              {activeCategory === "art_gallery"
                ? `${galleryAllPlates.length} Illustrated Plates`
                : `${unlockedInCategory}/${categoryEntries.length} Recorded`}
            </span>
          </div>
        </div>

        <div className="border-b border-[#9b8056]/22 bg-[#efe5ce]/55 px-4 py-2.5 text-xs leading-relaxed text-[#4a4033]">
          {categoryMeta.loreIntro}
        </div>

        {/* Search & Sub-Category Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 p-3.5">
          <div className="flex flex-wrap gap-1.5">
            {subCategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSubFilter(sub);
                  setSelectedEntryId(null);
                }}
                className={`min-h-[36px] whitespace-nowrap rounded-xl px-2.5 py-1 text-xs font-semibold transition-colors ${
                  subFilter === sub
                    ? "btn-amber-sheen border border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                    : "dao-paper-btn text-[#4a4033]"
                }`}
              >
                {sub === "ALL" ? "All Records" : sub}
              </button>
            ))}
          </div>

          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#736654]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeCategory === "art_gallery"
                  ? "Filter companions, CGs, vistas, items..."
                  : "Search beasts, lore, realms, consorts..."
              }
              className="dao-input min-h-[38px] w-full rounded-xl pl-8 pr-3 text-xs text-[#221d18] placeholder:text-[#736654]"
            />
          </div>
        </div>
      </section>

      {activeCategory === "art_gallery" ? (
        /* Curatorial Pavilion Illustration Gallery */
        <div className="space-y-6">
          {filteredEntries.length === 0 && (
            <div className="dao-scroll-panel rounded-xl p-8 text-center text-xs text-[#5c5243]">
              No illustrations match your search filter.
            </div>
          )}

          {/* 1. Milestone Event CGs */}
          {artMilestoneEntries.length > 0 && (
            <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4dac4] pb-2.5">
                <div>
                  <h4
                    className="text-base font-semibold text-[#221d18]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Milestone Event Scenes
                  </h4>
                  <p className="text-xs text-[#5c5243]">
                    Full-scene widescreen illustrations depicting pivotal heart vows, trysts, and brotherhood oaths.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#a46a10]">
                  {artMilestoneEntries.length} Scenes
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {artMilestoneEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() =>
                      entry.imageUrl &&
                      openPlateInGalleryLightbox(entry.imageUrl, entry.title)
                    }
                    className="group overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#f6efe0] text-left transition-colors hover:border-[#a46a10]"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#1e1914]">
                      {entry.imageUrl && (
                        <DaoImg
                          src={entry.imageUrl}
                          alt={entry.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      )}
                      <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#1c1712]/75 text-[#faf5ea] opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="p-3">
                      <div
                        className="text-sm font-semibold text-[#221d18]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {entry.title}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#5c5243]">
                        {entry.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 2. Companion Portraits & Multi-Mood Attire */}
          {artCompanionEntries.length > 0 && (
            <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4dac4] pb-2.5">
                <div>
                  <h4
                    className="text-base font-semibold text-[#221d18]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Companion Portraits &amp; Attire Folios
                  </h4>
                  <p className="text-xs text-[#5c5243]">
                    Every character portrait variation across courtyard, pavilion, martial craft, evening glow, and candlelight moods.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#a46a10]">
                  {artCompanionEntries.length} Characters
                </span>
              </div>

              <div className="mt-4 space-y-5">
                {artCompanionEntries.map((entry) => {
                  const plates = entry.galleryImages ?? [];
                  return (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-[#e4dac4] bg-[#f6efe0] p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h5
                            className="text-sm font-semibold text-[#221d18]"
                            style={{ fontFamily: "var(--font-display)" }}
                          >
                            {entry.title}
                          </h5>
                          <p className="text-[11px] text-[#5c5243]">
                            {entry.subtitle} · {entry.regionOrOrigin}
                          </p>
                        </div>
                        {entry.companionRef &&
                          (entry.companionRef.recruited ||
                            entry.companionRef.staysInDomain) &&
                          onOpenCompanionChat && (
                            <button
                              type="button"
                              onClick={() =>
                                onOpenCompanionChat(entry.companionRef!.id)
                              }
                              className="flex min-h-[34px] items-center gap-1 rounded-lg border border-[#c9b99c] bg-[#faf5ea] px-2.5 py-1 text-[11px] font-semibold text-[#221d18] hover:border-[#a46a10]"
                            >
                              <MessageSquare className="h-3 w-3 text-[#a46a10]" />
                              <span>Converse</span>
                            </button>
                          )}
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
                        {plates.map((plate, pIdx) => (
                          <button
                            key={`${entry.id}_${pIdx}`}
                            type="button"
                            onClick={() =>
                              openPlateInGalleryLightbox(
                                plate.imageUrl,
                                `${entry.title} · ${plate.label}`
                              )
                            }
                            className="group overflow-hidden rounded-lg border border-[#d5c7ad] bg-[#faf5ea] text-left transition-colors hover:border-[#a46a10]"
                          >
                            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1e1914]">
                              <DaoImg
                                src={plate.imageUrl}
                                alt={`${entry.title} — ${plate.label}`}
                                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                              />
                              <span className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded bg-[#1c1712]/75 text-[#faf5ea] opacity-0 transition-opacity group-hover:opacity-100">
                                <Maximize2 className="h-3 w-3" />
                              </span>
                            </div>
                            <div className="px-2 py-1.5">
                              <div className="truncate text-[11px] font-semibold text-[#221d18]">
                                {plate.label}
                              </div>
                              <div className="font-mono text-[10px] tabular-nums text-[#736654]">
                                Plate {pIdx + 1}/{plates.length}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. Sect & Nine Provinces Vistas */}
          {artVistaEntries.length > 0 && (
            <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4dac4] pb-2.5">
                <div>
                  <h4
                    className="text-base font-semibold text-[#221d18]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Sect &amp; Nine Provinces Vistas
                  </h4>
                  <p className="text-xs text-[#5c5243]">
                    Atmospheric halls, mist-draped terraces, alchemy cauldrons, and frontier landscapes.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#a46a10]">
                  {artVistaEntries.length} Vistas
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {artVistaEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() =>
                      entry.imageUrl &&
                      openPlateInGalleryLightbox(entry.imageUrl, entry.title)
                    }
                    className="group overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#f6efe0] text-left transition-colors hover:border-[#a46a10]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1e1914]">
                      {entry.imageUrl && (
                        <DaoImg
                          src={entry.imageUrl}
                          alt={entry.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      )}
                      <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#1c1712]/75 text-[#faf5ea] opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="p-2.5">
                      <div className="truncate text-xs font-semibold text-[#221d18]">
                        {entry.title}
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-[#5c5243]">
                        {entry.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 3b. Sect Architecture & Restoration */}
          {artArchitectureEntries.length > 0 && (
            <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4dac4] pb-2.5">
                <div>
                  <h4
                    className="text-base font-semibold text-[#221d18]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Sect Architecture &amp; Restoration
                  </h4>
                  <p className="text-xs text-[#5c5243]">
                    Ancient Cloudpeak halls across overgrown ruins, restored courtyards, and imperial dragon-vein sanctums.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#a46a10]">
                  {artArchitectureEntries.length} Architectural Plates
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {artArchitectureEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() =>
                      entry.imageUrl &&
                      openPlateInGalleryLightbox(entry.imageUrl, entry.title)
                    }
                    className="group overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#f6efe0] text-left transition-colors hover:border-[#a46a10]"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-[#1e1914]">
                      {entry.imageUrl && (
                        <DaoImg
                          src={entry.imageUrl}
                          alt={entry.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      )}
                      <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#1c1712]/75 text-[#faf5ea] opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="p-2.5">
                      <div className="truncate text-xs font-semibold text-[#221d18]">
                        {entry.title}
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-[#5c5243]">
                        {entry.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 4. Items, Alchemy & Relics */}
          {artItemEntries.length > 0 && (
            <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#e4dac4] pb-2.5">
                <div>
                  <h4
                    className="text-base font-semibold text-[#221d18]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Items, Alchemy &amp; Forged Relics
                  </h4>
                  <p className="text-xs text-[#5c5243]">
                    Botanical herbs, bottled pills, raw ores, monster cores, forged blades, vestments, and vermilion talismans.
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#a46a10]">
                  {artItemEntries.length} Plates
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {artItemEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() =>
                      entry.imageUrl &&
                      openPlateInGalleryLightbox(entry.imageUrl, entry.title)
                    }
                    className="group overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#f6efe0] text-left transition-colors hover:border-[#a46a10]"
                  >
                    <div className="relative aspect-square w-full overflow-hidden bg-[#1e1914]">
                      {entry.imageUrl && (
                        <DaoImg
                          src={entry.imageUrl}
                          alt={entry.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      )}
                      <span className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded bg-[#1c1712]/75 text-[#faf5ea] opacity-0 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3 w-3" />
                      </span>
                    </div>
                    <div className="p-2.5">
                      <div className="truncate text-xs font-semibold text-[#221d18]">
                        {entry.title}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-[#5c5243]">
                        {entry.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        /* Master-Detail Lore Browser */
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left List Column */}
          <div className="dao-scroll max-h-[540px] space-y-2.5 overflow-y-auto pr-1 lg:col-span-5">
            {filteredEntries.length === 0 ? (
              <div className="dao-scroll-panel rounded-xl p-6 text-center text-xs text-[#5c5243]">
                No archive records match your search filter.
              </div>
            ) : (
              filteredEntries.map((entry) => {
                const isSelected = selectedEntry?.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedEntryId(entry.id)}
                    className={`flex w-full items-start gap-3 rounded-xl p-3.5 text-left transition-colors ${
                      isSelected
                        ? "dao-scroll-panel ring-1 ring-[#a46a10]/70"
                        : "dao-paper-btn"
                    }`}
                  >
                    {entry.imageUrl ? (
                      <DaoImg
                        src={entry.imageUrl}
                        alt={entry.title}
                        style={
                          entry.imageFilter
                            ? { filter: entry.imageFilter }
                            : undefined
                        }
                        className="h-12 w-12 shrink-0 rounded-lg border border-[#c9b99c] object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] text-[#a46a10]">
                        {entry.category === "bestiary" ? (
                          <Swords className="h-4 w-4 text-[#9e2433]" />
                        ) : entry.category === "world" ? (
                          <Crown className="h-4 w-4 text-[#a46a10]" />
                        ) : entry.category === "alchemy_relics" ? (
                          <Flame className="h-4 w-4 text-[#1b7a58]" />
                        ) : (
                          <Sparkles className="h-4 w-4 text-[#593b8b]" />
                        )}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <h4
                          className="truncate text-xs font-semibold text-[#221d18]"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {entry.title}
                        </h4>
                        {entry.unlocked ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1b7a58]" />
                        ) : (
                          <Lock className="h-3.5 w-3.5 shrink-0 text-[#a46a10]" />
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-[11px] font-medium text-[#a46a10]">
                        {entry.subtitle}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#5c5243]">
                        {entry.summary}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right Detail Scroll */}
          <div className="lg:col-span-7">
            {selectedEntry ? (
              <article className="dao-scroll-panel rounded-xl p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e4dac4] pb-3.5">
                  <div className="flex items-start gap-3.5">
                    {selectedEntry.imageUrl && (
                      <button
                        type="button"
                        onClick={() => openEntryLightbox(selectedEntry, 0)}
                        className="group relative shrink-0 overflow-hidden rounded-xl border border-[#c9b99c] transition-colors hover:border-[#a46a10]"
                        title="Click to inspect artwork"
                      >
                        <DaoImg
                          src={selectedEntry.imageUrl}
                          alt={selectedEntry.title}
                          style={
                            selectedEntry.imageFilter
                              ? { filter: selectedEntry.imageFilter }
                              : undefined
                          }
                          className="h-24 w-20 object-cover object-top"
                        />
                        <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded bg-[#1c1712]/75 text-[#faf5ea] opacity-0 transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-3 w-3" />
                        </span>
                      </button>
                    )}
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#a46a10]">
                        {selectedEntry.subCategory} · {selectedEntry.regionOrOrigin}
                      </p>
                      <h3
                        className="mt-0.5 text-lg font-semibold text-[#221d18]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {selectedEntry.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#5c5243]">
                        {selectedEntry.subtitle}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-semibold tabular-nums text-[#1b7a58]">
                        {selectedEntry.threatOrTier}
                      </p>
                    </div>
                  </div>

                  {selectedEntry.companionRef &&
                    (selectedEntry.companionRef.recruited ||
                      selectedEntry.companionRef.staysInDomain) &&
                    onOpenCompanionChat && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCompanionChat(selectedEntry.companionRef!.id)
                        }
                        className="btn-amber-sheen flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3.5 py-1.5 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>Speak with {selectedEntry.companionRef.name}</span>
                      </button>
                    )}
                </div>

                {!selectedEntry.unlocked && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#d9b97e] bg-[#f9efdc] px-3 py-2 text-xs text-[#7c4d08]">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-[#a46a10]" />
                    <span>
                      <strong>Discovery Condition:</strong>{" "}
                      {selectedEntry.unlockHint}
                    </span>
                  </div>
                )}

                <div className="mt-4 space-y-3">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-[#a46a10]">
                      Chronicle &amp; Lore Record
                    </h4>
                    <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#221d18]">
                      {selectedEntry.loreText}
                    </p>
                  </div>

                  {selectedEntry.galleryImages &&
                    selectedEntry.galleryImages.length > 0 && (
                      <div className="rounded-xl border border-[#dcd0b6] bg-[#f6efe0] p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 text-xs font-semibold text-[#221d18]">
                            <Images className="h-3.5 w-3.5 text-[#a46a10]" />
                            <span>
                              Recorded Illustrations ({selectedEntry.galleryImages.length})
                            </span>
                          </span>
                          <span className="text-[11px] text-[#736654]">
                            Select any plate to enlarge
                          </span>
                        </div>
                        <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                          {selectedEntry.galleryImages.map((plate, idx) => (
                            <button
                              key={`${selectedEntry.id}_plate_${idx}`}
                              type="button"
                              onClick={() =>
                                openEntryLightbox(selectedEntry, idx)
                              }
                              className="group overflow-hidden rounded-lg border border-[#d5c7ad] bg-[#faf5ea] text-left transition-colors hover:border-[#a46a10]"
                            >
                              <div className="aspect-[3/4] w-full overflow-hidden bg-[#1e1914]">
                                <DaoImg
                                  src={plate.imageUrl}
                                  alt={plate.label}
                                  style={
                                    plate.imageFilter
                                      ? { filter: plate.imageFilter }
                                      : undefined
                                  }
                                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                                />
                              </div>
                              <div className="truncate px-1.5 py-1 text-[10px] font-semibold text-[#221d18]">
                                {plate.label}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  {selectedEntry.traitsOrSpecs.length > 0 && (
                    <div className="dao-scroll-inset rounded-xl p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#221d18]">
                        <Shield className="h-3.5 w-3.5 text-[#a46a10]" />
                        <span>Recorded Attributes &amp; Field Notes</span>
                      </div>
                      <ul className="mt-2 space-y-1 text-xs text-[#383028]">
                        {selectedEntry.traitsOrSpecs.map((spec, idx) => (
                          <li key={idx}>· {spec}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="rounded-xl border border-[#9ecdb9] bg-[#e4f2eb] px-3.5 py-2.5 text-xs text-[#145c42]">
                    <strong>Spoils, Resonance &amp; Effects:</strong>{" "}
                    <span className="font-mono">
                      {selectedEntry.spoilsOrEffects}
                    </span>
                  </div>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      )}

      {/* Museum Artwork Lightbox Modal */}
      {lightbox && lightbox.plates[lightbox.index] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.plates[lightbox.index].title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14100d]/92 p-3 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#5c4c37] bg-[#1e1813] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#3a2f24] px-4 py-3">
              <div className="min-w-0">
                <h4
                  className="truncate text-sm font-semibold text-[#faf5ea] sm:text-base"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {lightbox.plates[lightbox.index].title}
                </h4>
                <p className="truncate text-xs text-[#cbbda2]">
                  {lightbox.plates[lightbox.index].subtitle}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {lightbox.plates.length > 1 && (
                  <span className="font-mono text-xs tabular-nums text-[#e8b954]">
                    {lightbox.index + 1} / {lightbox.plates.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close artwork viewer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#4f4132] bg-[#2c231b] text-[#faf5ea] hover:border-[#a46a10]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#120e0b] p-3 sm:p-5">
              <DaoImg
                src={lightbox.plates[lightbox.index].imageUrl}
                alt={lightbox.plates[lightbox.index].title}
                style={
                  lightbox.plates[lightbox.index].imageFilter
                    ? { filter: lightbox.plates[lightbox.index].imageFilter }
                    : undefined
                }
                className="max-h-[72vh] w-auto max-w-full rounded-lg object-contain shadow-lg"
              />

              {lightbox.plates.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.plates.length) %
                                prev.plates.length,
                            }
                          : null
                      )
                    }
                    aria-label="Previous illustration"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#5c4c37] bg-[#1e1813]/85 text-[#faf5ea] hover:border-[#e8b954]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.plates.length,
                            }
                          : null
                      )
                    }
                    aria-label="Next illustration"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#5c4c37] bg-[#1e1813]/85 text-[#faf5ea] hover:border-[#e8b954]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
