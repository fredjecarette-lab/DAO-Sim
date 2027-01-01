import React, { useEffect, useState } from "react";
import { personalize } from "../../game/playerName";
import { waitsOnYou, type Waits } from "../../game/waitingOn";
import type { GameState } from "../../types/game";
import { openTie } from "../../utils/tieOpen";
import { openUndertaking } from "../../utils/undertakingOpen";
import { openVisit } from "../../utils/visitOpen";
import { nameOf, WaitFaces } from "../ties/tieView";
import { FoldToggle, InkIcon, Panel, ScrollHeader, SmoothCollapse } from "../ui";

const SHOWN = 3;

/** At the head of the roster: whoever needs you now, and for whom. Everybody else keeps. */
export const WaitsOnYou: React.FC<{ game: GameState; /** To someone's own page. */ onPerson: (id: string) => void }> = ({ game, onPerson }) => {
  const [now, setNow] = useState(Date.now);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  const list = waitsOnYou(game, now);
  if (!list.length) return null;
  const go = (x: Waits) => (x.kind === "tie" ? openTie(x.tie!) : x.kind === "undertaking" ? openUndertaking(x.who) : x.kind === "favour" ? openVisit(x.who) : onPerson(x.who));
  const title = (x: Waits) =>
    x.kind === "story" ? `The story waits on ${nameOf(game, x.who)}` : x.from ? `${nameOf(game, x.from)} waits on ${nameOf(game, x.who)}` : x.kind === "favour" ? `Bring it to ${nameOf(game, x.who)}` : x.kind === "undertaking" ? `${nameOf(game, x.who)} is ready` : `${nameOf(game, x.who)} asks for you`;
  const rows = (xs: Waits[]) =>
    xs.map((x) => (
      <button key={x.key} type="button" onClick={() => go(x)} className="pressable flex min-h-[60px] w-full items-center gap-3 py-2 text-left">
        <WaitFaces game={game} from={x.from} to={x.who} size={42} />
        <span className="min-w-0 flex-1">
          <span className="block font-heading text-[15.5px] leading-tight text-ink">{title(x)}</span>
          <span className="mt-0.5 block text-[12px] leading-snug text-ink-3">{personalize(x.line)}</span>
        </span>
        <InkIcon name="chevronRight" size={16} className="shrink-0 cta-link text-vermilion" />
      </button>
    ));
  return (
    <Panel animate>
      <ScrollHeader title="Waits on you" />
      <div className="divide-y divide-[color:var(--hairline)]">{rows(list.slice(0, SHOWN))}</div>
      {list.length > SHOWN && (
        <>
          <SmoothCollapse open={open}>
            <div className="divide-y divide-[color:var(--hairline)] border-t border-[color:var(--hairline)]">{rows(list.slice(SHOWN))}</div>
          </SmoothCollapse>
          <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="pressable flex min-h-[44px] w-full items-center gap-2 border-t border-[color:var(--hairline)] text-left text-[13px] font-semibold text-ink-2">
            <span className="flex-1">{open ? "Fewer" : `${list.length - SHOWN} more`}</span>
            <FoldToggle open={open} />
          </button>
        </>
      )}
      <p className="mt-2 border-t border-[color:var(--hairline)] pt-2.5 text-[12px] text-ink-3">Everyone else keeps · their talks save up for three days</p>
    </Panel>
  );
};
