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

/** A lighter or darker shade of a thread colour. */
const shade = (hex: string, pct: number) =>
  pct >= 0 ? `color-mix(in srgb, ${hex} ${100 - pct}%, #fff6dc)` : `color-mix(in srgb, ${hex} ${100 + pct}%, #120c18)`;

/** The knots sit on these points of the thread (as a share of its width). */
const KNOT_X = [0.125, 0.375, 0.625, 0.875];
/** The thread's line at rest: tied up at each knot, it sags a little between them, and its loose ends droop. */
const BASE_Y = 12;
function sagY(x: number, w: number): number {
  const pts = [0, ...KNOT_X.map((k) => k * w), w];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b] = [pts[i], pts[i + 1]];
    if (x > b) continue;
    const t = (x - a) / Math.max(1, b - a);
    // The loose ends hang from the first and last knot; between knots, a shallow catenary-like dip.
    if (i === 0) return BASE_Y + (1 - t) * (1 - t) * 5;
    if (i === pts.length - 2) return BASE_Y + t * t * 5;
    return BASE_Y + 4 * t * (1 - t) * 5.5;
  }
  return BASE_Y;
}
/** One fibre of the twisted thread: the sag, wound round the other fibre (phase 0 or π). */
function fibre(w: number, phase: number, amp = 0.9): string {
  const out: string[] = [];
  for (let x = 0; x <= w; x += 2) out.push(`${x === 0 ? "M" : "L"}${x} ${(sagY(x, w) + Math.sin(x * 0.42 + phase) * amp).toFixed(2)}`);
  return out.join(" ");
}

/** The glint's run along the thread: it follows the sag and the drooping ends, not a straight line (owner, Dec 2026).
 *  Keyframes of translate only (sampled from sagY), so it stays on the compositor; a CSS animation, so it pauses with
 *  the rest when the card is out of view (.anim-off). Out of 7 s it runs in the first half, then rests. */
const GLINT_W = 44;
const GLINT_H = 12;
function glintKeyframes(name: string, w: number): string {
  const steps: string[] = [];
  const N = 24;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = -0.04 * w + t * 1.08 * w;
    const y = sagY(Math.max(0, Math.min(w, x)), w);
    const pct = (t * 50).toFixed(2);
    const op = pct === "0.00" ? 0 : t < 0.16 ? Math.min(1, t / 0.16) : t > 0.84 ? Math.max(0, (1 - t) / 0.16) : 1;
    steps.push(`${pct}%{transform:translate3d(${(x - GLINT_W / 2).toFixed(1)}px,${(y - GLINT_H / 2).toFixed(1)}px,0);opacity:${op.toFixed(2)}}`);
  }
  const end = -0.04 * w + 1.08 * w;
  steps.push(`100%{transform:translate3d(${(end - GLINT_W / 2).toFixed(1)}px,${(sagY(w, w) - GLINT_H / 2).toFixed(1)}px,0);opacity:0}`);
  return `@keyframes ${name}{${steps.join("")}}`;
}

/** The width the thread is drawn at (real pixels, so its knots stay round). */
function useWidth(): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = React.useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => setW(Math.round(el.getBoundingClientRect().width));
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

/** A small overhand knot tied in the thread at (x, y): a loop over the line with the thread pulled through it. */
const Knot: React.FC<{ x: number; y: number; colour: string; tight: boolean }> = ({ x, y, colour, tight }) => {
  const r = tight ? 3.2 : 4.6;
  return (
    <g>
      <path
        d={`M${x - r - 2} ${y + 0.6} C ${x - r} ${y - r * 2.1}, ${x + r} ${y - r * 2.1}, ${x + 1} ${y - 0.4} S ${x + r + 1} ${y + r * 0.9}, ${x + r + 2} ${y + 0.4}`}
        fill="none"
        stroke={colour}
        strokeWidth={tight ? 1.6 : 1.3}
        strokeLinecap="round"
      />
      {tight && <circle cx={x + 0.5} cy={y - 0.2} r={1.7} fill="#e3c467" />}
    </g>
  );
};

/** The thread drawn across the panel: a fine red-string-of-fate cord of two twisted fibres, sagging between the
 *  knots tied at each step. The part already walked with you is violet; ahead it keeps the Script's colour, its
 *  loose end fading. A glint runs along it now and then; the knot waiting now breathes. Only opacity and
 *  transform move. */
const Thread: React.FC<{ start: string; step: number; id: string }> = ({ start, step, id }) => {
  const from = THREAD_HEX[start] ?? THREAD_HEX.grey;
  const to = THREAD_HEX.violet;
  const free = step >= 4;
  const [ref, w] = useWidth();
  // Violet up to just past the last knot tied; before the first step, only a trace at the very start.
  const turn = step <= 0 ? 0.03 : free ? 1 : KNOT_X[step - 1] + 0.08;
  const g = `unw-${id}`;
  const fibres = w > 0 ? [fibre(w, 0), fibre(w, Math.PI)] : [];
  return (
    <div ref={ref} className={cx("unw-strand relative mx-1 mb-1 h-[42px]", free && "unw-free")} aria-hidden="true">
      {w > 0 && (
        <svg className="absolute left-0 top-0 overflow-visible" width={w} height={26} viewBox={`0 0 ${w} 26`}>
          <defs>
            <linearGradient id={`${g}-a`} x1="0" x2={w} y1="0" y2="0" gradientUnits="userSpaceOnUse">
              {free ? (
                <>
                  <stop offset="0" stopColor={to} stopOpacity={0.2} />
                  <stop offset="0.08" stopColor={to} />
                  <stop offset="0.6" stopColor={shade(to, 25)} />
                  <stop offset="0.92" stopColor="#d9b453" />
                  <stop offset="1" stopColor="#d9b453" stopOpacity={0.2} />
                </>
              ) : (
                <>
                  <stop offset="0" stopColor={to} stopOpacity={0.15} />
                  <stop offset="0.07" stopColor={to} />
                  <stop offset={Math.max(0.08, turn - 0.06)} stopColor={shade(to, 10)} />
                  <stop offset={Math.min(0.98, turn + 0.05)} stopColor={from} />
                  <stop offset="0.93" stopColor={shade(from, -12)} />
                  <stop offset="1" stopColor={from} stopOpacity={0.1} />
                </>
              )}
            </linearGradient>
            {/* The second fibre catches the light: the same colours, paler. */}
            <linearGradient id={`${g}-b`} x1="0" x2={w} y1="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor={shade(to, 35)} stopOpacity={0.15} />
              <stop offset="0.07" stopColor={shade(to, 35)} />
              <stop offset={free ? 0.92 : Math.max(0.08, turn - 0.06)} stopColor={shade(free ? "#d9b453" : to, 35)} />
              <stop offset={free ? 0.95 : Math.min(0.98, turn + 0.05)} stopColor={shade(free ? "#d9b453" : from, 30)} />
              <stop offset="1" stopColor={shade(free ? "#d9b453" : from, 30)} stopOpacity={0.1} />
            </linearGradient>
          </defs>
          {/* A faint glow under the cord, then its two fibres twisted round each other. */}
          <path d={fibres[0]} fill="none" stroke={`url(#${g}-a)`} strokeOpacity={free ? 0.28 : 0.14} strokeWidth={free ? 6 : 4.5} strokeLinecap="round" />
          <path d={fibres[0]} fill="none" stroke={`url(#${g}-a)`} strokeWidth={1.35} strokeLinecap="round" />
          <path d={fibres[1]} fill="none" stroke={`url(#${g}-b)`} strokeWidth={1.1} strokeLinecap="round" />
          {KNOT_X.map((k, i) => {
            const x = Math.round(k * w);
            const y = sagY(x, w);
            if (i < step) return <Knot key={i} x={x} y={y} colour={shade(to, -8)} tight />;
            if (i === step)
              return (
                <g key={i}>
                  <circle className="unw-now-glow" cx={x} cy={y - 2} r={7} fill={from} />
                  <Knot x={x} y={y} colour={from} tight={false} />
                </g>
              );
            return <circle key={i} cx={x} cy={y} r={1.5} fill="var(--ink-3)" opacity={0.55} />;
          })}
        </svg>
      )}
      {w > 0 && (
        <>
          <style>{glintKeyframes(`${g}-glint`, w)}</style>
          <span className="unw-sheen" style={{ width: GLINT_W, height: GLINT_H, animationName: `${g}-glint` }} />
        </>
      )}
      {UNWRITTEN_STEPS.map((name, i) => (
        <span
          key={name}
          className={cx(
            "absolute top-[25px] -translate-x-1/2 whitespace-nowrap text-[10px] font-semibold tracking-[0.02em]",
            i < step ? "unw-label-tied" : i === step ? "text-ink-2" : "text-ink-3"
          )}
          style={{ left: `${KNOT_X[i] * 100}%` }}
        >
          {name}
        </span>
      ))}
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
