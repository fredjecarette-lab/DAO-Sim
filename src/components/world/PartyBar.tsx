import React, { useState } from "react";
import { formatNum } from "../../utils/formatNum";
import { shortName } from "../../data/domains";
import type { Companion } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { thumbFor } from "../../data/artRegistry";
import { smallArt } from "../../utils/smallArt";
import { InkIcon, Panel, ScrollHeader, Seal, SmoothCollapse, cx } from "../ui";

interface PartyBarProps {
  heroName: string;
  heroPortrait?: string;
  heroFilter?: string;
  fighters: Companion[];
  partyIds: string[];
  busyIds: Set<string>;
  maxPartySize: number;
  playerPower: number;
  synergy: { bonusPct: number; label: string | null };
  storyHint?: { title: string; objectiveLabel: string } | null;
  /** In battle: read-only row (no toggling). */
  locked?: boolean;
  onToggle: (companionId: string) => void;
}

const Avatar: React.FC<{ src?: string; filter?: string; alt: string; ring: string; dim?: boolean }> = ({
  src,
  filter,
  alt,
  ring,
  dim,
}) => (
  <span
    className={cx(
      "relative block h-12 w-12 overflow-hidden rounded-full border-2 bg-paper-3 transition-[border-color,opacity] duration-200",
      ring,
      dim && "opacity-45"
    )}
  >
    {src && (
      <DaoImg
        // A 48 px medal: the portrait's tile copy, not the 1200 px painting (as the top bar does).
        src={thumbFor(smallArt(src) ?? src)}
        alt={alt}
        style={filter ? { filter } : undefined}
        className="h-full w-full object-cover object-top"
        fallback={<span className="block h-full w-full bg-paper-3" />}
      />
    )}
  </span>
);

/** Compact party picker: the hero plus tappable ally avatars, with total power. */
export const PartyBar: React.FC<PartyBarProps> = ({
  heroName,
  heroPortrait,
  heroFilter,
  fighters,
  partyIds,
  busyIds,
  maxPartySize,
  playerPower,
  synergy,
  storyHint,
  locked = false,
  onToggle,
}) => {
  const inParty = fighters.filter((c) => partyIds.includes(c.id)).length;
  const chosen = fighters.filter((c) => partyIds.includes(c.id));
  // The rest wait in a fold (owner, Dec 2026: the list grows long with every companion); it starts open while a seat
  // is free, shut once the party is full.
  const bench = locked ? [] : fighters.filter((c) => !partyIds.includes(c.id));
  const [benchOpen, setBenchOpen] = useState(() => inParty < maxPartySize && bench.length > 0);
  const ally = (c: Companion) => {
    const selected = partyIds.includes(c.id);
    const busy = busyIds.has(c.id);
    return (
      <button
        key={c.id}
        type="button"
        disabled={busy || locked}
        aria-pressed={selected}
        onClick={() => onToggle(c.id)}
        title={`${c.name} · ${c.combatRole} Lv.${c.level}${busy ? " · training" : ""}`}
        className="pressable relative flex min-h-[44px] min-w-0 flex-col items-center gap-1 disabled:cursor-default"
      >
        <Avatar
          src={c.portraitUrl}
          alt={c.name}
          ring={selected ? "border-gold" : "border-ink-2/20"}
          dim={busy || (!selected && !locked && inParty >= maxPartySize)}
        />
        {/* In the party: a small round mark on the round portrait (a square stamp sat over it). */}
        {selected && <span aria-hidden="true" className="absolute left-1/2 top-0.5 ml-[13px] h-3.5 w-3.5 rounded-full bg-gold shadow-[0_0_0_2px_var(--paper-2)]" />}
        <span className={cx("w-full truncate text-center text-[11px]", selected ? "font-bold text-ink" : "font-medium text-ink-3")}>
          {busy ? "Training" : shortName(c.name)}
        </span>
      </button>
    );
  };
  return (
    <Panel padding="sm">
      <ScrollHeader
        title={locked ? "In battle" : "Party"}
        meta={`${inParty}/${maxPartySize} allies`}
        right={
          <span className="text-[13px] font-bold tabular-nums text-jade">
            <span className="text-[11px] font-semibold text-ink-3">Combat Lv</span> {formatNum(playerPower)}
          </span>
        }
        className="mb-2"
      />
      {/* You and up to four allies on one row (the fourth wrapped alone onto a second). */}
      <div className="grid grid-cols-5 gap-x-2 gap-y-3">
        <div className="flex min-w-0 flex-col items-center gap-1">
          <Avatar src={heroPortrait} filter={heroFilter} alt={heroName} ring="border-vermilion" />
          <span className="w-full truncate text-center text-[11px] font-semibold text-ink">{heroName}</span>
        </div>
        {chosen.map(ally)}
      </div>
      {bench.length > 0 && (
        <>
          <button
            type="button"
            onClick={() => setBenchOpen((o) => !o)}
            aria-expanded={benchOpen}
            className="pressable mt-3 flex w-full items-center justify-between rounded-lg border border-[color:var(--hairline)] px-3 py-2 text-[12.5px] font-semibold text-ink-2"
          >
            <span>
              Allies <span className="font-medium tabular-nums text-ink-3">{bench.length}</span>
            </span>
            <InkIcon name="chevronRight" size={14} className={cx("text-ink-3 transition-transform", benchOpen && "rotate-90")} />
          </button>
          <SmoothCollapse open={benchOpen}>
            <div className="grid grid-cols-5 gap-x-2 gap-y-3 pt-3">{bench.map(ally)}</div>
          </SmoothCollapse>
        </>
      )}
      {!locked && fighters.length === 0 && (
        <p className="mt-1 text-[12px] text-ink-3">No allies yet · you fight alone</p>
      )}
      {!locked && fighters.length > 0 && synergy.label && (
        <p className="mt-2 text-[11.5px] font-semibold text-[#593b8b]">
          {synergy.label} +{synergy.bonusPct}%
        </p>
      )}
      {storyHint && !locked && (
        <div className="mt-2 flex items-center gap-2 border-t border-[color:var(--hairline)] pt-2">
          <Seal glyph="令" tone="vermilion" size={22} />
          <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink-2">
            <span className="font-semibold text-ink">{storyHint.title}</span> · {storyHint.objectiveLabel}
          </p>
        </div>
      )}
    </Panel>
  );
};
