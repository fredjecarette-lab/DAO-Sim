// The fourteen regions of the world are the fourteen hunting grounds (src/data/martial/zones.ts), one per
// realm of power. Gathering spot n of every craft opens at the same realm as hunting ground n, so it lies
// in that region: the region's painting (art zones/<id>) serves the hunt and all five gathering crafts.
import type { GatheringNodeDef } from "../types/game";
import { ZONES } from "./martial/zones";
import { GATHERING_NODES } from "./skills/nodes";

/** Index into ZONES of the region a gathering spot lies in. */
export function regionIndexOf(node: Pick<GatheringNodeDef, "reqRealm">): number {
  const realm = node.reqRealm ?? 0;
  const i = ZONES.findIndex((z) => z.realmIndex === realm);
  return i >= 0 ? i : Math.min(ZONES.length - 1, Math.max(0, realm));
}

/** Every gathering spot in a region (all crafts), in craft order. */
export function gatheringInRegion(zoneIndex: number): GatheringNodeDef[] {
  return GATHERING_NODES.filter((n) => regionIndexOf(n) === zoneIndex);
}
