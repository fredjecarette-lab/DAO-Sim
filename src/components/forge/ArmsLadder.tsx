// The Ladder of Arms (game/armsLadder.ts): the fourteen hunting-ground gear lines as one ladder you climb, like a
// RuneScape player's bronze, iron, steel… (owner, Dec 2026). A panel at the top of the Artifact Forge shows the rungs
// around yours; a slim row under your equipment in Character › Hero opens the whole ladder in a pull-down sheet. Each
// rung: the line's robe, what it asks to wield (your style), to wear (Iron Body) and to forge, the pieces you own and
// wear. A tap opens the tier: its eleven pieces, a full set's stats beside yours, its set bonuses and where it comes from.
import React, { useState } from "react";
import type { GameState } from "../../types/game";
import { armsLadder, LADDER_SLOT_ORDER, setBonusesReached, type Ladder, type LadderTier } from "../../game/armsLadder";
import { SET_BONUS } from "../../data/martial/gearLines";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { formatNum } from "../../utils/formatNum";
import { FoldToggle } from "../ui/FoldToggle";
import { SmoothCollapse } from "../ui/SmoothCollapse";
import { Button, ItemIcon, Panel, ScrollHeader, Seal, Sheet, Stagger, StatTile, cx } from "../ui";

const SLOT_WORD: Record<string, string> = {
  weapon: "Weapon",
  offhand: "Ward",
  head: "Crown",
  armor: "Robe",
  legs: "Greaves",
  feet: "Boots",
  hands: "Bracers",
  cape: "Mantle",
  belt: "Sash",
  treasure: "Pendant",
  ring: "Ring",
};

/** Three small marks: wield (your style), wear (Iron Body), forge. Lit jade once you have the level. */
const NeedChips: React.FC<{ t: LadderTier; styleName: string }> = ({ t, styleName }) => (
  <span className="mt-1 flex flex-wrap gap-1">
    {[
      { k: "wield", glyph: "劍", label: `Wield: ${styleName} Lv.${t.wield.level}`, lvl: t.wield.level, ok: t.wield.ok },
      { k: "wear", glyph: "甲", label: `Wear: Iron Body Lv.${t.wear.level}`, lvl: t.wear.level, ok: t.wear.ok },
      { k: "forge", glyph: "鍛", label: `Forge: Forging Lv.${t.forge.level}`, lvl: t.forge.level, ok: t.forge.ok },
    ].map((c) => (
      <span
        key={c.k}
        title={c.label}
        aria-label={`${c.label}${c.ok ? ", met" : ""}`}
        className={cx("arms-need inline-flex items-center gap-0.5 rounded-full border px-1.5 text-[10.5px] font-bold leading-[18px] tabular-nums", c.ok ? "arms-need-ok" : "border-ink-2/20 text-ink-3")}
      >
        <span className="font-seal text-[10px]" aria-hidden="true">{c.glyph}</span>
        {c.lvl}
      </span>
    ))}
  </span>
);

type RungState = "yours" | "next" | "done" | "open" | "locked";

function rungState(l: Ladder, t: LadderTier): RungState {
  if (t.tier === l.yours) return "yours";
  if (l.yours > 0 && t.tier < l.yours) return "done";
  if (!t.regionOpen) return "locked";
  return t.tier === (l.yours ? l.yours + 1 : 1) ? "next" : "open";
}

const STATE_TAG: Record<RungState, string> = { yours: "Worn", next: "Next", done: "Behind you", open: "", locked: "Closed" };

/** One rung of the ladder. */
const Rung: React.FC<{ l: Ladder; t: LadderTier; last: boolean; onOpen: (tier: number) => void }> = ({ l, t, last, onOpen }) => {
  const state = rungState(l, t);
  const styleName = SKILL_DEFS[l.style].name;
  const ready = t.regionOpen && t.wield.ok && t.wear.ok;
  return (
    <li className={cx("arms-rung relative", `arms-rung-${state}`, last && "arms-rung-last")}>
      <button
        type="button"
        onClick={() => onOpen(t.tier)}
        className="pressable relative flex w-full items-center gap-2.5 rounded-lg py-1.5 pl-1 pr-2 text-left"
        aria-label={`Tier ${t.tier}, ${t.setName}${STATE_TAG[state] ? `: ${STATE_TAG[state]}` : ""}`}
      >
        <span className={cx("arms-badge relative z-[1] grid h-8 w-8 shrink-0 place-items-center rounded-full font-heading text-[13px] font-bold tabular-nums")}>{t.tier}</span>
        <span className={cx("relative shrink-0", !t.regionOpen && "opacity-40 grayscale")}>
          <ItemIcon kind="gear" itemKey="armor" artKey={t.artId} size={44} rarity={null} />
        </span>
        <span className="min-w-0 flex-1">
          <span className={cx("block truncate text-[13px] font-bold leading-tight", t.regionOpen ? "text-ink" : "text-ink-3")}>{t.setName}</span>
          <span className="flex min-w-0 text-[11px] leading-snug text-ink-3">
            <span className="truncate">{t.region}</span>
            <span className="shrink-0 whitespace-pre tabular-nums">{` · ${t.owned.size}/${t.pieces.length}`}{t.worn ? ` · ${t.worn} worn` : ""}</span>
          </span>
          <NeedChips t={t} styleName={styleName} />
        </span>
        <span className="flex shrink-0 flex-col items-end gap-1">
          {STATE_TAG[state] && <span className={cx("arms-tag rounded-full px-1.5 text-[10px] font-bold uppercase leading-[17px] tracking-[0.06em]", `arms-tag-${state}`)}>{STATE_TAG[state]}</span>}
          {state !== "yours" && state !== "done" && ready && <span className="text-[10.5px] font-semibold text-jade">Can wear</span>}
          <span className="text-[13px] text-ink-3" aria-hidden="true">›</span>
        </span>
      </button>
    </li>
  );
};

const Rungs: React.FC<{ l: Ladder; tiers: LadderTier[]; onOpen: (tier: number) => void }> = ({ l, tiers, onOpen }) => (
  <Stagger as="ol" className="arms-ladder relative">
    {tiers.map((t, i) => (
      <Rung key={t.tier} l={l} t={t} last={i === tiers.length - 1} onOpen={onOpen} />
    ))}
  </Stagger>
);

/** Your three levels and how high each lets you go. */
const Reach: React.FC<{ l: Ladder }> = ({ l }) => {
  const top = (pick: (t: LadderTier) => boolean) => l.tiers.reduce((m, t) => (pick(t) ? t.tier : m), 0);
  const rows = [
    { label: "Wield", skill: SKILL_DEFS[l.style].name, lvl: l.levels.style, tier: top((t) => t.wield.ok) },
    { label: "Wear", skill: "Iron Body", lvl: l.levels.ironbody, tier: top((t) => t.wear.ok) },
    { label: "Forge", skill: "Forging", lvl: l.levels.forging, tier: top((t) => t.forge.ok) },
  ];
  return (
    <div className="mb-2 grid grid-cols-3 gap-1.5">
      {rows.map((r) => (
        <div key={r.label} className="rounded-lg border border-ink-2/15 px-1.5 py-1.5 text-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-3">{r.label}</div>
          <div className="truncate text-[11px] font-semibold text-ink-2">
            {r.skill} <span className="font-heading font-bold tabular-nums text-ink">{r.lvl}</span>
          </div>
          <div className="text-[10.5px] font-semibold tabular-nums text-jade">up to tier {r.tier}</div>
        </div>
      ))}
    </div>
  );
};

/** The forge's panel: the rungs around yours, the whole ladder a tap away. */
export const ArmsLadderPanel: React.FC<{ game: GameState; onShowLine?: (zi: number) => void }> = ({ game, onShowLine }) => {
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem("dao:arms-ladder-open") !== "0";
    } catch {
      return true;
    }
  });
  const [all, setAll] = useState(false);
  const [sheetTier, setSheetTier] = useState<number | null>(null);
  const l = armsLadder(game);
  const at = Math.max(1, l.yours);
  const near = l.tiers.filter((t) => t.tier >= at - 1 && t.tier <= at + 2);
  const toggle = () =>
    setOpen((o) => {
      try {
        localStorage.setItem("dao:arms-ladder-open", o ? "0" : "1");
      } catch {
        /* private window: just this time */
      }
      return !o;
    });
  return (
    <Panel animate>
      <button type="button" onClick={toggle} aria-expanded={open} className="pressable -mb-1 flex w-full items-center gap-2 text-left">
        <ScrollHeader title="Ladder of Arms" meta={l.yours ? `Tier ${l.yours} of ${l.tiers.length}` : `${l.tiers.length} tiers`} className="mb-0 min-w-0 flex-1" />
        <FoldToggle open={open} />
      </button>
      <SmoothCollapse open={open}>
        <div className="pt-3">
          <p className="-mt-1 mb-2 text-[11.5px] leading-snug text-ink-3">
            Each hunting ground has its own line of gear, one tier above the last. Climb it: wield with your style, wear with Iron Body, forge with Forging.
          </p>
          <Reach l={l} />
          <Rungs l={l} tiers={all ? l.tiers : near} onOpen={setSheetTier} />
          <Button variant="quiet" size="sm" block className="mt-1" onClick={() => setAll((a) => !a)}>
            {all ? "Only the tiers near yours" : `All ${l.tiers.length} tiers`}
          </Button>
        </div>
      </SmoothCollapse>
      <ArmsLadderSheet game={game} open={sheetTier !== null} startTier={sheetTier} onClose={() => setSheetTier(null)} onShowLine={onShowLine} />
    </Panel>
  );
};

/** The slim row under your equipment (Character › Hero): your tier, the next one, and the whole ladder in a sheet. */
export const ArmsLadderRow: React.FC<{ game: GameState; onShowLine?: (zi: number) => void }> = ({ game, onShowLine }) => {
  const [open, setOpen] = useState(false);
  const l = armsLadder(game);
  const next = l.next ? l.tiers[l.next - 1] : null;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="arms-row pressable mt-2.5 flex min-h-[48px] w-full items-center gap-2.5 rounded-lg border border-gold/35 px-2.5 py-1.5 text-left"
      >
        <span className="arms-badge grid h-8 w-8 shrink-0 place-items-center rounded-full font-heading text-[13px] font-bold tabular-nums">{l.yours || "–"}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12.5px] font-bold text-ink">
            Ladder of Arms <span className="font-semibold text-ink-3">· tier {l.yours || 0} of {l.tiers.length}</span>
          </span>
          {next && (
            <span className="flex min-w-0 text-[11px] text-ink-3">
              <span className="truncate">Next: {next.setName}</span>
              <span className="shrink-0 whitespace-pre">{` · Iron Body ${next.wear.level}`}</span>
            </span>
          )}
        </span>
        <span className="shrink-0 text-[13px] font-semibold text-vermilion">All tiers ›</span>
      </button>
      <ArmsLadderSheet game={game} open={open} startTier={null} onClose={() => setOpen(false)} onShowLine={onShowLine} />
    </>
  );
};

/** The pull-down sheet: the whole ladder, or one tier (a back step returns to the ladder). */
export const ArmsLadderSheet: React.FC<{
  game: GameState;
  open: boolean;
  startTier: number | null;
  onClose: () => void;
  onShowLine?: (zi: number) => void;
}> = ({ game, open, startTier, onClose, onShowLine }) => {
  const [picked, setPicked] = useState<number | null>(null);
  const [wasOpen, setWasOpen] = useState(false);
  // Opening again starts where it was asked to (a rung's tier, or the whole ladder).
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setPicked(startTier);
  }
  const l = armsLadder(game);
  const t = picked ? l.tiers[picked - 1] : null;
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={t ? t.setName : "Ladder of Arms"}
      subtitle={t ? `Tier ${t.tier} of ${l.tiers.length} · ${t.region}` : `Your tier: ${l.yours || "none yet"} · within reach: ${l.reach || "none"}`}
      leading={t ? <ItemIcon kind="gear" itemKey="armor" artKey={t.artId} size={40} rarity={null} /> : <Seal glyph="階" tone="gold" size={34} />}
      footer={
        t ? (
          <div className="flex gap-2">
            {startTier === null && (
              <Button variant="ghost" className="flex-1" onClick={() => setPicked(null)}>
                ‹ All tiers
              </Button>
            )}
            {onShowLine && t.regionOpen && (
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => {
                  onClose();
                  onShowLine(t.zi);
                }}
              >
                Its blueprints
              </Button>
            )}
          </div>
        ) : undefined
      }
    >
      {t ? (
        <TierDetail l={l} t={t} />
      ) : (
        <div className="space-y-2">
          <Reach l={l} />
          <Rungs l={l} tiers={l.tiers} onOpen={setPicked} />
        </div>
      )}
    </Sheet>
  );
};

/** One tier: its pieces, a full set beside yours, its set bonuses, where it comes from. */
const TierDetail: React.FC<{ l: Ladder; t: LadderTier }> = ({ l, t }) => {
  const mine = l.yours ? l.tiers[l.yours - 1] : null;
  const gain = (a: number, b: number) => (b > 0 && a > b ? ` +${Math.round((a / b - 1) * 100)}%` : "");
  const pieces = [...t.pieces].sort((a, b) => LADDER_SLOT_ORDER.indexOf(a.slot) - LADDER_SLOT_ORDER.indexOf(b.slot));
  const reached = setBonusesReached(t.worn).length;
  return (
    <div className="space-y-4">
      <section>
        <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">
          Pieces · {t.owned.size}/{t.pieces.length} owned
        </h3>
        <Stagger as="ul" className="grid grid-cols-4 gap-2">
          {pieces.map((r) => {
            const has = t.owned.has(r.id);
            return (
              <li key={r.id} className="flex min-w-0 flex-col items-center text-center">
                <span className={cx("relative", !has && "opacity-35 grayscale")}>
                  <ItemIcon kind="gear" itemKey={r.slot} artKey={r.id} size={58} rarity={null} />
                </span>
                <span className={cx("mt-0.5 w-full truncate text-[10.5px] font-semibold", has ? "text-ink" : "text-ink-3")}>{SLOT_WORD[r.slot] ?? r.slot}</span>
              </li>
            );
          })}
        </Stagger>
      </section>

      <section>
        <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">
          A full set{mine && mine.tier !== t.tier ? ` · beside your tier ${mine.tier}` : ""}
        </h3>
        <div className="grid grid-cols-3 gap-1.5">
          <StatTile label="Attack" value={`${formatNum(t.set.attack)}${mine ? gain(t.set.attack, mine.set.attack) : ""}`} tone="vermilion" />
          <StatTile label="Defence" value={`${formatNum(t.set.defense)}${mine ? gain(t.set.defense, mine.set.defense) : ""}`} tone="jade" />
          <StatTile label="Health" value={`${formatNum(t.set.hp)}${mine ? gain(t.set.hp, mine.set.hp) : ""}`} />
        </div>
        <p className="mt-1 text-[11px] text-ink-3">Plain pieces before rarity and tempering, with the {SKILL_DEFS[l.style].name} weapon.</p>
      </section>

      <section>
        <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">What it asks</h3>
        <ul className="space-y-1 text-[12.5px]">
          {[
            { glyph: "劍", text: `Wield the weapon: ${SKILL_DEFS[l.style].name} Lv.${t.wield.level}`, have: l.levels.style, ok: t.wield.ok },
            { glyph: "甲", text: `Wear the rest: Iron Body Lv.${t.wear.level}`, have: l.levels.ironbody, ok: t.wear.ok },
            { glyph: "鍛", text: `Forge it: Forging Lv.${t.forge.level}`, have: l.levels.forging, ok: t.forge.ok },
          ].map((r) => (
            <li key={r.glyph} className="flex items-center gap-2">
              <Seal glyph={r.glyph} tone={r.ok ? "jade" : "muted"} size={22} />
              <span className={cx("min-w-0 flex-1", r.ok ? "text-ink" : "text-ink-2")}>{r.text}</span>
              <span className={cx("shrink-0 text-[11.5px] font-bold tabular-nums", r.ok ? "text-jade" : "text-ink-3")}>{r.ok ? "✓" : `you ${r.have}`}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">Set bonuses · {t.worn} worn</h3>
        <ul className="space-y-1 text-[12.5px]">
          {SET_BONUS.map((b, i) => (
            <li key={b.pieces} className={cx("flex items-start gap-2", i < reached ? "text-jade" : "text-ink-2")}>
              <span className="w-6 shrink-0 font-bold tabular-nums">{b.pieces}</span>
              <span className="min-w-0 flex-1">{b.text}</span>
              {i < reached && <span aria-label="reached">✓</span>}
            </li>
          ))}
        </ul>
      </section>

      <p className="rounded-lg border border-ink-2/15 px-2.5 py-2 text-[12px] leading-snug text-ink-2">
        {t.regionOpen
          ? `Its pieces drop from the creatures of ${t.region}, and the Artifact Forge makes them from the region's spoils.`
          : `Opens with ${t.region}: reach its realm and beat the guardian before it, or buy a hunting writ.`}
      </p>
    </div>
  );
};
