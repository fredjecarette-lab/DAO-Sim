// The realm sovereigns' oaths as scenes, verdict voices and Sworn ceremony words (types.ts), merged from the writers'
// files. A sovereign with none falls back to the one-paragraph scene (App.showCourtTaleScene).
import type { MaidenOathWriting } from "./types";
import { OATH_1 } from "./oath1";
import { OATH_2 } from "./oath2";
import { OATH_3 } from "./oath3";
import { OATH_4 } from "./oath4";
import { OATH_5 } from "./oath5";

export const MAIDEN_OATHS: Record<string, MaidenOathWriting> = { ...OATH_1, ...OATH_2, ...OATH_3, ...OATH_4, ...OATH_5 };

export const maidenOath = (companionId: string | undefined): MaidenOathWriting | undefined =>
  companionId ? MAIDEN_OATHS[companionId] : undefined;
