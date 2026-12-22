// Under your shadow (game/shadow.ts): someone under your protection is threatened somewhere in the world, and your
// real strength settles it. One kind per sort of threat; words in shadowA/shadowB.
//
// Placeholders: {who} the companion in danger (only for ward "companion"), {they}/{them}/{their} (and {They},
// {Their}) for that companion by gender, so the name need not come back every line; {region} the region's name
// (“the Bamboo Hollows” mid-sentence, “The Bamboo Hollows” at the start); {foe} the foe's name (one of `foes`,
// picked by the game); {thanks} her or his own word to you after the rescue (data/shadow/thanks.ts), set at the
// end of a companion kind's `won` and `fled` tellings. The player is “you” (second person); {name} is his name.

export interface ShadowKind {
  id: string;
  /** Card title, 2-4 words (“Smoke over Willowford”-style is too specific: keep it general, e.g. “A Village Burns”). */
  title: string;
  /** "companion": one of your companions is in danger ({who}); "people": the common folk, your disciples, a caravan. */
  ward: "companion" | "people";
  /** Companion kinds: only women can be the one in danger (a Son of Destiny's claim on a bride he was promised). */
  women?: boolean;
  /** Companion kinds: who this trouble fits best (their past), drawn more often; anyone fit may still be. */
  fits?: string[];
  /** Three foes, each a short name with its article if needed, e.g. “a Bloodfang pack”, “Elder Song of the Azure Cloud Sect”. */
  foes: [string, string, string];
  /** The word that reaches you, 35-60 words, present tense: who is threatened, by {foe}, in {region}. */
  setup: string;
  /** You went and won: two tellings of the fight, 40-70 words each, vivid, the villain-protector at his best. */
  won: [string, string];
  /** You were so much stronger that {foe} fled at your name before you even arrived, 25-45 words. */
  fled: string;
  /** You went and were beaten back (the foe too strong), 30-55 words: hurt, not dead; the ones you came for still saw you come. */
  lost: string;
  /** You let it be: what happened without you, 20-40 words, quiet regret, no lecture. */
  left: string;
  /** The Chronicle's line for it (won or fled), 15-30 words, annal style, past tense, {region} and {foe}. */
  annal: string;
  /** How the world retells it once you won: the righteous sects' version (you as the villain) and the common
   *  people's (you as their protector), 20-40 words each, as overheard talk. */
  hall: string;
  road: string;
}
