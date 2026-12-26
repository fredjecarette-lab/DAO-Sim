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
