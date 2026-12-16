import type { RealmNightDef } from "./types";
import { REALM_NIGHTS_YUNXI } from "./yunxi";
import { REALM_NIGHTS_CHILIAN } from "./chilian";
import { REALM_NIGHTS_FENGZHI } from "./fengzhi";
import { REALM_NIGHTS_XUANJI } from "./xuanji";
import { REALM_NIGHTS_LENGSHUANG } from "./lengshuang";
import { REALM_NIGHTS_FENGLING } from "./fengling";
import { REALM_NIGHTS_YEMO } from "./yemo";
import { REALM_NIGHTS_HUAQING } from "./huaqing";
import { REALM_NIGHTS_XINGLAN } from "./xinglan";
import { REALM_NIGHTS_CHIYUE } from "./chiyue";

const NIGHTS: Record<string, RealmNightDef[]> = {
  yunxi: REALM_NIGHTS_YUNXI,
  chilian: REALM_NIGHTS_CHILIAN,
  fengzhi: REALM_NIGHTS_FENGZHI,
  xuanji: REALM_NIGHTS_XUANJI,
  lengshuang: REALM_NIGHTS_LENGSHUANG,
  fengling: REALM_NIGHTS_FENGLING,
  yemo: REALM_NIGHTS_YEMO,
  huaqing: REALM_NIGHTS_HUAQING,
  xinglan: REALM_NIGHTS_XINGLAN,
  chiyue: REALM_NIGHTS_CHIYUE,
};

/** Her three nights in her realm (robe, silk, couture), by companion id. */
export const realmNightsOf = (companionId: string): RealmNightDef[] => NIGHTS[companionId] ?? [];
export const REALM_NIGHTS = NIGHTS;
