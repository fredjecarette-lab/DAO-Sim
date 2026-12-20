// A region's gazetteer (game/gazetteers.ts) on its hunting ground: a strip with the three chapters (sealed, being
// written, still closed), a pull-down sheet with each chapter's tasks and what sealing it gives, and the small centred
// card when a chapter is sealed (the seal comes down, the lanterns are counted out).
import React, { useState } from "react";
import type { GameState } from "../../types/game";
import { ZONES } from "../../data/martial/zones";
import {
  GAZETTEER_REWARD,
  GAZETTEER_TIERS,
  type GazetteerTier,
  gazetteerClaimed,
  gazetteerNext,
  gazetteerReady,
  gazetteerTasks,
  taskDone,
  taskPlace,
} from "../../game/gazetteers";
import { formatNum } from "../../utils/formatNum";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { LanternArt } from "../skills/Lanterns";
import { Button, ProgressBar, Seal, Sheet, cx } from "../ui";

const rewardText = (tier: GazetteerTier) => {
  const r = GAZETTEER_REWARD[tier];
  const lanterns = r.great ? `${r.great} Great Insight Lantern` : `${r.insight} Insight Lantern${(r.insight ?? 0) > 1 ? "s" : ""}`;
  return { lanterns, perk: r.perk };
};

/** The strip inside a region's fold. */
export const GazetteerStrip: React.FC<{ game: GameState; zi: number; onClaim: (zi: number) => void }> = ({ game, zi, onClaim }) => {
  const [open, setOpen] = useState(false);
  const [sealed, setSealed] = useState<GazetteerTier | null>(null);
  const claimed = gazetteerClaimed(game, zi);
  const next = gazetteerNext(game, zi);
  const ready = gazetteerReady(game, zi);
  const tasks = next !== null ? gazetteerTasks(zi, next) : [];
  const done = tasks.filter((t) => taskDone(game, t)).length;
  // What is left, by where it is done: “3/5” alone read as hunting left to do on a ground already mastered (owner, Dec 2026).
  const left = [...new Set(tasks.filter((t) => !taskDone(game, t)).map(taskPlace))];
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cx("gz-strip pressable mb-2 flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left", ready ? "gz-strip-ready border-gold/60" : "border-ink-2/15")}
        aria-label={`Gazetteer of ${ZONES[zi]?.name}: ${claimed} of 3 chapters sealed${ready ? ", a chapter is ready to seal" : ""}`}
      >
        <Seal glyph="志" tone={ready ? "gold" : claimed >= 3 ? "vermilion" : "ink"} size={30} stamp={claimed >= 3} />
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">Gazetteer</span>
          <span className="block truncate text-[12.5px] font-semibold text-ink">
            {next === null ? "All sealed" : ready ? `${GAZETTEER_TIERS[next]} chapter ready to seal` : `${GAZETTEER_TIERS[next]} · ${done}/${tasks.length} · ${left.join(", ")} left`}
          </span>
        </span>
        <span className="flex shrink-0 gap-1" aria-hidden="true">
          {GAZETTEER_TIERS.map((name, i) => (
            <span
              key={name}
              className={cx(
                "gz-pip grid h-6 w-6 place-items-center rounded-full border text-[10px] font-bold",
                i < claimed ? "gz-pip-sealed" : i === claimed ? (ready ? "gz-pip-ready" : "gz-pip-open") : "gz-pip-closed"
              )}
            >
              {name[0]}
            </span>
          ))}
        </span>
      </button>
      <GazetteerSheet
        open={open}
        game={game}
        zi={zi}
        onClose={() => setOpen(false)}
        onClaim={() => {
          if (next === null) return;
          setOpen(false);
          onClaim(zi);
          window.setTimeout(() => setSealed(next), 280);
        }}
      />
      <SealedCard zi={zi} tier={sealed} onClose={() => setSealed(null)} />
    </>
  );
};

const GazetteerSheet: React.FC<{ open: boolean; game: GameState; zi: number; onClose: () => void; onClaim: () => void }> = ({
  open,
  game,
  zi,
  onClose,
  onClaim,
}) => {
  const claimed = gazetteerClaimed(game, zi);
  const ready = gazetteerReady(game, zi);
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={`Gazetteer of ${ZONES[zi]?.name ?? ""}`}
      leading={<Seal glyph="志" tone="ink" size={34} />}
      footer={
        ready ? (
          <Button variant="gold" block fx="shimmer" onClick={onClaim}>
            Seal the {GAZETTEER_TIERS[claimed]} chapter
          </Button>
        ) : undefined
      }
    >
      <div className="space-y-3">
        {GAZETTEER_TIERS.map((name, i) => {
          const tier = i as GazetteerTier;
          const isSealed = i < claimed;
          const current = i === claimed;
          const r = rewardText(tier);
          return (
            <section key={name} className={cx("gz-chapter rounded-lg border p-2.5", isSealed ? "border-vermilion/35" : current ? "border-gold/50" : "border-ink-2/15 opacity-75")}>
              <div className="flex items-center gap-2">
                <Seal glyph={isSealed ? "印" : String(i + 1)} tone={isSealed ? "vermilion" : current ? "gold" : "muted"} size={26} stamp={isSealed} />
                <h3 className="min-w-0 flex-1 font-heading text-[15px] font-bold text-ink">{name}</h3>
                {isSealed && <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-vermilion">Sealed</span>}
              </div>
              <ul className="mt-2 space-y-1.5">
                {gazetteerTasks(zi, tier).map((t) => {
                  const [have, need] = t.progress(game);
                  const ok = have >= need;
                  return (
                    <li key={t.id} className="flex items-start gap-2 text-[12.5px] leading-snug">
                      <span className={cx("gz-check mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-sm border text-[10px] font-bold", ok || isSealed ? "gz-check-done" : "border-ink-2/30")} aria-hidden="true">
                        {ok || isSealed ? "✓" : ""}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={ok || isSealed ? "text-ink-3 line-through decoration-ink-3/40" : "text-ink"}>{t.text}</span>
                        {!ok && !isSealed && need > 1 && (
                          <span className="mt-0.5 flex items-center gap-2">
                            <ProgressBar className="flex-1" size="sm" value={Math.min(1, have / need)} label={t.text} />
                            <span className="shrink-0 text-[11px] tabular-nums text-ink-3">
                              {formatNum(Math.min(have, need))}/{formatNum(need)}
                            </span>
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-2 border-t border-[color:var(--hairline)] pt-1.5 text-[11.5px] leading-snug text-ink-3">
                <span className="font-semibold text-gold">{r.lanterns}</span> · {r.perk}
              </p>
            </section>
          );
        })}
      </div>
    </Sheet>
  );
};

/** The seal coming down on a finished chapter. */
const SealedCard: React.FC<{ zi: number; tier: GazetteerTier | null; onClose: () => void }> = ({ zi, tier, onClose }) => {
  const r = tier !== null ? rewardText(tier) : null;
  const great = tier !== null && Boolean(GAZETTEER_REWARD[tier].great);
  const count = tier !== null ? GAZETTEER_REWARD[tier].great ?? GAZETTEER_REWARD[tier].insight ?? 0 : 0;
  return (
    <ParchmentDialog
      open={tier !== null}
      onClose={onClose}
      placement="center"
      width="md"
      closeLabel="Close"
      title={tier !== null ? `${GAZETTEER_TIERS[tier]} chapter sealed` : ""}
      subtitle={`Gazetteer of ${ZONES[zi]?.name ?? ""}`}
      leading={<Seal glyph="志" tone="ink" size={40} />}
    >
      {r && (
        <div className="space-y-3 py-1 text-center">
          <div className="gz-seal-drop mx-auto w-fit">
            <Seal glyph="印" tone="vermilion" size={64} stamp="moment" />
          </div>
          <div className="flex items-end justify-center gap-2" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => (
              <span key={i} className="gz-lantern-in" style={{ animationDelay: `${700 + i * 220}ms` }}>
                <LanternArt size={great ? "great" : "insight"} px={34} />
              </span>
            ))}
          </div>
          <p className="text-[13px] font-semibold text-gold">{r.lanterns}</p>
          <p className="text-[12.5px] leading-snug text-ink-2">From now on in this region: {r.perk.charAt(0).toLowerCase() + r.perk.slice(1)}.</p>
          <p className="text-[11.5px] text-ink-3">Light the lanterns from your Bag.</p>
        </div>
      )}
    </ParchmentDialog>
  );
};
