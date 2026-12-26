// “About the Script ›”: a quiet link to the Guide’s first chapter (the Heavenly Script, Sons of Destiny, Fate Sight,
// the three paths, Fate Harvest, Entwined fates). Shown where the story assumes you know them.
import React from "react";
import { openGuide } from "../../data/handbook";
import { cx } from "../ui";

export const AboutScriptLink: React.FC<{ className?: string; label?: string }> = ({ className, label = "About the Script" }) => (
  <button
    type="button"
    onClick={() => openGuide("script")}
    className={cx("pressable tap-40 inline-flex min-h-[32px] items-center text-[11.5px] font-semibold cta-link text-vermilion", className)}
  >
    {label} ›
  </button>
);
