// Building screens' panels: the Upgrades tab (restore, overseer, soil, stages, milestones),
// the Library, the Training Grounds, the Inner Pavilion, the Shadow Hall and the art header.

import React, { useState } from "react";
import { BUILDINGS, TECHNIQUES, pavilionGatheringSeats, pavilionGatheringWarmth, pavilionGiftBonus } from "../data/gameData";
import { MAX_SOIL_LEVEL, getSoilUpgrade, plotGrade, plotOpen } from "../data/garden";
import {
  BUILDING_ACTIVITY,
  BUILDING_FOR,
  BUILDING_SHORT_NAME,
  BUILDING_WORKS_UNBUILT,
  CostLine,
  ItemCost,
  LIBRARY_STUDIES,
  TRAINING_DRILLS,
  canPay,
  costLines,
  describeDrillReward,
  describeStudyReward,
  getBuildingPerks,
  getBuildingUpgradeCost,
  getCompanionHallFit,
  hallMasterRealLine,
  HALL_MASTER_MODES,
} from "../data/sectBuildings";
import {
  JobStation,
  TimedJob,
  buildDurationMs,
  hallBuildFactor,
  formatDuration,
} from "../data/timedActions";
import { Companion, GameState } from "../types/game";
import { JobProgressCard } from "./JobProgressCard";
import { DaoImg } from "./DaoImg";
import { getAllBuildingStages, getBuildingStageIndex } from "../data/buildingIllustrations";
import { HALL_STAGE_GIFT, HALL_STAGE_LEVELS } from "../game/hallStages";
import { BackLink, Button, ChoicePicker, InkIcon, ItemIcon, Panel, ProgressBar, ScrollHeader, Seal, Sheet, SmoothCollapse, StatTile, Stagger, cx } from "./ui";
import { BuildFirstNotice, CostChipRow, LaterFold, LockNote, SleekNeeds, SubHeading, costLineItem, splitSoon, type NeedSpec } from "./sect/SectParts";
import { useSleek } from "../utils/uiStyle";
import { openItemInfo } from "../utils/itemInfo";
import { DrillStage, StudyStage } from "./skills/HallStage";
import { TRAINING_RULES, levelProgress, maxRounds, nextTrainee, roundMs as drillRoundMs, trainees } from "../game/training";
import { insightLeftToday, insightMeasure, maxStudyRounds, studyRests, studySkillXp, studyTechnique } from "../game/study";
import { BatchPicker } from "./skills/skillUi";
import { PAVILION_RULES, incensePerDay, talkEveryLabel } from "../game/pavilion";
import { NET_RULES, hallAnswers, informants, orderPerDay, soughtPerDay, watchedRegions } from "../game/shadowNet";
import { threatWaitHours } from "../game/shadow";
import { THRONE_RULES, regionOrder } from "../game/throneBonus";
import { socialToday } from "../game/socialClock";
import { ZONES } from "../data/martial/zones";
import { canQueueBuild, freeCrews, queuePlace, underWork } from "../game/buildQueue";
import { BuildersWork } from "./sect/BuildersWork";
import { formatNum } from "../utils/formatNum";
import { scrollToWork } from "../utils/scrollToWork";
import { Portrait } from "./companions/shared";
import { Lock } from "lucide-react";
import { skipWhileClosed } from "../utils/closedSheet";

/** Compact "have / need" chips with item art for a cost. Red when short. (Also used by Expeditions.) */
export const CostChips: React.FC<{ lines: CostLine[] }> = ({ lines }) => <CostChipRow lines={lines} />;

/** Aptitude tier badge (S gold, A jade, B ink). */
export const TierBadge: React.FC<{ tier: "S" | "A" | "B"; className?: string }> = ({ tier, className }) => (
  <span
    className={cx(
      "inline-grid h-[18px] min-w-[18px] place-items-center rounded-[4px] px-1 text-[11px] font-extrabold leading-none text-white",
      tier === "S" ? "bg-gold" : tier === "A" ? "bg-jade" : "bg-ink-3",
      className
    )}
    aria-label={`Tier ${tier}`}
  >
    {tier}
  </span>
);

// ---------------------------------------------------------------------------
// Upgrades tab
// ---------------------------------------------------------------------------

/** 1st, 2nd, 3rd, 4th… (a hall's place in the builders' queue). */
const ordinal = (n: number) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th"}`;

interface BuildingUpgradesPanelProps {
  buildingId: string;
  game: GameState;
  onUpgrade: (buildingId: string) => void;
  onFocusJob: (station: JobStation, jobId?: string) => void;
  onHurryBuild?: (jobId: string) => void;
  /** Take this hall off the builders' queue (game/buildQueue.ts). */
  onUnqueue?: (buildingId: string) => void;
  onHireCrew?: () => void;
  /** Extra section shown under the upgrade (e.g. garden soil upgrades). The Hall Master is chosen from the hall's
   *  header strip, on every tab (owner, Dec 2026: one Hall Master control, not three). */
  children?: React.ReactNode;
}

export const BuildingUpgradesPanel: React.FC<BuildingUpgradesPanelProps> = ({
  buildingId,
  game,
  onUpgrade,
  onFocusJob,
  onHurryBuild,
  onUnqueue,
  onHireCrew,
  children,
}) => {
  const def = BUILDINGS.find((b) => b.id === buildingId);
  if (!def) return null;
  const name = BUILDING_SHORT_NAME[buildingId] ?? def.name;
  const level = game.buildings[buildingId] ?? 0;
  const isMax = level >= def.maxLevel;
  const buildingThis = underWork(game, buildingId);
  const busy = buildingThis || freeCrews(game) === 0;
  // While this hall's own level is being raised, the order on offer is the level after it (it can wait in the queue).
  const from = buildingThis ? level + 1 : level;
  const noMore = from >= def.maxLevel;
  const cost = getBuildingUpgradeCost(buildingId, from, game);
  const lines = costLines(game, cost);
  const affordable = lines.every((l) => l.ok);
  const place = queuePlace(game, buildingId);
  const canQueue = canQueueBuild(game, buildingId);
  const perks = getBuildingPerks(buildingId, game.companions);

  const assignedMasterSlot = game.buildingMasters?.[buildingId] ?? null;
  const assignedCompanion = assignedMasterSlot
    ? game.companions.find((c) => c.id === assignedMasterSlot.companionId && c.recruited) ?? null
    : null;
  const assignedFit =
    assignedCompanion && assignedMasterSlot
      ? getCompanionHallFit(assignedCompanion, buildingId, assignedMasterSlot.mode, Math.max(1, level))
      : null;

  // No Hall Master (once companions have joined): the work still goes ahead, only slower (hallBuildFactor).
  const rawDuration = buildDurationMs(from + 1);
  const effectiveDuration = Math.max(4_000, Math.round(rawDuration * hallBuildFactor(game, buildingId, assignedFit?.tier)));

  const stages = getAllBuildingStages(buildingId);
  const currentStageIndex = getBuildingStageIndex(level);
  const canUpgrade = !isMax && !busy && affordable;
  // The hall's ladder: what each level opens, with its new looks (Lv.4, 7, 10) among them (owner, Dec 2026: “hard
  // to know what the point of upgrading is”).
  const ladder = [
    ...perks.milestones,
    ...(stages ?? [])
      .filter((st) => st.stageIndex >= 2)
      .map((st) => ({
        level: HALL_STAGE_LEVELS[st.stageIndex],
        text: `New look: ${st.stageLabel} · +${HALL_STAGE_GIFT[st.stageIndex]} Dao Insight`,
      })),
  ].sort((a, b) => a.level - b.level);
  const nextUnlock = ladder.find((m) => m.level > level);

  return (
    <div className="space-y-4">
      <BuildersWork game={game} buildingId={buildingId} onFocusJob={onFocusJob} onHurryBuild={onHurryBuild} onUnqueue={onUnqueue} onHireCrew={onHireCrew} />

      {/* Main action: restore / upgrade */}
      <Panel animate>
        <ScrollHeader
          title={isMax ? `${name} fully restored` : level === 0 ? `Restore ${name}` : `Upgrade ${name}`}
          meta={`Lv.${level}/${def.maxLevel}`}
        />
        <dl className="divide-y divide-[color:var(--hairline)] text-[12.5px]">
          <div className="flex gap-3 pb-1.5">
            <dt className="w-10 shrink-0 font-semibold text-ink-3">Now</dt>
            <dd className="min-w-0 flex-1 text-ink">{def.effectSummary(level)}</dd>
          </div>
          {!isMax && (
            <div className="flex gap-3 py-1.5">
              <dt className="w-10 shrink-0 font-semibold text-ink-3">Next</dt>
              <dd className="min-w-0 flex-1 font-semibold text-jade">{def.effectSummary(level + 1)}</dd>
            </div>
          )}
          {nextUnlock && (
            <div className="flex gap-3 pt-1.5">
              <dt className="w-10 shrink-0 font-semibold text-gold">Lv.{nextUnlock.level}</dt>
              <dd className="min-w-0 flex-1 font-semibold text-ink">{nextUnlock.text}</dd>
            </div>
          )}
        </dl>

        {!noMore && (
          <>
            <SubHeading
              className="mt-3"
              right={
                <span className="text-[11.5px] tabular-nums text-ink-3">
                  {formatDuration(effectiveDuration)}
                  {effectiveDuration < rawDuration && (
                    <span className="ml-1 font-semibold text-jade">
                      (−{Math.round((1 - effectiveDuration / rawDuration) * 100)}%)
                    </span>
                  )}
                  {effectiveDuration > rawDuration && (
                    <span className="ml-1 font-semibold text-vermilion">(+{Math.round((effectiveDuration / rawDuration - 1) * 100)}%, no Hall Master)</span>
                  )}
                </span>
              }
            >
              {buildingThis ? `Lv.${from + 1} materials` : "Materials"}
            </SubHeading>
            <CostChipRow lines={lines} />
          </>
        )}

        {noMore ? null : place > 0 ? (
          <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
            <Button variant="ghost" block disabled>
              Queued · {ordinal(place)} · Lv.{from + 1}
            </Button>
            <Button variant="quiet" onClick={() => onUnqueue?.(buildingId)}>
              Take off
            </Button>
          </div>
        ) : (
          <Button
            variant={canUpgrade ? "gold" : canQueue ? "primary" : "ghost"}
            fx={canUpgrade ? "shimmer" : undefined}
            block
            className="mt-3"
            disabled={!canUpgrade && !canQueue}
            onClick={() => onUpgrade(buildingId)}
            icon={canUpgrade ? <InkIcon name="sect" size={18} /> : undefined}
          >
            {canQueue ? `Queue Lv.${from + 1}` : buildingThis ? "Restoring…" : !affordable ? "Not enough materials" : level === 0 ? "Restore to Lv.1" : `Upgrade to Lv.${level + 1}`}
          </Button>
        )}
        {!noMore && affordable && (place > 0 || canQueue) && (
          <p className="mt-2 text-[11.5px] leading-snug text-ink-3">Starts by itself · paid then</p>
        )}
        {!noMore && !affordable && (
          <p className="mt-2 text-[11.5px] leading-snug text-ink-3">
            Ore, timber, beast parts: Spirit Vein · herbs: Garden
          </p>
        )}
      </Panel>

      {children}

      {stages && (
        <Panel>
          <ScrollHeader title="Restoration stages" meta={`${currentStageIndex + 1}/${stages.length}`} />
          <Stagger className="no-scrollbar smooth-scroll -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-0.5">
            {stages.map((st) => {
              const isCurrent = st.stageIndex === currentStageIndex;
              const isUnlocked = currentStageIndex >= st.stageIndex;
              return (
                <div key={`${buildingId}_stage_${st.stageIndex}`} className="w-[118px] shrink-0 snap-start">
                  <div
                    className={cx(
                      "relative aspect-[4/3] overflow-hidden rounded-lg border bg-lacquer",
                      isCurrent ? "border-gold shadow-[0_0_0_1px_var(--gold)]" : "border-ink-2/25"
                    )}
                  >
                    <DaoImg
                      src={st.imageUrl}
                      alt={st.stageLabel}
                      style={{
                        objectPosition: st.objectPosition ?? "center",
                        filter: !isUnlocked
                          ? `${st.imageFilter ? `${st.imageFilter} ` : ""}grayscale(0.6) brightness(0.62)`
                          : st.imageFilter,
                      }}
                      className="h-full w-full object-cover"
                    />
                    {!isUnlocked && (
                      <span className="absolute inset-0 grid place-items-center text-[#f1eee6]">
                        <InkIcon name="lock" size={18} />
                      </span>
                    )}
                    {isCurrent && (
                      <Seal glyph="今" tone="gold" size={18} className="absolute left-1 top-1" label="Current stage" />
                    )}
                  </div>
                  <div className={cx("mt-1 truncate text-[11px] font-semibold", isCurrent ? "text-ink" : "text-ink-3")}>
                    {st.stageLabel}
                  </div>
                  <div className="truncate text-[11px] tabular-nums text-ink-3">{st.reqDesc}</div>
                </div>
              );
            })}
          </Stagger>
        </Panel>
      )}

      {(perks.perLevel.length > 0 || ladder.length > 0) && (
        <Panel>
          <ScrollHeader title="Perks" />
          {perks.perLevel.length > 0 && (
            <ul className="mb-1.5 space-y-0.5">
              {perks.perLevel.map((t) => (
                <li key={t} className="text-[12px] font-semibold text-jade">
                  + {t}
                </li>
              ))}
            </ul>
          )}
          {ladder.length > 0 && (
            <ul className="divide-y divide-[color:var(--hairline)]">
              {ladder.map((m, i) => {
                const reached = level >= m.level;
                return (
                  <li key={`${m.level}_${i}`} className="flex items-center gap-2.5 py-2">
                    <Seal glyph={reached ? "成" : "未"} tone={reached ? "jade" : "muted"} size={20} />
                    <span className={cx("min-w-0 flex-1 text-[12.5px] leading-snug", reached ? "text-ink" : "text-ink-3")}>
                      {m.text}
                    </span>
                    <span className="shrink-0 text-[11px] font-semibold tabular-nums text-gold">
                      {m.level === 0 ? "Start" : `Lv.${m.level}`}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Hall Master picker (a sheet, from the hall's header strip)
// ---------------------------------------------------------------------------

const HallMasterPickerView: React.FC<{
  open: boolean;
  onClose: () => void;
  buildingId: string;
  game: GameState;
  onAssignMaster?: (buildingId: string, companionId: string | null, mode: "asked" | "ordered") => void;
}> = ({ open, onClose, buildingId, game, onAssignMaster }) => {
  const level = game.buildings[buildingId] ?? 0;
  const name = BUILDING_SHORT_NAME[buildingId] ?? buildingId;
  const recruited = game.companions.filter((c) => c.recruited && !c.staysInDomain);
  const slot = game.buildingMasters?.[buildingId] ?? null;
  // Who does the most for this hall's own work comes first (a grown A outdoes a new S).
  const own = (f: ReturnType<typeof getCompanionHallFit>) => f.workPct + f.growSpeedPct + f.gatherSpeedPct;
  const sorted = [...recruited].sort((a, b) => {
    const fitA = getCompanionHallFit(a, buildingId, "asked", Math.max(1, level));
    const fitB = getCompanionHallFit(b, buildingId, "asked", Math.max(1, level));
    return own(fitB) - own(fitA) || b.level - a.level;
  });
  const assign = (id: string, mode: "asked" | "ordered") => {
    onAssignMaster?.(buildingId, id, mode);
    onClose();
  };
  return (
    <Sheet open={open} onClose={onClose} title="Choose a Hall Master" subtitle={name}>
      {sorted.length === 0 ? (
        <p className="text-[12.5px] leading-snug text-ink-3">No companions yet · see the Mountain Gate</p>
      ) : (
        <>
        <dl className="mb-2 space-y-0.5 text-[11.5px] leading-snug text-ink-3">
          {HALL_MASTER_MODES.map((m) => (
            <div key={m.mode} className="flex gap-2">
              <dt className="w-12 shrink-0 font-bold text-ink-2">{m.label}</dt>
              <dd className="min-w-0 flex-1">{m.facts}</dd>
            </div>
          ))}
        </dl>
        <ul className="divide-y divide-[color:var(--hairline)] border-t border-[color:var(--hairline)] pt-2.5">
          {sorted.map((comp) => {
            const fitAsked = getCompanionHallFit(comp, buildingId, "asked", Math.max(1, level));
            // What each way of naming them really adds beside the other halls' masters (caps counted).
            const realAsked = hallMasterRealLine(game, buildingId, comp, "asked");
            const realOrdered = hallMasterRealLine(game, buildingId, comp, "ordered");
            const currentMode = slot?.companionId === comp.id ? slot.mode : null;
            const otherHallId = Object.entries(game.buildingMasters ?? {}).find(
              ([bId, m]) => bId !== buildingId && m?.companionId === comp.id
            )?.[0];
            const otherHallName = otherHallId ? BUILDING_SHORT_NAME[otherHallId] ?? otherHallId : null;
            return (
              <li key={comp.id} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2.5">
                  <DaoImg
                    src={comp.portraitUrl}
                    alt={comp.name}
                    className={cx(
                      "h-10 w-10 shrink-0 rounded-lg border object-cover object-top",
                      currentMode ? "border-gold" : "border-ink-2/25"
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{comp.name}</span>
                      <TierBadge tier={fitAsked.tier} />
                      <span className="shrink-0 text-[11px] tabular-nums text-ink-3">Lv.{comp.level}</span>
                      {currentMode && onAssignMaster && (
                        <Button
                          variant="quiet"
                          size="sm"
                          className="ml-auto shrink-0"
                          onClick={() => {
                            onAssignMaster(buildingId, null, "asked");
                            onClose();
                          }}
                        >
                          Relieve
                        </Button>
                      )}
                    </div>
                    <div className="text-[11.5px] leading-snug text-ink-3">
                      {otherHallName ? `Hall Master of ${otherHallName} · ` : ""}
                      {realAsked}
                    </div>
                    {realOrdered !== realAsked && <div className="text-[11.5px] leading-snug text-ink-3">Decree: {realOrdered}</div>}
                  </div>
                </div>
                {onAssignMaster && (
                  <div className="mt-1.5 grid grid-cols-2 gap-2 pl-[50px]">
                    <Button
                      variant={currentMode === "asked" ? "jade" : "ghost"}
                      size="sm"
                      title={`Ask kindly: ${realAsked}`}
                      onClick={() => assign(comp.id, "asked")}
                    >
                      {currentMode === "asked" ? "Asked ✓" : "Ask kindly"}
                    </Button>
                    <Button
                      variant={currentMode === "ordered" ? "jade" : "ghost"}
                      size="sm"
                      title={`Order by decree: ${realOrdered}`}
                      onClick={() => assign(comp.id, "ordered")}
                    >
                      {currentMode === "ordered" ? "Decreed ✓" : "Decree"}
                    </Button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        </>
      )}
    </Sheet>
  );
};

// ---------------------------------------------------------------------------
// Garden soil upgrades (shown inside the Garden's Upgrades tab)
// ---------------------------------------------------------------------------

const SOIL_SWATCH = ["#d9c7a4", "#b8946a", "#8a6a45", "#4f6b4a"];

export const SoilUpgradesSection: React.FC<{
  game: GameState;
  onUpgradeSoil: (index: number) => void;
}> = ({ game, onUpgradeSoil }) => {
  const terrace = game.buildings.herb_terrace ?? 0;
  // One line while no soil can be worked yet, then only the plots that are open (it listed nine identical locked rows,
  // plots not yet cleared among them; audit, Dec 2026).
  const firstReq = getSoilUpgrade(0)?.reqTerrace ?? 0;
  const shut = terrace < firstReq;
  // Plots that can only wait (their next soil needs a higher Terrace, or they are at the top) share one line per soil
  // level: nine rows said “Soil 2/3 · Herb Terrace Lv.6” (owner's save, Dec 2026).
  const waiting = new Map<number, number>();
  game.plots.forEach((plot, i) => {
    if (!plotOpen(i, terrace)) return;
    const lvl = plot.level ?? 0;
    const up = getSoilUpgrade(lvl);
    if (!up || terrace < up.reqTerrace) waiting.set(lvl, (waiting.get(lvl) ?? 0) + 1);
  });
  return (
    <Panel>
      <ScrollHeader title="Plot soil" meta={`max ${MAX_SOIL_LEVEL}`} />
      <p className="mb-1 text-[12px] leading-snug text-ink-3">Richer soil, better crops on that plot</p>
      {shut ? (
        <LockNote>Herb Terrace Lv.{firstReq}</LockNote>
      ) : (
      <ul className="divide-y divide-[color:var(--hairline)]">
        {game.plots.map((plot, i) => {
          if (!plotOpen(i, terrace)) return null;
          const lvl = plot.level ?? 0;
          const up = getSoilUpgrade(lvl);
          const locked = up ? terrace < up.reqTerrace : false;
          if (!up || locked) return null;
          const cost: ItemCost | null = up ? { stones: up.stones, resources: up.materials } : null;
          const lines = cost ? costLines(game, cost) : [];
          const ok = cost ? canPay(game, cost) : false;
          const grade = plotGrade({ ...plot, crop: plot.crop ?? "grass", watered: plot.watered }, terrace);
          return (
            <li key={i} className="py-2.5 last:pb-0">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-8 w-8 shrink-0 rounded-md border border-[#8b7352] shadow-[inset_0_-3px_0_rgba(0,0,0,0.15)]"
                  style={{ background: SOIL_SWATCH[lvl] ?? SOIL_SWATCH[3] }}
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-ink">
                    Plot {i + 1} · Soil {lvl}/{MAX_SOIL_LEVEL}
                  </div>
                  <div className="text-[11.5px] leading-snug text-ink-3">
                    {plot.crop ? `Growing · expected ${grade.grade}` : "Empty"}
                  </div>
                </div>
                {!up ? (
                  <span className="shrink-0 text-[12px] font-semibold text-jade">Max</span>
                ) : locked ? (
                  <LockNote>Herb Terrace Lv.{up.reqTerrace}</LockNote>
                ) : (
                  <Button variant={ok ? "gold" : "ghost"} size="sm" disabled={!ok} onClick={() => onUpgradeSoil(i)}>
                    {up.label}
                  </Button>
                )}
              </div>
              {up && !locked && <CostChipRow className="mt-1.5 pl-[42px]" lines={lines} />}
            </li>
          );
        })}
        {[...waiting.entries()].sort((x, y) => x[0] - y[0]).map(([lvl, count]) => {
          const up = getSoilUpgrade(lvl);
          return (
            <li key={`wait-${lvl}`} className="flex items-center gap-2.5 py-2.5 last:pb-0">
              <span
                aria-hidden="true"
                className="h-8 w-8 shrink-0 rounded-md border border-[#8b7352] shadow-[inset_0_-3px_0_rgba(0,0,0,0.15)]"
                style={{ background: SOIL_SWATCH[lvl] ?? SOIL_SWATCH[3] }}
              />
              <span className="min-w-0 flex-1 text-[13px] font-semibold text-ink">
                {count} plot{count === 1 ? "" : "s"} · Soil {lvl}/{MAX_SOIL_LEVEL}
              </span>
              {up ? <LockNote>Herb Terrace Lv.{up.reqTerrace}</LockNote> : <span className="shrink-0 text-[12px] font-semibold text-jade">Max</span>}
            </li>
          );
        })}
      </ul>
      )}
    </Panel>
  );
};

// ---------------------------------------------------------------------------
// A study or drill row (Library, Training Grounds)
// ---------------------------------------------------------------------------

/**
 * One study or drill as a table row (owner, Dec 2026: “I love clearly aligned buttons and text”): the seal; the name
 * (a tap unfolds the description) and what it gives on one left edge; underneath, its costs on one line beside the
 * action, which sits in a column of one width on the right edge, a lock and the level in its place while closed.
 * Sleek draws the costs as icon and amount (a tap on one opens the item's sheet); Classic keeps the have/need chips.
 */
const HallWorkRow: React.FC<{
  seal: React.ReactNode;
  name: string;
  desc: string;
  reward: string;
  lines: CostLine[];
  /** "Archive Lv.2" while it is closed. */
  lock?: string;
  action: React.ReactNode;
  /** An order of several rounds: the costs are shown for all of them. */
  times?: number;
}> = ({ seal, name, desc, reward, lines, lock, action, times = 1 }) => {
  const sleek = useSleek();
  const [open, setOpen] = useState(false);
  const needs: NeedSpec[] = lines.map((l) => {
    const item = costLineItem(l.id);
    return { kind: item?.kind, itemKey: item?.key, stones: l.id === "stones", label: l.label, have: l.have, need: l.need };
  });
  return (
    <li className="py-3 last:pb-0">
      <div className="grid grid-cols-[34px_minmax(0,1fr)_112px] items-center gap-x-3 gap-y-1">
        <div className={cx("col-start-1 row-span-2 row-start-1 self-start", lock && "opacity-70")}>{seal}</div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="col-span-2 col-start-2 row-start-1 min-w-0 text-left"
        >
          <span className="block truncate text-[14px] font-bold leading-tight text-ink">{name}</span>
        </button>
        <p className="col-span-2 col-start-2 row-start-2 truncate text-[11.5px] font-semibold text-jade">{reward}</p>
        <div className="col-span-2 col-start-2 row-start-3 min-w-0">
          <SmoothCollapse open={open}>
            <p className="pb-1 text-[12px] leading-snug text-ink-3">{desc}</p>
          </SmoothCollapse>
        </div>
        <div className="col-start-2 row-start-4 flex min-w-0 flex-wrap items-center gap-1">
          {lines.length === 0 ? (
            <span className="text-[11.5px] font-semibold text-jade">Free</span>
          ) : sleek ? (
            <SleekNeeds needs={needs} times={times} />
          ) : (
            <CostChipRow lines={lines} />
          )}
        </div>
        <div className="col-start-3 row-start-4 flex justify-end">
          {lock ? (
            <span
              aria-label={`Needs ${lock}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-[12px] font-semibold tabular-nums text-ink-3"
            >
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {lock}
            </span>
          ) : (
            action
          )}
        </div>
      </div>
    </li>
  );
};

// ---------------------------------------------------------------------------
// Library
// ---------------------------------------------------------------------------

export const LibraryPanel: React.FC<{
  game: GameState;
  job: TimedJob | null;
  onStartStudy: (id: string, rounds: number) => void;
  onStopStudy: (jobId: string) => void;
  onFocusJob: (station: JobStation, jobId?: string) => void;
  onOpenUpgrades: () => void;
}> = ({ game, job, onStartStudy, onStopStudy, onFocusJob, onOpenUpgrades }) => {
  const level = game.buildings.scripture_tower ?? 0;
  const [rounds, setRounds] = useState(10);
  const studies = splitSoon(LIBRARY_STUDIES, (st) => level >= st.minLevel);
  const insightCap = insightMeasure(level);
  const insightLeft = insightLeftToday(game);
  const tech = studyTechnique(game);
  const techName = tech ? TECHNIQUES.find((t) => t.id === tech)?.name : null;
  const studyRow = (s: (typeof LIBRARY_STUDIES)[number]) => {
    const unlocked = level >= s.minLevel;
    const rests = unlocked ? studyRests(game, s) : null;
    const most = unlocked ? maxStudyRounds(game, s) : 0;
    const n = Math.max(1, Math.min(rounds, most));
    const can = unlocked && most >= 1 && !job;
    // What a round gives, with what bounds it: the technique it deepens, today's Insight still to be had.
    const reward =
      rests === "mastered"
        ? "Every technique mastered"
        : `${describeStudyReward(s, studySkillXp(game, s))}${s.reward.masterySec && techName ? ` · ${techName}` : ""}${s.reward.insight ? ` · ${insightLeft}/${insightCap} today` : ""}`;
    return (
      <HallWorkRow
        key={s.id}
        seal={<Seal glyph="書" tone={unlocked && !rests ? "ink" : "muted"} size={34} />}
        name={s.name}
        desc={s.desc}
        reward={reward}
        lines={costLines(game, s.cost)}
        times={n}
        lock={unlocked ? undefined : `Archive Lv.${s.minLevel}`}
        action={
          <Button
            variant={can ? "primary" : "ghost"}
            size="sm"
            className="w-full whitespace-nowrap !px-2"
            disabled={!can}
            onClick={() => {
              onStartStudy(s.id, n);
              scrollToWork();
            }}
          >
            {job ? "Studying…" : rests === "mastered" ? "Mastered" : rests === "insight" ? "Tomorrow" : most < 1 ? "Study" : `Study ×${formatNum(n)}`}
          </Button>
        }
      />
    );
  };
  return (
    <div className="space-y-4">
      {/* The desk's card only while a study runs: idle, it took a whole card to say nothing (owner, Dec 2026). */}
      {job && (
        <div data-work-top>
          <JobProgressCard station="library" scene={<StudyStage job={job} />} job={job} idleHint="" onFocus={onFocusJob} onCancel={onStopStudy} />
        </div>
      )}
      {level === 0 && <BuildFirstNotice name="The Archive" onOpenUpgrades={onOpenUpgrades} />}
      <Panel>
        <ScrollHeader
          title="Studies"
          meta={<span className={job ? "font-semibold text-jade" : undefined}>{job ? "Desk · 1/1" : level > 0 ? "Desk · idle · 0/1" : `${LIBRARY_STUDIES.length}`}</span>}
        />
        <BatchPicker
          value={rounds}
          max={STUDY_ALL}
          all
          onChange={setRounds}
          info={`Rounds run one after another, while you are away too · supplies paid up front · stopping gives back the rest. Dao Insight: ${insightCap} a day here${level < (BUILDINGS.find((b) => b.id === "scripture_tower")?.maxLevel ?? 0) ? `, ${insightMeasure(level + 1)} at Lv.${level + 1}` : ""}. Manuals give more the higher the craft.`}
        />
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {studies.now.map(studyRow)}
        </Stagger>
        <LaterFold items={studies.later} render={studyRow} />
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Training Grounds
// ---------------------------------------------------------------------------

/** “All” on the Archive's rounds tray: as many as the supplies, a night away and the study itself allow. */
const STUDY_ALL = 100_000;

/** “All” on the rounds tray: as many as the supplies and a night away allow (game/training.ts maxRounds). */
const TRAIN_ALL = 100_000;

export const TrainingGroundsPanel: React.FC<{
  game: GameState;
  job: TimedJob | null;
  onStartDrill: (drillId: string, who: string, rounds: number) => void;
  onStopDrill: (jobId: string) => void;
  onFocusJob: (station: JobStation, jobId?: string) => void;
  onOpenUpgrades: () => void;
}> = ({ game, job, onStartDrill, onStopDrill, onFocusJob, onOpenUpgrades }) => {
  const level = game.buildings.martial_arena ?? 0;
  // Lowest first: they are the ones a drill does most for. Those at the top are done.
  const roster: Companion[] = trainees(game).sort((a, b) => a.level - b.level);
  const everyone = game.companions.filter((c) => c.recruited && !c.staysInDomain).length;
  const SECT = TRAINING_RULES.wholeSect;
  const [who, setWho] = useState<string>(SECT);
  const [rounds, setRounds] = useState(10);
  const picked = roster.find((c) => c.id === who) ?? null;
  const sect = !picked;
  const next = nextTrainee(game);
  const drills = splitSoon(TRAINING_DRILLS, (d) => level >= d.minLevel);
  const drillRow = (d: (typeof TRAINING_DRILLS)[number]) => {
    const unlocked = level >= d.minLevel;
    const most = maxRounds(game, d);
    const n = Math.max(1, Math.min(rounds, most));
    const can = unlocked && most >= 1 && !job && roster.length > 0;
    const unit = drillRoundMs(game, d);
    return (
      <HallWorkRow
        key={d.id}
        seal={<Seal glyph="武" tone={unlocked ? "vermilion" : "muted"} size={34} />}
        name={d.name}
        desc={d.desc}
        reward={`${describeDrillReward(d, level)} · ${formatDuration(unit)}`}
        lines={costLines(game, d.cost)}
        times={n}
        lock={unlocked ? undefined : `Grounds Lv.${d.minLevel}`}
        action={
          <Button
            variant={can ? "primary" : "ghost"}
            size="sm"
            className="w-full whitespace-nowrap !px-2"
            disabled={!can}
            onClick={() => {
              onStartDrill(d.id, sect ? SECT : picked.id, n);
              scrollToWork();
            }}
          >
            {job ? "Training…" : roster.length === 0 ? "No trainee" : most < 1 ? "Train" : `Train ×${formatNum(n)}`}
          </Button>
        }
      />
    );
  };
  const prog = picked ? levelProgress(picked) : null;
  return (
    <div className="space-y-4">
      {job && (
        <div data-work-top>
          <JobProgressCard station="training" scene={<DrillStage game={game} job={job} />} job={job} idleHint="" onFocus={onFocusJob} onCancel={onStopDrill} />
        </div>
      )}
      {level === 0 && <BuildFirstNotice name="Training Grounds" onOpenUpgrades={onOpenUpgrades} />}

      <Panel>
        <ScrollHeader title="Trainee" meta={everyone ? `${roster.length}/${everyone}` : undefined} />
        {everyone === 0 ? (
          <p className="text-[12px] text-ink-3">No companions yet · recruit at the Mountain Gate</p>
        ) : roster.length === 0 ? (
          <p className="text-[12px] text-ink-3">Everyone stands at Lv.{TRAINING_RULES.maxLevel}</p>
        ) : (
          <>
            {/* One chip that unrolls the roster (like the Garden Keeper's), so the Drills sit right below it. The first
                choice trains everyone in turn, so an order needs no picking at all. */}
            <ChoicePicker
              label="Trainee"
              value={sect ? SECT : picked.id}
              onChange={setWho}
              options={[
                { value: SECT, label: "Whole sect", sub: next ? `Lowest first · ${next.name} Lv.${next.level}` : "Lowest first", icon: <Seal glyph="宗" tone="jade" size={32} /> },
                ...roster.map((c) => ({
                  value: c.id,
                  label: c.name,
                  sub: `Lv.${c.level}`,
                  icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
                })),
              ]}
            />
            {picked && prog && (
              <div className="mt-3 flex items-center gap-2 text-[11.5px] tabular-nums text-ink-3">
                <span className="shrink-0 font-bold text-ink-2">Lv.{picked.level}</span>
                <span className="h-1.5 min-w-0 flex-1 bar-groove overflow-hidden rounded-full">
                  <span className="block h-full origin-left rounded-full bar-jade" style={{ transform: `scaleX(${prog.ratio})` }} />
                </span>
                <span className="shrink-0">{formatNum(prog.left)} XP to Lv.{picked.level + 1}</span>
              </div>
            )}
          </>
        )}
      </Panel>

      <Panel>
        <ScrollHeader
          title="Drills"
          meta={<span className={job ? "font-semibold text-jade" : undefined}>{job ? "Grounds · 1/1" : level > 0 ? "Grounds · idle · 0/1" : `${TRAINING_DRILLS.length}`}</span>}
        />
        {/* What a round is for, in plain sight (owner, Dec 2026: “not sure what to do” at the Training Grounds). */}
        <p className="-mt-1 mb-3 truncate text-[11.5px] text-ink-3">Battle experience · the hunt’s levels · runs while away</p>
        <BatchPicker
          value={rounds}
          max={TRAIN_ALL}
          all
          onChange={setRounds}
          info="Rounds run one after another, while you are away too · supplies paid up front · stopping gives back the rest. Each level of the Grounds: +10% experience, shorter rounds."
        />
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {drills.now.map(drillRow)}
        </Stagger>
        <LaterFold items={drills.later} render={drillRow} />
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Inner Pavilion (jade_pavilion) & Shadow Hall (shadow_hall)
// ---------------------------------------------------------------------------

export const InnerPavilionPanel: React.FC<{
  game: GameState;
  onOpenUpgrades: () => void;
  onOpenPavilion?: () => void;
  /** The gathering itself, held here (the hall was five figures and a button that left for Companions; audit, Dec 2026). */
  gathering?: React.ReactNode;
}> = ({ game, onOpenUpgrades, onOpenPavilion, gathering }) => {
  const level = game.buildings.jade_pavilion ?? 0;
  const residents = game.companions.filter((c) => c.recruited && !c.staysInDomain);
  const incenseCount = game.pills.lotusIncense ?? 0;
  const romanceBonus = pavilionGiftBonus(game);
  const auraPct = level * 8;
  const burners = incensePerDay(level);

  return (
    <div className="space-y-4">
      {level === 0 && <BuildFirstNotice name="Inner Pavilion" onOpenUpgrades={onOpenUpgrades} />}
      <Panel animate>
        <ScrollHeader title="Sanctuary" />
        <div className="grid grid-cols-2 gap-2">
          <StatTile label="Companion aura" value={`+${auraPct}% Qi`} tone="jade" />
          <StatTile label="Gift bond" value={`+${romanceBonus}`} tone="vermilion" sub="per gift" />
          <StatTile label="Gatherings" value={`+${Math.round((pavilionGatheringWarmth(game) - 1) * 100)}%`} sub="bonds built" />
          <StatTile label="Residents" value={residents.length} />
          {/* The later levels' standing work (game/pavilion.ts): unlit, the tiles say at which level. */}
          <StatTile label="Burners" value={burners > 0 ? `+${burners} a day` : `Lv.${PAVILION_RULES.fromLevel}`} tone={burners > 0 ? "gold" : undefined} sub="Lotus Incense" />
          <StatTile label="Talks" value={`every ${talkEveryLabel(game)}`} sub={level < PAVILION_RULES.fromLevel ? `sooner from Lv.${PAVILION_RULES.fromLevel}` : "each companion"} />
          {/* The incense is an item: a tap opens its sheet (the Alchemy Hall brews it; gifts and the Household burn it). */}
          <button
            type="button"
            onClick={() => openItemInfo("pill", "lotusIncense", undefined, true)}
            aria-label={`Lotus incense: ${incenseCount} held`}
            className="pressable col-span-2 flex min-h-[44px] items-center gap-2.5 rounded-md bg-paper-4 px-2.5 py-1.5 text-left"
          >
            <ItemIcon kind="pill" itemKey="lotusIncense" size={32} />
            <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-ink">Lotus incense</span>
            <span className={cx("shrink-0 text-[15px] font-bold tabular-nums", incenseCount > 0 ? "text-gold" : "text-ink-3")}>{incenseCount}</span>
            <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />
          </button>
        </div>
        {!gathering && onOpenPavilion && (
          <Button
            variant="primary"
            block
            className="mt-3"
            disabled={level === 0 || residents.length === 0}
            onClick={onOpenPavilion}
            icon={<InkIcon name="companions" size={18} />}
          >
            {level === 0 ? "Needs the Pavilion" : residents.length === 0 ? "No companions yet" : "Host a gathering"}
          </Button>
        )}
      </Panel>
      {level > 0 && gathering}
    </div>
  );
};

export const ShadowHallPanel: React.FC<{
  game: GameState;
  onOpenUpgrades: () => void;
  onOpenExpeditions?: (view: "raids" | "fame") => void;
  onSeekRumor?: () => void;
  onOpenThreat?: () => void;
  onOpenWord?: () => void;
}> = ({ game, onOpenUpgrades, onOpenExpeditions, onSeekRumor, onOpenThreat, onOpenWord }) => {
  const level = game.buildings.shadow_hall ?? 0;
  const watched = watchedRegions(game);
  const posts = informants(level);
  const threat = game.shadow?.threat ?? null;
  const records = game.shadow?.records ?? [];
  const sent = records.filter((r) => r.outcome === "won" || r.outcome === "fled").length;
  const lost = records.length - sent;
  const sought = socialToday(game).sought ?? 0;
  const perDay = soughtPerDay(level);
  const waiting = game.pendingDispatches.length > 0;
  const conquests = game.conqueredRealms.length;

  return (
    <div className="space-y-4">
      {level === 0 && <BuildFirstNotice name="Shadow Hall" onOpenUpgrades={onOpenUpgrades} />}
      {/* The informants post themselves where Order is lowest and raise it day by day (game/shadowNet.ts). */}
      <Panel animate>
        <ScrollHeader title="Informants" meta={level > 0 ? `${Math.min(posts, watched.length)}/${posts} posted` : undefined} />
        <p className="-mt-1 mb-3 truncate text-[11.5px] text-ink-3">
          Order +{orderPerDay(game)} a day · at {THRONE_RULES.orderHigh}: +{Math.round(THRONE_RULES.orderBoost * 100)}% hunt spoils there
        </p>
        {level > 0 && watched.length === 0 ? (
          <p className="text-[12.5px] text-ink-3">Every region settled</p>
        ) : (
          <ul className="space-y-3">
            {watched.map((zi) => {
              const order = regionOrder(game, zi);
              const days = Math.max(0, Math.ceil((THRONE_RULES.orderHigh - order) / orderPerDay(game)));
              return (
                <li key={zi}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="min-w-0 truncate text-[13.5px] font-semibold text-ink">{ZONES[zi]?.name}</span>
                    <span className={cx("shrink-0 text-[11.5px] tabular-nums", order >= THRONE_RULES.orderHigh ? "font-semibold text-jade" : "text-ink-3")}>
                      Order {order}
                      {order >= THRONE_RULES.orderHigh ? " · settled" : ` · ${days}d to ${THRONE_RULES.orderHigh}`}
                    </span>
                  </div>
                  <ProgressBar value={order / 100} tone={order >= THRONE_RULES.orderHigh ? "jade" : "gold"} size="sm" className="mt-1.5" label={`Order in ${ZONES[zi]?.name}`} />
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
      <Panel>
        <ScrollHeader title="Under your shadow" meta={records.length > 0 ? `${sent} sent off${lost > 0 ? ` · ${lost} lost` : ""}` : undefined} />
        <p className="-mt-1 mb-3 truncate text-[11.5px] text-ink-3">
          Waits {threatWaitHours(game)}h for you{hallAnswers(game) ? " · those who would flee are sent off for you" : ""}
        </p>
        {threat ? (
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-[13.5px] font-semibold text-ink">{ZONES[threat.zi]?.name}</div>
              <div className="truncate text-[11.5px] text-ink-3">
                Lv.{threat.foeLevel} · {Math.max(0, Math.ceil((threat.until - Date.now()) / 3_600_000))}h left
              </div>
            </div>
            {onOpenThreat && (
              <Button variant="primary" size="sm" className="shrink-0" onClick={onOpenThreat}>
                Hear it
              </Button>
            )}
          </div>
        ) : (
          <p className="text-[12.5px] text-ink-3">Quiet for now</p>
        )}
        {level > 0 && !hallAnswers(game) && <LockNote className="mt-1">Shadow Hall Lv.{NET_RULES.answerLevel} · send off those who would flee</LockNote>}
      </Panel>
      <Panel>
        <ScrollHeader title="Word" meta={level > 0 ? `Rumours ${Math.min(sought, perDay)}/${perDay} today` : undefined} />
        <div className="grid grid-cols-2 gap-2">
          {onSeekRumor && (
            <Button variant="primary" disabled={level === 0 || (!waiting && sought >= perDay)} onClick={onSeekRumor}>
              {level === 0 ? "Needs the hall" : waiting ? "Hear the rumour" : sought >= perDay ? "Tomorrow" : "Seek a rumour"}
            </Button>
          )}
          {onOpenWord && (
            <Button variant="ghost" onClick={onOpenWord}>
              Word of you
            </Button>
          )}
        </div>
      </Panel>
      <Panel>
        <ScrollHeader title="Campaigns" meta={`${conquests} won`} />
        <div className="grid grid-cols-3 gap-2">
          <StatTile label="Spoils" value={`+${level * 15}%`} tone="gold" />
          <StatTile label="Per conquest" value={`+${level * 2}`} sub="Influence" />
          <StatTile label="Influence" value={formatNum(Math.floor(game.fame.influence))} />
        </div>
        {onOpenExpeditions && (
          <div className="mt-1 flex items-center justify-center gap-4">
            <Button variant="quiet" size="sm" onClick={() => onOpenExpeditions("raids")}>
              Campaigns ›
            </Button>
            <Button variant="quiet" size="sm" onClick={() => onOpenExpeditions("fame")}>
              Reputation ›
            </Button>
          </div>
        )}
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Building header (art, name, level, back)
// ---------------------------------------------------------------------------

/**
 * Building art header: the back link, then a slim painted band with the hall's name, level and one line on
 * what you do there. `compact` (a job is running) slims the band further so the work shows sooner.
 */
export const BuildingHeader: React.FC<{
  buildingId: string;
  level: number;
  imageSrc?: string;
  imagePos?: string;
  imageFilter?: string;
  stageLabel?: string;
  onBack: () => void;
  compact?: boolean;
  /** Optional strip under the art (Hall Master row). */
  children?: React.ReactNode;
  /** Drawn over the art (a spirit pet sitting on the banner). */
  overlay?: React.ReactNode;
  /** What the hall is for, when it depends on what is open (else BUILDING_FOR). */
  forLine?: string;
}> = ({ buildingId, level, imageSrc, imagePos, imageFilter, stageLabel, onBack, compact, children, overlay, forLine }) => {
  const def = BUILDINGS.find((b) => b.id === buildingId);
  const name = BUILDING_SHORT_NAME[buildingId] ?? def?.name ?? buildingId;
  const usable = level > 0 || BUILDING_WORKS_UNBUILT.has(buildingId);
  const fallback = <div className="h-full w-full bg-[linear-gradient(135deg,#e6e3dc,#c4b493)]" />;
  return (
    <>
    {/* Back sits above the art like every page's back link (skills, places), not as a pill on the painting. */}
    <BackLink label="Sect" onClick={onBack} aria-label="Back to Sect map" />
    <Panel padding="none" animate>
      {/* The height switches at once when work starts (an animated height re-laid the page below every frame). */}
      <div className={cx("relative w-full bg-lacquer", compact ? "h-[76px]" : "h-[112px]")}>
        {imageSrc ? (
          <DaoImg
            src={imageSrc}
            alt={stageLabel ?? name}
            style={{ objectPosition: imagePos ?? "center", filter: imageFilter }}
            className="h-full w-full object-cover"
            fallback={fallback}
          />
        ) : (
          fallback
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,20,14,0.92)_0%,rgba(28,20,14,0.45)_60%,rgba(28,20,14,0.12)_100%)]" />
        {overlay}
        {usable && def && <LevelPips level={level} max={def.maxLevel} />}
        {stageLabel && !compact && (
          <span className="absolute right-2.5 top-2.5 max-w-[62%] truncate rounded-full bg-[#16171c]/75 px-2.5 py-1 text-[11px] font-semibold text-gold-2 shadow-[0_0_0_1px_rgba(217,180,101,0.45)]">
            {stageLabel}
          </span>
        )}
        <div className="absolute inset-x-3.5 bottom-2">
          <div className="flex items-end gap-2">
            <h2 className="min-w-0 truncate font-heading text-[20px] font-extrabold leading-snug text-[#f9f8f3]">{name}</h2>
            <span
              className={cx(
                "mb-1 shrink-0 rounded-[4px] px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
                usable ? "bg-gold text-[#fffcf6]" : "bg-ink-3 text-paper-2"
              )}
            >
              {usable ? `Lv.${level}` : "Ruins"}
            </span>
          </div>
          <p className="truncate text-[12px] leading-snug text-[#eadcc0]/90">{forLine ?? BUILDING_FOR[buildingId] ?? BUILDING_ACTIVITY[buildingId]}</p>
        </div>
      </div>
      {children}
    </Panel>
    </>
  );
};

/** One pip per level along the banner's top: gold up to the hall's level, a diamond where a new look begins. */
const LevelPips: React.FC<{ level: number; max: number }> = ({ level, max }) => (
  <span aria-hidden="true" className="absolute left-3 top-2.5 flex items-center gap-[3px]">
    {Array.from({ length: max }, (_, i) => {
      const n = i + 1;
      const lit = n <= level;
      const look = (HALL_STAGE_LEVELS as readonly number[]).includes(n) && n > 1;
      return (
        <span
          key={n}
          className={cx("block", look ? "h-[7px] w-[7px] rotate-45 rounded-[1px]" : "h-[5px] w-[5px] rounded-full")}
          style={{
            background: lit ? "var(--gold-2, #d6bc7c)" : "rgba(249,248,243,0.22)",
            boxShadow: lit ? "0 0 4px rgba(214,188,124,0.7)" : "inset 0 0 0 1px rgba(249,248,243,0.35)",
          }}
        />
      );
    })}
  </span>
);

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const HallMasterPicker = React.memo(HallMasterPickerView, skipWhileClosed);
