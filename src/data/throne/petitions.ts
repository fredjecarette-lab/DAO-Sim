// Every Throne Audience petition, in the order they may come.
import type { AudiencePetition } from "../../types/throne";
import { PETITIONS_A } from "./petitionsA";
import { PETITIONS_B } from "./petitionsB";

export const PETITIONS: AudiencePetition[] = [...PETITIONS_A, ...PETITIONS_B];
