import React, { useState } from "react";
import { createPortal } from "react-dom";
import "./campaign.css";
import { LOG_SLOT_BY_ID, TROPHIES } from "../../data/collection";
import type { guardianMarkOnWin } from "../../game/martialEngine";
import { Portrait } from "../companions/shared";
import { personalize } from "../../game/playerName";
import { LogSlotArt } from "../collection/CollectionLog";
import { SpoilChips, SpoilsCard } from "./SpoilsCard";
import { CAMPAIGN_FAITH } from "../../data/campaignFaith";
import type { CombatState, Companion, RealmTarget, ScrollKey, SecretGroveDef } from "../../types/game";
import { CombatArenaStage } from "../CombatArenaStage";
import { Button, InkIcon, Panel, Reveal, Seal, SmoothCollapse, cx, ItemIcon } from "../ui";
import { artFor } from "../../data/artRegistry";

import { groveCreatureArt } from "../../data/groveCreatures";
import { ZONES } from "../../data/martial/zones";
import type { GroveSpoils } from "../../game/groveSpoils";
import { groveRepeatPref, setGroveRepeatPref } from "../../utils/duelPrefs";
import { RARITY_STYLE, RESOURCES } from "../../data/craftingData";
import { duelRoomFor, type DuelSupply } from "../../game/duelSupplies";
/** A realm's invader in their own painting (`invaders/<realm id>`), else an echo of them that haunts the Relic Ruins,
 *  else an ink silhouette of one of their kind. */
const INVADER_ECHO: Record<string, string> = { azure_mist_valley: "relic_ruins_exiled_genius_echo", ashen_blade_wastes: "relic_ruins_war_god_echo" };
/** Realm invaders with no painting yet: an ink silhouette of one of their kind. */
const INVADER_STAND_IN = ["relic_ruins_exiled_genius_echo", "frostveil_steppe_frozen_bannerman", "ashen_wastes_blood_trial_revenant", "bamboo_hollows_ruin_scavenger"];
const hashId = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

type CombatAction = "strike" | "palm" | "guard" | "dodge" | "combo" | "retreat";
/** A duel supply: `${kind}:${key}` (game/duelSupplies.ts). */
type CombatItem = string;

interface CombatPanelProps {
  /** Your fighting style (for the strike effect). */
  combatStyle?: import("../../types/martial").CombatStyle;
  combat: CombatState;
  target: RealmTarget | null;
  grove: SecretGroveDef | null;
  /** A won grove duel's spoils (game/groveSpoils.ts), shown before you claim them. */
  spoils?: GroveSpoils | null;
  /** A guardian felled for the 25th, 100th or 500th time (martialEngine.guardianMarkOnWin). */
  guardianMark?: ReturnType<typeof guardianMarkOnWin>;
  /** For the portrait of the companion who remembers. */
  companions?: Companion[];
  protagonistName: string;
  costumeId: string;
  weaponName: string;
  techName: string;
  techElement: string;
  techMasteryLevel: number;
  critChancePct: number;
  lifestealPct: number;
  partyMembers: Companion[];
  scrolls: Record<ScrollKey, number>;
  qiPillCount: number;
  /** The belt: what you hold for duels (game/duelSupplies.ts duelBelt). */
  supplies?: { supply: DuelSupply; count: number }[];
  onCombatAction: (action: CombatAction) => void;
  onUseCombatItem: (item: CombatItem) => void;
  onToggleAutoBattle?: () => void;
  onToggleCombatSpeed?: () => void;
  onToggleAutoScrolls?: () => void;
  onResolveVictory: (verdict: "help" | "takeover" | "destroy") => void;
  /** A return campaign on a conquered realm: no verdict, just the patrol's spoils. */
  patrol?: boolean;
  /** The stance you took in this campaign's chapter (data/storyQuests.ts campaignStance). */
  stance?: { verdict: "help" | "takeover" | "destroy"; label: string } | null;
  onResolveGroveVictory: () => void;
  /** Keep hunting turned on or off; off ends the run (App shows its tally). */
  onRepeatChange?: (on: boolean) => void;
  /** Wins so far in this run. */
  runWins?: number;
  onHuntGroveAgain?: (groveId: string) => void;
}

/** Two-line skill button (label + cost/cooldown). */
const SkillButton: React.FC<{
  label: string;
  sub: string;
  variant: "primary" | "gold" | "jade" | "ghost";
  disabled?: boolean;
  alert?: boolean;
  onClick: () => void;
}> = ({ label, sub, variant, disabled, alert, onClick }) => (
  <Button
    variant={variant}
    size="sm"
    disabled={disabled}
    onClick={onClick}
    className={cx("min-h-[52px] flex-col !gap-0 px-1.5", alert && "btn-dodge-alert anim-telegraph-pulse")}
  >
    <span className="text-[13px]">{label}</span>
    <span className="text-[11px] font-medium opacity-85">{sub}</span>
  </Button>
);

const VERDICTS = [
  { id: "help", glyph: "助", tone: "jade" },
  { id: "takeover", glyph: "奪", tone: "gold" },
  { id: "destroy", glyph: "滅", tone: "vermilion" },
] as const;

/** Live battle: arena, controls, skills, scroll belt and the victory/defeat outcome. */
/** Which hunting ground each Secret Grove lies in (its painting is the arena's backdrop). */
const GROVE_ZONE: Record<string, string> = {
  grove_mist_den: "bamboo_hollows",
  grove_cold_cavern: "coldiron_caverns",
  grove_wyrm_trench: "wyrm_trench",
  grove_immortal_ruins: "relic_ruins",
};

export const CombatPanel: React.FC<CombatPanelProps> = ({
  combatStyle,
  combat,
  target,
  grove,
  spoils,
  guardianMark,
  companions,
  protagonistName,
  costumeId,
  weaponName,
  techName,
  techElement,
  techMasteryLevel,
  critChancePct,
  lifestealPct,
  partyMembers,
  supplies = [],
  onCombatAction,
  onUseCombatItem,
  onToggleAutoBattle,
  onToggleCombatSpeed,
  onToggleAutoScrolls,
  onResolveVictory,
  patrol,
  stance,
  onResolveGroveVictory,
  onHuntGroveAgain,
  onRepeatChange,
  runWins = 0,
}) => {
  const spirit = combat.heroSpirit ?? 25;
  const palmCd = combat.palmCd ?? 0;
  const guardCd = combat.guardCd ?? 0;
  const dodgeCd = combat.dodgeCd ?? 0;
  const isAuto = combat.autoBattle !== false;
  const ongoing = combat.outcome === "ongoing";
  const enemyAtk = target?.enemyAtk ?? grove?.enemyAtk ?? 12;
  const enemyName = target ? target.enemyName : grove?.enemyName ?? "";
  const enemyArt = (() => {
    if (grove) {
      // A zone guardian (an old save mid-duel) wears its own creature painting.
      const src = grove.id.startsWith("zoneboss_")
        ? artFor("creatures", ZONES.find((z) => z.id === grove.id.slice(9))?.boss.id ?? "", "mid")
        : groveCreatureArt(grove.id);
      return src ? { src } : undefined;
    }
    if (target) {
      const own = artFor("invaders", target.id, "mid") ?? (INVADER_ECHO[target.id] ? artFor("creatures", INVADER_ECHO[target.id], "mid") : undefined);
      if (own) return { src: own };
      const pool = INVADER_STAND_IN.map((id) => artFor("creatures", id)).filter((x): x is string => !!x);
      return pool.length ? { src: pool[hashId(target.id) % pool.length], silhouette: true } : undefined;
    }
    return undefined;
  })();
  const placeName = target?.name ?? grove?.name ?? "";
  // Behind the fight: a grove's hunting ground, a guardian's own ground, a realm's domain painting.
  const arenaBackdrop = grove
    ? artFor("zones", grove.id.startsWith("zoneboss_") ? grove.id.slice(9) : GROVE_ZONE[grove.id] ?? "bamboo_hollows", "mid")
    : target
    ? artFor("domains", target.id, "mid")
    : undefined;
  // Farming a grove or a guardian: the duel repeats after each win until you stop (App.tsx).
  const repeatable = Boolean(grove && onHuntGroveAgain);
  const [repeat, setRepeatState] = useState(groveRepeatPref);
  const setRepeat = (next: boolean) => {
    setRepeatState(next);
    setGroveRepeatPref(next);
    onRepeatChange?.(next);
    // Stopped on a win: it is already on the run's tally, so it is claimed with it (no second card).
    if (!next && combat.outcome === "victory" && grove) onResolveGroveVictory?.();
  };
  const [verdictOpen, setVerdictOpen] = useState(true);
  // A realm won: its conquest plays full screen before the verdict (owner, Dec 2026: “no fanfare”).
  const [fanfareSeen, setFanfareSeen] = useState(false);
  const conquest = combat.outcome === "victory" && Boolean(target) && !patrol;
  const weaken = Math.round((combat.enemyWeakenPct ?? 0) * 100);
  const comboOk = Boolean(combat.comboReady) && partyMembers.length > 0;


  return (
    <Panel animate className="space-y-4">
      {/* Header */}
      <div className="flex items-start gap-2.5">
        <Seal glyph={target ? "征" : "獵"} size={30} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">
            {target ? "Realm invasion" : "Grove hunt"} · Round {combat.turn}
            {weaken > 0 ? ` · Foe −${weaken}% ATK` : ""}
          </div>
          <h3 className="line-clamp-2 font-heading text-[16px] font-extrabold leading-snug text-ink">{placeName}</h3>
          <p className="truncate text-[12px] text-ink-3">vs. {target ? `${target.enemyName}, ${target.enemyTitle}` : enemyName}</p>
        </div>
      </div>

      {/* The controls stay in place when the fight ends (greyed out), so the page doesn't jump up and down as they
          come and go (playtest). */}
      <div className="flex flex-wrap items-center gap-2">
        <div className={cx("contents", !ongoing && "[&>*]:pointer-events-none [&>*]:opacity-40")}>
          {onToggleAutoBattle && (
            <Button variant={isAuto ? "jade" : "ghost"} size="sm" onClick={onToggleAutoBattle} aria-pressed={isAuto} disabled={!ongoing}>
              {isAuto ? "Auto battle" : "Manual"}
            </Button>
          )}
          {onToggleCombatSpeed && isAuto && (
            <Button variant="ghost" size="sm" onClick={onToggleCombatSpeed} aria-label="Battle speed" className="tabular-nums" disabled={!ongoing}>
              {combat.speed ?? 1}×
            </Button>
          )}
          {onToggleAutoScrolls && (
            <Button variant="ghost" size="sm" onClick={onToggleAutoScrolls} aria-pressed={combat.autoUseScrolls !== false} disabled={!ongoing}>
              Auto-heal {combat.autoUseScrolls !== false ? "on" : "off"}
            </Button>
          )}
        </div>
        {repeatable && (
          // Keep hunting: after a win the spoils are claimed and the next duel starts by itself (App.tsx).
          <Button
            variant={repeat ? "jade" : "ghost"}
            size="sm"
            aria-pressed={repeat}
            onClick={() => {
              const next = !repeat;
              setRepeat(next);
              if (next && combat.outcome === "victory" && grove) onHuntGroveAgain?.(grove.id);
            }}
          >
            {repeat ? (runWins > 0 ? `Stop · ${runWins} won` : "Stop hunting") : "Keep hunting"}
          </Button>
        )}
      </div>

      <CombatArenaStage
        combat={combat}
        backdrop={arenaBackdrop}
        protagonistName={protagonistName}
        costumeId={costumeId}
        weaponName={weaponName}
        enemyName={enemyName}
        enemyKind={target ? "guardian" : "beast"}
        enemyArt={enemyArt}
        enemyAtk={enemyAtk}
        partyMembers={partyMembers}
        techName={techName}
        techElement={techElement}
        techMasteryLevel={techMasteryLevel}
        critChancePct={critChancePct}
        lifestealPct={lifestealPct}
        combatStyle={combatStyle}
      />

      {(
        <div className={cx("space-y-4", !ongoing && "pointer-events-none opacity-40")} aria-hidden={!ongoing || undefined} inert={!ongoing || undefined}>
          {/* Auto battle fights by itself (owner, Dec 2026: the attack buttons “make no sense in an idle game”): the
              skills and the belt fold away until you take command with Manual. */}
          {isAuto && (
            <div className="flex items-center gap-2">
              <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink-3">Fights by itself · Manual to take command</p>
              <Button variant="quiet" size="sm" onClick={() => onCombatAction("retreat")} className="text-ink-2">
                Withdraw
              </Button>
            </div>
          )}
          <SmoothCollapse open={!isAuto} className="!mt-0">
          <div className="space-y-4">
          <p className="text-[11.5px] leading-snug text-ink-3">Dodge a telegraphed Heavy Strike · +20 Spirit, +35% counter</p>
          <div className="grid grid-cols-3 gap-2">
            <SkillButton label="Qi Slash" sub="+25 Spirit" variant="jade" onClick={() => onCombatAction("strike")} />
            <SkillButton
              label="Dodge"
              sub={dodgeCd > 0 ? `CD ${dodgeCd}` : "Counter +35%"}
              variant={combat.enemyTelegraph && dodgeCd <= 0 ? "primary" : "ghost"}
              alert={Boolean(combat.enemyTelegraph) && dodgeCd <= 0}
              disabled={dodgeCd > 0}
              onClick={() => onCombatAction("dodge")}
            />
            <SkillButton
              label="Lotus Palm"
              sub={palmCd > 0 ? `CD ${palmCd}` : "50 Spirit"}
              variant="gold"
              disabled={spirit < 50 || palmCd > 0}
              onClick={() => onCombatAction("palm")}
            />
            <SkillButton
              label="Jade Guard"
              sub={guardCd > 0 ? `CD ${guardCd}` : "40 · Heal"}
              variant="ghost"
              disabled={spirit < 40 || guardCd > 0}
              onClick={() => onCombatAction("guard")}
            />
            <SkillButton
              label="Combo"
              sub={partyMembers.length === 0 ? "Needs ally" : combat.comboReady ? "Ready!" : "Charging"}
              variant="primary"
              disabled={!comboOk}
              onClick={() => onCombatAction("combo")}
            />
            <Button variant="quiet" size="sm" onClick={() => onCombatAction("retreat")} className="min-h-[52px] text-ink-2">
              Withdraw
            </Button>
          </div>

          {/* The belt: what you hold for duels, best of each kind (food, pill, ward, strike, siphon, war). */}
          {supplies.length === 0 ? (
            <p className="text-[12px] text-ink-3">No pills, talismans or food</p>
          ) : (
            <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${Math.max(4, supplies.length)}, minmax(0, 1fr))` }}>
              {supplies.map(({ supply: b, count }) => (
                <button
                  key={b.id}
                  type="button"
                  aria-label={`${b.name} ×${count}`}
                  title={b.name}
                  disabled={count <= 0 || !duelRoomFor(b.kind, combat.suppliesUsed)}
                  onClick={() => onUseCombatItem(b.id)}
                  className="pressable relative flex min-h-[44px] flex-col items-center gap-0.5 rounded-lg bg-paper-4 px-1 py-1.5 disabled:opacity-40"
                >
                  <ItemIcon kind={b.kind} itemKey={b.key} size={30} />
                  <span className="absolute right-1 top-1 rounded-full bg-paper px-1 text-[10px] font-bold tabular-nums leading-tight text-ink-2">
                    {count}
                  </span>
                  <span className="w-full truncate text-center text-[11px] font-semibold text-ink-2">{b.short}</span>
                </button>
              ))}
            </div>
          )}
          </div>
          </SmoothCollapse>
        </div>
      )}

      {/* Battle log */}
      <div className="smooth-scroll max-h-24 space-y-0.5 overflow-y-auto rounded-md bg-paper-4 px-2.5 py-2 text-[12px]">
        {combat.battleLog.map((line, i) => (
          <p key={i} className={i === 0 ? "font-semibold text-ink" : "text-ink-3"}>
            {line}
          </p>
        ))}
      </div>

      {/* A won grove or guardian duel: its spoils in a small centred card over the fight, not a block under it (the
          page used to jump down to it and back up for the next duel: playtest). Closing it claims them. */}
      <SpoilsCard
        open={combat.outcome === "victory" && Boolean(grove) && !(repeatable && repeat)}
        onClose={() => onResolveGroveVictory?.()}
        closeLabel="Claim"
        title={grove ? (grove.id.startsWith("zoneboss_") ? `${grove.enemyName} has fallen!` : "Grove cleared!") : ""}
        subtitle={grove?.name}
        glyph="勝"
        footer={
          grove ? (
            <div className="grid grid-cols-2 gap-2">
              <Button fx="shimmer" variant="ghost" onClick={() => onResolveGroveVictory?.()}>
                Claim
              </Button>
              {onHuntGroveAgain ? (
                <Button variant="jade" onClick={() => onHuntGroveAgain(grove.id)}>
                  Claim &amp; hunt again
                </Button>
              ) : null}
            </div>
          ) : undefined
        }
      >
        {grove && (
          <>
            <p className="text-[12.5px] text-ink-3">
              {grove.id.startsWith("zoneboss_") ? "Opens the next ground at its realm" : "Fighting skills trained"}
            </p>
            {spoils && (
              <SpoilChips
                stones={spoils.stones}
                resources={spoils.resources}
                gear={spoils.gear ? { name: spoils.gear.recipe.name, rarity: spoils.gear.rarity, slot: spoils.gear.recipe.slot, artKey: spoils.gear.recipe.id } : null}
              />
            )}
            {guardianMark && (
              <div className="rounded-lg border border-gold/60 px-2.5 py-2 text-left">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-heading text-[13.5px] font-bold text-gold">Guardian’s Mark {guardianMark.mark.roman}</span>
                  <span className="shrink-0 text-[11px] font-semibold text-jade">
                    +{Math.round(guardianMark.mark.dmg * 100)}% damage · +{Math.round(guardianMark.mark.spoils * 100)}% spoils here
                  </span>
                </div>
                {(() => {
                  const c = guardianMark.companionId ? companions?.find((x) => x.id === guardianMark.companionId) : undefined;
                  return c && guardianMark.line ? (
                    <div className="mt-1.5 flex items-start gap-2">
                      <Portrait c={c} round className="h-9 w-9" />
                      <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink">
                        <b className="font-semibold text-ink-2">{c.name}: </b>“{personalize(guardianMark.line)}”
                      </p>
                    </div>
                  ) : null;
                })()}
              </div>
            )}
            {spoils?.cub && LOG_SLOT_BY_ID.get(`cub:${spoils.cub}`) && (
              <div className="flex items-center gap-2.5 rounded-lg border border-gold/50 px-2.5 py-2 text-left">
                <LogSlotArt slot={LOG_SLOT_BY_ID.get(`cub:${spoils.cub}`)!} found size={44} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold text-gold">{LOG_SLOT_BY_ID.get(`cub:${spoils.cub}`)!.name}</span>
                  <span className="block text-[11px] text-ink-3">Follows you home · +1% hunting attack</span>
                </span>
              </div>
            )}
            {spoils?.trophy && LOG_SLOT_BY_ID.get(`trophy:${spoils.trophy}`) && (
              <div className="flex items-center gap-2.5 rounded-lg border border-gold/50 px-2.5 py-2 text-left">
                <LogSlotArt slot={LOG_SLOT_BY_ID.get(`trophy:${spoils.trophy}`)!} found size={44} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold text-gold">{TROPHIES[spoils.trophy]?.name}</span>
                  <span className="block text-[11px] text-ink-3">Collection Log</span>
                </span>
              </div>
            )}
            {repeatable && (
              <label className="flex min-h-[44px] items-center justify-between gap-3 border-t border-[color:var(--hairline)] pt-2 text-[12.5px] text-ink-2">
                <span>
                  <span className="font-semibold text-ink">Keep hunting</span>
                  <span className="block text-[11.5px] text-ink-3">Fights on until you stop · loot at the end</span>
                </span>
                <input
                  type="checkbox"
                  className="h-5 w-5 accent-[var(--jade)]"
                  checked={repeat}
                  onChange={(e) => {
                    const next = e.target.checked;
                    setRepeat(next);
                    if (next && grove) onHuntGroveAgain?.(grove.id);
                  }}
                />
              </label>
            )}
          </>
        )}
      </SpoilsCard>

      <SpoilsCard
        open={combat.outcome === "victory" && Boolean(target) && Boolean(patrol)}
        onClose={() => onResolveVictory("help")}
        closeLabel="Take the spoils"
        title="Patrol done"
        subtitle={target?.name}
        glyph="巡"
        footer={
          <Button variant="jade" block onClick={() => onResolveVictory("help")}>
            Take the spoils
          </Button>
        }
      >
        <p className="text-[12.5px] leading-relaxed text-ink-2">
          Your verdict stands · ride out again tomorrow
        </p>
      </SpoilsCard>

      {/* The verdict: a choice in a centred card over the won duel (it used to grow the panel by several hundred
          pixels). Closing it leaves the choice for later: the button below opens it again. */}
      {conquest && target && !fanfareSeen && <ConquestFanfare target={target} onDone={() => setFanfareSeen(true)} />}
      {combat.outcome === "victory" && target && !patrol && !verdictOpen && (
        <Button variant="gold" fx="shimmer" block onClick={() => setVerdictOpen(true)}>
          Choose your verdict
        </Button>
      )}
      <SpoilsCard
        open={conquest && fanfareSeen && verdictOpen}
        onClose={() => setVerdictOpen(false)}
        closeLabel="Decide later"
        title="Choose your verdict"
        subtitle={target ? `${target.rulerName} · ${target.rulerArchetype}` : undefined}
        glyph="勝"
        wide
      >
        {target && (
          <>
          <p className="text-[12.5px] leading-relaxed text-ink-2">{target.miniStory}</p>
            {stance && (
              <p className="text-[12px] italic text-ink-3">
                Marked · keeps faith with {stance.label}
              </p>
            )}
            {[...VERDICTS].sort((a, b) => Number(b.id === stance?.verdict) - Number(a.id === stance?.verdict)).map((v) => {
              const o = target.outcomes;
              const title = v.id === "help" ? o.help.title : v.id === "takeover" ? o.takeover.title : o.destroy.title;
              const summary = v.id === "help" ? o.help.summary : v.id === "takeover" ? o.takeover.summary : o.destroy.summary;
              const reward =
                v.id === "help"
                  ? `+${o.help.stones} Stones · +${o.help.fame} Renown · +${o.help.righteous} Immortal`
                  : v.id === "takeover"
                  ? `${o.takeover.persuadeNote} · +${o.takeover.stones} Stones · +${o.takeover.influence} Influence`
                  : `+${o.destroy.stones} Stones · +${o.destroy.herbs} Herbs · +${o.destroy.qiPct}% Qi · +${o.destroy.dread} Dread`;
              const verb = v.id === "help" ? "Support" : v.id === "takeover" ? "Take over" : "Destroy";
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onResolveVictory(v.id)}
                  className="pressable flex w-full items-start gap-2.5 rounded-lg border border-ink-2/20 bg-paper-4 p-3 text-left hover:border-gold"
                >
                  <Seal glyph={v.glyph} tone={v.tone} size={28} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-bold text-ink">
                      {verb}: {title}
                    </span>
                    {stance?.verdict === v.id && (
                      <span className="mt-0.5 block text-[11.5px] italic leading-snug text-[#8a6418]">
                        {CAMPAIGN_FAITH[target.id]?.[v.id] ?? "True to the path you have walked."}
                      </span>
                    )}
                    <span className="mt-0.5 block text-[12px] leading-snug text-ink-2">{summary}</span>
                    <span
                      className={cx(
                        "mt-1 block text-[11.5px] font-semibold tabular-nums",
                        v.tone === "jade" ? "text-jade" : v.tone === "gold" ? "text-[#8a6418]" : "text-vermilion"
                      )}
                    >
                      {reward}
                    </span>
                  </span>
                </button>
              );
            })}
          </>
        )}
      </SpoilsCard>

      <SpoilsCard
        open={combat.outcome === "defeat"}
        onClose={() => onCombatAction("retreat")}
        closeLabel="Return"
        title="Forced back"
        subtitle={placeName}
        glyph="敗"
        tone="muted"
        footer={
          <Button variant="ghost" block onClick={() => onCombatAction("retreat")}>
            Return
          </Button>
        }
      >
        <p className="text-[12.5px] leading-relaxed text-ink-2">
          Too strong for now · raise your style and Iron Body, better gear, bring pills and talismans
        </p>
      </SpoilsCard>
    </Panel>
  );
};

/** The realm falls: its painting, the conquest seal and the foe brought low, full screen over the fight. */
const ConquestFanfare: React.FC<{ target: RealmTarget; onDone: () => void }> = ({ target, onDone }) =>
  createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${target.name} conquered`} className="cq-scene fixed inset-0 z-[58] overflow-hidden bg-[#120e0b]" onClick={onDone}>
      {artFor("domains", target.id) && <img src={artFor("domains", target.id)} alt="" decoding="async" className="cq-art absolute inset-0 h-full w-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30" aria-hidden="true" />
      <button type="button" onClick={onDone} aria-label="Close" className="absolute right-3 top-[calc(env(safe-area-inset-top)+12px)] z-[2] grid h-11 w-11 place-items-center rounded-full bg-black/40 text-white">
        <InkIcon name="close" size={18} />
      </button>
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <span className="relative grid place-items-center">
          <span aria-hidden="true" className="cq-ray absolute h-56 w-56 rounded-full" style={{ background: "radial-gradient(circle, rgba(232,185,84,0.55), transparent 65%)" }} />
          <span className="cq-seal relative">
            <Seal glyph="克" tone="vermilion" size={92} stamp />
          </span>
        </span>
        <div className="cq-rise mt-6 text-[12px] font-bold uppercase tracking-[0.24em] text-[#e8b954]" style={{ animationDelay: "1.1s" }}>
          Conquered
        </div>
        <h2 className="cq-rise mt-1 font-heading text-[28px] font-extrabold leading-tight text-white" style={{ animationDelay: "1.3s" }}>
          {target.name}
        </h2>
        <p className="cq-rise mt-2 max-w-[22rem] text-[14px] leading-relaxed text-white/85" style={{ animationDelay: "1.6s" }}>
          {target.enemyName} kneels in the throne hall. {target.rulerName} waits on your word.
        </p>
        <div className="cq-rise mt-8 w-full max-w-[18rem]" style={{ animationDelay: "2.1s" }}>
          <Button variant="gold" block fx="shimmer" onClick={onDone}>
            Pass judgement
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
