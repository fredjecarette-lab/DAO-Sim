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
      className="dao-lacquer-backdrop fixed inset-0 z-[75] flex flex-col text-[#faf5ea]"
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      {/* Subtle Celestial Tribulation Array Watermark */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="anim-bagua-spin pointer-events-none fixed left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-[0.065]"
      >
        <circle cx="200" cy="200" r="180" fill="none" stroke="#e8b954" strokeWidth="1.2" strokeDasharray="8 6" />
        <polygon points="200,28 368,295 32,295" fill="none" stroke="#e8b954" strokeWidth="1.2" />
        <polygon points="200,372 368,105 32,105" fill="none" stroke="#7ee3bc" strokeWidth="1" />
      </svg>

      <div className="dao-scroll-dark anim-scroll-unroll relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col overflow-y-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className="rounded border border-[#d8ad4c]/60 bg-[#a46a10]/35 px-2 py-0.5 text-[11px] font-bold tracking-widest text-[#f4d17a]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              破境
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8b954]">
              Realm Breakthrough
            </p>
          </div>
          {(stage === "requirements" || stage === "result") && (
            <button
              type="button"
              aria-label="Close breakthrough"
              onClick={onClose}
              className="flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg border border-[#d8ad4c]/25 bg-[#1b1429]/80 text-[#e8d5b0] hover:border-[#e8b954]/60 hover:text-[#faf5ea]"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {stage === "requirements" && (
          <div className="anim-panel-enter mt-2 flex flex-1 flex-col gap-4">
            <div className="dao-lacquer-card relative rounded-2xl px-4 py-4 text-center">
              <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-[#e8b954]/50" />
              <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-[#e8b954]/50" />
              <p className="text-xs font-medium text-[#cbbda2]">{fromRealm.name}</p>
              <ArrowRight className="mx-auto my-1.5 h-4 w-4 rotate-90 text-[#e8b954]" />
              <h2
                className="text-2xl font-semibold text-[#e8b954]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {check.isMaxRealm ? "Peak Realm" : gains.realm.name}
              </h2>
            </div>

            <section className="dao-lacquer-card rounded-xl p-4">
              <h3
                className="text-xs font-semibold uppercase tracking-wider text-[#e8b954]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ascension Offerings
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm">
                <li className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    {check.qiReady ? (
                      <CheckCircle2 className="h-4 w-4 text-[#7ee3bc]" />
                    ) : (
                      <XCircle className="h-4 w-4 text-[#f3a8b2]" />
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
                        <XCircle className="h-4 w-4 text-[#f3a8b2]" />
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
                    className="btn-fate-mystic mt-3 w-full rounded-lg border border-[#d8ad4c]/45 bg-[#2a1f42] px-3 py-2 text-xs font-semibold text-[#f3e5c3]"
                  >
                    Missing {missing.kind === "gear" ? "artifact" : missing.name}: {where[missing.source]} →
                  </button>
                );
              })()}
              {check.items.some((i) => i.consumed) && (
                <p className="mt-2 text-[11px] text-[#cbbda2]">
                  Pills, herbs and wards are only used up if you succeed. Gear is only checked.
                </p>
              )}
            </section>

            <section className="dao-lacquer-card rounded-xl p-4 text-sm">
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

            <div className="mt-auto space-y-2 pb-1">
              <button
                type="button"
                disabled={!check.ready}
                onClick={() => {
                  setFrozen(checkBreakthrough(game));
                  setStage("buildup");
                }}
                className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-[#e8b954] bg-[#a46a10] px-4 py-3 text-base font-semibold text-[#fffaf0] disabled:cursor-not-allowed disabled:opacity-40 ${
                  check.ready ? "btn-breakthrough-ascend" : ""
                }`}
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
                  className="w-full py-2 text-xs text-[#cbbda2] underline-offset-2 hover:text-[#faf5ea] hover:underline"
                >
                  Let fate decide (skip the challenge, {BREAKTHROUGH_TUNING.skipPenalty}% chance)
                </button>
              )}
            </div>
          </div>
        )}

        {stage === "buildup" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
            <div className="relative flex h-44 w-44 items-center justify-center">
              {/* Outer spinning Bagua Qi Ring */}
              <svg
                viewBox="0 0 160 160"
                className="anim-wheel absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="80"
                  cy="80"
                  r="72"
                  fill="none"
                  stroke="#e8b954"
                  strokeWidth="2"
                  strokeDasharray="10 6"
                  opacity="0.75"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="56"
                  fill="none"
                  stroke="#7ee3bc"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  opacity="0.8"
                />
              </svg>
              {/* Serene SVG Daoist Cultivator & Lotus Formation (replaces emoji) */}
              <svg
                viewBox="0 0 96 96"
                className="anim-lotus-pulse relative z-10 h-24 w-24 drop-shadow-[0_0_16px_rgba(232,185,84,0.45)]"
                aria-hidden="true"
              >
                {/* Lotus Throne */}
                <path
                  d="M22 72 Q34 62 48 66 Q62 62 74 72 Q60 80 48 78 Q36 80 22 72 Z"
                  fill="#1b7a58"
                  stroke="#7ee3bc"
                  strokeWidth="1.5"
                />
                <path
                  d="M30 70 Q40 58 48 62 Q56 58 66 70"
                  fill="#299c72"
                  stroke="#e8b954"
                  strokeWidth="1.2"
                />
                {/* Cultivator Silhouette in Lotus Pose */}
                <circle cx="48" cy="30" r="8" fill="#faf5ea" stroke="#e8b954" strokeWidth="1.5" />
                <path
                  d="M44 21 Q48 16 52 21"
                  fill="none"
                  stroke="#e8b954"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M34 56 C36 42, 41 39, 48 39 C55 39, 60 42, 62 56 L66 64 C56 68, 40 68, 30 64 Z"
                  fill="#2a1f42"
                  stroke="#e8b954"
                  strokeWidth="1.6"
                />
                {/* Dantian Qi Core */}
                <circle cx="48" cy="53" r="4" fill="#e8b954" />
                <circle cx="48" cy="53" r="7.5" fill="none" stroke="#7ee3bc" strokeWidth="1.2" opacity="0.8" />
              </svg>
            </div>
            <div className="space-y-1.5">
              {BUILDUP_LINES.slice(0, buildLine + 1).map((line) => (
                <p key={line} className="anim-panel-enter text-sm text-[#e8d5b0]">
                  {line}
                </p>
              ))}
            </div>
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
          <div className="anim-panel-enter flex flex-1 flex-col gap-4">
            {outcome.success ? (
              <>
                <div className="pt-3 text-center">
                  <span className="inline-block rounded border border-[#36a67d]/50 bg-[#11241d] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#7ee3bc]">
                    Breakthrough Success
                  </span>
                  <h2
                    className="mt-2.5 text-3xl font-semibold text-[#e8b954]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {gains.realm.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#d9ceff]">{gains.realm.titlePrefix}</p>
                </div>
                <section className="dao-lacquer-card rounded-xl p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#cbbda2]">
                    Meridian Ascension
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
                <section className="rounded-xl border border-[#e8b954]/45 bg-[#e8b954]/10 p-4">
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
                <div className="pt-3 text-center">
                  <span className="inline-block rounded border border-[#c23b4a]/55 bg-[#2a131b] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#f3a8b2]">
                    Breakthrough Failed
                  </span>
                  <h2
                    className="mt-2.5 text-2xl font-semibold text-[#faf5ea]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Qi Backlash
                  </h2>
                  <p className="mt-1 text-sm text-[#cbbda2]">
                    You remain at {REALMS[outcome.fromRealmIndex]?.name}. Recover and try again.
                  </p>
                </div>
                <section className="rounded-xl border border-[#c23b4a]/45 bg-[#2a131b]/80 p-4 text-sm">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[#f3a8b2]">
                    Setback
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    <li>Qi reduced to {outcome.qiKeptPct}% of the maximum.</li>
                    <li>
                      Injured for {formatDuration(outcome.injuryMs)}: Qi gain is halved until you heal.
                    </li>
                    {check.items.some((i) => i.consumed) && <li>Your pills and wards were kept for the next attempt.</li>}
                  </ul>
                </section>
              </>
            )}
            <section className="dao-lacquer-inset rounded-xl p-3 text-xs text-[#cbbda2]">
              {perf?.skipped
                ? `You let fate decide. Final chance: ${outcome.chance}%.`
                : `Bolts withstood: ${perf?.blocked ?? 0}/${(perf?.blocked ?? 0) + (perf?.missed ?? 0)}. Final chance: ${outcome.chance}%.`}
            </section>
            <button
              type="button"
              onClick={onClose}
              className={`mt-auto min-h-[52px] w-full rounded-xl border px-4 py-3 text-base font-semibold ${
                outcome.success
                  ? "btn-cosmic-gold"
                  : "btn-cinnabar-sheen border-[#c23b4a] bg-[#9e2433] text-[#fff5f7]"
              }`}
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
