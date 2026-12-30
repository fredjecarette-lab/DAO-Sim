// Inner Arts screens: Meditation (spots) and Dao Rites (offerings + blessings).

import { Toggle } from "../ui/Toggle";
import React, { useMemo, useRef, useState } from "react";
import { Lock, SlidersHorizontal } from "lucide-react";
import type { CropKey, GameState, PillKey, ResourceKey, ScrollKey } from "../../types/game";
import { CROPS, PILLS, REALMS } from "../../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { BLESSINGS, MEDITATION_SPOTS, getMeditationSpot } from "../../data/skills/inner";
import { spotLock } from "../../data/cultivation/spots";
import { DISHES } from "../../data/skills/recipes";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { blessingDrain, blessingSlots, blessingsDormant, devotionCap, devotionLastsHours, itemOfferValue, skillLevel } from "../../game/skillsEngine";
import type { OfferKind } from "../../game/skillsEngine";
import type { LifeSkillActions } from "../../hooks/useLifeSkillActions";
import { AmountPicker, Button, FilterChips, InkIcon, ItemIcon, Panel, ProgressBar, ScrollHeader, ArtSeal, Seal, SmoothCollapse, Stagger, StatTile, cx } from "../ui";
import type { ItemKind } from "../ui";
import { fmtNum } from "./skillUi";
import { DEFAULT_SURPLUS_KEEP, SURPLUS_KEEP, surplusTotals } from "../../game/surplus";

// --- Meditation ------------------------------------------------------------------------

export const MeditationPage: React.FC<{ game: GameState; actions: LifeSkillActions; onMeditate: () => void }> = ({
  game,
  actions,
  onMeditate,
}) => {
  const lvl = skillLevel(game, "meditation");
  const current = getMeditationSpot(game.lifeSkills.meditationSpot);
  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Your meditation" meta={current.name} />
        <div className="grid grid-cols-2 gap-2">
          <StatTile label="Idle Qi" value={`+${((lvl - 1) * SKILL_TUNING.meditationQiPerLevel * 100).toFixed(1)}%`} tone="jade" />
          <StatTile label="Meditate Qi" value={`+${((lvl - 1) * SKILL_TUNING.meditationTapPerLevel * 100).toFixed(1)}%`} tone="gold" />
        </div>
        <p className="mt-2 text-[12px] leading-snug text-ink-3">
          Grows as you cultivate, offline too: {current.xpPerSec} XP/s · Meditate taps add more, most with a Qi minigame win
        </p>
        <Button variant="primary" block className="mt-2" onClick={onMeditate}>
          Meditate now
        </Button>
      </Panel>
      <Panel>
        <ScrollHeader title="Meditation spots" meta={`${MEDITATION_SPOTS.filter((s) => spotLock(game, s).ok).length}/${MEDITATION_SPOTS.length}`} />
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {MEDITATION_SPOTS.map((s) => {
            // The same gate the engine uses (level, realm, Spirit Vein, outpost, attunement), so the
            // button is never enabled for a spot the game would refuse.
            const lock = spotLock(game, s);
            const open = lock.ok;
            const isHere = current.id === s.id;
            return (
              <li key={s.id} className={cx("flex items-start gap-3 py-3 first:pt-0 last:pb-0", !open && "opacity-70")}>
                <ArtSeal category="spots" id={s.id} glyph={s.glyph} tone={isHere ? "jade" : open ? "ink" : "muted"} size={36} />
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold leading-tight text-ink">{s.name}</div>
                  <div className="text-[11.5px] font-semibold text-gold">
                    {s.xpPerSec} XP/s · {s.effectText}
                  </div>
                  <p className="text-[11.5px] leading-snug text-ink-3">{s.desc}</p>
                  {!open && (
                    <p className="mt-0.5 flex items-center gap-1 text-[11.5px] font-semibold text-ink-3">
                      <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {lock.needsAttune ? "Needs attuning (Cultivate › Path › Spot)" : `Needs ${lock.reason}`}
                    </p>
                  )}
                </div>
                {isHere ? (
                  <span className="shrink-0 pt-1 text-[11.5px] font-bold text-jade">Here</span>
                ) : (
                  <Button variant="jade" size="sm" disabled={!open} onClick={() => actions.chooseSpot(s.id)}>
                    Sit here
                  </Button>
                )}
              </li>
            );
          })}
        </Stagger>
      </Panel>
    </div>
  );
};

// --- Dao Rites --------------------------------------------------------------------------

type OfferFilter = "materials" | "herbs" | "pills" | "talismans" | "dishes";

interface OfferRow {
  kind: OfferKind;
  icon: ItemKind;
  key: string;
  name: string;
  have: number;
  value: number;
}

export function offerableRows(game: GameState, filter: OfferFilter): OfferRow[] {
  const rows: OfferRow[] = [];
  if (filter === "materials") {
    (Object.keys(game.resources) as ResourceKey[]).forEach((k) => {
      const n = game.resources[k] ?? 0;
      if (n > 0 && RESOURCES[k]) rows.push({ kind: "resource", icon: "resource", key: k, name: RESOURCES[k].name, have: n, value: itemOfferValue("resource", k) });
    });
  } else if (filter === "herbs") {
    (Object.keys(CROPS) as CropKey[]).forEach((k) => {
      const n = game.herbs[k] ?? 0;
      if (n > 0) rows.push({ kind: "herb", icon: "crop", key: k, name: CROPS[k].name, have: n, value: itemOfferValue("herb", k) });
    });
  } else if (filter === "pills") {
    PILLS.forEach((p) => {
      const n = game.pills[p.key as PillKey] ?? 0;
      if (n > 0) rows.push({ kind: "pill", icon: "pill", key: p.key, name: p.name, have: n, value: itemOfferValue("pill", p.key) });
    });
  } else if (filter === "talismans") {
    SCROLL_RECIPES.forEach((s) => {
      const n = game.scrolls[s.key as ScrollKey] ?? 0;
      if (n > 0) rows.push({ kind: "scroll", icon: "scroll", key: s.key, name: s.name, have: n, value: itemOfferValue("scroll", s.key) });
    });
  } else {
    DISHES.forEach((d) => {
      const n = game.lifeSkills.dishes[d.id] ?? 0;
      if (n > 0) rows.push({ kind: "dish", icon: "dish", key: d.id, name: d.name, have: n, value: itemOfferValue("dish", d.id) });
    });
  }
  return rows.sort((a, b) => b.value * b.have - a.value * a.have);
}

/** How long the Devotion on hand lasts, at a glance: "42m", "31h", "5d". */
export function lastsText(hours: number): string {
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))}m`;
  if (hours < 72) return `${Math.floor(hours)}h`;
  return `${Math.floor(hours / 24)}d`;
}

/** Offering rows shown before "More" (the stack worth most first; Surplus covers bulk). */
const OFFER_SHOWN = 10;
/** Offering this many or more at once asks on the amount wheel first (a mis-tap gave up a rare stack). */
const OFFER_ALL_ASKS = 10;

export const RitesPage: React.FC<{ game: GameState; tab: "offer" | "blessings"; actions: LifeSkillActions; onOpenShrine?: () => void }> = ({
  game,
  tab,
  actions,
  onOpenShrine,
}) => {
  const lvl = skillLevel(game, "rites");
  const devotion = game.lifeSkills.devotion;
  const slots = blessingSlots(game);
  const active = game.lifeSkills.activeBlessings;
  const drain = blessingDrain(game);
  const cap = devotionCap(game);
  const dormant = blessingsDormant(game);
  // The chosen blessings head the list (the dearest sit at the end of the ladder, below the fold), in the order
  // found on opening the tab: a row never jumps under the thumb when it is invoked or ended.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const blessingOrder = useMemo(() => [...BLESSINGS.filter((b) => active.includes(b.id)), ...BLESSINGS.filter((b) => !active.includes(b.id))], [tab]);
  const lasts = devotionLastsHours(game);
  // The Devotion on hand and how long it feeds the chosen blessings, as one line and a bar. Out of Devotion the
  // blessings sleep (they are kept): the line says so.
  const devotionLine = (
    <>
      <div className="flex items-baseline justify-between gap-2 text-[12px]">
        <span className="font-semibold text-ink">
          Devotion <span className="tabular-nums text-gold">{fmtNum(devotion)}</span>
          <span className="tabular-nums text-ink-3"> / {fmtNum(cap)}</span>
        </span>
        <span className={cx("tabular-nums", dormant ? "font-semibold text-vermilion" : "text-ink-3")}>
          {dormant ? `${active.length} dormant` : lasts !== null ? `−${drain}/min · lasts ${lastsText(lasts)}` : "none burning"}
        </span>
      </div>
      <ProgressBar className="mt-1" tone="gold" value={devotion / cap} label="Devotion" />
    </>
  );
  const standing = game.lifeSkills.standingOffer;
  const [filter, setFilter] = useState<OfferFilter>("materials");
  const rows = useMemo(() => offerableRows(game, filter), [game, filter]);
  const [keep, setKeep] = useState<string>(String(standing ?? DEFAULT_SURPLUS_KEEP));
  // The row whose amount is being chosen on the wheel (ui/AmountPicker), kept while the sheet closes.
  const [pickKey, setPickKey] = useState<string | null>(null);
  const [pickAll, setPickAll] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const lastPick = useRef<(typeof rows)[number] | null>(null);
  const picked = rows.find((r) => `${r.kind}-${r.key}` === pickKey) ?? null;
  if (picked) lastPick.current = picked;
  const pick = picked ?? lastPick.current;
  const surplus = useMemo(() => surplusTotals(game, Number(keep)), [game, keep]);
  const anySurplus = useMemo(() => surplusTotals(game, SURPLUS_KEEP[0]).pieces > 0, [game]);

  const header = (
    <Panel animate>
      <ScrollHeader title="Ancestral Shrine" meta={`${active.length}/${slots} ${dormant ? "dormant" : "burning"}`} />
      {devotionLine}
      <p className="sleek-hide mt-2 text-[12px] leading-snug text-ink-3">
        Offerings: Dao Rites XP + Devotion · blessings drain it each minute, offline too
      </p>
    </Panel>
  );

  if (tab === "blessings") {
    return (
      <div className="space-y-4">
        {/* The Shrine tab has the shrine's own header; here the Devotion sits once, with the list it feeds. */}
        <Panel animate>
          <ScrollHeader
            title="Blessings"
            meta={`${active.length}/${slots} ${dormant ? "dormant" : "burning"}`}
            right={
              devotion < 1 && onOpenShrine ? (
                <button type="button" onClick={onOpenShrine} className="pressable tap-40 text-[12.5px] font-semibold text-gold">
                  Offer ›
                </button>
              ) : undefined
            }
          />
          <div className="mb-3">{devotionLine}</div>
          <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
            {blessingOrder.map((b) => {
              const open = lvl >= b.reqLevel && game.realmIndex >= b.reqRealm;
              const on = active.includes(b.id);
              const lit = on && !dormant;
              const full = !on && active.length >= slots;
              return (
                <li key={b.id} className={cx("flex items-start gap-3 py-3 first:pt-0 last:pb-0", !open && "opacity-70")}>
                  <span className={cx("shrink-0", on && dormant && "opacity-55")}>
                    <ArtSeal category="blessings" id={b.id} glyph={b.glyph} tone={lit ? "gold" : open ? "ink" : "muted"} size={36} stamp={lit} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className={cx("truncate text-[14px] font-bold leading-tight", on && dormant ? "text-ink-3" : "text-ink")}>{b.name}</span>
                      {on && dormant && (
                        <span className="shrink-0 rounded-full border border-[color:var(--hairline)] px-1.5 py-px text-[10px] font-bold uppercase tracking-wide text-ink-3">
                          Dormant
                        </span>
                      )}
                    </div>
                    <div className={cx("text-[11.5px] font-semibold", on && dormant ? "text-ink-3" : "text-jade")}>{b.effectText}</div>
                    <div className="text-[11.5px] text-ink-3">{b.costPerMin} Devotion / min</div>
                    {!open && (
                      <p className="mt-0.5 flex items-center gap-1 text-[11.5px] font-semibold text-ink-3">
                        <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        Needs Dao Rites Lv.{b.reqLevel}
                        {game.realmIndex < b.reqRealm ? ` and ${REALMS[b.reqRealm]?.name}` : ""}
                      </p>
                    )}
                  </div>
                  <Button
                    variant={lit ? "gold" : on ? "quiet" : "jade"}
                    size="sm"
                    disabled={!open || (!on && full)}
                    onClick={() => actions.toggleBlessing(b.id)}
                  >
                    {on ? "End" : full ? "Slots full" : "Invoke"}
                  </Button>
                </li>
              );
            })}
          </Stagger>
          <p className="mt-3 border-t border-[color:var(--hairline)] pt-2 text-[11.5px] text-ink-3">
            More slots at Dao Rites Lv.{SKILL_TUNING.blessingSlotLevels.join(", ")}.
          </p>
        </Panel>
      </div>
    );
  }

  const choose = (r: OfferRow, all: boolean) => {
    setPickAll(all);
    setPickKey(`${r.kind}-${r.key}`);
  };
  // A table row: icon, name and count on one left edge, then three button columns of fixed width, so "1", the
  // amount wheel and "All" line up down the list (a slot stays where the wheel is not needed). "All" on a big
  // stack opens the wheel at the whole stack, one confirm (a one-tap "All" gave up ×33.7K by mistake).
  const offerRow = (r: OfferRow) => (
    <li key={`${r.kind}-${r.key}`} className="grid grid-cols-[38px_minmax(0,1fr)_40px_40px_48px] items-center gap-x-1.5 py-2 first:pt-0 last:pb-0">
      <ItemIcon kind={r.icon} itemKey={r.key} size={38} info />
      <div className="min-w-0 pl-1">
        <div className="truncate text-[13px] font-semibold leading-snug text-ink">{r.name}</div>
        <div className="truncate text-[11px] tabular-nums text-ink-3">
          ×{fmtNum(r.have)} · {r.value} each
        </div>
      </div>
      <Button variant="ghost" size="sm" className="w-full !px-0" onClick={() => actions.offer(r.kind, r.key, 1)} aria-label={`Offer one ${r.name}`}>
        1
      </Button>
      {r.have > 2 ? (
        <Button variant="ghost" size="sm" className="w-full !px-0" onClick={() => choose(r, false)} aria-label={`Choose how many ${r.name} to offer`}>
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        </Button>
      ) : (
        <span aria-hidden="true" />
      )}
      <Button
        variant="gold"
        size="sm"
        className="w-full !px-0"
        onClick={() => (r.have >= OFFER_ALL_ASKS ? choose(r, true) : actions.offer(r.kind, r.key, r.have))}
        aria-label={`Offer all ${r.name}`}
      >
        All
      </Button>
    </li>
  );

  return (
    <div className="space-y-4">
      {header}
      {(anySurplus || standing !== undefined) && (
        // Piles from the hunting grounds and gathering spots, offered in one go (audit, Dec 2026: no sink for them).
        <Panel>
          <ScrollHeader title="Surplus" meta={`${fmtNum(surplus.pieces)} pieces`} />
          <FilterChips<string>
            label="Keep of each"
            value={keep}
            onChange={(k) => {
              setKeep(k);
              if (standing !== undefined) actions.setStandingOffer(Number(k));
            }}
            options={SURPLUS_KEEP.map((k) => ({ id: String(k), label: `Keep ${fmtNum(k)}` }))}
          />
          <div className="flex items-center gap-2">
            <span className="min-w-0 flex-1 text-[11.5px] tabular-nums text-ink-3">
              {surplus.kinds} material{surplus.kinds === 1 ? "" : "s"} · {fmtNum(surplus.value)} worth · treasures kept
            </span>
            <Button variant="gold" size="sm" disabled={surplus.pieces === 0} onClick={() => actions.offerSurplus(Number(keep))}>
              Offer surplus
            </Button>
          </div>
          <Toggle
            className="mt-3 w-full border-t border-[color:var(--hairline)] pt-2"
            on={standing !== undefined}
            onChange={(on) => actions.setStandingOffer(on ? Number(keep) : null)}
            label="Standing offering"
            sub={standing !== undefined ? `Keeps ${fmtNum(standing)} of each · feeds the shrine as it runs low` : "Feeds the shrine from the surplus, away too"}
          />
        </Panel>
      )}
      <Panel>
        <ScrollHeader title="Make an offering" />
        <FilterChips<OfferFilter>
          label="Offering type"
          value={filter}
          onChange={setFilter}
          options={[
            { id: "materials", label: "Materials" },
            { id: "herbs", label: "Herbs" },
            { id: "pills", label: "Pills" },
            { id: "talismans", label: "Talismans" },
            { id: "dishes", label: "Dishes" },
          ]}
        />
        {rows.length === 0 ? (
          <p className="py-3 text-center text-[12.5px] text-ink-3">Nothing to offer yet</p>
        ) : (
          <>
            <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
              {rows.slice(0, OFFER_SHOWN).map(offerRow)}
            </Stagger>
            {rows.length > OFFER_SHOWN && (
              <>
                <SmoothCollapse open={moreOpen}>
                  <ul className="mt-2 divide-y divide-[color:var(--hairline)] border-t border-[color:var(--hairline)] pt-2">{rows.slice(OFFER_SHOWN).map(offerRow)}</ul>
                </SmoothCollapse>
                <Button variant="quiet" size="sm" block className="mt-2" aria-expanded={moreOpen} onClick={() => setMoreOpen((o) => !o)}>
                  {moreOpen ? "Fewer" : `More (${fmtNum(rows.length - OFFER_SHOWN)})`}
                </Button>
              </>
            )}
          </>
        )}
        <AmountPicker
          open={Boolean(picked)}
          onClose={() => setPickKey(null)}
          title={pick?.name ?? ""}
          leading={pick ? <ItemIcon kind={pick.icon} itemKey={pick.key} size={40} /> : undefined}
          subtitle={pick ? `×${fmtNum(pick.have)} held · ${pick.value} each` : undefined}
          max={pick?.have ?? 1}
          initial={pickAll ? pick?.have ?? 1 : Math.max(1, Math.floor((pick?.have ?? 2) / 2))}
          summary={(n) => (pick ? `${fmtNum(n * pick.value)} worth` : null)}
          confirmLabel={(n) => `Offer ×${n.toLocaleString("en-GB")}`}
          onConfirm={(n) => pick && actions.offer(pick.kind, pick.key, n)}
        />
      </Panel>
    </div>
  );
};
