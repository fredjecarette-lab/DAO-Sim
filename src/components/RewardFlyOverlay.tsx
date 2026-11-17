import React, { useEffect, useRef, useState } from "react";
import { Flame, Gem, Leaf, Sparkles } from "lucide-react";

export type RewardBurstKind = "stones" | "qi" | "insight" | "herbs";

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
}

interface TopLeftRewardEntry {
  kind: RewardBurstKind;
  amount: number;
  customLabel?: string;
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
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const resolvedOrigin = explicitOrigin ?? captureRewardOrigin();
  const originX = resolvedOrigin ? resolvedOrigin.x : window.innerWidth * 0.5;
  const originY = resolvedOrigin ? resolvedOrigin.y : window.innerHeight * 0.55;

  window.dispatchEvent(
    new CustomEvent<BurstDetail>(BURST_EVENT, {
      detail: { kind, amount, label, originX, originY },
    })
  );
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
  el.classList.remove("anim-counter-pop");
  void el.offsetWidth;
  el.classList.add("anim-counter-pop");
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
};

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

      const targetRect = getTargetRect(detail.kind);
      const endX = targetRect
        ? targetRect.left + targetRect.width / 2
        : window.innerWidth - 96;
      const endY = targetRect ? targetRect.top + targetRect.height / 2 : 28;
      const startX = detail.originX ?? window.innerWidth * 0.5;
      const startY = detail.originY ?? window.innerHeight * 0.55;

      // Unhurried, luminous particle stream (3-5 icons + 3-5 soft spirit motes)
      const iconCount = Math.min(
        5,
        Math.max(3, Math.ceil(Math.log10(detail.amount + 10) * 1.6))
      );
      const dustCount = iconCount;
      const created: FlyingParticle[] = [];

      for (let i = 0; i < iconCount + dustCount; i += 1) {
        const isDust = i >= iconCount;
        const spreadX = (Math.random() - 0.5) * (isDust ? 76 : 58);
        const spreadY = (Math.random() - 0.5) * 44 - 36;
        const midX = (startX + endX) / 2 + spreadX;
        const midY = Math.min(startY, endY) - 28 + spreadY;

        created.push({
          id: nextIdRef.current++,
          kind: detail.kind,
          isDust,
          startX: startX + (Math.random() - 0.5) * 18,
          startY: startY + (Math.random() - 0.5) * 12,
          ctrlX: midX,
          ctrlY: Math.max(16, midY),
          endX: endX + (Math.random() - 0.5) * 8,
          endY: endY + (Math.random() - 0.5) * 5,
          delayMs: isDust ? 40 + Math.random() * 180 : i * 65,
          durationMs: isDust ? 860 + Math.random() * 220 : 880 + (i % 3) * 75,
          size: isDust ? 6 + Math.random() * 3 : 16,
          spinDeg: (Math.random() - 0.5) * 140,
        });
      }

      setParticles((prev) => [...prev.slice(-40), ...created]);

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

      // Pulse the target counter when the particles arrive
      const impactDelay = 820;
      const impactTimer = window.setTimeout(() => {
        pulseTargetElement(detail.kind);
      }, impactDelay);

      const cleanupTimer = window.setTimeout(() => {
        const ids = new Set(created.map((c) => c.id));
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 1400);

      timersRef.current.push(impactTimer, cleanupTimer);
    };

    window.addEventListener(RIPPLE_EVENT, handleRipple);
    window.addEventListener(BURST_EVENT, handleBurst);
    return () => {
      window.removeEventListener(RIPPLE_EVENT, handleRipple);
      window.removeEventListener(BURST_EVENT, handleBurst);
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
          className="fixed flex items-center gap-1.5 rounded-xl border border-[#c9b99c] bg-[#faf5ea]/95 px-2.5 py-1 shadow-md backdrop-blur-sm transition-all duration-200"
        >
          {hudEntries.map((entry) => {
            const st = KIND_STYLE[entry.kind];
            return (
              <div
                key={`${entry.kind}-${entry.pulseKey}`}
                className={`anim-counter-pop flex items-center gap-1 rounded-lg border px-2 py-0.5 font-mono text-xs font-bold tabular-nums shadow-xs ${st.chipCls}`}
              >
                {entry.kind === "stones" ? (
                  <Gem className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                ) : entry.kind === "qi" ? (
                  <Flame className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                ) : entry.kind === "insight" ? (
                  <Sparkles className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                ) : (
                  <Leaf className="h-3.5 w-3.5 shrink-0" style={{ color: st.color }} />
                )}
                <span>
                  {entry.customLabel ?? `+${entry.amount.toLocaleString()} ${st.unit}`}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const FlyingParticleNode: React.FC<{ particle: FlyingParticle }> = ({ particle }) => {
  const ref = useRef<HTMLDivElement>(null);
  const st = KIND_STYLE[particle.kind];

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let rafId = 0;
    const startAt = performance.now() + particle.delayMs;

    const tick = (now: number) => {
      const elapsed = now - startAt;
      if (elapsed < 0) {
        node.style.opacity = "0";
        rafId = requestAnimationFrame(tick);
        return;
      }

      const rawT = Math.min(1, elapsed / particle.durationMs);
      const t =
        rawT < 0.5
          ? 2 * rawT * rawT
          : 1 - Math.pow(-2 * rawT + 2, 2) / 2;

      const inv = 1 - t;
      const x =
        inv * inv * particle.startX +
        2 * inv * t * particle.ctrlX +
        t * t * particle.endX;
      const y =
        inv * inv * particle.startY +
        2 * inv * t * particle.ctrlY +
        t * t * particle.endY;

      const scale =
        rawT < 0.2
          ? 0.5 + (rawT / 0.2) * 0.7
          : rawT > 0.85
          ? 1.15 - ((rawT - 0.85) / 0.15) * 0.65
          : 1.15;
      const opacity = rawT > 0.88 ? Math.max(0, (1 - rawT) / 0.12) : 1;
      const rot = particle.spinDeg * t;

      node.style.opacity = String(opacity);
      node.style.transform = `translate3d(${x - particle.size / 2}px, ${
        y - particle.size / 2
      }px, 0) scale(${scale}) rotate(${rot}deg)`;

      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [particle]);

  return (
    <div
      ref={ref}
      style={{
        width: particle.size,
        height: particle.size,
        opacity: 0,
        willChange: "transform, opacity",
        filter: `drop-shadow(0 0 6px ${st.glow})`,
      }}
      className="fixed left-0 top-0 flex items-center justify-center"
    >
      {particle.isDust ? (
        <span
          className="block rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            background: `radial-gradient(circle, #fffdf5 12%, ${st.dust} 58%, transparent 100%)`,
            boxShadow: `0 0 8px ${st.glow}`,
          }}
        />
      ) : particle.kind === "stones" ? (
        <Gem className="h-4 w-4" style={{ color: st.color }} />
      ) : particle.kind === "qi" ? (
        <Flame className="h-4 w-4" style={{ color: st.color }} />
      ) : particle.kind === "insight" ? (
        <Sparkles className="h-4 w-4" style={{ color: st.color }} />
      ) : (
        <Leaf className="h-4 w-4" style={{ color: st.color }} />
      )}
    </div>
  );
};

/**
 * Smoothly counts up an integer display when discrete reward jumps occur
 * (small 1s idle ticks update immediately without lag).
 */
export function useAnimatedNumber(target: number, durationMs = 460): number {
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

    const start = performance.now() + 180;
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
  }, [target, durationMs]);

  return display;
}
