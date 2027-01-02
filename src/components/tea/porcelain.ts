import { ease } from "./performance";

// Geometry in the same rig coordinates as the spout and the lip of the cup.
export function stream(
  svg: SVGSVGElement,
  t: number,
  amount: number,
  breath: number,
  lift: number,
  steam: number,
  raise: number,
  reach: number,
  cpu: boolean,
) {
  const group = svg.querySelector("g")!;
  const water = svg.querySelector("path")!;
  const shine = svg.querySelectorAll("path")[1];
  const a = amount * 0.108,
    dx = 80 + 3 * breath,
    dy = 40 + lift - 6 * breath;
  const x = cpu
    ? dx + 468
    : dx + 350 + 118 * Math.cos(a) - 8 * Math.sin(a) + 3 * amount;
  const y = dy + 724 + 118 * Math.sin(a) + 8 * Math.cos(a) - 23 * amount;
  const width = ease((amount - 0.43) / 0.34);
  const d = `M${x} ${y} q${12 + Math.sin(17 * t)} 0 ${dx + 491 - x} ${778 + dy - y}`;
  water.setAttribute("d", d);
  shine.setAttribute("d", d);
  water.style.strokeWidth = String(7 * width);
  shine.style.strokeWidth = String(3 * width);
  shine.style.strokeDashoffset = String(-t * 142);
  group.style.opacity = String(steam);
  group.setAttribute(
    "transform",
    `translate(${dx + 475},${dy + 476 - 14 * raise + reach})`,
  );
}
