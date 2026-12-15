import React, { useEffect, useRef, useState } from "react";
import "./world/campaign.css";
import { artFor } from "../data/artRegistry";
import { formatNum } from "../utils/formatNum";
import {
  CampaignChoiceOutcome,
  CampaignSkirmish,
  CampaignState,
  GameState,
  RealmTarget,
} from "../types/game";
import { PILLS } from "../data/gameData";
import { SCROLL_RECIPES } from "../data/craftingData";
import { campaignFinale, evaluateCampaignPrep, getCampaignStages, PROVISION_LEVEL_SPAN } from "../data/worldData";
import { Button, InkIcon, ItemIcon, ProgressBar, Seal, Sheet, Stagger, cx } from "./ui";
import { bookThemeFor, capClass, ThemeDivider, ThemeFrame } from "./companions/bookThemes";
import { keepInView } from "../utils/pageScroll";
import { duelBelt } from "../game/duelSupplies";
import { throneCampaignBonus } from "../game/throneBonus";
import { ArtThumb, About, Tag } from "./world/parts";
import { FRONTIER_ART } from "./world/art";

interface CampaignPrepCardProps {
  /** Sheet visibility; keep passing the last target while it animates closed. */
  open: boolean;
  game: GameState;
  target: RealmTarget | null;
  playerPower: number;
  onCancel: () => void;
  onEmbark: (targetId: string) => void;
  /** Where to fix a gap: the hunting grounds, or a craft's sheet (forge, kitchen, alchemy, talismans). */
  onHunt?: () => void;
  onOpenSkill?: (skill: import("../types/game").IdleSkillId) => void;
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
}) => {
  const last = useRef<RealmTarget | null>(null);
  if (target) last.current = target;
  const t = target ?? last.current;
  if (!t) return <Sheet open={false} onClose={onCancel} title="">{null}</Sheet>;

  const report = evaluateCampaignPrep(game, t, playerPower);
  const ruler = game.companions.find((c) => c.id === t.linkedCompanionId);
  const checks = [
    {
      label: "Combat Level",
      value: `Lv.${playerPower} / Lv.${t.recommendedPower}`,
      ok: report.powerOk,
      tip: "Hunt to raise your fighting style and Iron Body, and wear better fighting gear.",
      fix: onHunt ? [{ label: "Hunt", go: onHunt }] : [],
    },
    {
      label: `Gear · T${report.gearTier}+`,
      value: `${report.gearPieces}/${report.needPieces} pieces`,
      ok: report.gearOk,
      tip: `Wear ${report.needPieces} pieces of tier ${report.gearTier} or better (the boss's tier is one higher), ones your level lets you wear. Missing: −10% HP, foe +10%.`,
      fix: [
        ...(onOpenSkill ? [{ label: `Forge T${report.gearTier}`, go: () => onOpenSkill("forging") }] : []),
        ...(onHunt ? [{ label: "Hunt its line", go: onHunt }] : []),
      ],
    },
    {
      label: "Provisions",
      value: report.dishTooWeak ? `${report.dishName}: too weak` : `${report.dishCount}/${report.spec.minDishes} ${report.dishName ?? "dishes"}`,
      ok: report.provisionsOk,
      tip: `Dishes of Cooking Lv.${Math.max(1, t.recommendedPower - PROVISION_LEVEL_SPAN)}+, eaten when hurt in the duel (your chosen food first). Missing: foe +5%.`,
      fix: onOpenSkill ? [{ label: "Cook", go: () => onOpenSkill("cooking") }] : [],
    },
    {
      label: "Supplies",
      value: `${report.pillsCount}/${report.spec.minPills} pills · ${report.scrollsCount}/${report.spec.minScrolls} talismans`,
      ok: report.suppliesOk,
      tip: "Qi Pills or war pills; ward, strike or war talismans. Used in the duel. Missing: −15% HP on the march.",
      fix: onOpenSkill
        ? [
            { label: "Brew", go: () => onOpenSkill("alchemy") },
            { label: "Scribe", go: () => onOpenSkill("scribing") },
          ]
        : [],
      belt: true,
    },
  ];
  // What the duel will reach for besides food (pill, ward, strike, siphon, war item).
  const belt = duelBelt(game, 0, false);
  const tone = report.unpreparedRisk ? "vermilion" : report.score < 4 ? "gold" : "jade";

  return (
    <Sheet
      open={open}
      onClose={onCancel}
      title={t.name}
      subtitle={`Campaign · ${t.realmTier}`}
      leading={<ArtThumb src={ruler?.portraitUrl ?? FRONTIER_ART} alt="" className="h-11 w-11" imgClassName="object-top" />}
      footer={
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onCancel}>
            Back
          </Button>
          <Button variant="primary" block onClick={() => onEmbark(t.id)} className="flex-1">
            {report.unpreparedRisk ? "March unprepared" : "Embark"}
          </Button>
        </div>
      }
    >
      <p className="text-[12.5px] leading-relaxed text-ink-2">
        Break <b className="text-ink">{t.enemyName}</b> ({t.enemyTitle}) and reach <b className="text-ink">{t.rulerName}</b> in
        three stages.
      </p>

      <div className="mt-3">
        <div className="mb-1 flex items-baseline justify-between text-[12px]">
          <span className={cx("font-bold", tone === "jade" ? "text-jade" : tone === "gold" ? "text-[#8a6418]" : "text-vermilion")}>
            {report.ratingLabel}
          </span>
          <span className="tabular-nums text-ink-3">{report.score}/4 ready</span>
        </div>
        <ProgressBar value={report.score / 4} tone={tone} label="Readiness" />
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
                      {count}
                    </span>
                  ))}
                </div>
              )}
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

interface CampaignStageRunnerProps {
  game: GameState;
  campaign: CampaignState;
  target: RealmTarget;
  playerPower: number;
  onResolveChoice: (choiceIndex: number) => void;
  onLaunchBossDuel: () => void;
  onAbandonCampaign: () => void;
}

const STAGES = [
  { glyph: "關", label: "Vanguard Pass" },
  { glyph: "亂", label: "Inner Crisis" },
  { glyph: "座", label: "Throne Duel" },
];

const LINE_GAP = 0.55;

/** A stage as it was fought: the two lines clash, the bars drain, the tale of it comes in line by line, the seal falls. */
const SkirmishPlayback: React.FC<{ target: RealmTarget; skirmish: CampaignSkirmish; hpPct: number; onMarchOn: () => void }> = ({ target, skirmish, hpPct, onMarchOn }) => {
  const [before, after] = skirmish.squad ?? [Math.min(120, hpPct + skirmish.loss), hpPct];
  const backdrop = artFor("domains", target.id, "mid");
  const doneAt = 0.6 + skirmish.lines.length * LINE_GAP;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), doneAt * 1000);
    return () => window.clearTimeout(t);
  }, [doneAt]);
  // The squad bar starts where the stage found it and drains to what it left.
  const full = Math.max(100, before);
  const ours = Math.max(0.05, Math.min(1, after / Math.max(1, before)));
  return (
    <div>
      <div className="relative overflow-hidden rounded-lg bg-ink" style={{ minHeight: 132 }}>
        {backdrop && <img src={backdrop} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-70" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" aria-hidden="true" />
        <div className="relative flex min-h-[132px] flex-col justify-end gap-2 p-3">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/75">{STAGES[skirmish.stageIndex]?.label}</div>
          <div className="cs-clash space-y-1.5">
            <div>
              <div className="mb-0.5 flex justify-between text-[11px] font-semibold text-white/90">
                <span>Your banner</span>
                <span className="tabular-nums">{before}% → {after}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/20">
                <div className="h-full" style={{ width: `${(before / full) * 100}%` }}>
                  <div className="cs-bar h-full rounded-full bg-jade" style={{ ["--cs-to" as string]: ours }} />
                </div>
              </div>
            </div>
            <div>
              <div className="mb-0.5 text-[11px] font-semibold text-white/90">{target.enemyName}’s line</div>
              <div className="h-2 overflow-hidden rounded-full bg-white/20">
                <div className="cs-bar h-full rounded-full bg-vermilion" style={{ ["--cs-to" as string]: 0 }} />
              </div>
            </div>
          </div>
        </div>
        <span className="cs-stamp absolute right-3 top-3" style={{ animationDelay: `${doneAt - 0.3}s` }}>
          <Seal glyph={skirmish.rout ? "潰" : "破"} tone="vermilion" size={46} stamp />
        </span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {skirmish.lines.map((line, i) => (
          <li key={i} className={cx("cs-line text-[12.5px] leading-relaxed", i === skirmish.lines.length - 1 ? "font-semibold text-ink" : "text-ink-2")} style={{ animationDelay: `${0.6 + i * LINE_GAP}s` }}>
            {line}
          </li>
        ))}
      </ul>
      <div className="cs-after mt-3" style={{ animationDelay: `${doneAt}s` }}>
        <Button variant="primary" block disabled={!ready} onClick={onMarchOn}>
          {skirmish.stageIndex >= 1 ? "On to the throne hall" : "March on"}
        </Button>
      </div>
    </div>
  );
};

/** Running campaign, inside its scene (world/CampaignScene.tsx): stage path of seals, modifiers, the current page of
 *  the march (her frame and drop cap) and its choices. */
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
  // The last stage fought plays back once (a reload skips it).
  const [seenAt, setSeenAt] = useState(campaign.skirmish?.at ?? 0);
  const playing = campaign.skirmish && campaign.skirmish.at !== seenAt ? campaign.skirmish : null;
  const shownStage = playing ? playing.stageIndex : campaign.stageIndex;
  const currentStage = campaign.stageIndex === 0 ? stage1 : campaign.stageIndex === 1 ? stage2 : null;

  const canPickChoice = (ch: CampaignChoiceOutcome): { ok: boolean; reason?: string } => {
    if (ch.reqPill && (game.pills?.[ch.reqPill] ?? 0) <= 0) {
      const name = PILLS.find((p) => p.key === ch.reqPill)?.name ?? ch.reqPill;
      return { ok: false, reason: `Needs 1 ${name}` };
    }
    if (ch.reqScroll && (game.scrolls?.[ch.reqScroll] ?? 0) <= 0) {
      const name = SCROLL_RECIPES.find((s) => s.key === ch.reqScroll)?.name ?? ch.reqScroll;
      return { ok: false, reason: `Needs 1 ${name}` };
    }
    if (ch.reqInfluence && (game.fame?.influence ?? 0) < ch.reqInfluence) {
      return { ok: false, reason: `Needs ${ch.reqInfluence} Influence (you have ${Math.floor(game.fame?.influence ?? 0)})` };
    }
    // A strength check as Combat Levels: a ratio of 0.9 asks a level below the campaign's (the Martial overhaul).
    const needLv = ch.reqPowerRatio ? target.recommendedPower + Math.round((ch.reqPowerRatio - 1) * 10) : 0;
    if (ch.reqPowerRatio && playerPower < needLv) {
      return { ok: false, reason: `Needs Combat Lv ${needLv}` };
    }
    return { ok: true };
  };

  const theme = bookThemeFor(target.linkedCompanionId);
  const pageRef = useRef<HTMLElement>(null);
  const pageKey = playing ? `fight-${playing.at}` : String(campaign.stageIndex);
  // A new page (the fight, the next stage) shows from its top when the last one had scrolled up past it.
  useEffect(() => {
    keepInView(pageRef.current, 12);
  }, [pageKey]);

  return (
    <div className="space-y-4">
      {/* Path of seals */}
      <ol className="flex items-start" aria-label="Campaign stages">
        {STAGES.map((st, idx) => {
          const done = shownStage > idx || (playing !== null && shownStage === idx);
          const active = shownStage === idx && !done;
          return (
            <li key={st.label} className="relative flex flex-1 flex-col items-center" aria-current={active ? "step" : undefined}>
              {idx > 0 && (
                <span aria-hidden="true" className="absolute right-1/2 top-[19px] mr-[22px] h-[3px] w-[calc(100%-44px)] overflow-hidden rounded-full bg-[color:var(--book-ink)]/15">
                  <span
                    className="block h-full origin-left rounded-full bg-[color:var(--book-ink)] transition-transform duration-500 ease-out"
                    style={{ transform: `scaleX(${shownStage >= idx ? 1 : 0})` }}
                  />
                </span>
              )}
              <span className={cx("relative transition-transform duration-300", active && "scale-110")}>
                <Seal
                  key={`${st.glyph}-${done ? "d" : active ? "a" : "f"}`}
                  glyph={done ? "成" : st.glyph}
                  tone={done ? "jade" : active ? "vermilion" : "muted"}
                  size={40}
                  stamp={active || done}
                />
              </span>
              <span className={cx("mt-1.5 text-center text-[11px] leading-tight", active ? "font-bold text-ink" : "font-medium text-ink-3")}>
                {st.label}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Modifiers */}
      <div className="flex flex-wrap justify-center gap-1.5">
        <Tag tone={campaign.heroHpPct >= 60 ? "jade" : campaign.heroHpPct >= 30 ? "gold" : "vermilion"}>
          Squad HP {campaign.heroHpPct}%
        </Tag>
        {campaign.heroAtkBuffPct > 0 && <Tag tone="jade">Morale +{campaign.heroAtkBuffPct}% ATK</Tag>}
        {throneCampaignBonus(game) > 0 && <Tag tone="jade">Marshal +{Math.round(throneCampaignBonus(game) * 100)}% ATK</Tag>}
        {campaign.bossWeakenPct > 0 && <Tag tone="jade">Boss −{campaign.bossWeakenPct}%</Tag>}
        {campaign.bossWeakenPct < 0 && <Tag tone="vermilion">Ambushed: boss +{Math.abs(campaign.bossWeakenPct)}%</Tag>}
        {campaign.bonusStones > 0 && <Tag tone="gold">+{campaign.bonusStones} loot stones</Tag>}
      </div>

      {/* The page of the march: framed in her flourishes, its tale set like her book. */}
      <section ref={pageRef} key={pageKey} className={cx("cs-page cs-turn relative scroll-mt-4 px-5 pb-6 pt-7", capClass(theme))}>
        {theme && <ThemeFrame theme={theme} />}
        <div className="relative">
          {playing ? (
            <SkirmishPlayback target={target} skirmish={playing} hpPct={campaign.heroHpPct} onMarchOn={() => setSeenAt(playing.at)} />
          ) : currentStage ? (
            <>
              <p className="text-center text-[11px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]">{STAGES[campaign.stageIndex]?.label}</p>
              <h2 className="mt-1 text-center font-heading text-[22px] leading-tight text-ink">{currentStage.subtitle || currentStage.title}</h2>
              {theme && <ThemeDivider theme={theme} small className="mt-2" />}
              <p className="story-prose mt-4 text-[15px] leading-[1.75] text-ink">{currentStage.narrative}</p>
              <Stagger className="mt-5 space-y-2">
                {currentStage.choices.map((ch, idx) => {
                  const check = canPickChoice(ch);
                  return (
                    <button
                      key={ch.label}
                      type="button"
                      disabled={!check.ok}
                      onClick={() => onResolveChoice(idx)}
                      className="cs-choice pressable flex min-h-[56px] w-full items-center gap-3 rounded-md px-3 py-2.5 text-left disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <span aria-hidden className="cs-choice-mark grid h-7 w-7 shrink-0 place-items-center rounded-[4px] font-heading text-[13px]">
                        {["壹", "貳", "參", "肆"][idx] ?? "·"}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13.5px] font-bold text-ink">{ch.label}</span>
                        <span className="mt-0.5 block text-[11.5px] leading-snug text-ink-3">
                          {check.ok ? ch.hint : <><span className="font-semibold text-vermilion">{check.reason}</span> · {ch.hint}</>}
                        </span>
                      </span>
                      <span className="shrink-0 text-[color:var(--book-ink)]">
                        <InkIcon name="chevronRight" size={18} />
                      </span>
                    </button>
                  );
                })}
              </Stagger>
            </>
          ) : (
            <>
              <p className="text-center text-[11px] font-bold uppercase tracking-[0.26em] text-[color:var(--book-ink)]">Throne Duel</p>
              <h2 className="mt-1 text-center font-heading text-[22px] leading-tight text-ink">{campaignFinale(target.id).place}</h2>
              {theme && <ThemeDivider theme={theme} small className="mt-2" />}
              <p className="story-prose mt-4 text-[15px] leading-[1.75] text-ink">
                {target.enemyName} makes {campaignFinale(target.id).them === "them" ? "their" : campaignFinale(target.id).them === "her" ? "her" : "his"} last stand while{" "}
                {target.rulerName} watches. Defeat {campaignFinale(target.id).them} to deliver your verdict.
              </p>
              <Button variant="primary" block className="btn-martial-surge mt-5" onClick={onLaunchBossDuel}>
                Confront {target.enemyName}
              </Button>
            </>
          )}
        </div>
      </section>

      {campaign.stageLog.length > 0 && (
        <About label={`Campaign log (${campaign.stageLog.length})`}>
          <ul className="space-y-1">
            {campaign.stageLog.map((line, i) => (
              <li key={i}>· {line}</li>
            ))}
          </ul>
        </About>
      )}

      <div className="text-center">
        <Button variant="quiet" size="sm" onClick={onAbandonCampaign} className="text-ink-3">
          Withdraw
        </Button>
      </div>
    </div>
  );
};
