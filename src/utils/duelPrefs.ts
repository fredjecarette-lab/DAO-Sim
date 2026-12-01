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
