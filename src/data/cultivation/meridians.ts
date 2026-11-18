// Meridians & extraordinary vessels: 20 channels × 3 acupoints = 60 acupoints.
// Open them one by one (Qi + stones + time, sometimes a pill or life-skill material)
// for permanent bonuses. Completing a channel adds its own bonus.

import { CULTIVATION_TUNING as T } from "./tuning";

export type ChannelId =
  | "lung" | "large_intestine" | "stomach" | "spleen" | "heart" | "small_intestine"
  | "bladder" | "kidney" | "pericardium" | "triple_burner" | "gallbladder" | "liver"
  | "conception" | "governing" | "thrusting" | "girdle"
  | "yin_linking" | "yang_linking" | "yin_heel" | "yang_heel";

/** Bonuses a completed channel grants (fractions; chance / stat points). */
export interface ChannelBonus {
  qiMult?: number;
  tapQiMult?: number;
  powerMult?: number;
  gatherSpeed?: number;
  craftSpeed?: number;
  skillXp?: number;
  toxicityDecay?: number;
  deviationRisk?: number;
  breakBonus?: number;
  daoHeart?: number;
  comprehension?: number;
  foundation?: number;
  /** Extra dantian reserve capacity (share of realm Qi). */
  reserve?: number;
}

export interface ItemNeed {
  kind: "resource" | "pill" | "dish" | "herb";
  key: string;
  qty: number;
}

export interface ChannelDef {
  id: ChannelId;
  kind: "meridian" | "vessel";
  name: string;
  element: "metal" | "wood" | "water" | "fire" | "earth";
  /** Realm index needed to start opening this channel. */
  reqRealm: number;
  acupoints: [string, string, string];
  bonus: ChannelBonus;
  bonusText: string;
  /** Extra item needed for the third (deepest) acupoint. */
  deepItem?: ItemNeed;
}

export const CHANNELS: ChannelDef[] = [
  // --- 12 primary meridians ----------------------------------------------------------
  { id: "lung", kind: "meridian", name: "Lung Meridian", element: "metal", reqRealm: 0, acupoints: ["Zhongfu", "Chize", "Shaoshang"], bonus: { tapQiMult: 0.05 }, bonusText: "+5% meditation Qi" },
  { id: "stomach", kind: "meridian", name: "Stomach Meridian", element: "earth", reqRealm: 0, acupoints: ["Chengqi", "Tianshu", "Zusanli"], bonus: { qiMult: 0.05 }, bonusText: "+5% idle Qi" },
  { id: "heart", kind: "meridian", name: "Heart Meridian", element: "fire", reqRealm: 0, acupoints: ["Jiquan", "Shaohai", "Shenmen"], bonus: { daoHeart: 5 }, bonusText: "+5 Dao Heart" },
  { id: "spleen", kind: "meridian", name: "Spleen Meridian", element: "earth", reqRealm: 1, acupoints: ["Yinbai", "Sanyinjiao", "Dabao"], bonus: { toxicityDecay: 0.15 }, bonusText: "Pill toxicity fades 15% faster", deepItem: { kind: "resource", key: "dew_grass", qty: 6 } },
  { id: "large_intestine", kind: "meridian", name: "Large Intestine Meridian", element: "metal", reqRealm: 1, acupoints: ["Shangyang", "Hegu", "Yingxiang"], bonus: { powerMult: 0.03 }, bonusText: "+3% combat power", deepItem: { kind: "resource", key: "copper_ore", qty: 10 } },
  { id: "small_intestine", kind: "meridian", name: "Small Intestine Meridian", element: "fire", reqRealm: 2, acupoints: ["Shaoze", "Houxi", "Tinggong"], bonus: { gatherSpeed: 0.04 }, bonusText: "+4% gathering speed", deepItem: { kind: "resource", key: "pine_resin", qty: 6 } },
  { id: "bladder", kind: "meridian", name: "Bladder Meridian", element: "water", reqRealm: 2, acupoints: ["Jingming", "Weizhong", "Zhiyin"], bonus: { craftSpeed: 0.04 }, bonusText: "+4% crafting speed", deepItem: { kind: "resource", key: "jade_carp", qty: 3 } },
  { id: "kidney", kind: "meridian", name: "Kidney Meridian", element: "water", reqRealm: 3, acupoints: ["Yongquan", "Taixi", "Shufu"], bonus: { reserve: 0.1 }, bonusText: "+10% dantian reserve", deepItem: { kind: "pill", key: "qiPill", qty: 2 } },
  { id: "pericardium", kind: "meridian", name: "Pericardium Meridian", element: "fire", reqRealm: 3, acupoints: ["Tianchi", "Neiguan", "Zhongchong"], bonus: { deviationRisk: 0.02 }, bonusText: "−2% Qi deviation risk", deepItem: { kind: "resource", key: "cloud_mushroom", qty: 4 } },
  { id: "triple_burner", kind: "meridian", name: "Triple Burner Meridian", element: "fire", reqRealm: 4, acupoints: ["Guanchong", "Waiguan", "Sizhukong"], bonus: { skillXp: 0.05 }, bonusText: "+5% all life-skill XP", deepItem: { kind: "resource", key: "spirit_ginseng", qty: 3 } },
  { id: "gallbladder", kind: "meridian", name: "Gallbladder Meridian", element: "wood", reqRealm: 4, acupoints: ["Tongziliao", "Fengchi", "Zuqiaoyin"], bonus: { breakBonus: 3 }, bonusText: "+3% breakthrough chance", deepItem: { kind: "resource", key: "spirit_crystal", qty: 3 } },
  { id: "liver", kind: "meridian", name: "Liver Meridian", element: "wood", reqRealm: 5, acupoints: ["Dadun", "Taichong", "Qimen"], bonus: { powerMult: 0.03 }, bonusText: "+3% combat power", deepItem: { kind: "resource", key: "frost_lotus", qty: 3 } },
  // --- 8 extraordinary vessels (from Foundation Establishment) -------------------------
  { id: "conception", kind: "vessel", name: "Conception Vessel", element: "water", reqRealm: 4, acupoints: ["Huiyin", "Qihai", "Chengjiang"], bonus: { reserve: 0.25 }, bonusText: "+25% dantian reserve", deepItem: { kind: "pill", key: "ginsengPill", qty: 1 } },
  { id: "governing", kind: "vessel", name: "Governing Vessel", element: "fire", reqRealm: 4, acupoints: ["Changqiang", "Dazhui", "Baihui"], bonus: { foundation: 8 }, bonusText: "+8 foundation", deepItem: { kind: "resource", key: "snow_lotus", qty: 2 } },
  { id: "thrusting", kind: "vessel", name: "Thrusting Vessel", element: "earth", reqRealm: 6, acupoints: ["Qichong", "Henggu", "Youmen"], bonus: { breakBonus: 5 }, bonusText: "+5% breakthrough chance", deepItem: { kind: "resource", key: "earth_marrow", qty: 1 } },
  { id: "girdle", kind: "vessel", name: "Girdle Vessel", element: "wood", reqRealm: 6, acupoints: ["Daimai", "Wushu", "Weidao"], bonus: { deviationRisk: 0.03, toxicityDecay: 0.2 }, bonusText: "−3% deviation risk · toxicity fades 20% faster", deepItem: { kind: "dish", key: "koi_banquet", qty: 1 } },
  { id: "yin_linking", kind: "vessel", name: "Yin Linking Vessel", element: "water", reqRealm: 8, acupoints: ["Zhubin", "Fushe", "Lianquan"], bonus: { daoHeart: 5, comprehension: 5 }, bonusText: "+5 Dao Heart · +5 Comprehension", deepItem: { kind: "resource", key: "moon_pearl", qty: 1 } },
  { id: "yang_linking", kind: "vessel", name: "Yang Linking Vessel", element: "metal", reqRealm: 8, acupoints: ["Jinmen", "Yangjiao", "Fengfu"], bonus: { powerMult: 0.06 }, bonusText: "+6% combat power", deepItem: { kind: "resource", key: "dragon_bone", qty: 1 } },
  { id: "yin_heel", kind: "vessel", name: "Yin Heel Vessel", element: "water", reqRealm: 10, acupoints: ["Zhaohai", "Jiaoxin", "Jingming"], bonus: { qiMult: 0.08 }, bonusText: "+8% idle Qi", deepItem: { kind: "resource", key: "star_ray", qty: 1 } },
  { id: "yang_heel", kind: "vessel", name: "Yang Heel Vessel", element: "metal", reqRealm: 10, acupoints: ["Shenmai", "Pucan", "Fengchi"], bonus: { tapQiMult: 0.08, powerMult: 0.04 }, bonusText: "+8% meditation Qi · +4% combat power", deepItem: { kind: "resource", key: "qilin_horn", qty: 1 } },
];

export const ACUPOINT_COUNT = CHANNELS.length * 3;

export function acupointId(channel: ChannelId, index: number): string {
  return `${channel}:${index}`;
}

export function parseAcupoint(id: string): { channel: ChannelDef; index: number } | null {
  const [cid, idx] = id.split(":");
  const channel = CHANNELS.find((c) => c.id === cid);
  const index = Number(idx);
  if (!channel || !(index >= 0 && index < 3)) return null;
  return { channel, index };
}

/** All acupoint ids in the recommended opening order (chart order, realm-gated). */
export const ACUPOINT_ORDER: string[] = [...CHANNELS]
  .sort((a, b) => a.reqRealm - b.reqRealm)
  .flatMap((c) => [0, 1, 2].map((i) => acupointId(c.id, i)));

/** Cost of opening the n-th acupoint (n = how many are already open). */
export function acupointCost(openedCount: number, layerQi: number) {
  return {
    stones: Math.round(T.acupointStoneBase * Math.pow(T.acupointStoneGrowth, openedCount)),
    seconds: Math.round(T.acupointTimeSec * Math.pow(T.acupointTimeGrowth, openedCount)),
    qi: Math.round(layerQi * T.acupointLayerShare),
  };
}

export function completedChannels(opened: string[]): ChannelDef[] {
  const set = new Set(opened);
  return CHANNELS.filter((c) => [0, 1, 2].every((i) => set.has(acupointId(c.id, i))));
}

/** Sum of every completed channel's bonus. */
export function channelBonuses(opened: string[]): Required<ChannelBonus> {
  const out: Required<ChannelBonus> = {
    qiMult: 0, tapQiMult: 0, powerMult: 0, gatherSpeed: 0, craftSpeed: 0, skillXp: 0,
    toxicityDecay: 0, deviationRisk: 0, breakBonus: 0, daoHeart: 0, comprehension: 0, foundation: 0, reserve: 0,
  };
  completedChannels(opened).forEach((c) => {
    for (const [k, v] of Object.entries(c.bonus) as [keyof ChannelBonus, number][]) out[k] += v;
  });
  return out;
}

/** The next acupoints a free "open N acupoints" reward (Meridian Pill, tempering…) would open. */
export function nextFreeAcupoints(opened: string[], realmIndex: number, n: number): string[] {
  const set = new Set(opened);
  const out: string[] = [];
  for (const id of ACUPOINT_ORDER) {
    if (out.length >= n) break;
    if (set.has(id)) continue;
    const p = parseAcupoint(id);
    if (!p || p.channel.reqRealm > realmIndex) continue;
    if (p.index > 0 && !set.has(acupointId(p.channel.id, p.index - 1)) && !out.includes(acupointId(p.channel.id, p.index - 1))) continue;
    out.push(id);
  }
  return out;
}
