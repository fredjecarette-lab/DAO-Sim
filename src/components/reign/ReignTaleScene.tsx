import React, { useMemo } from "react";
import type { ReignTale } from "../../data/reignTales";
import { bondLine } from "../../game/bond";
import { pageText, REIGN_TALE_TUNING, taleStones } from "../../game/reignTales";
import type { GameState } from "../../types/game";
import { formatNum } from "../../utils/formatNum";
import { roman } from "../story/storyShared";
import { castNames } from "./reignView";
import { StoryStage, type StageStep } from "./StoryStage";

const CHRONICLE = "In the Chronicle";

/** The steps to read: the one part being told (up to its question), or a whole told tale with the answers you gave. */
function stepsOf(t: ReignTale, part: number, answers: readonly number[], again: boolean): StageStep[] {
  const base = (p: number) => ({ group: `${p}`, place: t.parts[p].place ?? t.place, heading: t.parts[p].title });
  const pages = (p: number): StageStep[] => t.parts[p].pages.map((x) => ({ ...base(p), text: pageText(x, answers) }));
  if (!again) {
    const now = t.parts[part];
    return [...pages(part), { ...base(part), text: now.ask, answers: now.answers.map((a, i) => ({ ...a, who: a.warms ?? t.cast[i % t.cast.length], gesture: a.warms ? "laugh" : "nod" })) }];
  }
  const said = (p: number): StageStep => {
    const a = t.parts[p].answers[answers[p] ?? 0];
    return { ...base(p), text: a.reply, said: a.label };
  };
  return [...t.parts.flatMap((_, p) => [...pages(p), said(p)]), { ...base(2), group: "end", heading: t.title, text: "", kept: { title: CHRONICLE, text: t.ends[answers[2] ?? 0] } }];
}

/**
 * A part of a Tale of the Reign (game/reignTales.ts) on the story stage; after the third part, how the Chronicle keeps
 * it. Read again, it runs from beginning to end with the answers you gave.
 */
export const ReignTaleScene: React.FC<{
  game: GameState;
  tale: ReignTale;
  part: number;
  answers: number[];
  again: boolean;
  onAnswer: (i: number) => void;
  onClose: () => void;
}> = ({ game, tale: t, part, answers, again, onAnswer, onClose }) => {
  const last = part === 2 && !again;
  const steps = useMemo(() => stepsOf(t, part, answers, again), [t]); // eslint-disable-line react-hooks/exhaustive-deps
  const [card] = React.useState({
    over: again ? "A tale of the reign" : `Part ${roman(part + 1)} of III`,
    title: t.title,
    // Days may have passed: where you left it.
    sub: !again && part > 0 ? t.parts[part - 1].answers[answers[part - 1] ?? 0].label : castNames(game, t),
  });
  const [final] = React.useState(last);
  const gains = (i: number) => {
    const a = t.parts[part].answers[i];
    const T = REIGN_TALE_TUNING;
    const each = game.companions
      .filter((c) => t.cast.includes(c.id))
      .map((c) => ({ name: c.name.split(" ").slice(-1)[0], line: bondLine(c, { affection: (T.bond.affection ?? 0) + (a.warms === c.id ? T.warmed.affection ?? 0 : 0), trust: T.bond.trust }) }));
    return [...each, ...(last ? [{ name: "", line: `◆ ${formatNum(taleStones(game))}` }] : [])];
  };
  return (
    <StoryStage
      game={game}
      cast={t.cast}
      label={t.title}
      card={card}
      steps={steps}
      onAnswer={onAnswer}
      gains={again ? undefined : gains}
      keptAfter={(i) => (final ? { title: CHRONICLE, text: t.ends[i] } : undefined)}
      closing={final || again ? "Close the tale" : "Until later"}
      grand={final}
      onClose={onClose}
    />
  );
};
