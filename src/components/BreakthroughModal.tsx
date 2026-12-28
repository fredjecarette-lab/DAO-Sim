import React, { useEffect, useMemo, useState } from "react";
import { formatNum } from "../utils/formatNum";
import { createPortal } from "react-dom";
import { Check, X } from "lucide-react";
import { ArtSeal, Button, InkIcon, Seal, Stagger, motion } from "./ui";
import { GameState } from "../types/game";
import { REALMS } from "../data/gameData";
import {
  BREAKTHROUGH_TUNING,
  BreakthroughCheck,
  BreakthroughSource,
  checkBreakthrough,
  describeRealmGains,
  getBoltCount,
  BREAKTHROUGH_LINES,
} from "../data/breakthrough";
import type { BreakthroughOdds } from "../game/breakthroughOdds";
import { formatDuration } from "../data/timedActions";
import { MINIGAMES } from "./minigames/MinigameHost";
import { haptic } from "./minigames/haptics";
import { calculateEconomyRates, getAlignment } from "../data/gameData";
import {
  HeartOutcome,
  hasHeartDemon,
  heartOutcomeChance,
  prepareHeartDemon,
  rollHeartOutcome,
  tribulationFor,
} from "../data/cultivation/tribulations";
import { CULTIVATION_TUNING } from "../data/cultivation/tuning";
import { foundationGrade } from "../data/cultivation/bonuses";
import { layerLabel } from "../data/cultivation/layers";
import { BLESSINGS } from "../data/skills/inner";
import { getDish } from "../data/skills/recipes";
import { PILLS } from "../data/gameData";
import { SCROLL_RECIPES } from "../data/craftingData";
import { LIFE_SCROLL_RECIPES } from "../data/skills/gear";
import { formatQi, formatRate } from "./cultivation/format";
import { sceneText } from "./ui/SceneText";

export interface BreakthroughPerformance {
  blocked: number;
  missed: number;
  skipped: boolean;
  /** Phase 8: Heart Demon trial result (null = no trial this time). */
  heart?: HeartOutcome | null;
}

/** Breakthrough prep items the modal offers to use (only owned ones are shown). */
export type PrepItem = { kind: "pill" | "scroll" | "dish"; key: string };
const PREP_ITEMS: PrepItem[] = [
  { kind: "dish", key: "still_heart_tea" },
  { kind: "pill", key: "breakPill" },
  { kind: "pill", key: "foundationPill" },
  { kind: "pill", key: "tribulationPill" },
  { kind: "pill", key: "daoFruitPill" },
  { kind: "pill", key: "pantaoPill" },
  { kind: "pill", key: "frostMarrowPill" },
  { kind: "pill", key: "purifyPill" },
  { kind: "pill", key: "starPurifyPill" },
  { kind: "dish", key: "cleansing_broth" },
  { kind: "scroll", key: "breakTalisman" },
  { kind: "scroll", key: "thunderWard" },
  { kind: "scroll", key: "jianmuLadder" },
];

export interface BreakthroughOutcome {
  success: boolean;
  chance: number;
  fromRealmIndex: number;
  targetRealmIndex: number;
  injuryMs: number;
  qiKeptPct: number;
  /** Phase 8 extras for the result card. */
  heart?: HeartOutcome | null;
  coreGrade?: number;
  failLayer?: number;
  /** Share of the realm's Qi the failure cost, a flawless success, and the steadiness the next attempt gains. */
  qiLostPct?: number;
  flawless?: boolean;
  pityNext?: number;
}

interface BreakthroughModalProps {
  game: GameState;
  /** Success chance before the tribulation challenge, and what it is made of. */
  odds: BreakthroughOdds;
  onAttempt: (perf: BreakthroughPerformance) => BreakthroughOutcome | null;
  /** Opens the Sect building where a missing item is made. */
  onGoTo: (source: BreakthroughSource) => void;
  /** Use a prep item (pill / talisman / dish) without leaving the event. */
  onUsePrep: (item: PrepItem) => void;
  onClose: () => void;
}

type Stage = "requirements" | "heart" | "buildup" | "challenge" | "result";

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
  odds,
  onAttempt,
  onGoTo,
  onUsePrep,
  onClose,
}) => {
  const [stage, setStage] = useState<Stage>("requirements");
  // Escape and Android's back button close it before the attempt or once the result shows, never in the
  // middle of the attempt itself (the stability pass found back did nothing here).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (stage === "requirements" || stage === "result")) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, onClose]);
  const [buildLine, setBuildLine] = useState(0);
  const [outcome, setOutcome] = useState<BreakthroughOutcome | null>(null);
  const [perf, setPerf] = useState<BreakthroughPerformance | null>(null);
  const [before, setBefore] = useState<{ qiPerSec: number; tapQi: number; power: number } | null>(null);

  const [frozen, setFrozen] = useState<BreakthroughCheck | null>(null);
  const check = frozen ?? checkBreakthrough(game);
  const fromRealm = REALMS[check.targetRealmIndex - 1] ?? REALMS[0];
  // Unlocks named only once the tale has opened them (a story-led game).
  const gains = useMemo(
    () => describeRealmGains(check.targetRealmIndex - 1, check.targetRealmIndex, game),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [check.targetRealmIndex, game.storyLed, game.storyChapterIndex, game.storyBeatIndex, game.storyKept]
  );
  const bolts = getBoltCount(check.targetRealmIndex);
  // Phase 8: tribulation type, heart demon, cultivation modifiers.
  const trib = tribulationFor(check.targetRealmIndex, game.cultivation.roots);
  const TribGame = MINIGAMES[trib.minigame];
  const needsHeart =
    !check.isMaxRealm &&
    hasHeartDemon(check.targetRealmIndex) &&
    !game.cultivation.heartDemonsPassed.includes(check.targetRealmIndex);
  const rates = calculateEconomyRates(game);
  const cb = rates.cultivation;
  const heartScene = useMemo(() => {
    if (!needsHeart) return null;
    const close = [...game.companions]
      .filter((c) => c.recruited && c.affection >= 60)
      .sort((a, b) => b.affection - a.affection)[0];
    return prepareHeartDemon({
      alignment: getAlignment(game.righteous, game.demon).type,
      targetRealm: check.targetRealmIndex,
      name: game.protagonist.name,
      samsaraCount: game.samsaraCount,
      crushedCount: (game.destroyedRealms?.length ?? 0) + Object.values(game.realmStatus ?? {}).filter((x) => x === "dominated").length,
      daoHeart: cb.daoHeart,
      wardBonus: rates.lifeBonuses.heartWard,
      companion: close ? { id: close.id, name: close.name, affection: close.affection } : undefined,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needsHeart, check.targetRealmIndex, cb.daoHeart, rates.lifeBonuses.heartWard]);
  const [heart, setHeart] = useState<{ outcome: HeartOutcome; choice: number } | null>(null);
  const baseChance = odds.base;
  const grade = foundationGrade(cb.foundation);
  const modRows = [
    { label: `Foundation (${grade.name})`, value: cb.breakParts.foundation },
    { label: "Dao Heart", value: cb.breakParts.daoHeart },
    { label: "Pill toxicity", value: cb.breakParts.toxicity },
    { label: "Golden Core", value: cb.breakParts.core },
    { label: "Meridians, roots & mastery", value: cb.breakParts.channels + cb.breakParts.roots + cb.breakParts.mastery },
    { label: "Art, gear & rites", value: odds.standing },
    { label: "Pills & wards", value: odds.items },
    { label: "Past failures", value: odds.pity },
    { label: "Realm difficulty", value: -odds.difficulty },
  ].filter((r) => r.value !== 0);
  const prepOwned = PREP_ITEMS.map((it) => {
    const have =
      it.kind === "pill" ? game.pills[it.key as keyof typeof game.pills] ?? 0 : it.kind === "scroll" ? game.scrolls[it.key as keyof typeof game.scrolls] ?? 0 : game.lifeSkills.dishes[it.key] ?? 0;
    const name =
      it.kind === "pill"
        ? PILLS.find((p) => p.key === it.key)?.name
        : it.kind === "dish"
        ? getDish(it.key)?.name
        : [...SCROLL_RECIPES, ...LIFE_SCROLL_RECIPES].find((r) => r.key === it.key)?.name;
    // The offering takes from the same bag: how many it asks is shown beside what you hold.
    return { ...it, have, name: name ?? it.key, asked: check.items.find((i) => i.consumed && i.kind === it.kind && i.key === it.key)?.need ?? 0 };
  }).filter((it) => it.have > 0);
  const activeWards = [
    ...(game.lifeSkills.devotion > 0 ? game.lifeSkills.activeBlessings : [])
      .map((id) => BLESSINGS.find((b) => b.id === id))
      .filter((b): b is NonNullable<typeof b> => Boolean(b && (b.effects.breakBonus || b.effects.heartWard || b.effects.injuryReduce)))
      .map((b) => b.name),
    ...game.lifeSkills.buffs.filter((b) => b.endsAt > Date.now() && b.effects.heartWard).map((b) => b.label),
  ];
  const beginChallenge = () => {
    setFrozen(checkBreakthrough(game));
    setStage(needsHeart ? "heart" : "buildup");
  };

  useEffect(() => {
    if (stage !== "buildup") return;
    haptic.build(0.35);
    const timers = [
      window.setTimeout(() => { setBuildLine(1); haptic.build(0.65); }, 900),
      window.setTimeout(() => { setBuildLine(2); haptic.build(0.95); }, 1800),
      window.setTimeout(() => setStage("challenge"), 2800),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [stage]);

  const resolve = (p0: BreakthroughPerformance) => {
    const p = { ...p0, heart: p0.heart !== undefined ? p0.heart : heart?.outcome ?? null };
    setPerf(p);
    // Your own rates before the attempt, so the result shows what changed for you (as the Abode shows them), not
    // the realm's base numbers.
    setBefore({ qiPerSec: rates.qiPerSec, tapQi: rates.tapQi, power: rates.playerPower });
    const res = onAttempt(p);
    if (!res) {
      onClose();
      return;
    }
    haptic.breakthrough(res.success);
    setOutcome(res);
    setStage("result");
  };

  const missing = check.items.find((i) => !i.ok);
  const reqRows = [
    {
      key: "qi",
      ok: check.qiReady,
      label: "Peak layer, Qi full",
      value: `${formatQi(game.qi)} / ${formatQi(fromRealm.maxQi)}`,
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
      className="fixed inset-0 z-[75] flex flex-col text-[#f1eee6]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      style={{
        paddingTop: "var(--safe-top)",
        paddingBottom: "var(--safe-bottom)",
        background:
          "radial-gradient(90% 45% at 50% 0%, rgba(217,180,101,0.20) 0%, rgba(217,180,101,0) 70%), radial-gradient(80% 40% at 50% 100%, rgba(98,72,150,0.22) 0%, rgba(98,72,150,0) 70%), linear-gradient(180deg, #121317 0%, #18191e 50%, #0e0f12 100%)",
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
      {/* The dark backdrop covers the page first, then the content comes in (fading both at once
          showed the two screens' text through each other: a flicker). */}
      <header className="anim-after-backdrop relative z-10 mx-auto flex w-full max-w-md shrink-0 items-center gap-2.5 border-b border-gold/40 px-4 py-2">
        <Seal glyph="破" tone="vermilion" size={28} />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-heading text-[16px] font-bold text-[#f1eee6]">Breakthrough</p>
          <p className="truncate text-[11px] text-gold-2">{STAGE_SUB[stage]}</p>
        </div>
        {(stage === "requirements" || stage === "result") && (
          <button
            type="button"
            aria-label="Close breakthrough"
            onClick={onClose}
            className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-gold-2/40 text-[#f1eee6] hover:bg-white/5"
          >
            <InkIcon name="close" size={18} />
          </button>
        )}
      </header>

      <div className="anim-after-backdrop smooth-scroll relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col overflow-y-auto overscroll-contain px-4 pb-4 pt-3">
        {stage === "requirements" && (
          // Opens with the screen: the screen's own entrance is the motion (an unroll inside it played unseen).
          <div className="flex flex-1 flex-col gap-3 [&_.anim-unroll]:[animation:none]">
            <div className="py-2 text-center">
              <p className="text-[12px] font-medium text-[#b6b3aa]">{fromRealm.name}</p>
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
                    <span className="shrink-0 text-[12px] tabular-nums text-[#b6b3aa]">{r.value}</span>
                  </li>
                ))}
              </ul>
              {missing && (
                <button
                  type="button"
                  onClick={() => onGoTo(missing.source)}
                  className="pressable mt-2.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-gold-2/45 px-3 text-left text-[12.5px] font-semibold text-[#f1eee6] hover:bg-white/5"
                >
                  <span className="min-w-0">
                    <span className="block truncate">{WHERE[missing.source]}</span>
                    <span className="block truncate text-[11px] font-medium text-[#b6b3aa]">
                      Missing {missing.kind === "gear" ? "artifact" : missing.name}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-gold-2">›</span>
                </button>
              )}
              {check.items.some((i) => i.consumed) && (
                <p className="mt-2 text-[11px] leading-snug text-[#8f8c86]">
                  Used up only on success · gear is only checked
                </p>
              )}
            </DarkPanel>

            <DarkPanel>
              <div className="flex items-center justify-between">
                <span className="text-[13px] text-[#b6b3aa]">Base success chance</span>
                <span className="font-heading text-[22px] font-bold tabular-nums text-gold-2">{baseChance}%</span>
              </div>
              {baseChance > BREAKTHROUGH_TUNING.maxChance && (
                <p className="mt-1 text-[11.5px] leading-snug text-[#b6b3aa]">
                  Capped at {BREAKTHROUGH_TUNING.maxChance}% · {BREAKTHROUGH_TUNING.flawlessMargin} points past it:{" "}
                  <b className="text-gold-2">flawless</b> (+{BREAKTHROUGH_TUNING.flawlessInsight} Dao Insight)
                </p>
              )}
              {modRows.length > 0 && (
                <ul className="mt-1.5 grid grid-cols-1 gap-x-3 text-[12px] min-[380px]:grid-cols-2">
                  {modRows.map((r) => (
                    <li key={r.label} className="flex min-w-0 justify-between gap-2">
                      <span className="truncate text-[#8f8c86]">{r.label}</span>
                      <span className={`shrink-0 tabular-nums font-semibold ${r.value > 0 ? "text-[#8fd6b4]" : "text-[#f0a3a0]"}`}>
                        {r.value > 0 ? "+" : "−"}
                        {Math.abs(r.value)}%
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </DarkPanel>

            <DarkPanel>
              <DarkHeader title={trib.name} meta={`${bolts} strikes`} />
              <div className="flex items-start gap-2.5">
                <ArtSeal category="tribulations" id={trib.type} glyph={trib.glyph} tone="vermilion" size={30} />
                {/* What to do, then the stakes as one compact line (the guide holds the rest: the floor, the steadier next try). */}
                <div className="min-w-0 flex-1 text-[12px] leading-relaxed text-[#b6b3aa]">
                  <p>{trib.howTo}</p>
                  <p className="mt-0.5 tabular-nums">
                    <b className="text-[#8fd6b4]">+{BREAKTHROUGH_TUNING.perBoltBlocked}%</b> a strike · <b className="text-[#f0a3a0]">−{Math.abs(BREAKTHROUGH_TUNING.perBoltMissed)}%</b> a miss ·
                    failing: −{Math.round(BREAKTHROUGH_TUNING.failLossPct * 100)}% Qi, injured
                  </p>
                </div>
              </div>
              {needsHeart && (
                <p className="mt-2 flex items-start gap-2 border-t border-white/10 pt-2 text-[12px] leading-relaxed text-[#e3dfd4]">
                  <Seal glyph="魔" tone="muted" size={24} />
                  <span className="min-w-0 flex-1">
                    A <b>Heart Demon</b> waits · Dao Heart ({Math.round(cb.daoHeart)}) and staying true decide it · win{" "}
                    <b className="text-[#8fd6b4]">+{CULTIVATION_TUNING.heartDemonWin}%</b>, fall{" "}
                    <b className="text-[#f0a3a0]">−{Math.abs(CULTIVATION_TUNING.heartDemonFall)}%</b>
                  </span>
                </p>
              )}
            </DarkPanel>

            {(prepOwned.length > 0 || activeWards.length > 0) && (
              <DarkPanel>
                <DarkHeader title="Preparation" meta={trib.wardHint} />
                {activeWards.length > 0 && (
                  <p className="mb-1.5 text-[12px] text-[#8fd6b4]">Active: {activeWards.join(" · ")}</p>
                )}
                <ul className="divide-y divide-white/10">
                  {prepOwned.map((it) => (
                    <li key={`${it.kind}_${it.key}`} className="flex min-h-[44px] items-center justify-between gap-2 py-1 text-[13px]">
                      <span className="min-w-0 truncate">
                        {it.name} <span className="text-[#8f8c86]">×{formatNum(it.have)}{it.asked ? ` · offering ${it.asked}` : ""}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onUsePrep(it)}
                        className="pressable min-h-[40px] shrink-0 rounded-lg border border-gold-2/45 px-3 text-[12px] font-semibold text-[#f1eee6] hover:bg-white/5"
                      >
                        Use
                      </button>
                    </li>
                  ))}
                </ul>
                {cb.breakParts.toxicity < 0 && (
                  <p className="mt-1.5 text-[11px] leading-snug text-[#8f8c86]">
                    Pill toxicity {Math.round(game.cultivation.toxicity)} weakens pills and your chance · a purification pill or broth helps
                  </p>
                )}
              </DarkPanel>
            )}

            <div className="mt-auto space-y-1 pt-1">
              <Button
                variant="primary"
                size="lg"
                block
                disabled={!check.ready}
                fx="ascend"
                onClick={beginChallenge}
                icon={<InkIcon name="qi" size={20} />}
              >
                Begin Breakthrough
              </Button>
              {check.ready && (
                <button
                  type="button"
                  onClick={() => {
                    setFrozen(checkBreakthrough(game));
                    // Fate decides the heart demon too (cutting it with your will).
                    const sever = heartScene?.choices.find((c) => c.kind === "sever");
                    resolve({ blocked: 0, missed: 0, skipped: true, heart: sever ? rollHeartOutcome(sever.winChance) : null });
                  }}
                  className="pressable min-h-[44px] w-full text-[12.5px] font-semibold text-[#b6b3aa] underline-offset-2 hover:text-[#f1eee6] hover:underline"
                >
                  Let fate decide (skip, −{Math.abs(BREAKTHROUGH_TUNING.skipPenalty)}% chance)
                </button>
              )}
            </div>
          </div>
        )}

        {stage === "heart" && heartScene && (
          <div className="anim-unroll flex flex-1 flex-col gap-3">
            <div className="pt-2 text-center">
              <Seal glyph="魔" tone="muted" size={44} stamp="moment" label="Heart Demon" />
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f0a3a0]">Heart Demon Trial</p>
              <h2 className="mt-0.5 font-heading text-[22px] font-bold leading-tight text-gold-2">{heartScene.scene.title}</h2>
            </div>
            <DarkPanel>
              <p className="font-heading text-[14.5px] leading-relaxed text-[#e3dfd4]">{sceneText(heartScene.text, "text-[#bfb8a8]")}</p>
            </DarkPanel>
            {!heart ? (
              <ul className="space-y-2">
                {heartScene.choices.map((c, i) => (
                  <li key={c.label}>
                    <button
                      type="button"
                      onClick={() => {
                        const outcome = rollHeartOutcome(c.winChance);
                        if (outcome === "win") haptic.success();
                        else if (outcome === "fall") haptic.fail();
                        setHeart({ outcome, choice: i });
                      }}
                      className="pressable flex min-h-[52px] w-full items-center justify-between gap-2 rounded-lg border border-gold-2/45 bg-white/[0.03] px-3 py-2 text-left hover:bg-white/5"
                    >
                      <span className="min-w-0">
                        <span className="block text-[13.5px] font-semibold text-[#f1eee6]">{c.label}</span>
                        {c.hint && <span className="block text-[11.5px] text-[#8f8c86]">{c.hint}</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <>
                <DarkPanel>
                  <DarkHeader
                    title={heart.outcome === "win" ? "Your heart holds" : heart.outcome === "shaken" ? "Shaken, but standing" : "You stumble"}
                    meta={`${heartOutcomeChance(heart.outcome) > 0 ? "+" : ""}${heartOutcomeChance(heart.outcome)}% chance`}
                  />
                  <p className="text-[13px] leading-relaxed text-[#e3dfd4]">
                    {sceneText(heart.outcome === "win" ? heartScene.scene.win : heart.outcome === "shaken" ? heartScene.scene.shaken : heartScene.scene.fall, "text-[#bfb8a8]")}
                  </p>
                </DarkPanel>
                <Button variant="primary" size="lg" block className="mt-auto" onClick={() => setStage("buildup")}>
                  Face the {trib.name}
                </Button>
              </>
            )}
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
                <circle cx="48" cy="30" r="8" fill="#f8f7f3" stroke="#d9b465" strokeWidth="1.5" />
                <path d="M44 21 Q48 16 52 21" fill="none" stroke="#d9b465" strokeWidth="2" strokeLinecap="round" />
                <path d="M34 56 C36 42, 41 39, 48 39 C55 39, 60 42, 62 56 L66 64 C56 68, 40 68, 30 64 Z" fill="#25262d" stroke="#d9b465" strokeWidth="1.6" />
                <circle cx="48" cy="53" r="4" fill="#d9b465" />
                <circle cx="48" cy="53" r="7.5" fill="none" stroke="#8fd6b4" strokeWidth="1.2" opacity="0.8" />
              </svg>
            </div>
            <div className="space-y-1.5">
              {BUILDUP_LINES.slice(0, buildLine + 1).map((line) => (
                <p key={line} className="anim-stagger font-heading text-[15px] text-[#e3dfd4]">
                  {line}
                </p>
              ))}
            </div>
          </div>
        )}

        {stage === "challenge" && (
          <div className="flex flex-1 flex-col">
            <h2 className="mb-2 text-center font-heading text-[20px] font-bold text-gold-2">{trib.name}</h2>
            <div className="flex-1">
              <TribGame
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
                  <Seal glyph="成" tone="vermilion" size={68} stamp="moment" label="Breakthrough success" />
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#8fd6b4]">
                    {outcome.flawless ? `A flawless breakthrough · +${BREAKTHROUGH_TUNING.flawlessInsight} Dao Insight` : "Breakthrough success"}
                  </p>
                  <h2 className="anim-unroll mt-1 font-heading text-[28px] font-bold leading-tight text-gold-2">
                    {gains.realm.name}
                  </h2>
                  <p className="mt-0.5 text-[13px] text-[#b6b3aa]">{gains.realm.titlePrefix}</p>
                  {BREAKTHROUGH_LINES.success[outcome.fromRealmIndex + 1] && (
                    <p className="mt-2 max-w-[34ch] text-[13px] italic leading-relaxed text-[#d8d2c4]">
                      {BREAKTHROUGH_LINES.success[outcome.fromRealmIndex + 1]}
                    </p>
                  )}
                </div>
                <DarkPanel>
                  <DarkHeader title="Meridians widened" />
                  <Stagger as="ul" className="divide-y divide-white/10">
                    {(before
                      ? [
                          gains.stats[0],
                          { label: "Qi per meditation", from: before.tapQi, to: rates.tapQi },
                          { label: "Passive Qi/s", from: before.qiPerSec, to: rates.qiPerSec },
                          { label: "Power", from: before.power, to: rates.playerPower },
                        ]
                      : gains.stats
                    ).map((st) => (
                      <li key={st.label} className="flex min-h-[36px] items-center justify-between gap-2 py-1 text-[13px]">
                        <span className="text-[#e3dfd4]">{st.label}</span>
                        <span className="tabular-nums">
                          <span className="text-[#8f8c86]">{st.label.includes("/s") ? formatRate(st.from) : formatQi(st.from)}</span>
                          <span className="mx-1.5 text-gold-2">→</span>
                          <span className="font-bold text-[#8fd6b4]">{st.label.includes("/s") ? formatRate(st.to) : formatQi(st.to)}</span>
                        </span>
                      </li>
                    ))}
                  </Stagger>
                </DarkPanel>
                {(outcome.coreGrade ?? 0) > 0 && (
                  <DarkPanel>
                    <DarkHeader title="Golden Core condensed" meta={`Grade ${outcome.coreGrade}/9`} />
                    <p className="text-[12.5px] leading-relaxed text-[#e3dfd4]">
                      +{Math.round((outcome.coreGrade ?? 0) * CULTIVATION_TUNING.coreGradeQi * 100)}% Qi and Power · +{outcome.coreGrade}% on every breakthrough to come
                    </p>
                  </DarkPanel>
                )}
                {gains.unlocks.length > 0 && (
                <DarkPanel>
                  <DarkHeader title="Newly unlocked" />
                  <Stagger as="ul" className="space-y-1.5 text-[13px] text-[#f1eee6]">
                    {gains.unlocks.map((u) => (
                      <li key={u} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-2" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </Stagger>
                </DarkPanel>
                )}
              </>
            ) : (
              <>
                <div className="flex flex-col items-center pt-3 text-center">
                  <Seal glyph="敗" tone="muted" size={56} stamp="moment" label="Breakthrough failed" />
                  <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f0a3a0]">Breakthrough failed</p>
                  <h2 className="mt-1 font-heading text-[24px] font-bold text-[#f1eee6]">Qi Backlash</h2>
                  <p className="mt-0.5 text-[13px] text-[#b6b3aa]">
                    Still at {REALMS[outcome.fromRealmIndex]?.name}
                  </p>
                  <p className="mt-2 max-w-[34ch] text-[13px] italic leading-relaxed text-[#d8d2c4]">
                    {perf?.heart && perf.heart !== "win"
                      ? BREAKTHROUGH_LINES.heartDemon
                      : BREAKTHROUGH_LINES.failure[outcome.fromRealmIndex % BREAKTHROUGH_LINES.failure.length]}
                  </p>
                </div>
                <DarkPanel>
                  <DarkHeader title="Setback" />
                  <ul className="space-y-1.5 text-[13px]">
                    <li>
                      {outcome.qiLostPct !== undefined
                        ? `You lose ${outcome.qiLostPct}% of the realm’s Qi.`
                        : `Your cultivation falls back to ${layerLabel(outcome.failLayer ?? CULTIVATION_TUNING.failLayer)}.`}
                    </li>
                    {outcome.pityNext ? <li>+{outcome.pityNext}% on your next attempt</li> : null}
                    <li>Injured {formatDuration(outcome.injuryMs)} · Qi gain halved</li>
                    {check.items.some((i) => i.consumed) && <li>Pills and wards kept</li>}
                  </ul>
                </DarkPanel>
              </>
            )}
            <p className="text-center text-[12px] tabular-nums text-[#8f8c86]">
              {perf?.skipped
                ? `You let fate decide · final chance ${outcome.chance}%`
                : `Strikes withstood ${perf?.blocked ?? 0}/${(perf?.blocked ?? 0) + (perf?.missed ?? 0)}${
                    perf?.heart ? ` · heart demon: ${perf.heart === "win" ? "conquered" : perf.heart}` : ""
                  } · final chance ${outcome.chance}%`}
            </p>
            <Button
              variant={outcome.success ? "gold" : "primary"}
              size="lg"
              block
              className="mt-auto"
              fx={outcome.success ? "shimmer" : undefined}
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
  heart: "Face what lives in your heart",
  buildup: "Gathering heaven and earth…",
  challenge: "Withstand the tribulation",
  result: "The heavens have answered",
};

const WHERE: Record<BreakthroughSource, string> = {
  alchemy: "Brew · Alchemy Hall",
  farm: "Grow · Herb Terrace",
  scrolls: "Scribe · Talisman Workshop",
  forge: "Forge · Artifact Forge",
};

/** Lacquer card with a gold inner thread: the dark twin of the paper Panel. */
const DarkPanel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <section className="anim-unroll relative rounded-lg bg-[linear-gradient(#25262d,#18191e)] p-3.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.7)]">
    <span aria-hidden="true" className="pointer-events-none absolute inset-1 rounded-[5px] border border-gold/45" />
    <div className="relative">{children}</div>
  </section>
);

const DarkHeader: React.FC<{ title: string; meta?: string }> = ({ title, meta }) => (
  <div className="mb-1.5 flex items-baseline justify-between gap-2">
    <h3 className="font-heading text-[15px] font-bold text-gold-2">{title}</h3>
    {meta && <span className="text-[11.5px] font-semibold tabular-nums text-[#b6b3aa]">{meta}</span>}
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
