import type { VisitWords } from "./types";
import { VISIT_LINYUE } from "./linyue";
import { VISIT_QINGCHENG } from "./qingcheng";
import { VISIT_YUNXI } from "./yunxi";
import { VISIT_HUAQIAN } from "./huaqian";
import { VISIT_FENGZHI } from "./fengzhi";
import { VISIT_YAOLING } from "./yaoling";
import { VISIT_XIUYIN } from "./xiuyin";
import { VISIT_YANFEIYAN } from "./yanfeiyan";
import { VISIT_DUGUXUE } from "./duguxue";
import { VISIT_FENGLING } from "./fengling";
import { VISIT_SHUYAO } from "./shuyao";
import { VISIT_HUAQING } from "./huaqing";
import { VISIT_CHIYUE } from "./chiyue";

export type { Tone, VisitAnswer, VisitFavour, VisitPlace, VisitScene, VisitTopic, VisitWords } from "./types";
export const VISITS: VisitWords[] = [VISIT_LINYUE, VISIT_QINGCHENG, VISIT_YUNXI, VISIT_HUAQIAN, VISIT_FENGZHI, VISIT_YAOLING, VISIT_XIUYIN, VISIT_YANFEIYAN, VISIT_DUGUXUE, VISIT_FENGLING, VISIT_SHUYAO, VISIT_HUAQING, VISIT_CHIYUE];
const BY_ID = new Map(VISITS.map((v) => [v.id, v]));
export const visitOf = (id: string): VisitWords | undefined => BY_ID.get(id);
