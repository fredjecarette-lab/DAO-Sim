import React, { useEffect, useState } from "react";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { DaoImg } from "../DaoImg";
import { Button, Seal } from "../ui";
import { StoryScene } from "./StoryScene";
import { chapterArt, currentStory, roman, storyArt } from "./storyShared";
import { MAIN_STORY_CHAPTERS } from "../../data/storyQuests";
import { preloadImages } from "../../game/imagePreload";
import { endingFlag } from "../../game/consequences";
import { useGameNav } from "../shell/navContext";
import { AboutScriptLink } from "./AboutScriptLink";
import { ClimaxScene } from "../sect/ClimaxScene";
import { climaxFor, getThrone } from "../../game/throne";
import { storyRoute } from "../shell/nextStep";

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
  onOpenEpilogue?: () => void;
  /** The scene on the page has been read (companions it introduces may now arrive: data/storyIntro.ts). */
  onSeenBeat?: (beatId: string) => void;
  /** A chapter climax's court scene has played (game/throne.ts). */
  onClimaxSeen?: (beatId: string) => void;
}> = ({ open, onClose, game, playerPower, onClaim, onOpenChronicle, onOpenEpilogue, onSeenBeat, onClimaxSeen }) => {
  const nav = useGameNav();
  const story = currentStory(game, playerPower);
  // The scene's own CG at a key moment, else the chapter's painting.
  const painting = story ? storyArt(story.chapter.id, story.beat.id) : chapterArt("ch12_pen_of_heaven");
  // The next chapter's picture, ready before its title card opens.
  const nextChapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex + 1];
  const beatId = story?.beat.id;
  // A chapter climax plays as a court scene before the beat's choices (src/data/throne/climaxes.ts).
  const climax = beatId ? climaxFor(beatId) : undefined;
  const climaxSeen = Boolean(beatId && getThrone(game).climaxSeen?.includes(beatId));
  const [court, setCourt] = useState(false);
  // Where the scene's open task is done: the footer's button (the scene's own "Go ›" sat below the fold).
  const progress = story?.progress;
  const route =
    // (Not held back by the scene's rest: that counts from the scene's start and only matters once every part is met.)
    progress && !progress.met && !progress.focus.met
      ? storyRoute(progress.focus.objectiveType, progress.focus.targetId)
      : null;
  const go = route?.kind === "jump" && nav ? route : null;
  useEffect(() => {
    if (open && beatId && !game.storyBeatsSeen?.includes(beatId)) onSeenBeat?.(beatId);
  }, [open, beatId, game.storyBeatsSeen, onSeenBeat]);
  useEffect(() => {
    if (open) preloadImages([painting, ...(nextChapter ? [chapterArt(nextChapter.id)] : [])]);
  }, [open, painting, nextChapter]);
  return (
    <>
      <ParchmentDialog
        open={open}
        onClose={onClose}
        title={story ? story.chapter.title.replace(/^Chapter [IVXLC]+ · /, "") : "The Chronicle is complete"}
        subtitle={story ? `Chapter ${roman(story.chapter.chapterNum)} · ${story.chapter.realmTheme}` : undefined}
        leading={<Seal glyph="章" tone="vermilion" size={30} />}
        width="lg"
        // Full screen over the phone's bar, like the other story moments (the painting runs up under it).
        fullscreen
        z={56}
        hero={
          <div className="relative h-[calc(34dvh+var(--hero-top,0px))] w-full overflow-hidden">
            <DaoImg key={painting} src={painting} alt="" className="h-full w-full object-cover" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
          </div>
        }
        footer={
          <div className="flex items-center gap-2">
            {go ? (
              <>
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={() => {
                    onClose();
                    nav!.jump(go.tab, go.sub);
                  }}
                >
                  Go there ›
                </Button>
                <Button variant="ghost" className="shrink-0" onClick={onOpenChronicle}>
                  So far
                </Button>
              </>
            ) : (
              <Button variant="ghost" className="flex-1" onClick={onOpenChronicle}>
                The story so far
              </Button>
            )}
            <AboutScriptLink className="shrink-0 px-2" />
          </div>
        }
      >
        {story ? (
          <div key={story.beat.id} className="story-page-turn">
            <StoryScene
              game={game}
              playerPower={playerPower}
              story={story}
              onGreetAtGate={
                nav
                  ? () => {
                      onClose();
                      nav.jump("sect", "gate");
                    }
                  : undefined
              }
              onClaim={(i) => {
                onClaim(i);
                // A choice has its own outcome scene; close the scroll so it can play.
                if (i !== undefined) onClose();
              }}
              onGo={
                nav
                  ? (tab, sub) => {
                      onClose();
                      nav.jump(tab, sub);
                    }
                  : undefined
              }
              court={climax ? (climaxSeen ? "seen" : "waiting") : undefined}
              onCourt={() => setCourt(true)}
            />
          </div>
        ) : (
          <div>
            <p className="text-[14px] leading-relaxed text-ink-2">
              All twelve chapters written · the whole tale waits in the Chronicle
            </p>
            {endingFlag(game.storyFlags) && onOpenEpilogue && (
              <Button variant="gold" block fx="shimmer" className="mt-3" onClick={onOpenEpilogue}>
                Read what became of them
              </Button>
            )}
          </div>
        )}
      </ParchmentDialog>
      {open && court && climax && story && (
        <ClimaxScene
          game={game}
          scene={climax}
          art={painting}
          title={climax.title ?? story.beat.title}
          onClose={() => {
            setCourt(false);
            onClimaxSeen?.(climax.beatId);
          }}
        />
      )}
    </>
  );
};
