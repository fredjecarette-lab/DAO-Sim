// Character › Life: the skill grid (all 12 skills) and each skill's own screen.

import { scrollPageTop, settle } from "../../utils/pageScroll";
import { placeOpen } from "../../game/storyUnlocks";
import { TrailsRow } from "../trails/Trails";
import { WorkmateButton } from "./Workmate";
import { CollectionLogRow } from "../collection/CollectionLog";
import { nextTotalLevelMilestone, totalLevelMilestonesReached } from "../../data/skills/totalLevel";
import { ZONES } from "../../data/martial/zones";
import { COMBAT, levelForTier } from "../../game/combatMath";
import { formatNum } from "../../utils/formatNum";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gatherNodeId } from "../../data/skills/state";
import type { EquipPos, GameState, GatheringSkillId, IdleSkillId, JumpTarget, PillKey, ScrollKey } from "../../types/game";
import { SKILL_PLACE } from "./skillPlaces";
import { combatLevel } from "../../game/martialEngine";
import { formatEta, xpRate } from "../../game/xpTracker";
import { GarbButton } from "./Outfits";
import type { JobStation } from "../../data/timedActions";
import { GATHERING_NODES } from "../../data/craftingData";
import { GROUP_LABEL, SKILL_DEFS, SKILL_ORDER, SkillGroup, isGatheringSkill } from "../../data/skills/skillDefs";
import { SPIRIT_PETS } from "../../data/skills/milestones";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { levelProgress } from "../../data/skills/xp";
import { currentActivity, skillLevel, totalSkillLevel } from "../../game/skillsEngine";
import type { LifeSkillActions } from "../../hooks/useLifeSkillActions";
import { BackLink, Button, FadeSwitch, focusRibbon, InkIcon, ItemIcon, Panel, ProgressBar, RibbonTabs, ScrollHeader, Seal, Stagger, cx } from "../ui";
import { requestJump } from "../../utils/windowNav";
import { CROPS, calculateEconomyRates } from "../../data/gameData";
import { CROP_ORDER, farmingGrowBonus, farmingHarvestXp } from "../../data/skills/farming";
import { formatDuration } from "../../data/timedActions";
import { GatheringSkillPage, GatherTab, ToolsTab } from "./GatheringSkillPage";
import { MeditationPage, RitesPage } from "./InnerArtsPages";
import { MilestonesList } from "./MilestonesList";
import { ProductionStation } from "./ProductionStation";
import { SkillSeal, SkillXpStrip, fmtNum } from "./skillUi";
import { SpecialityCard, SpecialityLine } from "./Speciality";
import { specialityPending } from "../../game/speciality";

export interface LifeSkillsViewProps {
  game: GameState;
  playerPower: number;
  actions: LifeSkillActions;
  openSkill: IdleSkillId | null;
  onOpenSkill: (skill: IdleSkillId | null) => void;
  onPlayLive: (skill: GatheringSkillId) => void;
  onMeditate: () => void;
  onFocusJob: (station: JobStation) => void;
  onConsumePill: (key: PillKey) => void;
  onUseUtilityScroll: (key: ScrollKey, companionId?: string) => void;
  onDeliverCommission: (companionId: string) => void;
  /** Deliver every ready commission in a hall at once (game/commissions.ts). */
  onDeliverAllCommissions?: (companionIds: string[]) => void;
  onManageGear: () => void;
  /** Combat skills: open World › Hunt. */
  onGoHunt?: () => void;
  /** Label of the back button on a skill screen (inside a Sect building it returns to the hall). */
  backLabel?: string;
  /** Character › Life: each skill's record (level, what each level opens, mastery) and the way to the place
   *  where it is worked; the work itself happens there (skillPlaces.ts). Off inside a hall. */
  record?: boolean;
  /** Go to a skill's place (the jump routes). */
  onJump?: (tab: JumpTarget, sub?: string) => void;
  /** Where the player stands now (tab and sub page): a skill sheet opened at its own place shows no "To …" button. */
  here?: { tab: string; sub?: string };
  /** Your portrait (the gathering scene). */
  heroPortrait?: string;
  /** Opened inside its hall (Spirit Vein › Mining): a slim header, so the work is on the first screen. */
  inHall?: boolean;
  /** Wear a piece of gear (the Forge's "Just forged · Equip"). Optional. */
  onEquipGear?: (slot: EquipPos, uid: string) => void;
}

export const SKILL_STATION: Partial<Record<IdleSkillId, JobStation>> = {
  alchemy: "alchemy",
  forging: "forge",
  scribing: "scribe",
  cooking: "cooking",
  tempering: "tempering",
};

const GROUPS: SkillGroup[] = ["combat", "inner", "gathering", "production"];

export const LifeSkillsView: React.FC<LifeSkillsViewProps> = (props) => {
  const { game, openSkill, onOpenSkill } = props;
  // Scroll all the way to the top when a skill screen opens/closes. It used to stay put
  // when the page was scrolled less than 120 px, so a craft opened from a hall could open part-way down (playtest);
  // once more on the next frame, after the new screen has laid out.
  // Back to the grid returns to where you were in it.
  const prevSkill = useRef(openSkill);
  const gridScroll = useRef(0);
  useLayoutEffect(() => {
    const was = prevSkill.current;
    prevSkill.current = openSkill;
    if (was === openSkill) return;
    if (!openSkill && was) {
      const y = gridScroll.current;
      return settle(() => window.scrollTo({ top: y, left: 0, behavior: "auto" }));
    }
    if (openSkill && !was) gridScroll.current = window.scrollY;
    return settle(() => scrollPageTop());
  }, [openSkill]);

  return (
    <FadeSwitch switchKey={openSkill ?? "grid"} index={openSkill ? 1 : 0}>
      {openSkill ? <SkillScreen {...props} skill={openSkill} /> : <SkillGrid game={game} onOpenSkill={onOpenSkill} />}
    </FadeSwitch>
  );
};

// --- Grid ---------------------------------------------------------------------------------

const SkillGrid: React.FC<{ game: GameState; onOpenSkill: (s: IdleSkillId) => void }> = ({ game, onOpenSkill }) => {
  const total = totalSkillLevel(game);
  const maxTotal = SKILL_ORDER.length * SKILL_TUNING.maxLevel;
  const seals = SKILL_ORDER.filter((s) => skillLevel(game, s) >= SKILL_TUNING.maxLevel).length;
  const pets = SPIRIT_PETS.filter((p) => game.lifeSkills.pets.includes(p.id));
  const activeNode = game.activeTask ? GATHERING_NODES.find((n) => n.id === gatherNodeId(game.activeTask)) : null;

  return (
    <div className="space-y-4">
      {/* The Log and Trails side by side (the Hunt keeps only a link to each). */}
      <div className={cx("grid gap-2", game.trails && "grid-cols-2")}>
        <CollectionLogRow game={game} />
        <TrailsRow game={game} />
      </div>
      <Panel animate>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-gold">Total skill level</div>
            <div className="font-heading text-[26px] font-extrabold leading-none text-ink tabular-nums">
              {total}
              <span className="text-[14px] font-semibold text-ink-3">/{maxTotal}</span>
            </div>
            {(() => {
              const got = totalLevelMilestonesReached(total);
              const next = nextTotalLevelMilestone(total);
              return (
                <div className="mt-1 text-[11.5px] leading-snug">
                  {got.length > 0 && <div className="truncate font-semibold text-gold">{got[got.length - 1].title}</div>}
                  {next && (
                    <div className="mt-1 flex items-center gap-1.5" aria-label={`Next title at ${next.at}`}>
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                        <span className="block h-full rounded-full bg-gold/80" style={{ width: `${Math.min(100, (total / next.at) * 100)}%` }} />
                      </span>
                      <span className="shrink-0 text-[10.5px] tabular-nums text-ink-3">{next.at}</span>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
          <div className="text-right text-[12px] leading-snug text-ink-2">
            <div className="flex items-center justify-end gap-1.5">
              <Seal glyph="印" tone={seals > 0 ? "gold" : "muted"} size={18} />
              <b className="tabular-nums text-ink">{seals}</b>
              <span className="text-ink-3">/{SKILL_ORDER.length} Seals</span>
            </div>
            {/* The pets themselves live in Character › Pets (they were also listed here as chips). */}
            <button
              type="button"
              onClick={() => requestJump("character", "pets")}
              className="pressable tap-40 mt-1 flex min-h-[32px] w-full items-center justify-end gap-1.5"
            >
              <Seal glyph="灵" tone={pets.length > 0 ? "gold" : "muted"} size={18} />
              <b className="tabular-nums text-ink">{pets.length}</b>
              <span className="text-ink-3">/{SPIRIT_PETS.length} Pets ›</span>
            </button>
          </div>
        </div>
        {activeNode && <button
          type="button"
          onClick={() => onOpenSkill(activeNode.skill)}
          className="pressable mt-2.5 flex min-h-[44px] w-full items-center gap-2 rounded-lg bg-paper-4 px-3 text-left"
        >
          <InkIcon name="wheel" size={18} className="shrink-0 text-jade" />
          <span className="min-w-0 flex-1 line-clamp-2 text-[12.5px] font-semibold leading-snug text-ink">
            {`${SKILL_DEFS[activeNode.skill].verb}: ${activeNode.name}`}
          </span>
          <InkIcon name="chevronRight" size={16} className="shrink-0 text-vermilion" />
        </button>}
      </Panel>

      {GROUPS.map((group) => (
        <section key={group} aria-label={GROUP_LABEL[group]}>
          <h3 className="mb-2.5 mt-2 flex items-center gap-2 px-0.5 font-heading text-[15px] font-bold text-ink">
            {GROUP_LABEL[group]}
            <span className="h-px flex-1 bg-[color:var(--hairline)]" />
            {group === "combat" && (
              <span className="shrink-0 rounded-full border border-vermilion/35 bg-paper-4 px-2 py-0.5 font-sans text-[12px] tabular-nums text-vermilion">
                Combat Lv.{combatLevel(game)}
              </span>
            )}
          </h3>
          <Stagger className="grid grid-cols-2 gap-3">
            {SKILL_ORDER.filter((s) => SKILL_DEFS[s].group === group).map((s) => (
              <SkillCard key={s} game={game} skill={s} onOpen={() => onOpenSkill(s)} />
            ))}
          </Stagger>
        </section>
      ))}
    </div>
  );
};

const SkillCard: React.FC<{ game: GameState; skill: IdleSkillId; onOpen: () => void }> = ({ game, skill, onOpen }) => {
  const def = SKILL_DEFS[skill];
  const p = levelProgress(game.skillXp[skill] ?? 0);
  const activity = currentActivity(game, skill);
  const max = p.level >= SKILL_TUNING.maxLevel;
  const rate = activity ? xpRate(game, skill) : null;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${def.name}, level ${p.level}`}
      className="ui-panel pressable relative flex min-h-[84px] w-full min-w-0 flex-col p-2.5 text-left"
    >
      {/* A speciality open and not yet chosen (game/speciality.ts): a quiet dot, never a pop-up. */}
      {specialityPending(game, skill) > 0 && (
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold shadow-[0_0_6px_var(--gold)]" aria-label="Speciality to choose" />
      )}
      <span className="flex w-full items-center gap-2">
        <SkillSeal skill={skill} size={34} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-bold leading-tight text-ink">{def.name}</span>
          <span className="flex flex-wrap items-baseline justify-between gap-x-1 text-[12px] font-bold tabular-nums text-gold">
            <span>
              Lv.{p.level}
              {max && <span className="ml-1 text-vermilion">印</span>}
            </span>
            {/* The XP tracker: when the work under way brings the next level (game/xpTracker.ts). */}
            {rate?.msToNext != null && (
              <span className="xp-eta whitespace-nowrap text-[10.5px] font-semibold text-jade">↑ {formatEta(rate.msToNext)}</span>
            )}
          </span>
        </span>
      </span>
      {/* The bar carries the XP; a line below only while the skill is at work (every card said "Resting"; playtest). */}
      <ProgressBar className="mt-2 w-full" size="sm" tone={max ? "gold" : "jade"} value={p.pct / 100} label={max ? `${def.name}: Dao Seal earned` : `${def.name}: ${fmtNum(p.toNext)} XP to Lv.${p.level + 1}`} />
      {activity && (
        <span className="mt-1 flex w-full min-w-0 items-center gap-1.5 text-[11px] font-semibold text-jade">
          <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-jade" aria-hidden="true" />
          <span className="truncate">{activity}</span>
        </span>
      )}
    </button>
  );
};

// --- One skill --------------------------------------------------------------------------------

type AnyTab = GatherTab | "craft" | "spots" | "offer" | "blessings" | "milestones" | "crops";

function tabsFor(skill: IdleSkillId): { id: AnyTab; label: string }[] {
  if (isGatheringSkill(skill))
    return [
      { id: "locations", label: "Materials" },
      { id: "tools", label: "Tools" },
      { id: "overseer", label: "Overseer" },
      { id: "milestones", label: "Milestones" },
    ];
  if (skill === "meditation") return [{ id: "spots", label: "Spots" }, { id: "milestones", label: "Milestones" }];
  if (skill === "farming")
    return [
      { id: "crops", label: "Crops" },
      { id: "tools", label: "Hoes" },
      { id: "milestones", label: "Milestones" },
    ];
  if (SKILL_DEFS[skill].group === "combat") return [{ id: "craft", label: "Training" }, { id: "milestones", label: "Milestones" }];
  if (skill === "rites")
    return [
      { id: "offer", label: "Offer" },
      { id: "blessings", label: "Blessings" },
      { id: "milestones", label: "Milestones" },
    ];
  return [{ id: "craft", label: SKILL_DEFS[skill].verb }, { id: "milestones", label: "Milestones" }];
}

/** One skill's page. `inSheet`: opened in place from elsewhere (no "All skills" back link). */
export const SkillScreen: React.FC<LifeSkillsViewProps & { skill: IdleSkillId; inSheet?: boolean }> = (props) => {
  const { game, skill, onOpenSkill, inSheet } = props;
  const def = SKILL_DEFS[skill];
  const tabs = tabsFor(skill);
  const [tab, setTab] = useState<AnyTab>(tabs[0].id);
  // Reset to the first tab when switching skills.
  useEffect(() => setTab(tabsFor(skill)[0].id), [skill]);
  const current = tabs.some((t) => t.id === tab) ? tab : tabs[0].id;
  const activity = currentActivity(game, skill);
  const station = SKILL_STATION[skill];

  if (props.record) return <SkillRecord {...props} />;

  let content: React.ReactNode = null;
  if (current === "milestones") content = <MilestonesList game={game} skill={skill} />;
  else if (isGatheringSkill(skill))
    content = (
      <GatheringSkillPage
        part="list"
        game={game}
        skill={skill}
        tab={current as GatherTab}
        actions={props.actions}
        onPlayLive={props.onPlayLive}
        onOpenSkill={(s) => onOpenSkill(s)}
        heroPortrait={props.heroPortrait}
        onShowTools={() => { focusRibbon(); setTab("tools"); }}
      />
    );
  else if (SKILL_DEFS[skill].group === "combat") content = <CombatSkillPage game={game} skill={skill} onGoHunt={props.onGoHunt} />;
  else if (skill === "farming")
    content =
      current === "tools" ? (
        <ToolsTab game={game} skill="farming" actions={props.actions} onOpenForge={() => (props.onJump ? props.onJump("sect", "forge") : onOpenSkill("forging"))} />
      ) : (
        <FarmingPage game={game} />
      );
  else if (skill === "meditation") content = <MeditationPage game={game} actions={props.actions} onMeditate={props.onMeditate} />;
  else if (skill === "rites") content = (
      <RitesPage
        game={game}
        tab={current === "blessings" ? "blessings" : "offer"}
        actions={props.actions}
        onOpenShrine={() => {
          focusRibbon();
          setTab(tabsFor("rites")[0].id);
        }}
      />
    );
  else if (station)
    content = (
      <ProductionStation
        part="body"
        game={game}
        station={station}
        playerPower={props.playerPower}
        actions={props.actions}
        onFocusJob={props.onFocusJob}
        onConsumePill={props.onConsumePill}
        onUseUtilityScroll={props.onUseUtilityScroll}
        onDeliverCommission={props.onDeliverCommission}
        onDeliverAllCommissions={props.onDeliverAllCommissions}
        onManageGear={props.onManageGear}
        onEquipGear={props.onEquipGear}
        heroPortrait={props.heroPortrait}
      />
    );

  return (
    <div className="space-y-4">
      {!inSheet && (
        <BackLink label={props.backLabel ?? "All skills"} onClick={() => onOpenSkill(null)} />
      )}
      {props.inHall ? (
        // Inside its hall: one slim strip (seal, name, level bar); the blurb stays on the skill's record.
        <Panel animate padding="sm">
          <div className="flex items-center gap-3">
            <SkillSeal skill={skill} size={36} />
            <div className="min-w-0 flex-1">
              <h2 className="truncate font-heading text-[17px] font-extrabold leading-tight text-ink">{def.name}</h2>
              <SkillXpStrip className="mt-0.5" compact xp={game.skillXp[skill] ?? 0} rate={xpRate(game, skill)} skill={skill} />
              <SpecialityLine game={game} skill={skill} className="mt-1" />
            </div>
            <WorkmateButton game={game} skill={skill} onPick={(id) => props.actions.setWorkmate(skill, id)} />
            <GarbButton game={game} skill={skill} />
          </div>
        </Panel>
      ) : (
        <Panel animate>
          <div className="flex items-start gap-3">
            <SkillSeal skill={skill} size={48} />
            <div className="min-w-0 flex-1">
              <h2 className="font-heading text-[20px] font-extrabold leading-tight text-ink">{def.name}</h2>
              <p className="sleek-hide text-[12px] leading-snug text-ink-2">{def.blurb}</p>
            </div>
            <WorkmateButton game={game} skill={skill} onPick={(id) => props.actions.setWorkmate(skill, id)} />
          </div>
          <SkillXpStrip className="mt-2.5" xp={game.skillXp[skill] ?? 0} rate={xpRate(game, skill)} skill={skill} />
          {activity && (
            <p className="mt-1.5 truncate text-[12px] font-semibold text-jade">
              {def.verb}: {activity}
            </p>
          )}
        </Panel>
      )}
      {/* What you are doing now, under the level and above the tabs, on every tab (playtest): the tool in your
          hand and the scene at work for a gathering craft, the running job and its scene at a station. */}
      {isGatheringSkill(skill) && (
        <GatheringSkillPage
          part="top"
          game={game}
          skill={skill}
          tab="locations"
          actions={props.actions}
          onPlayLive={props.onPlayLive}
          onOpenSkill={(s) => onOpenSkill(s)}
          heroPortrait={props.heroPortrait}
          onShowTools={() => { focusRibbon(); setTab("tools"); }}
        />
      )}
      {station && !isGatheringSkill(skill) && SKILL_DEFS[skill].group !== "combat" && skill !== "farming" && skill !== "meditation" && skill !== "rites" && (
        <ProductionStation
          part="top"
          game={game}
          station={station}
          playerPower={props.playerPower}
          actions={props.actions}
          onFocusJob={props.onFocusJob}
          onConsumePill={props.onConsumePill}
          onUseUtilityScroll={props.onUseUtilityScroll}
          onDeliverCommission={props.onDeliverCommission}
          onDeliverAllCommissions={props.onDeliverAllCommissions}
          onManageGear={props.onManageGear}
          heroPortrait={props.heroPortrait}
        />
      )}
      <RibbonTabs<AnyTab>
        label={`${def.name} sections`}
        tabs={tabs}
        value={current}
        onChange={setTab}
      />
      <FadeSwitch switchKey={`${skill}-${current}`} index={tabs.findIndex((t) => t.id === current)}>
        {content}
      </FadeSwitch>
    </div>
  );
};

/**
 * Character › Life: one skill's record. Its level and what it is doing now, the way to the place where it is
 * worked, then what each level opens and its mastery (MilestonesList). Combat arts add how they grow.
 */
const SkillRecord: React.FC<LifeSkillsViewProps & { skill: IdleSkillId; inSheet?: boolean }> = (props) => {
  const { game, skill, onOpenSkill, inSheet } = props;
  const def = SKILL_DEFS[skill];
  const activity = currentActivity(game, skill);
  const place = SKILL_PLACE[skill];
  const combat = def.group === "combat";
  const go = () => {
    if (combat && props.onGoHunt) props.onGoHunt();
    else props.onJump?.(place.tab, place.sub);
  };
  // Opened at the very place it is worked (the Abode's Meditation row, a hall's own skill strip): a "To the hall"
  // button would only close the sheet. A place's sub may name a tab inside the hall ("gather:mining"): the hall counts.
  const atPlace = !combat && props.here?.tab === place.tab && props.here?.sub === place.sub.split(":")[0];
  return (
    <div className="space-y-4">
      {!inSheet && <BackLink label={props.backLabel ?? "All skills"} onClick={() => onOpenSkill(null)} />}
      <Panel animate>
        <div className="flex items-start gap-3">
          <SkillSeal skill={skill} size={48} />
          <div className="min-w-0 flex-1">
            {/* In a sheet its title already names the skill. */}
            {!inSheet && <h2 className="font-heading text-[20px] font-extrabold leading-tight text-ink">{def.name}</h2>}
            <p className="text-[12px] leading-snug text-ink-2">{def.blurb}</p>
          </div>
        </div>
        <SkillXpStrip className="mt-2.5" xp={game.skillXp[skill] ?? 0} rate={xpRate(game, skill)} skill={skill} />
        {activity && (
          <p className="mt-1.5 truncate text-[12px] font-semibold text-jade">
            {def.verb}: {activity}
          </p>
        )}
        {(props.onJump || (combat && props.onGoHunt)) && !atPlace && (
          <div className="mt-3 flex items-center gap-2.5 border-t border-[color:var(--hairline)] pt-2.5">
            <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink-2">
              Worked at <span className="font-semibold text-ink">{place.place}</span>
            </p>
            {combat || !game.storyLed || placeOpen(game, place.tab, place.sub) ? (
              <Button variant="primary" size="sm" className="shrink-0" onClick={go}>
                {place.cta} ›
              </Button>
            ) : (
              <span className="shrink-0 text-[12px] font-semibold text-ink-3">Not yet</span>
            )}
          </div>
        )}
      </Panel>
      {combat && <CombatSkillPage game={game} skill={skill} />}
      <SpecialityCard game={game} skill={skill} onChoose={props.actions.chooseSpeciality} />
      <MilestonesList game={game} skill={skill} />
    </div>
  );
};

/** Farming: every crop by unlock level, what it is for, and how fast it grows now. */
const FarmingPage: React.FC<{ game: GameState }> = ({ game }) => {
  const lvl = skillLevel(game, "farming");
  const growMult = calculateEconomyRates(game).growTimeMult;
  const bonus = Math.round(farmingGrowBonus(game) * 1000) / 10;
  return (
    <Panel>
      <ScrollHeader title="Spirit crops" meta={`Lv.${lvl}`} />
      <p className="text-[12.5px] leading-relaxed text-ink-2">
        Herb Terraces (Sect › Garden) · tended crops teach more, the Garden Keeper’s count half · crops grow {bonus}% faster
      </p>
      <Stagger as="ul" className="mt-2 divide-y divide-[color:var(--hairline)]">
        {CROP_ORDER.map((k) => {
          const c = CROPS[k];
          const open = lvl >= c.reqLevel;
          return (
            <li key={k} className={cx("flex items-start gap-3 py-2.5 last:pb-0", !open && "opacity-60 grayscale")}>
              <ItemIcon kind="crop" itemKey={k} size={44} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-[13.5px] font-bold text-ink">{c.name}</span>
                  <span className={cx("shrink-0 text-[11.5px] font-bold tabular-nums", open ? "text-jade" : "text-ink-3")}>Lv.{c.reqLevel}</span>
                </div>
                <div className="text-[11.5px] tabular-nums text-ink-3">
                  {formatDuration(c.time * growMult)} · +{farmingHarvestXp(k)} XP · seed {c.cost} stones · {formatNum(game.seeds[k] ?? 0)} seeds · {formatNum(game.herbs[k] ?? 0)} in store
                </div>
                <p className="text-[11.5px] leading-snug text-jade">{c.uses}</p>
              </div>
            </li>
          );
        })}
      </Stagger>
    </Panel>
  );
};

/** A combat skill: what it does, how it grows, and the way to the hunting grounds. */
const COMBAT_SKILL_TEXT: Record<string, { title: string; text: (lvl: number) => string }> = {
  might: {
    title: "Force",
    text: (lvl) => `Harder blows, every style · Might + 8 × weapon (now ${lvl + 8}) · Fierce stance trains it most`,
  },
  ironbody: {
    title: "Guard",
    text: () => "Foes land less, every style · opens heavier armour · Guarded stance trains it most",
  },
  vitality: {
    title: "Health",
    text: (lvl) => `Health ${COMBAT.hpBase} + ${COMBAT.hpPerIron} a level (now ${COMBAT.hpBase + COMBAT.hpPerIron * lvl}, before armour) · grows with every fight`,
  },
};

const CombatSkillPage: React.FC<{ game: GameState; skill: IdleSkillId; onGoHunt?: () => void }> = ({ game, skill, onGoHunt }) => {
  const lvl = skillLevel(game, skill);
  const shared = skill === "might" || skill === "ironbody" || skill === "vitality";
  const hunting = game.activeTask?.kind === "hunt";
  const using = shared ? hunting : hunting && game.martial?.style === skill;
  const own = COMBAT_SKILL_TEXT[skill];
  // Which gear this skill opens (the Martial overhaul's tiers): weapons for a style, armour for Iron Body.
  const opens: "weapon" | "armour" | null = skill === "ironbody" ? "armour" : shared ? null : "weapon";
  const tiers = Array.from({ length: COMBAT.maxTier }, (_, i) => i + 1);
  return (
    <div className="space-y-4">
      <Panel>
        <ScrollHeader title={own?.title ?? "Accuracy"} />
        <p className="text-[12.5px] leading-relaxed text-ink-2">
          {own
            ? own.text(lvl)
            : "Blows land more often · opens heavier weapons · Precise stance trains it most"}
        </p>
        <p className="mt-2 text-[12px] text-ink-3">
          {using ? "Hunting now · grows as you fight" : "Party companions gain battle XP too"}
        </p>
        {onGoHunt && (
          <Button variant="primary" block className="mt-3" onClick={onGoHunt}>
            {using ? "See the hunt" : "Hunt ›"}
          </Button>
        )}
      </Panel>
      {opens && (
        // When each gear tier opens (playtest: “a clear menu that shows how gear tiers unlock and when”).
        <Panel>
          <ScrollHeader title={opens === "weapon" ? "Weapons it opens" : "Armour it opens"} meta={`Lv.${lvl}`} />
          <p className="-mt-1 mb-2 text-[11.5px] leading-snug text-ink-3">
            {opens === "weapon"
              ? `A tier per hunting ground · each weapon needs ${SKILL_DEFS[skill].name} at the level below`
              : "A tier per hunting ground · every piece but the weapon needs Iron Body at the level below"}
          </p>
          <ul className="divide-y divide-[color:var(--hairline)]">
            {tiers.map((t) => {
              const need = opens === "weapon" ? levelForTier(t) : Math.max(1, levelForTier(t) - COMBAT.ironTrail);
              const ok = lvl >= need;
              const next = !ok && (t === 1 || lvl >= (opens === "weapon" ? levelForTier(t - 1) : Math.max(1, levelForTier(t - 1) - COMBAT.ironTrail)));
              return (
                <li key={t} className={cx("flex min-h-[40px] items-center gap-2.5 py-1.5", !ok && !next && "opacity-55")}>
                  <span
                    className={cx(
                      "grid h-7 w-7 shrink-0 place-items-center rounded-full font-heading text-[12px] font-bold",
                      ok ? "bg-jade text-white" : next ? "border border-gold text-[#8a6418]" : "border border-ink-2/25 text-ink-3"
                    )}
                  >
                    {t}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-semibold text-ink">{ZONES[t - 1]?.gear?.setName ?? `Tier ${t}`}</span>
                    <span className="block truncate text-[11px] text-ink-3">{ZONES[t - 1]?.name ?? ""}</span>
                  </span>
                  <span className={cx("shrink-0 text-[12px] font-bold tabular-nums", ok ? "text-jade" : next ? "text-[#8a6418]" : "text-ink-3")}>
                    {ok ? "Open" : `Lv.${need}`}
                  </span>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}
    </div>
  );
};
