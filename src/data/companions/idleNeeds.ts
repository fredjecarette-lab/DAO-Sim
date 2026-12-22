// Idle thoughts (the roster card's little quote) that bring in another companion where the name check in
// costars.ts can't see it: by an epithet (“the frost saintess”) or a bare given name (“Wan'er”). Each waits until
// everyone listed has joined. Keyed by companion id, then the index of the line in her pack's idleThoughts.
export const IDLE_NEEDS: Record<string, Record<number, string[]>> = {
  linyue: {
    6: ["waner"], // Wan'er
  },
  sutang: {
    3: ["linyue"], // Little Mushroom
    6: ["waner"], // Wan'er
  },
  waner: {
    0: ["qingxue"], // the frost saintess
    2: ["linyue"], // the little healer
    6: ["linyue"], // the little healer
  },
  luchen: {
    6: ["huaqian"], // the assassin
  },
  hanfeng: {
    6: ["xiewuyou"], // the fan man
  },
  yunxi: {
    0: ["linyue"], // Little Yue
  },
  shenlian: {
    6: ["qingxue"], // the Azure Peak saintess
  },
  ruoxi: {
    2: ["qingxue"], // the Azure Peak saintess
  },
  mingyue: {
    3: ["waner"], // Wan'er
  },
  huaqian: {
    4: ["waner"], // Wan'er
  },
  xiewuyou: {
    1: ["waner"], // Wan'er
  },
  chilian: {
    6: ["waner"], // Wan'er
  },
  qingcheng: {
    1: ["waner"], // Wan'er
  },
  baizhan: {
    1: ["zhaolinyu"], // Linyu
  },
  yingxue: {
    4: ["zhaolinyu"], // the heiress
  },
  yanming: {
    4: ["duguxue"], // Xue
  },
  tieshan: {
    2: ["duguxue"], // Xue
  },
  meiying: {
    3: ["shuyao"], // the ghost
  },
  shuyao: {
    1: ["meiying"], // the fox
  },
  yemo: {
    3: ["shuyao"], // the ghost bride
  },
  lingxiao: {
    4: ["huaqing"], // the Empress
  },
  chiyue: {
    0: ["xinglan"], // Heaven's Daughter
  },
};
