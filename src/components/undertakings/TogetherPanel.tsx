import React from "react";
import { getDomainCourtByCompanion } from "../../data/domains";
import { friendOf } from "../../data/tables/friends";
import { tableOpen } from "../../game/gameTable";
import { favourNow } from "../../game/visits";
import { PageFavour } from "../visit/FavourCard";
import { undertakingNow, undertakingOpen } from "../../game/undertakings";
import { workDef } from "../../game/workTogether";
import type { GameState } from "../../types/game";
import { openGameTable } from "../../utils/gameTableOpen";
import { openUndertaking } from "../../utils/undertakingOpen";
import { Button } from "../ui";
import { UndertakingCard } from "./undertakingView";
import "../reign/reign.css";
import "./undertakings.css";

const Glyph: React.FC<{ g: string }> = ({ g }) => <span aria-hidden className="font-heading text-[16px] leading-none text-gold">{g}</span>;

/** What you can do with them now, on their page: a game or their pastime, work side by side, and what you are making together. */
export const TogetherPanel: React.FC<{ game: GameState; id: string; className?: string }> = ({ game, id, className }) => {
  const table = tableOpen(game, id);
  const work = Boolean(workDef(id)) && Boolean(game.companions.find((c) => c.id === id)?.recruited);
  const x = undertakingOpen(game, id) ? undertakingNow(game, id) : null;
  const asked = favourNow(game, id);
  if (!table && !work && !x && !asked) return null;
  return (
    <div className={className}>
      {(table || work) && (
        <div className="flex gap-2">
          {table && (
            <Button variant="ghost" size="md" className="flex-1" onClick={() => openGameTable(id)} icon={<Glyph g={getDomainCourtByCompanion(id) ? "棋" : "樂"} />}>
              {getDomainCourtByCompanion(id) || !friendOf(id) ? "Game table" : "Time together"}
            </Button>
          )}
          {work && (
            <Button variant="ghost" size="md" className="flex-1" onClick={() => openUndertaking(id, "work")} icon={<Glyph g="伴" />}>
              Work together
            </Button>
          )}
        </div>
      )}
      {asked && <PageFavour game={game} id={id} className={table || work ? "mt-2" : undefined} />}
      {x && <UndertakingCard game={game} x={x} now={Date.now()} onOpen={() => openUndertaking(id)} className={table || work || asked ? "mt-2" : undefined} />}
    </div>
  );
};

/** Her undertaking as a door in her hall. */
export const HallUndertaking: React.FC<{ game: GameState; id: string }> = ({ game, id }) => {
  const x = undertakingOpen(game, id) ? undertakingNow(game, id) : null;
  const asked = favourNow(game, id);
  return x || asked ? (
    <div className="mx-3 mt-3 space-y-2">
      <PageFavour game={game} id={id} />
      {x && <UndertakingCard game={game} x={x} now={Date.now()} onOpen={() => openUndertaking(id)} />}
    </div>
  ) : null;
};
