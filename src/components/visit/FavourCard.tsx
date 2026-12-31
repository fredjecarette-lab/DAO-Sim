import React from "react";
import { shortName } from "../../data/domains";
import { favourList, favourNow, type FavourNow } from "../../game/visits";
import type { GameState } from "../../types/game";
import { openVisit } from "../../utils/visitOpen";
import { CastFaces } from "../reign/reignView";
import { NeedChip } from "../sect/SectParts";
import { needIcon, needName } from "../undertakings/undertakingView";
import { Button, Panel, ScrollHeader, cx } from "../ui";

/** The small thing they asked for: what it still wants, and the way to them once you have it. */
export const FavourRow: React.FC<{ game: GameState; id: string; x: FavourNow; /** On their own page their face is already there. */ faceless?: boolean; className?: string }> = ({ game, id, x, faceless, className }) => {
  const c = game.companions.find((k) => k.id === id);
  if (!c) return null;
  return (
    <div className={cx("flex items-center gap-3 rounded-lg bg-paper-4 p-3 shadow-[inset_0_0_0_1px_var(--hairline)]", className)}>
      {faceless ? <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full round-jade font-heading text-[19px] leading-none">{x.f.glyph}</span> : <CastFaces game={game} ids={[id]} size={46} className="shrink-0" />}
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 font-heading text-[15.5px] leading-tight text-ink">{x.f.title}</p>
        {!faceless && <p className="mt-0.5 text-[12px] leading-tight text-ink-3">{shortName(c.name)}</p>}
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {x.needs.map(({ need, have, qty }) => (
            <NeedChip key={need.key} kind={needIcon(need)} itemKey={need.key} label={needName(need)} have={have} need={qty} />
          ))}
        </div>
      </div>
      <Button variant={x.ready ? "primary" : "ghost"} size="sm" className="shrink-0" onClick={() => openVisit(id)}>
        {x.ready ? "Bring it" : "Go"}
      </Button>
    </div>
  );
};

/** Everyone's, on Companions › Stories. */
export const FavoursPanel: React.FC<{ game: GameState }> = ({ game }) => {
  const all = favourList(game);
  if (!all.length) return null;
  return (
    <Panel animate>
      <ScrollHeader title="They asked for" />
      <div className="space-y-2">
        {all.map(({ id, x }) => (
          <FavourRow key={id} game={game} id={id} x={x} />
        ))}
      </div>
    </Panel>
  );
};

/** On their own page. */
export const PageFavour: React.FC<{ game: GameState; id: string; className?: string }> = ({ game, id, className }) => {
  const x = favourNow(game, id);
  return x ? <FavourRow game={game} id={id} x={x} faceless className={className} /> : null;
};
