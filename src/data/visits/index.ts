import type { VisitWords } from "./types";
import { VISIT_LINYUE } from "./linyue";

export type { Tone, VisitAnswer, VisitFavour, VisitPlace, VisitScene, VisitTopic, VisitWords } from "./types";
export const VISITS: VisitWords[] = [VISIT_LINYUE];
const BY_ID = new Map(VISITS.map((v) => [v.id, v]));
export const visitOf = (id: string): VisitWords | undefined => BY_ID.get(id);
