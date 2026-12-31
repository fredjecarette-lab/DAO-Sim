import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../world/campaign.css";
import "./reign.css";
import type { ReignTale } from "../../data/reignTales";
import { bondLine } from "../../game/bond";
import { tableDress, tableSeat } from "../../game/gameTable";
import { usePref } from "../../game/prefs";
import { personalize } from "../../game/playerName";
import { pageText, REIGN_TALE_TUNING, taleStones } from "../../game/reignTales";
import type { GameState } from "../../types/game";
import { formatNum } from "../../utils/formatNum";
import { haptic } from "../../utils/haptics";
import { claimEscape } from "../../utils/windowNav";
import { capClass, BOOK_THEMES, ThemeDivider, ThemeFrame } from "../companions/bookThemes";
import { MaidenProse } from "../companions/MaidenScene";
import { CONCORD_STYLE } from "../concord/ConcordScene";
import { TONE_SEAL } from "../concord/concordView";
import { roman } from "../story/storyShared";
import { TableFigure, type FigureAct } from "../table/TableFigure";
import { Button, InkIcon, cx, useSceneLayer } from "../ui";
import { LoreScope } from "../ui/LoreText";
import { CastFaces, castNames, placeArt } from "./reignView";

const PAPER = BOOK_THEMES.chronicle;
const TITLE_MS = 2900;

type Step = { part: number } & ({ k: "page"; text: string } | { k: "ask" } | { k: "reply"; answer: number } | { k: "end"; answer: number });

/** The steps to read: the one part being told (up to its question; the answer adds the rest), or a whole told tale. */
function stepsOf(t: ReignTale, part: number, answers: readonly number[], again: boolean): Step[] {
  const pages = (p: number): Step[] => t.parts[p].pages.map((x) => ({ part: p, k: "page", text: pageText(x, answers) }));
  if (!again) return [...pages(part), { part, k: "ask" }];
  return [...t.parts.flatMap((_, p): Step[] => [...pages(p), { part: p, k: "reply", answer: answers[p] ?? 0 }]), { part: 2, k: "end", answer: answers[2] ?? 0 }];
}

/**
 * A part of a Tale of the Reign (game/reignTales.ts): the place painted behind everything, its people standing in it
 * (their own portraits, cut free), and the words on the Chronicle's paper, a page at a time. Then the question; your
 * answer, what comes of it, and after the third part how the Chronicle keeps it. Read again, it runs from beginning to
 * end with the answers you gave.
 */
export const ReignTaleScene: React.FC<{
  game: GameState;
  tale: ReignTale;
  part: number;
  answers: number[];
  again: boolean;
  onAnswer: (i: number) => void;
  onClose: () => void;
}> = ({ game, tale: t, part, answers, again, onAnswer, onClose }) => {
  const [title, setTitle] = useState(true);
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [gesture, setGesture] = useState<{ who: string; kind: FigureAct; n: number } | null>(null);
  const showNumbers = usePref("showChoiceEffects");
  const scroller = useRef<HTMLDivElement>(null);
  // As the tale stood when it was opened: answering moves the game's own on.
  const [opened] = useState({ part, answers, game });
  const steps = useMemo(() => stepsOf(t, opened.part, opened.answers, again), [t, opened, again]);
  const step: Step = chosen !== null ? { part: opened.part, k: "reply", answer: chosen } : steps[at];
  const now = t.parts[step.part];
  const place = now.place ?? t.place;
  const paint = placeArt(place.art);
  const last = step.part === 2;
  const { sceneClass, leave } = useSceneLayer(onClose);
  useEffect(() => claimEscape(60, leave, true), [leave]);
  useEffect(() => {
    if (!title) return;
    haptic.meet();
    const timer = window.setTimeout(() => setTitle(false), TITLE_MS);
    return () => window.clearTimeout(timer);
  }, [title]);
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [at, chosen]);

  const cast = useMemo(
    () =>
      t.cast.flatMap((id) => {
        const c = game.companions.find((x) => x.id === id);
        if (!c) return [];
        const d = tableDress(game, c, Date.now(), tableSeat(game, id));
        return [{ c, url: d.url, cut: d.slot ? `${id}_${d.slot}` : undefined }];
      }),
    [t.id] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const spots = cast.length === 3 ? [0.19, 0.81, 0.5] : cast.length === 2 ? [0.29, 0.72] : [0.5];

  const answer = (i: number) => {
    setChosen(i);
    onAnswer(i);
    if (last) haptic.fanfare();
    else haptic.confirm();
    const who = now.answers[i].warms ?? t.cast[i % t.cast.length];
    setGesture({ who, kind: now.answers[i].warms ? "laugh" : "nod", n: Date.now() });
  };
  const reply = step.k === "reply" ? now.answers[step.answer] : null;
  const gains = () => {
    const a = now.answers[chosen!];
    const T = REIGN_TALE_TUNING;
    const each = opened.game.companions.filter((c) => t.cast.includes(c.id)).map((c) => ({ c, d: { affection: (T.bond.affection ?? 0) + (a.warms === c.id ? T.warmed.affection ?? 0 : 0), trust: T.bond.trust } }));
    return [...each.map(({ c, d }) => ({ name: c.name.split(" ").slice(-1)[0], line: bondLine(c, d) })), ...(last ? [{ name: "", line: `◆ ${formatNum(taleStones(opened.game))}` }] : [])];
  };
  const pagesHere = steps.filter((s) => s.part === step.part && s.k === "page").length;
  const pageAt = steps.slice(0, at + 1).filter((s) => s.part === step.part && s.k === "page").length - 1;
  const go = () => {
    haptic.turn();
    setAt((x) => x + 1);
  };

  return createPortal(
    <LoreScope>
      <div role="dialog" aria-modal="true" aria-label={t.title} className={cx("concord campaign-scene book-ink fixed inset-0 z-[60] overflow-clip bg-[#0d0b09]", sceneClass)} style={CONCORD_STYLE}>
        {paint && <img key={paint} src={paint} alt="" decoding="async" className="cs-paint absolute inset-0 h-full w-full object-cover" />}
        <div aria-hidden className={cx("absolute inset-0", title ? "cs-shade cs-shade-deep" : "rt-stage-shade")} />
        {!title && (
          <div className="rt-stage absolute inset-x-0 top-0 z-0">
            {cast.map(({ c, url, cut }, i) => (
              <div key={c.id} className={cx("rt-figure absolute inset-x-0 bottom-0", `rt-in-${i}`)} style={{ zIndex: i === 2 ? 0 : 1 }}>
                <TableFigure url={url} cut={cut} alt={c.name} at={spots[i]} share={cast.length === 3 ? 0.18 : 0.21} eyeAt={cast.length < 3 ? undefined : i === 2 ? 0.17 : 0.39} act={gesture?.who === c.id ? gesture : null} className="absolute inset-0" />
              </div>
            ))}
          </div>
        )}

        <button type="button" onClick={leave} aria-label="Close" data-haptic="none" className="pressable absolute right-3 top-[calc(env(safe-area-inset-top)+10px)] z-[3] grid h-11 w-11 place-items-center rounded-full round-lacquer">
          <InkIcon name="close" size={18} />
        </button>

        <div key={title ? "title" : "read"} className="cs-window absolute inset-0 z-[1] flex flex-col" style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "var(--safe-bottom)" }}>
          {title ? (
            <button type="button" onClick={() => setTitle(false)} aria-label="Go on" className="cs-dark relative flex flex-1 flex-col items-center justify-center px-8 text-center">
              <span className="relative grid place-items-center">
                <span aria-hidden className="cq-ray cs-ray absolute h-64 w-64 rounded-full" />
                <CastFaces game={game} ids={t.cast} size={74} className="cq-rise relative" />
              </span>
              <p className="cq-rise mt-7 text-[12px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.5s" }}>
                {again ? "A tale of the reign" : `Part ${roman(opened.part + 1)} of III`}
              </p>
              <h2 className="cq-rise mt-2 font-heading text-[30px] leading-tight text-white" style={{ animationDelay: "0.7s" }}>
                {personalize(t.title)}
              </h2>
              <ThemeDivider theme={PAPER} className="cq-rise mt-4" />
              <p className="cq-rise mt-3 max-w-[300px] text-[13.5px] italic leading-relaxed text-white/80" style={{ animationDelay: "1s" }}>
                {/* Days may have passed: where you left it. */}
                {personalize(!again && opened.part > 0 ? t.parts[opened.part - 1].answers[opened.answers[opened.part - 1] ?? 0].label : castNames(game, t))}
              </p>
            </button>
          ) : (
            <div ref={scroller} key={`${at}-${chosen ?? ""}`} className="cs-fade-top min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="flex min-h-full flex-col">
                <div className="min-h-[38vh] flex-1" />
                <section className={cx("cs-card book-paper book-themed book-ink relative mx-3 mb-3 flex flex-col", capClass(PAPER))}>
                  <ThemeFrame theme={PAPER} />
                  <div className="relative px-5 pb-2 pt-6">
                    <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--book-ink)]">{place.name}</p>
                    <h2 className="mt-1 text-center font-heading text-[21px] leading-tight text-ink">{personalize(step.k === "end" ? t.title : now.title)}</h2>
                    <ThemeDivider theme={PAPER} small className="mt-2" />
                    <div className="mt-3">
                      {step.k === "page" && <MaidenProse text={personalize(step.text)} />}
                      {step.k === "ask" && <MaidenProse text={personalize(now.ask)} />}
                      {reply && (
                        <div className="space-y-3">
                          <p className="text-[12.5px] font-semibold italic leading-snug text-ink-3">{personalize(reply.label)}</p>
                          <MaidenProse text={personalize(reply.reply)} />
                          {last && !again && <Kept text={t.ends[step.k === "reply" ? step.answer : 0]} />}
                        </div>
                      )}
                      {step.k === "end" && <Kept text={t.ends[step.answer]} bare />}
                    </div>
                  </div>
                  <div className="cs-foot relative">
                    {step.k === "ask" ? (
                      <div className="space-y-2">
                        {now.answers.map((a, i) => {
                          const tone = TONE_SEAL[a.tone] ?? TONE_SEAL.neutral;
                          return (
                            <button key={i} type="button" onClick={() => answer(i)} data-haptic="none" className="answer pressable">
                              <span aria-hidden className={cx("font-seal grid h-7 w-7 shrink-0 place-items-center rounded-[4px] text-[17px] leading-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]", tone.seal)}>{tone.glyph}</span>
                              <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug text-ink">{personalize(a.label)}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : chosen !== null ? (
                      <>
                        {showNumbers && (
                          <p className="mb-2 flex flex-wrap justify-center gap-x-3 text-center text-[11.5px] font-semibold tabular-nums text-jade">
                            {gains().map((g) => (
                              <span key={g.name + g.line}>{[g.name, g.line].filter(Boolean).join(" ")}</span>
                            ))}
                          </p>
                        )}
                        <Button variant="primary" block onClick={leave}>
                          {last ? "Close the tale" : "Until later"}
                        </Button>
                      </>
                    ) : at >= steps.length - 1 ? (
                      <Button variant="primary" block onClick={leave}>
                        Close the tale
                      </Button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="flex gap-1.5" aria-label={`Page ${Math.max(1, pageAt + 1)} of ${pagesHere}`}>
                          {Array.from({ length: pagesHere }, (_, i) => (
                            <span key={i} className={cx("h-1.5 w-1.5 rounded-full", i <= pageAt ? "bg-[color:var(--book-ink)]" : "bg-ink-3/30")} />
                          ))}
                        </span>
                        <Button variant="primary" className="flex-1" data-haptic="none" onClick={go}>
                          Go on
                        </Button>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </div>
          )}
        </div>
      </div>
    </LoreScope>,
    document.body
  );
};

/** How the Chronicle keeps it. */
const Kept: React.FC<{ text: string; bare?: boolean }> = ({ text, bare }) => (
  <div className={cx(!bare && "border-t border-[color:var(--thread)] pt-3")}>
    <p className="text-center text-[11px] font-bold uppercase tracking-[0.16em] text-[color:var(--book-ink)]">In the Chronicle</p>
    <p className="mt-1.5 text-center font-heading text-[14.5px] italic leading-relaxed text-ink-2">{personalize(text)}</p>
  </div>
);
