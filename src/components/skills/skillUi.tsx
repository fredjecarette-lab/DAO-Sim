import { XpDrops } from "./XpDrops";
import { SmoothCollapse } from "../ui/SmoothCollapse";
import { craftFailChance, craftSureLevel } from "../../game/skillsEngine";
import { FAIL_RULES } from "../../data/skills/failure";
import type { JobStation } from "../../data/timedActions";
import type { GameState } from "../../types/game";
import { formatEta, type XpRate } from "../../game/xpTracker";
import { outgrownDropMult, outgrownXpMult, paceXpMult } from "../../data/skills/xp";
// Small shared pieces for the Life Skills screens.
import React, { useState } from "react";
import { Info, SlidersHorizontal } from "lucide-react";
import { formatNum } from "../../utils/formatNum";
import type { IdleSkillId } from "../../types/game";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { levelProgress } from "../../data/skills/xp";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { AmountPicker, ProgressBar, ArtSeal, Seal, cx } from "../ui";
import type { SealTone } from "../ui";

export function fmtNum(n: number): string {
  return formatNum(Math.round(n));
}

export function fmtSec(ms: number): string {
  const s = ms / 1000;
  if (s < 60) return `${s < 10 ? s.toFixed(1) : Math.round(s)}s`;
  const m = Math.floor(s / 60);
  const r = Math.round(s % 60);
  return r ? `${m}m ${r}s` : `${m}m`;
}

/** The skill's icon: drop-in art (skills/<id>) when it exists, else an ink seal with its glyph. */
export const SkillSeal: React.FC<{ skill: IdleSkillId; size?: number; muted?: boolean; stamp?: boolean }> = ({
  skill,
  size = 40,
  muted,
  stamp,
}) => {
  const def = SKILL_DEFS[skill];
  return <ArtSeal category="skills" id={skill} glyph={def.glyph} tone={muted ? "muted" : (def.tone as SealTone)} size={size} stamp={stamp} />;
};

/** Level + XP bar + XP to next level; with `rate` (the XP tracker, game/xpTracker.ts) a line under the bar: the pace
 *  of the work under way and when the next level comes. */
export const SkillXpStrip: React.FC<{ xp: number; label?: string; className?: string; compact?: boolean; rate?: XpRate | null; skill?: IdleSkillId }> = ({
  xp,
  label,
  className,
  compact,
  rate,
  skill,
}) => {
  const p = levelProgress(xp);
  const max = p.level >= SKILL_TUNING.maxLevel;
  return (
    <div className={cx("relative", className)}>
      {/* XP drops rise from the end of the bar, where the experience lands (playtest: over the scene they were hard to
          see). */}
      {skill && <XpDrops skill={skill} xp={xp} className="pointer-events-none absolute -top-1 right-0 z-[6] flex -translate-y-full flex-col items-end gap-0.5" />}
      <div className={cx("flex items-baseline justify-between gap-2", compact ? "text-[11.5px]" : "text-[12px]")}>
        <span className="font-semibold text-ink">
          {label ? `${label} ` : ""}
          <span className="tabular-nums text-gold">Lv.{p.level}</span>
        </span>
        <span className="tabular-nums text-ink-3">{max ? "Mastered" : `${fmtNum(p.toNext)} XP to Lv.${p.level + 1}`}</span>
      </div>
      <ProgressBar className="mt-1" size="sm" tone={max ? "gold" : "jade"} value={p.pct / 100} label={`${label ?? "Skill"} experience`} />
      {rate && <XpPace rate={rate} className="mt-1" />}
    </div>
  );
};

/** “≈ 16.6K XP/h · Lv.13 in 42m”: the XP tracker's line, with a slow pulse while work is under way. */
export const XpPace: React.FC<{ rate: XpRate; className?: string; short?: boolean }> = ({ rate, className, short }) => (
  <div className={cx("xp-pace flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-semibold tabular-nums text-jade", className)}>
    <span className="xp-pace-dot h-1.5 w-1.5 shrink-0 rounded-full bg-jade" aria-hidden="true" />
    {/* Whole, on two lines if need be (it was cut off on the phone). */}
    {!short && <span className="whitespace-nowrap">≈ {fmtNum(Math.round(rate.perHour))} XP/h ·</span>}
    <span className="whitespace-nowrap">{rate.msToNext === null ? "at the summit" : `Lv.${rate.nextLevel} in ${formatEta(rate.msToNext)}`}</span>
  </div>
);

/** The batch size: ×1 / ×5 / ×10 / ×max (a bulk station, `all`: dishes, pills, talismans, ×1 / ×10 / ×100 / All, “All”
 *  standing for “all you can”) as one tray of equal segments that always fits the width (owner, Dec 2026: the amounts
 *  on a single line needed a scroll), then the wheel (ui/AmountPicker) for any other number, shown on it once chosen,
 *  and an optional ⓘ that unfolds how orders work. */
export const BatchPicker: React.FC<{ value: number; max: number; onChange: (n: number) => void; info?: React.ReactNode; all?: boolean }> = ({
  value,
  max,
  onChange,
  info,
  all,
}) => {
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState(false);
  const options = all ? [1, 10, 100, max] : Array.from(new Set([1, 5, 10, max].filter((n) => n <= max))).sort((a, b) => a - b);
  const custom = !options.includes(value);
  // A bulk order's “All” is open-ended; the wheel goes to a round 5,000.
  const wheelMax = all ? BULK_WHEEL_MAX : max;
  return (
    <div className="mb-3">
      <div className="flex items-center gap-2">
        <div
          role="radiogroup"
          aria-label="Batch size"
          className="grid min-w-0 flex-1 gap-0.5 rounded-lg border border-ink/15 bg-paper-2/60 p-0.5"
          style={{ gridTemplateColumns: `repeat(${options.length + (wheelMax > 2 ? 1 : 0)}, minmax(0, 1fr))` }}
        >
          {options.map((n) => {
            const on = value === n;
            return (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onChange(n)}
                className={cx(
                  "pressable min-h-[40px] min-w-0 truncate rounded-md px-1 text-[12.5px] font-bold tabular-nums transition-colors",
                  on ? "bg-paper-4 text-ink shadow-[0_0_0_1px_var(--gold)]" : "text-ink-2"
                )}
              >
                {all && n === max ? "All" : `×${formatNum(n)}`}
              </button>
            );
          })}
          {wheelMax > 2 && (
            <button
              type="button"
              role="radio"
              aria-checked={custom}
              aria-label="Choose an amount"
              onClick={() => setPicking(true)}
              className={cx(
                "pressable inline-flex min-h-[40px] min-w-0 items-center justify-center gap-1 rounded-md px-1 text-[12.5px] font-bold tabular-nums transition-colors",
                custom ? "bg-paper-4 text-ink shadow-[0_0_0_1px_var(--gold)]" : "text-ink-2"
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {custom ? <span className="truncate">×{formatNum(value)}</span> : null}
            </button>
          )}
        </div>
        {info && (
          <button
            type="button"
            aria-expanded={open}
            aria-label="How orders work"
            onClick={() => setOpen((o) => !o)}
            className={cx("pressable -mr-2 grid h-11 w-9 shrink-0 place-items-center rounded-full", open ? "text-vermilion" : "text-ink-3")}
          >
            <Info className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        )}
      </div>
      {info && (
        <SmoothCollapse open={open}>
          <p className="px-0.5 pt-2 text-[11.5px] leading-snug text-ink-3">{info}</p>
        </SmoothCollapse>
      )}
      <AmountPicker
        open={picking}
        onClose={() => setPicking(false)}
        title="Order size"
        subtitle={all ? undefined : `Up to ×${max} an order`}
        max={wheelMax}
        initial={Math.min(value >= max && all ? 1 : value, wheelMax)}
        confirmLabel={(n) => `Make ×${n.toLocaleString("en-GB")}`}
        onConfirm={onChange}
      />
    </div>
  );
};

/** The wheel's top for a bulk station (its “All” has no fixed top). */
const BULK_WHEEL_MAX = 5000;

/** How often a recipe still goes wrong for you, and the level from which it never does (data/skills/failure.ts):
 *  “Burns 18% · steady at Lv.25”. Nothing once it is sure. */
export const FailLine: React.FC<{ game: GameState; station: JobStation; targetId: string; className?: string }> = ({ game, station, targetId, className }) => {
  const chance = craftFailChance(game, station, targetId);
  const rule = FAIL_RULES[station];
  const sure = craftSureLevel(station, targetId);
  if (!rule || !(chance > 0) || sure === null) return null;
  return (
    <p className={cx("fail-line text-[11.5px] font-semibold tabular-nums", className)}>
      {rule.verb} {Math.max(1, Math.round(chance * 100))}% · {rule.sure} at Lv.{sure}
    </p>
  );
};

/** A small gold “New” mark on what a level-up just opened (utils/skillSeen.ts), with one slow shimmer. */
export const NewTag: React.FC<{ className?: string }> = ({ className }) => (
  <span className={cx("new-tag shrink-0 rounded-full px-1.5 py-px text-[10px] font-bold uppercase tracking-[0.08em]", className)}>New</span>
);

/** “+24 XP”, or “+6 XP · 35% yield” for a spot far below your level (data/skills/xp.ts outgrownXpMult, outgrownDropMult). */
/** What one action teaches you now: the spot's XP at your level's pace (SKILL_TUNING.xpPace), less if outgrown. */
export const xpLabel = (xp: number, level: number, req: number, skill?: string) => {
  const m = outgrownXpMult(level, req);
  const got = Math.max(1, Math.round(xp * m * (skill ? paceXpMult(skill, level) : 1)));
  return m < 1 ? `+${got} XP · ${Math.round(outgrownDropMult(level, req) * 100)}% yield` : `+${got} XP`;
};

/** A small muted “Outgrown” mark on a spot far below your level (it teaches and yields less). */
export const OutgrownTag: React.FC<{ level: number; req: number; className?: string }> = ({ level, req, className }) =>
  outgrownXpMult(level, req) < 1 ? (
    <span className={cx("shrink-0 rounded-full bg-ink-2/10 px-1.5 py-px text-[10px] font-bold uppercase tracking-[0.08em] text-ink-3", className)}>
      Outgrown
    </span>
  ) : null;

/** "Lv.10 · 3.6s · +11 XP" style meta line. */
export const MetaLine: React.FC<{ parts: (string | false | null | undefined)[]; className?: string }> = ({ parts, className }) => (
  <div className={cx("text-[11.5px] font-semibold text-gold", className)}>{parts.filter(Boolean).join(" · ")}</div>
);
