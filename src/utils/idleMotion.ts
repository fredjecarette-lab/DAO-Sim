// Quiet mode for the always-on screens. A looping animation, however small, makes the phone redraw the whole screen
// every frame (60-120 times a second), and the Qi bar is always on screen: left open between taps, an idle game ran
// the phone warm (playtest). After IDLE_MS without a touch the page is marked `html[data-idle]`: the looping
// effects (the Qi bar's flow, motes and sand, a button's shimmer) pause where they are, and the Qi fill and the layer
// ring step once a second instead of gliding. Nothing moves, so nothing is redrawn. The next touch wakes it all.
import { useSyncExternalStore } from "react";

/** Two minutes (owner, 1 Jan 2027: at 12 s things stopped while you were still looking at them). */
const IDLE_MS = 120_000;
let idle = false;
let timer = 0;
let started = false;
const subs = new Set<() => void>();

function setIdle(v: boolean) {
  if (idle === v) return;
  idle = v;
  document.documentElement.toggleAttribute("data-idle", v);
  subs.forEach((f) => f());
}

/** Something happened: awake, and quiet again after IDLE_MS. */
export function pokeMotion(): void {
  if (typeof window === "undefined") return;
  setIdle(false);
  window.clearTimeout(timer);
  timer = window.setTimeout(() => setIdle(true), IDLE_MS);
}

export function startIdleMotion(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  for (const e of ["pointerdown", "keydown", "wheel"]) window.addEventListener(e, pokeMotion, { passive: true, capture: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) pokeMotion();
  });
  pokeMotion();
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
