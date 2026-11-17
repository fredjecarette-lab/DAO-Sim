// Haptic feedback via the Vibration API. Supported on Android browsers;
// iOS Safari ignores it, so every call is safe to make anywhere.

export function vibrate(pattern: number | number[]): void {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(pattern);
    }
  } catch {
    // ignore
  }
}

export function stopVibration(): void {
  vibrate(0);
}

export const haptic = {
  tap: () => vibrate(12),
  success: () => vibrate([20, 40, 60]),
  fail: () => vibrate([80, 40, 80]),
  strike: () => vibrate([120]),
  /** Pulse length grows with intensity (0..1): the closer to full, the stronger it feels. */
  pulse: (intensity: number) =>
    vibrate(Math.round(6 + Math.max(0, Math.min(1, intensity)) * 44)),
};

/** Keeps receiving pointer events after the finger leaves the element (ignored if unsupported). */
export function capturePointer(e: { target: EventTarget | null; pointerId: number }): void {
  try {
    (e.target as HTMLElement | null)?.setPointerCapture?.(e.pointerId);
  } catch {
    // synthetic or already-released pointers can't be captured; that's fine
  }
}
