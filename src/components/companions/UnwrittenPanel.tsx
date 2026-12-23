// “Unwritten” on a companion's page (game/unwritten.ts): their fate thread as your Fate Sight sees it, coloured by the
// part the Script wrote for them and turning violet as they come to your side; the four steps as knots on the thread,
// the step waiting now as a button, the ones shared to relive. Each step plays full screen (a realm sovereign's in her
// colours), with three replies; the one you choose is remembered for the replay.
import React, { useState } from "react";
import type { Companion, GameState } from "../../types/game";
import { Button, Panel, ScrollHeader, cx } from "../ui";
import { personalize } from "../../game/playerName";
import { formatDuration } from "../../data/timedActions";
import { artFor } from "../../data/artRegistry";
import { COMPANION_ART_SETS } from "../../data/companionIllustrations";
import { getDomainCourtByCompanion } from "../../data/domains";
import type { UnwrittenStep } from "../../data/unwritten";
import {
  UNWRITTEN_STEPS,
  threadColour,
  threadSight,
  unwrittenArc,
  unwrittenEarned,
  unwrittenScenesNeeded,
  unwrittenProgress,
  unwrittenReady,
  unwrittenRestLeft,
} from "../../game/unwritten";
import { WeddingFrame, WeddingProse } from "./WeddingPages";
import { maidenLook } from "./maidenLook";
import { MaidenProse, MaidenWindow } from "./MaidenScene";
import { sceneText } from "../ui/SceneText";

/** The thread's colours (Fate Sight, docs/STORY_BIBLE.md §1), and the violet of a thread no Script holds. */
export const THREAD_HEX: Record<string, string> = {
  gold: "#c9a23a",
  red: "#b8322a",
  grey: "#8c8a86",
  black: "#3b3442",
  violet: "#7b55c7",
};

/** A step's painting: its own (art/gemini/unwritten/<id>_<n>, the last <id>), else one of their paintings. */
export function unwrittenArt(c: Companion, step: number): string {
  const set = COMPANION_ART_SETS[c.id] ?? [];
  const own = step >= 3 ? artFor("unwritten", c.id) : artFor("unwritten", `${c.id}_${step + 1}`);
  return own ?? (step >= 3 ? artFor("milestones", `${c.id}_m3`) : undefined) ?? set[(step + 1) % Math.max(1, set.length)] ?? c.portraitUrl;
}

/** What still opens the next step, short. */
function nextHint(game: GameState, c: Companion, step: number): string {
  if (getDomainCourtByCompanion(c.id) && c.staysInDomain) {
    return step === 0 ? "Win her realm" : step < 3 ? `Her ${step === 1 ? "first" : "second"} oath` : "Sworn";
  }
  if (!c.recruited) return "Once at Cloudpeak";
  const need = [`Tale ${["I", "II", "III", "IV"][step]}`];
  const scenes = unwrittenScenesNeeded(c, step);
  if (scenes > 0 && (c.completedMilestones?.length ?? 0) < scenes) need.push(`${scenes} bond scene${scenes > 1 ? "s" : ""}`);
  return need.join(" · ");
}

/** A lighter or darker shade of a thread colour, for the silk's sheen and shadow. */
const shade = (hex: string, pct: number) =>
  pct >= 0 ? `color-mix(in srgb, ${hex} ${100 - pct}%, #fff6dc)` : `color-mix(in srgb, ${hex} ${100 + pct}%, #120c18)`;

/** The knots sit on these points of the strand (as a share of its width). */
const KNOT_X = [0.125, 0.375, 0.625, 0.875];
/** The strand's gentle sway: one slow wave, so the knots still sit on a line. */
const strandY = (x: number) => 15 + Math.sin(x * Math.PI * 2 + 0.6) * 3;
const STRAND = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const x = i / 40;
    pts.push(`${i === 0 ? "M" : "L"}${(x * 400).toFixed(1)} ${strandY(x).toFixed(2)}`);
  }
  return pts.join(" ");
})();

/** The thread drawn across the panel: a strand of silk turning from the Script's colour to violet, from its start, as the steps
 *  are shared, a sheen running along it, a knot at each step (shared ones tied in violet and gold, the waiting one
 *  breathing). Only opacity and transform move. */
const Thread: React.FC<{ start: string; step: number; id: string }> = ({ start, step, id }) => {
  const from = THREAD_HEX[start] ?? THREAD_HEX.grey;
  const to = THREAD_HEX.violet;
  const free = step >= 4;
  // The thread is rewritten from its start: violet up to just past the last knot shared, the Script's colour beyond
  // (before the first step, only a trace of violet at the very start).
  const turn = step <= 0 ? 0.04 : free ? 1 : KNOT_X[step - 1] + 0.1;
  const g = `unw-${id}`;
  return (
    <div className={cx("unw-strand relative mx-1 mb-1 h-[46px]", free && "unw-free")} aria-hidden="true">
      <svg className="absolute inset-x-0 top-0 h-[30px] w-full overflow-visible" viewBox="0 0 400 30" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`${g}-c`} x1="0" x2="1" y1="0" y2="0">
            {free ? (
              <>
                <stop offset="0" stopColor={shade(to, -10)} />
                <stop offset="0.5" stopColor={shade(to, 25)} />
                <stop offset="1" stopColor="#d9b453" />
              </>
            ) : (
              <>
                <stop offset="0" stopColor={shade(to, -12)} />
                <stop offset={Math.max(0, turn - 0.12)} stopColor={shade(to, 14)} />
                <stop offset={Math.min(1, turn + 0.04)} stopColor={from} />
                <stop offset="1" stopColor={shade(from, -22)} />
              </>
            )}
          </linearGradient>
        </defs>
        {/* A soft halo under the silk, then the silk, then a hairline of light along its top. */}
        <path d={STRAND} fill="none" stroke={`url(#${g}-c)`} strokeWidth={free ? 12 : 9} strokeOpacity={free ? 0.3 : 0.16} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={STRAND} fill="none" stroke={`url(#${g}-c)`} strokeWidth={4} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d={STRAND} fill="none" stroke="#fff8e6" strokeOpacity={0.45} strokeWidth={1} strokeLinecap="round" vectorEffect="non-scaling-stroke" transform="translate(0 -1)" />
      </svg>
      <span className="unw-sheen" />
      {UNWRITTEN_STEPS.map((name, i) => {
        const shared = i < step;
        const now = i === step;
        const x = KNOT_X[i];
        return (
          <span
            key={name}
            className="absolute flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${x * 100}%`, top: `${strandY(x) - 10}px` }}
          >
            <span
              className={cx("unw-knot", shared ? "unw-knot-tied" : now ? "unw-knot-now" : "unw-knot-loose")}
              style={{ ["--kc" as string]: shared ? to : from }}
            />
            <span
              className={cx(
                "mt-1 whitespace-nowrap text-[10px] font-semibold tracking-[0.02em]",
                shared ? "unw-label-tied" : now ? "text-ink-2" : "text-ink-3"
              )}
            >
              {name}
            </span>
          </span>
        );
      })}
    </div>
  );
};

export const UnwrittenPanel: React.FC<{
  game: GameState;
  c: Companion;
  onShare: (id: string, choice: number) => void;
  className?: string;
  /** At her court: her frame (DomainCourtPanel's short cards). */
  frame?: React.ReactNode;
}> = ({ game, c, onShare, className, frame }) => {
  const [open, setOpen] = useState<{ step: number; replay: boolean } | null>(null);
  const arc = unwrittenArc(c.id);
  if (!arc) return null;
  const p = unwrittenProgress(game, c.id);
  const ready = unwrittenReady(game, c);
  const earned = unwrittenEarned(game, c);
  const rest = p.step < 4 && earned > p.step ? unwrittenRestLeft(game, c.id) : 0;
  const colour = threadColour(game, c.id) ?? arc.start;
  const own = c.gender === "male" ? "His" : "Her";
  return (
    <Panel className={className}>
      {frame}
      <ScrollHeader title={`${own} thread`} meta={p.step > 0 ? UNWRITTEN_STEPS[p.step - 1] : colour === "black" ? "Marked" : "Script-bound"} />
      <Thread start={arc.start} step={p.step} id={c.id} />
      <p className="text-[12.5px] leading-snug text-ink-2">{personalize(threadSight(game, c.id) ?? arc.sight)}</p>
      {p.step === 0 && <p className="mt-1.5 text-[12px] leading-snug text-ink-3">{sceneText(personalize(arc.rumour), "text-ink-3")}</p>}
      {ready !== null ? (
        <Button variant="gold" fx="shimmer" block size="sm" className="mt-3" onClick={() => setOpen({ step: ready, replay: false })}>
          {arc.steps[ready].title}
        </Button>
      ) : p.step < 4 ? (
        <p className="mt-2 text-[11.5px] text-ink-3">
          Next · {rest > 0 ? `in ${formatDuration(rest)}` : nextHint(game, c, p.step)}
        </p>
      ) : null}
      {p.step > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {arc.steps.slice(0, p.step).map((s, i) => (
            <button
              key={s.title}
              type="button"
              className="unw-chip pressable rounded-full px-2.5 py-1 text-[11.5px] font-semibold text-ink"
              onClick={() => setOpen({ step: i, replay: true })}
            >
              {s.title}
            </button>
          ))}
        </div>
      )}
      {open && (
        <UnwrittenScene
          c={c}
          step={open.step}
          content={arc.steps[open.step]}
          chosen={open.replay ? p.choices?.[open.step] : undefined}
          replay={open.replay}
          onChoose={(i) => !open.replay && onShare(c.id, i)}
          onClose={() => setOpen(null)}
        />
      )}
    </Panel>
  );
};

/** One step, full screen: the scene, then your reply and theirs. */
export const UnwrittenScene: React.FC<{
  c: Companion;
  step: number;
  content: UnwrittenStep;
  /** The reply chosen before (a replay shows it). */
  chosen?: number;
  replay?: boolean;
  onChoose: (i: number) => void;
  onClose: () => void;
}> = ({ c, step, content, chosen, replay, onChoose, onClose }) => {
  const [pick, setPick] = useState<number | null>(chosen ?? null);
  const art = unwrittenArt(c, step);
  const opt = pick !== null ? content.options[pick] : null;
  const last = step >= 3;
  const body = (
    <>
      {opt ? (
        <div className="mt-4 space-y-2.5">
          <p className="text-[14px] leading-relaxed text-ink-2">{sceneText(personalize(opt.prompt), "text-ink-3")}</p>
          <p className="text-[14px] leading-relaxed text-ink">{sceneText(personalize(opt.reply), "text-ink-3")}</p>
          <p className="text-[12.5px] italic leading-snug text-ink-3">{personalize(opt.thought)}</p>
          {last && <p className="pt-1 text-center text-[12.5px] font-semibold text-[#7b55c7]">{personalize(content.sight)}</p>}
        </div>
      ) : (
        <div className="mt-4 grid gap-2">
          {content.options.map((o, i) => (
            <Button
              key={o.label}
              variant="ghost"
              block
              className="!h-auto !justify-start py-2.5 text-left !whitespace-normal"
              onClick={() => {
                setPick(i);
                if (!replay) onChoose(i);
              }}
            >
              {personalize(o.label)}
            </Button>
          ))}
        </div>
      )}
    </>
  );
  const footer = opt ? (
    <Button variant="gold" fx={last ? "shimmer" : undefined} block onClick={onClose}>
      {last ? "Unwritten" : "Go on"}
    </Button>
  ) : undefined;
  const look = maidenLook(c.id);
  if (look)
    return (
      <MaidenWindow
        look={look}
        momentKey={`unw_${c.id}_${step}`}
        art={art}
        plate="tall"
        title={content.title}
        eyebrow={UNWRITTEN_STEPS[step]}
        portrait={c.portraitUrl}
        portraitAlt={c.name}
        onClose={onClose}
        footer={footer}
      >
        <MaidenProse text={personalize(content.scene)} />
        {body}
      </MaidenWindow>
    );
  return (
    <WeddingFrame c={c} stage="proposal" art={art} glyph="命" title={content.title} onClose={onClose} footer={footer}>
      <WeddingProse text={personalize(content.scene)} />
      {body}
    </WeddingFrame>
  );
};
