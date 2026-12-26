import React, { useEffect, useState } from "react";
import type { RealmNightAnswer } from "../../data/realmNights/types";
import { markArtSeen } from "../../game/artSeen";
import { personalize } from "../../game/playerName";
import { Button, cx } from "../ui";
import { ThemeDivider } from "./bookThemes";
import type { MaidenLook } from "./maidenLook";
import { MaidenProse, MaidenWindow } from "./MaidenScene";

/** What a night is made of: a realm maiden's in her chambers (data/realmNights), or a woman's Unwritten night. */
export interface NightWords {
  id: string;
  title: string;
  pages: readonly string[];
  ask: string;
  answers: readonly RealmNightAnswer[];
  close: string;
}

export const NIGHT_NUM = ["壹", "貳", "參", "肆", "伍"];

/** A night with her, read a page at a time over her paintings: four pages, her question, your answer, the dawn. */
export const NightScene: React.FC<{
  night: NightWords;
  /** Her two paintings: the front one under pages I–II and her question; the back one under III–IV and the dawn. */
  front?: string;
  back?: string;
  /** The dawn, if it has its own painting (an earlier painting of the same night, kept); else the back one. */
  dawn?: string;
  look: MaidenLook;
  portrait?: string;
  herName: string;
  eyebrow: string;
  /** What the first night brings, shown at dawn (none on a replay). */
  reward?: string;
  onDone: (answer: number) => void;
  onClose: () => void;
}> = ({ night: n, front: f, back: b, dawn, look, portrait, herName, eyebrow, reward, onDone, onClose }) => {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [rewarded] = useState(reward);
  const front = f ?? b;
  const back = b ?? f;
  const art = step > n.pages.length && dawn ? dawn : step < 2 || step === n.pages.length ? front : back;
  useEffect(() => {
    if (art) markArtSeen(art);
  }, [art]);
  const pages = n.pages.length;
  const asking = step === pages;
  const ending = step > pages;
  const chosen = answer !== null ? n.answers[answer] : null;
  const next = () => setStep((s) => s + 1);
  return (
    <MaidenWindow
      look={look}
      momentKey={`night-${n.id}`}
      pageKey={`${step}`}
      art={art}
      plate="tall"
      title={n.title}
      eyebrow={eyebrow}
      portrait={portrait}
      portraitAlt={herName}
      seal="none"
      onClose={onClose}
      footer={
        asking ? (
          <div className="space-y-2">
            {n.answers.map((a, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setAnswer(i);
                  onDone(i);
                  next();
                }}
                className="cs-choice pressable flex min-h-[48px] w-full items-center gap-3 rounded-md px-3 py-2 text-left"
              >
                <span aria-hidden className="cs-choice-mark grid h-7 w-7 shrink-0 place-items-center rounded-[4px] font-heading text-[13px]">
                  {NIGHT_NUM[i]}
                </span>
                <span className="text-[13.5px] font-semibold leading-snug text-ink">{personalize(a.label)}</span>
              </button>
            ))}
          </div>
        ) : ending ? (
          <>
            {rewarded && <p className="mb-2 text-center text-[12px] font-semibold tabular-nums text-jade">{rewarded}</p>}
            <Button variant="primary" block onClick={onClose}>
              Dawn
            </Button>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <span className="flex gap-1.5" aria-label={`Page ${step + 1} of ${pages}`}>
              {n.pages.map((_, i) => (
                <span key={i} className={cx("h-1.5 w-1.5 rounded-full", i <= step ? "bg-[color:var(--book-ink)]" : "bg-ink-3/30")} />
              ))}
            </span>
            <Button variant="primary" className="flex-1" onClick={next}>
              Go on
            </Button>
          </div>
        )
      }
    >
      {asking ? (
        <MaidenProse text={personalize(n.ask)} />
      ) : ending && chosen ? (
        <div className="space-y-3">
          <p className="text-[12.5px] font-semibold italic leading-snug text-ink-3">{personalize(chosen.label)}</p>
          <MaidenProse text={personalize(chosen.reply)} />
          <ThemeDivider theme={look.theme} small />
          <MaidenProse text={personalize(n.close)} />
        </div>
      ) : (
        <MaidenProse text={personalize(n.pages[step] ?? "")} />
      )}
    </MaidenWindow>
  );
};
