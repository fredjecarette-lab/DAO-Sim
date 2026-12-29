// “Beside you” (game/workTogether.ts): the small face on a craft page's strip showing who works beside you, and
// the sheet where you ask someone (those who love this craft first, with how many hours you have shared at it).
import React, { useState } from "react";
import type { Companion, GameState, IdleSkillId } from "../../types/game";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { WORK_CRAFTS, WORK_TUNING, keepsakeSlotId, mateCraft, overseerCraft, workDef, workProgress, workmate } from "../../game/workTogether";
import { personalize } from "../../game/playerName";
import { Portrait } from "../companions/shared";
import { Seal, Sheet, cx } from "../ui";

const PCT = (n: number) => `+${Math.round(n * 100)}%`;
const hrs = (h: number) => (h >= 10 ? Math.floor(h).toString() : (Math.floor(h * 10) / 10).toString());

/** Hours at their own craft with you, towards the next scene, or the keepsake made. */
function bondNote(game: GameState, c: Companion): string {
  const def = workDef(c.id);
  if (!def) return "";
  const p = workProgress(game, c.id);
  if (p.nextAt === null) return game.collection?.got[keepsakeSlotId(c.id)] ? def.keepsake.name : "";
  return `${hrs(p.hours)} / ${p.nextAt} h`;
}

const Row: React.FC<{ game: GameState; c: Companion; skill: IdleSkillId; active: boolean; onPick: () => void }> = ({ game, c, skill, active, onPick }) => {
  const def = workDef(c.id);
  const loves = def?.craft === skill;
  // Beside you at another craft: choosing them here brings them over.
  const elsewhere = active ? undefined : mateCraft(game, c.id);
  // Overseeing a craft: one place at a time, so they can't also work beside you (dismiss them there first).
  const oversees = overseerCraft(game, c.id);
  const blocked = !!oversees && !active;
  return (
    <button
      type="button"
      onClick={onPick}
      disabled={blocked}
      className={cx(
        "pressable flex w-full items-center gap-2.5 rounded-lg border px-2 py-1.5 text-left",
        active ? "border-gold/70 bg-gold/10" : "border-[color:var(--hairline)]",
        blocked && "opacity-75"
      )}
      aria-pressed={active}
    >
      <Portrait c={c} round className={cx("h-10 w-10", loves && "ring-2 ring-gold/70")} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-bold text-ink">{c.name}</span>
        <span className="block truncate text-[11px] text-ink-3">
          {oversees ? <span className="text-vermilion">Overseer · {SKILL_DEFS[oversees].name} · </span> : null}
          {elsewhere ? <span className="text-vermilion">At {SKILL_DEFS[elsewhere].name} · </span> : null}
          {/* Their own craft, unless the post just named says it already (“Overseer · Mining · Mining”). */}
          {def && def.craft !== oversees && def.craft !== elsewhere ? `${SKILL_DEFS[def.craft].name} · ` : ""}
          {def ? bondNote(game, c) : ""}
        </span>
      </span>
      <span className={cx("shrink-0 text-[12px] font-bold tabular-nums", loves ? "text-gold" : "text-ink-3")}>
        {PCT(loves ? WORK_TUNING.favouredXp : WORK_TUNING.otherXp)}
      </span>
    </button>
  );
};

/** The face on a craft page's strip: who works beside you (tap to choose). */
export const WorkmateButton: React.FC<{ game: GameState; skill: IdleSkillId; onPick: (id: string | null) => void }> = ({ game, skill, onPick }) => {
  const [open, setOpen] = useState(false);
  if (!WORK_CRAFTS.includes(skill)) return null;
  const mate = workmate(game, skill);
  const def = workDef(mate?.id);
  const loves = def?.craft === skill;
  const recruited = game.companions.filter((c) => c.recruited && workDef(c.id));
  if (recruited.length === 0) return null;
  const sorted = [...recruited].sort((a, b) => {
    const la = workDef(a.id)?.craft === skill ? 1 : 0;
    const lb = workDef(b.id)?.craft === skill ? 1 : 0;
    // Overseers (who can't come) last.
    const oa = overseerCraft(game, a.id) ? 1 : 0;
    const ob = overseerCraft(game, b.id) ? 1 : 0;
    return lb - la || oa - ob || b.affection - a.affection;
  });
  const lovers = sorted.filter((c) => workDef(c.id)?.craft === skill);
  const others = sorted.filter((c) => workDef(c.id)?.craft !== skill);
  const pick = (id: string | null) => {
    onPick(id);
    setOpen(false);
  };
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="pressable flex shrink-0 flex-col items-center gap-0.5 rounded-md px-1 py-0.5"
        aria-label={mate ? `${mate.name} works beside you` : "Ask someone to work beside you"}
      >
        {mate ? (
          <Portrait c={mate} round className={cx("h-[40px] w-[40px]", loves ? "ring-2 ring-gold/80" : "ring-1 ring-ink/20")} />
        ) : (
          <span className="grid h-[40px] w-[40px] place-items-center rounded-full border border-dashed border-ink/30 text-[18px] text-ink-3">+</span>
        )}
        <span className={cx("max-w-[52px] truncate text-[9.5px] font-bold uppercase tracking-[0.06em]", loves ? "text-gold" : "text-ink-3")}>
          {/* Always "Beside": the face says who; the hall header's "Master" is the other post (audit). */}
          Beside
        </span>
      </button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="Beside you"
        subtitle={`${PCT(WORK_TUNING.favouredXp)} XP at their craft · ${PCT(WORK_TUNING.otherXp)} at others`}
        leading={<Seal glyph="伴" tone="gold" size={34} />}
      >
        <div className="space-y-3 pb-2">
          {mate && def && (
            <div className="flex items-start gap-2.5 rounded-lg border border-gold/40 bg-gold/5 p-2.5">
              <Portrait c={mate} round className="h-12 w-12" />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] italic leading-snug text-ink-2">{personalize(def.join)}</p>
                <button type="button" onClick={() => pick(null)} className="mt-1 text-[11.5px] font-semibold text-ink-3 underline underline-offset-2">
                  Work alone
                </button>
              </div>
            </div>
          )}
          {lovers.length > 0 && (
            <div className="space-y-1.5">
              <div className="px-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Their craft</div>
              {lovers.map((c) => (
                <Row key={c.id} game={game} c={c} skill={skill} active={c.id === mate?.id} onPick={() => pick(c.id)} />
              ))}
            </div>
          )}
          {others.length > 0 && (
            <div className="space-y-1.5">
              {lovers.length > 0 && <div className="px-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">Others</div>}
              {others.map((c) => (
                <Row key={c.id} game={game} c={c} skill={skill} active={c.id === mate?.id} onPick={() => pick(c.id)} />
              ))}
            </div>
          )}
          <div className="flex items-center justify-center gap-2 px-0.5 text-[11px] text-ink-3" aria-label="Hours shared at their craft">
            <span className="flex items-center gap-1">
              <Seal glyph="景" tone="muted" size={18} />
              {WORK_TUNING.scenesAt[0]} h
            </span>
            <span className="h-px w-4 bg-ink/20" />
            <span className="flex items-center gap-1">
              <Seal glyph="景" tone="muted" size={18} />
              {WORK_TUNING.scenesAt[1]} h
            </span>
            <span className="h-px w-4 bg-ink/20" />
            <span className="flex items-center gap-1">
              <Seal glyph="礼" tone="gold" size={18} />
              {PCT(WORK_TUNING.keepsakeXp)} XP
            </span>
          </div>
        </div>
      </Sheet>
    </>
  );
};
