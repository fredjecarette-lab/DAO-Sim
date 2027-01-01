// Venture deliveries in one place (owner, Dec 2026: “a better way of collecting from ventures, it is this huge
// collection list now”). Every waiting parcel's goods summed into one row of chips with one Collect all; the
// parcels themselves fold away under it, one compact row each. Used in Messages (DeliveriesBlock) and from the
// Abode's Waiting row (DeliveriesCard).
import { FoldToggle } from "../ui/FoldToggle";
import { rarityKey } from "../character/gear";
import React from "react";
import type { GameState } from "../../types/game";
import { RARITY_STYLE } from "../../data/craftingData";
import { gearArtKey } from "../../game/gearArt";
import { personalize } from "../../game/playerName";
import { sceneText } from "../ui/SceneText";
import { ventureFor } from "../../game/patronage";
import { goodName, waitingParcels } from "../../game/ventureReturns";
import { formatNum } from "../../utils/formatNum";
import { haptic } from "../../utils/haptics";
import { Button, InkIcon, ItemIcon, Panel, ScrollHeader, cx } from "../ui";
import type { ItemKind } from "../ui";
import { SpoilsCard } from "../world/SpoilsCard";
import { Portrait } from "./shared";

type Totals = ReturnType<typeof waitingParcels>;

const ICON_KIND: Partial<Record<string, ItemKind>> = { pill: "pill", resource: "resource", herb: "crop", seed: "seed", scroll: "scroll", dish: "dish" };

/** "3 ventures · 7 deliveries". */
export function deliveriesMeta(t: Totals): string {
  return `${t.parcels.length} ${t.parcels.length === 1 ? "venture" : "ventures"} · ${t.deliveries} ${t.deliveries === 1 ? "delivery" : "deliveries"}`;
}

/** The summed goods as chips; with `max`, the rest as one "+N" chip. */
export const DeliveryChips: React.FC<{ totals: Totals; max?: number }> = ({ totals, max }) => {
  // "+N" opens the rest in place (audit: the rest of the goods could not be seen at all).
  const [all, setAll] = React.useState(false);
  const chips: React.ReactNode[] = totals.goods.map((g) => {
    const kind = ICON_KIND[g.kind];
    return (
      <li
        key={`${g.kind}:${g.id ?? ""}`}
        className={cx(
          "flex items-center gap-1.5 rounded-full py-1 pl-1 pr-2.5 text-[12.5px] font-semibold",
          g.kind === "stones" ? "bg-gold/12 text-[#8a6418]" : g.kind === "insight" ? "bg-jade/10 text-jade" : "bg-paper-4 text-ink-2"
        )}
      >
        {kind && g.id ? (
          <ItemIcon kind={kind} itemKey={g.id} size={22} rarity={null} />
        ) : (
          <span aria-hidden="true" className="grid h-[22px] w-[22px] place-items-center text-[14px]">
            {g.kind === "stones" ? <InkIcon name="stones" size={16} /> : "悟"}
          </span>
        )}
        <span className="tabular-nums">{formatNum(g.n)}</span>
        {g.kind === "stones" ? " Stones" : <span className="max-w-[150px] truncate">{goodName(g)}</span>}
      </li>
    );
  });
  for (const gi of totals.gear) {
    chips.push(
      <li
        key={gi.uid}
        className="rarity-text flex items-center gap-1.5 rounded-full border py-1 pl-1 pr-2.5 text-[12.5px] font-bold" data-rarity={rarityKey(gi.rarity)}
        style={{ borderColor: RARITY_STYLE[gi.rarity].border }}
      >
        <ItemIcon kind="gear" itemKey={gi.slot} artKey={gearArtKey(gi)} size={22} rarity={null} />
        <span className="max-w-[150px] truncate">{gi.name}</span>
      </li>
    );
  }
  const shown = max && !all && chips.length > max + 1 ? chips.slice(0, max) : chips;
  return (
    <ul aria-label="Deliveries" className="flex flex-wrap gap-1.5">
      {shown}
      {shown.length < chips.length && (
        <li>
          <button
            type="button"
            onClick={() => setAll(true)}
            aria-label={`Show ${chips.length - shown.length} more`}
            className="pressable tap-40 flex min-h-[30px] items-center rounded-full bg-paper-4 px-2.5 py-1 text-[12.5px] font-semibold text-ink-2"
          >
            +{chips.length - shown.length}
          </button>
        </li>
      )}
    </ul>
  );
};

/** Each venture's parcel, one compact row (her face, the venture, how many deliveries, her note if any). */
const ParcelRows: React.FC<{ game: GameState; totals: Totals; onCollect?: (id: string) => void }> = ({ game, totals, onCollect }) => (
  <ul className="divide-y divide-[color:var(--hairline)]">
    {totals.parcels.map((m) => {
      const c = game.companions.find((x) => x.id === m.companionId);
      return (
        <li key={m.id} className="flex items-center gap-2.5 py-2">
          {c && <Portrait c={c} src={c.portraitUrl} alt="" round className="h-8 w-8 shrink-0" />}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12.5px] font-semibold text-ink">
              {ventureFor(m.companionId ?? "")?.name ?? "A venture"}
              {(m.count ?? 1) > 1 && <span className="font-normal text-ink-3"> · {m.count}</span>}
            </p>
            {m.text && <p className="line-clamp-2 text-[12px] italic leading-snug text-ink-3">{sceneText(personalize(m.text), "not-italic text-ink-3")}</p>}
          </div>
          {onCollect && (
            <Button variant="quiet" size="sm" onClick={() => onCollect(m.id)}>
              Collect
            </Button>
          )}
        </li>
      );
    })}
  </ul>
);

/** Messages: every waiting parcel in one block. */
export const DeliveriesBlock: React.FC<{ game: GameState; onCollectAll: () => void; onCollect?: (id: string) => void }> = ({
  game,
  onCollectAll,
  onCollect,
}) => {
  const totals = waitingParcels(game);
  if (!totals.parcels.length) return null;
  return (
    <Panel>
      <ScrollHeader
        title="Deliveries"
        meta={deliveriesMeta(totals)}
        right={
          <Button
            variant="gold"
            size="sm"
            data-haptic="none"
            onClick={() => {
              haptic.coin();
              onCollectAll();
            }}
          >
            Collect all
          </Button>
        }
      />
      <DeliveryChips totals={totals} max={8} />
      {totals.parcels.length > 1 && (
        <details className="group mt-2 border-t border-[color:var(--hairline)]">
          <summary className="pressable flex min-h-[40px] cursor-pointer list-none items-center gap-2 text-[12.5px] font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1">
              Each venture <span className="tabular-nums text-ink-3">({totals.parcels.length})</span>
            </span>
            <FoldToggle size="sm" />
          </summary>
          <ParcelRows game={game} totals={totals} onCollect={onCollect} />
        </details>
      )}
    </Panel>
  );
};

/** The Abode's Waiting row: a small card with everything waiting, collected with one tap (✕ leaves it). */
export const DeliveriesCard: React.FC<{ game: GameState; open: boolean; onClose: () => void; onCollectAll: () => void }> = ({
  game,
  open,
  onClose,
  onCollectAll,
}) => {
  const now = waitingParcels(game);
  // Collected, the card fades with what it held (not an empty card).
  const last = React.useRef(now);
  if (now.parcels.length) last.current = now;
  const totals = now.parcels.length ? now : last.current;
  return (
    <SpoilsCard
      open={open && now.parcels.length > 0}
      onClose={onClose}
      title="Deliveries"
      subtitle={deliveriesMeta(totals)}
      glyph="貨"
      tone="gold"
      footer={
        <Button
          variant="gold"
          className="w-full"
          data-haptic="none"
          onClick={() => {
            haptic.coin();
            onCollectAll();
            onClose();
          }}
        >
          Collect all
        </Button>
      }
    >
      <DeliveryChips totals={totals} max={11} />
      {totals.parcels.length > 1 && (
        <details className="group border-t border-[color:var(--hairline)]">
          <summary className="pressable flex min-h-[40px] cursor-pointer list-none items-center gap-2 text-[12.5px] font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 flex-1">
              Each venture <span className="tabular-nums text-ink-3">({totals.parcels.length})</span>
            </span>
            <FoldToggle size="sm" />
          </summary>
          <ParcelRows game={game} totals={totals} />
        </details>
      )}
    </SpoilsCard>
  );
};
