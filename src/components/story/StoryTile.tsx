import React from "react";
import type { GameState } from "../../types/game";
import { ProgressBar, Seal, cx } from "../ui";
import { chapterName, currentStory, objectiveText, recruitHint, sceneCompanions, shownCount } from "./storyShared";
import { SceneCast } from "./SceneCast";
import { useGameNav } from "../shell/navContext";
import { storyRoute } from "../shell/nextStep";
import { bringToTop, settle } from "../../utils/pageScroll";

/**
 * The main story on the Cultivate screen (and the Journal): the scene you're in and what it asks;
 * it glows gold once the scene can go on. A tap opens the story scroll.
 */
export const StoryTile: React.FC<{
  game: GameState;
  playerPower: number;
  onOpen: () => void;
  className?: string;
}> = ({ game, playerPower, onOpen, className }) => {
  const nav = useGameNav();
  const story = currentStory(game, playerPower);
  const ready = Boolean(story?.progress.met);
  // A scene not yet opened: say so (the people it brings in arrive once it has been read, data/storyIntro.ts).
  const unread = Boolean(story && !ready && !game.storyBeatsSeen?.includes(story.beat.id));
  const wait = story && !ready ? recruitHint(story.beat, game, playerPower) : null;
  // Every condition of the scene (the main one and its "also"s): a ✓ for each one done, so "57/57" beside a full
  // bar no longer hides the part still open (playtest: "Reach Nascent Soul … and recruit 7 co…" read as done).
  const parts = story && !ready ? story.progress.conditions : [];
  const partsLabel = parts.map((x, i) => (
    <React.Fragment key={i}>
      {i > 0 && " · "}
      {x.met ? <span className="font-bold text-jade">✓</span> : `${shownCount(x).current}/${shownCount(x).target}`}
    </React.Fragment>
  ));
  // The bar follows the first condition still open (the one the slip names and sends you to).
  const focus = story?.progress.focus;
  const partsFrac = focus ? Math.min(1, shownCount(focus).current / Math.max(1, shownCount(focus).target)) : 0;
  // Where the open goal is worked on: one tap there (the one clear next step).
  const route = story && !ready && !unread && !wait && focus && !focus.met ? storyRoute(focus.objectiveType, focus.targetId) : null;
  const go = route?.kind === "jump" && nav ? route : null;
  return (
    // A div acting as the button, so the “Greet at the Gate ›” link inside it can be a real button of its own.
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        onOpen();
      }}
      aria-label={story ? `The Chronicle, ${chapterName(story.chapter)}: ${story.beat.title}${ready ? ", the story continues" : ""}` : "The Chronicle"}
      className={cx(
        "pressable story-tile anim-unroll relative flex min-h-[64px] w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left",
        ready ? "story-tile-ready border-gold/70" : "border-[color:var(--thread)]",
        className
      )}
    >
      <Seal glyph="章" tone={ready ? "gold" : "vermilion"} size={34} stamp={ready} />
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold uppercase tracking-[0.12em] cta-link text-vermilion">
          The Chronicle
        </span>
        <span className="block truncate font-heading text-[16.5px] leading-snug text-ink">
          {story ? story.beat.title : "Your Chronicle is complete"}
        </span>
        {story && ready && (
          <span className="block text-[12px] font-semibold text-[#8a6418]">The story continues · read on</span>
        )}
        {unread && <span className="block text-[12px] font-semibold text-vermilion">A new scene · read it</span>}
        {story && !ready && (
          <span className="mt-0.5 flex items-start gap-2">
            <span className="min-w-0 flex-1 line-clamp-2 text-[12px] leading-snug text-ink-3">{objectiveText(story.beat, story.progress, game)}</span>
            <span className="shrink-0 pt-px text-[11px] tabular-nums text-ink-3">{partsLabel}</span>
          </span>
        )}
        {story && !ready && (
          <ProgressBar
            size="sm"
            tone="gold"
            className="mt-1"
            value={partsFrac}
            label="Story objective"
          />
        )}
        {wait &&
          (wait.atGate && nav ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nav.jump("sect", "gate");
              }}
              className="pressable tap-40 mt-0.5 block min-h-[32px] text-left text-[12.5px] font-semibold cta-link text-vermilion"
            >
              A guest waits · Greet at the Gate ›
            </button>
          ) : (
            <span className="mt-1 block text-[11.5px] italic text-ink-3">{wait.text}</span>
          ))}
        {go && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nav!.jump(go.tab, go.sub);
              // A goal worked at the Abode, where this tile already is: show the button it means (on the first goal of
              // the game the tap did nothing).
              if (go.tab === "cultivate" && go.sub === "abode") settle(() => bringToTop(document.querySelector("[data-abode-work]")));
            }}
            className="pressable tap-40 mt-0.5 block min-h-[32px] text-left text-[12.5px] font-semibold cta-link text-vermilion"
          >
            Go there ›
          </button>
        )}
        {!story && (
          <span className={cx("block text-[12px]", !game.epilogueSeen && game.storyFlags.some((f) => f.startsWith("ending_")) ? "font-semibold text-[#8a6418]" : "text-ink-3")}>
            {!game.epilogueSeen && game.storyFlags.some((f) => f.startsWith("ending_")) ? "Your ending is written · read the epilogue" : "Read the story you wrote"}
          </span>
        )}
      </span>
      {story && <SceneCast cast={sceneCompanions(story.beat, game.companions)} size="tile" />}
      <span aria-hidden="true" className="shrink-0 pl-1 text-[18px] cta-link text-vermilion">
        ›
      </span>
    </div>
  );
};
