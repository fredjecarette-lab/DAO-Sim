// A fork in the road (owner, Dec 2026: “can the walking be made more fun”): with someone beside you whose scenes you
// have not all seen, the road now and then parts in two. What can be seen of each path hints at the scene it leads to:
// a story of theirs, a day remembered, somewhere private, or whatever the open ridge brings.
import type { Companion, SpiritWalkEncounter, WalkMood, WalkPath } from "../types/game";
import { artFor } from "./artRegistry";

/** What each path shows from the fork: its name and a line ({mate} is the one beside you). */
export const FORK_HINTS: Record<WalkPath, { label: string; hint: string }[]> = {
  stories: [
    { label: "Lantern light", hint: "{mate} looks that way twice, and says nothing yet." },
    { label: "An old milestone", hint: "{mate} knows the name cut into it." },
    { label: "Smoke from a hearth", hint: "It reminds {mate} of somewhere." },
  ],
  memories: [
    { label: "Familiar ground", hint: "You have both stood somewhere like this before." },
    { label: "Two sets of footprints", hint: "Old ones, side by side." },
    { label: "A tune on the wind", hint: "You last heard it together." },
  ],
  romance: [
    { label: "Running water", hint: "Out of sight of the road, and quiet." },
    { label: "Fallen petals", hint: "The path is narrow. You would have to walk close." },
    { label: "Moonlit steps", hint: "{mate} has already let go of the map." },
  ],
  everyday: [
    { label: "The open ridge", hint: "Wind, sky and whatever comes." },
    { label: "A goat track", hint: "Steep, silly and probably a mistake." },
    { label: "Voices ahead", hint: "Someone is having a livelier day than you." },
  ],
};

const FORK_TEXTS = [
  "The road parts around a split pine, and neither branch is on any map. {mate} stops beside you and looks down one, then the other. “You choose,” comes the verdict. “I chose last time.”",
  "A stone marker stands where the path divides. Rain has taken the words, so it points both ways and recommends neither. {mate} leans on it and waits for you.",
  "Mist lies in the hollow where the road forks. For a moment it lifts, and you see a little way down each path. {mate} has seen it too, and watches you make up your mind.",
  "Two paths, one worn by carts and one by feet, though which is which depends on where you stand. “Either gets us home,” says {mate}. “Only one of them is today’s.”",
];

const pick = <T,>(xs: readonly T[], rng: () => number): T => xs[Math.floor(rng() * xs.length) % xs.length];

/** Two paths: one toward a kind of scene still unseen, the other toward another such kind, or the open ridge. */
export function walkFork(c: Companion, unseen: readonly WalkMood[], zoneId: string | undefined, rng: () => number = Math.random): Omit<SpiritWalkEncounter, "id"> {
  const fill = (t: string) => t.replace(/\{mate\}/g, c.name);
  const first = pick(unseen, rng);
  const others: WalkPath[] = [...unseen.filter((k) => k !== first), "everyday"];
  const pair: WalkPath[] = [first, pick(others, rng)];
  if (rng() < 0.5) pair.reverse();
  return {
    kind: "fork",
    title: "The Road Forks",
    subtitle: `${c.name} · Two paths`,
    text: fill(pick(FORK_TEXTS, rng)),
    ...(zoneId ? { zoneId, ...(artFor("zones", zoneId) ? { art: { category: "zones", id: zoneId, wide: true } } : {}) } : {}),
    choices: pair.map((path) => {
      const h = pick(FORK_HINTS[path], rng);
      return { label: h.label, hint: fill(h.hint), path, tone: "neutral" as const, msg: `${h.label}, you decided, and ${c.name} fell into step beside you.` };
    }),
  };
}
