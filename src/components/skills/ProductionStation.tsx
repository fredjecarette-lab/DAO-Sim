// One crafting station: running job + queue (with cancel), batch size, and its recipe list.
// Used by the Sect building screens AND the Life Skills screens, so both always match.

import { ZONES } from "../../data/martial/zones";
import { formatNum } from "../../utils/formatNum";
import { zoneUnlocked } from "../../game/martialEngine";
import { scrollToWork } from "../../utils/scrollToWork";
import React, { useState } from "react";
import type { CropKey, GameState, PillKey, ResourceKey, ScrollKey } from "../../types/game";
import { CROPS } from "../../data/gameData";
import type { ConsumableEffect } from "../../types/skills";
import { JobStation, stationBatchMax, stationCapacity, stationFull } from "../../data/timedActions";
import { getActiveBondCommissions } from "../../data/storyQuests";
import { RESOURCES } from "../../data/craftingData";
import { DISHES, TEMPERING_SESSIONS, dishDurationSec, temperingDurationSec } from "../../data/skills/recipes";
import { planCraft, skillLevel } from "../../game/skillsEngine";
import type { LifeSkillActions } from "../../hooks/useLifeSkillActions";
import { JobProgressCard } from "../JobProgressCard";
import { CraftStage, SCENE_STATIONS } from "./CraftStage";
import { AlchemyPanel } from "../sect/AlchemyPanel";
import { ForgePanel, ScrollsPanel } from "../CraftingAndGatheringView";
import { NeedChip, LockNote } from "../sect/SectParts";
import { Button, ItemIcon, Panel, ScrollHeader, Stagger, cx } from "../ui";
import { BatchPicker, MetaLine, SkillXpStrip, fmtSec } from "./skillUi";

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
  /** On a skill page: "top" is the running job and its scene (shown above the tabs, under the level),
   *  "body" everything else. Left out (the Sect screens), both, as before. */
  part?: "top" | "body";
}

const IDLE_HINT: Partial<Record<JobStation, string>> = {
  alchemy: "Brew a pill below. It finishes while you're away.",
  forge: "Choose a blueprint or tool below. It finishes while you're away.",
  scribe: "Scribe a talisman below. It finishes while you're away.",
  cooking: "Cook a dish below. It finishes while you're away.",
  tempering: "Start a tempering session below. It finishes while you're away.",
};

export const ProductionStation: React.FC<ProductionStationProps> = (props) => {
  const { game, station, actions, onFocusJob } = props;
  const [batch, setBatch] = useState(1);
  const jobs = (game.jobs ?? []).filter((j) => j.station === station);
  const capacity = stationCapacity(station, game);
  const busy = stationFull(game, station);
  const max = stationBatchMax(station, game);
  const count = Math.min(batch, max);
  const craft = (id: string) => {
    actions.craft(station, id, count);
    scrollToWork();
  };
  const commissions = getActiveBondCommissions(game, props.playerPower);
  const commissionsFor = (cat: string) => commissions.filter((c) => c.category === cat);

  const jobCard = (
    <div data-work-top="">
      <JobProgressCard
        station={station}
        job={jobs[0] ?? null}
        queued={jobs.slice(1)}
        capacity={capacity}
        idleHint={IDLE_HINT[station] ?? ""}
        onFocus={onFocusJob}
        onCancel={actions.cancelJob}
        scene={jobs[0] && SCENE_STATIONS.includes(station) ? <CraftStage game={game} job={jobs[0]} heroPortrait={props.heroPortrait} /> : undefined}
      />
    </div>
  );
  if (props.part === "top") return jobCard;

  return (
    <div className="space-y-4">
      {props.part !== "body" && jobCard}
      <Panel padding="sm">
        <BatchPicker value={count} max={max} onChange={setBatch} />
        <p className="mt-0.5 px-0.5 text-[11.5px] leading-snug text-ink-3">
          Up to {max} per order; a higher hall makes more. Materials are paid up front; cancelling refunds what isn’t made yet.
        </p>
      </Panel>

      {station === "alchemy" && (
        <AlchemyPanel
          pills={game.pills}
          herbs={game.herbs}
          resources={game.resources}
          alchemyLevel={game.buildings.alchemy_hall ?? 0}
          skillLevel={skillLevel(game, "alchemy")}
          busy={busy}
          commissions={commissionsFor("alchemy")}
          onBrewPill={(k) => craft(k)}
          onConsumePill={props.onConsumePill}
          onDeliver={props.onDeliverCommission}
        />
      )}
      {station === "forge" && (
        <ForgePanel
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
          onUseUtilityScroll={props.onUseUtilityScroll}
        />
      )}
      {station === "cooking" && <CookingList game={game} busy={busy} onCook={craft} actions={actions} />}
      {station === "tempering" && <TemperingList game={game} busy={busy} onStart={craft} />}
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

const CookingList: React.FC<{ game: GameState; busy: boolean; onCook: (id: string) => void; actions: LifeSkillActions }> = ({
  game,
  busy,
  onCook,
  actions,
}) => {
  const lvl = skillLevel(game, "cooking");
  const provision = game.lifeSkills.provisionDishId;
  return (
    <Panel>
      <ScrollHeader title="Spirit Dishes" meta={`Kitchen Lv.${game.buildings.spirit_kitchen ?? 0}`} />
      <SkillXpStrip xp={game.skillXp.cooking ?? 0} label="Cooking" />
      <p className="mt-1.5 text-[11.5px] leading-snug text-ink-3">
        Eat a dish for a timed buff (one dish buff at a time), or set it as <b>Provisions</b>: eaten automatically in battle when health drops low.
      </p>
      <Stagger as="ul" className="mt-1 divide-y divide-[color:var(--hairline)]">
        {DISHES.map((d) => {
          const owned = game.lifeSkills.dishes[d.id] ?? 0;
          const unlocked = lvl >= d.reqLevel;
          const plan = planCraft(game, "cooking", d.id);
          const ok = unlocked && !busy && canPay(game, d.materials, 0, d.herbs);
          const isProvision = provision === d.id;
          return (
            <li key={d.id} className="py-3 last:pb-0">
              <div className={cx("flex items-start gap-3", !unlocked && "opacity-70")}>
                <ItemIcon kind="dish" itemKey={d.id} size={50} count={owned} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="min-w-0 truncate text-[14px] font-bold leading-tight text-ink">{d.name}</span>
                    <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">×{formatNum(owned)}</span>
                  </div>
                  <MetaLine parts={[`Heals ${Math.round(d.heal * 100)}%`, fmtSec(plan?.unitMs ?? dishDurationSec(d) * 1000), `+${plan?.xp ?? 0} XP`]} />
                  {d.effect && <p className="text-[11.5px] font-medium text-jade">{effectText(d.effect)}</p>}
                  <p className="text-[11.5px] leading-snug text-ink-3">{d.desc}</p>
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
                  <Button variant={isProvision ? "gold" : "ghost"} size="sm" onClick={() => actions.setProvision(isProvision ? null : d.id)}>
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
        })}
      </Stagger>
    </Panel>
  );
};

const TemperingList: React.FC<{ game: GameState; busy: boolean; onStart: (id: string) => void }> = ({ game, busy, onStart }) => {
  const lvl = skillLevel(game, "tempering");
  return (
    <Panel>
      <ScrollHeader title="Tempering Sessions" meta={`Arena Lv.${game.buildings.martial_arena ?? 0}`} />
      <SkillXpStrip xp={game.skillXp.tempering ?? 0} label="Body Tempering" />
      <p className="mt-1.5 text-[11.5px] leading-snug text-ink-3">
        Each level gives +0.6% power, +1% battle health and shorter injuries. Lv.20/40/60/80/99 each open a meridian (+1 rank).
      </p>
      <Stagger as="ul" className="mt-1 divide-y divide-[color:var(--hairline)]">
        {TEMPERING_SESSIONS.map((d) => {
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
                  <div className="truncate text-[14px] font-bold leading-tight text-ink">{d.name}</div>
                  <MetaLine parts={[`Lv.${d.reqLevel}`, fmtSec(plan?.unitMs ?? temperingDurationSec(d) * 1000), `+${plan?.xp ?? 0} XP`]} />
                  <p className="text-[11.5px] leading-snug text-ink-3">{d.desc}</p>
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
        })}
      </Stagger>
    </Panel>
  );
};
