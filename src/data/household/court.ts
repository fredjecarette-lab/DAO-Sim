// The rest of the court on the wedding and in the household: lines keyed to how each feels about the bride
// (or the Principal Consort). Placeholders: {bride} the bride, {consort} the newest consort, {principal} the
// Principal Consort, {speaker} the one speaking (for actions), {name} the Sovereign's given name.

export const COURT_ON_WEDDING: Record<"likes" | "dislikes" | "neutral" | "male" | "partner", string[]> = {
  likes: [
    `*{speaker} catches {bride}'s hands in both of hers.* “You. Of course it's you. I'd have been furious if it were anyone else.”`,
    `*{speaker} is crying before the ceremony has begun, and refuses to admit it.* “It's the incense. Stop looking at me.”`,
    `*{speaker} fusses with {bride}'s hairpins for the third time.* “There. Now you look like the woman who tamed him.”`,
    `*{speaker} presses a small wrapped gift into {bride}'s sleeve.* “Open it tonight. Not in front of him.”`,
  ],
  dislikes: [
    `*{speaker} smiles at {bride} with every tooth.* “Congratulations. I'm sure you'll be very happy. For a while.”`,
    `*{speaker} bows exactly as low as courtesy demands, and not a hair lower.* “Principal Consort. How grand.”`,
    `*{speaker} watches {bride} pass and says, to no one in particular,* “Well. Someone had to be first.”`,
    `*{speaker} raises her cup to the couple, and drinks before anyone else can toast.*`,
  ],
  neutral: [
    `*{speaker} bows to {bride}.* “May your household be calm and your Sovereign humble. One of those, at least.”`,
    `*{speaker} adds a sprig of plum blossom to {bride}'s sash for luck.*`,
    `*{speaker} murmurs to {bride} in passing,* “Make him keep his promises. He means them, but he's busy.”`,
    `*{speaker} offers {bride} a formal congratulation, then, after a moment, a real smile.*`,
  ],
  partner: [
    `*{speaker} holds {bride} a long moment, forehead to forehead.* “Go on. I'm not losing you. I'm gaining a very annoying husband.”`,
    `*{speaker} straightens {bride}'s veil with gentle fingers.* “If he ever makes you cry, he answers to me.”`,
  ],
  male: [
    `*{speaker} claps you on the back hard enough to bruise.* “Brother! Married! I'll drink the whole cellar dry for this.”`,
    `*{speaker} bows deeply to {bride}.* “Sister-in-law. If he gives you trouble, I know where he sleeps.”`,
    `*{speaker} grins.* “I had a wager this would be her. Pay up, the rest of you.”`,
  ],
};

/** The Sovereign's own vow, by path. */
export const SOVEREIGN_VOWS: { path: "right" | "demon" | "villain"; label: string; vow: string }[] = [
  {
    path: "right",
    label: "[Immortal] Vow to protect her, and every fate she loves",
    vow: `“Heaven once wrote that everything I touch will burn. Let it watch me keep you. Whatever comes, {bride}, you will never be written out of my story.”`,
  },
  {
    path: "demon",
    label: "[Heavenly Demon] Vow that the world will kneel to her",
    vow: `“I will tear down every throne that ever looked down on you, {bride}, and set you on the highest. Heaven itself will learn your name.”`,
  },
  {
    path: "villain",
    label: "[Fated Villain] Vow, with a smile, that no script will part you",
    vow: `“Let the heroes have their destinies. I have something better than a destiny, {bride}: I have you, and I have never once lost what I chose to keep.”`,
  },
];

/** Little moments in the household once there is a Principal Consort and at least one consort. */
export const HOUSEHOLD_MOMENTS: Record<"likes" | "dislikes" | "neutral", string[]> = {
  likes: [
    `{principal} has moved {consort}'s quarters next to her own, “so I can find her when I want gossip.” They have been seen sharing a single umbrella in the rain, arguing about whose turn it is to hold it.`,
    `You come home to find {principal} teaching {consort} the household accounts, both of them in fits of laughter over an entry that reads only “the Sovereign's tea, again”.`,
    `{principal} and {consort} have conspired to plan your birthday. You are not supposed to know. Every servant in Cloudpeak knows.`,
  ],
  dislikes: [
    `{principal} has seated {consort} at the far end of the table again, “for the light.” {consort} has started bringing her own lamp, very pointedly.`,
    `A cold war is being fought over the moon-viewing terrace: {principal} reserves it every evening, and {consort} rises earlier every morning to claim the sunrise instead.`,
    `{principal} and {consort} meet in the corridor, bow with exquisite precision, and do not speak. The servants have begun to take bets.`,
  ],
  neutral: [
    `{principal} has given {consort} the east pavilion and a standing invitation to tea. They are cautious, polite and, you suspect, slowly becoming friends.`,
    `{principal} asks {consort} her opinion on the new hall's lanterns, and seems surprised to agree with it.`,
    `You find {principal} and {consort} on the same bench in the garden, reading separate books in companionable silence.`,
  ],
};

/** The opening of a consort's rite, by how the Principal Consort took it ({principal}, {bride}). Her own vow follows. */
export const CONSORT_RITE: Record<"bless" | "grudging" | "object", string> = {
  bless:
    "A smaller rite than the first, and no less meant: red lanterns on the inner stair, the household gathered close, incense curling up into the cold mountain air. {principal} herself comes forward with the consort's hairpin and sets it into {bride}'s hair, steadying it with two fingers, and murmurs something that makes {bride} laugh and blink hard at once. Then the hall goes quiet, and {bride} turns to you.",
  grudging:
    "A smaller rite than the first: red lanterns on the inner stair, the household gathered close. {principal} brings the consort's hairpin as custom asks, and pins it into {bride}'s hair a shade more firmly than custom requires. *Their eyes meet; something is agreed without a word.* Then {principal} steps back to your side, and {bride} turns to you.",
  object:
    "A smaller rite than the first: red lanterns on the inner stair, a household that keeps glancing at one empty seat. {principal} has not come. {bride} sets the consort's hairpin in her own hair, lifts her chin as if daring the empty seat to say something, and only her hands give her away. Then she turns to you, and for a moment there is no one else in the hall.",
};
