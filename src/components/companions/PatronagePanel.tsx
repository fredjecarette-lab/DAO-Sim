// Court patronage on a companion's page: her venture, the three funding tiers, and the scene
// each one opens.

import React, { useState } from "react";
import type { Companion, GameState } from "../../types/game";
import { PATRONAGE_RULES, canSponsor, nextPatronageCost, patronageTier, ventureFor } from "../../game/patronage";
import { Prose } from "../journal/FateLedger";
import { Button, Panel, ScrollHeader, cx } from "../ui";
import { WeddingFrame } from "./WeddingPages";
import { TapClamp } from "./shared";
import { useSleek } from "../../utils/uiStyle";

const fmt = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : `${Math.round(v / 1000)}K`);

export const PatronagePanel: React.FC<{ c: Companion; game: GameState; onFund: (id: string) => void }> = ({ c, game, onFund }) => {
  const [scene, setScene] = useState<number | null>(null);
  const sleek = useSleek();
  const v = ventureFor(c.id);
  if (!v) return null;
  const tier = patronageTier(game, c.id);
  const cost = nextPatronageCost(game, c.id);
  const eligible = canSponsor(c);
  const fund = () => {
    setScene(tier);
    onFund(c.id);
  };
  return (
    <Panel>
      <ScrollHeader title={`${c.gender === "male" ? "His" : "Her"} venture`} meta={`${tier}/3 funded`} />
      <div className="font-heading text-[16px] leading-snug text-ink">{v.name}</div>
      {sleek ? (
        <TapClamp lines={2} className="mt-1">
          <Prose text={v.pitch} />
        </TapClamp>
      ) : (
        <Prose text={v.pitch} className="mt-1" />
      )}
      <ol className="mt-2.5 space-y-1.5">
        {v.tiers.map((t, i) => {
          const done = i < tier;
          const next = i === tier;
          return (
            <li key={t.title} className={cx("flex items-start gap-2 text-[12px] leading-snug", !done && !next && "opacity-60")}>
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
                  {t.title}
                </button>
                <span className="block text-[11.5px] text-jade">{t.effectText}</span>
              </span>
              <span className="shrink-0 tabular-nums text-[11px] text-ink-3">{fmt(PATRONAGE_RULES.costs[i])}◆</span>
            </li>
          );
        })}
      </ol>
      {cost !== null && (
        <>
          <Button
            variant={sleek ? "ghost" : "gold"}
            block
            fx={sleek ? undefined : "shimmer"}
            className={cx("mt-3", sleek && "!text-gold")}
            disabled={!eligible || game.stones < cost}
            onClick={fund}
          >
            Fund {v.tiers[tier].title} · {fmt(cost)}◆
          </Button>
          {!eligible && (
            <p className="mt-1.5 text-[11.5px] text-ink-3">
              Needs {PATRONAGE_RULES.minAffection} {c.gender === "male" ? "Brotherhood" : "Affection"}
            </p>
          )}
        </>
      )}
      {/* Each funded tier plays as a full-screen scene (a story moment, like her tale and dream). */}
      {scene !== null && (
        <WeddingFrame c={c} stage="proposal" art={c.portraitUrl} glyph="業" title={v.tiers[scene].title} onClose={() => setScene(null)}>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gold">{v.name}</p>
          <Prose text={v.tiers[scene].scene} />
          <p className="mt-3 text-[12px] font-semibold text-jade">{v.tiers[scene].effectText} · this life</p>
        </WeddingFrame>
      )}
    </Panel>
  );
};
