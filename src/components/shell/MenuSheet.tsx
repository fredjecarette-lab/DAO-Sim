import React from "react";
import { InkIcon, InkIconName, Sheet } from "../ui";

interface MenuSheetProps {
  open: boolean;
  onClose: () => void;
  muted: boolean;
  onToggleSound: () => void;
  onOpenGuide: () => void;
  onOpenSettings: () => void;
  onReplayTutorial: () => void;
  onOpenWardrobe: () => void;
  onOpenSamsara: () => void;
  onOpenCodex: () => void;
}

const Row: React.FC<{
  icon: InkIconName;
  label: string;
  sub: string;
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
      <span className="block truncate text-[12px] text-ink-3">{sub}</span>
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
  onReplayTutorial,
  onOpenWardrobe,
  onOpenSamsara,
  onOpenCodex,
}) => (
  <Sheet open={open} onClose={onClose} title="Menu" subtitle="Sovereign of the Fated Dao">
    <Row icon="guide" label="Gameplay Guide" sub="How every hall and system works" onClick={onOpenGuide} />
    <Row
      icon={muted ? "soundOff" : "soundOn"}
      label={muted ? "Sound off" : "Sound on"}
      sub="Tap to toggle sound effects"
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
    <Row icon="settings" label="Settings & Saves" sub="Back up, restore or reset your save" onClick={onOpenSettings} />
    <Row icon="replay" label="Replay Tutorial" sub="Walk the Cloudpeak initiation again" onClick={onReplayTutorial} />
    <Row icon="robe" label="Wardrobe" sub="Name, attire and pose" onClick={onOpenWardrobe} />
    <Row icon="archive" label="Archive & Codex" sub="Compendium in the Archive Pavilion" onClick={onOpenCodex} />
    <Row icon="wheel" label="Samsara Wheel" sub="Rebirth and Dao Marks" onClick={onOpenSamsara} />
  </Sheet>
);
