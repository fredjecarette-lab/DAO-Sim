import React, { useEffect, useMemo, useRef, useState } from "react";
import type { Companion, GameState } from "../../types/game";
import { buildCompanionBook, type BookBlock, type BookChapter, type BookQuote } from "../../game/companionBook";
import { loadCompanionTalks } from "../../data/companions";
import { DaoImg } from "../DaoImg";
import { Button, FullScreenPage, Panel } from "../ui";
import { sceneText } from "../ui/SceneText";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

/** Her story read back like a book (game/companionBook.ts): her tile on the Story tab opens it. */
export const CompanionBookTile: React.FC<{ c: Companion; game: GameState }> = ({ c, game }) => {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    void loadCompanionTalks().then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);
  const book = useMemo(() => (ready ? buildCompanionBook(game, c) : null), [ready, game, c]);
  if (!book || book.chapterCount === 0) return null;
  return (
    <>
      <Panel>
        <button type="button" onClick={() => setOpen(true)} className="pressable flex w-full items-center gap-3 text-left">
          <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-gold/50 bg-paper-4 font-heading text-[20px] text-vermilion">
            書
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-heading text-[15.5px] leading-snug text-ink">{book.title}</span>
            <span className="mt-0.5 block text-[12px] text-ink-3">
              {c.gender === "male" ? "His" : "Her"} story · {book.chapterCount} chapter{book.chapterCount === 1 ? "" : "s"}
            </span>
          </span>
          <span className="shrink-0 text-[13px] font-semibold text-vermilion">Read ›</span>
        </button>
      </Panel>
      <CompanionBookPage open={open} onClose={() => setOpen(false)} game={game} c={c} />
    </>
  );
};

export const CompanionBookPage: React.FC<{ open: boolean; onClose: () => void; game: GameState; c: Companion }> = ({ open, onClose, game, c }) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const book = useMemo(() => (open ? buildCompanionBook(game, c) : null), [open, game, c]);
  const jump = (i: number) => {
    const el = bodyRef.current?.querySelector(`[data-part="${i}"]`) as HTMLElement | null;
    if (el && bodyRef.current) bodyRef.current.scrollTop = el.offsetTop - 8;
  };
  return (
    <FullScreenPage
      open={open}
      onClose={onClose}
      title={book?.title ?? c.name}
      bodyRef={bodyRef}
      toolbar={
        book && book.parts.length > 1 ? (
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 py-2">
            {book.parts.map((p) => (
              <button
                key={p.index}
                type="button"
                onClick={() => jump(p.index)}
                className="pressable shrink-0 rounded-full border border-gold/40 bg-paper-4 px-3 py-1 font-heading text-[13px] text-ink"
              >
                {ROMAN[p.index]}
              </button>
            ))}
          </div>
        ) : undefined
      }
    >
      {book && (
        <div className="mx-auto max-w-2xl px-5 pb-16 pt-4">
          <header className="mb-8 text-center">
            <DaoImg src={c.portraitUrl} alt="" className="mx-auto h-28 w-28 rounded-full border-2 border-gold/60 object-cover object-top" />
            <h1 className="mt-3 font-heading text-[26px] leading-tight text-ink">{book.title}</h1>
            <p className="mt-1 text-[12px] italic text-ink-3">{c.name}</p>
            {book.prologue && <p className="story-prose mt-4 text-left text-[15px] leading-[1.75] text-ink">{sceneText(book.prologue)}</p>}
          </header>
          {book.parts.map((p) => (
            <section key={p.index} data-part={p.index} className="mb-10">
              <p className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-vermilion">Part {ROMAN[p.index]}</p>
              <h2 className="mt-1 text-center font-heading text-[24px] leading-tight text-ink">{p.title}</h2>
              <div className="mx-auto mt-3 h-px w-32 bg-[linear-gradient(90deg,transparent,var(--gold),transparent)]" />
              {p.text && <p className="mt-4 text-center text-[14.5px] italic leading-[1.75] text-ink-2">{sceneText(p.text)}</p>}
              {p.items.map((it) =>
                it.type === "chapter" ? <Chapter key={it.chapter.key} ch={it.chapter} /> : <Quote key={it.quote.key} q={it.quote} name={c.name} />
              )}
            </section>
          ))}
          {book.epilogue ? (
            <p className="mt-6 text-center font-heading text-[16px] italic leading-relaxed text-ink">{sceneText(book.epilogue)}</p>
          ) : (
            <div className="mt-6 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-vermilion">To be continued</p>
              <Button variant="quiet" size="sm" className="mt-2" onClick={onClose}>
                Close the book
              </Button>
            </div>
          )}
        </div>
      )}
    </FullScreenPage>
  );
};

const Chapter: React.FC<{ ch: BookChapter }> = ({ ch }) => (
  <article className="mt-8">
    {ch.art && (
      <div className={`mx-auto mb-4 overflow-hidden rounded-md border border-[color:var(--thread)] ${ch.wide ? "aspect-video w-full" : "aspect-[4/5] w-4/5 max-w-sm"}`}>
        <DaoImg src={ch.art} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
      </div>
    )}
    <p className="text-center text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink-3">{ch.label}</p>
    <h3 className="mt-0.5 text-center font-heading text-[19px] leading-snug text-[#8a6418]">{ch.title}</h3>
    <div className="mt-3 space-y-3">
      {ch.blocks.map((b, i) => (
        <Block key={i} b={b} first={i === 0} />
      ))}
    </div>
  </article>
);

/** A drop cap opens each chapter (its first paragraph only). */
const Block: React.FC<{ b: BookBlock; first: boolean }> = ({ b, first }) => {
  if (b.kind === "you")
    return (
      <p className="border-l-2 border-vermilion/50 pl-3 text-[14.5px] leading-[1.7] text-ink-2">
        {sceneText(b.text)}
      </p>
    );
  if (b.kind === "thought") return <p className="px-4 text-center text-[13.5px] italic leading-[1.65] text-ink-3">{sceneText(b.text)}</p>;
  return <p className={`${first ? "story-prose " : ""}text-[15px] leading-[1.75] text-ink`}>{sceneText(b.text)}</p>;
};

const Quote: React.FC<{ q: BookQuote; name: string }> = ({ q, name }) => (
  <figure className="mx-auto mt-8 max-w-md rounded-md border border-gold/40 bg-paper-4 px-4 py-3 text-center">
    <span aria-hidden className="font-heading text-[15px] text-vermilion">箋</span>
    <blockquote className="mt-1 text-[14px] italic leading-[1.7] text-ink">{sceneText(q.text)}</blockquote>
    {q.thought && <figcaption className="mt-2 text-[12px] leading-snug text-ink-3">{sceneText(q.thought)}</figcaption>}
    <span className="sr-only">{name}</span>
  </figure>
);
