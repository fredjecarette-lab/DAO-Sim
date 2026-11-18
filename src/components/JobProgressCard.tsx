import React, { useEffect, useState } from "react";
import { Clock, Sparkles, CheckCircle2 } from "lucide-react";
import {
  ACTION_TUNING,
  JobStation,
  STATION_LABELS,
  TimedJob,
  formatDuration,
  jobProgress,
} from "../data/timedActions";

/** Re-renders every `ms` so progress bars and countdowns move. */
export function useNow(ms = 500): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return now;
}

interface JobProgressCardProps {
  station: JobStation;
  job: TimedJob | null;
  /** Shown when the station is idle. */
  idleHint: string;
  onFocus: (station: JobStation) => void;
  /** Jobs waiting behind the running one (crafting stations hold a small queue). */
  queued?: TimedJob[];
  /** How many jobs the station holds in total (1 running + queued). */
  capacity?: number;
}

/**
 * Progress for one station's timed action, with the optional "Focus" minigame
 * (active mode) that speeds up the remaining time once.
 */
export const JobProgressCard: React.FC<JobProgressCardProps> = ({
  station,
  job,
  idleHint,
  onFocus,
  queued = [],
  capacity = 1,
}) => {
  const now = useNow();
  const bonusPct = Math.round(ACTION_TUNING.activeBonus * 100);

  if (!job) {
    return (
      <div className="dao-scroll-inset flex items-center gap-2 rounded-xl border-dashed border-[#9b8056]/45 px-4 py-3 text-xs text-[#5c5243]">
        <Clock className="h-3.5 w-3.5 shrink-0 text-[#a46a10]" />
        <span>
          <strong className="text-[#221d18]">{STATION_LABELS[station]} idle.</strong> {idleHint}
        </span>
      </div>
    );
  }

  const pct = jobProgress(job, now) * 100;
  const remaining = job.endsAt - now;

  return (
    <div data-tutorial={`job-${station}`} className="dao-scroll-panel rounded-xl border-[#cfa85f]/55 px-4 py-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#a46a10]">
            {STATION_LABELS[station]}
          </p>
          <p className="truncate text-sm font-semibold text-[#221d18]">{job.label}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1 font-mono text-xs font-semibold tabular-nums text-[#1b7a58]">
          <Clock className="h-3.5 w-3.5" />
          {remaining > 0 ? formatDuration(remaining) : "Done"}
        </span>
      </div>
      <div className="dao-progress-track mt-2.5 h-2 w-full overflow-hidden rounded-full">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] via-[#419e73] to-[#d39a32] transition-[width] duration-200 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-[11px] text-[#5c5243]">
          {job.focused ? "Focused bonus applied" : "Runs on its own, even offline"}
        </span>
        {job.focused ? (
          <span className="flex items-center gap-1 text-[11px] font-semibold text-[#1b7a58]">
            <CheckCircle2 className="h-3.5 w-3.5" /> +{bonusPct}% speed
          </span>
        ) : (
          <button
            type="button"
            disabled={remaining <= 1000}
            data-tutorial={`job-focus-${station}`}
            onClick={() => onFocus(station)}
            className="btn-fate-mystic flex min-h-[36px] items-center gap-1 rounded-xl border border-[#593b8b] bg-[#593b8b] px-3 py-1 text-xs font-semibold text-white hover:bg-[#472e70] disabled:opacity-45"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Focus (+{bonusPct}% speed)
          </button>
        )}
      </div>
      {capacity > 1 && (
        <div className="mt-2 border-t border-[#9b8056]/22 pt-2 text-[11px] text-[#5c5243]">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[#7c4d08]">
              Queue {queued.length + 1}/{capacity}
            </span>
            <span>
              {queued.length + 1 < capacity
                ? "Add more below: they start one after another"
                : "Queue full"}
            </span>
          </div>
          {queued.map((q) => (
            <div key={q.id} className="mt-1 flex items-center justify-between gap-2">
              <span className="truncate">⏳ {q.label}</span>
              <span className="shrink-0 font-mono tabular-nums">
                ready in {formatDuration(q.endsAt - now)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/** Compact list of every running job, for screens that don't show the station itself. */
export const ActiveJobsStrip: React.FC<{
  jobs: TimedJob[];
  onOpen: (station: JobStation) => void;
}> = ({ jobs, onOpen }) => {
  const now = useNow(1000);
  if (jobs.length === 0) return null;
  return (
    <section
      aria-label="Work in progress"
      className="dao-scroll-panel space-y-2 rounded-xl px-4 py-3"
    >
      {jobs.map((job) => {
        const pct = jobProgress(job, now) * 100;
        return (
          <button
            key={job.id}
            type="button"
            onClick={() => onOpen(job.station)}
            className="flex w-full items-center gap-2 text-left"
          >
            <span className="w-28 shrink-0 truncate text-[11px] font-semibold text-[#221d18]">
              {job.startedAt > now ? `⏳ ${job.label}` : job.label}
            </span>
            <span className="dao-progress-track h-1.5 flex-1 overflow-hidden rounded-full">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-[#1b7a58] to-[#c98f29]"
                style={{ width: `${pct}%` }}
              />
            </span>
            <span className="w-14 shrink-0 text-right font-mono text-[11px] tabular-nums text-[#5c5243]">
              {formatDuration(job.endsAt - now)}
            </span>
          </button>
        );
      })}
    </section>
  );
};
