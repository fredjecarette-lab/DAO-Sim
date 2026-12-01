import React, { useState } from "react";
import type { GameState, IdleSkillId } from "../../types/game";
import { RESOURCES } from "../../data/craftingData";
import { gatheringInRegion } from "../../data/regions";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { REGION_SPECIALTIES, effectsText } from "../../data/regionSpecialties";
import { ZONES } from "../../data/martial/zones";
import { FoldToggle, ItemIcon, Seal } from "../ui";
import { SmoothCollapse } from "../ui/SmoothCollapse";

const FOLD_PREF = "dao:gathered-here-open";
const readOpen = () => {
  try {
    return localStorage.getItem(FOLD_PREF) === "1";
  } catch {
    return false;
  }
};

/**
 * What the crafts gather in a region (src/data/regions.ts): one chip per spot with its material and
 * craft; a tap opens that craft. On the hunting grounds it lists every craft; on a craft page it leaves
 * out the craft you're on (`exclude`), so a region reads as a whole place, not a single row. `collapsible` folds it
 * under its title (the hunting grounds: playtest, it took room while hunting); the choice is remembered.
 */
export const GatheredHere: React.FC<{
  zi: number;
  title: string;
  exclude?: string;
  game?: GameState;
  onOpenSkill?: (skill: IdleSkillId) => void;
  collapsible?: boolean;
}> = ({ zi, title, exclude, game, onOpenSkill, collapsible }) => {
  const [open, setOpen] = useState(() => !collapsible || readOpen());
  const spots = gatheringInRegion(zi).filter((n) => n.skill !== exclude);
  if (!spots.length) return null;
  const toggle = () => {
    const next = !open;
    setOpen(next);
    try {
      localStorage.setItem(FOLD_PREF, next ? "1" : "0");
    } catch {
      /* private window: just this time */
    }
  };
  const body = (
    <>
      <div className="flex flex-wrap gap-1.5">
        {spots.map((n) => (
          <button
            key={n.id}
            type="button"
            title={`${n.name} (${SKILL_DEFS[n.skill]?.name})`}
            onClick={() => onOpenSkill?.(n.skill)}
            disabled={!onOpenSkill}
            className="pressable inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-ink-2/20 bg-paper-4 py-0.5 pl-1 pr-2.5 text-left text-[11.5px] font-semibold leading-tight text-ink-2"
          >
            <ItemIcon kind="resource" itemKey={n.primaryDrop.key} size={22} />
            <span>
              {RESOURCES[n.primaryDrop.key]?.name ?? n.primaryDrop.key}
              <span className="font-normal text-ink-3"> · {SKILL_DEFS[n.skill]?.name}</span>
            </span>
          </button>
        ))}
      </div>
      {game && <RegionSpecialtyLine zi={zi} game={game} onOpenSkill={onOpenSkill} />}
    </>
  );
  if (!collapsible) {
    return (
      <div className="mt-2.5 border-t border-[color:var(--hairline)] pt-2.5">
        <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">{title}</div>
        {body}
      </div>
    );
  }
  return (
    <div className="mt-2.5 border-t border-[color:var(--hairline)] pt-1">
      <button type="button" onClick={toggle} aria-expanded={open} className="pressable flex min-h-[40px] w-full items-center justify-between gap-2 text-left">
        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">
          {title} <span className="font-semibold normal-case tracking-normal">· {spots.length}</span>
        </span>
        <FoldToggle open={open} />
      </button>
      <SmoothCollapse open={open}>
        <div className="pb-0.5 pt-1">{body}</div>
      </SmoothCollapse>
    </div>
  );
};

/** The region's specialty talisman (src/data/regionSpecialties.ts): written from all of the above. */
export const RegionSpecialtyLine: React.FC<{ zi: number; game: GameState; onOpenSkill?: (skill: IdleSkillId) => void }> = ({
  zi,
  game,
  onOpenSkill,
}) => {
  const spec = REGION_SPECIALTIES.find((s) => s.regionId === ZONES[zi]?.id);
  if (!spec) return null;
  const made = (game.specialtiesMade ?? []).includes(spec.key);
  const owned = game.scrolls?.[spec.key] ?? 0;
  return (
    <button
      type="button"
      onClick={() => onOpenSkill?.("scribing")}
      disabled={!onOpenSkill}
      className="pressable mt-2.5 flex w-full items-center gap-2.5 rounded-lg border border-gold/45 bg-paper-4 px-2.5 py-2 text-left"
    >
      <ItemIcon kind="scroll" itemKey={spec.key} size={30} glyph="特" />
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#8a6418]">Regional specialty</span>
        <span className="block text-[13px] font-semibold leading-snug text-ink">
          {spec.name}
          {owned > 0 && <span className="font-normal text-ink-3"> · {owned} in your bag</span>}
        </span>
        <span className="block text-[11.5px] leading-snug text-ink-3">
          {made ? `Written: ${effectsText(spec.permanent)} for good.` : `Write it at the Talisman Desk from the five materials here and the region’s hunting trophy: ${effectsText(spec.permanent)} for good.`}
        </span>
      </span>
      {made && <Seal glyph="成" tone="jade" size={22} />}
    </button>
  );
};
