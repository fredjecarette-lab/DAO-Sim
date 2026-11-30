// The epilogue as a scene of its own: it opens straight after the ending is written (and again from the story
// scroll, the Chronicle or the next-step card), so the payoff of the whole tale is never left hidden in the
// Journal (review). It ends on the invitation to turn the wheel.
import React from "react";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { DaoImg } from "../DaoImg";
import { Button, Seal } from "../ui";
import { EpiloguePanel } from "../journal/FateLedger";
import { endingFlag } from "../../game/consequences";
import { MAIN_STORY_FLAG_META } from "../../data/mainStory";
import { chapterArt } from "./storyShared";

export const EpilogueScene: React.FC<{
  open: boolean;
  onClose: () => void;
  game: GameState;
  onOpenSamsara: () => void;
}> = ({ open, onClose, game, onOpenSamsara }) => {
  const ending = endingFlag(game.storyFlags);
  if (!ending) return null;
  const name = MAIN_STORY_FLAG_META[ending]?.label.replace(/^Ending: /, "") ?? "Your ending";
  return (
    <ParchmentDialog
      open={open}
      onClose={onClose}
      width="lg"
      z={58}
      fullscreen
      title="What became of them"
      subtitle={name}
      leading={<Seal glyph="終" tone="vermilion" size={32} stamp="moment" />}
      closeLabel="Close the book"
      hero={
        <div className="relative h-44 w-full overflow-hidden">
          <DaoImg src={chapterArt("ch12_pen_of_heaven")} alt="" className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
        </div>
      }
      footer={
        <Button variant="ghost" block onClick={onClose}>
          Close the book
        </Button>
      }
    >
      <EpiloguePanel game={game} onOpenSamsara={onOpenSamsara} />
    </ParchmentDialog>
  );
};
