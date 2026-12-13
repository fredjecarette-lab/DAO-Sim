import type { CompanionBookText } from "./types";
import { BOOKS_A } from "./booksA";
import { BOOKS_B } from "./booksB";
import { BOOKS_C } from "./booksC";
import { BOOKS_D } from "./booksD";
import { BOOKS_E } from "./booksE";
import { BOOKS_F } from "./booksF";

export type { BookPart, CompanionBookText } from "./types";

/** Each companion's book prose, by companion id. */
export const COMPANION_BOOKS: Record<string, CompanionBookText> = { ...BOOKS_A, ...BOOKS_B, ...BOOKS_C, ...BOOKS_D, ...BOOKS_E, ...BOOKS_F };
