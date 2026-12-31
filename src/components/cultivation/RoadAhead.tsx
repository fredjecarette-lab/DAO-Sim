import React from "react";
import type { GameState } from "../../types/game";
import { roadAhead } from "../../game/roadAhead";
import { Panel, ScrollHeader, StatTile, cx } from "../ui";
import { roman } from "../story/storyShared";

/** The story's twelve chapters as a string of beads: those lived, the one you are in, those to come. */
const Beads: React.FC<{ chapter: number; chapters: number; ended: boolean; night?: boolean }> = ({ chapter, chapters, ended, night }) => (
  <span className="road-beads flex items-center" role="img" aria-label={ended ? "The main story is told" : `Chapter ${chapter} of ${chapters}`}>
    {Array.from({ length: chapters }, (_, i) => {
      const lived = ended || i + 1 < chapter;
      const here = !ended && i + 1 === chapter;
      return (
        <React.Fragment key={i}>
          {i > 0 && <i className={cx("road-thread", (lived || here) && "road-thread-lit", night && "road-thread-night")} />}
          <i className={cx("road-bead", lived && "road-bead-lived", here && "road-bead-here", night && "road-bead-night")} />
        </React.Fragment>
      );
    })}
  </span>
);

/** What still lies ahead, counted and never told (game/roadAhead.ts). */
export const RoadAheadPanel: React.FC<{ game: GameState }> = ({ game }) => {
  const r = roadAhead(game);
  const tiles = [
    !r.ended && { label: "Story scenes", n: r.scenes },
    r.people > 0 && { label: "People", n: r.people },
    r.realms > 0 && { label: "Realms to win", n: r.realms },
    r.tales > 0 && { label: "Reign tales", n: r.tales },
    r.makes > 0 && { label: "Undertakings", n: r.makes },
    r.concord > 0 && { label: "Concord", n: r.concord },
    r.above > 0 && { label: "Breakthroughs", n: r.above },
  ].filter((x): x is { label: string; n: number } => Boolean(x));
  if (!tiles.length) return null;
  return (
    <Panel animate>
      <ScrollHeader title="Still to come" meta={r.ended ? "The story is told" : `Chapter ${roman(r.chapter)} of ${roman(r.chapters)}`} />
      <Beads chapter={r.chapter} chapters={r.chapters} ended={r.ended} />
      <div className="mt-3 grid grid-cols-3 gap-2">
        {tiles.map((t) => (
          <StatTile key={t.label} className="!px-1" label={t.label} value={t.n} tone="gold" />
        ))}
      </div>
    </Panel>
  );
};

/** One line before a breakthrough: the story waits for you, however high you climb. */
export const RoadAheadLine: React.FC<{ game: GameState }> = ({ game }) => {
  const r = roadAhead(game);
  return (
    <div className="road-line mx-auto flex w-full max-w-[340px] flex-col items-center gap-2">
      <Beads chapter={r.chapter} chapters={r.chapters} ended={r.ended} night />
      <p className="text-center text-[12.5px] font-semibold tabular-nums">
        {r.ended ? `${r.tales} tales of the reign ahead` : `Chapter ${roman(r.chapter)} of ${roman(r.chapters)} · ${r.scenes} scenes ahead`}
        {r.above > 1 ? ` · ${r.above - 1} breakthroughs after this` : ""}
      </p>
    </div>
  );
};
