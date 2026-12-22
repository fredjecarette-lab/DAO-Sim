// Pavilion gathering lines (the "prebaked" mode, also the fallback when AI prose fails).
// Each occasion has pools per situation; a turn never gives two guests the same line, and a
// gathering never repeats a line it already used. Placeholders:
//   {other} the guest they're turned toward · {fav} your Crowned Favorite

import type { GatheringOccasion } from "../../types/game";
import { NEW_GATHERING_REPLIES } from "./gatheringRepliesMore";
import { MORE_NARRATION, MORE_THOUGHTS } from "./gatheringThoughtsMore";

export type LineCase = "neutral" | "likes" | "dislikes" | "fav" | "reactsFav" | "male" | "first";

export const GATHERING_LINES: Record<GatheringOccasion, Partial<Record<LineCase, string[]>>> = {
  banquet: {
    neutral: [
      `*Warm lantern light softens her expression.* “Moments like this make every bitter tribulation worth enduring.”`,
      `*The wine catches the light as she turns her cup, slowly.* “I didn't think Cloudpeak would ever laugh this loudly again.”`,
      `*A candied lotus seed vanishes from your plate.* “You weren't going to eat it. I was watching.”`,
      `*She hums along with the zither in the corner, just slightly off-key.* “Don't tell anyone I know this song.”`,
      `*Chin on her hand, she studies you.* “You look different when you're not giving orders. Younger.”`,
      `*Cup lifted to the lanterns:* “To the ruins we rebuilt, and the people who stayed.”`,
      `*A dish of candied plums appears beside your hand, and she knows nothing whatever about it.*`,
      `*She laughs at something {other} says, then catches your eye and laughs harder.* “Don't ask. You had to be there.”`,
      `*Suddenly shy in the lamplight, she tucks a stray lock behind her ear.* “I'm glad you asked me tonight.”`,
      `*She refills your cup before you notice it's empty.* “A host who serves himself is a host with poor company.”`,
      `“The cook made the eight-treasure rice the old way, with lard and red dates.” *A second helping, taken without apology.* “Someone told her it was the old sect’s feast dish. Nobody knows who.”`,
      `*She counts the lanterns along the eaves and frowns.* “Forty-nine. Last banquet there were forty-eight. Someone has been promoted.”`,
    ],
    likes: [
      `*Clinking her jade cup softly against {other}'s before smiling at you.* “When we gather like this, even cultivating feels effortless.”`,
      `*She leans her shoulder against {other}'s.* “We made a bet about you on the way here. We're both going to lose it.”`,
      `*A whisper to {other}, and then both of them look at you at once.* “Nothing. Drink your wine.”`,
      `*She passes {other} the last dumpling with exaggerated ceremony.* “For my dearest sister, who owes me three.”`,
      `*She and {other} start the same toast at the same moment and dissolve into laughter.*`,
      `*She and {other} have swapped hairpins for the evening, and are waiting to see whether you notice.*`,
    ],
    dislikes: [
      `*Swirling crimson wine while casting a sidelong glance at {other}.* “Interesting guest list tonight... Tell me, which of us poured the sweeter cup?”`,
      `*Her cushion travels, quite by itself, to the side of the table furthest from {other}.* “The draught from that side is terrible.”`,
      `“What a lovely robe, {other}.” *Perfect courtesy; perfect poison.* “Was it on sale?”`,
      `*She answers {other}'s toast with a toast of her own, a little louder.* “And to those of us who arrived first.”`,
      `*She sets her cup down precisely as {other} begins to speak.* “Sorry. Do go on.”`,
    ],
    fav: [
      `*Seated at your right, your Crowned Favourite clinks her cup against yours with luminous poise.* “Let the courtyard drink deep tonight. None can dispute whose hand stays beside the throne.”`,
      `*She adjusts your collar as if no one else were watching.* “There. Now you look like you belong to someone.”`,
      `*A slice of pear, offered from her own chopsticks, unhurried.* “The others may look. I don't mind.”`,
      `*She rests her hand over yours on the table and leaves it there.* “I'm not jealous. I'm simply here first.”`,
      `*Your cup, you discover after the third toast, has been engraved on its base, very small, in her hand. She only smiles.*`,
    ],
    reactsFav: [
      `*She raises her cup toward {fav} with a sweet smile and sharp eyes.* “To our Crowned Favourite. May she keep that seat warm, for now.”`,
      `*One eyebrow rises as {fav} leans against you.* “Some of us earn the crown. Some of us simply sit near it.”`,
      `*She laughs a little too brightly at {fav}'s joke.* “Oh, very clever. I'll remember that one.”`,
      `*She slips into the space at your left before {fav} can claim it.* “Two sides to every Sovereign.”`,
    ],
    male: [
      `*Raising a brimming goblet toward you and {other}.* “To Cloudpeak rising above every arrogant elder in the Nine Provinces. Drink!”`,
      `*He slams his cup down and grins.* “Sect Master, you've gone soft. Arm-wrestle me for the last jar.”`,
      `*He leans back against the pillar, satisfied.* “A full table and no one trying to kill us. Strange feeling.”`,
      `*He pours for everyone, you last and fullest.* “Rank by rank. The Sovereign drinks deepest.”`,
      `*He tells the story of your first sparring match, with considerable exaggeration.*`,
      `*He lifts his cup in a quiet salute.* “To the brothers who aren't at this table. They'd have liked it.”`,
      `*He has brought his own jar from home and insists you try it. It is terrible. He is very proud.*`,
      `*He teaches the disciples serving at table a frontier drinking song, then makes them swear never to sing it in front of the elders.*`,
    ],
  },
  hotspring: {
    neutral: [
      `*Resting her arms along the carved jade rim, she watches mist drift across your collarbone.* “Every meridian feels reborn in this spring.”`,
      `*Down she goes until only her eyes show, then up again with a gasp of laughter.* “It's hotter than it looks!”`,
      `*She lets her hair float loose on the water.* “I haven't felt this light since before the sect fell.”`,
      `*Fingers trailing through the steam:* “If I fall asleep in here, carry me out with dignity.”`,
      `*Eyes closed, head back against the stones:* “Talk. I like hearing you when I'm not looking.”`,
      `*She flicks a petal across the water toward you.* “Spirit lotus. It's supposed to mean something. I forget what.”`,
      `*She watches the moon in the water, then you.* “The mountain feels like ours tonight.”`,
      `*A long stretch, until her shoulders crack, and a sigh.* “Remind me why we ever do anything but this.”`,
      `*She pushes a floating tray of rice cakes toward you.* “Eat. You never eat when you're thinking.”`,
      `*Chin on folded arms at the edge of the pool:* “You look less like a sovereign with your hair wet.”`,
      `“The old sect cut this pool, you know.” *A hand runs along the carved rim, where the cloud-whorls are worn almost smooth.* “Somebody sat exactly here, a very long time ago, and complained it was too hot.”`,
      `*She has brought a peach into the spring and is eating it with total concentration, juice running to her wrist.* “Don’t watch. Or do. It’s a very good peach.”`,
    ],
    likes: [
      `*She splashes warm water gently toward {other} with a playful laugh.* “Careful, Sovereign. If you relax too much between us, you'll never leave this pool.”`,
      `*She braids {other}'s wet hair while they argue happily about nothing.*`,
      `*She and {other} drift shoulder to shoulder, whispering.* “We've decided you're not allowed to leave first.”`,
      `*{other} goes under, and she floats beside the ripples looking extremely innocent.*`,
      `*Leaning on {other}, she smiles at you through the steam.* “We're comfortable. Don't make us move.”`,
    ],
    dislikes: [
      `*Steam curls over her shoulders as she eyes {other} across the pool.* “The spring is wide enough, {other}, though some of us clearly came to monopolise our host.”`,
      `*She settles exactly between you and {other}.* “Oh, was someone sitting here?”`,
      `*She splashes {other} “by accident”, twice.* “The water's so lively tonight.”`,
      `*She speaks to you very softly, so {other} has to lean in to hear.* “Never mind. It was private.”`,
      `*She admires {other}'s hair in a tone that is not admiration.* “So brave, to let it frizz like that.”`,
    ],
    fav: [
      `*She glides straight through the mist to drape her wet sleeves across your shoulders, glancing smugly toward {other}.* “The spring was warmed for your Crowned Favourite first. The others may watch.”`,
      `*She settles against your side as if the place were reserved for her.* “It is. I checked.”`,
      `*Cheek on your shoulder, a sigh:* “Crowns are heavy. Spring water helps.”`,
      `*Under the water, where no one can see, her fingers find yours.*`,
    ],
    reactsFav: [
      `*Stepping lightly down the jade steps, she pauses beside {fav}.* “Warm water washes rank aside, Favourite. Let's see who wins our Sovereign's cup tonight.”`,
      `*As {fav} curls against you, she sinks lower in the water, eyes narrowed.*`,
      `*She swims a slow circle around {fav}.* “Lovely crown. Shame it doesn't float.”`,
      `*She hands you a cup of chilled wine before {fav} can.* “Faster isn't always better. But tonight it is.”`,
    ],
    male: [
      `*He sinks into the spring with a groan of pure relief.* “If this is cultivation, Sect Master, I've been doing it wrong for years.”`,
      `*He flexes a scarred shoulder in the heat.* “That one's from a border skirmish. Don't ask whose border.”`,
      `*He leans back with his arms along the rim.* “Peace. I could get used to it. I won't. But I could.”`,
      `*He splashes you with no warning whatsoever.* “For the duel you won unfairly.”`,
      `*He watches the steam rise, unusually quiet.* “The last bath I had this warm was a horse trough in winter. Thank you for this. Truly.”`,
      `*He has a jug cooling in the overflow channel.* “Rice wine. Medicinal. Extremely medicinal.”`,
    ],
  },
  council: {
    neutral: [
      `*She traces the Nine Provinces map beside your hand.* “With this alliance at one table, no rival sect can touch Cloudpeak.”`,
      `*She taps a mountain pass on the map.* “Here. They'll expect us on the river. They always do.”`,
      `*Three jade tallies, laid side by side:* “Grain, steel, silence. Choose two; I'll find the third.”`,
      `*She studies the map without blinking.* “Every border is a story someone stopped telling. Let's write the next one.”`,
      `*Arms folded, unimpressed by the plan on the table:* “Too clever by half. I like it.”`,
      `*She slides a sealed letter across the table.* “Someone in the Upper Court is already afraid of you. Use that.”`,
      `*A city ringed in red ink:* “Leave this one to me. I know where its ledgers are buried.”`,
      `*She speaks quietly, and the room goes quiet with her.* “We don't need to win every battle. Only the last one.”`,
      `“The Jade Metropolis moneychangers will know we’re marching before our own vanguard does.” *A copper coin set down on the map.* “So let’s tell them something worth selling.”`,
    ],
    dislikes: [
      `*Tapping her sleeve thoughtfully, she smirks at {other}.* “Brute force is charming, {other}, yet intelligence still wins provinces.”`,
      `*She corrects {other}'s figures without looking up.* “You forgot the winter. Everyone forgets the winter.”`,
      `*She lets {other} finish, then calmly proposes the opposite.*`,
      `*She waits until {other} has finished pointing, then moves every one of {other}’s markers back a square without comment.*`,
      `“With respect to {other},” *she says, with none,* “that pass floods in spring.”`,
      `“Bold. Expensive. Doomed.” *A sigh in {other}'s direction.* “Next?”`,
    ],
    male: [
      `*He sets down his cup with steady resolve.* “Say the word, Sect Master, and our vanguard will be at their gates before dawn. Even {other} won't slow us.”`,
      `*He thumps the map.* “Less talking, more marching. Respectfully.”`,
      `*He studies the terrain like an old enemy.* “Bad ground for horses. Good ground for ambushes.”`,
      `*He leans in, voice low.* “Give me twenty disciples and a moonless night.”`,
      `*He laughs at the size of the army on the enemy's side.* “More of them to remember us.”`,
      `*He nods slowly at your plan.* “Cold. Clean. I'd follow it into the Abyss.”`,
      `*He draws the enemy camp in spilt wine on the table, badly, and stabs it with a chopstick.* “There. That’s where I’d hit.”`,
    ],
  },
  tryst: {
    first: [
      `*She leans close against your shoulder as the silk canopy lowers, her fingertips tracing your collar.* “If we're sharing tonight, then don't hold back...”`,
      `*She draws the last curtain closed and turns, smiling, in the candlelight.* “No more courtyard. No more crowns. Just us.”`,
      `*She takes your hand and guides it to the ribbon at her waist.* “You've been patient all evening. Stop.”`,
      `*She blows out the nearest candle and laughs in the sudden dark.* “There. Now you can't see me blush.”`,
      `*Into your arms, as if she had always belonged there:* “I've waited for this all evening. Don't make me wait longer.”`,
      `*She unpins her hair, slowly, watching you watch her.* “You may look. Tonight you may do more than look.”`,
    ],
    neutral: [
      `*Her breath warms your cheek beside {other}.* “Together beneath one veil... you truly know how to spoil us.”`,
      `*She laughs softly against your neck.* “I'd blush if it weren't so dark.”`,
      `*A fingertip traces the line of your jaw, slowly.* “Tell me something you've never told anyone. Then I'll do the same.”`,
      `*She pulls the silk coverlet over both of you and {other}.* “Now no one can see us. Not even Heaven.”`,
      `*Your name, murmured into the dark, as if she were learning how it sounds in a whisper.*`,
      `*Head on your chest, listening:* “Your heart's racing, Sovereign. Good.”`,
      `*She tangles her fingers with yours and doesn't let go.* “Stay. Just like this.”`,
      `*She hides her smile against your shoulder.* “I had a speech prepared. I've forgotten all of it.”`,
      `*She draws slow circles on your palm with one fingertip.* “Guess what I'm writing.”`,
      `*An utterly contented sigh; the silk goes higher.* “The world can wait until morning.”`,
    ],
    dislikes: [
      `*Glancing across the cushions at {other}, she smiles wickedly and steals your chin with two fingers.* “Look at me first. Let {other} wait her turn.”`,
      `*She settles between you and {other} with a satisfied sigh.* “Much better.”`,
      `*She kisses you slowly, eyes open, watching {other} the whole time.*`,
      `*The pillow {other} was reaching for ends up under your head instead, tucked there very sweetly.*`,
    ],
    fav: [
      `*As your Crowned Favourite, she rests against your chest as the canopy falls, brushing {other}'s hand away playfully.* “Right beside your heart is my seat tonight, even when we share the cushions.”`,
      `*She claims your other hand too, laughing.* “Favourites get both.”`,
      `*She whispers against your ear.* “They get tonight. I get every morning.”`,
      `*Ear over your heart, she counts the beats aloud, and announces the number to {other} as if it were a victory.*`,
    ],
    reactsFav: [
      `*She glances across the pillows at {fav} before kissing softly below your jaw.* “Don't think {fav} owns all of tonight, Sovereign. Watch what happens when you hold me too...”`,
      `*She tugs you gently away from {fav}.* “Share, Favourite. You were taught to share.”`,
      `*She smiles at {fav} over your shoulder.* “Crowned or not, the dark makes us all equal.”`,
      `*She waits until {fav} is busy, then kisses you once, quickly, like a coin slipped into a purse.*`,
    ],
  },
};

export const GATHERING_THOUGHTS: Record<GatheringOccasion, Partial<Record<"neutral" | "dislikes" | "fav" | "male", string[]>>> = {
  banquet: {
    neutral: [
      "I'm genuinely glad I accepted this invitation tonight.",
      "He remembered how I take my tea. He never says he notices things.",
      "If every night were like this, I'd forget what fear feels like.",
      "Don't stare at him. Don't stare at him. ...I'm staring at him.",
      "This table feels like a family I didn't know I was allowed to have.",
      "I should go to bed early. I'm not going to.",
    ],
    dislikes: ["Why does {other} always try to sit closest to him?", "Smile. Smile and win.", "One more word from {other} and I'm spilling this wine."],
    fav: ["He placed me right beside him before the whole hall.", "Let them look. I've nothing to hide.", "The crown is lighter than I feared."],
    male: ["Good wine, good company. The war can wait one night.", "He's carrying more than he shows. I'll stay close.", "First time in years I've laughed without checking the door."],
  },
  hotspring: {
    neutral: [
      "The heat of the spring has nothing on the way he's watching us.",
      "If I stay very still, maybe this night won't end.",
      "My face is red from the water. Only the water.",
      "I could tell him now. ...Not now. Soon.",
      "Cloudpeak has never felt this safe.",
      "I'm going to remember the moon on the water tonight when I'm old and lying about everything else.",
    ],
    dislikes: ["{other} picked the warmest corner on purpose.", "I'll be gracious. Graciously.", "She's laughing at his jokes. They aren't that funny."],
    fav: ["He made room for me without being asked.", "Let them be jealous. It's a warm night.", "His hand found mine first."],
    male: ["Old wounds don't ache in here. Strange.", "The Sect Master looks tired. Good that he's resting.", "If the elders could see us now, they'd faint."],
  },
  council: {
    neutral: [
      "With him commanding the table, victory feels inevitable.",
      "He sees three moves ahead. I'll make sure he has a fourth.",
      "This is how empires start. Quietly, over tea.",
      "He asked my opinion first. I noticed.",
    ],
    dislikes: ["{other} talks too much for someone who's never been right.", "I'll let {other} have this one. And the blame."],
    fav: ["He looks to me before he decides. Every time."],
    male: ["Point me at the enemy, Sect Master.", "A plan this cold will keep us warm all winter.", "If it goes wrong, it goes wrong with me in front."],
  },
  tryst: {
    neutral: [
      "My heart is hammering. Even with the others here, I can't look away from him.",
      "I've imagined this. I imagined it badly.",
      "Don't think. Just stay.",
      "Tomorrow I'll be embarrassed. Tonight I won't.",
    ],
    dislikes: ["She can have his left hand. I'll take everything else.", "I'm not sharing. I'm being generous. Different thing."],
    fav: ["Being his Crowned Favourite makes every rival's gaze feel sweeter.", "Mine. Even when he isn't."],
  },
};

export const GATHERING_NARRATION: Record<GatheringOccasion, string[]> = {
  banquet: [
    "Spiced lotus wine flows freely beneath swaying golden lanterns in your Crimson-Jade Inner Pavilion.",
    "A zither plays somewhere behind the screens; the dishes keep coming, and nobody is counting cups any more.",
    "Laughter rolls down the pavilion steps into the dark courtyard, and the night guards pretend not to hear.",
    "The candles burn low; someone has started a drinking game whose rules change every round.",
  ],
  hotspring: [
    "Warm mineral mist drifts across Cloudpeak's moonlit Jade Spring as teasing laughter and velvet whispers mingle.",
    "The moon sits in the water among floating lotus petals; the mountain wind can't reach you here.",
    "Steam rises in slow curls; somewhere above, a night crane calls once and falls silent.",
    "Cups of chilled plum wine drift on a lacquer tray between you; the stones are warm and the night is long.",
  ],
  council: [
    "Lanterns illuminate Nine Provinces maps, jade tallies and steel resolve across the war table.",
    "Ink dries on new borders; the tea has gone cold and no one has noticed.",
    "Scouts' reports pile up beside the map, each one marked in a different hand.",
  ],
  tryst: [
    "*The lotus candles gutter low behind layers of embroidered crimson silk. Outside, mountain wind sweeps softly over the bamboo eaves until dawn warms the pillows... (Fade to Black)*",
    "*The last curtain falls; the lanterns outside go dark one by one, and Cloudpeak keeps your secrets until morning... (Fade to Black)*",
  ],
};

/** Your replies for the next turn (three are offered; they rotate as the evening goes on). */
export const GATHERING_REPLIES: Record<GatheringOccasion, { tone: "noble" | "charm" | "intimate" | "villain"; label: string; prompt: string }[]> = {
  banquet: [
    { tone: "noble", label: "Raise a generous toast praising every guest equally", prompt: "Tonight no sect rank divides this table. Each of you earned your seat beside me. Drink freely and speak plainly." },
    { tone: "charm", label: "Toast everyone & harmonise old rivalries", prompt: "Leave sect feuds outside my door tonight. Drink with me, and let's see who laughs loudest by dawn." },
    { tone: "charm", label: "Start a game: each guest tells one secret", prompt: "No cultivation talk for the next ten breaths. Every guest must confess one secret before refilling their cup." },
    { tone: "intimate", label: "Pull the closest guest into a slow kiss", prompt: "Actions speak truer than wine. Come closer. Let me reward the devotion in your eyes." },
    { tone: "villain", label: "Unveil your next scheme over wine", prompt: "Before sunrise, our rivals will tear each other apart while Cloudpeak claims their spirit veins." },
    { tone: "noble", label: "Tell the story of how Cloudpeak fell", prompt: "You've all heard rumours. Here is what really happened, ten thousand years ago." },
  ],
  hotspring: [
    { tone: "charm", label: "Splash the whole pool and declare war", prompt: "Sect law is suspended. The last one dry wins my undivided attention." },
    { tone: "noble", label: "Ask each guest what they'd do with a quiet year", prompt: "If the world left us alone for one whole year, what would you do with it?" },
    { tone: "intimate", label: "Draw someone close under the steam", prompt: "Come here. The mist is thick enough that no one will see." },
    { tone: "charm", label: "Pour chilled wine for everyone", prompt: "Hot water, cold wine. Heaven itself couldn't do better." },
    { tone: "villain", label: "Whisper which rival sect falls next", prompt: "While they sleep in their palaces, we plan. Which of them shall I take first?" },
  ],
  council: [
    { tone: "noble", label: "Ask every voice at the table for their plan", prompt: "I want every voice heard before we decide. Start with whoever disagrees with me most." },
    { tone: "villain", label: "Propose the ruthless option", prompt: "We could negotiate. Or we could make them believe we already won." },
    { tone: "charm", label: "Lighten the mood with wine and a wager", prompt: "A wager: whoever's plan works best chooses where we feast after the victory." },
    { tone: "noble", label: "Choose mercy for the defeated", prompt: "When we win, the common folk keep their homes. That is not negotiable." },
  ],
  tryst: [
    { tone: "intimate", label: "Let the night take its course", prompt: "No titles tonight. Only us." },
    { tone: "charm", label: "Whisper promises until dawn", prompt: "Stay until the lanterns burn out, and I'll tell you everything I've never said." },
    { tone: "noble", label: "Hold them close and simply rest", prompt: "Sleep. I'll keep watch. I always do." },
  ],
};

// The newer replies join each occasion's pool, so the three on offer rotate through far more choices.
for (const occ of Object.keys(NEW_GATHERING_REPLIES) as GatheringOccasion[]) {
  GATHERING_REPLIES[occ].push(...NEW_GATHERING_REPLIES[occ]);
}
// Deeper thought and narration pools, so a long evening stays lively without repeating.
for (const occ of Object.keys(MORE_THOUGHTS) as GatheringOccasion[]) {
  const pools = GATHERING_THOUGHTS[occ];
  for (const [kind, lines] of Object.entries(MORE_THOUGHTS[occ]) as [keyof typeof pools, string[] | undefined][]) {
    if (lines?.length) pools[kind] = [...(pools[kind] ?? []), ...lines];
  }
  GATHERING_NARRATION[occ].push(...MORE_NARRATION[occ]);
}

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");

/** A template like "…eyes {other} across the pool…" as a pattern matching it with any name filled in. */
const templateCache = new Map<string, RegExp>();
function templatePattern(p: string): RegExp {
  let re = templateCache.get(p);
  if (!re) {
    re = new RegExp(`^${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\{\w+\\\}/g, "[\\s\\S]*?")}$`);
    templateCache.set(p, re);
  }
  return re;
}

/**
 * True when this template was already said, by anyone, with any name in it. Comparing finished
 * lines missed name-swapped copies: two guests both "eyed {other} across the pool" (Nov 2026 playtest).
 */
function templateUsed(p: string, used: Set<string>): boolean {
  if (used.has(p)) return true;
  if (!p.includes("{")) return false;
  const re = templatePattern(p);
  for (const u of used) if (re.test(u)) return true;
  return false;
}

/**
 * Pick a line from a pool that hasn't been used yet. With allowRepeat false it returns null when
 * the pool is used up (so the caller can try a wider pool before repeating anything).
 */
export function pickLine(
  pool: string[] | undefined,
  used: Set<string>,
  vars: Record<string, string>,
  seed: number,
  allowRepeat = true
): string | null {
  if (!pool || pool.length === 0) return null;
  const fresh = pool.filter((p) => !templateUsed(p, used));
  if (fresh.length === 0 && !allowRepeat) return null;
  const from = fresh.length > 0 ? fresh : pool;
  const template = from[Math.abs(seed) % from.length];
  const line = fill(template, vars);
  used.add(template);
  used.add(line);
  return line;
}
