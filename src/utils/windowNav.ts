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
