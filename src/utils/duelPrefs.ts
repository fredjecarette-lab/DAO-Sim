// Auto or manual duels, remembered on this device: a fight starts the way you fought the last one (playtest: a grove
// duel ended before Manual could be tapped).
const KEY = "dao:duel-auto";

export function duelAutoPref(): boolean {
  try {
    return localStorage.getItem(KEY) !== "0";
  } catch {
    return true;
  }
}

export function setDuelAutoPref(auto: boolean): void {
  try {
    localStorage.setItem(KEY, auto ? "1" : "0");
  } catch {
    // private window: kept for this session's fights only
  }
}

// Keep hunting a grove: after a win the spoils are claimed and the next duel starts by itself (playtest: “an auto
// option for hidden groves to farm them”). Kept on this device; a defeat or leaving the duel stops it.
const REPEAT_KEY = "dao:grove-repeat";
export function groveRepeatPref(): boolean {
  try {
    return localStorage.getItem(REPEAT_KEY) === "1";
  } catch {
    return false;
  }
}
export function setGroveRepeatPref(on: boolean): void {
  try {
    localStorage.setItem(REPEAT_KEY, on ? "1" : "0");
  } catch {
    // private window
  }
}
