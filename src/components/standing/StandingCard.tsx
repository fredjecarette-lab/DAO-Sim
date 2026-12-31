import React, { useEffect, useState } from "react";
import { artFor } from "../../data/artRegistry";
import { HALL_WORK } from "../../data/sectBuildings";
import { tieOf } from "../../data/ties";
import { tieArtPosition } from "../../data/ties/artFocus";
import { undertakingArtPosition } from "../../data/undertakings/artFocus";
import { personalize } from "../../game/playerName";
import { placeName, seenNow, standingAt, standingFirst, type StandingThing } from "../../game/standing";
import { standingWork } from "../../game/standingWork";
import type { GameState } from "../../types/game";
import { openTie } from "../../utils/tieOpen";
import { openUndertaking } from "../../utils/undertakingOpen";
import { CastFaces, placeArt } from "../reign/reignView";
import { Button, Sheet, cx } from "../ui";
import "../ties/ties.css";

/** Words with their *stress* leaning the other way from the line they stand in. */
const Line: React.FC<{ text: string; italic?: boolean }> = ({ text, italic }) => (
  <>
    {personalize(text)
      .split(/(\*[^*]+\*)/g)
      .map((part, i) => (/^\*.+\*$/.test(part) ? <em key={i} className={italic ? "not-italic" : "italic"}>{part.slice(1, -1)}</em> : part))}
  </>
);

/** Its painting, or (a tie's, until it is painted) the place its story ended. */
const paintingOf = (x: StandingThing, size: "mid" | true): { url?: string; own: boolean; pos?: string } => {
  const own = artFor(x.art[0], x.art[1], size);
  if (own) return { url: own, own: true, pos: "undertaking" in x.from ? undertakingArtPosition(x.from.undertaking) : tieArtPosition(x.from.tie) };
  const t = "tie" in x.from ? tieOf(x.from.tie) : undefined;
  return { url: t && placeArt(t.steps.at(-1)!.place.art, size === true ? true : "mid"), own: false };
};

const Shown: React.FC<{ x: StandingThing; size: "mid" | true; seal: number }> = ({ x, size, seal }) => {
  const art = paintingOf(x, size);
  return (
    <>
      {art.url && <img src={art.url} alt="" decoding="async" loading="lazy" className={cx("absolute inset-0 h-full w-full object-cover", !art.own && "opacity-70")} style={art.pos ? { objectPosition: art.pos } : undefined} />}
      {!art.own && (
        <span aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="grid place-items-center rounded-full round-jade font-heading leading-none" style={{ width: seal, height: seal, fontSize: seal * 0.5 }}>{x.glyph}</span>
        </span>
      )}
    </>
  );
};

/**
 * What your people made and keep here, one of them at a time: who is at it as you look in. It stays a slip, so that the
 * hall's own work keeps the first screen; tapped, it opens on everything that stands here and how each looks.
 */
export const StandingCard: React.FC<{ game: GameState; place: string; className?: string }> = ({ game, place, className }) => {
  const [now, setNow] = useState(Date.now);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(t);
  }, []);
  const list = standingAt(game, place);
  if (!list.length) return null;
  const x = list[standingFirst(list, now)];
  const work = HALL_WORK[place] ? Math.round(standingWork(game, place) * 100) : 0;
  return (
    <>
      <div className={className}>
        <button type="button" onClick={() => setOpen(true)} className="st-slip pressable flex w-full items-center gap-3 rounded-lg bg-paper-2 p-2.5 text-left">
          <span className="relative block h-[72px] w-[72px] shrink-0 overflow-hidden rounded-md bg-[#1a1310]">
            <Shown x={x} size="mid" seal={38} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="min-w-0 truncate font-heading text-[15px] leading-tight text-ink">{personalize(x.name)}</span>
              {list.length > 1 && <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">+{list.length - 1}</span>}
            </span>
            <span className="mt-1 line-clamp-3 text-[12.5px] italic leading-snug text-ink-2"><Line italic text={seenNow(x, now) ?? x.look} /></span>
          </span>
        </button>
      </div>
      <Sheet open={open} onClose={() => setOpen(false)} title="Made here" subtitle={[placeName(place), work ? `+${work}% ${HALL_WORK[place]}` : ""].filter(Boolean).join(" · ")}>
        <div className="space-y-5 pb-2">
          {list.map((k) => {
            const seen = seenNow(k, now);
            return (
              <article key={k.key}>
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#1a1310]">
                  <Shown x={k} size="mid" seal={60} />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
                  <span className="absolute inset-x-3 bottom-2.5 flex items-end gap-3">
                    <span className="min-w-0 flex-1 font-heading text-[18px] leading-tight text-white">{personalize(k.name)}</span>
                    <CastFaces game={game} ids={k.who} size={34} />
                  </span>
                </div>
                {seen && <p className="mt-2.5 font-heading text-[14.5px] leading-relaxed text-ink"><Line text={seen} /></p>}
                <p className="mt-1.5 text-[13px] italic leading-relaxed text-ink-3"><Line italic text={k.look} /></p>
                <Button
                  variant="quiet"
                  size="sm"
                  className="-ml-2 mt-1"
                  onClick={() => {
                    setOpen(false);
                    if ("tie" in k.from) openTie(k.from.tie, true);
                    else openUndertaking(k.from.undertaking);
                  }}
                >
                  Its story ›
                </Button>
              </article>
            );
          })}
        </div>
      </Sheet>
    </>
  );
};
