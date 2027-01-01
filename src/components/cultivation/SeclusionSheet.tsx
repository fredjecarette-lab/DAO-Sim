import React, { useMemo, useState } from "react";
import type { GameState, ScrollKey } from "../../types/game";
import { CULTIVATION_TUNING as T } from "../../data/cultivation/tuning";
import { SCROLL_RECIPES } from "../../data/craftingData";
import { calculateEconomyRates } from "../../data/gameData";
import { guardCandidates, seclusionBlock, seclusionMult, recentSeclusionHours, seclusionRisk } from "../../game/cultivationEngine";
import { Button, Chip, InkIcon, Seal, Sheet, SmoothCollapse, cx } from "../ui";
import { Portrait } from "../companions/shared";
import { formatQi } from "./format";
import { skipWhileClosed } from "../../utils/closedSheet";

interface SeclusionSheetProps {
  open: boolean;
  onClose: () => void;
  game: GameState;
  onStart: (hours: number, guardId: string | undefined, wards: string[]) => void;
}

const HOURS = [1, 2, 3, 4, 5, 6, 7, 8];
/** Faces to a row; the first row (with nobody) shows by itself. */
const GUARDS_SHOWN = 4;

/** Closed-door Seclusion: pick 1–8 hours, wards and a guard; see the multiplier and the risk. */
const SeclusionSheetView: React.FC<SeclusionSheetProps> = ({ open, onClose, game, onStart }) => {
  const [hours, setHours] = useState(8);
  const [guardId, setGuardId] = useState<string | undefined>(undefined);
  const [wards, setWards] = useState<string[]>([]);
  const [showAllGuards, setShowAllGuards] = useState(false);
  const [showRisk, setShowRisk] = useState(false);
  // The guard's risk cut grows with affection: the closest first, each with what she takes off.
  const guards = [...guardCandidates(game)].sort((a, b) => b.affection - a.affection);
  const topGuards = guards.slice(0, GUARDS_SHOWN);
  const moreGuards = guards.slice(GUARDS_SHOWN);
  const face = (c: (typeof guards)[number] | undefined) => {
    const on = guardId === c?.id;
    return (
      <button key={c?.id ?? "none"} type="button" aria-pressed={on} onClick={() => setGuardId(c?.id)} className="pressable flex min-w-0 flex-col items-center gap-1 py-1">
        <span className={cx("rounded-full p-[2px] ring-1", on ? "ring-2 ring-gold" : "ring-ink/15")}>
          {c ? <Portrait c={c} round className="h-11 w-11" /> : <span className="grid h-11 w-11 place-items-center rounded-full bg-paper-4 text-[15px] text-ink-3">·</span>}
        </span>
        <span className={cx("max-w-full truncate text-[11px] leading-tight", on ? "font-bold text-ink" : "text-ink-2")}>{c ? c.name.split(" ").pop() : "Nobody"}</span>
        <span className="text-[11px] leading-none tabular-nums text-jade">{c ? `−${((T.guardRisk + c.affection * T.guardRiskPerAffection) * 100).toFixed(1)}%` : "\u00a0"}</span>
      </button>
    );
  };
  const ownedWards = T.wardItems.filter((w) => (game.scrolls[w.key as ScrollKey] ?? 0) > 0);
  const risk = useMemo(() => seclusionRisk(game, hours, guardId, wards), [game, hours, guardId, wards]);
  const rates = calculateEconomyRates(game);
  const mult = seclusionMult(hours, game);
  const estQi = rates.qiPerSec * hours * 3600 * mult;
  const block = seclusionBlock(game);
  const toggleWard = (k: string) => setWards((w) => (w.includes(k) ? w.filter((x) => x !== k) : [...w, k]));

  const riskRows: [string, number][] = (
    [
      ["Length", risk.parts.base],
      ["Dao Heart", risk.parts.daoHeart],
      ["Meditation level", risk.parts.meditation],
      ["Foundation", risk.parts.foundation],
      ["Earth root", risk.parts.roots],
      ["Meridians", risk.parts.channels],
      ["Wards", risk.parts.wards],
      ["Guard", risk.parts.guard],
      ["Dao Tree", risk.parts.daoTree],
    ] as [string, number][]
  ).filter(([, v]) => Math.abs(v) >= 0.001);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Seclusion"
      subtitle="Runs offline too"
      leading={<Seal glyph="閉" tone="vermilion" size={30} />}
      footer={
        <Button
          variant="primary"
          size="lg"
          block
          disabled={Boolean(block)}
          onClick={() => {
            onStart(hours, guardId, wards);
            onClose();
          }}
        >
          {block === "combat"
            ? "In battle"
            : block === "travel"
            ? "Travelling"
            : block === "realm"
            ? "Needs Qi Condensation"
            : `Enter seclusion · ${hours}h`}
        </Button>
      }
    >
      <div className="space-y-4">
        <section>
          <div role="group" aria-label="Hours" className="grid grid-cols-8 rounded-full bg-paper-4 p-1 ring-1 ring-ink/10">
            {HOURS.map((h) => (
              <button
                key={h}
                type="button"
                aria-pressed={hours === h}
                aria-label={`${h} h`}
                onClick={() => setHours(h)}
                className={cx("pressable min-h-[44px] rounded-full text-[14px] font-bold tabular-nums", hours === h ? "bg-ink text-paper-2" : "text-ink-2")}
              >
                {h}
                {hours === h && <span className="text-[11px] font-semibold">h</span>}
              </button>
            ))}
          </div>
          <dl className="mt-3 grid grid-cols-3 divide-x divide-[color:var(--hairline)] text-center">
            <div>
              <dt className="text-[11px] text-ink-3">Qi rate</dt>
              <dd className="text-[18px] font-bold leading-tight tabular-nums text-jade">×{mult.toFixed(2)}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-ink-3">Expected Qi</dt>
              <dd className="text-[18px] font-bold leading-tight tabular-nums text-ink">{formatQi(estQi)}</dd>
            </div>
            <button type="button" aria-expanded={showRisk} onClick={() => setShowRisk((v) => !v)} className="pressable -my-1 flex min-h-[44px] flex-col items-center justify-start pt-1">
              <dt className="flex h-[16.5px] items-center gap-0.5 text-[11px] text-ink-3">
                Deviation
                <InkIcon name="chevronRight" size={12} className={cx("transition-transform duration-300", showRisk ? "-rotate-90" : "rotate-90")} />
              </dt>
              <dd className={cx("text-[18px] font-bold leading-tight tabular-nums", risk.total > 0.06 ? "text-vermilion" : "text-gold")}>{(risk.total * 100).toFixed(1)}%</dd>
            </button>
          </dl>
          <SmoothCollapse open={showRisk}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1 pt-3 text-[12px] text-ink-3">
              {riskRows.map(([label, v]) => (
                <li key={label} className="flex justify-between gap-2 tabular-nums">
                  {label}
                  <span className={v > 0 ? "text-vermilion" : "text-jade"}>
                    {v > 0 ? "+" : "−"}
                    {Math.abs(v * 100).toFixed(1)}%
                  </span>
                </li>
              ))}
            </ul>
          </SmoothCollapse>
          {recentSeclusionHours(game) > 0 && (
            <p className="mt-2 text-center text-[11.5px] leading-snug text-ink-3">{Math.round(recentSeclusionHours(game))}h today · a lower rate until a day’s rest</p>
          )}
        </section>

        {guards.length > 0 && (
          <section>
            <div className="mb-1 flex items-baseline justify-between">
              <h3 className="text-[12px] font-bold uppercase tracking-[0.08em] text-ink-3">At the door</h3>
              {moreGuards.length > 0 && (
                <button type="button" aria-expanded={showAllGuards} onClick={() => setShowAllGuards((v) => !v)} className="pressable -my-2 min-h-[40px] text-[12px] font-bold cta-link text-vermilion">
                  {showAllGuards ? "Fewer" : `All ${guards.length}`}
                </button>
              )}
            </div>
            <div className="grid grid-cols-5 gap-1">{[undefined, ...topGuards].map(face)}</div>
            <SmoothCollapse open={showAllGuards}>
              <div className="grid grid-cols-5 gap-1 pt-1">{moreGuards.map(face)}</div>
            </SmoothCollapse>
          </section>
        )}

        {ownedWards.length > 0 && (
          <section>
            <h3 className="mb-1 text-[12px] font-bold uppercase tracking-[0.08em] text-ink-3">Wards</h3>
            <div className="flex flex-wrap gap-x-1">
              {ownedWards.map((w) => (
                <Chip key={w.key} selected={wards.includes(w.key)} onClick={() => toggleWard(w.key)}>
                  {SCROLL_RECIPES.find((r) => r.key === w.key)?.name ?? w.label} ×{game.scrolls[w.key as ScrollKey]}
                </Chip>
              ))}
            </div>
          </section>
        )}

        <p className="text-center text-[11.5px] text-ink-3">Your gathering and the Walk pause · leave early, keep your gains</p>
      </div>
    </Sheet>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const SeclusionSheet = React.memo(SeclusionSheetView, skipWhileClosed);
