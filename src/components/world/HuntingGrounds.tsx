// World › Hunt: the hunting grounds (Martial Path). Your hunting stats, style and food on top,
// the hunt running in your activity slot, then the fourteen zones with their creatures.

import React, { useMemo, useState } from "react";
import type { GameState, IdleSkillId } from "../../types/game";
import { gatheringInRegion } from "../../data/regions";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import type { CombatStyle, MonsterDef, ZoneDef } from "../../types/martial";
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
  fightPreview,
  getMartial,
  huntProfile,
  idleEndurance,
  masteryDamage,
  monsterStats,
  monsterUnlocked,
  zoneCreatures,
  zoneKills,
  zoneLockReason,
  zoneUnlocked,
} from "../../game/martialEngine";
import type { MartialActions } from "../../hooks/useMartialActions";
import { Button, ItemIcon, Panel, ProgressBar, ScrollHeader, Seal, Sheet, StatTile, cx } from "../ui";
import type { SealTone } from "../ui";
import { PlaceBanner } from "./parts";
import { artFor } from "../../data/artRegistry";
import { CreatureArt, HuntStage } from "./HuntStage";

const STYLE_META: Record<CombatStyle, { name: string; glyph: string; tone: SealTone; blurb: string }> = {
  blade: { name: "Blade Arts", glyph: "劍", tone: "vermilion", blurb: "Steady strikes. Beasts and armored foes fear it." },
  flyingsword: { name: "Flying Sword", glyph: "飛", tone: "jade", blurb: "Fast, light, often critical. Swift and winged things fall to it." },
  spellcraft: { name: "Spellcraft", glyph: "符", tone: "gold", blurb: "Slow, heavy talismans. Spirits, ghosts and constructs break under it." },
};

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
const n = (v: number) => (v >= 10000 ? `${(v / 1000).toFixed(v >= 100000 ? 0 : 1)}K` : Math.round(v).toLocaleString());

/** The gathering spots of every craft that lie in this hunting ground (same region, same realm). */
const GatheredHere: React.FC<{ zi: number; onOpenSkill?: (skill: IdleSkillId) => void }> = ({ zi, onOpenSkill }) => {
  const spots = gatheringInRegion(zi);
  if (!spots.length) return null;
  return (
    <div className="mt-2.5 border-t border-[color:var(--hairline)] pt-2.5">
      <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">Also gathered here</div>
      <div className="flex flex-wrap gap-1.5">
        {spots.map((n) => (
          <button
            key={n.id}
            type="button"
            title={`${n.name} (${SKILL_DEFS[n.skill]?.name})`}
            onClick={() => onOpenSkill?.(n.skill)}
            disabled={!onOpenSkill}
            className="pressable inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-ink-2/20 bg-paper-4 py-0.5 pl-1 pr-2.5 text-left text-[11.5px] font-semibold leading-tight text-ink-2"
          >
            <ItemIcon kind="resource" itemKey={n.primaryDrop.key} size={22} />
            <span>
              {RESOURCES[n.primaryDrop.key]?.name ?? n.primaryDrop.key}
              <span className="font-normal text-ink-3"> · {SKILL_DEFS[n.skill]?.name}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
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
  const m = getMartial(game);
  const hunt = game.activeTask?.kind === "hunt" ? game.activeTask : null;
  const highestOpen = ZONES.reduce((best, _z, i) => (zoneUnlocked(game, i) ? i : best), 0);
  const huntZone = hunt ? ZONES.findIndex((z) => z.id === hunt.zoneId) : -1;
  const [openZone, setOpenZone] = useState<number>(huntZone >= 0 ? huntZone : highestOpen);
  const [sheet, setSheet] = useState<{ zi: number; monster: MonsterDef } | null>(null);
  const [foodOpen, setFoodOpen] = useState(false);

  const dish = getDish(game.lifeSkills?.provisionDishId);
  const dishCount = dish ? game.lifeSkills.dishes[dish.id] ?? 0 : 0;
  const totalFood = Object.values(game.lifeSkills?.dishes ?? {}).reduce((s, v) => s + (v ?? 0), 0);
  const sets = Object.entries(rates.protoGearBonus.sets).filter(([, c]) => c >= 2);

  return (
    <div className="space-y-4">
      {/* ------------------------------------------------ your hunting stats */}
      <Panel>
        <ScrollHeader title="The Martial Path" meta={`Combat Lv ${combatLevel(game)}`} />
        <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Fighting style">
          {(Object.keys(STYLE_META) as CombatStyle[]).map((s) => {
            const meta = STYLE_META[s];
            const lp = levelProgress((game.skillXp as Record<string, number>)[s] ?? 0);
            const on = m.style === s;
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => actions.setStyle(s)}
                className={cx(
                  "pressable flex flex-col items-center gap-1 rounded-lg border px-1 py-2 text-center",
                  on ? "border-gold bg-paper-4 shadow-[0_0_0_1px_var(--gold)]" : "border-ink/15 bg-paper-2/60"
                )}
              >
                <Seal glyph={meta.glyph} tone={on ? meta.tone : "muted"} size={26} />
                <span className={cx("text-[11.5px] font-bold leading-tight", on ? "text-ink" : "text-ink-3")}>{meta.name}</span>
                <span className="text-[11px] tabular-nums text-ink-3">Lv {lp.level}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[11.5px] leading-snug text-ink-3">
          {STYLE_META[m.style].blurb} Each style keeps its own gear loadout.
        </p>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5">
          <StatTile label="Attack" value={n(prof.atk)} tone="vermilion" />
          <StatTile label="Defense" value={n(prof.def)} tone="jade" />
          <StatTile label="Health" value={n(prof.maxHp)} tone="gold" />
          <StatTile label="Crit" value={`${Math.round(prof.crit * 100)}%`} />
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
              {dish ? <ItemIcon kind="dish" itemKey={dish.id} size={40} count={dishCount} /> : <Seal glyph="食" tone="muted" size={40} />}
            </button>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[13px] font-bold text-ink">{dish ? dish.name : "No food chosen"}</div>
              <div className="text-[11.5px] text-ink-3">
                {dish ? `Heals ${Math.round(dish.heal * 100)}% · ` : ""}
                {totalFood} dishes in the bag
              </div>
            </div>
            <Button variant={m.autoEat ? "jade" : "ghost"} size="sm" onClick={actions.toggleAutoEat}>
              Auto-eat {m.autoEat ? "on" : "off"}
            </Button>
          </div>
          {m.autoEat && (
            <label className="mt-2 flex items-center gap-2 text-[12px] text-ink-2">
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
      </Panel>

      {/* ------------------------------------------------ the hunt in progress */}
      {hunt && <ActiveHunt game={game} prof={prof} heroPortrait={heroPortrait} onStop={actions.stopHunt} />}

      {/* ------------------------------------------------ zones */}
      <ScrollHeader title="Hunting grounds" meta={`${highestOpen + 1}/${ZONES.length} open`} className="mb-0 mt-1" />
      {ZONES.map((zone, zi) => {
        const open = zoneUnlocked(game, zi);
        const lock = open ? null : zoneLockReason(game, zi);
        if (!open && zi > highestOpen + 1) return null; // show only the next locked zone
        const expanded = open && openZone === zi;
        const first = monsterStats(zi, 1).level;
        const last = monsterStats(zi, 10).level;
        return (
          <Panel key={zone.id} padding="sm" className={cx(!open && "opacity-70")}>
            <button
              type="button"
              className="pressable flex w-full items-center gap-3 text-left"
              onClick={() => open && setOpenZone(expanded ? -1 : zi)}
              aria-expanded={expanded}
              disabled={!open}
            >
              <Seal glyph={open ? String(zi + 1) : "鎖"} tone={huntZone === zi ? "vermilion" : open ? "ink" : "muted"} size={30} />
              <span className="min-w-0 flex-1">
                <span className="block font-heading text-[15.5px] leading-snug text-ink">{zone.name}</span>
                <span className="block text-[11.5px] leading-snug text-ink-3">
                  Lv {first}–{last} · {open ? `${zoneKills(game, zone).toLocaleString()} slain` : lock}
                </span>
              </span>
              {open && <span className={cx("shrink-0 text-[18px] text-ink-3 transition-transform", expanded && "rotate-180")}>⌄</span>}
            </button>
            {expanded && (
              <div className="anim-unroll mt-2">
                <PlaceBanner src={artFor("zones", zone.id)} className="mb-2 h-[110px] w-full" />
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
                <GatheredHere zi={zi} onOpenSkill={onOpenSkill} />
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
  if (!hunt) return null;
  const zi = ZONES.findIndex((z) => z.id === hunt.zoneId);
  const zone = ZONES[zi];
  const mon = zone ? zoneCreatures(zone).find((x) => x.id === hunt.monsterId) : undefined;
  if (!zone || !mon) return null;
  const ms = monsterStats(zi, mon.rank);
  const fp = fightPreview(prof, mon, ms, m.kills[mon.id] ?? 0);
  const cycle = fp.fightMs + T.respawnMs;
  // The engine settles a fight's damage when the fight ends (martialEngine.ts). Show it as it lands
  // instead: health drains through the fight, then recovers a little while the next creature comes.
  const storedHp = Math.min(m.hp || prof.maxHp, prof.maxHp);
  const fightShare = Math.min(1, hunt.progressMs / fp.fightMs);
  const restShare = Math.max(0, Math.min(1, (hunt.progressMs - fp.fightMs) / T.respawnMs));
  const liveHp = Math.min(prof.maxHp, storedHp - fp.dmgPerFight * fightShare + prof.maxHp * T.respawnRegen * restShare);
  const shownHp = Math.max(0, liveHp);
  const hpShare = Math.max(0, Math.min(1, shownHp / prof.maxHp));
  return (
    <Panel animate className="border-l-4 border-vermilion">
      <div className="flex items-center gap-3">
        <CreatureArt monster={mon} tone="vermilion" size={40} />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">Hunting · {zone.name}</div>
          <div className="line-clamp-2 font-heading text-[16px] leading-snug text-ink">{mon.name}</div>
          <div className="text-[11.5px] tabular-nums text-ink-3">
            Lv {ms.level} · {(m.kills[mon.id] ?? 0).toLocaleString()} slain · ~{Math.round(fp.killsPerHour)}/h
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onStop}>
          Stop
        </Button>
      </div>
      <HuntStage
        className="mt-2.5"
        monster={mon}
        heroPortrait={heroPortrait}
        heroMs={prof.attackMs}
        foeMs={ms.attackMs}
        fightDone={Math.min(1, hunt.progressMs / fp.fightMs)}
        hit={fp.hit}
        foeHit={fp.dmgPerFight / Math.max(1, Math.floor(fp.fightMs / ms.attackMs))}
        combatStyle={prof.style}
      />
      <div className="mt-2.5 space-y-1.5">
        <div className="flex justify-between text-[11px] text-ink-3">
          <span>Your health</span>
          <span className="tabular-nums">
            {n(shownHp)} / {n(prof.maxHp)}
          </span>
        </div>
        <ProgressBar value={hpShare} tone={hpShare < m.eatAt ? "vermilion" : "jade"} size="sm" label="Your health" />
        <div className="flex justify-between text-[11px] text-ink-3">
          <span>This fight</span>
          <span className="tabular-nums">{fmtSec(cycle)}</span>
        </div>
        <ProgressBar value={Math.min(1, hunt.progressMs / cycle)} tone="gold" size="sm" label="Fight progress" />
      </div>
      {m.recent.length > 0 && (
        <ul className="mt-2 space-y-0.5 text-[11.5px] leading-snug text-ink-2">
          {m.recent.slice(0, 3).map((r, i) => (
            <li key={r.at + i} className={cx(i > 0 && "text-ink-3")}>
              · {r.text}
            </li>
          ))}
        </ul>
      )}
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
            {isBoss && <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-wider text-[#8a6418]">Guardian</span>}
            {isElite && <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-wider text-jade">Elite</span>}
          </span>
          <span className="block text-[11.5px] tabular-nums text-ink-3">
            {unlocked
              ? isBoss
                ? `Lv ${ms.level} · duel · rec. Power ${n(T.refPower[zi] * T.bossPower)}`
                : `Lv ${ms.level} · HP ${n(ms.hp)} · ATK ${n(ms.atk)}${kills ? ` · ${n(kills)} slain` : ""}`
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
        {hunting && <span className="shrink-0 rounded-full bg-vermilion px-2 py-0.5 text-[10px] font-bold text-white">Hunting</span>}
      </button>
    </li>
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
  return (
    <Sheet
      open={Boolean(sheet)}
      onClose={onClose}
      title={mon && (unlocked || kills > 0) ? mon.name : "Unknown creature"}
      subtitle={mon && ms ? `${mon.title} · Lv ${ms.level} · ${zone?.name}` : undefined}
      leading={mon ? <CreatureArt monster={mon} tone={isBoss ? "gold" : "ink"} size={36} /> : undefined}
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
            <Button variant="primary" block data-tutorial="hunt-start" onClick={() => { actions.startHunt(zone.id, mon.id); onClose(); }}>
              Hunt {mon.name}
            </Button>
          )
        ) : undefined
      }
    >
      {mon && ms && fp && (
        <div className="space-y-4">
          {!isBoss ? (
            <div className="grid grid-cols-3 gap-1.5">
              <StatTile label="Its health" value={n(ms.hp)} />
              <StatTile label="Its attack" value={n(ms.atk)} tone="vermilion" />
              <StatTile label="Its defense" value={n(ms.def)} tone="jade" />
              <StatTile label="Your hit" value={n(fp.hit)} tone="gold" />
              <StatTile label="Fight" value={fmtSec(fp.fightMs)} />
              <StatTile label="Health lost" value={`${Math.round((fp.dmgPerFight / prof.maxHp) * 100)}%`} tone={fp.risk === "hard" || fp.risk === "deadly" ? "vermilion" : undefined} />
              <StatTile label="Kills / hour" value={n(fp.killsPerHour)} />
              <StatTile label="XP / hour" value={n(fp.xpPerHour)} tone="jade" />
              <StatTile label="Danger" value={RISK[fp.risk].label} />
            </div>
          ) : null}
          {!isBoss && <IdleBadge game={game} prof={prof} fp={fp} />}
          {isBoss && (
            <p className="text-[12.5px] leading-relaxed text-ink-2">
              A duel in the arena, not an idle hunt. Recommended Power {n(T.refPower[zi] * T.bossPower)} (yours {n(prof.power)}). Defeat it to open the next hunting ground and claim
              its gear — the first victory always yields its legendary artifact.
            </p>
          )}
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
                    Slay {T.loreKills[i].toLocaleString()} to learn more.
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
                <ItemIcon kind="dish" itemKey={d.id} size={36} count={game.lifeSkills.dishes[d.id]} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold text-ink">{d.name}</span>
                  <span className="block text-[11.5px] text-ink-3">Heals {Math.round(d.heal * 100)}% of your health</span>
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
