// What the guests say back to what you just said at a Pavilion gathering (review: they spoke from general
// pools that ignored your words, so a scene drifted off the point, and the AI only re-worded the drift).
// Each reply has an intent; the first guest answers it ("lead"), a second picks it up ("echo"), and only then
// do the others turn to each other. Placeholders: {other} the guest they're turned toward.

import type { GatheringOccasion } from "../../types/game";

export type ReplyIntent =
  | "toast" | "secrets" | "kiss" | "scheme" | "story" | "kindness" | "memorial" | "contest" | "touch"
  | "splash" | "reflect" | "treat" | "tease" | "scars" | "hear" | "ruthless" | "wager" | "mercy" | "ledgers"
  | "trust" | "passion" | "promise" | "rest" | "playful";

/** Every reply on offer (by its label) and what it means. */
export const REPLY_INTENT: Record<string, ReplyIntent> = {
  // banquet
  "Raise a generous toast praising every guest equally": "toast",
  "Toast everyone & harmonise old rivalries": "toast",
  "Start a game: each guest tells one secret": "secrets",
  "Pull the closest guest into a slow kiss": "kiss",
  "Unveil your next scheme over wine": "scheme",
  "Tell the story of how Cloudpeak fell": "story",
  "Pour the first cup for the quietest guest at table": "kindness",
  "Honour the empty cup set for those we lost": "memorial",
  "Compliment the kitchen and share the finest dish": "kindness",
  "Challenge the table to a poetry duel": "contest",
  "Bet your finest jar on a chopsticks contest": "contest",
  "Ask everyone to name the worst wine they ever drank": "secrets",
  "Trade wine cups across the lantern light": "touch",
  "Feed a honeyed fruit to the guest beside you": "touch",
  "Touch knees under the banquet table and smile": "touch",
  "Serve wine confiscated from a humbled rival": "scheme",
  "Toast the fools currently writing our obituary": "scheme",
  "Ask which seat at this table costs our foes the most sleep": "scheme",
  // hot spring
  "Splash the whole pool and declare war": "splash",
  "Ask each guest what they'd do with a quiet year": "reflect",
  "Draw someone close under the steam": "kiss",
  "Pour chilled wine for everyone": "treat",
  "Whisper which rival sect falls next": "scheme",
  "Let the mountain silence hold for a few breaths": "reflect",
  "Brew mountain tea on the flat rock beside the pool": "treat",
  "Thank everyone for carrying Cloudpeak's weight": "reflect",
  "Float a lacquered tray of fruit across the pool": "treat",
  "Tease whoever is clinging to the cool edge": "tease",
  "Challenge everyone to hold their breath under the waterfall": "splash",
  "Ease the knots from a tired shoulder in the water": "touch",
  "Brush a wet strand of hair away from their cheek": "touch",
  "Guide their hand beneath the warm surface": "kiss",
  "Remark on how calm a predator looks at rest": "scars",
  "Compare scars like trophies from old enemies": "scars",
  "Ask whose spirit vein should warm our next bathhouse": "scheme",
  // council
  "Ask every voice at the table for their plan": "hear",
  "Propose the ruthless option": "ruthless",
  "Lighten the mood with wine and a wager": "wager",
  "Choose mercy for the defeated": "mercy",
  "Check the supply ledgers before any march": "ledgers",
  "Assign someone to argue against your own plan": "hear",
  "Offer an honourable road out to wavering rivals": "mercy",
  "Slide a weiqi stone across the map with a grin": "wager",
  "Ask who wants the glory and who wants the quiet job": "wager",
  "Promise an absurdly good feast if the scheme holds": "wager",
  "Quietly move a lamp closer to a weary advisor": "trust",
  "Meet their eyes across the war table with quiet trust": "trust",
  "Ask one trusted voice to linger after the council clears": "trust",
  "Leak a false timetable to bait their ambush": "ruthless",
  "Turn two rival factions against each other": "ruthless",
  "Let the self-styled hero think he outsmarted us": "ruthless",
  // tryst
  "Let the night take its course": "passion",
  "Whisper promises until dawn": "promise",
  "Hold them close and simply rest": "rest",
  "Unpin their hair with slow, unhurried hands": "passion",
  "Draw the silk curtains against the wind and the world": "rest",
  "Trace the line of their palm and keep them warm": "rest",
  "Promise to wake beside them before the first bell": "promise",
  "Tease them about who locked the bedchamber door first": "playful",
  "Wager a kiss on who falls asleep last": "playful",
  "Steal the pillow and dare them to take it back": "playful",
  "Laugh softly as the last lantern flickers low": "playful",
  "Kiss the pulse at the hollow of their throat": "passion",
  "Untie their sash slowly beneath the red lantern": "passion",
  "Pull them flush against your chest under the silk": "passion",
  "Whisper their name until the candle gutters out": "promise",
};

/** Lines that answer each intent: the first guest's direct reply, and a second guest picking it up. */
export const REPLY_REACTIONS: Record<ReplyIntent, { lead: string[]; echo: string[]; male?: string[] }> = {
  toast: {
    lead: [
      `*She lifts her cup first, before anyone else can.* “Equal seats, then. I'll hold you to that, all evening.”`,
      `*She clinks her cup against yours a little too hard.* “To the host who remembers every one of us. Drink, before he changes his mind.”`,
      `*She looks down the table over the rim of her cup: lacquer, lanterns, a cracked Cloudpeak bowl someone dug from the old ruins and filled with peaches.* “A year ago none of us had a table to sit at. To yours.”`,
    ],
    echo: [
      `*She raises her cup toward {other} as well, after only a small hesitation.* “Equal seats. Fine. I'll drink to that.”`,
      `*She drinks and sets the cup down with a decisive click.* “There. Old feuds stay outside tonight. Tomorrow, no promises.”`,
    ],
    male: [`*He stands to drink.* “To the Sovereign's table, and to every one of us still alive to sit at it!”`],
  },
  secrets: {
    lead: [
      `*She sets down her cup and thinks hard.* “A secret? ...I practise your name in a whisper before I say it out loud. There. Your turn, {other}.”`,
      `*She laughs and answers at once.* “The worst wine I ever drank was the one I stole from my teacher, and I drank all of it.”`,
      `*She leans in conspiratorially.* “I once rewrote a page of my own fate in charcoal. It washed off in the rain. I still have the page.”`,
    ],
    echo: [
      `*She goes pink to the ears, then lifts her chin.* “Mine is worse, and I'm not telling it until you've had another cup.”`,
      `*She points at {other}.* “That isn't a secret, everyone knows that. Tell him a real one.”`,
    ],
    male: [`*He scratches his jaw.* “A secret? I cried at a wedding once. Not mine. Tell anyone and I'll deny it.”`],
  },
  kiss: {
    lead: [
      `*She melts into the kiss, then pulls back just far enough to whisper.* “In front of everyone? ...Do it again.”`,
      `*Steam beads on her lashes; she forgets the whole pool is watching, then remembers, and decides she does not care.* “You could have warned me.” *She doesn't let go.*`,
      `*She laughs against your lips, startled and delighted.* “The wine was a terrible excuse. Keep it.”`,
    ],
    echo: [
      `*She clears her throat pointedly.* “Some of us are still waiting for our turn, Sovereign.”`,
      `*She looks away, then back, very obviously not watching.* “Hm. I suppose the lanterns are pretty tonight.”`,
    ],
    male: [`*He looks pointedly at the ceiling.* “I'll be over here admiring the beams, Sect Master. Very fine beams. Ridge cedar, if I'm not mistaken.”`],
  },
  scheme: {
    lead: [
      `*Her smile sharpens.* “Their spirit veins, their pride, and their wine? You're greedy. I like it. Who strikes first?”`,
      `*She leans over the table, all mischief.* “Let them write our obituary. I'll make sure they misspell it.”`,
      `*She taps the table where a map would be.* “The seat that keeps them awake is yours, obviously. The second is mine.”`,
    ],
    echo: [
      `*She sips, unbothered.* “Fine. But if we're ruining them, we're doing it elegantly.”`,
      `*She glances at {other}.* “And when it works, I want it remembered whose idea the second half was.”`,
    ],
    male: [`*He grins like a wolf.* “Give me a hundred blades and the night. They'll wake to find their banners on our wall.”`],
  },
  story: {
    lead: [
      `*She puts her cup down and listens without blinking, and when you stop she whispers.* “And they still call you the villain.”`,
      `*She reaches for your hand under the table halfway through and doesn't let go until the end.*`,
      `*She turns the cracked bowl on the table so its old Cloudpeak seal faces you.* “A sect burned by its own, and you built on the same stones. I'd have run.”`,
    ],
    echo: [
      `*She looks around the lit pavilion, the full table.* “Then this is what they burned. And here it is again.”`,
      `*She refills your cup without a word, which from her is a speech.*`,
    ],
    male: [`*He sets his cup down hard.* “Burned by its own disciples. ...If that breed ever comes up the long stair again, Sect Master, I'll be standing on the first step.”`],
  },
  kindness: {
    lead: [
      `*The quietest guest at the table looks up, startled, as you pour for her first.* “...Oh. Thank you. No one ever starts with me.”`,
      `*She tastes the dish you set before her and closes her eyes.* “The kitchen will be insufferable when they hear you praised them.”`,
      `*She smiles down at the cup you filled.* “You noticed I hadn't said a word all evening. Of course you did.”`,
    ],
    echo: [
      `*She watches you serve and murmurs to {other}.* “He does that. Notices. It's very inconvenient.”`,
      `*She pushes her own plate toward you.* “Then you'll try mine as well. Fair is fair.”`,
    ],
  },
  memorial: {
    lead: [
      `*She falls silent and pours a little of her wine into the empty cup.* “For the ones who didn't reach this table.”`,
      `*Her eyes are bright, but her voice is steady.* “I had someone who'd have sat there. Thank you for setting the cup.”`,
      `*She lays her palm flat on the table beside the empty cup and keeps it there until the nearest lamp gutters.*`,
    ],
    echo: [
      `*She bows her head toward the empty seat.* “May they find a better story than the one they were given.”`,
      `*She reaches out and squeezes {other}'s hand under the table.*`,
    ],
    male: [`*He stands, cup raised to the empty seat, and drinks it in one long swallow without a word.*`],
  },
  contest: {
    lead: [
      `*She rolls up her sleeves at once.* “A duel? You've made a terrible mistake, Sovereign. I was raised on verses and spite.”`,
      `*She snaps up her chopsticks like a sword.* “Your finest jar? Then pour it now, so you can watch me drink your prize.”`,
      `*She clears her throat grandly and begins a poem about your eyebrows, entirely seriously.*`,
    ],
    echo: [
      `*She leans toward {other}.* “I'll take her side. Whoever loses pours for the rest of the night.”`,
      `*She is already laughing too hard to compete.* “Stop, stop, I can't hold my chopsticks.”`,
    ],
    male: [`*He cracks his knuckles.* “Contest? Sect Master, I've won bets with worse odds and fewer teeth.”`],
  },
  touch: {
    lead: [
      `*Her shoulders lock at your touch, the way a fighter's do, then give all at once with a small, helpless sigh.* “Don't stop on my account.”`,
      `*She takes the honeyed fruit from your fingers with her lips, eyes on yours.* “Sweet. Too sweet. Again.”`,
      `*She trades her cup for yours and drinks from the side you drank from, slowly, smiling.*`,
    ],
    echo: [
      `*She pretends not to notice, and then very much notices.* “Some of us have shoulders too, you know.”`,
      `*She leans her chin on her hand, watching.* “Mm. At this rate the wine is going to feel neglected.”`,
    ],
  },
  splash: {
    lead: [
      `*She shrieks, laughs, and drenches you back with both hands.* “War, then! No surrender!”`,
      `*She surfaces under the waterfall, gasping and triumphant.* “I win! Whatever the prize was, I want it now.”`,
      `*She ducks behind {other} as a shield.* “You can't splash me if you'd have to splash her too!”`,
    ],
    echo: [
      `*She sends a wave straight at the both of you.* “Sect law is suspended, you said. I'm taking that literally.”`,
      `*She floats on her back out of range, smug.* “Wake me when you've finished drowning each other.”`,
    ],
    male: [`*He cannonballs into the pool from the rock.* “That's not war, Sect Master. THIS is war!”`],
  },
  reflect: {
    lead: [
      `*She watches the steam rise for a while before she answers.* “A quiet year? I'd sleep past dawn. Every day. With no one needing me.”`,
      `*She lets the silence hold, and when she speaks it is almost a whisper.* “I'd forgotten the mountain made a sound when no one was fighting.”`,
      `*She looks at you with something like surprise.* “You're thanking us? We'd be dead or scripted without you.”`,
    ],
    echo: [
      `*She leans her head back against the warm stone.* “Mine's simpler. A garden. A door that locks. You, visiting.”`,
      `*She trails her fingers through the water.* “Ask me again next year. Maybe I'll have an answer that isn't you.”`,
    ],
    male: [`*He considers it seriously.* “A quiet year... I'd train. And fish. Mostly fish. Don't laugh.”`],
  },
  treat: {
    lead: [
      `*She takes the chilled cup and sighs at the cold against her lips.* “Heaven couldn't do better, he says. For once, he's right.”`,
      `*She plucks a slice of peach from the floating tray before anyone else can.* “Finder's rights.”`,
      `*She wraps both hands around the tea and breathes in the steam.* “You brew it too strong. I wouldn't change a thing.”`,
    ],
    echo: [
      `*She steers the tray toward {other} with one finger.* “Share, or I'll sink it.”`,
      `*She raises her cup to you.* “Hot water, cold wine, warm company. In the Gorge they call that the three mercies. Up here I suppose it's just you.”`,
    ],
  },
  tease: {
    lead: [
      `*She clings to the cool edge, indignant.* “It's not hiding, it's strategy. The middle is too hot.”`,
      `*She splashes you primly.* “Say that again and I'll show you how cool the edge can be.”`,
      `*She sinks until only her eyes show above the water, glaring.*`,
    ],
    echo: [
      `*She laughs at the both of you.* “She's been on that edge since we arrived. I counted.”`,
      `*She swims over to drag {other} into the warm water by the wrist.* “Come on. He's right, for once.”`,
    ],
  },
  scars: {
    lead: [
      `*She traces an old line on her collarbone.* “A Son of Destiny gave me this one. He's dead. The scar's still very pretty.”`,
      `*She smiles lazily through the steam.* “Calm? I'm only calm because I'm next to you. Ask anyone I've ever met.”`,
      `*She points to a pale mark on her wrist.* “Mine's from a cooking accident. I'm counting it anyway.”`,
    ],
    echo: [
      `*She lifts her shoulder out of the water to show a long, faded scar.* “Beat that, Sovereign.”`,
      `*She snorts.* “Trophies. Every one of you is ridiculous. ...Fine, mine's on my back. No, you can't look.”`,
    ],
    male: [`*He bares a forearm ridged with old cuts.* “Count them. I stopped at forty.”`],
  },
  hear: {
    lead: [
      `*She sets her brush down and speaks first, crisply.* “I disagree with you, so I'll start. Your plan leaves the east road open.”`,
      `*She takes the role of your opponent with obvious delight.* “Your plan is reckless, vain and probably right. Let me tear it apart anyway.”`,
      `*She looks surprised to be asked, then answers carefully, and well.*`,
    ],
    echo: [
      `*She nods slowly at the point just made.* “She's right about the east road. I'd send scouts before blades.”`,
      `*She adds her plan to the map in neat strokes.* “Two voices against yours. Still want us all heard?”`,
    ],
    male: [`*He thumps the map.* “Hear mine, then: hit them where it hurts, before dawn, from the river side.”`],
  },
  ruthless: {
    lead: [
      `*Her eyes gleam over the map.* “Let them think they won. A man who thinks he's won stops guarding his back.”`,
      `*She smiles slowly at the false timetable.* “They'll march straight into it, singing. I almost pity them.”`,
      `*She moves two markers until they face each other.* “Let them do the killing. We'll do the inheriting.”`,
    ],
    echo: [
      `*She frowns, but doesn't object.* “Ruthless. Clever. Just keep the villagers out of it.”`,
      `*She leans back, satisfied.* “And when the hero realises, I want to be there to see his face.”`,
    ],
    male: [`*He laughs low.* “You scare me sometimes, Sect Master. Good. Tell me where to stand.”`],
  },
  wager: {
    lead: [
      `*She slaps the table.* “Done. When my plan wins, the feast is at the Jade Metropolis, and you're paying.”`,
      `*She catches the weiqi stone you slide over and smiles.* “A challenge? Then I'll take the quiet job. Quiet jobs win wars.”`,
      `*She raises her cup.* “An absurd feast? Then it had better be absurd. I'll write the menu tonight.”`,
    ],
    echo: [
      `*She leans toward {other}.* “I'll take the glory. You take the quiet job. We'll split the feast.”`,
      `*She laughs, and the tension in the room breaks like ice in spring.*`,
    ],
    male: [`*He grins.* “I'll take the glory. Someone has to stand in front where the arrows are.”`],
  },
  mercy: {
    lead: [
      `*Her knuckles, white round her cup, loosen.* “Thank you. I've seen the villages below a battlefield when no one says that. They plant the dead with the rice.”`,
      `*She tilts her head as if rereading a page she thought she knew.* “An honourable road out. Most rulers forget to leave one. You never do.”`,
      `*Her voice softens.* “Mercy from the villain of the Script. They won't know what to do with it.”`,
    ],
    echo: [
      `*She nods firmly.* “Then it's settled. Homes stay standing. I'll see the orders written that way.”`,
      `*She glances at {other}, who looks as if she wanted to argue.* “Don't. He's right, and you know it.”`,
    ],
    male: [`*He nods once.* “No burning, no looting. I'll hang any man of mine who disobeys.”`],
  },
  ledgers: {
    lead: [
      `*She pulls the ledger toward her at once.* “Finally, someone sensible. We're short on pills for a march this long.”`,
      `*She runs a finger down the columns.* “Rice for twelve days, arrows for nine. Your army can starve or win quickly. Choose.”`,
      `*She looks up from the numbers, approving.* “Every great general I ever met lost to a supply line. You won't.”`,
    ],
    echo: [
      `*She adds a note in the margin.* “I'll have the kitchens bake hard rations tonight.”`,
      `*She groans.* “Numbers. At a war council. ...You're right, of course. I hate that.”`,
    ],
  },
  trust: {
    lead: [
      `*She looks up from her notes, surprised, as the lamp moves closer, and smiles, tired and warm.* “I hadn't noticed it had gone so dark.”`,
      `*She holds your gaze across the war table, and something steadies in her.* “Then I'll trust you too.”`,
      `*She lingers as the others leave, and only when the door closes does she let her shoulders drop.* “You saw I was tired.”`,
    ],
    echo: [
      `*She notices the look between you and smiles to herself, gathering her papers a little slowly.*`,
      `*She pauses at the door.* “Don't keep her up all night, Sovereign. She'll do it to herself.”`,
    ],
  },
  passion: {
    lead: [
      `*She draws a sharp breath and pulls you closer by the collar.* “No titles. Only us. ...Yes.”`,
      `*Her hair falls loose over your hands, and she laughs, low and shaky.* “Slowly. I want to remember this.”`,
      `*The red lantern gutters; she whispers your name like a secret she has kept too long.*`,
    ],
    echo: [
      `*She reaches for the silk curtain behind her, and lets it fall.*`,
      `*Her fingers find yours in the dark, and hold on.*`,
    ],
  },
  promise: {
    lead: [
      `*She listens to every word with her cheek on your chest.* “Say the last one again. Slower.”`,
      `*She smiles into the dark.* “Before the first bell? I'll hold you to that. I'll be awake to check.”`,
      `*She whispers your name back, once for every time you said hers.*`,
    ],
    echo: [
      `*She curls closer under the silk.* “Then I won't sleep. I don't want to miss any of it.”`,
      `*She laces her fingers through yours.* “Everything you've never said? We have until dawn.”`,
    ],
  },
  rest: {
    lead: [
      `*She settles against you with a long sigh and is asleep almost at once, one hand fisted in your sleeve.*`,
      `*She watches you draw the curtains against the wind.* “The world can wait outside. It always does for you.”`,
      `*She lets you trace her palm and laughs softly.* “Are you reading my fate? Don't tell me. I like not knowing.”`,
    ],
    echo: [
      `*She murmurs sleepily.* “You'll keep watch. You always do.”`,
      `*She tucks her cold feet against you without apology.*`,
    ],
  },
  playful: {
    lead: [
      `*She sits up, outraged and laughing.* “I locked it? You locked it! I heard you.”`,
      `*She snatches the pillow back and holds it hostage.* “A kiss for the pillow. That's the price.”`,
      `*She props herself on an elbow.* “Who falls asleep last? I've outlasted demons. You have no chance.”`,
    ],
    echo: [
      `*She laughs into the silk as the last lantern flickers.* “Then we'll both lose. Gladly.”`,
      `*She steals the pillow while you're distracted.* “Mine now.”`,
    ],
  },
};

/** Intents where the room turns quiet and gentle (no sharp jabs between rivals). */
export const SOLEMN_INTENTS = new Set<ReplyIntent>(["story", "memorial", "mercy", "reflect", "rest", "trust", "promise"]);

/** Which intent a spoken reply carries (matched by its prompt), if any. */
export function intentOfPrompt(
  replies: Record<GatheringOccasion, { label: string; prompt: string }[]>,
  occ: GatheringOccasion,
  prompt: string | undefined
): ReplyIntent | null {
  if (!prompt) return null;
  const r = replies[occ]?.find((x) => x.prompt === prompt) ?? Object.values(replies).flat().find((x) => x.prompt === prompt);
  return r ? REPLY_INTENT[r.label] ?? null : null;
}

/**
 * A guest answering the guest who spoke just before her ({other}), by how she feels about her: so a table of
 * three or four plays off each other instead of each saying something similar (playtest).
 */
export const INTERPLAY: Record<"likes" | "dislikes" | "neutral" | "male" | "solemn", string[]> = {
  // For quiet moments (a story, the lost, mercy, rest): rivals set their knives down too.
  solemn: [
    `*She reaches across and rests her hand on {other}'s.* “...Yes.”`,
    `*She turns her cup a full circle on the table before she nods to {other}.* “I didn't know. Thank you for saying it.”`,
    `*She looks at {other} differently than she did an hour ago.*`,
    `*She refills {other}'s cup without being asked, gently.*`,
    `*Her voice is quieter than usual.* “{other} is right. Some things you only say once.”`,
    `*She leans her head briefly on {other}'s shoulder, and lets it stay.*`,
  ],
  likes: [
    `*She bumps {other}'s shoulder with hers.* “Listen to her. She's been rehearsing that all week.”`,
    `*She laughs and leans on {other}.* “That's the nicest thing she's said all year. Carve it over the gate, Sovereign, before she takes it back.”`,
    `*She steals a sip from {other}'s cup.* “She's right, and she knows it, which is unbearable.”`,
    `*She finishes {other}'s sentence for her, and they both laugh.* “...and then he pretended he'd planned it all along.”`,
    `*She squeezes {other}'s hand under the table.* “Say the rest. He should hear it.”`,
    `*She grins at {other}.* “I'll back you. Whatever you just said, I'll swear to it.”`,
    `*She tucks a loose strand behind {other}'s ear without thinking.* “You're blushing. It suits you.”`,
    `*She raises her cup to {other}.* “To the only one here with any sense. Present company included.”`,
  ],
  dislikes: [
    `*She rolls her eyes at {other}.* “Of course you'd say that. You'd say anything to sit closer.”`,
    `*She smiles at {other} with perfect, poisonous sweetness.* “How brave. I'd never have the nerve to be so obvious.”`,
    `*She sets her cup down with a click.* “{other} means well. That's the kindest thing I can say about it.”`,
    `*She doesn't look at {other} when she answers.* “Some of us don't need to make a speech of it.”`,
    `*She arches a brow.* “Was that a toast, {other}, or an audition?”`,
    `*She shifts an inch closer to you, and an inch away from {other}.* “Go on, then. Top that.”`,
    `*She laughs, just a little too late.* “Oh, you were serious. How charming.”`,
  ],
  neutral: [
    `*She glances at {other}, considering.* “She isn't wrong. For once I'll agree out loud.”`,
    `*She tilts her head at {other}.* “Is that true? You never told me that.”`,
    `*She laughs at {other}'s answer despite herself.* “All right, that was good. I'll give you that one.”`,
    `*She picks up the thread {other} left hanging.* “And the part she didn't say is the best part.”`,
    `*She looks from {other} to you.* “Well? You can't just let that sit there, Sovereign.”`,
    `*She nudges {other}.* “Ask him the same thing. I want to hear his answer.”`,
    `*She smiles at {other}, surprised to find she means it.* “I like you better tonight. Don't ruin it.”`,
    `*She leans toward {other}.* “Say it again, slower. I want to remember it.”`,
  ],
  male: [
    `*He raises his cup to {other}.* “Well said! Someone write that down before the wine takes it.”`,
    `*He laughs, loud enough to rattle the cups.* “{other} has the right of it. Sect Master, you've been outmanoeuvred.”`,
    `*He nods slowly at {other}.* “I'd follow that plan. Into a fire, even.”`,
    `*He grins at {other}.* “Spoken like someone who's never lost a bet to me. Yet.”`,
  ],
};
