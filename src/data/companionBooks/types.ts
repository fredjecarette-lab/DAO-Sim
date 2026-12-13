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

/** The ornament drawn on her book (CompanionBook.tsx draws each): cover, part openers, quote cards. */
export type BookMotif =
  | "plum"
  | "lotus"
  | "bamboo"
  | "frost"
  | "flame"
  | "wave"
  | "cloud"
  | "moon"
  | "peony"
  | "crane"
  | "blade"
  | "phoenix";

/** Her book's own look: an ink colour and an ornament drawn from who she is. */
export interface BookDesign {
  /** Ink for her book on light paper (drop caps, rules, labels): a deep colour, contrast ≥ 4.5 on #f4ecdc. */
  accent: string;
  /** The same ink for dark mode: a lighter tint, contrast ≥ 4.5 on #1b1712. */
  accentDark: string;
  motif: BookMotif;
  /** One Chinese character that stands for her (her seal on the cover), e.g. “霜”. */
  glyph: string;
}

/**
 * The rest of her book's prose: the passages for what happens between the written scenes, which differ from one
 * game to the next (a rift and its mending, the people of the court she is tied to). Second person, past tense.
 */
export interface CompanionBookExtras {
  /** Opens a rift, after a story choice of yours hurt her (whatever it was): the cold days (2–3 sentences). */
  rift: string;
  /** Closes it, once you made it right: how it felt between you after (2–3 sentences). */
  mended: string;
  /**
   * What each companion she shares written scenes with is to her (friend, rival, sister, lover, enemy…), from her side:
   * 1–3 sentences, shown before the first scene of the two of them in her book. Keyed by the other's id.
   */
  ties: Record<string, string>;
  /** Her book's own ink, ornament and seal (every companion; the realm maidens also have pages of their own, bookThemes.tsx). */
  design?: BookDesign;
}

/**
 * How she took one of your story choices, told in the book (replaces her bare reaction line): by choice flag, then
 * companion id. 3–5 sentences, book voice, with her reaction line woven in.
 */
export type ChoicePassages = Record<string, Record<string, string>>;

/**
 * Small passages in her own book's voice for what happens often: the lead-in when you bring her gifts, and how a
 * gathering of each kind opens from her side. `{item}` / `{items}` stand for the gift's name(s).
 */
export interface CompanionBookFlavour {
  gifts: {
    /** One gift: “You brought her {item}…” (2 variants, 1–2 sentences each). */
    one: string[];
    /** Several in a row: “…{items}…” (2 variants). */
    many: string[];
  };
  /** One or two sentences opening a gathering she came to, by occasion (men have no “tryst”). */
  gatherings: Partial<Record<"banquet" | "hotspring" | "council" | "tryst", string>>;
}
