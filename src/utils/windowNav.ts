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

const OPENED = "dao:window-opened";
/** Told whenever a window or scene opens (the reward rows clear out of its way). Returns the unsubscribe function. */
export function onWindowOpened(fn: () => void): () => void {
  window.addEventListener(OPENED, fn);
  return () => window.removeEventListener(OPENED, fn);
}

/** For a window layer: count it as open while mounted (its exit included). Returns the cleanup. A scene passes
 *  `scene` to hold the scene cover as well (for the whole time it is mounted; a scene with an exit that should show
 *  the page releases it as the exit starts: holdSceneCover / useSceneLayer). */
export function registerWindowLayer(scene?: "cover" | "still"): () => void {
  openLayers++;
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPENED));
  const release = scene ? holdSceneCover(scene) : undefined;
  return () => {
    openLayers--;
    lastClosedAt = performance.now();
    release?.();
  };
}

// Scenes (anything at z 55 and above that fills the phone: a talk, Free talk, the story scroll, a realm's hall, a
// campaign, the lightbox) cover the page: while one is open, the page beneath stops drawing and its loops pause
// (html[data-scene-cover], index.css; playtest: 50 loops ran under the Chronicle scroll). A beat after the scene
// opens, so it covers the page first; at once when the last one starts to leave, so its exit shows the page.
// A card at z above 50 that leaves the page in view behind its veil only pauses the loops (data-scene-still).
let coverScenes = 0;
let stillScenes = 0;
let coverTimer: ReturnType<typeof setTimeout> | undefined;
const COVER_DELAY_MS = 450;
function syncSceneCover(): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (coverTimer !== undefined) {
    clearTimeout(coverTimer);
    coverTimer = undefined;
  }
  const want = coverScenes > 0 ? "data-scene-cover" : stillScenes > 0 ? "data-scene-still" : null;
  for (const a of ["data-scene-cover", "data-scene-still"]) if (a !== want) root.removeAttribute(a);
  if (want && !root.hasAttribute(want)) coverTimer = setTimeout(() => root.setAttribute(want, ""), COVER_DELAY_MS);
}
/** Hold the scene cover while a scene is open (`still`: pause the page's loops but keep it drawn). Returns the release. */
export function holdSceneCover(kind: "cover" | "still" = "cover"): () => void {
  if (kind === "cover") coverScenes++;
  else stillScenes++;
  syncSceneCover();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (kind === "cover") coverScenes--;
    else stillScenes--;
    syncSceneCover();
  };
}

// One Escape (Android's back button sends it: nativeApp.ts) closes one thing: the sheet or dialog on top. Each used
// to listen for itself, so a lore sheet opened inside the prologue closed the sheet and the prologue under it.
// Sheets and dialogs claim the key here by their layer; this one listener runs before the scenes' own and stops
// there. A window under an open scene (z below 55, a scene that is not itself a claimant) stands aside and the scene
// answers. `covers`: the claimant is itself a covering scene (a full-screen dialog).
const escapeClaims: { z: number; fn: () => void; covers: boolean }[] = [];
let escapeBound = false;
export function claimEscape(z: number, fn: () => void, covers = false): () => void {
  const claim = { z, fn, covers };
  escapeClaims.push(claim);
  if (!escapeBound && typeof window !== "undefined") {
    escapeBound = true;
    window.addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "Escape" || !escapeClaims.length) return;
        const top = escapeClaims.reduce((a, b) => (b.z >= a.z ? b : a));
        const otherScenes = coverScenes - escapeClaims.filter((c) => c.covers).length;
        if (otherScenes > 0 && top.z < 55) return;
        e.stopImmediatePropagation();
        top.fn();
      },
      true
    );
  }
  return () => {
    const i = escapeClaims.indexOf(claim);
    if (i >= 0) escapeClaims.splice(i, 1);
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
