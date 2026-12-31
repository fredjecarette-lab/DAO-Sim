import type { VisitWords } from "./types";
import { VISIT_LINYUE } from "./linyue";
import { VISIT_YUNXI } from "./yunxi";
import { VISIT_FENGZHI } from "./fengzhi";
import { VISIT_YAOLING } from "./yaoling";
import { VISIT_YANFEIYAN } from "./yanfeiyan";
import { VISIT_FENGLING } from "./fengling";
import { VISIT_HUAQING } from "./huaqing";
import { VISIT_CHIYUE } from "./chiyue";

export type { Tone, VisitAnswer, VisitFavour, VisitPlace, VisitScene, VisitTopic, VisitWords } from "./types";
export const VISITS: VisitWords[] = [VISIT_LINYUE, VISIT_YUNXI, VISIT_FENGZHI, VISIT_YAOLING, VISIT_YANFEIYAN, VISIT_FENGLING, VISIT_HUAQING, VISIT_CHIYUE];
const BY_ID = new Map(VISITS.map((v) => [v.id, v]));
export const visitOf = (id: string): VisitWords | undefined => BY_ID.get(id);
