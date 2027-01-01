// One crafting station: running job + queue (with cancel), batch size, and its recipe list.
// Used by the Sect building screens AND the Life Skills screens, so both always match.

import { STATION_SKILL } from "../../game/skillsEngine";
import { WorkCompany } from "./WorkCompany";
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
import { specialityFailMult } from "../../game/speciality";
import type { LifeSkillActions } from "../../hooks/useLifeSkillActions";
import { JobProgressCard } from "../JobProgressCard";
import { CraftStage, SCENE_STATIONS } from "./CraftStage";
import { TemperStage } from "./HallStage";
import { AlchemyPanel } from "../sect/AlchemyPanel";
import { ForgePanel, ScrollsPanel } from "../CraftingAndGatheringView";
import { NeedChip, LockNote, ClampText, LaterFold, SkillLink, SleekCraftRow, recipeNeeds, splitSoon } from "../sect/SectParts";
import { Tag } from "../world/parts";
import { useSleek } from "../../utils/uiStyle";
import { Button, ItemIcon, Panel, ScrollHeader, Stagger, cx } from "../ui";
import { BatchPicker, FailLine, MetaLine, NewTag, fmtSec } from "./skillUi";
import { isNewSince, useSeenLevel } from "../../utils/skillSeen";
import { CraftBatch } from "./craftBatch";
import { StandingOrder } from "./StandingOrder";
import type { StandingStation } from "../../game/standingCraft";
import { ActiveBuffTag, BuffUi, KeepUpButton } from "./buffUi";
import { buffLine } from "../../data/consumableText";

export interface ProductionStationProps {
  game: GameState;
  station: JobStation;
  playerPower: number;
  actions: LifeSkillActions;
  onFocusJob: (station: JobStation) => void;
  onConsumePill: (key: PillKey, count?: number) => void;
  onUseUtilityScroll: (key: ScrollKey, companionId?: string) => void;
  onDeliverCommission: (companionId: string) => void;
  onDeliverAllCommissions?: (companionIds: string[]) => void;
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
  cooking: "Eat for a timed buff (one at a time) · or set as Provisions: eaten in battle when health runs low",
  tempering: "Each level: +0.6% power · +1% battle health · shorter injuries · Lv.20/40/60/80/99: a meridian each (+1 rank)",
  scribe: "Combat talismans: mid-battle · utility talismans and manuals: used here",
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

  // The running job and its scene. A station with a scene keeps it while idle, at rest (playtest: the panel vanished
  // when a craft finished and the page jumped); others show only a status. Idle or queued, the list's header line
  // says so ("Cauldron · idle · 0/3"), so the card does not repeat it (owner, Dec 2026: each fact once).
  const hasScene = SCENE_STATIONS.includes(station);
  const jobCard = jobs[0] || hasScene ? (
    <div data-work-top="">
      <JobProgressCard
        station={station}
        job={jobs[0] ?? null}
        queued={jobs.slice(1)}
        capacity={capacity}
        idleHint=""
        keepWhenIdle={hasScene}
        statusShown
        onFocus={onFocusJob}
        onCancel={actions.cancelJob}
        scene={hasScene ? station === "tempering" ? <TemperStage game={game} job={jobs[0] ?? null} /> : <CraftStage game={game} job={jobs[0] ?? null} station={station} heroPortrait={props.heroPortrait} /> : undefined}
      />
    </div>
  ) : null;
  if (props.part === "top") {
    const craftSkill = STATION_SKILL[station];
    return (
      <>
        {jobCard}
        {craftSkill && <WorkCompany game={game} skill={craftSkill} act={actions.talkAtWork} />}
      </>
    );
  }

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
            ? `All: as many as materials allow, up to ${SKILL_TUNING.offlineCapHours}h an order.`
            : `Up to ${max} an order (${Math.round((SKILL_TUNING.offlineCapHours / capacity) * 10) / 10}h of work at most); a higher hall makes more.`}{" "}
          Runs while you are away · materials paid up front · cancelling refunds the rest.
          {station === "scribe" && ` Workshop: saves ink ${(game.buildings.talisman_pavilion ?? 0) * 5}% of the time (5% a level).`}
        </>
      }
    />
  );

  return (
    <BuffUi.Provider value={{ game, setKeepUp: actions.setKeepUp }}>
    <CraftBatch.Provider value={{ count, all: bulk && count === max }}>
    <div className="space-y-4">
      {props.part !== "body" && jobCard}
      <StandingOrder game={game} station={station as StandingStation} onSet={actions.setStanding} />

      {station === "alchemy" && (
        <AlchemyPanel
          pills={game.pills}
          herbs={game.herbs}
          resources={game.resources}
          alchemyLevel={game.buildings.alchemy_hall ?? 0}
          failMult={specialityFailMult(game, "alchemy")}
          skillLevel={skillLevel(game, "alchemy")}
          busy={busy}
          commissions={commissionsFor("alchemy")}
          xp={game.skillXp.alchemy ?? 0}
          status={status}
          toolbar={toolbar}
          onBrewPill={(k) => craft(k)}
          onConsumePill={props.onConsumePill}
          onDeliver={props.onDeliverCommission}
          onDeliverAll={props.onDeliverAllCommissions}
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
          onDeliverAll={props.onDeliverAllCommissions}
          onForgeItem={(id) => craft(id)}
          status={status}
          toolbar={toolbar}
          gear={game.inventoryGear}
          wornGear={game.protagonistGear}
          onEquipGear={props.onEquipGear}
          onManageGear={props.onManageGear}
          onUpgradeForgeHouse={props.onOpenUpgrades ?? (() => undefined)}
          openLines={ZONES.map((_, zi) => zi).filter((zi) => zoneUnlocked(game, zi))}
          toolsOwned={game.lifeSkills.toolsOwned.filter((id) => !game.lifeSkills.toolsBought?.includes(id))}
          toolsBought={game.lifeSkills.toolsBought}
        />
      )}
      {station === "scribe" && (
        <ScrollsPanel
          busy={busy}
          stones={game.stones}
          workshopBuildingLevel={game.buildings.talisman_pavilion ?? 0}
          failMult={specialityFailMult(game, "scribing")}
          skillXp={game.skillXp}
          resources={game.resources}
          scrolls={game.scrolls}
          companions={game.companions}
          commissions={commissionsFor("scrolls")}
          onFulfillCommission={props.onDeliverCommission}
          onDeliverAll={props.onDeliverAllCommissions}
          onScribeScroll={(k) => craft(k)}
          status={status}
          toolbar={toolbar}
          onUseUtilityScroll={props.onUseUtilityScroll}
        />
      )}
      {station === "cooking" && <CookingList game={game} busy={busy} onCook={craft} actions={actions} status={status} toolbar={toolbar} />}
      {station === "tempering" && <TemperingList game={game} busy={busy} onStart={craft} status={status} toolbar={toolbar} />}
    </div>
    </CraftBatch.Provider>
    </BuffUi.Provider>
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
  const sleek = useSleek();
  const { now, later } = splitSoon(DISHES, (d) => lvl >= d.reqLevel);
  const row = (d: (typeof DISHES)[number]) => {
    const owned = game.lifeSkills.dishes[d.id] ?? 0;
    const unlocked = lvl >= d.reqLevel;
    const plan = planCraft(game, "cooking", d.id);
    const ok = unlocked && !busy && canPay(game, d.materials, 0, d.herbs);
    const isProvision = provision === d.id;
    if (sleek) {
      const outgrown = outgrownXpMult(lvl, d.reqLevel) < 1;
      return (
        <SleekCraftRow
          key={d.id}
          dim={!unlocked}
          icon={<ItemIcon kind="dish" itemKey={d.id} size={44} />}
          info={{ kind: "dish", key: d.id }}
          name={
            <>
              {d.name}
              {isNewSince(d.reqLevel, seen, lvl) && <NewTag className="ml-2 inline-block align-[1.5px]" />}
            </>
          }
          desc={
            <>
              {d.effect && <span className="block font-medium text-jade">{effectText(d.effect)}</span>}
              {d.desc}
            </>
          }
          tags={
            <>
              <ActiveBuffTag source="dish" itemId={d.id} />
              {owned > 0 && <Tag>Owned ×{formatNum(owned)}</Tag>}
              <Tag tone="jade">Heals {dishHeal(d)}</Tag>
              {/* What the dish does, not the word “Buff” (the effect waited behind a tap). */}
              {d.effect && <Tag tone="violet">{buffLine(d.effect) ?? "Buff"}</Tag>}
              <Tag>{fmtSec(plan?.unitMs ?? dishDurationSec(d) * 1000)}</Tag>
              <Tag tone={outgrown ? "ink" : "gold"}>+{plan?.xp ?? 0} XP</Tag>
            </>
          }
          lock={unlocked ? undefined : `Cooking Lv.${d.reqLevel}`}
          needs={recipeNeeds({ materials: d.materials, resources: game.resources, herbs: d.herbs, herbStore: game.herbs })}
          below={
            owned > 0 || game.lifeSkills.keepUp?.dish === d.id ? (
              <div className="mt-1.5 flex gap-2">
                {d.effect && owned > 0 && (
                  <Button variant="ghost" size="sm" className="!text-jade" onClick={() => actions.eatDish(d.id)}>
                    Eat
                  </Button>
                )}
                <KeepUpButton source="dish" itemId={d.id} />
                {owned > 0 && (
                  <Button variant="ghost" size="sm" className={cx(isProvision && "!text-jade")} aria-pressed={isProvision} onClick={() => actions.setProvision(isProvision ? null : d.id)}>
                    {isProvision ? "Provisions ✓" : "Provisions"}
                  </Button>
                )}
              </div>
            ) : undefined
          }
          action={
            unlocked ? (
              <Button variant="ghost" size="sm" className={cx("shrink-0", ok && "!text-vermilion")} disabled={!ok} onClick={() => onCook(d.id)}>
                {busy ? "Full" : "Cook"}
              </Button>
            ) : undefined
          }
        />
      );
    }
    return (
      <li key={d.id} className="py-3 last:pb-0">
        <div className={cx("flex items-start gap-3", !unlocked && "opacity-70")}>
          <ItemIcon kind="dish" itemKey={d.id} size={50} info />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="min-w-0 truncate text-[14px] font-bold leading-tight text-ink">{d.name}</span>
              {isNewSince(d.reqLevel, seen, lvl) && <NewTag className="ml-2 inline-block align-[1.5px]" />}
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
          <KeepUpButton source="dish" itemId={d.id} solid />
          {owned > 0 && (
            <Button variant={isProvision ? "jade" : "ghost"} size="sm" onClick={() => actions.setProvision(isProvision ? null : d.id)}>
              {isProvision ? "Provisions ✓" : "Provisions"}
            </Button>
          )}
          {unlocked ? (
            <Button variant={ok ? "primary" : "ghost"} size="sm" disabled={!ok} onClick={() => onCook(d.id)}>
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
      <ScrollHeader title="Dishes" meta={status} right={<SkillLink skill="cooking" xp={game.skillXp.cooking ?? 0} />} />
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
  const sleek = useSleek();
  const { now, later } = splitSoon(TEMPERING_SESSIONS, (d) => lvl >= d.reqLevel);
  const row = (d: (typeof TEMPERING_SESSIONS)[number]) => {
    const unlocked = lvl >= d.reqLevel;
    const plan = planCraft(game, "tempering", d.id);
    const ok = unlocked && !busy && canPay(game, d.materials, d.stones);
    if (sleek)
      return (
        <SleekCraftRow
          key={d.id}
          dim={!unlocked}
          icon={
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--sleek-well)] font-seal text-[22px] text-vermilion">煉</span>
          }
          name={
            <>
              {d.name}
              {isNewSince(d.reqLevel, seen, lvl) && <NewTag className="ml-2 inline-block align-[1.5px]" />}
            </>
          }
          desc={d.desc}
          tags={
            <>
              <Tag>{fmtSec(plan?.unitMs ?? temperingDurationSec(d) * 1000)}</Tag>
              <Tag tone={outgrownXpMult(lvl, d.reqLevel) < 1 ? "ink" : "gold"}>+{plan?.xp ?? 0} XP</Tag>
            </>
          }
          lock={unlocked ? undefined : `Tempering Lv.${d.reqLevel}`}
          needs={recipeNeeds({ stones: d.stones, stonesHave: game.stones, materials: d.materials, resources: game.resources })}
          action={
            unlocked ? (
              <Button variant="ghost" size="sm" className={cx("shrink-0", ok && "!text-vermilion")} disabled={!ok} onClick={() => onStart(d.id)}>
                {busy ? "Full" : "Temper"}
              </Button>
            ) : undefined
          }
        />
      );
    return (
      <li key={d.id} className="py-3 last:pb-0">
        <div className={cx("flex items-start gap-3", !unlocked && "opacity-70")}>
          <span className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-lg border border-ink-2/25 bg-[radial-gradient(circle_at_50%_40%,var(--paper-2),var(--paper-3))] font-seal text-[24px] text-vermilion">
            煉
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="min-w-0 truncate text-[14px] font-bold leading-tight text-ink">{d.name}</span>
              {isNewSince(d.reqLevel, seen, lvl) && <NewTag className="ml-2 inline-block align-[1.5px]" />}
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
      <ScrollHeader title="Sessions" meta={status} right={<SkillLink skill="tempering" xp={game.skillXp.tempering ?? 0} />} />
      {/* What a session is for, in plain sight (owner, Dec 2026: “Body tempering also confusing”). */}
      <p className="-mt-1 mb-3 truncate text-[11.5px] text-ink-3">Your own body · each level +0.6% power · +1% battle health</p>
      {toolbar}
      <Stagger as="ul" className="mt-1 divide-y divide-[color:var(--hairline)]">
        {now.map(row)}
      </Stagger>
      <LaterFold items={later} render={row} />
    </Panel>
  );
};
