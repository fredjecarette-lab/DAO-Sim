import React, { useEffect, useRef, useState } from "react";
import { Flame, Gem, Leaf, Sparkles } from "lucide-react";

export type RewardBurstKind = "stones" | "qi" | "insight" | "herbs" | "item";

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

interface TopLeftRewardEntry {
  kind: RewardBurstKind;
  amount: number;
  customLabel?: string;
  /** For items: the item's name and its illustration. */
  itemName?: string;
  img?: string;
  updatedAt: number;
  pulseKey: number;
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

/**
 * Where a reward lands. Qi flows into the green Qi bar under the top bar, at the edge of its fill
 * (where your Qi actually is), not the middle of a screen-wide line; stones land on the gem counter.
 */
function getLandingPoint(kind: RewardBurstKind): { x: number; y: number; alongBar: boolean } | null {
  if (kind === "qi") {
    const bar = document.querySelector('[data-reward-target="qi"]');
    const fill = bar?.querySelector("[data-qi-fill]");
    if (bar && fill) {
      const b = bar.getBoundingClientRect();
      const f = fill.getBoundingClientRect();
      if (b.width > 0) {
        const edge = Math.min(b.right - 10, Math.max(b.left + 18, f.right));
        return { x: edge, y: b.top + b.height / 2, alongBar: true };
      }
    }
  }
  const rect = getTargetRect(kind);
  return rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, alongBar: false } : null;
}

function getTargetRect(kind: RewardBurstKind): DOMRect | null {
  const selectorOrder =
    kind === "stones"
      ? ['[data-reward-target="stones"]']
      : kind === "qi"
      ? ['[data-reward-target="qi"]', '[data-reward-target="stones"]']
      : kind === "insight"
      ? ['[data-reward-target="insight"]', '[data-reward-target="stones"]']
      : ['[data-reward-target="herbs"]', '[data-reward-target="stones"]'];

  for (const sel of selectorOrder) {
    const el = document.querySelector(sel);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) return rect;
    }
  }
  return null;
}

function getTopLeftSlotPosition(): { left: number; top: number } {
  if (typeof window === "undefined") return { left: 220, top: 8 };
  const slotEl = document.getElementById("reward-hud-slot");
  if (slotEl) {
    const rect = slotEl.getBoundingClientRect();
    if (rect.left > 0) {
      return {
        left: Math.round(rect.left),
        top: Math.max(7, Math.round(rect.top + (rect.height - 34) / 2)),
      };
    }
  }
  return {
    left: window.innerWidth < 640 ? 112 : 245,
    top: 9,
  };
}

function pulseTargetElement(kind: RewardBurstKind) {
  const sel =
    kind === "qi" && document.querySelector('[data-reward-target="qi"]')
      ? '[data-reward-target="qi"]'
      : kind === "insight" && document.querySelector('[data-reward-target="insight"]')
      ? '[data-reward-target="insight"]'
      : '[data-reward-target="stones"]';
  const el = document.querySelector(sel);
  if (!(el instanceof HTMLElement)) return;
  // The Qi bar: a glint runs through the filled part. Counters: a pop with a soft glow.
  const cls = sel.includes('"qi"') ? "anim-qibar-surge" : "anim-counter-pop";
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  if (cls === "anim-counter-pop") {
    el.classList.remove("anim-counter-glow");
    void el.offsetWidth;
    el.classList.add("anim-counter-glow");
  }
}

const KIND_STYLE: Record<
  RewardBurstKind,
  { color: string; glow: string; dust: string; chipCls: string; unit: string }
> = {
  stones: {
    color: "#f2c152",
    glow: "rgba(232, 185, 84, 0.88)",
    dust: "#ffebb5",
    chipCls: "text-[#8a570b] bg-[#fff8e6] border-[#d8ad4c]",
    unit: "Stones",
  },
  qi: {
    color: "#36c993",
    glow: "rgba(54, 201, 147, 0.88)",
    dust: "#a7f5d6",
    chipCls: "text-[#145c42] bg-[#e9f9f2] border-[#66bfa0]",
    unit: "Qi",
  },
  insight: {
    color: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.9)",
    dust: "#e4dcff",
    chipCls: "text-[#492f75] bg-[#f4effe] border-[#bfa8f5]",
    unit: "Insight",
  },
  herbs: {
    color: "#43b579",
    glow: "rgba(67, 181, 121, 0.88)",
    dust: "#b8f2d0",
    chipCls: "text-[#145c42] bg-[#e9f9f2] border-[#78c599]",
    unit: "Herbs",
  },
  item: {
    color: "#e2b85c",
    glow: "rgba(232, 185, 84, 0.75)",
    dust: "#ffebb5",
    chipCls: "text-[#5c4413] bg-[#fff8e6] border-[#d8ad4c]",
    unit: "",
  },
};

const ITEM_EVENT = "dao:item-burst";
interface ItemBurstDetail {
  items: { src?: string; name: string; qty: number }[];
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
 * illustration, and arc up to the reward box with a trail of gold grains; the box lists what came in.
 */
export function emitItemBurst(
  items: ItemBurstDetail["items"],
  origin: { x: number; y: number },
  opts: { lift?: number; size?: number; placed?: boolean } = {}
): void {
  if (typeof window === "undefined" || items.length === 0 || prefersReducedMotion()) return;
  window.dispatchEvent(new CustomEvent<ItemBurstDetail>(ITEM_EVENT, { detail: { items: items.slice(0, 4), originX: origin.x, originY: origin.y, ...opts } }));
}

export const RewardFlyOverlay: React.FC = () => {
  const [particles, setParticles] = useState<FlyingParticle[]>([]);
  const [hudEntries, setHudEntries] = useState<TopLeftRewardEntry[]>([]);
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const [hudPos, setHudPos] = useState<{ left: number; top: number }>({ left: 240, top: 9 });
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);
  const entryTimersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    ensurePointerTracker();

    const handleRipple = (e: Event) => {
      const detail = (
        e as CustomEvent<{ x: number; y: number; ringColor: string; glowColor: string }>
      ).detail;
      if (!detail) return;
      const id = nextIdRef.current++;
      setRipples((prev) => [
        ...prev.slice(-7),
        {
          id,
          x: detail.x,
          y: detail.y,
          ringColor: detail.ringColor,
          glowColor: detail.glowColor,
        },
      ]);
      const clearRipple = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 480);
      timersRef.current.push(clearRipple);
    };

    const handleBurst = (e: Event) => {
      const detail = (e as CustomEvent<BurstDetail>).detail;
      if (!detail) return;
      setHudPos(getTopLeftSlotPosition());

      const land = getLandingPoint(detail.kind);
      const endX = land ? land.x : window.innerWidth - 96;
      const endY = land ? land.y : 28;
      const startX = detail.originX ?? window.innerWidth * 0.5;
      const startY = detail.originY ?? window.innerHeight * 0.55;

      // Grains of light like sand, mostly tiny with a few bigger motes, swirling as they pour into the
      // bar (Qi) or the counter (stones, with a few small gem icons carried in the swirl).
      const stream = detail.kind === "qi";
      const scaleCount = Math.log10(detail.amount + 10);
      const iconCount = stream ? 0 : Math.min(3, Math.max(2, Math.ceil(scaleCount)));
      const dustCount = Math.min(60, Math.max(40, Math.ceil(scaleCount * 14)));
      const created: FlyingParticle[] = [];

      // One shared arc (bowing out to the side, then up into the target), so the grains flow as a
      // ribbon of light with the swirl around it, not a scattered cloud.
      const bow = (startX > endX ? 1 : -1) * Math.min(90, 40 + Math.abs(startY - endY) * 0.12);
      const arcX = (startX + endX) / 2 + bow;
      const arcY = Math.min(startY, endY) + Math.abs(startY - endY) * 0.25;
      for (let i = 0; i < iconCount + dustCount; i += 1) {
        const isDust = i >= iconCount;
        const k = isDust ? i - iconCount : i;
        const midX = arcX + (Math.random() - 0.5) * 22;
        const midY = arcY + (Math.random() - 0.5) * 22;
        // Along the bar the grains are absorbed just behind the edge of the fill.
        const landX = land?.alongBar ? endX - Math.random() * 34 : endX + (Math.random() - 0.5) * 6;
        const big = isDust && Math.random() < 0.16;

        created.push({
          id: nextIdRef.current++,
          kind: detail.kind,
          isDust,
          startX: startX + (Math.random() - 0.5) * 30,
          startY: startY + (Math.random() - 0.5) * 20,
          ctrlX: midX,
          ctrlY: Math.max(16, midY),
          endX: landX,
          endY: endY + (land?.alongBar ? 0 : (Math.random() - 0.5) * 4),
          delayMs: isDust ? k * 13 + Math.random() * 30 : i * 110,
          durationMs: isDust ? ICON_FLIGHT_MS + Math.random() * 160 : ICON_FLIGHT_MS + 80,
          size: isDust ? (big ? 4.5 + Math.random() * 2 : 2 + Math.random() * 1.5) : 12,
          spinDeg: (Math.random() - 0.5) * 220,
          swirlAmp: isDust ? 8 + Math.random() * 18 : 6 + Math.random() * 6,
          swirlTurns: 0.8 + Math.random() * 1.4,
          swirlPhase: Math.random() * Math.PI * 2,
        });
      }

      setParticles((prev) => [...prev.slice(-120), ...created]);

      // Update the single clear Top-Left Numeric Reward Box (accumulating same-kind gains smoothly)
      const nowTs = Date.now();
      const pulseKey = nextIdRef.current++;
      setHudEntries((prev) => {
        const existing = prev.find((item) => item.kind === detail.kind);
        if (existing) {
          return prev.map((item) =>
            item.kind === detail.kind
              ? {
                  ...item,
                  amount: item.amount + Math.round(detail.amount),
                  customLabel: detail.label,
                  updatedAt: nowTs,
                  pulseKey,
                }
              : item
          );
        }
        return [
          ...prev.slice(-2),
          {
            kind: detail.kind,
            amount: Math.round(detail.amount),
            customLabel: detail.label,
            updatedAt: nowTs,
            pulseKey,
          },
        ];
      });

      if (entryTimersRef.current[detail.kind]) {
        window.clearTimeout(entryTimersRef.current[detail.kind]);
      }
      entryTimersRef.current[detail.kind] = window.setTimeout(() => {
        setHudEntries((prev) => prev.filter((item) => item.kind !== detail.kind));
        delete entryTimersRef.current[detail.kind];
      }, 1550);

      // Pulse the counter (or run a glint through the Qi bar) the moment the first one lands, with a
      // small ring where it lands; the counter starts ticking then too.
      const st = KIND_STYLE[detail.kind];
      const impactTimer = window.setTimeout(() => {
        pulseTargetElement(detail.kind);
        const id = nextIdRef.current++;
        setRipples((prev) => [...prev.slice(-7), { id, x: endX, y: endY, ringColor: st.color, glowColor: st.glow }]);
        timersRef.current.push(window.setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 480));
      }, FIRST_LAND_MS);

      const lastLand = created.reduce((m, c) => Math.max(m, c.delayMs + c.durationMs), 0);
      const cleanupTimer = window.setTimeout(() => {
        const ids = new Set(created.map((c) => c.id));
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, lastLand + 60);

      timersRef.current.push(impactTimer, cleanupTimer);
    };

    window.addEventListener(RIPPLE_EVENT, handleRipple);
    const handleItems = (e: Event) => {
      const detail = (e as CustomEvent<ItemBurstDetail>).detail;
      if (!detail) return;
      const hud = getTopLeftSlotPosition();
      setHudPos(hud);
      const endX = hud.left + 56;
      const endY = hud.top + 17;
      const created: FlyingParticle[] = [];
      detail.items.forEach((it, idx) => {
        const delay = detail.placed ? 0 : idx * 160;
        const sx = detail.placed ? detail.originX : detail.originX + (idx - (detail.items.length - 1) / 2) * 22;
        const lift = detail.lift ?? 120;
        // The item itself: pops up out of the spot, then arcs over to the reward box.
        created.push({
          id: nextIdRef.current++,
          kind: "item",
          isDust: false,
          startX: sx,
          startY: detail.originY,
          ctrlX: sx + (Math.random() - 0.5) * 40,
          ctrlY: Math.max(16, detail.originY - lift - Math.random() * 40),
          endX,
          endY,
          delayMs: delay,
          durationMs: ICON_FLIGHT_MS + 260,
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
            endX: endX + (Math.random() - 0.5) * 8,
            endY,
            delayMs: delay + 40 + k * 18,
            durationMs: ICON_FLIGHT_MS + 200 + Math.random() * 140,
            size: 2 + Math.random() * 1.8,
            spinDeg: 0,
            swirlAmp: 6 + Math.random() * 10,
            swirlTurns: 0.8 + Math.random(),
            swirlPhase: Math.random() * Math.PI * 2,
          });
        }
      });
      setParticles((prev) => [...prev.slice(-120), ...created]);
      // The reward box: one chip per item (accumulating while the box is up).
      const nowTs = Date.now();
      window.setTimeout(() => {
        setHudEntries((prev) => {
          let next = [...prev];
          for (const it of detail.items) {
            const pulseKey = nextIdRef.current++;
            const ex = next.find((x) => x.kind === "item" && x.itemName === it.name);
            next = ex
              ? next.map((x) => (x === ex ? { ...x, amount: x.amount + it.qty, updatedAt: nowTs, pulseKey } : x))
              : [...next, { kind: "item" as const, amount: it.qty, itemName: it.name, img: it.src, updatedAt: nowTs, pulseKey }];
          }
          return next.slice(-3);
        });
        if (entryTimersRef.current.item) window.clearTimeout(entryTimersRef.current.item);
        entryTimersRef.current.item = window.setTimeout(() => {
          setHudEntries((prev) => prev.filter((x) => x.kind !== "item"));
          delete entryTimersRef.current.item;
        }, 1900);
      }, ICON_FLIGHT_MS + 200);
      const lastLand = created.reduce((m, c) => Math.max(m, c.delayMs + c.durationMs), 0);
      const ids = new Set(created.map((c) => c.id));
      timersRef.current.push(window.setTimeout(() => setParticles((prev) => prev.filter((p) => !ids.has(p.id))), lastLand + 60));
    };

    window.addEventListener(ITEM_EVENT, handleItems);
    window.addEventListener(BURST_EVENT, handleBurst);
    return () => {
      window.removeEventListener(RIPPLE_EVENT, handleRipple);
      window.removeEventListener(BURST_EVENT, handleBurst);
      window.removeEventListener(ITEM_EVENT, handleItems);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      Object.values(entryTimersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  if (particles.length === 0 && hudEntries.length === 0 && ripples.length === 0) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      aria-hidden="true"
    >
      {/* Tactile Qi Tap Ripples */}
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

      {/* Flying Spirit-Motes & Icons (uncluttered canvas!) */}
      {particles.map((p) => (
        <FlyingParticleNode key={p.id} particle={p} />
      ))}

      {/* Single Clear Top-Left Numeric Reward Box (between App Name and Qi counter) */}
      {hudEntries.length > 0 && (
        <div
          style={{ left: `${hudPos.left}px`, top: `${hudPos.top}px` }}
          className="fixed flex items-center gap-1.5 rounded-xl border border-[#c4c0b7] bg-[#fbfaf6]/97 px-2.5 py-1 shadow-md transition-opacity duration-150"
        >
          {hudEntries.map((entry) => {
            const st = KIND_STYLE[entry.kind];
            return (
              <div
                key={`${entry.kind}-${entry.pulseKey}`}
                className={`anim-counter-pop flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs font-bold tabular-nums shadow-xs ${st.chipCls}`}
              >
                {entry.kind === "item" ? (
                  entry.img ? (
                    <img src={entry.img} alt="" className="h-4 w-4 shrink-0 object-contain" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                  )
                ) : entry.kind === "stones" ? (
                  <Gem className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                ) : entry.kind === "qi" ? (
                  <Flame className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                ) : entry.kind === "insight" ? (
                  <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                ) : (
                  <Leaf className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                )}
                <span>
                  {entry.kind === "item"
                    ? `+${entry.amount.toLocaleString()} ${entry.itemName ?? ""}`
                    : entry.customLabel ?? `+${entry.amount.toLocaleString()} ${st.unit}`}
                </span>
              </div>
            );
          })}
        </div>
      )}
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
  const Icon = kind === "stones" ? Gem : kind === "qi" ? Flame : kind === "insight" ? Sparkles : Leaf;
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
    if (Math.abs(diff) < 3) {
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
