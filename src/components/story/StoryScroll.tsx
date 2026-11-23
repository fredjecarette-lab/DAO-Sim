import React from "react";
import type { GameState } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { DaoImg } from "../DaoImg";
import { Button, Seal } from "../ui";
import { StoryScene } from "./StoryScene";
import { currentStory, roman } from "./storyShared";

/**
 * The story scroll: the current scene to read, and where it goes on. A scene without a choice turns
 * to the next one in place (a page turning); a choice closes the scroll for its outcome scene.
 */
export const StoryScroll: React.FC<{
  open: boolean;
  onClose: () => void;
  game: GameState;
  playerPower: number;
  onClaim: (choiceIndex?: number) => void;
  onOpenChronicle: () => void;
}> = ({ open, onClose, game, playerPower, onClaim, onOpenChronicle }) => {
  const story = currentStory(game, playerPower);
  const painting = story ? artFor("chapters", story.chapter.id) : undefined;
  return (
    <ParchmentDialog
      open={open}
      onClose={onClose}
      title={story ? story.chapter.title.replace(/^Chapter [IVXLC]+ · /, "") : "The Chronicle is complete"}
      subtitle={story ? `Chapter ${roman(story.chapter.chapterNum)} · ${story.chapter.realmTheme}` : undefined}
      leading={<Seal glyph="章" tone="vermilion" size={30} />}
      width="lg"
      hero={
        painting ? (
          <div className="relative h-40 w-full overflow-hidden">
            <DaoImg src={painting} alt="" className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
          </div>
        ) : undefined
      }
      footer={
        <Button variant="ghost" block onClick={onOpenChronicle}>
          The story so far
        </Button>
      }
    >
      {story ? (
        <div key={story.beat.id} className="story-page-turn">
          <StoryScene
            game={game}
            playerPower={playerPower}
            story={story}
            onClaim={(i) => {
              onClaim(i);
              // A choice has its own outcome scene; close the scroll so it can play.
              if (i !== undefined) onClose();
            }}
          />
        </div>
      ) : (
        <p className="text-[14px] leading-relaxed text-ink-2">
          You have written your own ending across all twelve chapters. The whole tale waits in the Chronicle.
        </p>
      )}
    </ParchmentDialog>
  );
};
