// The Collection Log (data/collection, game/collectionLog.ts): a full page of shelves (each hunting ground, the
// spirit pets, the skilling garb) with every slot drawn, found or still greyed; your collector's rank on top; the slim
// row that opens it (Character › Life, World › Hunt); and the small centred card when a creature yields a keepsake,
// with what the companion beside you says about it.
import { undertakingArtPosition } from "../../data/undertakings/artFocus";
import { haptic } from "../../utils/haptics";
import React, { useEffect, useMemo, useState } from "react";
import { LogMomentCard } from "./LogMomentCard";
import type { GameState } from "../../types/game";
import type { OutfitPiece } from "../../data/skills/outfits";
import { OUTFIT_BY_SKILL } from "../../data/skills/outfits";
import { undertakingOf } from "../../data/undertakings";
import { SPIRIT_PETS } from "../../data/skills/milestones";
import { artFor } from "../../data/artRegistry";
import { LOG_PAGES, LOG_RANKS, LOG_SLOT_BY_ID, TROPHIES, type LogPage, type LogSlot } from "../../data/collection";
import { GEAR_LINE_RECIPES, LEGENDARY_RECIPES } from "../../data/martial/gearLines";
import { CUB_BY_ZONE } from "../../data/martial/guardianMarks";
import { WORK_TOGETHER } from "../../data/companions/workTogether";
import { TRAIL_TREASURES } from "../../data/trails/riddles";
import { seasonWriting } from "../../data/seasons";

const TREASURE_BY_ID = new Map(TRAIL_TREASURES.map((t) => [t.id, t]));
import { findMonster } from "../../game/martialEngine";
import { collectionProgress, getCollection, logCount, markFindsShown, markPageSeen, pageProgress, unshownFinds, type CollectionFind } from "../../game/collectionLog";
import { personalize } from "../../game/playerName";
import { Button, FullScreenPage, ItemIcon, Panel, ProgressBar, Seal, Sheet, cx } from "../ui";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { OutfitPieceArt } from "../skills/Outfits";
import { Portrait } from "../companions/shared";
import { cardMustWait, claimCardTurn } from "../../utils/windowNav";

const RECIPES = new Map([...GEAR_LINE_RECIPES, ...LEGENDARY_RECIPES].map((r) => [r.id, r]));
const PCT = (n: number) => `${Math.round(n * 100)}%`;

/** The words that go with a slot: a keepsake's line, a pet's, a garb's, an artifact's lore. */
function slotLine(slot: LogSlot): string | undefined {
  if (slot.kind === "trophy") return TROPHIES[slot.ref]?.line;
  if (slot.kind === "cub") return CUB_BY_ZONE.get(slot.ref)?.desc;
  if (slot.kind === "pet") return SPIRIT_PETS.find((p) => p.id === slot.ref)?.desc;
  if (slot.kind === "outfit") return OUTFIT_BY_SKILL.get(slot.ref.split(":")[0] as never)?.flavour;
  if (slot.kind === "joint") return WORK_TOGETHER[slot.ref]?.keepsake.line;
  if (slot.kind === "treasure") return TREASURE_BY_ID.get(slot.ref)?.line;
  if (slot.kind === "undertaking") return undertakingOf(slot.ref)?.hook;
  if (slot.kind === "lantern") { const d = seasonWriting(slot.ref)?.festival.keepsake.desc; return d ? personalize(d) : undefined; }
  return RECIPES.get(slot.ref)?.desc;
}

/** Where a slot's thing comes from (a keepsake made together names the companion). */
const slotFrom = (game: GameState, slot: LogSlot) =>
  slot.from.replace("{companion}", game.companions.find((c) => c.id === slot.ref)?.name ?? "a companion");

/** A slot's picture: found in full colour, or a grey shadow of it. */
export const LogSlotArt: React.FC<{ slot: LogSlot; found: boolean; size?: number }> = ({ slot, found, size = 56 }) => {
  const small = size <= 64;
  if (slot.kind === "outfit") {
    const [skill, piece] = slot.ref.split(":");
    return <OutfitPieceArt skill={skill as never} piece={piece as OutfitPiece} owned={found} size={size} />;
  }
  if (slot.kind === "trophy") {
    // The keepsake's own painting; until Gemini paints it, the creature it came from.
    const own = artFor("trophies", slot.ref, small);
    const src = own ?? artFor("creatures", slot.ref, small);
    return (
      <span
        className={cx("log-trophy relative grid place-items-center overflow-hidden rounded-lg", found ? "log-found" : "log-empty", slot.grand && "log-grand")}
        style={{ width: size, height: size }}
      >
        {src ? (
          <img src={src} alt="" draggable={false} className={cx("h-full w-full", own ? "object-contain p-1" : "object-cover", !found && "opacity-25 grayscale")} />
        ) : (
          <Seal glyph="珍" tone={found ? "gold" : "muted"} size={Math.round(size * 0.55)} />
        )}
      </span>
    );
  }
  if (slot.kind === "treasure") {
    // A trail treasure: its painting (treasures/<id>) once Gemini paints it, else its seal.
    const art = artFor("treasures", slot.ref, small);
    const t = TREASURE_BY_ID.get(slot.ref);
    return (
      <span className={cx("log-trophy relative grid place-items-center overflow-hidden rounded-lg", found ? "log-found" : "log-empty", slot.grand && found && "log-grand")} style={{ width: size, height: size }}>
        {art ? (
          <img src={art} alt="" draggable={false} className={cx("h-full w-full object-contain p-1", !found && "opacity-25 grayscale")} />
        ) : (
          <Seal glyph={t?.glyph ?? "寶"} tone={found ? "gold" : "muted"} size={Math.round(size * 0.55)} />
        )}
      </span>
    );
  }
  if (slot.kind === "lantern") {
    // A Lantern Festival's keepsake (keepsakes/lantern_<companion id>), else its seal.
    const art = artFor("keepsakes", `lantern_${slot.ref}`, small);
    return (
      <span className={cx("log-trophy relative grid place-items-center overflow-hidden rounded-lg", found ? "log-found" : "log-empty")} style={{ width: size, height: size }}>
        {art ? (
          <img src={art} alt="" draggable={false} className={cx("h-full w-full object-contain p-1", !found && "opacity-25 grayscale")} />
        ) : (
          <Seal glyph="燈" tone={found ? "gold" : "muted"} size={Math.round(size * 0.55)} />
        )}
      </span>
    );
  }
  if (slot.kind === "undertaking") {
    // Finished together: its painting (undertakings/<companionId>), else the companion's face.
    const src = artFor("undertakings", slot.ref, small) ?? artFor("figures/companions", slot.ref, small);
    const own = Boolean(artFor("undertakings", slot.ref, small));
    return (
      <span className={cx("log-trophy relative grid place-items-center overflow-hidden rounded-lg", found ? "log-found log-grand" : "log-empty")} style={{ width: size, height: size }}>
        {src ? (
          <img src={src} alt="" draggable={false} style={own ? { objectPosition: undertakingArtPosition(slot.ref) } : undefined} className={cx("h-full w-full object-cover", !own && "origin-top scale-[1.6] object-top", !found && "opacity-25 grayscale")} />
        ) : (
          <Seal glyph="作" tone={found ? "gold" : "muted"} size={Math.round(size * 0.55)} />
        )}
      </span>
    );
  }
  if (slot.kind === "joint") {
    // Made together: its painting (keepsakes/<companionId>) once Gemini paints it, else the companion's face.
    const own = artFor("keepsakes", slot.ref, small);
    const src = own ?? artFor("figures/companions", slot.ref, small);
    return (
      <span className={cx("log-trophy relative grid place-items-center overflow-hidden rounded-lg", found ? "log-found" : "log-empty")} style={{ width: size, height: size }}>
        {src ? (
          <img src={src} alt="" draggable={false} className={cx("h-full w-full", own ? "object-contain p-1" : "object-cover object-top scale-[1.6] origin-top", !found && "opacity-25 grayscale")} />
        ) : (
          <Seal glyph="緣" tone={found ? "gold" : "muted"} size={Math.round(size * 0.55)} />
        )}
      </span>
    );
  }
  if (slot.kind === "cub") {
    // A guardian's cub: its painting (cubs/<zoneId>) once Gemini paints it, else its seal.
    const art = artFor("cubs", slot.ref, small);
    return (
      <span className={cx("log-trophy relative grid place-items-center overflow-hidden rounded-lg", found ? "log-found log-grand" : "log-empty")} style={{ width: size, height: size }}>
        {art ? (
          <img src={art} alt="" draggable={false} className={cx("h-full w-full object-contain p-1", !found && "opacity-25 grayscale")} />
        ) : (
          <Seal glyph={CUB_BY_ZONE.get(slot.ref)?.glyph ?? "獸"} tone={found ? "gold" : "muted"} size={Math.round(size * 0.55)} />
        )}
      </span>
    );
  }
  // Gear and pets in the same tile as every other slot (empty: one dashed frame for every kind; found: gold-edged),
  // the picture bare inside it (a tile of their own made the shelf a mix of three frames).
  const inner = Math.round(size * 0.82);
  const icon =
    slot.kind === "pet" ? (
      <ItemIcon kind="pet" itemKey={slot.ref} size={inner} rarity={null} bare />
    ) : (
      <ItemIcon kind="gear" itemKey={RECIPES.get(slot.ref)?.slot ?? "weapon"} artKey={slot.ref} size={inner} rarity={null} bare />
    );
  return (
    <span
      className={cx("log-trophy relative grid place-items-center overflow-hidden rounded-lg", found ? "log-found" : "log-empty", found && slot.grand && "log-grand")}
      style={{ width: size, height: size }}
    >
      <span className={cx("grid place-items-center", !found && "opacity-30 grayscale")}>{icon}</span>
    </span>
  );
};

/** One shelf's slots, four to a row. */
const SlotGrid: React.FC<{ game: GameState; page: LogPage; seen: Set<string>; onPick: (s: LogSlot) => void }> = ({ game, page, seen, onPick }) => (
  <div className="grid grid-cols-4 gap-x-2 gap-y-3">
    {page.slots.map((s) => {
      const n = logCount(game, s);
      return (
        <button key={s.id} type="button" onClick={() => onPick(s)} className="pressable flex min-w-0 flex-col items-center text-center" aria-label={n ? s.name : "Not yet found"}>
          <span className="relative">
            <LogSlotArt slot={s} found={n > 0} size={60} />
            {n > 1 && <span className="absolute -bottom-1 -right-1 rounded-full bg-paper-4 px-1 text-[10px] font-bold tabular-nums text-ink-2 shadow">×{n}</span>}
            {n > 0 && !seen.has(s.id) && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_6px_var(--gold)]" />}
          </span>
          <span className={cx("mt-1 line-clamp-2 w-full text-[10.5px] font-semibold leading-tight", n ? "text-ink" : "text-ink-3")}>{n ? s.name : "?"}</span>
        </button>
      );
    })}
  </div>
);

/** Your collector's rank and the next. */
const RankCard: React.FC<{ game: GameState }> = ({ game }) => {
  const p = collectionProgress(game);
  const reached = LOG_RANKS.filter((r) => p.got >= r.at);
  const xp = reached.reduce((s, r) => s + (r.effects.skillXp ?? 0), 0);
  const spoils = reached.reduce((s, r) => s + (r.effects.huntSpoils ?? 0), 0);
  const from = p.rank?.at ?? 0;
  return (
    <Panel animate>
      <div className="flex items-center gap-3">
        <Seal glyph="藏" tone={p.rank ? "gold" : "muted"} size={40} />
        <div className="min-w-0 flex-1">
          <div className="truncate font-heading text-[15px] font-bold text-ink">{p.rank?.title ?? "No rank yet"}</div>
          <div className="text-[11.5px] text-ink-3">
            {p.got} / {p.total}
            {reached.length > 0 && <span className="text-jade"> · +{PCT(xp)} skill XP · +{PCT(spoils)} spoils</span>}
          </div>
        </div>
      </div>
      {p.next && (
        <div className="mt-2.5">
          <ProgressBar value={(p.got - from) / (p.next.at - from)} tone="gold" size="sm" />
          <div className="mt-1 flex justify-between text-[11px] text-ink-3">
            <span className="truncate">{p.next.title}</span>
            <span className="shrink-0 tabular-nums">
              {p.got} / {p.next.at}
            </span>
          </div>
        </div>
      )}
    </Panel>
  );
};

/** A shelf on the overview: its name, how full, a mark for something new. */
const ShelfButton: React.FC<{ game: GameState; page: LogPage; seen: Set<string>; onOpen: () => void }> = ({ game, page, seen, onOpen }) => {
  const { got, total } = pageProgress(game, page);
  const fresh = page.slots.some((s) => !seen.has(s.id) && logCount(game, s) > 0);
  const lead = page.zi !== undefined ? artFor("zones", page.id, true) : undefined;
  return (
    <button
      type="button"
      onClick={onOpen}
      className={cx("log-shelf pressable relative flex min-h-[56px] items-center gap-2.5 overflow-hidden rounded-lg border px-2.5 py-2 text-left", got === total ? "border-gold/60" : "border-[color:var(--hairline)]")}
    >
      {lead && <img src={lead} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16]" />}
      <span className="relative min-w-0 flex-1">
        <span className="line-clamp-2 block text-[12.5px] font-bold leading-tight text-ink">{page.title.replace(/^The /, "")}</span>
        <span className="mt-1 block h-1 bar-groove overflow-hidden rounded-full">
          <span className="block h-full rounded-full bar-gold" style={{ width: `${(got / total) * 100}%` }} />
        </span>
      </span>
      <span className={cx("relative shrink-0 text-[11.5px] font-semibold tabular-nums", got === total ? "text-gold" : "text-ink-3")}>
        {got}/{total}
      </span>
      {fresh && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-gold shadow-[0_0_6px_var(--gold)]" />}
    </button>
  );
};

/** The Collection Log page. */
export const CollectionLogPage: React.FC<{
  game: GameState;
  setGame: React.Dispatch<React.SetStateAction<GameState>>;
  open: boolean;
  onClose: () => void;
  startPage?: string | null;
}> = ({ game, setGame, open, onClose, startPage }) => {
  const [pageId, setPageId] = useState<string | null>(startPage ?? null);
  const [picked, setPicked] = useState<LogSlot | null>(null);
  const [lastOpen, setLastOpen] = useState(open);
  if (open !== lastOpen) {
    setLastOpen(open);
    if (open) setPageId(startPage ?? null);
  }
  const page = pageId ? LOG_PAGES.find((p) => p.id === pageId) ?? null : null;
  // The “new” marks as they were when the page opened: looking at a shelf clears them after you leave it.
  const seenNow = useMemo(() => new Set(getCollection(game).seen ?? []), [game.collection?.seen]); // eslint-disable-line react-hooks/exhaustive-deps
  const [seenAtOpen, setSeenAtOpen] = useState(seenNow);
  useEffect(() => {
    if (!page) setSeenAtOpen(seenNow);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageId, open]);
  useEffect(() => {
    if (open && page) setGame((g) => markPageSeen(g, page));
  }, [open, page, setGame, game.collection?.got]);

  const grounds = LOG_PAGES.filter((p) => p.group === "grounds");
  const crafts = LOG_PAGES.filter((p) => p.group === "crafts");
  const n = picked ? logCount(game, picked) : 0;
  const pickedCreature = picked?.kind === "trophy" ? findMonster(picked.ref)?.monster : undefined;
  return (
    <FullScreenPage open={open} onClose={onClose} title="Collection Log" subtitle={page ? page.title : undefined}>
      <div className="mx-auto max-w-2xl space-y-3 px-3 pb-16 pt-3">
        {!page && (
          <>
            <RankCard game={game} />
            <div className="grid grid-cols-2 gap-2">
              {grounds.map((p) => (
                <ShelfButton key={p.id} game={game} page={p} seen={seenAtOpen} onOpen={() => setPageId(p.id)} />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {crafts.map((p) => (
                <ShelfButton key={p.id} game={game} page={p} seen={seenAtOpen} onOpen={() => setPageId(p.id)} />
              ))}
            </div>
          </>
        )}
        {page && (
          <>
            <Panel animate>
              <div className="mb-3 flex items-center justify-between text-[12px] text-ink-3">
                <span className="tabular-nums">
                  {pageProgress(game, page).got} / {page.slots.length}
                </span>
              </div>
              <SlotGrid game={game} page={page} seen={seenAtOpen} onPick={setPicked} />
            </Panel>
            <Button variant="quiet" block onClick={() => setPageId(null)}>
              ‹ All shelves
            </Button>
          </>
        )}
      </div>
      <Sheet
        open={Boolean(picked)}
        onClose={() => setPicked(null)}
        title={picked ? (n ? picked.name : "Not yet found") : ""}
        subtitle={picked ? (n > 1 ? `Found ×${n}` : n ? "Found" : slotFrom(game, picked)) : undefined}
        leading={picked ? <LogSlotArt slot={picked} found={n > 0} size={40} /> : undefined}
      >
        {picked && (
          <div className="space-y-3 pb-2 text-center">
            <div className="mx-auto w-fit">
              <LogSlotArt slot={picked} found={n > 0} size={120} />
            </div>
            {n > 0 && slotLine(picked) && <p className="text-[13px] italic leading-snug text-ink-2">{slotLine(picked)}</p>}
            <p className="text-[12px] text-ink-3">{n > 0 ? slotFrom(game, picked) : pickedCreature ? `From ${pickedCreature.name}` : slotFrom(game, picked)}</p>
          </div>
        )}
      </Sheet>
    </FullScreenPage>
  );
};

const OPEN_EVENT = "dao:open-collection-log";
/** Opens the Collection Log from anywhere (its one page lives in CollectionLogHost, mounted by the app). */
export const openCollectionLog = (page?: string | null) => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: page ?? null }));

/** The slim row that opens the log (Character › Life, World › Hunt). */
export const CollectionLogRow: React.FC<{ game: GameState; className?: string }> = ({ game, className }) => {
  const p = collectionProgress(game);
  return (
    <button
      type="button"
      onClick={() => openCollectionLog()}
      className={cx("log-row pressable relative flex min-h-[48px] w-full items-center gap-2 rounded-lg border border-gold/35 px-2.5 py-1.5 text-left", className)}
    >
      <Seal glyph="藏" tone={p.rank ? "gold" : "muted"} size={30} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12.5px] font-bold text-ink">Collection Log</span>
        <span className="block truncate text-[11px] text-ink-3">
          {p.got} / {p.total}
          {p.rank ? ` · ${p.rank.title}` : ""}
        </span>
      </span>
      {p.fresh > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold shadow-[0_0_6px_var(--gold)]" />}
    </button>
  );
};

/** The small centred card when something new fills a slot from the hunt (with the companion's word). */
const RareFindCard: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>>; hold?: boolean }> = ({ game, setGame, hold }) => {
  const pending = unshownFinds(game);
  const [shown, setShown] = useState<CollectionFind | null>(null);
  const [more, setMore] = useState(0);
  const top = pending[0];
  // Waits its turn: never over another card or window (a mastery perk, a level-up), checked every second and a half.
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!top || shown || hold) return;
    if (cardMustWait()) {
      const t = window.setTimeout(() => setTick((n) => n + 1), 1500);
      return () => window.clearTimeout(t);
    }
    claimCardTurn();
    setShown(top);
    haptic.rare();
    setMore(pending.length - 1);
    setGame((g) => markFindsShown(g));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [top?.id, top?.at, hold, tick]);
  const slot = shown ? LOG_SLOT_BY_ID.get(shown.id) : undefined;
  const companion = shown?.companionId ? game.companions.find((c) => c.id === shown.companionId) : undefined;
  const page = slot ? LOG_PAGES.find((p) => p.slots.includes(slot)) : undefined;
  const p = collectionProgress(game);
  return (
    <ParchmentDialog
      open={Boolean(shown && slot)}
      onClose={() => setShown(null)}
      placement="center"
      width="md"
      closeLabel="Close"
      title={slot?.name ?? ""}
      subtitle={shown?.creature ? `From ${shown.creature}` : undefined}
      leading={<Seal glyph="藏" tone="gold" size={40} stamp="moment" />}
      footer={
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" onClick={() => setShown(null)}>
            Close
          </Button>
          <Button
            variant="jade"
            onClick={() => {
              setShown(null);
              openCollectionLog(page?.id);
            }}
          >
            Collection Log
          </Button>
        </div>
      }
    >
      {shown && slot && (
        <div className="space-y-3 py-1 text-center">
          <div className="outfit-reveal mx-auto w-fit">
            <LogSlotArt slot={slot} found size={112} />
          </div>
          {slotLine(slot) && <p className="text-[12.5px] italic leading-snug text-ink-2">{slotLine(slot)}</p>}
          {companion && shown.line && (
            <div className="flex items-start gap-2.5 rounded-lg bg-paper-3/60 p-2.5 text-left">
              <Portrait c={companion} round className="h-10 w-10" />
              <p className="min-w-0 flex-1 text-[12.5px] leading-snug text-ink">
                <b className="font-semibold text-ink-2">{companion.name}: </b>“{personalize(shown.line)}”
              </p>
            </div>
          )}
          <p className="text-[12px] font-semibold text-gold">
            {p.got} / {p.total}
            {more > 0 ? ` · +${more} more new` : ""}
          </p>
        </div>
      )}
    </ParchmentDialog>
  );
};

/** The log's one page and the rare-find card, mounted once by the app. */
export const CollectionLogHost: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>>; hold?: boolean }> = ({ game, setGame, hold }) => {
  const [open, setOpen] = useState<{ page: string | null } | null>(null);
  useEffect(() => {
    const on = (e: Event) => setOpen({ page: (e as CustomEvent<string | null>).detail ?? null });
    window.addEventListener(OPEN_EVENT, on);
    return () => window.removeEventListener(OPEN_EVENT, on);
  }, []);
  return (
    <>
      <RareFindCard game={game} setGame={setGame} hold={hold || Boolean(open)} />
      {/* A page complete or a new rank: after the find that did it. */}
      <LogMomentCard game={game} setGame={setGame} hold={hold || Boolean(open) || unshownFinds(game).length > 0} />
      <CollectionLogPage game={game} setGame={setGame} open={Boolean(open)} onClose={() => setOpen(null)} startPage={open?.page ?? null} />
    </>
  );
};
