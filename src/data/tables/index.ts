// Every table's words (see types.ts): the ten realm maidens' full ones, everyone else's lighter ones.
import type { TableGame, TableWords } from "./types";
import { TABLE_YUNXI } from "./yunxi";
import { TABLE_CHILIAN } from "./chilian";
import { TABLE_FENGZHI } from "./fengzhi";
import { TABLE_XUANJI } from "./xuanji";
import { TABLE_LENGSHUANG } from "./lengshuang";
import { TABLE_FENGLING } from "./fengling";
import { TABLE_YEMO } from "./yemo";
import { TABLE_HUAQING } from "./huaqing";
import { TABLE_XINGLAN } from "./xinglan";
import { TABLE_CHIYUE } from "./chiyue";
import { LIGHT_A } from "./lightA";
import { LIGHT_B } from "./lightB";
import { LIGHT_C } from "./lightC";
import { LIGHT_D } from "./lightD";
import { friendOf } from "./friends";

export type { TableAsk, TableGame, TableMood, TableReply, TableTalk, TableWish, TableWords } from "./types";

export const TABLES: TableWords[] = [
  TABLE_YUNXI,
  TABLE_CHILIAN,
  TABLE_FENGZHI,
  TABLE_XUANJI,
  TABLE_LENGSHUANG,
  TABLE_FENGLING,
  TABLE_YEMO,
  TABLE_HUAQING,
  TABLE_XINGLAN,
  TABLE_CHIYUE,
  // Everyone else's light table, with the second game of theirs (friends/<id>.ts).
  ...[...LIGHT_A, ...LIGHT_B, ...LIGHT_C, ...LIGHT_D].map((t) => {
    const f = friendOf(t.id);
    return f ? { ...t, pick: { ...t.pick, [f.game]: f.pick } } : t;
  }),
];

const BY_ID = new Map(TABLES.map((t) => [t.id, t]));
export const tableWords = (id: string): TableWords | undefined => BY_ID.get(id);

/** Every game, in the order the table offers them. */
export const TABLE_GAMES: { id: TableGame; name: string; glyph: string }[] = [
  { id: "tiles", name: "Jade Tiles", glyph: "牌" },
  { id: "four", name: "Four in a Row", glyph: "四" },
  { id: "draughts", name: "Draughts", glyph: "棋" },
  { id: "shogi", name: "Shogi", glyph: "將" },
  { id: "crane", name: "Crane Flight", glyph: "鶴" },
  { id: "pitch", name: "Pitch-Pot", glyph: "壺" },
];
