// The Sovereign's household: a Principal Consort wed in a full storyline, and Imperial Concubines taken with
// her blessing (or over her objection). Each woman's own words live in weddingLines*.ts.

/** One woman's words for the household storyline, in her own voice. Placeholders: {name} the Sovereign's
 *  given name, {consort} (blessing lines only) the woman being taken as a consort. */
export interface WeddingLines {
  /** Asked to be the Principal Consort: her reaction (scene in *actions* and speech, 3–5 sentences). */
  proposal: string;
  /** Her vow at the wedding (2–3 sentences, spoken). */
  vow: string;
  /** The wedding night: warm and intimate, cutting away before anything explicit (2–3 sentences). */
  night: string;
  /** The morning after (1–2 sentences). */
  morning: string;
  /** Taken as an Imperial Concubine instead: her vow (2 sentences). */
  consortVow: string;
  /** As Principal Consort, when you take another woman ({consort}) as a consort. */
  blessing: {
    /** She is fond of {consort}: a warm blessing. */
    bless: string;
    /** Neither friend nor rival: a measured, conditional yes. */
    grudging: string;
    /** She dislikes {consort}: an objection, still in love with you. */
    object: string;
  };
}
