import React, { useEffect, useMemo, useState } from "react";
import type { Companion, GameState } from "../../types/game";
import { COMPANION_BOOKS, COMPANION_BOOK_EXTRAS, type BookDesign } from "../../data/companionBooks";
import { loadCompanionTalks } from "../../data/companions";
import { REALM_MAIDENS } from "../../data/throne/offices";
import { artFor } from "../../data/artRegistry";
import { bookEventKeys } from "../../game/companionBook";
import { journalOf } from "../../game/bookJournal";
import { personalize } from "../../game/playerName";
import { smallArt } from "../../utils/smallArt";
import { DaoImg } from "../DaoImg";
import { cx, DaoWait } from "../ui";
import { CompanionBookPage } from "./CompanionBook";
import { BookMotif } from "./BookMotif";
import { MAIN_STORY_CHAPTERS } from "../../data/storyQuests";
import { chapterArt } from "../story/storyShared";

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
            <CompanionCover key={c.id} c={c} maiden design={COMPANION_BOOK_EXTRAS[c.id]?.design} waiting={waiting === c.id} onOpen={() => openBook(c.id)} />
          ))}
        </Shelf>
      )}
      {court.length > 0 && (
        <Shelf title="The court">
          {court.map((c) => (
            <CompanionCover key={c.id} c={c} design={COMPANION_BOOK_EXTRAS[c.id]?.design} waiting={waiting === c.id} onOpen={() => openBook(c.id)} />
          ))}
        </Shelf>
      )}
      {!chronicle && maidens.length === 0 && court.length === 0 && <p className="text-center text-[13px] text-ink-3">No books yet.</p>}
      {open && <CompanionBookPage open onClose={() => setOpenId(null)} game={game} c={open} />}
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

const bookTitle = (c: Companion) => personalize(COMPANION_BOOKS[c.id]?.title ?? c.name);

/** A companion's book, bound in her own ink with her ornament and seal: a realm maiden's over a painting of her realm,
 *  the rest in cloth of that ink with a gilt frame. */
const CompanionCover: React.FC<{ c: Companion; design?: BookDesign; maiden?: boolean; waiting?: boolean; onOpen: () => void }> = ({ c, design, maiden, waiting, onOpen }) => {
  const realm = maiden ? artFor("domains", c.homeRealmId, "mid") : undefined;
  const portrait = smallArt(c.portraitUrl) ?? c.portraitUrl ?? "";
  const ink = design?.accent ?? "#7a2318";
  const seal = design?.glyph && (
    <span
      aria-hidden
      className="absolute bottom-1.5 right-1.5 grid h-5 w-5 place-items-center rounded-[2px] font-heading text-[11px] text-[#fbf3dd]"
      style={{ background: ink, boxShadow: "0 0 0 1px rgba(251,243,221,0.55) inset" }}
    >
      {design.glyph}
    </span>
  );
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-busy={waiting || undefined}
      className={cx("pressable block w-full text-left transition-opacity", waiting && "opacity-90")}
      aria-label={`${bookTitle(c)}, ${c.name}`}
    >
      <div
        className="book-cover-tile"
        style={{
          background: realm
            ? `linear-gradient(160deg, ${ink}, #120e0a)`
            : `repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 5px), linear-gradient(160deg, ${ink}, color-mix(in srgb, ${ink} 45%, #0d0a07))`,
        }}
      >
        {realm && <DaoImg src={realm} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
        {realm && <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${ink} 6%, color-mix(in srgb, ${ink} 45%, transparent) 45%, transparent 75%)` }} />}
        {!realm && <div className="absolute inset-[4px] left-[14px] rounded-[2px] border" style={{ borderColor: "rgba(216,180,106,0.5)" }} />}
        {!realm && design && (
          <span className="absolute left-[56%] top-[54%] -translate-x-1/2 -translate-y-1/2" style={{ color: "rgba(240,214,150,0.5)" }}>
            <BookMotif motif={design.motif} className="h-11 w-11" strokeWidth={1.1} />
          </span>
        )}
        <span className="book-binding" />
        {waiting && (
          <span className="absolute inset-0 z-[1] grid place-items-center bg-[#0d0a07]/45">
            <DaoWait size={56} />
          </span>
        )}
        {/* The title slip, pasted near the head of the cover. */}
        <div className="book-slip absolute left-[16px] right-1.5 top-2 rounded-[2px] px-1 py-0.5 text-center" style={{ borderTop: `2px solid ${ink}` }}>
          <span className="line-clamp-3 font-heading text-[9.5px] leading-[1.15]">{bookTitle(c)}</span>
        </div>
        {realm && design && (
          <span className="absolute right-1.5 top-[46%]" style={{ color: "rgba(251,243,221,0.8)" }}>
            <BookMotif motif={design.motif} className="h-4 w-4" />
          </span>
        )}
        <DaoImg
          src={portrait}
          alt=""
          loading="lazy"
          className="absolute bottom-1.5 left-[16px] h-8 w-8 rounded-full border-[1.5px] object-cover object-top"
          style={{ borderColor: realm ? "rgba(251,243,221,0.8)" : "rgba(216,180,106,0.75)" }}
        />
        {seal}
      </div>
      <p className="mt-1 line-clamp-1 text-center text-[11px] text-ink-2">{c.name.split(" ").slice(-2).join(" ")}</p>
    </button>
  );
};

/** The main story's annals, lying open-faced on its own shelf: black lacquer and gold, the chapter you are in painted
 *  on the board, and the 史 seal. */
const ChronicleCover: React.FC<{ game: GameState; onOpen: () => void }> = ({ game, onOpen }) => {
  const chapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex] ?? MAIN_STORY_CHAPTERS[0];
  const art = chapter ? chapterArt(chapter.id) : undefined;
  return (
    <button type="button" onClick={onOpen} className="pressable block w-full text-left" aria-label="The Chronicle">
      <div className="book-cover-tile !aspect-[16/7]" style={{ background: "linear-gradient(160deg, #2a221a, #0f0c09)" }}>
        {art && <DaoImg src={art} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80" />}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,12,9,0.9),rgba(15,12,9,0.35)_55%,rgba(15,12,9,0.15))]" />
        <div className="absolute inset-[6px] left-[18px] rounded-[2px] border border-[#c9a24e]/60" />
        <div className="absolute inset-[10px] left-[22px] rounded-[1px] border border-[#c9a24e]/25" />
        <span className="book-binding" />
        <div className="book-slip absolute left-[30px] top-4 rounded-[2px] px-2.5 py-1.5" style={{ borderTop: "2px solid #a8853a" }}>
          <span className="block font-heading text-[16px] leading-tight">The Chronicle</span>
          {chapter && <span className="mt-0.5 block text-[11px] italic leading-tight" style={{ color: "#5a4a36" }}>{chapter.title}</span>}
        </div>
        <span aria-hidden className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-[4px] bg-[#8e1b12] font-heading text-[24px] text-[#f6e7c0] shadow-[0_0_0_1px_rgba(246,231,192,0.4)_inset]">
          史
        </span>
      </div>
    </button>
  );
};
