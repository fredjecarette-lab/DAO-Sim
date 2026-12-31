import type { MaidenPlays, TableClaim } from "./types";
import { FRIENDS } from "../friends";
import { PLAYS_YUNXI } from "./yunxi";
import { PLAYS_CHILIAN } from "./chilian";
import { PLAYS_FENGZHI } from "./fengzhi";
import { PLAYS_XUANJI } from "./xuanji";
import { PLAYS_LENGSHUANG } from "./lengshuang";
import { PLAYS_FENGLING } from "./fengling";
import { PLAYS_YEMO } from "./yemo";
import { PLAYS_HUAQING } from "./huaqing";
import { PLAYS_XINGLAN } from "./xinglan";
import { PLAYS_CHIYUE } from "./chiyue";

export type { MaidenPlays, TableClaim, TablePlays } from "./types";
/** What each realm maiden says about the moves themselves, and the prizes she takes. */
export const PLAYS: Record<string, MaidenPlays> = Object.fromEntries(
  [PLAYS_YUNXI, PLAYS_CHILIAN, PLAYS_FENGZHI, PLAYS_XUANJI, PLAYS_LENGSHUANG, PLAYS_FENGLING, PLAYS_YEMO, PLAYS_HUAQING, PLAYS_XINGLAN, PLAYS_CHIYUE].map((p) => [p.id, p])
);
interface AnyPlays {
  plays: Partial<MaidenPlays["plays"]>;
  claims: { day: TableClaim[]; night?: TableClaim[] };
}
const BY_ID = new Map<string, AnyPlays>([...Object.values(PLAYS), ...FRIENDS].map((p) => [p.id, p]));
/** The prizes they take when they win. */
export const claimsOf = (id: string, late: boolean): TableClaim[] | undefined => BY_ID.get(id)?.claims[late ? "night" : "day"];
/** The remarks for something that just happened in a game (`four`, `three`), if they have any. */
export const playLines = (id: string, game: string, cue: string): string[] | undefined => (BY_ID.get(id)?.plays as unknown as Record<string, Record<string, string[]>> | undefined)?.[game]?.[cue];
