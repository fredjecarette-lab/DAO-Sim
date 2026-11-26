import React, { useState } from "react";
import type { Element, SpiritRoot } from "../../types/cultivation";
import { BASIC_ELEMENTS, ELEMENTS, PURITY_NAMES, chosenRoot, rollRoots } from "../../data/cultivation/roots";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { Button, ArtSeal, Seal, Sheet, cx } from "../ui";

interface RootChoiceSheetProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (roots: SpiritRoot[]) => void;
  /** A roll already made (kept in the save, so restarting the app can't roll again). */
  savedRoll?: SpiritRoot[];
  onRoll?: (roots: SpiritRoot[]) => void;
}

/**
 * One-time spirit root awakening: choose one root (Common purity), or roll fate for
 * 1–3 random roots with a chance of high purity or a rare Thunder / Ice root. A roll is final.
 */
export const RootChoiceSheet: React.FC<RootChoiceSheetProps> = ({ open, onClose, onConfirm, savedRoll, onRoll }) => {
  const [pick, setPick] = useState<Element>("earth");
  const [localRoll, setRolled] = useState<SpiritRoot[] | null>(null);
  const rolled = savedRoll?.length ? savedRoll : localRoll;
  const def = ELEMENTS[pick];

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Awaken your Spirit Root"
      subtitle="Your root shapes which arts, spots, pills and tribulations suit you. You choose once."
      leading={<Seal glyph="根" tone="vermilion" size={30} />}
      footer={
        rolled ? (
          <Button variant="gold" size="lg" block onClick={() => onConfirm(rolled)}>
            Accept what fate gave
          </Button>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="ghost"
              size="md"
              onClick={() => {
                const r = rollRoots();
                setRolled(r);
                onRoll?.(r);
              }}
            >
              Roll fate
            </Button>
            <Button variant="primary" size="md" onClick={() => onConfirm(chosenRoot(pick))}>
              Choose {def.name}
            </Button>
          </div>
        )
      }
    >
      {rolled ? (
        <div className="space-y-2 py-1 text-center">
          <p className="text-[12.5px] text-ink-3">The heavens have spoken. Fate's answer is final.</p>
          <ul className="space-y-2">
            {rolled.map((r) => (
              <li key={r.element} className="anim-unroll flex items-center gap-2.5 rounded-lg bg-paper-4 px-3 py-2 text-left">
                <ArtSeal category="roots" id={r.element} glyph={ELEMENTS[r.element].glyph} tone={ELEMENTS[r.element].rare ? "vermilion" : "ink"} size={34} stamp />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-bold text-ink">
                    {PURITY_NAMES[r.purity]} {ELEMENTS[r.element].name} root
                    {ELEMENTS[r.element].rare && <span className="ml-1 text-[11px] font-bold text-vermilion">RARE</span>}
                  </p>
                  <p className="text-[12px] text-ink-2">{ELEMENTS[r.element].signature}</p>
                </div>
              </li>
            ))}
          </ul>
          {rolled.length > 1 && (
            <p className="text-[11.5px] text-ink-3">Several roots share your Qi: each is a little weaker than a single pure root.</p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Element">
            {BASIC_ELEMENTS.map((e) => (
              <button
                key={e}
                type="button"
                role="radio"
                aria-checked={pick === e}
                onClick={() => setPick(e)}
                className={cx(
                  "pressable flex min-h-[64px] flex-col items-center justify-center gap-1 rounded-lg border",
                  pick === e ? "border-vermilion bg-paper-4" : "border-ink/15 bg-paper-2"
                )}
              >
                <ArtSeal category="roots" id={e} glyph={ELEMENTS[e].glyph} tone={pick === e ? "vermilion" : "ink"} size={28} />
                <span className="text-[11px] font-semibold text-ink-2">{ELEMENTS[e].name}</span>
              </button>
            ))}
          </div>
          <div className="rounded-lg bg-paper-4 px-3 py-2.5">
            <p className="font-heading text-[15px] font-bold text-ink">{def.name} root · Common purity</p>
            <p className="mt-0.5 text-[12.5px] leading-snug text-ink-2">{def.desc}</p>
            <ul className="mt-1.5 space-y-0.5 text-[12px] text-ink-2">
              <li>
                <b className="text-jade">{def.signature}</b> (grows with purity)
              </li>
              <li>{def.name} cultivation arts run faster · {def.name} meditation spots are denser</li>
              <li>Life skills: {def.skills.map((s) => SKILL_DEFS[s].name).join(", ")} faster</li>
            </ul>
          </div>
          <p className="text-[12px] leading-snug text-ink-3">
            <b>Roll fate</b> instead for 1–3 random roots: maybe a purer single root, maybe a rare Thunder or Ice root, maybe a
            mixed bag. Roots can be purified later with rare finds.
          </p>
        </div>
      )}
    </Sheet>
  );
};
