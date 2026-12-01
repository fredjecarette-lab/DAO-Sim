// The roster as portraits (playtest, Nov 2026: “the My Sect list is going to get long… a roster with just the
// character portraits, 2 or 4 per row, like the views of a folder on your PC”). Anyone with something waiting (a new
// conversation, messages, a heart event, waiting at your gate) has a slow gold ring breathing around her portrait.
import React from "react";
import type { Companion } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { smallArt } from "../../utils/smallArt";
import { cx } from "../ui";
import "./rosterGrid.css";

export type RosterView = "list" | "grid2" | "grid3" | "grid4";

export interface RosterGridTile {
  c: Companion;
  /** What is waiting with her (companionStatus), or null. */
  status: string | null;
  inCircle: boolean;
  onOpen: () => void;
}

/** Portraits a little smaller than their column, with room between them (playtest: “a bit smaller so there is a bit
 *  of spacing between them”). */
const GRID: Record<2 | 3 | 4, string> = {
  2: "grid-cols-2 gap-x-7 gap-y-5 px-4",
  3: "grid-cols-3 gap-x-5 gap-y-4 px-2",
  4: "grid-cols-4 gap-x-3.5 gap-y-3.5 px-1",
};

export const RosterGrid: React.FC<{ tiles: RosterGridTile[]; cols: 2 | 3 | 4 }> = ({ tiles, cols }) => (
  <ul className={cx("grid", GRID[cols])} aria-label="Companions">
    {tiles.map(({ c, status, inCircle, onOpen }) => (
      <li key={c.id}>
        <button
          type="button"
          onClick={onOpen}
          className="pressable group flex w-full flex-col items-center text-center"
          aria-label={`${c.name}${status ? `: ${status}` : ""}`}
        >
          <span className={cx("relative block w-full", cols === 4 ? "rounded-lg" : "rounded-xl")}>
            {status && <span aria-hidden="true" className={cx("roster-glow absolute -inset-[3px]", cols === 4 ? "rounded-[11px]" : "rounded-[15px]")} />}
            <span
              className={cx(
                "relative block aspect-[3/4] w-full overflow-hidden border bg-paper-3",
                cols === 4 ? "rounded-lg" : "rounded-xl",
                status ? "border-gold-2" : "border-ink-2/20"
              )}
            >
              <DaoImg
                src={(cols >= 3 ? smallArt(c.portraitUrl) : c.portraitUrl) ?? c.portraitUrl}
                alt=""
                className="h-full w-full object-cover object-top"
              />
              {inCircle && (
                <span aria-hidden="true" className="absolute left-1 top-1 rounded-full bg-lacquer/75 px-1.5 text-[10px] font-bold leading-[16px] text-gold-2">
                  ★
                </span>
              )}
            </span>
          </span>
          <span className={cx("mt-1 block w-full truncate font-heading font-bold leading-tight text-ink", cols === 4 ? "text-[11.5px]" : cols === 3 ? "text-[12.5px]" : "text-[14px]")}>
            {cols >= 3 ? c.name.replace(/^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch|Lady)\s+/, "") : c.name}
          </span>
          {cols === 2 && (
            <span className={cx("block w-full truncate text-[11.5px] leading-snug", status ? "font-semibold text-jade" : "text-ink-3")}>
              {status ?? c.title}
            </span>
          )}
        </button>
      </li>
    ))}
  </ul>
);
