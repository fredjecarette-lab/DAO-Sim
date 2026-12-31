import React, { useEffect, useMemo, useRef, useState } from "react";
import { shortName } from "../../data/domains";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { tableDress, tableSeat } from "../../game/gameTable";
import { PASTIME, pastimeParams } from "../../game/pastimes";
import { answerUndertaking, askBeside, makeEnd, makeUndertaking, makeXp, underWords, undertakingNow, type UnderNow } from "../../game/undertakings";
import type { GameState, IdleSkillId, JumpTarget } from "../../types/game";
import { formatNum } from "../../utils/formatNum";
import { closeUndertaking, openUndertaking, useUndertaking } from "../../utils/undertakingOpen";
import { MinigameHost } from "../minigames/MinigameHost";
import type { CraftIngredient, MinigameId, MinigameResult } from "../minigames/types";
import { SKILL_PLACE } from "../skills/skillPlaces";
import { UndertakingPage } from "./UndertakingPage";
import { UndertakingScene } from "./UndertakingScene";
import { needIcon, needName } from "./undertakingView";
import { WorkTogetherSheet } from "./WorkTogetherSheet";
import "./undertakings.css";

/** The open undertaking, over whatever screen it was opened from: its page, the scene in hand, the making, or all of it again. */
export const UndertakingHost: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>>; onJump: (tab: JumpTarget, sub?: string) => void }> = ({ game, setGame, onJump }) => {
  const open = useUndertaking();
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (!open) return;
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), 15_000);
    return () => window.clearInterval(t);
  }, [open]);
  const x = open ? undertakingNow(game, open.id) : null;
  if (!open) return null;
  const beside = (skill: IdleSkillId) => {
    setGame((prev) => askBeside(prev, open.id, skill));
    closeUndertaking();
    onJump(SKILL_PLACE[skill].tab, SKILL_PLACE[skill].sub);
  };
  if (open.show === "work") {
    const c = game.companions.find((k) => k.id === open.id);
    return c ? <WorkTogetherSheet game={game} c={c} onPick={beside} onClose={closeUndertaking} /> : null;
  }
  if (!x) return null;
  const back = () => openUndertaking(open.id);
  if (open.show === "scene" || open.show === "again")
    return (
      <UndertakingScene
        key={`${open.id}-${open.show}`}
        game={game}
        x={x}
        again={open.show === "again"}
        onAnswer={(i) => setGame((prev) => answerUndertaking(prev, open.id, i, Date.now()))}
        onClose={back}
      />
    );
  if (open.show === "make") return <Making key={open.id} game={game} x={x} onDone={(r) => { if (r) setGame((prev) => makeUndertaking(prev, open.id, r.quality, Date.now())); if (r) openUndertaking(open.id, "scene"); else back(); }} />;
  return (
    <UndertakingPage
      game={game}
      x={x}
      now={now}
      onScene={() => openUndertaking(open.id, "scene")}
      onMake={() => openUndertaking(open.id, "make")}
      onAgain={() => openUndertaking(open.id, "again")}
      onBeside={beside}
      onClose={closeUndertaking}
    />
  );
};

/** Made side by side: the minigame that fits the work, them at your shoulder. Leaving it before the end costs nothing. */
const Making: React.FC<{ game: GameState; x: UnderNow; onDone: (r: MinigameResult | null) => void }> = ({ game, x, onDone }) => {
  const [start] = useState({ game, x });
  const { u, p, chapter } = start.x;
  const c = start.game.companions.find((k) => k.id === u.id);
  const finished = useRef<MinigameResult | null>(null);
  const params = useMemo(() => {
    const brought: CraftIngredient[] = (chapter?.needs ?? []).map((n) => ({ id: `${n.kind}_${n.key}`, name: needName(n), icon: "材", art: { kind: needIcon(n), key: n.key } as CraftIngredient["art"] }));
    return pastimeParams(chapter?.make.kind ?? "build", Math.random, brought);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!chapter || !c) return null;
  const m = chapter.make;
  const w = (t: string) => underWords(u, p.answers, t);
  const d = tableDress(start.game, c, Date.now(), tableSeat(start.game, c.id));
  const skill = chapter.beside.skill;
  return (
    <MinigameHost
      id={PASTIME[m.kind].game as MinigameId}
      title={w(m.title)}
      bonusLabel={`With ${shortName(c.name)}`}
      params={params}
      company={{
        name: shortName(c.name),
        glyph: PASTIME[m.kind].glyph,
        url: d.url,
        cut: d.slot ? `${c.id}_${d.slot}` : undefined,
        start: w(m.start),
        mid: m.mid.map(w),
        end: (r) => {
          finished.current = r;
          const end = makeEnd(r.success ? r.quality : Math.min(r.quality, 0.3));
          return { line: w(m[end]), pays: `${SKILL_DEFS[skill].name} +${formatNum(makeXp(start.game, skill, end))} XP` };
        },
      }}
      onFinish={(r) => onDone(finished.current ? { ...r, quality: r.success ? r.quality : Math.min(r.quality, 0.3) } : null)}
    />
  );
};
