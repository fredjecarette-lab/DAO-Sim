// The roster as portraits (playtest, Nov 2026: “the My Sect list is going to get long… a roster with just the
// character portraits, 2 or 4 per row, like the views of a folder on your PC”). Anyone with something waiting wears a
// small vermilion seal on her portrait's corner, like a chop mark on a painting, its character saying what waits
// (信 messages, 候 someone waits on them, 心 a heart event, 門 at your gate, 歉 strained); a new talk has no seal, only a small jade dot: it keeps. It breathes slowly and sends out an
// ink glow now and then, and at 2 a row a soft light passes over the portrait (playtest, Dec 2026: the old gold ring looked
// basic next to the rest).
import React from "react";
import type { Companion } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { rosterPortrait } from "../../data/companionIllustrations";
import { tileFor } from "../../data/artRegistry";
import { smallArt } from "../../utils/smallArt";
import { Seal, cx } from "../ui";
import { companionStatus, keeps, sameCard, shortStatus, type RosterEntryProps } from "./CompanionCard";

/** The seal's character for what is waiting (CompanionCard.companionStatus). */
function statusGlyph(status: string): string {
  if (status.startsWith("Strained")) return "歉";
  if (status.startsWith("New messages")) return "信";
  if (status.startsWith("Someone waits")) return "候";
  if (status.startsWith("New heart")) return "心";
  if (status.startsWith("Waiting at your gate")) return "門";
  return "言";
}
const SEAL_SIZE: Record<2 | 3 | 4, number> = { 2: 30, 3: 25, 4: 20 };
import "./rosterGrid.css";

export type RosterView = "list" | "grid2" | "grid3" | "grid4";

export interface RosterGridTile extends RosterEntryProps {
  inCircle: boolean;
}

/** Portraits a little smaller than their column, with room between them (playtest: “a bit smaller so there is a bit
 *  of spacing between them”). */
const GRID: Record<2 | 3 | 4, string> = {
  2: "grid-cols-2 gap-x-7 gap-y-5 px-4",
  3: "grid-cols-3 gap-x-5 gap-y-4 px-2",
  4: "grid-cols-4 gap-x-3.5 gap-y-3.5 px-1",
};

/** The picture at a tile's size: a season's outfit as its tile copy (they came as whole paintings, up to 1200 x 1600
 *  each, and scrolling a full court dropped frames; owner, Dec 2026), a portrait as its small copy from 3 a row. */
function tileArt(c: Companion, cols: 2 | 3 | 4): string {
  const url = tileFor(rosterPortrait(c));
  return (cols >= 3 ? smallArt(url) : url) ?? c.portraitUrl;
}

// One tile, drawn again only when something it shows changed (sameCard, as the list's cards): every game tick rebuilt
// the whole grid, and looked up each companion's next talk for its seal.
const RosterTile = React.memo<RosterGridTile & { cols: 2 | 3 | 4 }>(
  ({ c, gameState, unread, milestoneReady, canTalk, arrived, inCircle, onOpen, cols }) => {
    const said = companionStatus(c, gameState, { unread, milestoneReady, canTalk, arrived });
    const quiet = keeps(said);
    const status = quiet ? null : said;
    return (
      <li data-ambient="">
        <button
          type="button"
          onClick={onOpen}
          className="pressable group flex w-full flex-col items-center text-center"
          aria-label={`${c.name}${said ? `: ${said}` : ""}`}
        >
          <span className={cx("relative block w-full", cols === 4 ? "rounded-lg" : "rounded-xl")}>
            <span
              className={cx(
                "relative block aspect-[3/4] w-full overflow-hidden border bg-paper-3",
                cols === 4 ? "rounded-lg" : "rounded-xl",
                status ? "roster-waiting border-gold/45" : "border-ink-2/20"
              )}
            >
              {/* 2 a row only: a light moving inside every rounded tile of a full court was the dearest thing on the page. */}
              {status && cols === 2 && <span aria-hidden="true" className="roster-sheen pointer-events-none absolute inset-0 z-[1]" />}
              <DaoImg
                src={tileArt(c, cols)}
                alt=""
                className="h-full w-full object-cover object-top"
              />
              {inCircle && (
                <span aria-hidden="true" className="absolute left-1 top-1 rounded-full bg-lacquer/75 px-1.5 text-[10px] font-bold leading-[16px] text-gold-2">
                  ★
                </span>
              )}
            </span>
            {quiet && <span aria-hidden="true" className={cx("absolute z-[2] rounded-full bg-[#5fb58d] ring-2 ring-black/35", cols === 4 ? "right-1.5 top-1.5 h-2 w-2" : "right-2 top-2 h-2.5 w-2.5")} />}
            {status && (
              <span aria-hidden="true" className={cx("roster-seal absolute z-[2]", cols === 4 ? "right-1 top-1" : "right-1.5 top-1.5")}>
                <span className="roster-seal-beat">
                  <span className="roster-seal-glow" />
                  <Seal glyph={statusGlyph(status)} tone="vermilion" size={SEAL_SIZE[cols]} className="align-top" />
                </span>
              </span>
            )}
          </span>
          <span className={cx("mt-1 block w-full truncate font-heading font-bold leading-tight text-ink", cols === 4 ? "text-[11.5px]" : cols === 3 ? "text-[12.5px]" : "text-[14px]")}>
            {cols >= 3 ? c.name.replace(/^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch|Lady)\s+/, "") : c.name}
          </span>
          {cols === 2 && (
            <span className={cx("block w-full truncate text-[11.5px] leading-snug", status ? "font-semibold text-jade" : "text-ink-3")}>
              {said ? shortStatus(said) : c.title}
            </span>
          )}
        </button>
      </li>
    );
  },
  (a, b) => a.cols === b.cols && a.inCircle === b.inCircle && sameCard(a, b),
);

export const RosterGrid: React.FC<{ tiles: RosterGridTile[]; cols: 2 | 3 | 4 }> = ({ tiles, cols }) => (
  <ul className={cx("grid", GRID[cols])} aria-label="Companions">
    {tiles.map((t) => (
      <RosterTile key={t.c.id} {...t} cols={cols} />
    ))}
  </ul>
);
