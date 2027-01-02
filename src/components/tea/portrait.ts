import type { Gaze } from "./face";
import type { Outfit } from "./performance";
import lotus from "./lotus.webp";
import lotusLids from "./lotusLids.webp";
import direct from "./direct.webp";
import directLids from "./directLids.webp";
import lowered from "./lowered.webp";
import loweredLids from "./loweredLids.webp";

const eyes = {
  lotus: [lotus, lotusLids],
  direct: [direct, directLids],
  lowered: [lowered, loweredLids],
};
// Hold the same head through the scene, even when her hands change pose.
type Blocking = [gaze: Gaze, incline: number, offset: number];
const directions: Record<string, Blocking> = {
  yunxi_t01: ["lotus", -2, 2],
  yunxi_t02: ["lotus", 0, 0],
  yunxi_t03: ["lowered", 1, -3],
  yunxi_t04: ["lowered", -2, 3],
  yunxi_t05: ["lotus", 2, -2],
  yunxi_t06: ["direct", -3, 1],
  yunxi_t07: ["direct", 1, -2],
  yunxi_t08: ["lowered", 2, 2],
  yunxi_t09: ["direct", -1, 0],
  yunxi_t10: ["lotus", 2, 2],
  yunxi_life01: ["direct", -2, 2],
  yunxi_life02: ["lotus", 3, -2],
  yunxi_life03: ["lotus", -2, 3],
  yunxi_life04: ["direct", 1, -3],
  yunxi_life05: ["lowered", 2, -1],
  yunxi_life06: ["lowered", -1, 2],
  yunxi_life07: ["direct", -2, -2],
  yunxi_life08: ["lotus", 3, 1],
  yunxi_life09: ["lowered", -2, -2],
  yunxi_life10: ["direct", 0, 2],
};
export function portrait(id: string, outfit: Outfit) {
  const [gaze, incline, offset] = directions[id] ?? directions.yunxi_t02;
  const [head, lids] = eyes[gaze];
  const tilt =
    id !== "yunxi_t02"
      ? 0
      : outfit === "moon"
        ? 2
        : outfit === "summer"
          ? -2
          : 0;
  return { head, lids, gaze, incline: incline + tilt, offset };
}
