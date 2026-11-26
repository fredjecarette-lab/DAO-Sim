// Building screens' panels: the Upgrades tab (restore, overseer, soil, stages, milestones),
// the Library, the Training Grounds, the Inner Pavilion, the Shadow Hall and the art header.

import React, { useState } from "react";
import { BUILDINGS, pavilionGatheringSeats, pavilionGatheringWarmth, pavilionGiftBonus } from "../data/gameData";
import { MAX_SOIL_LEVEL, getSoilUpgrade, plotGrade } from "../data/garden";
import {
  BUILDING_ACTIVITY,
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
} from "../data/sectBuildings";
import {
  JobStation,
  TimedJob,
  buildDurationMs,
  overseerBuildFactor,
  formatDuration,
  stationDurationMs,
} from "../data/timedActions";
import { Companion, GameState } from "../types/game";
import { JobProgressCard } from "./JobProgressCard";
import { DaoImg } from "./DaoImg";
import { getAllBuildingStages, getBuildingStageIndex } from "../data/buildingIllustrations";
import { Button, InkIcon, Panel, ScrollHeader, Seal, StatTile, Stagger, cx } from "./ui";
import { AboutNote, BuildFirstNotice, CostChipRow, LockNote, SubHeading } from "./sect/SectParts";

/** Compact "have / need" chips with item art for a cost. Red when short. (Also used by Expeditions.) */
export const CostChips: React.FC<{ lines: CostLine[] }> = ({ lines }) => <CostChipRow lines={lines} />;

/** Aptitude tier badge (S gold, A jade, B ink). */
export const TierBadge: React.FC<{ tier: "S" | "A" | "B"; className?: string }> = ({ tier, className }) => (
  <span
    className={cx(
      "inline-grid h-[18px] min-w-[18px] place-items-center rounded-[4px] px-1 text-[10.5px] font-extrabold leading-none text-white",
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

interface BuildingUpgradesPanelProps {
  buildingId: string;
  game: GameState;
  buildJob: TimedJob | null;
  onUpgrade: (buildingId: string) => void;
  onFocusJob: (station: JobStation) => void;
  onAssignMaster?: (buildingId: string, companionId: string | null, mode: "asked" | "ordered") => void;
  /** Extra section shown under the overseer (e.g. garden soil upgrades). */
  children?: React.ReactNode;
}

export const BuildingUpgradesPanel: React.FC<BuildingUpgradesPanelProps> = ({
  buildingId,
  game,
  buildJob,
  onUpgrade,
  onFocusJob,
  onAssignMaster,
  children,
}) => {
  const def = BUILDINGS.find((b) => b.id === buildingId);
  if (!def) return null;
  const name = BUILDING_SHORT_NAME[buildingId] ?? def.name;
  const level = game.buildings[buildingId] ?? 0;
  const isMax = level >= def.maxLevel;
  const cost = getBuildingUpgradeCost(buildingId, level);
  const lines = costLines(game, cost);
  const affordable = lines.every((l) => l.ok);
  const busy = Boolean(buildJob);
  const buildingThis = buildJob?.targetId === buildingId;
  const perks = getBuildingPerks(buildingId, game.companions);

  const recruitedCompanions = game.companions.filter((c) => c.recruited && !c.staysInDomain);
  const assignedMasterSlot = game.buildingMasters?.[buildingId] ?? null;
  const assignedCompanion = assignedMasterSlot
    ? game.companions.find((c) => c.id === assignedMasterSlot.companionId && c.recruited) ?? null
    : null;
  const assignedFit =
    assignedCompanion && assignedMasterSlot
      ? getCompanionHallFit(assignedCompanion, buildingId, assignedMasterSlot.mode, Math.max(1, level))
      : null;

  const needsMasterToRestore =
    recruitedCompanions.length > 0 && game.tutorial.status !== "active" && !assignedCompanion;

  const rawDuration = buildDurationMs(level + 1, game.tutorial?.status === "active");
  const effectiveDuration = Math.max(4_000, Math.round(rawDuration * overseerBuildFactor(assignedFit?.tier, assignedMasterSlot?.mode)));

  const rank = { S: 3, A: 2, B: 1 } as const;
  const sortedCandidates = [...recruitedCompanions].sort((a, b) => {
    const fitA = getCompanionHallFit(a, buildingId, "asked", Math.max(1, level));
    const fitB = getCompanionHallFit(b, buildingId, "asked", Math.max(1, level));
    if (rank[fitB.tier] !== rank[fitA.tier]) return rank[fitB.tier] - rank[fitA.tier];
    return b.level - a.level;
  });

  const stages = getAllBuildingStages(buildingId);
  const currentStageIndex = getBuildingStageIndex(level);
  const canUpgrade = !isMax && !busy && affordable && !needsMasterToRestore;

  return (
    <div className="space-y-4">
      {buildJob && <JobProgressCard station="build" job={buildJob} idleHint="" onFocus={onFocusJob} />}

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
            <div className="flex gap-3 pt-1.5">
              <dt className="w-10 shrink-0 font-semibold text-ink-3">Next</dt>
              <dd className="min-w-0 flex-1 font-semibold text-jade">{def.effectSummary(level + 1)}</dd>
            </div>
          )}
        </dl>

        {!isMax && (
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
                </span>
              }
            >
              Materials
            </SubHeading>
            <CostChipRow lines={lines} showNames />
          </>
        )}

        <Button
          variant={canUpgrade ? "gold" : "ghost"}
          block
          className="mt-3"
          disabled={!canUpgrade}
          data-tutorial={`upgrade-${buildingId}`}
          onClick={() => onUpgrade(buildingId)}
          icon={canUpgrade ? <InkIcon name="sect" size={18} /> : undefined}
        >
          {isMax
            ? "Fully restored"
            : buildingThis
            ? "Restoring…"
            : busy
            ? "Another hall is being restored"
            : needsMasterToRestore
            ? "Name a Hall Master first"
            : !affordable
            ? "Not enough materials"
            : level === 0
            ? "Restore to Lv.1"
            : `Upgrade to Lv.${level + 1}`}
        </Button>
        {!isMax && !affordable && (
          <p className="mt-2 text-[11.5px] leading-snug text-ink-3">
            Ore, timber and beast parts come from the Spirit Vein; herbs from the Garden.
          </p>
        )}
      </Panel>

      {/* Hall overseer */}
      <Panel>
        <ScrollHeader
          title="Hall Master"
          meta={recruitedCompanions.length > 0 ? `${recruitedCompanions.length} available` : undefined}
          right={
            assignedCompanion && onAssignMaster ? (
              <Button variant="quiet" size="sm" onClick={() => onAssignMaster(buildingId, null, "asked")}>
                Relieve
              </Button>
            ) : undefined
          }
        />
        {assignedCompanion && assignedFit ? (
          <div className="mb-2 flex items-center gap-3 rounded-lg bg-paper-4 p-2.5">
            <DaoImg
              src={assignedCompanion.portraitUrl}
              alt={assignedCompanion.name}
              className="h-11 w-11 shrink-0 rounded-lg border border-gold object-cover object-top"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-[13.5px] font-bold text-ink">{assignedCompanion.name}</span>
                <TierBadge tier={assignedFit.tier} />
              </div>
              <div className="text-[11.5px] leading-snug text-ink-3">
                {assignedFit.specialtyTitle} · {assignedMasterSlot?.mode === "ordered" ? "By decree" : "Asked kindly"}
              </div>
              <div className="truncate text-[11.5px] font-semibold text-jade">{assignedFit.effectLabel}</div>
            </div>
          </div>
        ) : (
          <p className="mb-2 text-[12px] leading-snug text-ink-3">
            {recruitedCompanions.length === 0
              ? "No companions yet. Restore your first halls yourself, then greet visitors at the Mountain Gate."
              : "Appoint a companion to run this hall and speed up its restoration."}
          </p>
        )}

        {sortedCandidates.length > 0 && (
          <>
            <SubHeading className="mt-1">Candidates</SubHeading>
            <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
              {sortedCandidates.map((comp) => {
                const fitAsked = getCompanionHallFit(comp, buildingId, "asked", Math.max(1, level));
                const fitOrdered = getCompanionHallFit(comp, buildingId, "ordered", Math.max(1, level));
                const isCurrent = assignedCompanion?.id === comp.id;
                const currentMode = isCurrent ? assignedMasterSlot?.mode : null;
                const otherHallId = Object.entries(game.buildingMasters ?? {}).find(
                  ([bId, m]) => bId !== buildingId && m?.companionId === comp.id
                )?.[0];
                const otherHallName = otherHallId ? BUILDING_SHORT_NAME[otherHallId] ?? otherHallId : null;
                return (
                  <li key={comp.id} className="py-2.5 first:pt-1 last:pb-0">
                    <div className="flex items-center gap-2.5">
                      <DaoImg
                        src={comp.portraitUrl}
                        alt={comp.name}
                        className={cx(
                          "h-10 w-10 shrink-0 rounded-lg border object-cover object-top",
                          isCurrent ? "border-gold" : "border-ink-2/25"
                        )}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{comp.name}</span>
                          <TierBadge tier={fitAsked.tier} />
                          <span className="shrink-0 text-[11px] tabular-nums text-ink-3">Lv.{comp.level}</span>
                        </div>
                        <div className="text-[11.5px] leading-snug text-ink-3">
                          {otherHallName ? `In ${otherHallName} · ` : ""}
                          {fitAsked.effectLabel}
                        </div>
                      </div>
                    </div>
                    {onAssignMaster && (
                      <div className="mt-1.5 grid grid-cols-2 gap-2 pl-[50px]">
                        <Button
                          variant={currentMode === "asked" ? "jade" : "ghost"}
                          size="sm"
                          title={`Ask kindly (+affection & trust): ${fitAsked.effectLabel}`}
                          onClick={() => onAssignMaster(buildingId, comp.id, "asked")}
                        >
                          {currentMode === "asked" ? "Asked ✓" : "Ask kindly"}
                        </Button>
                        <Button
                          variant={currentMode === "ordered" ? "primary" : "ghost"}
                          size="sm"
                          title={`Order by decree (+awe, +20% output): ${fitOrdered.effectLabel}`}
                          onClick={() => onAssignMaster(buildingId, comp.id, "ordered")}
                        >
                          {currentMode === "ordered" ? "Ordered ✓" : "Decree"}
                        </Button>
                      </div>
                    )}
                  </li>
                );
              })}
            </Stagger>
          </>
        )}
        <AboutNote className="mt-1.5" label="How Hall Masters work">
          Asking kindly grows affection, trust and harmonious Qi. Ordering by Sovereign Decree adds awe and +20%
          hall output. Better aptitude (S › A › B) means a bigger bonus and faster restoration.
        </AboutNote>
      </Panel>

      {children}

      {stages && (
        <Panel>
          <ScrollHeader title="Restoration stages" meta={`${currentStageIndex + 1}/3`} />
          <Stagger className="grid grid-cols-3 gap-2">
            {stages.map((st) => {
              const isCurrent = st.stageIndex === currentStageIndex;
              const isUnlocked = currentStageIndex >= st.stageIndex;
              return (
                <div key={`${buildingId}_stage_${st.stageIndex}`} className="min-w-0">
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
                  <div className="truncate text-[10.5px] tabular-nums text-ink-3">{st.reqDesc}</div>
                </div>
              );
            })}
          </Stagger>
        </Panel>
      )}

      {(perks.perLevel.length > 0 || perks.milestones.length > 0) && (
        <Panel>
          <ScrollHeader title="What upgrades unlock" />
          {perks.perLevel.length > 0 && (
            <ul className="mb-1.5 space-y-0.5">
              {perks.perLevel.map((t) => (
                <li key={t} className="text-[12px] font-semibold text-jade">
                  + {t}
                </li>
              ))}
            </ul>
          )}
          {perks.milestones.length > 0 && (
            <ul className="divide-y divide-[color:var(--hairline)]">
              {perks.milestones.map((m, i) => {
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
// Garden soil upgrades (shown inside the Garden's Upgrades tab)
// ---------------------------------------------------------------------------

const SOIL_SWATCH = ["#d9c7a4", "#b8946a", "#8a6a45", "#4f6b4a"];

export const SoilUpgradesSection: React.FC<{
  game: GameState;
  onUpgradeSoil: (index: number) => void;
}> = ({ game, onUpgradeSoil }) => {
  const terrace = game.buildings.herb_terrace ?? 0;
  return (
    <Panel>
      <ScrollHeader title="Plot soil" meta={`max ${MAX_SOIL_LEVEL}`} />
      <p className="mb-1 text-[12px] leading-snug text-ink-3">Richer soil raises crop quality on that plot.</p>
      <ul className="divide-y divide-[color:var(--hairline)]">
        {game.plots.map((plot, i) => {
          const lvl = plot.level ?? 0;
          const up = getSoilUpgrade(lvl);
          const locked = up ? terrace < up.reqTerrace : false;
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
                  <LockNote>Garden Lv.{up.reqTerrace}</LockNote>
                ) : (
                  <Button variant={ok ? "jade" : "ghost"} size="sm" disabled={!ok} onClick={() => onUpgradeSoil(i)}>
                    {up.label}
                  </Button>
                )}
              </div>
              {up && !locked && <CostChipRow className="mt-1.5 pl-[42px]" lines={lines} />}
            </li>
          );
        })}
      </ul>
    </Panel>
  );
};

// ---------------------------------------------------------------------------
// Library
// ---------------------------------------------------------------------------

export const LibraryPanel: React.FC<{
  game: GameState;
  job: TimedJob | null;
  onStartStudy: (id: string) => void;
  onFocusJob: (station: JobStation) => void;
  onOpenUpgrades: () => void;
}> = ({ game, job, onStartStudy, onFocusJob, onOpenUpgrades }) => {
  const level = game.buildings.scripture_tower ?? 0;
  return (
    <div className="space-y-4">
      {(level > 0 || job) && (
        <JobProgressCard
          station="library"
          job={job}
          idleHint="Pick a study below. It finishes while you're away."
          onFocus={onFocusJob}
        />
      )}
      {level === 0 && <BuildFirstNotice name="The Archive" onOpenUpgrades={onOpenUpgrades} />}
      <Panel>
        <ScrollHeader title="Studies" meta={LIBRARY_STUDIES.length} />
        <p className="mb-1 text-[12px] leading-snug text-ink-3">
          Turn ink, herbs and pills into Dao Insight, technique mastery and craft skill.
        </p>
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {LIBRARY_STUDIES.map((s) => {
            const unlocked = level >= s.minLevel;
            const lines = costLines(game, s.cost);
            const ok = lines.every((l) => l.ok);
            const can = unlocked && ok && !job;
            return (
              <li key={s.id} className="py-3 last:pb-0">
                <div className="flex items-start gap-3">
                  <Seal glyph="書" tone={unlocked ? "ink" : "muted"} size={34} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-bold leading-tight text-ink">{s.name}</div>
                    <p className="line-clamp-2 text-[11.5px] leading-snug text-ink-3">{s.desc}</p>
                    <p className="mt-0.5 text-[11.5px] font-semibold text-jade">{describeStudyReward(s)}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <CostChipRow className="min-w-0 flex-1" lines={lines} />
                  {!unlocked ? (
                    <LockNote>Archive Lv.{s.minLevel}</LockNote>
                  ) : (
                    <Button variant={can ? "primary" : "ghost"} size="sm" disabled={!can} onClick={() => onStartStudy(s.id)}>
                      {job ? "Studying…" : `Study · ${formatDuration(stationDurationMs(s.durationSec, level))}`}
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </Stagger>
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Training Grounds
// ---------------------------------------------------------------------------

export const TrainingGroundsPanel: React.FC<{
  game: GameState;
  job: TimedJob | null;
  onStartDrill: (drillId: string, companionId: string) => void;
  onFocusJob: (station: JobStation) => void;
  onOpenUpgrades: () => void;
}> = ({ game, job, onStartDrill, onFocusJob, onOpenUpgrades }) => {
  const level = game.buildings.martial_arena ?? 0;
  const roster: Companion[] = game.companions.filter((c) => c.recruited && !c.staysInDomain);
  const [pickedId, setPickedId] = useState<string | null>(roster[0]?.id ?? null);
  const picked = roster.find((c) => c.id === pickedId) ?? roster[0] ?? null;

  return (
    <div className="space-y-4">
      {(level > 0 || job) && (
        <JobProgressCard
          station="training"
          job={job}
          idleHint="Pick a companion and a drill below."
          onFocus={onFocusJob}
        />
      )}
      {level === 0 && <BuildFirstNotice name="Training Grounds" onOpenUpgrades={onOpenUpgrades} />}

      <Panel>
        <ScrollHeader title="Trainee" meta={roster.length || undefined} />
        {roster.length === 0 ? (
          <p className="text-[12px] text-ink-3">No companions yet. Recruit visitors at the Mountain Gate first.</p>
        ) : (
          <div
            role="radiogroup"
            aria-label="Companion to train"
            className="no-scrollbar smooth-scroll -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-0.5"
          >
            {roster.map((c) => {
              const active = picked?.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setPickedId(c.id)}
                  className={cx(
                    "pressable flex min-h-[52px] shrink-0 snap-start items-center gap-2 rounded-lg border py-1.5 pl-1.5 pr-3 text-left transition-colors",
                    active ? "border-gold bg-paper-4 shadow-[0_0_0_1px_var(--gold)]" : "border-ink-2/20 bg-paper-4/50"
                  )}
                >
                  <DaoImg
                    src={c.portraitUrl}
                    alt=""
                    className="h-10 w-9 shrink-0 rounded-md border border-ink-2/25 object-cover object-top"
                  />
                  <span>
                    <span className="block text-[12.5px] font-semibold text-ink">{c.name}</span>
                    <span className="block text-[11px] tabular-nums text-ink-3">Lv.{c.level}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </Panel>

      <Panel>
        <ScrollHeader title="Drills" meta={TRAINING_DRILLS.length} />
        <p className="mb-1 text-[12px] leading-snug text-ink-3">Drills spend pills to raise a companion's level.</p>
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {TRAINING_DRILLS.map((d) => {
            const unlocked = level >= d.minLevel;
            const lines = costLines(game, d.cost);
            const ok = lines.every((l) => l.ok);
            const can = unlocked && ok && !job && Boolean(picked);
            return (
              <li key={d.id} className="py-3 last:pb-0">
                <div className="flex items-start gap-3">
                  <Seal glyph="武" tone={unlocked ? "vermilion" : "muted"} size={34} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-bold leading-tight text-ink">{d.name}</div>
                    <p className="line-clamp-2 text-[11.5px] leading-snug text-ink-3">{d.desc}</p>
                    <p className="mt-0.5 text-[11.5px] font-semibold text-jade">{describeDrillReward(d)}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <CostChipRow className="min-w-0 flex-1" lines={lines} />
                  {!unlocked ? (
                    <LockNote>Grounds Lv.{d.minLevel}</LockNote>
                  ) : (
                    <Button
                      variant={can ? "primary" : "ghost"}
                      size="sm"
                      disabled={!can}
                      onClick={() => picked && onStartDrill(d.id, picked.id)}
                    >
                      {job ? "Training…" : !picked ? "No trainee" : `Train · ${formatDuration(stationDurationMs(d.durationSec, level))}`}
                    </Button>
                  )}
                </div>
              </li>
            );
          })}
        </Stagger>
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
}> = ({ game, onOpenUpgrades, onOpenPavilion }) => {
  const level = game.buildings.jade_pavilion ?? 0;
  const residents = game.companions.filter((c) => c.recruited && !c.staysInDomain);
  const incenseCount = game.pills.lotusIncense ?? 0;
  const romanceBonus = pavilionGiftBonus(game);
  const auraPct = level * 8;

  return (
    <div className="space-y-4">
      {level === 0 && <BuildFirstNotice name="Inner Pavilion" onOpenUpgrades={onOpenUpgrades} />}
      <Panel animate>
        <ScrollHeader title="Sanctuary" />
        <div className="grid grid-cols-2 gap-2">
          <StatTile label="Companion aura" value={`+${auraPct}% Qi`} tone="jade" />
          <StatTile label="Gift bond" value={`+${romanceBonus}`} tone="vermilion" sub="affection / gift" />
          <StatTile label="Gathering seats" value={pavilionGatheringSeats(game)} sub={`bonds +${Math.round((pavilionGatheringWarmth(game) - 1) * 100)}%`} />
          <StatTile label="Residents" value={residents.length} />
          <StatTile label="Lotus incense" value={incenseCount} tone="gold" />
        </div>
        {onOpenPavilion && (
          <Button
            variant="primary"
            block
            className="mt-3"
            disabled={level === 0 || residents.length === 0}
            onClick={onOpenPavilion}
            icon={<InkIcon name="companions" size={18} />}
          >
            {level === 0 ? "Restore the Pavilion first" : residents.length === 0 ? "Recruit companions first" : "Host a gathering"}
          </Button>
        )}
        <AboutNote className="mt-1.5">
          Quiet lantern chambers that amplify companion aura cultivation and intimacy during Pavilion Gatherings.
        </AboutNote>
      </Panel>
    </div>
  );
};

export const ShadowHallPanel: React.FC<{
  game: GameState;
  onOpenUpgrades: () => void;
  onOpenExpeditions?: (view: "raids" | "fame") => void;
  onSeekRumor?: () => void;
}> = ({ game, onOpenUpgrades, onOpenExpeditions, onSeekRumor }) => {
  const level = game.buildings.shadow_hall ?? 0;
  const spoilPct = level * 15;
  const influencePerRaid = level * 2;
  const activeRealms = Object.values(game.realmStatus ?? {}).filter(
    (s) => s === "allied" || s === "dominated"
  ).length;

  return (
    <div className="space-y-4">
      {level === 0 && <BuildFirstNotice name="Shadow Hall" onOpenUpgrades={onOpenUpgrades} />}
      <Panel animate>
        <ScrollHeader title="Informant network" />
        <div className="grid grid-cols-2 gap-2">
          <StatTile label="Raid spoils" value={`+${spoilPct}%`} tone="gold" />
          <StatTile label="Influence / raid" value={`+${influencePerRaid}`} />
          <StatTile label="Court influence" value={game.fame.influence} />
          <StatTile label="Aligned realms" value={activeRealms} tone="jade" />
        </div>
        {onSeekRumor && (
          <Button variant="primary" block className="mt-3" disabled={level === 0} onClick={onSeekRumor}>
            {level === 0 ? "Restore the Shadow Hall first" : "Gather a mountain rumour"}
          </Button>
        )}
        {onOpenExpeditions && (
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button variant="ghost" size="sm" onClick={() => onOpenExpeditions("raids")}>
              Realm raids
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onOpenExpeditions("fame")}>
              Reputation
            </Button>
          </div>
        )}
        <AboutNote className="mt-1.5">
          Spies and mist-couriers track rival sect treasuries, boosting realm raid plunder and court influence.
        </AboutNote>
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Building header (art, name, level, back)
// ---------------------------------------------------------------------------

/** Building art header with back button, name, level and one line on what you do there. */
export const BuildingHeader: React.FC<{
  buildingId: string;
  level: number;
  imageSrc?: string;
  imagePos?: string;
  imageFilter?: string;
  stageLabel?: string;
  onBack: () => void;
  /** Optional strip under the art (overseer row). */
  children?: React.ReactNode;
}> = ({ buildingId, level, imageSrc, imagePos, imageFilter, stageLabel, onBack, children }) => {
  const def = BUILDINGS.find((b) => b.id === buildingId);
  const name = BUILDING_SHORT_NAME[buildingId] ?? def?.name ?? buildingId;
  const usable = level > 0 || BUILDING_WORKS_UNBUILT.has(buildingId);
  const fallback = <div className="h-full w-full bg-[linear-gradient(135deg,#e6e3dc,#c4b493)]" />;
  return (
    <Panel padding="none" animate>
      <div className="relative h-40 w-full bg-lacquer">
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
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,20,14,0.92)_0%,rgba(28,20,14,0.35)_55%,rgba(28,20,14,0.1)_100%)]" />
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Sect map"
          className="pressable absolute left-2 top-2 flex min-h-[44px] items-center px-0.5"
        >
          <span className="flex h-9 items-center gap-1 rounded-full bg-[#16171c]/75 pl-2 pr-3 text-[12.5px] font-semibold text-[#f1eee6] shadow-[0_0_0_1px_rgba(217,180,101,0.6)]">
            <InkIcon name="back" size={16} /> Sect
          </span>
        </button>
        {stageLabel && (
          <span className="absolute right-2.5 top-3.5 max-w-[50%] truncate rounded-full bg-[#16171c]/75 px-2.5 py-1 text-[11px] font-semibold text-gold-2 shadow-[0_0_0_1px_rgba(217,180,101,0.45)]">
            {stageLabel}
          </span>
        )}
        <div className="absolute inset-x-3.5 bottom-3">
          <div className="flex items-end gap-2">
            <h2 className="min-w-0 line-clamp-2 font-heading text-[22px] font-extrabold leading-snug text-[#f9f8f3]">
              {name}
            </h2>
            <span
              className={cx(
                "mb-1 shrink-0 rounded-[4px] px-1.5 py-0.5 text-[11px] font-bold tabular-nums",
                usable ? "bg-gold text-[#fffcf6]" : "bg-ink-3 text-paper-2"
              )}
            >
              {usable ? `Lv.${level}` : "Ruins"}
            </span>
          </div>
          <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[#eadcc0]/90">{BUILDING_ACTIVITY[buildingId]}</p>
        </div>
      </div>
      {children}
    </Panel>
  );
};
