// The linking prose of a companion's book (“Her story”, components/companions/CompanionBook.tsx): the scenes you
// lived with her are already written; these few passages carry the reader from one part of her story to the next.
// Second person (the Sovereign is “you”), past tense, like a novel read back; {name} etc. for the Sovereign.

export interface BookPart {
  /** The part's title, 1–5 words (“The Girl on the Stairs”). */
  title: string;
  /** 2–4 sentences opening the part: from what came before into what this part holds. */
  text: string;
}

export interface CompanionBookText {
  /** The book's title, 2–6 words. */
  title: string;
  /** Before the first chapter: who she (he) was before you met, and the moment you did (2–4 sentences). */
  prologue: string;
  /**
   * Six parts. 0: from meeting to the first bond scene; 1–4: after bond scenes 1–4 (each part ends with the next
   * bond scene); 5: after the fifth bond scene, the life you share (for a woman, her wedding, her dream and
   * married life; for a man, the sworn years).
   */
  parts: [BookPart, BookPart, BookPart, BookPart, BookPart, BookPart];
  /** The closing line once her story is complete (1–2 sentences). */
  epilogue: string;
}
