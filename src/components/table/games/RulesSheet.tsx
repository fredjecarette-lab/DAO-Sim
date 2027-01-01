import React, { useEffect, useRef, useState } from "react";
import { artFor } from "../../../data/artRegistry";
import { SHOGI_HOW, tableRules, type RuleArt } from "../../../data/tables/rules";
import type { TableGame } from "../../../data/tables";
import { TILE_WORTH } from "../../../game/tableGames/tiles";
import type { ShogiKind } from "../../../game/tableGames/shogi";
import type { Side } from "../../../game/tableGames/types";
import { useOpenFeel } from "../../../utils/haptics";
import { claimEscape } from "../../../utils/windowNav";
import { InkIcon, cx } from "../../ui";
import { Stone, tableArt } from "./art";
import { FACE, KomaFace, readSize } from "./ShogiGame";
import { TileFace, tilePics } from "./TilesGame";

const OUT_MS = 300;

/** How to play (words: data/tables/rules.ts), rising over the table; the game waits under it. */
export const RulesSheet: React.FC<{ game: TableGame; title: string; name: string; companionId: string; faces: [string, string]; onClose: () => void }> = ({ game, title, name, companionId, faces, onClose }) => {
  const [size] = useState(readSize);
  const [out, setOut] = useState(false);
  const gone = useRef(false);
  const close = () => {
    if (gone.current) return;
    gone.current = true;
    setOut(true);
    window.setTimeout(onClose, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : OUT_MS);
  };
  const shut = useRef(close);
  shut.current = close;
  useOpenFeel(!out);
  useEffect(() => claimEscape(61, () => shut.current()), []);
  const go = useRef<HTMLButtonElement>(null);
  useEffect(() => go.current?.focus({ preventScroll: true }), []);
  const r = tableRules(game, size);
  const say = (s: string) => s.replaceAll("{her}", name);
  const pics = tilePics(faces);
  const draw = (art: RuleArt) => <Drawing art={art} companionId={companionId} pics={pics} court={size === "court"} />;
  return (
    <div className={cx("absolute inset-0 z-[20] flex flex-col justify-end", out && "tb-rules-out")}>
      <button type="button" tabIndex={-1} aria-hidden data-haptic="none" onClick={close} className="tb-rules-dim absolute inset-0 h-full w-full" />
      <section role="dialog" aria-modal="true" aria-label={`How to play ${title}`} className="tb-rules relative mx-auto flex max-h-[88%] w-full max-w-[460px] flex-col">
        <span aria-hidden className="tb-edge absolute inset-x-0 top-0" />
        <header className="flex shrink-0 items-start gap-3 px-4 pb-3 pt-8">
          <div className="min-w-0 flex-1">
            <h2 className="font-heading text-[20px] leading-tight text-white">{title}</h2>
            <p className="mt-1 text-[14px] leading-snug text-[#ffe3ac]">{say(r.goal)}</p>
          </div>
          <button type="button" data-haptic="none" onClick={close} aria-label="Close" className="pressable grid h-10 w-10 shrink-0 place-items-center rounded-full round-lacquer">
            <InkIcon name="close" size={17} />
          </button>
        </header>
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 pb-1">
          {r.rules.map((x) => (
            <div key={x.art} className={cx("tb-rule", x.wide ? "space-y-3" : "grid grid-cols-[104px_minmax(0,1fr)] items-center gap-3")}>
              <div aria-hidden className="tb-rule-art flex items-center justify-center">{draw(x.art)}</div>
              <div>
                <h3 className="text-[14.5px] font-bold leading-tight text-white">{x.head}</h3>
                <p className="mt-1 text-[13.5px] leading-snug text-white/85">{say(x.text)}</p>
              </div>
            </div>
          ))}
          <p className="px-1 py-1.5 text-[13.5px] italic leading-snug text-[#ffe3ac]">{say(r.tip)}</p>
        </div>
        <div className="shrink-0 px-4 pt-2" style={{ paddingBottom: "calc(var(--safe-bottom) + 14px)" }}>
          <button ref={go} type="button" data-haptic="none" onClick={close} className="tb-go pressable w-full outline-none">Play</button>
        </div>
      </section>
    </div>
  );
};

const Tile: React.FC<{ kind: number; pics: (string | undefined)[]; shut?: boolean; on?: boolean; style?: React.CSSProperties }> = ({ kind, pics, shut, on, style }) => (
  <span className={cx("tb-tile relative block shrink-0", shut && "tb-tile-shut", on && "tb-rule-lit")} style={style}>
    <TileFace kind={kind} pic={pics[kind]} />
  </span>
);
const Mark: React.FC<{ ok?: boolean }> = ({ ok }) => (
  <span className={cx("grid h-[18px] w-[18px] place-items-center rounded-full text-white", ok ? "round-jade" : "round-lacquer")} style={ok ? undefined : ({ "--lacquer": "#8e2418" } as React.CSSProperties)}>
    {ok ? (
      <svg viewBox="0 0 12 12" className="h-[10px] w-[10px]" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M2 6.4 4.8 9 10 3" /></svg>
    ) : (
      <InkIcon name="close" size={10} />
    )}
  </span>
);
const Koma: React.FC<{ k: ShogiKind; s?: Side; className?: string; red?: boolean }> = ({ k, s = 1, className, red }) => (
  <span className={cx("tb-rule-koma tb-koma relative block shrink-0", red && "tb-check", className)}>
    <KomaFace k={k} s={s} />
  </span>
);
const Then = () => <InkIcon name="chevronRight" size={16} className="shrink-0 text-[#ffd98f]" />;

/** A few squares of the draughts board: `at` is what stands on each (you, them, your crowned one, where you land). */
const Squares: React.FC<{ n: number; companionId: string; at: Record<number, "you" | "her" | "king" | "land">; from?: number }> = ({ n, companionId, at, from }) => (
  <span className="tb-rule-board grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
    {Array.from({ length: n * n }, (_, i) => (
      <span key={i} className={cx("relative block", (Math.floor(i / n) + (i % n)) % 2 === 0 && "tb-rule-dark", from === i && "tb-can")}>
        {at[i] === "land" ? (
          <span className="tb-target absolute inset-0"><i /></span>
        ) : at[i] ? (
          <Stone kind={at[i] === "king" ? "king" : "man"} side={at[i] === "her" ? 2 : 1} companionId={companionId} className="absolute bottom-[6%] left-[5%] w-[90%]" />
        ) : null}
      </span>
    ))}
  </span>
);

/** The drawings, in the game's own pieces. */
const Drawing: React.FC<{ art: RuleArt; companionId: string; pics: (string | undefined)[]; court: boolean }> = ({ art, companionId, pics, court }) => {
  switch (art) {
    case "tiles-pair":
      return <span className="tb-rule-tiles flex gap-1.5"><Tile kind={2} pics={pics} on /><Tile kind={2} pics={pics} on /></span>;
    case "tiles-free":
      return (
        <span className="tb-rule-tiles flex items-start justify-center gap-7">
          <span className="grid grid-cols-3 justify-items-center gap-y-2.5">
            <Tile kind={0} pics={pics} /><Tile kind={3} pics={pics} shut /><Tile kind={4} pics={pics} />
            <Mark ok /><Mark /><Mark ok />
          </span>
          <span className="flex flex-col items-center gap-2.5">
            <span className="relative block" style={{ width: "calc(var(--tw) * 1.5)", height: "var(--th)" }}>
              <Tile kind={5} pics={pics} shut style={{ position: "absolute", left: 0, top: 0 }} />
              <Tile kind={1} pics={pics} style={{ position: "absolute", left: "calc(var(--tw) * 0.5 - 3px)", top: "-5px" }} />
            </span>
            <span className="flex w-full justify-between"><Mark /><Mark ok /></span>
          </span>
        </span>
      );
    case "tiles-worth":
      return (
        <span className="tb-rule-tiles flex w-full items-start justify-around">
          {([[1, 1], [6, 6], [8, 9]] as const).map(([a, b]) => (
            <span key={a} className="flex flex-col items-center gap-2">
              <span className="flex gap-1"><Tile kind={a} pics={pics} /><Tile kind={b} pics={pics} /></span>
              <b className="font-heading text-[19px] leading-none text-[#ffd98f]">{TILE_WORTH[a]}</b>
            </span>
          ))}
        </span>
      );
    case "shogi-pieces":
      return (
        <span className="grid w-full grid-cols-2 gap-x-3 gap-y-3">
          {(court ? (["K", "G", "S", "B", "R", "P"] as const) : (["K", "E", "J", "P"] as const)).map((k) => (
            <span key={k} className="flex min-w-0 items-center gap-2.5">
              <Koma k={k} />
              <span className="min-w-0">
                <b className="block text-[13.5px] leading-tight text-white">{FACE[k].name}</b>
                <span className="mt-0.5 block text-[12px] font-semibold leading-tight text-white/80">{SHOGI_HOW[k]}</span>
              </span>
            </span>
          ))}
        </span>
      );
    case "shogi-take":
      return <><Koma k="P" s={2} className="tb-rule-koma-s" /><Then /><Koma k="P" className="tb-rule-koma-s" /></>;
    case "shogi-turn":
      return <><Koma k="P" className="tb-rule-koma-s" /><Then /><Koma k="+P" className="tb-rule-koma-s" /></>;
    case "shogi-check":
      return <Koma k="K" red />;
    case "shogi-cross":
      return (
        <span className="flex flex-col items-center gap-0.5">
          <span className="tb-rule-far h-[5px] w-[84px]" />
          <InkIcon name="chevronRight" size={14} className="-rotate-90 text-[#ffd98f]" />
          <Koma k="K" className="tb-rule-koma-s" />
        </span>
      );
    case "four-drop":
      return (
        <span className="flex flex-col items-center gap-1">
          <Stone kind="face" side={1} companionId={companionId} className="h-[30px] w-[30px]" />
          <InkIcon name="chevronRight" size={14} className="rotate-90 text-[#ffd98f]" />
          <Stone kind="face" side={2} companionId={companionId} className="h-[30px] w-[30px]" />
        </span>
      );
    case "four-line":
      return (
        <span className="grid grid-cols-4 gap-0.5">
          {Array.from({ length: 16 }, (_, i) => {
            const [row, col] = [Math.floor(i / 4), i % 4];
            const mine = row + col === 3;
            return row + col >= 3 ? <Stone key={i} kind="face" side={mine ? 1 : 2} companionId={companionId} className={cx("h-[22px] w-[22px]", !mine && "opacity-45")} /> : <span key={i} />;
          })}
        </span>
      );
    case "dr-step":
      return <Squares n={3} companionId={companionId} at={{ 8: "you", 4: "land" }} from={8} />;
    case "dr-jump":
      return <Squares n={3} companionId={companionId} at={{ 6: "you", 4: "her", 2: "land" }} from={6} />;
    case "dr-king":
      return <Squares n={3} companionId={companionId} at={{ 0: "king", 4: "land" }} from={0} />;
    case "crane-tap":
      return <img src={artFor("treasures", "tt_errand_crane", true)} alt="" className="h-[64px] w-[64px] object-contain" />;
    case "crane-flights":
      return <>{[0, 1, 2].map((i) => <img key={i} src={artFor("treasures", "tt_errand_crane", true)} alt="" className={cx("h-8 w-8 object-contain", i !== 1 && "opacity-40")} />)}</>;
    case "pitch-draw":
      return <img src={tableArt("arrow_you")} alt="" className="w-[92px] -rotate-45" />;
    case "pitch-worth":
      return (
        <span className="relative block w-[84px] pt-5">
          <img src={tableArt("vase")} alt="" className="block w-full" />
          {(["15%", "49%", "77%"] as const).map((left, i) => (
            <b key={left} className="absolute top-0 -translate-x-1/2 font-heading text-[17px] leading-none text-[#ffd98f]" style={{ left }}>{i === 1 ? 2 : 3}</b>
          ))}
        </span>
      );
  }
};
