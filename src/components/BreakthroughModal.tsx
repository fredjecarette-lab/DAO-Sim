import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Check, X } from "lucide-react";
import { Button, InkIcon, Seal, Stagger, motion } from "./ui";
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

  const missing = check.items.find((i) => !i.ok);
  const reqRows = [
    {
      key: "qi",
      ok: check.qiReady,
      label: "Qi full",
      value: `${Math.floor(game.qi).toLocaleString()} / ${fromRealm.maxQi.toLocaleString()}`,
    },
    ...check.items.map((it) => ({
      key: `${it.kind}_${it.key}`,
      ok: it.ok,
      label: it.kind === "gear" ? it.name : `${it.name} ×${it.need}`,
      value: it.kind === "gear" ? (it.have > 0 ? `best T${it.have}` : "none") : `have ${it.have}`,
    })),
  ];

  // Portalled to <body>: always above the shell, whatever renders it.
  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Breakthrough"
      className="fixed inset-0 z-[75] flex flex-col text-[#f3e6c8]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22 }}
      style={{
        paddingTop: "var(--safe-top)",
        paddingBottom: "var(--safe-bottom)",
        background:
          "radial-gradient(90% 45% at 50% 0%, rgba(217,180,101,0.20) 0%, rgba(217,180,101,0) 70%), radial-gradient(80% 40% at 50% 100%, rgba(98,72,150,0.22) 0%, rgba(98,72,150,0) 70%), linear-gradient(180deg, #17110d 0%, #1f1712 50%, #120d0a 100%)",
      }}
    >
      {/* Faint tribulation array watermark */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="anim-bagua-spin pointer-events-none fixed left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
      >
        <circle cx="200" cy="200" r="180" fill="none" stroke="#d9b465" strokeWidth="1.2" strokeDasharray="8 6" />
        <polygon points="200,28 368,295 32,295" fill="none" stroke="#d9b465" strokeWidth="1.2" />
        <polygon points="200,372 368,105 32,105" fill="none" stroke="#4fa584" strokeWidth="1" />
      </svg>

      {/* Lacquer header */}
      <header className="relative z-10 mx-auto flex w-full max-w-md shrink-0 items-center gap-2.5 border-b border-gold/40 px-4 py-2">
        <Seal glyph="破" tone="vermilion" size={28} />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-heading text-[16px] font-bold text-[#f3e6c8]">Realm Breakthrough</p>
          <p className="truncate text-[11px] text-gold-2">{STAGE_SUB[stage]}</p>
        </div>
        {(stage === "requirements" || stage === "result") && (
          <button
            type="button"
            aria-label="Close breakthrough"
            onClick={onClose}
            className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-gold-2/40 text-[#f3e6c8] hover:bg-white/5"
          >
            <InkIcon name="close" size={18} />
          </button>
        )}
      </header>

      <div className="smooth-scroll relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col overflow-y-auto overscroll-contain px-4 pb-4 pt-3">
        {stage === "requirements" && (
          <div className="anim-unroll flex flex-1 flex-col gap-3">
            <div className="py-2 text-center">
              <p className="text-[12px] font-medium text-[#bfae8e]">{fromRealm.name}</p>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="mx-auto my-1 h-5 w-5 text-gold-2">
                <path d="M12 4v15M6.5 13.5 12 19l5.5-5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h2 className="font-heading text-[26px] font-bold leading-tight text-gold-2">
                {check.isMaxRealm ? "Peak Realm" : gains.realm.name}
              </h2>
            </div>

            <DarkPanel>
              <DarkHeader title="Offerings" meta={`${reqRows.filter((r) => r.ok).length} / ${reqRows.length} ready`} />
              <ul className="divide-y divide-white/10">
                {reqRows.map((r) => (
                  <li key={r.key} className="flex min-h-[40px] items-center justify-between gap-2 py-1.5 text-[13px]">
                    <span className="flex min-w-0 items-center gap-2">
                      <ReqMark ok={r.ok} />
                      <span className="truncate">{r.label}</span>
                    </span>
                    <span className="shrink-0 text-[12px] tabular-nums text-[#bfae8e]">{r.value}</span>
                  </li>
                ))}
              </ul>
              {missing && (
                <button
                  type="button"
                  onClick={() => onGoTo(missing.source)}
                  className="pressable mt-2.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-gold-2/45 px-3 text-left text-[12.5px] font-semibold text-[#f3e6c8] hover:bg-white/5"
                >
                  <span className="min-w-0">
                    <span className="block truncate">{WHERE[missing.source]}</span>
                    <span className="block truncate text-[11px] font-medium text-[#bfae8e]">
                      Missing {missing.kind === "gear" ? "artifact" : missing.name}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-gold-2">›</span>
                </button>
              )}
              {check.items.some((i) => i.consumed) && (
                <p className="mt-2 text-[11px] leading-snug text-[#9d8d70]">
                  Pills, herbs and wards are used up only on success. Gear is only checked.
                </p>
              )}
            </DarkPanel>

            <DarkPanel>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#bfae8e]">Base success chance</span>
                <span className="font-heading text-[22px] font-bold tabular-nums text-gold-2">{baseChance}%</span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[#bfae8e]">
                Hold through {bolts} lightning bolts: each block <b className="text-[#8fd6b4]">+{BREAKTHROUGH_TUNING.perBoltBlocked}%</b>,
                each hit <b className="text-[#f0a3a0]">−{Math.abs(BREAKTHROUGH_TUNING.perBoltMissed)}%</b>. A failure keeps{" "}
                {Math.round(BREAKTHROUGH_TUNING.failQiKeep * 100)}% of your Qi and injures you for a while.
              </p>
            </DarkPanel>

            <div className="mt-auto space-y-1 pt-1">
              <Button
                variant="primary"
                size="lg"
                block
                disabled={!check.ready}
                onClick={() => {
                  setFrozen(checkBreakthrough(game));
                  setStage("buildup");
                }}
                icon={<InkIcon name="qi" size={20} />}
              >
                Begin Breakthrough
              </Button>
              {check.ready && (
                <button
                  type="button"
                  onClick={() => {
                    setFrozen(checkBreakthrough(game));
                    resolve({ blocked: 0, missed: 0, skipped: true });
                  }}
                  className="pressable min-h-[44px] w-full text-[12.5px] font-semibold text-[#bfae8e] underline-offset-2 hover:text-[#f3e6c8] hover:underline"
                >
                  Let fate decide (skip, {BREAKTHROUGH_TUNING.skipPenalty}% chance)
                </button>
              )}
            </div>
          </div>
        )}

        {stage === "buildup" && (
          <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
            <div className="relative flex h-44 w-44 items-center justify-center">
              <svg viewBox="0 0 160 160" className="anim-wheel absolute inset-0 h-full w-full" aria-hidden="true">
                <circle cx="80" cy="80" r="72" fill="none" stroke="#d9b465" strokeWidth="2" strokeDasharray="10 6" opacity="0.75" />
                <circle cx="80" cy="80" r="56" fill="none" stroke="#4fa584" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.8" />
              </svg>
              <svg
                viewBox="0 0 96 96"
                className="anim-lotus-pulse relative z-10 h-24 w-24 drop-shadow-[0_0_16px_rgba(217,180,101,0.45)]"
                aria-hidden="true"
              >
                <path d="M22 72 Q34 62 48 66 Q62 62 74 72 Q60 80 48 78 Q36 80 22 72 Z" fill="#2f7d62" stroke="#8fd6b4" strokeWidth="1.5" />
                <path d="M30 70 Q40 58 48 62 Q56 58 66 70" fill="#4fa584" stroke="#d9b465" strokeWidth="1.2" />
                <circle cx="48" cy="30" r="8" fill="#f6edd9" stroke="#d9b465" strokeWidth="1.5" />
                <path d="M44 21 Q48 16 52 21" fill="none" stroke="#d9b465" strokeWidth="2" strokeLinecap="round" />
                <path d="M34 56 C36 42, 41 39, 48 39 C55 39, 60 42, 62 56 L66 64 C56 68, 40 68, 30 64 Z" fill="#3a2a1f" stroke="#d9b465" strokeWidth="1.6" />
                <circle cx="48" cy="53" r="4" fill="#d9b465" />
                <circle cx="48" cy="53" r="7.5" fill="none" stroke="#8fd6b4" strokeWidth="1.2" opacity="0.8" />
              </svg>
            </div>
            <div className="space-y-1.5">
              {BUILDUP_LINES.slice(0, buildLine + 1).map((line) => (
                <p key={line} className="anim-stagger font-heading text-[15px] text-[#e8d5b0]">
                  {line}
                </p>
              ))}
            </div>
          </div>
        )}

        {stage === "challenge" && (
          <div className="flex flex-1 flex-col">
            <h2 className="mb-2 text-center font-heading text-[20px] font-bold text-gold-2">Heavenly Tribulation</h2>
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
          <div className="flex flex-1 flex-col gap-3">
            {outcome.success ? (
              <>
                <div className="flex flex-col items-center pt-3 text-center">
                  <Seal glyph="成" tone="vermilion" size={68} stamp label="Breakthrough success" />
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8fd6b4]">Breakthrough success</p>
                  <h2 className="anim-unroll mt-1 font-heading text-[28px] font-bold leading-tight text-gold-2">
                    {gains.realm.name}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#bfae8e]">{gains.realm.titlePrefix}</p>
                </div>
                <DarkPanel>
                  <DarkHeader title="Meridians widened" />
                  <Stagger as="ul" className="divide-y divide-white/10">
                    {gains.stats.map((st) => (
                      <li key={st.label} className="flex min-h-[36px] items-center justify-between gap-2 py-1 text-[13px]">
                        <span className="text-[#e8d5b0]">{st.label}</span>
                        <span className="tabular-nums">
                          <span className="text-[#9d8d70]">{st.from.toLocaleString()}</span>
                          <span className="mx-1.5 text-gold-2">→</span>
                          <span className="font-bold text-[#8fd6b4]">{st.to.toLocaleString()}</span>
                        </span>
                      </li>
                    ))}
                  </Stagger>
                </DarkPanel>
                <DarkPanel>
                  <DarkHeader title="Newly unlocked" />
                  <Stagger as="ul" className="space-y-1.5 text-[13px] text-[#f3e6c8]">
                    {gains.unlocks.map((u) => (
                      <li key={u} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-2" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </Stagger>
                </DarkPanel>
              </>
            ) : (
              <>
                <div className="flex flex-col items-center pt-3 text-center">
                  <Seal glyph="敗" tone="muted" size={56} stamp label="Breakthrough failed" />
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f0a3a0]">Breakthrough failed</p>
                  <h2 className="mt-1 font-heading text-[24px] font-bold text-[#f3e6c8]">Qi Backlash</h2>
                  <p className="mt-0.5 text-[13px] text-[#bfae8e]">
                    You remain at {REALMS[outcome.fromRealmIndex]?.name}. Recover and try again.
                  </p>
                </div>
                <DarkPanel>
                  <DarkHeader title="Setback" />
                  <ul className="space-y-1.5 text-[13px]">
                    <li>Qi reduced to {outcome.qiKeptPct}% of the maximum.</li>
                    <li>Injured for {formatDuration(outcome.injuryMs)}: Qi gain is halved until you heal.</li>
                    {check.items.some((i) => i.consumed) && <li>Your pills and wards were kept for the next attempt.</li>}
                  </ul>
                </DarkPanel>
              </>
            )}
            <p className="text-center text-[12px] tabular-nums text-[#9d8d70]">
              {perf?.skipped
                ? `You let fate decide · final chance ${outcome.chance}%`
                : `Bolts withstood ${perf?.blocked ?? 0}/${(perf?.blocked ?? 0) + (perf?.missed ?? 0)} · final chance ${outcome.chance}%`}
            </p>
            <Button
              variant={outcome.success ? "gold" : "primary"}
              size="lg"
              block
              className="mt-auto"
              onClick={onClose}
            >
              Continue
            </Button>
          </div>
        )}
      </div>
    </motion.div>,
    document.body
  );
};

const STAGE_SUB: Record<Stage, string> = {
  requirements: "Prepare your offerings",
  buildup: "Gathering heaven and earth…",
  challenge: "Hold to shield as each bolt lands",
  result: "The heavens have answered",
};

const WHERE: Record<BreakthroughSource, string> = {
  alchemy: "Brew it in the Alchemy Hall",
  farm: "Grow it in the Garden",
  scrolls: "Scribe it in the Talisman Workshop",
  forge: "Forge and equip gear at the Forge",
};

/** Lacquer card with a gold inner thread: the dark twin of the paper Panel. */
const DarkPanel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <section className="anim-unroll relative rounded-lg bg-[linear-gradient(#2c2018,#1f1712)] p-3.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.7)]">
    <span aria-hidden="true" className="pointer-events-none absolute inset-1 rounded-[5px] border border-gold/45" />
    <div className="relative">{children}</div>
  </section>
);

const DarkHeader: React.FC<{ title: string; meta?: string }> = ({ title, meta }) => (
  <div className="mb-1.5 flex items-baseline justify-between gap-2">
    <h3 className="font-heading text-[15px] font-bold text-gold-2">{title}</h3>
    {meta && <span className="text-[11.5px] font-semibold tabular-nums text-[#bfae8e]">{meta}</span>}
  </div>
);

const ReqMark: React.FC<{ ok: boolean }> = ({ ok }) => (
  <span
    aria-label={ok ? "ready" : "missing"}
    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${ok ? "bg-jade text-white" : "border border-[#f0a3a0]/60 text-[#f0a3a0]"}`}
  >
    {ok ? <Check className="h-3 w-3" strokeWidth={3} /> : <X className="h-3 w-3" strokeWidth={3} />}
  </span>
);
