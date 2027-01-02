import React, { useEffect, useRef, useState } from "react";
import { useMotionIdle } from "../../../utils/idleMotion";
import { skeleton } from "./skeleton.js";
import { drawAtmosphere } from "./openingInk.js";
import { layouts, sequence } from "./openingLayout.js";
import yunxi_t01 from "../../../art/gemini/talks/yunxi_t01.webp";
import yunxi_t01b from "./yunxi_t01b.webp";
import yunxi_t01c from "./yunxi_t01c.webp";
import yunxi_t04 from "../../../art/gemini/talks/yunxi_t04.webp";
import yunxi_t04c from "./yunxi_t04c.webp";
import yunxi_t05 from "../../../art/gemini/talks/yunxi_t05.webp";
import yunxi_t05b from "./yunxi_t05b.webp";
import yunxi_t08 from "../../../art/gemini/talks/yunxi_t08.webp";
import yunxi_t08b from "./yunxi_t08b.webp";
import yunxi_t10 from "../../../art/gemini/talks/yunxi_t10.webp";
import yunxi_t10b from "./yunxi_t10b.webp";
import yunxi_life01 from "../../../art/gemini/talks/yunxi_life01.webp";
import yunxi_life01b from "./yunxi_life01b.webp";
import yunxi_life01c from "./yunxi_life01c.webp";
import yunxi_life02b from "./yunxi_life02b.webp";
import yunxi_life02 from "../../../art/gemini/talks/yunxi_life02.webp";
import yunxi_life03 from "../../../art/gemini/talks/yunxi_life03.webp";
import yunxi_life03b from "./yunxi_life03b.webp";
import yunxi_life04 from "../../../art/gemini/talks/yunxi_life04.webp";
import yunxi_life04b from "./yunxi_life04b.webp";
import yunxi_life05a from "./yunxi_life05a.webp";
import yunxi_life05 from "../../../art/gemini/talks/yunxi_life05.webp";
import yunxi_life06a from "./yunxi_life06a.webp";
import yunxi_life06b from "./yunxi_life06b.webp";
import yunxi_life06 from "../../../art/gemini/talks/yunxi_life06.webp";
import yunxi_life07a from "./yunxi_life07a.webp";
import yunxi_life07 from "../../../art/gemini/talks/yunxi_life07.webp";
import yunxi_life08 from "../../../art/gemini/talks/yunxi_life08.webp";
import yunxi_life08b from "./yunxi_life08b.webp";
import yunxi_life08c from "./yunxi_life08c.webp";
import yunxi_life09 from "../../../art/gemini/talks/yunxi_life09.webp";
import yunxi_life09c from "./yunxi_life09c.webp";
import yunxi_life10 from "../../../art/gemini/talks/yunxi_life10.webp";
import yunxi_life10c from "./yunxi_life10c.webp";
import letter from "../../../art/gemini/talks/yunxi_t03.webp";
import lesson from "../../../art/gemini/talks/yunxi_t06.webp";
import gate from "../../../art/gemini/talks/yunxi_t07.webp";
import tower from "../../../art/gemini/talks/yunxi_t09.webp";
import fragments from "./yunxi_t03b.webp";
import seated from "./yunxi_t07b.webp";
import thaw from "./yunxi_t07c.webp";
import seal from "./yunxi_t09b.webp";
import { reaction } from "../story";
import "./opening.css";
const paintings: Record<keyof typeof layouts, string> = {
  yunxi_t01,
  yunxi_t01b,
  yunxi_t01c,
  yunxi_t04,
  yunxi_t04c,
  yunxi_t05,
  yunxi_t05b,
  yunxi_t08,
  yunxi_t08b,
  yunxi_t10,
  yunxi_t10b,
  yunxi_life01,
  yunxi_life01b,
  yunxi_life01c,
  yunxi_life02b,
  yunxi_life02,
  yunxi_life03,
  yunxi_life03b,
  yunxi_life04,
  yunxi_life04b,
  yunxi_life05a,
  yunxi_life05,
  yunxi_life06a,
  yunxi_life06b,
  yunxi_life06,
  yunxi_life07a,
  yunxi_life07,
  yunxi_life08,
  yunxi_life08b,
  yunxi_life08c,
  yunxi_life09,
  yunxi_life09c,
  yunxi_life10,
  yunxi_life10c,
  yunxi_t03b: fragments,
  yunxi_t07b: seated,
  yunxi_t07c: thaw,
  yunxi_t09b: seal,
  yunxi_t03: letter,
  yunxi_t06: lesson,
  yunxi_t07: gate,
  yunxi_t09: tower,
};
type Props = {
  episode: string;
  step: number;
  choice?: string;
  full?: boolean;
  paused?: boolean;
  children: React.ReactNode;
};

export const hasPainting = (id: string) =>
  Object.prototype.hasOwnProperty.call(sequence, id);
type Painting = keyof typeof layouts;
// Each painting is a complete pose. Only eyes, head, breath, loose hair and light move.
// Predecode the next illustration and hold the previous one until it is ready.
export function PaintedScene({
  episode,
  step,
  choice,
  full,
  paused,
  children,
}: Props) {
  const series = sequence[episode as keyof typeof sequence];
  const target = series[Math.min(2, Math.max(step, 0))] as Painting;
  const [shown, show] = useState(target);
  const [failed, fail] = useState(false);
  const [fading, fade] = useState(false);
  useEffect(() => {
    if (target === shown) {
      fade(false);
      return;
    }
    let cancelled = false,
      timer: number | undefined;
    const next = new Image();
    next.src = paintings[target];
    next
      .decode()
      .then(() => {
        if (cancelled) return;
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        fade(!reduce);
        timer = window.setTimeout(
          () => {
            show(target);
            fade(false);
          },
          reduce ? 0 : 290,
        );
      })
      .catch(() => {
        if (!cancelled) fail(true);
      });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [target, shown]);
  if (failed) return <>{children}</>;
  return (
    <div
      data-episode={episode}
      data-painting={shown}
      data-mist={
        shown === "yunxi_life03b" ? (step >= 2 ? "white" : "rising") : undefined
      }
      className={
        "xi-opening" + (full ? " whole" : "") + (fading ? " leaving" : "")
      }
    >
      <Panel
        key={shown}
        id={shown}
        face={choice ? reaction(episode, choice) : undefined}
        step={step}
        paused={paused}
        onFail={() => fail(true)}
      />
    </div>
  );
}
function Panel({
  id,
  face,
  step,
  paused,
  onFail,
}: {
  id: Painting;
  face?: string;
  step: number;
  paused?: boolean;
  onFail: () => void;
}) {
  const source = paintings[id];
  const cue = useRef({ face, step });
  cue.current = { face, step };
  const still = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const idle = useMotionIdle();
  useEffect(() => {
    const el = canvas.current,
      image = still.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || !image || idle || paused) return;
    let frame = 0,
      dead = false,
      last = -1,
      elapsed = 0;
    let model: ReturnType<typeof skeleton> | undefined;
    const layer = document.createElement("canvas");
    layer.width = 1086;
    layer.height = 1448;
    const ctx = layer.getContext("2d");
    const layout = layouts[id];
    if (!ctx || !layout) return;
    const stop = () => {
      cancelAnimationFrame(frame);
      last = -1;
      el.style.visibility = "hidden";
    };
    let lastStep = -1,
      changed = 0;
    function tick(now: number) {
      if (!el || !ctx || !model || dead) return;
      if (last < 0 || now - last >= 32) {
        if (last >= 0) elapsed += Math.min(0.1, (now - last) / 1000);
        last = now;
        drawAtmosphere(ctx, layout, elapsed);
        const { step, face } = cue.current;
        if (step !== lastStep) {
          changed = elapsed;
          lastStep = step;
        }
        const gesture = (face && response[face]) || layout.gesture;
        model.draw(elapsed, { age: elapsed - changed, gesture });
        el.style.visibility = "visible";
      }
      frame = requestAnimationFrame(tick);
    }
    function wake() {
      stop();
      if (model && !dead && !document.hidden && !motion.matches)
        frame = requestAnimationFrame(tick);
    }
    function mount() {
      if (!image || !el || !image.naturalWidth || dead || model) return;
      try {
        model = skeleton(el, image, layer, layout);
        wake();
      } catch {
        stop();
      } // Keep the original painting on unsupported devices.
    }
    const lost = (event: Event) => {
      event.preventDefault();
      stop();
      model = undefined;
    };
    image.addEventListener("load", mount);
    if (image.complete) mount();
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", mount);
    motion.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      dead = true;
      stop();
      model?.dispose();
      image.removeEventListener("load", mount);
      motion.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", mount);
    };
  }, [source, id, idle, paused]);
  return (
    <div>
      <img ref={still} src={source} alt="" onError={onFail} />
      <canvas ref={canvas} width={1086} height={1448} />
    </div>
  );
}
// Small directional accents follow the authored reply, then settle back to breathing.
const response: Record<string, number[]> = {
  smile: [0.9, -0.35, 0, 0.48],
  sad: [-0.45, 1.62, 0, 0.33],
  cold: [-0.54, -0.71, 0, 0.68],
  surprise: [0.27, -1.23, 0, 0.21],
  wry: [-1.14, 0.4, 0, 0.68],
  watch: [0.14, 0.5, 0, 0.78],
};
