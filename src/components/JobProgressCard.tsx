import { FAIL_RULES } from "../data/skills/failure";
import React, { useEffect, useState } from "react";
import {
  ACTION_TUNING,
  JobStation,
  STATION_LABELS,
  TimedJob,
  focusWorthwhile,
  formatDuration,
  hurryBuildCost,
  jobUnitsDue,
} from "../data/timedActions";
import { Button, ItemIcon, Panel, ProgressBar, Seal, TimedBar, cx } from "./ui";
import type { SealTone } from "./ui";
import { FORGE_RECIPES } from "../data/craftingData";
import { formatNum } from "../utils/formatNum";
import { calculateEconomyRates } from "../data/gameData";
import type { GameState } from "../types/game";

/** What a job makes, pictured (pill, talisman, dish, tool or gear); stations without an item keep their seal. */
const JobPicture: React.FC<{ job: TimedJob; size: number; tone: SealTone }> = ({ job, size, tone }) => {
  const id = job.targetId;
  const recipe = job.station === "forge" && !id.startsWith("tool_") ? FORGE_RECIPES.find((r) => r.id === id) : undefined;
  const icon =
    job.station === "alchemy" ? <ItemIcon kind="pill" itemKey={id} size={size} rarity={null} />
    : job.station === "scribe" ? <ItemIcon kind="scroll" itemKey={id} size={size} rarity={null} />
    : job.station === "cooking" ? <ItemIcon kind="dish" itemKey={id} size={size} rarity={null} />
    : job.station === "forge" && id.startsWith("tool_") ? <ItemIcon kind="tool" itemKey={id} size={size} rarity={null} />
    : recipe ? <ItemIcon kind="gear" itemKey={recipe.slot} artKey={recipe.id} size={size} rarity={null} />
    : null;
  return <span className={job.startedAt > Date.now() ? "shrink-0 opacity-60" : "shrink-0"}>{icon ?? <Seal glyph={STATION_GLYPH[job.station]} tone={tone} size={size} />}</span>;
};

/** Re-renders every `ms` so progress bars and countdowns move. */
export function useNow(ms = 500): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return now;
}

/** Seal glyph for each station (cauldron, artifact, talisman, works, books, martial). */
export const STATION_GLYPH: Record<JobStation, string> = {
  alchemy: "丹",
  forge: "器",
  scribe: "符",
  build: "工",
  library: "書",
  training: "武",
  cooking: "膳",
  tempering: "煉",
};

interface JobProgressCardProps {
  station: JobStation;
  job: TimedJob | null;
  /** Shown when the station is idle (empty string hides the idle card entirely). */
  idleHint: string;
  onFocus: (station: JobStation, jobId?: string) => void;
  /** Jobs waiting behind the running one (crafting stations hold a small queue). */
  queued?: TimedJob[];
  /** How many jobs the station holds in total (1 running + queued). */
  capacity?: number;
  /** Cancel a job (unfinished units are refunded). */
  onCancel?: (jobId: string) => void;
  /** The work being done, drawn (CraftStage), shown at the top of a running job. */
  scene?: React.ReactNode;
  /** With a scene: the idle station keeps its card, laid out like a running one (scene, row, empty bar), so the
   *  page never jumps when a craft finishes or starts (playtest). `idleHint` is its line. */
  keepWhenIdle?: boolean;
  /** The page shows the station's status line itself ("Cauldron · idle · 0/3", ProductionStation): the card leaves
   *  out its idle line and queue count, so an idle station with a scene is just the scene. */
  statusShown?: boolean;
  /** The builders can be hurried for stones (data/timedActions.ts hurryBuildCost). */
  hurry?: { stonesPerSec: number; stones: number; onHurry: (jobId: string) => void; buildings?: Record<string, number> };
}

/**
 * Progress for one station's timed action, with the optional "Focus" minigame
 * (active mode) that speeds up the remaining time once, and the station's queue.
 */
export const JobProgressCard: React.FC<JobProgressCardProps> = ({
  station,
  job,
  idleHint,
  onFocus,
  queued = [],
  capacity = 1,
  onCancel,
  scene,
  keepWhenIdle,
  statusShown,
  hurry,
}) => {
  if (!job && keepWhenIdle && scene && statusShown) {
    // The scene in the same wrapper, first in the card, as while a job runs: else React builds a new scene each time
    // an order starts or ends (its stances blank while their pictures decode, the last piece never shown).
    return (
      <Panel padding="sm">
        <div>{scene}</div>
      </Panel>
    );
  }
  if (!job && keepWhenIdle) {
    return (
      <Panel padding="sm">
        {scene && <div className="mb-2.5">{scene}</div>}
        <div className="flex items-center gap-3">
          <Seal glyph={STATION_GLYPH[station]} tone="muted" size={36} />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">{STATION_LABELS[station]}</div>
            <div className="truncate text-[14px] font-bold leading-tight text-ink-2">{idleHint || "Waiting for an order"}</div>
          </div>
        </div>
        <ProgressBar className="mt-2.5" value={0} label={`${STATION_LABELS[station]} idle`} />
        <div className="sleek-hide mt-2 flex min-h-[44px] items-center text-[11.5px] text-ink-3">Runs on its own, even offline</div>
        {capacity > 1 && (
          // The same queue line as a running station, so the card keeps its height when an order starts.
          <div className="mt-1 flex items-center justify-between border-t border-[color:var(--hairline)] pt-2 text-[11.5px]">
            <span className="font-semibold text-ink-3">Queue 0/{capacity}</span>
            <span className="sleek-hide text-ink-3">Line up an order below</span>
          </div>
        )}
      </Panel>
    );
  }
  if (!job) {
    if (!idleHint) return null;
    return (
      <Panel padding="sm" className="flex items-center gap-3">
        <Seal glyph={STATION_GLYPH[station]} tone="muted" size={30} />
        <div className="min-w-0 flex-1">
          <div className="text-[13.5px] font-semibold text-ink">{STATION_LABELS[station]} waits</div>
          <div className="text-[11.5px] leading-snug text-ink-3">{idleHint}</div>
        </div>
        {capacity > 1 && (
          <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-ink-3">0/{capacity}</span>
        )}
      </Panel>
    );
  }

  // The clock lives in the running job's body only, so an idle station (its scene alone) never re-renders twice a
  // second. The scene keeps its place as the Panel's first child either way (no remount when an order starts).
  return (
    <Panel padding="sm">
      {scene && <div className="mb-2.5">{scene}</div>}
      <RunningJobBody
        station={station}
        job={job}
        onFocus={onFocus}
        queued={queued}
        capacity={capacity}
        onCancel={onCancel}
        statusShown={statusShown}
        hurry={hurry}
      />
    </Panel>
  );
};

/** A running job's line, bar, buttons and queue: ticks with its own clock. */
const RunningJobBody: React.FC<
  Pick<JobProgressCardProps, "station" | "onFocus" | "onCancel" | "statusShown" | "hurry"> & { job: TimedJob; queued: TimedJob[]; capacity: number }
> = ({ station, job, onFocus, queued, capacity, onCancel, statusShown, hurry }) => {
  const now = useNow();
  const bonusPct = Math.round(ACTION_TUNING.activeBonus * 100);
  const remaining = job.endsAt - now;
  return (
    <>
      <div className="flex items-center gap-3">
        <JobPicture job={job} size={36} tone="gold" />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">
            {STATION_LABELS[station]}
          </div>
          <div className="truncate text-[14px] font-bold leading-tight text-ink">{job.label}</div>
          {(job.count ?? 1) > 1 && (
            <div className="text-[11.5px] font-semibold tabular-nums text-jade">
              {jobUnitsDue(job, now)}/{job.count} {station === "training" || station === "library" ? "rounds" : station === "tempering" ? "done" : "made"}
              {(job.failed ?? 0) > 0 && (
                // The order's tally of failures (data/skills/failure.ts), in ash grey; it pulses as each one lands.
                <span key={job.failed} className="job-failed ml-1">
                  · {job.failed} {FAIL_RULES[job.station]?.word ?? "lost"}
                </span>
              )}
              {/* Rounds a Thrifty speciality gave their materials back (game/speciality.ts). */}
              {(job.spared ?? 0) > 0 && <span className="ml-1 text-gold">· {job.spared} spared</span>}
            </div>
          )}
        </div>
        <span className="shrink-0 text-[15px] font-bold tabular-nums text-jade">
          {remaining > 0 ? formatDuration(remaining) : "Done"}
        </span>
      </div>
      <TimedBar className="mt-2.5" startedAt={job.startedAt} endsAt={job.endsAt} label={`${job.label} progress`} />
      <div className="mt-2 flex min-h-[44px] items-center justify-between gap-2">
        <span className="min-w-0 text-[11.5px] text-ink-3">
          {job.focused ? (
            <span className="font-semibold text-jade">Focused · +{bonusPct}% speed</span>
          ) : (
            <span className="sleek-hide">Runs on its own, even offline</span>
          )}
        </span>
        {onCancel && (
          <Button variant="quiet" size="sm" onClick={() => onCancel(job.id)} aria-label={`Cancel ${job.label}`}>
            Cancel
          </Button>
        )}
        {hurry && remaining > 1000 && (() => {
          const cost = hurryBuildCost(job, hurry.stonesPerSec, now, (hurry.buildings?.[job.targetId] ?? 0) + 1);
          return (
            <Button variant="ghost" size="sm" disabled={hurry.stones < cost} onClick={() => hurry.onHurry(job.id)} aria-label={`Hurry for ${cost.toLocaleString()} stones`}>
              Hurry · {formatNum(cost)}
            </Button>
          );
        })()}
        {/* Only while it saves real time (under five minutes left it is not offered). */}
        {focusWorthwhile(job, now) && (
          <Button variant="gold" size="sm" onClick={() => onFocus(station, job.id)}>
            Focus +{bonusPct}%
          </Button>
        )}
      </div>
      {capacity > 1 && (!statusShown || queued.length > 0) && (
        <div className="mt-1 border-t border-[color:var(--hairline)] pt-2">
          {!statusShown && (
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-semibold text-ink-2">
                Queue {queued.length + 1}/{capacity}
              </span>
              <span className="text-ink-3">{queued.length + 1 < capacity ? "Line up another below" : "Hands full"}</span>
            </div>
          )}
          {queued.length > 0 && (
            <ul className={cx(!statusShown && "mt-1", "divide-y divide-[color:var(--hairline)]")}>
              {queued.map((q, i) => (
                <li key={q.id} className="anim-stagger flex items-center gap-2 py-1.5 text-[12px]" style={{ ["--i" as string]: i }}>
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-paper-4 text-[10.5px] font-bold tabular-nums text-ink-3">
                    {i + 2}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-ink">{q.label}</span>
                  <span className="shrink-0 tabular-nums text-ink-3">in {formatDuration(q.endsAt - now)}</span>
                  {onCancel && (
                    <button
                      type="button"
                      onClick={() => onCancel(q.id)}
                      aria-label={`Cancel ${q.label}`}
                      className="pressable -my-1 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-3 hover:text-vermilion"
                    >
                      ×
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  );
};

/** Compact list of every running job, for screens that don't show the station itself. */
export const ActiveJobsStrip: React.FC<{
  jobs: TimedJob[];
  onOpen: (station: JobStation, jobId: string) => void;
  className?: string;
}> = ({ jobs, onOpen, className = "mb-3 space-y-1" }) => {
  const now = useNow(1000);
  if (jobs.length === 0) return null;
  return (
    <section aria-label="Work in progress" className={className}>
      {jobs.map((job) => {
        return (
          <button
            key={job.id}
            type="button"
            onClick={() => onOpen(job.station, job.id)}
            className="pressable flex min-h-[44px] w-full items-center gap-2.5 rounded-lg bg-paper-4/80 px-3 text-left shadow-[0_1px_2px_rgba(20,20,30,0.12)]"
          >
            <JobPicture job={job} size={24} tone={job.startedAt > now ? "muted" : "gold"} />
            <span className="w-[38%] shrink-0 truncate text-[12px] font-semibold text-ink">
              {job.startedAt > now ? `Queued · ${job.label}` : job.label}
            </span>
            <TimedBar className="flex-1" size="sm" startedAt={job.startedAt} endsAt={job.endsAt} fillClassName="bg-[linear-gradient(90deg,var(--jade),var(--gold-2))]" />
            <span className="w-14 shrink-0 text-right text-[11.5px] tabular-nums text-ink-3">
              {formatDuration(job.endsAt - now)}
            </span>
          </button>
        );
      })}
    </section>
  );
};

/** The hurry offer for a build card, when the page can pay for it. */
export function buildHurry(game: GameState, onHurry?: (jobId: string) => void): JobProgressCardProps["hurry"] {
  return onHurry ? { stonesPerSec: calculateEconomyRates(game).stonesPerSec, stones: game.stones, onHurry, buildings: game.buildings } : undefined;
}
