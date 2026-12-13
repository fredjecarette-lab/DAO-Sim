// Every book painting's prompt for Gemini, by art id (books/<id>; <book>_page for painted pages). Brief and tests only.
import type { PlatePrompts } from "./types";
import { PROMPTS_1 } from "./plates1";
import { PROMPTS_2 } from "./plates2";
import { PROMPTS_3 } from "./plates3";
import { PROMPTS_4 } from "./plates4";
import { CHRONICLE_PROMPTS } from "./chronicle";
import { MORE_PROMPTS_1 } from "./more1";
import { MORE_PROMPTS_2 } from "./more2";
import { MORE_PROMPTS_3 } from "./more3";
import { MORE_PROMPTS_4 } from "./more4";
import { MORE_PROMPTS_5 } from "./more5";
import { MORE_PROMPTS_6 } from "./more6";
import { MORE_PROMPTS_7 } from "./more7";
import { MORE_PROMPTS_8 } from "./more8";

export const BOOK_PROMPTS: PlatePrompts = {
  ...PROMPTS_1, ...PROMPTS_2, ...PROMPTS_3, ...PROMPTS_4, ...CHRONICLE_PROMPTS,
  ...MORE_PROMPTS_1, ...MORE_PROMPTS_2, ...MORE_PROMPTS_3, ...MORE_PROMPTS_4,
  ...MORE_PROMPTS_5, ...MORE_PROMPTS_6, ...MORE_PROMPTS_7, ...MORE_PROMPTS_8,
};
