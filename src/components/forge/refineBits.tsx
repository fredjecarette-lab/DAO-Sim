// Small pieces the Refinery's panels share (RefinePanel.tsx, FusePanel.tsx).

import React from "react";
import type { GearAffixStat, GearInstance, GearRarity } from "../../types/game";
import { getEffectiveGearStats } from "../../data/craftingData";
import { gearArtKey } from "../../game/gearArt";
import { ItemIcon, Seal, cx } from "../ui";

export const power = (g: GearInstance) => getEffectiveGearStats(g).power;

export const AFFIX_NAME: Record<GearAffixStat, string> = {
  attack: "Attack",
  defense: "Defence",
  hp: "HP",
  critChanceBonus: "Crit",
  lifestealPct: "Lifesteal",
  spoilsPct: "Spoils",
  qiPerSecBonus: "Qi/s",
  breakBonus: "Break",
  power: "Power",
};
export const affixText = (stat: GearAffixStat, v: number) =>
  stat === "critChanceBonus" ? `+${Math.round(v * 1000) / 10}% Crit`
    : stat === "lifestealPct" || stat === "spoilsPct" || stat === "breakBonus" ? `+${v}% ${AFFIX_NAME[stat]}`
    : `+${v} ${AFFIX_NAME[stat]}`;

/** Grade colours bright enough for the dark anvil (RARITY_STYLE's text colours are for paper). */
export const ON_ANVIL: Record<GearRarity, string> = {
  Common: "#ece4d2",
  Spirit: "#9fe3a8",
  Earth: "#8ec5ff",
  Heaven: "#d6a8ff",
  Immortal: "#ff9f8c",
  Legendary: "#ffd27a",
};

/** Small gear tile for pickers and racks. */
export const Tile: React.FC<{ g: GearInstance; on?: boolean; worn?: boolean; fuse?: boolean; size?: number; onClick: () => void; label?: string }> = ({
  g,
  on,
  worn,
  fuse,
  size,
  onClick,
  label,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={on}
    aria-label={label ?? `${g.name}${g.temperLevel ? ` +${g.temperLevel}` : ""}${worn ? ", worn" : ""}${g.locked ? ", kept" : ""}`}
    className={cx("pressable relative block w-full rounded-lg p-0.5 text-center", on && "ring-2 ring-gold")}
  >
    <ItemIcon
      kind="gear"
      itemKey={g.slot}
      artKey={gearArtKey(g)}
      rarity={g.rarity}
      size={size}
      marker={
        worn || g.locked ? (
          <span className="flex flex-col gap-0.5">
            {worn && <Seal glyph="裝" size={15} />}
            {g.locked && <Seal glyph="鎖" tone="ink" size={15} />}
          </span>
        ) : undefined
      }
    />
    {g.temperLevel > 0 && (
      <span className="absolute bottom-1 left-1 rounded bg-black/70 px-1 text-[10px] font-bold tabular-nums text-[#ffd27a]">+{g.temperLevel}</span>
    )}
    {fuse && <span aria-hidden="true" className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-paper" />}
  </button>
);
