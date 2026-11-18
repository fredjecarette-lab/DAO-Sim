import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronRight, Hammer } from "lucide-react";
import { BUILDINGS, CROPS, PILLS } from "../data/gameData";
import {
  BUILDING_SHORT_NAME,
  BUILDING_WORKS_UNBUILT,
  canPay,
  computeAllHallMasterBonuses,
  getBuildingUpgradeCost,
  getCompanionHallFit,
} from "../data/sectBuildings";
import {
  BuildingHeader,
  BuildingUpgradesPanel,
  InnerPavilionPanel,
  LibraryPanel,
  ShadowHallPanel,
  SoilUpgradesSection,
  TrainingGroundsPanel,
} from "./SectBuildingPanels";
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
import {
  InteractiveSectMap,
  BuildingVectorIcon,
} from "./InteractiveSectMap";
import { VisualSpiritGarden } from "./VisualSpiritGarden";
import { JobProgressCard } from "./JobProgressCard";
import { JobStation, TimedJob, stationCapacity } from "../data/timedActions";
import {
  CompendiumAndSamsaraPanel,
  ForgePanel,
  GatherPanel,
  ScrollsPanel,
} from "./CraftingAndGatheringView";
import { DaoImg } from "./DaoImg";
import {
  getCropIllustration,
  getPillImageFilter,
  getPillIllustration,
} from "../data/itemIllustrations";
import { getBuildingStageArt } from "../data/buildingIllustrations";

/** Sect screens: "city" is the map; every other value is a building's own screen. */
export type SectSubView =
  | "city"
  | "farm"
  | "gather"
  | "alchemy"
  | "forge"
  | "scrolls"
  | "compendium"
  | "library"
  | "training"
  | "gate"
  | "pavilion"
  | "shadow";

/** Which building each screen belongs to ("compendium" opens the Library's Codex tab). */
const SCREEN_BUILDING: Record<Exclude<SectSubView, "city">, string> = {
  farm: "herb_terrace",
  gather: "spirit_vein",
  alchemy: "alchemy_hall",
  forge: "artifact_forge",
  scrolls: "talisman_pavilion",
  compendium: "scripture_tower",
  library: "scripture_tower",
  training: "martial_arena",
  gate: "grand_gate",
  pavilion: "jade_pavilion",
  shadow: "shadow_hall",
};

export const BUILDING_SCREEN: Record<string, SectSubView> = {
  herb_terrace: "farm",
  spirit_vein: "gather",
  alchemy_hall: "alchemy",
  artifact_forge: "forge",
  talisman_pavilion: "scrolls",
  scripture_tower: "library",
  martial_arena: "training",
  grand_gate: "gate",
  jade_pavilion: "pavilion",
  shadow_hall: "shadow",
};

/** Where each pill is needed (Phase 4 progression loop), shown on the brewing list. */
const PILL_USES: Record<PillKey, string> = {
  qiPill: "Breakthroughs (early realms) · Sparring drills · Expedition supplies · Battle heal · Gifts",
  breakPill: "Required for every breakthrough from Foundation Establishment on",
  demonPill: "Blood-Marrow drills · Forbidden Manual study · Expedition supplies",
  meridianPill: "Breakthroughs (Golden Core, Nascent Soul) · Meridian Opening drills",
  lotusIncense: "Companion bonding (gift in the Companions tab)",
  tribulationPill: "Required for breakthroughs from Soul Transformation on",
};

/** Tabs inside each building screen: its activity first, Upgrades last. */
const SCREEN_TABS: Record<string, { id: string; label: string }[]> = {
  herb_terrace: [
    { id: "plots", label: "Plots" },
    { id: "seeds", label: "Seeds" },
  ],
  alchemy_hall: [{ id: "brew", label: "Brew" }],
  artifact_forge: [{ id: "forge", label: "Forge" }],
  talisman_pavilion: [{ id: "scribe", label: "Scribe" }],
  scripture_tower: [
    { id: "study", label: "Study" },
    { id: "codex", label: "Grand Archive" },
    { id: "gallery", label: "Art Gallery" },
  ],
  martial_arena: [{ id: "train", label: "Train" }],
  spirit_vein: [{ id: "gather", label: "Gather" }],
  grand_gate: [{ id: "gate", label: "Gate" }],
  jade_pavilion: [{ id: "sanctuary", label: "Sanctuary" }],
  shadow_hall: [{ id: "network", label: "Network" }],
};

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
  onUpgradeSoil: (index: number) => void;
  onStartStudy: (studyId: string) => void;
  onStartDrill: (drillId: string, companionId: string) => void;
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
  onOpenSamsara: () => void;
  onAdvanceCompanionBondQuest: (companionId: string) => void;
  onAssignBuildingMaster?: (
    buildingId: string,
    companionId: string | null,
    mode: "asked" | "ordered"
  ) => void;
  onRequestHallPetition?: () => void;
  onResolveHallPetition?: (decision: "asked" | "ordered" | "dismiss") => void;
  onOpenPavilion?: () => void;
  onOpenExpeditions?: (view: "raids" | "fame") => void;
  onSeekRumor?: () => void;
  onOpenCompanionChat?: (companionId: string) => void;
}

function renderPillArtwork(pillKey: PillKey, name: string) {
  return (
    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#c9b99c] bg-[#faf5ea] shadow-sm">
      <DaoImg
        src={getPillIllustration(pillKey)}
        alt={name}
        style={{ filter: getPillImageFilter(pillKey) }}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export const SectAndAlchemyView: React.FC<SectAndAlchemyViewProps> = (props) => {
  const { subView: controlledSubView, onChangeSubView } = props;
  const [internalSubView, setInternalSubView] = useState<SectSubView>("city");
  const subView = controlledSubView ?? internalSubView;
  const setSubView = onChangeSubView ?? setInternalSubView;
  const tutorialActive = props.game.tutorial?.status === "active";

  const prevSubViewRef = useRef<SectSubView>(subView);

  useLayoutEffect(() => {
    if (prevSubViewRef.current === subView) return;
    prevSubViewRef.current = subView;
    if (tutorialActive) return;
    const resetTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    resetTop();
    const raf = window.requestAnimationFrame(resetTop);
    return () => window.cancelAnimationFrame(raf);
  }, [subView, tutorialActive]);

  if (subView === "city") {
    return <SectMapScreen {...props} onOpenBuilding={(id) => setSubView(BUILDING_SCREEN[id] ?? "city")} />;
  }
  const buildingId = SCREEN_BUILDING[subView] ?? "spirit_vein";
  return (
    <BuildingScreen
      key={subView}
      {...props}
      buildingId={buildingId}
      initialTab={subView === "compendium" ? "codex" : undefined}
      onBack={() => setSubView("city")}
    />
  );
};

// ---------------------------------------------------------------------------
// Sect map (home of the Sect tab)
// ---------------------------------------------------------------------------

const SectMapScreen: React.FC<SectAndAlchemyViewProps & { onOpenBuilding: (id: string) => void }> = ({
  game,
  buildings,
  sectStyle,
  companions,
  arrivedVisitorsCount,
  jobs,
  onFocusJob,
  onChangeSectStyle,
  onVisitGate,
  onOpenBuilding,
  onRequestHallPetition,
  onResolveHallPetition,
}) => {
  const buildJob = jobs.find((j) => j.station === "build") ?? null;
  const upgradeReady: Record<string, boolean> = {};
  BUILDINGS.forEach((b) => {
    const lvl = buildings[b.id] ?? 0;
    upgradeReady[b.id] = lvl < b.maxLevel && canPay(game, getBuildingUpgradeCost(b.id, lvl));
  });
  const busyStations = new Set(jobs.map((j) => j.station));
  const stationOf: Record<string, string> = {
    alchemy_hall: "alchemy",
    artifact_forge: "forge",
    talisman_pavilion: "scribe",
    scripture_tower: "library",
    martial_arena: "training",
  };
  const now = Date.now();
  const readyPlots = game.plots.filter((p) => p.crop && now >= p.endTime).length;

  const restoredCount = BUILDINGS.filter((b) => (buildings[b.id] ?? 0) > 0).length;
  const totalLevels = BUILDINGS.reduce((sum, b) => sum + (buildings[b.id] ?? 0), 0);
  const maxTotalLevels = BUILDINGS.reduce((sum, b) => sum + b.maxLevel, 0);
  const hallBonuses = computeAllHallMasterBonuses(game);
  const recruitedCompanions = companions.filter((c) => c.recruited && !c.staysInDomain);
  const petition = game.activeHallPetition ?? null;
  const petitionCompanion = petition
    ? companions.find((c) => c.id === petition.companionId) ?? null
    : null;
  const petitionFit =
    petition && petitionCompanion
      ? getCompanionHallFit(petitionCompanion, petition.buildingId, "asked")
      : null;

  return (
    <div className="anim-panel-enter space-y-4">
      {/* Reincarnated Sovereign's Ruined Sect Restoration Header */}
      <div className="dao-scroll-panel rounded-xl border-[#cfa85f]/60 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#a46a10]">
              Reincarnated Sovereign · Ancient Cloudpeak Ruins
            </div>
            <div className="mt-0.5 text-sm font-semibold text-[#221d18]" style={{ fontFamily: "var(--font-display)" }}>
              Restored Halls: {restoredCount}/{BUILDINGS.length} · Sect Reconstruction {totalLevels}/{maxTotalLevels}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="dao-scroll-inset rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold text-[#145c42]">
              Overseers: {hallBonuses.assignedCount} Active
            </span>
            {!petition && recruitedCompanions.length > 0 && onRequestHallPetition && (
              <button
                type="button"
                onClick={onRequestHallPetition}
                className="btn-amber-sheen min-h-[36px] rounded-lg border border-[#a46a10] bg-[#a46a10] px-3.5 py-1.5 text-xs font-semibold text-[#fffaf0] shadow-sm transition-colors hover:bg-[#8a570b]"
              >
                Hear Hall Petition
              </button>
            )}
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#5c5243]">
          Tap any hall on the map to enter it or assign a Companion Hall Master in its <strong>Upgrades</strong> tab. Each companion brings different tactical bonuses when asked kindly or ordered by decree.
        </p>
      </div>

      {/* Active Companion Hall Petition Card */}
      {petition && petitionCompanion && onResolveHallPetition && (
        <section className="dao-scroll-panel rounded-xl border-2 border-[#a46a10]/70 p-5 shadow-md">
          <div className="flex items-start gap-3">
            <DaoImg
              src={petitionCompanion.portraitUrl}
              alt={petitionCompanion.name}
              className="h-14 w-14 shrink-0 rounded-xl border-2 border-[#a46a10] object-cover object-top shadow-sm"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#a46a10]">
                  Companion Hall Petition · {BUILDING_SHORT_NAME[petition.buildingId] ?? petition.buildingId}
                </span>
                <span className="rounded-full border border-[#a46a10]/40 bg-[#f9efdc] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#8a570b]">
                  Aptitude Tier {petitionFit?.tier ?? "A"} · +{petition.rewardStones} Stones · +{petition.rewardQiPct}% Qi
                </span>
              </div>
              <h4
                className="mt-0.5 text-base font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {petitionCompanion.name} requests the seal of {petitionFit?.specialtyTitle ?? "Hall Overseer"}
              </h4>
              <p className="mt-1 text-xs italic leading-relaxed text-[#2d251c]">
                {petition.pitch}
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => onResolveHallPetition("asked")}
                  className="dao-dialogue-choice dao-choice-noble flex min-h-[42px] items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold text-[#145c42]"
                >
                  [Ask Kindly] Grant Hall (+Affection &amp; Trust · +{petition.rewardStones} Stones)
                </button>
                <button
                  type="button"
                  onClick={() => onResolveHallPetition("ordered")}
                  className="dao-dialogue-choice dao-choice-villain flex min-h-[42px] items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold text-[#851c29]"
                >
                  [Order by Decree] Command Hall (+Awe · +20% Hall Output)
                </button>
                <button
                  type="button"
                  onClick={() => onResolveHallPetition("dismiss")}
                  className="flex min-h-[42px] items-center justify-center rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 py-2 text-xs font-semibold text-[#5c5243] hover:text-[#221d18]"
                >
                  Set Aside for Later
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {buildJob && (
        <JobProgressCard station="build" job={buildJob} idleHint="" onFocus={onFocusJob} />
      )}
      <InteractiveSectMap
        sectStyle={sectStyle}
        buildings={buildings}
        companions={companions}
        arrivedVisitorsCount={arrivedVisitorsCount}
        upgradeReady={upgradeReady}
        constructingId={buildJob?.targetId ?? null}
        onChangeStyle={onChangeSectStyle}
        onVisitGate={onVisitGate}
        onOpenBuilding={onOpenBuilding}
      />

      {/* Same buildings as a list (easier to tap on small phones) */}
      <section className="dao-scroll-panel overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between px-4 pt-3.5 pb-2">
          <span className="text-sm font-semibold text-[#221d18]" style={{ fontFamily: "var(--font-display)" }}>
            Ancient Cloudpeak Halls &amp; Overseers
          </span>
          <span className="text-[11px] text-[#5c5243]">Tap a hall to manage or restore</span>
        </div>
        <div className="divide-y divide-[#9b8056]/20 border-t border-[#9b8056]/20">
          {BUILDINGS.map((b) => {
            const lvl = buildings[b.id] ?? 0;
            const usable = lvl > 0 || BUILDING_WORKS_UNBUILT.has(b.id);
            const station = stationOf[b.id];
            const working = station ? busyStations.has(station as JobStation) : false;
            const masterSlot = game.buildingMasters?.[b.id];
            const masterComp = masterSlot
              ? companions.find((c) => c.id === masterSlot.companionId && c.recruited) ?? null
              : null;
            const masterFit =
              masterComp && masterSlot
                ? getCompanionHallFit(masterComp, b.id, masterSlot.mode)
                : null;
            const status =
              buildJob?.targetId === b.id
                ? "Restoring…"
                : b.id === "herb_terrace" && readyPlots > 0
                ? `${readyPlots} plot${readyPlots > 1 ? "s" : ""} ready`
                : working
                ? "Working…"
                : upgradeReady[b.id]
                ? lvl === 0 && !BUILDING_WORKS_UNBUILT.has(b.id)
                  ? "Ready to Restore"
                  : "Can Reconstruct"
                : "";
            const stageArt = getBuildingStageArt(b.id, lvl);
            return (
              <button
                key={b.id}
                type="button"
                data-tutorial={`sect-row-${b.id}`}
                onClick={() => onOpenBuilding(b.id)}
                className="flex min-h-[60px] w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[#f2e7cf]/65"
              >
                <div className="relative h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-[#c9b99c] bg-[#efe7d6] shadow-xs">
                  <DaoImg
                    src={stageArt.imageUrl}
                    alt={stageArt.stageLabel}
                    style={{
                      objectPosition: stageArt.objectPosition ?? "center",
                      filter: stageArt.imageFilter,
                    }}
                    className="h-full w-full object-cover"
                    fallback={
                      <div className="flex h-full w-full items-center justify-center">
                        <BuildingVectorIcon
                          buildingId={b.id}
                          dimmed={!usable}
                          className="h-7 w-7"
                        />
                      </div>
                    }
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate text-sm font-semibold text-[#221d18]">
                      {BUILDING_SHORT_NAME[b.id] ?? b.name}
                    </span>
                    {masterComp && masterFit ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#c9b99c] bg-[#f1e9d7] px-2 py-0.5 text-[10.5px] font-semibold text-[#221d18]">
                        <DaoImg
                          src={masterComp.portraitUrl}
                          alt={masterComp.name}
                          className="h-3.5 w-3.5 rounded-full object-cover object-top"
                        />
                        {masterComp.name} ({masterFit.tier})
                      </span>
                    ) : (
                      <span className="rounded-full border border-dashed border-[#c9b99c] px-2 py-0.5 text-[10px] text-[#7a6f5d]">
                        No Overseer
                      </span>
                    )}
                  </div>
                  <p className="truncate text-[11px] text-[#5c5243]">
                    <span className="font-mono font-semibold text-[#a46a10]">
                      {lvl > 0 || BUILDING_WORKS_UNBUILT.has(b.id) ? `Lv.${lvl}` : "In Ruins"}
                    </span>
                    {lvl > 0 ? ` · ${b.effectSummary(lvl)}` : " · Assign Overseer & Restore"}
                    {lvl > 0 && masterFit ? ` · Overseer: ${masterFit.effectLabel}` : ""}
                  </p>
                </div>
                {status && (
                  <span
                    className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                      status === "Can Reconstruct" || status === "Ready to Restore"
                        ? "bg-[#e4f2eb] text-[#145c42]"
                        : "bg-[#f9efdc] text-[#8a570b]"
                    }`}
                  >
                    {status === "Restoring…" && <Hammer className="h-3 w-3" />}
                    {status}
                  </span>
                )}
                <ChevronRight className="h-4 w-4 shrink-0 text-[#b5a383]" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};

// ---------------------------------------------------------------------------
// One building's screen: header, activity tab(s) and an Upgrades tab
// ---------------------------------------------------------------------------

const BuildingScreen: React.FC<
  SectAndAlchemyViewProps & { buildingId: string; initialTab?: string; onBack: () => void }
> = ({
  game,
  playerPower,
  stones,
  buildings,
  companions,
  arrivedVisitorsCount,
  selectedSeed,
  seeds,
  herbs,
  pills,
  plots,
  growTimeMult,
  gatherSpeedMult,
  jobs,
  onFocusJob,
  onUpgradeBuilding,
  onSelectSeed,
  onTapPlot,
  onWaterAll,
  onHarvestAll,
  onBuySeed,
  onUpgradeSoil,
  onStartStudy,
  onStartDrill,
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
  onOpenSamsara,
  onAdvanceCompanionBondQuest,
  onAssignBuildingMaster,
  onOpenPavilion,
  onOpenExpeditions,
  onSeekRumor,
  onOpenCompanionChat,
  buildingId,
  initialTab,
  onBack,
}) => {
  const tabs = [
    ...(SCREEN_TABS[buildingId] ?? []),
    { id: "upgrades", label: "Overseer & Restore" },
  ];
  const [tab, setTab] = useState<string>(initialTab ?? tabs[0].id);
  const prevTabRef = useRef(tab);
  useEffect(() => {
    if (prevTabRef.current !== tab) {
      prevTabRef.current = tab;
      if (window.scrollY > 140) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }, [tab]);
  const level = buildings[buildingId] ?? 0;
  const stageArt = getBuildingStageArt(buildingId, level);
  const jobFor = (station: JobStation) => jobs.find((j) => j.station === station) ?? null;
  const alchemyLevel = buildings.alchemy_hall ?? 0;
  const queueFor = (station: JobStation) => jobs.filter((j) => j.station === station);
  const stationIsFull = (station: JobStation) =>
    queueFor(station).length >= stationCapacity(station);
  const alchemyBusy = stationIsFull("alchemy");
  const allCommissions = getActiveBondCommissions(game, playerPower);
  const alchemyCommissions = allCommissions.filter((c) => c.category === "alchemy");
  const forgeCommissions = allCommissions.filter((c) => c.category === "forge");
  const scrollCommissions = allCommissions.filter((c) => c.category === "scrolls");
  const openUpgrades = () => setTab("upgrades");

  const masterSlot = game.buildingMasters?.[buildingId] ?? null;
  const masterComp = masterSlot
    ? companions.find((c) => c.id === masterSlot.companionId && c.recruited) ?? null
    : null;
  const masterFit =
    masterComp && masterSlot
      ? getCompanionHallFit(masterComp, buildingId, masterSlot.mode)
      : null;

  return (
    <div className="anim-panel-enter space-y-3">
      <BuildingHeader
        buildingId={buildingId}
        level={level}
        imageSrc={stageArt.imageUrl}
        imagePos={stageArt.objectPosition}
        imageFilter={stageArt.imageFilter}
        stageLabel={stageArt.stageLabel}
        onBack={onBack}
      />

      {/* Quick Hall Overseer Status Bar */}
      <div className="dao-scroll-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border-[#cfa85f]/60 px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          {masterComp && masterFit ? (
            <>
              <DaoImg
                src={masterComp.portraitUrl}
                alt={masterComp.name}
                className="h-10 w-10 shrink-0 rounded-lg border border-[#a46a10] object-cover object-top"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#221d18]">
                  <span>
                    Overseer: {masterComp.name} ({masterFit.specialtyTitle})
                  </span>
                  <span className="rounded bg-[#a46a10]/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#8a570b]">
                    Tier {masterFit.tier} · {masterSlot?.mode === "ordered" ? "Ordered by Decree" : "Asked Kindly"}
                  </span>
                </div>
                <p className="truncate text-[11px] font-medium text-[#145c42]">
                  Active Bonus: {masterFit.effectLabel}
                </p>
              </div>
            </>
          ) : (
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#851c29]">
                No Companion Overseer Assigned
              </div>
              <p className="mt-0.5 text-[11px] text-[#5c5243]">
                Appoint a recruited companion as Hall Master to unlock restoration &amp; tactical hall bonuses.
              </p>
            </div>
          )}
        </div>
        {tab !== "upgrades" && (
          <button
            type="button"
            onClick={openUpgrades}
            className="btn-amber-sheen min-h-[36px] shrink-0 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3.5 py-1.5 text-xs font-semibold text-[#fffaf0] shadow-sm transition-colors hover:bg-[#8a570b]"
          >
            {masterComp ? "Swap Overseer / Restore ▸" : "Assign Overseer & Restore ▸"}
          </button>
        )}
      </div>

      {tabs.length > 1 && (
        <div
          role="tablist"
          className="dao-tablist grid gap-1.5 rounded-xl p-1.5"
          style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              data-tutorial={`building-tab-${buildingId}-${t.id}`}
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`min-h-[40px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                tab === t.id ? "dao-tab-active text-[#9c610b]" : "text-[#3d3326] hover:text-[#1c1610]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      {tab === "upgrades" && (
        <BuildingUpgradesPanel
          buildingId={buildingId}
          game={game}
          buildJob={jobFor("build")}
          onUpgrade={onUpgradeBuilding}
          onFocusJob={onFocusJob}
          onAssignMaster={onAssignBuildingMaster}
        >
          {buildingId === "herb_terrace" && (
            <SoilUpgradesSection game={game} onUpgradeSoil={onUpgradeSoil} />
          )}
        </BuildingUpgradesPanel>
      )}

      {buildingId === "herb_terrace" && (tab === "plots" || tab === "seeds") && (
        <VisualSpiritGarden
          section={tab === "seeds" ? "seeds" : "plots"}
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
      )}

      {buildingId === "alchemy_hall" && tab === "brew" && (
        <div className="space-y-3">
          <JobProgressCard
            station="alchemy"
            job={jobFor("alchemy")}
            queued={queueFor("alchemy").slice(1)}
            capacity={stationCapacity("alchemy")}
            idleHint="Brew a pill below. Each brew takes time and finishes even while you're away."
            onFocus={onFocusJob}
          />
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-3">
            <div className="text-[11px] font-semibold text-[#5c5243]">Herbs from your Garden</div>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {(Object.keys(CROPS) as CropKey[]).map((k) => (
                <div
                  key={k}
                  className="flex items-center gap-2 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-2"
                >
                  <DaoImg
                    src={getCropIllustration(k)}
                    alt={CROPS[k].name}
                    className="h-10 w-10 shrink-0 rounded-lg border border-[#c9b99c] bg-[#faf5ea] object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-medium text-[#5c5243]">
                      {CROPS[k].name}
                    </div>
                    <div className="font-mono text-base font-semibold tabular-nums text-[#221d18]">
                      {herbs[k]}
                    </div>
                  </div>
                </div>
              ))}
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
                      <DaoImg
                        src={cm.portraitUrl}
                        alt={cm.companionName}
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
                      className={`min-h-[34px] shrink-0 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45 ${cm.canComplete ? "btn-jade-sheen" : ""}`}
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
                    ? "btn-jade-sheen border-[#1b7a58] bg-[#1b7a58] text-white hover:bg-[#156146]"
                    : pill.tone === "gold"
                    ? "btn-amber-sheen border-[#a46a10] bg-[#a46a10] text-[#fffaf0] hover:bg-[#8a570b]"
                    : pill.tone === "violet"
                    ? "btn-fate-mystic border-[#593b8b] text-[#faf7ff]"
                    : "btn-cinnabar-sheen border-[#9e2433] bg-[#9e2433] text-[#fff5f7] hover:bg-[#801c28]";

                return (
                  <div
                    key={pill.key}
                    className="flex flex-col gap-3 py-3.5 first:pt-1 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {renderPillArtwork(pill.key, pill.name)}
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
                        <p className="mt-0.5 text-[11px] font-medium text-[#593b8b]">
                          Used for: {PILL_USES[pill.key]}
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
                        data-tutorial={`brew-${pill.key}`}
                        onClick={() => onBrewPill(pill.key)}
                        className={`min-h-[42px] whitespace-nowrap rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-4 py-2 text-xs font-semibold text-[#221d18] transition-colors hover:bg-[#e7dcc4] disabled:cursor-not-allowed disabled:opacity-45 ${canBrew ? "btn-amber-sheen" : ""}`}
                      >
                        Brew
                      </button>
                      {pill.key !== "lotusIncense" && (
                        <button
                          type="button"
                          disabled={owned <= 0}
                          onClick={() => onConsumePill(pill.key)}
                          className={`min-h-[42px] whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${owned > 0 ? toneButton : "border-[#d5c7ad] bg-[#ede4d1] text-[#736654]"}`}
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

      {buildingId === "spirit_vein" && tab === "gather" && (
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

      {buildingId === "artifact_forge" && tab === "forge" && (
        <div className="space-y-3">
          <JobProgressCard
            station="forge"
            job={jobFor("forge")}
            queued={queueFor("forge").slice(1)}
            capacity={stationCapacity("forge")}
            idleHint="Choose a recipe below. Forging takes time and finishes even while you're away."
            onFocus={onFocusJob}
          />
          <ForgePanel
            busy={stationIsFull("forge")}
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
            unlockedRecipes={game.unlockedRecipes}
            commissions={forgeCommissions}
            onFulfillCommission={onAdvanceCompanionBondQuest}
            onUpgradeForgeHouse={openUpgrades}
            onForgeItem={onForgeItem}
            onEquipProtagonist={onEquipProtagonist}
            onEquipCompanion={onEquipCompanion}
            onTemperGear={onTemperGear}
            onSalvageGear={onSalvageGear}
          />
        </div>
      )}

      {buildingId === "talisman_pavilion" && tab === "scribe" && (
        <div className="space-y-3">
          <JobProgressCard
            station="scribe"
            job={jobFor("scribe")}
            queued={queueFor("scribe").slice(1)}
            capacity={stationCapacity("scribe")}
            idleHint="Scribe a talisman below. Scribing takes time and finishes even while you're away."
            onFocus={onFocusJob}
          />
          <ScrollsPanel
            busy={stationIsFull("scribe")}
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

      {buildingId === "scripture_tower" && tab === "study" && (
        <LibraryPanel
          game={game}
          job={jobFor("library")}
          onStartStudy={onStartStudy}
          onFocusJob={onFocusJob}
          onOpenUpgrades={openUpgrades}
        />
      )}

      {buildingId === "scripture_tower" && (tab === "codex" || tab === "gallery") && (
        level === 0 ? (
          <section className="rounded-xl border border-[#d8c08a] bg-[#f9efdc] p-5 shadow-sm">
            <h3
              className="text-base font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Archive Pavilion Still in Ruins
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5c5243]">
              Restore the <strong>Archive Pavilion</strong> to Lv.1 to unseal the Grand Compendium of Characters, Items, Enemies, Worlds, and the Complete Illustration Gallery.
            </p>
            <button
              type="button"
              onClick={openUpgrades}
              className="mt-3 min-h-[40px] rounded-lg border border-[#a46a10] bg-[#a46a10] px-4 py-1.5 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b]"
            >
              Assign Overseer &amp; Restore Pavilion ▸
            </button>
          </section>
        ) : (
          <CompendiumAndSamsaraPanel
            key={tab}
            game={game}
            initialCategory={tab === "gallery" ? "art_gallery" : undefined}
            onOpenSamsara={onOpenSamsara}
            onOpenCompanionChat={onOpenCompanionChat}
          />
        )
      )}

      {buildingId === "martial_arena" && tab === "train" && (
        <TrainingGroundsPanel
          game={game}
          job={jobFor("training")}
          onStartDrill={onStartDrill}
          onFocusJob={onFocusJob}
          onOpenUpgrades={openUpgrades}
        />
      )}

      {buildingId === "grand_gate" && tab === "gate" && (
        <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
          <h3 className="text-base font-semibold text-[#221d18]" style={{ fontFamily: "var(--font-display)" }}>
            Gate Visitors
          </h3>
          <p className="mt-1 text-xs text-[#5c5243]">
            Travellers who arrive at your gate can be recruited as companions. Upgrading the gate opens stronger realm raids and monster groves (see Upgrades).
          </p>
          <button
            type="button"
            disabled={arrivedVisitorsCount === 0}
            onClick={onVisitGate}
            className={`mt-3 flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#9e2433] bg-[#9e2433] px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45 ${arrivedVisitorsCount > 0 ? "btn-cinnabar-sheen" : ""}`}
          >
            {arrivedVisitorsCount > 0
              ? `Greet ${arrivedVisitorsCount} visitor${arrivedVisitorsCount > 1 ? "s" : ""}`
              : "No visitors waiting"}
          </button>
        </section>
      )}

      {buildingId === "jade_pavilion" && tab === "sanctuary" && (
        <InnerPavilionPanel
          game={game}
          onOpenUpgrades={openUpgrades}
          onOpenPavilion={onOpenPavilion}
        />
      )}

      {buildingId === "shadow_hall" && tab === "network" && (
        <ShadowHallPanel
          game={game}
          onOpenUpgrades={openUpgrades}
          onOpenExpeditions={onOpenExpeditions}
          onSeekRumor={onSeekRumor}
        />
      )}
    </div>
  );
};
