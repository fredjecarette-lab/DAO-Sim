import React, { useEffect, useRef } from "react";
import type { GameState } from "../../types/game";
import { MAIN_STORY_CHAPTERS } from "../../data/storyQuests";
import { personalize } from "../../game/playerName";
import { DaoImg } from "../DaoImg";
import { FullScreenPage } from "../ui";
import { sceneText } from "../ui/SceneText";
import { chapterArt, chronicleScenes, roman, sceneCompanions } from "./storyShared";
import { SceneCast } from "./SceneCast";
import { endingFlag } from "../../game/consequences";

/**
 * The Chronicle: every scene of the main story you've lived, chapter by chapter, with the choices
 * you made and what came of them, to read like a novella. Opens at the chapter you're in.
 */
export const Chronicle: React.FC<{
  open: boolean;
  onClose: () => void;
  game: GameState;
  onOpenCurrent: () => void;
  onOpenEpilogue?: () => void;
}> = ({ open, onClose, game, onOpenCurrent, onOpenEpilogue }) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const scenes = open ? chronicleScenes(game) : [];
  const chapters = MAIN_STORY_CHAPTERS.filter((c) => scenes.some((s) => s.chapter.id === c.id));
  const current = MAIN_STORY_CHAPTERS[game.storyChapterIndex];
  const currentBeat = current?.beats[game.storyBeatIndex];

  // Open at the latest chapter you've written in.
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const last = chapters[chapters.length - 1];
      const el = last ? bodyRef.current?.querySelector(`[data-chapter="${last.id}"]`) : null;
      if (el && bodyRef.current) bodyRef.current.scrollTop = (el as HTMLElement).offsetTop - 8;
    }, 60);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <FullScreenPage
      open={open}
      onClose={onClose}
      title="The Chronicle"
      subtitle="The story so far, as you wrote it"
      bodyRef={bodyRef}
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
      <div className="mx-auto max-w-2xl px-5 pb-16 pt-4">
        {scenes.length === 0 && (
          <p className="mt-10 text-center text-[14px] italic leading-relaxed text-ink-3">
            Your story has only just begun. Every scene you live is written here.
          </p>
        )}
        {chapters.map((c) => {
          const painting = chapterArt(c.id);
          return (
            <section key={c.id} data-chapter={c.id} className="mb-10">
              <div className="mb-4 overflow-hidden rounded-md border border-[color:var(--thread)]">
                <DaoImg src={painting} alt="" className="h-44 w-full object-cover" />
              </div>
              <p className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-vermilion">Chapter {roman(c.chapterNum)}</p>
              <h2 className="mt-1 text-center font-heading text-[26px] leading-tight text-ink">{c.title.replace(/^Chapter [IVXLC]+ · /, "")}</h2>
              <p className="mt-1 text-center text-[12px] italic text-ink-3">{c.realmTheme}</p>
              <div className="mx-auto mt-3 h-px w-32 bg-[linear-gradient(90deg,transparent,var(--gold),transparent)]" />
              {scenes
                .filter((s) => s.chapter.id === c.id)
                .map((s) => (
                  <article key={s.beat.id} className="mt-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="min-w-0 font-heading text-[17px] leading-snug text-[#8a6418]">{s.beat.title}</h3>
                      <SceneCast cast={sceneCompanions(s.beat, game.companions)} size="mini" />
                    </div>
                    <p className="story-prose mt-1.5 text-[15px] leading-[1.75] text-ink">{sceneText(personalize(s.beat.narrator))}</p>
                    {s.choice && (
                      <div className="mt-3 border-l-2 border-vermilion/50 pl-3">
                        <p className="text-[12px] font-semibold text-vermilion">You chose: {s.choice.label}</p>
                        <p className="mt-1 text-[14.5px] italic leading-[1.7] text-ink-2">{sceneText(personalize(s.choice.outcomeText))}</p>
                      </div>
                    )}
                  </article>
                ))}
            </section>
          );
        })}
        {current && currentBeat && (
          <div className="mt-4 rounded-lg border border-gold/50 bg-paper-4 px-4 py-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-vermilion">To be continued</p>
            <p className="mt-1 font-heading text-[17px] text-ink">{currentBeat.title}</p>
            <button
              type="button"
              onClick={onOpenCurrent}
              className="pressable mt-2 inline-flex min-h-[44px] items-center px-3 text-[13px] font-semibold text-vermilion"
            >
              Read the current scene ›
            </button>
          </div>
        )}
        {endingFlag(game.storyFlags) && onOpenEpilogue && (
          <div className="mt-4 rounded-lg border border-gold/50 bg-paper-4 px-4 py-3 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-vermilion">The end</p>
            <p className="mt-1 font-heading text-[17px] text-ink">What became of them</p>
            <button
              type="button"
              onClick={onOpenEpilogue}
              className="pressable mt-2 inline-flex min-h-[44px] items-center px-3 text-[13px] font-semibold text-vermilion"
            >
              Read the epilogue ›
            </button>
          </div>
        )}
      </div>
    </FullScreenPage>
  );
};
