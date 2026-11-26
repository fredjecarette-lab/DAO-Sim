import React, { useMemo, useState } from "react";
import type { GameState, ScrollKey } from "../../types/game";
import { CULTIVATION_TUNING as T } from "../../data/cultivation/tuning";
import { SCROLL_RECIPES } from "../../data/craftingData";
import { calculateEconomyRates } from "../../data/gameData";
import { guardCandidates, seclusionBlock, seclusionMult, recentSeclusionHours, seclusionRisk } from "../../game/cultivationEngine";
import { Button, Chip, Seal, Sheet, cx } from "../ui";
import { formatQi } from "./format";

interface SeclusionSheetProps {
  open: boolean;
  onClose: () => void;
  game: GameState;
  onStart: (hours: number, guardId: string | undefined, wards: string[]) => void;
}

const HOURS = [1, 2, 3, 4, 5, 6, 7, 8];

/** Closed-door Seclusion: pick 1–8 hours, wards and a guard; see the multiplier and the risk. */
export const SeclusionSheet: React.FC<SeclusionSheetProps> = ({ open, onClose, game, onStart }) => {
  const [hours, setHours] = useState(8);
  const [guardId, setGuardId] = useState<string | undefined>(undefined);
  const [wards, setWards] = useState<string[]>([]);
  const guards = guardCandidates(game);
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
      title="Closed-door Seclusion"
      subtitle="Seal the cave and cultivate undisturbed. Runs in the background and offline."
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
            ? "Finish your battle first"
            : block === "travel"
            ? "Arrive before secluding"
            : block === "realm"
            ? "Unlocks at Qi Condensation"
            : `Enter seclusion · ${hours}h`}
        </Button>
      }
    >
      <div className="space-y-4">
        <section>
          <h3 className="mb-1 text-[12px] font-bold uppercase tracking-[0.08em] text-ink-3">Duration</h3>
          <div className="grid grid-cols-4 gap-1.5">
            {HOURS.map((h) => (
              <button
                key={h}
                type="button"
                aria-pressed={hours === h}
                onClick={() => setHours(h)}
                className={cx(
                  "pressable min-h-[44px] rounded-lg border text-[13px] font-bold tabular-nums",
                  hours === h ? "border-ink bg-ink text-paper-2" : "border-ink/20 bg-paper-4 text-ink-2"
                )}
              >
                {h}h
              </button>
            ))}
          </div>
          <dl className="mt-2 grid grid-cols-3 gap-1.5 text-center">
            <div className="rounded-md bg-paper-4 py-1.5">
              <dt className="text-[10.5px] text-ink-3">Qi rate</dt>
              <dd className="text-[15px] font-bold tabular-nums text-jade">×{mult.toFixed(2)}</dd>
            </div>
            <div className="rounded-md bg-paper-4 py-1.5">
              <dt className="text-[10.5px] text-ink-3">Expected Qi</dt>
              <dd className="text-[15px] font-bold tabular-nums text-ink">{formatQi(estQi)}</dd>
            </div>
            <div className="rounded-md bg-paper-4 py-1.5">
              <dt className="text-[10.5px] text-ink-3">Deviation risk</dt>
              <dd className={cx("text-[15px] font-bold tabular-nums", risk.total > 0.06 ? "text-vermilion" : "text-gold")}>
                {(risk.total * 100).toFixed(1)}%
              </dd>
            </div>
          </dl>
          <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[11.5px] text-ink-3">
            {riskRows.map(([label, v]) => (
              <li key={label} className="tabular-nums">
                {label} {v > 0 ? "+" : "−"}
                {Math.abs(v * 100).toFixed(1)}%
              </li>
            ))}
          </ul>
          {recentSeclusionHours(game) > 0 && (
            <p className="mt-1.5 text-[11.5px] leading-snug text-ink-3">
              Your meridians are still settling from {Math.round(recentSeclusionHours(game))}h of seclusion today, so the Qi rate is
              lower. Rested a day, it comes back in full.
            </p>
          )}
        </section>

        <section>
          <h3 className="mb-1 text-[12px] font-bold uppercase tracking-[0.08em] text-ink-3">Guard at the door</h3>
          {guards.length === 0 ? (
            <p className="text-[12px] text-ink-3">No free companion. (Overseers are busy at their gathering posts.)</p>
          ) : (
            <div className="flex flex-wrap gap-x-1">
              <Chip selected={!guardId} onClick={() => setGuardId(undefined)}>
                Nobody
              </Chip>
              {guards.slice(0, 8).map((c) => (
                <Chip key={c.id} selected={guardId === c.id} onClick={() => setGuardId(c.id)}>
                  {c.name}
                </Chip>
              ))}
            </div>
          )}
        </section>

        <section>
          <h3 className="mb-1 text-[12px] font-bold uppercase tracking-[0.08em] text-ink-3">Protective wards</h3>
          {ownedWards.length === 0 ? (
            <p className="text-[12px] text-ink-3">Scribe a Jade Shield Talisman or a Spirit-Gathering Array to lower the risk.</p>
          ) : (
            <div className="flex flex-wrap gap-x-1">
              {ownedWards.map((w) => (
                <Chip key={w.key} selected={wards.includes(w.key)} onClick={() => toggleWard(w.key)}>
                  {SCROLL_RECIPES.find((r) => r.key === w.key)?.name ?? w.label} ×{game.scrolls[w.key as ScrollKey]}
                </Chip>
              ))}
            </div>
          )}
        </section>

        <p className="rounded-lg bg-paper-4 px-3 py-2 text-[12px] leading-relaxed text-ink-2">
          <b>While secluded:</b> your own gathering, meditating and the Spirit Walk pause. Crafting queues, overseers, the garden
          steward, outposts and blessings keep working. Leave early any time and keep what you gathered. A deviation costs part of
          the bonus Qi and a short injury.
        </p>
      </div>
    </Sheet>
  );
};
