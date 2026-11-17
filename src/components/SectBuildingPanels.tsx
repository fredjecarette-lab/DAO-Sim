// Phase 4 building screens: shared cost list, the Upgrades tab, the Library and the Training Grounds.
// All art here is placeholder shapes/colour blocks so real illustrations can be swapped in later.

import React, { useState } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, Circle, Clock, Dumbbell, Lock } from "lucide-react";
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

const card = "rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm";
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
  /** Extra section shown under the building upgrade (e.g. garden soil upgrades). */
  children?: React.ReactNode;
}

export const BuildingUpgradesPanel: React.FC<BuildingUpgradesPanelProps> = ({
  buildingId,
  game,
  buildJob,
  onUpgrade,
  onFocusJob,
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

  return (
    <div className="space-y-3">
      <JobProgressCard
        station="build"
        job={buildJob}
        idleHint="Workers build one upgrade at a time. Upgrades finish even while you're away."
        onFocus={onFocusJob}
      />

      <section className={card}>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className={heading} style={display}>
            {level === 0 ? "Construct" : "Upgrade"} {BUILDING_SHORT_NAME[buildingId] ?? def.name}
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
            <div className="mt-3 text-[11px] font-semibold text-[#5c5243]">Cost</div>
            <div className="mt-1">
              <CostChips lines={lines} />
            </div>
            <div className="mt-2 flex items-center gap-1 text-[11px] text-[#5c5243]">
              <Clock className="h-3.5 w-3.5" /> Build time {formatDuration(buildDurationMs(level + 1))}
            </div>
          </>
        )}

        <button
          type="button"
          disabled={isMax || busy || !affordable}
          onClick={() => onUpgrade(buildingId)}
          className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ArrowUpRight className="h-4 w-4" />
          {isMax
            ? "Max level"
            : buildingThis
            ? "Under construction…"
            : busy
            ? "Workers busy elsewhere"
            : !affordable
            ? "Not enough materials"
            : level === 0
            ? "Construct"
            : `Upgrade to Lv.${level + 1}`}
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
                  {/* Placeholder avatar: initial on a colour block (portrait art can replace it) */}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#a46a10] text-sm font-bold text-[#fffaf0]"
                  >
                    {c.name.charAt(0)}
                  </span>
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
// Small shared bits
// ---------------------------------------------------------------------------

const BuildFirstNotice: React.FC<{ name: string; onOpenUpgrades: () => void }> = ({ name, onOpenUpgrades }) => (
  <div className="flex items-center justify-between gap-2 rounded-xl border border-[#d8c08a] bg-[#f9efdc] px-3.5 py-2.5 text-xs text-[#5c5243]">
    <span>
      <strong className="text-[#a46a10]">{name} not built yet.</strong> Construct it to unlock its activities.
    </span>
    <button
      type="button"
      onClick={onOpenUpgrades}
      className="min-h-[36px] shrink-0 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 text-[11px] font-semibold text-[#fffaf0]"
    >
      Build
    </button>
  </div>
);

/** Placeholder-friendly header for a building screen. */
export const BuildingHeader: React.FC<{
  buildingId: string;
  level: number;
  imageSrc?: string;
  imagePos?: string;
  onBack: () => void;
}> = ({ buildingId, level, imageSrc, imagePos, onBack }) => {
  const def = BUILDINGS.find((b) => b.id === buildingId);
  const [imgError, setImgError] = useState(false);
  const name = BUILDING_SHORT_NAME[buildingId] ?? def?.name ?? buildingId;
  return (
    <section className="overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#faf5ea] shadow-sm">
      <div className="relative h-28 w-full">
        {imageSrc && !imgError ? (
          <img
            src={imageSrc}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{ objectPosition: imagePos ?? "center" }}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#e7dcc4] via-[#d9ccb0] to-[#c4b493]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/90 via-[#1c1712]/35 to-transparent" />
        <button
          type="button"
          onClick={onBack}
          className="absolute left-2.5 top-2.5 flex min-h-[36px] items-center gap-1 rounded-lg border border-[#cbbda2] bg-[#faf5ea]/95 px-3 text-xs font-semibold text-[#221d18] shadow-sm"
        >
          ‹ Sect Map
        </button>
        <div className="absolute bottom-2.5 left-3.5 right-3.5">
          <p className="text-[11px] text-[#e8d5b0]">
            {def?.name} · {level > 0 || BUILDING_WORKS_UNBUILT.has(buildingId) ? `Lv.${level}` : "Not built"}
          </p>
          <h2 className="text-xl font-semibold text-[#faf5ea]" style={display}>
            {name}
          </h2>
        </div>
      </div>
      <p className="px-3.5 py-2 text-xs text-[#5c5243]">{BUILDING_ACTIVITY[buildingId]}</p>
    </section>
  );
};
