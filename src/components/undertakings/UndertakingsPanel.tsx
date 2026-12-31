import React, { useEffect, useState } from "react";
import { undertakingList, undertakingProgress } from "../../game/undertakings";
import type { GameState } from "../../types/game";
import { openUndertaking } from "../../utils/undertakingOpen";
import { FoldToggle, Panel, ScrollHeader, SmoothCollapse } from "../ui";
import { UndertakingCard } from "./undertakingView";
import "../reign/reign.css";
import "./undertakings.css";

/** Everything you are making with someone, what waits for you first; under it those who have something to ask, and what is finished. */
export const UndertakingsPanel: React.FC<{ game: GameState }> = ({ game }) => {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  const all = undertakingList(game, now);
  if (!all.length) return null;
  const on = all.filter((x) => !x.p.doneAt && undertakingProgress(game, x.u.id));
  const ask = all.filter((x) => !undertakingProgress(game, x.u.id));
  const done = all.filter((x) => x.p.doneAt);
  const cards = (list: typeof all) => (
    <div className="space-y-2">
      {list.map((x) => (
        <UndertakingCard key={x.u.id} game={game} x={x} now={now} onOpen={() => openUndertaking(x.u.id)} />
      ))}
    </div>
  );
  // Nobody asks all at once: three at a time, the rest behind a fold.
  const first = on.length ? on : ask.slice(0, 3);
  const more = on.length ? ask : ask.slice(3);
  return (
    <Panel animate>
      <ScrollHeader title="Undertakings" meta={done.length ? `${done.length} finished` : undefined} />
      {cards(first)}
      {more.length > 0 && <Fold title={on.length ? "They would ask you" : "Others who would ask"} n={more.length}>{cards(more)}</Fold>}
      {done.length > 0 && <Fold title="Finished" n={done.length}>{cards(done)}</Fold>}
    </Panel>
  );
};

const Fold: React.FC<{ title: string; n: number; children: React.ReactNode }> = ({ title, n, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-3 border-t border-[color:var(--hairline)] pt-1">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="pressable flex min-h-[44px] w-full items-center gap-2 text-left">
        <span className="font-heading text-[15px] text-ink">{title}</span>
        <span className="flex-1 text-[12px] tabular-nums text-ink-3">{n}</span>
        <FoldToggle open={open} />
      </button>
      <SmoothCollapse open={open}>
        <div className="pb-1">{children}</div>
      </SmoothCollapse>
    </div>
  );
};
