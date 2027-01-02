import type { Face } from "../terrace/acting";
import { ease } from "./performance";

const width = 224,
  height = 216;
// In pixels, positive values lift. Keep both lids, gaze and cheek shadows
// on one painting even when the mouth and brow positions change.
const cues: Record<Face, [number, number, number, number]> = {
  watch: [0, 0, 0, 0],
  closed: [0, 0, 0, 0],
  smile: [4, 3.8, 0.6, 0.6],
  wry: [3.2, 0, 2.4, 0],
  cold: [-3.5, -3, -3, -2.8],
  sad: [-1, -1, 3.2, 3],
  surprise: [-1.6, -1.6, 4.2, 4.2],
};
// Landmarks belong to each drawing, so a change of angle never moves a
// blink onto the cheek. Coordinates are in the small runtime texture.
const landmarks = {
  lotus: [82, 76, 158, 89, 91, 157, 134, 162],
  direct: [80, 78, 159, 83, 91, 158, 139, 161],
  lowered: [91, 90, 169, 99, 91, 168, 132, 169],
};
export type Gaze = keyof typeof landmarks;
export function teaFace(
  open: HTMLImageElement,
  closed: HTMLImageElement,
  gaze: Gaze,
) {
  const [lx, ly, rx, ry, mouthL, lipL, mouthR, lipR] = landmarks[gaze];
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  function read(source: HTMLImageElement) {
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(source, 0, 0, width, height);
    return ctx.getImageData(0, 0, width, height).data;
  }
  const eyes = read(open),
    lids = read(closed);
  const pixels = ctx.createImageData(width, height);
  const data = pixels.data;
  // Register the face once, feather only into the hairline and jaw.
  const weights = new Float32Array(data.length);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const falloff = (cx: number, cy: number, rx: number, ry: number) =>
        1 - ease(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2);
      // Only the eyelid region may change during a blink. A second
      // painting must not shift the nose, cheek or mouth even a pixel.
      const mask = ease(
        Math.max(
          1 - ((x - lx) / 45) ** 2 - ((y - ly) / 23) ** 2,
          1 - ((x - rx) / 39) ** 2 - ((y - ry) / 22) ** 2,
        ) * 2.35,
      );
      for (let channel = i; channel < i + 3; channel++)
        lids[channel] = eyes[channel] + mask * (lids[channel] - eyes[channel]);
      weights[i] = falloff(mouthL, lipL, 26, 25);
      weights[i + 1] = falloff(mouthR, lipR, 22, 22);
      weights[i + 2] = falloff(lx + 17, ly - 24, 48, 20);
      weights[i + 3] = falloff(rx - 8, ry - 22, 35, 18);
      // The far earring and the neck stay with the costume.
      const jaw = 206 - Math.max(0, y - 105) * 0.84;
      data[i + 3] =
        255 * ease(Math.min(x - 14, jaw - x, y * 0.68, height - y - 1) / 16);
    }
  let previous = "";
  return {
    canvas,
    update(a: Face, b: Face, f: number, blink: number) {
      const key = [a, b, a === b ? 1 : f, blink].join("/");
      if (key === previous) return false;
      previous = key;
      const [left, right, browL, browR] = cues[a].map(
        (v, i) => v + (cues[b][i] - v) * f,
      );
      for (let i = 0; i < data.length; i += 4) {
        const offset =
          left * weights[i] +
          right * weights[i + 1] +
          browL * weights[i + 2] +
          browR * weights[i + 3];
        const row = Math.floor(offset),
          t = offset - row,
          j = i + row * width * 4;
        for (let c = 0; c < 3; c++) {
          const s = j + c;
          const p = eyes[s] + blink * (lids[s] - eyes[s]);
          if (!t) {
            data[i + c] = p;
            continue;
          }
          const next = s + width * 4;
          data[i + c] =
            p + t * (eyes[next] + blink * (lids[next] - eyes[next]) - p);
        }
      }
      ctx.putImageData(pixels, 0, 0);
      return true;
    },
  };
}
