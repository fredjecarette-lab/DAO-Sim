import { STONE_MINUTES, incomeStones } from "../../game/incomeStones";
import React, { useEffect, useState } from "react";
import type { GameState } from "../../types/game";
import { courtProgress, getDomainCourt, petitionOptionVisible } from "../../data/domains";
import { laterText } from "../../data/storyQuests";
import { HALL_TUNING } from "../../game/realmHall";
import { COURT_ORDER_GAIN, REALM_REGION } from "../../game/realmCourts";
import { markArtSeen } from "../../game/artSeen";
import { personalize } from "../../game/playerName";
import { formatNum } from "../../utils/formatNum";
import { Button, cx } from "../ui";
import { ThemeDivider } from "../companions/bookThemes";
import type { MaidenLook } from "../companions/maidenLook";
import { MaidenProse, MaidenWindow } from "../companions/MaidenScene";
import { SpoilChips } from "./SpoilsCard";
import { celebrateTribute, reqNote, TributeExtras } from "./DomainCourtPanel";
import { emitStatBurst } from "../RewardFlyOverlay";

/**
 * Holding court in her throne room, a window at a time over the throne's painting (owner, Dec 2026: “the throne room
 * is a bit messy… plain text… it should be claimable and flow”): her greeting, the news of her realm, the tribute laid
 * before you (claimed with a tap, flying to your stores), then the petition, its choices all alike, and your ruling
 * with what it changed. Opened at the petition when one is still waiting.
 */
type Step = "greet" | "news" | "tribute" | "petition" | "ruling";
const NUM = ["壹", "貳", "參", "肆", "伍"];

export const CourtScene: React.FC<{
  game: GameState;
  realmId: string;
  look: MaidenLook;
  art?: string;
  start: "greet" | "petition";
  onClaim: () => void;
  onRule: (option: number) => void;
  onClose: () => void;
}> = ({ game, realmId, look, art, start, onClaim, onRule, onClose }) => {
  const court = getDomainCourt(realmId)!;
  const her = game.companions.find((c) => c.id === court.companionId);
  const p = courtProgress(game, realmId);
  // What this sitting holds, kept as it was when it opened (claiming and ruling clear them from the save).
  const [sitting, setSitting] = useState(p.pendingCourt ?? null);
  const [petitionId] = useState(p.openPetition ?? null);
  useEffect(() => {
    if (!sitting && p.pendingCourt) setSitting(p.pendingCourt);
  }, [sitting, p.pendingCourt]);
  const petition = petitionId ? court.petitions.find((x) => x.id === petitionId) : undefined;
  const steps: Step[] =
    start === "petition"
      ? ["petition", "ruling"]
      : [...(["greet"] as Step[]), ...(sitting?.news ? (["news"] as Step[]) : []), "tribute", ...(petition ? (["petition", "ruling"] as Step[]) : [])];
  const [at, setAt] = useState(0);
  const [claimed, setClaimed] = useState(false);
  const [ruling, setRuling] = useState<{ option: number; text: string } | null>(null);
  useEffect(() => {
    if (art) markArtSeen(art);
  }, [art]);
  const step = steps[Math.min(at, steps.length - 1)];
  const next = () => setAt((i) => Math.min(i + 1, steps.length - 1));
  const throne = game.throne && REALM_REGION[realmId] !== undefined;
  const opt = ruling && petition ? petition.options[ruling.option] : undefined;

  if (!her || (start === "greet" && !sitting) || (start === "petition" && !petition)) return null;

  const title =
    step === "greet" ? `Court at ${court.courtName}` : step === "news" ? sitting?.news?.title ?? "" : step === "tribute" ? "Tribute" : petition?.title ?? "";
  const eyebrow = step === "greet" ? her.name : step === "news" ? "News of the realm" : step === "tribute" ? "Laid before the throne" : step === "ruling" ? "Your ruling" : "A petition";

  const footer =
    step === "tribute" ? (
      !claimed ? (
        <Button
          fx="shimmer"
          variant="gold"
          block
          onClick={() => {
            if (sitting) celebrateTribute(sitting);
            onClaim();
            setClaimed(true);
          }}
        >
          Claim tribute
        </Button>
      ) : petition ? (
        <Button variant="primary" block onClick={next}>
          Hear the petition
        </Button>
      ) : (
        <Button variant="primary" block onClick={onClose}>
          Rise from the throne
        </Button>
      )
    ) : step === "petition" ? (
      <div className="space-y-2">
        {petition!.options.map((o, i) =>
          petitionOptionVisible(o, her, game) ? (
            <button
              key={i}
              type="button"
              onClick={() => {
                setRuling({ option: i, text: laterText(o.outcome, o.outcomeAfter, game.storyFlags) });
                // What she thought of it rises from your choice.
                const stats = (["affection", "trust", "awe"] as const)
                  .filter((k) => (o[k] ?? 0) > 0)
                  .map((k) => ({ key: k, amount: o[k]!, label: k[0].toUpperCase() + k.slice(1) }));
                if (stats.length) emitStatBurst(stats);
                onRule(i);
                next();
              }}
              className="cs-choice pressable flex min-h-[48px] w-full items-center gap-3 rounded-md px-3 py-2 text-left"
            >
              <span aria-hidden className="cs-choice-mark grid h-7 w-7 shrink-0 place-items-center rounded-[4px] font-heading text-[13px]">
                {NUM[i]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-semibold leading-snug text-ink">{personalize(o.label)}</span>
                {o.req && <span className="mt-0.5 block text-[11px] italic leading-snug text-ink-3">{reqNote(o.req)}</span>}
              </span>
            </button>
          ) : null
        )}
      </div>
    ) : step === "ruling" ? (
      <Button variant="primary" block onClick={onClose}>
        So it is ruled
      </Button>
    ) : (
      <div className="flex items-center gap-3">
        <span className="flex gap-1.5" aria-label={`${at + 1} of ${steps.length}`}>
          {steps.map((_, i) => (
            <span key={i} className={cx("h-1.5 w-1.5 rounded-full", i <= at ? "bg-[color:var(--book-ink)]" : "bg-ink-3/30")} />
          ))}
        </span>
        <Button variant="primary" className="flex-1" onClick={next}>
          Go on
        </Button>
      </div>
    );

  return (
    <MaidenWindow
      look={look}
      momentKey={`court-${realmId}-${start}`}
      pageKey={step}
      art={art}
      plate="tall"
      title={title}
      eyebrow={eyebrow}
      portraitAlt={her.name}
      seal="none"
      onClose={onClose}
      footer={footer}
    >
      {step === "greet" && sitting && <MaidenProse text={personalize(sitting.greeting)} />}
      {step === "news" && sitting?.news && <MaidenProse text={personalize(sitting.news.text)} />}
      {step === "tribute" && sitting && (
        <div className={cx("space-y-3 transition-opacity duration-500", claimed && "opacity-60")}>
          <SpoilChips
            stones={sitting.stones}
            resources={sitting.resourceKey && sitting.resourceQty ? [{ key: sitting.resourceKey, qty: sitting.resourceQty }] : []}
            extra={<TributeExtras t={sitting} />}
          />
          {sitting.missed ? <p className="text-[12.5px] italic leading-snug text-ink-3">She missed you while you were away.</p> : null}
          {claimed && <p className="text-[12px] font-semibold text-jade">Taken into your stores</p>}
        </div>
      )}
      {step === "petition" && petition && <MaidenProse text={personalize(petition.text)} />}
      {step === "ruling" && opt && ruling && (
        <div className="space-y-3">
          <p className="text-[12.5px] font-semibold italic leading-snug text-ink-3">{personalize(opt.label)}</p>
          <MaidenProse text={personalize(ruling.text)} />
          <ThemeDivider theme={look.theme} small />
          <ul aria-label="What it changed" className="flex flex-wrap gap-1.5">
            {[
              ["Affection", opt.affection, "♥"],
              ["Trust", opt.trust, "信"],
              ["Awe", opt.awe, "威"],
              ["Righteous", opt.righteous, "正"],
              ["Demonic", opt.demon, "魔"],
            ].map(([label, n, glyph]) =>
              n ? (
                <Gain key={label as string} glyph={glyph as string} text={`${(n as number) > 0 ? "+" : ""}${n} ${label}`} bad={(n as number) < 0} />
              ) : null
            )}
            {opt.stones ? <Gain glyph="◆" text={`${opt.stones > 0 ? "+" : "−"}${formatNum(Math.abs(incomeStones(game, opt.stones, STONE_MINUTES.court)))} Stones`} bad={opt.stones < 0} /> : null}
            <Gain glyph="恩" text={`+${HALL_TUNING.petition} favour`} />
            {throne && <Gain glyph="治" text={`+${COURT_ORDER_GAIN} Order`} />}
          </ul>
        </div>
      )}
    </MaidenWindow>
  );
};

const Gain: React.FC<{ glyph: string; text: string; bad?: boolean }> = ({ glyph, text, bad }) => (
  <li
    className={cx(
      "flex items-center gap-1.5 rounded-full py-1 pl-1.5 pr-2.5 text-[12.5px] font-semibold tabular-nums",
      bad ? "bg-vermilion/10 text-vermilion" : "bg-jade/10 text-jade"
    )}
  >
    <span aria-hidden className="font-heading text-[13px]">
      {glyph}
    </span>
    {text}
  </li>
);
