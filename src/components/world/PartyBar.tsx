import React from "react";
import { formatNum } from "../../utils/formatNum";
import { shortName } from "../../data/domains";
import type { Companion } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { Panel, ScrollHeader, Seal, cx } from "../ui";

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
        src={src}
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
  const shown = locked ? fighters.filter((c) => partyIds.includes(c.id)) : fighters;
  return (
    <Panel padding="sm">
      <ScrollHeader
        title={locked ? "In battle" : "Party"}
        meta={`${inParty}/${maxPartySize} allies`}
        right={
          <span className="text-[13px] font-bold tabular-nums text-jade">
            {formatNum(playerPower)} <span className="text-[11px] font-semibold text-ink-3">Combat Power</span>
          </span>
        }
        className="mb-2"
      />
      <div className="no-scrollbar smooth-scroll -mx-1 flex snap-x gap-1 overflow-x-auto px-1 pb-0.5">
        <div className="flex w-[60px] shrink-0 snap-start flex-col items-center gap-1">
          <Avatar src={heroPortrait} filter={heroFilter} alt={heroName} ring="border-vermilion" />
          <span className="w-full truncate text-center text-[11px] font-semibold text-ink">{heroName}</span>
        </div>
        {shown.map((c) => {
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
              className="pressable relative flex min-h-[44px] w-[60px] shrink-0 snap-start flex-col items-center gap-1 disabled:cursor-default"
            >
              <Avatar
                src={c.portraitUrl}
                alt={c.name}
                ring={selected ? "border-gold" : "border-ink-2/20"}
                dim={busy || (!selected && !locked && inParty >= maxPartySize)}
              />
              {selected && (
                <span className="absolute right-0.5 top-0">
                  <Seal glyph="從" tone="gold" size={18} stamp />
                </span>
              )}
              <span
                className={cx(
                  "w-full truncate text-center text-[11px]",
                  selected ? "font-bold text-ink" : "font-medium text-ink-3"
                )}
              >
                {busy ? "Training" : shortName(c.name)}
              </span>
            </button>
          );
        })}
      </div>
      {!locked && fighters.length === 0 && (
        <p className="mt-1 text-[12px] text-ink-3">No allies yet. You fight solo; recruit companions to join you.</p>
      )}
      {!locked && fighters.length > 0 && (
        <p className="mt-1 text-[11.5px] text-ink-3">
          Tap allies to bring them.
          {synergy.label && (
            <span className="font-semibold text-[#593b8b]">
              {" "}
              {synergy.label} +{synergy.bonusPct}%
            </span>
          )}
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
