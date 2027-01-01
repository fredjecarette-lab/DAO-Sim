import React, { useEffect, useRef } from "react";
import { LoreScope } from "../ui/LoreText";
import type { GameState } from "../../types/game";
import { MAIN_STORY_CHAPTERS } from "../../data/storyQuests";
import { personalize } from "../../game/playerName";
import { DaoImg } from "../DaoImg";
import { FullScreenPage } from "../ui";
import { sceneText } from "../ui/SceneText";
import { chapterArt, chronicleScenes, roman, sceneCompanions } from "./storyShared";
import { SceneCast } from "./SceneCast";
import { BOOK_THEMES, BookPainting, pageArt, themeStyle, ThemeDivider, ThemeFrame } from "../companions/bookThemes";
import { CHRONICLE_BOOK, chronicleBeatText } from "../../data/chronicleBook";
import { withChronicleCoda } from "../../data/chronicleBook/codas";
import { endingFlag } from "../../game/consequences";
import { annalEntries, type AnnalEntry } from "../../game/reign";
import { CHRONICLE_PLATES, chroniclePlateId } from "../../data/bookArt";
import { artFor } from "../../data/artRegistry";
import { pictureLook, romanNumeral } from "../../game/bookSpine";
import { useBookOpening } from "../companions/BookOpening";
import { chronicleCover } from "./chronicleCover";
import { skipWhileClosed } from "../../utils/closedSheet";

/**
 * The Chronicle: every scene of the main story you've lived, chapter by chapter, with the choices
 * you made and what came of them, to read like a novella. Opens at the chapter you're in. The scenes are told in the
 * book's own words (data/chronicleBook: past tense, as your choices left each scene, never the scroll's instructions); its pages are its own
 * (bookThemes.tsx: parchment and a wave hem by day, black lacquer and gold at night).
 */
const THEME = BOOK_THEMES.chronicle;
const PAINTED = pageArt("chronicle");
const PAGE_CLASS = `book-type book-paper book-themed book-ink${PAINTED.className}`;
const PAGE_STYLE = { ...themeStyle(THEME), ...PAINTED.style, "--book-ink-light": "#a8853a", "--book-ink-dark": "#d9b45e" } as React.CSSProperties;
const told = (t: string) => sceneText(personalize(t));

/** The Chronicle's own paintings that exist, by the beat they follow ("" for the prologue's). */
function platesByBeat(): Map<string, { url: string; title: string; caption: string }> {
  const out = new Map<string, { url: string; title: string; caption: string }>();
  for (const p of CHRONICLE_PLATES) {
    const url = artFor("books", chroniclePlateId(p));
    if (url) out.set(p.beatId ?? "", { url, title: p.title, caption: personalize(p.caption) });
  }
  return out;
}

/** What the annals record between two scenes: a short column of entries, each with its seal. */
const Annals: React.FC<{ entries: AnnalEntry[] }> = ({ entries }) => (
  <aside className="chronicle-annals mt-5 py-1 pl-4 pr-1">
    <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[color:var(--gold)]">From the annals</p>
    <ul className="mt-2 space-y-2">
      {entries.map((e) => (
        <li key={e.key} className="flex gap-2.5">
          <span aria-hidden className="chronicle-stamp mt-[3px] grid h-5 w-5 shrink-0 place-items-center font-heading text-[11px]">{e.glyph}</span>
          <p className="min-w-0 text-[14px] leading-[1.7] text-ink-2">{sceneText(e.text)}</p>
        </li>
      ))}
    </ul>
  </aside>
);
const ChronicleView: React.FC<{
  open: boolean;
  onClose: () => void;
  game: GameState;
  onOpenCurrent: () => void;
  onOpenEpilogue?: () => void;
}> = ({ open, onClose, game, onOpenCurrent, onOpenEpilogue }) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  // The book comes off its shelf and opens (companions/BookOpening.tsx).
  const { shown, layer } = useBookOpening(open, () => bodyRef.current?.closest('[role="dialog"]'), { cover: chronicleCover(game), leafClass: PAGE_CLASS, leafStyle: PAGE_STYLE });
  const scenes = shown ? chronicleScenes(game) : [];
  const chapters = MAIN_STORY_CHAPTERS.filter((c) => scenes.some((s) => s.chapter.id === c.id));
  const current = MAIN_STORY_CHAPTERS[game.storyChapterIndex];
  const currentBeat = current?.beats[game.storyBeatIndex];
  const plates = shown ? platesByBeat() : new Map<string, { url: string; title: string; caption: string }>();
  // Plate numbers, in reading order: the prologue's painting, then each chapter's painting and the plates in it.
  const plateNo = new Map<string, number>();
  if (shown && pictureLook("chronicle") === "printed") {
    let n = 0;
    if (scenes.length && plates.get("")) plateNo.set("", ++n);
    for (const c of chapters) {
      if (chapterArt(c.id)) plateNo.set(`chapter:${c.id}`, ++n);
      for (const sc of scenes) if (sc.chapter.id === c.id && plates.get(sc.beat.id)) plateNo.set(sc.beat.id, ++n);
    }
  }
  // The annals fall after the last scene lived before them (scenes from before the story kept times follow the one before).
  const annalsAfter = new Map<string, AnnalEntry[]>();
  const annalsFirst: AnnalEntry[] = [];
  if (shown && scenes.length) {
    const log = new Map((game.storyLog ?? []).map((e) => [e.beatId, e.at]));
    let t = -Infinity;
    const times = scenes.map((sc) => (t = Math.max(t, log.get(sc.beat.id) ?? t)));
    for (const e of annalEntries(game)) {
      let k = -1;
      for (let i = 0; i < times.length; i++) if (times[i] <= e.at) k = i;
      if (k < 0) annalsFirst.push(e);
      else {
        const id = scenes[k].beat.id;
        annalsAfter.set(id, [...(annalsAfter.get(id) ?? []), e]);
      }
    }
  }

  // Open at the latest chapter you've written in.
  useEffect(() => {
    if (!shown) return;
    const t = window.setTimeout(() => {
      const last = chapters[chapters.length - 1];
      const el = last ? bodyRef.current?.querySelector(`[data-chapter="${last.id}"]`) : null;
      if (el && bodyRef.current) bodyRef.current.scrollTop = (el as HTMLElement).offsetTop - 8;
    }, 60);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  return (
    <LoreScope>
    {layer}
    <FullScreenPage
      open={shown}
      onClose={onClose}
      title="The Chronicle"
      bodyRef={bodyRef}
      className={PAGE_CLASS}
      style={PAGE_STYLE}
      frame={<ThemeFrame theme={THEME} />}
      toolbar={
        chapters.length > 1 ? (
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 py-2">
            {chapters.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  const el = bodyRef.current?.querySelector(`[data-chapter="${c.id}"]`) as HTMLElement | null;
                  if (el && bodyRef.current) bodyRef.current.scrollTo({ top: el.offsetTop - 8, behavior: "smooth" });
                }}
                className="pressable shrink-0 rounded-full border border-gold/40 bg-paper-4 px-3 py-1 font-heading text-[13px] text-ink"
              >
                {roman(c.chapterNum)}
              </button>
            ))}
          </div>
        ) : undefined
      }
    >
      <div className="chronicle relative mx-auto max-w-2xl px-5 pb-16 pt-4">
        <header className="chronicle-frame mb-8 px-5 py-6 text-center">
          <span aria-hidden className="chronicle-seal mx-auto grid h-12 w-12 place-items-center font-heading text-[22px]">史</span>
          <h1 className="mt-3 font-heading text-[24px] uppercase tracking-[0.18em] text-ink">The Chronicle</h1>
          <p className="mt-1 text-[12px] italic text-ink-3">of the Sovereign of the Fated Dao</p>
          <ThemeDivider theme={THEME} className="mt-3" />
        </header>
        {CHRONICLE_BOOK.prologue && scenes.length > 0 && (
          <p className="mb-10 text-center font-heading text-[15.5px] italic leading-[1.8] text-ink-2">{told(CHRONICLE_BOOK.prologue)}</p>
        )}
        {scenes.length > 0 && plates.get("") && <BookPainting {...plates.get("")!} plateNo={plateNo.get("")} />}
        {annalsFirst.length > 0 && <Annals entries={annalsFirst} />}
        {scenes.length === 0 && (
          <p className="mt-10 text-center text-[14px] italic leading-relaxed text-ink-3">
            Your story has only just begun.
          </p>
        )}
        {chapters.map((c) => {
          const painting = chapterArt(c.id);
          const words = CHRONICLE_BOOK.chapters[c.id];
          const finished = MAIN_STORY_CHAPTERS.indexOf(c) < game.storyChapterIndex;
          return (
            <section key={c.id} data-chapter={c.id} className="mb-12">
              {/* The chapter's painting, printed with the book (bookPages.css), its numeral set on the lower rule. */}
              <figure className="mb-6">
                <div className="relative">
                  <div className="bk-print-frame">
                    <DaoImg src={painting} alt="" loading="lazy" className="block h-52 w-full object-cover" />
                  </div>
                  <span aria-hidden className="chronicle-numeral absolute -bottom-6 left-1/2 grid h-12 w-12 -translate-x-1/2 place-items-center font-heading text-[17px]">
                    {roman(c.chapterNum)}
                  </span>
                </div>
                {plateNo.get(`chapter:${c.id}`) && <figcaption className="bk-plate-no pr-1 !text-right">Plate {romanNumeral(plateNo.get(`chapter:${c.id}`)!)}</figcaption>}
              </figure>
              <p className="text-center text-[10.5px] font-bold uppercase tracking-[0.4em] text-[color:var(--gold)]">Chapter {roman(c.chapterNum)}</p>
              <h2 className="mt-1 text-center font-heading text-[27px] leading-tight tracking-[0.04em] text-ink">{c.title.replace(/^Chapter [IVXLC]+ · /, "")}</h2>
              <p className="mt-1 text-center text-[12px] italic text-ink-3">{c.realmTheme}</p>
              <ThemeDivider theme={THEME} className="mt-3" />
              {words?.opening && <p className="mt-5 text-center text-[14.5px] italic leading-[1.8] text-ink-2">{told(words.opening)}</p>}
              {scenes
                .filter((s) => s.chapter.id === c.id)
                .map((s) => (
                  <article key={s.beat.id} className="mt-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="min-w-0 font-heading text-[17px] leading-snug tracking-[0.02em] text-ink">
                        <span aria-hidden className="mr-1.5 text-[11px] text-[color:var(--gold)]">◆</span>
                        {s.beat.title}
                      </h3>
                      <SceneCast cast={sceneCompanions(s.beat, game.companions)} size="mini" />
                    </div>
                    <p className="story-prose chronicle-prose mt-1.5 text-[15px] leading-[1.8] text-ink">{told(
                      // The book's retelling, as your earlier choices (and, at the end, your reign) left the scene.
                      withChronicleCoda(s.beat.id, chronicleBeatText(s.beat, game.storyFlags), game)
                    )}</p>
                    {s.choice && CHRONICLE_BOOK.choices[`${s.beat.id}:${s.choice.index}`] ? (
                      <div className="chronicle-decree mt-4 px-4 py-3">
                        <p className="text-[15px] leading-[1.8] text-ink">
                          <span aria-hidden className="chronicle-stamp mr-2 inline-grid h-5 w-5 place-items-center align-[-3px] font-heading text-[11px]">令</span>
                          {told(CHRONICLE_BOOK.choices[`${s.beat.id}:${s.choice.index}`])}
                        </p>
                      </div>
                    ) : s.choice && (
                      <div className="chronicle-decree mt-4 px-4 py-3">
                        <p className="text-[12px] font-semibold text-vermilion">
                          <span aria-hidden className="chronicle-stamp mr-2 inline-grid h-5 w-5 place-items-center align-[-3px] font-heading text-[11px]">令</span>
                          {s.choice.label}
                        </p>
                        <p className="mt-1 text-[14.5px] italic leading-[1.7] text-ink-2">{sceneText(personalize(s.choice.outcomeText))}</p>
                      </div>
                    )}
                    {plates.get(s.beat.id) && <BookPainting {...plates.get(s.beat.id)!} plateNo={plateNo.get(s.beat.id)} />}
                    {annalsAfter.get(s.beat.id) && <Annals entries={annalsAfter.get(s.beat.id)!} />}
                  </article>
                ))}
              {finished && words?.closing && (
                <>
                  <ThemeDivider theme={THEME} small className="mt-8" />
                  <p className="mt-4 text-center text-[14.5px] italic leading-[1.8] text-ink-2">{told(words.closing)}</p>
                </>
              )}
            </section>
          );
        })}
        {current && currentBeat && (
          <div className="chronicle-frame mt-4 px-4 py-4 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[color:var(--gold)]">To be continued</p>
            <p className="mt-1 font-heading text-[17px] text-ink">{currentBeat.title}</p>
            <button
              type="button"
              onClick={onOpenCurrent}
              className="pressable mt-2 inline-flex min-h-[44px] items-center px-3 text-[13px] font-semibold cta-link text-vermilion"
            >
              Read on ›
            </button>
          </div>
        )}
        {endingFlag(game.storyFlags) && onOpenEpilogue && (
          <div className="chronicle-frame mt-4 px-4 py-4 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[color:var(--gold)]">The end</p>
            <p className="mt-1 font-heading text-[17px] text-ink">What became of them</p>
            <button
              type="button"
              onClick={onOpenEpilogue}
              className="pressable mt-2 inline-flex min-h-[44px] items-center px-3 text-[13px] font-semibold cta-link text-vermilion"
            >
              Read the epilogue ›
            </button>
          </div>
        )}
      </div>
    </FullScreenPage>
    </LoreScope>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const Chronicle = React.memo(ChronicleView, skipWhileClosed);
