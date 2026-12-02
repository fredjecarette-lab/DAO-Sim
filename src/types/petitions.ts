import type { IdleSkillId } from "./game";
export interface PetitionDef {
  id: string;
  region: number;
  from: string;
  title: string;
  ask: string;
  needs: { skill: IdleSkillId; level: number }[];
  deliver: { kind: "dish" | "pill" | "scroll" | "resource"; key: string; qty: number }[];
  thanks: string;
  reward: { lanterns?: number; greatLanterns?: number; stones?: number };
}
