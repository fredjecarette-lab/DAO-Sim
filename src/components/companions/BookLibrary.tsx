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
import { CompanionBookPage } from "./CompanionBook";
import { BookMotif } from "./BookMotif";
import { MAIN_STORY_CHAPTERS } from "../../data/storyQuests";
import { chapterArt } from "../story/storyShared";

/**
 * The Archive Pavilion's Library: every book you have so far, on shelves. The Chronicle (the main story), then the
 * realm maidens' books (bound in their own realm and ink), then the rest of the court's (one shared binding).
 */
export const BookLibrary: React.FC<{ game: GameState; onOpenChronicle?: () => void }> = ({ game, onOpenChronicle }) => {
  const [ready, setReady] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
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
            <CompanionCover key={c.id} c={c} design={COMPANION_BOOK_EXTRAS[c.id]?.design} onOpen={() => ready && setOpenId(c.id)} />
          ))}
        </Shelf>
      )}
      {court.length > 0 && (
        <Shelf title="The court">
          {court.map((c) => (
            <CompanionCover key={c.id} c={c} onOpen={() => ready && setOpenId(c.id)} />
          ))}
        </Shelf>
      )}
      {!chronicle && maidens.length === 0 && court.length === 0 && <p className="text-center text-[13px] text-ink-3">No books yet.</p>}
      {open && <CompanionBookPage open onClose={() => setOpenId(null)} game={game} c={open} />}
    </div>
  );
};

/** A shelf: its name, the covers three to a row, and the plank under them. */
const Shelf: React.FC<{ title: string; wide?: boolean; children: React.ReactNode }> = ({ title, wide, children }) => (
  <section>
    <h3 className="mb-3 font-heading text-[17px] text-ink">{title}</h3>
    <div className={wide ? "" : "grid grid-cols-3 gap-3"}>{children}</div>
    <div aria-hidden className="mt-2 h-1.5 rounded-sm bg-[linear-gradient(#7a5733,#4b331c)] shadow-[0_3px_6px_-2px_rgba(0,0,0,0.45)]" />
  </section>
);

const bookTitle = (c: Companion) => personalize(COMPANION_BOOKS[c.id]?.title ?? c.name);

/** A companion's book: a realm maiden's is bound in her realm's painting and her ink; the rest share a lacquer-red cloth. */
const CompanionCover: React.FC<{ c: Companion; design?: BookDesign; onOpen: () => void }> = ({ c, design, onOpen }) => {
  const realm = design ? artFor("domains", c.homeRealmId, "mid") : undefined;
  const portrait = smallArt(c.portraitUrl) ?? c.portraitUrl ?? "";
  const ink = design?.accent ?? "#7a2318";
  return (
    <button type="button" onClick={onOpen} className="pressable block w-full text-left" aria-label={`${bookTitle(c)}, ${c.name}`}>
      <div
        className="book-cover-tile"
        style={{
          background: design
            ? `linear-gradient(160deg, ${ink}, #120e0a)`
            : "repeating-linear-gradient(45deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 5px), linear-gradient(160deg, #7a2318, #3d110c)",
        }}
      >
        {realm && <DaoImg src={realm} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
        {design && <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${ink} 6%, color-mix(in srgb, ${ink} 45%, transparent) 45%, transparent 75%)` }} />}
        {!design && <div className="absolute inset-[5px] left-[17px] rounded-[2px] border border-[#d8b46a]/45" />}
        <span className="book-binding" />
        {/* The title slip, pasted near the head of the cover. */}
        <div className="book-slip absolute left-[19px] right-2 top-2.5 rounded-[2px] px-1.5 py-1 text-center" style={design ? { borderTop: `2px solid ${ink}` } : undefined}>
          <span className="line-clamp-3 font-heading text-[11.5px] leading-[1.15]">{bookTitle(c)}</span>
        </div>
        {design ? (
          <>
            <BookMotif motif={design.motif} className="absolute right-2 top-[42%] h-5 w-5 text-[#fbf3dd]/80" />
            <span
              aria-hidden
              className="absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-[3px] font-heading text-[15px] text-[#fbf3dd]"
              style={{ background: ink, boxShadow: "0 0 0 1px rgba(251,243,221,0.55) inset" }}
            >
              {design.glyph}
            </span>
            <DaoImg src={portrait} alt="" loading="lazy" className="absolute bottom-2 left-[19px] h-10 w-10 rounded-full border-2 object-cover object-top" style={{ borderColor: "rgba(251,243,221,0.8)" }} />
          </>
        ) : (
          <DaoImg src={portrait} alt="" loading="lazy" className="absolute bottom-[14%] left-1/2 h-14 w-14 -translate-x-[40%] rounded-full border-2 border-[#d8b46a]/70 object-cover object-top" />
        )}
      </div>
      <p className="mt-1.5 line-clamp-1 text-center text-[12px] text-ink-2">{c.name}</p>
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
