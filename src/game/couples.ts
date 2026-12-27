// The pairs the game recognises among the companions: two whose fates entwine (a pair arc, data/pairArcs.ts) or who
// share a night with the Sovereign (data/companions/jointScenes.ts). Each pair has a slot for an oil painting of the
// two of them, `couples/<key>` (and more as `<key>_2`, `<key>_3`): 4:3 like the Concord's duos, kept once their story
// is woven or their night has happened. Unpainted, nothing shows anywhere. Brief: scripts/couples-brief.ts.
import type { GameState } from "../types/game";
import type { JointScene, PairArc } from "../types/companionStory";
import { JOINT_SCENES, PAIR_ARCS } from "../data/companions";
import { arcDone } from "../data/pairArcs";
import { artFor } from "../data/artRegistry";

export interface Couple {
  /** The two ids in alphabetical order, joined by "_": the painting's file name. */
  key: string;
  a: string;
  b: string;
  /** Their entwined fates, if written. */
  arcs: PairArc[];
  /** The nights they share with the Sovereign. */
  nights: JointScene[];
}

/** One name for a pair, whichever of the two is given first. */
export const coupleKey = (a: string, b: string): string => [a, b].sort().join("_");

/** Pairs the Concord of Thrones already painted alone together (concord/<scene id>): they have theirs, so the brief
 *  and the art coverage ask for nothing more; a `couples/<key>` of them is still welcome. */
export const CONCORD_PAIRS: Record<string, string> = {
  fengling_lengshuang: "duo_lengshuang_fengling",
  chiyue_yemo: "bath_yemo_chiyue",
  huaqing_xinglan: "bath_huaqing_xinglan",
};

/** A pair may have up to three paintings: `<key>`, `<key>_2`, `<key>_3`. */
export const COUPLE_PAINTINGS = 3;
export const coupleArtIds = (key: string): string[] => Array.from({ length: COUPLE_PAINTINGS }, (_, i) => (i ? `${key}_${i + 1}` : key));

let list: Couple[] | undefined;
/** Every recognised pair, once each: the arcs' pairs in their order, then the pairs that only share a night. */
export function couples(): Couple[] {
  if (list) return list;
  const by = new Map<string, Couple>();
  const of = (x: string, y: string) => {
    const key = coupleKey(x, y);
    let c = by.get(key);
    if (!c) {
      const [a, b] = [x, y].sort();
      c = { key, a, b, arcs: [], nights: [] };
      by.set(key, c);
    }
    return c;
  };
  for (const arc of PAIR_ARCS) of(arc.a, arc.b).arcs.push(arc);
  for (const js of JOINT_SCENES) of(js.hostId, js.guestId).nights.push(js);
  list = [...by.values()];
  return list;
}

export const coupleOf = (a: string, b: string): Couple | undefined => couples().find((c) => c.key === coupleKey(a, b));

/** Their painting is yours to keep: a story of theirs is woven, or a night of theirs has happened. */
export function coupleEarned(state: GameState, c: Couple): boolean {
  return c.arcs.some((arc) => arcDone(state, arc)) || c.nights.some((js) => (state.sceneLog?.[`joint_${js.id}`]?.count ?? 0) > 0);
}

/** The pair's paintings that exist, in order: originals, or the "mid" copies for a picture inside a page. */
export function couplePaintings(key: string, size: false | "mid" = false): string[] {
  return coupleArtIds(key)
    .map((id) => artFor("couples", id, size))
    .filter((u): u is string => Boolean(u));
}

/** What heads a pair's woven story: their own paintings, else the Concord's painting of the two once you hold it. */
export function coupleShown(state: GameState, key: string, size: false | "mid" = false): string[] {
  const own = couplePaintings(key, size);
  if (own.length) return own;
  const scene = CONCORD_PAIRS[key];
  const url = scene && (state.concord?.seen ?? []).includes(scene) ? artFor("concord", scene, size) : undefined;
  return url ? [url] : [];
}
