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

/** A card that opens by itself (a find, a milestone, a mastery perk, a moment) waits while any window or dialog is
 *  open and for a breath after the last one closed, so cards come one at a time instead of chaining (playtest,
 *  Dec 2026: “bombarded with notifications”). Poll it; true means wait. */
export const CARD_BREATH_MS = 20_000;
// The last time a card was given its turn: several cards that come due in one render (the app opening on a save
// with a hall memory, a calling and an outfit find waiting) all saw "nothing open" and stacked on top of each other.
// The first one claims the turn; the others wait until it has opened (its layer then counts) or the claim lapses.
let claimedAt = -Infinity;
const CLAIM_MS = 1500;
export function claimCardTurn(): void {
  claimedAt = performance.now();
}
/** Cards that come by themselves are spaced out (owner, Dec 2026: “too many pop-ups, too fast”): after one has had
 *  its turn, the next waits this long, however quickly the first was closed. Cards you just caused don't wait. */
export const CARD_GAP_MS = 150_000;
/** While the away report is fresh, nothing opens by itself: you read what happened first. */
let heldUntil = -Infinity;
export function holdCards(ms: number): void {
  heldUntil = ms > 0 ? performance.now() + ms : -Infinity;
}
/** For cards that open by themselves (useCardTurn): everything cardMustWait checks, plus the gap and the hold. */
export function autoCardMustWait(): boolean {
  if (cardMustWait()) return true;
  if (performance.now() < heldUntil) return true;
  return performance.now() - claimedAt < CARD_GAP_MS;
}
// The last tap anywhere: a card that pops up mid-tap takes the tap meant for the page (playtest: a calling opened over
// a companion's page just as Talk was pressed, and swallowed it). Cards wait until the hands have been still a moment.
let lastTapAt = -Infinity;
const TAP_QUIET_MS = 2500;
if (typeof window !== "undefined") {
  window.addEventListener("pointerdown", () => void (lastTapAt = performance.now()), { capture: true, passive: true });
}
export function cardMustWait(): boolean {
  if (openLayers > 0) return true;
  if (performance.now() - lastTapAt < TAP_QUIET_MS) return true;
  if (performance.now() - claimedAt < CLAIM_MS) return true;
  if (typeof document !== "undefined" && document.querySelector('[role="dialog"], [aria-modal="true"]')) return true;
  return performance.now() - lastClosedAt < CARD_BREATH_MS;
}

/** Go somewhere from deep inside a sheet without threading callbacks through every host: App listens and runs its
 *  jump (handleActionJump). Open windows close first, as from the top bar. */
const JUMP_EVENT = "dao:jump";
export function requestJump(tab: string, sub?: string): void {
  if (typeof window === "undefined") return;
  closeWindows();
  window.dispatchEvent(new CustomEvent(JUMP_EVENT, { detail: { tab, sub } }));
}
export function onJumpRequest(fn: (tab: string, sub?: string) => void): () => void {
  const h = (e: Event) => {
    const d = (e as CustomEvent<{ tab: string; sub?: string }>).detail;
    if (d) fn(d.tab, d.sub);
  };
  window.addEventListener(JUMP_EVENT, h);
  return () => window.removeEventListener(JUMP_EVENT, h);
}
