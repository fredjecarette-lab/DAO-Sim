// Shared effects for the work scenes (gathering: GatherStage, crafting: CraftStage): bits thrown by a blow
// that fall and bounce, spark streaks, motes, drops and dust, rings on water, a drifting leaf, the arc of a
// swing, and the yield breaking out of the spot to land, glint and fly into the loot feed. Each makes its
// own short-lived element in the scene's fx layer and animates it with the Web Animations API.

import { emitItemBurst } from "../RewardFlyOverlay";
import { windowOpen } from "../../utils/windowNav";

export function play(el: Element | null | undefined, frames: Keyframe[], opts: KeyframeAnimationOptions) {
  if (!el || typeof (el as HTMLElement).animate !== "function") return null;
  return (el as HTMLElement).animate(frames, opts);
}

/** A box relative to the scene. */
export function boxIn(el: Element | null | undefined, world: HTMLElement | null) {
  if (!el || !world) return { x: 0, y: 0, w: 0, h: 0 };
  const a = el.getBoundingClientRect();
  const b = world.getBoundingClientRect();
  return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
}

export function spawn(fx: HTMLDivElement | null, className: string, x: number, y: number, style?: Partial<CSSStyleDeclaration>) {
  if (!fx || document.hidden) return null;
  while (fx.childElementCount > 60) fx.firstElementChild?.remove();
  const el = document.createElement("span");
  el.className = className;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  if (style) Object.assign(el.style, style);
  fx.appendChild(el);
  return el;
}
export const removeOnEnd = (a: Animation | null, el: Element) => {
  if (!a) return el.remove();
  a.onfinish = () => el.remove();
  a.oncancel = () => el.remove();
};

/** Bits thrown from a blow that fall under gravity and bounce once on the ground (stone chips, wood chips). */
export function debris(fx: HTMLDivElement | null, x: number, y: number, groundY: number, colours: string[], n: number, dir: -1 | 1, kind: "stone" | "wood") {
  for (let i = 0; i < n; i++) {
    const s = kind === "stone" ? 3 + Math.random() * 4 : 2.5 + Math.random() * 2.5;
    const el = spawn(fx, `gs-chip gs-chip-${kind}`, x, y, {
      width: `${kind === "wood" ? s * 2 : s}px`,
      height: `${s}px`,
      background: colours[i % colours.length],
    });
    if (!el) return;
    const vx = dir * (14 + Math.random() * 38);
    const up = 18 + Math.random() * 26;
    const fall = Math.max(4, groundY - y);
    const spin = (Math.random() - 0.5) * 540;
    const a = el.animate(
      [
        { transform: "translate3d(0, 0, 0) rotate(0deg)", opacity: 1, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
        { transform: `translate3d(${vx * 0.45}px, ${-up}px, 0) rotate(${spin * 0.4}deg)`, offset: 0.32, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
        { transform: `translate3d(${vx}px, ${fall}px, 0) rotate(${spin}deg)`, offset: 0.7, easing: "ease-out" },
        { transform: `translate3d(${vx * 1.12}px, ${fall - 5}px, 0) rotate(${spin * 1.1}deg)`, offset: 0.8, easing: "ease-in" },
        { transform: `translate3d(${vx * 1.2}px, ${fall}px, 0) rotate(${spin * 1.15}deg)`, opacity: 1, offset: 0.88 },
        { transform: `translate3d(${vx * 1.2}px, ${fall}px, 0) rotate(${spin * 1.15}deg)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 250, delay: i * 14, fill: "backwards" }
    );
    removeOnEnd(a, el);
  }
}

/** Bright streaks flying from the point of impact (mining sparks). */
export function sparks(fx: HTMLDivElement | null, x: number, y: number, colour: string, n: number) {
  for (let i = 0; i < n; i++) {
    const ang = Math.PI + (Math.random() - 0.5) * 2.2;
    const len = 18 + Math.random() * 26;
    const el = spawn(fx, "gs-streak", x, y, { background: `linear-gradient(90deg, rgba(255,255,255,0), ${colour}, #fff)`, rotate: `${(ang * 180) / Math.PI}deg` });
    if (!el) return;
    const dx = Math.cos(ang) * len;
    const dy = Math.sin(ang) * len;
    const a = el.animate(
      [
        { transform: "translate3d(0,0,0) scaleX(0.3)", opacity: 1 },
        { transform: `translate3d(${dx}px, ${dy}px, 0) scaleX(1)`, opacity: 1, offset: 0.5 },
        { transform: `translate3d(${dx * 1.4}px, ${dy * 1.4 + 6}px, 0) scaleX(0.2)`, opacity: 0 },
      ],
      { duration: 300 + Math.random() * 160, easing: "cubic-bezier(0.1, 0.8, 0.3, 1)" }
    );
    removeOnEnd(a, el);
  }
}

/** The arc a swung pick or axe leaves in the air: a pale crescent smear that fades as the blow lands. */
export function swingTrail(fx: HTMLDivElement | null, x: number, y: number, tint: string) {
  const el = spawn(fx, "gs-trail", x, y, { borderTopColor: tint, borderRightColor: tint });
  if (!el) return;
  const a = el.animate(
    [
      { opacity: 0, transform: "translate(-50%, -50%) rotate(-150deg) scale(0.9)" },
      { opacity: 0.85, transform: "translate(-50%, -50%) rotate(-60deg) scale(1)", offset: 0.45 },
      { opacity: 0, transform: "translate(-50%, -50%) rotate(10deg) scale(1.06)" },
    ],
    { duration: 260, easing: "cubic-bezier(0.5, 0, 0.6, 1)" }
  );
  removeOnEnd(a, el);
}

/** Soft motes rising (foraging), droplets (fishing) or a dust puff (trapping, a rock's foot). */
export function puffs(fx: HTMLDivElement | null, x: number, y: number, kind: "mote" | "drop" | "dust", n: number, colour?: string) {
  for (let i = 0; i < n; i++) {
    const el = spawn(fx, `gs-speck gs-speck-${kind}`, x + (Math.random() - 0.5) * (kind === "dust" ? 30 : 12), y, colour ? { background: colour } : undefined);
    if (!el) return;
    const a0 = kind === "drop" ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6 : -Math.PI / 2 + (Math.random() - 0.5) * (kind === "dust" ? 2.6 : 1.1);
    const d = (kind === "mote" ? 26 : kind === "dust" ? 14 : 24) + Math.random() * 22;
    const dx = Math.cos(a0) * d;
    const dy = Math.sin(a0) * d;
    const fall = kind === "drop" ? 34 : 0;
    const a = el.animate(
      [
        { opacity: 0, transform: "translate3d(0, 0, 0) scale(0.6)" },
        { opacity: 1, transform: `translate3d(${dx * 0.4}px, ${dy * 0.4}px, 0) scale(1)`, offset: 0.2 },
        { opacity: 0, transform: `translate3d(${dx}px, ${dy + fall}px, 0) scale(${kind === "dust" ? 1.8 : 0.5})` },
      ],
      { duration: (kind === "mote" ? 1300 : kind === "dust" ? 800 : 700) + Math.random() * 300, delay: i * (kind === "mote" ? 80 : 14), easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", fill: "backwards" }
    );
    removeOnEnd(a, el);
  }
}

/** A leaf shaken loose, drifting down in a lazy sway. */
export function leaf(fx: HTMLDivElement | null, x: number, y: number, groundY: number, colour: string) {
  const el = spawn(fx, "gs-leaf", x, y, { background: colour });
  if (!el) return;
  const fall = Math.max(20, groundY - y - 4);
  const sway = 10 + Math.random() * 14;
  const drift = (Math.random() - 0.5) * 30;
  const frames: Keyframe[] = [];
  for (let k = 0; k <= 8; k++) {
    const f = k / 8;
    frames.push({
      transform: `translate3d(${drift * f + Math.sin(f * Math.PI * 3) * sway}px, ${fall * f}px, 0) rotate(${Math.sin(f * Math.PI * 3 + 1) * 50}deg)`,
      opacity: k === 8 ? 0 : 1,
      offset: f,
    });
  }
  const a = el.animate(frames, { duration: 1800 + Math.random() * 900, easing: "linear" });
  removeOnEnd(a, el);
}

/** Leaves rustled out of a bush (the snare when something is caught): they burst up and out, then drift down. */
export function rustleLeaves(fx: HTMLDivElement | null, x: number, y: number, groundY: number, colours: string[], n: number) {
  for (let i = 0; i < n; i++) {
    const el = spawn(fx, "gs-leaf", x + (Math.random() - 0.5) * 14, y + (Math.random() - 0.5) * 8, { background: colours[i % colours.length] });
    if (!el) return;
    const up = 14 + Math.random() * 22;
    const out = (Math.random() - 0.35) * 46;
    const fall = Math.max(20, groundY - y - 4);
    const sway = 6 + Math.random() * 10;
    const frames: Keyframe[] = [{ transform: "translate3d(0, 0, 0) rotate(0deg)", opacity: 0, offset: 0 }, { transform: `translate3d(${out * 0.6}px, ${-up}px, 0) rotate(${(Math.random() - 0.5) * 200}deg)`, opacity: 1, offset: 0.16 }];
    for (let k = 1; k <= 6; k++) {
      const f = k / 6;
      frames.push({
        transform: `translate3d(${out * (0.6 + 0.4 * f) + Math.sin(f * Math.PI * 2.5) * sway}px, ${-up + (fall + up) * f}px, 0) rotate(${Math.sin(f * Math.PI * 3 + i) * 60}deg)`,
        opacity: k === 6 ? 0 : 1,
        offset: 0.16 + 0.84 * f,
      });
    }
    const a = el.animate(frames, { duration: 1700 + Math.random() * 800, delay: i * 40, easing: "linear", fill: "backwards" });
    removeOnEnd(a, el);
  }
}

export function ring(fx: HTMLDivElement | null, x: number, y: number) {
  const el = spawn(fx, "gs-ring", x, y);
  if (!el) return;
  const a = el.animate([{ opacity: 0.9, transform: "translate(-50%, -50%) scale(0.3, 0.3)" }, { opacity: 0, transform: "translate(-50%, -50%) scale(1.7, 1.2)" }], { duration: 1000, easing: "ease-out" });
  removeOnEnd(a, el);
}

/** The yield: each item breaks out of the spot, lands with a bounce and a glint, then flies into the loot feed. */
export function dropItems(
  rig: { fx: HTMLDivElement | null; world: HTMLDivElement | null },
  items: { src?: string; name: string; qty: number }[],
  from: { x: number; y: number },
  groundY: number,
  toLeft: boolean,
  high = false,
  landAt?: number,
  onAway?: (src?: string) => void
) {
  const fx = rig.fx;
  if (!fx || !rig.world) return;
  const size = 30;
  items.slice(0, 4).forEach((it, i) => {
    const el = spawn(fx, "gs-drop", from.x - size / 2, from.y - size / 2, { width: `${size}px`, height: `${size}px` });
    if (!el) return;
    if (it.src) {
      const img = document.createElement("img");
      img.src = it.src;
      img.alt = "";
      img.decoding = "async";
      el.appendChild(img);
    } else {
      el.classList.add("gs-drop-stone");
    }
    // Where it lands: a little way from the spot, or at a set place (the catch lands on the bank).
    const landX = landAt != null ? landAt - from.x - i * 24 : (toLeft ? -1 : 1) * (26 + i * 26 + Math.random() * 8);
    const landY = groundY - size / 2 - from.y;
    const apex = -(high ? 70 : 38) - Math.random() * 10;
    const spin = (toLeft ? -1 : 1) * (200 + Math.random() * 160);
    const a = el.animate(
      [
        { transform: "translate3d(0, 0, 0) scale(0.35) rotate(0deg)", opacity: 0, easing: "cubic-bezier(0.2, 0.8, 0.4, 1)" },
        { transform: `translate3d(${landX * 0.45}px, ${apex}px, 0) scale(1.1) rotate(${spin * 0.5}deg)`, opacity: 1, offset: 0.36, easing: "cubic-bezier(0.55, 0, 0.9, 0.5)" },
        { transform: `translate3d(${landX}px, ${landY}px, 0) scale(1, 1) rotate(${spin}deg)`, offset: 0.66, easing: "ease-out" },
        { transform: `translate3d(${landX * 1.08}px, ${landY - 9}px, 0) scale(1) rotate(${spin + 8}deg)`, offset: 0.78, easing: "ease-in" },
        { transform: `translate3d(${landX * 1.12}px, ${landY}px, 0) scale(1.08, 0.92) rotate(${spin + 10}deg)`, offset: 0.86, easing: "ease-out" },
        { transform: `translate3d(${landX * 1.12}px, ${landY}px, 0) scale(1) rotate(${spin + 10}deg)`, opacity: 1 },
      ],
      { duration: 900, delay: i * 120, fill: "forwards" }
    );
    // A glint on the ground, then it flies off to the loot feed.
    window.setTimeout(() => {
      // The scene may be gone by now (you left the page while the find was still bouncing).
      if (!rig.world || !el.isConnected) return;
      const r = el.getBoundingClientRect();
      const wb = rig.world.getBoundingClientRect();
      const g = spawn(fx, "gs-glint", r.left - wb.left + r.width * 0.7, r.top - wb.top + r.height * 0.2);
      if (g) removeOnEnd(g.animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(0.2) rotate(0deg)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1) rotate(45deg)", offset: 0.4 }, { opacity: 0, transform: "translate(-50%,-50%) scale(0.3) rotate(90deg)" }], { duration: 520 }), g);
    }, 900 + i * 120 + 60);
    window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      el.remove();
      a?.cancel();
      if (r.width > 0 && !windowOpen()) emitItemBurst([it], { x: r.left + r.width / 2, y: r.top + r.height / 2 }, { lift: 46, size, placed: true });
      onAway?.(it.src);
    }, 900 + i * 120 + 520);
  });
}


/** A failed unit's smoke: soft blobs that billow up, swell and thin out (dark for a burnt dish, sickly for a spoiled
 *  brew). */
export function smoke(fx: HTMLDivElement | null, x: number, y: number, colour: string, n = 6) {
  for (let i = 0; i < n; i++) {
    const size = 16 + Math.random() * 14;
    const el = spawn(fx, "cs-smoke", x + (Math.random() - 0.5) * 16, y, { width: `${size}px`, height: `${size}px`, background: colour });
    if (!el) return;
    const dx = (Math.random() - 0.5) * 26;
    const rise = 34 + Math.random() * 26;
    const a = el.animate(
      [
        { opacity: 0, transform: "translate(-50%, -50%) scale(0.4)" },
        { opacity: 0.85, transform: `translate(calc(-50% + ${dx * 0.3}px), calc(-50% - ${rise * 0.3}px)) scale(1)`, offset: 0.25 },
        { opacity: 0, transform: `translate(calc(-50% + ${dx}px), calc(-50% - ${rise}px)) scale(2.1)` },
      ],
      { duration: 1500 + Math.random() * 500, delay: i * 90, easing: "cubic-bezier(0.2, 0.6, 0.3, 1)", fill: "backwards" }
    );
    removeOnEnd(a, el);
  }
}

/** A spreading ink blot where a stroke slipped (a smudged talisman). */
export function inkBlot(fx: HTMLDivElement | null, x: number, y: number) {
  const el = spawn(fx, "cs-blot", x, y);
  if (!el) return;
  const a = el.animate(
    [
      { opacity: 0, transform: "translate(-50%, -50%) scale(0.2) rotate(-8deg)" },
      { opacity: 0.92, transform: "translate(-50%, -50%) scale(1.05) rotate(4deg)", offset: 0.18 },
      { opacity: 0.85, transform: "translate(-50%, -50%) scale(1) rotate(4deg)", offset: 0.7 },
      { opacity: 0, transform: "translate(-50%, -50%) scale(1.1) rotate(4deg)" },
    ],
    { duration: 1700, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }
  );
  removeOnEnd(a, el);
}

/** The word for what went wrong (“Burnt”, “Spoiled”, “Smudged”) rising from the station in ash grey. */
export function failWord(fx: HTMLDivElement | null, x: number, y: number, text: string) {
  const el = spawn(fx, "cs-fail-word", x, y);
  if (!el) return;
  el.textContent = text;
  const a = el.animate(
    [
      { opacity: 0, transform: "translate(-50%, 0) scale(0.8)" },
      { opacity: 1, transform: "translate(-50%, -10px) scale(1.04)", offset: 0.18 },
      { opacity: 1, transform: "translate(-50%, -16px) scale(1)", offset: 0.7 },
      { opacity: 0, transform: "translate(-50%, -26px) scale(1)" },
    ],
    { duration: 1800, easing: "ease-out" }
  );
  removeOnEnd(a, el);
}


/** Something real (an ingredient's own picture) thrown in a high arc: it turns as it goes and drops in over the rim. */
export function lob(fx: HTMLDivElement | null, url: string, from: { x: number; y: number }, to: { x: number; y: number }, delay: number, onLand?: () => void) {
  const el = spawn(fx, "cs-bit", from.x, from.y, { backgroundImage: `url("${url}")` });
  if (!el) return;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const top = Math.min(0, dy) - 26 - Math.random() * 10;
  const spin = (Math.random() < 0.5 ? -1 : 1) * (150 + Math.random() * 130);
  const a = el.animate(
    [
      { transform: "translate3d(0, 0, 0) rotate(0deg) scale(0.5)", opacity: 0, easing: "cubic-bezier(0.2, 0.6, 0.4, 1)" },
      { transform: `translate3d(${dx * 0.18}px, ${top * 0.6}px, 0) rotate(${spin * 0.2}deg) scale(1)`, opacity: 1, offset: 0.2, easing: "cubic-bezier(0.3, 0.6, 0.6, 1)" },
      { transform: `translate3d(${dx * 0.55}px, ${top}px, 0) rotate(${spin * 0.55}deg) scale(1)`, opacity: 1, offset: 0.52, easing: "cubic-bezier(0.5, 0, 0.9, 0.7)" },
      { transform: `translate3d(${dx}px, ${dy}px, 0) rotate(${spin}deg) scale(0.72)`, opacity: 1, offset: 0.94 },
      { transform: `translate3d(${dx}px, ${dy + 3}px, 0) rotate(${spin}deg) scale(0.5)`, opacity: 0 },
    ],
    { duration: 860, delay, fill: "backwards" }
  );
  a.onfinish = () => {
    el.remove();
    onLand?.();
  };
  a.oncancel = () => el.remove();
}

/** What is in the pan leaps up together and falls back in, each in its own time. */
export function leap(fx: HTMLDivElement | null, urls: string[], x: number, y: number, n: number, onLand?: () => void) {
  for (let i = 0; i < n && urls.length; i++) {
    const at = x + (i - (n - 1) / 2) * 13 + (Math.random() - 0.5) * 6;
    const el = spawn(fx, "cs-bit cs-bit-small", at, y, { backgroundImage: `url("${urls[i % urls.length]}")` });
    if (!el) return;
    const up = 24 + Math.random() * 18;
    const over = (Math.random() - 0.5) * 16;
    const spin = (Math.random() - 0.5) * 420;
    const a = el.animate(
      [
        { transform: "translate3d(0, 4px, 0) scale(0.6)", opacity: 0, easing: "cubic-bezier(0.15, 0.7, 0.4, 1)" },
        { transform: `translate3d(${over * 0.2}px, ${-up * 0.5}px, 0) rotate(${spin * 0.2}deg) scale(1)`, opacity: 1, offset: 0.18, easing: "cubic-bezier(0.2, 0.6, 0.5, 1)" },
        { transform: `translate3d(${over * 0.6}px, ${-up}px, 0) rotate(${spin * 0.55}deg) scale(1.04)`, opacity: 1, offset: 0.48, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
        { transform: `translate3d(${over}px, 1px, 0) rotate(${spin}deg) scale(0.9)`, opacity: 1, offset: 0.92 },
        { transform: `translate3d(${over}px, 5px, 0) rotate(${spin}deg) scale(0.6)`, opacity: 0 },
      ],
      { duration: 820 + Math.random() * 160, delay: i * 45, fill: "backwards" }
    );
    a.onfinish = () => {
      el.remove();
      if (i === 0) onLand?.();
    };
    a.oncancel = () => el.remove();
  }
}

/** Scale knocked off hot metal: it glows, falls, skips once on the ground and dies. */
export function flakes(fx: HTMLDivElement | null, x: number, y: number, groundY: number, n: number) {
  for (let i = 0; i < n; i++) {
    const s = 1.6 + Math.random() * 2;
    const el = spawn(fx, "cs-flake", x, y, { width: `${s}px`, height: `${s}px` });
    if (!el) return;
    const vx = (Math.random() - 0.5) * 92;
    const up = 10 + Math.random() * 30;
    const fall = Math.max(6, groundY - y + (Math.random() - 0.5) * 8);
    const a = el.animate(
      [
        { transform: "translate3d(0, 0, 0)", opacity: 1, easing: "cubic-bezier(0.1, 0.7, 0.4, 1)" },
        { transform: `translate3d(${vx * 0.4}px, ${-up}px, 0)`, opacity: 1, offset: 0.26, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
        { transform: `translate3d(${vx}px, ${fall}px, 0)`, opacity: 0.9, offset: 0.64, easing: "ease-out" },
        { transform: `translate3d(${vx * 1.16}px, ${fall - 5}px, 0)`, opacity: 0.75, offset: 0.76, easing: "ease-in" },
        { transform: `translate3d(${vx * 1.28}px, ${fall}px, 0) scale(0.4)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 500, delay: Math.random() * 40, fill: "backwards" }
    );
    removeOnEnd(a, el);
  }
}

/** A character lifts off the sheet in light, grows and is gone. */
export function glyphRise(fx: HTMLDivElement | null, x: number, y: number, glyph: string, drift: number) {
  const el = spawn(fx, "cs-glyph", x, y);
  if (!el) return;
  el.textContent = glyph;
  removeOnEnd(
    el.animate(
      [
        { transform: "translate(-50%, -50%) scale(0.5)", opacity: 0 },
        { transform: `translate(calc(-50% + ${drift * 0.3}px), calc(-50% - 14px)) scale(0.95)`, opacity: 0.95, offset: 0.3 },
        { transform: `translate(calc(-50% + ${drift}px), calc(-50% - 46px)) scale(1.25)`, opacity: 0 },
      ],
      { duration: 1900, easing: "cubic-bezier(0.25, 0.6, 0.4, 1)" }
    ),
    el
  );
}
