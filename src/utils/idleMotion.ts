// Quiet mode for the always-on screens. A looping animation, however small, makes the phone redraw the whole screen
// every frame (60-120 times a second), and the Qi bar is always on screen: left open between taps, an idle game ran
// the phone warm (playtest). After a while without a touch the page is marked `html[data-idle]`: the looping
// effects (the Qi bar's flow, motes and sand, a button's shimmer) pause where they are, and the Qi fill and the layer
// ring step once a second instead of gliding. Nothing moves, so nothing is redrawn. The next touch wakes it all.
//
// How long that while is depends on the phone (owner, 1 Jan 2027: at 12 s things stopped while you were still looking,
// but “make sure my phone does not burn up”): two minutes, less once it says it is warm or its battery saver is on
// (DaoPhonePlugin.java). Until it rests everything moves at full speed: “I prefer a bit hotter phone and smooth fps”.
import { useSyncExternalStore } from "react";
import { Capacitor, registerPlugin, type PluginListenerHandle } from "@capacitor/core";

/** Cool, warm (or the battery saver on), hot. */
const REST_MS = [120_000, 60_000, 20_000] as const;
let warmth: 0 | 1 | 2 = 0;
let idle = false;
let timer = 0;
let touched = 0;
let started = false;
const subs = new Set<() => void>();

interface PhoneState {
  /** Android's thermal step: 0 none, 1 light, 2 moderate, 3 severe and up. */
  thermal: number;
  saver: boolean;
}
interface DaoPhonePlugin {
  state(): Promise<PhoneState>;
  addListener(name: "warmth", f: (s: PhoneState) => void): Promise<PluginListenerHandle>;
}

function setIdle(v: boolean) {
  if (idle === v) return;
  idle = v;
  document.documentElement.toggleAttribute("data-idle", v);
  subs.forEach((f) => f());
}

function settle(): void {
  window.clearTimeout(timer);
  timer = window.setTimeout(() => setIdle(true), Math.max(0, touched + REST_MS[warmth] - Date.now()));
}

/** Something happened: awake, and quiet again after a while. */
export function pokeMotion(): void {
  if (typeof window === "undefined") return;
  touched = Date.now();
  setIdle(false);
  settle();
}

/** What the phone says of itself. */
export function phoneIs(s: PhoneState): void {
  const now = s.thermal >= 3 ? 2 : s.thermal >= 2 || s.saver ? 1 : 0;
  if (now === warmth) return;
  warmth = now;
  if (!idle) settle();
}

/** What draws itself skips a screen refresh sooner than this after its last: sixty a second on a 60 or 120 Hz screen, ninety on
 *  a 90 Hz one. Never a timer, which misses refreshes. */
export const FRAME_MS = 10.5;

/** Keeps what draws itself at full speed: when too many frames come late it is drawn a little smaller, never slower. */
export class Pace {
  /** Times the size it would be drawn at. */
  size = 1;
  private seen = 0;
  private late = 0;
  /** A frame, and how long after the last. True when the size changed. */
  tick(ms: number): boolean {
    if (ms > 200) {
      // It had been asleep: full size again, the phone may be free by now.
      const was = this.size;
      if (ms > 1000) this.size = 1;
      this.seen = this.late = 0;
      return was !== this.size;
    }
    this.seen++;
    if (ms > 21) this.late++;
    if (this.seen < 60) return false;
    const slow = this.late > 20 && this.size > 0.55;
    if (slow) this.size *= 0.82;
    this.seen = this.late = 0;
    return slow;
  }
}

export function startIdleMotion(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  for (const e of ["pointerdown", "keydown", "wheel"]) window.addEventListener(e, pokeMotion, { passive: true, capture: true });
  let ask = () => {};
  try {
    if (Capacitor.isNativePlatform()) {
      const phone = registerPlugin<DaoPhonePlugin>("DaoPhone");
      ask = () => void phone.state().then(phoneIs).catch(() => undefined);
      void phone.addListener("warmth", phoneIs).catch(() => undefined);
    }
  } catch {
    // no word from the phone: taken as cool
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    pokeMotion();
    ask();
  });
  pokeMotion();
  ask();
}

const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};

/** True while the screen rests (no touch for a while): skip glides and other per-frame motion. */
export function useMotionIdle(): boolean {
  return useSyncExternalStore(subscribe, () => idle, () => false);
}

/** For what draws itself (fx/liquid.ts): is the screen resting, and word when that changes. */
export const isMotionIdle = (): boolean => idle;
export const onMotionIdle = subscribe;
