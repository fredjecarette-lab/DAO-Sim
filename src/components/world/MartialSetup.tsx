// World › Hunt › The Martial Path, opened: your style, your stance and the four skills a fight trains, drawn as
// seals and tiles (playtest: two segmented bars, their explainer lines, stat boxes and a text table read as busy).
// The stance and the skills sit together, so you see which skill each stance feeds.

import React from "react";
import type { GameState } from "../../types/game";
import type { CombatStance, CombatStyle } from "../../types/martial";
import { STANCE_SHARES, VITALITY_SHARE } from "../../game/combatMath";
import { combatLevel, type huntProfile } from "../../game/martialEngine";
import { levelProgress } from "../../data/skills/xp";
import { formatNum } from "../../utils/formatNum";
import { ProgressBar, Seal, cx } from "../ui";
import { artFor } from "../../data/artRegistry";
import { DaoImg } from "../DaoImg";
import type { SealTone } from "../ui";

type Tone = "vermilion" | "jade" | "gold";

export const STYLE_LOOK: Record<CombatStyle, { name: string; glyph: string; tone: Tone; vs: string }> = {
  blade: { name: "Blade Arts", glyph: "劍", tone: "vermilion", vs: "Steady · beasts, armoured foes" },
  flyingsword: { name: "Flying Sword", glyph: "飛", tone: "jade", vs: "Fast, critical · swift, winged foes" },
  spellcraft: { name: "Spellcraft", glyph: "符", tone: "gold", vs: "Slow, heavy · spirits, constructs" },
};

const STANCES: { id: CombatStance; name: string; glyph: string; tone: SealTone | "style" }[] = [
  { id: "balanced", name: "Balanced", glyph: "衡", tone: "gold" },
  { id: "precise", name: "Precise", glyph: "準", tone: "style" },
  { id: "fierce", name: "Fierce", glyph: "猛", tone: "vermilion" },
  { id: "guarded", name: "Guarded", glyph: "守", tone: "jade" },
];

const RING: Record<Tone, string> = {
  vermilion: "shadow-[0_0_0_1.5px_var(--vermilion-2)]",
  jade: "shadow-[0_0_0_1.5px_var(--jade-2)]",
  gold: "shadow-[0_0_0_1.5px_var(--gold-2)]",
};
const TEXT: Record<Tone, string> = { vermilion: "text-vermilion", jade: "text-jade", gold: "text-gold" };

/** A small caps label over a group, with an optional count on the right. */
const GroupLabel: React.FC<{ children: React.ReactNode; right?: React.ReactNode }> = ({ children, right }) => (
  <div className="mb-1.5 flex items-baseline justify-between gap-2 px-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink-3">
    <span>{children}</span>
    {right}
  </div>
);

export const MartialSetup: React.FC<{
  game: GameState;
  prof: ReturnType<typeof huntProfile>;
  style: CombatStyle;
  stance: CombatStance;
  onStyle: (s: CombatStyle) => void;
  onStance: (s: CombatStance) => void;
  /** Notes under the skills (gear waiting for a level, set bonuses). */
  children?: React.ReactNode;
}> = ({ game, prof, style, stance, onStyle, onStance, children }) => {
  const xp = (game.skillXp ?? {}) as Record<string, number>;
  const look = STYLE_LOOK[style];
  // Each fight's XP split (STANCE_SHARES, Vitality's fixed share): every stance adds up to 3, shown as a percentage.
  const sh = STANCE_SHARES[stance];
  const total = sh.style + sh.might + sh.ironbody + VITALITY_SHARE;
  const pct = (v: number) => Math.round((v / total) * 100);
  const top = Math.max(sh.style, sh.might, sh.ironbody);
  const skills: { id: string; name: string; glyph: string; tone: Tone; role: string; stat: string; value: string; share: number; main: boolean }[] = [
    { id: style, name: look.name, glyph: look.glyph, tone: look.tone, role: "Land blows", stat: "Crit", value: `${Math.round(prof.crit * 100)}%`, share: pct(sh.style), main: sh.style === top },
    { id: "might", name: "Might", glyph: "力", tone: "vermilion", role: "Hit harder", stat: "Attack", value: formatNum(Math.round(prof.atk)), share: pct(sh.might), main: sh.might === top },
    { id: "ironbody", name: "Iron Body", glyph: "鐵", tone: "jade", role: "Be hit less", stat: "Defence", value: formatNum(Math.round(prof.def)), share: pct(sh.ironbody), main: sh.ironbody === top },
    { id: "vitality", name: "Vitality", glyph: "命", tone: "gold", role: "Last longer", stat: "Health", value: formatNum(Math.round(prof.maxHp)), share: pct(VITALITY_SHARE), main: false },
  ];

  return (
    <div className="space-y-3">
      {/* Style: three seals, the one you fight with lit. */}
      <div>
        <GroupLabel>Style</GroupLabel>
        <div role="radiogroup" aria-label="Fighting style" className="grid grid-cols-3 gap-2">
          {(Object.keys(STYLE_LOOK) as CombatStyle[]).map((s) => {
            const on = s === style;
            const L = STYLE_LOOK[s];
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onStyle(s)}
                className={cx(
                  "pressable relative flex min-w-0 flex-col items-center gap-1 rounded-lg p-1 pb-2 transition-colors",
                  on ? "bg-paper-4" : "bg-paper-2/60"
                )}
              >
                {/* The ring is its own layer: the dark theme's edge on paper wells would hide a ring set on the button. */}
                {on && <span aria-hidden className={cx("pointer-events-none absolute inset-0 rounded-lg", RING[L.tone])} />}
                {/* The style's painting (art/gemini/skills), dimmed to ink when not the one you fight with; the seal stands in until one exists. */}
                <span className={cx("relative block aspect-square w-full overflow-hidden rounded-md transition-opacity duration-200", !on && "opacity-60")}>
                  {artFor("skills", s, true) ? (
                    <DaoImg src={artFor("skills", s, true)!} alt="" className={cx("h-full w-full bg-paper-3 object-contain p-1", !on && "grayscale")} />
                  ) : (
                    <span className="grid h-full w-full place-items-center bg-paper-3">
                      <Seal glyph={L.glyph} tone={on ? L.tone : "muted"} size={40} />
                    </span>
                  )}
                  {on && <span className="absolute left-1 top-1"><Seal glyph={L.glyph} tone={L.tone} size={20} stamp /></span>}
                </span>
                <span className={cx("w-full truncate text-center text-[12.5px] font-bold leading-tight", on ? "text-ink" : "text-ink-3")}>{L.name}</span>
                <span className={cx("text-[11px] font-semibold tabular-nums leading-none", on ? TEXT[L.tone] : "text-ink-3")}>
                  Lv {levelProgress(xp[s] ?? 0).level}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-1.5 text-center text-[11.5px] leading-snug text-ink-3">{look.vs}</p>
      </div>

      {/* Stance: where a fight's XP goes. */}
      <div>
        <GroupLabel>Stance</GroupLabel>
        <div role="radiogroup" aria-label="Stance" className="grid grid-cols-4 gap-0.5 rounded-lg border border-ink/15 bg-paper-2/60 p-0.5">
          {STANCES.map((st) => {
            const on = st.id === stance;
            const tone: SealTone = st.tone === "style" ? look.tone : st.tone;
            return (
              <button
                key={st.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onStance(st.id)}
                className={cx(
                  "pressable flex min-h-[52px] min-w-0 flex-col items-center justify-center gap-1 rounded-md px-1 py-1.5 transition-colors",
                  on ? "relative bg-paper-4" : ""
                )}
              >
                {on && <span aria-hidden className="pointer-events-none absolute inset-0 rounded-md shadow-[0_0_0_1px_var(--gold)]" />}
                <span className={cx("transition-opacity duration-200", !on && "opacity-50")}>
                  <Seal glyph={st.glyph} tone={on ? tone : "muted"} size={24} />
                </span>
                <span className={cx("w-full truncate text-center text-[11.5px] font-bold leading-tight", on ? "text-ink" : "text-ink-3")}>{st.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* The four skills a fight trains: level, what each gives, and this stance's share of the XP. */}
      <div>
        <GroupLabel right={<span className="tabular-nums text-vermilion">Combat Lv {combatLevel(game)}</span>}>Constitution</GroupLabel>
        <div className="grid grid-cols-2 gap-2">
          {skills.map((k) => {
            const lp = levelProgress(xp[k.id] ?? 0);
            return (
              <div key={k.id} className="relative min-w-0 rounded-lg bg-paper-4 p-2.5">
                {/* The stance's main skill is ringed in gold; the ring fades over when the stance changes. */}
                <span
                  aria-hidden
                  className={cx(
                    "pointer-events-none absolute inset-0 rounded-lg shadow-[0_0_0_1.5px_var(--gold),0_0_14px_-4px_var(--gold)] transition-opacity duration-300",
                    k.main ? "opacity-100" : "opacity-0"
                  )}
                />
                <div className="flex items-center gap-2">
                  {artFor("skills", k.id, true) ? (
                    <DaoImg src={artFor("skills", k.id, true)!} alt="" className="h-9 w-9 shrink-0 object-contain" />
                  ) : (
                    <Seal glyph={k.glyph} tone={k.tone} size={28} />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="truncate text-[12.5px] font-bold leading-tight text-ink">{k.name}</span>
                      <span className="shrink-0 text-[12px] font-bold tabular-nums leading-tight text-ink-2">Lv {lp.level}</span>
                    </div>
                    <div className="truncate text-[10.5px] leading-tight text-ink-3">{k.role}</div>
                  </div>
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-1">
                  <span className="min-w-0 truncate">
                    <span className={cx("text-[15px] font-bold tabular-nums leading-none", TEXT[k.tone])}>{k.value}</span>
                    <span className="ml-1 text-[10.5px] text-ink-3">{k.stat}</span>
                  </span>
                  <span
                    className={cx(
                      "shrink-0 rounded-full px-1.5 py-px text-[10.5px] font-bold tabular-nums transition-colors duration-300",
                      k.main ? "bg-gold/15 text-gold" : "text-ink-3"
                    )}
                  >
                    {k.share}% XP
                  </span>
                </div>
                <ProgressBar value={lp.pct / 100} tone={k.tone} size="sm" className="mt-1.5" label={`${k.name} level ${lp.level}, ${Math.round(lp.pct)}% to the next`} />
              </div>
            );
          })}
        </div>
        {children}
      </div>
    </div>
  );
};
