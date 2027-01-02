import React, { useEffect, useRef, useState } from "react";
import { useMotionIdle } from "../../../utils/idleMotion";
import type { DialogueTone } from "../../../types/game";
import tea from "./tea.webp";
import atsteps from "./atsteps.webp";
import half from "./half.webp";
import shut from "./shut.webp";
import profileBlink from "./profileBlink.webp";
import { paint } from "./painting.js";
import { direction } from "./skeleton.js";
import "./pavilion.css";

type Cue = {
  step: number;
  tone: DialogueTone | null;
  choice?: string;
  paused?: boolean;
  full?: boolean;
  since?: number;
  compact?: boolean;
};
const load = (url: string) => {
  const a = new Image();
  a.src = url;
  return a.decode().then(() => a);
};
export function Pavilion(props: Cue) {
  const idle = useMotionIdle();
  const canvas = useRef<HTMLCanvasElement>(null);
  const cue = useRef(props);
  cue.current = props;
  const origin = useRef(performance.now());
  const [outside, setOutside] = useState(
    () =>
      props.step >= 3 ||
      (props.step === 2 && performance.now() - (props.since ?? 0) >= 4100),
  );
  const { step, since, paused } = props;
  const stationary = idle || paused;
  useEffect(() => {
    if (step < 2) {
      setOutside(false);
      return;
    }
    // Give her answer time to land before she leads us to the steps.
    const remaining =
      step === 2 && since ? since + 4100 - performance.now() : 0;
    if (remaining <= 0) {
      setOutside(true);
      return;
    }
    const timer = setTimeout(() => setOutside(true), remaining);
    return () => clearTimeout(timer);
  }, [step, since]);
  useEffect(() => {
    const el = canvas.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false,
      frame = 0,
      last = 0,
      renderer: ReturnType<typeof paint> | undefined;
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const tick = (now: number) => {
      frame = 0;
      if (
        dead ||
        !renderer ||
        document.hidden ||
        media.matches ||
        cue.current.paused
      )
        return;
      if (now - last > 31) {
        last = now;
        const { step, tone, choice, since } = cue.current;
        const age = (now - (since ?? origin.current)) / 1000;
        const gesture = direction(step, tone, choice);
        renderer.draw(now / 1000, {
          age,
          gesture,
          blink: step === 1 && choice?.endsWith("1a"),
        });
        el.style.visibility = "visible";
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      stop();
      if (document.hidden || media.matches || stationary)
        el.style.visibility = "hidden";
      else frame = requestAnimationFrame(tick);
    };
    const lost = (e: Event) => {
      e.preventDefault();
      stop();
      el.style.visibility = "hidden";
    };
    const sources = outside ? [atsteps, profileBlink] : [tea, half, shut];
    function mount() {
      if (stationary || dead) return;
      Promise.all(sources.map(load))
        .then(([base, ...lids]) => {
          if (dead) return;
          renderer = paint(el, outside ? 4 : 0, base, lids);
          start();
        })
        .catch(() => {
          el.style.visibility = "hidden";
        });
    }
    mount();
    media.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", mount);
    return () => {
      dead = true;
      stop();
      renderer?.dispose();
      el.style.visibility = "hidden";
      media.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", mount);
    };
  }, [stationary, outside]);
  return (
    <div
      data-episode="yunxi_t02"
      className={
        "xi-lotus-view" +
        (props.full ? " whole" : "") +
        (props.compact ? " reading" : "")
      }
    >
      <div className="xi-paper" style={{ backgroundImage: "url(" + tea + ")" }}>
        <img src={tea} alt="" />
        <img src={atsteps} className={outside ? "reveal" : ""} alt="" />
        <canvas width={1024} height={1536} ref={canvas} />
      </div>
    </div>
  );
}
