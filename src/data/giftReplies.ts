// What a companion does and says when given a gift: the gift itself (each has its own feel), her temperament
// (proud and slow to warm, quick to warm, or even) and how much she likes it, so two companions answer the
// same gift differently and one companion answers different gifts differently (playtest: replies felt the
// same whatever was given). Placeholders: {name} her name · {gift} the gift · {short} its short name ·
// {her}/{she} her pronouns · {fav} one of her favourite things.

import type { TailoredGiftKey } from "./guidedDialogue";

/** What she does with each gift (the action). */
export const GIFT_ACTIONS: Record<TailoredGiftKey, string[]> = {
  qiPill: [
    `*{name} rolls the {short} between two fingers, feeling the Qi hum against {her} skin.*`,
    `*{name} holds the {short} up to the light as if checking it for flaws, and finds none.*`,
  ],
  lotusIncense: [
    `*{name} lifts the {short} to {her} face and breathes in the lotus smoke before it is even lit.*`,
    `*{name} turns the incense cone in {her} palm, and the room already smells faintly of velvet lotus.*`,
  ],
  lotus: [
    `*{name} cups the {short} carefully; its petals are still cool from the snowline.*`,
    `*{name} brushes a fingertip over the white petals of the {short}, very gently.*`,
  ],
  orchid: [
    `*{name} takes the {short} by its dark stem, and the crimson petals catch the lamplight like blood in water.*`,
    `*{name} tucks the {short} behind {her} ear without asking whether {she} should.*`,
  ],
  ginseng: [
    `*{name} weighs the {short} in {her} hand, the gnarled root heavy and warm with old Qi.*`,
    `*{name} sniffs the {short} and raises an eyebrow at its age.*`,
  ],
  dewflower: [
    `*{name} holds the {short} up, and its petals glow faintly, as if they still remembered the moon.*`,
    `*{name} watches a drop of night dew roll from the {short} onto {her} wrist.*`,
  ],
  flameberry: [
    `*{name} pops one {short} into {her} mouth before you can stop {him}, and {her} eyes water at the heat.*`,
    `*{name} rolls the {short} across {her} palm; it is warm as a coal.*`,
  ],
  grass: [
    `*{name} takes the bundle of {short} and, without thinking, begins braiding two of the blades.*`,
    `*{name} breathes in the green smell of the {short}.*`,
  ],
};

type Pace = "eager" | "slow" | "even";
type Taste = "loved" | "liked" | "neutral";

/** What she says, by temperament and taste (women). */
const SPOKEN: Record<Pace, Record<Taste, string[]>> = {
  eager: {
    loved: [
      `“Oh! You remembered! Come here, I have to thank you properly.”`,
      `“My favourite. You're spoiling me, and I refuse to make you stop.”`,
      `“If you keep doing this I'll have to marry you just to keep up.”`,
    ],
    liked: [
      `“For me? You're sweet. Sweeter than this, even.”`,
      `“I'll put it somewhere I can see it, and think of you every time. Don't laugh.”`,
      `“You're getting good at this. Should I be worried?”`,
      `“Oh, I like this. I like you more, but I like this.”`,
    ],
    neutral: [
      `“A gift is a gift! ...What do I do with it? Show me later.”`,
      `“You thought of me. That's the part I like best.”`,
      `“I've no idea what this is for, and I love it anyway.”`,
      `“Next time bring yourself and nothing else. ...But thank you.”`,
    ],
  },
  slow: {
    loved: [
      `“...This is exactly what I would have chosen. How did you know?” *{She} does not quite manage to look annoyed.*`,
      `“You went to some trouble.” *A long pause.* “I noticed. Don't make me say more.”`,
      `“Hm.” *{She} holds it a moment too long before putting it away.* “It will do. It will more than do.”`,
    ],
    liked: [
      `“Acceptable.” *Then, more quietly:* “Thank you.”`,
      `“You have better taste than I expected. I may have to revise my opinion of you.”`,
      `“I wasn't going to say anything. ...It's good. There. I said it.”`,
      `*A small nod, which from {her} is a speech.* “I'll use it well.”`,
    ],
    neutral: [
      `“I suppose it has its uses.” *{She} puts it away carefully anyway.*`,
      `“You needn't have.” *{She} keeps it.*`,
      `“An odd choice.” *{She} studies you, not the gift.* “You're full of them.”`,
      `“I'll find somewhere for it.” *Somewhere close, you notice.*`,
    ],
  },
  even: {
    loved: [
      `“This is my favourite. You knew, didn't you?” *{She} smiles all the way up to {her} eyes.*`,
      `“Nearly as good as {fav}. Nearly.”`,
      `“I'll keep this one. Some gifts you use; some you keep.”`,
    ],
    liked: [
      `“That's lovely. Thank you, truly.”`,
      `“You chose well. I'll use it, and I'll think of you when I do.”`,
      `“You remembered I like these. That means more than the gift.”`,
      `“Just what I needed today. How did you know?”`,
    ],
    neutral: [
      `“A thoughtful gift. Thank you, Sovereign.”`,
      `“I'll find a use for it. It's the thought that warms me.”`,
      `“Not something I'd have chosen, but I'll treasure that you did.”`,
      `“Thank you. Come and tell me why you picked it, some evening.”`,
    ],
  },
};

/** His words (sworn brothers), by taste. */
const SPOKEN_MALE: Record<Taste, string[]> = {
  loved: [`“Ha! You know my tastes better than my own kin, Brother!”`, `“Now this is a gift. I owe you a drink. Several.”`],
  liked: [`“Good stuff. I'll put it to work.”`, `“Practical. I like that in a Sovereign.”`, `“Ha, you know me well enough. Almost.”`],
  neutral: [`“Hm. I'll find a use for it. Thanks, Brother.”`, `“Not my usual, but I won't say no.”`, `“Not what I'd pick, Brother. I'll make it work.”`],
};

/** Her unspoken thought, by temperament and taste. */
const THOUGHTS: Record<Pace, Record<Taste, string[]>> = {
  eager: {
    loved: [`He remembers everything I like. I'm going to be impossible about this.`, `I want to tell everyone. I won't. I'll just smile at them until they ask.`],
    liked: [`He's sweet. Dangerous, but sweet.`],
    neutral: [`It's not the gift. It's that he thought of me at all.`],
  },
  slow: {
    loved: [`He knew. He actually knew. That's... unsettling. And warm.`, `I will not smile. I will not smile. ...I smiled.`],
    liked: [`He's paying attention. I should be more careful. I don't want to be.`],
    neutral: [`An odd choice. But he chose it for me, which is not nothing.`],
  },
  even: {
    loved: [`Every time he gets it right, it's harder to pretend I'm not keeping count.`, `He listens. Not many people do.`],
    liked: [`His steady kindness is impossible to ignore.`],
    neutral: [`Even a small gesture from him warms the day.`],
  },
};
const THOUGHTS_MALE: Record<Taste, string[]> = {
  loved: [`Following a Sovereign this generous makes every battle worth fighting.`],
  liked: [`He looks after his people. That's why we'd follow him anywhere.`],
  neutral: [`Odd gift. Still, he thought of me. That counts.`],
};

/** A well-mixed index, so neighbouring days and gifts don't land on the same line. */
const mix = (n: number, salt: number) => {
  let h = (n * 2654435761 + salt * 40503) >>> 0;
  h ^= h >>> 15;
  h = Math.imul(h, 2246822519) >>> 0;
  return (h ^ (h >>> 13)) >>> 0;
};
const pick = <T,>(xs: T[], n: number, salt: number): T => xs[mix(n, salt) % xs.length];

/** A reply composed from the gift, her temperament and her taste, varied by `seed` (day, gifts given…). */
export function composeGiftReply(
  opts: { name: string; male: boolean; pace: Pace; taste: Taste; gift: TailoredGiftKey; giftName: string; short: string; fav?: string },
  seed: number
): { text: string; thought: string } {
  const her = opts.male ? "his" : "her";
  const she = opts.male ? "he" : "she";
  const fill = (s: string) =>
    s
      .replace(/\{name\}/g, opts.name)
      .replace(/\{gift\}/g, opts.giftName)
      .replace(/\{short\}/g, opts.short)
      .replace(/\{her\}/g, her)
      .replace(/\{him\}/g, opts.male ? "him" : "her")
      .replace(/\{She\}/g, she.charAt(0).toUpperCase() + she.slice(1))
      .replace(/\{she\}/g, she)
      .replace(/\{fav\}/g, opts.fav ? opts.fav.charAt(0).toLowerCase() + opts.fav.slice(1) : "the things I love");
  const spokenPool = opts.male ? SPOKEN_MALE[opts.taste] : SPOKEN[opts.pace][opts.taste].filter((l) => opts.fav || !l.includes("{fav}"));
  // A sworn brother doesn't tuck flowers behind his ear.
  const actions = (GIFT_ACTIONS[opts.gift] ?? [`*{name} accepts the {gift}.*`]).filter((a) => !(opts.male && /behind \{her\} ear/.test(a)));
  const action = pick(actions.length ? actions : [`*{name} accepts the {gift} with a nod.*`], seed, 1);
  const spoken = pick(spokenPool, seed, 2);
  const thought = pick(opts.male ? THOUGHTS_MALE[opts.taste] : THOUGHTS[opts.pace][opts.taste], seed, 3);
  return { text: fill(`${action} ${spoken}`), thought: fill(thought) };
}
