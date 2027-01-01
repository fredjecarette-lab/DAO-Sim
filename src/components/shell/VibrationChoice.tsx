// Vibration: off, soft (the same feelings, each played lighter; owner, 1 Jan 2027: “for night play”) or full. One control
// for the Menu and Settings. Choosing one plays a taste of it.
import React from "react";
import { setPref, usePref } from "../../game/prefs";
import { haptic } from "../../utils/haptics";
import { Segmented } from "../ui/Segmented";

type Level = "off" | "soft" | "full";
const LEVELS: { id: Level; label: string }[] = [
  { id: "off", label: "Off" },
  { id: "soft", label: "Soft" },
  { id: "full", label: "Full" },
];

export const VibrationChoice: React.FC<{ className?: string }> = ({ className }) => {
  const off = Boolean(usePref("noVibration"));
  const soft = Boolean(usePref("softVibration"));
  const pick = (id: Level) => {
    setPref("noVibration", id === "off");
    if (id === "off") return;
    setPref("softVibration", id === "soft");
    window.setTimeout(() => haptic.rumble(), 60);
  };
  return (
    // No tap of its own: it would be felt at the strength you are leaving.
    <div data-haptic="none" className={className}>
      <Segmented label="Vibration" options={LEVELS} value={off ? "off" : soft ? "soft" : "full"} onChange={pick} />
    </div>
  );
};
