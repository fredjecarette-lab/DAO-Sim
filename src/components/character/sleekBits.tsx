// Small pieces for the Sleek interface on the Character and Cultivate tabs (utils/uiStyle.ts): a name that unfolds
// its prose on a tap, and an effect line ("+15% Qi · +4 Power") as pills.
import React, { useState } from "react";
import { SmoothCollapse } from "../ui/SmoothCollapse";
import { Tag } from "../world/parts";
import { cx } from "../ui";

type Tone = React.ComponentProps<typeof Tag>["tone"];

/** "+15% Passive Qi/s · +20% Spirit Stones/s" as one pill per part. */
export const EffectPills: React.FC<{ text?: string | null; tone?: Tone }> = ({ text, tone = "jade" }) =>
  text ? (
    <>
      {text
        .split(/\s+·\s+/)
        .filter(Boolean)
        .map((part, i) => (
          <Tag key={i} tone={tone} className="max-w-full !whitespace-normal text-left">
            {part}
          </Tag>
        ))}
    </>
  ) : null;

/**
 * A row title that unfolds its prose: the name (and anything beside it) is the button; the prose waits below,
 * folded, until asked for.
 */
export const FoldTitle: React.FC<{
  title: React.ReactNode;
  prose?: React.ReactNode;
  className?: string;
  titleClassName?: string;
  proseClassName?: string;
  children?: React.ReactNode;
}> = ({ title, prose, className, titleClassName, proseClassName, children }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={prose ? open : undefined}
        onClick={() => prose && setOpen((o) => !o)}
        className={cx("block w-full text-left", !prose && "cursor-default")}
      >
        <span className={cx("block text-[13.5px] font-semibold leading-tight text-ink", titleClassName)}>{title}</span>
        {children}
      </button>
      {prose && (
        <SmoothCollapse open={open}>
          <p className={cx("pt-1.5 text-[12px] leading-snug text-ink-3", proseClassName)}>{prose}</p>
        </SmoothCollapse>
      )}
    </div>
  );
};
