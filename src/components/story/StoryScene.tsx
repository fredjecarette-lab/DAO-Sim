import React, { useEffect, useRef } from "react";
import { bringToTop, settle } from "../../utils/pageScroll";
import { LoreLinked, LoreScope } from "../ui/LoreText";
import type { GameState, JumpTarget } from "../../types/game";
import { FEATURE_INFO, featuresOpenedBy } from "../../game/storyUnlocks";
import { storyRoute } from "../shell/nextStep";
import { CHAPTER_ECHOES, CHAPTER_ECHO_CYCLES } from "../../data/companions";
import { chapterRecall } from "../../data/mainStory";
import { personalize } from "../../game/playerName";
import { sceneText } from "../ui/SceneText";
import { Button, ProgressBar, Seal } from "../ui";
import { beatNarration, choiceWords, objectiveText, recruitHint, rewardLine, roman, sceneCompanions, sceneConditions, type CurrentStory } from "./storyShared";
import { SceneCast } from "./SceneCast";

/**
 * One scene of the main story, laid out for reading: where it sits, the narration, then what it
 * asks of you, its rewards, and the choice or the way on once it's done. Used by the story scroll.
 */
export const StoryScene: React.FC<{
  game: GameState;
  playerPower: number;
  story: CurrentStory;
  onClaim: (choiceIndex?: number) => void;
  /** Close the scroll and go to the Sect's gate (when a waiting guest is what holds the scene up). */
  onGreetAtGate?: () => void;
  /** The beat's court scene (a chapter climax): waiting to play before the choices, or already seen. */
  court?: "waiting" | "seen";
  onCourt?: () => void;
  /** Close the scroll and go where the scene's task is done (or to a place it just opened). */
  onGo?: (tab: JumpTarget, sub?: string) => void;
}> = ({ game, playerPower, story, onClaim, onGreetAtGate, court, onCourt, onGo }) => {
  const { chapter, beat, progress } = story;
  // With more than one condition, each gets its own line; the bar and the count follow the first one still open.
  const conds = sceneConditions(beat, game, playerPower);
  const extras = conds.length > 1 ? conds : [];
  const wait = progress.met ? null : recruitHint(beat, game, playerPower);
  // Back at a scene already read, its task now done: open at the task and its button, not at the top of the
  // text read before (playtest: "Continue the story" sat a long scroll down, under the scroll's footer).
  const goalRef = useRef<HTMLDivElement>(null);
  const returning = progress.met && Boolean(game.storyBeatsSeen?.includes(beat.id));
  useEffect(() => {
    if (!returning) return;
    return settle(() => bringToTop(goalRef.current, 16));
    // Once per scene: a later re-render must not pull the page back.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beat.id]);
  // The chapter's echo of a past life: the first rebirth's, then a second and a third telling (echoes.ts).
  const lives = game.pastLives?.length ?? 0;
  const echoText =
    lives <= 1
      ? CHAPTER_ECHOES[chapter.chapterNum]
      : CHAPTER_ECHO_CYCLES[chapter.chapterNum]?.[lives === 2 ? 0 : 1] ?? CHAPTER_ECHOES[chapter.chapterNum];
  const echo =
    (game.samsaraCount ?? 0) > 0 &&
    game.storyBeatIndex === 0 &&
    echoText &&
    (game.pastLives?.[game.pastLives.length - 1]?.chapter ?? 0) >= chapter.chapterNum
      ? echoText
      : null;
  const recall = game.storyBeatIndex === 0 ? chapterRecall(chapter.chapterNum, game.storyFlags) : null;
  // A story-led game: what this scene opens, and where its task is done.
  const opened = game.storyLed ? featuresOpenedBy(beat) : [];
  const route = !progress.met && progress.restLeft === 0 ? storyRoute(progress.focus.objectiveType, progress.focus.targetId) : null;
  const go = route?.kind === "jump" && onGo && !progress.focus.met ? route : null;
  return (
    <LoreScope>
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-vermilion">Chapter {roman(chapter.chapterNum)}</p>
        {/* How far into the chapter: one ink dot per scene, the current one in vermilion. */}
        <span className="flex items-center gap-1" aria-label={`Scene ${game.storyBeatIndex + 1} of ${chapter.beats.length}`}>
          {chapter.beats.map((b, i) => (
            <span
              key={b.id}
              className={
                i < game.storyBeatIndex
                  ? "h-1.5 w-1.5 rounded-full bg-ink/55"
                  : i === game.storyBeatIndex
                    ? "h-2 w-2 rounded-full bg-vermilion"
                    : "h-1.5 w-1.5 rounded-full bg-ink/15"
              }
            />
          ))}
        </span>
      </div>
      <h3 className="mt-0.5 font-heading text-[21px] leading-tight text-ink">{beat.title}</h3>
      <p className="mt-0.5 text-[11.5px] font-semibold text-gold">{chapter.realmTheme}</p>
      <SceneCast cast={sceneCompanions(beat, game.companions)} className="mt-3" />

      {echo && (
        <p className="mt-3 border-l-2 border-vermilion/50 pl-2.5 text-[13px] italic leading-relaxed text-ink-2">
          <span className="font-semibold not-italic text-vermilion">Samsara echo · </span>
          {echo}
        </p>
      )}
      {recall && (
        <p className="mt-3 border-l-2 border-gold/60 pl-2.5 text-[13px] italic leading-relaxed text-ink-2">
          <span className="font-semibold not-italic text-[#8a6418]">Remembered · </span>
          <LoreLinked text={recall} />
        </p>
      )}

      <p className="story-prose mt-3 text-[15px] leading-[1.7] text-ink">{sceneText(personalize(beatNarration(beat, game.storyFlags, game)))}</p>

      {opened.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-gold">Opened</span>
          {opened.map((f) => (
            <button
              key={f}
              type="button"
              disabled={!onGo}
              onClick={() => onGo?.(FEATURE_INFO[f].tab, FEATURE_INFO[f].sub)}
              className="pressable inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-gold/50 bg-paper-4 py-0.5 pl-1.5 pr-2.5 text-[12px] font-semibold text-ink"
            >
              <Seal glyph={FEATURE_INFO[f].glyph} tone="gold" size={17} />
              {FEATURE_INFO[f].label}
            </button>
          ))}
        </div>
      )}

      <div ref={goalRef} className="mt-4 rounded-lg border border-[color:var(--thread)] bg-paper-4 px-3 py-2.5">
        <div className="mb-1.5 flex items-baseline justify-between gap-2 text-[12.5px] font-semibold text-ink">
          <span className="min-w-0">{objectiveText(beat, progress, game)}</span>
          <span className="shrink-0 tabular-nums">
            {Math.min(progress.current, progress.target)}/{progress.target}
          </span>
        </div>
        <ProgressBar tone="gold" value={progress.current / Math.max(1, progress.target)} label="Story objective" />
        {extras.length > 0 && (
          <ul className="mt-1.5 space-y-0.5 text-[11.5px] text-ink-2">
            {extras.map((x, i) => (
              <li key={i} className="flex justify-between gap-2">
                <span className={x.met ? "text-jade" : undefined}>
                  {x.met ? "\u2713 " : "\u00b7 "}
                  {x.name}
                </span>
                <span className="shrink-0 tabular-nums">
                  {x.current}/{x.target}
                </span>
              </li>
            ))}
          </ul>
        )}
        {wait &&
          (wait.atGate && onGreetAtGate ? (
            <button
              type="button"
              onClick={onGreetAtGate}
              className="pressable mt-1.5 block min-h-[32px] text-left text-[12.5px] font-semibold text-vermilion"
            >
              A guest waits · Greet at the Gate ›
            </button>
          ) : (
            <p className="mt-1.5 text-[11.5px] italic text-ink-3">{wait.text}</p>
          ))}
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="min-w-0 text-[11.5px] font-semibold text-jade">Reward: {rewardLine(beat, game)}</p>
          {go && (
            <button type="button" onClick={() => onGo!(go.tab, go.sub)} className="pressable min-h-[32px] shrink-0 text-[13px] font-bold text-vermilion">
              Go ›
            </button>
          )}
        </div>
      </div>

      {progress.met && court === "waiting" && onCourt ? (
        <Button fx="shimmer" variant="gold" block className="mt-4" onClick={onCourt}>
          The court assembles
        </Button>
      ) : progress.met &&
        (beat.choices && beat.choices.length > 0 ? (
          <div className="mt-4 space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">Stance</p>
              {court === "seen" && onCourt && (
                <button type="button" onClick={onCourt} className="pressable min-h-[32px] text-[12px] font-semibold text-gold">
                  The court again ›
                </button>
              )}
            </div>
            {beat.choices.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onClaim(idx)}
                className="pressable flex min-h-[48px] w-full items-center gap-2.5 rounded-lg border border-gold/50 bg-paper-4 px-3 py-2 text-left text-[13.5px] font-semibold text-ink hover:border-vermilion"
              >
                <Seal
                  glyph={ch.type === "right" ? "仙" : ch.type === "demon" ? "魔" : "衡"}
                  tone={ch.type === "right" ? "jade" : ch.type === "demon" ? "vermilion" : "gold"}
                  size={24}
                />
                <span className="min-w-0 flex-1">
                  {choiceWords(ch.label)}
                  <span className="mt-0.5 block text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink-3">
                    {ch.type === "right" ? "Immortal" : ch.type === "demon" ? "Heavenly Demon" : "Fated Villain"}
                  </span>
                </span>
                <span className="text-vermilion">›</span>
              </button>
            ))}
          </div>
        ) : (
          <Button fx="shimmer" variant="primary" block className="mt-4" onClick={() => onClaim()}>
            Continue the story
          </Button>
        ))}
    </div>
    </LoreScope>
  );
};
