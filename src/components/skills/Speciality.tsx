// A craft's speciality (game/speciality.ts) on its record: per tier, the two ways as tiles, the chosen one marked.
// The first pick is one tap; taking the other way instead asks a second tap and shows its Spirit Stones.
import React, { useEffect, useState } from "react";
import { Lock } from "lucide-react";
import type { GameState, IdleSkillId } from "../../types/game";
import { specialityCost, specialityNames, specialityOffer, specialityPending, type SpecialityId } from "../../game/speciality";
import { Tag } from "../world/parts";
import { Panel, ScrollHeader, cx } from "../ui";
import { requestJump } from "../../utils/windowNav";
import { haptic } from "../../utils/haptics";

const stones = (n: number) => `${n.toLocaleString("en-GB")}◆`;

export const SpecialityCard: React.FC<{ game: GameState; skill: IdleSkillId; onChoose: (skill: IdleSkillId, id: SpecialityId) => void }> = ({
  game,
  skill,
  onChoose,
}) => {
  const tiers = specialityOffer(game, skill);
  // The way a first tap asked to swap to; it lets go after a few seconds, or once the swap is made.
  const [armed, setArmed] = useState<SpecialityId | null>(null);
  useEffect(() => setArmed(null), [skill, game.specialities]);
  useEffect(() => {
    if (!armed) return;
    const t = window.setTimeout(() => setArmed(null), 5000);
    return () => window.clearTimeout(t);
  }, [armed]);
  if (tiers.length === 0) return null;
  const pending = specialityPending(game, skill);

  return (
    <Panel>
      <ScrollHeader title="Speciality" right={pending > 0 ? <Tag tone="gold">Choose</Tag> : undefined} />
      <div className="space-y-3">
        {tiers.map((t) => (
          <div key={t.tier} role="radiogroup" aria-label={`Speciality, level ${t.level}`}>
            <div className={cx("mb-1 flex items-center gap-1 text-[11px] font-bold tabular-nums", t.open ? "text-gold" : "text-ink-3")}>
              {!t.open && <Lock className="h-3 w-3" aria-hidden="true" />}
              Lv.{t.level}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {t.options.map((o) => {
                const on = t.chosen === o.id;
                const cost = specialityCost(game, skill, o.id);
                const asking = armed === o.id && cost !== null && cost > 0;
                const short = asking && game.stones < cost;
                return (
                  <button
                    key={o.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    disabled={!t.open}
                    data-haptic="none"
                    onClick={() => {
                      if (cost === null) return setArmed(null);
                      // A swap: the first tap shows its price, the second pays it.
                      if (cost > 0 && armed !== o.id) {
                        haptic.select();
                        return setArmed(o.id);
                      }
                      if (game.stones < cost) return haptic.fail();
                      haptic.stamp();
                      onChoose(skill, o.id);
                      setArmed(null);
                    }}
                    className={cx(
                      "pressable min-h-[56px] min-w-0 rounded-lg border px-2.5 py-2 text-left transition-colors",
                      on ? "border-gold bg-paper-4 shadow-[0_0_0_1px_var(--gold)]" : asking ? "border-vermilion/60 bg-paper-4" : "border-ink/15 bg-paper-2/60",
                      !t.open && "opacity-55"
                    )}
                  >
                    <span className="flex items-center gap-1.5">
                      <span className="min-w-0 flex-1 truncate text-[13px] font-bold leading-tight text-ink">{o.name}</span>
                      {on && (
                        <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-jade text-[10px] font-bold leading-none text-white" aria-hidden="true">
                          ✓
                        </span>
                      )}
                    </span>
                    <span className={cx("mt-0.5 block text-[11px] leading-snug tabular-nums", asking ? "font-semibold text-vermilion" : on ? "text-ink-2" : "text-ink-3")}>
                      {/* On a narrow tile a two-fact line breaks after its dot, never inside a fact. */}
                      {(short ? `Needs ${stones(cost)}` : asking ? `Tap again · ${stones(cost)}` : o.effect).split(" · ").map((part, i, all) => (
                        <React.Fragment key={part}>
                          <span className="whitespace-nowrap">{i < all.length - 1 ? `${part} ·` : part}</span>{" "}
                        </React.Fragment>
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
};

/** In a craft's hall, under its level: what the craft has chosen (“Quick Flame · Twin Pills”), or that a choice
 *  waits; a tap opens the craft's record, where it is chosen. Nothing before Lv.25. */
export const SpecialityLine: React.FC<{ game: GameState; skill: IdleSkillId; className?: string }> = ({ game, skill, className }) => {
  const names = specialityNames(game, skill);
  const pending = specialityPending(game, skill);
  if (names.length === 0 && pending === 0) return null;
  return (
    <button
      type="button"
      onClick={() => requestJump("character", `life:${skill}`)}
      aria-label={`Speciality${names.length ? `: ${names.join(", ")}` : ""}${pending ? ", a choice waits" : ""}`}
      className={cx("pressable tap-40 flex max-w-full items-center gap-1.5 text-left text-[11px] font-semibold text-gold", className)}
    >
      <span className="min-w-0 truncate">{names.length ? names.join(" · ") : "Speciality"}</span>
      {pending > 0 && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold shadow-[0_0_6px_var(--gold)]" aria-hidden="true" />}
      <span className="shrink-0" aria-hidden="true">›</span>
    </button>
  );
};
