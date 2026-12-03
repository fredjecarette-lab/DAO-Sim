// World › Hunt: the hunting grounds (Martial Path). Your hunting stats, style and food on top,
// the hunt running in your activity slot, then the fourteen zones with their creatures.

import { TrailsRow } from "../trails/Trails";
import { TROPHIES } from "../../data/collection";
import { GUARDIAN_MARKS, marksFor, nextMark } from "../../data/martial/guardianMarks";
import { CollectionLogRow } from "../collection/CollectionLog";
import { scrollToWork } from "../../utils/scrollToWork";
import { dishHeal } from "../../game/combatMath";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { formatNum } from "../../utils/formatNum";
import type { GameState, IdleSkillId, ResourceKey } from "../../types/game";
import type { CombatStance, CombatStyle, MonsterDef, ZoneDef } from "../../types/martial";
import { ZONES } from "../../data/martial/zones";
import { MARTIAL_TUNING as T } from "../../data/martial/tuning";
import { SET_BONUS } from "../../data/martial/gearLines";
import { calculateEconomyRates } from "../../data/gameData";
import { RESOURCES } from "../../data/craftingData";
import { DISHES, getDish } from "../../data/skills/recipes";
import { levelProgress } from "../../data/skills/xp";
import {
  bestiaryTier,
  combatLevel,
  combatGear,
  fightPreview,
  getMartial,
  huntCompanion,
  huntProfile,
  idleEndurance,
  masteryDamage,
  monsterStats,
  monsterUnlocked,
  zoneCreatures,
  zoneKills,
  groundWritCost,
  zoneLockReason,
  zoneUnlocked,
} from "../../game/martialEngine";
import type { MartialActions } from "../../hooks/useMartialActions";
import { Button, FoldToggle, ItemIcon, Panel, ProgressBar, ScrollHeader, Seal, Sheet, StatTile, cx, resolveItemArt } from "../ui";
import type { SealTone } from "../ui";
import { PlaceBanner } from "./parts";
import { GatheredHere } from "./GatheredHere";
import { formatEta, xpRate } from "../../game/xpTracker";
import { XpDrops } from "../skills/XpDrops";
import { GazetteerStrip } from "./Gazetteer";
import { gazetteerReady } from "../../game/gazetteers";
import { artFor } from "../../data/artRegistry";
import { CreatureArt, HuntStage } from "./HuntStage";
import { HuntCompanionBlock, type HuntRef } from "./HuntCompanion";
import { huntPerks } from "../../data/martial/huntCompanions";
import { emitItemBurst } from "../RewardFlyOverlay";
import { windowOpen } from "../../utils/windowNav";
import { Toggle } from "../ui/Toggle";
import { Segmented } from "../ui/Segmented";
import { shortName } from "../../data/domains";
import { Lock } from "lucide-react";

const STYLE_META: Record<CombatStyle, { name: string; glyph: string; tone: SealTone; blurb: string }> = {
  blade: { name: "Blade Arts", glyph: "劍", tone: "vermilion", blurb: "Steady strikes. Beasts and armoured foes fear it." },
  flyingsword: { name: "Flying Sword", glyph: "飛", tone: "jade", blurb: "Fast, light, often critical. Swift and winged things fall to it." },
  spellcraft: { name: "Spellcraft", glyph: "符", tone: "gold", blurb: "Slow, heavy talismans. Spirits, ghosts and constructs break under it." },
};

const STYLE_SHORT: Record<CombatStyle, string> = { blade: "Blade", flyingsword: "Flying Sword", spellcraft: "Spellcraft" };
const SETUP_KEY = "fated-dao:hunt-setup-open";

const RISK: Record<string, { label: string; cls: string }> = {
  trivial: { label: "Trivial", cls: "text-ink-3" },
  easy: { label: "Easy", cls: "text-jade" },
  fair: { label: "Fair", cls: "text-[#8a6418]" },
  hard: { label: "Hard", cls: "text-vermilion" },
  deadly: { label: "Deadly", cls: "font-bold text-[#6d1018]" },
};

/** Safe / Risky / Short idle badge: can this hunt run overnight on your health and food? */
const IdleBadge: React.FC<{ game: GameState; prof: ReturnType<typeof huntProfile>; fp: ReturnType<typeof fightPreview> }> = ({ game, prof, fp }) => {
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
      ? "You heal faster than it hurts you: hunt as long as you like."
      : e.hours < 1
      ? `You'd fall back in about ${Math.max(1, Math.round(e.hours * 60))} min.`
      : `Lasts about ${e.hours >= 24 ? `${Math.floor(e.hours / 24)} d ${Math.round(e.hours % 24)} h` : `${e.hours.toFixed(e.hours < 10 ? 1 : 0)} h`} before you fall back.`;
  return (
    <div className={cx("flex items-start gap-2.5 rounded-lg border px-3 py-2", look.cls)}>
      <Seal glyph={look.glyph} tone={look.tone} size={26} />
      <div className="min-w-0 flex-1 text-[12px] leading-snug">
        <div className="text-[13px] font-bold">{look.title}</div>
        <div className="text-ink-2">
          {span}
          {e.hours !== Infinity && !autoEat ? " Turn on Auto-eat to count your food." : ""}
        </div>
      </div>
    </div>
  );
};

const fmtSec = (ms: number) => (ms < 60000 ? `${Math.round(ms / 1000)}s` : `${(ms / 60000).toFixed(1)}m`);
const n = (v: number) => formatNum(Math.round(v));

/** The stances: where a fight's XP goes (game/combatMath.ts STANCE_SHARES). */
const STANCE_META: Record<CombatStance, { name: string; sub: string; text: string }> = {
  balanced: { name: "Balanced", sub: "All three", text: "Your style, Might and Iron Body share the XP evenly; Vitality gains a share as always." },
  precise: { name: "Precise", sub: "Land blows", text: "Most XP to your style: your blows land more often, and heavier weapons open sooner." },
  fierce: { name: "Fierce", sub: "Hit harder", text: "Most XP to Might: every blow that lands hits harder." },
  guarded: { name: "Guarded", sub: "Be hit less", text: "Most XP to Iron Body: foes land less often on you, and heavier armour opens sooner." },
};

export const HuntingGrounds: React.FC<{
  game: GameState;
  actions: MartialActions;
  onOpenCooking?: () => void;
  /** Open a gathering craft (the "Also gathered here" row of a ground). */
  onOpenSkill?: (skill: IdleSkillId) => void;
  heroPortrait?: string;
}> = ({ game, actions, onOpenCooking, onOpenSkill, heroPortrait }) => {
  const rates = useMemo(() => calculateEconomyRates(game), [game]);
  const prof = useMemo(() => huntProfile(game, rates), [game, rates]);
  const waiting = useMemo(() => combatGear(game).tooHigh, [game]);
  const m = getMartial(game);
  const hunt = game.activeTask?.kind === "hunt" ? game.activeTask : null;
  const highestOpen = ZONES.reduce((best, _z, i) => (zoneUnlocked(game, i) ? i : best), 0);
  const huntZone = hunt ? ZONES.findIndex((z) => z.id === hunt.zoneId) : -1;
  const [openZone, setOpenZoneRaw] = useState<number>(huntZone >= 0 ? huntZone : highestOpen);
  // The ground being folded away stays mounted while it eases shut, so the list below glides up
  // instead of jumping in a single frame.
  const [closingZone, setClosingZone] = useState(-1);
  const [writArmed, setWritArmed] = useState(-1);
  const closeTimer = useRef(0);
  const setOpenZone = (zi: number) => {
    if (openZone >= 0 && openZone !== zi) {
      setClosingZone(openZone);
      window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(() => setClosingZone(-1), 320);
    }
    setOpenZoneRaw(zi);
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);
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

  const dish = getDish(game.lifeSkills?.provisionDishId);
  const dishCount = dish ? game.lifeSkills.dishes[dish.id] ?? 0 : 0;
  const totalFood = Object.values(game.lifeSkills?.dishes ?? {}).reduce((s, v) => s + (v ?? 0), 0);
  const sets = Object.entries(rates.protoGearBonus.sets).filter(([, c]) => c >= 2);
  const foodLabel = totalFood === 0 ? "No food" : dish ? `${dish.name} ×${formatNum(dishCount)}` : `${formatNum(totalFood)} ${totalFood === 1 ? "dish" : "dishes"}`;
  const huntMate = huntCompanion(game);
  const companionLabel = huntMate ? `with ${shortName(huntMate.name)}` : "Alone";
  // What a companion's effects are measured against: the creature you hunt, or the first of your best open region.
  const refHunt = useMemo<HuntRef | null>(() => {
    const zi = huntZone >= 0 ? huntZone : highestOpen;
    const zone = ZONES[zi];
    if (!zone) return null;
    const mon = (hunt ? zoneCreatures(zone).find((x) => x.id === hunt.monsterId) : undefined) ?? zone.monsters[0];
    return mon ? { monster: mon, ms: monsterStats(zi, mon.rank), kills: m.kills[mon.id] ?? 0 } : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [huntZone, highestOpen, hunt?.monsterId, m.kills]);

  return (
    <div className="space-y-4">
      {/* ------------------------------------------------ your hunting setup: one line that opens it */}
      <Panel padding="sm">
        <button
          type="button"
          className="pressable flex w-full items-center gap-3 text-left"
          onClick={() => setSetup(!setupOpen)}
          aria-expanded={setupOpen}
        >
          <Seal glyph={STYLE_META[m.style].glyph} tone={STYLE_META[m.style].tone} size={30} />
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="font-heading text-[15.5px] leading-snug text-ink">The Martial Path</span>
              <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">Combat Lv {combatLevel(game)}</span>
            </span>
            <span className="block truncate text-[12px] font-semibold leading-snug text-ink-2">
              {STYLE_SHORT[m.style]} · <span className={cx(totalFood === 0 && "text-vermilion")}>{foodLabel}</span> · {companionLabel}
            </span>
          </span>
          <FoldToggle open={setupOpen} />
        </button>
        {setupOpen && (
          <div className="anim-unroll pt-3">
            <Segmented<CombatStyle>
              label="Fighting style"
              value={m.style}
              onChange={(s) => actions.setStyle(s)}
              options={(Object.keys(STYLE_META) as CombatStyle[]).map((s) => ({
                id: s,
                label: STYLE_META[s].name,
                sub: `Lv ${levelProgress((game.skillXp as Record<string, number>)[s] ?? 0).level}`,
              }))}
            />
            <p className="mt-2 text-[11.5px] leading-snug text-ink-3">
              {STYLE_META[m.style].blurb} Each style keeps its own gear loadout.
            </p>
            {/* Where your fighting XP goes (RuneScape's attack styles): Vitality always gains a share. */}
            <div className="mt-2.5">
              <Segmented<CombatStance>
                label="Stance"
                value={m.stance ?? "balanced"}
                onChange={(st) => actions.setStance(st)}
                options={(Object.keys(STANCE_META) as CombatStance[]).map((st) => ({ id: st, label: STANCE_META[st].name, sub: STANCE_META[st].sub }))}
              />
              <p className="mt-1.5 text-[11.5px] leading-snug text-ink-3">{STANCE_META[m.stance ?? "balanced"].text}</p>
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-1.5">
              <StatTile label="Attack" value={n(prof.atk)} tone="vermilion" />
              <StatTile label="Defence" value={n(prof.def)} tone="jade" />
              <StatTile label="Health" value={n(prof.maxHp)} tone="gold" />
              <StatTile label="Crit" value={`${Math.round(prof.crit * 100)}%`} />
            </div>
            {/* Where these come from (the Martial overhaul: fighting runs only on fighting). */}
            <div className="mt-2 flex items-start gap-2.5 rounded-md border border-ink/10 bg-paper-2/70 px-2.5 py-2">
              <Seal glyph="體" tone="ink" size={30} />
              <div className="min-w-0 flex-1 text-[11.5px] leading-snug text-ink-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-heading text-[13.5px] font-bold text-ink">Constitution</span>
                  <span className="shrink-0 tabular-nums font-bold text-vermilion">Combat Lv {combatLevel(game)}</span>
                </div>
                {/* Which skill drives what, at a glance (playtest: the sentence version was long and confusing). */}
                <dl className="mt-1 grid grid-cols-2 gap-x-3 gap-y-0.5">
                  {[
                    ["Land blows", `${STYLE_META[m.style].name} ${prof.styleLevel}`, "+ weapon"],
                    ["Hit harder", `Might ${prof.mightLevel}`, ""],
                    ["Be hit less", `Iron Body ${prof.ironLevel}`, "+ armour"],
                    ["Health", `Vitality ${prof.vitalityLevel}`, ""],
                  ].map(([what, skill, plus]) => (
                    <div key={what} className="min-w-0">
                      <dt className="text-[10.5px] uppercase tracking-[0.06em] text-ink-3">{what}</dt>
                      <dd className="truncate font-semibold text-ink">
                        {skill}
                        {plus && <span className="font-normal text-ink-3"> {plus}</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-1 text-ink-3">Hunting and duels train them; your stance picks which.</p>
                {waiting.length > 0 && (
                  <p className="mt-1 font-semibold text-gold">
                    {waiting.length === 1 ? `${waiting[0].name} waits` : `${waiting.length} worn pieces wait`} for your level before they count.
                  </p>
                )}
              </div>
            </div>
            {sets.length > 0 && (
              <p className="mt-2 text-[11.5px] leading-snug text-[#593b8b]">
                {sets.map(([line, c]) => `${ZONES[Number(line)]?.gear?.setName ?? ZONES[Number(line)]?.name} ×${c}`).join(" · ")} ·{" "}
                {SET_BONUS.filter((b) => sets.some(([, c]) => c >= b.pieces)).map((b) => b.text).join(" · ")}
              </p>
            )}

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
                    {dish ? `Heals ${formatNum(dishHeal(dish))} · ${formatNum(dishCount)} left` : ""}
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
                  No food: you will fall back when your health runs low.{" "}
                  {onOpenCooking && (
                    <button type="button" className="font-bold underline underline-offset-2" onClick={onOpenCooking}>
                      Cook something
                    </button>
                  )}
                </p>
              )}
            </div>

            {/* The companion hunting beside you (one at most). */}
            <HuntCompanionBlock game={game} refHunt={refHunt} onPick={actions.setCompanion} />
          </div>
        )}
        <CollectionLogRow game={game} className="mt-2.5" />
        <TrailsRow game={game} className="mt-2" />
      </Panel>

      {/* ------------------------------------------------ the hunt in progress */}
      {/* The running hunt, like gathering and crafting: starting one brings it into view (scrollToWork). */}
      {hunt && (
        <div data-work-top="">
          <ActiveHunt game={game} prof={prof} heroPortrait={heroPortrait} onStop={actions.stopHunt} />
        </div>
      )}

      {/* ------------------------------------------------ zones */}
      <ScrollHeader title="Hunting grounds" meta={`${highestOpen + 1}/${ZONES.length} open`} className="mb-0 mt-1" />
      {ZONES.map((zone, zi) => {
        const open = zoneUnlocked(game, zi);
        const lock = open ? null : zoneLockReason(game, zi);
        const writCost = open ? null : groundWritCost(game, zi);
        if (!open && zi > highestOpen + 1) return null; // show only the next locked zone
        const expanded = open && openZone === zi;
        const first = monsterStats(zi, 1).level;
        const last = monsterStats(zi, 10).level;
        return (
          <Panel key={zone.id} padding="sm">
            <button
              type="button"
              className={cx("pressable flex w-full items-center gap-3 text-left", !open && "opacity-70")}
              onClick={() => open && setOpenZone(expanded ? -1 : zi)}
              aria-expanded={expanded}
              disabled={!open}
            >
              {open ? (
                <Seal glyph={String(zi + 1)} tone={huntZone === zi ? "vermilion" : "ink"} size={30} />
              ) : (
                <span className="grid h-[30px] w-[30px] shrink-0 place-items-center text-ink-3" aria-hidden="true">
                  <Lock className="h-[18px] w-[18px]" />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[15.5px] leading-snug text-ink">{zone.name}</span>
                <span className="block text-[11.5px] leading-snug text-ink-3">
                  Lv {first}–{last} · {open ? `${formatNum(zoneKills(game, zone))} slain` : lock}
                </span>
              </span>
              {open && gazetteerReady(game, zi) && (
                <span className="gz-ready-dot h-2.5 w-2.5 shrink-0 rounded-full bg-gold" aria-label="A gazetteer chapter is ready to seal" />
              )}
              {open && <FoldToggle open={expanded} />}
            </button>
            {writCost !== null && (
              // A hunting writ: press on with the sword before your realm reaches the ground (owner, Dec 2026). Two taps,
              // so a stray one doesn't spend a fortune.
              <div className="mt-2 flex items-center gap-2.5 border-t border-[color:var(--hairline)] pt-2">
                <p className="min-w-0 flex-1 text-[11.5px] leading-snug text-ink-3">
                  {writArmed === zi ? "Pay the wardens and the ground is yours for good." : "Or buy a hunting writ and press on before your realm reaches it."}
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
            {(expanded || closingZone === zi) && (
              <div className={cx("hg-fold", expanded ? "anim-unroll" : "hg-fold-shut")}>
                <div className="min-h-0 overflow-hidden">
                  <div className="pt-2">
                    <PlaceBanner src={artFor("zones", zone.id)} className="mb-2 h-[110px] w-full" />
                    <GazetteerStrip game={game} zi={zi} onClaim={actions.claimGazetteer} />
                    <p className="mb-2 text-[12px] italic leading-relaxed text-ink-2">{zone.desc}</p>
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
                          onOpen={() => setSheet({ zi, monster: mon })}
                        />
                      ))}
                    </ul>
                    <GatheredHere zi={zi} title="Also gathered here" game={game} onOpenSkill={onOpenSkill} collapsible />
                  </div>
                </div>
              </div>
            )}
          </Panel>
        );
      })}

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

// ---------------------------------------------------------------------------------- rows & sheets

const ActiveHunt: React.FC<{ game: GameState; prof: ReturnType<typeof huntProfile>; heroPortrait?: string; onStop: () => void }> = ({
  game,
  prof,
  heroPortrait,
  onStop,
}) => {
  const hunt = game.activeTask?.kind === "hunt" ? game.activeTask : null;
  const m = getMartial(game);
  const comp = huntCompanion(game);
  const stageRef = useRef<HTMLDivElement>(null);
  // Your cut-out figure (Gemini, figures/hero/*) once it exists: the ready pose and this style's strike.
  const heroFigure = useMemo(() => {
    const ready = artFor("figures/hero", "ready");
    if (!ready) return undefined;
    const strikeId = prof.style === "blade" ? "blade_strike" : prof.style === "flyingsword" ? "flyingsword_cast" : "spellcraft_cast";
    return { ready, strike: artFor("figures/hero", strikeId) };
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
  if (!hunt) return null;
  const zi = ZONES.findIndex((z) => z.id === hunt.zoneId);
  const zone = ZONES[zi];
  const mon = zone ? zoneCreatures(zone).find((x) => x.id === hunt.monsterId) : undefined;
  if (!zone || !mon) return null;
  const ms = monsterStats(zi, mon.rank);
  const fp = fightPreview(prof, mon, ms, m.kills[mon.id] ?? 0);
  const cycle = fp.fightMs + T.respawnMs;
  // The engine settles a fight the moment it ends (damage, the kill, spoils, the breather), then the walk to
  // the next creature runs as negative progress. Show the damage as it lands through the fight instead.
  const walking = hunt.progressMs < 0;
  const cyclePos = walking ? fp.fightMs + T.respawnMs + hunt.progressMs : hunt.progressMs;
  const storedHp = Math.min(m.hp || prof.maxHp, prof.maxHp);
  const fightShare = walking ? 0 : Math.min(1, hunt.progressMs / fp.fightMs);
  const liveHp = Math.min(prof.maxHp, storedHp - fp.dmgPerFight * fightShare);
  const shownHp = Math.max(0, liveHp);
  const hpShare = Math.max(0, Math.min(1, shownHp / prof.maxHp));
  const styleRate = xpRate(game, m.style);
  return (
    <Panel animate className="border-l-4 border-vermilion">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">Hunting · {zone.name}</div>
          <div className="truncate font-heading text-[16.5px] leading-snug text-ink">{mon.name}</div>
          <div className="text-[11.5px] tabular-nums text-ink-3">
            Lv {ms.level} · {formatNum((m.kills[mon.id] ?? 0))} slain · ~{Math.round(fp.killsPerHour)}/h · {fmtSec(cycle)} each
          </div>
          {/* The XP tracker for your style (game/xpTracker.ts): its pace here and when it levels. */}
          {styleRate && (
            <div className="xp-pace relative mt-0.5 flex min-w-0 items-center gap-1.5 text-[11px] font-semibold tabular-nums text-jade">
              {/* XP drops for your style rise from its pace line as each kill teaches it. */}
              <XpDrops skill={m.style} xp={game.skillXp[m.style] ?? 0} className="pointer-events-none absolute -top-1 right-0 z-[6] flex -translate-y-full flex-col items-end gap-0.5" />
              <span className="xp-pace-dot h-1.5 w-1.5 shrink-0 rounded-full bg-jade" aria-hidden="true" />
              <span className="truncate">
                ≈ {formatNum(Math.round(styleRate.perHour))} {STYLE_META[m.style].name} XP/h
                {styleRate.msToNext !== null && ` · Lv.${styleRate.nextLevel} in ${formatEta(styleRate.msToNext)}`}
              </span>
            </div>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={onStop}>
          Stop
        </Button>
      </div>
      <div ref={stageRef} className="relative">
        {goldAt > 0 && <span key={goldAt} className="hunt-gold-flash pointer-events-none absolute inset-0 z-[7] mt-2.5 rounded-lg" aria-hidden="true" />}
        <HuntStage
          className="mt-2.5"
          monster={mon}
          heroPortrait={heroPortrait}
          heroFigure={heroFigure}
          heroMs={prof.attackMs}
          foeMs={ms.attackMs * (1 + prof.foeSlow)}
          fightDone={walking ? 1 : Math.min(1, hunt.progressMs / fp.fightMs)}
          hit={fp.hit}
          foeHit={fp.dmgPerFight / Math.max(1, Math.floor(fp.fightMs / (ms.attackMs * (1 + prof.foeSlow))))}
          combatStyle={prof.style}
          progressMs={cyclePos}
          fightMs={fp.fightMs}
          respawnMs={T.respawnMs}
          kills={m.kills[mon.id] ?? 0}
          crit={prof.crit}
          heroHp={{ value: shownHp, max: prof.maxHp, low: hpShare < m.eatAt }}
          foeHp={ms.hp}
          backdrop={artFor("zones", zone.id)}
          region={zone.id}
          companion={
            comp
              ? {
                  name: comp.name,
                  portrait: comp.portraitUrl,
                  figure: artFor("figures/companions", comp.id),
                  perks: huntPerks(comp).map((d) => d.kind),
                }
              : undefined
          }
        />
      </div>
      {/* The last kill, on one line of its own (the space is kept, so nothing below moves when it changes). */}
      <p className="mt-2 h-[17px] truncate text-[11.5px] leading-[17px] text-ink-3">
        {m.recent[0] && (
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
  onOpen: () => void;
}> = ({ game, zone, zi, monster, prof, hunting, onOpen }) => {
  const ms = monsterStats(zi, monster.rank);
  const m = getMartial(game);
  const kills = m.kills[monster.id] ?? 0;
  const unlocked = monsterUnlocked(game, zone, monster);
  const fp = fightPreview(prof, monster, ms, kills);
  const isBoss = monster.rank === 10;
  const isElite = monster.rank === 9;
  const lockText = isElite
    ? `Slay ${T.eliteUnlockKills} here (${Math.min(zoneKills(game, zone), T.eliteUnlockKills)}/${T.eliteUnlockKills})`
    : `Slay the elite ${T.bossUnlockEliteKills}× (${Math.min(m.kills[zone.elite.id] ?? 0, T.bossUnlockEliteKills)}/${T.bossUnlockEliteKills})`;
  const known = kills > 0;
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        data-tutorial={zi === 0 && monster.rank === 1 ? "hunt-first" : undefined}
        className="pressable flex w-full items-center gap-2.5 py-2.5 text-left"
      >
        {unlocked ? (
          <CreatureArt monster={monster} tone={hunting ? "vermilion" : isBoss ? "gold" : isElite ? "jade" : "ink"} size={34} />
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
          </span>
          <span className="block text-[11.5px] tabular-nums text-ink-3">
            {unlocked
              ? isBoss
                ? `Lv ${ms.level} · duel · rec. Combat Lv ${ms.level}${kills ? ` · ${n(kills)} felled` : ""}`
                : `Lv ${ms.level} · HP ${n(ms.hp)} · ATK ${n(ms.atk)}${kills ? ` · ${n(kills)} slain` : ""}${fp.xpFade < 1 ? ` · outgrown, XP ${Math.round(fp.xpFade * 100)}%` : ""}`
              : lockText}
          </span>
        </span>
        {unlocked && !isBoss && (
          <span className="flex shrink-0 flex-col items-end gap-0.5 text-[11px]">
            <span className={RISK[fp.risk].cls}>{RISK[fp.risk].label}</span>
            {fp.matchup !== "even" && (
              <span className={fp.matchup === "weak" ? "text-jade" : "text-vermilion"}>{fp.matchup === "weak" ? "Weak ▲" : "Resists ▼"}</span>
            )}
          </span>
        )}
        {hunting && <span className="shrink-0 rounded-full bg-vermilion px-2 py-0.5 text-[11px] font-bold text-white">Hunting</span>}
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
          isBoss ? (
            <Button variant="gold" block fx="ascend" onClick={() => { actions.challengeGuardian(zone.id); onClose(); }}>
              Challenge the guardian
            </Button>
          ) : hunting ? (
            <Button variant="ghost" block onClick={() => { actions.stopHunt(); onClose(); }}>
              Stop hunting
            </Button>
          ) : (
            <Button variant="primary" block data-tutorial="hunt-start" onClick={() => { actions.startHunt(zone.id, mon.id); onClose(); scrollToWork(); }}>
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
          {!isBoss ? (
            <div className="grid grid-cols-3 gap-1.5">
              <StatTile label="Health" value={n(ms.hp)} />
              <StatTile label="Attack" value={n(ms.atk)} tone="vermilion" />
              <StatTile label="Defence" value={n(ms.def)} tone="jade" />
              <StatTile label="Your hit" value={n(fp.hit)} tone="gold" />
              <StatTile label="Fight" value={fmtSec(fp.fightMs)} />
              <StatTile label="Health lost" value={`${Math.round((fp.dmgPerFight / prof.maxHp) * 100)}%`} tone={fp.risk === "hard" || fp.risk === "deadly" ? "vermilion" : undefined} />
              <StatTile label="Kills / hour" value={n(fp.killsPerHour)} />
              <StatTile label="XP / hour" value={n(fp.xpPerHour)} tone="jade" />
              <StatTile label="Danger" value={RISK[fp.risk].label} />
            </div>
          ) : null}
          {!isBoss && fp.xpFade < 1 && (
            <p className="rounded-md border border-ink-2/15 px-2.5 py-1.5 text-[12px] leading-snug text-ink-3">
              <b className="font-semibold text-ink-2">Outgrown: it teaches you {Math.round(fp.xpFade * 100)}% of its XP.</b> Creatures within{" "}
              {T.huntXpGrace} levels of your Combat Lv {combatLevel(game)} teach the most.
            </p>
          )}
          {!isBoss && <IdleBadge game={game} prof={prof} fp={fp} />}
          {isBoss && (
            <p className="text-[12.5px] leading-relaxed text-ink-2">
              A duel in the arena, not an idle hunt. Recommended Combat Lv {ms.level} (yours {combatLevel(game)}). Defeat it to open the next hunting ground and claim
              its gear; the first victory always yields its legendary artifact.
            </p>
          )}
          {isBoss && <GuardianMarks kills={kills} />}
          <div className="flex flex-wrap gap-1.5 text-[12px]">
            {mon.weak && <span className="rounded-full bg-jade/12 px-2 py-0.5 font-semibold text-jade">Weak to {STYLE_META[mon.weak].name}</span>}
            {mon.resist && <span className="rounded-full bg-vermilion/10 px-2 py-0.5 font-semibold text-vermilion">Resists {STYLE_META[mon.resist].name}</span>}
            {masteryDamage(kills) > 0 && (
              <span className="rounded-full bg-gold/15 px-2 py-0.5 font-semibold text-[#8a6418]">Mastery +{Math.round(masteryDamage(kills) * 100)}% damage</span>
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
              <p className="text-[12px] italic text-ink-3">Slay one to learn what it carries.</p>
            )}
            {!isBoss && (
              <p className="mt-1 text-[11.5px] text-ink-3">
                Gear from this ground: 1 in {mon.rank === 9 ? Math.round(1 / T.eliteGearChance) : Math.round(1 / T.gearChance)} kills
                {zone?.gear ? ` (${zone.gear.setName})` : ""}.
              </p>
            )}
          </div>
        </div>
      )}
    </Sheet>
  );
};

const FoodSheet: React.FC<{
  game: GameState;
  open: boolean;
  onClose: () => void;
  onPick: (id: string | null) => void;
  onOpenCooking?: () => void;
}> = ({ game, open, onClose, onPick, onOpenCooking }) => {
  const owned = DISHES.filter((d) => (game.lifeSkills?.dishes[d.id] ?? 0) > 0 && d.heal > 0).sort((a, b) => b.heal - a.heal);
  const current = game.lifeSkills?.provisionDishId;
  return (
    <Sheet open={open} onClose={onClose} title="Hunting food" subtitle="Eaten first; when it runs out, your other dishes are used, best first.">
      {owned.length === 0 ? (
        <div className="space-y-2">
          <p className="text-[12.5px] text-ink-2">You have no cooked dishes. Cook at the Spirit Kitchen (Character › Life › Cooking).</p>
          {onOpenCooking && (
            <Button variant="jade" block onClick={() => { onOpenCooking(); onClose(); }}>
              Go cook
            </Button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-[color:var(--hairline)]">
          {owned.map((d) => (
            <li key={d.id}>
              <button type="button" className="pressable flex w-full items-center gap-2.5 py-2 text-left" onClick={() => { onPick(d.id); onClose(); }}>
                <ItemIcon kind="dish" itemKey={d.id} size={36} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold text-ink">{d.name}</span>
                  <span className="block text-[11.5px] text-ink-3">Heals {formatNum(dishHeal(d))} health · ×{formatNum(game.lifeSkills.dishes[d.id] ?? 0)}</span>
                </span>
                {current === d.id && <Seal glyph="選" tone="jade" size={24} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  );
};
