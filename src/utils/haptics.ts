// Haptic feedback (owner, Dec 2026: “the soft vibration you get when the keyboard clicks, nice feedback”).
//
// Goes through Capacitor's Haptics plugin, which on Android uses the phone's own haptic engine (the WebView's
// navigator.vibrate did nothing: the app had no vibrate permission) and in a browser falls back to the Vibration API.
// Every call is safe anywhere. A light tick follows each tap on a button (installTapHaptics); bigger moments
// (a breakthrough, a level with something new, a new item) call the stronger kinds. Off in Menu › Vibration.
import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";
import { getPref } from "../game/prefs";

let off = Boolean(getPref("noVibration"));
if (typeof window !== "undefined") {
  window.addEventListener("dao:prefs-changed", (e) => {
    const d = (e as CustomEvent<{ key: string; value: unknown }>).detail;
    if (d?.key === "noVibration") off = Boolean(d.value);
  });
}

/** One buzz at a time: a lighter one right after a stronger one is dropped (a tap that also wins something). */
let lastAt = 0;
let lastWeight = 0;
function allowed(weight: number): boolean {
  if (off) return false;
  const now = Date.now();
  if (now - lastAt < 90 && weight <= lastWeight) return false;
  lastAt = now;
  lastWeight = weight;
  return true;
}

const run = (p: Promise<unknown>) => void p.catch(() => undefined);
const impact = (style: ImpactStyle, weight: number) => allowed(weight) && run(Haptics.impact({ style }));
const notify = (type: NotificationType, weight: number) => allowed(weight) && run(Haptics.notification({ type }));

/** A plain buzz of this length, or a pattern (on, off, on…): the minigames' pulses. */
export function vibrate(pattern: number | number[]): void {
  if (off) return;
  const parts = Array.isArray(pattern) ? pattern : [pattern];
  if (parts.length === 1 && parts[0] === 0) return;
  if (!allowed(1)) return;
  let t = 0;
  parts.forEach((ms, i) => {
    if (i % 2 === 0 && ms > 0) {
      if (t === 0) run(Haptics.vibrate({ duration: ms }));
      else window.setTimeout(() => !off && run(Haptics.vibrate({ duration: ms })), t);
    }
    t += ms;
  });
}

export function stopVibration(): void {
  // The plugin's buzzes are short; nothing to cut off.
}

export const haptic = {
  /** The keyboard-like tick of a tap. */
  tap: () => impact(ImpactStyle.Light, 1),
  /** Something landed: a level with news, a piece received. */
  medium: () => impact(ImpactStyle.Medium, 2),
  success: () => notify(NotificationType.Success, 3),
  fail: () => notify(NotificationType.Error, 3),
  strike: () => impact(ImpactStyle.Heavy, 3),
  /** Pulse strength grows with intensity (0..1): the closer to full, the stronger it feels. */
  pulse: (intensity: number) => {
    const i = Math.max(0, Math.min(1, intensity));
    impact(i > 0.75 ? ImpactStyle.Heavy : i > 0.35 ? ImpactStyle.Medium : ImpactStyle.Light, 1);
  },
};

/** A soft tick on every tap of a button, tab or link (taps only: a scroll that starts on a button stays still). */
export function installTapHaptics(): void {
  if (typeof document === "undefined") return;
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.('button, a[href], [role="button"], [role="tab"], [role="switch"], summary, label');
      if (!el || (el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true") return;
      haptic.tap();
    },
    { capture: true, passive: true }
  );
}
