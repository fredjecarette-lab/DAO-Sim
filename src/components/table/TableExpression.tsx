import React from "react";
import type { FigureAct } from "./TableFigure";
import seats from "./yunxiSeats.json";
import delight from "./delight.webp";
import blink from "./blink.webp";
import sideEye from "./sideEye.webp";
import "./expressions.css";

// In a 160-unit crop per seat, centres of left eye, right eye and mouth.
// Keep the cup, her fingers and all jewellery outside the moving areas.
const marks = [
  [51, 54, 112, 62, 75, 112],
  [45, 60, 101, 60, 73, 115],
  [53, 48, 114, 55, 76, 106],
  [50, 55, 107, 61, 75, 114],
  [41, 83, 94, 52, 101, 112],
  [56, 50, 113, 58, 81, 109],
  [52, 60, 114, 69, 76, 120],
  [57, 59, 114, 67, 86, 115],
  [52, 55, 108, 62, 73, 112],
  [47, 54, 102, 58, 72, 111],
  [62, 46, 117, 53, 92, 104],
  [45, 58, 103, 63, 76, 115],
  [50, 54, 110, 56, 80, 109],
  [44, 57, 96, 63, 67, 115],
];
const spot = (x: number, y: number, w: number, h: number) =>
  `radial-gradient(ellipse ${w / 1.6}% ${h / 1.6}% at ${x / 1.6}% ${y / 1.6}%,black 68%,transparent)`;

export function TableExpression({ id, act }: { id: string; act?: FigureAct }) {
  if (!Object.hasOwn(seats, id)) return null;
  const [i, left, top, d, w, h] = seats[id as keyof typeof seats];
  const [x, y, u, v, m, n] = marks[i];
  const react =
    act === "sulk"
      ? sideEye
      : act === "laugh" || act === "proud"
        ? delight
        : null;
  function paint(url: string, mask: string, kind: string) {
    return (
      <span
        aria-hidden
        className={"yx-seat " + kind}
        style={{
          left: (100 * left) / w + "%",
          top: (100 * top) / h + "%",
          width: (100 * d) / w + "%",
          height: (100 * d) / h + "%",
          backgroundImage: `url("${url}")`,
          backgroundPosition: `${((i % 4) * 100) / 3}% ${(Math.floor(i / 4) * 100) / 3}%`,
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
    );
  }
  const blinkMask = [spot(x, y + 2, 32, 17), spot(u, v + 2, 29, 17)].join(",");
  const smileMask = [
    spot(x, y - 5, 36, 26),
    spot(u, v - 5, 32, 26),
    spot(m, n, 34, i === 2 ? 13 : 21),
  ].join(",");
  return (
    <>
      {paint(blink, blinkMask, "yx-blink")}
      {react && paint(react, smileMask, "yx-react")}
    </>
  );
}
