// ---------------------------------------------------------------------------
// PROLOGUE · the opening scene after character creation (before Chapter I's first scene)
// ---------------------------------------------------------------------------

/** The opening scene after character creation: one paragraph per origin (the body he wakes in), then the shared part. */
export const PROLOGUE_TITLE = "The Mountain Remembers";

export const PROLOGUE_HOOKS: Record<string, string> = {
  fallen_noble:
    "The body you wake in once wore silk. You can tell by the hands: soft where a sword never sat, blistered late where hunger made them work. The last son of a fallen immortal house, sold by his cousins and sent up a dead mountain to starve with his good manners intact. He died politely. You decide to keep the manners and skip the dying.",
  demon_vessel:
    "Something knocks inside the dantian of the body you wake in. A boy as thin as a reed, with an abyssal seal pressed into his core like a coin into wax: some sect's experiment, thrown away when it failed to kill him quickly enough. The seal turns toward your soul, sniffs it like a dog at a stranger's boot, and finds something older than itself. It decides to behave.",
  orthodox_genius:
    "The body you wake in was a sword prodigy once. Clean sword meridians, an Azure Peak outer robe gone to rags, and a crack across the dantian where a jealous senior's palm crippled him before sending him up this mountain to be forgotten. You run one thought along the broken channels. You have mended worse, in better disciples than his seniors deserved.",
  shadow_scion:
    "The body you wake in belonged to a merchant clan's bastard: a ledger-boy, clever with an abacus, sent up a dead mountain to collect a debt from ruins and conveniently never called home. His sleeve still holds a few spirit stones and the clan's real accounts, copied in a tiny careful hand. You approve. A boy who kept the true ledger deserved a better ending than starving for it.",
};

export const PROLOGUE_BODY =
  "Ten thousand years ago, on the last night of Cloudpeak, your disciples came to you with drawn swords and wet eyes. You had raised every one of them. You knew which of them hummed while sweeping, and which was afraid of thunder. The Heavenly Script had written that you must fall, and when you refused the part, it wrote them instead. You lowered your sword and let them come. The mountain burned until dawn. Your name was cut from every tablet like a bad line.\n\n" +
  "Now you open borrowed eyes among the same ruins. For one breath, before your sight steadies, gold characters hang across the morning sky: “In this era the genius of Azure Mist shall rise, and the villain of Cloudpeak shall fall beneath his feet.”\n\n" +
  "The same part again. A new hero.\n\n" +
  "Last time you read the Script too late, with the fire already at the gate. This time you have read ahead.\n\n" +
  "But first this body has to learn to breathe. Sit down, Sovereign. The mountain is listening.";

export const PROLOGUE_THOUGHT = "Ten thousand years, and you still remember every one of their names.";


// ---------------------------------------------------------------------------
// THE WHEEL TURNS BACK · the opening scene after a Samsara rebirth, as the last life ended
// ---------------------------------------------------------------------------

export const REBORN_PROLOGUE_TITLE = "The Wheel Turns Back";

/** Where a life that turned the Wheel before its ending had reached, by chapter (1-based). */
const REACHED: Record<number, string> = {
  1: "the foot of your own stair",
  2: "Azure Mist",
  3: "the Crimson Lotus Gorge",
  4: "the Jade Merchant Metropolis",
  5: "the Bamboo Sanctuary",
  6: "Frostveil",
  7: "the Ashen Wastes",
  8: "the Velvet Abyss",
  9: "the Upper Tribunal",
  10: "the Starfall Court",
  11: "the Crimson Eclipse",
  12: "the Scribe's own library",
};

const SKY_LINE = "“In this era the genius of Azure Mist shall rise, and the villain of Cloudpeak shall fall beneath his feet.”";
const SIT_DOWN = "But first this body has to learn to breathe. Sit down, Sovereign. The mountain is listening.";

/** The last life's ending, told back to a reborn soul (the three endings, or a life the Wheel ended early). */
const REBORN_BODY: Record<string, string> = {
  ending_pen_broken:
    "Last life you broke the Pen of Heaven across your knee, walked home to Cloudpeak with your court, and slept until noon. You remember the sound it made, like a river breaking up in spring.\n\n" +
    "The Wheel of Samsara is older than any pen, and it does not care what you broke. It has set you down again on the first morning, among the same ruins, and when your borrowed eyes open, gold characters hang across the sky once more. Fainter than before, and the strokes wobble, as if written with a splinter: Heaven has cut itself a new pen from the pieces of the old one and is learning to write all over again. " + SKY_LINE + "\n\n" +
    "The same part again. It has never learned another.\n\n" +
    "You broke it once. This time you know exactly where it splinters.\n\n" + SIT_DOWN,
  ending_script_devoured:
    "Last life you ate the Script page by page until no author was left but you, and then you did what it never did: you stopped eating, and the sky asked nothing of anyone.\n\n" +
    "The Wheel of Samsara is older than any Dao, even the one you became. It takes back what it gives, and it has set you down again on the first morning, among the same ruins. When your borrowed eyes open, gold characters hang across the sky once more, grown back from the crumbs you left the way a weed grows back from a root you missed: " + SKY_LINE + "\n\n" +
    "The same part again. It tastes exactly as it did.\n\n" +
    "Last time you finished the meal. This time you know which root it grows back from.\n\n" + SIT_DOWN,
  ending_pen_kept:
    "Last life you tucked the Pen of Heaven into your sleeve and wrote every story to end well, your own among them, and nobody ever knew who was writing.\n\n" +
    "The Wheel of Samsara takes rank, riches and name, and lets a soul keep only what is worn into it. It took the pen. When your borrowed eyes open among the same ruins on the first morning, gold characters hang across the sky again, in a hand you know far too well, because for a while it was yours: " + SKY_LINE + "\n\n" +
    "The same part again. Someone has picked up the pen, and is writing it the old way.\n\n" +
    "You know where it was kept. This time you mean to find out who went through your sleeve.\n\n" + SIT_DOWN,
};

/** The opening scene for a soul the Wheel has turned back: the last life as it ended (its ending flag, if any). */
export function rebornPrologue(lastFlags: readonly string[], lastChapter: number): { title: string; body: string; thought: string } {
  const ending = Object.keys(REBORN_BODY).find((f) => lastFlags.includes(f));
  const body =
    (ending && REBORN_BODY[ending]) ||
    "Ten thousand years ago, on the last night of Cloudpeak, your disciples came to you with drawn swords and wet eyes, and you lowered your own. Once since then you have climbed out of these ruins and lived a whole life against the Script, as far as " +
      (REACHED[Math.max(1, Math.min(12, lastChapter))] ?? REACHED[1]) +
      ", before you turned the Wheel yourself and let it carry you back.\n\n" +
      "Now you open borrowed eyes among the same ruins, on the same first morning. Gold characters hang across the sky, a little heavier than you remember, as if pressed harder into the page: " + SKY_LINE + "\n\n" +
      "The same part again. A new hero, and the Script remembers the last one.\n\n" +
      "So do you. This time you have read ahead twice.\n\n" + SIT_DOWN;
  return {
    title: REBORN_PROLOGUE_TITLE,
    body,
    thought: ending
      ? "One more life behind you, and you still remember every one of their names. The new ones too."
      : "Ten thousand years and one life more, and you still remember every one of their names.",
  };
}
