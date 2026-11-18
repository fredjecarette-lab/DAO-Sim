// Phase 4 building screens: shared cost list, the Upgrades tab, the Library and the Training Grounds.
// All art here is placeholder shapes/colour blocks so real illustrations can be swapped in later.

import React, { useState } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, Circle, Clock, Dumbbell, Eye, Heart, Lock, Sparkles } from "lucide-react";
import { BUILDINGS } from "../data/gameData";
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
  formatDuration,
  stationDurationMs,
} from "../data/timedActions";
import { Companion, GameState } from "../types/game";
import { JobProgressCard } from "./JobProgressCard";
import { DaoImg } from "./DaoImg";
import {
  getAllBuildingStages,
  getBuildingStageIndex,
} from "../data/buildingIllustrations";

const card = "dao-scroll-panel rounded-xl p-5 sm:p-6";
const heading = "text-base font-semibold text-[#221d18]";
const display = { fontFamily: "var(--font-display)" } as const;

/** Compact "have / need" chips for a cost. Red when short. */
export const CostChips: React.FC<{ lines: CostLine[] }> = ({ lines }) => {
  if (lines.length === 0) return <span className="text-[11px] text-[#5c5243]">Free</span>;
  return (
    <div className="flex flex-wrap gap-1">
      {lines.map((l) => (
        <span
          key={l.id}
          className={`rounded border px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums ${
            l.ok
              ? "border-[#c9b99c] bg-[#f1e9d7] text-[#221d18]"
              : "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
          }`}
        >
          {l.label} {Math.min(l.have, 99999).toLocaleString()}/{l.need.toLocaleString()}
        </span>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Upgrades tab
// ---------------------------------------------------------------------------

interface BuildingUpgradesPanelProps {
  buildingId: string;
  game: GameState;
  buildJob: TimedJob | null;
  onUpgrade: (buildingId: string) => void;
  onFocusJob: (station: JobStation) => void;
  onAssignMaster?: (
    buildingId: string,
    companionId: string | null,
    mode: "asked" | "ordered"
  ) => void;
  /** Extra section shown under the building upgrade (e.g. garden soil upgrades). */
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
      ? getCompanionHallFit(assignedCompanion, buildingId, assignedMasterSlot.mode)
      : null;

  const needsMasterToRestore =
    recruitedCompanions.length > 0 &&
    game.tutorial.status !== "active" &&
    !assignedCompanion;

  const tierSpeedBonus =
    assignedFit?.tier === "S" ? 0.25 : assignedFit?.tier === "A" ? 0.15 : assignedFit ? 0.08 : 0;
  const modeSpeedBonus = assignedMasterSlot?.mode === "ordered" ? 0.1 : 0;
  const rawDuration = buildDurationMs(level + 1);
  const effectiveDuration = Math.max(
    4_000,
    Math.round(rawDuration * (1 - tierSpeedBonus - modeSpeedBonus))
  );

  const sortedCandidates = [...recruitedCompanions].sort((a, b) => {
    const rank = { S: 3, A: 2, B: 1 } as const;
    const fitA = getCompanionHallFit(a, buildingId, "asked");
    const fitB = getCompanionHallFit(b, buildingId, "asked");
    if (rank[fitB.tier] !== rank[fitA.tier]) return rank[fitB.tier] - rank[fitA.tier];
    return b.level - a.level;
  });

  const stages = getAllBuildingStages(buildingId);
  const currentStageIndex = getBuildingStageIndex(level);

  return (
    <div className="space-y-3">
      <JobProgressCard
        station="build"
        job={buildJob}
        idleHint="Your Hall Masters oversee restoration one hall at a time. Rebuilding continues while you're away."
        onFocus={onFocusJob}
      />

      {stages && (
        <section className={card}>
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#a46a10]">
                Architectural Progression
              </div>
              <h3 className={heading} style={display}>
                Three Stages of Restoration
              </h3>
            </div>
            <span className="font-mono text-[11px] font-semibold tabular-nums text-[#145c42]">
              Stage {currentStageIndex + 1}/3 · {stages[currentStageIndex].stageLabel}
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {stages.map((st) => {
              const isCurrent = st.stageIndex === currentStageIndex;
              const isUnlocked = currentStageIndex >= st.stageIndex;
              return (
                <div
                  key={`${buildingId}_stage_${st.stageIndex}`}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    isCurrent
                      ? "border-[#a46a10] bg-[#f9efdc] shadow-sm"
                      : isUnlocked
                      ? "border-[#9ecdb9] bg-[#f4faf7]"
                      : "border-[#dcd0b6] bg-[#f1e9d7]/70 opacity-80"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1e1914]">
                    <DaoImg
                      src={st.imageUrl}
                      alt={st.stageLabel}
                      style={{
                        objectPosition: st.objectPosition ?? "center",
                        filter: !isUnlocked
                          ? `${st.imageFilter ? `${st.imageFilter} ` : ""}grayscale(0.55) brightness(0.68)`
                          : st.imageFilter,
                      }}
                      className="h-full w-full object-cover"
                    />
                    <span
                      className={`absolute left-2 top-2 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold shadow-sm ${
                        isCurrent
                          ? "bg-[#a46a10] text-[#fffaf0]"
                          : isUnlocked
                          ? "bg-[#1b7a58] text-white"
                          : "bg-[#221d18]/85 text-[#e8d5b0]"
                      }`}
                    >
                      {isCurrent ? "Current" : isUnlocked ? "Surpassed" : "Locked"}
                    </span>
                    <span className="absolute bottom-1.5 right-2 rounded bg-[#1c1712]/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#f4d898]">
                      {st.reqDesc}
                    </span>
                  </div>
                  <div className="px-2.5 py-2">
                    <div className="truncate text-xs font-semibold text-[#221d18]">
                      {st.stageLabel}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Hall Master & Restoration Overseer Card */}
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#a46a10]">
              Reincarnated Sovereign · Hall Master &amp; Overseer
            </div>
            <h3 className={heading} style={display}>
              {assignedCompanion
                ? `${assignedCompanion.name} · ${assignedFit?.specialtyTitle}`
                : "No Hall Master Assigned"}
            </h3>
          </div>
          {assignedCompanion && assignedFit && (
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                assignedFit.tier === "S"
                  ? "border-[#a46a10] bg-[#f9efdc] text-[#8a570b]"
                  : assignedFit.tier === "A"
                  ? "border-[#1b7a58] bg-[#e4f2eb] text-[#145c42]"
                  : "border-[#c9b99c] bg-[#f1e9d7] text-[#5c5243]"
              }`}
            >
              Aptitude {assignedFit.tier} ·{" "}
              {assignedMasterSlot?.mode === "ordered" ? "Ordered by Decree" : "Asked Kindly"}
            </span>
          )}
        </div>

        <p className="mt-1 text-xs text-[#5c5243]">
          {assignedCompanion && assignedFit
            ? `${assignedCompanion.name} oversees this hall as ${assignedFit.specialtyTitle}. Active Hall Bonus: `
            : "Every ruined hall of ancient Cloudpeak Sect requires a companion to oversee its restoration and daily operations. Ask them kindly for harmonious Qi & bond growth, or order them by Sovereign Decree for +20% hall output."}
          {assignedCompanion && assignedFit && (
            <span className="font-semibold text-[#1b7a58]">{assignedFit.effectLabel}</span>
          )}
        </p>

        {recruitedCompanions.length === 0 ? (
          <div className="mt-2.5 rounded-lg border border-[#d8c08a] bg-[#f9efdc] px-3 py-2 text-xs text-[#5c5243]">
            No companions recruited yet. You can restore your first ruined terrace personally, then greet visitors at the Mountain Gate to appoint Hall Masters!
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#5c5243]">
              <span>Assign or Swap Companion Overseer ({recruitedCompanions.length} available)</span>
              {assignedCompanion && onAssignMaster && (
                <button
                  type="button"
                  onClick={() => onAssignMaster(buildingId, null, "asked")}
                  className="text-[11px] font-semibold text-[#851c29] hover:underline"
                >
                  Relieve Overseer
                </button>
              )}
            </div>
            <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
              {sortedCandidates.map((comp) => {
                const fitAsked = getCompanionHallFit(comp, buildingId, "asked");
                const fitOrdered = getCompanionHallFit(comp, buildingId, "ordered");
                const isCurrent = assignedCompanion?.id === comp.id;
                const currentMode = isCurrent ? assignedMasterSlot?.mode : null;
                const otherHallId = Object.entries(game.buildingMasters ?? {}).find(
                  ([bId, m]) => bId !== buildingId && m?.companionId === comp.id
                )?.[0];
                const otherHallName = otherHallId
                  ? BUILDING_SHORT_NAME[otherHallId] ?? otherHallId
                  : null;

                return (
                  <div
                    key={comp.id}
                    className={`flex flex-col justify-between gap-2 rounded-lg border p-2.5 sm:flex-row sm:items-center ${
                      isCurrent
                        ? "border-[#a46a10] bg-[#f9efdc]"
                        : "border-[#dcd0b6] bg-[#f1e9d7]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <DaoImg
                        src={comp.portraitUrl}
                        alt={comp.name}
                        className="h-10 w-10 shrink-0 rounded-lg border border-[#c9b99c] object-cover object-top"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-semibold text-[#221d18]">
                            {comp.name}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                              fitAsked.tier === "S"
                                ? "bg-[#a46a10] text-[#fffaf0]"
                                : fitAsked.tier === "A"
                                ? "bg-[#1b7a58] text-white"
                                : "bg-[#d5c7ad] text-[#221d18]"
                            }`}
                          >
                            Tier {fitAsked.tier}
                          </span>
                          <span className="font-mono text-[10.5px] text-[#5c5243]">
                            Lv.{comp.level}
                          </span>
                          {otherHallName && (
                            <span className="rounded bg-[#e8dff5] px-1.5 py-0.5 text-[10px] font-medium text-[#593b8b]">
                              In {otherHallName}
                            </span>
                          )}
                        </div>
                        <p className="truncate text-[11px] font-medium text-[#1b7a58]">
                          {fitAsked.specialtyTitle} · {fitAsked.effectLabel}
                        </p>
                      </div>
                    </div>

                    {onAssignMaster && (
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onAssignMaster(buildingId, comp.id, "asked")}
                          className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            isCurrent && currentMode === "asked"
                              ? "border-[#1b7a58] bg-[#1b7a58] text-white"
                              : "border-[#1b7a58]/50 bg-[#faf5ea] text-[#145c42] hover:bg-[#e4f2eb]"
                          }`}
                          title={`Ask kindly (+Affection & Trust, +6% Harmonious Qi): ${fitAsked.effectLabel}`}
                        >
                          {isCurrent && currentMode === "asked" ? "Asked ✓" : "Ask Kindly"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onAssignMaster(buildingId, comp.id, "ordered")}
                          className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            isCurrent && currentMode === "ordered"
                              ? "border-[#9e2433] bg-[#9e2433] text-white"
                              : "border-[#9e2433]/50 bg-[#faf5ea] text-[#851c29] hover:bg-[#fae9ec]"
                          }`}
                          title={`Order by Sovereign Decree (+Awe & +20% Hall Output): ${fitOrdered.effectLabel}`}
                        >
                          {isCurrent && currentMode === "ordered" ? "Ordered ✓" : "Order Decree"}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <section className={card}>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className={heading} style={display}>
            {level === 0 ? "Restore Ruined" : "Reconstruct"}{" "}
            {BUILDING_SHORT_NAME[buildingId] ?? def.name}
          </h3>
          <span className="font-mono text-xs font-semibold tabular-nums text-[#a46a10]">
            Lv.{level}/{def.maxLevel}
          </span>
        </div>
        <p className="mt-1 text-xs text-[#5c5243]">
          Now: <span className="font-semibold text-[#221d18]">{def.effectSummary(level)}</span>
        </p>
        {!isMax && (
          <p className="mt-0.5 text-xs text-[#5c5243]">
            Next: <span className="font-semibold text-[#1b7a58]">{def.effectSummary(level + 1)}</span>
          </p>
        )}

        {!isMax && (
          <>
            <div className="mt-3 text-[11px] font-semibold text-[#5c5243]">Restoration Materials</div>
            <div className="mt-1">
              <CostChips lines={lines} />
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[#5c5243]">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> Restoration time {formatDuration(effectiveDuration)}
              </span>
              {effectiveDuration < rawDuration && (
                <span className="rounded bg-[#e4f2eb] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#145c42]">
                  Overseer Speedup ({formatDuration(rawDuration)} → {formatDuration(effectiveDuration)})
                </span>
              )}
            </div>
          </>
        )}

        <button
          type="button"
          disabled={isMax || busy || !affordable || needsMasterToRestore}
          data-tutorial={`upgrade-${buildingId}`}
          onClick={() => onUpgrade(buildingId)}
          className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ArrowUpRight className="h-4 w-4" />
          {isMax
            ? "Fully Restored (Max Level)"
            : buildingThis
            ? "Restoration in progress…"
            : busy
            ? "Overseers restoring another hall"
            : needsMasterToRestore
            ? "Assign a Hall Master above to Restore"
            : !affordable
            ? "Not enough restoration materials"
            : level === 0
            ? "Restore from Ruins (Lv.1)"
            : `Reconstruct to Lv.${level + 1}`}
        </button>
        {!isMax && !affordable && (
          <p className="mt-1.5 text-[11px] text-[#5c5243]">
            Ore, timber and beast materials come from the Spirit Vein (gathering). Herbs come from the Garden.
          </p>
        )}
      </section>

      {children}

      <section className={card}>
        <h3 className={heading} style={display}>
          What upgrades unlock
        </h3>
        {perks.perLevel.length > 0 && (
          <ul className="mt-2 space-y-1">
            {perks.perLevel.map((t) => (
              <li key={t} className="text-xs text-[#1b7a58]">
                • {t}
              </li>
            ))}
          </ul>
        )}
        {perks.milestones.length > 0 && (
          <ul className="mt-2 divide-y divide-[#e4dac4]">
            {perks.milestones.map((m, i) => {
              const reached = level >= m.level;
              return (
                <li key={`${m.level}_${i}`} className="flex items-start gap-2 py-1.5">
                  {reached ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1b7a58]" />
                  ) : (
                    <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b5a383]" />
                  )}
                  <span className={`flex-1 text-xs ${reached ? "text-[#221d18]" : "text-[#5c5243]"}`}>
                    {m.text}
                  </span>
                  <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-[#a46a10]">
                    {m.level === 0 ? "Start" : `Lv.${m.level}`}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Garden soil upgrades (shown inside the Garden's Upgrades tab)
// ---------------------------------------------------------------------------

export const SoilUpgradesSection: React.FC<{
  game: GameState;
  onUpgradeSoil: (index: number) => void;
}> = ({ game, onUpgradeSoil }) => {
  const terrace = game.buildings.herb_terrace ?? 0;
  return (
    <section className={card}>
      <h3 className={heading} style={display}>
        Plot Soil
      </h3>
      <p className="mt-1 text-xs text-[#5c5243]">
        Better soil raises crop quality on that plot. Higher quality gives more herbs and returns seeds.
      </p>
      <ul className="mt-2 divide-y divide-[#e4dac4]">
        {game.plots.map((plot, i) => {
          const lvl = plot.level ?? 0;
          const up = getSoilUpgrade(lvl);
          const locked = up ? terrace < up.reqTerrace : false;
          const cost: ItemCost | null = up ? { stones: up.stones, resources: up.materials } : null;
          const lines = cost ? costLines(game, cost) : [];
          const ok = cost ? canPay(game, cost) : false;
          const grade = plotGrade({ ...plot, crop: plot.crop ?? "grass", watered: plot.watered }, terrace);
          return (
            <li key={i} className="py-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {/* Placeholder soil swatch: darker = better soil */}
                  <span
                    aria-hidden="true"
                    className="h-7 w-7 shrink-0 rounded-md border border-[#8b7352]"
                    style={{ background: ["#d9c7a4", "#b8946a", "#8a6a45", "#4f6b4a"][lvl] }}
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#221d18]">
                      Plot {i + 1} · Soil Lv.{lvl}/{MAX_SOIL_LEVEL}
                    </div>
                    <div className="text-[10.5px] text-[#5c5243]">
                      {plot.crop ? `Growing now · expected ${grade.grade}` : "Empty"}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!up || locked || !ok}
                  onClick={() => onUpgradeSoil(i)}
                  className="min-h-[36px] shrink-0 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {!up ? "Max" : locked ? `Garden Lv.${up.reqTerrace}` : up.label}
                </button>
              </div>
              {up && !locked && (
                <div className="mt-1.5 pl-9">
                  <CostChips lines={lines} />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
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
    <div className="space-y-3">
      {(level > 0 || job) && (
        <JobProgressCard
          station="library"
          job={job}
          idleHint="Pick a study below. It finishes even while you're away."
          onFocus={onFocusJob}
        />
      )}
      {level === 0 && (
        <BuildFirstNotice name="Library" onOpenUpgrades={onOpenUpgrades} />
      )}
      <section className={card}>
        <h3 className={heading} style={display}>
          Studies
        </h3>
        <p className="mt-1 text-xs text-[#5c5243]">
          Reading turns ink, herbs and pills into Dao Insight (Skill Tree points), technique mastery and crafting skill.
        </p>
        <ul className="mt-2 divide-y divide-[#e4dac4]">
          {LIBRARY_STUDIES.map((s) => {
            const unlocked = level >= s.minLevel;
            const lines = costLines(game, s.cost);
            const ok = lines.every((l) => l.ok);
            return (
              <li key={s.id} className="py-3">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c8b5e3] bg-[#efe9f7] text-[#593b8b]"
                  >
                    {unlocked ? <BookOpen className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#221d18]">{s.name}</div>
                    <p className="text-[11.5px] text-[#5c5243]">{s.desc}</p>
                    <p className="mt-1 text-[11px] font-semibold text-[#1b7a58]">{describeStudyReward(s)}</p>
                    <div className="mt-1.5">
                      <CostChips lines={lines} />
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!unlocked || !ok || Boolean(job)}
                  onClick={() => onStartStudy(s.id)}
                  className="mt-2 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#593b8b] bg-[#593b8b] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#472e70] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {!unlocked
                    ? `Requires Library Lv.${s.minLevel}`
                    : job
                    ? "Already studying"
                    : `Study (${formatDuration(stationDurationMs(s.durationSec, level))})`}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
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
    <div className="space-y-3">
      {(level > 0 || job) && (
        <JobProgressCard
          station="training"
          job={job}
          idleHint="Pick a companion and a drill. Training finishes even while you're away."
          onFocus={onFocusJob}
        />
      )}
      {level === 0 && <BuildFirstNotice name="Training Grounds" onOpenUpgrades={onOpenUpgrades} />}

      <section className={card}>
        <h3 className={heading} style={display}>
          Choose a companion
        </h3>
        {roster.length === 0 ? (
          <p className="mt-1 text-xs text-[#5c5243]">
            No companions in your sect yet. Recruit visitors at the Mountain Gate first.
          </p>
        ) : (
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {roster.map((c) => {
              const active = picked?.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setPickedId(c.id)}
                  className={`flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left ${
                    active ? "border-[#a46a10] bg-[#f9efdc]" : "border-[#d5c7ad] bg-[#f1e9d7]"
                  }`}
                >
                  <DaoImg
                    src={c.portraitUrl}
                    alt={c.name}
                    className="h-9 w-8 shrink-0 rounded-md border border-[#c9b99c] object-cover object-top"
                  />
                  <span>
                    <span className="block text-xs font-semibold text-[#221d18]">{c.name}</span>
                    <span className="block font-mono text-[10.5px] tabular-nums text-[#5c5243]">Lv.{c.level}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className={card}>
        <h3 className={heading} style={display}>
          Drills
        </h3>
        <p className="mt-1 text-xs text-[#5c5243]">
          Drills use pills from the Alchemy Hall to raise a companion's level. Higher levels mean more party power in battle.
        </p>
        <ul className="mt-2 divide-y divide-[#e4dac4]">
          {TRAINING_DRILLS.map((d) => {
            const unlocked = level >= d.minLevel;
            const lines = costLines(game, d.cost);
            const ok = lines.every((l) => l.ok);
            return (
              <li key={d.id} className="py-3">
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#deb1b7] bg-[#fae9ec] text-[#9e2433]"
                  >
                    {unlocked ? <Dumbbell className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#221d18]">{d.name}</div>
                    <p className="text-[11.5px] text-[#5c5243]">{d.desc}</p>
                    <p className="mt-1 text-[11px] font-semibold text-[#1b7a58]">{describeDrillReward(d)}</p>
                    <div className="mt-1.5">
                      <CostChips lines={lines} />
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!unlocked || !ok || Boolean(job) || !picked}
                  onClick={() => picked && onStartDrill(d.id, picked.id)}
                  className="mt-2 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#9e2433] bg-[#9e2433] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#801c28] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {!unlocked
                    ? `Requires Training Grounds Lv.${d.minLevel}`
                    : job
                    ? "Already training"
                    : !picked
                    ? "No companion"
                    : `Train ${picked.name} (${formatDuration(stationDurationMs(d.durationSec, level))})`}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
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
  const romanceBonus = Math.floor(level * 1.5);
  const auraPct = level * 8;

  return (
    <div className="space-y-3">
      {level === 0 && (
        <BuildFirstNotice name="Inner Pavilion" onOpenUpgrades={onOpenUpgrades} />
      )}

      <section className={card}>
        <div className="flex items-center gap-2">
          <Heart className="h-4 w-4 text-[#9e2433]" />
          <h3 className={heading} style={display}>
            Sanctuary Harmony
          </h3>
        </div>
        <p className="mt-1 text-xs text-[#5c5243]">
          Quiet lantern chambers that amplify companion aura cultivation and intimacy during Pavilion Gatherings.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="dao-scroll-inset rounded-xl px-3 py-2">
            <div className="text-[11px] text-[#5c5243]">Companion Aura</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#1b7a58]">
              +{auraPct}% Passive Qi
            </div>
          </div>
          <div className="dao-scroll-inset rounded-xl px-3 py-2">
            <div className="text-[11px] text-[#5c5243]">Gift Bond Bonus</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#9e2433]">
              +{romanceBonus} Affection/Gift
            </div>
          </div>
          <div className="dao-scroll-inset rounded-xl px-3 py-2">
            <div className="text-[11px] text-[#5c5243]">Sect Residents</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#221d18]">
              {residents.length} Companions
            </div>
          </div>
          <div className="dao-scroll-inset rounded-xl px-3 py-2">
            <div className="text-[11px] text-[#5c5243]">Velvet Lotus Incense</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#593b8b]">
              {incenseCount} Owned
            </div>
          </div>
        </div>

        {onOpenPavilion && (
          <button
            type="button"
            disabled={level === 0 || residents.length === 0}
            onClick={onOpenPavilion}
            className="btn-cinnabar-sheen mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#9e2433] bg-[#9e2433] px-4 py-2 text-sm font-semibold text-white hover:bg-[#801c28] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Sparkles className="h-4 w-4" />
            <span>
              {level === 0
                ? "Construct Pavilion First"
                : residents.length === 0
                ? "Recruit Companions First"
                : "Host Pavilion Gathering"}
            </span>
          </button>
        )}
      </section>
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
    <div className="space-y-3">
      {level === 0 && (
        <BuildFirstNotice name="Shadow Hall" onOpenUpgrades={onOpenUpgrades} />
      )}

      <section className={card}>
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4 text-[#593b8b]" />
          <h3 className={heading} style={display}>
            Informant Network
          </h3>
        </div>
        <p className="mt-1 text-xs text-[#5c5243]">
          Spies and mist-couriers track rival sect treasuries, boosting realm raid plunder and court influence.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="dao-scroll-inset rounded-xl px-3 py-2">
            <div className="text-[11px] text-[#5c5243]">Raid Spoils Bonus</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#a46a10]">
              +{spoilPct}% Stones
            </div>
          </div>
          <div className="dao-scroll-inset rounded-xl px-3 py-2">
            <div className="text-[11px] text-[#5c5243]">Takeover Influence</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#593b8b]">
              +{influencePerRaid} / Raid
            </div>
          </div>
          <div className="dao-scroll-inset rounded-xl px-3 py-2">
            <div className="text-[11px] text-[#5c5243]">Court Influence</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#221d18]">
              {game.fame.influence}
            </div>
          </div>
          <div className="dao-scroll-inset rounded-xl px-3 py-2">
            <div className="text-[11px] text-[#5c5243]">Aligned Domains</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#1b7a58]">
              {activeRealms} Realms
            </div>
          </div>
        </div>

        <div className="mt-3 space-y-2">
          {onSeekRumor && (
            <button
              type="button"
              disabled={level === 0}
              onClick={onSeekRumor}
              className="btn-fate-mystic flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#593b8b] bg-[#593b8b] px-4 py-2 text-sm font-semibold text-white hover:bg-[#472e70] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Eye className="h-4 w-4" />
              <span>
                {level === 0 ? "Construct Shadow Hall First" : "Gather Mountain Rumor"}
              </span>
            </button>
          )}

          {onOpenExpeditions && (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onOpenExpeditions("raids")}
                className="dao-paper-btn min-h-[40px] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#221d18]"
              >
                Open Realm Raids
              </button>
              <button
                type="button"
                onClick={() => onOpenExpeditions("fame")}
                className="dao-paper-btn min-h-[40px] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#221d18]"
              >
                Reputation Ledger
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Small shared bits
// ---------------------------------------------------------------------------

const BuildFirstNotice: React.FC<{ name: string; onOpenUpgrades: () => void }> = ({ name, onOpenUpgrades }) => (
  <div className="dao-scroll-panel flex items-center justify-between gap-2 rounded-2xl border-[#cfa85f]/55 px-3.5 py-2.5 text-xs text-[#5c5243]">
    <span>
      <strong className="text-[#a46a10]">{name} still lies in ruins.</strong> Assign a Hall Master and restore it to unlock its activities.
    </span>
    <button
      type="button"
      onClick={onOpenUpgrades}
      className="btn-amber-sheen min-h-[36px] shrink-0 rounded-xl border border-[#a46a10] bg-[#a46a10] px-3 text-[11px] font-semibold text-[#fffaf0]"
    >
      Restore Hall
    </button>
  </div>
);

/** Staged architectural header for a building screen. */
export const BuildingHeader: React.FC<{
  buildingId: string;
  level: number;
  imageSrc?: string;
  imagePos?: string;
  imageFilter?: string;
  stageLabel?: string;
  onBack: () => void;
}> = ({ buildingId, level, imageSrc, imagePos, imageFilter, stageLabel, onBack }) => {
  const def = BUILDINGS.find((b) => b.id === buildingId);
  const name = BUILDING_SHORT_NAME[buildingId] ?? def?.name ?? buildingId;
  return (
    <section className="dao-scroll-panel overflow-hidden rounded-2xl">
      <div className="relative h-36 w-full sm:h-40">
        {imageSrc ? (
          <DaoImg
            src={imageSrc}
            alt={stageLabel ?? name}
            style={{
              objectPosition: imagePos ?? "center",
              filter: imageFilter,
            }}
            className="h-full w-full object-cover"
            fallback={
              <div className="h-full w-full bg-gradient-to-br from-[#e7dcc4] via-[#d9ccb0] to-[#c4b493]" />
            }
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#e7dcc4] via-[#d9ccb0] to-[#c4b493]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/90 via-[#1c1712]/35 to-transparent" />
        <button
          type="button"
          onClick={onBack}
          className="dao-paper-btn absolute left-2.5 top-2.5 flex min-h-[36px] items-center gap-1 rounded-xl px-3 text-xs font-semibold text-[#221d18]"
        >
          ‹ Sect Map
        </button>
        {stageLabel && (
          <span className="dao-ink-plaque absolute right-2.5 top-2.5 rounded-full px-3 py-1 text-[10.5px] font-semibold text-[#f4d898]">
            {stageLabel}
          </span>
        )}
        <div className="absolute bottom-2.5 left-3.5 right-3.5">
          <p className="text-[11px] text-[#e8d5b0]">
            {def?.name} · {level > 0 || BUILDING_WORKS_UNBUILT.has(buildingId) ? `Restored Lv.${level}` : "In Ruins"}
          </p>
          <h2 className="text-xl font-semibold text-[#faf5ea]" style={display}>
            {name}
          </h2>
        </div>
      </div>
      <p className="px-3.5 py-2.5 text-xs text-[#5c5243]">{BUILDING_ACTIVITY[buildingId]}</p>
    </section>
  );
};
