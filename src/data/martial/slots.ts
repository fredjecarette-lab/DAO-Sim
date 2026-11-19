// Equipment slots: names, order and where each is worn.

import type { EquipPos, EquipSlot } from "../../types/game";

export const SLOT_NAMES: Record<EquipSlot, string> = {
  weapon: "Weapon",
  offhand: "Off-hand",
  head: "Crown",
  armor: "Robe",
  cape: "Mantle",
  hands: "Bracers",
  belt: "Sash",
  legs: "Greaves",
  feet: "Boots",
  ring: "Ring",
  treasure: "Pendant",
};

/** Your paper doll, in display order (4 × 3 grid). */
export const HERO_POSITIONS: EquipPos[] = ["weapon", "offhand", "head", "treasure", "armor", "cape", "hands", "belt", "legs", "feet", "ring", "ring2"];

/** Companions wear only these three. */
export const COMPANION_SLOTS: EquipSlot[] = ["weapon", "armor", "treasure"];

export function posSlot(pos: EquipPos): EquipSlot {
  return pos === "ring2" ? "ring" : pos;
}

export function posLabel(pos: EquipPos): string {
  return pos === "ring2" ? "Ring" : SLOT_NAMES[pos];
}
