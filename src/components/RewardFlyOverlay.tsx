import React, { useEffect, useRef, useState } from "react";
import { formatNum } from "../utils/formatNum";
import { onWindowOpened } from "../utils/windowNav";
import { Flame, Gem, Heart, Leaf, Shield, Sparkles } from "lucide-react";

export type RewardBurstKind = "stones" | "qi" | "insight" | "herbs" | "item" | "affection" | "trust" | "awe";

interface BurstDetail {
  kind: RewardBurstKind;
  amount: number;
  label?: string;
  originX?: number;
  originY?: number;
}

interface FlyingParticle {
  id: number;
  kind: RewardBurstKind;
  isDust: boolean;
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  endX: number;
  endY: number;
  delayMs: number;
  durationMs: number;
  size: number;
  spinDeg: number;
  /** Swirl: each grain circles its path, widest at the start, tightening as it pours in. */
  swirlAmp: number;
  swirlTurns: number;
  swirlPhase: number;
  /** An item's own illustration (drops and gathered resources). */
  img?: string;
}

interface TapRipple {
  id: number;
  x: number;
  y: number;
  ringColor: string;
  glowColor: string;
}

const BURST_EVENT = "dao:reward-burst";

/**
 * Flight timing, shared by the particles and the counters they fly to. The first icon lands after
 * FIRST_LAND_MS; the counter starts ticking and pops at that moment, so number and particles agree.
 */
const ICON_FLIGHT_MS = 760;
const ICON_STAGGER_MS = 55;
const FIRST_LAND_MS = ICON_FLIGHT_MS;
const landingAt: Partial<Record<RewardBurstKind, number>> = {};

/** Call when a reward is about to fly (before the state change renders), so its counter waits for it. */
export function noteIncomingReward(kind: RewardBurstKind, delayMs = 0): void {
  landingAt[kind] = Date.now() + delayMs + FIRST_LAND_MS;
}

/** Milliseconds until a reward of this kind lands on its counter (0 when nothing is in flight). */
export function msUntilRewardLands(kind: RewardBurstKind): number {
  const at = landingAt[kind];
  return at ? Math.max(0, at - Date.now()) : 0;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
const RIPPLE_EVENT = "dao:tap-ripple";

let lastPointer = { x: 0, y: 0, ts: 0 };
let pointerListenerAttached = false;
/** How long ago the player last tapped (App's acquisition watcher only reacts to a fresh tap). */
export function msSinceTap(): number {
  return lastPointer.ts ? Date.now() - lastPointer.ts : Infinity;
}

function inferButtonRippleTone(btn: HTMLElement): { ring: string; glow: string } {
  const cls = btn.className || "";
  if (cls.includes("1b7a58") || cls.includes("jade") || cls.includes("meditate")) {
    return { ring: "rgba(46, 178, 128, 0.78)", glow: "rgba(27, 122, 88, 0.35)" };
  }
  if (cls.includes("9e2433") || cls.includes("martial") || cls.includes("cinnabar")) {
    return { ring: "rgba(218, 72, 92, 0.78)", glow: "rgba(158, 36, 51, 0.35)" };
  }
  if (cls.includes("593b8b") || cls.includes("fate") || cls.includes("b9a6ff")) {
    return { ring: "rgba(167, 139, 250, 0.8)", glow: "rgba(89, 59, 139, 0.35)" };
  }
  return { ring: "rgba(232, 185, 84, 0.85)", glow: "rgba(164, 106, 16, 0.35)" };
}

function ensurePointerTracker() {
  if (pointerListenerAttached || typeof window === "undefined") return;
  pointerListenerAttached = true;

  const capture = (x: number, y: number, target: EventTarget | null, emitRipple = false) => {
    const el = target instanceof HTMLElement ? target.closest("button") : null;
    if (el) {
      const rect = el.getBoundingClientRect();
      lastPointer = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        ts: Date.now(),
      };
      if (
        emitRipple &&
        !(el as HTMLButtonElement).disabled &&
        !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ) {
        const tone = inferButtonRippleTone(el);
        const rx = x > 0 ? x : lastPointer.x;
        const ry = y > 0 ? y : lastPointer.y;
        window.dispatchEvent(
          new CustomEvent<{ x: number; y: number; ringColor: string; glowColor: string }>(
            RIPPLE_EVENT,
            {
              detail: {
                x: rx,
                y: ry,
                ringColor: tone.ring,
                glowColor: tone.glow,
              },
            }
          )
        );
      }
      return;
    }
    lastPointer = { x, y, ts: Date.now() };
  };

  window.addEventListener(
    "pointerdown",
    (e) => capture(e.clientX, e.clientY, e.target, true),
    { passive: true, capture: true }
  );
  window.addEventListener(
    "click",
    (e) => {
      if (e.clientX || e.clientY) {
        capture(e.clientX, e.clientY, e.target, false);
      } else if (e.target instanceof HTMLElement) {
        const rect = e.target.getBoundingClientRect();
        lastPointer = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          ts: Date.now(),
        };
      }
    },
    { passive: true, capture: true }
  );
}

if (typeof window !== "undefined") {
  ensurePointerTracker();
}

/**
 * Captures the current action origin coordinates (either the recently clicked button
 * or a visible Spirit Walk anchor) so staggered reward bursts stay anchored to the action.
 */
export function captureRewardOrigin(): { x: number; y: number } | undefined {
  if (typeof window === "undefined") return undefined;
  const recentPointer = Date.now() - lastPointer.ts < 4500 && (lastPointer.x > 0 || lastPointer.y > 0);
  if (recentPointer) {
    return { x: lastPointer.x, y: lastPointer.y };
  }
  const walkEl = document.querySelector('[data-reward-origin="spirit-walk"]');
  if (walkEl) {
    const rect = walkEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
  }
  return undefined;
}

/**
 * Fires a mystical spirit-mote + icon burst flying from the clicked button
 * toward the matching counter (`stones`, `qi`, `insight`, or `herbs`), while showing
 * the clean numeric value inside a dedicated top-left HUD box (between the app name
 * and the Qi counter) so the flying particle animation shines without floating text clutter.
 */
export function emitRewardBurst(
  kind: RewardBurstKind,
  amount: number,
  label?: string,
  explicitOrigin?: { x: number; y: number }
): void {
  if (typeof window === "undefined" || amount <= 0) return;
  if (prefersReducedMotion()) return;
  // A burst emitted directly (not via queueRewardBurst) still holds its counter until it lands.
  if (msUntilRewardLands(kind) === 0) noteIncomingReward(kind);

  const resolvedOrigin = explicitOrigin ?? captureRewardOrigin();
  const originX = resolvedOrigin ? resolvedOrigin.x : window.innerWidth * 0.5;
  const originY = resolvedOrigin ? resolvedOrigin.y : window.innerHeight * 0.55;

  window.dispatchEvent(
    new CustomEvent<BurstDetail>(BURST_EVENT, {
      detail: { kind, amount, label, originX, originY },
    })
  );
}

/** Where each kind lands, when it has a home on screen (a counter, the Qi bar, a companion's stat). */
const TARGETS: Record<RewardBurstKind, string[]> = {
  stones: ['[data-reward-target="stones"]'],
  qi: ['[data-reward-target="qi"]', '[data-reward-target="stones"]'],
  insight: ['[data-reward-target="insight"]'],
  herbs: ['[data-reward-target="herbs"]'],
  item: [],
  affection: ['[data-reward-target="stat-affection"]'],
  trust: ['[data-reward-target="stat-trust"]'],
  awe: ['[data-reward-target="stat-awe"]'],
};

/** The first visible target of this kind (inside the viewport and not covered by a scene over it), or null. */
function findTarget(kind: RewardBurstKind): HTMLElement | null {
  for (const sel of TARGETS[kind]) {
    for (const el of Array.from(document.querySelectorAll(sel))) {
      const r = el.getBoundingClientRect();
      if (!(r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight)) continue;
      // Under a full-screen scene (a realm maiden's hall covers the top bar) it cannot be seen land.
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      if (top && !el.contains(top) && !top.contains(el)) continue;
      return el as HTMLElement;
    }
  }
  return null;
}

/**
 * Where a reward lands. Qi flows into the green Qi bar under the top bar, at the edge of its fill
 * (where your Qi actually is), not the middle of a screen-wide line; stones land on the gem counter.
 */
function getLandingPoint(kind: RewardBurstKind): { x: number; y: number; alongBar: boolean; el: HTMLElement } | null {
  const el = findTarget(kind);
  if (!el) return null;
  const b = el.getBoundingClientRect();
  if (kind === "qi") {
    const fill = el.querySelector("[data-qi-fill]");
    if (fill) {
      const f = fill.getBoundingClientRect();
      const edge = Math.min(b.right - 10, Math.max(b.left + 18, f.right));
      return { x: edge, y: b.top + b.height / 2, alongBar: true, el };
    }
  }
  return { x: b.left + b.width / 2, y: b.top + b.height / 2, alongBar: false, el };
}

function pulseElement(el: HTMLElement, glow: string) {
  // The Qi bar: a glint runs through the filled part. Counters and stat wells: a pop with a soft glow.
  const cls = el.matches('[data-reward-target="qi"]') ? "anim-qibar-surge" : "anim-counter-pop";
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  if (cls === "anim-qibar-surge") el.dispatchEvent(new Event("qi-surge"));
  if (cls === "anim-counter-pop") {
    el.style.setProperty("--reward-glow", glow);
    el.classList.remove("anim-counter-glow");
    void el.offsetWidth;
    el.classList.add("anim-counter-glow");
  }
}

const KIND_STYLE: Record<RewardBurstKind, { color: string; glow: string; dust: string; unit: string }> = {
  stones: { color: "#f2c152", glow: "rgba(232, 185, 84, 0.88)", dust: "#ffebb5", unit: "Stones" },
  qi: { color: "#36c993", glow: "rgba(54, 201, 147, 0.88)", dust: "#a7f5d6", unit: "Qi" },
  insight: { color: "#a78bfa", glow: "rgba(167, 139, 250, 0.9)", dust: "#e4dcff", unit: "Insight" },
  herbs: { color: "#43b579", glow: "rgba(67, 181, 121, 0.88)", dust: "#b8f2d0", unit: "Herbs" },
  item: { color: "#e2b85c", glow: "rgba(232, 185, 84, 0.75)", dust: "#ffebb5", unit: "" },
  affection: { color: "#ff7a93", glow: "rgba(240, 96, 128, 0.85)", dust: "#ffd3dc", unit: "Affection" },
  trust: { color: "#3fcf9a", glow: "rgba(54, 190, 140, 0.85)", dust: "#bff3dd", unit: "Trust" },
  awe: { color: "#f2c152", glow: "rgba(232, 185, 84, 0.85)", dust: "#ffebb5", unit: "Awe" },
};

// ── The loot feed ──────────────────────────────────────────────────────────────────────────────────────
// Things without a counter of their own (gathered and crafted items, hunting spoils, herbs, Insight when no
// Insight well is on screen) land in a slim column of rows at the lower left, just above the bottom bar:
// the item's picture, "+2", its name and how many you now hold. A row appears the moment its first piece
// lands, a repeat find bumps the same row, and each row slips away on its own a few seconds later. It
// replaced a box under the top bar that covered the tabs, wrapped long names and showed stones twice.

const FEED_W = 214;
const ROW_H = 36;
const ROW_GAP = 6;
const FEED_LEFT = 12;
const FEED_MAX = 4;
/** How long a row stays after it lands (playtest, Dec 2026: rewards must not vanish too quickly). */
const ROW_LIFE_MS = 4500;
const ROW_FADE_MS = 320;

interface FeedRow {
  id: number;
  /** Rows merge by this (the item's name, or the kind for herbs/Insight). */
  key: string;
  kind: RewardBurstKind;
  name: string;
  amount: number;
  img?: string;
  /** How many you now hold (items, looked up by name when the piece lands). */
  total?: number;
  /** Tint (a forged piece's grade colour). */
  color?: string;
  /** Hidden until the first piece lands. */
  arriving: boolean;
  leaving: boolean;
  until: number;
  pulse: number;
}

/** How many of a named item you hold now; App registers the lookup (game/heldCount.ts). */
let heldCount: ((name: string) => number | undefined) | null = null;
export function setLootCountResolver(fn: ((name: string) => number | undefined) | null): void {
  heldCount = fn;
}

/** The feed's bottom edge: just above the bottom bar (or the screen's foot when it is hidden). A scene over the bar
 *  (a realm's hall) keeps a strip at its foot for the feed (`data-loot-floor`), so its windows end above the loot. */
/** Rows showing now (the render keeps it), so a feed hung from the top knows how far down it reaches. */
let feedRows = 1;
function feedBase(): number {
  // A full-screen scene (it covers the bottom bar): the rows hang under its header, over its painting, clear of
  // its words and its button.
  const tops = document.querySelectorAll("[data-loot-top]");
  const head = tops[tops.length - 1]?.getBoundingClientRect();
  if (head && head.height > 0 && head.bottom > 0) {
    const n = Math.max(1, feedRows);
    return head.bottom + 10 + n * ROW_H + (n - 1) * ROW_GAP;
  }
  const floors = document.querySelectorAll("[data-loot-floor]");
  const floor = floors[floors.length - 1]?.getBoundingClientRect();
  if (floor && floor.height > 0) return floor.top + 6 + ROW_H;
  const nav = document.querySelector("[data-app-bottomnav]");
  const r = nav?.getBoundingClientRect();
  return r && r.height > 0 && r.top < window.innerHeight ? r.top - 10 : window.innerHeight - 16;
}
/** Centre of a row's picture, row 0 being the lowest. */
function feedIconPoint(index: number): { x: number; y: number } {
  const top = feedBase() - (index + 1) * ROW_H - index * ROW_GAP;
  return { x: FEED_LEFT + 4 + 14, y: top + ROW_H / 2 };
}

// ── Floating stat numbers ─────────────────────────────────────────────────────────────────────────────
// A companion's stats change (a gift, a pastime, incense, training): "+3 Affection" rises from what you
// tapped and fades, while a few motes of its colour stream into her stat well, which pops and counts up.

export type StatBurstKey = "affection" | "trust" | "awe" | "level";
interface StatBurstDetail {
  stats: { key: StatBurstKey; amount: number; label: string }[];
  originX: number;
  originY: number;
}
interface Floater {
  id: number;
  text: string;
  color: string;
  glyph?: string;
  x: number;
  y: number;
  delayMs: number;
}
const STAT_EVENT = "dao:stat-burst";

/** Shows what a companion just gained, rising from the button you tapped (or `origin`). */
export function emitStatBurst(stats: StatBurstDetail["stats"], origin?: { x: number; y: number }): void {
  if (typeof window === "undefined" || stats.length === 0) return;
  const o = origin ?? captureRewardOrigin() ?? { x: window.innerWidth / 2, y: window.innerHeight * 0.45 };
  window.dispatchEvent(new CustomEvent<StatBurstDetail>(STAT_EVENT, { detail: { stats, originX: o.x, originY: o.y } }));
}

// ── A grade worth celebrating ─────────────────────────────────────────────────────────────────────────
// A forged piece of Heaven grade or better (craftLoot.ts): light rays in its grade's colour, the piece rising
// into view with its name and grade, for about two seconds; then it flies to the loot feed. Never takes a touch.
const GRADE_EVENT = "dao:grade-celebration";
interface GradeCelebration {
  id: number;
  src?: string;
  name: string;
  grade: string;
  color: string;
}
export function emitGradeCelebration(c: Omit<GradeCelebration, "id">): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<Omit<GradeCelebration, "id">>(GRADE_EVENT, { detail: c }));
}
/** A grade colour lifted for text on the dark lacquer. */
function lighten(hex: string): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  const mix = (v: number) => Math.round(v + (255 - v) * 0.55);
  return `rgb(${mix((n >> 16) & 255)}, ${mix((n >> 8) & 255)}, ${mix(n & 255)})`;
}

const ITEM_EVENT = "dao:item-burst";
interface ItemBurstDetail {
  /** `color`: the row's tint (a forged piece's grade). */
  items: { src?: string; name: string; qty: number; color?: string }[];
  originX: number;
  originY: number;
  /** How high the items rise before arcing over (default 120 px: they pop up out of the spot). */
  lift?: number;
  /** Their size at the start (default 26 px), to take over seamlessly from a picture already on screen. */
  size?: number;
  /** Already laid out side by side by the caller (no spreading). */
  placed?: boolean;
}

/**
 * Items (hunting drops, gathered resources) pop out of where they were won, each as its own small
 * illustration, and arc down into the loot feed with a trail of gold grains.
 */
export function emitItemBurst(
  items: ItemBurstDetail["items"],
  origin: { x: number; y: number },
  opts: { lift?: number; size?: number; placed?: boolean } = {}
): void {
  if (typeof window === "undefined" || items.length === 0) return;
  window.dispatchEvent(new CustomEvent<ItemBurstDetail>(ITEM_EVENT, { detail: { items: items.slice(0, 4), originX: origin.x, originY: origin.y, ...opts } }));
}

const RewardFlyOverlayInner: React.FC = () => {
  const [particles, setParticles] = useState<FlyingParticle[]>([]);
  const [feed, setFeed] = useState<FeedRow[]>([]);
  const feedRef = useRef<FeedRow[]>([]);
  feedRef.current = feed;
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const [celebration, setCelebration] = useState<GradeCelebration | null>(null);
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const nextIdRef = useRef(1);
  /** When each kind last poured, and how many motes are in the air: a run of quick rewards (striding the walk, tapping)
   *  thins to a trickle instead of stacking hundreds of glowing layers (the walk dropped frames when strided fast). */
  const lastPourRef = useRef<Partial<Record<RewardBurstKind, number>>>({});
  const airborneRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  // Rows slip away once their time is up (one timer for the soonest).
  // A sheet or card opening where the rows sit: they leave within a moment instead of lying over it for their
  // four seconds (they covered a line of the Spirit Root sheet after “Go there”).
  useEffect(
    () =>
      onWindowOpened(() => {
        const soon = Date.now() + 900;
        setFeed((prev) => (prev.some((r) => !r.leaving && r.until > soon) ? prev.map((r) => (r.leaving || r.until <= soon ? r : { ...r, until: soon })) : prev));
      }),
    []
  );

  useEffect(() => {
    const live = feed.filter((r) => !r.leaving && !r.arriving);
    const gone = feed.filter((r) => r.leaving);
    if (!live.length && !gone.length) return;
    const now = Date.now();
    const soonest = live.length ? Math.min(...live.map((r) => r.until)) : Infinity;
    const t1 = window.setTimeout(() => {
      const t = Date.now();
      setFeed((prev) => prev.map((r) => (!r.leaving && !r.arriving && r.until <= t ? { ...r, leaving: true } : r)));
    }, Math.max(0, Math.min(soonest - now, 60_000)));
    const t2 = gone.length ? window.setTimeout(() => setFeed((prev) => prev.filter((r) => !r.leaving)), ROW_FADE_MS) : 0;
    return () => {
      window.clearTimeout(t1);
      if (t2) window.clearTimeout(t2);
    };
  }, [feed]);

  useEffect(() => {
    ensurePointerTracker();
    const later = (fn: () => void, ms: number) => timersRef.current.push(window.setTimeout(fn, ms));

    const ringAt = (x: number, y: number, ringColor: string, glowColor: string) => {
      const id = nextIdRef.current++;
      setRipples((prev) => [...prev.slice(-7), { id, x, y, ringColor, glowColor }]);
      later(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 480);
    };

    const handleRipple = (e: Event) => {
      const d = (e as CustomEvent<{ x: number; y: number; ringColor: string; glowColor: string }>).detail;
      if (d) ringAt(d.x, d.y, d.ringColor, d.glowColor);
    };

    /**
     * A row for this key: the existing one (it stays where it is), or a new hidden one at the bottom that
     * shows when its first piece lands. Returns its index (0 = lowest) for the flight to aim at.
     */
    const claimRow = (key: string, init: Omit<FeedRow, "id" | "key" | "amount" | "arriving" | "leaving" | "until" | "pulse">, landInMs: number): number => {
      const rows = feedRef.current.filter((r) => !r.leaving);
      const at = rows.findIndex((r) => r.key === key);
      const until = Date.now() + landInMs + ROW_LIFE_MS;
      if (at >= 0) {
        feedRef.current = feedRef.current.map((r) => (r.key === key && !r.leaving ? { ...r, until: Math.max(r.until, until) } : r));
        setFeed(feedRef.current);
        return at;
      }
      const row: FeedRow = { id: nextIdRef.current++, key, amount: 0, arriving: true, leaving: false, until, pulse: 0, ...init };
      // Newest at the bottom; beyond FEED_MAX the oldest slips away at once.
      let next = [row, ...feedRef.current];
      const visible = next.filter((r) => !r.leaving);
      if (visible.length > FEED_MAX) {
        const drop = new Set(visible.slice(FEED_MAX).map((r) => r.id));
        next = next.map((r) => (drop.has(r.id) ? { ...r, leaving: true } : r));
      }
      feedRef.current = next;
      setFeed(next);
      return 0;
    };
    /** A piece lands on its row: it shows (first time) and its count goes up. */
    const landOnRow = (key: string, qty: number, total?: number) => {
      setFeed((prev) =>
        prev.map((r) =>
          r.key === key && !r.leaving
            ? { ...r, arriving: false, amount: r.amount + qty, total: total ?? r.total, pulse: nextIdRef.current++, until: Math.max(r.until, Date.now() + ROW_LIFE_MS) }
            : r
        )
      );
    };

    /** The swirling ribbon of grains (and a few icons) from a point to a point. */
    const pour = (kind: RewardBurstKind, amount: number, startX: number, startY: number, endX: number, endY: number, alongBar: boolean, dust = 0) => {
      const stream = kind === "qi";
      const scaleCount = Math.log10(amount + 10);
      const now = performance.now();
      const quick = now - (lastPourRef.current[kind] ?? -1e9) < ICON_FLIGHT_MS + 200;
      lastPourRef.current[kind] = now;
      const full = dust || Math.min(60, Math.max(40, Math.ceil(scaleCount * 14)));
      // The same kind again while the last is still flying: a short trickle (the counter still pops); and never more
      // than about a hundred motes in the air at once.
      const room = Math.max(0, 110 - airborneRef.current);
      const iconCount = stream || quick ? 0 : Math.min(3, Math.max(2, Math.ceil(scaleCount)));
      const dustCount = Math.min(room, quick ? Math.min(full, 10) : full);
      if (iconCount + dustCount === 0) return;
      const created: FlyingParticle[] = [];
      // One shared arc (bowing out to the side, then into the target), so the grains flow as a ribbon of
      // light with the swirl around it, not a scattered cloud.
      const bow = (startX > endX ? 1 : -1) * Math.min(90, 40 + Math.abs(startY - endY) * 0.12);
      const arcX = (startX + endX) / 2 + bow;
      const arcY = Math.min(startY, endY) + Math.abs(startY - endY) * 0.25;
      for (let i = 0; i < iconCount + dustCount; i += 1) {
        const isDust = i >= iconCount;
        const k = isDust ? i - iconCount : i;
        const big = isDust && Math.random() < 0.16;
        created.push({
          id: nextIdRef.current++,
          kind,
          isDust,
          startX: startX + (Math.random() - 0.5) * 30,
          startY: startY + (Math.random() - 0.5) * 20,
          ctrlX: arcX + (Math.random() - 0.5) * 22,
          ctrlY: Math.max(16, arcY + (Math.random() - 0.5) * 22),
          // Along the bar the grains are absorbed just behind the edge of the fill.
          endX: alongBar ? endX - Math.random() * 34 : endX + (Math.random() - 0.5) * 6,
          endY: endY + (alongBar ? 0 : (Math.random() - 0.5) * 4),
          delayMs: isDust ? k * 13 + Math.random() * 30 : i * 110,
          durationMs: isDust ? ICON_FLIGHT_MS + Math.random() * 160 : ICON_FLIGHT_MS + 80,
          size: isDust ? (big ? 4.5 + Math.random() * 2 : 2 + Math.random() * 1.5) : 12,
          spinDeg: (Math.random() - 0.5) * 220,
          swirlAmp: isDust ? 8 + Math.random() * 18 : 6 + Math.random() * 6,
          swirlTurns: 0.8 + Math.random() * 1.4,
          swirlPhase: Math.random() * Math.PI * 2,
        });
      }
      setParticles((prev) => [...prev.slice(-140), ...created]);
      airborneRef.current += created.length;
      const lastLand = created.reduce((m, c) => Math.max(m, c.delayMs + c.durationMs), 0);
      const ids = new Set(created.map((c) => c.id));
      later(() => {
        airborneRef.current = Math.max(0, airborneRef.current - created.length);
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, lastLand + 60);
    };

    const handleBurst = (e: Event) => {
      const detail = (e as CustomEvent<BurstDetail>).detail;
      if (!detail) return;
      const st = KIND_STYLE[detail.kind];
      const startX = detail.originX ?? window.innerWidth * 0.5;
      const startY = detail.originY ?? window.innerHeight * 0.55;
      const land = getLandingPoint(detail.kind);
      if (land) {
        // It has a home on screen: the grains pour into it, and it pops (and starts counting) as they land.
        pour(detail.kind, detail.amount, startX, startY, land.x, land.y, land.alongBar);
        later(() => {
          if (land.el.isConnected) pulseElement(land.el, st.glow);
          ringAt(land.x, land.y, st.color, st.glow);
        }, FIRST_LAND_MS);
        return;
      }
      if (detail.kind === "affection" || detail.kind === "trust" || detail.kind === "awe") return;
      // No counter on screen (herbs, or Insight away from its well): it lands in the loot feed instead.
      const idx = claimRow(detail.kind, { kind: detail.kind, name: st.unit }, FIRST_LAND_MS);
      const p = feedIconPoint(idx);
      pour(detail.kind, detail.amount, startX, startY, p.x, p.y, false, 28);
      later(() => landOnRow(detail.kind, Math.round(detail.amount)), FIRST_LAND_MS);
    };

    const handleItems = (e: Event) => {
      const detail = (e as CustomEvent<ItemBurstDetail>).detail;
      if (!detail) return;
      const reduced = prefersReducedMotion();
      const flight = ICON_FLIGHT_MS + 260;
      const created: FlyingParticle[] = [];
      // Claim every row first (a new row joins at the bottom and lifts the others), then aim each flight.
      const landInOf = (idx: number) => (reduced ? 0 : (detail.placed ? 0 : idx * 160) + flight);
      detail.items.forEach((it, idx) => claimRow(it.name, { kind: "item", name: it.name, img: it.src, color: it.color }, landInOf(idx)));
      const order = feedRef.current.filter((r) => !r.leaving).map((r) => r.key);
      detail.items.forEach((it, idx) => {
        const delay = detail.placed ? 0 : idx * 160;
        const landIn = landInOf(idx);
        later(() => landOnRow(it.name, it.qty, heldCount?.(it.name)), landIn);
        if (reduced) return;
        const end = feedIconPoint(Math.max(0, order.indexOf(it.name)));
        const sx = detail.placed ? detail.originX : detail.originX + (idx - (detail.items.length - 1) / 2) * 22;
        const lift = detail.lift ?? 120;
        // The item itself: pops up out of the spot, then arcs over into its row.
        created.push({
          id: nextIdRef.current++,
          kind: "item",
          isDust: false,
          startX: sx,
          startY: detail.originY,
          ctrlX: sx + (Math.random() - 0.5) * 40,
          ctrlY: Math.max(16, detail.originY - lift - Math.random() * 40),
          endX: end.x,
          endY: end.y,
          delayMs: delay,
          durationMs: flight,
          size: detail.size ?? 26,
          spinDeg: (Math.random() - 0.5) * 60,
          swirlAmp: 0,
          swirlTurns: 0,
          swirlPhase: 0,
          img: it.src,
        });
        // A short trail of gold grains swirling after it.
        for (let k = 0; k < 10; k += 1) {
          created.push({
            id: nextIdRef.current++,
            kind: "item",
            isDust: true,
            startX: sx + (Math.random() - 0.5) * 16,
            startY: detail.originY + (Math.random() - 0.5) * 10,
            ctrlX: sx + (Math.random() - 0.5) * 50,
            ctrlY: Math.max(16, detail.originY - lift + 10 - Math.random() * 50),
            endX: end.x + (Math.random() - 0.5) * 8,
            endY: end.y,
            delayMs: delay + 40 + k * 18,
            durationMs: flight - 60 + Math.random() * 140,
            size: 2 + Math.random() * 1.8,
            spinDeg: 0,
            swirlAmp: 6 + Math.random() * 10,
            swirlTurns: 0.8 + Math.random(),
            swirlPhase: Math.random() * Math.PI * 2,
          });
        }
      });
      if (!created.length) return;
      setParticles((prev) => [...prev.slice(-140), ...created]);
      const lastLand = created.reduce((m, c) => Math.max(m, c.delayMs + c.durationMs), 0);
      const ids = new Set(created.map((c) => c.id));
      later(() => setParticles((prev) => prev.filter((p) => !ids.has(p.id))), lastLand + 60);
    };

    const handleStats = (e: Event) => {
      const detail = (e as CustomEvent<StatBurstDetail>).detail;
      if (!detail) return;
      const reduced = prefersReducedMotion();
      // The numbers rise from what you tapped, one line each, kept on screen.
      const x = Math.min(window.innerWidth - 90, Math.max(90, detail.originX));
      const made: Floater[] = detail.stats.map((s, i) => {
        const tone = s.key === "level" ? KIND_STYLE.awe : KIND_STYLE[s.key];
        return {
          id: nextIdRef.current++,
          text: s.key === "level" ? s.label : `${s.amount > 0 ? "+" : "−"}${Math.abs(s.amount)} ${s.label}`,
          color: s.amount < 0 ? "#d9cfc0" : tone.color,
          glyph: s.key === "affection" && s.amount > 0 ? "♥" : undefined,
          x,
          // Just above the button (the origin is its centre), one pill per line.
          y: detail.originY - 52 - i * 32,
          delayMs: i * 140,
        };
      });
      setFloaters((prev) => [...prev.slice(-6), ...made]);
      const ids = new Set(made.map((f) => f.id));
      later(() => setFloaters((prev) => prev.filter((f) => !ids.has(f.id))), 1700 + made.length * 140);
      if (reduced) return;
      // Motes of each gain stream into her stat well when it is on screen.
      detail.stats.forEach((s, i) => {
        if (s.amount <= 0 || s.key === "level") return;
        const land = getLandingPoint(s.key);
        if (!land) return;
        const st = KIND_STYLE[s.key];
        later(() => {
          pour(s.key as RewardBurstKind, s.amount, detail.originX, detail.originY, land.x, land.y, false, 22);
          later(() => {
            if (land.el.isConnected) pulseElement(land.el, st.glow);
            ringAt(land.x, land.y, st.color, st.glow);
          }, FIRST_LAND_MS);
        }, 120 + i * 140);
      });
    };

    const handleGrade = (e: Event) => {
      const d = (e as CustomEvent<Omit<GradeCelebration, "id">>).detail;
      if (!d) return;
      const id = nextIdRef.current++;
      setCelebration({ ...d, id });
      later(() => setCelebration((c) => (c?.id === id ? null : c)), 2000);
    };
    window.addEventListener(GRADE_EVENT, handleGrade);
    window.addEventListener(RIPPLE_EVENT, handleRipple);
    window.addEventListener(ITEM_EVENT, handleItems);
    window.addEventListener(BURST_EVENT, handleBurst);
    window.addEventListener(STAT_EVENT, handleStats);
    return () => {
      window.removeEventListener(RIPPLE_EVENT, handleRipple);
      window.removeEventListener(BURST_EVENT, handleBurst);
      window.removeEventListener(ITEM_EVENT, handleItems);
      window.removeEventListener(STAT_EVENT, handleStats);
      window.removeEventListener(GRADE_EVENT, handleGrade);
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  if (particles.length === 0 && feed.length === 0 && ripples.length === 0 && floaters.length === 0 && !celebration) {
    return null;
  }

  // Row positions: index 0 is the lowest; rows glide when one is added or leaves.
  feedRows = feed.filter((r) => !r.leaving).length;
  const base = feed.length ? feedBase() : 0;
  let slot = 0;
  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            width: "34px",
            height: "34px",
            border: `2px solid ${r.ringColor}`,
            boxShadow: `0 0 10px ${r.glowColor}`,
          }}
          className="anim-tap-ripple fixed rounded-full"
        />
      ))}

      {particles.map((p) => (
        <FlyingParticleNode key={p.id} particle={p} />
      ))}

      {feed.map((row) => {
        const index = row.leaving ? -1 : slot++;
        const top = base - (Math.max(0, index) + 1) * ROW_H - Math.max(0, index) * ROW_GAP;
        const st = KIND_STYLE[row.kind];
        return (
          <div
            key={row.id}
            className="loot-row fixed flex items-center gap-2 rounded-full pl-1 pr-3"
            style={{
              left: FEED_LEFT,
              top: 0,
              maxWidth: FEED_W,
              height: ROW_H,
              transform: `translate3d(${row.leaving ? -10 : 0}px, ${top}px, 0)`,
              opacity: row.arriving || row.leaving ? 0 : 1,
              background: "linear-gradient(100deg, rgba(37,38,45,0.94), rgba(26,19,14,0.9))",
              boxShadow: row.color ? `0 0 0 1.5px ${row.color}, 0 0 12px -2px ${row.color}, 0 6px 16px -6px rgba(0,0,0,0.6)` : "0 0 0 1px rgba(216,173,76,0.45), 0 6px 16px -6px rgba(0,0,0,0.6)",
            }}
          >
            <span
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
              style={{ background: `radial-gradient(circle, ${st.glow.replace(/[\d.]+\)$/, "0.35)")} 0%, transparent 72%)` }}
            >
              {row.img ? (
                <img src={row.img} alt="" draggable={false} className="h-6 w-6 object-contain" />
              ) : (
                <ParticleIcon kind={row.kind} color={st.color} />
              )}
            </span>
            <span key={row.pulse} className="loot-count shrink-0 text-[13px] font-bold tabular-nums" style={{ color: "#f3cf7a" }}>
              +{formatNum(row.amount)}
            </span>
            <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold" style={{ color: row.color ? lighten(row.color) : "#f1eee6" }}>
              {row.name}
            </span>
            {row.total != null && (
              <span className="shrink-0 text-[11.5px] tabular-nums" style={{ color: "#cdb98f" }}>
                {formatNum(row.total)}
              </span>
            )}
          </div>
        );
      })}

      {celebration && (
        <div key={celebration.id} className="grade-cel fixed inset-0" style={{ ["--grade" as string]: celebration.color }}>
          <div className="grade-cel-veil absolute inset-0" />
          <div className="absolute inset-x-0 top-[24%] flex flex-col items-center">
            <div className="relative grid h-52 w-52 place-items-center">
              <span className="grade-cel-rays absolute inset-[-55%] rounded-full" />
              <span className="grade-cel-halo absolute inset-0 rounded-full" />
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className="grade-cel-spark absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full" style={{ ["--a" as string]: `${i * 30}deg`, animationDelay: `${120 + (i % 4) * 60}ms` }} />
              ))}
              <span
                className="grade-cel-item relative grid h-28 w-28 place-items-center overflow-hidden rounded-2xl"
                style={{ boxShadow: `0 0 0 2.5px ${celebration.color}, 0 0 28px 2px ${celebration.color}, 0 10px 24px -6px rgba(0,0,0,0.6)`, background: "#f6f0e2" }}
              >
                {celebration.src ? (
                  <img src={celebration.src} alt="" draggable={false} className="h-full w-full object-contain" />
                ) : (
                  <Sparkles className="h-14 w-14" style={{ color: celebration.color }} />
                )}
              </span>
            </div>
            <p
              className="grade-cel-text mt-2 rounded-full px-5 py-1.5 text-center"
              style={{ background: "linear-gradient(100deg, rgba(37,38,45,0.95), rgba(26,19,14,0.92))", boxShadow: `0 0 0 1.5px ${celebration.color}, 0 0 18px -2px ${celebration.color}` }}
            >
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: lighten(celebration.color) }}>
                {celebration.grade}
              </span>
              <span className="block font-heading text-[18px] font-bold leading-tight" style={{ color: "#f8f1e0" }}>
                {celebration.name}
              </span>
            </p>
          </div>
        </div>
      )}

      {floaters.map((f) => (
        <span
          key={f.id}
          className="stat-float fixed whitespace-nowrap rounded-full px-3 py-[3px] text-[14px] font-bold"
          style={{
            left: f.x,
            top: f.y,
            color: f.color,
            animationDelay: `${f.delayMs}ms`,
            background: "linear-gradient(100deg, rgba(37,38,45,0.92), rgba(26,19,14,0.88))",
            boxShadow: `0 0 0 1px ${f.color}66, 0 6px 14px -6px rgba(0,0,0,0.6)`,
          }}
        >
          {f.glyph && <span className="mr-1">{f.glyph}</span>}
          {f.text}
        </span>
      ))}
    </div>
  );
};
/** Position along the flight at raw time 0..1 (quadratic Bézier, eased: quick launch, pulled in at the end). */
function flightFrame(p: FlyingParticle, rawT: number) {
  // Ease-out launch blended into an ease-in pull: the mote leaps off the button, hangs, then is drawn in.
  const t = rawT < 0.35 ? 0.42 * (1 - Math.pow(1 - rawT / 0.35, 2)) : 0.42 + 0.58 * Math.pow((rawT - 0.35) / 0.65, 2);
  const inv = 1 - t;
  // The swirl: a circle around the path whose radius shrinks to nothing at the landing point.
  const orbit = p.swirlAmp * Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - t * 0.6);
  const ang = p.swirlPhase + Math.PI * 2 * p.swirlTurns * t;
  const x = inv * inv * p.startX + 2 * inv * t * p.ctrlX + t * t * p.endX + orbit * Math.cos(ang);
  const y = inv * inv * p.startY + 2 * inv * t * p.ctrlY + t * t * p.endY + orbit * Math.sin(ang) * 0.7;
  const scale = rawT < 0.15 ? 0.4 + (rawT / 0.15) * 0.85 : rawT > 0.82 ? 1.25 - ((rawT - 0.82) / 0.18) * 0.85 : 1.25 - (rawT - 0.15) * 0.2;
  const opacity = rawT < 0.08 ? rawT / 0.08 : rawT > 0.9 ? Math.max(0, (1 - rawT) / 0.1) : 1;
  return {
    transform: `translate3d(${(x - p.size / 2).toFixed(1)}px, ${(y - p.size / 2).toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${(p.spinDeg * t).toFixed(1)}deg)`,
    opacity,
  };
}

/**
 * One flying icon or mote. The whole flight is handed to the browser as a Web Animation of
 * transform + opacity only, so it runs on the compositor and stays smooth even while the game
 * re-renders every second (the old per-particle JavaScript loop stuttered on every tick).
 */
const FlyingParticleNode: React.FC<{ particle: FlyingParticle }> = ({ particle }) => {
  const ref = useRef<HTMLDivElement>(null);
  const st = KIND_STYLE[particle.kind];

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof node.animate !== "function") return;
    const STEPS = 32; // enough keyframes for the swirl to stay round
    const frames: Keyframe[] = Array.from({ length: STEPS + 1 }, (_, i) => ({ ...flightFrame(particle, i / STEPS), offset: i / STEPS }));
    const anim = node.animate(frames, { duration: particle.durationMs, delay: particle.delayMs, easing: "linear", fill: "both" });
    return () => anim.cancel();
  }, [particle]);

  return (
    <div
      ref={ref}
      style={{
        width: particle.size,
        height: particle.size,
        opacity: 0,
        willChange: "transform, opacity",
      }}
      className="fixed left-0 top-0 flex items-center justify-center"
    >
      {particle.isDust ? (
        <span
          className="block rounded-full"
          style={
            particle.size < 3.5
              ? { width: particle.size, height: particle.size, background: `radial-gradient(circle, ${st.dust} 0%, ${st.color} 70%)`, boxShadow: `0 0 4px ${st.glow}` }
              : {
                  width: particle.size,
                  height: particle.size,
                  background: `radial-gradient(circle, #fffdf5 12%, ${st.dust} 58%, transparent 100%)`,
                  boxShadow: `0 0 8px ${st.glow}`,
                }
          }
        />
      ) : (
        <>
          {/* Static glow (painted once) instead of an animated drop-shadow filter. */}
          <span
            className="absolute -inset-1.5 rounded-full"
            style={{ background: `radial-gradient(circle, ${st.glow} 0%, transparent 70%)` }}
          />
          {particle.img ? (
            <img src={particle.img} alt="" draggable={false} className="relative h-full w-full object-contain" />
          ) : (
            <ParticleIcon kind={particle.kind} color={st.color} />
          )}
        </>
      )}
    </div>
  );
};

const ParticleIcon: React.FC<{ kind: RewardBurstKind; color: string }> = ({ kind, color }) => {
  const Icon = kind === "stones" ? Gem : kind === "qi" ? Flame : kind === "insight" || kind === "awe" ? Sparkles : kind === "affection" ? Heart : kind === "trust" ? Shield : Leaf;
  return <Icon className="relative h-3 w-3" style={{ color }} />;
};

/**
 * Smoothly counts up an integer display when discrete reward jumps occur
 * (small 1s idle ticks update immediately without lag).
 */
export function useAnimatedNumber(target: number, durationMs = 460, kind?: RewardBurstKind): number {
  const [display, setDisplay] = useState(target);
  const displayRef = useRef(target);
  const rafRef = useRef(0);

  useEffect(() => {
    const from = displayRef.current;
    const diff = target - from;
    // A counter tied to a reward kind only counts up when a reward is flying to it; the idle tick's
    // steady gains update at once (counting every second kept the screen re-rendering ~30 times a second,
    // all the time: the phone ran warm). Other counters still count steps of 3 or more.
    const inFlight = Boolean(kind && diff > 0 && msUntilRewardLands(kind) > 0);
    if (kind ? !inFlight : Math.abs(diff) < 3) {
      displayRef.current = target;
      setDisplay(target);
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      displayRef.current = target;
      setDisplay(target);
      return;
    }

    // When a reward is flying to this counter, start counting as it lands (not before it leaves).
    const start = performance.now() + Math.max(120, kind && diff > 0 ? msUntilRewardLands(kind) : 0);
    const step = (now: number) => {
      const elapsed = now - start;
      if (elapsed < 0) {
        rafRef.current = requestAnimationFrame(step);
        return;
      }
      const p = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      const nextVal = Math.round(from + diff * eased);
      displayRef.current = nextVal;
      setDisplay(nextVal);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        displayRef.current = target;
        setDisplay(target);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, durationMs, kind]);

  return display;
}

/** It takes no props and runs on its own events, so the game's tick never needs to render it again. */
export const RewardFlyOverlay = React.memo(RewardFlyOverlayInner);
