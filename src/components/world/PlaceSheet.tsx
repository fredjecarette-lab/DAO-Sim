import React from "react";
import type { GameState } from "../../types/game";
import { CITIES, REALM_OUTPOSTS, cityDesc } from "../../data/worldData";
import { REALM_TARGETS, REALMS } from "../../data/gameData";
import { formatDuration } from "../../data/timedActions";
import { TRAVEL_TUNING, TravelPlan } from "../../data/worldTravel";
import { Button, Seal, Sheet } from "../ui";
import { formatQi } from "../cultivation/format";
import { ArtThumb, PlaceBanner } from "./parts";
import { artFor } from "../../data/artRegistry";
import { FRONTIER_ART, SECT_ART, cityArt, domainArt } from "./art";
import type { WorldMapNode } from "./InkWorldMap";

/** Short plaque names for the ten realms on the travel map. */
export const REALM_SHORT: Record<string, string> = {
  azure_mist_valley: "Azure Mist",
  crimson_lotus_gorge: "Crimson Lotus",
  jade_merchant_city: "Jade Merchant",
  emerald_bamboo_sanctuary: "Emerald Bamboo",
  frostveil_domain: "Frostveil",
  ashen_blade_wastes: "Ashen Wastes",
  velvet_abyss_citadel: "Velvet Abyss",
  immortal_citadel: "Sovereign Citadel",
  starfall_celestial_court: "Starfall Court",
  crimson_eclipse_abyss: "Crimson Eclipse",
};

interface PlaceSheetProps {
  node: WorldMapNode | null;
  game: GameState;
  here: string;
  traveling: boolean;
  canEnter: boolean;
  plan: TravelPlan | null;
  spendableQi: number;
  onClose: () => void;
  onEnter: () => void;
  onTravel: (teleport: boolean) => void;
  /** Scroll to this place's card in the lists below the map. */
  onShowCard: () => void;
}

/** Details of a place picked on the ink travel map: travel, teleport or enter. */
export const PlaceSheet: React.FC<PlaceSheetProps> = ({
  node,
  game,
  here,
  traveling,
  canEnter,
  plan,
  spendableQi,
  onClose,
  onEnter,
  onTravel,
  onShowCard,
}) => {
  const city = node ? CITIES.find((c) => c.id === node.id) : undefined;
  const realm = node ? REALM_TARGETS.find((t) => t.id === node.id) : undefined;
  const art = !node
    ? SECT_ART
    : node.kind === "sect"
      ? SECT_ART
      : city
        ? cityArt(city.id)
        : (realm && domainArt(realm.id)) ?? game.companions.find((c) => c.id === realm?.linkedCompanionId)?.portraitUrl ?? FRONTIER_ART;
  const ownArt = city ? artFor("cities", city.id) : realm ? domainArt(realm.id) : undefined;
  const subtitle = !node
    ? ""
    : node.kind === "sect"
    ? "Cloudpeak Ridge · your home"
    : city
    ? city.subtitle
    : node.status
    ? `${node.status[0].toUpperCase()}${node.status.slice(1)} realm · ${REALM_OUTPOSTS[node.id]?.outpostName ?? "outpost"}`
    : "Unconquered realm";
  const isHere = node?.id === here;
  const teleportRealm = REALMS[6]?.name ?? "Nascent Soul";

  return (
    <Sheet
      open={Boolean(node)}
      onClose={onClose}
      title={node?.name ?? ""}
      subtitle={subtitle}
      leading={<ArtThumb src={art} alt="" className="h-10 w-10" imgClassName="object-top" />}
    >
      {node && (
        <div className="space-y-4">
          {/* The place's own painting (Gemini's domains and cities), large enough to be seen. */}
          {ownArt && <PlaceBanner src={ownArt} className="-mt-1 aspect-[16/9] w-full" />}
          {node.kind === "realm" && realm && (
            <p className="text-[12.5px] leading-relaxed text-ink-2">{realm.desc}</p>
          )}
          {node.kind === "city" && city && <p className="text-[12.5px] leading-relaxed text-ink-2">{cityDesc(game, city)}</p>}

          {isHere ? (
            <div className="flex items-center gap-2.5 rounded-lg bg-paper-4 px-3 py-2">
              <Seal glyph="此" tone="vermilion" size={26} />
              <p className="min-w-0 flex-1 text-[13px] font-semibold text-ink">You are here.</p>
              {canEnter && (
                <Button variant="primary" size="sm" onClick={onEnter}>
                  Enter
                </Button>
              )}
            </div>
          ) : node.locked ? (
            <div className="flex items-center gap-2.5 rounded-lg bg-paper-4 px-3 py-2">
              <Seal glyph="鎖" tone="muted" size={26} />
              <p className="min-w-0 flex-1 text-[12.5px] text-ink-2">
                {node.kind === "realm"
                  ? "Win this realm's campaign (World › Campaigns) to open its outpost, traders and road."
                  : `Raise the Grand Gate to open the road (${node.lockReason}).`}
              </p>
            </div>
          ) : plan ? (
            <div className="space-y-2">
              <Button variant="primary" size="lg" block disabled={traveling} onClick={() => onTravel(false)}>
                {plan.flight ? "Fly on your sword" : "Travel"} · {formatDuration(plan.seconds * 1000)}
              </Button>
              {plan.teleport.unlocked ? (
                <Button
                  variant="gold"
                  size="md"
                  block
                  disabled={traveling || spendableQi < plan.teleport.qi}
                  onClick={() => onTravel(true)}
                >
                  Shrink the Earth · {formatQi(plan.teleport.qi)} Qi
                </Button>
              ) : null}
              <p className="text-[11.5px] leading-snug text-ink-3">
                {traveling
                  ? "You are already on the road."
                  : plan.teleport.unlocked
                  ? spendableQi < plan.teleport.qi
                    ? `Teleporting needs ${formatQi(plan.teleport.qi)} Qi from your current layer (you have ${formatQi(spendableQi)}).`
                    : "Teleporting is instant and paid from the Qi in your current layer (never drops a layer)."
                  : `Journeys keep going on other tabs and offline.${plan.flight ? "" : ` From ${REALMS[TRAVEL_TUNING.swordFlightRealm]?.name} you fly on your sword (twice as fast).`} At ${teleportRealm}, learn Shrink the Earth in the Dao Tree to teleport for Qi.`}
              </p>
            </div>
          ) : null}

          {node.kind !== "sect" && !node.locked && (
            <Button variant="quiet" size="sm" block onClick={onShowCard}>
              Show merchants & details below ›
            </Button>
          )}
        </div>
      )}
    </Sheet>
  );
};
