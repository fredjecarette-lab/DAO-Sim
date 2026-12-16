// Item lore, notes II and III per item, keyed "<kind>:<id>" (game/itemTally.ts opens them by count).
import { ITEM_LORE_B1 } from "./b1";
import { ITEM_LORE_B2 } from "./b2";
import { ITEM_LORE_B3 } from "./b3";
import { ITEM_LORE_B4 } from "./b4";
import { ITEM_LORE_B5 } from "./b5";
import { ITEM_LORE_B6 } from "./b6";

export const ITEM_LORE: Record<string, [string, string]> = {
  ...ITEM_LORE_B1,
  ...ITEM_LORE_B2,
  ...ITEM_LORE_B3,
  ...ITEM_LORE_B4,
  ...ITEM_LORE_B5,
  ...ITEM_LORE_B6,
};
