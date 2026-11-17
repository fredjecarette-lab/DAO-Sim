import React, { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Crown,
  Flame,
  Lock,
  MessageSquare,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Swords,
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

interface LoreArchiveViewProps {
  game: GameState;
  onOpenSamsara?: () => void;
  onOpenCompanionChat?: (companionId: string) => void;
}

export const LoreArchiveView: React.FC<LoreArchiveViewProps> = ({
  game,
  onOpenSamsara,
  onOpenCompanionChat,
}) => {
  const [activeCategory, setActiveCategory] = useState<LoreCategoryId>("bestiary");
  const [subFilter, setSubFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);

  const allEntries = useMemo(() => buildLoreArchiveEntries(game), [game]);
  const milestone = getCompendiumMilestones(game.discoveredIds.length);
  const canSamsara = game.realmIndex >= 7;

  const categoryMeta =
    LORE_CATEGORY_META.find((c) => c.id === activeCategory) ?? LORE_CATEGORY_META[0];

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

  return (
    <div className="space-y-4">
      {/* Compendium Mastery & Samsara Header */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-[#1b7a58]" />
            <div>
              <h3
                className="text-base font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Grand Archive of the Nine Provinces &amp; Bestiary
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

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#dfd5be]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] to-[#a46a10] transition-all duration-300"
            style={{ width: `${milestone.pct}%` }}
          />
        </div>
      </section>

      {/* 5 Visual Lore Category Tabs */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#d5c7ad] bg-[#f1e9d7] p-1.5 sm:grid-cols-5">
        {LORE_CATEGORY_META.map((cat) => {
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
                  ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
                  : "text-[#5c5243] hover:text-[#221d18]"
              }`}
            >
              <span className="whitespace-nowrap text-xs font-semibold">
                {cat.shortLabel}
              </span>
              <span className="font-mono text-[10px] tabular-nums opacity-75">
                {catCount} Entries
              </span>
            </button>
          );
        })}
      </div>

      {/* Category Scenic Banner */}
      <section className="overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#faf5ea] shadow-sm">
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
            <span className="font-mono text-xs font-semibold tabular-nums text-[#f4d898]">
              {unlockedInCategory}/{categoryEntries.length} Recorded
            </span>
          </div>
        </div>

        <div className="border-b border-[#e4dac4] bg-[#f6efe0] px-4 py-2.5 text-xs leading-relaxed text-[#4a4033]">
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
                className={`min-h-[36px] whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  subFilter === sub
                    ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                    : "border-[#d5c7ad] bg-[#f1e9d7] text-[#4a4033] hover:border-[#a46a10]"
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
              placeholder="Search beasts, lore, realms, consorts..."
              className="min-h-[38px] w-full rounded-lg border border-[#c9b99c] bg-[#f1e9d7] pl-8 pr-3 text-xs text-[#221d18] placeholder:text-[#736654] focus:border-[#a46a10] focus:bg-[#faf5ea] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Master-Detail Lore Browser */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left List Column */}
        <div className="dao-scroll max-h-[540px] space-y-2 overflow-y-auto pr-1 lg:col-span-5">
          {filteredEntries.length === 0 ? (
            <div className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-6 text-center text-xs text-[#5c5243]">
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
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                    isSelected
                      ? "border-[#a46a10] bg-[#fffaf0] shadow-sm"
                      : "border-[#d5c7ad] bg-[#faf5ea] hover:border-[#b59c73]"
                  }`}
                >
                  {entry.imageUrl ? (
                    <DaoImg
                      src={entry.imageUrl}
                      alt={entry.title}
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
            <article className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e4dac4] pb-3.5">
                <div className="flex items-start gap-3.5">
                  {selectedEntry.imageUrl && (
                    <DaoImg
                      src={selectedEntry.imageUrl}
                      alt={selectedEntry.title}
                      className="h-20 w-16 shrink-0 rounded-xl border border-[#c9b99c] object-cover object-top"
                    />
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
                    <strong>Discovery Condition:</strong> {selectedEntry.unlockHint}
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

                {selectedEntry.traitsOrSpecs.length > 0 && (
                  <div className="rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5">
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
                  <span className="font-mono">{selectedEntry.spoilsOrEffects}</span>
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </div>
  );
};
