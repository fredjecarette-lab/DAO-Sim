import React, { useMemo, useState } from "react";
import type { Tie } from "../../data/ties";
import { bondLine } from "../../game/bond";
import { standingName } from "../../game/standing";
import { TIE_TUNING, tiePage, tieStones, type TieNow } from "../../game/ties";
import type { GameState } from "../../types/game";
import { formatNum } from "../../utils/formatNum";
import { openTie } from "../../utils/tieOpen";
import { StoryStage, type StageStep } from "../reign/StoryStage";
import { roman } from "../story/storyShared";
import { nameOf, waitsLine } from "./tieView";

/** A step of a story between your people (game/ties.ts): you, and the one the others wait on. */
export const TieScene: React.FC<{ game: GameState; x: TieNow; onAnswer: (i: number) => void; onClose: () => void }> = ({ game, x: given, onAnswer, onClose }) => {
  // As it stood when it was opened: answering moves the game's own on.
  const [x] = useState(given);
  const { tie: t, at, step, answers } = x;
  const last = at >= t.steps.length - 1;
  const next = t.steps[at + 1];
  const steps = useMemo((): StageStep[] => {
    const base = { group: `${at}`, place: step.place, heading: t.title };
    return [...step.pages.map((p) => ({ ...base, text: tiePage(p, answers) })), { ...base, text: step.ask, answers: step.answers.map((a, i) => ({ ...a, who: step.who, gesture: i ? ("nod" as const) : ("laugh" as const) })) }];
  }, [x]); // eslint-disable-line react-hooks/exhaustive-deps
  const gains = () => {
    const T = TIE_TUNING;
    return [
      ...game.companions
        .filter((c) => c.id === step.who || (last && t.cast.includes(c.id)))
        .map((c) => {
          const n = c.id === step.who ? 1 : 0;
          return { name: nameOf(game, c.id), line: bondLine(c, { affection: n * (T.bond.affection ?? 0) + (last ? T.home.affection ?? 0 : 0), trust: n * (T.bond.trust ?? 0) + (last ? T.home.trust ?? 0 : 0) }) };
        }),
      ...(last ? [{ name: "", line: `◆ ${formatNum(tieStones(game))}` }] : []),
    ];
  };
  return (
    <StoryStage
      game={game}
      cast={[step.who]}
      label={t.title}
      card={{ over: at ? waitsLine(game, x) : nameOf(game, step.who), title: t.title, sub: at ? `${roman(at + 1)} of ${roman(t.steps.length)}` : t.hook }}
      steps={steps}
      onAnswer={onAnswer}
      gains={gains}
      keptAfter={(i) => (last ? { title: standingName(t, i), text: t.mark.look.map((p) => tiePage(p, [...answers, i])).join(" ") } : undefined)}
      closing={last ? "So it stands" : "Later"}
      goOn={next && !next.rest ? { label: `To ${nameOf(game, next.who)}`, run: () => openTie(t.id) } : undefined}
      grand={last}
      onClose={onClose}
    />
  );
};

/** The whole of it, with the answers you gave. */
export const TieAgain: React.FC<{ game: GameState; tie: Tie; answers: number[]; onClose: () => void }> = ({ game, tie: t, answers, onClose }) => {
  const steps = useMemo(
    (): StageStep[] => [
      ...t.steps.flatMap((s, i): StageStep[] => {
        const base = { group: `${i}`, place: s.place, heading: nameOf(game, s.who) };
        const a = s.answers[answers[i] ?? 0];
        return [...s.pages.map((p) => ({ ...base, text: tiePage(p, answers) })), { ...base, text: a.reply, said: a.label }];
      }),
      { group: "end", place: t.steps.at(-1)!.place, heading: t.title, text: "", kept: { title: "In the Chronicle", text: t.ends[answers.at(-1) ?? 0] } },
    ],
    [t] // eslint-disable-line react-hooks/exhaustive-deps
  );
  return <StoryStage game={game} cast={t.cast} label={t.title} card={{ over: "Between them", title: t.title, sub: t.cast.map((id) => nameOf(game, id)).join(" · ") }} steps={steps} onAnswer={() => {}} closing="Close" grand onClose={onClose} />;
};
