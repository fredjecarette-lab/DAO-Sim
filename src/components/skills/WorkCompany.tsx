import React, { useEffect, useRef, useState } from "react";
import { shortName } from "../../data/domains";
import { RARE_FIND } from "../../data/skills/nodes";
import { personalize } from "../../game/playerName";
import { answerWorkTalk, heardWorkTalk, nextWorkTalk, workCheer, type WorkSay } from "../../game/workTalk";
import { ownedCount, skillLevel } from "../../game/skillsEngine";
import { workmate } from "../../game/workTogether";
import type { GameState, GatheringSkillId, IdleSkillId } from "../../types/game";
import { haptic } from "../../utils/haptics";
import { Portrait } from "../companions/shared";
import { FoldToggle, Panel, SmoothCollapse, cx } from "../ui";
import "../undertakings/undertakings.css";

/** The first words come soon after you sit down together, then one every minute and a half or so, while you look on. */
const FIRST_MS = 2600;
const EVERY_MS = 90_000;
const CHEER_MS = 9000;

/**
 * They talk while you work (game/workTalk.ts): a slip under the work scene with their face and what they say. A line comes
 * by itself now and then, always in the same two lines' room; tap it to hear it whole and answer. With nothing new to
 * say they simply work on.
 */
export const WorkCompany: React.FC<{ game: GameState; skill: IdleSkillId; act: (fn: (s: GameState) => GameState) => void; className?: string }> = ({ game, skill, act, className }) => {
  const mate = workmate(game, skill);
  return mate ? <Company key={mate.id} game={game} skill={skill} id={mate.id} act={act} className={className} /> : null;
};

const Company: React.FC<{ game: GameState; skill: IdleSkillId; id: string; act: (fn: (s: GameState) => GameState) => void; className?: string }> = ({ game, skill, id, act, className }) => {
  const c = game.companions.find((x) => x.id === id)!;
  const [say, setSay] = useState<WorkSay | null>(null);
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState<number | null>(null);
  const [cheer, setCheer] = useState<{ line: string; n: number } | null>(null);
  const latest = useRef(game);
  latest.current = game;
  const name = shortName(c.name);

  // Something said by itself: only while nothing of theirs waits for you.
  useEffect(() => {
    if (say) return;
    const t = window.setTimeout(() => setSay(nextWorkTalk(latest.current, id, skill, Date.now())), reply === null ? FIRST_MS : EVERY_MS);
    return () => window.clearTimeout(t);
  }, [say, id, skill]); // eslint-disable-line react-hooks/exhaustive-deps
  // Nothing new just now: look again later (a conversation goes on after its rest).
  useEffect(() => {
    if (say) return;
    const t = window.setInterval(() => setSay((s) => s ?? nextWorkTalk(latest.current, id, skill, Date.now())), EVERY_MS);
    return () => window.clearInterval(t);
  }, [say, id, skill]);

  // A level or a rare find: they notice.
  const level = skillLevel(game, skill);
  const rareKey = RARE_FIND[skill as GatheringSkillId]?.key;
  const rare = rareKey ? ownedCount(game, "resource", rareKey) : 0;
  const was = useRef({ level, rare });
  useEffect(() => {
    const what = level > was.current.level ? "level" : rare > was.current.rare ? "find" : null;
    was.current = { level, rare };
    const line = what && workCheer(latest.current, id, what, what === "level" ? level : rare);
    if (line) setCheer({ line, n: Date.now() });
  }, [level, rare, id]);
  useEffect(() => {
    if (!cheer) return;
    const t = window.setTimeout(() => setCheer(null), CHEER_MS);
    return () => window.clearTimeout(t);
  }, [cheer]);

  const next = (s: WorkSay | null) => {
    setReply(null);
    setSay(s);
  };
  const tap = () => {
    if (cheer && !open) return setCheer(null);
    if (!say) {
      const s = nextWorkTalk(game, id, skill, Date.now());
      if (s) {
        haptic.select();
        next(s);
        setOpen(true);
      }
      return;
    }
    haptic.select();
    if (open && (reply !== null || !say.replies.length)) return done();
    if (!open && !say.replies.length) act((g) => heardWorkTalk(g, id, say, Date.now()));
    setOpen(!open);
  };
  const answer = (i: number) => {
    if (!say) return;
    setReply(i);
    haptic.confirm();
    act((g) => answerWorkTalk(heardWorkTalk(g, id, say, Date.now()), id, say, i, Date.now()));
  };
  const done = () => {
    setOpen(false);
    // The words go once the slip has folded.
    window.setTimeout(() => setSay(null), 420);
  };
  const shown = cheer && !open ? cheer.line : say?.line;
  const more = open && reply !== null ? nextWorkTalk(game, id, skill, Date.now()) : null;

  return (
    <Panel padding="none" className={className}>
      <button type="button" onClick={tap} data-haptic="none" aria-expanded={open} className="pressable flex min-h-[64px] w-full items-center gap-3 px-3 py-2 text-left">
        <Portrait c={c} round className="wc-face h-11 w-11 shrink-0 self-start" />
        <span className="min-w-0 flex-1">
          <span className="block text-[11.5px] font-bold text-gold">
            {name}
            {say?.title && !cheer && <span className="font-semibold text-ink-3"> · {say.title}</span>}
          </span>
          {shown ? (
            <span key={shown} className={cx("wc-say mt-0.5 font-heading text-[14px] leading-snug text-ink", open ? "block" : "line-clamp-2")}>
              {personalize(shown)}
            </span>
          ) : (
            <span className="mt-0.5 block text-[12.5px] text-ink-3">Working beside you</span>
          )}
        </span>
        {say && !cheer && <FoldToggle open={open} size="sm" />}
      </button>
      <SmoothCollapse open={open && Boolean(say)}>
        {say && (
          <div className="space-y-2 px-3 pb-3">
            {reply === null ? (
              say.replies.map((r, i) => (
                <button key={i} type="button" onClick={() => answer(i)} data-haptic="none" className="answer pressable">
                  <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug text-ink">{personalize(r.say)}</span>
                </button>
              ))
            ) : (
              <>
                <p className="text-[12.5px] font-semibold italic leading-snug text-ink-3">{personalize(say.replies[reply].say)}</p>
                <p className="wc-say font-heading text-[14px] leading-snug text-ink">{personalize(say.replies[reply].back)}</p>
                <div className="flex justify-end gap-4 pt-0.5">
                  {more && (
                    <button type="button" onClick={() => next(more)} className="pressable min-h-[36px] text-[12.5px] font-semibold text-gold">
                      What else?
                    </button>
                  )}
                  <button type="button" onClick={done} className="pressable min-h-[36px] text-[12.5px] font-semibold text-ink-2">
                    Back to work
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </SmoothCollapse>
    </Panel>
  );
};
