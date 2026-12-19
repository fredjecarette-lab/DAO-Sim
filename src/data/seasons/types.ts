// The seasons (owner, Dec 2026): winter, spring, summer and autumn, one real week each (game/seasons.ts). Each
// companion speaks when a season turns, wears two outfits of the season, takes you to the Lantern Festival in turn
// (once a week), and each woman has two boudoir sets a season and a night to see the season in.
// One file per companion: src/data/seasons/<companion id>.ts, collected in index.ts.

export type Season = "winter" | "spring" | "summer" | "autumn";

/** Her outfits beyond the two already painted (looks/<id>_winter, looks/<id>_summer). */
export type SeasonOutfitSlot = "winter2" | "spring" | "spring2" | "summer2" | "autumn" | "autumn2";

export interface SeasonWriting {
  /** The companion's id. */
  id: string;
  /**
   * What she or he says to you as the season turns (the card that greets a new season): 35–70 words, her own voice,
   * “dialogue” in curly quotes, an *action* at most. Something of the season seen through who she is, and of you.
   */
  turn: Record<Season, string>;
  /**
   * For the painter (Gemini) only, 15–30 words each: the outfit, its colours and cut, and where she stands. Two sets
   * a season must differ clearly (e.g. spring: an outing dress, then a rain cape). Her own colours and style.
   */
  outfits: Record<SeasonOutfitSlot, string>;
  /** The Lantern Festival she or he takes you to (one per companion; a different companion each week). */
  festival: FestivalDef;
  /** Women only: two boudoir sets a season, for the painter (22–40 words each: a lace lingerie set always showing, one seasonal layer worn open, the setting). */
  boudoir?: Record<Season, [string, string]>;
  /** Women only: her night to see the season in (after her first night with you), over her two boudoir paintings. */
  nights?: Record<Season, SeasonNightDef>;
}

export interface FestivalDef {
  /** 2–5 words: “Lanterns on the Black Water”. */
  title: string;
  /** For the painter only, 25–45 words: the 16:9 painting, the two of you at a festival place of her own choosing. */
  painting: string;
  /** Three passages, 90–140 words each, second person, present tense, *actions* in asterisks, “dialogue” in curly quotes. */
  pages: [string, string, string];
  /** As the lanterns are released she asks what you wish for: one or two sentences in her voice, in curly quotes. */
  ask: string;
  /**
   * Three wishes, in this order: for the sect (it brings spirit stones), for your Dao (insight), for her or him (the
   * bond). A label (3–10 words, what you wish) and her reply (50–90 words).
   */
  wishes: [FestivalWish, FestivalWish, FestivalWish];
  /** 40–70 words: the night ends, the keepsake given. */
  close: string;
  /** What she gives you: a small named thing of the festival, kept (keepsakes/lantern_<id>). */
  keepsake: {
    /** 2–5 words: “Lin Yue’s Paper Crane Lantern”. */
    name: string;
    /** In-world, 20–40 words. */
    desc: string;
    /** For the painter only, 10–25 words: the object alone, as an icon. */
    icon: string;
  };
}

export interface FestivalWish {
  label: string;
  reply: string;
}

/** As a realm maiden's night (realmNights/types.ts): four passages, her question, three answers, the curtain. */
export interface SeasonNightDef {
  /** 2–5 words. */
  title: string;
  /**
   * Four passages, 90–160 words each, second person, present tense, *actions* in asterisks, “dialogue” in curly
   * quotes; the first two over her first boudoir set of the season, the last two over the second.
   */
  pages: [string, string, string, string];
  ask: string;
  /** Three answers: a label (3–10 words) and her reply (70–130 words). */
  answers: [{ label: string; reply: string }, { label: string; reply: string }, { label: string; reply: string }];
  /** 50–90 words, the curtain drawn (tasteful, fade to dawn). */
  close: string;
}
