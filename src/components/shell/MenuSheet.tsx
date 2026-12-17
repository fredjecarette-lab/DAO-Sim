import React from "react";
import { InkIcon, InkIconName, Sheet } from "../ui";

interface MenuSheetProps {
  open: boolean;
  onClose: () => void;
  muted: boolean;
  onToggleSound: () => void;
  onOpenGuide: () => void;
  onOpenSettings: () => void;
  onOpenWardrobe: () => void;
  /** Unset while the tale hasn't shown the wheel yet (a story-led game). */
  onOpenSamsara?: () => void;
  onOpenCodex: () => void;
  /** Every item by name, with where to get it (ItemFinderSheet). */
  onOpenFinder: () => void;
  /** The ventures ledger (court patronage). */
  onOpenVentures?: () => void;
}

const Row: React.FC<{
  icon: InkIconName;
  label: string;
  sub?: string;
  onClick: () => void;
  trailing?: React.ReactNode;
}> = ({ icon, label, sub, onClick, trailing }) => (
  <button
    type="button"
    onClick={onClick}
    className="pressable flex min-h-[56px] w-full items-center gap-3 border-b border-[color:var(--hairline)] py-2 text-left last:border-b-0"
  >
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper-4 text-ink-2">
      <InkIcon name={icon} size={21} />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-[14px] font-semibold text-ink">{label}</span>
      {sub && <span className="block truncate text-[12px] text-ink-3">{sub}</span>}
    </span>
    {trailing ?? <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />}
  </button>
);

/** The ☰ menu: rarely-used tools that used to crowd the header. */
export const MenuSheet: React.FC<MenuSheetProps> = ({
  open,
  onClose,
  muted,
  onToggleSound,
  onOpenGuide,
  onOpenSettings,
  onOpenWardrobe,
  onOpenSamsara,
  onOpenCodex,
  onOpenFinder,
  onOpenVentures,
}) => (
  <Sheet open={open} onClose={onClose} title="Menu">
    <Row icon="guide" label="Guide" onClick={onOpenGuide} />
    <Row icon="search" label="Find an item" sub="Where each thing is made or found" onClick={onOpenFinder} />
    <Row
      icon={muted ? "soundOff" : "soundOn"}
      label={muted ? "Sound off" : "Sound on"}
      onClick={onToggleSound}
      trailing={
        <span
          aria-hidden="true"
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${muted ? "bg-ink-3/40" : "bg-jade"}`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-[left] ${muted ? "left-0.5" : "left-[22px]"}`}
          />
        </span>
      }
    />
    <Row icon="settings" label="Settings" sub="Theme · text size · backup · reset" onClick={onOpenSettings} />
    <Row icon="robe" label="Wardrobe" sub="Name, attire and pose" onClick={onOpenWardrobe} />
    {onOpenVentures && <Row icon="stones" label="Ventures" sub="Court patronage" onClick={onOpenVentures} />}
    <Row icon="archive" label="Archive & Codex" onClick={onOpenCodex} />
    {onOpenSamsara && <Row icon="wheel" label="Samsara Wheel" sub="Rebirth and Dao Marks" onClick={onOpenSamsara} />}
  </Sheet>
);
