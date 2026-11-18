import React, { useState } from "react";
import {
  FORGE_RECIPES,
  GATHERING_NODES,
  RESOURCES,
  RESOURCE_LIST,
  SCROLL_RECIPES,
  STEWARD_STATIONS,
  getIdleSkillProgress,
} from "../data/craftingData";
import { ActiveBondCommission } from "../data/storyQuests";
import { CITIES } from "../data/worldData";
import {
  ActiveIdleTask,
  Companion,
  EquipSlot,
  GameState,
  GatheringSkillId,
  IdleSkillId,
  ResourceKey,
  ScrollKey,
  StewardStationId,
} from "../types/game";
import { LoreArchiveView } from "./LoreArchiveView";
import { LoreCategoryId } from "../data/loreArchive";
import {
  Button,
  EmptyState,
  FadeSwitch,
  FilterChips,
  InkIcon,
  ItemIcon,
  Panel,
  ProgressBar,
  ScrollHeader,
  Seal,
  Stagger,
  cx,
} from "./ui";
import { CommissionsPanel, LockNote, NeedChip } from "./sect/SectParts";

/** Tier edge colours for forged gear tiles (T1 plain → T5 gilded). */
const TIER_EDGE: Record<number, string> = {
  1: "#b5a383",
  2: "#2f7d62",
  3: "#3d6fb0",
  4: "#7a4fb0",
  5: "#b0832b",
};

const SLOT_LABEL: Record<EquipSlot, string> = { weapon: "Weapon", armor: "Armor", treasure: "Treasure" };

/** Skill level + XP bar shown at the top of a workshop. */
const SkillStrip: React.FC<{
  label: string;
  prog: { level: number; currentXp: number; nextXp: number; pct: number };
  tone?: "gold" | "violet" | "jade";
  extra?: React.ReactNode;
}> = ({ label, prog, tone = "gold", extra }) => (
  <div>
    <div className="flex items-baseline justify-between gap-2 text-[12px]">
      <span className="font-semibold text-ink">
        {label} <span className="tabular-nums text-gold">Lv.{prog.level}</span>
      </span>
      <span className="tabular-nums text-ink-3">
        {prog.currentXp}/{prog.nextXp} XP
      </span>
    </div>
    <ProgressBar className="mt-1" size="sm" tone={tone} value={prog.pct / 100} label={`${label} experience`} />
    {extra && <div className="mt-1.5 text-[11.5px] text-ink-3">{extra}</div>}
  </div>
);

/** Requirement line under a locked recipe (needs a higher level, or a city blueprint). */
const ReasonLine: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="mt-0.5 flex items-center gap-1 text-[11.5px] font-semibold text-vermilion">
    <InkIcon name="lock" size={12} />
    Needs {children}
  </span>
);

// ---------------------------------------------------------------------------
// Spirit Vein: gathering
// ---------------------------------------------------------------------------

interface GatherPanelProps {
  skillXp: Record<IdleSkillId, number>;
  resources: Record<ResourceKey, number>;
  activeTask: ActiveIdleTask | null;
  gatherSpeedMult: number;
  companions: Companion[];
  partyIds: string[];
  activeMissionCompanionIds: string[];
  stewards: Partial<Record<StewardStationId, string>>;
  onStartGather: (nodeId: string) => void;
  onStopGather: () => void;
  onAssignSteward: (station: StewardStationId, companionId: string | null) => void;
}

const SKILLS: { id: GatheringSkillId; label: string; glyph: string }[] = [
  { id: "mining", label: "Mining", glyph: "礦" },
  { id: "logging", label: "Logging", glyph: "木" },
  { id: "hunting", label: "Hunting", glyph: "獵" },
];

export const GatherPanel: React.FC<GatherPanelProps> = ({
  skillXp,
  resources,
  activeTask,
  gatherSpeedMult,
  companions,
  partyIds,
  activeMissionCompanionIds,
  stewards,
  onStartGather,
  onStopGather,
  onAssignSteward,
}) => {
  const activeNode = activeTask ? GATHERING_NODES.find((n) => n.id === activeTask.nodeId) ?? null : null;
  const [skillTab, setSkillTab] = useState<GatheringSkillId>(activeNode?.skill ?? "mining");
  const progOf = (id: GatheringSkillId) => getIdleSkillProgress(skillXp[id] ?? 0);
  const currentProg = progOf(skillTab);

  const effectiveDuration = activeNode ? Math.max(800, Math.round(activeNode.durationMs / gatherSpeedMult)) : 1000;
  const taskFrac = activeTask && activeNode ? Math.min(1, activeTask.progressMs / effectiveDuration) : 0;
  const nodes = GATHERING_NODES.filter((n) => n.skill === skillTab);

  const availableStewardPool = companions.filter(
    (c) => c.recruited && !c.staysInDomain && !partyIds.includes(c.id) && !activeMissionCompanionIds.includes(c.id)
  );
  const skillIndex = SKILLS.findIndex((s) => s.id === skillTab);

  return (
    <div className="space-y-3">
      {/* Current gathering run */}
      <Panel padding="sm" className="flex items-center gap-3">
        {activeNode ? (
          <ItemIcon kind="resource" itemKey={activeNode.primaryDrop.key} size={44} />
        ) : (
          <Seal glyph="礦" tone="muted" size={30} />
        )}
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13.5px] font-semibold text-ink">
            {activeNode ? activeNode.name : "Not gathering"}
          </div>
          {activeNode ? (
            <>
              <ProgressBar className="mt-1" value={taskFrac} label={`${activeNode.name} progress`} />
              <div className="mt-0.5 text-[11px] tabular-nums text-ink-3">
                Speed {(gatherSpeedMult * 100).toFixed(0)}% · runs offline
              </div>
            </>
          ) : (
            <div className="text-[11.5px] text-ink-3">Pick a site below. Gathering continues offline.</div>
          )}
        </div>
        {activeNode && (
          <Button variant="ghost" size="sm" onClick={onStopGather}>
            Stop
          </Button>
        )}
      </Panel>

      {/* Gathering sites for the chosen skill */}
      <Panel>
        <FilterChips
          label="Gathering skill"
          value={skillTab}
          onChange={setSkillTab}
          options={SKILLS.map((s) => ({ id: s.id, label: `${s.label} ${progOf(s.id).level}` }))}
        />
        <FadeSwitch switchKey={skillTab} index={skillIndex}>
          <SkillStrip label={SKILLS[skillIndex].label} prog={currentProg} />
          <Stagger as="ul" className="mt-2 divide-y divide-[color:var(--hairline)]">
            {nodes.map((node) => {
              const unlocked = currentProg.level >= node.reqLevel;
              const running = activeTask?.nodeId === node.id;
              const cycleSec = (Math.max(800, node.durationMs / gatherSpeedMult) / 1000).toFixed(1);
              const pRes = RESOURCES[node.primaryDrop.key];
              const bRes = node.bonusDrop ? RESOURCES[node.bonusDrop.key] : null;
              return (
                <li key={node.id} className={cx("flex items-center gap-3 py-2.5 last:pb-0", !unlocked && "opacity-70")}>
                  <ItemIcon
                    kind="resource"
                    itemKey={node.primaryDrop.key}
                    size={46}
                    edgeColor={running ? "var(--jade)" : undefined}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13.5px] font-bold text-ink">{node.name}</div>
                    <div className="truncate text-[11.5px] text-ink-3">
                      {node.primaryDrop.min}–{node.primaryDrop.max} {pRes.name}
                      {bRes && node.bonusDrop ? ` · ${Math.round(node.bonusDrop.chance * 100)}% ${bRes.name}` : ""}
                    </div>
                    <div className="text-[11px] font-semibold tabular-nums text-jade">
                      {cycleSec}s · +{node.xp} XP
                    </div>
                  </div>
                  {running ? (
                    <span className="flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-jade">
                      <Seal glyph="行" tone="jade" size={22} stamp /> Active
                    </span>
                  ) : unlocked ? (
                    <Button variant="jade" size="sm" onClick={() => onStartGather(node.id)}>
                      Gather
                    </Button>
                  ) : (
                    <LockNote>Lv.{node.reqLevel}</LockNote>
                  )}
                </li>
              );
            })}
          </Stagger>
        </FadeSwitch>
      </Panel>

      {/* Stewards: idle companions automate stations */}
      <Panel>
        <ScrollHeader title="Stewards" meta={`${availableStewardPool.length} free`} />
        <p className="mb-1 text-[12px] leading-snug text-ink-3">
          Station companions who are not in your party or on a mission.
        </p>
        <ul className="divide-y divide-[color:var(--hairline)]">
          {STEWARD_STATIONS.map((station) => {
            const assignedId = stewards[station.id] ?? "";
            const selectable = companions.filter(
              (c) =>
                c.id === assignedId ||
                (availableStewardPool.some((p) => p.id === c.id) &&
                  !Object.entries(stewards).some(([k, v]) => k !== station.id && v === c.id))
            );
            return (
              <li key={station.id} className="py-2.5 last:pb-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[13px] font-semibold text-ink">{station.name}</span>
                  <span className="shrink-0 text-[11px] font-semibold text-jade">{station.roleLabel}</span>
                </div>
                <p className="text-[11.5px] leading-snug text-ink-3">{station.desc}</p>
                <select
                  aria-label={`${station.name} steward`}
                  value={assignedId}
                  onChange={(e) => onAssignSteward(station.id, e.target.value ? e.target.value : null)}
                  className="mt-1.5 min-h-[44px] w-full rounded-lg border border-ink-2/25 bg-paper-4 px-2.5 text-[13px] font-medium text-ink"
                >
                  <option value="">Unassigned</option>
                  {selectable.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (Lv.{c.level} {c.combatRole})
                    </option>
                  ))}
                </select>
              </li>
            );
          })}
        </ul>
      </Panel>

      {/* Material stockpile */}
      <Panel>
        <ScrollHeader title="Materials" meta={`${RESOURCE_LIST.filter((r) => (resources[r.key] ?? 0) > 0).length} kinds`} />
        <Stagger className="grid grid-cols-5 gap-x-1.5 gap-y-2">
          {RESOURCE_LIST.map((res) => {
            const count = resources[res.key] ?? 0;
            return (
              <div key={res.key} className={cx("min-w-0", count === 0 && "opacity-45")}>
                <ItemIcon kind="resource" itemKey={res.key} />
                <div className="mt-0.5 flex items-baseline justify-between gap-0.5">
                  <span className="truncate text-[10px] text-ink-3">{res.name}</span>
                </div>
                <div className="text-[11.5px] font-bold leading-none tabular-nums text-ink">{count}</div>
              </div>
            );
          })}
        </Stagger>
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Forge
// ---------------------------------------------------------------------------

interface ForgePanelProps {
  /** True while this station's queue is full. */
  busy?: boolean;
  stones: number;
  forgeBuildingLevel: number;
  skillXp: Record<IdleSkillId, number>;
  resources: Record<ResourceKey, number>;
  /** Number of gear pieces owned (for the "Manage gear" link). */
  gearCount: number;
  stewardActive: boolean;
  unlockedRecipes?: string[];
  commissions?: ActiveBondCommission[];
  onFulfillCommission?: (companionId: string) => void;
  onUpgradeForgeHouse: () => void;
  onForgeItem: (recipeId: string) => void;
  /** Equipment, tempering and salvage live in Character › Hero / Bag. */
  onManageGear: () => void;
}

/** A recipe's stones + material inputs as NeedChips. */
const InputChips: React.FC<{
  stones: number;
  stonesHave: number;
  materials: Partial<Record<ResourceKey, number>>;
  resources: Record<ResourceKey, number>;
}> = ({ stones, stonesHave, materials, resources }) => (
  <div className="flex min-w-0 flex-1 flex-wrap gap-1">
    {stones > 0 && <NeedChip stones label="Spirit Stones" have={stonesHave} need={stones} />}
    {(Object.entries(materials) as [ResourceKey, number][]).map(([k, amt]) => (
      <NeedChip
        key={k}
        kind="resource"
        itemKey={k}
        label={RESOURCES[k]?.name ?? k}
        have={resources[k] ?? 0}
        need={amt ?? 0}
      />
    ))}
  </div>
);

export const ForgePanel: React.FC<ForgePanelProps> = ({
  busy = false,
  stones,
  forgeBuildingLevel,
  skillXp,
  resources,
  gearCount,
  stewardActive,
  unlockedRecipes = [],
  commissions = [],
  onFulfillCommission,
  onForgeItem,
  onManageGear,
}) => {
  const [slotFilter, setSlotFilter] = useState<"all" | EquipSlot>("all");
  const forgingProg = getIdleSkillProgress(skillXp.forging ?? 0);
  const filteredRecipes = FORGE_RECIPES.filter((r) => slotFilter === "all" || r.slot === slotFilter);
  const filterIndex = ["all", "weapon", "armor", "treasure"].indexOf(slotFilter);

  return (
    <div className="space-y-3">
      {/* Gear lives in Character: a neat paper slip */}
      <button
        type="button"
        onClick={onManageGear}
        className="pressable relative flex min-h-[52px] w-full items-center gap-3 overflow-hidden rounded-lg bg-paper-4 py-2 pl-4 pr-3 text-left shadow-[0_1px_0_rgba(90,74,56,0.12),0_2px_6px_-3px_rgba(60,40,15,0.35)] ring-1 ring-[color:var(--thread)]"
      >
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-vermilion" />
        <InkIcon name="character" size={20} className="shrink-0 text-ink-2" />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] font-bold text-ink">Manage gear in Character</span>
          <span className="block truncate text-[11.5px] text-ink-3">
            {gearCount} piece{gearCount === 1 ? "" : "s"} · equip, temper, salvage
          </span>
        </span>
        <InkIcon name="chevronRight" size={18} className="shrink-0 text-vermilion" />
      </button>

      <CommissionsPanel commissions={commissions} deliverLabel="Deliver" onDeliver={onFulfillCommission} />

      <Panel>
        <ScrollHeader title="Blueprints" meta={`Forge Lv.${forgeBuildingLevel}`} />
        <SkillStrip
          label="Forging"
          prog={forgingProg}
          extra={
            <>
              Refining essence <span className="font-semibold tabular-nums text-ink">{resources.refining_essence ?? 0}</span>
              {stewardActive ? " · Steward +quality" : ""}
            </>
          }
        />
        <FilterChips
          className="mt-2"
          label="Gear slot"
          value={slotFilter}
          onChange={setSlotFilter}
          options={[
            { id: "all", label: "All" },
            { id: "weapon", label: "Weapons" },
            { id: "armor", label: "Armor" },
            { id: "treasure", label: "Treasures" },
          ]}
        />
        <FadeSwitch switchKey={slotFilter} index={filterIndex}>
          <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
            {filteredRecipes.map((recipe) => {
              const blueprintCity = recipe.cityExclusive
                ? CITIES.find((c) => c.id === recipe.cityExclusive)?.name ?? "City Guild"
                : null;
              const blueprintUnlocked = !recipe.cityExclusive || unlockedRecipes.includes(recipe.id);
              const houseOk = forgeBuildingLevel >= recipe.minForgeLevel;
              const skillOk = forgingProg.level >= recipe.reqSkillLevel;
              const matsOk = Object.entries(recipe.materials).every(
                ([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0)
              );
              const stonesOk = stones >= recipe.costStones;
              const available = blueprintUnlocked && houseOk && skillOk;
              const canCraft = available && matsOk && stonesOk && !busy;
              const reason = !blueprintUnlocked && blueprintCity
                ? `blueprint from ${blueprintCity}`
                : !houseOk
                ? `Forge Lv.${recipe.minForgeLevel}`
                : !skillOk
                ? `Forging Lv.${recipe.reqSkillLevel}`
                : null;
              return (
                <li key={recipe.id} className="py-3 last:pb-0">
                  <div className={cx("flex items-start gap-3", !available && "opacity-70")}>
                    <ItemIcon kind="gear" itemKey={recipe.slot} size={50} edgeColor={TIER_EDGE[recipe.tier]} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[14px] font-bold leading-tight text-ink">{recipe.name}</div>
                      <div className="text-[11.5px] font-semibold text-gold">
                        T{recipe.tier} {SLOT_LABEL[recipe.slot]} · +{recipe.baseStats.power} Power · +{recipe.xp} XP
                      </div>
                      <p className="line-clamp-2 text-[11.5px] leading-snug text-ink-3">{recipe.desc}</p>
                      {reason && <ReasonLine>{reason}</ReasonLine>}
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <InputChips
                      stones={recipe.costStones}
                      stonesHave={stones}
                      materials={recipe.materials}
                      resources={resources}
                    />
                    <Button
                      variant={canCraft ? "gold" : "ghost"}
                      size="sm"
                      disabled={!canCraft}
                      data-tutorial={`forge-${recipe.id}`}
                      onClick={() => onForgeItem(recipe.id)}
                    >
                      {busy && !reason ? "Queue full" : "Forge"}
                    </Button>
                  </div>
                </li>
              );
            })}
          </Stagger>
        </FadeSwitch>
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Talisman Workshop: scribing
// ---------------------------------------------------------------------------

interface ScrollsPanelProps {
  /** True while this station's queue is full. */
  busy?: boolean;
  stones: number;
  workshopBuildingLevel: number;
  skillXp: Record<IdleSkillId, number>;
  resources: Record<ResourceKey, number>;
  scrolls: Record<ScrollKey, number>;
  companions: Companion[];
  commissions?: ActiveBondCommission[];
  onFulfillCommission?: (companionId: string) => void;
  onScribeScroll: (key: ScrollKey) => void;
  onUseUtilityScroll: (key: ScrollKey, companionId?: string) => void;
}

const SCROLL_KIND_LABEL: Record<string, string> = {
  combat: "Combat talisman",
  companion: "Companion manual",
  utility: "Utility talisman",
};

export const ScrollsPanel: React.FC<ScrollsPanelProps> = ({
  busy = false,
  stones,
  workshopBuildingLevel,
  skillXp,
  resources,
  scrolls,
  companions,
  commissions = [],
  onFulfillCommission,
  onScribeScroll,
  onUseUtilityScroll,
}) => {
  const [targetCompanionId, setTargetCompanionId] = useState<string>(
    () => companions.find((c) => c.recruited)?.id ?? ""
  );
  const scribingProg = getIdleSkillProgress(skillXp.scribing ?? 0);
  const recruited = companions.filter((c) => c.recruited);

  return (
    <div className="space-y-3">
      <CommissionsPanel commissions={commissions} deliverLabel="Deliver" onDeliver={onFulfillCommission} />

      <Panel>
        <ScrollHeader title="Talismans" meta={`Workshop Lv.${workshopBuildingLevel}`} />
        <SkillStrip
          label="Scribing"
          prog={scribingProg}
          tone="violet"
          extra={
            <>
              Ink save chance <span className="font-semibold tabular-nums text-ink">{workshopBuildingLevel * 5}%</span> ·
              combat talismans work mid-battle
            </>
          }
        />
        <Stagger as="ul" className="mt-1 divide-y divide-[color:var(--hairline)]">
          {SCROLL_RECIPES.map((recipe) => {
            const houseOk = workshopBuildingLevel >= recipe.minWorkshopLevel;
            const skillOk = scribingProg.level >= recipe.reqSkillLevel;
            const matsOk = Object.entries(recipe.materials).every(
              ([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0)
            );
            const stonesOk = stones >= recipe.costStones;
            const canCraft = houseOk && skillOk && matsOk && stonesOk && !busy;
            const count = scrolls[recipe.key] ?? 0;
            const reason = !houseOk
              ? `Workshop Lv.${recipe.minWorkshopLevel}`
              : !skillOk
              ? `Scribing Lv.${recipe.reqSkillLevel}`
              : null;
            const usable = recipe.kind !== "combat";
            return (
              <li key={recipe.key} className="py-3 last:pb-0">
                <div className={cx("flex items-start gap-3", !(houseOk && skillOk) && "opacity-70")}>
                  <ItemIcon kind="scroll" itemKey={recipe.key} size={50} count={count} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="min-w-0 truncate text-[14px] font-bold leading-tight text-ink">{recipe.name}</span>
                      <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">×{count}</span>
                    </div>
                    <div className="text-[11.5px] font-semibold text-[#593b8b]">
                      {SCROLL_KIND_LABEL[recipe.kind] ?? recipe.kind}
                    </div>
                    <p className="line-clamp-2 text-[11.5px] leading-snug text-ink-3">{recipe.desc}</p>
                    {reason && <ReasonLine>{reason}</ReasonLine>}
                  </div>
                </div>
                {recipe.kind === "companion" && recruited.length > 0 && count > 0 && (
                  <select
                    aria-label={`Companion for ${recipe.name}`}
                    value={targetCompanionId}
                    onChange={(e) => setTargetCompanionId(e.target.value)}
                    className="mt-2 min-h-[44px] w-full rounded-lg border border-ink-2/25 bg-paper-4 px-2.5 text-[13px] font-medium text-ink"
                  >
                    {recruited.map((c) => (
                      <option key={c.id} value={c.id}>
                        For {c.name} (Lv.{c.level})
                      </option>
                    ))}
                  </select>
                )}
                <div className="mt-2 flex items-center gap-2">
                  <InputChips
                    stones={recipe.costStones}
                    stonesHave={stones}
                    materials={recipe.materials}
                    resources={resources}
                  />
                  {usable && count > 0 && (
                    <Button
                      variant="jade"
                      size="sm"
                      disabled={recipe.kind === "companion" && recruited.length === 0}
                      onClick={() =>
                        onUseUtilityScroll(
                          recipe.key,
                          recipe.kind === "companion" ? targetCompanionId || recruited[0]?.id : undefined
                        )
                      }
                    >
                      Use
                    </Button>
                  )}
                  <Button
                    variant={canCraft ? "primary" : "ghost"}
                    size="sm"
                    disabled={!canCraft}
                    onClick={() => onScribeScroll(recipe.key)}
                  >
                    {busy && !reason ? "Queue full" : "Scribe"}
                  </Button>
                </div>
              </li>
            );
          })}
        </Stagger>
        {SCROLL_RECIPES.length === 0 && <EmptyState title="No talisman formulas yet" />}
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Grand Archive (Compendium)
// ---------------------------------------------------------------------------

interface CompendiumPanelProps {
  game: GameState;
  initialCategory?: LoreCategoryId;
  onOpenSamsara: () => void;
  onOpenCompanionChat?: (companionId: string) => void;
}

export const CompendiumAndSamsaraPanel: React.FC<CompendiumPanelProps> = ({
  game,
  initialCategory,
  onOpenSamsara,
  onOpenCompanionChat,
}) => (
  <LoreArchiveView
    game={game}
    initialCategory={initialCategory}
    onOpenSamsara={onOpenSamsara}
    onOpenCompanionChat={onOpenCompanionChat}
  />
);
