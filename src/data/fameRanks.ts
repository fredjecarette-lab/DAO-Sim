// What a great name is worth (review: nothing read Renown or Dread above 80, though a finished story brings over
// a thousand). Standings at 200, 500 and 1,000 give small lasting bonuses and a title of their own.

export interface FameRank {
  at: number;
  title: string;
  text: string;
  stonesPct?: number;
  powerPct?: number;
  qiPct?: number;
}

export const RENOWN_RANKS: FameRank[] = [
  { at: 200, title: "A Name in Every Teahouse", text: "+5% Spirit Stones", stonesPct: 0.05 },
  { at: 500, title: "Pillar of the Nine Provinces", text: "+10% Spirit Stones, +3% Qi", stonesPct: 0.1, qiPct: 0.03 },
  { at: 1000, title: "A Legend Still Living", text: "+15% Spirit Stones, +6% Qi", stonesPct: 0.15, qiPct: 0.06 },
];

export const DREAD_RANKS: FameRank[] = [
  { at: 200, title: "Whispered of After Dark", text: "+5% Power", powerPct: 0.05 },
  { at: 500, title: "A Shadow over the Provinces", text: "+10% Power, +5% Spirit Stones", powerPct: 0.1, stonesPct: 0.05 },
  { at: 1000, title: "The Terror Heaven Fears", text: "+15% Power, +8% Spirit Stones", powerPct: 0.15, stonesPct: 0.08 },
];

/** The highest standing reached on each scale, and the next one. */
export function fameStanding(fame: { renown: number; dread: number }) {
  const top = (ranks: FameRank[], v: number) => [...ranks].reverse().find((r) => v >= r.at) ?? null;
  const next = (ranks: FameRank[], v: number) => ranks.find((r) => v < r.at) ?? null;
  return {
    renown: top(RENOWN_RANKS, fame.renown),
    dread: top(DREAD_RANKS, fame.dread),
    nextRenown: next(RENOWN_RANKS, fame.renown),
    nextDread: next(DREAD_RANKS, fame.dread),
  };
}

/** Bonuses from both standings together. */
export function fameBonuses(fame: { renown: number; dread: number } | undefined) {
  const st = fameStanding(fame ?? { renown: 0, dread: 0 });
  const sum = (k: "stonesPct" | "powerPct" | "qiPct") => (st.renown?.[k] ?? 0) + (st.dread?.[k] ?? 0);
  return { stonesMult: 1 + sum("stonesPct"), powerMult: 1 + sum("powerPct"), qiMult: 1 + sum("qiPct") };
}
