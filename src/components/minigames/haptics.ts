// The minigames' haptics now live in utils/haptics.ts (one module for the whole game: Capacitor's haptics on the
// phone, a Settings switch, the tap tick). Re-exported here so the games keep their imports.
export { haptic, stopVibration, vibrate } from "../../utils/haptics";

/** Keeps receiving pointer events after the finger leaves the element (ignored if unsupported). */
export function capturePointer(e: { target: EventTarget | null; pointerId: number }): void {
  try {
    (e.target as HTMLElement | null)?.setPointerCapture?.(e.pointerId);
  } catch {
    // synthetic or already-released pointers can't be captured; that's fine
  }
}
