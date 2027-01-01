import { StandingCard } from "./standing/StandingCard";
import { formatNum } from "../utils/formatNum";
import { STONE_MINUTES, incomeStones } from "../game/incomeStones";
import { featureOpen, hallOpen } from "../game/storyUnlocks";
import { BookLibrary } from "./companions/BookLibrary";
import { RefinePanel } from "./forge/RefinePanel";
import { fuseGroups } from "../game/gearSmelt";
import type { GearCareActions } from "../hooks/useSectActions";
import { scrollPageTop, settle } from "../utils/pageScroll";
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { audiencesWaiting, hallRestored } from "../game/throne";
import { sectWalkers } from "../game/sectWalkers";
import { hallDeskStates } from "../game/hallDesks";
import { buildQueue, freeCrews, underWork } from "../game/buildQueue";
import { BuildersWork } from "./sect/BuildersWork";
import { SmoothCollapse } from "./ui/SmoothCollapse";
import { smallArt } from "../utils/smallArt";
import { LifeSkillsView, type LifeSkillsViewProps } from "./skills/LifeSkillsView";
import { SkillSeal, SkillXpStrip } from "./skills/skillUi";
import { SpecialityLine } from "./skills/Speciality";
import { xpRate } from "../game/xpTracker";
import { GarbButton } from "./skills/Outfits";
import { WorkmateButton } from "./skills/Workmate";
import { BUILDINGS } from "../data/gameData";
import { getCompanionArrivalInfo } from "../data/companionsRoster";
import { ProductionStation } from "./skills/ProductionStation";
import type { LifeSkillActions } from "../hooks/useLifeSkillActions";
import type { IdleSkillId } from "../types/game";
import { SKILL_DEFS } from "../data/skills/skillDefs";
import { RitesPage } from "./skills/InnerArtsPages";
import { gateNextLine } from "../game/gateNext";
import { SpiritPetFigure } from "./skills/SpiritPetFigure";
import { GardenMandateSection } from "./sect/GardenMandatePanel";
import { mandateStatus } from "../game/gardenMandate";
import { levelForXp } from "../data/skills/xp";
import {
  BUILDING_MAP_NAME,
  BUILDING_SHORT_NAME,
  BUILDING_WORKS_UNBUILT,
  REFINE_LINE,
  hallMasterRealLine,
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
  HallMasterPicker,
  ShadowHallPanel,
  SoilUpgradesSection,
  TierBadge,
  TrainingGroundsPanel,
} from "./SectBuildingPanels";
import {
  Companion,
  CropKey,
  EquipPos,
  GameState,
  PillKey,
  PlotState,
  ScrollKey,
  SectStyleId,
  StewardStationId,
} from "../types/game";
import { BuildingVectorIcon, SECT_STYLE_OPTIONS } from "./InteractiveSectMap";
import { MountainSectMap, STROLL_ROUTES } from "./sect/MountainSectMap";
import { VisualSpiritGarden } from "./VisualSpiritGarden";
import { JobProgressCard, STATION_GLYPH } from "./JobProgressCard";
import { JobStation, TimedJob, buildJobs } from "../data/timedActions";
import { CompendiumAndSamsaraPanel, ForgePanel, GatherPanel, ScrollsPanel } from "./CraftingAndGatheringView";
import { CollectionTab } from "./journal/CollectionTab";
import { DaoImg } from "./DaoImg";
import { CompanionCard } from "./companions/CompanionCard";
import { BountyBoard, type BountyActions } from "./sect/BountyBoard";
import { getBuildingStageArt } from "../data/buildingIllustrations";
import { artFor } from "../data/artRegistry";
import { mateWorkPoses } from "../data/workPoses";
import { workmate } from "../game/workTogether";
import {
  Button,
  ChoicePicker,
  EmptyState,
  FadeSwitch,
  FilterChips,
  FoldToggle,
  InkIcon,
  Panel,
  RibbonTabs,
  focusRibbon,
  ribbonTapJustHappened,
  ScrollHeader,
  Seal,
  Sheet,
  Stagger,
  cx,
} from "./ui";
import { Portrait } from "./companions/shared";
import type { SealTone } from "./ui";
import { AlchemyPanel } from "./sect/AlchemyPanel";
import { BuildFirstNotice, HallTile, HallTiles } from "./sect/SectParts";

/** Sect screens: "city" is the map; every other value is a building's own screen. */
/** On the hall's header: its own work first, and a second fact only where both fit whole (the picker lists them all). */
const masterBrief = (line: string): string => {
  const facts = line.split(" · ").filter((f) => !f.includes("at cap"));
  const two = facts.slice(0, 2).join(" · ");
  return two.length <= 34 ? two : facts[0];
};

export type SectSubView =
  | "city"
  | "farm"
  | "gather"
  | "alchemy"
  | "forge"
  | "scrolls"
  | "compendium"
  | "bestiary"
  | "collection"
  | "library"
  | "training"
  | "gate"
  | "pavilion"
  | "shadow"
  | "kitchen";

/** Which building each screen belongs to ("compendium" opens the Library's Codex tab). */
const SCREEN_BUILDING: Record<Exclude<SectSubView, "city">, string> = {
  farm: "herb_terrace",
  gather: "spirit_vein",
  alchemy: "alchemy_hall",
  forge: "artifact_forge",
  scrolls: "talisman_pavilion",
  compendium: "scripture_tower",
  bestiary: "scripture_tower",
  collection: "scripture_tower",
  library: "scripture_tower",
  training: "martial_arena",
  gate: "grand_gate",
  pavilion: "jade_pavilion",
  shadow: "shadow_hall",
  kitchen: "spirit_kitchen",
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
  spirit_kitchen: "kitchen",
};

/** Tabs inside each building screen: its activity first, Upgrades last. */
const SCREEN_TABS: Record<string, { id: string; label: string }[]> = {
  herb_terrace: [
    { id: "plots", label: "Plots" },
    { id: "seeds", label: "Seeds" },
  ],
  alchemy_hall: [{ id: "brew", label: "Brew" }],
  // Refine: the Refinery, everything done to a piece after it is made (forge/RefinePanel.tsx).
  artifact_forge: [
    { id: "forge", label: "Forge" },
    { id: "refine", label: "Refine" },
  ],
  talisman_pavilion: [{ id: "scribe", label: "Scribe" }],
  // The records (Archive, Bestiary, Collection, Gallery) share one Codex tab, picked with chips inside it.
  scripture_tower: [
    { id: "study", label: "Study" },
    { id: "codex", label: "Codex" },
    // Every book you have: the Chronicle and the court's stories (companions/BookLibrary.tsx).
    { id: "books", label: "Books" },
  ],
  martial_arena: [
    { id: "train", label: "Train" },
    // Body Tempering (the id stays "temper" for old links); “Body” so it isn't taken for tempering gear.
    { id: "temper", label: "Body" },
  ],
  spirit_vein: [{ id: "gather", label: "Gather" }],
  grand_gate: [
    { id: "gate", label: "Gate" },
    { id: "offer", label: "Shrine" },
    { id: "blessings", label: "Blessings" },
  ],
  jade_pavilion: [{ id: "sanctuary", label: "Sanctuary" }],
  shadow_hall: [{ id: "network", label: "Network" }],
  spirit_kitchen: [{ id: "cook", label: "Cook" }],
};

/** The Archive Pavilion's Codex: one tab, one row of records (old tab ids still open the right one; "codex" is the
 *  Archive's first kind). The Archive's own kinds sit in this row too, so the page has one row of chips, not two. */
type CodexSub = "codex" | "world" | "alchemy_relics" | "chronicles" | "bestiary" | "collection" | "gallery";
const CODEX_SUBS: { id: CodexSub; label: string }[] = [
  { id: "codex", label: "Companions" },
  { id: "world", label: "World" },
  { id: "alchemy_relics", label: "Relics" },
  { id: "chronicles", label: "Chronicles" },
  { id: "bestiary", label: "Bestiary" },
  { id: "collection", label: "Finds" },
  { id: "gallery", label: "Gallery" },
];
const isCodexSub = (id: string | null | undefined): id is CodexSub => CODEX_SUBS.some((c) => c.id === id);

/** Station that runs inside each building (for the "working" state on the hall list). */
/** A crafting hall's own station and skill: its level and its scene stay at the top of every tab, under the
 *  building (playtest: building › level › scene › the rest, and the scene no longer vanishing between crafts). */
const CRAFT_HALL: Record<string, { station: JobStation; skill: IdleSkillId }> = {
  alchemy_hall: { station: "alchemy", skill: "alchemy" },
  artifact_forge: { station: "forge", skill: "forging" },
  talisman_pavilion: { station: "scribe", skill: "scribing" },
  spirit_kitchen: { station: "cooking", skill: "cooking" },
};

const STATION_OF: Record<string, JobStation> = {
  alchemy_hall: "alchemy",
  artifact_forge: "forge",
  talisman_pavilion: "scribe",
  scripture_tower: "library",
  martial_arena: "training",
  spirit_kitchen: "cooking",
};

interface SectAndAlchemyViewProps {
  /** Phase 7: life-skill actions (crafting queues with batches, cancel, cooking…). */
  lifeActions: LifeSkillActions;
  /** Life-skill screens, so a hall's skills (Spirit Vein gathering, Kitchen fishing) open in place. */
  lifeView?: Omit<LifeSkillsViewProps, "openSkill" | "onOpenSkill">;
  /** Opens a skill page from elsewhere (a sheet over the current screen). */
  onOpenLifeSkill: (skill: IdleSkillId) => void;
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
  /** The Herb Terrace master's seed list (game/gardenMandate.ts). */
  onSetGardenMandate?: (seeds: CropKey[], plan?: "low" | "list" | "one") => void;
  /** Open the hall on this tab or skill once ("temper", "mining"…), from a jump like "training:temper". */
  innerReq?: string | null;
  onInnerReqUsed?: () => void;
  /** The Forge's Refinery: temper, re-forge, fuse, smelt… (hooks/useSectActions.ts). */
  gearCare?: GearCareActions;
  onChangeSubView?: (view: SectSubView) => void;
  /** Running timed actions (brew / forge / scribe / build). */
  jobs: TimedJob[];
  /** Opens the station's minigame (active mode bonus). */
  onFocusJob: (station: JobStation, jobId?: string) => void;
  onChangeSectStyle: (style: SectStyleId) => void;
  onUpgradeBuilding: (buildingId: string) => void;
  /** Pay stones to finish the running build now. */
  onHurryBuild?: (jobId: string) => void;
  /** Take a hall off the builders' queue (game/buildQueue.ts). */
  onUnqueueBuild?: (buildingId: string) => void;
  /** Hire another crew of builders (game/buildQueue.ts). */
  onHireCrew?: () => void;
  onSelectSeed: (key: CropKey) => void;
  onTapPlot: (index: number) => void;
  onWaterAll: () => void;
  onHarvestAll: () => void;
  onBuySeed: (key: CropKey) => void;
  onUpgradeSoil: (index: number) => void;
  onStartStudy: (studyId: string, rounds: number) => void;
  onStopStudy: (jobId: string) => void;
  onStartDrill: (drillId: string, who: string, rounds: number) => void;
  onStopDrill: (jobId: string) => void;
  onBrewPill: (key: PillKey) => void;
  onConsumePill: (key: PillKey) => void;
  onVisitGate: () => void;
  /** Open a companion's page (gate visitors are greeted from the Grand Gate). */
  onOpenCompanionPage?: (companionId: string) => void;
  /** Sect Bounties board (refill / claim / swap). */
  bountyActions?: BountyActions;
  onStartGather: (nodeId: string) => void;
  onStopGather: () => void;
  onAssignSteward: (station: StewardStationId, companionId: string | null) => void;
  onForgeItem: (recipeId: string) => void;
  /** Wear a piece of gear (the Forge offers "Equip" on a piece just forged). Optional: without it the
   *  Forge links to Character › Hero instead. App passes handleEquipProtagonist. */
  onEquipGear?: (slot: EquipPos, uid: string) => void;
  /** Opens Character › Hero (equipment moved out of the Forge). */
  onManageGear: () => void;
  onScribeScroll: (key: ScrollKey) => void;
  onUseUtilityScroll: (key: ScrollKey, companionId?: string) => void;
  onAdvanceCompanionBondQuest: (companionId: string) => void;
  onAssignBuildingMaster?: (buildingId: string, companionId: string | null, mode: "asked" | "ordered") => void;
  onRequestHallPetition?: () => void;
  onResolveHallPetition?: (decision: "asked" | "ordered" | "dismiss") => void;
  /** The Hall of the Sovereign's sheet (game/throne.ts), shown on the map once Chapter III begins. */
  onOpenThrone?: () => void;
  onOpenPavilion?: () => void;
  /** The Pavilion Gathering, held in the Inner Pavilion's Sanctuary (the same panel as Companions › Gatherings). */
  gatheringPanel?: React.ReactNode;
  onOpenExpeditions?: (view: "raids" | "fame") => void;
  onSeekRumor?: () => void;
  /** The Shadow Hall: hear the threat that waits; open the Word of you. */
  onOpenThreat?: () => void;
  onOpenWord?: () => void;
  onOpenCompanionChat?: (companionId: string) => void;
  /** The Chronicle (the main story read back), from the Archive Pavilion's Books. */
  onOpenChronicle?: () => void;
}

/** Whether each building's next level can be started right now (affordable, and no hall already being restored: the
 *  map kept every 升 and "8 to upgrade" while each hall's button read "Another hall restoring"). */
function upgradeReadyMap(game: GameState, buildings: Record<string, number>): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  const free = freeCrews(game) > 0;
  BUILDINGS.forEach((b) => {
    const lvl = buildings[b.id] ?? 0;
    out[b.id] = free && !underWork(game, b.id) && lvl < b.maxLevel && canPay(game, getBuildingUpgradeCost(b.id, lvl, game));
  });
  return out;
}

export const SectAndAlchemyView: React.FC<SectAndAlchemyViewProps> = (props) => {
  const { subView: controlledSubView, onChangeSubView } = props;
  const [internalSubView, setInternalSubView] = useState<SectSubView>("city");
  const subView = controlledSubView ?? internalSubView;
  const setSubView = onChangeSubView ?? setInternalSubView;

  const prevSubViewRef = useRef<SectSubView>(subView);

  // A hall opens at its top; back to the map returns to where you were on it.
  const mapScrollRef = useRef(0);
  useLayoutEffect(() => {
    const was = prevSubViewRef.current;
    if (was === subView) return;
    prevSubViewRef.current = subView;
    if (ribbonTapJustHappened()) return;
    if (subView === "city") {
      const y = mapScrollRef.current;
      return settle(() => window.scrollTo({ top: y, left: 0, behavior: "auto" }));
    }
    if (was === "city") mapScrollRef.current = window.scrollY;
    return settle(() => scrollPageTop());
  }, [subView]);

  const screen =
    subView === "city" ? (
      <SectMapScreen {...props} onOpenBuilding={(id) => setSubView(BUILDING_SCREEN[id] ?? "city")} />
    ) : (
      <BuildingScreen
        key={subView}
        {...props}
        buildingId={SCREEN_BUILDING[subView] ?? "spirit_vein"}
        initialTab={subView === "compendium" ? "codex" : subView === "bestiary" || subView === "collection" ? subView : undefined}
        onBack={() => setSubView("city")}
      />
    );
  // Map ⇄ building: slide in from the right when entering, from the left when going back.
  return (
    <FadeSwitch switchKey={subView} index={subView === "city" ? 0 : 1}>
      {screen}
    </FadeSwitch>
  );
};

// ---------------------------------------------------------------------------
// Sect map (home of the Sect tab)
// ---------------------------------------------------------------------------

type HallState = { glyph: string; tone: SealTone; label: string } | null;

const SectMapScreen: React.FC<SectAndAlchemyViewProps & { onOpenBuilding: (id: string) => void }> = ({
  game,
  buildings,
  sectStyle,
  companions,
  arrivedVisitorsCount,
  jobs,
  onFocusJob,
  onHurryBuild,
  onUnqueueBuild,
  onHireCrew,
  onChangeSectStyle,
  bountyActions,
  onVisitGate,
  onOpenBuilding,
  onRequestHallPetition,
  onResolveHallPetition,
  onOpenThrone,
}) => {
  const [styleOpen, setStyleOpen] = useState(false);
  const [hallsOpen, setHallsOpen] = useState(false);
  // A story-led game shows a hall once the tale reaches it (game/storyUnlocks.ts).
  const hiddenHalls = new Set(BUILDINGS.filter((b) => !hallOpen(game, b.id)).map((b) => b.id));
  const building = buildJobs(game).map((j) => j.targetId);
  const upgradeReady = upgradeReadyMap(game, buildings);
  const now = Date.now();
  // Each hall's desks: any at work, any empty that could be (game/hallDesks.ts), and the builders' queue.
  const desks = hallDeskStates(game);
  const queued = buildQueue(game);
  const readyPlots = game.plots.filter((p) => p.crop && now >= p.endTime).length;

  // The map has room for eight walkers: those holding a post first, then the closest bonds.
  const walkers = useMemo(
    () => sectWalkers(game, companions, STROLL_ROUTES.length),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [companions, game.stewards, game.lifeSkills?.overseers, game.lifeSkills?.work]
  );
  // Counted over the halls the map and the list show (a story-led game hides those the tale hasn't opened: the header
  // read “2/11 halls” over a map of one; audit, Dec 2026).
  const shownHalls = BUILDINGS.filter((b) => !hiddenHalls.has(b.id));
  const restoredCount = shownHalls.filter((b) => (buildings[b.id] ?? 0) > 0).length;
  const totalLevels = shownHalls.reduce((sum, b) => sum + Math.min(b.maxLevel, buildings[b.id] ?? 0), 0);
  const maxTotalLevels = shownHalls.reduce((sum, b) => sum + b.maxLevel, 0);
  const hallBonuses = computeAllHallMasterBonuses(game);
  const recruitedCompanions = companions.filter((c) => c.recruited && !c.staysInDomain);
  const petition = game.activeHallPetition ?? null;
  const petitionStones = petition ? incomeStones(game, petition.rewardStones, STONE_MINUTES.hall) : 0;
  const petitionCompanion = petition ? companions.find((c) => c.id === petition.companionId) ?? null : null;
  const petitionFit =
    petition && petitionCompanion ? getCompanionHallFit(petitionCompanion, petition.buildingId, "asked", Math.max(1, game.buildings[petition.buildingId] ?? 0)) : null;
  // "Hear petition" sits in the Halls list, far below where the petition appears (top of the page): bring
  // it into view, or the tap seemed to do nothing while the list jumped.
  const petitionRef = useRef<HTMLDivElement>(null);
  const askedPetition = useRef(false);
  useEffect(() => {
    if (!petition || !askedPetition.current) return;
    askedPetition.current = false;
    petitionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [petition]);

  const hallState = (id: string, lvl: number): HallState => {
    const usable = lvl > 0 || BUILDING_WORKS_UNBUILT.has(id);
    const station = STATION_OF[id];
    if (building.includes(id)) return { glyph: "工", tone: "gold", label: "Restoring" };
    if (id === "herb_terrace" && readyPlots > 0) return { glyph: "收", tone: "jade", label: `${readyPlots} ready` };
    // An empty desk that could be working comes before one at work: it is the one to act on.
    if (desks[id]?.idle) return { glyph: "閒", tone: "ink", label: "Idle" };
    if (station && desks[id]?.working) return { glyph: STATION_GLYPH[station], tone: "gold", label: "Working" };
    if (upgradeReady[id]) return lvl === 0 && !usable ? { glyph: "修", tone: "jade", label: "Restore" } : { glyph: "升", tone: "jade", label: "Upgrade" };
    if (queued.includes(id)) return { glyph: "候", tone: "muted", label: `Queued ${queued.indexOf(id) + 1}` };
    if (!usable) return { glyph: "廢", tone: "muted", label: "Ruins" };
    return null;
  };

  // The halls with an idle desk and the queue, as strings: the map redraws only when they change.
  const idleKey = Object.keys(desks).filter((id) => desks[id].idle && !hiddenHalls.has(id)).join(",");

  // What the folded hall list would show, in one line ("2 ready · 1 working · 1 idle").
  const hallsSummary = (() => {
    // Only the halls the list shows: a hall the tale hasn't opened counted "11 to upgrade" under "All halls (8)".
    const shown = BUILDINGS.filter((b) => !hiddenHalls.has(b.id));
    const states = shown.map((b) => hallState(b.id, buildings[b.id] ?? 0)).filter(Boolean) as NonNullable<HallState>[];
    // A hall is counted once: one with an empty desk that could work is idle, even while its other desk works.
    const idle = shown.filter((b) => desks[b.id]?.idle).length;
    const working = shown.filter((b) => !desks[b.id]?.idle && (desks[b.id]?.working || building.includes(b.id))).length;
    // Every hall you can pay for, the Herb Terrace included even while its herbs wait (the Stones sheet counts the same).
    const upgrades = shown.filter((b) => upgradeReady[b.id]).length;
    return [readyPlots > 0 && `${readyPlots} ${readyPlots === 1 ? "herb" : "herbs"} ready`, working > 0 && `${working} working`, idle > 0 && `${idle} idle`, upgrades > 0 && `${upgrades} to upgrade`]
      .filter(Boolean)
      .join(" · ");
  })();

  return (
    <div className="space-y-4">
      {/* A companion asks to run a hall */}
      {petition && petitionCompanion && onResolveHallPetition && (
        <div ref={petitionRef} className="scroll-mt-[calc(var(--topbar-h)+var(--safe-top)+16px)]">
        <Panel animate>
          <div className="flex items-start gap-3">
            <DaoImg
              src={smallArt(petitionCompanion.portraitUrl) ?? petitionCompanion.portraitUrl}
              alt={petitionCompanion.name}
              className="h-14 w-14 shrink-0 rounded-lg border-2 border-gold object-cover object-top"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">
                Hall petition · {BUILDING_SHORT_NAME[petition.buildingId] ?? petition.buildingId}
              </div>
              <h3 className="font-heading text-[15px] font-extrabold leading-snug text-ink">
                {petitionCompanion.name} asks to be {petitionFit?.specialtyTitle ?? "Hall Master"}
              </h3>
              <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-ink-3">
                <TierBadge tier={petitionFit?.tier ?? "A"} />
                <span className="tabular-nums">
                  +{formatNum(petitionStones)} stones · +{petition.rewardQiPct}% Qi
                </span>
              </div>
            </div>
          </div>
          <p className="mt-2 text-[12.5px] italic leading-relaxed text-ink-2">{petition.pitch}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Button variant="jade" size="sm" onClick={() => onResolveHallPetition("asked")}>
              Grant kindly
            </Button>
            <Button variant="primary" size="sm" onClick={() => onResolveHallPetition("ordered")}>
              Command
            </Button>
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-ink-3">
            Kindly: +{petitionCompanion.gender === "male" ? "Brotherhood" : "Affection"}, Trust, {formatNum(petitionStones)} stones · Command: +Awe, +20% hall output
          </p>
          <Button variant="quiet" size="sm" className="mt-0.5 text-ink-3" onClick={() => onResolveHallPetition("dismiss")}>
            Set aside
          </Button>
        </Panel>
        </div>
      )}

      <BuildersWork game={game} onFocusJob={onFocusJob} onHurryBuild={onHurryBuild} onUnqueue={onUnqueueBuild} onHireCrew={onHireCrew} />

      {/* The painted map */}
      <Panel padding="none" animate>
        <div className="px-3.5 pt-3">
          <ScrollHeader
            title="Cloudpeak Sect"
            meta={`${restoredCount}/${shownHalls.length} halls · Lv.${totalLevels}/${maxTotalLevels}`}
          />
        </div>
        <div className="sect-map-frame border-t border-[color:var(--hairline)]">
          <MountainSectMap
            sectStyle={sectStyle}
            buildings={buildings}
            companions={walkers}
            arrivedVisitorsCount={arrivedVisitorsCount}
            upgradeReady={upgradeReady}
            constructing={building.join(",")}
            idle={idleKey}
            queued={queued.join(",")}
            onOpenBuilding={onOpenBuilding}
            onOpenStyle={() => setStyleOpen(true)}
            hidden={hiddenHalls}
            throne={onOpenThrone && hallRestored(game) && featureOpen(game, "throne") ? { waiting: audiencesWaiting(game), onOpen: onOpenThrone } : null}
          />
        </div>
        {arrivedVisitorsCount > 0 && !hiddenHalls.has("grand_gate") && (
          <button
            type="button"
            onClick={onVisitGate}
            className="pressable flex min-h-[52px] w-full items-center gap-3 border-t border-[color:var(--hairline)] px-3.5 py-2 text-left"
          >
            <Seal glyph="客" tone="vermilion" size={26} stamp />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-bold text-ink">
                {arrivedVisitorsCount} visitor{arrivedVisitorsCount > 1 ? "s" : ""} at the gate
              </span>
              <span className="sleek-hide block text-[11.5px] leading-snug text-ink-3">Greet them to recruit companions</span>
            </span>
            <span className="shrink-0 text-[13px] font-bold cta-link text-vermilion">Greet ›</span>
          </button>
        )}
      </Panel>

      {bountyActions && featureOpen(game, "shadow") && <BountyBoard game={game} actions={bountyActions} />}

      {/* The same halls as a list, folded: the map above is the way in; the list is for a quick look. */}
      <Panel padding="sm">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-expanded={hallsOpen}
            onClick={() => setHallsOpen((o) => !o)}
            className="pressable flex min-h-[44px] min-w-0 flex-1 items-center gap-2 text-left"
          >
            <span className="min-w-0">
              <span className="block font-heading text-[15px] font-extrabold text-ink">All halls ({BUILDINGS.length - hiddenHalls.size})</span>
              {hallsSummary && <span className="block text-[11.5px] font-semibold leading-snug text-jade">{hallsSummary}</span>}
            </span>
            <FoldToggle open={hallsOpen} className="ml-auto" />
          </button>
          {!petition && recruitedCompanions.length > 0 && onRequestHallPetition && game.petitionAskedDay !== game.day && (
            <Button
              variant="quiet"
              size="sm"
              onClick={() => {
                askedPetition.current = true;
                onRequestHallPetition();
              }}
            >
              Hear petition
            </Button>
          )}
        </div>
        <SmoothCollapse open={Boolean(hallsOpen)}>
        {hallsOpen && (
          <div className="mt-1 border-t border-[color:var(--hairline)] pt-1">
            {hallBonuses.assignedCount > 0 && (
              <p className="pt-1 text-[11.5px] text-ink-3">{hallBonuses.assignedCount} with a Hall Master</p>
            )}
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
            {BUILDINGS.filter((b) => !hiddenHalls.has(b.id)).map((b) => {
              const lvl = buildings[b.id] ?? 0;
              const usable = lvl > 0 || BUILDING_WORKS_UNBUILT.has(b.id);
              const masterSlot = game.buildingMasters?.[b.id];
              const masterComp = masterSlot
                ? companions.find((c) => c.id === masterSlot.companionId && c.recruited) ?? null
                : null;
              const state = hallState(b.id, lvl);
              const stageArt = getBuildingStageArt(b.id, lvl);
              return (
                <li key={b.id}>
                  <button
                    type="button"
                    onClick={() => onOpenBuilding(b.id)}
                    className="pressable flex min-h-[64px] w-full items-center gap-3 py-2.5 text-left"
                  >
                    <span className="relative shrink-0">
                      <span className="block h-12 w-12 overflow-hidden rounded-lg border border-ink-2/25 bg-paper-4">
                        <DaoImg
                          src={stageArt.imageUrl}
                          alt=""
                          style={{ objectPosition: stageArt.objectPosition ?? "center", filter: stageArt.imageFilter }}
                          className={cx("h-full w-full object-cover", !usable && "grayscale-[0.5]")}
                          fallback={
                            <span className="flex h-full w-full items-center justify-center">
                              <BuildingVectorIcon buildingId={b.id} dimmed={!usable} className="h-8 w-8" />
                            </span>
                          }
                        />
                      </span>
                      {masterComp && (
                        <DaoImg
                          src={smallArt(masterComp.portraitUrl) ?? masterComp.portraitUrl}
                          alt={`Hall Master ${masterComp.name}`}
                          className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-paper-2 object-cover object-top"
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 font-heading text-[14.5px] font-bold leading-snug text-ink">
                        {BUILDING_MAP_NAME[b.id] ?? BUILDING_SHORT_NAME[b.id] ?? b.name}
                      </span>
                      <span className="mt-0.5 block text-[11.5px] leading-snug text-ink-3">
                        <span className={cx("font-bold tabular-nums", usable ? "text-gold" : "text-ink-3")}>Lv.{lvl}</span>
                        {" · "}
                        {lvl > 0 ? b.effectSummary(lvl) : usable ? "Works before restoring" : "In ruins"}
                      </span>
                    </span>
                    {state && (
                      <span className="flex w-[52px] shrink-0 flex-col items-center gap-1">
                        <Seal glyph={state.glyph} tone={state.tone} size={22} />
                        <span
                          className={cx(
                            "text-[11px] font-semibold leading-none",
                            state.tone === "jade" ? "text-jade" : state.tone === "gold" ? "text-gold" : "text-ink-3"
                          )}
                        >
                          {state.label}
                        </span>
                      </span>
                    )}
                    <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />
                  </button>
                </li>
              );
            })}
          </Stagger>
          </div>
        )}
        </SmoothCollapse>
      </Panel>

      <Sheet open={styleOpen} onClose={() => setStyleOpen(false)} title="Sect style">
        <ul className="divide-y divide-[color:var(--hairline)]">
          {SECT_STYLE_OPTIONS.map((opt) => {
            const active = opt.id === sectStyle;
            return (
              <li key={opt.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    onChangeSectStyle(opt.id);
                    setStyleOpen(false);
                  }}
                  className="pressable flex min-h-[56px] w-full items-center gap-3 py-2 text-left"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-14 shrink-0 overflow-hidden rounded-md border border-ink-2/25"
                  >
                    {opt.swatch.map((c) => (
                      <span key={c} className="h-full flex-1" style={{ background: c }} />
                    ))}
                  </span>
                  <span className={cx("min-w-0 flex-1 text-[14px] font-semibold", active ? "text-vermilion" : "text-ink")}>
                    {opt.name}
                  </span>
                  {active && <Seal glyph="選" tone="vermilion" size={24} stamp label="Current style" />}
                </button>
              </li>
            );
          })}
        </ul>
      </Sheet>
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
  onHurryBuild,
  onUnqueueBuild,
  onHireCrew,
  onSelectSeed,
  onTapPlot,
  onWaterAll,
  onHarvestAll,
  onBuySeed,
  onUpgradeSoil,
  onStartStudy,
  onStopStudy,
  onStartDrill,
  onStopDrill,
  onBrewPill,
  onConsumePill,
  onOpenCompanionPage,
  onVisitGate,
  onStartGather,
  onStopGather,
  onAssignSteward,
  onForgeItem,
  onEquipGear,
  onManageGear,
  onScribeScroll,
  onUseUtilityScroll,
  onAdvanceCompanionBondQuest,
  onAssignBuildingMaster,
  onOpenPavilion,
  gatheringPanel,
  onOpenExpeditions,
  onSeekRumor,
  onOpenThreat,
  onOpenWord,
  onOpenCompanionChat,
  onOpenChronicle,
  lifeActions,
  onOpenLifeSkill,
  lifeView,
  buildingId,
  initialTab,
  onBack,
  innerReq,
  onInnerReqUsed,
  onSetGardenMandate,
  gearCare,
}) => {
  const level = buildings[buildingId] ?? 0;
  const def = BUILDINGS.find((b) => b.id === buildingId);
  // A skill opened from this hall shows here, under the building (playtest: it jumped to Character).
  const [hallSkill, setHallSkill] = useState<IdleSkillId | null>(null);
  useEffect(() => setHallSkill(null), [buildingId]);
  const openHallSkill = (skill: IdleSkillId) => (lifeView ? setHallSkill(skill) : onOpenLifeSkill(skill));
  // A jump to one of this hall's skills or tabs (Character › Life's "To the Spirit Vein", the Bag's links…).
  const canUpgrade =
    Boolean(def) &&
    level < (def?.maxLevel ?? 0) &&
    freeCrews(game) > 0 &&
    !underWork(game, buildingId) &&
    canPay(game, getBuildingUpgradeCost(buildingId, level, game));
  // The Refinery shows a dot while three alike pieces wait to be fused.
  const refineBadge = buildingId === "artifact_forge" && fuseGroups(game).length > 0;
  const tabs = [
    ...(SCREEN_TABS[buildingId] ?? [])
      .filter((t) => t.id !== "refine" || featureOpen(game, "refine"))
      .map((t) => (t.id === "refine" ? { ...t, badge: refineBadge } : t)),
    { id: "upgrades", label: "Upgrades", badge: canUpgrade },
  ];
  const [tab, setTab] = useState<string>(isCodexSub(initialTab) ? "codex" : initialTab ?? tabs[0].id);
  const [codexSub, setCodexSub] = useState<CodexSub>(isCodexSub(initialTab) ? initialTab : "codex");
  const [pickerOpen, setPickerOpen] = useState(false);
  useEffect(() => {
    if (!innerReq) return;
    if (buildingId === "scripture_tower" && isCodexSub(innerReq)) {
      setTab("codex");
      setCodexSub(innerReq);
    } else if (tabs.some((t) => t.id === innerReq)) setTab(innerReq);
    else if (innerReq in SKILL_DEFS && lifeView) {
      setTab(tabs[0].id);
      setHallSkill(innerReq as IdleSkillId);
    }
    onInnerReqUsed?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [innerReq, buildingId]);
  const tabIndex = Math.max(0, tabs.findIndex((t) => t.id === tab));
  const prevTabRef = useRef(tab);
  useEffect(() => {
    if (prevTabRef.current !== tab) {
      prevTabRef.current = tab;
      if (!ribbonTapJustHappened()) scrollPageTop();
    }
  }, [tab]);

  const stageArt = getBuildingStageArt(buildingId, level);
  const jobFor = (station: JobStation) => jobs.find((j) => j.station === station) ?? null;
  const queueFor = (station: JobStation) => jobs.filter((j) => j.station === station);
  const openUpgrades = () => {
    focusRibbon();
    setTab("upgrades");
  };

  const recruited = companions.filter((c) => c.recruited && !c.staysInDomain);
  const masterSlot = game.buildingMasters?.[buildingId] ?? null;
  const masterComp = masterSlot ? companions.find((c) => c.id === masterSlot.companionId && c.recruited) ?? null : null;
  // The companion working the Herb Terrace beside you (game/workTogether.ts).
  const gardenMate = workmate(game, "farming");
  const masterFit = masterComp && masterSlot ? getCompanionHallFit(masterComp, buildingId, masterSlot.mode, Math.max(1, game.buildings[buildingId] ?? 0)) : null;

  const craftHall = CRAFT_HALL[buildingId];
  const stripSkill: IdleSkillId | undefined = craftHall?.skill ?? (buildingId === "herb_terrace" ? "farming" : undefined);
  const productionStation = (station: JobStation, part?: "top" | "body") => (
    <ProductionStation
      part={part ?? (craftHall?.station === station ? "body" : undefined)}
      game={game}
      station={station}
      playerPower={playerPower}
      actions={lifeActions}
      onFocusJob={onFocusJob}
      onConsumePill={onConsumePill}
      onUseUtilityScroll={onUseUtilityScroll}
      onDeliverCommission={onAdvanceCompanionBondQuest}
      onDeliverAllCommissions={lifeView?.onDeliverAllCommissions}
      onManageGear={onManageGear}
      onEquipGear={onEquipGear}
      onOpenUpgrades={openUpgrades}
      heroPortrait={lifeView?.heroPortrait}
    />
  );

  const content = (() => {
    if (tab === "upgrades") {
      return (
        <BuildingUpgradesPanel
          buildingId={buildingId}
          game={game}
          onUpgrade={onUpgradeBuilding}
          onFocusJob={onFocusJob}
          onHurryBuild={onHurryBuild}
          onUnqueue={onUnqueueBuild}
          onHireCrew={onHireCrew}
        >
          {buildingId === "herb_terrace" && <SoilUpgradesSection game={game} onUpgradeSoil={onUpgradeSoil} />}
        </BuildingUpgradesPanel>
      );
    }
    switch (buildingId) {
      case "herb_terrace":
        return (
          <div className="space-y-4">
          <VisualSpiritGarden
            game={game}
            section={tab === "seeds" ? "seeds" : "plots"}
            herbTerraceLevel={buildings.herb_terrace ?? 0}
            farmingLevel={levelForXp(game.skillXp.farming ?? 0)}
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
            heroPortrait={lifeView?.heroPortrait}
            // Only you and the companion working beside you walk the beds (the Hall Master and the steward show in their panels).
            tenderFigure={artFor("figures/gather", "farming_tend", "tile") || artFor("figures/hero", "walk", "tile")}
            mateFigure={gardenMate ? mateWorkPoses(gardenMate.id, "farming", "tile")?.[0] ?? artFor("figures/companions", gardenMate.id, "tile") : undefined}
          />
            {tab !== "seeds" && <GardenKeeperPanel game={game} onAssignSteward={onAssignSteward} onSetMandate={onSetGardenMandate} />}
          </div>
        );
      case "alchemy_hall":
        return productionStation("alchemy");
      case "spirit_vein":
        return (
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
            onOpenSkill={openHallSkill}
            game={game}
          />
        );
      case "artifact_forge":
        if (tab === "refine" && gearCare) return <RefinePanel game={game} care={gearCare} />;
        return productionStation("forge");
      case "talisman_pavilion":
        return productionStation("scribe");
      case "spirit_kitchen":
        return (
          <div className="space-y-4">
            {/* Spirit Fishing is worked by the kitchen's pond: a tile at the top (it sat under ~40 dishes). */}
            <HallTiles>
              <HallTile glyph="漁" title="Spirit Fishing" sub={`Lv.${levelForXp(game.skillXp.fishing ?? 0)}`} onClick={() => openHallSkill("fishing")} />
            </HallTiles>
            {productionStation("cooking")}
          </div>
        );
      case "scripture_tower":
        if (tab === "books") return <BookLibrary game={game} onOpenChronicle={onOpenChronicle} />;
        if (tab === "study") {
          return (
            <LibraryPanel
              game={game}
              job={jobFor("library")}
              onStartStudy={onStartStudy}
              onStopStudy={onStopStudy}
              onFocusJob={onFocusJob}
              onOpenUpgrades={openUpgrades}
            />
          );
        }
        // Codex: the four kinds of record as chips. The Collection (items you've found) is open before the
        // Archive is restored, as it always was.
        return (
          <div className="space-y-3">
            <FilterChips<CodexSub> label="Records" value={codexSub} onChange={setCodexSub} options={CODEX_SUBS} className="mb-0" />
            {codexSub === "collection" ? (
              <CollectionTab game={game} />
            ) : level === 0 ? (
              <BuildFirstNotice name="The Archive" onOpenUpgrades={openUpgrades} />
            ) : (
              <CompendiumAndSamsaraPanel
                key={codexSub}
                game={game}
                categories={[
                  codexSub === "gallery" ? "art_gallery" : codexSub === "codex" ? "companions" : codexSub,
                ]}
                onOpenCompanionChat={onOpenCompanionChat}
              />
            )}
          </div>
        );
      case "martial_arena":
        // Body Tempering sessions run here (Character › Life keeps the skill's record).
        if (tab === "temper") return productionStation("tempering");
        return (
          <TrainingGroundsPanel
            game={game}
            job={jobFor("training")}
            onStartDrill={onStartDrill}
            onStopDrill={onStopDrill}
            onFocusJob={onFocusJob}
            onOpenUpgrades={openUpgrades}
          />
        );
      case "grand_gate": {
        // The Ancestral Shrine by the gate: Dao Rites (offerings for Devotion, the Blessings it keeps burning).
        if (tab === "offer" || tab === "blessings") return (
            <RitesPage
              game={game}
              tab={tab}
              actions={lifeActions}
              onOpenShrine={() => {
                focusRibbon();
                setTab("offer");
              }}
            />
          );
        // Gate visitors are welcomed here, at the gate itself (their recruit story opens on their page).
        const visitors = companions.filter(
          (c) => getCompanionArrivalInfo(c, game.buildings, game.realmIndex, game.realmStatus, game.gateArrivals ?? {}).arrived
        );
        return (
          <Panel animate>
            <ScrollHeader title="Gate visitors" meta={visitors.length || undefined} />
            {visitors.length > 0 ? (
              <>
                <Stagger className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {visitors.map((c) => (
                    <CompanionCard
                      key={c.id}
                      c={c}
                      gameState={game}
                      isActiveChat={false}
                      isFavorite={false}
                      unread={false}
                      milestoneReady={false}
                      canTalk={false}
                      arrived
                      hasQuest
                      onTalk={() => onOpenCompanionPage?.(c.id)}
                      onOpen={() => (onOpenCompanionPage ? onOpenCompanionPage(c.id) : onVisitGate())}
                    />
                  ))}
                </Stagger>
              </>
            ) : (
              <EmptyState glyph="門" title={companions.some((c) => c.recruited) ? "No one at the gate" : "No visitors yet"} body={gateNextLine(game) ?? undefined} />
            )}
          </Panel>
        );
      }
      case "jade_pavilion":
        return <InnerPavilionPanel game={game} onOpenUpgrades={openUpgrades} onOpenPavilion={onOpenPavilion} gathering={gatheringPanel} />;
      case "shadow_hall":
        return (
          <ShadowHallPanel
            game={game}
            onOpenUpgrades={openUpgrades}
            onOpenExpeditions={onOpenExpeditions}
            onSeekRumor={onSeekRumor}
            onOpenThreat={onOpenThreat}
            onOpenWord={onOpenWord}
          />
        );
      default:
        return null;
    }
  })();

  // A skill opened inside this hall (Spirit Vein › Mining, the Kitchen's fishing) is a page of its own: one
  // back link to the hall, no hall header above it, so its work is on the first screen.
  if (hallSkill && lifeView) {
    return (
      <LifeSkillsView
        {...lifeView}
        openSkill={hallSkill}
        onOpenSkill={(sk) => setHallSkill(sk)}
        backLabel={BUILDING_SHORT_NAME[buildingId] ?? def?.name ?? "Back"}
        inHall
      />
    );
  }

  const station = STATION_OF[buildingId];
  const working = Boolean(station && jobs.some((j) => j.station === station));
  const masterLabel = masterFit?.specialtyTitle ?? "Hall Master";

  return (
    <div className="space-y-4">
      <BuildingHeader
        buildingId={buildingId}
        level={level}
        imageSrc={stageArt.imageUrl}
        imagePos={stageArt.objectPosition}
        imageFilter={stageArt.imageFilter}
        stageLabel={stageArt.stageLabel}
        forLine={buildingId === "artifact_forge" && featureOpen(game, "refine") ? REFINE_LINE : undefined}
        onBack={onBack}
        // Halls with a station keep the slim header whether or not work runs (it used to shrink and grow with the
        // job card at the same moment: two jumps at once, playtest).
        compact={working || Boolean(craftHall) || Boolean(station)}
        // At the Shrine, your Incense Fox (if you have it) sits by the smoke.
        overlay={
          buildingId === "grand_gate" && (tab === "offer" || tab === "blessings") ? (
            <SpiritPetFigure game={game} skill="rites" size={42} style={{ right: 14, bottom: 28 }} />
          ) : undefined
        }
      >
        {(masterComp || recruited.length > 0) && (
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="pressable flex min-h-[48px] w-full items-center gap-2.5 px-3.5 py-1.5 text-left"
            aria-label={masterComp ? `Hall Master ${masterComp.name}: change` : "Choose a Hall Master"}
          >
            {masterComp && masterFit ? (
              <>
                <DaoImg
                  src={smallArt(masterComp.portraitUrl) ?? masterComp.portraitUrl}
                  alt=""
                  className="h-8 w-8 shrink-0 rounded-full border border-gold object-cover object-top"
                />
                <span className="min-w-0 flex-1">
                  {/* Labelled, so the Hall Master reads apart from who works beside you on the craft strip (audit). */}
                  <span className="flex items-center gap-1.5 text-[12.5px] font-semibold text-ink">
                    <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-3">Master</span>
                    <span className="truncate">{masterComp.name}</span>
                    <TierBadge tier={masterFit.tier} />
                  </span>
                  <span className="block truncate text-[11.5px] text-jade" title={masterLabel}>
                    {masterBrief(hallMasterRealLine(game, buildingId, masterComp, game.buildingMasters?.[buildingId]?.mode))}
                  </span>
                </span>
                <span className="shrink-0 text-[12.5px] font-semibold cta-link text-vermilion">Change ›</span>
              </>
            ) : (
              <>
                <Seal glyph="監" tone="muted" size={26} />
                <span className="min-w-0 flex-1 text-[12.5px] text-ink-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.06em]">Master</span> · none
                </span>
                <span className="shrink-0 text-[12.5px] font-semibold cta-link text-vermilion">Choose ›</span>
              </>
            )}
          </button>
        )}
      </BuildingHeader>

      <StandingCard game={game} place={buildingId} />

      {/* The hall's craft: level, who works beside you, the garb (the Herb Terrace's farming too); then the station. */}
      {stripSkill && (
        <Panel padding="sm">
          <div className="flex items-center gap-3">
            <SkillSeal skill={stripSkill} size={32} />
            <div className="min-w-0 flex-1">
              <div className="truncate font-heading text-[15px] font-extrabold leading-tight text-ink">{SKILL_DEFS[stripSkill].name}</div>
              <SkillXpStrip className="mt-0.5" compact xp={game.skillXp[stripSkill] ?? 0} rate={xpRate(game, stripSkill)} skill={stripSkill} />
              <SpecialityLine game={game} skill={stripSkill} className="mt-1" />
            </div>
            <WorkmateButton game={game} skill={stripSkill} onPick={(id) => lifeActions.setWorkmate(stripSkill, id)} />
            <GarbButton game={game} skill={stripSkill} />
          </div>
        </Panel>
      )}
      {craftHall && productionStation(craftHall.station, "top")}

      <RibbonTabs
        label={`${BUILDING_SHORT_NAME[buildingId] ?? buildingId} sections`}
        tabs={tabs}
        value={tab}
        onChange={setTab}
      />

      <FadeSwitch switchKey={tab} index={tabIndex}>
        {content}
      </FadeSwitch>

      <HallMasterPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        buildingId={buildingId}
        game={game}
        onAssignMaster={onAssignBuildingMaster}
      />
    </div>
  );
};

/**
 * Garden › Keeper: the Garden Keeper, a companion who harvests ripe plots, replants your chosen seed and tends the
 * beds every cycle (it was a steward post on the Spirit Vein page, far from the garden), and under it the Hall
 * Master's mandate, which does the same from a list of seeds, offline too: one block for the one idea (audit).
 */
const GardenKeeperPanel: React.FC<{
  game: GameState;
  onAssignSteward: (station: StewardStationId, companionId: string | null) => void;
  onSetMandate?: (seeds: CropKey[], plan?: "low" | "list" | "one") => void;
}> = ({ game, onAssignSteward, onSetMandate }) => {
  const keeperId = game.stewards.garden ?? "";
  const onMission = new Set(game.activeMissions.flatMap((m) => m.companionIds));
  const choices = game.companions.filter(
    (c) =>
      c.id === keeperId ||
      (c.recruited &&
        !c.staysInDomain &&
        !game.partyIds.includes(c.id) &&
        !onMission.has(c.id) &&
        !Object.entries(game.stewards).some(([k, v]) => k !== "garden" && v === c.id))
  );
  const keeper = game.companions.find((c) => c.id === keeperId) ?? null;
  const canKeep = Boolean(keeper || choices.length > 0);
  // What is planted shows once someone keeps the garden. The mandate is late-game (a Hall Master born for the garden,
  // six hearts, Herb Terrace Lv.8): its row of locks waits for the garden's Hall Master, the first of them (a new
  // player saw four locks before meeting anyone).
  const showMandate = Boolean(onSetMandate && (keeperId || mandateStatus(game).master));
  if (!canKeep && !showMandate) return null;
  return (
    <Panel>
      <ScrollHeader title="Keeper" />
      {canKeep && (
        <>
          <div className="flex items-center gap-3">
            {keeper ? (
              <DaoImg src={smallArt(keeper.portraitUrl) ?? keeper.portraitUrl} alt="" className="h-9 w-9 shrink-0 rounded-full border border-gold object-cover object-top" />
            ) : (
              <Seal glyph="園" tone="muted" size={30} />
            )}
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold text-ink">Garden Keeper</span>
              <span className="sleek-hide block text-[11.5px] leading-snug text-ink-3">Harvests, replants and tends · away too</span>
            </span>
          </div>
          <ChoicePicker
            className="mt-2"
            label="Garden Keeper"
            value={keeperId}
            onChange={(id) => onAssignSteward("garden", id || null)}
            options={[
              { value: "", label: "No keeper", icon: <Seal glyph="無" tone="muted" size={32} /> },
              ...(keeper && !choices.some((c) => c.id === keeper.id) ? [keeper] : []).concat(choices).map((c) => ({
                value: c.id,
                label: c.name,
                sub: `Lv.${c.level}`,
                icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
              })),
            ]}
          />
        </>
      )}
      {onSetMandate && showMandate && (
        <GardenMandateSection
          game={game}
          onSetMandate={onSetMandate}
          className={canKeep ? "mt-3 border-t border-[color:var(--hairline)] pt-3" : undefined}
        />
      )}
    </Panel>
  );
};
