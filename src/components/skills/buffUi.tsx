// A timed buff on its item's row: a tag while it runs, and the Keep up switch that has the next one used by itself
// when it lapses (game/consumables.ts). The halls' lists and the Bag share these; the station (or the Bag) provides
// the game and the action, so the rows need no extra props.

import React from "react";
import { activeBuff, buffOfItem, buffStock, keptItem } from "../../game/consumables";
import type { GameState } from "../../types/game";
import type { BuffSource } from "../../types/skills";
import { Tag } from "../world/parts";
import { Button, cx } from "../ui";

export const BuffUi = React.createContext<{ game: GameState; setKeepUp: (source: BuffSource, itemId: string | null) => void } | null>(null);

/** "23m", "1h 05m", "40s". */
export const buffTimeLeft = (endsAt: number, now = Date.now()): string => {
  const s = Math.max(0, Math.round((endsAt - now) / 1000));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
};

/** On the row of the item whose buff runs now: "Active 23m" (with ↻ while it is kept up). */
export const ActiveBuffTag: React.FC<{ source: BuffSource; itemId: string }> = ({ source, itemId }) => {
  const ctx = React.useContext(BuffUi);
  if (!ctx) return null;
  const b = activeBuff(ctx.game, source);
  const kept = keptItem(ctx.game, source) === itemId;
  if (b?.itemId === itemId) return <Tag tone="jade">Active {buffTimeLeft(b.endsAt)}{kept ? " ↻" : ""}</Tag>;
  // Kept up, but the bag is empty: say so where it would have been running.
  return kept && buffStock(ctx.game, source, itemId) <= 0 ? <Tag tone="vermilion">Kept up · none left</Tag> : null;
};

/** Whether an item's row has the switch: it gives a timed buff and is in the bag (or is the kept one). */
export const keepUpShown = (game: GameState | undefined, source: BuffSource, itemId: string): boolean =>
  Boolean(game && buffOfItem(source, itemId) && (keptItem(game, source) === itemId || buffStock(game, source, itemId) > 0));

/** The switch. */
export const KeepUpButton: React.FC<{ source: BuffSource; itemId: string; className?: string; solid?: boolean }> = ({ source, itemId, className, solid }) => {
  const ctx = React.useContext(BuffUi);
  if (!ctx || !keepUpShown(ctx.game, source, itemId)) return null;
  const kept = keptItem(ctx.game, source) === itemId;
  return (
    <Button
      variant={solid ? (kept ? "jade" : "quiet") : "ghost"}
      size="sm"
      className={cx(!solid && kept && "!text-jade", className)}
      aria-pressed={kept}
      onClick={() => ctx.setKeepUp(source, kept ? null : itemId)}
    >
      {kept ? "Kept up ✓" : "Keep up"}
    </Button>
  );
};
