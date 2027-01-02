import { PaintedScene, hasPainting } from "./portraits/PaintedScene";
import { Pavilion } from "./portraits/Pavilion";
import React, { useEffect, useRef, useState } from "react";
import { useMotionIdle } from "../../utils/idleMotion";
import type { DialogueTone } from "../../types/game";
import { teaFace } from "./face";
import { rig } from "../terrace/rig";
import { portrait } from "./portrait";
import { ease, poses, teaCue, type Outfit, type Pose } from "./performance";
import { silk } from "./silk";
import { stream } from "./porcelain";
import { wardrobe, type Season } from "./wardrobe";
import { storyCue } from "./story";
import "../terrace/terrace.css";
import "./tea.css";

export { sets } from "./wardrobe";
export const TeaWardrobe = React.createContext<Outfit | null>(null);
type Props = {
  episode?: string;
  choice?: string;
  season?: Season;
  outfit: Outfit;
  step: number;
  tone: DialogueTone | null;
  since?: number;
  paused?: boolean;
  full?: boolean;
  compact?: boolean;
  sample?: Pose;
};
const deg = Math.PI / 180;
export function Tea(props: Props) {
  if (
    props.episode === "yunxi_t02" &&
    props.outfit === "guardian" &&
    !props.sample
  )
    return <Pavilion {...props} />;
  if (props.episode && hasPainting(props.episode) && !props.sample) {
    return (
      <PaintedScene
        key={props.episode}
        episode={props.episode}
        choice={props.choice}
        step={props.step}
        full={props.full}
        paused={props.paused}
      >
        <WardrobeScene {...props} />
      </PaintedScene>
    );
  }
  return <WardrobeScene {...props} />;
}
function WardrobeScene(props: Props) {
  const { outfit, step, tone, full, compact, since, paused, sample } = props;
  const { episode = "yunxi_t02", choice, season } = props;
  const { plates, inside, outside } = wardrobe(episode, outfit, season);
  const { head, lids, gaze, incline, offset } = portrait(episode, outfit);
  const idle = useMotionIdle();
  const node = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const control = useRef({ ...props, idle });
  control.current = { ...props, idle };
  const wake = useRef(() => {});
  useEffect(() => {
    const root = node.current!,
      images = Array.from(
        root.querySelectorAll<HTMLImageElement>("img[data-plate]"),
      );
    const canvas = root.querySelector("canvas")!,
      svg = root.querySelector("svg")!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let stop = false,
      frame = 0,
      cleanup = () => {};
    setReady(false);
    const start = () => {
      if (stop) return;
      const renderer = rig(
          canvas,
          images
            .slice(0, 4)
            .map((el) => images.find((other) => other.src === el.src)!),
          silk,
        ),
        painter = teaFace(images[4], images[5], gaze);
      let clock = 0,
        last = 0,
        old = -1,
        phaseAt = 0,
        faceAt = 0,
        angle = 0,
        hand = 0,
        visible = true,
        startTime = 0;
      let sampleAt = 0,
        lastPose: Pose | undefined;
      let current = teaCue(0, null, 0),
        previous = current.pose,
        from = current.face,
        initialized = false;
      const draw = (now: number) => {
        frame = 0;
        const c = control.current;
        if (stop || c.paused || !visible || document.hidden) return;
        const still = c.idle || media.matches;
        if (last && !still && now - last < 31) {
          frame = requestAnimationFrame(draw);
          return;
        }
        const dt = last ? Math.min(0.15, Math.max(0, (now - last) / 1000)) : 0;
        last = now;
        clock += dt;
        if (old !== c.step) {
          old = c.step;
          startTime = now;
        }
        const age = still
          ? 100
          : Math.max(0, (now - (c.since ?? startTime)) / 1000);
        const wanted = storyCue(episode, c.step, c.tone, age, c.choice);
        if (c.sample) {
          if (c.sample !== lastPose) {
            sampleAt = now;
            lastPose = c.sample;
          }
          const elapsed = (now - sampleAt) / 1000;
          wanted.pose = c.sample;
          wanted.face = "watch";
          wanted.pour =
            still || c.sample !== "pour"
              ? 0
              : ease(((elapsed % 13) - 0.4) / 0.9) *
                (1 - ease(((elapsed % 13) - 2.8) / 0.85));
          wanted.raise =
            still || c.sample !== "cup"
              ? 0
              : ease(((elapsed % 12) - 1.6) / 1.4) *
                (1 - ease(((elapsed % 12) - 3.85) / 1.3));

          wanted.angle = 0;
        }
        if (!initialized) {
          current = wanted;
          previous = current.pose;
          from = current.face;
          initialized = true;
          phaseAt = faceAt = now - 3000;
        }
        if (current.pose !== wanted.pose) {
          previous = current.pose;
          phaseAt = now;
        }
        if (current.face !== wanted.face) {
          from = current.face;
          faceAt = now;
        }
        current = wanted;
        // Keep a long ease for the movement, but limit the time two sets of
        // hands are both readable in the middle of a pose change.
        const glide = still ? 1 : ease((now - phaseAt) / 645);
        const phase = ease(glide);
        const blinkAt = clock % 17.6;
        const blink = still
          ? 0
          : ease(
              (0.135 -
                Math.min(
                  ...[4.4, 10.8, 15.9].map((n) => Math.abs(n - blinkAt)),
                )) /
                0.103,
            );
        const breath = still
          ? 0
          : 0.35 * Math.sin(clock * 1.27) + 0.065 * Math.sin(clock * 2.35);
        const follow = still ? 1 : 1 - Math.exp(-dt * 3.4);
        angle += (current.angle - angle) * follow;
        hand += (current.hand - hand) * follow;
        const lean =
          (incline +
            angle +
            breath * 0.42 +
            1.8 * wanted.pour -
            1.1 * wanted.raise) *
          deg;
        const blend = still ? 1 : ease((now - faceAt) / 820);
        let changed = painter.update(from, current.face, blend, blink);
        const outside =
          +(previous === "steps") * (1 - phase) +
          +(current.pose === "steps") * phase;
        const lift =
          12 *
          (1 -
            (+(previous === "steps") * (1 - glide) +
              +(current.pose === "steps") * glide));
        const reach = breath * 3 * (1 - wanted.raise);
        const render = (pose: Pose, opacity: number, over: boolean) => {
          renderer.draw(
            poses.indexOf(pose),
            painter.canvas,
            changed,
            clock,
            lean,
            hand * deg,
            breath,
            lift,
            opacity,
            over,
            [
              pose === "pour" ? wanted.pour : 0,
              pose === "cup" ? wanted.raise : 0,
              +(pose === "rest"),
              reach,
            ],
          );
          changed = false;
        };
        // One shared eye line throughout the dissolve, no moving wipe edge.
        if (phase < 1) render(previous, 1 - phase, false);
        render(current.pose, phase, phase < 1);
        stream(
          svg,
          clock,
          current.pose === "pour" ? wanted.pour : 0,
          breath,
          lift,
          current.pose === "cup" ? phase * 0.29 : 0,
          wanted.raise,
          reach,
          canvas.dataset.renderer === "layers",
        );
        root.style.setProperty("--outside", String(outside));
        root.dataset.pose = current.pose;
        root.dataset.expression = current.face;
        if (!root.classList.contains("xi-ready")) setReady(true);
        if (!still) frame = requestAnimationFrame(draw);
      };
      const refresh = () => {
        cancelAnimationFrame(frame);
        last = 0;
        frame = requestAnimationFrame(draw);
      };
      wake.current = refresh;
      const observe = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        refresh();
      });
      observe.observe(root);
      document.addEventListener("visibilitychange", refresh);
      media.addEventListener("change", refresh);
      cleanup = () => {
        observe.disconnect();
        renderer.dispose();
        document.removeEventListener("visibilitychange", refresh);
        media.removeEventListener("change", refresh);
      };
      draw(performance.now());
    };
    const lost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frame);
      cleanup();
      setReady(false);
      wake.current = () => {};
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", start);
    Promise.all(images.map((i) => i.decode()))
      .then(start)
      .catch(() => setReady(false));
    return () => {
      stop = true;
      cancelAnimationFrame(frame);
      cleanup();
      wake.current = () => {};
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", start);
    };
  }, [outfit, episode, season, gaze, incline]);
  useEffect(
    () => wake.current(),
    [step, choice, tone, paused, sample, since, idle],
  );
  const night = outfit === "moon";
  const stillIndex = poses.indexOf(
    sample ?? storyCue(episode, step, tone, 0, choice).pose,
  );
  return (
    <div
      ref={node}
      className={
        "xi-valley tea" +
        (full ? " xi-whole" : "") +
        (compact ? " xi-compact" : "") +
        (ready ? " xi-ready" : "") +
        (night ? " tea-night" : "")
      }
      aria-hidden="true"
      data-look={outfit}
      data-gaze={gaze}
      style={{ "--xi-shift": offset + "%" } as React.CSSProperties}
      data-episode={episode}
    >
      <img src={inside} className="xi-scenery inside" alt="" />
      <img src={outside} className="xi-scenery outside" alt="" />

      {[...plates, head, lids].map((src, i) => (
        <img
          key={i}
          data-plate=""
          alt=""
          src={src}
          hidden={i !== stillIndex}
          className={i === stillIndex ? "xi-still" : ""}
        />
      ))}
      <canvas width={full ? 1080 : 828} height={full ? 1500 : 1150} />
      <svg
        className="steam"
        viewBox="0 0 1152 1600"
        fill="none"
        strokeLinecap="round"
      >
        <path stroke="#de9a45" />
        <path stroke="#fff6ca" strokeDasharray="12 7" />
        <g stroke="#fffbe9" strokeWidth="4" opacity="0">
          {[-15, 0, 15].map((n, i) => (
            <path
              key={n}
              style={{ animationDelay: -i * 1.12 + "s" }}
              d={`M${n} 0 q-16 -23 2 -46 t-5 -54`}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
