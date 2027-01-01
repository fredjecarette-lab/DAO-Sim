import React, { useEffect, useMemo, useRef, useState } from "react";
import { LoreScope, companionLoreId } from "../ui/LoreText";
import type { Companion, GameState } from "../../types/game";
import { buildCompanionBook, type BookBlock, type BookChapter, type BookInterlude, type BookPlate, type InterludePiece, type ScrapKind } from "../../game/companionBook";
import { pictureLook, romanNumeral } from "../../game/bookSpine";
import { SEASON_INFO, seasonNow } from "../../game/seasons";
import { CROPS, PILLS } from "../../data/gameData";
import { COMPANION_GIFT_CATALOG } from "../../data/guidedDialogue";
import { ItemIcon } from "../ui/ItemIcon";
import { COMPANION_BOOK_EXTRAS, type BookDesign } from "../../data/companionBooks";
import { artFor } from "../../data/artRegistry";
import { bookTakenFrom, useBookOpening } from "./BookOpening";
import { companionCover } from "./bookCovers";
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
        <button
          type="button"
          onClick={(e) => {
            bookTakenFrom(e.currentTarget.firstElementChild as HTMLElement);
            setOpen(true);
          }}
          className="pressable flex w-full items-center gap-3 text-left">
          <span aria-hidden className="book-ink grid h-11 w-11 shrink-0 place-items-center rounded-md border border-[color:var(--book-ink)]/50 bg-paper-4 font-heading text-[20px] text-[color:var(--book-ink)]" style={inkVars(book.design)}>
            {book.design?.glyph ?? "書"}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-heading text-[15.5px] leading-snug text-ink">{book.title}</span>
            <span className="mt-0.5 block text-[12px] text-ink-3">
              {c.gender === "male" ? "His" : "Her"} story · {book.chapterCount} chapter{book.chapterCount === 1 ? "" : "s"}
            </span>
          </span>
          <span className="shrink-0 text-[13px] font-semibold cta-link text-vermilion">Read ›</span>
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
  const design = COMPANION_BOOK_EXTRAS[c.id]?.design;
  // A realm maiden's book has pages of its own (bookThemes.tsx); the rest wear their ink and ornament on the shared paper.
  const theme = design && artFor("domains", c.homeRealmId) ? bookThemeFor(c.id) : undefined;
  const painted = theme ? pageArt(c.id) : { className: "", style: {} };
  const pageClass = `book-type book-paper book-ink${theme ? ` book-themed${painted.className}` : ""}`;
  const pageStyle = theme ? { ...inkVars(design), ...themeStyle(theme), ...painted.style } : inkVars(design);
  // The book comes off the shelf and opens; the page is built once it lies still (a long book takes a moment).
  const { shown, layer } = useBookOpening(open, () => bodyRef.current?.closest('[role="dialog"]'), { cover: companionCover(c), leafClass: pageClass, leafStyle: pageStyle });
  const last = useRef<ReturnType<typeof buildCompanionBook>>(null);
  const built = useMemo(() => (shown ? buildCompanionBook(game, c) : null), [shown, game, c]);
  if (built) last.current = built;
  // It keeps its words while it closes.
  const book = built ?? last.current;
  const people = useMemo(() => new Map(game.companions.map((x) => [x.id, x])), [game.companions]);
  const barRef = useRef<HTMLDivElement>(null);
  // The part's heading lands just under the pinned part buttons.
  const jump = (i: number) => {
    const el = bodyRef.current?.querySelector(`[data-part="${i}"]`) as HTMLElement | null;
    if (el && bodyRef.current) bodyRef.current.scrollTop = el.offsetTop - (barRef.current?.offsetHeight ?? 0) - 8;
  };
  const motif = book?.design?.motif;
  const rule = (className?: string) => (theme ? <ThemeDivider theme={theme} className={className} /> : <MotifRule motif={motif} className={className} />);
  return (
    <LoreScope skip={[companionLoreId(c.id)]}>
    {layer}
    <FullScreenPage
      open={shown}
      onClose={onClose}
      title={book?.title ?? c.name}
      bodyRef={bodyRef}
      className={pageClass}
      style={pageStyle}
      frame={theme ? <ThemeFrame theme={theme} /> : undefined}
      toolbar={
        book && book.parts.length > 1 ? (
          // Pinned at the top of the page as it scrolls (a long book is tens of thousands of pixels; audit, Dec 2026).
          <div
            ref={barRef}
            className="book-ink no-scrollbar sticky top-0 z-10 -mx-4 flex gap-1.5 overflow-x-auto border-b border-[color:var(--book-ink)]/15 bg-paper-2 px-4 py-2"
            style={inkVars(book.design)}
          >
            {book.parts.map((p) => (
              <button
                key={p.index}
                type="button"
                onClick={() => jump(p.index)}
                className="pressable tap-40 shrink-0 rounded-full border border-[color:var(--book-ink)]/40 bg-paper-4 px-3 py-1 font-heading text-[13px] text-[color:var(--book-ink)]"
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
                  <Interlude key={it.interlude.key} it={it.interlude} motif={motif} theme={theme} glyph={book.design?.glyph} he={c.gender === "male"} />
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

/** How a pasted thing leans and shifts, by its place among the book's pasted things (static; at most 1.5°). */
const TILTS = [-1.2, 0.9, -0.6, 1.4, -1.5, 0.7, -0.9, 1.1];
const SHIFTS = [-6, 7, -3, 5, -8, 4, -5, 8];
const lean = (n = 0): React.CSSProperties => ({ "--tilt": `${TILTS[n % TILTS.length]}deg`, "--shift": `${SHIFTS[n % SHIFTS.length]}px` }) as React.CSSProperties;

/** A picture's frame by its shape: 16:9, 4:3, 3:4, else 4:5. */
const aspectOf = (o: { wide?: boolean; shape?: "4:3" | "3:4" }) => (o.shape === "4:3" ? "aspect-[4/3]" : o.shape === "3:4" ? "aspect-[3/4]" : o.wide ? "aspect-video" : "aspect-[4/5]");

/** Printed with the book: full width, a double rule on a mat of paper, the plate's number. */
const Printed: React.FC<{ url: string; aspect: string; plateNo?: number; caption?: string; className?: string }> = ({ url, aspect, plateNo, caption, className = "" }) => (
  <figure className={`bk-print w-full ${className}`}>
    <div className="bk-print-frame">
      <div className={`${aspect} w-full overflow-hidden`}>
        <DaoImg src={url} alt={caption ?? ""} loading="lazy" className="h-full w-full object-cover object-top" />
      </div>
    </div>
    {(plateNo || caption) && <figcaption className="bk-plate-no">{[plateNo ? `Plate ${romanNumeral(plateNo)}` : "", caption ?? ""].filter(Boolean).join(" · ")}</figcaption>}
  </figure>
);

/** Pasted in: a photo print, taped or held by corners, leaning a little, captioned in her hand. */
const Pasted: React.FC<{ url: string; aspect: string; n?: number; wide?: boolean; caption?: string; className?: string }> = ({ url, aspect, n = 0, wide, caption, className = "" }) => (
  <figure className={`bk-photo bk-lean ${wide ? "bk-wide" : ""} ${className}`} style={lean(n)}>
    <div className={`${aspect} w-full overflow-hidden`}>
      <DaoImg src={url} alt={caption ?? ""} loading="lazy" className="h-full w-full object-cover object-top" />
    </div>
    {caption && <figcaption className="bk-hand">{caption}</figcaption>}
    {n % 2 === 0 ? (
      <span aria-hidden className="bk-tape" />
    ) : (
      <>
        <span aria-hidden className="bk-pc bk-pc-tl" />
        <span aria-hidden className="bk-pc bk-pc-tr" />
        <span aria-hidden className="bk-pc bk-pc-bl" />
        <span aria-hidden className="bk-pc bk-pc-br" />
      </>
    )}
  </figure>
);

/** A pasted photo's caption in her hand: the day, as she would write it on its back. */
const handDate = (at?: number) => {
  if (!at) return undefined;
  const s = seasonNow(at);
  return `${SEASON_INFO[s.season].name.toLowerCase()}, the ${["first", "second", "third", "fourth", "fifth", "sixth", "seventh"][s.day - 1]} day`;
};

const Chapter: React.FC<{ ch: BookChapter; people: Map<string, Companion> }> = ({ ch, people }) => {
  const others = (ch.with ?? []).map((id) => people.get(id)).filter(Boolean) as Companion[];
  const printed = ch.art && ch.artSource && pictureLook(ch.artSource) === "printed";
  return (
    <article>
      {ch.bridge && <p className="bk-bridge">{ch.bridge}</p>}
      <div className={`${ch.bridge ? "mt-6" : "mt-10"} ${ch.variant && VARIANT_FRAME[ch.variant] ? `${VARIANT_FRAME[ch.variant]} rounded-md px-4 py-4` : ""}`}>
        {ch.dateline && <p className="bk-dateline mb-2">{ch.dateline}</p>}
        {others.length > 0 && (
          <div className="mb-2 flex justify-center -space-x-2">
            {others.slice(0, 5).map((o) => (
              <DaoImg key={o.id} src={smallArt(o.portraitUrl) ?? o.portraitUrl ?? ""} alt={o.name} loading="lazy" className="h-9 w-9 rounded-full border-2 border-paper-4 object-cover object-top" />
            ))}
          </div>
        )}
        <p className="text-center text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink-3">{ch.label}</p>
        <h3 className="mt-0.5 text-center font-heading text-[19px] leading-snug text-[color:var(--book-ink)]">{ch.title}</h3>
        {ch.art &&
          (printed ? (
            <Printed url={ch.art} aspect={aspectOf(ch)} plateNo={ch.plateNo} className="mt-4" />
          ) : (
            <Pasted url={ch.art} aspect={aspectOf(ch)} n={ch.paste} wide={ch.wide} caption={handDate(ch.at)} className="mb-2 mt-6" />
          ))}
        <div className="mt-4 space-y-3">
          {ch.blocks.map((b, i) => (
            <Block key={i} b={b} first={i === 0} />
          ))}
        </div>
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

/** A gift's name to its icon (gifts are herbs and pills: the gift catalogue's names, else the herbs' and pills' own). */
let giftIndex: Map<string, { kind: "crop" | "pill"; key: string }> | null = null;
const giftIcon = (name: string) => {
  if (!giftIndex) {
    giftIndex = new Map();
    for (const g of COMPANION_GIFT_CATALOG) giftIndex.set(g.name.toLowerCase(), { kind: g.category === "herb" ? "crop" : "pill", key: g.key });
    for (const [k, c] of Object.entries(CROPS)) if (c?.name && !giftIndex.has(c.name.toLowerCase())) giftIndex.set(c.name.toLowerCase(), { kind: "crop", key: k });
    for (const p of PILLS) if (!giftIndex.has(p.name.toLowerCase())) giftIndex.set(p.name.toLowerCase(), { kind: "pill", key: p.key });
  }
  return giftIndex.get(name.trim().toLowerCase());
};

/** Her seal, stamped straight on a leaning piece. */
const Stamp: React.FC<{ glyph?: string; className?: string }> = ({ glyph, className = "" }) =>
  glyph ? (
    <span aria-hidden className={`bk-stamp bk-straight ${className}`}>
      {glyph}
    </span>
  ) : null;

/** A tag's string, looping out of its hole past the notched head (drawn outside the clipped card). */
const TagString: React.FC = () => (
  <span aria-hidden className="bk-tag-over bk-lean">
    <svg viewBox="0 0 40 30" className="bk-tag-string">
      <path d="M36.5 15 C 26 4, 12 26, 1 5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  </span>
);

const CARD_HEAD: Partial<Record<ScrapKind, string>> = { visit: "A visit", sought: "She came to you" };

/** One small thing pasted in between the chapters, drawn as what it was. */
const Scrap: React.FC<{ p: Exclude<InterludePiece, { kind: "prose" }>; glyph?: string; he: boolean }> = ({ p, glyph, he }) => {
  const n = p.paste ?? 0;
  const style = lean(n);
  const lead = p.lead ? <p className="mb-4 text-[15px] leading-[1.75] text-ink">{sceneText(p.lead)}</p> : null;
  if (p.kind === "keepsake")
    return (
      <div>
        {lead}
        <div className="bk-shade bk-shade-tag" style={{ ...style, width: "86%" }}>
          <TagString />
          <div className="bk-scrap bk-tag bk-lean flex items-center gap-3">
            <span aria-hidden className="bk-tag-hole" />
            {p.art ? (
              <DaoImg src={p.art} alt="" loading="lazy" className="bk-straight h-12 w-12 shrink-0 object-contain" />
            ) : (
              <Stamp glyph={glyph} className="shrink-0" />
            )}
            <span className="min-w-0">
              <span className="bk-tag-name block">{p.name}</span>
              <span className="mt-0.5 block text-[13px] italic leading-snug opacity-80">{sceneText(p.desc)}</span>
            </span>
          </div>
        </div>
      </div>
    );
  const words = p.text ? <p className="bk-scrap-words">{sceneText(p.text)}</p> : null;
  const aside = p.thought ? <p className="bk-aside">{sceneText(p.thought)}</p> : null;
  const src = p.src ?? "word";
  let piece: React.ReactNode;
  if (src === "letter" || src === "note")
    piece = (
      <div className="bk-shade" style={{ ...style, width: src === "letter" ? "92%" : "82%" }}>
        <div className="bk-scrap bk-letter bk-lean">
          {words}
          <div className="mt-2 flex justify-end">
            <Stamp glyph={glyph} />
          </div>
        </div>
      </div>
    );
  else if (src === "visit" || src === "sought")
    piece = (
      <div className="bk-scrap bk-card bk-lean" style={style}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="bk-card-head">{src === "sought" ? (he ? "He came to you" : CARD_HEAD.sought) : CARD_HEAD.visit}</span>
          <Stamp glyph={glyph} className="!h-[22px] !w-[22px] !text-[12px]" />
        </div>
        {words}
      </div>
    );
  else if (src === "gift") {
    const items = (p.items ?? []).slice(0, 4);
    piece = (
      <div className="bk-shade bk-shade-tag" style={{ ...style, width: "88%" }}>
        <TagString />
        <div className="bk-scrap bk-tag bk-lean">
          <span aria-hidden className="bk-tag-hole" />
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {items.map((name) => {
              const icon = giftIcon(name);
              return (
                <span key={name} className="flex items-center gap-1.5">
                  {icon && <ItemIcon kind={icon.kind} itemKey={icon.key} size={28} bare className="bk-straight" />}
                  <span className="bk-tag-name">{name}</span>
                </span>
              );
            })}
          </div>
          {words}
        </div>
      </div>
    );
  } else if (src === "rumour")
    piece = (
      <div className="bk-shade bk-shade-clip" style={{ ...style, width: "86%" }}>
        <div className="bk-scrap bk-clip bk-lean">
          <p className="bk-clip-head mb-2 flex items-center justify-between gap-2">
            <span>Heard on the roads</span>
            <span aria-hidden className="bk-stamp bk-straight !h-5 !w-5 !text-[11px]">民</span>
          </p>
          <p className="bk-clip-words">{sceneText(p.text)}</p>
        </div>
      </div>
    );
  else
    piece = (
      <div className="bk-scrap bk-slip bk-lean" style={style}>
        {words}
      </div>
    );
  return (
    <div>
      {lead}
      {piece}
      {aside}
    </div>
  );
};

/** What happened between two chapters: how she took a choice of yours in the book's prose, and the small things
 *  pasted in among the pages. */
const Interlude: React.FC<{ it: BookInterlude; motif?: BookDesign["motif"]; theme?: PageTheme; glyph?: string; he: boolean }> = ({ it, motif, theme, glyph, he }) => (
  <aside className="mt-10">
    {theme ? (
      <ThemeDivider theme={theme} small className="mb-5" />
    ) : (
      <div aria-hidden className="mb-5 flex justify-center text-[color:var(--book-ink)] opacity-50">
        {motif ? <BookMotif motif={motif} className="h-4 w-4" /> : <span className="text-[9px] tracking-[0.5em]">◆ ◆ ◆</span>}
      </div>
    )}
    <div className="space-y-7">
      {it.pieces.map((p, i) =>
        p.kind === "prose" ? (
          <p key={i} className="text-[15px] leading-[1.75] text-ink">
            {sceneText(p.text)}
          </p>
        ) : (
          <Scrap key={i} p={p} glyph={glyph} he={he} />
        )
      )}
    </div>
  </aside>
);

/** A painting between chapters: her book's own (full height, titled), printed with the book or pasted in. */
const Plate: React.FC<{ plate: BookPlate }> = ({ plate }) =>
  plate.title ? (
    <BookPainting url={plate.url} title={plate.title} caption={plate.caption} plateNo={plate.plateNo} />
  ) : pictureLook(plate.source) === "printed" ? (
    <Printed url={plate.url} aspect="aspect-[3/4]" plateNo={plate.plateNo} caption={plate.caption} className="mt-10" />
  ) : (
    <Pasted url={plate.url} aspect="aspect-[3/4]" n={plate.paste} caption={plate.caption} className="mb-2 mt-10" />
  );
