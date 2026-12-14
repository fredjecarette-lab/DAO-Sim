// The Walk's journeys (owner, Dec 2026: “stays very visual with illustrations and lore text, not just a stat
// message”): a road to each of the fourteen regions, told at the start, at two waypoints and on arrival, over the
// region's painting, with the steles found along it.

export interface RouteStele {
  title: string;
  /** The words carved in the stone: a verse of 2-4 lines inside curly quotes. */
  inscription: string;
  /** Who carved it and why, 30-60 words. */
  note: string;
}

export interface RouteLore {
  /** The region's zone id (src/data/martial/zones.ts). */
  zoneId: string;
  /** The road's own name, e.g. “The Bamboo-Sea Path”. */
  road: string;
  /** Setting out, 40-70 words. */
  departure: string;
  /** At a third and at two thirds of the way. */
  waypoints: [{ name: string; text: string }, { name: string; text: string }];
  /** The destination reached, 90-140 words. */
  arrival: { name: string; text: string };
  /** Two steles found on this road. */
  steles: [RouteStele, RouteStele];
  /** What a companion who knows this kind of country says on the road; `{mate}` is their name. 25-45 words. */
  fitLine: string;
}
