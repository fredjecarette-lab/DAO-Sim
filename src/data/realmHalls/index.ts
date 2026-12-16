// The realm maidens' halls (types.ts): one per realm, in conquest order.

import type { RealmHallDef } from "./types";
import { REALM_HALL_AZURE_MIST_VALLEY } from "./azure_mist_valley";
import { REALM_HALL_CRIMSON_LOTUS_GORGE } from "./crimson_lotus_gorge";
import { REALM_HALL_JADE_MERCHANT_CITY } from "./jade_merchant_city";
import { REALM_HALL_EMERALD_BAMBOO_SANCTUARY } from "./emerald_bamboo_sanctuary";
import { REALM_HALL_FROSTVEIL_DOMAIN } from "./frostveil_domain";
import { REALM_HALL_ASHEN_BLADE_WASTES } from "./ashen_blade_wastes";
import { REALM_HALL_VELVET_ABYSS_CITADEL } from "./velvet_abyss_citadel";
import { REALM_HALL_IMMORTAL_CITADEL } from "./immortal_citadel";
import { REALM_HALL_STARFALL_CELESTIAL_COURT } from "./starfall_celestial_court";
import { REALM_HALL_CRIMSON_ECLIPSE_ABYSS } from "./crimson_eclipse_abyss";

export type { RealmHallDef, RealmPlaceDef, RealmTopicDef, RealmStrollDef, RegaliaDef, RegaliaPieceDef, RegaliaSlot } from "./types";

export const REALM_HALLS: RealmHallDef[] = [
  REALM_HALL_AZURE_MIST_VALLEY,
  REALM_HALL_CRIMSON_LOTUS_GORGE,
  REALM_HALL_JADE_MERCHANT_CITY,
  REALM_HALL_EMERALD_BAMBOO_SANCTUARY,
  REALM_HALL_FROSTVEIL_DOMAIN,
  REALM_HALL_ASHEN_BLADE_WASTES,
  REALM_HALL_VELVET_ABYSS_CITADEL,
  REALM_HALL_IMMORTAL_CITADEL,
  REALM_HALL_STARFALL_CELESTIAL_COURT,
  REALM_HALL_CRIMSON_ECLIPSE_ABYSS,
];

const BY_REALM = new Map(REALM_HALLS.map((h) => [h.realmId, h]));
export const realmHall = (realmId: string): RealmHallDef | undefined => BY_REALM.get(realmId);
export const realmHallOf = (companionId: string): RealmHallDef | undefined => REALM_HALLS.find((h) => h.companionId === companionId);
