// Tap an item's icon anywhere (crafting, gathering, the forge) to read about it: what it is, how many you hold and
// its lore (owner, Dec 2026: “click on the item icon in crafting and gathering to get the lore pop up, not just the
// bag”). The icon calls openItemInfo; the one sheet (character/ItemInfoSheet.tsx, mounted in App) listens.

import type { ItemKind } from "../components/ui/ItemIcon";

export interface ItemInfoRequest {
  kind: ItemKind;
  key: string;
  /** Gear: the recipe id (the key is its slot, as ItemIcon draws it). */
  artKey?: string;
  /** Opened from a shortfall (a missing ingredient): where to get it comes first. */
  find?: boolean;
}

type Listener = (req: ItemInfoRequest) => void;
let listener: Listener | null = null;

export function openItemInfo(kind: ItemKind, key: string, artKey?: string, find?: boolean): void {
  listener?.({ kind, key, artKey, find });
}

/** The sheet's hook-up; returns the unhook. */
export function listenItemInfo(fn: Listener): () => void {
  listener = fn;
  return () => {
    if (listener === fn) listener = null;
  };
}

/** Whether a sheet is listening (an icon only offers the tap where one is). */
export const itemInfoReady = () => listener !== null;
