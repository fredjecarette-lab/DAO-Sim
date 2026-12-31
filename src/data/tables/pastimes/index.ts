// What each of them likes to do with you beside the board: a friend's is in their file (../friends), a realm maiden's here.
import { friendOf } from "../friends";
import type { PastimeWords } from "../friends/types";
import { PASTIME_YUNXI } from "./yunxi";
import { PASTIME_CHILIAN } from "./chilian";
import { PASTIME_FENGZHI } from "./fengzhi";
import { PASTIME_XUANJI } from "./xuanji";
import { PASTIME_LENGSHUANG } from "./lengshuang";
import { PASTIME_FENGLING } from "./fengling";
import { PASTIME_YEMO } from "./yemo";
import { PASTIME_HUAQING } from "./huaqing";
import { PASTIME_XINGLAN } from "./xinglan";
import { PASTIME_CHIYUE } from "./chiyue";

export const MAIDEN_PASTIMES: Record<string, PastimeWords> = { yunxi: PASTIME_YUNXI, chilian: PASTIME_CHILIAN, fengzhi: PASTIME_FENGZHI, xuanji: PASTIME_XUANJI, lengshuang: PASTIME_LENGSHUANG, fengling: PASTIME_FENGLING, yemo: PASTIME_YEMO, huaqing: PASTIME_HUAQING, xinglan: PASTIME_XINGLAN, chiyue: PASTIME_CHIYUE };
export const pastimeOf = (id: string): PastimeWords | undefined => friendOf(id)?.pastime ?? MAIDEN_PASTIMES[id];
