import { FLAVOUR_1 } from "./flavour1";
import { FLAVOUR_2 } from "./flavour2";
import { FLAVOUR_3 } from "./flavour3";
import type { CompanionBookFlavour, ChoicePassages, CompanionBookExtras, CompanionBookText } from "./types";
import { CHOICES_1 } from "./choices1";
import { CHOICES_2 } from "./choices2";
import { CHOICES_3 } from "./choices3";
import { CHOICES_4 } from "./choices4";
import { CHOICES_5 } from "./choices5";
import { CHOICES_6 } from "./choices6";
import { CHOICES_7 } from "./choices7";
import { CHOICES_8 } from "./choices8";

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

export type { BookDesign, BookMotif, BookPart, CompanionBookExtras, CompanionBookFlavour, CompanionBookText } from "./types";

/** Each companion's book prose, by companion id. */
export const COMPANION_BOOKS: Record<string, CompanionBookText> = { ...BOOKS_A, ...BOOKS_B, ...BOOKS_C, ...BOOKS_D, ...BOOKS_E, ...BOOKS_F };

/** Each companion's rift, mending, ties and book design, by companion id. */
export const COMPANION_BOOK_EXTRAS: Record<string, CompanionBookExtras> = { ...EXTRAS_A, ...EXTRAS_B, ...EXTRAS_C, ...EXTRAS_D, ...EXTRAS_E, ...EXTRAS_F };

/** How she took each story choice, in her book: flag → companion id → passage. */
export const CHOICE_PASSAGES: ChoicePassages = Object.assign({}, CHOICES_1, CHOICES_2, CHOICES_3, CHOICES_4, CHOICES_5, CHOICES_6, CHOICES_7, CHOICES_8);


/** Her gift lead-ins and gathering openers, in her book's voice. */
export const COMPANION_BOOK_FLAVOUR: Record<string, CompanionBookFlavour> = { ...FLAVOUR_1, ...FLAVOUR_2, ...FLAVOUR_3 };
