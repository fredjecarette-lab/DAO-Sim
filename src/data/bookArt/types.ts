// Paintings made for the books alone (components/companions/CompanionBook.tsx, story/Chronicle.tsx): a few full-screen
// plates in each companion's book and the Chronicle, found nowhere else in the game, collected in the Gallery as you
// read past them. Art: src/art/gemini/books/<id>.webp, 9:16 portrait (docs/gemini-content/BOOKS_BRIEF.md).

/** One painting in a companion's book. Its art id is books/<companion id>_<n>. */
export interface BookPlateSpec {
  /** 1, 2, 3 (4 for a realm maiden): the order in her book. */
  n: number;
  /** The part of her book it closes (0-5, see CompanionBookText.parts): it stands after that part's last chapter. */
  part: number;
  /** Its name in the Gallery, 2-5 words (“The Stair in the Rain”). */
  title: string;
  /** The line printed under it in the book: one sentence in the book's voice (second person, past tense). */
  caption: string;
}

/** One painting in the Chronicle. Its art id is books/chronicle_<id>. */
export interface ChroniclePlateSpec {
  /** "prologue", or "<chapter n>_<1|2>" (e.g. "3_2"). */
  id: string;
  /** The main-story beat it follows (it shows once that scene is lived); none for the prologue. */
  beatId?: string;
  title: string;
  caption: string;
}

/** What Gemini is to paint, by art id (books/<this id>): who, where, the moment, light, mood, composition. Brief only. */
export type PlatePrompts = Record<string, string>;
