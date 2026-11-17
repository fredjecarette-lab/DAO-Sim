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

interface ArrivalFloat {
  id: number;
  kind: RewardBurstKind;
  text: string;
  x: number;
  y: number;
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
 * Fires a mobile-style mystical spirit-mote + icon burst flying from the clicked
 * button toward the matching top counter (`stones`, `qi`, `insight`, or `herbs`).
 */
export function emitRewardBurst(
  kind: RewardBurstKind,
  amount: number,
  label?: string
): void {
  if (typeof window === "undefined" || amount <= 0) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const recentPointer = Date.now() - lastPointer.ts < 3500;
  const originX = recentPointer ? lastPointer.x : window.innerWidth * 0.5;
  const originY = recentPointer ? lastPointer.y : window.innerHeight * 0.55;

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
  { color: string; glow: string; dust: string; text: string }
> = {
  stones: {
    color: "#f2c152",
    glow: "rgba(232, 185, 84, 0.88)",
    dust: "#ffebb5",
    text: "text-[#8a570b] bg-[#fff8e6] border-[#d8ad4c]",
  },
  qi: {
    color: "#36c993",
    glow: "rgba(54, 201, 147, 0.88)",
    dust: "#a7f5d6",
    text: "text-[#145c42] bg-[#e9f9f2] border-[#66bfa0]",
  },
  insight: {
    color: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.9)",
    dust: "#e4dcff",
    text: "text-[#492f75] bg-[#f4effe] border-[#bfa8f5]",
  },
  herbs: {
    color: "#43b579",
    glow: "rgba(67, 181, 121, 0.88)",
    dust: "#b8f2d0",
    text: "text-[#145c42] bg-[#e9f9f2] border-[#78c599]",
  },
};

export const RewardFlyOverlay: React.FC = () => {
  const [particles, setParticles] = useState<FlyingParticle[]>([]);
  const [floats, setFloats] = useState<ArrivalFloat[]>([]);
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);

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
      }, 420);
      timersRef.current.push(clearRipple);
    };

    const handleBurst = (e: Event) => {
      const detail = (e as CustomEvent<BurstDetail>).detail;
      if (!detail) return;
      const targetRect = getTargetRect(detail.kind);
      const endX = targetRect
        ? targetRect.left + targetRect.width / 2
        : window.innerWidth - 96;
      const endY = targetRect ? targetRect.top + targetRect.height / 2 : 28;
      const startX = detail.originX ?? window.innerWidth * 0.5;
      const startY = detail.originY ?? window.innerHeight * 0.55;

      const iconCount = Math.min(
        8,
        Math.max(4, Math.ceil(Math.log10(detail.amount + 10) * 2.4))
      );
      const dustCount = iconCount + 6;
      const created: FlyingParticle[] = [];

      for (let i = 0; i < iconCount + dustCount; i += 1) {
        const isDust = i >= iconCount;
        const spreadX = (Math.random() - 0.5) * (isDust ? 150 : 110);
        const spreadY = (Math.random() - 0.5) * 70 - 60;
        const midX = (startX + endX) / 2 + spreadX;
        const midY = Math.min(startY, endY) - 40 + spreadY;

        created.push({
          id: nextIdRef.current++,
          kind: detail.kind,
          isDust,
          startX: startX + (Math.random() - 0.5) * 24,
          startY: startY + (Math.random() - 0.5) * 16,
          ctrlX: midX,
          ctrlY: Math.max(16, midY),
          endX: endX + (Math.random() - 0.5) * 10,
          endY: endY + (Math.random() - 0.5) * 6,
          delayMs: isDust ? Math.random() * 200 : i * 48,
          durationMs: isDust ? 520 + Math.random() * 220 : 540 + (i % 3) * 55,
          size: isDust ? 6 + Math.random() * 4 : 17,
          spinDeg: (Math.random() - 0.5) * 200,
        });
      }

      setParticles((prev) => [...prev.slice(-60), ...created]);

      const impactDelay = 480;
      const impactTimer = window.setTimeout(() => {
        pulseTargetElement(detail.kind);
        const floatId = nextIdRef.current++;
        const label =
          detail.label ??
          `+${Math.round(detail.amount).toLocaleString()}${
            detail.kind === "qi"
              ? " Qi"
              : detail.kind === "insight"
              ? " Insight"
              : detail.kind === "herbs"
              ? " Herbs"
              : ""
          }`;
        setFloats((prev) => [
          ...prev.slice(-6),
          { id: floatId, kind: detail.kind, text: label, x: endX, y: endY + 14 },
        ]);
        const clearFloatTimer = window.setTimeout(() => {
          setFloats((prev) => prev.filter((f) => f.id !== floatId));
        }, 900);
        timersRef.current.push(clearFloatTimer);
      }, impactDelay);

      const cleanupTimer = window.setTimeout(() => {
        const ids = new Set(created.map((c) => c.id));
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 1050);

      timersRef.current.push(impactTimer, cleanupTimer);
    };

    window.addEventListener(RIPPLE_EVENT, handleRipple);
    window.addEventListener(BURST_EVENT, handleBurst);
    return () => {
      window.removeEventListener(RIPPLE_EVENT, handleRipple);
      window.removeEventListener(BURST_EVENT, handleBurst);
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  if (particles.length === 0 && floats.length === 0 && ripples.length === 0) {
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

      {/* Flying Spirit-Motes & Icons */}
      {particles.map((p) => (
        <FlyingParticleNode key={p.id} particle={p} />
      ))}

      {/* Arrival Callouts */}
      {floats.map((f) => {
        const st = KIND_STYLE[f.kind];
        return (
          <div
            key={f.id}
            style={{ left: `${f.x}px`, top: `${f.y}px` }}
            className={`anim-reward-arrival-float fixed -translate-x-1/2 whitespace-nowrap rounded-lg border px-2 py-0.5 font-mono text-[11px] font-bold shadow-md ${st.text}`}
          >
            {f.text}
          </div>
        );
      })}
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
