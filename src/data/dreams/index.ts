// Every woman's dream (types.ts), keyed by companion id, plus the hooks that thread it through the rest of the game:
// her messages join the reach-outs (gated by how far the dream has come) and a realm sovereign's court greetings
// grow once you are wed. Engine: src/game/dreams.ts.
import type { Dream } from "./types";
import { DREAMS_A } from "./dreamsA";
import { DREAMS_B } from "./dreamsB";
import { DREAMS_C } from "./dreamsC";
import { DREAMS_D } from "./dreamsD";
import { DREAMS_E } from "./dreamsE";
import { DREAMS_F } from "./dreamsF";
import { DREAMS_G } from "./dreamsG";
import { DREAMS_H } from "./dreamsH";
import { REACH_OUTS } from "../companions";
import { getDomainCourtByCompanion } from "../domains";
import { installNameVariables } from "../../game/playerName";

export const DREAMS: Record<string, Dream> = { ...DREAMS_A, ...DREAMS_B, ...DREAMS_C, ...DREAMS_D, ...DREAMS_E, ...DREAMS_F, ...DREAMS_G, ...DREAMS_H };

/** The story flag set when the dream reaches `stage` (0 = told; 1–5 = chapters done, 5 = fulfilled). */
export const dreamFlag = (id: string, stage: number) => (stage === 0 ? `dream_${id}_told` : `dream_${id}_${stage}`);

let installed = false;
/** Threads the dreams' notes and court greetings into the shared tables, once, on first use (never at module load,
 *  so import order can't matter). */
export function installDreams() {
  if (installed) return;
  installed = true;
  for (const [id, d] of Object.entries(DREAMS)) {
    const notes = (REACH_OUTS[id] ??= []);
    const sovereign = Boolean(getDomainCourtByCompanion(id));
    const messages = [
      ...d.notes.map((n) => ({ n, residence: sovereign ? ("domain" as const) : undefined })),
      ...(d.homeNotes ?? []).map((n) => ({ n, residence: "sect" as const })),
    ];
    for (const { n, residence } of messages) {
      const note = {
        minAffection: 0,
        priority: true,
        residence,
        text: n.text,
        thought: n.thought,
        flag: dreamFlag(id, n.stage),
        notFlag: n.stage < 5 ? dreamFlag(id, n.stage + 1) : undefined,
      };
      installNameVariables(note); // {name} follows the player's name
      notes.push(note);
    }
    const court = getDomainCourtByCompanion(id);
    if (court && d.courtGreetings?.length) {
      const all = [...court.greetings.wed, ...d.courtGreetings];
      installNameVariables(all); // {name} follows the player's name
      court.greetings.wed = all;
    }
  }
}
