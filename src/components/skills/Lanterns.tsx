// Insight Lanterns in the Bag (game/lanterns.ts): a drawn paper lantern that glows and flickers, how many you hold, and
// a pull-down sheet to choose the skill that drinks its light. Choosing lifts the lantern into the night above the
// chosen skill, its sparks pour into the seal, and the experience rises as an XP drop.
import React, { useState } from "react";
import type { GameState, IdleSkillId } from "../../types/game";
import { SKILL_DEFS, SKILL_ORDER } from "../../data/skills/skillDefs";
import { LANTERN_NAME, LANTERN_SHARE, lanternCount, lanternXp, type LanternSize } from "../../game/lanterns";
import { skillLevel } from "../../game/skillsEngine";
import { formatNum } from "../../utils/formatNum";
import { Button, Panel, ScrollHeader, Sheet, cx } from "../ui";
import { Segmented } from "../ui/Segmented";
import { SkillSeal } from "./skillUi";

/** A paper lantern: vermilion with gold ribs (Insight), gold with a vermilion glow (Great). */
export const LanternArt: React.FC<{ size?: LanternSize; px?: number; lit?: boolean; className?: string }> = ({
  size = "insight",
  px = 48,
  lit = true,
  className,
}) => {
  const great = size === "great";
  const body = great ? "#e9b949" : "#c8402c";
  const rib = great ? "#a8661a" : "#f0c36a";
  const glow = great ? "#fff2c2" : "#ffd27a";
  const id = `lantern-${size}`;
  return (
    <svg viewBox="0 0 48 64" width={px} height={(px * 64) / 48} className={cx("lantern-art", lit && "lantern-lit", className)} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-g`} cx="50%" cy="52%" r="55%">
          <stop offset="0" stopColor={glow} stopOpacity="0.95" />
          <stop offset="0.55" stopColor={body} stopOpacity="1" />
          <stop offset="1" stopColor={great ? "#8a5512" : "#7a1f14"} stopOpacity="1" />
        </radialGradient>
      </defs>
      <circle className="lantern-halo" cx="24" cy="32" r="22" fill={glow} opacity="0.18" />
      <line x1="24" y1="0" x2="24" y2="9" stroke="#3a2a18" strokeWidth="1.4" />
      <rect x="15" y="8" width="18" height="5" rx="1.5" fill="#2a1d10" />
      <ellipse cx="24" cy="32" rx="17" ry="20" fill={`url(#${id}-g)`} />
      {[-10, -4, 4, 10].map((dx) => (
        <path key={dx} d={`M${24 + dx * 0.5} 13 Q ${24 + dx * 1.7} 32 ${24 + dx * 0.5} 51`} stroke={rib} strokeWidth="1" fill="none" opacity="0.7" />
      ))}
      <path d="M24 13 L24 51" stroke={rib} strokeWidth="1" opacity="0.6" />
      <rect x="15" y="51" width="18" height="4.5" rx="1.5" fill="#2a1d10" />
      <path d="M24 55.5 L24 60" stroke={great ? "#c8402c" : "#e9b949"} strokeWidth="1.4" />
      <path d="M21 60 L27 60 L25.5 64 L22.5 64 Z" fill={great ? "#c8402c" : "#e9b949"} />
      <text x="24" y="36" textAnchor="middle" fontSize="11" fontFamily="var(--font-seal, serif)" fill={great ? "#7a1f14" : "#fff1c9"} opacity="0.85">
        悟
      </text>
    </svg>
  );
};

/** The Bag's lantern panel; shown once you hold any. */
export const LanternPanel: React.FC<{ game: GameState; onLight: (size: LanternSize, skill: IdleSkillId) => void }> = ({ game, onLight }) => {
  const [open, setOpen] = useState(false);
  const insight = lanternCount(game, "insight");
  const great = lanternCount(game, "great");
  if (insight + great <= 0) return null;
  return (
    <>
      <Panel animate>
        <ScrollHeader title="Insight Lanterns" meta={`${insight + great}`} />
        <div className="flex items-center gap-3">
          <div className="flex shrink-0 items-end gap-1.5">
            {insight > 0 && <LanternArt size="insight" px={40} />}
            {great > 0 && <LanternArt size="great" px={44} />}
          </div>
          <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink-2">
            Light one and its glow pours experience into a skill of your choice: a tenth of a level
            {great > 0 ? ", a third for a Great one" : ""}.
            <span className="block text-ink-3">
              {insight > 0 && `${insight} Insight`}
              {insight > 0 && great > 0 && " · "}
              {great > 0 && `${great} Great`}
            </span>
          </p>
          <Button variant="gold" size="sm" onClick={() => setOpen(true)}>
            Light one
          </Button>
        </div>
      </Panel>
      <LightLanternSheet open={open} game={game} onClose={() => setOpen(false)} onLight={onLight} />
    </>
  );
};

export const LightLanternSheet: React.FC<{
  open: boolean;
  game: GameState;
  onClose: () => void;
  onLight: (size: LanternSize, skill: IdleSkillId) => void;
}> = ({ open, game, onClose, onLight }) => {
  const hasGreat = lanternCount(game, "great") > 0;
  const hasInsight = lanternCount(game, "insight") > 0;
  const [size, setSize] = useState<LanternSize>(hasInsight ? "insight" : "great");
  const use: LanternSize = size === "great" && !hasGreat ? "insight" : size === "insight" && !hasInsight ? "great" : size;
  // The skill being lit: the lantern rises over it before the sheet closes.
  const [rising, setRising] = useState<IdleSkillId | null>(null);
  const choose = (skill: IdleSkillId) => {
    if (rising || lanternXp(game, use, skill) <= 0) return;
    setRising(skill);
    window.setTimeout(() => {
      onLight(use, skill);
    }, 650);
    window.setTimeout(() => {
      setRising(null);
      if (lanternCount(game, use) <= 1) onClose();
    }, 1500);
  };
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Light a lantern"
      subtitle={`${LANTERN_NAME[use]}: ${Math.round(LANTERN_SHARE[use] * 100)}% of a level in the skill you choose`}
      leading={<LanternArt size={use} px={30} />}
    >
      {hasGreat && hasInsight && (
        <Segmented<LanternSize>
          className="mb-3"
          label="Which lantern"
          value={use}
          onChange={setSize}
          options={[
            { id: "insight", label: `Insight ×${lanternCount(game, "insight")}` },
            { id: "great", label: `Great ×${lanternCount(game, "great")}` },
          ]}
        />
      )}
      <ul className="grid grid-cols-3 gap-2">
        {SKILL_ORDER.map((skill) => {
          const xp = lanternXp(game, use, skill);
          const lvl = skillLevel(game, skill);
          const lit = rising === skill;
          return (
            <li key={skill} className="min-w-0">
              <button
                type="button"
                disabled={xp <= 0 || Boolean(rising)}
                onClick={() => choose(skill)}
                aria-label={`${SKILL_DEFS[skill].name}, Lv.${lvl}: +${xp} XP`}
                className={cx(
                  "lantern-tile pressable relative flex w-full flex-col items-center rounded-lg border border-ink-2/20 bg-paper-4 px-1 pb-1.5 pt-2 text-center",
                  lit && "lantern-tile-lit",
                  xp <= 0 && "opacity-50"
                )}
              >
                {lit && (
                  <span className="lantern-rise pointer-events-none absolute left-1/2 top-0 z-[2]" aria-hidden="true">
                    <LanternArt size={use} px={30} />
                  </span>
                )}
                <SkillSeal skill={skill} size={34} />
                <span className="mt-1 w-full truncate text-[11.5px] font-bold text-ink">{SKILL_DEFS[skill].name}</span>
                <span className="text-[10.5px] tabular-nums text-ink-3">Lv.{lvl}</span>
                <span className="text-[11px] font-semibold tabular-nums text-gold">{xp > 0 ? `+${formatNum(xp)}` : "Summit"}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
};
