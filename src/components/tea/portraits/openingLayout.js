// Neck pivot, skull, clavicles, waist and rib bounds are registered on the
// existing 512 x 768 mesh. Eye corners and lights are in 1086 x 1448 ink space.
const warm = "255,172,78",
  cool = "165,220,255";
import { storyLayouts, chapters } from "./storyPaintings.js";
export const sequence = {
  ...chapters,
  yunxi_t03: ["yunxi_t03", "yunxi_t03b", "yunxi_t03b"],
  yunxi_t06: ["yunxi_t06", "yunxi_t06", "yunxi_t06"],
  yunxi_t07: ["yunxi_t07", "yunxi_t07b", "yunxi_t07c"],
  yunxi_t09: ["yunxi_t09", "yunxi_t09b", "yunxi_t09"],
};
export const layouts = {
  ...storyLayouts,
  yunxi_life06a: { ...storyLayouts.yunxi_life06a, energy: 0.16 },
  yunxi_life06: { ...storyLayouts.yunxi_life06, energy: 0 },
  yunxi_t08b: { ...storyLayouts.yunxi_t08b, energy: 0.24 },
  yunxi_life07: { ...storyLayouts.yunxi_life07, energy: 0.3 },
  yunxi_life08c: { ...storyLayouts.yunxi_life08c, energy: 0.34 },
  yunxi_t03b: {
    bones: [343, 229, 337, 128, 81, 261, 423, 342, 112, 1],
    locks: [456, 269, 51, 99],
    wind: [1.2, -0.4],
    eyes: [
      [657, 301, 616, 295, "#d4b8af", "#a1766c"],
      [693, 292, 741, 275, "#e2c6bd", "#996960"],
    ],
    glow: [[213, 1070, 67, cool, 0.22]],
    gesture: [-0.61, 0.5, 0, 0.7],
    delay: 0.92,
  },
  yunxi_t07b: {
    bones: [299, 215, 287, 125, 83, 247, 411, 307, 115, -1],
    locks: [149, 315, 76, 108],
    wind: [-1.6, 0.65],
    eyes: [
      [641, 271, 590, 277, "#d2b1ad", "#956a68"],
      [679, 263, 718, 244, "#d8b7b2", "#91645e"],
    ],
    glow: [
      [983, 133, 109, warm, 0.53],
      [55, 495, 36, warm, 0.34],
      [327, 423, 16, warm, 0.36],
    ],
    gesture: [0.45, -1, 0, 0.61],
    delay: 0.28,
  },
  yunxi_t07c: {
    bones: [308, 248, 283, 150, 86, 278, 441, 337, 119, 1],
    locks: [438, 252, 67, 58],
    wind: [1.6, 0.44],
    eyes: [
      [542, 375, 516, 380, "#d8b6a7", "#9c6a5a"],
      [574, 364, 615, 342, "#d2ada3", "#915b53"],
    ],
    glow: [
      [962, 180, 120, warm, 0.49],
      [324, 774, 34, warm, 0.38],
      [156, 133, 57, cool, 0.16],
    ],
    gesture: [-0.6, 0.85, 0, 1.14],
    delay: 0.13,
  },
  yunxi_t09b: {
    bones: [265, 226, 257, 131, 84, 260, 425, 285, 122, -1],
    locks: [124, 285, 83, 98],
    wind: [-1.6, 0.6],
    eyes: [
      [568, 314, 517, 302, "#e2c4ba", "#a1756c"],
      [610, 313, 651, 295, "#d7b6ac", "#96685e"],
    ],
    glow: [
      [53, 935, 114, warm, 0.64],
      [429, 1168, 108, cool, 0.39],
    ],
    gesture: [0.54, -0.74, 0, 0.4],
    delay: 0.67,
  },
  yunxi_t03: {
    bones: [313, 227, 320, 138, 84, 260, 409, 333, 113, 1],
    locks: [438, 285, 60, 101],
    wind: [1.35, -0.32],
    eyes: [
      [619, 334, 591, 329, "#d1b3ac", "#a17771"],
      [651, 328, 697, 313, "#e0c3bb", "#ad8580"],
    ],
    glow: [
      [530, 785, 59, cool, 0.23],
      [278, 625, 78, cool, 0.25],
      [432, 630, 58, cool, 0.16],
    ],
    gesture: [0.55, 1.3, 0, 1.6],
    delay: 0.46,
  },
  yunxi_t06: {
    bones: [273, 222, 266, 126, 79, 253, 422, 275, 111, -1],
    locks: [106, 332, 76, 108],
    wind: [-1.6, 0.6],
    eyes: [
      [561, 298, 510, 290, "#dfbeb4", "#966e65"],
      [606, 296, 653, 279, "#e1c4bc", "#ad8580"],
    ],
    glow: [
      [178, 565, 106, warm, 0.16],
      [989, 907, 87, warm, 0.2],
    ],
    gesture: [-0.7, -0.3, 0, 1.35],
    delay: 0.6,
  },
  yunxi_t07: {
    bones: [293, 192, 303, 128, 63, 235, 365, 293, 76, 1],
    locks: [418, 241, 81, 75],
    wind: [1.65, -1.3],
    eyes: [[553, 281, 576, 273, "#cdb4b1", "#9d7773", true]],
    glow: [
      [964, 210, 119, warm, 0.59],
      [352, 967, 30, warm, 0.45],
      [134, 1066, 16, warm, 0.34],
    ],
    gesture: [-0.45, 0.2, 0, 2.4],
    delay: 0,
  },
  yunxi_t09: {
    bones: [265, 226, 257, 131, 84, 260, 425, 285, 122, -1],
    locks: [124, 285, 83, 98],
    wind: [-1.6, 0.6],
    eyes: [
      [576, 326, 522, 316, "#cfb0a9", "#966962"],
      [620, 318, 661, 299, "#d8b7b0", "#986961"],
    ],
    glow: [
      [53, 935, 114, warm, 0.64],
      [396, 1123, 49, cool, 0.2],
    ],
    gesture: [-0.55, -0.7, 0.1, 1.2],
    delay: 0.22,
  },
};
