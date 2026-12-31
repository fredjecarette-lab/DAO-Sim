import React, { useState } from "react";
import { bondLine } from "../../game/bond";
import { sceneBond, sceneFavour, sceneNow, scenesRead, thingLook, underPage, underWords, undertakingEnding, type SceneRef, type UnderNow } from "../../game/undertakings";
import type { UScene } from "../../data/undertakings";
import type { GameState } from "../../types/game";
import { StoryStage, type StageStep } from "../reign/StoryStage";
import { roman } from "../story/storyShared";
import { chapterName } from "./undertakingView";

/** A scene of an undertaking on the story stage: the one in hand up to its question, or everything so far read again. */
export const UndertakingScene: React.FC<{ game: GameState; x: UnderNow; again: boolean; onAnswer: (i: number) => void; onClose: () => void }> = ({ game, x, again, onAnswer, onClose }) => {
  // As it stood when it was opened: answering moves the game's own on.
  const [{ u, p }] = useState(x);
  const cur = sceneNow({ ...x, u, p });
  const w = (t: string, answers = p.answers) => underWords(u, answers, t);
  const pages = (ref: SceneRef, title: string, s: UScene): StageStep[] =>
    s.pages.map((pg) => ({ group: ref, place: s.place ?? u.place, heading: w(title), text: w(underPage(pg, p.answers)) }));
  const [steps] = useState<StageStep[]>(() => {
    if (!again) {
      if (!cur) return [];
      const { scene: s, ref, title } = cur;
      // An answer that names you is already the name in its own reply.
      const say = (i: number, t: string) => w(t, { ...p.answers, [ref]: i });
      return [
        ...pages(ref, title, s),
        { group: ref, place: s.place ?? u.place, heading: w(title), text: w(s.ask), answers: s.answers.map((a, i) => ({ ...a, label: w(a.label), reply: say(i, a.reply), who: u.id, gesture: i === 1 ? "laugh" : i === 2 ? "lean" : "nod" })) },
      ];
    }
    const told = scenesRead(u, p).flatMap((r) => [
      ...pages(r.ref, r.title, r.scene),
      { group: r.ref, place: r.scene.place ?? u.place, heading: w(r.title), text: w(r.scene.answers[r.answer].reply), said: w(r.scene.answers[r.answer].label) },
    ]);
    const end = undertakingEnding(game, u.id);
    return end ? [...told, { group: "end", place: u.evening?.place ?? u.place, heading: u.title, text: "", kept: { title: "In the Chronicle", text: end } }] : told;
  });
  if (!steps.length) return null;
  const ref = cur?.ref;
  const bond = ref ? sceneBond(ref) : null;
  const last = ref === "eve" || (!u.evening && ref === `${u.chapters.length}c`);
  const said = scenesRead(u, p).at(-1);
  const c = game.companions.find((k) => k.id === u.id);
  return (
    <StoryStage
      game={game}
      cast={[u.id]}
      label={u.title}
      card={{
        over: again ? "The story so far" : ref === "eve" ? "The evening" : `${chapterName(u, p.at)} of ${roman(u.chapters.length)}`,
        title: again || p.at === 0 && ref === "1o" ? u.title : w(cur?.title ?? u.title),
        sub: again ? (c?.name ?? "") : said ? w(said.scene.answers[said.answer].label) : u.hook,
      }}
      steps={steps}
      onAnswer={onAnswer}
      gains={bond && c ? () => [{ name: "", line: bondLine(c, bond) }, ...(ref && sceneFavour(u.id, ref) ? [{ name: "", line: `+${sceneFavour(u.id, ref)} favour` }] : [])] : undefined}
      keptAfter={last && !again ? (i) => ({ title: w(u.thing.name), text: thingLook(u, { ...p, answers: { ...p.answers, [ref!]: i } }) }) : undefined}
      closing={again ? "Close" : last ? "Keep it" : ref?.endsWith("o") ? "To work" : "Until later"}
      grand={last}
      onClose={onClose}
    />
  );
};
