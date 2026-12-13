import type { CompanionBookExtras, CompanionBookText } from "./types";
import { BOOKS_A } from "./booksA";
import { EXTRAS_A } from "./extrasA";
import { BOOKS_B } from "./booksB";
import { EXTRAS_B } from "./extrasB";
import { BOOKS_C } from "./booksC";
import { EXTRAS_C } from "./extrasC";
import { BOOKS_D } from "./booksD";
import { EXTRAS_D } from "./extrasD";
import { BOOKS_E } from "./booksE";
import { EXTRAS_E } from "./extrasE";
import { BOOKS_F } from "./booksF";
import { EXTRAS_F } from "./extrasF";

export type { BookDesign, BookMotif, BookPart, CompanionBookExtras, CompanionBookText } from "./types";

/** Each companion's book prose, by companion id. */
export const COMPANION_BOOKS: Record<string, CompanionBookText> = { ...BOOKS_A, ...BOOKS_B, ...BOOKS_C, ...BOOKS_D, ...BOOKS_E, ...BOOKS_F };

/** Each companion's rift, mending, ties and book design, by companion id. */
export const COMPANION_BOOK_EXTRAS: Record<string, CompanionBookExtras> = { ...EXTRAS_A, ...EXTRAS_B, ...EXTRAS_C, ...EXTRAS_D, ...EXTRAS_E, ...EXTRAS_F };
