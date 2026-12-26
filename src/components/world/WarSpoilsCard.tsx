// A won campaign's spoils of war (game/campaignSpoils.ts), after the verdict scene: the Son of Destiny's Fated Relic,
// the Stones, the war chest and its piece of gear, and the next hunting ground with a way there. A patrol's card
// shows only when it found an echo of the relic.
import { gearArtKey } from "../../game/gearArt";
import { rarityKey } from "../character/gear";
import React, { useRef } from "react";
import type { WarSpoils, RelicKind } from "../../game/campaignSpoils";
import { REALM_TARGETS } from "../../data/gameData";
import { RARITY_STYLE, getEffectiveGearStats } from "../../data/craftingData";
import { SLOT_NAMES } from "../../data/martial/slots";
import { ZONES } from "../../data/martial/zones";
import { artFor } from "../../data/artRegistry";
import { formatNum } from "../../utils/formatNum";
import { Button, ItemIcon } from "../ui";
import { SpoilChips, SpoilsCard } from "./SpoilsCard";

const RELIC_LABEL: Record<RelicKind, string> = {
  given: "Given up",
  claimed: "Claimed",
  shattered: "Shattered",
  echo: "An echo",
};

export const WarSpoilsCard: React.FC<{
  spoils: WarSpoils | null;
  open: boolean;
  onClose: () => void;
  onOpenHunt: () => void;
}> = ({ spoils, open, onClose, onOpenHunt }) => {
  // Keep the last spoils while the card animates out.
  const last = useRef<WarSpoils | null>(spoils);
  if (spoils) last.current = spoils;
  const sp = spoils ?? last.current;
  const target = sp ? REALM_TARGETS.find((t) => t.id === sp.realmId) : undefined;
  const relic = sp?.relic;
  const zone = sp?.nextZone ? ZONES.find((z) => z.id === sp.nextZone!.id) : undefined;
  const zoneArt = zone ? artFor("zones", zone.id, true) : undefined;
  const power = relic ? getEffectiveGearStats(relic.gear).power : 0;
  return (
    <SpoilsCard
      open={open && Boolean(sp)}
      onClose={onClose}
      closeLabel="Claim"
      title={sp?.patrol ? "A relic’s echo" : "Spoils of war"}
      subtitle={target?.name}
      glyph="戰"
      tone="gold"
      footer={
        <Button variant="jade" block onClick={onClose}>
          Claim
        </Button>
      }
    >
      {sp && (
        <>
          {relic && (
            <div className="flex items-center gap-3 rounded-lg border px-2.5 py-2 text-left" style={{ borderColor: RARITY_STYLE[relic.gear.rarity].border }}>
              <ItemIcon kind="gear" itemKey={relic.gear.slot} artKey={gearArtKey(relic.gear)} size={56} rarity={relic.gear.rarity} />
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">
                  {target?.enemyName ?? "Fated"}’s relic · {RELIC_LABEL[relic.kind]}
                </span>
                <span className="rarity-text block font-heading text-[14.5px] font-extrabold leading-snug" data-rarity={rarityKey(relic.gear.rarity)}>
                  {relic.gear.name}
                </span>
                <span className="block text-[11.5px] tabular-nums text-ink-3">
                  {relic.gear.rarity} · T{relic.gear.tier} {SLOT_NAMES[relic.gear.slot]} · Power {formatNum(power)}
                </span>
              </span>
            </div>
          )}
          {!sp.patrol && (
            <SpoilChips
              stones={sp.stones}
              resources={sp.chest}
              gear={sp.gear ? { name: sp.gear.name, rarity: sp.gear.rarity, slot: sp.gear.slot, artKey: sp.gear.recipeId } : null}
            />
          )}
          {!sp.patrol && zone && (
            <div className="flex items-center gap-2.5 border-t border-[color:var(--hairline)] pt-3 text-left">
              {zoneArt ? (
                <img src={zoneArt} alt="" decoding="async" className="h-11 w-11 shrink-0 rounded-md object-cover" />
              ) : (
                <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-paper-4 font-seal text-[20px] text-ink-2">
                  獵
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">{sp.nextZone?.writ ? "Hunting writ" : "Next ground"}</span>
                <span className="block truncate text-[13px] font-bold text-ink">{zone.name}</span>
              </span>
              <Button variant="ghost" size="sm" className="shrink-0" onClick={onOpenHunt}>
                Open the hunt
              </Button>
            </div>
          )}
        </>
      )}
    </SpoilsCard>
  );
};
