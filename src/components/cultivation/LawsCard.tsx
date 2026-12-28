// The laws of your own (data/cultivation/laws.ts) on Your Path: one per realm of the Beyond stage, three to pick from.
// Writing on a blank page is one tap; writing over a law asks a second tap and shows its Spirit Stones.
import React, { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import type { GameState } from "../../types/game";
import { LAWS, lawCost, lawWritten, lawsPending } from "../../data/cultivation/laws";
import { REALM_NAMES_SHORT } from "../../data/cultivation/names";
import { formatNum } from "../../utils/formatNum";
import { haptic } from "../../utils/haptics";
import { Tag } from "../world/parts";
import { Panel, ScrollHeader, cx } from "../ui";

export const LawsCard: React.FC<{ game: GameState; onWrite: (realm: number, id: string) => void }> = ({ game, onWrite }) => {
  // The law a first tap asked to write over another; it lets go after a few seconds, or once written.
  const [armed, setArmed] = useState<string | null>(null);
  useEffect(() => setArmed(null), [game.cultivation.laws]);
  useEffect(() => {
    if (!armed) return;
    const t = window.setTimeout(() => setArmed(null), 5000);
    return () => window.clearTimeout(t);
  }, [armed]);
  if (game.realmIndex < LAWS[0].realm) return null;
  const next = LAWS.find((l) => l.realm > game.realmIndex);

  return (
    <Panel>
      <ScrollHeader title="Your laws" right={lawsPending(game).length > 0 ? <Tag tone="gold">Choose</Tag> : undefined} />
      <div className="space-y-3">
        {LAWS.filter((l) => game.realmIndex >= l.realm).map((l) => {
          const written = lawWritten(game, l.realm);
          return (
            <div key={l.realm} role="radiogroup" aria-label={l.title}>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold">{l.title}</p>
              <div className="space-y-2">
                {l.options.map((o) => {
                  const on = written?.id === o.id;
                  const cost = lawCost(game, l.realm, o.id);
                  const asking = armed === o.id && cost !== null && cost > 0;
                  const short = asking && game.stones < cost;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      data-haptic="none"
                      onClick={() => {
                        if (cost === null) return setArmed(null);
                        if (cost > 0 && armed !== o.id) {
                          haptic.select();
                          return setArmed(o.id);
                        }
                        if (game.stones < cost) return haptic.fail();
                        haptic.stamp();
                        onWrite(l.realm, o.id);
                        setArmed(null);
                      }}
                      className={cx(
                        "pressable block min-h-[56px] w-full rounded-lg border px-3 py-2 text-left transition-colors",
                        on ? "border-gold bg-paper-4 shadow-[0_0_0_1px_var(--gold)]" : asking ? "border-vermilion/60 bg-paper-4" : "border-ink/15 bg-paper-2/60",
                        written && !on && !asking && "opacity-65"
                      )}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className="min-w-0 flex-1 font-heading text-[14px] font-bold leading-tight text-ink">{o.text}</span>
                        {on && (
                          <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-jade text-[10px] font-bold leading-none text-white" aria-hidden="true">
                            ✓
                          </span>
                        )}
                      </span>
                      <span className={cx("mt-0.5 block text-[11.5px] leading-snug tabular-nums", asking ? "font-semibold text-vermilion" : on ? "text-jade" : "text-ink-3")}>
                        {short ? `Needs ${formatNum(cost)}◆` : asking ? `Tap again · ${formatNum(cost)}◆` : o.effect}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
        {next && (
          <p className="flex items-center gap-1.5 text-[12px] text-ink-3">
            <Lock className="h-3 w-3" aria-hidden="true" />
            {next.title} · {REALM_NAMES_SHORT[next.realm]}
          </p>
        )}
      </div>
    </Panel>
  );
};
