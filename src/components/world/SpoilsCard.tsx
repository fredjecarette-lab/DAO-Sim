// One way to show what an activity brought back (playtest, Dec 2026: “wherever a loot menu is needed we use our
// nice pop-up, and it must not disappear too quickly”): a small centred card over the place, never a block that
// grows the page under it. Grove and guardian duels, campaign patrols and verdicts, defeats and expedition reports use
// it. It stays until you close it; closing takes what it offers (or, for a choice, leaves it for later).
import React from "react";
import { rarityKey } from "../character/gear";
import type { GearRarity, ResourceKey } from "../../types/game";
import { RARITY_STYLE, RESOURCES } from "../../data/craftingData";
import { formatNum } from "../../utils/formatNum";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { ItemIcon, Seal } from "../ui";
import type { SealTone } from "../ui";

export const SpoilsCard: React.FC<{
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  glyph: string;
  tone?: SealTone;
  closeLabel?: string;
  footer?: React.ReactNode;
  wide?: boolean;
  /** Above a scene (a campaign's duel is fought in one: world/CampaignScene.tsx). */
  z?: number;
  children: React.ReactNode;
}> = ({ open, onClose, title, subtitle, glyph, tone = "jade", closeLabel = "Close", footer, wide, z, children }) => (
  <ParchmentDialog
    open={open}
    z={z}
    onClose={onClose}
    placement="center"
    width={wide ? "lg" : "md"}
    closeLabel={closeLabel}
    title={title}
    subtitle={subtitle}
    leading={<Seal glyph={glyph} tone={tone} size={40} stamp="moment" />}
    footer={footer}
  >
    <div className="space-y-3 py-1">{children}</div>
  </ParchmentDialog>
);

/** The spoils as chips: stones, materials, a piece of gear, and any other lines. */
export const SpoilChips: React.FC<{
  stones?: number;
  resources?: { key: string; qty: number }[];
  gear?: { name: string; rarity: GearRarity; slot: string; artKey: string } | null;
  extra?: React.ReactNode;
  emptyText?: string;
}> = ({ stones, resources = [], gear, extra, emptyText = "No materials" }) => (
  <ul aria-label="Spoils" className="flex flex-wrap gap-1.5">
    {stones ? (
      <li className="flex items-center gap-1.5 rounded-full bg-gold/12 py-1 pl-1 pr-2.5 text-[12.5px] font-semibold tabular-nums text-[#8a6418]">
        <span aria-hidden="true" className="grid h-[22px] w-[22px] place-items-center text-[14px]">◆</span>+{formatNum(stones)} Stones
      </li>
    ) : null}
    {resources.map((r) => (
      <li key={r.key} className="flex items-center gap-1.5 rounded-full bg-paper-4 py-1 pl-1 pr-2.5 text-[12.5px] font-semibold text-ink-2">
        <ItemIcon kind="resource" itemKey={r.key} size={22} rarity={null} />
        <span className="tabular-nums">{formatNum(r.qty)}×</span> {RESOURCES[r.key as ResourceKey]?.name ?? r.key}
      </li>
    ))}
    {gear && (
      <li
        className="rarity-text flex items-center gap-1.5 rounded-full border py-1 pl-1 pr-2.5 text-[12.5px] font-bold" data-rarity={rarityKey(gear.rarity)}
        style={{ borderColor: RARITY_STYLE[gear.rarity].border }}
      >
        <ItemIcon kind="gear" itemKey={gear.slot} artKey={gear.artKey} size={22} rarity={gear.rarity} />
        {gear.rarity} {gear.name}
      </li>
    )}
    {extra}
    {!stones && resources.length === 0 && !gear && !extra && <li className="self-center text-[12px] text-ink-3">{emptyText}</li>}
  </ul>
);
