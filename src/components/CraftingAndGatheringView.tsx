import React, { useState } from "react";
import {
  Pickaxe,
  Trees,
  Crosshair,
  Hammer,
  ScrollText,
  Sparkles,
  Shield,
  Sword,
  Gem,
  Trash2,
  ArrowUpCircle,
  BookOpenCheck,
  RefreshCw,
  Users,
  Square,
  Play,
  Lock,
} from "lucide-react";
import {
  FORGE_RECIPES,
  GATHERING_NODES,
  RARITY_STYLE,
  RESOURCES,
  RESOURCE_LIST,
  SCROLL_RECIPES,
  STEWARD_STATIONS,
  TOTAL_COMPENDIUM_TARGETS,
  getCompendiumMilestones,
  getEffectiveGearStats,
  getGearSalvageEssence,
  getIdleSkillProgress,
} from "../data/craftingData";
import { ActiveBondCommission } from "../data/storyQuests";
import {
  ActiveIdleTask,
  Companion,
  EquipSlot,
  GameState,
  GatheringSkillId,
  GearInstance,
  IdleSkillId,
  ResourceKey,
  ScrollKey,
  StewardStationId,
} from "../types/game";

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
  const [skillTab, setSkillTab] = useState<GatheringSkillId>("mining");

  const miningProg = getIdleSkillProgress(skillXp.mining ?? 0);
  const loggingProg = getIdleSkillProgress(skillXp.logging ?? 0);
  const huntingProg = getIdleSkillProgress(skillXp.hunting ?? 0);

  const currentProg =
    skillTab === "mining"
      ? miningProg
      : skillTab === "logging"
      ? loggingProg
      : huntingProg;

  const activeNode = activeTask
    ? GATHERING_NODES.find((n) => n.id === activeTask.nodeId) ?? null
    : null;
  const effectiveDuration = activeNode
    ? Math.max(800, Math.round(activeNode.durationMs / gatherSpeedMult))
    : 1000;
  const taskPct =
    activeTask && activeNode
      ? Math.min(100, (activeTask.progressMs / effectiveDuration) * 100)
      : 0;

  const nodes = GATHERING_NODES.filter((n) => n.skill === skillTab);

  const availableStewardPool = companions.filter(
    (c) =>
      c.recruited &&
      !c.staysInDomain &&
      !partyIds.includes(c.id) &&
      !activeMissionCompanionIds.includes(c.id)
  );

  return (
    <div className="space-y-4">
      {/* Active Gathering Runner Banner */}
      <section className="rounded-xl border border-[#c9b99c] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3
              className="text-sm font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Active Idle Gathering
            </h3>
            <p className="text-xs text-[#5c5243]">
              {activeNode
                ? `Harvesting ${activeNode.name} · Speed ${(gatherSpeedMult * 100).toFixed(0)}%`
                : "Mine ore, chop timber, or hunt beasts continuously (even offline) to fuel the Artifact Forge & Scribe Workshop."}
            </p>
          </div>
          {activeNode && (
            <button
              type="button"
              onClick={onStopGather}
              className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3 py-1.5 text-xs font-semibold text-[#851c29] hover:bg-[#f5d5dc]"
            >
              <Square className="h-3 w-3 fill-current" />
              <span>Stop</span>
            </button>
          )}
        </div>

        <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-[#d5c7ad] bg-[#dfd5be]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] via-[#2b9e74] to-[#a46a10] transition-all duration-300"
            style={{ width: `${taskPct}%` }}
          />
        </div>
      </section>

      {/* Gathering Skill Switcher */}
      <div className="grid grid-cols-3 gap-2">
        {[
          {
            id: "mining" as GatheringSkillId,
            label: "Spirit Mining",
            icon: Pickaxe,
            lvl: miningProg.level,
            accent: "text-[#4a6c7a]",
          },
          {
            id: "logging" as GatheringSkillId,
            label: "Spirit Logging",
            icon: Trees,
            lvl: loggingProg.level,
            accent: "text-[#1b7a58]",
          },
          {
            id: "hunting" as GatheringSkillId,
            label: "Beast Hunting",
            icon: Crosshair,
            lvl: huntingProg.level,
            accent: "text-[#9e2433]",
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = skillTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSkillTab(item.id)}
              className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-left transition-colors ${
                active
                  ? "border-[#a46a10] bg-[#faf5ea] shadow-sm"
                  : "border-[#d5c7ad] bg-[#f1e9d7] hover:bg-[#faf5ea]"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <Icon className={`h-4 w-4 shrink-0 ${item.accent}`} />
                <span className="truncate text-xs font-semibold text-[#221d18]">
                  {item.label}
                </span>
              </div>
              <span className="shrink-0 font-mono text-xs font-semibold text-[#a46a10]">
                Lv.{item.lvl}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Skill XP Progress & Nodes */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#221d18]">
            Skill Mastery · Level {currentProg.level}
          </span>
          <span className="font-mono text-[11px] tabular-nums text-[#5c5243]">
            XP {currentProg.currentXp} / {currentProg.nextXp}
          </span>
        </div>
        <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-[#dfd5be]">
          <div
            className="h-full rounded-full bg-[#a46a10] transition-all duration-300"
            style={{ width: `${currentProg.pct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {nodes.map((node) => {
            const unlocked = currentProg.level >= node.reqLevel;
            const running = activeTask?.nodeId === node.id;
            const cycleSec = (
              Math.max(800, node.durationMs / gatherSpeedMult) / 1000
            ).toFixed(1);
            const pRes = RESOURCES[node.primaryDrop.key];
            const bRes = node.bonusDrop ? RESOURCES[node.bonusDrop.key] : null;

            return (
              <div
                key={node.id}
                className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                  running
                    ? "border-[#1b7a58] bg-[#e4f2eb]"
                    : unlocked
                    ? "border-[#d5c7ad] bg-[#f1e9d7]"
                    : "border-[#dfd5be] bg-[#ede4d1] opacity-75"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-[#221d18]">
                      {node.name}
                    </h4>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-[#a46a10]">
                      Lv.{node.reqLevel} · {cycleSec}s
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#5c5243]">{node.desc}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded border border-[#c9b99c] bg-[#faf5ea] px-2 py-0.5 font-medium text-[#221d18]">
                      {node.primaryDrop.min}-{node.primaryDrop.max}x {pRes.name}
                    </span>
                    {bRes && node.bonusDrop && (
                      <span className="rounded border border-[#c9b99c] bg-[#faf5ea] px-2 py-0.5 font-medium text-[#593b8b]">
                        {Math.round(node.bonusDrop.chance * 100)}% {bRes.name}
                      </span>
                    )}
                    <span className="font-mono text-[#1b7a58]">+{node.xp} XP</span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!unlocked || running}
                  onClick={() => onStartGather(node.id)}
                  className={`mt-3 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    running
                      ? "border-[#1b7a58] bg-[#1b7a58] text-white"
                      : unlocked
                      ? "border-[#221d18] bg-[#221d18] text-[#faf5ea] hover:bg-[#3a3128]"
                      : "cursor-not-allowed border-[#c9b99c] bg-[#e7dcc4] text-[#736654]"
                  }`}
                >
                  {running ? (
                    <span>Gathering Active...</span>
                  ) : unlocked ? (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Start Gathering</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      <span>Requires Skill Lv.{node.reqLevel}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sect Stewards (Companion Idle Automation) */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4">
        <div className="mb-2 flex items-center gap-2">
          <Users className="h-4 w-4 text-[#a46a10]" />
          <h4
            className="text-sm font-semibold text-[#221d18]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Sect Stewards (Idle Companion Workers)
          </h4>
        </div>
        <p className="mb-3 text-xs text-[#5c5243]">
          Station idle recruited companions (not in your Raid Party or Training) to automate your garden, gather extra materials, or boost workshop quality.
        </p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {STEWARD_STATIONS.map((station) => {
            const assignedId = stewards[station.id] ?? "";
            const assignedComp = companions.find((c) => c.id === assignedId) ?? null;
            const selectable = companions.filter(
              (c) =>
                c.id === assignedId ||
                (availableStewardPool.some((p) => p.id === c.id) &&
                  !Object.entries(stewards).some(
                    ([k, v]) => k !== station.id && v === c.id
                  ))
            );

            return (
              <div
                key={station.id}
                className="rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#221d18]">
                    {station.name}
                  </span>
                  <span className="rounded bg-[#faf5ea] px-1.5 py-0.5 text-[10px] font-semibold text-[#1b7a58]">
                    {station.roleLabel}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#5c5243]">{station.desc}</p>

                <select
                  value={assignedId}
                  onChange={(e) =>
                    onAssignSteward(
                      station.id,
                      e.target.value ? e.target.value : null
                    )
                  }
                  className="mt-2.5 min-h-[38px] w-full rounded-lg border border-[#c9b99c] bg-[#faf5ea] px-2.5 text-xs font-medium text-[#221d18] focus:border-[#a46a10] focus:outline-none"
                >
                  <option value="">-- Unassigned --</option>
                  {selectable.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (Lv.{c.level} {c.combatRole})
                    </option>
                  ))}
                </select>
                {assignedComp && (
                  <p className="mt-1 text-[11px] font-medium text-[#1b7a58]">
                    {assignedComp.name} is tending this post.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Resource Stockpile */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4">
        <h4
          className="text-sm font-semibold text-[#221d18]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Material Satchel
        </h4>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {RESOURCE_LIST.map((res) => {
            const count = resources[res.key] ?? 0;
            return (
              <div
                key={res.key}
                className="flex items-center justify-between gap-2 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-2.5 py-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="truncate font-semibold text-[#221d18]">
                    {res.name}
                  </div>
                  <div className="text-[10px] text-[#5c5243]">
                    {res.category} · T{res.tier}
                  </div>
                </div>
                <span className="shrink-0 font-mono font-bold tabular-nums text-[#a46a10]">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

interface ForgePanelProps {
  /** True while this station already has a timed job running. */
  busy?: boolean;
  stones: number;
  forgeBuildingLevel: number;
  skillXp: Record<IdleSkillId, number>;
  resources: Record<ResourceKey, number>;
  inventoryGear: GearInstance[];
  protagonistGear: Partial<Record<EquipSlot, string>>;
  companionGear: Record<string, Partial<Record<EquipSlot, string>>>;
  companions: Companion[];
  protagonistName: string;
  stewardActive: boolean;
  commissions?: ActiveBondCommission[];
  onFulfillCommission?: (companionId: string) => void;
  onUpgradeForgeHouse: () => void;
  onForgeItem: (recipeId: string) => void;
  onEquipProtagonist: (slot: EquipSlot, uid: string | null) => void;
  onEquipCompanion: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  onTemperGear: (uid: string) => void;
  onSalvageGear: (uid: string) => void;
}

export const ForgePanel: React.FC<ForgePanelProps> = ({
  busy = false,
  stones,
  forgeBuildingLevel,
  skillXp,
  resources,
  inventoryGear,
  protagonistGear,
  companionGear,
  companions,
  protagonistName,
  stewardActive,
  commissions = [],
  onFulfillCommission,
  onForgeItem,
  onEquipProtagonist,
  onEquipCompanion,
  onTemperGear,
  onSalvageGear,
}) => {
  const [slotFilter, setSlotFilter] = useState<"all" | EquipSlot>("all");
  const [equipTarget, setEquipTarget] = useState<string>("protagonist");

  const forgingProg = getIdleSkillProgress(skillXp.forging ?? 0);
  const recruitedCompanions = companions.filter(
    (c) => c.recruited && !c.staysInDomain
  );

  // Track which item UIDs are equipped by whom
  const equippedByMap = new Map<string, string>();
  (["weapon", "armor", "treasure"] as EquipSlot[]).forEach((s) => {
    const uid = protagonistGear[s];
    if (uid) equippedByMap.set(uid, protagonistName);
  });
  companions.forEach((c) => {
    const cg = companionGear[c.id];
    if (!cg) return;
    (["weapon", "armor", "treasure"] as EquipSlot[]).forEach((s) => {
      const uid = cg[s];
      if (uid) equippedByMap.set(uid, c.name);
    });
  });

  const targetSlots: Partial<Record<EquipSlot, string>> =
    equipTarget === "protagonist"
      ? protagonistGear
      : companionGear[equipTarget] ?? {};

  const filteredRecipes = FORGE_RECIPES.filter(
    (r) => slotFilter === "all" || r.slot === slotFilter
  );

  const slotIcon = (slot: EquipSlot) =>
    slot === "weapon" ? Sword : slot === "armor" ? Shield : Gem;

  return (
    <div className="space-y-4">
      {/* Forge Hall Banner */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Hammer className="h-5 w-5 text-[#a46a10]" />
            <div>
              <h3
                className="text-sm font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Celestial Artifact Forge (House Lv.{forgeBuildingLevel})
              </h3>
              <p className="text-xs text-[#5c5243]">
                Forging Skill Lv.{forgingProg.level} ({forgingProg.currentXp}/
                {forgingProg.nextXp} XP) · Refining Essence:{" "}
                <span className="font-mono font-semibold text-[#a46a10]">
                  {resources.refining_essence ?? 0}
                </span>
                {stewardActive ? " · Steward +Quality Active" : ""}
              </p>
            </div>
          </div>
          <span className="rounded border border-[#c9b99c] bg-[#f1e9d7] px-2.5 py-1 text-[11px] font-semibold text-[#5c5243]">
            Upgrade the Forge (Upgrades tab) for Tiers 2–5
          </span>
        </div>
        <p className="mt-2 text-xs text-[#5c5243]">
          <strong className="text-[#a46a10]">Why forge:</strong> Forged swords, armor, and relics equip to you or companions for permanent Combat Power, Crit Chance, and Qi/s.
        </p>

        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#dfd5be]">
          <div
            className="h-full rounded-full bg-[#a46a10] transition-all duration-300"
            style={{ width: `${forgingProg.pct}%` }}
          />
        </div>
      </section>

      {commissions.length > 0 && (
        <section className="rounded-xl border border-[#d8c08a] bg-[#f9efdc] p-3.5 shadow-sm">
          <div className="text-xs font-semibold text-[#a46a10]">
            Companion Forge Commissions ({commissions.length})
          </div>
          <div className="mt-2 space-y-2">
            {commissions.map((cm) => (
              <div
                key={cm.companionId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#d5c7ad] bg-[#faf5ea] px-3 py-2"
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
                {onFulfillCommission && (
                  <button
                    type="button"
                    disabled={!cm.canComplete}
                    onClick={() => onFulfillCommission(cm.companionId)}
                    className="min-h-[34px] shrink-0 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {cm.canComplete ? "Fulfill & Deliver" : "Pending"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Active Loadout Paper-Doll Switcher */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4
            className="text-sm font-semibold text-[#221d18]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Equipped Gear Loadout
          </h4>
          <select
            value={equipTarget}
            onChange={(e) => setEquipTarget(e.target.value)}
            className="min-h-[36px] rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 text-xs font-semibold text-[#221d18]"
          >
            <option value="protagonist">Protagonist: {protagonistName}</option>
            {recruitedCompanions.map((c) => (
              <option key={c.id} value={c.id}>
                Companion: {c.name} ({c.combatRole})
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {(["weapon", "armor", "treasure"] as EquipSlot[]).map((slot) => {
            const Icon = slotIcon(slot);
            const uid = targetSlots[slot];
            const item = uid ? inventoryGear.find((g) => g.uid === uid) ?? null : null;
            const eff = item ? getEffectiveGearStats(item) : null;
            const rStyle = item ? RARITY_STYLE[item.rarity] : null;

            return (
              <div
                key={slot}
                className="flex flex-col justify-between rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 text-[11px] font-semibold uppercase tracking-wide text-[#5c5243]">
                    <span className="flex items-center gap-1">
                      <Icon className="h-3.5 w-3.5 text-[#a46a10]" />
                      {slot}
                    </span>
                    {item && rStyle && (
                      <span
                        className={`rounded border px-1.5 py-0.5 text-[10px] ${rStyle.badge}`}
                      >
                        {item.rarity}
                        {item.temperLevel > 0 ? ` +${item.temperLevel}` : ""}
                      </span>
                    )}
                  </div>
                  {item && eff ? (
                    <div className="mt-1.5">
                      <div className="text-xs font-semibold text-[#221d18]">
                        {item.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[#1b7a58]">
                        +{eff.power} Pwr · +{eff.qiPerSecBonus} Qi/s
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs italic text-[#736654]">Empty slot</p>
                  )}
                </div>
                {item && (
                  <button
                    type="button"
                    onClick={() =>
                      equipTarget === "protagonist"
                        ? onEquipProtagonist(slot, null)
                        : onEquipCompanion(equipTarget, slot, null)
                    }
                    className="mt-2 rounded border border-[#c9b99c] bg-[#faf5ea] px-2 py-1 text-[11px] font-semibold text-[#5c5243] hover:text-[#221d18]"
                  >
                    Unequip
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Forge Recipes */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4
            className="text-sm font-semibold text-[#221d18]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Forge Blueprints
          </h4>
          <div className="flex gap-1">
            {(["all", "weapon", "armor", "treasure"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setSlotFilter(f)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold capitalize ${
                  slotFilter === f
                    ? "border-[#a46a10] bg-[#a46a10] text-white"
                    : "border-[#c9b99c] bg-[#f1e9d7] text-[#5c5243]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filteredRecipes.map((recipe) => {
            const houseOk = forgeBuildingLevel >= recipe.minForgeLevel;
            const skillOk = forgingProg.level >= recipe.reqSkillLevel;
            const matsOk = Object.entries(recipe.materials).every(
              ([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0)
            );
            const stonesOk = stones >= recipe.costStones;
            const canCraft = houseOk && skillOk && matsOk && stonesOk && !busy;

            return (
              <div
                key={recipe.id}
                className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                  houseOk && skillOk
                    ? "border-[#dcd0b6] bg-[#f1e9d7]"
                    : "border-[#e2d6be] bg-[#ede4d1] opacity-75"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-[#221d18]">
                        {recipe.name}
                      </span>
                      <div className="text-[11px] capitalize text-[#a46a10]">
                        Tier {recipe.tier} {recipe.slot} · Base +{recipe.baseStats.power} Pwr
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#1b7a58]">
                      +{recipe.xp} XP
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#5c5243]">{recipe.desc}</p>

                  <div className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono font-semibold ${
                        stonesOk
                          ? "border-[#c9b99c] bg-[#faf5ea] text-[#a46a10]"
                          : "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
                      }`}
                    >
                      {recipe.costStones} Stones
                    </span>
                    {Object.entries(recipe.materials).map(([k, amt]) => {
                      const have = resources[k as ResourceKey] ?? 0;
                      const ok = have >= (amt ?? 0);
                      return (
                        <span
                          key={k}
                          className={`rounded border px-1.5 py-0.5 font-mono ${
                            ok
                              ? "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
                              : "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
                          }`}
                        >
                          {RESOURCES[k as ResourceKey].name} {have}/{amt}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!canCraft}
                  onClick={() => onForgeItem(recipe.id)}
                  className="mt-3 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Hammer className="h-3.5 w-3.5" />
                  <span>
                    {busy
                      ? "Forge busy"
                      : !houseOk
                      ? `Needs Forge Hall Lv.${recipe.minForgeLevel}`
                      : !skillOk
                      ? `Needs Forging Lv.${recipe.reqSkillLevel}`
                      : "Forge Artifact"}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Armory Inventory Vault */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4">
        <div className="flex items-center justify-between gap-2">
          <h4
            className="text-sm font-semibold text-[#221d18]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Armory Vault ({inventoryGear.length} Items)
          </h4>
          <span className="text-[11px] text-[#5c5243]">
            Equipping onto: <strong className="text-[#221d18]">{equipTarget === "protagonist" ? protagonistName : companions.find((c) => c.id === equipTarget)?.name}</strong>
          </span>
        </div>

        {inventoryGear.length === 0 ? (
          <p className="mt-2.5 text-xs text-[#5c5243]">
            No forged weapons or relics yet. Gather ores &amp; timber to forge your first spirit gear above!
          </p>
        ) : (
          <div className="dao-scroll mt-3 grid max-h-[340px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
            {inventoryGear.map((item) => {
              const eff = getEffectiveGearStats(item);
              const rStyle = RARITY_STYLE[item.rarity];
              const equippedHolder = equippedByMap.get(item.uid);
              const temperCostEssence = (item.temperLevel + 1) * 2;
              const temperCostStones = (item.temperLevel + 1) * 25;
              const canTemper =
                item.temperLevel < 10 &&
                (resources.refining_essence ?? 0) >= temperCostEssence &&
                stones >= temperCostStones;
              const salvageYield = getGearSalvageEssence(item);

              return (
                <div
                  key={item.uid}
                  className="flex flex-col justify-between rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-semibold text-[#221d18]">
                          {item.name}
                          {item.temperLevel > 0 ? ` +${item.temperLevel}` : ""}
                        </div>
                        <div className="text-[10px] capitalize text-[#5c5243]">
                          T{item.tier} {item.slot}
                          {equippedHolder ? ` · Equipped: ${equippedHolder}` : ""}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${rStyle.badge}`}
                      >
                        {item.rarity}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-[#1b7a58]">
                      +{eff.power} Pwr · +{eff.qiPerSecBonus} Qi/s
                      {eff.breakBonus > 0 ? ` · +${eff.breakBonus}% Brk` : ""}
                      {eff.spoilsPct > 0 ? ` · +${eff.spoilsPct}% Spoils` : ""}
                    </p>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        equipTarget === "protagonist"
                          ? onEquipProtagonist(item.slot, item.uid)
                          : onEquipCompanion(equipTarget, item.slot, item.uid)
                      }
                      className="flex-1 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#156146]"
                    >
                      Equip
                    </button>
                    <button
                      type="button"
                      disabled={!canTemper}
                      onClick={() => onTemperGear(item.uid)}
                      title={`Temper to +${item.temperLevel + 1} (${temperCostEssence} Essence, ${temperCostStones} Stones)`}
                      className="flex items-center gap-1 rounded-lg border border-[#a46a10] bg-[#faf5ea] px-2 py-1.5 text-[11px] font-semibold text-[#a46a10] hover:bg-[#f9efdc] disabled:opacity-45"
                    >
                      <ArrowUpCircle className="h-3 w-3" />
                      <span>
                        {item.temperLevel >= 10 ? "Max" : `+1 (${temperCostEssence}E)`}
                      </span>
                    </button>
                    {!equippedHolder && (
                      <button
                        type="button"
                        onClick={() => onSalvageGear(item.uid)}
                        title={`Salvage for +${salvageYield} Refining Essence`}
                        className="flex items-center gap-1 rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-2 py-1.5 text-[11px] font-semibold text-[#851c29] hover:bg-[#f5d5dc]"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>+{salvageYield}E</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

interface ScrollsPanelProps {
  /** True while this station already has a timed job running. */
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
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ScrollText className="h-5 w-5 text-[#593b8b]" />
            <div>
              <h3
                className="text-sm font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Scribe &amp; Talisman Workshop (House Lv.{workshopBuildingLevel})
              </h3>
              <p className="text-xs text-[#5c5243]">
                Scribing Skill Lv.{scribingProg.level} ({scribingProg.currentXp}/
                {scribingProg.nextXp} XP) · Ink Save Chance:{" "}
                <span className="font-mono font-semibold text-[#593b8b]">
                  {workshopBuildingLevel * 5}%
                </span>
              </p>
            </div>
          </div>
          <span className="rounded border border-[#c9b99c] bg-[#f1e9d7] px-2.5 py-1 text-[11px] font-semibold text-[#5c5243]">
            Usable mid-battle in Expeditions
          </span>
        </div>
        <p className="mt-2 text-xs text-[#5c5243]">
          <strong className="text-[#593b8b]">Why scribe:</strong> Craft one-time Combat Wards &amp; Lightning Nukes for tough bosses, Wealth Talismans for Stones, or Manuals to level up companions.
        </p>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#dfd5be]">
          <div
            className="h-full rounded-full bg-[#593b8b] transition-all duration-300"
            style={{ width: `${scribingProg.pct}%` }}
          />
        </div>
      </section>

      {commissions.length > 0 && (
        <section className="rounded-xl border border-[#c8b5e3] bg-[#efe9f7] p-3.5 shadow-sm">
          <div className="text-xs font-semibold text-[#492f75]">
            Companion Scribe Commissions ({commissions.length})
          </div>
          <div className="mt-2 space-y-2">
            {commissions.map((cm) => (
              <div
                key={cm.companionId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#c8b5e3] bg-[#faf5ea] px-3 py-2"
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
                {onFulfillCommission && (
                  <button
                    type="button"
                    disabled={!cm.canComplete}
                    onClick={() => onFulfillCommission(cm.companionId)}
                    className="min-h-[34px] shrink-0 rounded-lg border border-[#593b8b] bg-[#593b8b] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#462c70] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {cm.canComplete ? "Deliver Scroll" : "Pending"}
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SCROLL_RECIPES.map((recipe) => {
          const houseOk = workshopBuildingLevel >= recipe.minWorkshopLevel;
          const skillOk = scribingProg.level >= recipe.reqSkillLevel;
          const matsOk = Object.entries(recipe.materials).every(
            ([k, amt]) => (resources[k as ResourceKey] ?? 0) >= (amt ?? 0)
          );
          const stonesOk = stones >= recipe.costStones;
          const canCraft = houseOk && skillOk && matsOk && stonesOk && !busy;
          const count = scrolls[recipe.key] ?? 0;

          return (
            <div
              key={recipe.key}
              className={`flex flex-col justify-between rounded-xl border p-4 ${
                houseOk && skillOk
                  ? "border-[#d5c7ad] bg-[#faf5ea]"
                  : "border-[#e2d6be] bg-[#ede4d1] opacity-75"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-semibold text-[#221d18]">
                      {recipe.name}
                    </h4>
                    <span className="text-[11px] font-semibold uppercase text-[#593b8b]">
                      {recipe.kind} Talisman
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#a46a10]">
                    Owned: {count}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5c5243]">
                  {recipe.desc}
                </p>

                <div className="mt-2 flex flex-wrap gap-1.5 text-[10px]">
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono font-semibold ${
                      stonesOk
                        ? "border-[#c9b99c] bg-[#f1e9d7] text-[#a46a10]"
                        : "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
                    }`}
                  >
                    {recipe.costStones} Stones
                  </span>
                  {Object.entries(recipe.materials).map(([k, amt]) => {
                    const have = resources[k as ResourceKey] ?? 0;
                    const ok = have >= (amt ?? 0);
                    return (
                      <span
                        key={k}
                        className={`rounded border px-1.5 py-0.5 font-mono ${
                          ok
                            ? "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
                            : "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
                        }`}
                      >
                        {RESOURCES[k as ResourceKey].name} {have}/{amt}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="mt-3 space-y-2">
                {recipe.kind === "companion" && recruited.length > 0 && count > 0 && (
                  <select
                    value={targetCompanionId}
                    onChange={(e) => setTargetCompanionId(e.target.value)}
                    className="min-h-[36px] w-full rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-2.5 text-xs font-medium text-[#221d18]"
                  >
                    {recruited.map((c) => (
                      <option key={c.id} value={c.id}>
                        Bestow upon: {c.name} (Lv.{c.level})
                      </option>
                    ))}
                  </select>
                )}

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={!canCraft}
                    onClick={() => onScribeScroll(recipe.key)}
                    className="flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#593b8b] bg-[#593b8b] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#462c70] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {busy
                        ? "Desk busy"
                        : !houseOk
                        ? `Workshop Lv.${recipe.minWorkshopLevel}`
                        : !skillOk
                        ? `Scribing Lv.${recipe.reqSkillLevel}`
                        : "Scribe"}
                    </span>
                  </button>

                  {recipe.kind !== "combat" && (
                    <button
                      type="button"
                      disabled={
                        count <= 0 ||
                        (recipe.kind === "companion" && recruited.length === 0)
                      }
                      onClick={() =>
                        onUseUtilityScroll(
                          recipe.key,
                          recipe.kind === "companion"
                            ? targetCompanionId || recruited[0]?.id
                            : undefined
                        )
                      }
                      className="min-h-[38px] rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      Use
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface CompendiumPanelProps {
  game: GameState;
  onTriggerSamsara: (heirloomUid?: string) => void;
}

export const CompendiumAndSamsaraPanel: React.FC<CompendiumPanelProps> = ({
  game,
  onTriggerSamsara,
}) => {
  const [heirloomUid, setHeirloomUid] = useState<string>(
    () => game.inventoryGear[0]?.uid ?? ""
  );
  const [showSamsara, setShowSamsara] = useState<boolean>(
    () => game.realmIndex >= 6 || game.samsaraCount > 0
  );
  const milestone = getCompendiumMilestones(game.discoveredIds.length);
  const canSamsara = game.realmIndex >= 7; // Soul Transformation or above

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5 text-[#1b7a58]" />
            <div>
              <h3
                className="text-sm font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Nine-Provinces Dao Compendium
              </h3>
              <p className="text-xs text-[#5c5243]">
                Discovered {game.discoveredIds.length}/{TOTAL_COMPENDIUM_TARGETS} entries ({milestone.pct}%) — every new resource, recipe, or grove permanently boosts Power &amp; Qi.
              </p>
            </div>
          </div>
          <div className="text-right font-mono text-xs font-semibold text-[#1b7a58]">
            +{Math.round((milestone.powerMult - 1) * 100)}% All Power &amp; Qi · +
            {Math.round(milestone.gatherSpeedBonus * 100)}% Gather
          </div>
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full border border-[#d5c7ad] bg-[#dfd5be]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] to-[#a46a10] transition-all duration-300"
            style={{ width: `${milestone.pct}%` }}
          />
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2 text-center text-[11px]">
          {[25, 50, 75, 100].map((mark) => {
            const reached = milestone.pct >= mark;
            return (
              <div
                key={mark}
                className={`rounded-lg border px-2 py-1.5 font-semibold ${
                  reached
                    ? "border-[#1b7a58] bg-[#e4f2eb] text-[#145c42]"
                    : "border-[#dcd0b6] bg-[#f1e9d7] text-[#5c5243]"
                }`}
              >
                {mark}% · +6% Pwr/Qi
              </div>
            );
          })}
        </div>
      </section>

      {/* Samsara Reincarnation Prestige (tucked for early-game clarity) */}
      <section className="rounded-xl border border-[#b69a68] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5 text-[#9e2433]" />
            <div>
              <h3
                className="text-sm font-semibold text-[#9e2433]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Samsara Wheel · Late-Game Reincarnation
              </h3>
              <p className="text-xs text-[#5c5243]">
                Cycle {game.samsaraCount + 1} · Permanent Dao Marks:{" "}
                <strong className="font-mono text-[#a46a10]">{game.daoMarks}</strong>
                {!showSamsara && " · Unlocks at Soul Transformation (Realm 8)"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowSamsara((prev) => !prev)}
            className="rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 py-1.5 text-xs font-semibold text-[#221d18] hover:border-[#a46a10]"
          >
            {showSamsara ? "Hide Details" : "Preview Endgame Prestige"}
          </button>
        </div>

        {showSamsara && (
          <div className="mt-3 border-t border-[#e4dac4] pt-3">
            <p className="text-xs leading-relaxed text-[#5c5243]">
              Upon reaching <strong className="text-[#221d18]">Soul Transformation (Realm 8)</strong> or beyond, you may turn the Samsara Wheel—restarting your realm &amp; sect courtyard while permanently keeping your <strong className="text-[#a46a10]">Dao Marks (+20% Qi, +15% Power per mark), Skill XP, Compendium, &amp; 1 Heirloom Artifact</strong>.
            </p>

            {game.inventoryGear.length > 0 && (
              <div className="mt-3">
                <label className="mb-1 block text-xs font-semibold text-[#221d18]">
                  Select 1 Heirloom Artifact to Carry Over:
                </label>
                <select
                  value={heirloomUid}
                  onChange={(e) => setHeirloomUid(e.target.value)}
                  className="min-h-[38px] w-full rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 text-xs text-[#221d18]"
                >
                  {game.inventoryGear.map((g) => (
                    <option key={g.uid} value={g.uid}>
                      {g.name} ({g.rarity}
                      {g.temperLevel > 0 ? ` +${g.temperLevel}` : ""})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="button"
              disabled={!canSamsara}
              onClick={() => onTriggerSamsara(heirloomUid || undefined)}
              className="mt-3 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#9e2433] bg-[#9e2433] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7d1b27] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RefreshCw className="h-4 w-4" />
              <span>
                {canSamsara
                  ? `Enter Samsara Cycle ${game.samsaraCount + 2} (+${Math.max(1, game.realmIndex - 6)} Dao Marks)`
                  : "Unlocks at Soul Transformation (Realm 8)"}
              </span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
