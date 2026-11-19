import { RARITY_STYLE, getEffectiveGearStats } from "../../data/craftingData";
import { SLOT_NAMES } from "../../data/martial/slots";
import type { EquipSlot, GameState, GearInstance } from "../../types/game";

/** Slots shown on the hero (see data/martial/slots.ts for the full paper doll). */
export const EQUIP_SLOTS: EquipSlot[] = ["weapon", "armor", "treasure"];
export const SLOT_LABEL: Record<EquipSlot, string> = SLOT_NAMES;

/** Rarity edge colour for gear tiles. */
export const rarityColor = (g: GearInstance) => (RARITY_STYLE[g.rarity] ?? RARITY_STYLE.Common).border;

/** uid → name of whoever wears it ("You" for the hero). */
export function wornByMap(game: GameState): Map<string, { holder: string; companionId?: string }> {
  const map = new Map<string, { holder: string; companionId?: string }>();
  Object.values(game.protagonistGear ?? {}).forEach((uid) => {
    if (uid) map.set(uid, { holder: "You" });
  });
  game.companions.forEach((c) => {
    const cg = game.companionGear[c.id];
    if (!cg) return;
    EQUIP_SLOTS.forEach((s) => {
      const uid = cg[s];
      if (uid) map.set(uid, { holder: c.name, companionId: c.id });
    });
  });
  return map;
}

export function gearStatLine(g: GearInstance): string {
  const e = getEffectiveGearStats(g);
  const styleName = g.style === "flyingsword" ? "Flying Sword" : g.style === "spellcraft" ? "Spell" : g.style === "blade" ? "Blade" : "";
  return [
    `+${e.power} Power`,
    e.attack ? `+${e.attack} ${styleName ? `${styleName} ` : ""}Atk` : "",
    e.defense ? `+${e.defense} Def` : "",
    e.hp ? `+${e.hp} HP` : "",
    e.qiPerSecBonus ? `+${e.qiPerSecBonus} Qi/s` : "",
    e.breakBonus ? `+${e.breakBonus}% Break` : "",
    e.critChanceBonus ? `+${Math.round(e.critChanceBonus * 100)}% Crit` : "",
    e.lifestealPct ? `+${e.lifestealPct}% Lifesteal` : "",
    e.spoilsPct ? `+${e.spoilsPct}% Spoils` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

export const temperCost = (g: GearInstance) => ({
  essence: (g.temperLevel + 1) * 2,
  stones: (g.temperLevel + 1) * 25,
});
