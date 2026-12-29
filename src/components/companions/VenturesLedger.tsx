// The ventures ledger (court patronage): every companion's venture on one page, what it has given you and what the
// next tier would. A full page (a big record you browse), opened from the Companions roster, the menu and the
// Spirit Stones sheet; each row goes to her venture on her page.
import React, { useMemo } from "react";
import type { GameState } from "../../types/game";
import type { BuffEffects } from "../../types/skills";
import { VENTURES } from "../../data/patronage/ventures";
import {
  PATRONAGE_RULES,
  canSponsor,
  nextPatronageCost,
  patronageEffects,
  patronageTier,
  troubleAnswer,
  troubleBlocks,
  troubleOpen,
  ventureStory,
} from "../../game/patronage";
import { deliveryPreview } from "../../game/ventureReturns";
import { FoldToggle, FullScreenPage, Panel, ScrollHeader, cx } from "../ui";
import { Portrait } from "./shared";
import { ventureArt, ventureArtStyle } from "./VentureScenes";
import { fmtStones } from "./PatronagePanel";
import { skipWhileClosed } from "../../utils/closedSheet";
import { DeliveriesBlock } from "./Deliveries";

const LABEL: Record<keyof BuffEffects, string> = {
  qiMult: "idle Qi",
  tapQiMult: "meditation Qi",
  powerMult: "combat power",
  gatherSpeed: "gathering speed",
  craftSpeed: "crafting speed",
  skillXp: "skill XP",
  meditationXp: "meditation XP",
  breakBonus: "breakthrough",
  doubleDrop: "double finds",
  injuryReduce: "shorter injuries",
  detox: "faster detox",
  heartWard: "Heart Demon ward",
  huntAttack: "hunting attack",
  huntDefense: "hunting defence",
  huntHp: "hunting health",
  huntSpoils: "hunting spoils",
};

/** "+12% hunting health · +4% breakthrough …", biggest first. */
export function effectsLine(list: BuffEffects[]): string[] {
  const sum: Partial<Record<keyof BuffEffects, number>> = {};
  for (const e of list) for (const [key, v] of Object.entries(e) as [keyof BuffEffects, number][]) sum[key] = (sum[key] ?? 0) + v;
  return (Object.entries(sum) as [keyof BuffEffects, number][])
    .sort((a, b) => (b[0] === "breakBonus" ? b[1] / 100 : b[1]) - (a[0] === "breakBonus" ? a[1] / 100 : a[1]))
    .map(([key, v]) => (key === "breakBonus" ? `+${v}% ${LABEL[key]}` : `+${Math.round(v * 100)}% ${LABEL[key]}`));
}

/** Stones a day from the ventures' shares, and how many deliveries a day. */
export function returnsPerDay(game: GameState): { deliveries: number; stones: number } {
  const perDay = 24 / PATRONAGE_RULES.returnEveryHours;
  let deliveries = 0;
  let stones = 0;
  for (const v of VENTURES) {
    const t = patronageTier(game, v.companionId);
    if (t < 1) continue;
    deliveries += perDay;
    const paid = game.ventures?.[v.companionId]?.trouble?.choice === "pay";
    stones += perDay * (deliveryPreview(v, t, paid).find((g) => g.kind === "stones")?.n ?? 0);
  }
  return { deliveries, stones };
}

type Row = { v: (typeof VENTURES)[number]; rank: number };

const VenturesLedgerView: React.FC<{
  open: boolean;
  game: GameState;
  onClose: () => void;
  onGo: (companionId: string) => void;
  onCollectAll?: () => void;
}> = ({ open, game, onClose, onGo, onCollectAll }) => {
  const rows = useMemo<Row[]>(() => {
    if (!open) return [];
    return VENTURES.map((v) => {
      const c = game.companions.find((x) => x.id === v.companionId);
      const met = Boolean(c && (c.recruited || c.staysInDomain));
      const cost = nextPatronageCost(game, v.companionId);
      // Trouble waiting, then ready to fund, then saving up, then needing a bond, done, not yet met.
      const rank = !met
        ? 6
        : troubleOpen(game, v.companionId)
          ? 0
          : cost === null
            ? 5
            : !canSponsor(c!)
              ? 4
              : troubleBlocks(game, v.companionId)
                ? 3
                : game.stones >= cost
                  ? 1
                  : 2;
      return { v, rank };
    }).sort((a, b) => a.rank - b.rank);
  }, [open, game]);
  const funded = VENTURES.filter((v) => patronageTier(game, v.companionId) > 0).length;
  const tiers = VENTURES.reduce((n, v) => n + patronageTier(game, v.companionId), 0);
  const bonus = effectsLine(patronageEffects(game));
  const ret = returnsPerDay(game);
  // One row: her venture, her face, the funded dots and what comes next; a row goes to her venture on her page.
  const renderRow = ({ v, rank }: Row) => {
    const c = game.companions.find((x) => x.id === v.companionId);
    if (!c) return null;
    const tier = patronageTier(game, v.companionId);
    const cost = nextPatronageCost(game, v.companionId);
    const ans = troubleAnswer(game, v.companionId);
    const art = ventureArt(v.companionId, true);
    const male = c.gender === "male";
    const status =
      rank === 6
        ? "Not yet met"
        : rank === 0
          ? `Trouble · ${ventureStory(v.companionId)?.trouble.title ?? ""}`
          : rank === 5
            ? `${v.special.name} · ${v.special.effectText}`
            : rank === 4
              ? `Needs ${PATRONAGE_RULES.minAffection} ${male ? "Brotherhood" : "Affection"} · ${c.affection}`
              : rank === 3
                ? "Settling in"
                : `${fmtStones(cost!)}◆ · ${v.tiers[tier].effectText}${tier === 2 ? ` + ${v.special.name}` : ""}`;
    return (
      <li key={v.companionId}>
        <button
          type="button"
          disabled={rank === 6}
          onClick={() => onGo(v.companionId)}
          className={cx("pressable flex w-full items-center gap-3 py-2.5 text-left", rank === 6 && "opacity-75")}
        >
          <span className="relative h-12 w-12 shrink-0">
            {art ? (
              <img src={art} alt="" loading="lazy" decoding="async" className="h-12 w-12 rounded-lg object-cover" style={ventureArtStyle(v.companionId, tier)} />
            ) : (
              <Portrait c={c} src={c.portraitUrl} alt="" className="h-12 w-12 rounded-lg" />
            )}
            {art && <Portrait c={c} src={c.portraitUrl} alt="" round className="absolute -bottom-1 -right-1 h-6 w-6 border-2 border-paper-2" />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold leading-snug text-ink">{v.name}</span>
            <span className="flex items-center gap-1.5 text-[11.5px] text-ink-3">
              <span className="shrink-0">{c.name}</span>
              <span aria-label={`${tier} of 3 funded`} className="flex shrink-0 gap-0.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={cx("h-1.5 w-1.5 rounded-full", i < tier ? "bg-jade" : "bg-ink/20")} />
                ))}
              </span>
              {ans && <span className="min-w-0 truncate text-ink-3">· {ans.memory}</span>}
            </span>
            <span
              className={cx(
                "block truncate text-[11.5px] font-semibold",
                rank === 0 ? "text-vermilion" : rank === 1 ? "text-gold" : rank === 5 ? "text-jade" : "text-ink-3"
              )}
            >
              {status}
            </span>
          </span>
          {rank !== 6 && <span className="shrink-0 text-[16px] text-ink-3">›</span>}
        </button>
      </li>
    );
  };
  const live = rows.filter((r) => r.rank !== 4 && r.rank !== 5 && r.rank !== 6);
  // Funded in full: nothing left to do there, so they fold too (audit: 41 finished rows on a late save).
  const full = rows.filter((r) => r.rank === 5);
  const locked = rows.filter((r) => r.rank === 4);
  const unmet = rows.filter((r) => r.rank === 6);
  return (
    <FullScreenPage open={open} onClose={onClose} title="Ventures">
      <div className="space-y-4 pb-6">
        <Panel>
          <ScrollHeader title="Your patronage" meta={`${funded}/${VENTURES.length} funded · ${tiers}/${VENTURES.length * 3} tiers`} />
          {bonus.length ? (
            <div className="flex flex-wrap gap-1.5">
              {bonus.map((b) => (
                <span key={b} className="rounded-full bg-jade/10 px-2 py-0.5 text-[11.5px] font-semibold text-jade">
                  {b}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-[12px] text-ink-3">Nothing funded yet</p>
          )}
          {ret.deliveries > 0 && (
            <p className="mt-2 text-[11.5px] text-ink-3">
              {ret.deliveries} deliveries a day{ret.stones > 0 ? ` · ${Math.round(ret.stones).toLocaleString()}◆ a day` : ""}
            </p>
          )}
        </Panel>
        {open && onCollectAll && <DeliveriesBlock game={game} onCollectAll={onCollectAll} />}
        <Panel>
          <ScrollHeader title="Every venture" meta={full.length === VENTURES.length ? undefined : `${PATRONAGE_RULES.costs.map(fmtStones).join(" · ")}◆`} />
          {live.length ? (
            <ul className="divide-y divide-[color:var(--hairline)]">{live.map(renderRow)}</ul>
          ) : full.length ? null : (
            <p className="text-[12px] text-ink-3">None open yet</p>
          )}
          {/* Ventures that wait on a bond or a meeting fold away under one line each (audit: 34 of 41 rows). */}
          {[
            { label: "Funded in full", list: full },
            { label: "Locked", list: locked },
            { label: "Not yet met", list: unmet },
          ].map(
            (g) =>
              g.list.length > 0 && (
                <details key={g.label} className="group mt-1 border-t border-[color:var(--hairline)]">
                  <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-[12.5px] font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 flex-1">
                      {g.label} <span className="tabular-nums text-ink-3">({g.list.length})</span>
                    </span>
                    <FoldToggle size="sm" />
                  </summary>
                  <ul className="divide-y divide-[color:var(--hairline)]">{g.list.map(renderRow)}</ul>
                </details>
              )
          )}
        </Panel>
      </div>
    </FullScreenPage>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const VenturesLedger = React.memo(VenturesLedgerView, skipWhileClosed);
