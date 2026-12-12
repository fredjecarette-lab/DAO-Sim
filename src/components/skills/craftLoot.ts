// A craft unit is done (the engine raises it from completeFinishedJobs, wherever you are in the game): the piece
// pops out of its station when that station is on screen, otherwise near the loot feed, and joins the feed
// ("+1 Spirit Qi Pill · 12"). Playtest: alchemy and forging had no "done" moment, and the last unit of an order
// vanished with its job before the station could show it.
import type { TimedJob } from "../../data/timedActions";
import type { GearRarity } from "../../types/game";
import { RARITY_STYLE } from "../../data/craftingData";
import { emitGradeCelebration, emitItemBurst } from "../RewardFlyOverlay";
import { jobItemArt } from "./CraftStage";
import { windowOpen } from "../../utils/windowNav";
import { resolveItemArt } from "../ui/ItemIcon";
import { CRAFT_FAILED_EVENT, FAIL_RULES } from "../../data/skills/failure";

/** Grades that earn a moment of their own (purple and up); lower grades tint their loot row. */
const CELEBRATED: GearRarity[] = ["Heaven", "Immortal", "Legendary"];
const GRADE_LABEL: Record<GearRarity, string> = {
  Common: "Common",
  Spirit: "Spirit grade",
  Earth: "Earth grade",
  Heaven: "Heaven grade",
  Immortal: "Immortal masterwork",
  Legendary: "Legendary",
};


export function emitCraftLoot(job: TimedJob, qty: number, gear: { name: string; rarity: GearRarity }[] = [], failed = 0): void {
  if (typeof window === "undefined" || document.hidden) return;
  const name = job.label.replace(/\s*[×x]\s*\d+$/, "");
  const src = jobItemArt(job);
  const spot = document.querySelector(`[data-craft-spot="${job.station}"]`);
  const r = spot?.getBoundingClientRect();
  const onScreen = r && r.width > 0 && r.bottom > 0 && r.top < window.innerHeight && !windowOpen();
  const origin = onScreen ? { x: r!.left + r!.width / 2, y: r!.top + r!.height * 0.35 } : { x: 60, y: window.innerHeight - 170 };
  if (failed > 0) {
    window.dispatchEvent(new CustomEvent(CRAFT_FAILED_EVENT, { detail: { station: job.station, n: failed } }));
    // The loss joins the feed too, in ash grey (“+2 Burnt Grilled Spirit Minnow”).
    const word = FAIL_RULES[job.station]?.word ?? "lost";
    emitItemBurst([{ src, name: `${word[0].toUpperCase()}${word.slice(1)} ${name}`, qty: failed, color: "#8d8778" }], origin, { lift: onScreen ? 30 : 20, size: 26 });
  }
  if (qty <= 0) return;
  // Forged gear: one row per piece, tinted by its grade; a Heaven-grade (or better) piece gets its moment first,
  // then flies to the feed from the middle of the screen.
  if (gear.length) {
    const best = gear.reduce((a, b) => (CELEBRATED.indexOf(b.rarity) > CELEBRATED.indexOf(a.rarity) ? b : a), gear[0]);
    const items = gear.map((g) => ({ src, name: g.name, qty: 1, color: RARITY_STYLE[g.rarity]?.text }));
    if (CELEBRATED.includes(best.rarity) && !windowOpen()) {
      emitGradeCelebration({ src, name: best.name, grade: GRADE_LABEL[best.rarity], color: RARITY_STYLE[best.rarity].border });
      window.setTimeout(() => emitItemBurst(items, { x: window.innerWidth / 2, y: window.innerHeight * 0.42 }, { lift: 20, size: 56, placed: true }), 1900);
      return;
    }
    emitItemBurst(items, origin, { lift: onScreen ? 70 : 40, size: 30 });
    return;
  }
  emitItemBurst([{ src, name, qty }], origin, { lift: onScreen ? 70 : 40, size: 30 });
}

/** A piece given by the story (a tale's keepsake, a venture duel's spoils): its grade's moment, wherever you are
 *  (the overlay sits above scenes), then it joins the loot feed. */
export function emitGearCelebration(g: { name: string; rarity: GearRarity; slot: string; recipeId: string }): void {
  if (typeof window === "undefined" || document.hidden) return;
  const src = resolveItemArt("gear", g.slot, g.recipeId).src;
  const item = [{ src, name: g.name, qty: 1, color: RARITY_STYLE[g.rarity]?.text }];
  if (!CELEBRATED.includes(g.rarity)) {
    emitItemBurst(item, { x: window.innerWidth / 2, y: window.innerHeight * 0.5 }, { lift: 40, size: 30 });
    return;
  }
  emitGradeCelebration({ src, name: g.name, grade: GRADE_LABEL[g.rarity], color: RARITY_STYLE[g.rarity].border });
  window.setTimeout(() => emitItemBurst(item, { x: window.innerWidth / 2, y: window.innerHeight * 0.42 }, { lift: 20, size: 56, placed: true }), 1900);
}
