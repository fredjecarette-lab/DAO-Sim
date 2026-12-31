import React from "react";
import { haptic } from "../../utils/haptics";
import { InkIcon, InkIconName, Sheet } from "../ui";
import { setPref, usePref } from "../../game/prefs";
import { skipWhileClosed } from "../../utils/closedSheet";
import { NewsDot } from "../WhatsNewSheet";

interface MenuSheetProps {
  open: boolean;
  onClose: () => void;
  muted: boolean;
  onToggleSound: () => void;
  onOpenGuide: () => void;
  onOpenSettings: () => void;
  onOpenNews: () => void;
  onOpenWardrobe: () => void;
  /** Unset while the tale hasn't shown the wheel yet (a story-led game). */
  onOpenSamsara?: () => void;
  /** Unset while the tale hasn't opened the Archive Pavilion (a story-led game). */
  onOpenCodex?: () => void;
  /** Every item by name, with where to get it (ItemFinderSheet). */
  onOpenFinder: () => void;
  /** Every name met so far, with its lore (GlossarySheet). */
  onOpenNames: () => void;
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

const Toggle: React.FC<{ on: boolean }> = ({ on }) => (
  <span aria-hidden="true" className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? "bg-jade" : "bg-ink-3/40"}`}>
    <span className={`absolute left-0 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-[22px]" : "translate-x-0.5"}`} />
  </span>
);

/** The ☰ menu: rarely-used tools that used to crowd the header. */
const MenuSheetView: React.FC<MenuSheetProps> = ({
  open,
  onClose,
  muted,
  onToggleSound,
  onOpenGuide,
  onOpenSettings,
  onOpenNews,
  onOpenWardrobe,
  onOpenSamsara,
  onOpenCodex,
  onOpenFinder,
  onOpenNames,
  onOpenVentures,
}) => {
  const noVibration = Boolean(usePref("noVibration"));
  return (
  <Sheet open={open} onClose={onClose} title="Menu">
    <Row icon="guide" label="Guide" onClick={onOpenGuide} />
    <Row
      icon="lantern"
      label="What’s new"
      sub="Each addition and how to begin it"
      onClick={onOpenNews}
      trailing={
        <span className="flex shrink-0 items-center gap-2">
          <NewsDot />
          <InkIcon name="chevronRight" size={16} className="text-ink-3" />
        </span>
      }
    />
    <Row icon="search" label="Find an item" sub="Where each thing is made or found" onClick={onOpenFinder} />
    <Row icon="journal" label="Names & lore" sub="People and places you have met" onClick={onOpenNames} />
    <Row
      icon={muted ? "soundOff" : "soundOn"}
      label={muted ? "Sound off" : "Sound on"}
      onClick={onToggleSound}
      trailing={<Toggle on={!muted} />}
    />
    <Row
      icon="vibrate"
      label={noVibration ? "Vibration off" : "Vibration on"}
      onClick={() => {
        setPref("noVibration", !noVibration);
        // Turned on: a taste of it.
        if (noVibration) window.setTimeout(() => haptic.rumble(), 60);
      }}
      trailing={<Toggle on={!noVibration} />}
    />
    <Row icon="settings" label="Settings" sub="Theme · text size · backup · reset" onClick={onOpenSettings} />
    <Row icon="robe" label="Wardrobe" sub="Name, attire and pose" onClick={onOpenWardrobe} />
    {onOpenVentures && <Row icon="stones" label="Ventures" sub="Court patronage" onClick={onOpenVentures} />}
    {onOpenCodex && <Row icon="archive" label="Archive & Codex" onClick={onOpenCodex} />}
    {onOpenSamsara && <Row icon="wheel" label="Samsara Wheel" sub="Rebirth and Dao Marks" onClick={onOpenSamsara} />}
  </Sheet>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const MenuSheet = React.memo(MenuSheetView, skipWhileClosed);
