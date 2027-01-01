/**
 * The pictures of a realm maiden seated at the game table (`tablefigures/<companion id>_<seat>`, TABLE_FIGURES_BRIEF.md; cut by
 * scripts/table-figures.py): four by day, four late at night, the outfits you can choose for her, and how she takes a game's end.
 */
export const DAY_SEATS = ["day1", "day2", "day3", "day4"] as const;
export const NIGHT_SEATS = ["night1", "night2", "night3", "night4"] as const;
export const SEATED_OUTFITS = ["court", "festival", "winter", "spring", "summer", "autumn"] as const;
/** An outfit painted in another one's place (Chi Yue's first spring dress is not for the table). */
export const OUTFIT_INSTEAD: Record<string, string> = { chiyue_spring: "chiyue_spring2" };
/** The seats painted again with how she takes it: the same picture but for her face and hands. */
export const MIEN_SEATS = ["day1", "night1"] as const;
export type Mien = "pleased" | "beaten";

export const seatedOutfit = (id: string, outfit: string): string => OUTFIT_INSTEAD[`${id}_${outfit}`] ?? `${id}_${outfit}`;
/** Every picture a maiden is to have at the table. */
export const tableSeatIds = (id: string): string[] => [
  ...[...DAY_SEATS, ...NIGHT_SEATS].map((s) => `${id}_${s}`),
  ...MIEN_SEATS.flatMap((s) => [`${id}_${s}_pleased`, `${id}_${s}_beaten`]),
  ...SEATED_OUTFITS.map((o) => seatedOutfit(id, o)),
];
