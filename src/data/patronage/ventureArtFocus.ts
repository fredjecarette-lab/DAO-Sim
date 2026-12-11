// Where each venture painting's subject stands, as a horizontal position (0 = left edge, 100 = right edge) for
// `object-position`. The 16:9 paintings are cropped to a near-square in the full-screen scenes and the ledger rows;
// centred crops cut off companions painted off-centre. Set by hand per picture (Dec 2026); a new picture without an
// entry is centred.
export const VENTURE_ART_FOCUS: Record<string, number> = {
  baizhan: 60, chilian: 80, hanfeng: 75, huaqian: 35, linyue: 40, liuqing: 70, luchen: 50, mingyue: 60,
  qingcheng: 45, qingxue: 68, ruoxi: 75, shenlian: 72, sutang: 80, waner: 60, xiewuyou: 70, yunxi: 30,
  zhaolinyu: 80, chiyue: 70, huaqing: 30, lingxiao: 70, moqing: 70, qingmo: 70, shenyi: 40, xinglan: 30,
  yemo: 70, duguxue: 28, fengling: 50, fengzhi: 28, guwen: 70, lengshuang: 80, meiying: 28, qinshuang: 72,
  shuyao: 60, tieshan: 40, xiuyin: 28, xuanji: 5, yanfeiyan: 75, yanluo: 72, yanming: 32, yaoling: 32,
  yingxue: 30,
  trouble_extortion: 85, trouble_fire: 55, trouble_plague: 50, trouble_raid: 35, trouble_rival: 65,
  trouble_sabotage: 50, trouble_scandal: 95, trouble_storm: 50,
  // Troubles with their own painting: where the companion stands.
  trouble_chilian: 20, trouble_duguxue: 72, trouble_huaqing: 40, trouble_liuqing: 75, trouble_meiying: 65,
  trouble_moqing: 62, trouble_qinshuang: 30, trouble_ruoxi: 60, trouble_shenlian: 60, trouble_shuyao: 55,
  trouble_xinglan: 40, trouble_xuanji: 30, trouble_yingxue: 55, trouble_yunxi: 70,
};

/**
 * Troubles the shared painting of their kind doesn't fit (owner, Dec 2026: Yun Xi's drained spring showed the
 * sabotage painting's wrecked loom room). Each gets a painting of its own, ventures/trouble_<companion id>; until it
 * exists, the scene shows her venture's own painting (the place under threat) instead of the shared one.
 */
export const TROUBLE_OWN_PAINTING = [
  "yunxi", "chilian", "shenlian", "liuqing", "qinshuang", "huaqing", "yingxue", "xinglan", "xuanji", "duguxue",
  "ruoxi", "moqing", "meiying", "shuyao",
] as const;
const OWN = new Set<string>(TROUBLE_OWN_PAINTING);
export const troubleNeedsOwnPainting = (companionId: string): boolean => OWN.has(companionId);

/** `object-position` for a venture painting id (a companion id or trouble_<type>). */
export const ventureArtPosition = (artId: string, y = "50%"): string => `${VENTURE_ART_FOCUS[artId] ?? 50}% ${y}`;

/**
 * The painting is her dream: an ink sketch until you first fund it, then in full colour (a still CSS filter).
 */
export const ventureArtFilter = (tiersFunded: number): string | undefined =>
  tiersFunded >= 1 ? undefined : "grayscale(1) sepia(0.35) contrast(0.85) brightness(1.06)";
