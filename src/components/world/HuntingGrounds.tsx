// World › Hunt: the hunting grounds (Martial Path). Your hunting stats, style and food on top,
// the hunt running in your activity slot, then the fourteen zones with their creatures.

import { openTrails } from "../trails/Trails";
import { SmoothCollapse } from "../ui/SmoothCollapse";
import { TROPHIES } from "../../data/collection";
import { CUB_ODDS, GUARDIAN_MARKS, marksFor, nextMark } from "../../data/martial/guardianMarks";
import { openCollectionLog } from "../collection/CollectionLog";
import { scrollToWork } from "../../utils/scrollToWork";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { formatNum } from "../../utils/formatNum";
import { activeHuntView } from "../../game/huntView";
import type { GameState, IdleSkillId, ResourceKey } from "../../types/game";
import type { CombatStyle, HuntFocus, MonsterDef, ZoneDef } from "../../types/martial";
import { FOCUS_ORDER, HUNT_FOCUS, askLabel, askMet, focusOf, weeklyProgress, weeklyReward } from "../../game/huntFocus";
import { GEAR_LINE_RECIPES } from "../../data/martial/gearLines";
import { getCollection } from "../../game/collectionLog";
import { ZONES } from "../../data/martial/zones";
import { MARTIAL_TUNING as T } from "../../data/martial/tuning";
import { SET_BONUS } from "../../data/martial/gearLines";
import { calculateEconomyRates } from "../../data/gameData";
import { RESOURCES } from "../../data/craftingData";
import {
  bestiaryTier,
  combatLevel,
  combatXpSpread,
  combatGear,
  fightPreview,
  getMartial,
  huntCompanion,
  huntProfile,
  idleEndurance,
  findMonster,
  huntFoeStats,
  masteryDamage,
  masteredCount,
  groundMastered,
  nextGroundAfter,
  masteryXpBonus,
  MASTERY_KILLS,
  monsterStats,
  monsterUnlocked,
  respawnFor,
  zoneCreatures,
  zoneKills,
  groundWritCost,
  isGuardianUnlocked,
  zoneLockReason,
  zoneUnlocked,
} from "../../game/martialEngine";
import type { MartialActions } from "../../hooks/useMartialActions";
import { Button, FoldToggle, InkIcon, ItemIcon, Panel, ProgressBar, ScrollHeader, Seal, Sheet, StatTile, cx, resolveItemArt } from "../ui";
import { Segmented } from "../ui/Segmented";
import type { SealTone } from "../ui";
import { PlaceBanner, Tag } from "./parts";
import { useSleek } from "../../utils/uiStyle";
import { GatheredHere } from "./GatheredHere";
import { formatEta, xpRate } from "../../game/xpTracker";
import { XpDrops } from "../skills/XpDrops";
import { GazetteerStrip } from "./Gazetteer";
import { gazetteerReady } from "../../game/gazetteers";
import { featureOpen } from "../../game/storyUnlocks";
import { artFor } from "../../data/artRegistry";
import { CreatureArt, HuntStage } from "./HuntStage";
import { FoodButton, FoodSheet } from "./FoodSheet";
import { dishHealFor, firstFood, healShare } from "../../game/provisions";
import { HuntCompanionBlock, type HuntRef } from "./HuntCompanion";
import { huntPerks } from "../../data/martial/huntCompanions";
import { emitItemBurst } from "../RewardFlyOverlay";
import { windowOpen } from "../../utils/windowNav";
import { Toggle } from "../ui/Toggle";
import { MartialSetup } from "./MartialSetup";
import { shortName } from "../../data/domains";
import { Lock } from "lucide-react";

const STYLE_META: Record<CombatStyle, { name: string; glyph: string; tone: SealTone }> = {
  blade: { name: "Blade Arts", glyph: "劍", tone: "vermilion" },
  flyingsword: { name: "Flying Sword", glyph: "飛", tone: "jade" },
  spellcraft: { name: "Spellcraft", glyph: "符", tone: "gold" },
};

const STYLE_SHORT: Record<CombatStyle, string> = { blade: "Blade", flyingsword: "Flying Sword", spellcraft: "Spellcraft" };
const SETUP_KEY = "fated-dao:hunt-setup-open";
/** The set bonuses as chips (data/martial/gearLines.ts SET_BONUS), by pieces worn. */
const pct = (v: number) => `+${Math.round(v * 100)}%`;
const SET_SHORT: Record<number, string> = {
  2: `${pct(SET_BONUS[0].attackPct)} ATK`,
  4: `${pct(SET_BONUS[1].defensePct)} DEF · ${pct(SET_BONUS[1].hpPct)} HP`,
  6: `${pct(SET_BONUS[2].zoneDamage)} DMG · ${pct(SET_BONUS[2].zoneSpoils)} spoils on its ground`,
};

export const RISK: Record<string, { label: string; cls: string }> = {
  trivial: { label: "Trivial", cls: "text-ink-3" },
  easy: { label: "Easy", cls: "text-jade" },
  fair: { label: "Fair", cls: "text-[#8a6418]" },
  hard: { label: "Hard", cls: "text-vermilion" },
  deadly: { label: "Deadly", cls: "font-bold text-[#6d1018]" },
};

/** The same risk as a pill (Sleek rows). */
export const RISK_TONE: Record<string, "ink" | "jade" | "gold" | "vermilion"> = { trivial: "ink", easy: "jade", fair: "gold", hard: "vermilion", deadly: "vermilion" };

/** Safe / Risky / Short idle badge: can this hunt run overnight on your health and food? */
export const IdleBadge: React.FC<{ game: GameState; prof: ReturnType<typeof huntProfile>; fp: ReturnType<typeof fightPreview> }> = ({ game, prof, fp }) => {
  const e = idleEndurance(game, prof, fp);
  const autoEat = getMartial(game).autoEat;
  const look =
    e.verdict === "safe"
      ? { glyph: "安", tone: "jade" as SealTone, title: "Safe to idle", cls: "border-jade/35 bg-jade/10 text-jade" }
      : e.verdict === "risky"
      ? { glyph: "險", tone: "gold" as SealTone, title: "Risky idle", cls: "border-gold/45 bg-gold/10 text-[#7c5410]" }
      : { glyph: "危", tone: "vermilion" as SealTone, title: "Won't last idle", cls: "border-vermilion/35 bg-vermilion/10 text-vermilion" };
  const span =
    e.hours === Infinity
      ? "You heal faster than it hurts · no limit"
      : e.hours < 1
      ? `You fall back in ~${Math.max(1, Math.round(e.hours * 60))} min`
      : `Lasts ~${e.hours >= 24 ? `${Math.floor(e.hours / 24)} d ${Math.round(e.hours % 24)} h` : `${e.hours.toFixed(e.hours < 10 ? 1 : 0)} h`}`;
  return (
    <div className={cx("flex items-start gap-2.5 rounded-lg border px-3 py-2", look.cls)}>
      <Seal glyph={look.glyph} tone={look.tone} size={26} />
      <div className="min-w-0 flex-1 text-[12px] leading-snug">
        <div className="text-[13px] font-bold">{look.title}</div>
        <div className="text-ink-2">
          {span}
          {e.hours !== Infinity && !autoEat ? " · food not counted (Auto-eat off)" : ""}
        </div>
      </div>
    </div>
  );
};

const lineSize = (zi: number) => GEAR_LINE_RECIPES.filter((r) => r.line === zi).length;
const lineOwned = (game: GameState, zi: number) =>
  GEAR_LINE_RECIPES.filter((r) => r.line === zi && (getCollection(game).got[`gear:${r.id}`] ?? 0) > 0).length;
const fmtSec = (ms: number) => (ms < 60000 ? `${Math.round(ms / 1000)}s` : `${(ms / 60000).toFixed(1)}m`);
const n = (v: number) => formatNum(Math.round(v));

export const HuntingGrounds: React.FC<{
  game: GameState;
  actions: MartialActions;
  onOpenCooking?: () => void;
  /** Open a gathering craft (the "Gathered here" row of a ground). */
  onOpenSkill?: (skill: IdleSkillId) => void;
  heroPortrait?: string;
}> = ({ game, actions, onOpenCooking, onOpenSkill, heroPortrait }) => {
  const rates = useMemo(() => calculateEconomyRates(game), [game]);
  const prof = useMemo(() => huntProfile(game, rates), [game, rates]);
  const waiting = useMemo(() => combatGear(game).tooHigh, [game]);
  const m = getMartial(game);
  const hunt = game.activeTask?.kind === "hunt" ? game.activeTask : null;
  const highestOpen = ZONES.reduce((best, _z, i) => (zoneUnlocked(game, i) ? i : best), 0);
  // A grove hunt (martialEngine.groveHunt) is listed with the groves, not on a ground's card.
  const huntZone = hunt && !findMonster(hunt.monsterId)?.grove ? ZONES.findIndex((z) => z.id === hunt.zoneId) : -1;
  const [openZone, setOpenZoneRaw] = useState<number>(huntZone >= 0 ? huntZone : highestOpen);
  // A ground folding away keeps its contents while it eases shut (SmoothCollapse), so the list below glides.
  const [writArmed, setWritArmed] = useState(-1);
  const sleek = useSleek();
  const setOpenZone = setOpenZoneRaw;
  const [sheet, setSheet] = useState<{ zi: number; monster: MonsterDef } | null>(null);
  const [foodOpen, setFoodOpen] = useState(false);
  // The setup (style, food, companion) folds into one line; whether it is open is remembered on this phone.
  const [setupOpen, setSetupOpen] = useState(() => {
    try {
      return localStorage.getItem(SETUP_KEY) === "1";
    } catch {
      return false;
    }
  });
  const setSetup = (open: boolean) => {
    setSetupOpen(open);
    try {
      localStorage.setItem(SETUP_KEY, open ? "1" : "0");
    } catch {
      /* private mode: just not remembered */
    }
  };

  // The dish eaten first: your choice, else the best healer you hold (under "best first" the header named no dish).
  const dish = firstFood(game);
  const dishCount = dish ? game.lifeSkills.dishes[dish.id] ?? 0 : 0;
  const totalFood = Object.values(game.lifeSkills?.dishes ?? {}).reduce((s, v) => s + (v ?? 0), 0);
  const sets = Object.entries(rates.protoGearBonus.sets).filter(([, c]) => c >= 2);
  // The count is on the food tile beside it (with it here too, the line cut off your hunting companion).
  const foodLabel = totalFood === 0 ? "No food" : dish ? dish.name : "Best first";
  const huntMate = huntCompanion(game);
  const companionLabel = huntMate ? `with ${shortName(huntMate.name)}` : "Alone";
  // What a companion's effects are measured against: the creature you hunt, or the first of your best open region.
  const refHunt = useMemo<HuntRef | null>(() => {
    const zi = huntZone >= 0 ? huntZone : highestOpen;
    const zone = ZONES[zi];
    if (!zone) return null;
    // A grove's beast too (martialEngine.groveHunt).
    const target = hunt ? findMonster(hunt.monsterId) : null;
    if (target) return { monster: target.monster, ms: huntFoeStats(target), kills: m.kills[target.monster.id] ?? 0 };
    const mon = zone.monsters[0];
    return mon ? { monster: mon, ms: monsterStats(zi, mon.rank), kills: m.kills[mon.id] ?? 0 } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [huntZone, highestOpen, hunt?.monsterId, m.kills]);

  // Each part is built once per change of what it shows: folding one (the setup, a ground) leaves the others as they
  // are instead of rebuilding the whole page in the same frame as the fold (owner, Dec 2026: folds felt janky).
  const setupEl = useMemo(
    () =>
        setupOpen && (
          <div className="pt-3">
            <MartialSetup
              game={game}
              prof={prof}
              style={m.style}
              stance={m.stance ?? "balanced"}
              onStyle={(s) => actions.setStyle(s)}
              onStance={(st) => actions.setStance(st)}
            >
              {waiting.length > 0 && (
                <p className="mt-2 px-0.5 text-[11.5px] font-semibold leading-snug text-gold">
                  {waiting.length === 1 ? `${waiting[0].name} needs` : `${waiting.length} worn pieces need`} a higher level
                </p>
              )}
              {/* Worn sets as chips (one per set), then what they give, short. */}
              {sets.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {sets.map(([line, c]) => (
                    <Tag key={line} tone="violet">
                      {ZONES[Number(line)]?.gear?.prefix ?? ZONES[Number(line)]?.name} ×{c}
                    </Tag>
                  ))}
                  {SET_BONUS.filter((b) => sets.some(([, c]) => c >= b.pieces)).map((b) => (
                    <Tag key={b.pieces}>{SET_SHORT[b.pieces]}</Tag>
                  ))}
                </div>
              )}
            </MartialSetup>

            {/* Food */}
            <div className="mt-3 rounded-md border border-ink/10 bg-paper-2/70 p-2.5">
              <div className="flex items-center gap-2.5">
                <button type="button" className="pressable shrink-0" onClick={() => setFoodOpen(true)} aria-label="Choose food">
                  {dish ? <ItemIcon kind="dish" itemKey={dish.id} size={40} /> : <Seal glyph="食" tone="muted" size={40} />}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-bold text-ink">{dish ? dish.name : "No food chosen"}</div>
                  <div className="text-[11.5px] text-ink-3">
                    {/* The count sits in the line, not on the picture (it covered the dish). */}
                    {dish ? `Heals ${healShare(game, dish, prof.maxHp)}% · ${formatNum(dishHealFor(game, dish))} · ${formatNum(dishCount)} left` : ""}
                    {!dish || totalFood !== dishCount
                      ? `${dish ? " · " : ""}${formatNum(totalFood)} ${totalFood === 1 ? "dish" : "dishes"} in the bag`
                      : ""}
                  </div>
                </div>
              </div>
              <Toggle on={m.autoEat} onChange={() => actions.toggleAutoEat()} label="Auto-eat" className="mt-1.5 w-full" />
              {m.autoEat && (
                <label className="mt-1 flex items-center gap-2 text-[12px] text-ink-2">
                  <span className="shrink-0">Eat below</span>
                  <input
                    type="range"
                    min={20}
                    max={90}
                    step={5}
                    value={Math.round(m.eatAt * 100)}
                    onChange={(e) => actions.setEatAt(Number(e.target.value) / 100)}
                    className="h-2 min-w-0 flex-1 accent-[var(--jade)]"
                    aria-label="Eat when health falls below"
                  />
                  <span className="w-9 shrink-0 text-right font-bold tabular-nums text-jade">{Math.round(m.eatAt * 100)}%</span>
                </label>
              )}
              {totalFood === 0 && (
                <p className="mt-1.5 text-[11.5px] leading-snug text-vermilion">
                  No food · you fall back at low health{" "}
                  {onOpenCooking && featureOpen(game, "kitchen") && (
                    <button type="button" className="font-bold underline underline-offset-2" onClick={onOpenCooking}>
                      Cook something
                    </button>
                  )}
                </p>
              )}
            </div>

            {/* Move on when mastered (martialEngine.climbAfterMastery), and what your mastered creatures give. */}
            <div className="mt-3 rounded-md border border-ink/10 bg-paper-2/70 p-2.5">
              <Toggle on={m.moveOnMastered === true} onChange={() => actions.toggleMoveOnMastered()} label="Move on when mastered" className="w-full" />
              <div className="mt-1 text-[11.5px] text-ink-3">
                {masteredCount(game)} mastered · +{Math.round(masteryXpBonus(game) * 100)}% hunting XP
              </div>
            </div>

            {/* The companion hunting beside you (one at most). */}
            <HuntCompanionBlock game={game} refHunt={refHunt} onPick={actions.setCompanion} />
          </div>
        ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [setupOpen, game, prof, waiting, refHunt, actions, onOpenCooking]
  );
  const huntEl = useMemo(
    () =>
      hunt && (
        <div data-work-top="">
          <ActiveHunt game={game} prof={prof} heroPortrait={heroPortrait} onStop={actions.stopHunt} onMoveOn={(zoneId, monId) => actions.startHunt(zoneId, monId)} />
        </div>
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [hunt, game, prof, heroPortrait, actions]
  );
  const zonesEl = useMemo(
    () =>
      ZONES.map((zone, zi) => {
        const open = zoneUnlocked(game, zi);
        const lock = open ? null : zoneLockReason(game, zi);
        const writCost = open ? null : groundWritCost(game, zi);
        // Shut by the last ground's guardian, which is ready to be hunted: the way to it from here (the climb on a
        // mastered ground stalled on the elite, with nothing pointing at the guardian, Dec 2026).
        const prevZone = zi > 0 ? ZONES[zi - 1] : undefined;
        const guardianFirst =
          !open && prevZone && !m.bossesDefeated.includes(prevZone.id) && isGuardianUnlocked(game, zi - 1) && hunt?.monsterId !== prevZone.boss.id ? prevZone : undefined;
        if (!open && zi > highestOpen + 1) return null; // show only the next locked zone
        const expanded = open && openZone === zi;
        const first = monsterStats(zi, 1).level;
        const last = monsterStats(zi, 10).level;
        // Outgrown: well past its guardian, so its creatures teach little; its keepsakes keep for later.
        const outgrown = open && combatLevel(game) >= last + 6 && zi < ZONES.length - 1;
        return (
          <Panel key={zone.id} padding="sm">
            <button
              type="button"
              className={cx("pressable flex w-full items-center gap-3 text-left", !open && "opacity-70")}
              onClick={() => open && setOpenZone(expanded ? -1 : zi)}
              aria-expanded={expanded}
              disabled={!open}
            >
              {sleek ? (
                // Sleek: the ground's painting as its badge, the facts as pills (IdleMMO-style rows).
                <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-paper-3">
                  {artFor("zones", zone.id, true) && <img src={artFor("zones", zone.id, true)} alt="" loading="lazy" decoding="async" className={cx("h-full w-full object-cover", !open && "opacity-40 grayscale")} />}
                  {!open && (
                    <span className="absolute inset-0 grid place-items-center text-ink" aria-hidden="true">
                      <Lock className="h-[18px] w-[18px]" />
                    </span>
                  )}
                </span>
              ) : open ? (
                <Seal glyph={String(zi + 1)} tone={huntZone === zi ? "vermilion" : "ink"} size={30} />
              ) : (
                <span className="grid h-[30px] w-[30px] shrink-0 place-items-center text-ink-3" aria-hidden="true">
                  <Lock className="h-[18px] w-[18px]" />
                </span>
              )}
              {sleek ? (
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold leading-snug text-ink">{zone.name}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-1">
                    <Tag>Lv {first}–{last}</Tag>
                    {open ? (
                      <>
                        {zoneKills(game, zone) > 0 && <Tag>{formatNum(zoneKills(game, zone))} slain</Tag>}
                        {groundMastered(game, zi) && <Tag tone="gold">Mastered</Tag>}
                        {huntZone === zi && <Tag tone="vermilion">Hunting</Tag>}
                        {focusOf(game, zone.id) !== "even" && <Tag>{HUNT_FOCUS[focusOf(game, zone.id)].name}</Tag>}
                        {outgrown && !groundMastered(game, zi) && <Tag>Outgrown</Tag>}
                      </>
                    ) : (
                      <span className="truncate text-[11px] text-ink-3">{lock}</span>
                    )}
                  </span>
                </span>
              ) : (
                <span className="min-w-0 flex-1">
                  <span className="block font-heading text-[15.5px] leading-snug text-ink">{zone.name}</span>
                  <span className="block text-[11.5px] leading-snug text-ink-3">
                    Lv {first}–{last} · {open ? `${formatNum(zoneKills(game, zone))} slain${groundMastered(game, zi) ? " · Mastered" : outgrown ? " · Outgrown" : ""}` : lock}
                  </span>
                </span>
              )}
              {open && gazetteerReady(game, zi) && (
                <span className="gz-ready-dot h-2.5 w-2.5 shrink-0 rounded-full bg-gold" aria-label="A gazetteer chapter is ready to seal" />
              )}
              {open && <FoldToggle open={expanded} />}
            </button>
            {guardianFirst && (
              <div className="mt-2 flex items-center gap-2.5 border-t border-[color:var(--hairline)] pt-2">
                <p className="min-w-0 flex-1 truncate text-[11.5px] leading-snug text-ink-3">{guardianFirst.boss.name}</p>
                <Button size="sm" variant="gold" onClick={() => setSheet({ zi: zi - 1, monster: guardianFirst.boss })}>
                  Hunt the guardian ›
                </Button>
              </div>
            )}
            {writCost !== null && (
              // A hunting writ: press on with the sword before your realm reaches the ground (owner, Dec 2026). Two taps,
              // so a stray one doesn't spend a fortune.
              <div className="mt-2 flex items-center gap-2.5 border-t border-[color:var(--hairline)] pt-2">
                <p className="min-w-0 flex-1 text-[11.5px] leading-snug text-ink-3">
                  {writArmed === zi ? "Opens it for good" : "Or a hunting writ · opens it before your realm"}
                </p>
                <Button
                  size="sm"
                  variant={writArmed === zi ? "primary" : "ghost"}
                  disabled={game.stones < writCost}
                  onClick={() => {
                    if (writArmed === zi) {
                      setWritArmed(-1);
                      actions.buyWrit(zi);
                    } else setWritArmed(zi);
                  }}
                >
                  {writArmed === zi ? `Pay ${formatNum(writCost)}` : `Writ · ${formatNum(writCost)} stones`}
                </Button>
              </div>
            )}
            <SmoothCollapse open={expanded}>
              {expanded && (
                  <div className="pt-2">
                    <PlaceBanner src={artFor("zones", zone.id, "mid")} className="mb-2 h-[110px] w-full" />
                    <GazetteerStrip game={game} zi={zi} onClaim={actions.claimGazetteer} />
                    <p className="mb-2 text-[12px] italic leading-relaxed text-ink-2">{zone.desc}</p>
                    <GroundFocus game={game} zi={zi} onFocus={(f) => actions.setFocus(zone.id, f)} />
                    <ul className="divide-y divide-[color:var(--hairline)]">
                      {zoneCreatures(zone).map((mon) => (
                        <MonsterRow
                          key={mon.id}
                          game={game}
                          zone={zone}
                          zi={zi}
                          monster={mon}
                          prof={prof}
                          hunting={hunt?.monsterId === mon.id}
                          sleek={sleek}
                          onOpen={() => setSheet({ zi, monster: mon })}
                        />
                      ))}
                    </ul>
                    <GatheredHere zi={zi} title="Gathered here" game={game} onOpenSkill={onOpenSkill} collapsible />
                    {/* Its gear line is forged from its spoils: the way from this hunt to the Forge. */}
                    {onOpenSkill && (
                      <div className="mt-3 flex items-center gap-2 border-t border-[color:var(--hairline)] pt-3">
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-semibold text-ink">{zone.gear?.setName ?? `${zone.name} gear`}</span>
                          <span className="block text-[11.5px] text-ink-3">
                            {lineOwned(game, zi)}/{lineSize(zi)} pieces · forged from its spoils
                          </span>
                        </span>
                        <Button size="sm" variant="ghost" onClick={() => onOpenSkill("forging")}>
                          Forge
                        </Button>
                      </div>
                    )}
                  </div>
              )}
            </SmoothCollapse>
          </Panel>
        );
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [game, prof, openZone, writArmed, huntZone, highestOpen, hunt?.monsterId, actions, onOpenSkill, sleek]
  );

  return (
    <div className="space-y-4">
      {/* ------------------------------------------------ your hunting setup: one line that opens it */}
      <Panel padding="sm">
        <div className="flex items-center gap-2">
        <button
          type="button"
          className="pressable flex min-w-0 flex-1 items-center gap-3 text-left"
          onClick={() => setSetup(!setupOpen)}
          aria-expanded={setupOpen}
        >
          <Seal glyph={STYLE_META[m.style].glyph} tone={STYLE_META[m.style].tone} size={30} />
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="whitespace-nowrap font-heading text-[15.5px] leading-snug text-ink">The Martial Path</span>
              <span className="min-w-0 truncate text-[11.5px] tabular-nums text-ink-3" title="Combat level">Lv {combatLevel(game)}</span>
            </span>
            <span className="block truncate text-[12px] font-semibold leading-snug text-ink-2">
              {/* The dish comes last: its tile sits beside this line, so it is the part that may be cut. */}
              {STYLE_SHORT[m.style]} · {companionLabel} · <span className={cx(totalFood === 0 && "text-vermilion")}>{foodLabel}</span>
            </span>
          </span>
        </button>
        {/* Food at hand without opening the setup (owner, Dec 2026: pick it where you fight, not in the Bag). */}
        <FoodButton dish={dish} count={dishCount} empty={totalFood === 0} onClick={() => setFoodOpen(true)} />
        <button type="button" className="pressable shrink-0" onClick={() => setSetup(!setupOpen)} aria-label={setupOpen ? "Fold the setup" : "Open the setup"}>
          <FoldToggle open={setupOpen} />
        </button>
        </div>
        <SmoothCollapse open={Boolean(setupOpen)}>
        {setupEl}
        </SmoothCollapse>
        {/* The Log and Trails live in Character › Life; a small link each here (audit: they were on both pages). */}
        <div className="mt-1 flex gap-4 pl-[42px] text-[12px] font-semibold text-gold">
          <button type="button" className="pressable min-h-[36px]" onClick={() => openCollectionLog()}>
            Collection Log ›
          </button>
          {game.trails && (
            <button type="button" className="pressable min-h-[36px]" onClick={openTrails}>
              Treasure Trails ›
            </button>
          )}
        </div>
      </Panel>

      {/* ------------------------------------------------ the hunt in progress */}
      {/* The running hunt, like gathering and crafting: starting one brings it into view (scrollToWork). */}
      {huntEl}

      {/* ------------------------------------------------ zones */}
      <ScrollHeader title="Hunting grounds" meta={`${highestOpen + 1}/${ZONES.length} open`} className="mb-0 mt-1" />
      {zonesEl}

      <MonsterSheet
        game={game}
        prof={prof}
        sheet={sheet}
        hunting={Boolean(sheet && hunt?.monsterId === sheet.monster.id)}
        onClose={() => setSheet(null)}
        actions={actions}
      />
      <FoodSheet game={game} open={foodOpen} onClose={() => setFoodOpen(false)} onPick={(id) => actions.setProvision(id)} onOpenCooking={onOpenCooking} />
    </div>
  );
};

// A ground whose every creature is mastered (martialEngine.groundMastered): it says so, in the voice of whoever hunts
// beside you, and offers the next ground (owner, Dec 2026: a night of kills went into a ground with nothing left to give).
const MASTERED_LINES = [
  "“Nothing here can teach you more. The next ground is waiting.”",
  "“They scatter before you draw. Let's go where something still fights back.”",
  "“You've learned every trick these creatures know. Shall we find new ones?”",
];

/** What this ground is hunted for, and its week's hunt (game/huntFocus.ts): one tray, one fact line, one bar. */
const GroundFocus: React.FC<{ game: GameState; zi: number; onFocus: (f: HuntFocus) => void }> = ({ game, zi, onFocus }) => {
  const zone = ZONES[zi];
  const focus = focusOf(game, zone.id);
  const wk = weeklyProgress(game, zi);
  const met = !wk.done && askMet(game, zi, wk.ask, combatGear(game).sets);
  const r = weeklyReward(zi);
  return (
    <div className="mb-2 space-y-1.5">
      <Segmented
        label="Hunt for"
        value={focus}
        onChange={onFocus}
        options={FOCUS_ORDER.map((f) => ({ id: f, label: <span className="text-[11.5px] font-bold leading-tight">{HUNT_FOCUS[f].name}</span> }))}
      />
      <p className="px-0.5 text-[11.5px] leading-snug text-ink-3">{HUNT_FOCUS[focus].line}</p>
      <div className="rounded-md border border-ink/10 bg-paper-2/70 px-2.5 py-2">
        <div className="flex items-baseline gap-2 text-[12px]">
          <span className="shrink-0 font-bold text-ink">This week</span>
          <span className={cx("min-w-0 flex-1 truncate font-semibold", wk.done ? "text-ink-3" : met ? "text-jade" : "text-ink-2")}>{askLabel(wk.ask)}</span>
          <span className="shrink-0 tabular-nums text-ink-3">{wk.done ? "Done" : `${wk.kills}/${wk.need}`}</span>
        </div>
        <ProgressBar value={wk.kills / wk.need} size="sm" tone={wk.done ? "gold" : "jade"} label={`This week ${wk.kills} of ${wk.need}`} className="mt-1.5" />
        {!wk.done && (
          <p className="mt-1 truncate text-[11px] tabular-nums text-ink-3">
            +{formatNum(r.stones)}◆ · +{r.essence} Essence{r.material ? ` · +${r.material.amount} ${RESOURCES[r.material.key]?.name ?? "spoils"}` : ""}
          </p>
        )}
      </div>
    </div>
  );
};

const GroundMastered: React.FC<{ game: GameState; zi: number; companionName?: string; onMoveOn: (zoneId: string, monsterId: string) => void }> = ({
  game,
  zi,
  companionName,
  onMoveOn,
}) => {
  const zone = ZONES[zi];
  const next = nextGroundAfter(game, zi);
  const nextZone = next ? ZONES[next.zi] : undefined;
  const line = MASTERED_LINES[zi % MASTERED_LINES.length];
  return (
    <div className="mt-2.5 flex items-start gap-2.5 rounded-lg border border-gold/50 bg-gold/[0.07] p-2.5">
      <Seal glyph="精" tone="gold" size={30} />
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] font-bold text-ink">{zone.name} mastered</div>
        <p className="mt-0.5 text-[12px] italic leading-snug text-ink-2">
          {companionName ? `${companionName}: ${line}` : `The creatures of ${zone.name.replace(/^The /, "the ")} scatter at your step. Nothing here can teach you more.`}
        </p>
        {nextZone && !next?.open && <p className="mt-1 text-[11.5px] text-ink-3">Next · {nextZone.name} · {zoneLockReason(game, next!.zi)}</p>}
        {next && nextZone && next.open && (
          <Button size="sm" variant="gold" className="mt-2" onClick={() => onMoveOn(nextZone.id, next.monster.id)}>
            On to {nextZone.name}
          </Button>
        )}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------------- rows & sheets

const ActiveHunt: React.FC<{
  game: GameState;
  prof: ReturnType<typeof huntProfile>;
  heroPortrait?: string;
  onStop: () => void;
  onMoveOn: (zoneId: string, monsterId: string) => void;
}> = ({ game, prof, heroPortrait, onStop, onMoveOn }) => {
  const hunt = game.activeTask?.kind === "hunt" ? game.activeTask : null;
  const m = getMartial(game);
  const comp = huntCompanion(game);
  const stageRef = useRef<HTMLDivElement>(null);
  // Your cut-out figure (Gemini, figures/hero/*) once it exists: the ready pose, this style’s strike, the walk and the flinch.
  const heroFigure = useMemo(() => {
    // The scene draws a figure about 130 px tall: its tile copy, not the 1000 px painting.
    const ready = artFor("figures/hero", "ready", "tile");
    if (!ready) return undefined;
    const strikeId = prof.style === "blade" ? "blade_strike" : prof.style === "flyingsword" ? "flyingsword_cast" : "spellcraft_cast";
    return { ready, strike: artFor("figures/hero", strikeId, "tile"), walk: artFor("figures/hero", "walk", "tile"), hurt: artFor("figures/hero", "hurt", "tile") };
  }, [prof.style]);
  // Each kill's spoils pop out of the fallen creature, each as its own illustration, and fly into the loot feed.
  const lastSpoilsAt = useRef(m.lastSpoils?.at ?? 0);
  // A keepsake (Collection Log): the scene flashes gold, like a rare find should.
  const [goldAt, setGoldAt] = useState(0);
  useEffect(() => {
    const sp = m.lastSpoils;
    if (!sp || sp.at <= lastSpoilsAt.current) return;
    lastSpoilsAt.current = sp.at;
    if (Date.now() - sp.at > 4000 || windowOpen()) return; // offline catch-up, or a window over the scene: no fireworks
    if (sp.trophy) setGoldAt(sp.at);
    const items = (Object.entries(sp.drops) as [ResourceKey, number][])
      .filter(([, q]) => q > 0)
      .map(([k, q]) => ({ src: resolveItemArt("resource", k).src ?? undefined, name: RESOURCES[k]?.name ?? k, qty: q }));
    if (sp.trophy) items.unshift({ src: artFor("trophies", sp.monsterId, true) ?? artFor("creatures", sp.monsterId, true), name: TROPHIES[sp.monsterId]?.name ?? "Keepsake", qty: 1 });
    const r = stageRef.current?.getBoundingClientRect();
    if (items.length && r) emitItemBurst(items, { x: r.left + r.width * 0.76, y: r.top + r.height * 0.6 });
  }, [m.lastSpoils]);
  // A ground's creature, or a grove's beast on the idle hunt (martialEngine.groveHunt): where the fight is, the walk, your
  // health (game/huntView.ts, shared with the combat scene check).
  const view = activeHuntView(game, prof);
  if (!hunt || !view) return null;
  const { target, ms, fp, respawn, cycle, walking, cyclePos, shownHp, hpShare } = view;
  const { zone, monster: mon, grove } = target;
  const styleRate = xpRate(game, m.style);
  return (
    <Panel animate className="border-l-4 border-vermilion">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">{grove ? `Grove · ${grove.name}` : `Hunting · ${zone.name}`}</div>
          <div className="truncate font-heading text-[16.5px] leading-snug text-ink">{mon.name}</div>
          <div className="text-[11.5px] tabular-nums text-ink-3">
            Lv {ms.level} · {formatNum((m.kills[mon.id] ?? 0))} slain · ~{grove ? fp.killsPerHour.toFixed(1) : Math.round(fp.killsPerHour)}/h · {fmtSec(cycle)} each
          </div>
          {/* A grove's spoils at each kill: its stones, its materials, its gear chance (martialEngine.rollGroveKill). */}
          {grove && (
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <Tag tone="gold">{formatNum(grove.rewardStones)} stones</Tag>
              {grove.drops.map((d) => (
                <ItemIcon key={d.key} kind="resource" itemKey={d.key} size={20} />
              ))}
              <Tag tone="violet">{Math.round(grove.gearDropChance * 100)}% gear</Tag>
            </div>
          )}
          {/* The XP tracker for your style (game/xpTracker.ts): its pace here and when it levels. */}
          {styleRate && (
            <div className="xp-pace relative mt-0.5 flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-semibold tabular-nums text-jade">
              {/* XP drops for your style rise from its pace line as each kill teaches it. */}
              <XpDrops skill={m.style} xp={game.skillXp[m.style] ?? 0} className="pointer-events-none absolute -top-1 right-0 z-[6] flex -translate-y-full flex-col items-end gap-0.5" />
              <span className="xp-pace-dot h-1.5 w-1.5 shrink-0 rounded-full bg-jade" aria-hidden="true" />
              {/* Whole, on two lines if need be: the phone cut the time to the next level off (owner, Dec 2026). */}
              <span className="whitespace-nowrap">≈ {formatNum(Math.round(styleRate.perHour))} {STYLE_META[m.style].name} XP/h{styleRate.msToNext !== null && " ·"}</span>
              {styleRate.msToNext !== null && <span className="whitespace-nowrap">Lv.{styleRate.nextLevel} in {formatEta(styleRate.msToNext)}</span>}
              {/* Like crafting's "outgrown": this creature teaches less once you're past it (martialEngine.huntXpFade). */}
              {(fp.xpFade < 1 || fp.xpPace < 0.9) && (
                <Tag className="shrink-0">{fp.xpFade < 1 ? "Outgrown" : "Quick kill"} · {Math.round(fp.xpFade * fp.xpPace * 100)}% XP</Tag>
              )}
            </div>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={onStop}>
          Stop
        </Button>
      </div>
      {!grove && groundMastered(game, target.zi) && <GroundMastered game={game} zi={target.zi} companionName={comp?.name} onMoveOn={onMoveOn} />}
      <div ref={stageRef} className="relative">
        {goldAt > 0 && <span key={goldAt} className="hunt-gold-flash pointer-events-none absolute inset-0 z-[7] mt-2.5 rounded-lg" aria-hidden="true" />}
        <HuntStage
          className="mt-2.5"
          monster={mon}
          heroPortrait={heroPortrait}
          heroFigure={heroFigure}
          heroMs={prof.attackMs}
          foeMs={view.foeMs}
          fightDone={view.fightDone}
          hit={fp.hit}
          foeHit={view.foeHit}
          combatStyle={prof.style}
          progressMs={cyclePos}
          fightMs={fp.fightMs}
          respawnMs={respawn}
          kills={m.kills[mon.id] ?? 0}
          crit={prof.crit}
          heroHp={{ value: shownHp, max: prof.maxHp, low: hpShare < m.eatAt }}
          foeHp={ms.hp}
          backdrop={artFor("zones", zone.id, "mid")}
          region={zone.id}
          walkCaption={grove && walking ? `The alpha returns · ${formatEta(-hunt.progressMs)}` : undefined}
          companion={
            comp
              ? {
                  name: comp.name,
                  portrait: comp.portraitUrl,
                  figure: artFor("figures/companions", comp.id, "tile"),
                  perks: huntPerks(comp).map((d) => d.kind),
                }
              : undefined
          }
        />
      </div>
      {/* The last kill, on one line of its own (the space is kept, so nothing below moves when it changes); only this
          creature's, so a new hunt doesn't carry the last one's line until its first kill. */}
      <p className="mt-2 h-[17px] truncate text-[11.5px] leading-[17px] text-ink-3">
        {m.recent[0]?.monsterId === mon.id && (
          <span key={m.recent[0].at} className="anim-fade">
            {m.recent[0].text}
          </span>
        )}
      </p>
    </Panel>
  );
};

const MonsterRow: React.FC<{
  game: GameState;
  zone: ZoneDef;
  zi: number;
  monster: MonsterDef;
  prof: ReturnType<typeof huntProfile>;
  hunting: boolean;
  sleek?: boolean;
  onOpen: () => void;
}> = ({ game, zone, zi, monster, prof, hunting, sleek, onOpen }) => {
  const ms = monsterStats(zi, monster.rank);
  const m = getMartial(game);
  const kills = m.kills[monster.id] ?? 0;
  const unlocked = monsterUnlocked(game, zone, monster);
  const fp = fightPreview(prof, monster, ms, kills);
  const isBoss = monster.rank === 10;
  const isElite = monster.rank === 9;
  // A guardian not yet felled still holds the next ground shut: no "outgrown" note on it, which read as "don't bother".
  const fade = isBoss && !m.bossesDefeated.includes(zone.id) ? false : fp.xpFade < 1 || fp.xpPace < 0.9;
  const lockText = isElite
    ? `Slay ${T.eliteUnlockKills} here (${Math.min(zoneKills(game, zone), T.eliteUnlockKills)}/${T.eliteUnlockKills})`
    : `Slay the elite ${T.bossUnlockEliteKills}× (${Math.min(m.kills[zone.elite.id] ?? 0, T.bossUnlockEliteKills)}/${T.bossUnlockEliteKills})`;
  const known = kills > 0;
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className="pressable flex w-full items-center gap-2.5 py-2.5 text-left"
      >
        {unlocked ? (
          // Sleek: mastery is a small gold dot on the creature's corner, so every row keeps one chip line (a square seal
          // there hid part of the creature).
          <span className="relative shrink-0">
            <CreatureArt monster={monster} tone={hunting ? "vermilion" : isBoss ? "gold" : isElite ? "jade" : "ink"} size={34} />
            {sleek && kills >= MASTERY_KILLS && (
              <span role="img" aria-label="Mastered" className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-paper" />
            )}
          </span>
        ) : (
          <Seal glyph="?" tone="muted" size={34} />
        )}
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-1.5">
            <span className={cx("truncate text-[13.5px] font-bold", unlocked ? "text-ink" : "text-ink-3")}>
              {unlocked || known ? monster.name : isBoss ? "The Guardian" : "Something stirs…"}
            </span>
            {isBoss && <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-[#8a6418]">Guardian</span>}
            {isElite && <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-jade">Elite</span>}
            {sleek && hunting && <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-vermilion">Hunting</span>}
          </span>
          {sleek && unlocked ? (
            // Sleek: level, risk, matchup and an outgrown note as pills on one line; health, attack, kills and
            // mastery live in its sheet.
            <span className="mt-1 flex items-center gap-1 overflow-hidden">
              <Tag>Lv {ms.level}</Tag>
              <Tag tone={RISK_TONE[fp.risk]}>{RISK[fp.risk].label}</Tag>
              {fp.matchup !== "even" && <Tag tone={fp.matchup === "weak" ? "jade" : "vermilion"}>{fp.matchup === "weak" ? "Weak ▲" : "Resists ▼"}</Tag>}
              {fade && <Tag>{Math.round(fp.xpFade * fp.xpPace * 100)}% XP</Tag>}
            </span>
          ) : (
          <span className="block text-[11.5px] tabular-nums text-ink-3">
            {unlocked
              ? `Lv ${ms.level} · HP ${n(ms.hp)} · ATK ${n(ms.atk)}${kills ? ` · ${n(kills)} slain` : ""}${kills >= MASTERY_KILLS ? " · mastered" : ""}${fade ? ` · ${fp.xpFade < 1 ? "outgrown" : "quick kill"}, XP ${Math.round(fp.xpFade * fp.xpPace * 100)}%` : ""}`
              : lockText}
          </span>
          )}
        </span>
        {!sleek && unlocked && (
          <span className="flex shrink-0 flex-col items-end gap-0.5 text-[11px]">
            <span className={RISK[fp.risk].cls}>{RISK[fp.risk].label}</span>
            {fp.matchup !== "even" && (
              <span className={fp.matchup === "weak" ? "text-jade" : "text-vermilion"}>{fp.matchup === "weak" ? "Weak ▲" : "Resists ▼"}</span>
            )}
          </span>
        )}
        {!sleek && hunting && <span className="shrink-0 rounded-full bg-vermilion px-2 py-0.5 text-[11px] font-bold text-white">Hunting</span>}
        {sleek && unlocked && <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />}
      </button>
    </li>
  );
};

/** A guardian's three marks (25, 100, 500 falls), lit as you earn them, and what they give on its ground. */
const GuardianMarks: React.FC<{ kills: number }> = ({ kills }) => {
  const got = marksFor(kills);
  const next = nextMark(kills);
  return (
    <div className="rounded-md border border-gold/30 px-2.5 py-2">
      <div className="flex items-center gap-2">
        {GUARDIAN_MARKS.map((mk) => (
          <span
            key={mk.at}
            className={cx(
              "grid h-8 w-8 shrink-0 place-items-center rounded-full font-heading text-[12px] font-bold",
              kills >= mk.at ? "bg-[linear-gradient(160deg,var(--gold-2),var(--gold))] text-[#2a1d08]" : "border border-dashed border-ink-2/30 text-ink-3"
            )}
          >
            {mk.roman}
          </span>
        ))}
        <span className="min-w-0 flex-1 text-right text-[11.5px] leading-snug tabular-nums text-ink-3">
          {n(kills)} felled
          {next ? ` · Mark ${next.roman} at ${next.at}` : ""}
          {got.length > 0 && (
            <span className="block font-semibold text-jade">
              +{Math.round(got.reduce((s2, x) => s2 + x.dmg, 0) * 100)}% damage · +{Math.round(got.reduce((s2, x) => s2 + x.spoils, 0) * 100)}% spoils here
            </span>
          )}
        </span>
      </div>
    </div>
  );
};

const MonsterSheet: React.FC<{
  game: GameState;
  prof: ReturnType<typeof huntProfile>;
  sheet: { zi: number; monster: MonsterDef } | null;
  hunting: boolean;
  onClose: () => void;
  actions: MartialActions;
}> = ({ game, prof, sheet, hunting, onClose, actions }) => {
  const m = getMartial(game);
  const mon = sheet?.monster;
  const zi = sheet?.zi ?? 0;
  const zone = ZONES[zi];
  const ms = mon ? monsterStats(zi, mon.rank) : null;
  const kills = mon ? m.kills[mon.id] ?? 0 : 0;
  const unlocked = mon && zone ? monsterUnlocked(game, zone, mon) : false;
  const fp = mon && ms ? fightPreview(prof, mon, ms, kills) : null;
  const tier = bestiaryTier(kills);
  const isBoss = mon?.rank === 10;
  const unfelled = Boolean(isBoss && zone && !m.bossesDefeated.includes(zone.id));
  // The odds below are this ground's, as it is hunted now (game/huntFocus.ts).
  const finds = zone ? HUNT_FOCUS[focusOf(game, zone.id)].finds : 1;
  // The creature itself, large across the top of the sheet (playtest: it was a small icon by the name); its
  // cut-out stands in a soft glow, a dark silhouette until you have met it.
  const heroArt = mon ? artFor("creatures", mon.id) : undefined;
  const known = Boolean(mon && (unlocked || kills > 0));
  return (
    <Sheet
      open={Boolean(sheet)}
      onClose={onClose}
      title={mon && (unlocked || kills > 0) ? mon.name : "Unknown creature"}
      subtitle={mon && ms ? `${mon.title} · Lv ${ms.level} · ${zone?.name}` : undefined}
      leading={mon && !heroArt ? <CreatureArt monster={mon} tone={isBoss ? "gold" : "ink"} size={36} /> : undefined}
      footer={
        mon && zone && unlocked ? (
          hunting ? (
            <Button variant="ghost" block onClick={() => { actions.stopHunt(); onClose(); }}>
              Stop hunting
            </Button>
          ) : (
            <Button variant="primary" block onClick={() => { actions.startHunt(zone.id, mon.id); onClose(); scrollToWork(); }}>
              Hunt {mon.name}
            </Button>
          )
        ) : undefined
      }
    >
      {mon && ms && fp && (
        <div className="space-y-4">
          {heroArt && (
            <div className="relative -mt-1 flex h-52 items-end justify-center overflow-hidden rounded-lg">
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: isBoss
                    ? "radial-gradient(ellipse at 50% 62%, rgba(232,185,84,0.30), transparent 68%)"
                    : "radial-gradient(ellipse at 50% 62%, rgba(158,36,51,0.22), transparent 68%)",
                }}
              />
              <span aria-hidden="true" className="absolute bottom-2 left-1/2 h-4 w-40 -translate-x-1/2 rounded-[50%] bg-black/35 blur-[6px]" />
              <img
                src={heroArt}
                alt={known ? mon.name : "An unknown creature"}
                decoding="async"
                className="relative h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
                style={known ? undefined : { filter: "brightness(0) opacity(0.55)" }}
              />
            </div>
          )}
          <div className="grid grid-cols-3 gap-2">
              <StatTile label="Health" value={n(ms.hp)} />
              <StatTile label="Attack" value={n(ms.atk)} tone="vermilion" />
              <StatTile label="Defence" value={n(ms.def)} tone="jade" />
              <StatTile label="Your hit" value={n(fp.hit)} tone="gold" />
              <StatTile label="Fight" value={fmtSec(fp.fightMs)} />
              <StatTile label="Health lost" value={`${Math.round((fp.dmgPerFight / prof.maxHp) * 100)}%`} tone={fp.risk === "hard" || fp.risk === "deadly" ? "vermilion" : undefined} />
              <StatTile label="Kills / hour" value={n(fp.killsPerHour)} />
              <StatTile label="XP / hour" value={n(fp.xpPerHour * combatXpSpread(game))} tone="jade" />
              <StatTile label="Danger" value={RISK[fp.risk].label} />
            </div>
          {!unfelled && (fp.xpFade < 1 || fp.xpPace < 0.9) && (
            <p className="rounded-md border border-ink-2/15 px-2.5 py-1.5 text-[12px] leading-snug text-ink-3">
              <b className="font-semibold text-ink-2">{fp.xpFade < 1 ? "Outgrown" : "Quick kill"} · {Math.round(fp.xpFade * fp.xpPace * 100)}% XP</b> ·{" "}
              {fp.xpFade < 1 ? `full XP within ${T.huntXpGrace} Lv of your Combat Lv ${combatLevel(game)}` : "felled faster than it teaches"}
            </p>
          )}
          <IdleBadge game={game} prof={prof} fp={fp} />
          {isBoss && (
            <p className="text-[12px] leading-snug text-ink-3">
              Rises again in {fmtSec(T.guardianRespawnMs)} ·{" "}
              {unfelled
                ? ZONES[zi + 1]
                  ? `first kill opens ${ZONES[zi + 1].name} and drops its legendary`
                  : "first kill drops its legendary"
                : `gear 1 in ${Math.round(1 / (T.guardianGearChance * finds))} · cub 1 in ${Math.round(CUB_ODDS / finds)}`}
            </p>
          )}
          {isBoss && <GuardianMarks kills={kills} />}
          <div className="flex flex-wrap gap-1.5 text-[12px]">
            {mon.weak && <span className="rounded-full bg-jade/12 px-2 py-0.5 font-semibold text-jade">Weak to {STYLE_META[mon.weak].name}</span>}
            {mon.resist && <span className="rounded-full bg-vermilion/10 px-2 py-0.5 font-semibold text-vermilion">Resists {STYLE_META[mon.resist].name}</span>}
            {masteryDamage(kills) > 0 && (
              <span className="rounded-full bg-gold/15 px-2 py-0.5 font-semibold text-[#8a6418]">
                {kills >= MASTERY_KILLS ? "Mastered" : "Mastery"} +{Math.round(masteryDamage(kills) * 100)}% damage
              </span>
            )}
          </div>

          <div>
            <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Bestiary · {n(kills)} slain</div>
            <div className="space-y-1.5">
              {mon.lore.map((line, i) =>
                tier > i ? (
                  <p key={i} className="text-[12.5px] leading-relaxed text-ink-2">
                    {line}
                  </p>
                ) : (
                  <p key={i} className="text-[12px] italic text-ink-3">
                    Slay {formatNum(T.loreKills[i])} to learn more.
                  </p>
                )
              )}
            </div>
          </div>

          <div>
            <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Spoils</div>
            {kills > 0 ? (
              <div className="flex flex-wrap gap-2">
                {mon.drops.map((d) =>
                  d.key === "stones" ? (
                    <span key="stones" className="text-[12px] text-ink-2">
                      Spirit Stones {d.min}–{d.max} ({Math.round(d.chance * 100)}%)
                    </span>
                  ) : (
                    <span key={d.key} className="flex items-center gap-1.5 text-[12px] text-ink-2">
                      <ItemIcon kind="resource" itemKey={d.key} size={28} />
                      <span>
                        {RESOURCES[d.key]?.name ?? d.key}
                        <span className="text-ink-3"> · {d.chance >= 0.1 ? `${Math.round(d.chance * 100)}%` : `1 in ${Math.round(1 / d.chance)}`}</span>
                      </span>
                    </span>
                  )
                )}
              </div>
            ) : (
              <p className="text-[12px] italic text-ink-3">Slay one to learn</p>
            )}
            {!isBoss && (
              <p className="mt-1 text-[11.5px] text-ink-3">
                Gear · 1 in {Math.round(1 / ((mon.rank === 9 ? T.eliteGearChance : T.gearChance) * finds))} kills
                {zone?.gear ? ` (${zone.gear.setName})` : ""}
              </p>
            )}
          </div>
        </div>
      )}
    </Sheet>
  );
};

/** The food you eat in this fight, at a glance: its picture and how many are left; tap to choose another. */
