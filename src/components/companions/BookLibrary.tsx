import React, { useEffect, useMemo, useRef, useState } from "react";
import type { Companion, GameState } from "../../types/game";
import { loadCompanionTalks } from "../../data/companions";
import { REALM_MAIDENS } from "../../data/throne/offices";
import { bookEventKeys } from "../../game/companionBook";
import { journalOf } from "../../game/bookJournal";
import { DaoWait } from "../ui";
import { CompanionBookPage } from "./CompanionBook";
import { BookCover, bookTakenFrom } from "./BookOpening";
import { companionCover } from "./bookCovers";
import { chronicleCover } from "../story/chronicleCover";
import { MAIN_STORY_CHAPTERS } from "../../data/storyQuests";

/**
 * The Archive Pavilion's Library: every book you have so far, on shelves. The Chronicle (the main story), then the
 * realm maidens' books (bound over their realm), then the rest of the court's; each in its own ink and ornament.
 */
export const BookLibrary: React.FC<{ game: GameState; onOpenChronicle?: () => void }> = ({ game, onOpenChronicle }) => {
  const [ready, setReady] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  // A cover tapped before the talks have loaded opens as soon as they have (it was a dead tap on a slow first open).
  const [waiting, setWaiting] = useState<string | null>(null);
  useEffect(() => {
    if (ready && waiting) {
      setOpenId(waiting);
      setWaiting(null);
    }
  }, [ready, waiting]);
  const openBook = (id: string) => (ready ? setOpenId(id) : setWaiting(id));
  useEffect(() => {
    let live = true;
    void loadCompanionTalks().then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);
  // Who has a book yet: anyone you have lived a scene with (cheap: no book is built until it is opened).
  const { maidens, court } = useMemo(() => {
    const has = (c: Companion) => c.recruited && (bookEventKeys(game, c).length > 0 || journalOf(game, c.id).length > 0);
    const withBooks = game.companions.filter(has);
    return {
      maidens: REALM_MAIDENS.map((id) => withBooks.find((c) => c.id === id)).filter(Boolean) as Companion[],
      court: withBooks.filter((c) => !REALM_MAIDENS.includes(c.id)).sort((a, b) => (b.affection ?? 0) - (a.affection ?? 0)),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.companions, game.bookJournal, game.companionStoryProgress, game.storyFlags, game.pairArcs, game.sceneLog]);
  const chronicle = game.storyChapterIndex > 0 || game.storyBeatIndex > 0;
  const open = openId ? game.companions.find((c) => c.id === openId) : undefined;
  // The last book read stays a moment, so it can close.
  const closed = useRef<Companion | undefined>(undefined);
  if (open) closed.current = open;

  return (
    <div className="book-type space-y-4">
      {chronicle && onOpenChronicle && (
        <Shelf title="The Chronicle" wide>
          <ChronicleCover game={game} onOpen={onOpenChronicle} />
        </Shelf>
      )}
      {maidens.length > 0 && (
        <Shelf title="Realm maidens">
          {maidens.map((c) => (
            <CompanionCover key={c.id} c={c} waiting={waiting === c.id} onOpen={() => openBook(c.id)} />
          ))}
        </Shelf>
      )}
      {court.length > 0 && (
        <Shelf title="The court">
          {court.map((c) => (
            <CompanionCover key={c.id} c={c} waiting={waiting === c.id} onOpen={() => openBook(c.id)} />
          ))}
        </Shelf>
      )}
      {!chronicle && maidens.length === 0 && court.length === 0 && <p className="text-center text-[13px] text-ink-3">No books yet.</p>}
      {(open ?? closed.current) && <CompanionBookPage key={(open ?? closed.current)!.id} open={Boolean(open)} onClose={() => setOpenId(null)} game={game} c={(open ?? closed.current)!} />}
    </div>
  );
};

/** A shelf: its name, the covers four to a row, and the plank under them. */
const Shelf: React.FC<{ title: string; wide?: boolean; children: React.ReactNode }> = ({ title, wide, children }) => (
  <section>
    <h3 className="mb-3 font-heading text-[17px] text-ink">{title}</h3>
    <div className={wide ? "" : "grid grid-cols-4 gap-2"}>{children}</div>
    <div aria-hidden className="mt-2 h-1.5 rounded-sm bg-[linear-gradient(#7a5733,#4b331c)] shadow-[0_3px_6px_-2px_rgba(0,0,0,0.45)]" />
  </section>
);

/** A companion's book on the shelf, in the binding it opens from (BookOpening.tsx). */
const CompanionCover: React.FC<{ c: Companion; waiting?: boolean; onOpen: () => void }> = ({ c, waiting, onOpen }) => {
  const cover = companionCover(c);
  return (
    <button
      type="button"
      onClick={(e) => {
        bookTakenFrom(e.currentTarget.firstElementChild as HTMLElement);
        onOpen();
      }}
      aria-busy={waiting || undefined}
      className="pressable block w-full text-left"
      aria-label={`${cover.title}, ${c.name}`}
    >
      <span className="relative block">
        <BookCover {...cover} small className="bc-tile" />
        {waiting && (
          <span className="absolute inset-0 z-[1] grid place-items-center bg-[#0d0a07]/45">
            <DaoWait size={56} />
          </span>
        )}
      </span>
      <p className="mt-1 line-clamp-1 text-center text-[11px] text-ink-2">{c.name.split(" ").slice(-2).join(" ")}</p>
    </button>
  );
};

/** The main story's annals: the book itself in black and gold, and beside it the chapter you are in. */
const ChronicleCover: React.FC<{ game: GameState; onOpen: () => void }> = ({ game, onOpen }) => {
  const chapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex] ?? MAIN_STORY_CHAPTERS[0];
  const book = useRef<HTMLSpanElement>(null);
  return (
    <button
      type="button"
      onClick={() => {
        bookTakenFrom(book.current);
        onOpen();
      }}
      className="pressable flex w-full items-center gap-4 text-left"
      aria-label="The Chronicle"
    >
      <span ref={book} className="block w-[30%] max-w-[140px] shrink-0">
        <BookCover {...chronicleCover(game)} small className="bc-tile" />
      </span>
      <span className="min-w-0 flex-1">
        {chapter && (
          <>
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-ink-3">{chapter.title.split(" · ")[0]}</span>
            <span className="mt-1 block font-heading text-[19px] leading-tight text-ink">{chapter.title.split(" · ").slice(1).join(" · ") || chapter.title}</span>
          </>
        )}
        <span className="mt-2 block text-[13px] font-semibold cta-link text-vermilion">Read ›</span>
      </span>
    </button>
  );
};
