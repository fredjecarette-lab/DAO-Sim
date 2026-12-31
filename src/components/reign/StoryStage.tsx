import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../world/campaign.css";
import "./reign.css";
import { tableDress, tableSeat } from "../../game/gameTable";
import { usePref } from "../../game/prefs";
import { personalize } from "../../game/playerName";
import type { GameState } from "../../types/game";
import { haptic } from "../../utils/haptics";
import { claimEscape } from "../../utils/windowNav";
import { capClass, BOOK_THEMES, ThemeDivider, ThemeFrame } from "../companions/bookThemes";
import { MaidenProse } from "../companions/MaidenScene";
import { CONCORD_STYLE } from "../concord/ConcordScene";
import { TONE_SEAL } from "../concord/concordView";
import { TableFigure, type FigureAct } from "../table/TableFigure";
import { Button, InkIcon, cx, useSceneLayer } from "../ui";
import { LoreScope } from "../ui/LoreText";
import { CastFaces, placeArt } from "./reignView";

const PAPER = BOOK_THEMES.chronicle;
const TITLE_MS = 2900;

export interface StageAnswer {
  label: string;
  tone: "righteous" | "demon" | "neutral";
  reply: string;
  /** Whose figure answers it. */
  who?: string;
  gesture?: FigureAct;
}
/** One screenful: a page, the question, or (told again) what you once answered. `group` is the scene it belongs to. */
export interface StageStep {
  group: string;
  place: { art: string; name: string };
  heading: string;
  text: string;
  /** The question: the last step of a scene being lived. */
  answers?: StageAnswer[];
  /** What you said, above its reply. */
  said?: string;
  /** Set apart at the foot: how the Chronicle keeps it, or what the thing is. */
  kept?: { title: string; text: string };
}

/**
 * A scene of your own people (Tales of the Reign, undertakings): the place painted behind everything, they stand in it
 * (their portraits, cut free), and the words on the Chronicle's paper, a page at a time. Then the question; your answer,
 * and what comes of it.
 */
export const StoryStage: React.FC<{
  game: GameState;
  /** Up to three. */
  cast: string[];
  label: string;
  /** The title card. */
  card: { over: string; title: string; sub: string };
  steps: StageStep[];
  onAnswer: (i: number) => void;
  /** What the answer gave, in short. */
  gains?: (i: number) => { name: string; line: string }[];
  /** Under the reply to an answer. */
  keptAfter?: (i: number) => { title: string; text: string } | undefined;
  /** The button that closes it after an answer, and after the last page of a story told again. */
  closing: string;
  /** After an answer: straight on to where it leads, beside the button that leaves it for later. */
  goOn?: { label: string; run: () => void };
  grand?: boolean;
  onClose: () => void;
}> = ({ game, cast: ids, label, card, steps: given, onAnswer, gains, keptAfter, closing, goOn, grand, onClose }) => {
  const [title, setTitle] = useState(true);
  const [at, setAt] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [gesture, setGesture] = useState<{ who: string; kind: FigureAct; n: number } | null>(null);
  const showNumbers = usePref("showChoiceEffects");
  const scroller = useRef<HTMLDivElement>(null);
  // As the story stood when it was opened: answering moves the game's own on.
  const [steps] = useState(given);
  const [won] = useState(() => steps.at(-1)?.answers?.map((_, i) => gains?.(i) ?? []) ?? []);
  const step = steps[at];
  const paint = placeArt(step.place.art);
  const onward = useRef(false);
  const { sceneClass, leave } = useSceneLayer(() => {
    onClose();
    if (onward.current) goOn?.run();
  });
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
      ids.flatMap((id) => {
        const c = game.companions.find((x) => x.id === id);
        if (!c) return [];
        const d = tableDress(game, c, Date.now(), tableSeat(game, id));
        return [{ c, url: d.url, cut: d.slot ? `${id}_${d.slot}` : undefined }];
      }),
    [ids.join()] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const spots = cast.length === 3 ? [0.19, 0.81, 0.5] : cast.length === 2 ? [0.29, 0.72] : [0.5];

  const answer = (i: number) => {
    const a = step.answers![i];
    setChosen(i);
    onAnswer(i);
    if (grand) haptic.fanfare();
    else haptic.confirm();
    setGesture({ who: a.who ?? ids[i % ids.length], kind: a.gesture ?? "nod", n: Date.now() });
  };
  const reply = chosen !== null ? step.answers![chosen] : null;
  const kept = chosen !== null ? keptAfter?.(chosen) : step.kept;
  const group = steps.filter((s) => s.group === step.group && !s.answers && !s.said);
  const pageAt = group.indexOf(step);
  const go = () => {
    haptic.turn();
    setAt((x) => x + 1);
  };

  return createPortal(
    <LoreScope>
      <div role="dialog" aria-modal="true" aria-label={label} className={cx("concord campaign-scene book-ink fixed inset-0 z-[60] overflow-clip bg-[#0d0b09]", sceneClass)} style={CONCORD_STYLE}>
        {paint && <img key={paint} src={paint} alt="" decoding="async" className="cs-paint absolute inset-0 h-full w-full object-cover" />}
        <div aria-hidden className={cx("absolute inset-0", title ? "cs-shade cs-shade-deep" : "rt-stage-shade")} />
        {!title && (
          <div className="rt-stage absolute inset-x-0 top-0 z-0">
            {cast.map(({ c, url, cut }, i) => (
              <div key={c.id} className={cx("rt-figure absolute inset-x-0 bottom-0", `rt-in-${cast.length === 1 ? 2 : i}`)} style={{ zIndex: i === 2 ? 0 : 1 }}>
                <TableFigure url={url} cut={cut} alt={c.name} at={spots[i]} share={cast.length === 3 ? 0.18 : cast.length === 2 ? 0.21 : 0.26} eyeAt={cast.length < 3 ? undefined : i === 2 ? 0.17 : 0.39} act={gesture?.who === c.id ? gesture : null} className="absolute inset-0" />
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
                <CastFaces game={game} ids={ids} size={74} className="cq-rise relative" />
              </span>
              <p className="cq-rise mt-7 text-[12px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]" style={{ animationDelay: "0.5s" }}>
                {card.over}
              </p>
              <h2 className="cq-rise mt-2 font-heading text-[30px] leading-tight text-white" style={{ animationDelay: "0.7s" }}>
                {personalize(card.title)}
              </h2>
              <ThemeDivider theme={PAPER} className="cq-rise mt-4" />
              <p className="cq-rise mt-3 max-w-[300px] text-[13.5px] italic leading-relaxed text-white/80" style={{ animationDelay: "1s" }}>
                {personalize(card.sub)}
              </p>
            </button>
          ) : (
            <div ref={scroller} key={`${at}-${chosen ?? ""}`} className="cs-fade-top min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="flex min-h-full flex-col">
                <div className="min-h-[38vh] flex-1" />
                <section className={cx("cs-card book-paper book-themed book-ink relative mx-3 mb-3 flex flex-col", capClass(PAPER))}>
                  <ThemeFrame theme={PAPER} />
                  <div className="relative px-5 pb-2 pt-6">
                    <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--book-ink)]">{step.place.name}</p>
                    <h2 className="mt-1 text-center font-heading text-[21px] leading-tight text-ink">{personalize(step.heading)}</h2>
                    <ThemeDivider theme={PAPER} small className="mt-2" />
                    <div className="mt-3 space-y-3">
                      {(reply?.label ?? step.said) && <p className="text-[12.5px] font-semibold italic leading-snug text-ink-3">{personalize(reply?.label ?? step.said ?? "")}</p>}
                      <MaidenProse text={personalize(reply ? reply.reply : step.text)} />
                      {kept && <Kept {...kept} bare={!reply && !step.text} />}
                    </div>
                  </div>
                  <div className="cs-foot relative">
                    {step.answers && !reply ? (
                      <div className="space-y-2">
                        {step.answers.map((a, i) => {
                          const tone = TONE_SEAL[a.tone] ?? TONE_SEAL.neutral;
                          return (
                            <button key={i} type="button" onClick={() => answer(i)} data-haptic="none" className="answer pressable">
                              <span aria-hidden className={cx("font-seal grid h-7 w-7 shrink-0 place-items-center rounded-[4px] text-[17px] leading-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]", tone.seal)}>{tone.glyph}</span>
                              <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug text-ink">{personalize(a.label)}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : reply ? (
                      <>
                        {showNumbers && won[chosen!]?.length > 0 && (
                          <p className="mb-2 flex flex-wrap justify-center gap-x-3 text-center text-[11.5px] font-semibold tabular-nums text-jade">
                            {won[chosen!].map((g) => (
                              <span key={g.name + g.line}>{[g.name, g.line].filter(Boolean).join(" ")}</span>
                            ))}
                          </p>
                        )}
                        {goOn ? (
                          <div className="flex gap-2">
                            <Button variant="ghost" className="shrink-0" onClick={leave}>
                              {closing}
                            </Button>
                            <Button
                              variant="primary"
                              className="flex-1"
                              onClick={() => {
                                onward.current = true;
                                leave();
                              }}
                            >
                              {goOn.label}
                            </Button>
                          </div>
                        ) : (
                          <Button variant="primary" block onClick={leave}>
                            {closing}
                          </Button>
                        )}
                      </>
                    ) : at >= steps.length - 1 ? (
                      <Button variant="primary" block onClick={leave}>
                        {closing}
                      </Button>
                    ) : (
                      <div className="flex items-center gap-3">
                        {pageAt >= 0 && (
                          <span className="flex gap-1.5" aria-label={`Page ${pageAt + 1} of ${group.length}`}>
                            {group.map((_, i) => (
                              <span key={i} className={cx("h-1.5 w-1.5 rounded-full", i <= pageAt ? "bg-[color:var(--book-ink)]" : "bg-ink-3/30")} />
                            ))}
                          </span>
                        )}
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

/** Set apart at the foot of the page: how the Chronicle keeps it. */
const Kept: React.FC<{ title: string; text: string; bare?: boolean }> = ({ title, text, bare }) => (
  <div className={cx(!bare && "border-t border-[color:var(--thread)] pt-3")}>
    <p className="text-center text-[11px] font-bold uppercase tracking-[0.16em] text-[color:var(--book-ink)]">{title}</p>
    <p className="mt-1.5 text-center font-heading text-[14.5px] italic leading-relaxed text-ink-2">{personalize(text)}</p>
  </div>
);
