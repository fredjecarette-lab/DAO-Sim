import React, { useEffect, useState } from "react";
import type { MainStoryChapterDef } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { DaoImg } from "../DaoImg";
import { cx } from "../ui";
import { roman } from "./storyShared";

/**
 * A new chapter begins: a full-screen ink title card (with the chapter's painting once Gemini's
 * arrives). Tap anywhere to go on.
 */
export const ChapterCard: React.FC<{ chapter: MainStoryChapterDef; onDone: () => void }> = ({ chapter, onDone }) => {
  const [leaving, setLeaving] = useState(false);
  const painting = artFor("chapters", chapter.id);
  const close = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onDone, 520);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopImmediatePropagation();
      close();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });
  const name = chapter.title.replace(/^Chapter [IVXLC]+ · /, "");
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={chapter.title}
      onClick={close}
      className={cx("chapter-card fixed inset-0 z-[90] flex flex-col items-center justify-center px-8 text-center", leaving && "chapter-card-leave")}
    >
      {painting && (
        <DaoImg
          src={painting}
          alt=""
          loading="eager"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_45%,rgba(18,19,23,0.35),rgba(18,19,23,0.85))]" />
      <div className="relative">
        <p className="startup-rise text-[12px] font-bold uppercase tracking-[0.3em] text-[#e2c27a]/85">A new chapter</p>
        <p className="startup-rise mt-3 font-heading text-[64px] leading-none text-[#f3e3b5]" style={{ animationDelay: "150ms" }}>
          {roman(chapter.chapterNum)}
        </p>
        <h2 className="startup-rise mt-3 font-heading text-[27px] leading-tight text-[#fbf3dc]" style={{ animationDelay: "300ms" }}>
          {name}
        </h2>
        <div className="startup-rise mx-auto mt-4 h-px w-40 bg-[linear-gradient(90deg,transparent,#e2c27a,transparent)]" style={{ animationDelay: "420ms" }} />
        <p className="startup-rise mt-3 text-[13px] italic text-[#e7dcc2]/85" style={{ animationDelay: "520ms" }}>
          {chapter.realmTheme}
        </p>
        <p className="startup-rise mt-10 text-[11.5px] tracking-[0.08em] text-[#cdbf9f]/70" style={{ animationDelay: "1200ms" }}>
          Tap to go on
        </p>
      </div>
    </div>
  );
};
