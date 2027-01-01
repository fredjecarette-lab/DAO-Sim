// Haptic feedback: a small language of feelings, not one buzz for everything (owner, Dec 2026: “a flat vibration on
// everything does not make sense… stronger where it makes sense, a couple of times, very light, or not at all”).
//
// On the phone it goes through the app's own plugin (android/…/DaoHapticsPlugin.java), which plays the phone's tuned
// effects: a crisp click, a faint tick, a low thud, a rising swell. A step is name:strength(0..1):pause-before(ms).
// In a browser it falls back to short vibrations. Off, soft or full in Menu › Vibration; nothing plays while the app is hidden.
//
// The vocabulary, from faintest to strongest (owner, Dec 2026: “like the PS5 does with DualSense”):
//   windows    lift (a sheet or card rises, just after the tap that opened it) · settle (it goes away, however it
//              was closed: the ✕ itself makes no tap)
//   touch      notch · detent (the amount wheel: a tick per step, firmer on round numbers, a stop at the ends)
//              · tick (ribbon tabs) · unfold / fold · switchOn / switchOff · select (an option, a reply)
//              · tap (a plain button: a firm click) · nav (a bottom tab: a click with weight behind it)
//              · coin (buy, sell, offer: clink-clink) · press (a vermilion button) · confirm (a jade one)
//              · rumble (a gold one: a tight brrr) · surge (a gold button with sparks: a swell into the brrr)
//   gains      stamp (an item lands) · gain (a new art, piece or upgrade) · level (plain: two soft ticks;
//              news: a rise and a click; mastery: a short fanfare) · rare (a find for the log)
//   the story  knock (a companion calls on you) · heartbeat (someone you protect is threatened) · slash (you strike)
//              · turn (a card turns over) · success / fail · build + breakthrough (a long swell, then the crash)
//   minigames  tap (a hit in time) · strike (a heavy blow) · pulse(i) (a meter's pressure) · success / fail
import { useEffect, useRef } from "react";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { getPref } from "../game/prefs";

interface DaoHapticsPlugin {
  play(o: { p: string }): Promise<void>;
  key(o: { k: string }): Promise<{ done: boolean }>;
}
const Native = registerPlugin<DaoHapticsPlugin>("DaoHaptics");
const native = (() => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
})();

let off = Boolean(getPref("noVibration"));
let soft = Boolean(getPref("softVibration"));
if (typeof window !== "undefined") {
  window.addEventListener("dao:prefs-changed", (e) => {
    const d = (e as CustomEvent<{ key: string; value: unknown }>).detail;
    if (d?.key === "noVibration") off = Boolean(d.value);
    if (d?.key === "softVibration") soft = Boolean(d.value);
  });
}

/** Weight of a feeling: a lighter one right after a stronger one is dropped, never the other way round. */
type Weight = 0 | 1 | 2 | 3 | 4;
let lastAt = 0;
let lastWeight: Weight = 0;
/** Things that happen on their own (a level while idle, a find) play at most this often; a burst keeps its first. */
const AMBIENT_GAP_MS = 2500;
let lastAmbientAt = 0;

function allowed(weight: Weight, ambient = false): boolean {
  if (off) return false;
  if (typeof document !== "undefined" && document.visibilityState === "hidden") return false;
  const now = Date.now();
  if (ambient) {
    if (now - lastAmbientAt < AMBIENT_GAP_MS) return false;
    lastAmbientAt = now;
  }
  // A stronger feeling that is still playing is not cut short by a lighter one.
  const busyFor = lastWeight >= 3 ? 600 : lastWeight === 2 ? 220 : 60;
  if (now - lastAt < busyFor && weight < lastWeight) return false;
  lastAt = now;
  lastWeight = weight;
  return true;
}

const LENGTH: Record<string, number> = { click: 12, tick: 7, lowtick: 12, thud: 30, spin: 66, rise: 72, slowrise: 360, fall: 72 };
/** A purr's grain: on, then off (a rattle, felt as a brrr). */
const PURR_ON = 7;
const PURR_OFF = 5;

/** Browser stand-in: each step as a short buzz (no strength control there). */
function webPlay(pattern: string): void {
  if (typeof navigator === "undefined" || !navigator.vibrate) return;
  const seq: number[] = []; // on, off, on…
  for (const part of pattern.split(",")) {
    const [name, s = "0.6", pause = "0", len] = part.split(":");
    if (name === "purr") {
      if (seq.length) seq.push(Number(pause));
      else if (Number(pause) > 0) seq.push(0, Number(pause));
      const n = Math.max(2, Math.round((Number(len) || 190) / (PURR_ON + PURR_OFF)));
      for (let i = 0; i < n; i++) seq.push(PURR_ON, PURR_OFF);
      seq.pop();
      continue;
    }
    const ms = Math.max(4, Math.round((name === "buzz" ? Number(len) || 40 : LENGTH[name] ?? 12) * Math.min(1, Number(s) + 0.2)));
    if (seq.length) seq.push(Number(pause));
    else if (Number(pause) > 0) seq.push(0, Number(pause));
    seq.push(ms);
  }
  try {
    navigator.vibrate(seq);
  } catch {
    // no vibration here
  }
}

/** While a rumble plays, a lighter feeling waits for it (the item that lands after a gold button's brrr) and a tap is
 *  dropped; a strong one (3+) cuts in. */
let holdUntil = 0;
let queued = 0;

function play(pattern: string, weight: Weight, ambient = false, holdMs = 0): void {
  const now = Date.now();
  if (holdUntil > now && weight < 3) {
    if (weight < 2 || off) return;
    window.clearTimeout(queued);
    queued = window.setTimeout(() => play(pattern, weight, ambient), holdUntil - now + 10);
    return;
  }
  if (!allowed(weight, ambient)) return;
  if (holdMs) holdUntil = now + holdMs;
  const p = soft ? soften(pattern) : pattern;
  if (native) void Native.play({ p }).catch(() => undefined);
  else webPlay(p);
}

/** Soft: each step at a little over half its strength, never so faint that it is lost. The rhythm stays as it is. */
function soften(pattern: string): string {
  return pattern
    .split(",")
    .map((step) => {
      const [name, s = "0.6", ...rest] = step.split(":");
      const was = Number(s);
      return [name, Math.min(was, Math.max(0.18, was * 0.55)).toFixed(2), ...rest].join(":");
    })
    .join(",");
}

/** The feelings, by meaning. */
export const P = {
  notch: "tick:0.3:0",
  tap: "click:0.72:0",
  nav: "click:0.8:0,lowtick:0.45:28",
  unfold: "click:0.5:0",
  fold: "lowtick:0.65:0",
  coin: "tick:0.85:0,tick:0.55:45",
  lift: "rise:0.32:0",
  settle: "fall:0.3:0",
  detent: "tick:0.55:0",
  detentMajor: "tick:0.85:0",
  detentLabel: "click:0.6:0",
  detentEnd: "thud:0.6:0",
  press: "click:0.95:0",
  confirm: "tick:0.55:0,click:0.8:55",
  rumble: "click:0.7:0,purr:0.9:0:125",
  surge: "rise:0.6:0,purr:1:0:230,tick:0.5:30",
  switchOn: "tick:0.35:0,click:0.75:45",
  switchOff: "lowtick:0.7:0",
  tick: "tick:0.65:0",
  select: "click:0.62:0",
  stamp: "thud:0.5:0",
  gain: "click:0.55:0,rise:0.45:30,click:0.85:0",
  levelPlain: "tick:0.4:0,tick:0.6:90",
  levelNews: "rise:0.55:0,click:0.85:0,tick:0.45:110",
  levelMastery: "rise:0.7:0,thud:0.95:0,click:0.6:130,click:0.8:100",
  rare: "click:0.8:0,click:0.8:80,slowrise:0.55:60,thud:1:0",
  knock: "tick:0.65:0,tick:0.65:150",
  heartbeat: "thud:0.5:0,thud:0.85:120",
  slash: "rise:0.9:0,thud:1:0",
  turn: "fall:0.35:0,tick:0.5:20",
  success: "click:0.6:0,click:0.95:90",
  fail: "lowtick:1:0,lowtick:0.8:150",
  strike: "thud:0.9:0",
  breakthrough: "slowrise:1:0,thud:1:0,fall:0.7:90,tick:0.45:180,tick:0.3:160",
  breakFail: "slowrise:0.7:0,lowtick:1:40,lowtick:1:150,fall:0.5:120",
  /** The Concord: its hall opening (a swell, a low settle), two faces meeting, a tie made. */
  court: "slowrise:0.45:0,thud:0.5:0",
  meet: "tick:0.4:0,click:0.9:70",
  tie: "rise:0.45:0,click:0.85:0,tick:0.45:110",
} as const;

export const haptic = {
  /** A plain button: a firm click (the phone's own keyboard click was too faint). */
  tap: () => play(P.tap, 1),
  /** A bottom tab: a click with a little weight behind it. */
  nav: () => play(P.nav, 1),
  /** A fold opening, and shutting. */
  unfold: () => play(P.unfold, 0),
  fold: () => play(P.fold, 0),
  /** Buying, selling, offering: two coins. */
  coin: () => play(P.coin, 1),
  /** A sheet or card rising, and going away. */
  lift: () => play(P.lift, 0),
  settle: () => play(P.settle, 0),
  /** Tabs, folds, toggles: fainter than a button. */
  tick: () => play(P.tick, 0),
  /** A wheel's detent. */
  notch: () => play(P.notch, 0),
  /** The amount wheel passing a step: a tick, firmer on a round number, a stop at either end. */
  detent: (kind: "minor" | "major" | "label" | "end" = "minor") =>
    play(kind === "end" ? P.detentEnd : kind === "label" ? P.detentLabel : kind === "major" ? P.detentMajor : P.detent, 0),
  /** A vermilion button (the main action on a screen): firmer than a plain tap. */
  press: () => play(P.press, 1),
  /** A jade button (claim, equip, confirm): a two-step click. */
  confirm: () => play(P.confirm, 1),
  /** A gold button (rewards, upgrades): a short textured brrr. */
  rumble: () => play(P.rumble, 2, false, 160),
  /** A gold button with sparks (breakthroughs, weddings, rebirth): a swell into a longer brrr. */
  surge: () => play(P.surge, 2, false, 360),
  /** A switch turning on (up and bright) or off (one low tick). */
  switchOn: () => play(P.switchOn, 0),
  switchOff: () => play(P.switchOff, 0),
  /** Choosing a reply or an option. */
  select: () => play(P.select, 1),
  /** An item lands. */
  stamp: () => play(P.stamp, 2),
  /** A new art, piece or upgrade. */
  gain: () => play(P.gain, 2),
  /** A level: plain, with news, or a mastery perk (they come on their own, so ambient). */
  level: (kind: "plain" | "news" | "mastery") =>
    play(kind === "mastery" ? P.levelMastery : kind === "news" ? P.levelNews : P.levelPlain, kind === "plain" ? 1 : kind === "news" ? 2 : 3, true),
  /** A find for the Collection Log. */
  rare: () => play(P.rare, 4),
  /** A milestone reached (a Collection Log moment, a total level): the mastery swell. */
  fanfare: () => play(P.levelMastery, 3),
  /** A companion calls on you. */
  knock: () => play(P.knock, 2, true),
  /** Someone under your protection is threatened. */
  heartbeat: () => play(P.heartbeat, 3, true),
  /** You strike (the threat card's blade). */
  slash: () => play(P.slash, 4),
  /** The Concord's hall opens. */
  court: () => play(P.court, 2),
  /** Two (or three) of them meet on a scene's title card. */
  meet: () => play(P.meet, 2),
  /** A tie drawn on the ring after a first summit. */
  tie: () => play(P.tie, 3),
  /** Many arriving one after another (the ten thrones): ticks that grow. */
  cascade: (n: number) =>
    play(Array.from({ length: Math.max(1, Math.min(12, n)) }, (_, i) => `tick:${(0.3 + (0.6 * i) / Math.max(1, n - 1)).toFixed(2)}:${i ? 75 : 0}`).join(","), 2),
  /** A card turns over. */
  turn: () => play(P.turn, 1),
  success: () => play(P.success, 3),
  fail: () => play(P.fail, 3),
  /** A heavy blow (minigames). */
  strike: () => play(P.strike, 3),
  /** The swell before a breakthrough: stronger each line (0..1). */
  build: (intensity: number) => play(`slowrise:${Math.max(0.2, Math.min(1, intensity)).toFixed(2)}:0`, 2),
  /** The breakthrough itself. */
  breakthrough: (ok: boolean) => play(ok ? P.breakthrough : P.breakFail, 4),
  /** A meter's pressure (0..1): a tick when low, a click, a thud near full. */
  pulse: (intensity: number) => {
    const i = Math.max(0, Math.min(1, intensity));
    play(`${i > 0.75 ? "thud" : i > 0.35 ? "click" : "tick"}:${(0.3 + i * 0.7).toFixed(2)}:0`, 1);
  },
};

/** Old calls by length (ms) or an on/off pattern: short is a tick, then a click, then a thud. */
export function vibrate(pattern: number | number[]): void {
  const parts = Array.isArray(pattern) ? pattern : [pattern];
  if (parts.length === 1 && parts[0] <= 0) return;
  if (parts.length === 1 && parts[0] <= 6) return haptic.notch();
  const steps: string[] = [];
  let pause = 0;
  parts.forEach((ms, i) => {
    if (i % 2 === 1) return void (pause += ms);
    const name = ms <= 10 ? "tick" : ms <= 30 ? "click" : "thud";
    steps.push(`${name}:${Math.min(1, 0.4 + ms / 100).toFixed(2)}:${pause}`);
    pause = 0;
  });
  if (steps.length) play(steps.join(","), 1);
}

export function stopVibration(): void {
  // Each feeling is short; nothing to cut off.
}

/** What a tap on this element feels like: its own data-haptic, else by kind (tabs tick, closing is silent). */
function feelFor(el: Element): keyof typeof haptic | "none" {
  const own = el.closest("[data-haptic]")?.getAttribute("data-haptic");
  const text = (el.textContent ?? "").trim();
  // Money changing hands clinks, whatever colour the button is.
  if (/^(buy|sell|offer|purchase|trade)\b/i.test(text) && (!own || own === "rumble" || own === "press" || own === "confirm")) return "coin";
  if (own) return own in haptic ? (own as keyof typeof haptic) : "none";
  const label = (el.getAttribute("aria-label") ?? "").toLowerCase();
  // Closing, going back and dismissing make no tap of their own: the window settling is felt instead.
  if (/\b(close|dismiss|back)\b/.test(label) || text === "✕" || text === "×" || text === "✖") return "none";
  const role = el.getAttribute("role");
  // A switch or a fold is felt by where it goes (the tap is heard before it flips).
  if (role === "switch") return el.getAttribute("aria-checked") === "true" ? "switchOff" : "switchOn";
  if (el.tagName === "SUMMARY") return (el.parentElement as HTMLDetailsElement | null)?.open ? "fold" : "unfold";
  const expanded = el.getAttribute("aria-expanded");
  if (expanded != null) return expanded === "true" ? "fold" : "unfold";
  if (el.closest("nav[data-app-bottomnav]")) return "nav";
  if (role === "tab" || el.tagName === "LABEL" || el.closest("nav")) return "tick";
  if (el.closest("[aria-pressed]")) return "select";
  return "tap";
}

/** A sheet, page or card: a soft lift as it opens (after the tap that opened it), a settle as it goes. */
export function useOpenFeel(open: boolean): void {
  const was = useRef(false);
  useEffect(() => {
    if (was.current === open) return;
    was.current = open;
    const t = window.setTimeout(() => (open ? haptic.lift() : haptic.settle()), open ? 70 : 0);
    return () => window.clearTimeout(t);
  }, [open]);
}

/** Each tap of a button, tab or link is felt by its kind (taps only: a scroll that starts on a button stays still). */
export function installTapHaptics(): void {
  if (typeof document === "undefined") return;
  document.addEventListener(
    "click",
    (e) => {
      const el = (e.target as Element | null)?.closest?.('button, a[href], [role="button"], [role="tab"], [role="switch"], summary, label');
      if (!el || (el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true") return;
      const feel = feelFor(el);
      if (feel === "none") return;
      const f = haptic[feel] as unknown;
      if (typeof f === "function" && f.length === 0) (f as () => void)();
    },
    { capture: true, passive: true }
  );
}
