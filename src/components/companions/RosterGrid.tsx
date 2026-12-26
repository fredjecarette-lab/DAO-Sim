// The roster as portraits (playtest, Nov 2026: “the My Sect list is going to get long… a roster with just the
// character portraits, 2 or 4 per row, like the views of a folder on your PC”). Anyone with something waiting wears a
// small vermilion seal on her portrait's corner, like a chop mark on a painting, its character saying what waits
// (信 messages, 言 a conversation, 心 a heart event, 門 at your gate, 歉 strained); it breathes slowly and sends out an
// ink glow now and then, and a soft light passes over the portrait (playtest, Dec 2026: the old gold ring looked
// basic next to the rest).
import React from "react";
import type { Companion } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { rosterPortrait } from "../../data/companionIllustrations";
import { smallArt } from "../../utils/smallArt";
import { Seal, cx } from "../ui";
import { shortStatus } from "./CompanionCard";

/** The seal's character for what is waiting (CompanionCard.companionStatus). */
function statusGlyph(status: string): string {
  if (status.startsWith("Strained")) return "歉";
  if (status.startsWith("New messages")) return "信";
  if (status.startsWith("New conversation")) return "言";
  if (status.startsWith("New heart")) return "心";
  if (status.startsWith("Waiting at your gate")) return "門";
  return "言";
}
const SEAL_SIZE: Record<2 | 3 | 4, number> = { 2: 30, 3: 25, 4: 20 };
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
            <span
              className={cx(
                "relative block aspect-[3/4] w-full overflow-hidden border bg-paper-3",
                cols === 4 ? "rounded-lg" : "rounded-xl",
                status ? "roster-waiting border-gold/45" : "border-ink-2/20"
              )}
            >
              {status && <span aria-hidden="true" className="roster-sheen pointer-events-none absolute inset-0 z-[1]" />}
              <DaoImg
                src={(cols >= 3 ? smallArt(rosterPortrait(c)) : rosterPortrait(c)) ?? c.portraitUrl}
                alt=""
                className="h-full w-full object-cover object-top"
              />
              {inCircle && (
                <span aria-hidden="true" className="absolute left-1 top-1 rounded-full bg-lacquer/75 px-1.5 text-[10px] font-bold leading-[16px] text-gold-2">
                  ★
                </span>
              )}
            </span>
            {status && (
              <span aria-hidden="true" className={cx("roster-seal absolute z-[2]", cols === 4 ? "right-1 top-1" : "right-1.5 top-1.5")}>
                <span className="roster-seal-glow" />
                <Seal glyph={statusGlyph(status)} tone="vermilion" size={SEAL_SIZE[cols]} />
              </span>
            )}
          </span>
          <span className={cx("mt-1 block w-full truncate font-heading font-bold leading-tight text-ink", cols === 4 ? "text-[11.5px]" : cols === 3 ? "text-[12.5px]" : "text-[14px]")}>
            {cols >= 3 ? c.name.replace(/^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch|Lady)\s+/, "") : c.name}
          </span>
          {cols === 2 && (
            <span className={cx("block w-full truncate text-[11.5px] leading-snug", status ? "font-semibold text-jade" : "text-ink-3")}>
              {status ? shortStatus(status) : c.title}
            </span>
          )}
        </button>
      </li>
    ))}
  </ul>
);
