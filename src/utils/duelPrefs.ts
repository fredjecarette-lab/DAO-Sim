// Battle speed, remembered on this device: every duel fights itself (owner, Dec 2026: no manual battle), so the
// next one starts at the speed you left the last one.
const SPEED_KEY = "dao:duel-speed";

export function duelSpeedPref(): 1 | 2 {
  try {
    return localStorage.getItem(SPEED_KEY) === "2" ? 2 : 1;
  } catch {
    return 1;
  }
}

export function setDuelSpeedPref(speed: 1 | 2): void {
  try {
    localStorage.setItem(SPEED_KEY, String(speed));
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
