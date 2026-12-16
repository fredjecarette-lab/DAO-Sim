// A realm maiden's regalia (data/realmHalls): five pieces her realm grants its lord for her favour, at her hall's
// treasury (components/world/RealmHall.tsx). Each piece comes in three ranks, ascended at her treasury as the bond
// deepens: one, two and three gear lines above her realm's Son of Destiny's relic, the third of Legendary grade.
// Recipes `regalia_<realm id>_<slot>_<rank>`; their picture is shared by the ranks (`gear/recipe/regalia_<realm>_<slot>`).

import type { ForgeRecipeDef, GearRarity } from "../../types/game";
import { REALM_HALLS } from "../realmHalls";
import type { RegaliaSlot } from "../realmHalls/types";
import { RELIC_BY_REALM } from "./campaignRelics";
import { lineStats, STYLE_TAG } from "./gearLines";
import { ZONES } from "./zones";

export const REGALIA_RANKS = [1, 2, 3] as const;
export const REGALIA_SLOTS: RegaliaSlot[] = ["weapon", "head", "armor", "cape", "hands"];
/** Stats above a normal piece of the same line (a guardian's legendary is ×1.4). */
const RANK_MULT = [1.3, 1.35, 1.45];
export const REGALIA_RARITY: Record<number, GearRarity> = { 1: "Immortal", 2: "Immortal", 3: "Legendary" };
const RANK_NAME = ["", "", " · Ascended", " · Exalted"];

/** The gear line of a realm's regalia at a rank. */
export function regaliaLine(realmId: string, rank: number): number {
  const zi = RELIC_BY_REALM.get(realmId)?.zi ?? 1;
  return Math.min(ZONES.length - 1, zi + rank);
}

export const regaliaId = (realmId: string, slot: RegaliaSlot, rank: number) => `regalia_${realmId}_${slot}_${rank}`;
/** The picture id shared by a piece's ranks. */
export const regaliaArtId = (recipeId: string) => recipeId.replace(/_\d$/, "");

export const REGALIA_RECIPES: ForgeRecipeDef[] = REALM_HALLS.flatMap((hall) =>
  hall.regalia.pieces.flatMap((piece) =>
    REGALIA_RANKS.map((rank): ForgeRecipeDef => {
      const zi = regaliaLine(hall.realmId, rank);
      const style = piece.slot === "weapon" ? hall.regalia.weaponStyle : undefined;
      return {
        id: regaliaId(hall.realmId, piece.slot, rank),
        name: `${piece.name}${RANK_NAME[rank]}`,
        slot: piece.slot,
        tier: zi + 1,
        minForgeLevel: 99,
        reqSkillLevel: 99,
        xp: 0,
        costStones: 0,
        materials: {},
        baseStats: lineStats(zi, piece.slot, RANK_MULT[rank - 1]),
        affinityTag: style ? STYLE_TAG[style] : piece.slot === "armor" || piece.slot === "cape" ? "robe" : "jade",
        desc: piece.desc,
        style,
        dropOnly: true,
        legendary: true,
        regaliaOf: hall.realmId,
        regaliaRank: rank,
      };
    })
  )
);

const BY_ID = new Map(REGALIA_RECIPES.map((r) => [r.id, r]));
export const regaliaRecipe = (id: string) => BY_ID.get(id);
/** The realm a piece belongs to, if it is regalia. */
export const regaliaRealmOf = (recipeId: string): string | undefined => BY_ID.get(recipeId)?.regaliaOf;

/** Worn regalia of one realm: the set's blessings (game/martialEngine.ts huntProfile). */
export const REGALIA_SET = [
  { pieces: 2, text: "+5% attack", attackPct: 0.05 },
  { pieces: 3, text: "+6% defence · +6% health", defensePct: 0.06, hpPct: 0.06 },
  { pieces: 5, text: "+8% attack · +8% health", attackPct: 0.08, hpPct: 0.08 },
] as const;
