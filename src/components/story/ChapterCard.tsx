import React, { useEffect, useState } from "react";
import type { MainStoryChapterDef } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { cx } from "../ui";
import roller from "../../art/gates/roller.webp";
import { chapterArt, roman } from "./storyShared";

/**
 * A new chapter begins: a scroll is drawn open over the chapter's painting, its number and name upon it (the rollers and
 * silk of the Citadel's gate, world/realmGate.css). Tap anywhere to go on.
 */
export const ChapterCard: React.FC<{ chapter: MainStoryChapterDef; onDone: () => void }> = ({ chapter, onDone }) => {
  const [leaving, setLeaving] = useState(false);
  const painting = chapterArt(chapter.id);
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
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-65"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_45%,rgba(18,19,23,0.62),rgba(18,19,23,0.5))]" />
      {(["a", "b"] as const).map((k) => (
        <span key={k} aria-hidden className={`chapter-silk chapter-silk-${k}`}>
          <img src={roller} alt="" draggable={false} className="chapter-roller" />
        </span>
      ))}
      <div className="chapter-words relative">
        <p className="startup-rise text-[12px] font-bold uppercase tracking-[0.3em] text-[#e2c27a]" style={{ animationDelay: "850ms" }}>A new chapter</p>
        <p className="startup-rise mt-3 font-heading text-[64px] leading-none text-[#f3e3b5]" style={{ animationDelay: "1000ms" }}>
          {roman(chapter.chapterNum)}
        </p>
        <h2 className="startup-rise mt-3 font-heading text-[27px] leading-tight text-[#fbf3dc]" style={{ animationDelay: "1150ms" }}>
          {name}
        </h2>
        <div className="startup-rise mx-auto mt-4 h-px w-40 bg-[linear-gradient(90deg,transparent,#e2c27a,transparent)]" style={{ animationDelay: "1270ms" }} />
        <p className="startup-rise mt-3 text-[13px] italic text-[#e7dcc2]/85" style={{ animationDelay: "1370ms" }}>
          {chapter.realmTheme}
        </p>
        <p className="startup-rise mt-10 text-[11.5px] tracking-[0.08em] text-[#cdbf9f]/70" style={{ animationDelay: "2050ms" }}>
          Tap to go on
        </p>
      </div>
    </div>
  );
};
