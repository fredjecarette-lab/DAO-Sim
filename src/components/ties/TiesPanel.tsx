import React, { useEffect, useState } from "react";
import { tieOf } from "../../data/ties";
import { formatDuration } from "../../data/timedActions";
import { personalize } from "../../game/playerName";
import { tieEnding, tieList, tiesState } from "../../game/ties";
import type { GameState } from "../../types/game";
import { openTie } from "../../utils/tieOpen";
import { CastFaces, placeArt } from "../reign/reignView";
import { FoldToggle, Panel, ScrollHeader, SmoothCollapse, cx } from "../ui";
import { TieBeads, WaitFaces, waitsLine } from "./tieView";

/** Between them, on Companions › Stories: those under way, who would ask next, and those brought home. */
export const TiesPanel: React.FC<{ game: GameState }> = ({ game }) => {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  const list = tieList(game, now);
  const done = [...tiesState(game).done].reverse().flatMap((r) => tieOf(r.id) ?? []);
  if (!list.length && !done.length) return null;
  return (
    <Panel animate>
      <ScrollHeader title="Between them" meta={done.length ? `${done.length} brought home` : undefined} />
      {list.length > 0 && (
        <div className="space-y-2">
          {list.map((x) => {
            const rest = x.from - now;
            const art = placeArt(x.step.place.art, "mid");
            return (
              <button key={x.tie.id} type="button" disabled={rest > 0} onClick={() => openTie(x.tie.id)} className="ut-card cs-dark pressable relative block w-full overflow-hidden text-left">
                <span aria-hidden className="absolute inset-0 overflow-hidden bg-[#1a1310]">
                  {art && <img src={art} alt="" decoding="async" loading="lazy" className="h-full w-full object-cover" />}
                  <span className="tn-shade absolute inset-0" />
                </span>
                <span className="relative flex min-h-[128px] flex-col justify-end p-3">
                  <WaitFaces game={game} from={x.waits} to={x.step.who} size={44} className="absolute right-3 top-3" />
                  <span className="block max-w-[72%] font-heading text-[18px] leading-tight text-white">{personalize(x.tie.title)}</span>
                  <span className={cx("mt-1 block text-[12px] leading-snug", rest > 0 ? "text-white/80" : "font-semibold text-[#f0cd80]")}>{rest > 0 ? `${waitsLine(game, x)} · in ${formatDuration(rest)}` : waitsLine(game, x)}</span>
                  <span className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-white/85">{personalize(x.step.wait)}</span>
                  <TieBeads tie={x.tie} at={x.at} className="mt-2" />
                </span>
              </button>
            );
          })}
        </div>
      )}
      {done.length > 0 && (
        <div className={list.length ? "mt-3 border-t border-[color:var(--hairline)] pt-1" : undefined}>
          <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="pressable flex min-h-[44px] w-full items-center gap-2 text-left">
            <span className="flex-1 font-heading text-[15px] text-ink">Brought home</span>
            <FoldToggle open={open} />
          </button>
          <SmoothCollapse open={open}>
            <div className="divide-y divide-[color:var(--hairline)]">
              {done.map((t) => (
                <button key={t.id} type="button" onClick={() => openTie(t.id, true)} className="pressable flex w-full items-center gap-3 py-2.5 text-left">
                  <CastFaces game={game} ids={t.cast} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-[15px] leading-tight text-ink">{personalize(t.title)}</span>
                    <span className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-ink-3">{personalize(tieEnding(game, t.id) ?? "")}</span>
                  </span>
                  <span aria-hidden className="shrink-0 text-[17px] cta-link text-vermilion">›</span>
                </button>
              ))}
            </div>
          </SmoothCollapse>
        </div>
      )}
    </Panel>
  );
};
