// One crafting station: running job + queue (with cancel), batch size, and its recipe list.
// Used by the Sect building screens AND the Life Skills screens, so both always match.

import { dishHeal } from "../../game/combatMath";
import { ZONES } from "../../data/martial/zones";
import { formatNum } from "../../utils/formatNum";
import { zoneUnlocked } from "../../game/martialEngine";
import { scrollToWork } from "../../utils/scrollToWork";
import React, { useState } from "react";
import type { CropKey, EquipPos, GameState, PillKey, ResourceKey, ScrollKey } from "../../types/game";
import { CROPS } from "../../data/gameData";
import type { ConsumableEffect } from "../../types/skills";
import { JobStation, isBulkStation, stationBatchMax, stationCapacity, stationFull } from "../../data/timedActions";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { outgrownXpMult } from "../../data/skills/xp";
import { getActiveBondCommissions } from "../../data/storyQuests";
import { RESOURCES } from "../../data/craftingData";
import { DISHES, TEMPERING_SESSIONS, dishDurationSec, temperingDurationSec } from "../../data/skills/recipes";
import { planCraft, skillLevel } from "../../game/skillsEngine";
import type { LifeSkillActions } from "../../hooks/useLifeSkillActions";
import { JobProgressCard } from "../JobProgressCard";
import { CraftStage, SCENE_STATIONS } from "./CraftStage";
import { AlchemyPanel } from "../sect/AlchemyPanel";
import { ForgePanel, ScrollsPanel } from "../CraftingAndGatheringView";
import { NeedChip, LockNote, ClampText, LaterFold, SkillLink, splitSoon } from "../sect/SectParts";
import { Button, ItemIcon, Panel, ScrollHeader, Stagger, cx } from "../ui";
import { BatchPicker, FailLine, MetaLine, NewTag, fmtSec } from "./skillUi";
import { isNewSince, useSeenLevel } from "../../utils/skillSeen";

export interface ProductionStationProps {
  game: GameState;
  station: JobStation;
  playerPower: number;
  actions: LifeSkillActions;
  onFocusJob: (station: JobStation) => void;
  onConsumePill: (key: PillKey) => void;
  onUseUtilityScroll: (key: ScrollKey, companionId?: string) => void;
  onDeliverCommission: (companionId: string) => void;
  onManageGear: () => void;
  /** Opens the building's Upgrades tab (Sect screens only). */
  onOpenUpgrades?: () => void;
  /** Your portrait, at work in the crafting scene. */
  heroPortrait?: string;
  /** Wear a piece of gear (the Forge's "New gear · Equip"); without it the row links to Character › Hero. */
  onEquipGear?: (slot: EquipPos, uid: string) => void;
  /** On a skill page: "top" is the running job and its scene (shown above the tabs, under the level),
   *  "body" everything else. Left out (the Sect screens), both, as before. */
  part?: "top" | "body";
}

/** How each station's goods work, in its ⓘ (with how orders work). */
const STATION_INFO: Partial<Record<JobStation, string>> = {
  cooking: "Eat a dish for a timed buff (one dish buff at a time), or set it as Provisions: eaten automatically in battle when health drops low.",
  tempering: "Each level gives +0.6% power, +1% battle health and shorter injuries. Lv.20/40/60/80/99 each open a meridian (+1 rank).",
  scribe: "Combat talismans work mid-battle; utility talismans and companion manuals are used from here.",
};

/** An idle station's line, under its resting scene. */
const IDLE_LINE: Partial<Record<JobStation, string>> = {
  alchemy: "The cauldron is cool · choose a pill below",
  forge: "The anvil is cold · choose a blueprint below",
  scribe: "The desk is clear · choose a talisman below",
  cooking: "The stove is banked · choose a dish below",
  tempering: "The chamber is quiet · choose a session below",
};

/** What each station's hands are called in its status ("Cauldron · idle · 0/5"). */
const STATION_NOUN: Partial<Record<JobStation, string>> = {
  alchemy: "Cauldron",
  forge: "Anvil",
  scribe: "Desk",
  cooking: "Stove",
  tempering: "Chamber",
};

export const ProductionStation: React.FC<ProductionStationProps> = (props) => {
  const { game, station, actions, onFocusJob } = props;
  const [batch, setBatch] = useState(1);
  const jobs = (game.jobs ?? []).filter((j) => j.station === station);
  const capacity = stationCapacity(station, game);
  const busy = stationFull(game, station);
  const max = stationBatchMax(station, game);
  const bulk = isBulkStation(station);
  const count = Math.min(batch, max);
  const craft = (id: string) => {
    actions.craft(station, id, count);
    scrollToWork();
  };
  const commissions = getActiveBondCommissions(game, props.playerPower);
  const commissionsFor = (cat: string) => commissions.filter((c) => c.category === cat);

  // The running job and its scene. A station with a scene keeps it while idle, at rest, laid out like a running
  // job (playtest: the panel vanished when a craft finished and the page jumped); others show only a status.
  const hasScene = SCENE_STATIONS.includes(station);
  const jobCard = jobs[0] || hasScene ? (
    <div data-work-top="">
      <JobProgressCard
        station={station}
        job={jobs[0] ?? null}
        queued={jobs.slice(1)}
        capacity={capacity}
        idleHint={jobs[0] ? "" : IDLE_LINE[station] ?? "Waiting for an order"}
        keepWhenIdle={hasScene}
        onFocus={onFocusJob}
        onCancel={actions.cancelJob}
        scene={hasScene ? <CraftStage game={game} job={jobs[0] ?? null} station={station} heroPortrait={props.heroPortrait} /> : undefined}
      />
    </div>
  ) : null;
  if (props.part === "top") return jobCard;

  const noun = STATION_NOUN[station] ?? "Station";
  const status = (
    <span className={cx("font-semibold", jobs.length ? "text-jade" : "text-ink-3")}>
      {jobs.length ? `${noun} · ${jobs.length}/${capacity}` : `${noun} · idle · 0/${capacity}`}
    </span>
  );
  const toolbar = (
    <BatchPicker
      value={count}
      max={max}
      all={bulk}
      onChange={setBatch}
      info={
        <>
          {STATION_INFO[station] && <span className="mb-1 block">{STATION_INFO[station]}</span>}
          {bulk
            ? `All: as many as your materials allow, up to ${SKILL_TUNING.offlineCapHours} hours of work an order.`
            : `Up to ${max} per order; a higher hall makes more.`}{" "}
          It runs while you are away. Materials are paid up front; cancelling refunds what isn’t made yet.
          {station === "scribe" && ` The Workshop saves the ink ${(game.buildings.talisman_pavilion ?? 0) * 5}% of the time (5% a level).`}
        </>
      }
    />
  );

  return (
    <div className="space-y-4">
      {props.part !== "body" && jobCard}

      {station === "alchemy" && (
        <AlchemyPanel
          pills={game.pills}
          herbs={game.herbs}
          resources={game.resources}
          alchemyLevel={game.buildings.alchemy_hall ?? 0}
          tutorialActive={game.tutorial?.status === "active"}
          skillLevel={skillLevel(game, "alchemy")}
          busy={busy}
          commissions={commissionsFor("alchemy")}
          xp={game.skillXp.alchemy ?? 0}
          status={status}
          toolbar={toolbar}
          onBrewPill={(k) => craft(k)}
          onConsumePill={props.onConsumePill}
          onDeliver={props.onDeliverCommission}
        />
      )}
      {station === "forge" && (
        <ForgePanel
          game={game}
          busy={busy}
          stones={game.stones}
          forgeBuildingLevel={game.buildings.artifact_forge ?? 0}
          skillXp={game.skillXp}
          resources={game.resources}
          gearCount={game.inventoryGear.length}
          stewardActive={Boolean(game.stewards.workshop)}
          unlockedRecipes={game.unlockedRecipes}
          commissions={commissionsFor("forge")}
          onFulfillCommission={props.onDeliverCommission}
          onForgeItem={(id) => craft(id)}
          status={status}
          toolbar={toolbar}
          gear={game.inventoryGear}
          wornGear={game.protagonistGear}
          onEquipGear={props.onEquipGear}
          onManageGear={props.onManageGear}
          onUpgradeForgeHouse={props.onOpenUpgrades ?? (() => undefined)}
          openLines={ZONES.map((_, zi) => zi).filter((zi) => zoneUnlocked(game, zi))}
          toolsOwned={game.lifeSkills.toolsOwned}
        />
      )}
      {station === "scribe" && (
        <ScrollsPanel
          busy={busy}
          stones={game.stones}
          workshopBuildingLevel={game.buildings.talisman_pavilion ?? 0}
          skillXp={game.skillXp}
          resources={game.resources}
          scrolls={game.scrolls}
          companions={game.companions}
          commissions={commissionsFor("scrolls")}
          onFulfillCommission={props.onDeliverCommission}
          onScribeScroll={(k) => craft(k)}
          status={status}
          toolbar={toolbar}
          onUseUtilityScroll={props.onUseUtilityScroll}
        />
      )}
      {station === "cooking" && <CookingList game={game} busy={busy} onCook={craft} actions={actions} status={status} toolbar={toolbar} />}
      {station === "tempering" && <TemperingList game={game} busy={busy} onStart={craft} status={status} toolbar={toolbar} />}
    </div>
  );
};

const Inputs: React.FC<{
  game: GameState;
  materials: Partial<Record<ResourceKey, number>>;
  herbs?: Partial<Record<CropKey, number>>;
  stones?: number;
}> = ({ game, materials, herbs, stones }) => (
  <div className="flex min-w-0 flex-1 flex-wrap gap-1">
    {stones ? <NeedChip stones label="Spirit Stones" have={game.stones} need={stones} /> : null}
    {(Object.entries(materials) as [ResourceKey, number][]).map(([k, n]) => (
      <NeedChip key={k} kind="resource" itemKey={k} label={RESOURCES[k]?.name ?? k} have={game.resources[k] ?? 0} need={n} />
    ))}
    {(Object.entries(herbs ?? {}) as [CropKey, number][]).map(([k, n]) => (
      <NeedChip key={k} kind="crop" itemKey={k} label={CROPS[k]?.name ?? k} have={game.herbs[k] ?? 0} need={n} />
    ))}
  </div>
);

const canPay = (
  game: GameState,
  materials: Partial<Record<ResourceKey, number>>,
  stones = 0,
  herbs: Partial<Record<CropKey, number>> = {}
) =>
  game.stones >= stones &&
  (Object.entries(materials) as [ResourceKey, number][]).every(([k, n]) => (game.resources[k] ?? 0) >= n) &&
  (Object.entries(herbs) as [CropKey, number][]).every(([k, n]) => (game.herbs[k] ?? 0) >= n);

const effectText = (e?: ConsumableEffect) => {
  if (!e?.buff) return null;
  const labels: Record<string, string> = {
    qiMult: "idle Qi",
    tapQiMult: "meditation Qi",
    powerMult: "power",
    gatherSpeed: "gathering speed",
    craftSpeed: "crafting speed",
    skillXp: "skill XP",
    meditationXp: "Meditation XP",
    doubleDrop: "double drops",
    huntAttack: "hunting attack",
    huntDefense: "hunting defence",
    huntHp: "hunting health",
    huntSpoils: "hunting spoils",
    detox: "toxicity decay",
    heartWard: "vs. Heart Demons",
  };
  const parts = (Object.entries(e.buff.effects) as [string, number][]).map(([k, v]) =>
    k === "breakBonus" ? `+${v}% breakthrough` : `+${Math.round(v * 100)}% ${labels[k] ?? k}`
  );
  return `${parts.join(", ")} for ${e.buff.minutes} min`;
};

const CookingList: React.FC<{
  game: GameState;
  busy: boolean;
  onCook: (id: string) => void;
  actions: LifeSkillActions;
  status?: React.ReactNode;
  toolbar?: React.ReactNode;
}> = ({ game, busy, onCook, actions, status, toolbar }) => {
  const lvl = skillLevel(game, "cooking");
  const seen = useSeenLevel("cooking", lvl);
  const provision = game.lifeSkills.provisionDishId;
  const { now, later } = splitSoon(DISHES, (d) => lvl >= d.reqLevel);
  const row = (d: (typeof DISHES)[number]) => {
    const owned = game.lifeSkills.dishes[d.id] ?? 0;
    const unlocked = lvl >= d.reqLevel;
    const plan = planCraft(game, "cooking", d.id);
    const ok = unlocked && !busy && canPay(game, d.materials, 0, d.herbs);
    const isProvision = provision === d.id;
    return (
      <li key={d.id} className="py-3 last:pb-0">
        <div className={cx("flex items-start gap-3", !unlocked && "opacity-70")}>
          <ItemIcon kind="dish" itemKey={d.id} size={50} />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="min-w-0 truncate text-[14px] font-bold leading-tight text-ink">{d.name}</span>
              {isNewSince(d.reqLevel, seen, lvl) && <NewTag />}
              <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">×{formatNum(owned)}</span>
            </div>
            <MetaLine parts={[`Heals ${dishHeal(d)}`, fmtSec(plan?.unitMs ?? dishDurationSec(d) * 1000), `+${plan?.xp ?? 0} XP${outgrownXpMult(skillLevel(game, "cooking"), d.reqLevel) < 1 ? " (outgrown)" : ""}`]} />
            {d.effect && <p className="text-[11.5px] font-medium text-jade">{effectText(d.effect)}</p>}
            {unlocked && <FailLine game={game} station="cooking" targetId={d.id} />}
            <ClampText>{d.desc}</ClampText>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Inputs game={game} materials={d.materials} herbs={d.herbs} />
          {owned > 0 && d.effect && (
            <Button variant="jade" size="sm" onClick={() => actions.eatDish(d.id)}>
              Eat
            </Button>
          )}
          {owned > 0 && (
            <Button variant={isProvision ? "jade" : "ghost"} size="sm" onClick={() => actions.setProvision(isProvision ? null : d.id)}>
              {isProvision ? "Provisions ✓" : "Provisions"}
            </Button>
          )}
          {unlocked ? (
            <Button variant={ok ? "primary" : "ghost"} size="sm" disabled={!ok} onClick={() => onCook(d.id)} data-tutorial={`cook-${d.id}`}>
              {busy ? "Queue full" : "Cook"}
            </Button>
          ) : (
            <LockNote>Cooking Lv.{d.reqLevel}</LockNote>
          )}
        </div>
      </li>
    );
  };
  return (
    <Panel>
      <ScrollHeader title="Spirit Dishes" meta={status} right={<SkillLink skill="cooking" xp={game.skillXp.cooking ?? 0} />} />
      {toolbar}
      <Stagger as="ul" className="mt-1 divide-y divide-[color:var(--hairline)]">
        {now.map(row)}
      </Stagger>
      <LaterFold items={later} render={row} />
    </Panel>
  );
};

const TemperingList: React.FC<{
  game: GameState;
  busy: boolean;
  onStart: (id: string) => void;
  status?: React.ReactNode;
  toolbar?: React.ReactNode;
}> = ({ game, busy, onStart, status, toolbar }) => {
  const lvl = skillLevel(game, "tempering");
  const seen = useSeenLevel("tempering", lvl);
  const { now, later } = splitSoon(TEMPERING_SESSIONS, (d) => lvl >= d.reqLevel);
  const row = (d: (typeof TEMPERING_SESSIONS)[number]) => {
    const unlocked = lvl >= d.reqLevel;
    const plan = planCraft(game, "tempering", d.id);
    const ok = unlocked && !busy && canPay(game, d.materials, d.stones);
    return (
      <li key={d.id} className="py-3 last:pb-0">
        <div className={cx("flex items-start gap-3", !unlocked && "opacity-70")}>
          <span className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-lg border border-ink-2/25 bg-[radial-gradient(circle_at_50%_40%,var(--paper-2),var(--paper-3))] font-seal text-[24px] text-vermilion">
            煉
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="min-w-0 truncate text-[14px] font-bold leading-tight text-ink">{d.name}</span>
              {isNewSince(d.reqLevel, seen, lvl) && <NewTag />}
            </div>
            <MetaLine parts={[`Lv.${d.reqLevel}`, fmtSec(plan?.unitMs ?? temperingDurationSec(d) * 1000), `+${plan?.xp ?? 0} XP${outgrownXpMult(skillLevel(game, "tempering"), d.reqLevel) < 1 ? " (outgrown)" : ""}`]} />
            <ClampText>{d.desc}</ClampText>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Inputs game={game} materials={d.materials} stones={d.stones} />
          {unlocked ? (
            <Button variant={ok ? "primary" : "ghost"} size="sm" disabled={!ok} onClick={() => onStart(d.id)}>
              {busy ? "Queue full" : "Temper"}
            </Button>
          ) : (
            <LockNote>Tempering Lv.{d.reqLevel}</LockNote>
          )}
        </div>
      </li>
    );
  };
  return (
    <Panel>
      <ScrollHeader title="Tempering Sessions" meta={status} right={<SkillLink skill="tempering" xp={game.skillXp.tempering ?? 0} />} />
      {toolbar}
      <Stagger as="ul" className="mt-1 divide-y divide-[color:var(--hairline)]">
        {now.map(row)}
      </Stagger>
      <LaterFold items={later} render={row} />
    </Panel>
  );
};
