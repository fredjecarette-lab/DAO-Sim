// A craft unit is done (the engine raises it from completeFinishedJobs, wherever you are in the game): the piece
// pops out of its station when that station is on screen, otherwise near the loot feed, and joins the feed
// ("+1 Spirit Qi Pill · 12"). Playtest: alchemy and forging had no "done" moment, and the last unit of an order
// vanished with its job before the station could show it.
import type { TimedJob } from "../../data/timedActions";
import { emitItemBurst } from "../RewardFlyOverlay";
import { jobItemArt } from "./CraftStage";
import { windowOpen } from "../../utils/windowNav";

export function emitCraftLoot(job: TimedJob, qty: number): void {
  if (typeof window === "undefined" || qty <= 0 || document.hidden) return;
  const name = job.label.replace(/\s*[×x]\s*\d+$/, "");
  const src = jobItemArt(job);
  const spot = document.querySelector(`[data-craft-spot="${job.station}"]`);
  const r = spot?.getBoundingClientRect();
  const onScreen = r && r.width > 0 && r.bottom > 0 && r.top < window.innerHeight && !windowOpen();
  const origin = onScreen ? { x: r!.left + r!.width / 2, y: r!.top + r!.height * 0.35 } : { x: 60, y: window.innerHeight - 170 };
  emitItemBurst([{ src, name, qty }], origin, { lift: onScreen ? 70 : 40, size: 30 });
}
