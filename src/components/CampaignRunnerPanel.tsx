import React, { useRef } from "react";
import { GameState, RealmTarget } from "../types/game";
import { evaluateCampaignPrep, PROVISION_LEVEL_SPAN } from "../data/worldData";
import { Button, ItemIcon, ProgressBar, Seal, Sheet, Stagger, cx } from "./ui";
import { duelBelt } from "../game/duelSupplies";
import { DISHES } from "../data/skills/recipes";
import { FRONTIER_ART } from "./world/art";
import { SKILL_PLACE } from "./skills/skillPlaces";
import { requestJump } from "../utils/windowNav";
import type { IdleSkillId } from "../types/game";
import { formatNum } from "../utils/formatNum";
import { smallArt } from "../utils/smallArt";

interface CampaignPrepCardProps {
  /** Sheet visibility; keep passing the last target while it animates closed. */
  open: boolean;
  game: GameState;
  target: RealmTarget | null;
  playerPower: number;
  onCancel: () => void;
  onEmbark: (targetId: string) => void;
  /** Where to fix a gap: the hunting grounds, or a craft's hall (forge, kitchen, alchemy, talismans). */
  onHunt?: () => void;
  onOpenSkill?: (skill: import("../types/game").IdleSkillId) => void;
  /** Choose the food eaten first in the duel (the same choice as the hunt's). */
  onPickFood?: (dishId: string) => void;
}

/** Campaign preparation checklist, shown as a bottom sheet with one Embark action. */
export const CampaignPrepCard: React.FC<CampaignPrepCardProps> = ({
  open,
  game,
  target,
  playerPower,
  onCancel,
  onEmbark,
  onHunt,
  onOpenSkill,
  onPickFood,
}) => {
  const last = useRef<RealmTarget | null>(null);
  if (target) last.current = target;
  const t = target ?? last.current;
  if (!t) return <Sheet open={false} onClose={onCancel} title="">{null}</Sheet>;

  const report = evaluateCampaignPrep(game, t, playerPower);
  // "Forge T3", "Cook", "Brew", "Scribe" go to the hall where the work is done (they opened the skill's Life sheet
  // over this one, a second sheet with one more button to press).
  const toWork = (skill: IdleSkillId) => requestJump(SKILL_PLACE[skill].tab, SKILL_PLACE[skill].sub);
  const ruler = game.companions.find((c) => c.id === t.linkedCompanionId);
  // Her realm is yours already: riding back is a patrol, not the conquest again (it read “Break Lin Feng…”, Dec 2026).
  const patrol = game.conqueredRealms.includes(t.id);
  // A need met reads as what you hold (9.85K), not “9850/3”.
  const tally = (have: number, need: number) => (have >= need ? formatNum(have) : `${formatNum(have)}/${need}`);
  const checks = [
    {
      label: "Combat Level",
      value: `Lv.${playerPower} / Lv.${t.recommendedPower}`,
      ok: report.powerOk,
      tip: "Raise your style and Iron Body · better gear",
      fix: onHunt ? [{ label: "Hunt", go: onHunt }] : [],
    },
    {
      label: `Gear · T${report.gearTier}+`,
      value: `${Math.min(report.gearPieces, report.needPieces)}/${report.needPieces} pieces`,
      ok: report.gearOk,
      tip: `${report.needPieces} pieces of tier ${report.gearTier}+ you can wear · missing: −10% HP, foe +10%`,
      fix: [
        ...(onOpenSkill ? [{ label: `Forge T${report.gearTier}`, go: () => toWork("forging") }] : []),
        ...(onHunt ? [{ label: "Hunt its line", go: onHunt }] : []),
      ],
    },
    !report.waived.dishes && {
      label: "Provisions",
      value: report.dishTooWeak ? "Your dish: too weak" : `${tally(report.dishCount, report.spec.minDishes)} ${report.dishName ?? "dishes"}`,
      ok: report.provisionsOk,
      tip: `Cooking Lv.${Math.max(1, t.recommendedPower - PROVISION_LEVEL_SPAN)}+ dishes · missing: foe +5%`,
      fix: onOpenSkill ? [{ label: "Cook", go: () => toWork("cooking") }] : [],
      foods: true,
    },
    !(report.waived.pills && report.waived.scrolls) && {
      label: "Supplies",
      value: [
        !report.waived.pills && `${tally(report.pillsCount, report.spec.minPills)} pills`,
        !report.waived.scrolls && `${tally(report.scrollsCount, report.spec.minScrolls)} talismans`,
      ]
        .filter(Boolean)
        .join(" · "),
      ok: report.suppliesOk,
      tip: `${[!report.waived.pills && "Qi Pills or war pills", !report.waived.scrolls && "ward, strike or war talismans"].filter(Boolean).join(" · ")} · missing: −15% HP on the march`,
      fix: onOpenSkill
        ? [
            ...(report.waived.pills ? [] : [{ label: "Brew", go: () => toWork("alchemy") }]),
            ...(report.waived.scrolls ? [] : [{ label: "Scribe", go: () => toWork("scribing") }]),
          ]
        : [],
      belt: true,
    },
  ].filter((c): c is Exclude<typeof c, false> => Boolean(c));
  const ready = checks.filter((c) => c.ok).length;
  // What the duel will reach for besides food (pill, ward, strike, siphon, war item).
  const belt = duelBelt(game, 0, false);
  const tone = report.unpreparedRisk ? "vermilion" : ready < checks.length ? "gold" : "jade";

  return (
    <Sheet
      open={open}
      onClose={onCancel}
      title={t.name}
      subtitle={`${patrol ? "Patrol" : "Campaign"} · ${t.realmTier}`}
      leading={
        <img
          src={ruler?.portraitUrl ? smallArt(ruler.portraitUrl) : FRONTIER_ART}
          alt=""
          decoding="async"
          className="h-11 w-11 shrink-0 rounded-full object-cover object-top shadow-[0_0_0_1.5px_var(--gold)]"
        />
      }
      footer={
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onCancel}>
            Back
          </Button>
          <Button variant="primary" block onClick={() => onEmbark(t.id)} className="flex-1">
            {report.unpreparedRisk ? "March unprepared" : patrol ? "Ride out" : "Embark"}
          </Button>
        </div>
      }
    >
      <p className="text-[12.5px] leading-relaxed text-ink-2">
        {patrol ? (
          <>
            Ride the roads of {t.name} for <b className="text-ink">{t.rulerName}</b> and clear the last of {t.enemyName.replace(/^The /, "the ")}’s following.
          </>
        ) : (
          <>
            Break <b className="text-ink">{t.enemyName}</b> ({t.enemyTitle}) and reach <b className="text-ink">{t.rulerName}</b> in three stages.
          </>
        )}
      </p>

      <div className="mt-3">
        <div className="mb-1 flex items-baseline justify-between text-[12px]">
          <span className={cx("font-bold", tone === "jade" ? "text-jade" : tone === "gold" ? "text-[#8a6418]" : "text-vermilion")}>
            {report.ratingLabel}
          </span>
          <span className="tabular-nums text-ink-3">{ready}/{checks.length} ready</span>
        </div>
        <ProgressBar value={ready / checks.length} tone={tone} label="Readiness" />
      </div>

      <Stagger as="ul" className="mt-3 divide-y divide-[color:var(--hairline)]">
        {checks.map((c) => (
          <li key={c.label} className="flex items-start gap-2.5 py-2.5">
            <Seal glyph={c.ok ? "備" : "缺"} tone={c.ok ? "jade" : "vermilion"} size={24} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-semibold text-ink">{c.label}</span>
                <span className="text-right text-[12px] font-semibold tabular-nums text-ink-2">{c.value}</span>
              </div>
              {"belt" in c && belt.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {belt.map(({ supply, count }) => (
                    <span key={supply.id} title={supply.name} className="flex items-center gap-1 rounded-md bg-paper-4 py-0.5 pl-0.5 pr-1.5 text-[11px] font-semibold tabular-nums text-ink-2">
                      <ItemIcon kind={supply.kind} itemKey={supply.key} size={22} />
                      {formatNum(count)}
                    </span>
                  ))}
                </div>
              )}
              {"foods" in c && onPickFood && (() => {
                // The dishes fit for this fight (and your choice if it isn't), best first: tap one to eat it first.
                const fitFloor = t.recommendedPower - PROVISION_LEVEL_SPAN;
                const chosen = game.lifeSkills?.provisionDishId;
                const held = (id: string) => game.lifeSkills?.dishes?.[id] ?? 0;
                const list = DISHES.filter((d) => d.heal > 0 && held(d.id) > 0 && (d.reqLevel >= fitFloor || d.id === chosen))
                  .sort((a, b) => b.heal - a.heal)
                  .slice(0, 8);
                if (!list.length) return null;
                return (
                  <div className="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Food eaten first">
                    {list.map((d) => {
                      const on = d.id === chosen;
                      const weak = d.reqLevel < fitFloor;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          aria-label={`${d.name}, ${held(d.id)}${weak ? ", too weak" : ""}`}
                          onClick={() => onPickFood(d.id)}
                          className={cx(
                            "pressable flex items-center gap-1 rounded-md py-0.5 pl-0.5 pr-1.5 text-[11px] font-semibold tabular-nums",
                            on ? (weak ? "bg-vermilion/10 text-vermilion ring-1 ring-vermilion" : "bg-jade/12 text-jade ring-1 ring-jade") : "bg-paper-4 text-ink-2"
                          )}
                        >
                          <ItemIcon kind="dish" itemKey={d.id} size={22} />
                          {formatNum(held(d.id))}
                        </button>
                      );
                    })}
                  </div>
                );
              })()}
              {!c.ok && <p className="mt-0.5 text-[11.5px] text-vermilion">{c.tip}</p>}
              {!c.ok && c.fix.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.fix.map((f) => (
                    <Button key={f.label} size="sm" variant="ghost" onClick={f.go}>
                      {f.label}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </Stagger>

      <p className={cx("mt-1 rounded-md px-3 py-2 text-[12px] leading-snug", report.unpreparedRisk ? "bg-vermilion/10 text-vermilion" : "bg-paper-4 text-ink-2")}>
        {report.riskWarning}
      </p>
    </Sheet>
  );
};
