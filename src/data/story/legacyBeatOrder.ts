/**
 * The main story's beat order before the story-led restructure (Dec 2026, story version 2). A save written before it
 * stores its place as indices into this order; normalizeState maps them to the same beat in the new chapters.
 */
export const LEGACY_BEAT_ORDER: string[][] = [
  ["ch1_b1", "ch1_b2", "ch1_b3", "ch1_b4", "ch1_b5", "ch1_b6"],
  ["ch2_b1", "ch2_b2", "ch2_b3", "ch2_b4", "ch2_b5", "ch2_b6"],
  ["ch3_b1", "ch3_b2", "ch3_b3", "ch3_b4", "ch3_b5", "ch3_b6"],
  ["ch4_b1", "ch4_b2", "ch4_b3", "ch4_b4", "ch4_b5", "ch4_b6"],
  ["ch5_b1", "ch5_b2", "ch5_b3", "ch5_b4", "ch5_b5", "ch5_b6"],
  ["ch6_b1", "ch6_b2", "ch6_b3", "ch6_b4", "ch6_b5", "ch6_b6"],
  ["ch7_b1", "ch7_b2", "ch7_b3", "ch7_b4", "ch7_b5", "ch7_b6"],
  ["ch8_b1", "ch8_b2", "ch8_b3", "ch8_b4", "ch8_b5", "ch8_b6"],
  ["ch9_b1", "ch9_b2", "ch9_b3", "ch9_b4", "ch9_b5", "ch9_b6", "ch9_b7"],
  ["ch10_b1", "ch10_b2", "ch10_b3", "ch10_b4", "ch10_b5", "ch10_b6"],
  ["ch11_b1", "ch11_b2", "ch11_b3", "ch11_b3h", "ch11_b4", "ch11_b4h", "ch11_b5", "ch11_b6"],
  ["ch12_b1", "ch12_b2", "ch12_b3", "ch12_b4", "ch12_b5", "ch12_b6"],
];

/**
 * The beat order of story version 2 (the first story-led tale, app-1.0.494/495). Version 3 moved the Throne and the
 * Inner Pavilion to Chapter IV and the Refinery to Chapter V, and added the Samsara scene to Chapter VIII.
 */
export const BEAT_ORDER_V2: string[][] = [
  ["ch1_b1", "ch1_root", "ch1_b2", "ch1_b3", "ch1_dao", "ch1_b4", "ch1_b5", "ch1_b6"],
  ["ch2_b1", "ch2_walk", "ch2_b2", "ch2_hunt", "ch2_b3", "ch2_vein", "ch2_b4", "ch2_b5", "ch2_b6"],
  ["ch3_b1", "ch3_kitchen", "ch3_b2", "ch3_throne", "ch3_b3", "ch3_talisman", "ch3_b4", "ch3_pavilion", "ch3_b5", "ch3_b6"],
  ["ch4_b1", "ch4_b2", "ch4_archive", "ch4_b3", "ch4_refine", "ch4_b4", "ch4_b5", "ch4_b6"],
  ["ch5_b1", "ch5_realms", "ch5_b2", "ch5_b3", "ch5_b4", "ch5_b5", "ch5_b6"],
  ["ch6_b1", "ch6_b2", "ch6_b3", "ch6_b4", "ch6_b5", "ch6_b6"],
  ["ch7_b1", "ch7_b2", "ch7_b3", "ch7_b4", "ch7_b5", "ch7_b6"],
  ["ch8_b1", "ch8_b2", "ch8_b3", "ch8_b4", "ch8_b5", "ch8_b6"],
  ["ch9_b1", "ch9_b2", "ch9_b3", "ch9_b4", "ch9_b5", "ch9_b6", "ch9_b7"],
  ["ch10_b1", "ch10_b2", "ch10_b3", "ch10_b4", "ch10_b5", "ch10_b6"],
  ["ch11_b1", "ch11_b2", "ch11_b3", "ch11_b3h", "ch11_b4", "ch11_b4h", "ch11_b5", "ch11_b6"],
  ["ch12_b1", "ch12_b2", "ch12_b3", "ch12_b4", "ch12_b5", "ch12_b6"],
];
