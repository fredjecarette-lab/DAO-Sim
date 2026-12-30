import type { MaidenPlays } from "./types";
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
/** The remarks for something that just happened in a game (`four`, `three`), if she has any. */
export const playLines = (id: string, game: string, cue: string): string[] | undefined => (PLAYS[id]?.plays as unknown as Record<string, Record<string, string[]>> | undefined)?.[game]?.[cue];
