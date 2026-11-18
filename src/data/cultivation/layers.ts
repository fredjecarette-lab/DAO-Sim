// Minor stages: every realm has 9 layers. `qi` stays "Qi gathered in this realm"
// (0 … realm total); the layer is derived from it, so old code that caps at the realm
// total keeps working and offline gains roll through layers by themselves.

import { CULTIVATION_TUNING as T } from "./tuning";

export function realmQiTotal(realmIndex: number): number {
  return T.realmQi[Math.max(0, Math.min(T.realmQi.length - 1, realmIndex))];
}

/** Qi needed (from the start of the realm) to begin each layer; index 0 = layer 1 = 0. */
export function layerStarts(realmIndex: number): number[] {
  const total = realmQiTotal(realmIndex);
  const starts: number[] = [];
  let acc = 0;
  for (let i = 0; i < T.layers; i += 1) {
    starts.push(Math.round(acc * total));
    acc += T.layerWeights[i];
  }
  return starts;
}

export function qiAtLayerStart(realmIndex: number, layer: number): number {
  return layerStarts(realmIndex)[Math.max(1, Math.min(T.layers, layer)) - 1];
}

/** Layer 1..9 for this much Qi in the realm. */
export function layerOf(realmIndex: number, qi: number): number {
  const starts = layerStarts(realmIndex);
  let layer = 1;
  for (let i = 1; i < starts.length; i += 1) if (qi >= starts[i]) layer = i + 1;
  return layer;
}

export interface LayerProgress {
  layer: number;
  stage: string;
  /** Qi at which this layer started / its size. */
  start: number;
  size: number;
  /** Qi gathered inside this layer. */
  into: number;
  frac: number;
  /** Peak layer and the realm's Qi is full: ready for the big breakthrough. */
  peakFull: boolean;
}

export function layerProgress(realmIndex: number, qi: number): LayerProgress {
  const total = realmQiTotal(realmIndex);
  const layer = layerOf(realmIndex, qi);
  const starts = layerStarts(realmIndex);
  const start = starts[layer - 1];
  const end = layer < T.layers ? starts[layer] : total;
  const size = Math.max(1, end - start);
  const into = Math.max(0, Math.min(size, qi - start));
  return { layer, stage: T.stageNames[layer], start, size, into, frac: into / size, peakFull: qi >= total };
}

export function layerLabel(layer: number): string {
  return `${T.stageNames[layer]} · Layer ${layer}`;
}

/** Key used to remember the last layer the player saw (realm*10 + layer). */
export function layerKey(realmIndex: number, qi: number): number {
  return realmIndex * 10 + layerOf(realmIndex, qi);
}
