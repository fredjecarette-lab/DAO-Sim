import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, XCircle, X, Zap, ArrowRight } from "lucide-react";
import { GameState } from "../types/game";
import { REALMS } from "../data/gameData";
import {
  BREAKTHROUGH_TUNING,
  BreakthroughCheck,
  BreakthroughSource,
  checkBreakthrough,
  describeRealmGains,
  getBoltCount,
} from "../data/breakthrough";
import { formatDuration } from "../data/timedActions";
import { TribulationGame } from "./minigames/TribulationGame";
import { haptic } from "./minigames/haptics";

export interface BreakthroughPerformance {
  blocked: number;
  missed: number;
  skipped: boolean;
}

export interface BreakthroughOutcome {
  success: boolean;
  chance: number;
  fromRealmIndex: number;
  targetRealmIndex: number;
  injuryMs: number;
  qiKeptPct: number;
}

interface BreakthroughModalProps {
  game: GameState;
  /** Success chance before the tribulation challenge. */
  baseChance: number;
  onAttempt: (perf: BreakthroughPerformance) => BreakthroughOutcome | null;
  /** Opens the Sect building where a missing item is made. */
  onGoTo: (source: BreakthroughSource) => void;
  onClose: () => void;
}

type Stage = "requirements" | "buildup" | "challenge" | "result";

const BUILDUP_LINES = [
  "Heaven-and-earth Qi spirals into your dantian…",
  "Your meridians strain against their limits…",
  "Tribulation clouds gather above the peak…",
];

/**
 * Full-screen breakthrough event:
 * requirements → buildup → tribulation lightning challenge → success / failure.
 */
export const BreakthroughModal: React.FC<BreakthroughModalProps> = ({
  game,
  baseChance,
  onAttempt,
  onGoTo,
  onClose,
}) => {
  const [stage, setStage] = useState<Stage>("requirements");
  const [buildLine, setBuildLine] = useState(0);
  const [outcome, setOutcome] = useState<BreakthroughOutcome | null>(null);
  const [perf, setPerf] = useState<BreakthroughPerformance | null>(null);

  // Live while choosing; frozen once the attempt starts so the result screen doesn't shift.
  const [frozen, setFrozen] = useState<BreakthroughCheck | null>(null);
  const check = frozen ?? checkBreakthrough(game);
  const fromRealm = REALMS[check.targetRealmIndex - 1] ?? REALMS[0];
  const gains = useMemo(
    () => describeRealmGains(check.targetRealmIndex - 1, check.targetRealmIndex),
    [check.targetRealmIndex]
  );
  const bolts = getBoltCount(check.targetRealmIndex);

  useEffect(() => {
    if (stage !== "buildup") return;
    haptic.pulse(0.3);
    const timers = [
      window.setTimeout(() => { setBuildLine(1); haptic.pulse(0.6); }, 900),
      window.setTimeout(() => { setBuildLine(2); haptic.pulse(0.9); }, 1800),
      window.setTimeout(() => setStage("challenge"), 2800),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [stage]);

  const resolve = (p: BreakthroughPerformance) => {
    setPerf(p);
    const res = onAttempt(p);
    if (!res) {
      onClose();
      return;
    }
    if (res.success) haptic.success();
    else haptic.fail();
    setOutcome(res);
    setStage("result");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Breakthrough"
      className="fixed inset-0 z-[75] flex flex-col bg-gradient-to-b from-[#0d0b14] via-[#1a1426] to-[#0d0b14] text-[#faf5ea]"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col overflow-y-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b9a6ff]">
            Realm Breakthrough
          </p>
          {(stage === "requirements" || stage === "result") && (
            <button
              type="button"
              aria-label="Close breakthrough"
              onClick={onClose}
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#cbbda2] hover:bg-white/5"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {stage === "requirements" && (
          <div className="flex flex-1 flex-col gap-4">
            <div className="text-center">
              <p className="text-sm text-[#cbbda2]">{fromRealm.name}</p>
              <ArrowRight className="mx-auto my-1 h-4 w-4 rotate-90 text-[#e8b954]" />
              <h2
                className="text-2xl font-semibold text-[#e8b954]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {check.isMaxRealm ? "Peak Realm" : gains.realm.name}
              </h2>
            </div>

            <section className="rounded-xl border border-white/10 bg-white/5 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[#cbbda2]">
                Requirements
              </h3>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    {check.qiReady ? (
                      <CheckCircle2 className="h-4 w-4 text-[#7ee3bc]" />
                    ) : (
                      <XCircle className="h-4 w-4 text-[#f0a3ad]" />
                    )}
                    Cultivation (Qi full)
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#cbbda2]">
                    {Math.floor(game.qi).toLocaleString()} / {fromRealm.maxQi.toLocaleString()}
                  </span>
                </li>
                {check.items.map((it) => (
                  <li key={`${it.kind}_${it.key}`} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      {it.ok ? (
                        <CheckCircle2 className="h-4 w-4 text-[#7ee3bc]" />
                      ) : (
                        <XCircle className="h-4 w-4 text-[#f0a3ad]" />
                      )}
                      {it.kind === "gear" ? it.name : `${it.name} ×${it.need}`}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-[#cbbda2]">
                      {it.kind === "gear" ? (it.have > 0 ? `best T${it.have}` : "none") : `have ${it.have}`}
                    </span>
                  </li>
                ))}
                {check.items.length === 0 && (
                  <li className="text-xs text-[#cbbda2]">No items needed for this realm.</li>
                )}
              </ul>
              {(() => {
                const missing = check.items.find((i) => !i.ok);
                if (!missing) return null;
                const where: Record<BreakthroughSource, string> = {
                  alchemy: "Brew it in the Alchemy Hall",
                  farm: "Grow it in the Garden",
                  scrolls: "Scribe it in the Talisman Workshop",
                  forge: "Forge and equip gear at the Forge",
                };
                return (
                  <button
                    type="button"
                    onClick={() => onGoTo(missing.source)}
                    className="mt-3 w-full rounded-lg border border-[#b9a6ff]/50 bg-[#b9a6ff]/10 px-3 py-2 text-xs font-semibold text-[#d9ceff]"
                  >
                    Missing {missing.kind === "gear" ? "artifact" : missing.name}: {where[missing.source]} →
                  </button>
                );
              })()}
              {check.items.some((i) => i.consumed) && (
                <p className="mt-2 text-[11px] text-[#cbbda2]">
                  Pills, herbs and wards are used up when you attempt. Gear is only checked.
                </p>
              )}
            </section>

            <section className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#cbbda2]">Base success chance</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-[#e8b954]">
                  {baseChance}%
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#cbbda2]">
                Withstand {bolts} lightning bolts: each bolt you block adds{" "}
                {BREAKTHROUGH_TUNING.perBoltBlocked}%, each one that hits you costs{" "}
                {Math.abs(BREAKTHROUGH_TUNING.perBoltMissed)}%. On failure you keep{" "}
                {Math.round(BREAKTHROUGH_TUNING.failQiKeep * 100)}% of your Qi and are injured for a while
                (slower Qi). Your run never ends.
              </p>
            </section>

            <div className="mt-auto space-y-2">
              <button
                type="button"
                disabled={!check.ready}
                onClick={() => {
                  setFrozen(checkBreakthrough(game));
                  setStage("buildup");
                }}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-[#e8b954] bg-[#a46a10] px-4 py-3 text-base font-semibold text-[#fffaf0] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Zap className="h-5 w-5" />
                Begin Breakthrough
              </button>
              {check.ready && (
                <button
                  type="button"
                  onClick={() => {
                    setFrozen(checkBreakthrough(game));
                    resolve({ blocked: 0, missed: 0, skipped: true });
                  }}
                  className="w-full py-2 text-xs text-[#cbbda2] underline-offset-2 hover:underline"
                >
                  Let fate decide (skip the challenge, {BREAKTHROUGH_TUNING.skipPenalty}% chance)
                </button>
              )}
            </div>
          </div>
        )}

        {stage === "buildup" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
            <div className="relative h-40 w-40">
              <div className="absolute inset-0 animate-spin rounded-full border-4 border-dashed border-[#e8b954]/60 [animation-duration:3s]" />
              <div className="absolute inset-6 animate-spin rounded-full border-4 border-dotted border-[#b9a6ff]/70 [animation-direction:reverse] [animation-duration:2s]" />
              <div className="absolute inset-0 flex items-center justify-center text-5xl">🧘</div>
            </div>
            {BUILDUP_LINES.slice(0, buildLine + 1).map((line) => (
              <p key={line} className="text-sm text-[#e8d5b0]">
                {line}
              </p>
            ))}
          </div>
        )}

        {stage === "challenge" && (
          <div className="flex flex-1 flex-col">
            <h2
              className="mb-2 text-center text-xl font-semibold text-[#e8b954]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Heavenly Tribulation
            </h2>
            <div className="flex-1">
              <TribulationGame
                params={{ bolts, difficulty: Math.min(0.8, check.targetRealmIndex * 0.06) }}
                onComplete={(r) =>
                  resolve({
                    blocked: r.stats?.blocked ?? 0,
                    missed: r.stats?.missed ?? 0,
                    skipped: false,
                  })
                }
              />
            </div>
          </div>
        )}

        {stage === "result" && outcome && (
          <div className="flex flex-1 flex-col gap-4">
            {outcome.success ? (
              <>
                <div className="pt-4 text-center">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#7ee3bc]">
                    Breakthrough Success
                  </p>
                  <h2
                    className="mt-2 text-3xl font-semibold text-[#e8b954]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {gains.realm.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#d9ceff]">{gains.realm.titlePrefix}</p>
                </div>
                <section className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#cbbda2]">
                    Stats increased
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {gains.stats.map((st) => (
                      <li key={st.label} className="flex items-center justify-between">
                        <span className="text-[#e8d5b0]">{st.label}</span>
                        <span className="font-mono tabular-nums">
                          <span className="text-[#cbbda2]">{st.from.toLocaleString()}</span>
                          <span className="mx-1.5 text-[#e8b954]">→</span>
                          <span className="font-semibold text-[#7ee3bc]">{st.to.toLocaleString()}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section className="rounded-xl border border-[#e8b954]/40 bg-[#e8b954]/10 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#e8b954]">
                    Newly unlocked
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#faf5ea]">
                    {gains.unlocks.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </section>
              </>
            ) : (
              <>
                <div className="pt-4 text-center">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f0a3ad]">
                    Breakthrough Failed
                  </p>
                  <h2
                    className="mt-2 text-2xl font-semibold text-[#faf5ea]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Qi Backlash
                  </h2>
                  <p className="mt-1 text-sm text-[#cbbda2]">
                    You remain at {REALMS[outcome.fromRealmIndex]?.name}. Recover and try again.
                  </p>
                </div>
                <section className="rounded-xl border border-[#f0a3ad]/40 bg-[#9e2433]/15 p-4 text-sm">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#f0a3ad]">
                    Setback
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    <li>Qi reduced to {outcome.qiKeptPct}% of the maximum.</li>
                    <li>
                      Injured for {formatDuration(outcome.injuryMs)}: Qi gain is halved until you heal.
                    </li>
                    {check.items.some((i) => i.consumed) && <li>The items used were consumed.</li>}
                  </ul>
                </section>
              </>
            )}
            <section className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-[#cbbda2]">
              {perf?.skipped
                ? `You let fate decide. Final chance: ${outcome.chance}%.`
                : `Bolts withstood: ${perf?.blocked ?? 0}/${(perf?.blocked ?? 0) + (perf?.missed ?? 0)}. Final chance: ${outcome.chance}%.`}
            </section>
            <button
              type="button"
              onClick={onClose}
              className="mt-auto min-h-[52px] w-full rounded-xl border border-[#e8b954] bg-[#a46a10] px-4 py-3 text-base font-semibold text-[#fffaf0]"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
