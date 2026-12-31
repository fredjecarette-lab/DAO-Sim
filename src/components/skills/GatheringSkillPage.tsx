// A gathering skill: locations (idle action + live minigame), tools, overseer.

import { WorkCompany } from "./WorkCompany";
import { mateCraft, workmate } from "../../game/workTogether";
import { mateWorkPoses } from "../../data/workPoses";
import { rosterPortrait } from "../../data/companionIllustrations";
import { smallArt } from "../../utils/smallArt";
import { useSleek } from "../../utils/uiStyle";
import { SmoothCollapse } from "../ui/SmoothCollapse";
import { scrollToWork } from "../../utils/scrollToWork";
import { useGameNav } from "../shell/navContext";
import React, { useEffect, useMemo, useState } from "react";
import { gatherNodeId } from "../../data/skills/state";
import type { GameState, GatheringNodeDef, GatheringSkillId, IdleSkillId, ResourceKey } from "../../types/game";
import { BUILDINGS, REALMS, calculateEconomyRates } from "../../data/gameData";
import { RESOURCES } from "../../data/craftingData";
import { BUILDING_SHORT_NAME } from "../../data/sectBuildings";
import { CROPS } from "../../data/gameData";
import { nodesForSkill, RARE_FIND } from "../../data/skills/nodes";
import { collectLifeBonuses, gatherSpeedBreakdown, skillOwnSpeedParts } from "../../data/skills/bonuses";
import { masteryTotals } from "../../data/skills/mastery";
import { masteryProgress } from "../../data/skills/xp";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { FORGED_TOOL_SPEED, TOOLS, getTool, toolSpeedOf, type ToolSkill } from "../../data/skills/tools";
import { OVERSEER_QUEUE_MAX, canUseNode, overseerQueue, overseerSpeed, overseerStock, overseerTarget, skillLevel } from "../../game/skillsEngine";
import type { OverseerQueueEntry } from "../../types/skills";
import { formatNum } from "../../utils/formatNum";
import { NewTag, OutgrownTag, xpLabel } from "./skillUi";
import { GazetteerStrip } from "../world/Gazetteer";
import { gazetteerReady } from "../../game/gazetteers";
import { isNewSince, useSeenLevel } from "../../utils/skillSeen";
import type { LifeSkillActions } from "../../hooks/useLifeSkillActions";
import { DaoImg } from "../DaoImg";
import { PlaceBanner } from "../world/parts";
import { GatheredHere } from "../world/GatheredHere";
import { artFor } from "../../data/artRegistry";
import { ZONES } from "../../data/martial/zones";
import { regionIndexOf } from "../../data/regions";
import { REGION_GATHERING } from "../../data/skills/secondSpots";
import { regionMastery, regionNotes } from "../../game/gatheringLore";
import { personalize } from "../../game/playerName";
import { AmountPicker, Button, ChoicePicker, FilterChips, FoldToggle, EmptyState, InkIcon, ItemIcon, Panel, ProgressBar, CycleBar, ScrollHeader, ArtSeal, Seal, Sheet, Stagger, cx } from "../ui";
import { itemRarity } from "../../data/itemRarity";
import { MetaLine, fmtSec } from "./skillUi";
import { ChevronDown, ChevronUp, Lock, X } from "lucide-react";
import { openItemInfo } from "../../utils/itemInfo";
import type { ItemKind } from "../ui";
import { GatherStage } from "./GatherStage";

export type GatherTab = "locations" | "tools" | "overseer";

interface Props {
  game: GameState;
  skill: GatheringSkillId;
  tab: GatherTab;
  actions: LifeSkillActions;
  onPlayLive: (skill: GatheringSkillId) => void;
  /** Open another skill (the Forge from Tools; another craft from a region's "Also in this region"). */
  onOpenSkill: (skill: IdleSkillId) => void;
  /** Your portrait, standing in the gathering scene until the painted poses exist. */
  heroPortrait?: string;
  /** Switch this skill's page to its Tools tab. */
  onShowTools?: () => void;
  /** "top": the tool in your hand and the scene at work (above the tabs, under the level, on every tab);
   *  "list": the regions and materials (the Materials tab). Left out: both. */
  part?: "top" | "list";
}

const pct = (n: number) => `${Math.round(n * 100)}%`;

/**
 * The tool in your hand and everything that speeds this craft up or doubles its finds, each source named
 * (playtest: "no way to know what tool is currently equipped"). Numbers come from the same functions the
 * engine uses (gatherSpeedBreakdown, collectLifeBonuses' trace, the economy's named sect parts).
 */
const EdgePanel: React.FC<{
  game: GameState;
  skill: GatheringSkillId;
  node: GatheringNodeDef | null;
  rates: ReturnType<typeof calculateEconomyRates>;
  onShowTools?: () => void;
}> = ({ game, skill, node, rates, onShowTools }) => {
  const [open, setOpen] = useState(false);
  const sp = gatherSpeedBreakdown(game, skill, node?.id ?? "", rates.gatherSpeedMult, rates.lifeBonuses);
  const tool = sp.tool;
  const lifeSpeed = new Map<string, number>();
  const lifeDouble = new Map<string, number>();
  collectLifeBonuses(game, Date.now(), (source, e) => {
    if (e?.gatherSpeed) lifeSpeed.set(source, (lifeSpeed.get(source) ?? 0) + e.gatherSpeed);
    if (e?.doubleDrop) lifeDouble.set(source, (lifeDouble.get(source) ?? 0) + e.doubleDrop);
  });
  const craft: { source: string; value: number }[] = [
    { source: tool ? tool.name : "Tool", value: sp.toolSpeed },
    { source: node ? `Mastery of ${node.name}` : "Spot mastery", value: sp.masterySpeed },
    ...skillOwnSpeedParts(game, skill).map((p) => {
      // Name the building and its level ("Spirit Vein Lv.2") instead of "Sect building".
      const bid = SKILL_DEFS[skill].buildingId;
      const b = p.source === "Sect building" && bid ? BUILDINGS.find((x) => x.id === bid) : undefined;
      return b ? { ...p, source: `${b.name} Lv.${game.buildings?.[bid!] ?? 0}` } : p;
    }),
    ...[...lifeSpeed].map(([source, value]) => ({ source, value })),
  ].filter((p) => Math.abs(p.value) >= 0.005);
  const sect = (rates.gatherSpeedParts ?? []).filter((p) => Math.abs(p.value) >= 0.005);
  const doubles: { source: string; value: number }[] = [
    { source: tool ? tool.name : "Tool", value: tool?.doubleChance ?? 0 },
    { source: node ? `Mastery of ${node.name}` : "Spot mastery", value: (sp.masteryLevel - 1) * SKILL_TUNING.masteryDoublePerLevel },
    { source: "Skill mastery perks", value: masteryTotals(game, skill).double },
    ...[...lifeDouble].map(([source, value]) => ({ source, value })),
  ].filter((p) => Math.abs(p.value) >= 0.005);
  const Line: React.FC<{ source: string; value: string }> = ({ source, value }) => (
    <li className="flex items-baseline justify-between gap-2 py-0.5 text-[12px]">
      <span className="min-w-0 truncate text-ink-2">{source}</span>
      <span className="shrink-0 font-semibold tabular-nums text-jade">{value}</span>
    </li>
  );
  return (
    <Panel padding="sm">
      <div className="flex items-center gap-3">
        {tool ? (
          <ItemIcon kind="tool" itemKey={tool.id} size={36} info />
        ) : (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-dashed border-ink-2/35 text-ink-3">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
        {/* Tap the line to see where the speed comes from. */}
        <button
          type="button"
          className="pressable min-w-0 flex-1 text-left"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Where your speed comes from"
        >
          <span className="block truncate text-[13.5px] font-bold leading-tight text-ink">{tool ? tool.name : "No tool in hand"}</span>
          <span className="flex items-center gap-1 text-[11.5px] tabular-nums text-ink-3">
            Speed ×{sp.mult.toFixed(2)} · {pct(sp.doubleChance)} double finds
            <InkIcon name="chevronRight" size={12} className={cx("shrink-0 transition-transform", open ? "-rotate-90" : "rotate-90")} />
          </span>
        </button>
        {onShowTools && (
          <Button variant="quiet" size="sm" onClick={onShowTools}>
            Tools ›
          </Button>
        )}
      </div>
      <SmoothCollapse open={Boolean(open)}>
      {open && (
        <div className="mt-2 space-y-2 border-t border-[color:var(--hairline)] pt-2">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">This craft</div>
            <ul>
              {craft.length ? craft.map((p) => <Line key={p.source} source={p.source} value={`+${pct(p.value)}`} />) : <Line source="Nothing yet" value="+0%" />}
            </ul>
          </div>
          {sect.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">
                All gathering (×{rates.gatherSpeedMult.toFixed(2)})
              </div>
              <ul>
                {sect.map((p) => (
                  <Line key={p.source} source={p.source} value={`+${pct(p.value)}`} />
                ))}
              </ul>
            </div>
          )}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">Double finds ({pct(sp.doubleChance)})</div>
            <ul>
              {doubles.length ? doubles.map((p) => <Line key={p.source} source={p.source} value={`+${pct(p.value)}`} />) : <Line source="Nothing yet" value="+0%" />}
            </ul>
          </div>
          {!node && <p className="text-[11px] leading-snug text-ink-3">Spot mastery adds on once you gather there</p>}
        </div>
      )}
      </SmoothCollapse>
    </Panel>
  );
};

/** A chip that opens the item's sheet when tapped (utils/itemInfo.ts). */
const tapInfo = (kind: ItemKind, key: string) => ({
  role: "button" as const,
  tabIndex: 0,
  onClick: (e: React.SyntheticEvent) => {
    e.stopPropagation();
    openItemInfo(kind, key);
  },
  onKeyDown: (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") openItemInfo(kind, key);
  },
});

/** Small drop icons with chances. */
const DropRow: React.FC<{ node: GatheringNodeDef }> = ({ node }) => {
  const items: { key: string; kind: "resource" | "crop" | "seed" | "stones"; label: string; chance: number }[] = [
    { key: node.primaryDrop.key, kind: "resource", label: RESOURCES[node.primaryDrop.key]?.name ?? node.primaryDrop.key, chance: 1 },
  ];
  if (node.bonusDrop) items.push({ key: node.bonusDrop.key, kind: "resource", label: RESOURCES[node.bonusDrop.key]?.name ?? "", chance: node.bonusDrop.chance });
  node.extraDrops?.forEach((d) => {
    if (d.kind === "stones") items.push({ key: "stones", kind: "stones", label: "Spirit Stones", chance: d.chance });
    else if (d.kind === "seed" || d.kind === "herb")
      items.push({ key: d.key as string, kind: d.kind === "seed" ? "seed" : "crop", label: `${CROPS[d.key as keyof typeof CROPS]?.name ?? d.key}${d.kind === "seed" ? " seed" : ""}`, chance: d.chance });
    else items.push({ key: d.key as string, kind: "resource", label: RESOURCES[d.key as ResourceKey]?.name ?? "", chance: d.chance });
  });
  const rare = RARE_FIND[node.skill].key;
  return (
    <div className="flex flex-wrap items-center gap-1">
      {items.map((it) => (
        <span
          key={`${it.kind}-${it.key}`}
          title={`${it.label} ${it.chance >= 1 ? "" : pct(it.chance)}`}
          {...(it.kind !== "stones" ? tapInfo(it.kind, it.key) : {})}
          className={cx(
            "inline-flex h-7 items-center gap-1 rounded-full border border-ink-2/20 bg-paper-4 pl-[3px] pr-2 text-[11px] font-semibold tabular-nums text-ink-2",
            it.kind !== "stones" && "pressable cursor-pointer"
          )}
        >
          {it.kind === "stones" ? (
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#f3dc9c,#b0832b)] text-[#5a3d0c]">
              <InkIcon name="stones" size={14} />
            </span>
          ) : (
            <ItemIcon kind={it.kind === "seed" ? "seed" : it.kind} itemKey={it.key} size={20} className="rounded-full" />
          )}
          <span className="sr-only">{it.label}</span>
          {it.chance >= 1 ? "" : pct(it.chance)}
        </span>
      ))}
      <span
        title={`Rare: ${RESOURCES[rare]?.name}`}
        {...tapInfo("resource", rare)}
        className="pressable inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-gold/40 bg-[#f6f3ec] pl-[3px] pr-2 text-[11px] font-semibold text-gold"
      >
        <ItemIcon kind="resource" itemKey={rare} size={20} className="rounded-full" />
        <span className="sr-only">{RESOURCES[rare]?.name}</span>
        rare
      </span>
    </div>
  );
};

/** A gathering spot is shown by what it yields (Cloudpeak Bamboo), with the place as a subtitle. */
const nodeItemName = (node: GatheringNodeDef) => RESOURCES[node.primaryDrop.key]?.name ?? node.name;

/** The hands-on minigame, named as the Sovereign would do it (was the game-ish "Play live"). */
const HANDS_ON_LABEL: Record<GatheringSkillId, string> = {
  mining: "Take up the pick",
  logging: "Take up the axe",
  foraging: "Search by hand",
  fishing: "Cast a line yourself",
  hunting: "Set the snares yourself",
};

/**
 * A region's Gatherer's notes: three pieces of its lore that open as you master its spots (every craft counts),
 * the way the Bestiary opens a creature's lore with kills.
 */
const GathererNotes: React.FC<{ game: GameState; zi: number }> = ({ game, zi }) => {
  const notes = regionNotes(game, zi);
  if (!notes.length) return null;
  const have = regionMastery(game, zi);
  const open = notes.filter((n) => n.open).length;
  return (
    <div className="mb-3 rounded-md border border-[color:var(--thread)] bg-paper-4/60 px-3 py-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Gatherer’s notes</span>
        <span className="text-[11px] tabular-nums text-ink-3">{open}/{notes.length}</span>
      </div>
      <ul className="mt-1 space-y-1.5">
        {notes.map(({ note, open: isOpen, need }, i) => (
          <li key={i} className="text-[12px] leading-snug">
            {isOpen ? (
              <>
                <span className="font-bold text-ink">{note.title}.</span> <span className="text-ink-2">{personalize(note.text)}</span>
              </>
            ) : (
              <span className="flex items-center gap-1.5 text-ink-3">
                <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                Region mastery {Math.min(have, need)}/{need}
              </span>
            )}
          </li>
        ))}
      </ul>
      {open < notes.length && <p className="sleek-hide mt-1.5 text-[11px] leading-snug text-ink-3">Any spot here, any craft, counts</p>}
    </div>
  );
};

export const GatheringSkillPage: React.FC<Props> = ({ game, skill, tab, actions, onPlayLive, onOpenSkill, heroPortrait, onShowTools, part }) => {
  const def = SKILL_DEFS[skill];
  // Re-sync the smooth progress bar with the game when the app comes back to the foreground.
  const [syncKey, setSyncKey] = useState(0);
  useEffect(() => {
    const onVis = () => document.visibilityState === "visible" && setSyncKey((k) => k + 1);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  const rates = useMemo(() => calculateEconomyRates(game), [game]);
  const nodes = nodesForSkill(skill);
  const level = skillLevel(game, skill);
  const seen = useSeenLevel(skill, level);
  const activeNode = nodes.find((n) => n.id === gatherNodeId(game.activeTask)) ?? null;
  const otherActive = game.activeTask && !activeNode ? (gatherNodeId(game.activeTask) ?? game.activeTask.kind) : null;
  // By region (with the paintings and lore) or one plain list of every material and when it opens.
  const [view, setView] = useState<"regions" | "list">(() => {
    try {
      return localStorage.getItem("dao_gather_view") === "list" ? "list" : "regions";
    } catch {
      return "regions";
    }
  });
  const chooseView = (v: "regions" | "list") => {
    setView(v);
    try {
      localStorage.setItem("dao_gather_view", v);
    } catch {
      /* a convenience only */
    }
  };
  const nav = useGameNav();
  const sleek = useSleek();
  const [openRegion, setOpenRegion] = useState<number>(() => {
    if (activeNode) return regionIndexOf(activeNode);
    return nodes.reduce((best, n) => (canUseNode(game, n) ? Math.max(best, regionIndexOf(n)) : best), 0);
  });

  // Tools are forged at the Artifact Forge (playtest: this opened Character › Life's Forging).
  if (part !== "top" && tab === "tools") return <ToolsTab game={game} skill={skill} actions={actions} onOpenForge={() => (nav ? nav.jump("sect", "forge") : onOpenSkill("forging"))} />;
  if (part !== "top" && tab === "overseer") return <OverseerTab game={game} skill={skill} actions={actions} />;

  const speedOf = (node: GatheringNodeDef) => gatherSpeedBreakdown(game, skill, node.id, rates.gatherSpeedMult, rates.lifeBonuses);
  // This craft's overseer: shown in the panel as their portrait, never in the scene (only the companion beside you
  // works there with you).
  const overseerSlot = game.lifeSkills.overseers?.[skill];
  const overseer = overseerSlot ? game.companions.find((c) => c.id === overseerSlot.companionId && c.recruited) ?? null : null;
  // The spot they work now (their queue's first one below its cap); resting, the last one they worked.
  const overseerNow = overseerSlot ? overseerTarget(game, skill) : null;
  const overseerResting = !!overseerSlot && !overseerNow;
  const overseerNode = overseerNow ?? (overseerSlot ? nodes.find((n) => n.id === overseerSlot.nodeId) ?? null : null);
  const active = activeNode ? speedOf(activeNode) : null;
  const activeMs = activeNode && active ? Math.max(600, activeNode.durationMs / active.mult) : 0;
  // Where the current action stands, read when the bar mounts (it then runs on its own).
  const elapsedMs = activeNode && game.activeTask ? game.activeTask.progressMs + Math.max(0, Date.now() - game.lastTickAt) : 0;

  // The fourteen regions of the world are the hunting grounds (one per realm of power): spot n of
  // every craft lies in hunting ground n, so each region's painting serves all the crafts.
  const regions = ZONES.map((zone, zi) => ({ zone, zi, list: nodes.filter((n) => regionIndexOf(n) === zi) })).filter((r) => r.list.length);
  const highestOpenRegion = regions.reduce((best, r) => (r.list.some((n) => canUseNode(game, n)) ? Math.max(best, r.zi) : best), 0);

  const renderNode = (node: GatheringNodeDef) => {
            const open = canUseNode(game, node);
            const sp = speedOf(node);
            const m = masteryProgress(game.lifeSkills.mastery[node.id] ?? 0);
            const isActive = activeNode?.id === node.id;
            const realmLocked = game.realmIndex < (node.reqRealm ?? 0);
            return (
              <li key={node.id} className={cx("py-3 first:pt-0 last:pb-0", !open && "opacity-70")}>
                <div className="flex items-start gap-3">
                  <ItemIcon kind="resource" itemKey={node.primaryDrop.key} size={46} info />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="min-w-0 text-[14px] font-bold leading-tight text-ink">{nodeItemName(node)}</span>
                      {isNewSince(node.reqLevel, seen, level) && !isActive && <NewTag />}
                      {open && <OutgrownTag level={level} req={node.reqLevel} />}
                      {node.hiddenSpot && !isActive && <span className="shrink-0 text-[11px] font-bold text-gold">Hidden</span>}
                      {isActive && <span className="shrink-0 text-[11px] font-bold text-vermilion">Active</span>}
                    </div>
                    <MetaLine parts={[`Lv.${node.reqLevel}`, fmtSec(node.durationMs / sp.mult), xpLabel(node.xp, level, node.reqLevel, node.skill)]} />
                    <p className="sleek-hide text-[11.5px] leading-snug text-ink-3">
                      <span className="font-semibold text-ink-2">{node.name}</span> · {node.desc}
                    </p>
                  </div>
                </div>
                <div className="mt-1.5">
                  <DropRow node={node} />
                </div>
                {open ? (
                  <div className="mt-2 flex items-center gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between text-[11px] text-ink-3">
                        <span>
                          Mastery {m.level}/{SKILL_TUNING.masteryMaxLevel}
                          {sp.doubleChance > 0 ? ` · ${pct(sp.doubleChance)} double` : ""}
                        </span>
                        {m.level < SKILL_TUNING.masteryMaxLevel && <span className="tabular-nums">{m.toNext} to next</span>}
                      </div>
                      <ProgressBar size="sm" tone="gold" value={m.pct / 100} label={`${node.name} mastery`} />
                    </div>
                    {isActive ? (
                      <Button variant="ghost" size="sm" onClick={actions.stopGather}>
                        Stop
                      </Button>
                    ) : (
                      <Button variant={sleek ? "ghost" : "primary"} size="sm" className={sleek ? "shrink-0 !text-vermilion" : undefined} onClick={() => {
                        actions.startGather(node.id);
                        scrollToWork();
                      }}>
                        Start
                      </Button>
                    )}
                  </div>
                ) : (
                  <p className="mt-1.5 flex items-center gap-1 text-[11.5px] font-semibold text-ink-3">
                    <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                    Needs {def.name} Lv.{node.reqLevel}
                    {realmLocked ? ` and ${REALMS[node.reqRealm ?? 0]?.name}` : ""}
                  </p>
                )}
              </li>
            );
  };

  // The companion working beside you (game/workTogether.ts) stands a step behind you in the scene.
  const mate = workmate(game, skill);
  const mateFigure = mate ? artFor("figures/companions", mate.id, "tile") : undefined;

  // The top block: the tool in your hand, then the scene at work (or the overseer working, or a hint).
  const top = (
    <>
      <EdgePanel game={game} skill={skill} node={activeNode} rates={rates} onShowTools={onShowTools} />
      {activeNode && active ? (
        <Panel animate>
          <GatherStage
            className="mb-3"
            game={game}
            node={activeNode}
            actionMs={activeMs}
            elapsedMs={elapsedMs}
            heroPortrait={heroPortrait}
            backdrop={artFor("zones", ZONES[regionIndexOf(activeNode)]?.id ?? "", "mid")}
            region={ZONES[regionIndexOf(activeNode)]?.id}
            worker={mate && mateFigure ? { figure: mateFigure, name: mate.name, poses: mateWorkPoses(mate.id, skill, "tile") } : undefined}
          />
          <div className="flex items-center gap-3">
            {/* The scene above shows what you gather; no icon repeating it here. */}
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">{def.verb}</div>
              <div className="truncate text-[15px] font-bold leading-tight text-ink">{nodeItemName(activeNode)}</div>
              <div className="truncate text-[11.5px] text-ink-3">
                at {activeNode.name}, {ZONES[regionIndexOf(activeNode)]?.name}
              </div>
              <div className="text-[11.5px] tabular-nums text-ink-3">
                {fmtSec(activeMs)} per action · Mastery {active.masteryLevel}/{SKILL_TUNING.masteryMaxLevel}
              </div>
            </div>
            {overseer && overseerNode && (
              <div className="flex w-[64px] shrink-0 flex-col items-center gap-0.5 text-center" title={`Overseer ${overseer.name} · ${nodeItemName(overseerNode)}`}>
                <DaoImg src={smallArt(rosterPortrait(overseer)) ?? rosterPortrait(overseer)} alt={overseer.name} className="h-10 w-10 rounded-full border border-gold object-cover object-top" />
                <span className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-ink-3">Overseer</span>
                <span className="w-full truncate text-[10.5px] leading-tight text-ink-2">{overseerResting ? "Resting" : nodeItemName(overseerNode)}</span>
              </div>
            )}
          </div>
          <CycleBar
            key={`${activeNode.id}_${Math.round(activeMs)}_${syncKey}`}
            className="mt-2.5"
            durationMs={activeMs}
            elapsedMs={elapsedMs}
            label={`${activeNode.name} progress`}
          />
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <Button variant="primary" onClick={() => onPlayLive(skill)}>
              {HANDS_ON_LABEL[skill] ?? "Work by hand"}
            </Button>
            <Button variant="ghost" onClick={actions.stopGather}>
              Stop
            </Button>
          </div>
        </Panel>
      ) : overseer && overseerNode && overseerSlot ? (
        // The overseer at work while you are not: their portrait, not a scene (the scene is yours and your companion's).
        <Panel animate>
          <div className="flex items-center gap-3">
            <DaoImg
              src={smallArt(rosterPortrait(overseer)) ?? rosterPortrait(overseer)}
              alt={overseer.name}
              className="h-[108px] w-[84px] shrink-0 rounded-lg border border-gold/60 object-cover object-top"
            />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Overseer</div>
              <div className="truncate text-[15px] font-bold leading-tight text-ink">{overseer.name}</div>
              <div className="truncate text-[11.5px] text-ink-3">
                {overseerResting ? "Resting · all stocked" : `${nodeItemName(overseerNode)} · ${overseerNode.name}`}
              </div>
              {!overseerResting && (
                <CycleBar
                  key={`${overseerNode.id}_${syncKey}`}
                  className="mt-2"
                  durationMs={Math.max(600, overseerNode.durationMs / (speedOf(overseerNode).mult * overseerSpeed(overseer.level)))}
                  elapsedMs={overseerSlot.progressMs}
                  label={`${overseer.name} at work`}
                />
              )}
            </div>
          </div>
          <p className="mt-2 text-[11.5px] leading-snug text-ink-3">
            {otherActive ? (otherActive === "hunt" ? "You are out hunting · " : otherActive === "walk" ? "You are on the Spirit Walk · " : "You are gathering elsewhere · ") : ""}Pick a material to join them or work alone
          </p>
        </Panel>
      ) : otherActive ? (
        // Idle here: no card, only a word when starting would end what you are doing elsewhere.
        <p className="px-1 text-[12px] leading-snug text-ink-2">
          {otherActive === "hunt"
            ? "Out hunting · starting here ends the hunt"
            : otherActive === "walk"
              ? "On the Spirit Walk · starting here ends the walk"
              : "Gathering elsewhere · starting here moves you"}
        </p>
      ) : null}
    </>
  );
  if (part === "top")
    return (
      <div className="space-y-4" data-work-top="">
        {top}
        <WorkCompany game={game} skill={skill} act={actions.talkAtWork} />
      </div>
    );

  return (
    <div className="space-y-4">
      {part !== "list" && <div className="space-y-4" data-work-top="">{top}</div>}

      <ScrollHeader
        title={view === "list" ? "All materials" : "Regions"}
        meta={`${nodes.filter((n) => canUseNode(game, n)).length}/${nodes.length} open`}
        className="mb-0 mt-1"
      />
      <FilterChips<"regions" | "list">
        label="Show materials"
        value={view}
        onChange={chooseView}
        options={[
          { id: "regions", label: "By region" },
          { id: "list", label: "All materials" },
        ]}
        className="mb-0"
      />
      {view === "list" && (
        <Panel padding="sm">
          <ul className="divide-y divide-[color:var(--hairline)]">
            {[...nodes]
              .sort((a, b) => a.reqLevel - b.reqLevel)
              .map((node, i, all) => {
                const open = canUseNode(game, node);
                const isActive = activeNode?.id === node.id;
                const realmLocked = game.realmIndex < (node.reqRealm ?? 0);
                const isNext = !open && all.findIndex((n) => !canUseNode(game, n)) === i;
                const sp = speedOf(node);
                return (
                  <li key={node.id} className={cx("flex items-center gap-3 py-2.5 first:pt-1 last:pb-1", !open && !isNext && "opacity-75")}>
                    <span className={cx("shrink-0", !open && "grayscale-[0.6]")}>
                      <ItemIcon kind="resource" itemKey={node.primaryDrop.key} size={40} info />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="min-w-0 truncate text-[13.5px] font-bold leading-tight text-ink">{nodeItemName(node)}</span>
                        {isActive && <span className="shrink-0 text-[11px] font-bold text-vermilion">Active</span>}
                        {node.hiddenSpot && !isActive && <span className="shrink-0 text-[11px] font-bold text-gold">Hidden</span>}
                        {isNext && !node.hiddenSpot && <span className="shrink-0 text-[11px] font-bold text-gold">Next</span>}
                        {open && <OutgrownTag level={level} req={node.reqLevel} />}
                      </div>
                      <div className="truncate text-[11.5px] leading-snug text-ink-3">
                        {node.name} · {ZONES[regionIndexOf(node)]?.name}
                      </div>
                      <div className="text-[11.5px] tabular-nums text-ink-3">
                        {fmtSec(node.durationMs / sp.mult)} · {xpLabel(node.xp, level, node.reqLevel, node.skill)}
                      </div>
                    </div>
                    {open ? (
                      isActive ? (
                        <Button variant="ghost" size="sm" onClick={actions.stopGather}>
                          Stop
                        </Button>
                      ) : (
                        <Button variant="primary" size="sm" onClick={() => {
                        actions.startGather(node.id);
                        scrollToWork();
                      }}>
                          Start
                        </Button>
                      )
                    ) : (
                      <span className="shrink-0 text-right text-[11.5px] font-semibold leading-tight text-ink-2">
                        Lv.{node.reqLevel}
                        {realmLocked && <span className="block text-[11px] font-medium text-vermilion">{REALMS[node.reqRealm ?? 0]?.name}</span>}
                      </span>
                    )}
                  </li>
                );
              })}
          </ul>
        </Panel>
      )}
      {view === "regions" && regions.map(({ zone, zi, list }) => {
        const open = list.some((n) => canUseNode(game, n));
        if (!open && zi > highestOpenRegion + 1) return null; // like the hunting grounds: only the next locked region shows
        const expanded = open && openRegion === zi;
        const here = list.some((n) => n.id === activeNode?.id);
        const minLv = Math.min(...list.map((n) => n.reqLevel));
        return (
          <Panel key={zone.id} padding="sm" className={cx(!open && "opacity-70")}>
            <button
              type="button"
              className="pressable flex w-full items-center gap-3 text-left"
              onClick={() => open && setOpenRegion(expanded ? -1 : zi)}
              aria-expanded={expanded}
              disabled={!open}
            >
              <Seal glyph={open ? String(zi + 1) : "鎖"} tone={here ? "vermilion" : open ? "ink" : "muted"} size={30} />
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[15.5px] leading-snug text-ink">{zone.name}</span>
                <span className="block text-[11.5px] leading-snug text-ink-3">
                  {open ? list.map((n) => nodeItemName(n)).join(" · ") : `${def.name} Lv.${minLv} · ${REALMS[zone.realmIndex]?.name ?? ""}`}
                </span>
              </span>
              {here && <span className="shrink-0 text-[11px] font-bold text-vermilion">Active</span>}
              {open && gazetteerReady(game, zi) && (
                <span className="gz-ready-dot h-2.5 w-2.5 shrink-0 rounded-full bg-gold" aria-label="A gazetteer chapter is ready to seal" />
              )}
              {open && <FoldToggle open={expanded} />}
            </button>
            <SmoothCollapse open={Boolean(expanded)}>
            {expanded && (
              <div className="mt-2">
                <PlaceBanner src={artFor("zones", zone.id, "mid")} className="mb-2.5 h-[64px] w-full" />
                {/* The region's gazetteer here too: its chapters ask for mastered spots as well as kills. */}
                <GazetteerStrip game={game} zi={zi} onClaim={actions.claimGazetteer} />
                <ul className="divide-y divide-[color:var(--hairline)]">{list.map(renderNode)}</ul>
                {/* The region's lore and notes after its spots: the Start buttons come first. */}
                <div className="mt-3">
                  {REGION_GATHERING[zi]?.lore && <p className="mb-2.5 text-[12px] italic leading-snug text-ink-2">{REGION_GATHERING[zi].lore}</p>}
                  <GathererNotes game={game} zi={zi} />
                </div>
                <GatheredHere zi={zi} exclude={skill} title="Also in this region" game={game} onOpenSkill={onOpenSkill} collapsible={sleek} />
              </div>
            )}
            </SmoothCollapse>
          </Panel>
        );
      })}
    </div>
  );
};

export const ToolsTab: React.FC<{ game: GameState; skill: ToolSkill; actions: LifeSkillActions; onOpenForge: () => void }> = ({
  game,
  skill,
  actions,
  onOpenForge,
}) => {
  const tools = TOOLS.filter((t) => t.skill === skill);
  const equipped = getTool(game.lifeSkills.equippedTools[skill]);
  const level = skillLevel(game, skill);
  return (
    <Panel animate>
      <ScrollHeader title="Tools" meta={equipped ? equipped.name : "None equipped"} />
      <p className="mb-2 text-[12px] leading-snug text-ink-3">
        {skill === "farming"
          ? "Forged at the Artifact Forge · a better hoe grows every crop faster · forged beats bought"
          : "Forged at the Artifact Forge · first two tiers sold in cities · forged beats bought"}
      </p>
      <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
        {tools.map((t) => {
          const owned = game.lifeSkills.toolsOwned.includes(t.id);
          const bought = owned && Boolean(game.lifeSkills.toolsBought?.includes(t.id));
          // Owned: what it gives in your hand; not yet owned: what a forged one gives.
          const sp = owned ? toolSpeedOf(game, t) : t.speed + FORGED_TOOL_SPEED;
          const isEq = equipped?.id === t.id;
          const canWield = level >= t.reqSkill;
          return (
            <li key={t.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <ItemIcon kind="tool" itemKey={t.id} size={44} marker={isEq ? <Seal glyph="裝" tone="jade" size={16} /> : undefined} info />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-bold text-ink">{t.name}</div>
                <div className="text-[11.5px] text-ink-3">
                  {skill === "farming" ? `+${pct(sp * 0.6)} growth` : `+${pct(sp)} speed`}
                  {t.doubleChance && skill !== "farming" ? ` · +${pct(t.doubleChance)} double` : ""} · wield Lv.{t.reqSkill}
                  {bought ? " · bought" : ""}
                </div>
              </div>
              {isEq ? (
                <span className="shrink-0 text-[11.5px] font-bold text-jade">Equipped</span>
              ) : owned ? (
                <Button variant="jade" size="sm" disabled={!canWield} onClick={() => actions.equipTool(t.id)}>
                  {canWield ? "Equip" : `Lv.${t.reqSkill}`}
                </Button>
              ) : (
                <Button variant="quiet" size="sm" onClick={onOpenForge}>
                  Forge ›
                </Button>
              )}
            </li>
          );
        })}
      </Stagger>
    </Panel>
  );
};

/** Caps offered at a tap on the wheel's sheet. */
const CAP_PICKS = [100, 500, 1000, 5000];
const CAP_MAX = 50_000;

/**
 * The overseer's spots in order (owner, Dec 2026: “set a queue and cap for an overseer instead of just a single
 * item”): each row its material, the stock now against its cap, the cap (the amount wheel) and ▲ ▼ ✕; the spot
 * worked now is marked, and a line says when every spot is stocked. Rules in game/skillsEngine.ts (overseerTarget).
 */
const OverseerQueueList: React.FC<{ game: GameState; skill: GatheringSkillId; nodes: GatheringNodeDef[]; actions: LifeSkillActions }> = ({
  game,
  skill,
  nodes,
  actions,
}) => {
  const queue = overseerQueue(game, skill);
  const target = overseerTarget(game, skill);
  const [capFor, setCapFor] = useState<string | null>(null);
  const set = (q: OverseerQueueEntry[]) => actions.setOverseerQueue(skill, q);
  const move = (i: number, d: -1 | 1) => {
    const q = [...queue];
    [q[i], q[i + d]] = [q[i + d], q[i]];
    set(q);
  };
  const free = nodes.filter((n) => !queue.some((e) => e.nodeId === n.id));
  // After a spot with no cap the rest are never reached.
  const openEnd = queue.findIndex((e) => e.cap == null);
  const editing = capFor ? queue.find((e) => e.nodeId === capFor) : undefined;
  const editNode = editing ? nodes.find((n) => n.id === editing.nodeId) : undefined;
  return (
    <div className="space-y-3">
      {!target && <div className="text-[12px] font-semibold text-jade">Resting · all stocked</div>}
      {target && !queue.some((e) => e.nodeId === target.id) && (
        <div className="text-[12px] font-semibold text-jade">Queue stocked · now {nodeItemName(target)}</div>
      )}
      <ol className="divide-y divide-[color:var(--hairline)]">
        {queue.map((e, i) => {
          const node = nodes.find((n) => n.id === e.nodeId);
          if (!node) return null;
          const stock = overseerStock(game, node);
          const now = target?.id === node.id;
          const unreached = openEnd >= 0 && i > openEnd;
          return (
            <li key={e.nodeId} className={cx("flex items-center gap-2 py-1.5 first:pt-0 last:pb-0", unreached && "opacity-75")}>
              <span
                className={cx("rarity-disc grid h-10 w-10 shrink-0 place-items-center overflow-hidden", now && "rarity-disc-now")}
                data-rarity={(itemRarity("resource", node.primaryDrop.key) ?? "common").toLowerCase()}
              >
                <ItemIcon kind="resource" itemKey={node.primaryDrop.key} size={28} bare />
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold leading-tight text-ink">{nodeItemName(node)}</div>
                <div className="truncate text-[11.5px] tabular-nums text-ink-3">
                  {formatNum(stock)} / {e.cap == null ? "∞" : formatNum(e.cap)}
                  {now && <span className="font-semibold text-gold"> · now</span>}
                  {unreached && " · not reached"}
                </div>
              </div>
              <Button variant="ghost" size="sm" className="min-w-[52px] !px-2 tabular-nums" aria-label={`Cap for ${nodeItemName(node)}`} onClick={() => setCapFor(e.nodeId)}>
                {e.cap == null ? "∞" : formatNum(e.cap)}
              </Button>
              <div className="flex shrink-0">
                <Button variant="quiet" size="sm" className="!w-10 !px-0 !text-ink-3" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="quiet" size="sm" className="!w-10 !px-0 !text-ink-3" aria-label="Move down" disabled={i === queue.length - 1} onClick={() => move(i, 1)}>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="quiet"
                  size="sm"
                  className="!w-10 !px-0 !text-ink-3"
                  aria-label={`Remove ${nodeItemName(node)}`}
                  disabled={queue.length <= 1}
                  onClick={() => set(queue.filter((_, j) => j !== i))}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </li>
          );
        })}
      </ol>
      {queue.length < OVERSEER_QUEUE_MAX && free.length > 0 && (
        <ChoicePicker
          key={queue.length}
          label="Add a spot"
          placeholder="Add a spot"
          value=""
          onChange={(id) => set([...queue, { nodeId: id }])}
          options={free.map((n) => ({
            value: n.id,
            label: nodeItemName(n),
            sub: n.name,
            icon: <ItemIcon kind="resource" itemKey={n.primaryDrop.key} size={36} />,
          }))}
        />
      )}
      <AmountPicker
        open={!!editing && !!editNode}
        onClose={() => setCapFor(null)}
        title="Keep in stock"
        leading={editNode ? <ItemIcon kind="resource" itemKey={editNode.primaryDrop.key} size={36} /> : undefined}
        subtitle={editNode ? `${nodeItemName(editNode)} · ${formatNum(overseerStock(game, editNode))} held` : undefined}
        max={CAP_MAX}
        initial={editing?.cap ?? 500}
        quick={CAP_PICKS}
        confirmLabel={(n) => `Cap ${n.toLocaleString("en-GB")}`}
        onConfirm={(n) => set(queue.map((e) => (e.nodeId === capFor ? { nodeId: e.nodeId, cap: n } : e)))}
        secondary={{ label: "No cap", onClick: () => set(queue.map((e) => (e.nodeId === capFor ? { nodeId: e.nodeId } : e))) }}
      />
    </div>
  );
};

const OverseerTab: React.FC<{ game: GameState; skill: GatheringSkillId; actions: LifeSkillActions }> = ({ game, skill, actions }) => {
  const slot = game.lifeSkills.overseers[skill];
  const comp = slot ? game.companions.find((c) => c.id === slot.companionId) : null;
  const nodes = nodesForSkill(skill).filter((n) => canUseNode(game, n));
  // Each in one place at a time: what else someone holds (another overseer post, a steward's, a hall, beside you).
  const postOf = (id: string): string | null => {
    const o = (Object.keys(game.lifeSkills.overseers) as GatheringSkillId[]).find((k) => k !== skill && game.lifeSkills.overseers[k]?.companionId === id);
    if (o) return `Overseer · ${SKILL_DEFS[o].name}`;
    const m = mateCraft(game, id);
    if (m) return `Beside you · ${SKILL_DEFS[m].name}`;
    if (Object.values(game.stewards).some((x) => x === id)) return "Steward";
    const hall = Object.entries(game.buildingMasters ?? {}).find(([, a]) => a?.companionId === id)?.[0];
    if (hall) return `Master · ${BUILDING_SHORT_NAME[hall] ?? BUILDINGS.find((b) => b.id === hall)?.name ?? hall}`;
    return null;
  };
  // Free first, then the fastest.
  const roster = game.companions
    .filter((c) => c.recruited && !c.staysInDomain && c.id !== comp?.id)
    .map((c) => ({ c, post: postOf(c.id), beside: !!mateCraft(game, c.id) }))
    .sort((a, b) => Number(!!a.post) - Number(!!b.post) || b.c.level - a.c.level);
  const [picking, setPicking] = useState(false);
  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Overseer" meta={comp ? `${Math.round(overseerSpeed(comp.level) * 100)}% of your speed` : undefined} />
        <p className="mb-2 text-[12px] leading-snug text-ink-3">
          Up to {OVERSEER_QUEUE_MAX} spots · offline too · materials, no XP
        </p>
        {comp && slot ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <DaoImg src={smallArt(comp.portraitUrl) ?? comp.portraitUrl} alt="" className="h-11 w-11 shrink-0 rounded-full border border-gold object-cover object-top" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13.5px] font-bold text-ink">{comp.name}</div>
                <div className="text-[11.5px] text-ink-3">Lv.{comp.level}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setPicking(true)}>
                Change
              </Button>
              <Button variant="quiet" size="sm" onClick={() => actions.assignOverseer(skill, null)}>
                Dismiss
              </Button>
            </div>
            <OverseerQueueList game={game} skill={skill} nodes={nodes} actions={actions} />
          </div>
        ) : roster.length === 0 ? (
          <EmptyState glyph="監" title="No companions yet" body="Recruit at the Mountain Gate" />
        ) : (
          <Button variant="primary" block onClick={() => setPicking(true)}>
            Appoint an overseer
          </Button>
        )}
      </Panel>
      <Sheet open={picking && roster.length > 0} onClose={() => setPicking(false)} title="Overseer" subtitle={SKILL_DEFS[skill].name} leading={<Seal glyph="監" tone="gold" size={34} />}>
        <ul className="divide-y divide-[color:var(--hairline)]">
          {roster.map(({ c, post, beside }) => (
            <li key={c.id} className={cx("flex items-center gap-3 py-2 first:pt-0 last:pb-0", beside && "opacity-75")}>
              <DaoImg src={smallArt(c.portraitUrl) ?? c.portraitUrl} alt="" className="h-10 w-10 shrink-0 rounded-full border border-ink-2/30 object-cover object-top" />
              <div className="min-w-0 flex-1">
                <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{c.name}</div>
                <div className="truncate text-[11.5px] text-ink-3">
                  Lv.{c.level} · {Math.round(overseerSpeed(c.level) * 100)}% speed
                  {post ? <span className="text-vermilion"> · {post}</span> : null}
                </div>
              </div>
              {/* Beside you at a craft: they stay there until you work alone (each in one place at a time). */}
              <Button
                variant="jade"
                size="sm"
                disabled={beside}
                onClick={() => {
                  actions.assignOverseer(skill, c.id);
                  setPicking(false);
                }}
              >
                Appoint
              </Button>
            </li>
          ))}
        </ul>
      </Sheet>
    </div>
  );
};
