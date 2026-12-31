// The duet: they play a phrase, you play it back, and it grows; at the end you find the last note yourself (whatever
// you choose, they find the harmony). Five strings, the five old notes: gong, shang, jue, zhi, yu.
export const STRINGS = [
  { glyph: "宮", name: "Gong", freq: 146.83 },
  { glyph: "商", name: "Shang", freq: 164.81 },
  { glyph: "角", name: "Jue", freq: 185.0 },
  { glyph: "徵", name: "Zhi", freq: 220.0 },
  { glyph: "羽", name: "Yu", freq: 246.94 },
] as const;

/** Tunes of eight notes, each a small shape that comes home (or nearly: the last note is yours). */
const TUNES: number[][] = [
  [0, 1, 2, 4, 3, 2, 1, 2],
  [4, 3, 2, 3, 1, 0, 1, 3],
  [2, 2, 3, 4, 3, 1, 2, 0],
  [3, 4, 3, 2, 0, 1, 2, 3],
  [0, 2, 3, 2, 4, 3, 1, 1],
  [4, 4, 3, 1, 2, 3, 0, 2],
  [1, 2, 4, 2, 3, 0, 1, 2],
  [3, 1, 2, 0, 2, 4, 3, 1],
];
/** How much of the tune each phrase holds. */
export const PHRASES = [3, 5, 7, 8];
export const duetTune = (n: number): number[] => TUNES[((n % TUNES.length) + TUNES.length) % TUNES.length];

/** The note they lay beside yours: a third string away, so that it always sounds. */
export const harmony = (s: number): number => (s + (s >= 3 ? -3 : 2) + 5) % 5;

/** 0..1: three slips still leave something. */
export const duetQuality = (slips: number): number => Math.max(0.2, 1 - slips * 0.16);
