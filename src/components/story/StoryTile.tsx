import React from "react";
import type { GameState } from "../../types/game";
import { ProgressBar, Seal, cx } from "../ui";
import { chapterName, currentStory, recruitWait, sceneCompanions } from "./storyShared";
import { SceneCast } from "./SceneCast";

/**
 * The main story on the Cultivate screen (and the Journal): the scene you're in and what it asks;
 * it glows gold once the scene can go on. A tap opens the story scroll.
 */
export const StoryTile: React.FC<{
  game: GameState;
  playerPower: number;
  onOpen: () => void;
  className?: string;
  "data-tutorial"?: string;
}> = ({ game, playerPower, onOpen, className, ...rest }) => {
  const story = currentStory(game, playerPower);
  const ready = Boolean(story?.progress.met);
  return (
    <button
      type="button"
      onClick={onOpen}
      data-tutorial={rest["data-tutorial"]}
      aria-label={story ? `The Chronicle, ${chapterName(story.chapter)}: ${story.beat.title}${ready ? ", the story continues" : ""}` : "The Chronicle"}
      className={cx(
        "pressable story-tile anim-unroll relative flex min-h-[64px] w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left",
        ready ? "story-tile-ready border-gold/70" : "border-[color:var(--thread)]",
        className
      )}
    >
      <Seal glyph="章" tone={ready ? "gold" : "vermilion"} size={34} stamp={ready} />
      <span className="min-w-0 flex-1">
        <span className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-vermilion">
          The Chronicle
        </span>
        <span className="block truncate font-heading text-[16.5px] leading-snug text-ink">
          {story ? story.beat.title : "Your Chronicle is complete"}
        </span>
        {story && ready && (
          <span className="block text-[12px] font-semibold text-[#8a6418]">The story continues · read on</span>
        )}
        {story && !ready && (
          <span className="mt-0.5 flex items-center gap-2">
            <span className="min-w-0 flex-1 truncate text-[12px] text-ink-3">{story.beat.objectiveLabel}</span>
            <span className="shrink-0 text-[11px] tabular-nums text-ink-3">
              {Math.min(story.progress.current, story.progress.target)}/{story.progress.target}
            </span>
          </span>
        )}
        {story && !ready && (
          <ProgressBar
            size="sm"
            tone="gold"
            className="mt-1"
            value={story.progress.current / Math.max(1, story.progress.target)}
            label="Story objective"
          />
        )}
        {story && !ready && recruitWait(story.beat, game, playerPower) && (
          <span className="mt-1 block text-[11.5px] italic text-ink-3">{recruitWait(story.beat, game, playerPower)}</span>
        )}
        {!story && (
          <span className={cx("block text-[12px]", !game.epilogueSeen && game.storyFlags.some((f) => f.startsWith("ending_")) ? "font-semibold text-[#8a6418]" : "text-ink-3")}>
            {!game.epilogueSeen && game.storyFlags.some((f) => f.startsWith("ending_")) ? "Your ending is written · read what became of them" : "Read the story you wrote"}
          </span>
        )}
      </span>
      {story && <SceneCast cast={sceneCompanions(story.beat, game.companions)} size="tile" />}
      <span aria-hidden="true" className="shrink-0 pl-1 text-[18px] text-vermilion">
        ›
      </span>
    </button>
  );
};
