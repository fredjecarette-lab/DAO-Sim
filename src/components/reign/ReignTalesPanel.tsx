import React, { useEffect, useState } from "react";
import { personalize } from "../../game/playerName";
import { reignTale, reignTaleState, taleEnding, taleNow } from "../../game/reignTales";
import type { GameState } from "../../types/game";
import { formatDuration } from "../../data/timedActions";
import { openReignTale } from "../../utils/reignTaleOpen";
import { Button, FoldToggle, Panel, ScrollHeader, SmoothCollapse } from "../ui";
import { CastFaces, castNames, PartBeads, placeArt } from "./reignView";

/** The Tales of the Reign on Companions › Stories: the one being told, and those told, to read again. */
export const ReignTalesPanel: React.FC<{ game: GameState }> = ({ game }) => {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(t);
  }, []);
  const cur = taleNow(game);
  const told = [...reignTaleState(game).done].reverse().flatMap((d) => reignTale(d.id) ?? []);
  if (!cur && !told.length) return null;
  const wait = cur ? cur.at - now : 0;
  const t = cur?.tale;
  const art = t && placeArt((t.parts[cur!.part].place ?? t.place).art, "mid");
  return (
    <Panel animate>
      <ScrollHeader title="Tales of the reign" meta={told.length ? `${told.length} told` : undefined} />
      {t && cur && (
        <div>
          <div className="relative overflow-hidden rounded-lg">
            {art && <img src={art} alt="" decoding="async" loading="lazy" className="aspect-[16/8] w-full object-cover" />}
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <span className="absolute inset-x-3 bottom-2.5 flex items-end gap-3">
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[18px] leading-tight text-white">{personalize(t.title)}</span>
                <span className="mt-0.5 block truncate text-[11.5px] font-semibold text-white/80">{castNames(game, t)}</span>
              </span>
              <CastFaces game={game} ids={t.cast} size={40} />
            </span>
          </div>
          <p className="mt-3 text-[13.5px] italic leading-relaxed text-ink-2">{personalize(t.hook)}</p>
          <div className="mt-3 flex items-center gap-3">
            <PartBeads told={cur.part} />
            <Button variant={wait > 0 ? "ghost" : "primary"} disabled={wait > 0} className="flex-1" onClick={() => openReignTale(t.id)}>
              {wait > 0 ? `In ${formatDuration(wait)}` : cur.part ? "Read on" : "Begin"}
            </Button>
          </div>
        </div>
      )}
      {told.length > 0 && (
        <div className={t ? "mt-3 border-t border-[color:var(--hairline)] pt-1" : undefined}>
          <button type="button" aria-expanded={open} onClick={() => setOpen((x) => !x)} className="pressable flex min-h-[44px] w-full items-center gap-2 text-left">
            <span className="flex-1 font-heading text-[15px] text-ink">Told</span>
            <FoldToggle open={open} />
          </button>
          <SmoothCollapse open={open}>
            <div className="divide-y divide-[color:var(--hairline)]">
              {told.map((x) => (
                <button key={x.id} type="button" onClick={() => openReignTale(x.id, true)} className="pressable flex w-full items-center gap-3 py-2.5 text-left">
                  <CastFaces game={game} ids={x.cast} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-[15px] leading-tight text-ink">{personalize(x.title)}</span>
                    <span className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-ink-3">{personalize(taleEnding(game, x.id) ?? "")}</span>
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
