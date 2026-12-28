// Who comes to the Mountain Gate next, as one compact line for the Gate tab's empty state ("Next · Chapter 5 ·
// 3 guests"). The reasons already existed (getCompanionArrivalInfo's hints, shown only on each person's own page);
// with nobody waiting the tab said "No one at the gate" and nothing else (halls audit, Dec 2026).
import type { GameState } from "../types/game";
import { companionGateReady, gateGapMs } from "../data/companionsRoster";
import { hallWorkMult } from "../data/sectBuildings";
import { introOf, introRead, storyBringsIn } from "../data/storyIntro";
import { MAIN_STORY_CHAPTERS } from "../data/mainStory";

type GateState = Pick<GameState, "companions" | "buildings" | "realmIndex" | "realmStatus" | "storyChapterIndex" | "storyBeatIndex" | "storyBeatsSeen" | "storyLog" | "gateArrivals" | "buildingMasters">;

/** The next arrival, or null when everyone has come (or is already waiting at the gate). */
export function gateNextLine(state: GateState, now = Date.now()): string | null {
  const arrivals = state.gateArrivals ?? {};
  const due = state.companions.filter((c) => !c.recruited && !c.staysInDomain && arrivals[c.id] == null);
  if (due.length === 0) return null;
  const guests = (n: number) => `${n} guest${n > 1 ? "s" : ""}`;

  // On the road already: the visitor timer brings the next one.
  const chapter = state.storyChapterIndex + 1;
  const onRoad = due.filter((c) => !storyBringsIn(c) && companionGateReady(c, state.buildings, state.realmIndex, state.realmStatus, chapter).arrived);
  if (onRoad.length > 0) {
    const times = Object.values(arrivals);
    const wait = times.length ? Math.max(...times) + gateGapMs(times.length, hallWorkMult(state, "grand_gate")) - now : 0;
    const hours = Math.ceil(wait / 3_600_000);
    return `Next · ${wait <= 60_000 ? "any moment" : hours <= 1 ? "within the hour" : `in ${hours}h`} · ${guests(onRoad.length)} on the road`;
  }

  // The story brings them: the earliest chapter still to be read, and how many come with it.
  const byChapter = new Map<number, number>();
  for (const c of due) {
    const intro = storyBringsIn(c) ? introOf(c) : undefined;
    if (!intro || introRead(state, c.id)) continue;
    byChapter.set(intro.chapterIndex, (byChapter.get(intro.chapterIndex) ?? 0) + 1);
  }
  if (byChapter.size > 0) {
    const first = Math.min(...byChapter.keys());
    return `Next · Chapter ${MAIN_STORY_CHAPTERS[first]?.chapterNum ?? first + 1} · ${guests(byChapter.get(first) ?? 1)}`;
  }

  // A hall, a realm or the gate's own level holds them back: the first such need, as written for her page.
  const held = due.find((c) => !companionGateReady(c, state.buildings, state.realmIndex, state.realmStatus, chapter).arrived);
  return held ? `Next · ${companionGateReady(held, state.buildings, state.realmIndex, state.realmStatus, chapter).requirementHint}` : null;
}
