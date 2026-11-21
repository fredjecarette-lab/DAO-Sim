// Small shared pieces for the Life Skills screens.
import React from "react";
import type { IdleSkillId } from "../../types/game";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { levelProgress } from "../../data/skills/xp";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { Chip, ProgressBar, ArtSeal, Seal, cx } from "../ui";
import type { SealTone } from "../ui";

export function fmtNum(n: number): string {
  if (n >= 1e6) return `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}k`;
  return Math.round(n).toLocaleString();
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

/** Level + XP bar + XP to next level. */
export const SkillXpStrip: React.FC<{ xp: number; label?: string; className?: string; compact?: boolean }> = ({
  xp,
  label,
  className,
  compact,
}) => {
  const p = levelProgress(xp);
  const max = p.level >= SKILL_TUNING.maxLevel;
  return (
    <div className={className}>
      <div className={cx("flex items-baseline justify-between gap-2", compact ? "text-[11.5px]" : "text-[12px]")}>
        <span className="font-semibold text-ink">
          {label ? `${label} ` : ""}
          <span className="tabular-nums text-gold">Lv.{p.level}</span>
        </span>
        <span className="tabular-nums text-ink-3">{max ? "Mastered" : `${fmtNum(p.toNext)} XP to Lv.${p.level + 1}`}</span>
      </div>
      <ProgressBar className="mt-1" size="sm" tone={max ? "gold" : "jade"} value={p.pct / 100} label={`${label ?? "Skill"} experience`} />
    </div>
  );
};

/** ×1 / ×5 / ×10 / Max batch size chips for crafting queues. */
export const BatchPicker: React.FC<{ value: number; max: number; onChange: (n: number) => void }> = ({ value, max, onChange }) => {
  const options = Array.from(new Set([1, 5, 10, max].filter((n) => n <= max))).sort((a, b) => a - b);
  return (
    <div role="group" aria-label="Batch size" className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1">
      <span className="mr-1 shrink-0 text-[12px] font-semibold text-ink-2">Make</span>
      {options.map((n) => (
        <Chip key={n} selected={value === n} onClick={() => onChange(n)}>
          {n === max && n > 10 ? `Max ×${n}` : `×${n}`}
        </Chip>
      ))}
    </div>
  );
};

/** "Lv.10 · 3.6s · +11 XP" style meta line. */
export const MetaLine: React.FC<{ parts: (string | false | null | undefined)[]; className?: string }> = ({ parts, className }) => (
  <div className={cx("text-[11.5px] font-semibold text-gold", className)}>{parts.filter(Boolean).join(" · ")}</div>
);
