import React, { useMemo, useState } from "react";
import type { Companion } from "../../types/game";
import type { LoreArchiveEntry } from "../../data/loreArchive";
import { collectionCounts, collectorRank, companionAlbums, type Album } from "../../data/galleryCollection";
import { REALM_MAIDENS } from "../../data/throne/offices";
import { DaoImg } from "../DaoImg";
import { HoloFoil, Panel, ProgressBar, ScrollHeader, Seal, Sheet, cx } from "../ui";
import { smallArt } from "../../utils/smallArt";
import { thumbFor } from "../../data/artRegistry";
import type { LightboxPlate } from "../world/Lightbox";
import { requestJump } from "../../utils/windowNav";
import type { AlbumSet } from "../../data/galleryCollection";

/**
 * The Gallery as a collection: how much you hold in all and of each kind, your collector's rank, and every companion's
 * album as a card (gold-edged for a realm maiden, foiled once complete) that opens on a binder of their paintings,
 * the ones still to find shown as card backs. Counts from data/collection.ts.
 */
const pct = (a: number, b: number) => (b ? Math.floor((a / b) * 100) : 0);

export const CollectionPanel: React.FC<{ entries: LoreArchiveEntry[]; onPickKind: (sub: string) => void }> = ({ entries, onPickKind }) => {
  const { seen, total, kinds } = useMemo(() => collectionCounts(entries), [entries]);
  if (!total) return null;
  const { rank, next } = collectorRank(seen / total);
  return (
    <Panel>
      <ScrollHeader title="Paintings" meta={`${seen}/${total}`} />
      <div className="flex items-center gap-3">
        <Seal glyph={rank.glyph} tone="gold" size={40} />
        <div className="min-w-0 flex-1">
          <p className="font-heading text-[16px] font-extrabold leading-tight text-ink">{rank.title}</p>
          <p className="text-[12px] tabular-nums text-ink-3">
            {pct(seen, total)}%{next ? ` · ${next.title} at ${Math.round(next.at * 100)}%` : ""}
          </p>
        </div>
      </div>
      <ProgressBar tone="gold" value={seen / total} label="Paintings collected" className="mt-3" />
      <div className="mt-3 grid grid-cols-2 gap-2">
        {kinds.map((k) => {
          const full = k.seen >= k.total;
          return (
            <button
              key={k.sub}
              type="button"
              onClick={() => onPickKind(k.sub)}
              className={cx("pressable flex min-h-[48px] items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left", full ? "border-gold/60 bg-gold/10" : "border-ink-2/15 bg-paper-4")}
            >
              <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] bg-ink-2/10 font-heading text-[14px] text-ink-2">{k.glyph}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-semibold text-ink">{k.label}</span>
                <span className="mt-0.5 flex items-center gap-1.5">
                  <ProgressBar tone={full ? "gold" : "jade"} size="sm" value={k.seen / k.total} label={`${k.label} collected`} className="min-w-0 flex-1" />
                  <span className="shrink-0 text-[10.5px] tabular-nums text-ink-3">{k.seen}/{k.total}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </Panel>
  );
};

/** A companion's album as a card on the shelf. */
const AlbumCard: React.FC<{ c: Companion; album: Album; onOpen: () => void }> = ({ c, album, onOpen }) => {
  const full = album.seen >= album.total;
  const maiden = REALM_MAIDENS.includes(c.id);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${c.name}: ${album.seen} of ${album.total} paintings`}
      className={cx("album-card pressable block text-left", maiden && "album-card-gold", full && "album-card-foil")}
    >
      <span className="relative block aspect-[3/4] overflow-hidden rounded-[5px]">
        <DaoImg src={smallArt(c.portraitUrl) ?? c.portraitUrl} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        <span className="album-card-shade absolute inset-x-0 bottom-0 px-1.5 pb-1 pt-5">
          <span className="block truncate font-heading text-[11.5px] font-bold leading-tight">{c.name}</span>
          <span className="block text-[10px] tabular-nums opacity-85">{album.seen}/{album.total}</span>
        </span>
        {full && (
          <span aria-hidden className="absolute right-1 top-1">
            <Seal glyph="全" tone="gold" size={20} />
          </span>
        )}
      </span>
      <span className="mt-1 block h-[3px] bar-groove overflow-hidden rounded-full">
        <span className={cx("block h-full w-full origin-left rounded-full", full ? "bar-gold" : "bar-jade")} style={{ transform: `scaleX(${album.total ? album.seen / album.total : 0})` }} />
      </span>
    </button>
  );
};

/** The cards still to find in a set: one back with how many (a binder of 80 alike backs said nothing more). */
const CardBack: React.FC<{ onTap?: () => void; label?: string; count: number; aspect: string }> = ({ onTap, label, count, aspect }) => {
  const face = (
    <span className="text-center">
      <span aria-hidden className="block font-heading text-[18px] opacity-70">畫</span>
      <span className="block text-[10.5px] font-bold tabular-nums opacity-80">+{count}</span>
    </span>
  );
  return onTap ? (
    <button type="button" onClick={onTap} aria-label={`${count} to find: ${label ?? ""}`} className={cx("album-back pressable grid place-items-center rounded-[5px]", aspect)}>
      {face}
    </button>
  ) : (
    <span aria-label={`${count} to find`} className={cx("album-back grid place-items-center rounded-[5px]", aspect)}>
      {face}
    </span>
  );
};

/** A set's cards in their own shape: scenes wide (the couple uncropped), book plates tall, portraits 3:4. */
const SET_SHAPE: Record<string, { grid: string; aspect: string }> = {
  bond: { grid: "grid-cols-2", aspect: "aspect-video" },
  tale: { grid: "grid-cols-2", aspect: "aspect-video" },
  talk: { grid: "grid-cols-2", aspect: "aspect-video" },
  walk: { grid: "grid-cols-2", aspect: "aspect-video" },
  book: { grid: "grid-cols-4", aspect: "aspect-[9/16]" },
};
const shapeOf = (set: AlbumSet) => SET_SHAPE[set.key.replace(/^art_/, "").split("_")[0]] ?? { grid: "grid-cols-4", aspect: "aspect-[3/4]" };

/** Where more of a set is found: its line, and a way there. */
const FindLine: React.FC<{ set: AlbumSet; onGo: () => void; next?: boolean }> = ({ set, onGo, next }) => (
  <div className="flex items-center gap-2">
    <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink-2">
      {next && <span className="mr-1.5 font-bold text-ink">Next · {set.label} ·</span>}
      {set.find}
    </p>
    {set.go && (
      <button type="button" onClick={onGo} className="pressable shrink-0 rounded-full border border-ink-2/25 px-2.5 py-1 text-[11.5px] font-bold text-ink">
        Go ›
      </button>
    )}
  </div>
);

export const AlbumShelf: React.FC<{
  entries: LoreArchiveEntry[];
  companions: Companion[];
  met: (c: Companion) => boolean;
  onOpenPlates: (plates: LightboxPlate[], index: number) => void;
}> = ({ entries, companions, met, onOpenPlates }) => {
  const albums = useMemo(() => companionAlbums(entries), [entries]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [lastId, setLastId] = useState<string | null>(null);
  const shown = companions.map((c) => ({ c, album: albums.get(c.id) })).filter((x) => x.album && met(x.c));
  const unmet = companions.filter((c) => !met(c)).length;
  if (!shown.length) return null;
  const done = shown.filter((x) => x.album!.seen >= x.album!.total).length;
  const sheet = shown.find((x) => x.c.id === (openId ?? lastId));
  const go = (set: AlbumSet) => {
    if (!set.go) return;
    setOpenId(null);
    requestJump(set.go.tab, set.go.sub);
  };
  return (
    <Panel>
      <ScrollHeader title="Albums" meta={`${done}/${shown.length} complete`} />
      <div className="grid grid-cols-4 gap-2">
        {shown.map(({ c, album }) => (
          <AlbumCard key={c.id} c={c} album={album!} onOpen={() => { setOpenId(c.id); setLastId(c.id); }} />
        ))}
        {unmet > 0 && (
          <span className="block">
            <span className="album-back grid aspect-[3/4] place-items-center rounded-[5px]">
              <span className="text-center">
                <span aria-hidden className="block font-heading text-[20px] opacity-70">?</span>
                <span className="block text-[9.5px] font-bold opacity-75">{unmet} unmet</span>
              </span>
            </span>
          </span>
        )}
      </div>
      <Sheet
        open={openId !== null}
        onClose={() => setOpenId(null)}
        title={sheet ? sheet.c.name : ""}
        subtitle={sheet ? `${sheet.album!.seen}/${sheet.album!.total} · ${pct(sheet.album!.seen, sheet.album!.total)}%` : undefined}
      >
        {sheet && (
          <div className="space-y-4">
            {(() => {
              // The set closest to done (then the fewest still to find).
              const next = sheet.album!.sets
                .filter((x) => x.cards.length < x.total)
                .sort((x, y) => y.cards.length / y.total - x.cards.length / x.total || x.total - x.cards.length - (y.total - y.cards.length))[0];
              return next ? <FindLine set={next} next onGo={() => go(next)} /> : null;
            })()}
            {sheet.album!.sets.map((set) => {
              const plates: LightboxPlate[] = set.cards.map((card) => ({ title: `${sheet.c.name} · ${card.label}`, subtitle: set.label, imageUrl: card.url }));
              const shape = shapeOf(set);
              const missing = Math.max(0, set.total - set.cards.length);
              return (
                <section key={set.key}>
                  <div className="mb-2 flex items-baseline justify-between">
                    <h4 className="font-heading text-[14px] font-extrabold text-ink">{set.label}</h4>
                    <span className="text-[11.5px] tabular-nums text-ink-3">{set.cards.length}/{set.total}{set.cards.length >= set.total ? " · 全" : ""}</span>
                  </div>
                  {set.cards.length < set.total && <div className="-mt-1 mb-2"><FindLine set={set} onGo={() => go(set)} /></div>}
                  <div className={cx("grid gap-2", shape.grid)}>
                    {set.cards.map((card, i) => (
                      <button key={card.url + i} type="button" onClick={() => onOpenPlates(plates, i)} className="album-card pressable block" aria-label={card.label}>
                        <span className={cx("relative block overflow-hidden rounded-[5px]", shape.aspect)}>
                          {/* The tile copy (thumbFor); the lightbox opens the original. */}
                          <DaoImg src={smallArt(thumbFor(card.url)) ?? card.url} alt="" loading="lazy" className={cx("h-full w-full object-cover", shape.aspect === "aspect-video" ? "object-center" : "object-top")} />
                          <HoloFoil url={card.url} />
                        </span>
                      </button>
                    ))}
                    {missing > 0 && <CardBack count={missing} aspect={shape.aspect} label={set.find} onTap={set.go ? () => go(set) : undefined} />}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </Sheet>
    </Panel>
  );
};
