import { tierRarity } from "../data/itemRarity";
import { formatNum } from "../utils/formatNum";
import { ZONES } from "../data/martial/zones";
import React, { useEffect, useState } from "react";
import { SLOT_NAMES } from "../data/martial/slots";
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
import { TOOLS, TOOL_KIND } from "../data/skills/tools";
import { GATHERING_SKILLS, SKILL_DEFS } from "../data/skills/skillDefs";
import { currentActivity } from "../game/skillsEngine";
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
  ArtSeal,
  Seal,
  Stagger,
  cx,
} from "./ui";
import { CommissionsPanel, LockNote, NeedChip } from "./sect/SectParts";

/** Tier edge colours for forged gear tiles (T1 plain → T5 gilded). */

const SLOT_LABEL: Record<EquipSlot, string> = SLOT_NAMES;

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
  /** Opens a gathering skill (in place, as a sheet). */
  onOpenSkill?: (skill: GatheringSkillId) => void;
  game?: GameState;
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
  onOpenSkill,
  game,
}) => {
  const availableStewardPool = companions.filter(
    (c) => c.recruited && !c.staysInDomain && !partyIds.includes(c.id) && !activeMissionCompanionIds.includes(c.id)
  );
  void activeTask;
  void gatherSpeedMult;
  void onStartGather;
  void onStopGather;
  const owned = RESOURCE_LIST.filter((r) => (resources[r.key] ?? 0) > 0);

  return (
    <div className="space-y-4">
      {/* One row per gathering skill; each opens its page right here. */}
      <Panel animate>
        <ScrollHeader title="Gathering skills" meta="also in Character › Life" />
        <p className="mb-1 text-[12px] leading-snug text-ink-3">
          Mining, Woodcutting, Foraging, Fishing and Trapping each level 1–99. Run one gathering action at a time (also offline) and
          work it by hand for bonus hauls. This hall's level makes Mining and Woodcutting faster.
        </p>
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {GATHERING_SKILLS.map((id) => {
            const prog = getIdleSkillProgress(skillXp[id] ?? 0);
            const activity = game ? currentActivity(game, id) : null;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onOpenSkill?.(id)}
                  data-tutorial={`vein-skill-${id}`}
                  className="pressable flex min-h-[52px] w-full items-center gap-3 py-2 text-left"
                >
                  <ArtSeal category="skills" id={id} glyph={SKILL_DEFS[id].glyph} tone={SKILL_DEFS[id].tone} size={32} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className="truncate text-[13.5px] font-bold text-ink">{SKILL_DEFS[id].name}</span>
                      <span className="shrink-0 text-[12px] font-bold tabular-nums text-gold">Lv.{prog.level}</span>
                    </span>
                    <span className={cx("block truncate text-[11.5px]", activity ? "font-semibold text-jade" : "text-ink-3")}>
                      {activity ?? "Resting · tap to start"}
                    </span>
                  </span>
                  <InkIcon name="chevronRight" size={18} className="shrink-0 text-vermilion" />
                </button>
              </li>
            );
          })}
        </Stagger>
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
                  <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{station.name}</span>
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
        <ScrollHeader title="Materials" meta={`${owned.length} kinds`} />
        {owned.length === 0 && <p className="text-[12px] text-ink-3">Nothing gathered yet.</p>}
        <Stagger className="grid grid-cols-5 gap-x-1.5 gap-y-2">
          {owned.map((res) => {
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
  /** Gathering tools already owned (Tools filter). */
  toolsOwned?: string[];
  /** Hunting-ground gear lines you can see (zones opened). */
  openLines?: number[];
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
  toolsOwned = [],
  openLines = [0],
}) => {
  // Classic blueprints, one chip per hunting-ground gear line you have reached, and tools.
  const [slotFilter, setSlotFilter] = useState<string>("classic");
  const forgingProg = getIdleSkillProgress(skillXp.forging ?? 0);
  const filteredRecipes =
    slotFilter === "tools"
      ? []
      : slotFilter === "classic"
      ? FORGE_RECIPES.filter((r) => r.line === undefined && !r.dropOnly)
      : FORGE_RECIPES.filter((r) => !r.dropOnly && r.line === Number(slotFilter.slice(5)));
  const filterOptions = [
    { id: "classic", label: "Classic" },
    ...openLines.map((zi) => ({ id: `line:${zi}`, label: ZONES[zi]?.gear?.prefix ?? `Line ${zi + 1}` })),
    { id: "tools", label: "Tools" },
  ];
  const filterIndex = Math.max(0, filterOptions.findIndex((o) => o.id === slotFilter));
  const lineZone = slotFilter.startsWith("line:") ? ZONES[Number(slotFilter.slice(5))] : null;

  // A second row narrows the list by kind (playtest: "only swords", "only pickaxes" instead of a long list),
  // plus "Ready": what you can forge right now.
  const [kind, setKind] = useState<string>("all");
  useEffect(() => setKind("all"), [slotFilter]);
  const forgingLevel = forgingProg.level;
  const recipeReady = (r: (typeof FORGE_RECIPES)[number]) =>
    (!r.cityExclusive || unlockedRecipes.includes(r.id)) &&
    forgeBuildingLevel >= r.minForgeLevel &&
    forgingLevel >= r.reqSkillLevel &&
    stones >= r.costStones &&
    Object.entries(r.materials).every(([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0));
  const toolReady = (t: (typeof TOOLS)[number]) =>
    !toolsOwned.includes(t.id) &&
    forgingLevel >= t.reqForging &&
    stones >= t.stones &&
    Object.entries(t.materials).every(([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0));
  const gearKind = (r: (typeof FORGE_RECIPES)[number]) => (r.slot === "weapon" ? `w:${r.style ?? "blade"}` : r.slot);
  const GEAR_KIND_LABEL: Record<string, string> = {
    "w:blade": "Blades",
    "w:flyingsword": "Flying swords",
    "w:spellcraft": "Foci",
    offhand: "Off-hands",
    head: "Crowns",
    armor: "Robes",
    cape: "Mantles",
    hands: "Bracers",
    belt: "Sashes",
    legs: "Greaves",
    feet: "Boots",
    ring: "Rings",
    treasure: "Pendants",
  };
  const kindOptions = (() => {
    if (slotFilter === "tools") {
      const kinds = Array.from(new Set(TOOLS.map((t) => t.skill)));
      return [
        { id: "all", label: "All", count: TOOLS.length },
        { id: "ready", label: "Ready", count: TOOLS.filter(toolReady).length },
        ...kinds.map((k) => ({ id: k as string, label: `${TOOL_KIND[k].noun}s`, count: TOOLS.filter((t) => t.skill === k).length })),
      ];
    }
    const order = Object.keys(GEAR_KIND_LABEL);
    const kinds = Array.from(new Set(filteredRecipes.map(gearKind))).sort((a, b) => order.indexOf(a) - order.indexOf(b));
    return [
      { id: "all", label: "All", count: filteredRecipes.length },
      { id: "ready", label: "Ready", count: filteredRecipes.filter(recipeReady).length },
      ...kinds.map((k) => ({ id: k, label: GEAR_KIND_LABEL[k] ?? k, count: filteredRecipes.filter((r) => gearKind(r) === k).length })),
    ];
  })();
  const shownRecipes = filteredRecipes.filter((r) => (kind === "all" ? true : kind === "ready" ? recipeReady(r) : gearKind(r) === kind));
  const shownTools = TOOLS.filter((t) => (kind === "all" ? true : kind === "ready" ? toolReady(t) : t.skill === kind));

  return (
    <div className="space-y-4">
      {/* Gear lives in Character: a neat paper slip */}
      <button
        type="button"
        onClick={onManageGear}
        className="pressable relative flex min-h-[52px] w-full items-center gap-3 overflow-hidden rounded-lg bg-paper-4 py-2 pl-4 pr-3 text-left shadow-[0_1px_0_rgba(90,74,56,0.12),0_2px_6px_-3px_rgba(20,20,30,0.35)] ring-1 ring-[color:var(--thread)]"
      >
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-vermilion" />
        <InkIcon name="character" size={20} className="shrink-0 text-ink-2" />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] font-bold text-ink">Manage gear in Character</span>
          <span className="block text-[11.5px] leading-snug text-ink-3">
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
          label="Blueprints"
          value={slotFilter}
          onChange={setSlotFilter}
          options={filterOptions}
        />
        {lineZone && (
          <p className="mt-2 text-[11.5px] leading-snug text-[#593b8b]">
            {lineZone.gear?.setName ?? lineZone.name}: {lineZone.gear?.desc ?? "forged from this hunting ground's spoils."} Set bonuses at 2 / 4 / 6
            pieces worn.
          </p>
        )}
        <FilterChips className="mt-0.5" label="Kind" value={kind} onChange={setKind} options={kindOptions} />
        <FadeSwitch switchKey={slotFilter} index={filterIndex}>
          {slotFilter === "tools" && (
            <ToolRecipeList
              tools={shownTools}
              forgingLevel={forgingProg.level}
              stones={stones}
              resources={resources}
              toolsOwned={toolsOwned}
              busy={busy}
              onForge={onForgeItem}
            />
          )}
          <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
            {shownRecipes.map((recipe) => {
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
                    <ItemIcon kind="gear" itemKey={recipe.slot} artKey={recipe.id} size={50} rarity={tierRarity(recipe.tier)} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-bold leading-tight text-ink">{recipe.name}</div>
                      <div className="text-[11.5px] font-semibold text-gold">
                        T{recipe.tier} {SLOT_LABEL[recipe.slot]}
                        {recipe.style ? ` · ${recipe.style === "flyingsword" ? "Flying Sword" : recipe.style === "spellcraft" ? "Spellcraft" : "Blade"}` : ""} · +
                        {recipe.baseStats.power} Power · +{recipe.xp} XP
                      </div>
                      <p className="text-[11.5px] leading-snug text-ink-3">{recipe.desc}</p>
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
          {slotFilter !== "tools" && shownRecipes.length === 0 && (
            <p className="py-3 text-[12.5px] text-ink-3">{kind === "ready" ? "Nothing here can be forged with what you have yet." : "No blueprints of this kind here."}</p>
          )}
          {slotFilter === "classic" && (
            <BlueprintTeaser
              cityLocked={FORGE_RECIPES.filter((r) => r.cityExclusive && !unlockedRecipes.includes(r.id)).length}
              linesLocked={Math.max(0, ZONES.filter((z) => z.gear).length - openLines.length)}
              legendaries={FORGE_RECIPES.filter((r) => r.legendary || r.dropOnly).length}
            />
          )}
        </FadeSwitch>
      </Panel>
    </div>
  );
};

/**
 * The starter list isn't everything: a quiet note of what's still out there, so players know
 * to look to the cities, the hunting grounds and their guardians.
 */
const BlueprintTeaser: React.FC<{ cityLocked: number; linesLocked: number; legendaries: number }> = ({
  cityLocked,
  linesLocked,
  legendaries,
}) => {
  const rows = [
    cityLocked > 0 && { glyph: "城", title: "City-exclusive blueprints", sub: `${cityLocked} sold by the guilds of the City Markets` },
    linesLocked > 0 && { glyph: "獵", title: "Hunting-ground gear lines", sub: `${linesLocked} more sets, forged from new hunting grounds' spoils` },
    legendaries > 0 && { glyph: "寶", title: "Legendary artifacts", sub: `${legendaries} carried by Zone Guardians, never sold` },
  ].filter(Boolean) as { glyph: string; title: string; sub: string }[];
  if (rows.length === 0) return null;
  return (
    <div className="mt-3 rounded-lg border border-dashed border-ink/20 bg-paper-3/50 px-3 py-2.5">
      <p className="text-[11.5px] font-semibold text-ink-2">More blueprints await</p>
      <ul className="mt-1.5 space-y-1.5">
        {rows.map((r) => (
          <li key={r.title} className="flex items-center gap-2.5 opacity-80">
            <span
              aria-hidden="true"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-ink/10 font-heading text-[15px] text-ink-3"
            >
              {r.glyph}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-bold text-ink-2">{r.title}</span>
              <span className="block text-[11px] leading-snug text-ink-3">{r.sub}</span>
            </span>
            <InkIcon name="lock" size={14} className="shrink-0 text-ink-3" />
          </li>
        ))}
      </ul>
    </div>
  );
};

/** Forge › Tools: pickaxes, hatchets, sickles, rods and bows for the gathering skills. */
const ToolRecipeList: React.FC<{
  tools: typeof TOOLS;
  forgingLevel: number;
  stones: number;
  resources: Record<ResourceKey, number>;
  toolsOwned: string[];
  busy: boolean;
  onForge: (toolId: string) => void;
}> = ({ tools, forgingLevel, stones, resources, toolsOwned, busy, onForge }) => (
  <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
    {tools.length === 0 && <li className="py-3 text-[12.5px] text-ink-3">Nothing of this kind can be forged yet.</li>}
    {tools.map((tool) => {
      const owned = toolsOwned.includes(tool.id);
      const skillOk = forgingLevel >= tool.reqForging;
      const matsOk = Object.entries(tool.materials).every(([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0));
      const canCraft = !owned && skillOk && matsOk && stones >= tool.stones && !busy;
      return (
        <li key={tool.id} className="py-3 last:pb-0">
          <div className={cx("flex items-start gap-3", !skillOk && "opacity-70")}>
            <ItemIcon kind="tool" itemKey={tool.id} size={50} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[14px] font-bold leading-tight text-ink">{tool.name}</div>
              <div className="text-[11.5px] font-semibold text-gold">
                {SKILL_DEFS[tool.skill].name} · +{Math.round(tool.speed * 100)}% speed
                {tool.doubleChance ? ` · +${Math.round(tool.doubleChance * 100)}% double` : ""} · +{tool.xp} XP
              </div>
              <p className="text-[11.5px] leading-snug text-ink-3">Wield at {SKILL_DEFS[tool.skill].name} Lv.{tool.reqSkill}</p>
              {!skillOk && <ReasonLine>Forging Lv.{tool.reqForging}</ReasonLine>}
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <InputChips stones={tool.stones} stonesHave={stones} materials={tool.materials} resources={resources} />
            <Button variant={canCraft ? "gold" : "ghost"} size="sm" disabled={!canCraft} onClick={() => onForge(tool.id)}>
              {owned ? "Owned" : busy && skillOk ? "Queue full" : "Forge"}
            </Button>
          </div>
        </li>
      );
    })}
  </Stagger>
);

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
    <div className="space-y-4">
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
                      <span className="min-w-0 text-[14px] font-bold leading-tight text-ink">{recipe.name}</span>
                      <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">×{formatNum(count)}</span>
                    </div>
                    <div className="text-[11.5px] font-semibold text-[#593b8b]">
                      {SCROLL_KIND_LABEL[recipe.kind] ?? recipe.kind}
                    </div>
                    <p className="text-[11.5px] leading-snug text-ink-3">{recipe.desc}</p>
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
  /** Only these archive sections (the Archive Pavilion splits Archive, Bestiary and Gallery into tabs). */
  categories?: LoreCategoryId[];
  onOpenSamsara: () => void;
  onOpenCompanionChat?: (companionId: string) => void;
}

export const CompendiumAndSamsaraPanel: React.FC<CompendiumPanelProps> = ({
  game,
  initialCategory,
  categories,
  onOpenSamsara,
  onOpenCompanionChat,
}) => (
  <LoreArchiveView
    game={game}
    initialCategory={initialCategory}
    categories={categories}
    onOpenSamsara={onOpenSamsara}
    onOpenCompanionChat={onOpenCompanionChat}
  />
);
