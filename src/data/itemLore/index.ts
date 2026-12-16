// Item lore, notes II and III per item, keyed "<kind>:<id>" (game/itemTally.ts opens them by count).
import { ITEM_LORE_B1 } from "./b1";
import { ITEM_LORE_B2 } from "./b2";
import { ITEM_LORE_B3 } from "./b3";
import { ITEM_LORE_B4 } from "./b4";
import { ITEM_LORE_B5 } from "./b5";
import { ITEM_LORE_B6 } from "./b6";
import { REALM_HALLS } from "../realmHalls";

/** A realm maiden's regalia (data/martial/regalia.ts): its set's story, then what its rank means. */
const RANK_LORE = [
  "",
  "Granted from her treasury: the realm counts it lent to its lord rather than given, and keeps the ledger open on purpose.",
  "Ascended after the pact: her smiths reworked it without once taking it from your side, which they say is the whole art.",
  "Exalted after the wedding: no other piece like it will be made again, and her realm has written as much into its laws.",
];
const REGALIA_LORE: Record<string, [string, string]> = Object.fromEntries(
  REALM_HALLS.flatMap((h) =>
    h.regalia.pieces.flatMap((p) => [1, 2, 3].map((rank) => [`gear:regalia_${h.realmId}_${p.slot}_${rank}`, [h.regalia.setDesc, RANK_LORE[rank]] as [string, string]]))
  )
);

export const ITEM_LORE: Record<string, [string, string]> = {
  ...ITEM_LORE_B1,
  ...ITEM_LORE_B2,
  ...ITEM_LORE_B3,
  ...ITEM_LORE_B4,
  ...ITEM_LORE_B5,
  ...ITEM_LORE_B6,
  ...REGALIA_LORE,
};
