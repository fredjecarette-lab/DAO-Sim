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

/**
 * A level reached while you watch the work (owner, Dec 2026: “can we do better?”): the moment lands on you, not
 * only in the top bar. A pillar of gold light rises from your feet, a ring spreads on the ground, motes spiral up
 * around you and the new level is stamped above your head as a seal, then drifts up and away. Transform and
 * opacity only, in the scene's effects layer.
 */
/** Where the level seal is stamped in every work scene (its centre, px from the scene's top left). */
export const LEVEL_SEAL_AT = { x: 36, y: 36 };

export function levelBurst(fx: HTMLDivElement | null, world: HTMLElement | null, hero: Element | null, level: number) {
  if (!fx || !world || document.hidden) return;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const h = boxIn(hero, world);
  const W = world.clientWidth;
  const H = world.clientHeight;
  const cx = h.w ? h.x + h.w / 2 : W * 0.3;
  const feet = h.h ? Math.min(H - 8, h.y + h.h) : H - 10;
  const head = h.h ? h.y + h.h * 0.08 : 24;

  if (!reduced) {
    // The pillar: rises from the feet, holds, thins away.
    const pillar = spawn(fx, "lv-pillar", cx, feet, { height: `${feet + 4}px` });
    if (pillar)
      removeOnEnd(
        pillar.animate(
          [
            { opacity: 0, transform: "translate3d(-50%, -100%, 0) scale(0.4, 0.05)" },
            { opacity: 1, transform: "translate3d(-50%, -100%, 0) scale(1, 1)", offset: 0.22, easing: "ease-out" },
            { opacity: 0.85, transform: "translate3d(-50%, -100%, 0) scale(0.85, 1)", offset: 0.6 },
            { opacity: 0, transform: "translate3d(-50%, -100%, 0) scale(0.3, 1.05)" },
          ],
          { duration: 1700, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" }
        ),
        pillar
      );
    // Two rings spreading on the ground, one after the other.
    for (let i = 0; i < 2; i++) {
      const ringEl = spawn(fx, "lv-ring", cx, feet);
      if (!ringEl) break;
      removeOnEnd(
        ringEl.animate(
          [
            { opacity: 0.95, transform: "translate3d(-50%, -50%, 0) scale(0.2)" },
            { opacity: 0, transform: "translate3d(-50%, -50%, 0) scale(1.9)" },
          ],
          { duration: 1100, delay: i * 260, easing: "cubic-bezier(0.1, 0.7, 0.3, 1)", fill: "backwards" }
        ),
        ringEl
      );
    }
    // Motes spiralling up around you.
    for (let i = 0; i < 14; i++) {
      const m = spawn(fx, "lv-mote", cx, feet - 4);
      if (!m) break;
      const turn = (i / 14) * Math.PI * 2;
      const rise = Math.max(60, feet - head) * (0.75 + Math.random() * 0.45);
      const rad = 16 + Math.random() * 14;
      const frames: Keyframe[] = [];
      for (let k = 0; k <= 6; k++) {
        const f = k / 6;
        const a = turn + f * Math.PI * 1.6;
        frames.push({
          transform: `translate3d(${(Math.cos(a) * rad * (1 - f * 0.4)).toFixed(1)}px, ${(-rise * f).toFixed(1)}px, 0) scale(${(1.1 - f * 0.6).toFixed(2)})`,
          opacity: k === 0 ? 0 : k === 6 ? 0 : 1,
          offset: f,
        });
      }
      removeOnEnd(m.animate(frames, { duration: 1500 + Math.random() * 500, delay: 120 + i * 45, easing: "cubic-bezier(0.3, 0.6, 0.4, 1)", fill: "backwards" }), m);
    }
  }
  // The seal: stamped in the same place in every scene (the top left corner, clear of you and of what you work
  // on: owner, Dec 2026, “the same spot everywhere”), then it lifts a little and fades.
  const seal = spawn(fx, "lv-seal", LEVEL_SEAL_AT.x, LEVEL_SEAL_AT.y);
  if (!seal) return;
  seal.innerHTML = `<small>Lv.</small><b>${level}</b>`;
  removeOnEnd(
    seal.animate(
      reduced
        ? [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }]
        : [
            { opacity: 0, transform: "translate3d(-50%, -50%, 0) scale(1.9) rotate(-12deg)" },
            { opacity: 1, transform: "translate3d(-50%, -50%, 0) scale(0.92) rotate(0deg)", offset: 0.12, easing: "cubic-bezier(0.3, 1.6, 0.5, 1)" },
            { opacity: 1, transform: "translate3d(-50%, -50%, 0) scale(1) rotate(0deg)", offset: 0.2 },
            { opacity: 1, transform: "translate3d(-50%, -50%, 0) scale(1)", offset: 0.72 },
            { opacity: 0, transform: "translate3d(-50%, calc(-50% - 10px), 0) scale(0.9)" },
          ],
      { duration: 2400, easing: "ease-out" }
    ),
    seal
  );
}
