// Realm names for cultivation data files that must not import gameData (keep in sync with REALMS).
export const REALM_NAMES_SHORT = [
  "Mortal Body",
  "Qi Condensation I",
  "Qi Condensation II",
  "Qi Condensation III",
  "Foundation Establishment",
  "Golden Core",
  "Nascent Soul",
  "Soul Transformation",
  "Void Tribulation",
  "Dao Sovereign",
  "Mahayana Ascension",
  "Half-Step Immortal",
  "True Immortal",
  "Eternal Dao Monarch",
  "Unbound Heaven",
  "World Bearer",
  "Primordial Origin",
  "Nameless Dao",
];

/**
 * The five great stages of the path (the last opens with the story's ending: game/breakthroughHold.ts). A flat "Realm 4/14" made a months-long, ever-steeper climb look
 * short; the stage says where you stand on the mountain instead.
 */
export const REALM_STAGES = [
  { name: "Mortal", from: 0, to: 3, blurb: "Tempering a mortal body into a vessel for Qi." },
  { name: "Spirit", from: 4, to: 7, blurb: "Foundation, core and soul: a true cultivator." },
  { name: "Saint", from: 8, to: 10, blurb: "Tribulations that shake the Nine Provinces." },
  { name: "Immortal", from: 11, to: 13, blurb: "The last steps under the Heavens." },
  { name: "Beyond", from: 14, to: 17, blurb: "Past the last page of the Script." },
] as const;

export function realmStage(realmIndex: number) {
  const i = Math.max(0, REALM_STAGES.findIndex((s) => realmIndex >= s.from && realmIndex <= s.to));
  return { ...REALM_STAGES[i], index: i };
}

/** "Mortal Stage" / "Spirit Stage · 2nd step" style label for a realm. */
export function realmStageLabel(realmIndex: number): string {
  const st = realmStage(realmIndex);
  return `${st.name} Stage`;
}
