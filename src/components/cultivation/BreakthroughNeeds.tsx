import React from "react";
import { Check, X } from "lucide-react";
import type { BreakthroughItem } from "../../data/breakthrough";
import { NeedChip } from "../sect/SectParts";
import { ItemIcon, type ItemKind } from "../ui/ItemIcon";
import { Seal } from "../ui";
import { cx } from "../ui/cx";

const KIND: Record<Exclude<BreakthroughItem["kind"], "gear">, ItemKind> = { pill: "pill", herb: "crop", scroll: "scroll" };

const CHIP = "need-chip inline-flex h-7 max-w-full shrink-0 items-center gap-1 rounded-full border pl-[3px] pr-2 text-[11.5px] font-semibold tabular-nums";
const tone = (ok: boolean) => (ok ? "border-ink-2/20 bg-paper-4 text-ink" : "border-vermilion/35 bg-[#f8e6dd] text-vermilion");

/**
 * A breakthrough's offerings as icon + have/need chips (owner, Dec 2026: “only add the icon and amount; when you click
 * on it you have the pop-up with the description and where to find it”). The worn-artifact check, which no single item
 * meets, is the slot's picture and its tier; `qi` adds the peak layer first.
 */
export const BreakthroughNeedChips: React.FC<{
  items: BreakthroughItem[];
  /** The peak layer (omit to leave it out). */
  qi?: boolean;
  /** Tap on a missing artifact chip (else the tap falls through to what holds the row). */
  onGear?: () => void;
  className?: string;
  children?: React.ReactNode;
}> = ({ items, qi, onGear, className, children }) => (
  <span className={cx("flex flex-wrap items-center gap-1.5", className)}>
    {qi != null && (
      <span className={cx(CHIP, tone(qi))} title={`Peak layer ${qi ? "full" : "not full"}`} aria-label={`Peak layer ${qi ? "full" : "not full"}`}>
        <span className="h-5 w-5 shrink-0 overflow-hidden rounded-full">
          <Seal glyph="氣" tone={qi ? "jade" : "muted"} size={20} />
        </span>
        {qi ? <Check className="h-3.5 w-3.5 text-jade" aria-hidden="true" /> : <X className="h-3.5 w-3.5" aria-hidden="true" />}
      </span>
    )}
    {items.map((it) =>
      it.kind === "gear" ? (
        <span
          key={`${it.kind}_${it.key}`}
          title={it.name}
          aria-label={`${it.name}${it.ok ? "" : ", missing"}`}
          {...(onGear && !it.ok
            ? {
                role: "button",
                tabIndex: 0,
                onClick: (e: React.SyntheticEvent) => {
                  e.stopPropagation();
                  onGear();
                },
                onKeyDown: (e: React.KeyboardEvent) => {
                  if (e.key !== "Enter" && e.key !== " ") return;
                  e.preventDefault();
                  e.stopPropagation();
                  onGear();
                },
              }
            : {})}
          className={cx(CHIP, tone(it.ok), onGear && !it.ok && "pressable cursor-pointer")}
        >
          <ItemIcon kind="gear" itemKey="weapon" size={22} rarity={null} className="rounded-full" />
          <span>T{it.need}+</span>
        </span>
      ) : (
        <NeedChip key={`${it.kind}_${it.key}`} kind={KIND[it.kind]} itemKey={it.key} label={it.name} have={it.have} need={it.need} />
      )
    )}
    {children}
  </span>
);
