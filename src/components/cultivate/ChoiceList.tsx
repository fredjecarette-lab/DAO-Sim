import React from "react";
import { InkIcon, Stagger, cx } from "../ui";

export type ChoiceTone = "right" | "neutral" | "demon";

export interface ChoiceItem {
  label: string;
  tone: ChoiceTone;
}

const TONE: Record<ChoiceTone, { tag: string; glyph: string; seal: string; text: string }> = {
  right: { tag: "Immortal", glyph: "正", seal: "bg-jade text-[#eafaf2]", text: "text-jade" },
  neutral: { tag: "Pragmatic", glyph: "中", seal: "bg-gold text-[#fff6e0]", text: "text-gold" },
  demon: { tag: "Sovereign", glyph: "魔", seal: "bg-vermilion text-[#fbe9d6]", text: "text-vermilion" },
};

interface ChoiceListProps {
  choices: ChoiceItem[];
  onChoose: (index: number) => void;
  /** Small caption above the list. */
  prompt?: string;
  /** Data attribute put on each row (for tests / analytics). */
  rowAttr?: string;
  className?: string;
}

/**
 * Decision rows for fate encounters, ridge encounters and story dispatches:
 * a tone seal (正 / 中 / 魔), the choice text and a chevron, with thin dividers.
 */
export const ChoiceList: React.FC<ChoiceListProps> = ({ choices, onChoose, prompt, rowAttr, className }) => (
  <div className={className}>
    {prompt && (
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">{prompt}</p>
    )}
    <Stagger as="ul" className="divide-y divide-[color:var(--hairline)] border-y border-[color:var(--hairline)]">
      {choices.map((ch, idx) => {
        const t = TONE[ch.tone] ?? TONE.neutral;
        return (
          <li key={idx}>
            <button
              type="button"
              onClick={() => onChoose(idx)}
              {...(rowAttr ? { [rowAttr]: idx } : {})}
              className="pressable flex min-h-[52px] w-full items-center gap-3 py-2 text-left"
            >
              <span
                aria-hidden="true"
                className={cx(
                  "font-seal grid h-7 w-7 shrink-0 place-items-center rounded-[4px] text-[18px] leading-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]",
                  t.seal
                )}
              >
                {t.glyph}
              </span>
              <span className="min-w-0 flex-1">
                <span className={cx("block text-[10.5px] font-bold uppercase tracking-[0.1em]", t.text)}>{t.tag}</span>
                <span className="block text-[13.5px] font-semibold leading-snug text-ink">
                  {ch.label.replace(/^\s*\[[^\]]+\]\s*/, "")}
                </span>
              </span>
              <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />
            </button>
          </li>
        );
      })}
    </Stagger>
  </div>
);
