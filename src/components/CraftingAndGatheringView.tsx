import { tierRarity } from "../data/itemRarity";
import { gearArtKey } from "../game/gearArt";
import { canWear, getMartial } from "../game/martialEngine";
import { gearRequirement } from "../game/combatMath";
import { formatNum } from "../utils/formatNum";
import { ZONES } from "../data/martial/zones";
import { FAIL_RULES, failChance, sureLevel } from "../data/skills/failure";
import React, { useEffect, useRef, useState } from "react";
import { ArmsLadderTile } from "./forge/ArmsLadder";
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
  EquipPos,
  EquipSlot,
  GameState,
  GearInstance,
  GatheringSkillId,
  IdleSkillId,
  ResourceKey,
  ScrollKey,
  StewardStationId,
} from "../types/game";
import { LoreArchiveView } from "./LoreArchiveView";
import { FORGED_TOOL_SPEED, TOOLS, TOOL_KIND } from "../data/skills/tools";
import { GATHERING_SKILLS, SKILL_DEFS } from "../data/skills/skillDefs";
import { currentActivity } from "../game/skillsEngine";
import { LoreCategoryId } from "../data/loreArchive";
import {
  Button,
  ChoicePicker,
  EmptyState,
  FadeSwitch,
  InkIcon,
  ItemIcon,
  Panel,
  ProgressBar,
  ScrollHeader,
  ArtSeal,
  Seal,
  Sheet,
  SmoothCollapse,
  Stagger,
  cx,
} from "./ui";
import { Portrait } from "./companions/shared";
import { ClampText, CommissionsPanel, CommissionsTile, HallTiles, LaterFold, LockNote, NeedChip, SkillLink, SleekCraftRow, recipeNeeds, splitSoon, byLevel } from "./sect/SectParts";

import { Tag } from "./world/parts";
import { useCraftBatch } from "./skills/craftBatch";
import { ActiveBuffTag, BuffUi, KeepUpButton, keepUpShown } from "./skills/buffUi";
import { useLine } from "../data/consumableText";
import { usedInNumber } from "../game/consumables";
import { useSleek } from "../utils/uiStyle";

/** The talismans in the order their levels open. */
const SCROLLS_BY_LEVEL = byLevel(SCROLL_RECIPES, (r) => r.reqSkillLevel, (r) => r.minWorkshopLevel);

/** Tier edge colours for forged gear tiles (T1 plain → T5 gilded). */

const SLOT_LABEL: Record<EquipSlot, string> = SLOT_NAMES;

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
  { id: "hunting", label: "Beast Trapping", glyph: "獵" },
];

/** The Vein's gathering skills: Spirit Fishing has one home, the Spirit Kitchen's pond (skillPlaces.ts). */
const VEIN_SKILLS = GATHERING_SKILLS.filter((id) => id !== "fishing");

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
  void activeTask;
  void gatherSpeedMult;
  void onStartGather;
  void onStopGather;
  const owned = RESOURCE_LIST.filter((r) => (resources[r.key] ?? 0) > 0);
  const byCount = [...owned].sort((a, b) => (resources[b.key] ?? 0) - (resources[a.key] ?? 0));
  const materialTile = (res: (typeof owned)[number]) => (
    <div key={res.key} className="min-w-0">
      <ItemIcon kind="resource" itemKey={res.key} info />
      <div className="mt-0.5 line-clamp-2 break-words text-[11px] leading-tight text-ink-3">{res.name}</div>
      <div className="text-[11.5px] font-bold leading-none tabular-nums text-ink">{formatNum(resources[res.key] ?? 0)}</div>
    </div>
  );
  const [allMaterials, setAllMaterials] = useState(false);
  // The work-crew steward (the Garden Keeper is chosen at the Herb Terrace). Each craft's own overseer is set on its page.
  const crew = STEWARD_STATIONS.find((st) => st.id === "workshop");
  const crewId = stewards.workshop ?? "";
  const crewChoices = companions.filter(
    (c) =>
      c.id === crewId ||
      (c.recruited &&
        !c.staysInDomain &&
        !partyIds.includes(c.id) &&
        !activeMissionCompanionIds.includes(c.id) &&
        !Object.entries(stewards).some(([k, v]) => k !== "workshop" && v === c.id))
  );
  const overseerOf = (id: GatheringSkillId) => {
    const slot = game?.lifeSkills.overseers?.[id];
    return slot ? companions.find((c) => c.id === slot.companionId && c.recruited) ?? null : null;
  };

  return (
    <div className="space-y-4">
      {/* One row per gathering skill; each opens its page right here. */}
      <Panel animate>
        <ScrollHeader title="Gathering skills" meta={`${VEIN_SKILLS.length}`} />
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {VEIN_SKILLS.map((id) => {
            const prog = getIdleSkillProgress(skillXp[id] ?? 0);
            const activity = game ? currentActivity(game, id) : null;
            const ov = overseerOf(id);
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onOpenSkill?.(id)}
                  className="pressable flex min-h-[52px] w-full items-center gap-3 py-2 text-left"
                >
                  <ArtSeal category="skills" id={id} glyph={SKILL_DEFS[id].glyph} tone={SKILL_DEFS[id].tone} size={32} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className="truncate text-[13.5px] font-bold text-ink">{SKILL_DEFS[id].name}</span>
                      <span className="shrink-0 text-[12px] font-bold tabular-nums text-gold">Lv.{prog.level}</span>
                    </span>
                    <span className={cx("block truncate text-[11.5px]", activity ? "font-semibold text-jade" : "text-ink-3")}>
                      {/* "Han Feng at Spirit-Stone Vein", not "Overseer at Spirit-Stone Vein · overseer Han Feng" (the name was cut off). */}
                      {ov && activity?.startsWith("Overseer at ")
                        ? `${ov.name} at ${activity.slice("Overseer at ".length)}`
                        : `${activity ?? "Resting"}${ov ? ` · overseer ${ov.name}` : ""}`}
                    </span>
                  </span>
                  <InkIcon name="chevronRight" size={18} className="shrink-0 text-vermilion" />
                </button>
              </li>
            );
          })}
        </Stagger>
      </Panel>

      {/* The work-crew steward: one sect-wide post (the Garden Keeper lives at the Herb Terrace). */}
      {crew && (
        <Panel padding="sm">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[13px] font-semibold leading-snug text-ink">Work-crew steward</span>
            <span className="shrink-0 text-[11px] font-semibold text-jade">{crew.roleLabel}</span>
          </div>
          <ChoicePicker
            className="mt-1.5"
            label="Work-crew steward"
            value={crewId}
            onChange={(id) => onAssignSteward("workshop", id || null)}
            options={[
              { value: "", label: "No steward", icon: <Seal glyph="無" tone="muted" size={32} /> },
              ...crewChoices.map((c) => ({
                value: c.id,
                label: c.name,
                sub: `Lv.${c.level} · ${c.combatRole}`,
                icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
              })),
            ]}
          />
        </Panel>
      )}

      {/* Material stockpile: the ten most plentiful, the rest one tap away. */}
      <Panel>
        <ScrollHeader title="Materials" meta={`${owned.length} kinds`} />
        {owned.length === 0 && <p className="text-[12px] text-ink-3">Nothing gathered yet.</p>}
        {/* The rest fold out below the ten (in the same order), so nothing already shown moves or reshuffles. */}
        <Stagger className="grid grid-cols-5 gap-x-1.5 gap-y-2">{byCount.slice(0, 10).map(materialTile)}</Stagger>
        {byCount.length > 10 && (
          <SmoothCollapse open={allMaterials}>
            <div className="grid grid-cols-5 gap-x-1.5 gap-y-2 pt-2">{byCount.slice(10).map(materialTile)}</div>
          </SmoothCollapse>
        )}
        {owned.length > 10 && (
          <button
            type="button"
            aria-expanded={allMaterials}
            onClick={() => setAllMaterials((o) => !o)}
            className="pressable mt-1 flex min-h-[44px] items-center text-[12.5px] font-semibold cta-link text-vermilion"
          >
            {allMaterials ? "Top ten only" : `All materials (${owned.length}) ›`}
          </button>
        )}
      </Panel>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Forge
// ---------------------------------------------------------------------------

interface ForgePanelProps {
  /** The whole state, for the Ladder of Arms at the top (forge/ArmsLadder.tsx). */
  game?: import("../types/game").GameState;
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
  onDeliverAll?: (companionIds: string[]) => void;
  onUpgradeForgeHouse: () => void;
  onForgeItem: (recipeId: string) => void;
  /** Gathering tools already owned (Tools filter). */
  /** Tools you forged yourself (a bought one can still be forged, for the forged bonus). */
  toolsOwned?: string[];
  /** Tools bought from a merchant. */
  toolsBought?: string[];
  /** Hunting-ground gear lines you can see (zones opened). */
  openLines?: number[];
  /** Equipment, tempering and salvage live in Character › Hero / Bag. */
  onManageGear: () => void;
  /** The anvil's state ("Anvil · idle · 0/3"), in the list's header. */
  status?: React.ReactNode;
  /** The batch picker, under the header. */
  toolbar?: React.ReactNode;
  /** Your gear and what you wear, for the "New gear · Equip" row after a piece is forged. */
  gear?: GearInstance[];
  wornGear?: Partial<Record<EquipPos, string>>;
  onEquipGear?: (slot: EquipPos, uid: string) => void;
}

/** Pieces forged before this were dismissed with the row's ×: kept for the session, so leaving the Forge and coming
 *  back (or the next piece of a ×125 order) doesn't bring the row back one piece at a time. */
let freshDismissedAt = 0;
const FRESH_STYLE_NAME: Record<string, string> = { blade: "Blade", flyingsword: "Flying Sword", spellcraft: "Spellcraft" };

/**
 * The best piece forged in the last minutes that beats what you wear (or fills an empty slot): one slim row to put
 * it on right away (or, without an equip action here, to see it in Character). Worse pieces never offer an Equip.
 */
const FreshGearRow: React.FC<{
  gear: GearInstance[];
  worn: Partial<Record<EquipPos, string>>;
  onEquip?: (slot: EquipPos, uid: string) => void;
  onManageGear: () => void;
  game?: GameState;
}> = ({ gear, worn, onEquip, onManageGear, game }) => {
  const [dismissedAt, setDismissedAt] = useState(freshDismissedAt);
  const wornUids = new Set(Object.values(worn).filter(Boolean) as string[]);
  const forgeable = new Set(FORGE_RECIPES.filter((r) => !r.dropOnly).map((r) => r.id));
  const now = Date.now();
  const best = gear
    .filter((g) => now - g.createdAt < 15 * 60_000 && g.createdAt > dismissedAt && !wornUids.has(g.uid) && forgeable.has(g.recipeId))
    .map((g) => {
      const slot: EquipPos = g.slot === "ring" && worn.ring && !worn.ring2 ? "ring2" : g.slot;
      const current = worn[slot] ? gear.find((x) => x.uid === worn[slot]) : undefined;
      return { g, slot, current, diff: g.stats.power - (current?.stats.power ?? 0) };
    })
    .filter((x) => x.diff > 0)
    .sort((a, b) => b.diff - a.diff)[0];
  if (!best) return null;
  const { g: fresh, slot, current, diff } = best;
  // A piece above your level waits: say which level (Equip used to answer with nothing).
  const need = (() => {
    if (!game || canWear(game, fresh)) return null;
    const req = gearRequirement(fresh.slot, fresh.tier ?? 1);
    const style = fresh.style ?? getMartial(game).style;
    return req.skill === "style" ? `Needs ${FRESH_STYLE_NAME[style]} Lv.${req.level}` : `Needs Iron Body Lv.${req.level}`;
  })();
  const dismiss = () => {
    freshDismissedAt = Date.now();
    setDismissedAt(freshDismissedAt);
  };
  return (
    <div className="ui-panel anim-unroll flex items-center gap-3 px-3 py-2">
      <ItemIcon kind="gear" itemKey={fresh.slot} artKey={gearArtKey(fresh)} size={40} rarity={fresh.rarity} info />
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Just forged</div>
        <div className="truncate text-[13.5px] font-bold leading-tight text-ink">{fresh.name}</div>
        <div className="truncate text-[11.5px] font-semibold tabular-nums text-jade">
          {current ? `+${formatNum(diff)} Power vs ${current.name}` : `+${formatNum(fresh.stats.power)} Power · ${SLOT_LABEL[fresh.slot]} slot empty`}
        </div>
      </div>
      {need ? (
        <span className="max-w-[6.5rem] shrink-0 text-right text-[11.5px] font-semibold leading-tight text-vermilion">{need}</span>
      ) : onEquip ? (
        <Button variant="jade" size="sm" onClick={() => onEquip(slot, fresh.uid)}>
          Equip
        </Button>
      ) : (
        <Button variant="quiet" size="sm" onClick={onManageGear}>
          See it ›
        </Button>
      )}
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="pressable -mr-1.5 grid h-11 w-10 shrink-0 place-items-center text-[16px] text-ink-3"
      >
        ×
      </button>
    </div>
  );
};

/** A picker that opens a sheet: its name small above, the choice below, never wider than its column. */
const PickerChip: React.FC<{ label: string; value: string; onClick: () => void }> = ({ label, value, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={`${label}: ${value}`}
    className="pressable flex min-h-[44px] min-w-0 items-center gap-1 rounded-lg border border-gold/45 bg-gold/8 px-2.5 text-left"
  >
    <span className="min-w-0 flex-1">
      <span className="block text-[10px] font-bold uppercase leading-none tracking-[0.08em] text-ink-3">{label}</span>
      <span className="mt-0.5 block truncate text-[12.5px] font-bold leading-tight text-ink">{value}</span>
    </span>
    <span aria-hidden="true" className="shrink-0 text-[11px] text-ink-3">▾</span>
  </button>
);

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
  game,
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
  onDeliverAll,
  onForgeItem,
  onManageGear,
  toolsOwned = [],
  toolsBought = [],
  openLines = [0],
  status,
  toolbar,
  gear = [],
  wornGear = {},
  onEquipGear,
}) => {
  // Classic blueprints, one chip per hunting-ground gear line you have reached, and tools.
  const [slotFilter, setSlotFilter] = useState<string>("classic");
  const sleek = useSleek();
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
  // The set line (Classic, a hunting ground's line, Tools) is one picker chip at the head of the kind row, so the
  // blueprints have one filter row, not two (audit).
  const [linePick, setLinePick] = useState(false);
  const lineZone = slotFilter.startsWith("line:") ? ZONES[Number(slotFilter.slice(5))] : null;

  // A second row narrows the list by kind (playtest: "only swords", "only pickaxes" instead of a long list),
  // plus "Ready": what you can forge right now.
  const [kind, setKind] = useState<string>("all");
  // “Ready”: only what you can forge now, a toggle beside the kind (Ready blades).
  const [readyOnly, setReadyOnly] = useState(false);
  const [kindPick, setKindPick] = useState(false);
  // The ladder's “Its blueprints” turns the list to that line and brings it into view.
  const blueprintsRef = useRef<HTMLDivElement>(null);
  const showLine = (zi: number) => {
    setSlotFilter(`line:${zi}`);
    setKind("all");
    window.setTimeout(() => blueprintsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 320);
  };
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
        { id: "all", label: "All kinds", count: TOOLS.length },
        ...kinds.map((k) => ({ id: k as string, label: `${TOOL_KIND[k].noun}s`, count: TOOLS.filter((t) => t.skill === k).length })),
      ];
    }
    const order = Object.keys(GEAR_KIND_LABEL);
    const kinds = Array.from(new Set(filteredRecipes.map(gearKind))).sort((a, b) => order.indexOf(a) - order.indexOf(b));
    return [
      { id: "all", label: "All kinds", count: filteredRecipes.length },
      ...kinds.map((k) => ({ id: k, label: GEAR_KIND_LABEL[k] ?? k, count: filteredRecipes.filter((r) => gearKind(r) === k).length })),
    ];
  })();
  const kindLabel = kindOptions.find((o) => o.id === kind)?.label ?? "All kinds";
  const readyCount =
    slotFilter === "tools"
      ? TOOLS.filter((t) => (kind === "all" || t.skill === kind) && toolReady(t)).length
      : filteredRecipes.filter((r) => (kind === "all" || gearKind(r) === kind) && recipeReady(r)).length;
  const shownRecipes = byLevel(filteredRecipes, (r) => r.reqSkillLevel, (r) => r.minForgeLevel).filter((r) => (kind === "all" || gearKind(r) === kind) && (!readyOnly || recipeReady(r)));
  const shownTools = TOOLS.filter((t) => (kind === "all" || t.skill === kind) && (!readyOnly || toolReady(t)));
  // A blueprint above what you wear in its place (a weapon: of its own style) is marked, so an upgrade stands out.
  const wornTier = (r: (typeof FORGE_RECIPES)[number]) => {
    const tierOf = (pos: EquipPos) => gear.find((g) => g.uid === wornGear[pos])?.tier ?? 0;
    if (r.slot === "ring") return Math.min(tierOf("ring"), tierOf("ring2"));
    if (r.slot === "weapon") {
      const w = gear.find((g) => g.uid === wornGear.weapon);
      return w && (w.style ?? "blade") === (r.style ?? "blade") ? w.tier : null;
    }
    return tierOf(r.slot as EquipPos);
  };
  const beatsWorn = (r: (typeof FORGE_RECIPES)[number]) => {
    const t = wornTier(r);
    return t !== null && r.tier > t;
  };

  const isAvailable = (recipe: (typeof FORGE_RECIPES)[number]) =>
    (!recipe.cityExclusive || unlockedRecipes.includes(recipe.id)) &&
    forgeBuildingLevel >= recipe.minForgeLevel &&
    forgingProg.level >= recipe.reqSkillLevel;
  // What you can forge and the next two stay in view; the rest fold under "Opens later".
  const { now: nowRecipes, later: laterRecipes } = splitSoon(shownRecipes, isAvailable);
  const recipeRow = (recipe: (typeof FORGE_RECIPES)[number]) => {
    const blueprintCity = recipe.cityExclusive ? CITIES.find((c) => c.id === recipe.cityExclusive)?.name ?? "City Guild" : null;
    const blueprintUnlocked = !recipe.cityExclusive || unlockedRecipes.includes(recipe.id);
    const houseOk = forgeBuildingLevel >= recipe.minForgeLevel;
    const skillOk = forgingProg.level >= recipe.reqSkillLevel;
    const matsOk = Object.entries(recipe.materials).every(([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0));
    const stonesOk = stones >= recipe.costStones;
    const available = blueprintUnlocked && houseOk && skillOk;
    const canCraft = available && matsOk && stonesOk && !busy;
    const reason =
      !blueprintUnlocked && blueprintCity
        ? `a blueprint from ${blueprintCity}`
        : !houseOk
        ? `Forge Lv.${recipe.minForgeLevel}`
        : !skillOk
        ? `Forging Lv.${recipe.reqSkillLevel}`
        : null;
    if (sleek)
      return (
        <SleekCraftRow
          key={recipe.id}
          dim={!available}
          icon={<ItemIcon kind="gear" itemKey={recipe.slot} artKey={recipe.id} size={44} rarity={tierRarity(recipe.tier)} />}
          info={{ kind: "gear", key: recipe.slot, artKey: recipe.id }}
          name={
            available && beatsWorn(recipe) ? (
              <>
                <span className="text-jade" aria-label="Upgrade">▲ </span>
                {recipe.name}
              </>
            ) : (
              recipe.name
            )
          }
          tags={
            <>
              <Tag tone="gold">T{recipe.tier} {SLOT_LABEL[recipe.slot]}</Tag>
              <Tag>+{recipe.baseStats.power} Power</Tag>
              <Tag>+{recipe.xp} XP</Tag>
            </>
          }
          desc={recipe.desc}
          lock={reason}
          needs={recipeNeeds({ stones: recipe.costStones, stonesHave: stones, materials: recipe.materials, resources })}
          action={
            reason ? undefined : (
              <Button variant="ghost" size="sm" className={cx("shrink-0", canCraft && "!text-vermilion")} disabled={!canCraft} onClick={() => onForgeItem(recipe.id)}>
                {busy ? "Full" : "Forge"}
              </Button>
            )
          }
        />
      );
    return (
      <li key={recipe.id} className="py-3 last:pb-0">
        <div className={cx("flex items-start gap-3", !available && "opacity-70")}>
          <ItemIcon kind="gear" itemKey={recipe.slot} artKey={recipe.id} size={50} rarity={tierRarity(recipe.tier)} info />
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-bold leading-tight text-ink">
              {recipe.name}
              {available && beatsWorn(recipe) && <span className="ml-1.5 whitespace-nowrap text-[11px] font-bold text-jade">▲ Upgrade</span>}
            </div>
            <div className="text-[11.5px] font-semibold text-gold">
              T{recipe.tier} {SLOT_LABEL[recipe.slot]}
              {recipe.style ? ` · ${recipe.style === "flyingsword" ? "Flying Sword" : recipe.style === "spellcraft" ? "Spellcraft" : "Blade"}` : ""} · +
              {recipe.baseStats.power} Power · +{recipe.xp} XP
            </div>
            <ClampText>{recipe.desc}</ClampText>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <InputChips stones={recipe.costStones} stonesHave={stones} materials={recipe.materials} resources={resources} />
          {reason ? (
            <LockNote>{reason}</LockNote>
          ) : (
            <Button
              variant={canCraft ? "primary" : "ghost"}
              size="sm"
              disabled={!canCraft}
              onClick={() => onForgeItem(recipe.id)}
            >
              {busy ? "Queue full" : "Forge"}
            </Button>
          )}
        </div>
      </li>
    );
  };

  return (
    <div className="space-y-4">
      <FreshGearRow gear={gear} worn={wornGear} onEquip={onEquipGear} onManageGear={onManageGear} game={game} />

      {/* Side matters as two tiles (their lists open in sheets): the page opens on its blueprints. */}
      <HallTiles>
        <CommissionsTile commissions={commissions} deliverLabel="Deliver" onDeliver={onFulfillCommission} onDeliverAll={onDeliverAll} />
        {game && <ArmsLadderTile game={game} onShowLine={showLine} />}
      </HallTiles>

      <div ref={blueprintsRef} className="scroll-mt-[72px]" />
      <Panel>
        <ScrollHeader title="Blueprints" meta={status} right={<SkillLink skill="forging" xp={skillXp.forging ?? 0} />} />
        {toolbar}
        {/* Three pickers that always fit the width (owner, Dec 2026: rows that needed a scroll): the set, the kind
            (a sheet of tiles) and Ready. */}
        <div className="mb-3 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-2">
          <PickerChip label="Set" value={filterOptions[filterIndex]?.label ?? ""} onClick={() => setLinePick(true)} />
          <PickerChip label="Kind" value={kindLabel} onClick={() => setKindPick(true)} />
          <button
            type="button"
            aria-pressed={readyOnly}
            onClick={() => setReadyOnly((r) => !r)}
            className={cx(
              "pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 text-[12.5px] font-bold",
              readyOnly ? "border-jade bg-jade/12 text-jade" : "border-ink/20 bg-paper-4/60 text-ink-2"
            )}
          >
            {readyOnly ? "✓ " : ""}Ready <span className="tabular-nums opacity-70">{readyCount}</span>
          </button>
        </div>
        <Sheet open={kindPick} onClose={() => setKindPick(false)} title="Kind" subtitle={filterOptions[filterIndex]?.label}>
          <div className="grid grid-cols-3 gap-2">
            {kindOptions.map((o) => {
              const sample = slotFilter === "tools" ? TOOLS.find((t) => o.id === "all" || t.skill === o.id) : null;
              const rec =
                slotFilter === "tools"
                  ? null
                  : [...filteredRecipes].reverse().find((r) => (o.id === "all" || gearKind(r) === o.id) && isAvailable(r)) ??
                    filteredRecipes.find((r) => o.id === "all" || gearKind(r) === o.id);
              const on = o.id === kind;
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setKind(o.id);
                    setKindPick(false);
                  }}
                  className={cx(
                    "pressable flex min-w-0 flex-col items-center gap-1 rounded-lg border px-1 py-2 text-center",
                    on ? "border-gold bg-gold/10" : "border-ink/15"
                  )}
                >
                  {rec ? (
                    <ItemIcon kind="gear" itemKey={rec.slot} artKey={rec.id} size={44} rarity={tierRarity(rec.tier)} />
                  ) : sample ? (
                    <ItemIcon kind="tool" itemKey={sample.id} size={44} />
                  ) : null}
                  <span className={cx("w-full truncate text-[12px] font-bold", on ? "text-gold" : "text-ink")}>{o.label}</span>
                  <span className="text-[11px] tabular-nums text-ink-3">{o.count}</span>
                </button>
              );
            })}
          </div>
        </Sheet>
        {lineZone && (
          <ClampText className="mb-1 text-[#593b8b]">
            {lineZone.gear?.setName ?? lineZone.name}: {lineZone.gear?.desc ?? "forged from this hunting ground's spoils."} Set bonus at 2 / 4 / 6 pieces.
          </ClampText>
        )}
        <Sheet open={linePick} onClose={() => setLinePick(false)} title="Set">
          <ul className="divide-y divide-[color:var(--hairline)]">
            {filterOptions.map((o) => {
              const zi = o.id.startsWith("line:") ? Number(o.id.slice(5)) : null;
              const sub =
                zi !== null
                  ? ZONES[zi]?.gear?.setName ?? ZONES[zi]?.name
                  : o.id === "tools"
                  ? "Gathering tools"
                  : "The forge's own";
              return (
                <li key={o.id}>
                  <button
                    type="button"
                    aria-pressed={o.id === slotFilter}
                    onClick={() => {
                      setSlotFilter(o.id);
                      setLinePick(false);
                    }}
                    className="pressable flex min-h-[52px] w-full items-center gap-3 py-2 text-left"
                  >
                    {(() => {
                      // Each set shows one of its own pieces (a tool for Tools).
                      if (o.id === "tools") return <ItemIcon kind="tool" itemKey={TOOLS[0].id} size={40} />;
                      const pool = FORGE_RECIPES.filter((r) => !r.dropOnly && (zi === null ? r.line === undefined && !r.cityExclusive : r.line === zi));
                      const r = pool.find((x) => x.slot === "armor") ?? pool[0];
                      return r ? <ItemIcon kind="gear" itemKey={r.slot} artKey={r.id} size={40} rarity={tierRarity(r.tier)} /> : null;
                    })()}
                    <span className="min-w-0 flex-1">
                      <span className={cx("block text-[13.5px] font-semibold", o.id === slotFilter ? "text-gold" : "text-ink")}>{o.label}</span>
                      {sub && <span className="block truncate text-[11.5px] text-ink-3">{sub}</span>}
                    </span>
                    {o.id === slotFilter && <span className="shrink-0 text-[13px] font-bold text-gold">✓</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          <BlueprintTeaser
            cityLocked={FORGE_RECIPES.filter((r) => r.cityExclusive && !unlockedRecipes.includes(r.id)).length}
            linesLocked={Math.max(0, ZONES.filter((z) => z.gear).length - openLines.length)}
            legendaries={FORGE_RECIPES.filter((r) => (r.legendary || r.dropOnly) && !r.regaliaOf).length}
          />
        </Sheet>
        <FadeSwitch switchKey={slotFilter} index={filterIndex}>
          {slotFilter === "tools" && (
            <ToolRecipeList
              tools={shownTools}
              forgingLevel={forgingProg.level}
              stones={stones}
              resources={resources}
              toolsOwned={toolsOwned}
              toolsBought={toolsBought}
              busy={busy}
              onForge={onForgeItem}
            />
          )}
          {slotFilter !== "tools" && (
            <>
              <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                {nowRecipes.map(recipeRow)}
              </Stagger>
              <LaterFold items={laterRecipes} render={recipeRow} />
            </>
          )}
          {slotFilter !== "tools" && shownRecipes.length === 0 && (
            <p className="py-3 text-[12.5px] text-ink-3">{readyOnly ? "Nothing ready to forge yet" : "No blueprints of this kind"}</p>
          )}
        </FadeSwitch>
        {/* Gear lives in Character › Hero (equip, temper, salvage). */}
        <div className="mt-2 flex items-center gap-2 border-t border-[color:var(--hairline)] pt-1">
          <span className="min-w-0 flex-1 text-[11.5px] leading-snug text-ink-3">
            Refining essence <span className="font-semibold tabular-nums text-ink">{resources.refining_essence ?? 0}</span>
            {stewardActive ? " · steward +quality" : ""}
          </span>
          <Button variant="quiet" size="sm" onClick={onManageGear}>
            Your gear ({gearCount}) ›
          </Button>
        </div>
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
    cityLocked > 0 && { glyph: "城", title: "City-exclusive blueprints", sub: `${cityLocked} sold in the City Markets` },
    linesLocked > 0 && { glyph: "獵", title: "Hunting-ground gear lines", sub: `${linesLocked} more sets, from new hunting grounds` },
    legendaries > 0 && { glyph: "寶", title: "Legendary artifacts", sub: `${legendaries} carried by Zone Guardians, never sold` },
  ].filter(Boolean) as { glyph: string; title: string; sub: string }[];
  if (rows.length === 0) return null;
  return (
    // In the Set sheet, under the sets you have (owner, Dec 2026: it sat folded at the foot of the list).
    <section className="mt-3 border-t border-[color:var(--hairline)] pt-3">
      <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">
        Not yet yours <span className="tabular-nums">· {cityLocked + linesLocked + legendaries}</span>
      </h3>
      <ul className="space-y-2">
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
    </section>
  );
};

/** Forge › Tools: pickaxes, hatchets, sickles, rods and bows for the gathering skills. */
const ToolRecipeList: React.FC<{
  tools: typeof TOOLS;
  forgingLevel: number;
  stones: number;
  resources: Record<ResourceKey, number>;
  toolsOwned: string[];
  toolsBought: string[];
  busy: boolean;
  onForge: (toolId: string) => void;
}> = ({ tools, forgingLevel, stones, resources, toolsOwned, toolsBought, busy, onForge }) => {
  const { now, later } = splitSoon(tools, (t) => forgingLevel >= t.reqForging);
  const sleek = useSleek();
  const row = (tool: (typeof TOOLS)[number]) => {
    const owned = toolsOwned.includes(tool.id);
    const bought = !owned && toolsBought.includes(tool.id);
    // What the tool gives once forged here: its own speed and the forged bonus.
    const forgedPct = Math.round((tool.speed + FORGED_TOOL_SPEED) * 100);
    const skillOk = forgingLevel >= tool.reqForging;
    const matsOk = Object.entries(tool.materials).every(([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0));
    const canCraft = !owned && skillOk && matsOk && stones >= tool.stones && !busy;
    if (sleek)
      return (
        <SleekCraftRow
          key={tool.id}
          dim={!skillOk}
          icon={<ItemIcon kind="tool" itemKey={tool.id} size={44} />}
          info={{ kind: "tool", key: tool.id }}
          name={tool.name}
          tags={
            <>
              <Tag tone="gold">{SKILL_DEFS[tool.skill].name}</Tag>
              <Tag>+{forgedPct}% speed</Tag>
              {tool.doubleChance ? <Tag>+{Math.round(tool.doubleChance * 100)}% double</Tag> : null}
              <Tag>Wield Lv.{tool.reqSkill}</Tag>
              {bought && <Tag>Bought · +{Math.round(tool.speed * 100)}%</Tag>}
            </>
          }
          batch={{ count: 1, all: false }}
          lock={!skillOk && !owned ? `Forging Lv.${tool.reqForging}` : undefined}
          needs={owned ? undefined : recipeNeeds({ stones: tool.stones, stonesHave: stones, materials: tool.materials, resources })}
          action={
            owned ? (
              <Tag tone="jade">Owned</Tag>
            ) : skillOk ? (
              <Button variant="ghost" size="sm" className={cx("shrink-0", canCraft && "!text-vermilion")} disabled={!canCraft} onClick={() => onForge(tool.id)}>
                {busy ? "Full" : "Forge"}
              </Button>
            ) : undefined
          }
        />
      );
    return (
      <li key={tool.id} className="py-3 last:pb-0">
        <div className={cx("flex items-start gap-3", !skillOk && "opacity-70")}>
          <ItemIcon kind="tool" itemKey={tool.id} size={50} info />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[14px] font-bold leading-tight text-ink">{tool.name}</div>
            <div className="text-[11.5px] font-semibold text-gold">
              {SKILL_DEFS[tool.skill].name} · +{forgedPct}% speed
              {tool.doubleChance ? ` · +${Math.round(tool.doubleChance * 100)}% double` : ""} · +{tool.xp} XP
            </div>
            <p className="text-[11.5px] leading-snug text-ink-3">
              Wield at {SKILL_DEFS[tool.skill].name} Lv.{tool.reqSkill}
              {bought ? ` · bought one: +${Math.round(tool.speed * 100)}%` : ""}
            </p>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <InputChips stones={tool.stones} stonesHave={stones} materials={tool.materials} resources={resources} />
          {owned ? (
            <span className="shrink-0 text-[12px] font-semibold text-jade">Owned</span>
          ) : !skillOk ? (
            <LockNote>Forging Lv.{tool.reqForging}</LockNote>
          ) : (
            <Button variant={canCraft ? "primary" : "ghost"} size="sm" disabled={!canCraft} onClick={() => onForge(tool.id)}>
              {busy ? "Queue full" : "Forge"}
            </Button>
          )}
        </div>
      </li>
    );
  };
  return (
    <>
      <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
        {tools.length === 0 && <li className="py-3 text-[12.5px] text-ink-3">None of this kind yet</li>}
        {now.map(row)}
      </Stagger>
      <LaterFold items={later} render={row} />
    </>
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
  /** × on the smudge chance shown (a Sure hand speciality: game/speciality.ts), as the engine applies it. */
  failMult?: number;
  skillXp: Record<IdleSkillId, number>;
  resources: Record<ResourceKey, number>;
  scrolls: Record<ScrollKey, number>;
  companions: Companion[];
  commissions?: ActiveBondCommission[];
  onFulfillCommission?: (companionId: string) => void;
  onDeliverAll?: (companionIds: string[]) => void;
  onScribeScroll: (key: ScrollKey) => void;
  onUseUtilityScroll: (key: ScrollKey, companionId?: string, count?: number) => void;
  /** The desk's state ("Desk · idle · 0/3"), in the list's header. */
  status?: React.ReactNode;
  /** The batch picker, under the header. */
  toolbar?: React.ReactNode;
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
  failMult = 1,
  skillXp,
  resources,
  scrolls,
  companions,
  commissions = [],
  onFulfillCommission,
  onDeliverAll,
  onScribeScroll,
  onUseUtilityScroll,
  status,
  toolbar,
}) => {
  const [targetCompanionId, setTargetCompanionId] = useState<string>(
    () => companions.find((c) => c.recruited)?.id ?? ""
  );
  const scribingProg = getIdleSkillProgress(skillXp.scribing ?? 0);
  const sleek = useSleek();
  const recruited = companions.filter((c) => c.recruited);
  // Use follows the desk's amount (×1 / ×10 / All), like Scribe; a timed talisman is used one at a time (or kept up).
  const batch = useCraftBatch();
  const buffUi = React.useContext(BuffUi);
  const useCount = (key: ScrollKey, owned: number) => (usedInNumber("scroll", key) ? Math.max(1, Math.min(owned, batch.all ? owned : batch.count)) : 1);
  const useLabel = (key: ScrollKey, owned: number) => {
    const n = useCount(key, owned);
    return n <= 1 ? "Use" : batch.all ? "Use all" : `Use ×${formatNum(n)}`;
  };

  const { now, later } = splitSoon(
    SCROLLS_BY_LEVEL,
    (r) => workshopBuildingLevel >= r.minWorkshopLevel && scribingProg.level >= r.reqSkillLevel
  );
  const row = (recipe: (typeof SCROLL_RECIPES)[number]) => {
    const houseOk = workshopBuildingLevel >= recipe.minWorkshopLevel;
    const skillOk = scribingProg.level >= recipe.reqSkillLevel;
    const matsOk = Object.entries(recipe.materials).every(([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0));
    const stonesOk = stones >= recipe.costStones;
    const canCraft = houseOk && skillOk && matsOk && stonesOk && !busy;
    const count = scrolls[recipe.key] ?? 0;
    const reason = !houseOk ? `Workshop Lv.${recipe.minWorkshopLevel}` : !skillOk ? `Scribing Lv.${recipe.reqSkillLevel}` : null;
    const usable = recipe.kind !== "combat";
    const failP = houseOk && skillOk ? failChance("scribe", scribingProg.level, recipe.reqSkillLevel, workshopBuildingLevel) * failMult : 0;
    if (sleek)
      return (
        <SleekCraftRow
          key={recipe.key}
          dim={!(houseOk && skillOk)}
          icon={<ItemIcon kind="scroll" itemKey={recipe.key} size={44} />}
          info={{ kind: "scroll", key: recipe.key }}
          name={recipe.name}
          desc={recipe.desc}
          tags={
            <>
              <ActiveBuffTag source="scroll" itemId={recipe.key} />
              {count > 0 && <Tag>Owned ×{formatNum(count)}</Tag>}
              {/* What it does, not its kind (“Utility talisman” said nothing; the effect waited behind a tap). */}
              <Tag tone="violet">{(recipe.kind === "utility" && useLine(recipe.key, recipe.effect)) || (SCROLL_KIND_LABEL[recipe.kind] ?? recipe.kind)}</Tag>
              {failP > 0 && <Tag tone="vermilion">{Math.max(1, Math.round(failP * 100))}% smudge</Tag>}
            </>
          }
          lock={reason ?? undefined}
          needs={recipeNeeds({ stones: recipe.costStones, stonesHave: stones, materials: recipe.materials, resources })}
          below={
            !(recipe.kind === "companion" && recruited.length > 0 && count > 0) && !keepUpShown(buffUi?.game, "scroll", recipe.key) ? undefined : <>
              {recipe.kind === "companion" && recruited.length > 0 && count > 0 && (
                <ChoicePicker
                  className="mt-2"
                  label={`Companion for ${recipe.name}`}
                  value={targetCompanionId}
                  onChange={setTargetCompanionId}
                  options={recruited.map((c) => ({
                    value: c.id,
                    label: `For ${c.name}`,
                    sub: `Lv.${c.level}`,
                    icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
                  }))}
                />
              )}
              <KeepUpButton source="scroll" itemId={recipe.key} />
            </>
          }
          extra={
            <>
              {usable && count > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="shrink-0 !text-jade"
                  disabled={recipe.kind === "companion" && recruited.length === 0}
                  onClick={() => onUseUtilityScroll(recipe.key, recipe.kind === "companion" ? targetCompanionId || recruited[0]?.id : undefined, useCount(recipe.key, count))}
                >
                  {useLabel(recipe.key, count)}
                </Button>
              )}
            </>
          }
          action={
            reason ? undefined : (
              <Button variant="ghost" size="sm" className={cx("shrink-0", canCraft && "!text-vermilion")} disabled={!canCraft} onClick={() => onScribeScroll(recipe.key)}>
                {busy ? "Full" : "Scribe"}
              </Button>
            )
          }
        />
      );
    return (
      <li key={recipe.key} className="py-3 last:pb-0">
        <div className={cx("flex items-start gap-3", !(houseOk && skillOk) && "opacity-70")}>
          <ItemIcon kind="scroll" itemKey={recipe.key} size={50} info />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="min-w-0 text-[14px] font-bold leading-tight text-ink">{recipe.name}</span>
              <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">×{formatNum(count)}</span>
            </div>
            <div className="text-[11.5px] font-semibold text-[#593b8b]">{SCROLL_KIND_LABEL[recipe.kind] ?? recipe.kind}</div>
            {/* How often the brush still slips for you (data/skills/failure.ts), until it is clean. */}
            {houseOk && skillOk && failChance("scribe", scribingProg.level, recipe.reqSkillLevel, workshopBuildingLevel) * failMult > 0 && (
              <div className="fail-line text-[11.5px] font-semibold tabular-nums">
                {FAIL_RULES.scribe!.verb} {Math.max(1, Math.round(failChance("scribe", scribingProg.level, recipe.reqSkillLevel, workshopBuildingLevel) * failMult * 100))}% · {FAIL_RULES.scribe!.sure} at Lv.{sureLevel("scribe", recipe.reqSkillLevel)}
              </div>
            )}
            <ClampText>{recipe.desc}</ClampText>
          </div>
        </div>
        {recipe.kind === "companion" && recruited.length > 0 && count > 0 && (
          <ChoicePicker
            className="mt-2"
            label={`Companion for ${recipe.name}`}
            value={targetCompanionId}
            onChange={setTargetCompanionId}
            options={recruited.map((c) => ({
              value: c.id,
              label: `For ${c.name}`,
              sub: `Lv.${c.level}`,
              icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
            }))}
          />
        )}
        <div className="mt-2 flex items-center gap-2">
          <InputChips stones={recipe.costStones} stonesHave={stones} materials={recipe.materials} resources={resources} />
          {usable && count > 0 && (
            <Button
              variant="jade"
              size="sm"
              disabled={recipe.kind === "companion" && recruited.length === 0}
              onClick={() => onUseUtilityScroll(recipe.key, recipe.kind === "companion" ? targetCompanionId || recruited[0]?.id : undefined, useCount(recipe.key, count))}
            >
              {useLabel(recipe.key, count)}
            </Button>
          )}
          <KeepUpButton source="scroll" itemId={recipe.key} solid />
          {reason ? (
            <LockNote>{reason}</LockNote>
          ) : (
            <Button variant={canCraft ? "primary" : "ghost"} size="sm" disabled={!canCraft} onClick={() => onScribeScroll(recipe.key)}>
              {busy ? "Queue full" : "Scribe"}
            </Button>
          )}
        </div>
      </li>
    );
  };

  return (
    <div className="space-y-4">
      <CommissionsPanel commissions={commissions} deliverLabel="Deliver" onDeliver={onFulfillCommission} onDeliverAll={onDeliverAll} />

      <Panel>
        <ScrollHeader title="Talismans" meta={status} right={<SkillLink skill="scribing" xp={skillXp.scribing ?? 0} />} />
        {toolbar}
        <Stagger as="ul" className="mt-1 divide-y divide-[color:var(--hairline)]">
          {now.map(row)}
        </Stagger>
        <LaterFold items={later} render={row} />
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
  onOpenCompanionChat?: (companionId: string) => void;
}

export const CompendiumAndSamsaraPanel: React.FC<CompendiumPanelProps> = ({
  game,
  initialCategory,
  categories,
  onOpenCompanionChat,
}) => (
  <LoreArchiveView
    game={game}
    initialCategory={initialCategory}
    categories={categories}
    onOpenCompanionChat={onOpenCompanionChat}
  />
);
