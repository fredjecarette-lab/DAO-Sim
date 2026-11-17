import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Shield,
  Swords,
  Sparkles,
  Flag,
  ArrowRight,
  X,
} from "lucide-react";
import {
  CampaignChoiceOutcome,
  CampaignState,
  GameState,
  RealmTarget,
} from "../types/game";
import { PILLS } from "../data/gameData";
import { SCROLL_RECIPES } from "../data/craftingData";
import {
  evaluateCampaignPrep,
  getCampaignStages,
} from "../data/worldData";

interface CampaignPrepCardProps {
  game: GameState;
  target: RealmTarget;
  playerPower: number;
  onCancel: () => void;
  onEmbark: (targetId: string) => void;
}

export const CampaignPrepCard: React.FC<CampaignPrepCardProps> = ({
  game,
  target,
  playerPower,
  onCancel,
  onEmbark,
}) => {
  const report = evaluateCampaignPrep(game, target, playerPower);

  const checks = [
    {
      label: "Party Combat Power",
      value: `${playerPower.toLocaleString()} / ${target.recommendedPower.toLocaleString()}`,
      ok: report.powerOk,
      tip: "Deploy companions, forge gear, or temper meridians.",
    },
    {
      label: "Crafted Gear Tier",
      value:
        report.highestGearTier > 0
          ? `Tier ${report.highestGearTier} / Rec Tier ${report.spec.minGearTier}`
          : `None / Rec Tier ${report.spec.minGearTier}`,
      ok: report.gearOk,
      tip: "Forge & equip higher-tier weapons, armor, or treasures.",
    },
    {
      label: "Technique Mastery",
      value: `Lv.${report.masteryLvl} / Rec Lv.${report.spec.minTechMastery}`,
      ok: report.techOk,
      tip: "Cultivate longer or study manuals in the Scripture Tower.",
    },
    {
      label: "Expedition Supplies",
      value: `${report.pillsCount}/${report.spec.minPills} Pills · ${report.scrollsCount}/${report.spec.minScrolls} Scrolls`,
      ok: report.suppliesOk,
      tip: "Brew Spirit Qi Pills and scribe combat talismans.",
    },
  ];

  return (
    <section className="rounded-xl border border-[#c9b99c] bg-[#faf5ea] p-4 shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#a46a10]">
            Expedition Preparation · {target.realmTier}
          </p>
          <h3
            className="text-base font-semibold text-[#221d18]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Campaign for {target.name}
          </h3>
          <p className="mt-0.5 text-xs text-[#5c5243]">
            Objective: Break <strong>{target.enemyName}</strong> ({target.enemyTitle}) &amp; reach{" "}
            <strong>{target.rulerName}</strong> in 3 stages.
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close preparation panel"
          className="rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] p-1.5 text-[#5c5243] hover:text-[#221d18]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {checks.map((c) => (
          <div
            key={c.label}
            className={`rounded-lg border p-2.5 text-xs ${
              c.ok
                ? "border-[#9ecdb9] bg-[#e4f2eb]"
                : "border-[#deb1b7] bg-[#fae9ec]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 font-semibold">
              <span className="flex items-center gap-1.5 text-[#221d18]">
                {c.ok ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1b7a58]" />
                ) : (
                  <AlertTriangle className="h-3.5 w-3.5 text-[#9e2433]" />
                )}
                {c.label}
              </span>
              <span className="font-mono text-[11px] text-[#221d18]">{c.value}</span>
            </div>
            {!c.ok && <p className="mt-1 text-[10.5px] text-[#851c29]">{c.tip}</p>}
          </div>
        ))}
      </div>

      <div
        className={`mt-3 rounded-lg border px-3 py-2.5 text-xs ${
          report.unpreparedRisk
            ? "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
            : report.score < 4
            ? "border-[#d8c08a] bg-[#f9efdc] text-[#7a4b09]"
            : "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
        }`}
      >
        <div className="font-semibold">
          Readiness: {report.ratingLabel} ({report.score}/4 Checks Met)
        </div>
        <p className="mt-0.5 text-[11px]">{report.riskWarning}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[40px] rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-4 py-2 text-xs font-semibold text-[#5c5243] hover:text-[#221d18]"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => onEmbark(target.id)}
          className={`flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold text-white ${
            report.unpreparedRisk
              ? "btn-martial-surge border-[#9e2433] bg-[#9e2433] hover:bg-[#7d1b27]"
              : "btn-jade-sheen border-[#1b7a58] bg-[#1b7a58] hover:bg-[#156146]"
          }`}
        >
          <Swords className="h-4 w-4" />
          <span>
            {report.unpreparedRisk
              ? "March Unprepared (Ambush Risk!)"
              : "Embark on Campaign"}
          </span>
        </button>
      </div>
    </section>
  );
};

interface CampaignStageRunnerProps {
  game: GameState;
  campaign: CampaignState;
  target: RealmTarget;
  playerPower: number;
  onResolveChoice: (choiceIndex: number) => void;
  onLaunchBossDuel: () => void;
  onAbandonCampaign: () => void;
}

export const CampaignStageRunner: React.FC<CampaignStageRunnerProps> = ({
  game,
  campaign,
  target,
  playerPower,
  onResolveChoice,
  onLaunchBossDuel,
  onAbandonCampaign,
}) => {
  const [stage1, stage2] = getCampaignStages(target);
  const currentStage =
    campaign.stageIndex === 0 ? stage1 : campaign.stageIndex === 1 ? stage2 : null;

  const canPickChoice = (ch: CampaignChoiceOutcome): { ok: boolean; reason?: string } => {
    if (ch.reqPill && (game.pills?.[ch.reqPill] ?? 0) <= 0) {
      const name = PILLS.find((p) => p.key === ch.reqPill)?.name ?? ch.reqPill;
      return { ok: false, reason: `Needs 1 ${name}` };
    }
    if (ch.reqScroll && (game.scrolls?.[ch.reqScroll] ?? 0) <= 0) {
      const name = SCROLL_RECIPES.find((s) => s.key === ch.reqScroll)?.name ?? ch.reqScroll;
      return { ok: false, reason: `Needs 1 ${name}` };
    }
    if (ch.reqPowerRatio && playerPower < target.recommendedPower * ch.reqPowerRatio) {
      return {
        ok: false,
        reason: `Needs ${Math.round(target.recommendedPower * ch.reqPowerRatio)} Power`,
      };
    }
    return { ok: true };
  };

  return (
    <section className="rounded-xl border border-[#c9b99c] bg-[#faf5ea] p-4 shadow-md">
      {/* Header + 3-stage progress bar */}
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-[#9e2433]">
            Active Expedition Campaign
          </span>
          <h3
            className="text-base font-semibold text-[#221d18]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {target.name}
          </h3>
        </div>
        <button
          type="button"
          onClick={onAbandonCampaign}
          className="rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] px-2.5 py-1 text-[11px] font-semibold text-[#5c5243] hover:text-[#9e2433]"
        >
          Withdraw
        </button>
      </div>

      {/* 3-Stage Stepper */}
      <div className="mt-3 grid grid-cols-3 gap-1.5 text-[11px]">
        {[
          { idx: 0, label: "1. Vanguard Pass" },
          { idx: 1, label: "2. Inner Crisis" },
          { idx: 2, label: "3. Throne Duel" },
        ].map((st) => {
          const done = campaign.stageIndex > st.idx;
          const active = campaign.stageIndex === st.idx;
          return (
            <div
              key={st.idx}
              className={`rounded-lg border px-2 py-1.5 text-center font-semibold ${
                active
                  ? "border-[#a46a10] bg-[#f9efdc] text-[#a46a10]"
                  : done
                  ? "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
                  : "border-[#dcd0b6] bg-[#f1e9d7] text-[#736654]"
              }`}
            >
              {done ? "✓ " : ""}
              {st.label}
            </div>
          );
        })}
      </div>

      {/* Status Modifiers Strip */}
      <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[10.5px]">
        <span className="rounded border border-[#c9b99c] bg-[#f1e9d7] px-2 py-0.5 text-[#221d18]">
          Squad HP: {campaign.heroHpPct}%
        </span>
        {campaign.heroAtkBuffPct > 0 && (
          <span className="rounded border border-[#9ecdb9] bg-[#e4f2eb] px-2 py-0.5 text-[#145c42]">
            +{campaign.heroAtkBuffPct}% Morale ATK
          </span>
        )}
        {campaign.bossWeakenPct > 0 && (
          <span className="rounded border border-[#9ecdb9] bg-[#e4f2eb] px-2 py-0.5 text-[#145c42]">
            Boss Weakened -{campaign.bossWeakenPct}%
          </span>
        )}
        {campaign.bossWeakenPct < 0 && (
          <span className="rounded border border-[#deb1b7] bg-[#fae9ec] px-2 py-0.5 text-[#851c29]">
            Unprepared Ambush! Boss +{Math.abs(campaign.bossWeakenPct)}%
          </span>
        )}
        {campaign.bonusStones > 0 && (
          <span className="rounded border border-[#d8c08a] bg-[#f9efdc] px-2 py-0.5 text-[#8a570b]">
            +{campaign.bonusStones} Loot Stones
          </span>
        )}
      </div>

      {/* Current Stage Event or Final Boss Launch */}
      {currentStage ? (
        <div className="mt-3 rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#a46a10]">
            <Flag className="h-3.5 w-3.5" />
            <span>{currentStage.title}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#221d18]">
            {currentStage.narrative}
          </p>

          <div className="mt-3 space-y-2">
            {currentStage.choices.map((ch, idx) => {
              const check = canPickChoice(ch);
              return (
                <button
                  key={ch.label}
                  type="button"
                  disabled={!check.ok}
                  onClick={() => onResolveChoice(idx)}
                  className="btn-amber-sheen flex w-full items-center justify-between gap-2 rounded-lg border border-[#c9b99c] bg-[#faf5ea] px-3 py-2.5 text-left transition-colors hover:border-[#a46a10] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#221d18]">
                      {ch.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#5c5243]">
                      {check.ok ? ch.hint : `${check.reason} · ${ch.hint}`}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#a46a10]" />
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-[#deb1b7] bg-[#fae9ec] p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#851c29]">
            <Shield className="h-4 w-4" />
            <span>Stage 3 · Final Throne Confrontation</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#221d18]">
            The inner doors part before you. <strong>{target.enemyName}</strong> waits at the center of the hall, while <strong>{target.rulerName}</strong> watches your banner from the high dais. Defeat him to deliver your Sovereign Verdict!
          </p>
          <button
            type="button"
            onClick={onLaunchBossDuel}
            className="btn-martial-surge mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#9e2433] bg-[#9e2433] px-4 py-2 text-sm font-semibold text-white hover:bg-[#7d1b27]"
          >
            <Swords className="h-4 w-4" />
            <span>Confront {target.enemyName}</span>
          </button>
        </div>
      )}

      {campaign.stageLog.length > 0 && (
        <div className="mt-3 space-y-1 rounded-lg border border-[#e4dac4] bg-[#f7f0e1] p-2.5 text-[11px] text-[#5c5243]">
          <div className="flex items-center gap-1 font-semibold text-[#221d18]">
            <Sparkles className="h-3 w-3 text-[#a46a10]" />
            Campaign Log
          </div>
          {campaign.stageLog.map((line, i) => (
            <p key={i}>• {line}</p>
          ))}
        </div>
      )}
    </section>
  );
};
