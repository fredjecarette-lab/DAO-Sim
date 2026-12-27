// Court patronage on a companion's page: her venture, the three funding tiers, the trouble between them, what it
// sends back and its keepsake. Each funded tier plays as a full-screen scene (VentureScenes.tsx).

import React, { useState } from "react";
import type { Companion, GameState } from "../../types/game";
import type { TroubleChoice } from "../../types/patronage";
import {
  PATRONAGE_RULES,
  troubleExtraText,
  canSponsor,
  nextPatronageCost,
  patronageTier,
  troubleAnswer,
  troubleBlocks,
  troubleOpen,
  ventureFor,
  ventureStory,
} from "../../game/patronage";
import { deliveryLine, nextDeliveryAt, waitingDeliveries } from "../../game/ventureReturns";
import { Prose } from "../journal/FateLedger";
import { Button, Panel, ScrollHeader, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { TapClamp } from "./shared";
import { useSleek } from "../../utils/uiStyle";
import { TierScene, TroubleScene, ventureArt, ventureArtStyle } from "./VentureScenes";

export const fmtStones = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : `${Math.round(v / 1000)}K`);
const inHours = (ms: number) => {
  const h = Math.max(0, ms - Date.now()) / 3600000;
  return h < 1 ? `${Math.max(1, Math.round(h * 60))}m` : `${Math.round(h)}h`;
};

export const PatronagePanel: React.FC<{
  c: Companion;
  game: GameState;
  onFund: (id: string, answer?: TroubleChoice) => void;
  /** The Ventures ledger, which collects what waits (its Deliveries). */
  onOpenVentures?: () => void;
}> = ({ c, game, onFund, onOpenVentures }) => {
  const [scene, setScene] = useState<number | null>(null);
  const [troubleOpenView, setTroubleOpenView] = useState(false);
  const sleek = useSleek();
  const v = ventureFor(c.id);
  if (!v) return null;
  const tier = patronageTier(game, c.id);
  const cost = nextPatronageCost(game, c.id);
  const eligible = canSponsor(c);
  const vs = game.ventures?.[c.id];
  const trouble = vs?.trouble;
  const story = ventureStory(c.id);
  const answer = troubleAnswer(game, c.id);
  const blocked = troubleBlocks(game, c.id);
  const isOpen = troubleOpen(game, c.id);
  const art = ventureArt(c.id, "mid");
  const next = nextDeliveryAt(game, c.id);
  const waiting = waitingDeliveries(game, c.id);
  const fund = () => {
    setScene(tier);
    onFund(c.id);
  };
  return (
    <Panel id="venture-panel" className="scroll-mt-20">
      <ScrollHeader title={`${c.gender === "male" ? "His" : "Her"} venture`} meta={`${tier}/3 funded`} />
      {art && (
        <div className="-mx-4 -mt-1 mb-3 aspect-[16/9] overflow-hidden">
          <DaoImg src={art} alt={v.name} className="h-full w-full object-cover" style={ventureArtStyle(c.id, tier)} />
        </div>
      )}
      <div className="font-heading text-[16px] leading-snug text-ink">{v.name}</div>
      {sleek ? (
        <TapClamp lines={2} className="mt-1">
          <Prose text={v.pitch} />
        </TapClamp>
      ) : (
        <Prose text={v.pitch} className="mt-1" />
      )}
      <ol className="mt-3 space-y-1.5">
        {v.tiers.map((t, i) => {
          const done = i < tier;
          const nextTier = i === tier;
          return (
            <li key={t.title} className={cx("flex items-start gap-2 text-[12px] leading-snug", !done && !nextTier && "opacity-60")}>
              <span
                className={cx(
                  "mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10.5px] font-bold",
                  done ? "bg-jade text-white" : "border border-ink/25 text-ink-3"
                )}
              >
                {done ? "✓" : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <button
                  type="button"
                  disabled={!done}
                  onClick={() => setScene(i)}
                  className={cx("text-left font-semibold text-ink", done && "underline decoration-gold/50 underline-offset-2")}
                >
                  {i === 2 ? `${t.title} · grand opening` : t.title}
                </button>
                <span className="block text-[11.5px] text-jade">
                  {t.effectText}
                  {i === 2 && ` · ${v.special.name}: ${v.special.effectText}`}
                </span>
              </span>
              <span className="shrink-0 tabular-nums text-[11px] text-ink-3">{fmtStones(PATRONAGE_RULES.costs[i])}◆</span>
            </li>
          );
        })}
      </ol>

      {/* The story between the tiers: on its way, waiting for your answer, or how you answered. */}
      {story && trouble && (
        <div className={cx("mt-3 rounded-lg p-2.5 text-[12px] leading-snug", isOpen ? "bg-vermilion/10" : "bg-paper-4")}>
          {answer ? (
            <button type="button" onClick={() => setTroubleOpenView(true)} className="w-full text-left">
              <span className="font-semibold text-ink">{answer.memory}</span>
              <span className="block text-[11.5px] text-jade">{troubleExtraText(answer.kind, c.gender === "male")}</span>
            </button>
          ) : isOpen ? (
            <div className="flex items-center gap-2">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-vermilion">{story.trouble.title}</span>
                <span className="block text-[11.5px] text-ink-3">{story.trouble.rival}</span>
              </span>
              <Button variant="primary" size="sm" onClick={() => setTroubleOpenView(true)}>
                Face it
              </Button>
            </div>
          ) : (
            // Past its hour but behind another venture's trouble: nothing is asked of you yet, and the next round is open.
            <span className="text-ink-3">{blocked ? `Settling in · ${inHours(trouble.dueAt)}` : "Quiet for now"}</span>
          )}
        </div>
      )}

      {/* What it sends back. */}
      {tier > 0 && (
        <div className="mt-3 flex items-center gap-2">
          <p className="min-w-0 flex-1 text-[11.5px] leading-snug text-ink-3">
            <span className="font-semibold text-ink-2">Sends</span> {deliveryLine(v, tier, answer?.kind === "pay")}
            {" · "}
            {waiting >= PATRONAGE_RULES.maxWaiting ? (
              <span className="font-semibold text-vermilion">storeroom full</span>
            ) : (
              `every ${PATRONAGE_RULES.returnEveryHours}h${next ? ` · next ${inHours(next)}` : ""}${waiting ? ` · ${waiting} waiting` : ""}`
            )}
          </p>
          {waiting > 0 && onOpenVentures && (
            <Button variant="ghost" size="sm" className="shrink-0 !text-vermilion" onClick={onOpenVentures}>
              Collect ›
            </Button>
          )}
        </div>
      )}
      {tier === 0 && <p className="mt-3 text-[11.5px] text-ink-3">Once funded: {deliveryLine(v, 1)} every {PATRONAGE_RULES.returnEveryHours}h</p>}

      {cost !== null && (
        <>
          <Button
            variant={sleek ? "ghost" : "gold"}
            block
            fx={sleek ? undefined : "shimmer"}
            className={cx("mt-3", sleek && "!text-gold")}
            disabled={!eligible || game.stones < cost || blocked}
            onClick={fund}
          >
            Fund {v.tiers[tier].title} · {fmtStones(cost)}◆
          </Button>
          {!eligible && (
            <p className="mt-1.5 text-[11.5px] text-ink-3">
              Needs {PATRONAGE_RULES.minAffection} {c.gender === "male" ? "Brotherhood" : "Affection"}
            </p>
          )}
        </>
      )}
      {scene !== null && <TierScene c={c} game={game} tier={scene} onClose={() => setScene(null)} />}
      {troubleOpenView && (
        <TroubleScene c={c} game={game} onAnswer={(id, k) => onFund(id, k)} onClose={() => setTroubleOpenView(false)} />
      )}
    </Panel>
  );
};
