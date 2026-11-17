import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BUILDINGS, CROPS, PILLS } from "../data/gameData";
import { getActiveBondCommissions } from "../data/storyQuests";
import {
  Companion,
  CropKey,
  EquipSlot,
  GameState,
  PillKey,
  PlotState,
  ScrollKey,
  SectStyleId,
  StewardStationId,
} from "../types/game";
import { InteractiveSectMap, BUILDING_ART } from "./InteractiveSectMap";
import { VisualSpiritGarden } from "./VisualSpiritGarden";
import { JobProgressCard } from "./JobProgressCard";
import { JobStation, TimedJob } from "../data/timedActions";
import {
  CompendiumAndSamsaraPanel,
  ForgePanel,
  GatherPanel,
  ScrollsPanel,
} from "./CraftingAndGatheringView";

const ALCHEMY_CAULDRON_IMAGE =
  "/src/assets/images/alchemy_cauldron_hall_1794843100617.jpg";

export type SectSubView =
  | "city"
  | "farm"
  | "gather"
  | "alchemy"
  | "forge"
  | "scrolls"
  | "compendium";

interface SectAndAlchemyViewProps {
  game: GameState;
  playerPower: number;
  stones: number;
  buildings: Record<string, number>;
  sectStyle: SectStyleId;
  companions: Companion[];
  arrivedVisitorsCount: number;
  selectedSeed: CropKey;
  seeds: Record<CropKey, number>;
  herbs: Record<CropKey, number>;
  pills: Record<PillKey, number>;
  plots: PlotState[];
  growTimeMult: number;
  gatherSpeedMult: number;
  subView?: SectSubView;
  onChangeSubView?: (view: SectSubView) => void;
  /** Running timed actions (brew / forge / scribe / build). */
  jobs: TimedJob[];
  /** Opens the station's minigame (active mode bonus). */
  onFocusJob: (station: JobStation) => void;
  onChangeSectStyle: (style: SectStyleId) => void;
  onUpgradeBuilding: (buildingId: string) => void;
  onSelectSeed: (key: CropKey) => void;
  onTapPlot: (index: number) => void;
  onWaterAll: () => void;
  onHarvestAll: () => void;
  onBuySeed: (key: CropKey) => void;
  onBrewPill: (key: PillKey) => void;
  onConsumePill: (key: PillKey) => void;
  onVisitGate: () => void;
  onStartGather: (nodeId: string) => void;
  onStopGather: () => void;
  onAssignSteward: (station: StewardStationId, companionId: string | null) => void;
  onForgeItem: (recipeId: string) => void;
  onEquipProtagonist: (slot: EquipSlot, uid: string | null) => void;
  onEquipCompanion: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  onTemperGear: (uid: string) => void;
  onSalvageGear: (uid: string) => void;
  onScribeScroll: (key: ScrollKey) => void;
  onUseUtilityScroll: (key: ScrollKey, companionId?: string) => void;
  onTriggerSamsara: (heirloomUid?: string) => void;
  onAdvanceCompanionBondQuest: (companionId: string) => void;
}

function renderElixirEmblem(tone: "jade" | "gold" | "demon" | "violet") {
  const glow =
    tone === "jade"
      ? "#1b7a58"
      : tone === "gold"
      ? "#a46a10"
      : tone === "violet"
      ? "#593b8b"
      : "#9e2433";
  const body =
    tone === "jade"
      ? "#d8eee3"
      : tone === "gold"
      ? "#f6e7c8"
      : tone === "violet"
      ? "#e8dff5"
      : "#f5dbe0";

  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d5c7ad] bg-[#f1e9d7]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 36 36" className="h-8 w-8">
        <circle cx="18" cy="20" r="10" fill={body} stroke={glow} strokeWidth="1.8" />
        <rect x="14" y="5" width="8" height="4" rx="1.5" fill="#8b6b3e" />
        <path d="M15 9 L21 9 L20 12 L16 12 Z" fill={glow} opacity="0.85" />
        <circle cx="15" cy="18" r="2.2" fill="#ffffff" opacity="0.7" />
      </svg>
    </div>
  );
}

export const SectAndAlchemyView: React.FC<SectAndAlchemyViewProps> = ({
  game,
  playerPower,
  stones,
  buildings,
  sectStyle,
  companions,
  arrivedVisitorsCount,
  selectedSeed,
  seeds,
  herbs,
  pills,
  plots,
  growTimeMult,
  gatherSpeedMult,
  subView: controlledSubView,
  onChangeSubView,
  jobs,
  onFocusJob,
  onChangeSectStyle,
  onUpgradeBuilding,
  onSelectSeed,
  onTapPlot,
  onWaterAll,
  onHarvestAll,
  onBuySeed,
  onBrewPill,
  onConsumePill,
  onVisitGate,
  onStartGather,
  onStopGather,
  onAssignSteward,
  onForgeItem,
  onEquipProtagonist,
  onEquipCompanion,
  onTemperGear,
  onSalvageGear,
  onScribeScroll,
  onUseUtilityScroll,
  onTriggerSamsara,
  onAdvanceCompanionBondQuest,
}) => {
  const [internalSubView, setInternalSubView] = useState<SectSubView>("city");
  const subView = controlledSubView ?? internalSubView;
  const setSubView = onChangeSubView ?? setInternalSubView;
  const [alchemyImgError, setAlchemyImgError] = useState(false);

  const alchemyLevel = buildings.alchemy_hall ?? 0;
  const jobFor = (station: JobStation) => jobs.find((j) => j.station === station) ?? null;
  const buildBusy = Boolean(jobFor("build"));
  const alchemyBusy = Boolean(jobFor("alchemy"));
  const totalBuildingLevels = Object.values(buildings).reduce((a, b) => a + b, 0);
  const allCommissions = getActiveBondCommissions(game, playerPower);
  const alchemyCommissions = allCommissions.filter((c) => c.category === "alchemy");
  const forgeCommissions = allCommissions.filter((c) => c.category === "forge");
  const scrollCommissions = allCommissions.filter((c) => c.category === "scrolls");

  const handleOpenBench = (buildingId: string) => {
    if (buildingId === "herb_terrace") setSubView("farm");
    else if (buildingId === "alchemy_hall") setSubView("alchemy");
    else if (buildingId === "artifact_forge") setSubView("forge");
    else if (buildingId === "talisman_pavilion") setSubView("scrolls");
    else if (buildingId === "spirit_vein") setSubView("gather");
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-1 rounded-xl border border-[#d5c7ad] bg-[#f1e9d7] p-1 sm:grid-cols-7">
        {[
          { id: "city" as SectSubView, label: `Map (${totalBuildingLevels})`, activeText: "text-[#a46a10]" },
          { id: "farm" as SectSubView, label: "Garden", activeText: "text-[#1b7a58]" },
          { id: "gather" as SectSubView, label: "Gather", activeText: "text-[#1b7a58]" },
          { id: "alchemy" as SectSubView, label: "Alchemy", activeText: "text-[#593b8b]" },
          { id: "forge" as SectSubView, label: "Forge", activeText: "text-[#a46a10]" },
          { id: "scrolls" as SectSubView, label: "Scrolls", activeText: "text-[#593b8b]" },
          { id: "compendium" as SectSubView, label: "Codex", activeText: "text-[#9e2433]" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubView(tab.id)}
            className={`min-h-[38px] whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
              subView === tab.id
                ? `bg-[#faf5ea] ${tab.activeText} shadow-sm`
                : "text-[#5c5243] hover:text-[#221d18]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subView === "city" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#d8c08a] bg-[#f9efdc] px-3.5 py-2 text-xs text-[#5c5243]">
            <strong className="text-[#a46a10]">Sect Map:</strong> Upgrade houses to boost passive Spirit Stones/s, unlock higher Forge/Alchemy/Scroll recipes, and draw Gate Visitors.
          </div>
          <JobProgressCard
            station="build"
            job={jobFor("build")}
            idleHint="Pick a building on the map to construct or upgrade it. Workers build one at a time."
            onFocus={onFocusJob}
          />
          <InteractiveSectMap
            buildBusy={buildBusy}
            sectStyle={sectStyle}
            buildings={buildings}
            stones={stones}
            companions={companions}
            arrivedVisitorsCount={arrivedVisitorsCount}
            onChangeStyle={onChangeSectStyle}
            onUpgradeBuilding={onUpgradeBuilding}
            onVisitGate={onVisitGate}
            onOpenBench={handleOpenBench}
          />

          {/* Collapsible directory of all buildings (the map above is the main way in) */}
          <details className="group rounded-xl border border-[#d5c7ad] bg-[#faf5ea]">
            <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between px-4 py-2.5 text-sm font-semibold text-[#221d18]">
              <span>All Buildings ({BUILDINGS.length})</span>
              <span className="text-xs font-medium text-[#a46a10] group-open:hidden">Show list</span>
              <span className="hidden text-xs font-medium text-[#a46a10] group-open:inline">Hide list</span>
            </summary>
            <div className="divide-y divide-[#e4dac4] border-t border-[#e4dac4]">
              {BUILDINGS.map((b) => {
                const lvl = buildings[b.id] ?? 0;
                const isMax = lvl >= b.maxLevel;
                const cost = Math.round(b.baseCostStones * Math.pow(b.costMult, lvl));
                const affordable = stones >= cost && !isMax && !buildBusy;
                const art = BUILDING_ART[b.id] ?? BUILDING_ART.spirit_vein;

                return (
                  <div key={b.id} className="flex items-center gap-3 px-4 py-2.5">
                    <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[#c9b99c] bg-[#f1e9d7]">
                      <img
                        src={art.src}
                        alt={b.name}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: art.objectPos ?? "center" }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="truncate text-xs font-semibold text-[#221d18]">
                          {b.name}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#a46a10]">
                          Lv.{lvl}/{b.maxLevel}
                        </span>
                      </div>
                      <p className="truncate text-[11px] text-[#5c5243]">
                        {b.effectSummary(lvl)}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={!affordable}
                      onClick={() => onUpgradeBuilding(b.id)}
                      className="flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <ArrowUpRight className="h-3 w-3" />
                      <span>
                        {isMax ? "Max" : `${lvl === 0 ? "Build" : "Up"} ${cost.toLocaleString()}`}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </details>
        </div>
      )}

      {subView === "farm" && (
        <div className="space-y-3">
          <div className="rounded-xl border border-[#9ecdb9] bg-[#e4f2eb] px-3.5 py-2 text-xs text-[#33463c]">
            <strong className="text-[#145c42]">Spirit Garden:</strong> Plots grow on their own. Tend them (minigame) for faster growth and bonus herbs.
          </div>
          <VisualSpiritGarden
          herbTerraceLevel={buildings.herb_terrace ?? 0}
          selectedSeed={selectedSeed}
          seeds={seeds}
          herbs={herbs}
          stones={stones}
          plots={plots}
          growTimeMult={growTimeMult}
          onSelectSeed={onSelectSeed}
          onTapPlot={onTapPlot}
          onWaterAll={onWaterAll}
          onHarvestAll={onHarvestAll}
          onBuySeed={onBuySeed}
          />
        </div>
      )}

      {subView === "alchemy" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#c8b5e3] bg-[#efe9f7] px-3.5 py-2 text-xs text-[#492f75]">
            <strong className="text-[#492f75]">Alchemy Cauldron:</strong> Brew Garden herbs into Qi Pills (battle heals &amp; companion gifts), Foundation Elixirs (+breakthrough odds), and Lotus Incense (bond boosts).
          </div>
          <JobProgressCard
            station="alchemy"
            job={jobFor("alchemy")}
            idleHint="Brew a pill below. Each brew takes time and finishes even while you're away."
            onFocus={onFocusJob}
          />
          <section className="overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#faf5ea]">
            <div className="relative h-44 w-full sm:h-48">
              {!alchemyImgError ? (
                <img
                  src={ALCHEMY_CAULDRON_IMAGE}
                  alt="Nine-dragon bronze alchemy cauldron burning with emerald and violet spirit flame"
                  referrerPolicy="no-referrer"
                  onError={() => setAlchemyImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#f1e9d7] text-xs text-[#5c5243]">
                  Nine-Tripod Alchemy Hall
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/90 via-[#1c1712]/40 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-[#e8d5b0]">
                    Alchemy Hall Lv.{alchemyLevel} · Spirit Flame Active
                  </p>
                  <h3
                    className="text-lg font-semibold text-[#faf5ea]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Nine-Tripod Alchemy Cauldron
                  </h3>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 pt-3">
              <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3 text-center">
                <div className="text-xs font-medium text-[#5c5243]">Spirit Grass</div>
                <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#221d18]">
                  {herbs.grass}
                </div>
              </div>
              <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3 text-center">
                <div className="text-xs font-semibold text-[#1b7a58]">Jade Lotus</div>
                <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#221d18]">
                  {herbs.lotus}
                </div>
              </div>
              <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3 text-center">
                <div className="text-xs font-semibold text-[#9e2433]">Blood Orchid</div>
                <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#221d18]">
                  {herbs.orchid}
                </div>
              </div>
            </div>
          </section>

          {alchemyCommissions.length > 0 && (
            <section className="rounded-xl border border-[#9ecdb9] bg-[#e4f2eb] p-3.5 shadow-sm">
              <div className="text-xs font-semibold text-[#145c42]">
                Companion Cauldron Commissions ({alchemyCommissions.length})
              </div>
              <div className="mt-2 space-y-2">
                {alchemyCommissions.map((cm) => (
                  <div
                    key={cm.companionId}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#9ecdb9] bg-[#faf5ea] px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <img
                        src={cm.portraitUrl}
                        alt={cm.companionName}
                        referrerPolicy="no-referrer"
                        className="h-9 w-9 shrink-0 rounded-lg border border-[#c9b99c] object-cover object-top"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#221d18]">
                          {cm.companionName} · {cm.stepTitle}
                        </div>
                        <p className="text-[11px] text-[#5c5243]">{cm.stepPrompt}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!cm.canComplete}
                      onClick={() => onAdvanceCompanionBondQuest(cm.companionId)}
                      className="min-h-[34px] shrink-0 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {cm.canComplete ? "Deliver Elixir" : "Pending"}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4">
            <h3
              className="text-base font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Elixir &amp; Incense Formulations
            </h3>

            <div className="mt-2 divide-y divide-[#e4dac4]">
              {PILLS.map((pill) => {
                const owned = pills[pill.key] ?? 0;
                const unlocked = alchemyLevel >= pill.minAlchemyLevel;
                const canBrew =
                  unlocked &&
                  !alchemyBusy &&
                  (Object.entries(pill.recipe) as [CropKey, number][]).every(
                    ([cropKey, req]) => herbs[cropKey] >= req
                  );

                const recipeText = (
                  Object.entries(pill.recipe) as [CropKey, number][]
                )
                  .map(([k, count]) => `${count} ${CROPS[k].name}`)
                  .join(" + ");

                const toneButton =
                  pill.tone === "jade"
                    ? "border-[#1b7a58] bg-[#1b7a58] text-white hover:bg-[#156146]"
                    : pill.tone === "gold"
                    ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0] hover:bg-[#8a570b]"
                    : pill.tone === "violet"
                    ? "border-[#593b8b] bg-[#593b8b] text-[#faf7ff] hover:bg-[#472e70]"
                    : "border-[#9e2433] bg-[#9e2433] text-[#fff5f7] hover:bg-[#801c28]";

                return (
                  <div
                    key={pill.key}
                    className="flex flex-col gap-3 py-3.5 first:pt-1 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {renderElixirEmblem(pill.tone)}
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-semibold text-[#221d18]">
                            {pill.name}
                          </span>
                          <span className="font-mono text-xs tabular-nums text-[#5c5243]">
                            Owned: {owned}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#5c5243]">
                          {recipeText} · {pill.desc}
                        </p>
                        {!unlocked && (
                          <p className="mt-1 text-[11px] font-medium text-[#a46a10]">
                            Requires Alchemy Hall Lv.{pill.minAlchemyLevel}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        disabled={!canBrew}
                        onClick={() => onBrewPill(pill.key)}
                        className="min-h-[42px] whitespace-nowrap rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-4 py-2 text-xs font-semibold text-[#221d18] transition-colors hover:bg-[#e7dcc4] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        Brew
                      </button>
                      {pill.key !== "lotusIncense" && (
                        <button
                          type="button"
                          disabled={owned <= 0}
                          onClick={() => onConsumePill(pill.key)}
                          className={`min-h-[42px] whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${toneButton}`}
                        >
                          Consume
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {subView === "gather" && (
        <GatherPanel
          skillXp={game.skillXp}
          resources={game.resources}
          activeTask={game.activeTask}
          gatherSpeedMult={gatherSpeedMult}
          companions={companions}
          partyIds={game.partyIds}
          activeMissionCompanionIds={game.activeMissions.flatMap((m) => m.companionIds)}
          stewards={game.stewards}
          onStartGather={onStartGather}
          onStopGather={onStopGather}
          onAssignSteward={onAssignSteward}
        />
      )}

      {subView === "forge" && (
        <div className="space-y-4">
        <JobProgressCard
          station="forge"
          job={jobFor("forge")}
          idleHint="Choose a recipe below. Forging takes time and finishes even while you're away."
          onFocus={onFocusJob}
        />
        <ForgePanel
          busy={Boolean(jobFor("forge"))}
          stones={stones}
          forgeBuildingLevel={buildings.artifact_forge ?? 0}
          skillXp={game.skillXp}
          resources={game.resources}
          inventoryGear={game.inventoryGear}
          protagonistGear={game.protagonistGear}
          companionGear={game.companionGear}
          companions={companions}
          protagonistName={game.protagonist.name}
          stewardActive={Boolean(game.stewards.workshop)}
          commissions={forgeCommissions}
          onFulfillCommission={onAdvanceCompanionBondQuest}
          onUpgradeForgeHouse={() => onUpgradeBuilding("artifact_forge")}
          onForgeItem={onForgeItem}
          onEquipProtagonist={onEquipProtagonist}
          onEquipCompanion={onEquipCompanion}
          onTemperGear={onTemperGear}
          onSalvageGear={onSalvageGear}
        />
        </div>
      )}

      {subView === "scrolls" && (
        <div className="space-y-4">
        <JobProgressCard
          station="scribe"
          job={jobFor("scribe")}
          idleHint="Scribe a talisman below. Scribing takes time and finishes even while you're away."
          onFocus={onFocusJob}
        />
        <ScrollsPanel
          busy={Boolean(jobFor("scribe"))}
          stones={stones}
          workshopBuildingLevel={buildings.talisman_pavilion ?? 0}
          skillXp={game.skillXp}
          resources={game.resources}
          scrolls={game.scrolls}
          companions={companions}
          commissions={scrollCommissions}
          onFulfillCommission={onAdvanceCompanionBondQuest}
          onScribeScroll={onScribeScroll}
          onUseUtilityScroll={onUseUtilityScroll}
        />
        </div>
      )}

      {subView === "compendium" && (
        <CompendiumAndSamsaraPanel
          game={game}
          onTriggerSamsara={onTriggerSamsara}
        />
      )}
    </div>
  );
};
