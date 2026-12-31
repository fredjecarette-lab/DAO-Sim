// Where the thing made (or the one beside it) stands in each undertaking's painting (undertakings/<companion id>, 16:9), as
// `object-position` for the two crops: across for a square tile (the Collection Log), down for a wide card (its title sits on
// the calm left side). Set by eye (31 Dec 2026); one without an entry is centred.
const FOCUS: Record<string, [across: number, down: number]> = {
  linyue: [58, 15], waner: [92, 15], qingxue: [100, 70], shenlian: [96, 8], ruoxi: [38, 10], qingcheng: [100, 18], sutang: [68, 40],
  luchen: [92, 25], hanfeng: [78, 35], yunxi: [80, 50], mingyue: [72, 70], huaqian: [90, 60], xiewuyou: [30, 35], chilian: [90, 65],
  zhaolinyu: [80, 55], liuqing: [92, 15], baizhan: [70, 80], fengzhi: [56, 45], yaoling: [48, 45], xiuyin: [78, 55], guwen: [88, 75],
  xuanji: [74, 85], qinshuang: [72, 30], yingxue: [84, 65], yanfeiyan: [100, 0], lengshuang: [88, 85], duguxue: [100, 8],
  yanming: [92, 70], tieshan: [90, 25], fengling: [100, 30], meiying: [100, 70], shuyao: [34, 75], yanluo: [88, 50], yemo: [92, 80],
  shenyi: [100, 30], qingmo: [96, 85], lingxiao: [100, 10], moqing: [76, 45], huaqing: [62, 45], xinglan: [84, 45], chiyue: [92, 45],
};
export const undertakingArtPosition = (companionId: string): string => {
  const [x, y] = FOCUS[companionId] ?? [50, 50];
  return `${x}% ${y}%`;
};
