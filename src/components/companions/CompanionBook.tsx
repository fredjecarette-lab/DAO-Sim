import React, { useEffect, useMemo, useRef, useState } from "react";
import { LoreScope, companionLoreId } from "../ui/LoreText";
import type { Companion, GameState } from "../../types/game";
import { buildCompanionBook, type BookBlock, type BookChapter, type BookInterlude, type BookPlate } from "../../game/companionBook";
import type { BookDesign } from "../../data/companionBooks";
import { BookMotif, MotifRule } from "./BookMotif";
import { BookPainting, bookThemeFor, pageArt, capClass, themeStyle, ThemeDivider, ThemeFrame, type PageTheme } from "./bookThemes";
import { loadCompanionTalks } from "../../data/companions";
import { DaoImg } from "../DaoImg";
import { Button, FullScreenPage, Panel } from "../ui";
import { sceneText } from "../ui/SceneText";
import { smallArt } from "../../utils/smallArt";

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
          <span aria-hidden className="book-ink grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--book-ink)]/50 bg-paper-4 font-heading text-[20px] text-[color:var(--book-ink)]" style={inkVars(book.design)}>
            {book.design?.glyph ?? "書"}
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

/** Her book's ink, for both themes (index.css: .book-ink picks the dark one in the dark theme). */
const inkVars = (d?: BookDesign): React.CSSProperties =>
  ({ "--book-ink-light": d?.accent ?? "var(--vermilion)", "--book-ink-dark": d?.accentDark ?? "var(--vermilion-2)" }) as React.CSSProperties;

export const CompanionBookPage: React.FC<{ open: boolean; onClose: () => void; game: GameState; c: Companion }> = ({ open, onClose, game, c }) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const book = useMemo(() => (open ? buildCompanionBook(game, c) : null), [open, game, c]);
  const people = useMemo(() => new Map(game.companions.map((x) => [x.id, x])), [game.companions]);
  const jump = (i: number) => {
    const el = bodyRef.current?.querySelector(`[data-part="${i}"]`) as HTMLElement | null;
    if (el && bodyRef.current) bodyRef.current.scrollTop = el.offsetTop - 8;
  };
  const motif = book?.design?.motif;
  // A realm maiden's book has pages of its own (bookThemes.tsx); the rest wear their ink and ornament on the shared paper.
  const theme = book?.cover ? bookThemeFor(c.id) : undefined;
  const painted = theme ? pageArt(c.id) : { className: "", style: {} };
  const rule = (className?: string) => (theme ? <ThemeDivider theme={theme} className={className} /> : <MotifRule motif={motif} className={className} />);
  return (
    <LoreScope skip={[companionLoreId(c.id)]}>
    <FullScreenPage
      open={open}
      onClose={onClose}
      title={book?.title ?? c.name}
      bodyRef={bodyRef}
      className={`book-type book-paper book-ink${theme ? ` book-themed${painted.className}` : ""}`}
      style={theme ? { ...inkVars(book?.design), ...themeStyle(theme), ...painted.style } : inkVars(book?.design)}
      frame={theme ? <ThemeFrame theme={theme} /> : undefined}
      toolbar={
        book && book.parts.length > 1 ? (
          <div className="book-ink no-scrollbar flex gap-1.5 overflow-x-auto px-3 py-2" style={inkVars(book.design)}>
            {book.parts.map((p) => (
              <button
                key={p.index}
                type="button"
                onClick={() => jump(p.index)}
                className="pressable shrink-0 rounded-full border border-[color:var(--book-ink)]/40 bg-paper-4 px-3 py-1 font-heading text-[13px] text-[color:var(--book-ink)]"
              >
                {ROMAN[p.index]}
              </button>
            ))}
          </div>
        ) : undefined
      }
    >
      {book && (
        <div className={`book-ink companion-book ${capClass(theme)} relative mx-auto max-w-2xl px-5 pb-16 pt-4`} style={inkVars(book.design)}>
          <header className="relative mb-8 text-center">
            {book.cover && (
              <div aria-hidden className="book-cover -mx-5 -mt-4 mb-[-4.5rem] aspect-[16/8] overflow-hidden">
                <DaoImg src={book.cover} alt="" className="h-full w-full object-cover" />
              </div>
            )}
            <BookMotif motif={motif} className="pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 text-[color:var(--book-ink)] opacity-[0.12]" strokeWidth={1.1} />
            <div className="relative mx-auto h-28 w-28">
              <DaoImg src={c.portraitUrl} alt="" className="h-28 w-28 rounded-full border-2 border-[color:var(--book-ink)]/60 object-cover object-top" />
              {book.design?.glyph && (
                <span aria-hidden className="book-seal absolute -bottom-1 -right-2 grid h-9 w-9 place-items-center rounded-[4px] font-heading text-[18px]">
                  {book.design.glyph}
                </span>
              )}
            </div>
            <h1 className="mt-3 font-heading text-[26px] leading-tight text-[color:var(--book-ink)]">{book.title}</h1>
            <p className="mt-1 text-[12px] italic text-ink-3">{c.name}</p>
            {rule("mt-3")}
            {book.prologue && <p className="story-prose mt-4 text-left text-[15px] leading-[1.75] text-ink">{sceneText(book.prologue)}</p>}
          </header>
          {book.parts.map((p) => (
            <section key={p.index} data-part={p.index} className="mb-10">
              {p.plate && <Plate plate={p.plate} />}
              <p className="mt-6 text-center text-[11px] font-bold uppercase tracking-[0.3em] text-[color:var(--book-ink)]">Part {ROMAN[p.index]}</p>
              <h2 className="mt-1 text-center font-heading text-[24px] leading-tight text-ink">{p.title}</h2>
              {rule("mt-3")}
              {p.text && <p className="mt-4 text-center text-[14.5px] italic leading-[1.75] text-ink-2">{sceneText(p.text)}</p>}
              {p.items.map((it) =>
                it.type === "chapter" ? (
                  <Chapter key={it.chapter.key} ch={it.chapter} people={people} />
                ) : it.type === "plate" ? (
                  <Plate key={it.plate.key} plate={it.plate} />
                ) : (
                  <Interlude key={it.interlude.key} it={it.interlude} motif={motif} theme={theme} />
                )
              )}
            </section>
          ))}
          {rule()}
          {book.epilogue ? (
            <p className="mt-6 text-center font-heading text-[16px] italic leading-relaxed text-ink">{sceneText(book.epilogue)}</p>
          ) : (
            <div className="mt-6 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[color:var(--book-ink)]">To be continued</p>
              <Button variant="quiet" size="sm" className="mt-2" onClick={onClose}>
                Close the book
              </Button>
            </div>
          )}
        </div>
      )}
    </FullScreenPage>
    </LoreScope>
  );
};

const VARIANT_FRAME: Record<string, string> = {
  rift: "book-rift",
  mend: "book-mend",
};

const Chapter: React.FC<{ ch: BookChapter; people: Map<string, Companion> }> = ({ ch, people }) => {
  const others = (ch.with ?? []).map((id) => people.get(id)).filter(Boolean) as Companion[];
  return (
    <article className={`mt-8 ${ch.variant && VARIANT_FRAME[ch.variant] ? `${VARIANT_FRAME[ch.variant]} rounded-md px-4 py-4` : ""}`}>
      {ch.art && (
        <div
          className={`mx-auto mb-4 overflow-hidden rounded-md border border-[color:var(--thread)] ${
            ch.shape === "4:3" ? "aspect-[4/3] w-full" : ch.shape === "3:4" ? "aspect-[3/4] w-4/5 max-w-sm" : ch.wide ? "aspect-video w-full" : "aspect-[4/5] w-4/5 max-w-sm"
          }`}
        >
          <DaoImg src={ch.art} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        </div>
      )}
      {others.length > 0 && (
        <div className="mb-2 flex justify-center -space-x-2">
          {others.slice(0, 5).map((o) => (
            <DaoImg key={o.id} src={smallArt(o.portraitUrl) ?? o.portraitUrl ?? ""} alt={o.name} loading="lazy" className="h-9 w-9 rounded-full border-2 border-paper-4 object-cover object-top" />
          ))}
        </div>
      )}
      <p className="text-center text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink-3">{ch.label}</p>
      <h3 className="mt-0.5 text-center font-heading text-[19px] leading-snug text-[color:var(--book-ink)]">{ch.title}</h3>
      <div className="mt-3 space-y-3">
        {ch.blocks.map((b, i) => (
          <Block key={i} b={b} first={i === 0} />
        ))}
      </div>
    </article>
  );
};

/** A drop cap opens each chapter (its first paragraph only). */
const Block: React.FC<{ b: BookBlock; first: boolean }> = ({ b, first }) => {
  if (b.kind === "you")
    return (
      <p className="border-l-2 border-[color:var(--book-ink)]/50 pl-3 text-[14.5px] leading-[1.7] text-ink-2">
        {sceneText(b.text)}
      </p>
    );
  if (b.kind === "thought") return <p className="px-4 text-center text-[13.5px] italic leading-[1.65] text-ink-3">{sceneText(b.text)}</p>;
  if (b.kind === "say")
    return (
      <p className="text-[14.5px] leading-[1.7] text-ink-2">
        <span className="mr-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-3">{b.name}</span>
        {sceneText(b.text)}
      </p>
    );
  // Her own words take on her ink (book-voice, index.css); the narration stays in plain ink.
  return <p className={`${first ? "story-prose " : ""}text-[15px] leading-[1.75] ${b.kind === "her" ? "book-voice" : "text-ink"}`}>{sceneText(b.text)}</p>;
};

/** What happened between two chapters, as running prose: how she took a choice of yours, gifts, the notes she left. */
const Interlude: React.FC<{ it: BookInterlude; motif?: BookDesign["motif"]; theme?: PageTheme }> = ({ it, motif, theme }) => (
  <aside className="mt-8">
    {theme ? (
      <ThemeDivider theme={theme} small className="mb-4" />
    ) : (
      <div aria-hidden className="mb-4 flex justify-center text-[color:var(--book-ink)] opacity-50">
        {motif ? <BookMotif motif={motif} className="h-4 w-4" /> : <span className="text-[9px] tracking-[0.5em]">◆ ◆ ◆</span>}
      </div>
    )}
    <div className="space-y-4">
      {it.pieces.map((p, i) =>
        p.kind === "prose" ? (
          <p key={i} className="text-[15px] leading-[1.75] text-ink">
            {sceneText(p.text)}
          </p>
        ) : (
          <div key={i}>
            {p.lead && <p className="text-[15px] leading-[1.75] text-ink">{sceneText(p.lead)}</p>}
            <blockquote className="mt-1.5 border-l-2 border-[color:var(--book-ink)]/45 pl-3 text-[14.5px] italic leading-[1.7] book-voice">{sceneText(p.text)}</blockquote>
            {p.thought && <p className="mt-1 pl-3 text-[13px] italic leading-snug text-ink-3">{sceneText(p.thought)}</p>}
          </div>
        )
      )}
    </div>
  </aside>
);

/** A full-page painting between chapters, with its caption. Her book's own paintings fill the page, as tall as the screen. */
const Plate: React.FC<{ plate: BookPlate }> = ({ plate }) =>
  plate.title ? <BookPainting url={plate.url} title={plate.title} caption={plate.caption} /> : (
  <figure className="mx-auto mt-8 w-4/5 max-w-sm">
    <div className="aspect-[3/4] overflow-hidden rounded-md border border-[color:var(--book-ink)]/40 shadow-sm">
      <DaoImg src={plate.url} alt={plate.caption} loading="lazy" className="h-full w-full object-cover object-top" />
    </div>
    <figcaption className="mt-1.5 text-center text-[11px] italic text-ink-3">{plate.caption}</figcaption>
  </figure>
);
