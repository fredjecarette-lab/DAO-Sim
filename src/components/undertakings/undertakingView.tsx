import React from "react";
import { artFor } from "../../data/artRegistry";
import { CROPS, PILLS } from "../../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { DISHES } from "../../data/skills/recipes";
import { formatDuration } from "../../data/timedActions";
import type { Undertaking } from "../../data/undertakings";
import type { UNeed } from "../../data/undertakings/types";
import { tableDress, tableSeat } from "../../game/gameTable";
import { undertakingProgress, undertakingWaits, type UnderNow } from "../../game/undertakings";
import type { GameState } from "../../types/game";
import { placeArt } from "../reign/reignView";
import { roman } from "../story/storyShared";
import { CARD_EYE, CARD_FACE, TableFigure } from "../table/TableFigure";
import { undertakingArtPosition } from "../../data/undertakings/artFocus";
import { cx } from "../ui";

export const needName = (n: UNeed): string =>
  n.kind === "resource" ? RESOURCES[n.key as keyof typeof RESOURCES]?.name ?? n.key
  : n.kind === "herb" ? CROPS[n.key as keyof typeof CROPS]?.name ?? n.key
  : n.kind === "dish" ? DISHES.find((d) => d.id === n.key)?.name ?? n.key
  : n.kind === "pill" ? PILLS.find((d) => d.key === n.key)?.name ?? n.key
  : SCROLL_RECIPES.find((d) => d.key === n.key)?.name ?? n.key;
export const needIcon = (n: UNeed) => (n.kind === "herb" ? ("crop" as const) : n.kind);

/** The painting behind it: the finished thing once painted, else where the chapter in hand plays. */
export const underArt = (x: UnderNow): string | undefined => {
  if (x.p.doneAt) return artFor("undertakings", x.u.id, "mid") ?? placeArt((x.u.evening?.place ?? x.u.place).art, "mid");
  const scene = x.p.phase === "close" ? x.chapter?.close : x.chapter ? x.chapter.open : x.u.evening;
  return placeArt((scene?.place ?? x.u.place).art, "mid");
};

/** A bead for each chapter, and a last one for the evening. */
export const ChapterBeads: React.FC<{ x: UnderNow; className?: string }> = ({ x, className }) => {
  const n = x.u.chapters.length + (x.u.evening ? 1 : 0);
  return (
    <span className={cx("flex items-center gap-1", className)} aria-label={x.p.doneAt ? "Done" : `Chapter ${Math.min(n, x.p.at + 1)} of ${n}`}>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} className={cx("road-bead", (Boolean(x.p.doneAt) || i < x.p.at) && "road-bead-lived", !x.p.doneAt && i === x.p.at && "road-bead-here")} />
      ))}
    </span>
  );
};
export const chapterName = (u: Undertaking, at: number): string => (at >= u.chapters.length ? "The evening" : `Chapter ${roman(at + 1)}`);

/** Where it stands, in a word or two. */
export function underStatus(x: UnderNow, now: number): string {
  const s = x.step;
  if (s.kind === "done") return x.u.thing.name === x.u.title ? "Finished" : x.u.thing.name;
  if (s.kind === "hear") return s.at > now ? `In ${formatDuration(s.at - now)}` : x.p.at === 0 ? x.u.hook : x.chapter?.title ?? x.u.evening?.title ?? "";
  if (s.kind === "close") return x.chapter?.title ?? "";
  if (s.ready) return x.chapter!.make.title;
  const met = s.needs.filter((n) => n.have >= n.qty).length + (s.beside >= s.besideOf ? 1 : 0);
  return `${x.chapter!.title} · ${met}/${s.needs.length + 1}`;
}

/** The undertaking as a painted card: the place, them in it, the title and how far it has come. */
export const UndertakingCard: React.FC<{ game: GameState; x: UnderNow; now: number; onOpen: () => void; className?: string }> = ({ game, x, now, onOpen, className }) => {
  const c = game.companions.find((k) => k.id === x.u.id);
  if (!c) return null;
  const art = underArt(x);
  const d = tableDress(game, c, now, tableSeat(game, c.id));
  // Somebody who has something to ask but whom you have not heard out yet is in no hurry: no mark.
  const waits = undertakingWaits(game, c.id, now) && Boolean(undertakingProgress(game, c.id));
  const painted = x.p.doneAt && artFor("undertakings", x.u.id, "mid");
  return (
    <button type="button" onClick={onOpen} className={cx("ut-card cs-dark pressable relative block w-full overflow-hidden text-left", className)}>
      <span aria-hidden className="absolute inset-0 overflow-hidden bg-[#1a1310]">
        {art && <img src={art} alt="" decoding="async" loading="lazy" className="h-full w-full object-cover" style={painted ? { objectPosition: undertakingArtPosition(x.u.id) } : undefined} />}
        <span className="tn-shade absolute inset-0" />
      </span>
      {!painted && <TableFigure url={d.url} cut={d.slot ? `${c.id}_${d.slot}` : undefined} alt={c.name} at={0.79} share={CARD_FACE} eyeAt={CARD_EYE} className="absolute inset-0" />}
      <span className="relative flex min-h-[136px] max-w-[62%] flex-col justify-end p-3">
        <span className="block font-heading text-[18px] leading-tight text-white">{x.u.title}</span>
        <span className={cx("mt-1 line-clamp-2 text-[12px] leading-snug", waits ? "font-semibold text-[#f0cd80]" : "text-white/80")}>{underStatus(x, now)}</span>
        <ChapterBeads x={x} className="mt-2" />
      </span>
      {waits && <span aria-hidden className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-vermilion ring-2 ring-black/40" />}
    </button>
  );
};
