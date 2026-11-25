// The top bar stays usable while a window (sheet, dialog, Journal, Chronicle) is open: it is the quick way
// to your running idle action, your Character, the Journal and the menu. Tapping one of its buttons closes
// the open windows first (they listen for this event), then goes where you tapped. Scenes and story
// moments (dialogue, Free talk, minigames, breakthrough, pivotal choices) cover the top bar instead, so
// they are never closed this way.

const EVENT = "dao:close-windows";

/** Ask every open window to close (the top bar calls this before it navigates). */
export function closeWindows(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENT));
}

/** For a window: subscribe its onClose while it is open. Returns the unsubscribe function. */
export function onCloseWindows(fn: () => void): () => void {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}

/** Is a window (or scene) open over the page? Page effects that throw things across the screen skip then. */
export function windowOpen(): boolean {
  return typeof document !== "undefined" && document.querySelector('[aria-modal="true"]') != null;
}

// Window-to-window hand-over (playtest: "opening Settings from the menu, another screen flickers in
// behind it"). When a window opens while another is still open or sliding away, its dimmed backdrop
// starts fully dimmed instead of fading in, so the page underneath never brightens through between the two.
let openLayers = 0;
let lastClosedAt = -Infinity;

/** For a window layer: count it as open while mounted (its exit included). Returns the cleanup. */
export function registerWindowLayer(): () => void {
  openLayers++;
  return () => {
    openLayers--;
    lastClosedAt = performance.now();
  };
}

/** True when a window is open or has just closed: a new backdrop should start dimmed. */
export function backdropCarriesOver(): boolean {
  return openLayers > 0 || performance.now() - lastClosedAt < 250;
}
