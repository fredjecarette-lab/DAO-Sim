// Every Throne Audience petition, in the order they may come.
import type { AudiencePetition } from "../../types/throne";
import { PETITIONS_A } from "./petitionsA";
import { PETITIONS_B } from "./petitionsB";
import { PETITIONS_C } from "./petitionsC";
import { PETITIONS_D } from "./petitionsD";
import { PETITIONS_ALLIANCE } from "./petitionsAlliance";

export const PETITIONS: AudiencePetition[] = [...PETITIONS_A, ...PETITIONS_B, ...PETITIONS_C, ...PETITIONS_D, ...PETITIONS_ALLIANCE];
