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
      `*Her cup is up before anyone else’s.* “Equal seats, then. I'll hold you to that, all evening.”`,
      `*Cups meet with a clack, a little too hard to be an accident.* “To the host who remembers every one of us. Drink, before he changes his mind.”`,
      `*She looks down the table over the rim of her cup: lacquer, lanterns, a cracked Cloudpeak bowl someone dug from the old ruins and filled with peaches.* “A year ago none of us had a table to sit at. To yours.”`,
      `“To the long stair,” *she says, rising,* “and every fool who climbed it for a seat at this table. I count myself first.”`,
    ],
    echo: [
      `*After only a small hesitation, her cup turns toward {other} as well.* “Equal seats. Fine. I'll drink to that.”`,
      `*She drinks and sets the cup down with a decisive click.* “There. Old feuds stay outside tonight. Tomorrow, no promises.”`,
      `*Wine slops over the rim as she meets {other}’s cup halfway.* “Equal seats. Tomorrow we go back to fighting over the good cushion.”`,
    ],
    male: [`*He stands to drink.* “To the Sovereign's table, and to every one of us still alive to sit at it!”`, `*He thumps his chest twice, the old salute of the border garrisons, and drinks.* “To the host. May his cup never empty and his enemies never sober up.”`],
  },
  secrets: {
    lead: [
      `*Down goes her cup while she thinks, hard.* “A secret? ...I practise your name in a whisper before I say it out loud. There. Your turn, {other}.”`,
      `“Easy.” *Not a heartbeat’s hesitation.* “The worst wine I ever drank was the one I stole from my teacher, and I drank all of it.”`,
      `*Elbows on the table, voice dropped to a conspirator’s hush:* “I once rewrote a page of my own fate in charcoal. It washed off in the rain. I still have the page.”`,
      `*Her cup goes upside down on the table, the drinking-house sign for a true answer.* “When I was small I thought the Heavenly Script was a real book, and I tried to steal it from the temple. I got as far as the incense box.”`,
    ],
    echo: [
      `*Pink to the ears, chin up regardless:* “Mine is worse, and I'm not telling it until you've had another cup.”`,
      `*A chopstick points accusingly at {other}.* “That isn't a secret, everyone knows that. Tell him a real one.”`,
      `“Mine’s smaller and worse.” *A sleeve goes up over her face.* “I still sleep with a lamp lit. Every night. Laugh and I’ll pour your wine in your lap.”`,
    ],
    male: [`*He scratches his jaw.* “A secret? I cried at a wedding once. Not mine. Tell anyone and I'll deny it.”`, `*He studies the bottom of his cup as if the answer were written there.* “I’m afraid of horses. Big ones. I have fought a flood dragon, and I am afraid of horses.”`],
  },
  kiss: {
    lead: [
      `*The kiss takes her by surprise, and then it doesn't; she pulls back just far enough to whisper.* “In front of everyone? ...Do it again.”`,
      `*Steam beads on her lashes; she forgets the whole pool is watching, then remembers, and decides she does not care.* “You could have warned me.” *She doesn't let go.*`,
      `*Laughter against your lips, startled and delighted:* “The wine was a terrible excuse. Keep it.”`,
      `*For once she has no clever answer at all. She just holds on to your sleeve, and the whole table becomes fascinated by the soup.*`,
    ],
    echo: [
      `*A pointed little cough from across the table:* “Some of us are still waiting for our turn, Sovereign.”`,
      `*Very obviously not watching:* “Hm. I suppose the lanterns are pretty tonight.”`,
      `“In front of everyone, Sovereign?” *Scandalised, and not in the least displeased.* “Some of us were promised wine.”`,
    ],
    male: [`*He looks pointedly at the ceiling.* “I'll be over here admiring the beams, Sect Master. Very fine beams. Ridge cedar, if I'm not mistaken.”`, `*He becomes deeply interested in the wine.* “Fine vintage. Very fine. I’ll just be over here with it.”`],
  },
  scheme: {
    lead: [
      `*Her smile sharpens.* “Their spirit veins, their pride, and their wine? You're greedy. I like it. Who strikes first?”`,
      `*All mischief, elbows among the dishes:* “Let them write our obituary. I'll make sure they misspell it.”`,
      `*She taps the table where a map would be.* “The seat that keeps them awake is yours, obviously. The second is mine.”`,
      `“The Righteous Alliance holds its spring conclave in ten days.” *She smiles into her wine.* “Every elder in one hall, each sure he’s the hero. It would be rude not to send a gift.”`,
    ],
    echo: [
      `*A slow, unbothered sip first.* “Fine. But if we're ruining them, we're doing it elegantly.”`,
      `*She glances at {other}.* “And when it works, I want it remembered whose idea the second half was.”`,
      `*A little circle drawn on the table in spilt wine, and a cross through it.* “That’s their treasury. That’s us. Questions?”`,
    ],
    male: [`*He grins like a wolf.* “Give me a hundred blades and the night. They'll wake to find their banners on our wall.”`, `*He cracks his neck.* “Schemes are for the clever ones. Point me at the part with the door that needs kicking.”`],
  },
  story: {
    lead: [
      `*Her cup stays untouched the whole telling; when you stop, she whispers.* “And they still call you the villain.”`,
      `*Halfway through, a hand finds yours under the table and does not let go until the end.*`,
      `*She turns the cracked bowl on the table so its old Cloudpeak seal faces you.* “A sect burned by its own, and you built on the same stones. I'd have run.”`,
      `“My grandmother told it differently.” *She turns her cup, softly.* “In hers, the master of Cloudpeak was a demon who ate his students. Every village tells it that way. I never once asked who told the villages.”`,
    ],
    echo: [
      `*Her gaze goes round the lit pavilion, the full table.* “Then this is what they burned. And here it is again.”`,
      `*She refills your cup without a word, which from her is a speech.*`,
      `*Somewhere in the middle she stopped eating, and she does not start again.* “And no sect came. Not one. They let it burn and wrote the ending afterwards.”`,
    ],
    male: [`*He sets his cup down hard.* “Burned by its own disciples. ...If that breed ever comes up the long stair again, Sect Master, I'll be standing on the first step.”`, `*He grips his cup hard enough to crack it.* “They’d have had to come through me. I’m only sorry I was born too late to stand on that stair.”`],
  },
  kindness: {
    lead: [
      `*The quietest guest at the table looks up, startled, as you pour for her first.* “...Oh. Thank you. No one ever starts with me.”`,
      `*One taste of the dish you set before her, and her eyes close.* “The kitchen will be insufferable when they hear you praised them.”`,
      `“You noticed I hadn't said a word all evening.” *Eyes on the cup you filled, smiling:* “Of course you did.”`,
      `*Both hands round the cup, as if it were the first warm thing all winter:* “Where I grew up, the eldest was served first and the youngest last. I was always last. This is new.”`,
    ],
    echo: [
      `*Watching you serve, she murmurs sidelong to {other}.* “He does that. Notices. It's very inconvenient.”`,
      `*She pushes her own plate toward you.* “Then you'll try mine as well. Fair is fair.”`,
      `“He did that to me too, my first week.” *She nods at you, for {other}’s benefit.* “Poured first for the girl nobody had spoken to. I decided then I’d stay.”`,
    ],
  },
  memorial: {
    lead: [
      `*Without a word, a little of her wine goes into the empty cup.* “For the ones who didn't reach this table.”`,
      `*Her eyes are bright, but her voice is steady.* “I had someone who'd have sat there. Thank you for setting the cup.”`,
      `*Her palm lies flat beside the empty cup until the nearest lamp gutters.*`,
      `*Three grains of rice beside the empty cup, the old way of the valley villages: one for the road, one for the rest, one so they know they were missed.*`,
    ],
    echo: [
      `*She bows her head toward the empty seat.* “May they find a better story than the one they were given.”`,
      `*Under the table, {other}'s hand is found and held hard.*`,
      `“Say their names.” *Very quiet.* “Somebody should. The Script never bothered.”`,
    ],
    male: [`*He stands, cup raised to the empty seat, and drinks it in one long swallow without a word.*`, `*He sets his cup upside down beside the empty one: the soldiers’ way of saying a man is still owed his ration.*`],
  },
  contest: {
    lead: [
      `*Sleeves rolled to the elbow at once:* “A duel? You've made a terrible mistake, Sovereign. I was raised on verses and spite.”`,
      `*She snaps up her chopsticks like a sword.* “Your finest jar? Then pour it now, so you can watch me drink your prize.”`,
      `*She clears her throat grandly and begins a poem about your eyebrows, entirely seriously.*`,
      `“Verses, then. Seven syllables, and the loser drinks from the cracked bowl.” *She is already counting on her fingers.* “Moon. No, too easy. Lantern.”`,
    ],
    echo: [
      `*She leans toward {other}.* “I'll take her side. Whoever loses pours for the rest of the night.”`,
      `*Too far gone in laughter to compete:* “Stop, stop, I can't hold my chopsticks.”`,
      `*Appointing herself judge without asking anyone, she bangs a spoon for silence.*`,
    ],
    male: [`*He cracks his knuckles.* “Contest? Sect Master, I've won bets with worse odds and fewer teeth.”`, `*He is already shoving dishes aside to clear a space for arm-wrestling.* “Poetry? I’ll fight the poem.”`],
  },
  touch: {
    lead: [
      `*Her shoulders lock at your touch, the way a fighter's do, then give all at once with a small, helpless sigh.* “Don't stop on my account.”`,
      `*She takes the honeyed fruit from your fingers with her lips, eyes on yours.* “Sweet. Too sweet. Again.”`,
      `*Cups traded; she drinks from the side you drank from, slowly, smiling.*`,
      `*Your knee finds hers under the table. Her composure lasts exactly as long as it takes {other} to look away.*`,
    ],
    echo: [
      `*She pretends not to notice, and then very much notices.* “Some of us have shoulders too, you know.”`,
      `*Chin on hand, watching:* “Mm. At this rate the wine is going to feel neglected.”`,
      `“The lanterns are very low tonight,” *she observes to no one in particular, and moves her cushion closer.*`,
    ],
  },
  splash: {
    lead: [
      `*She shrieks, laughs, and drenches you back with both hands.* “War, then! No surrender!”`,
      `*She surfaces under the waterfall, gasping and triumphant.* “I win! Whatever the prize was, I want it now.”`,
      `*{other} becomes a shield in an instant.* “You can't splash me if you'd have to splash her too!”`,
      `“Spring water from the Spirit Vein!” *A double handful, flung.* “Very good for the meridians. You’re welcome!”`,
    ],
    echo: [
      `*A wave comes straight at the pair of you.* “Sect law is suspended, you said. I'm taking that literally.”`,
      `*She floats on her back out of range, smug.* “Wake me when you've finished drowning each other.”`,
      `*She has found the bucket the attendants use for the hot stones, and she is filling it, and she is not hiding it.*`,
    ],
    male: [`*He cannonballs into the pool from the rock.* “That's not war, Sect Master. THIS is war!”`, `*He goes under and comes up behind you like a river otter.* “Rearguard action, Sect Master!”`],
  },
  reflect: {
    lead: [
      `*The steam rises a good while before she answers.* “A quiet year? I'd sleep past dawn. Every day. With no one needing me.”`,
      `*The silence holds; when she speaks, it is almost a whisper.* “I'd forgotten the mountain made a sound when no one was fighting.”`,
      `*She looks at you with something like surprise.* “You're thanking us? We'd be dead or scripted without you.”`,
      `“A quiet year.” *She turns the words over like a pebble from the stream.* “I’d learn the names of the birds on this mountain. I’ve lived here long enough to be ashamed I don’t know them.”`,
    ],
    echo: [
      `*Head tipped back against the warm stone:* “Mine's simpler. A garden. A door that locks. You, visiting.”`,
      `*She trails her fingers through the water.* “Ask me again next year. Maybe I'll have an answer that isn't you.”`,
      `*Counting on wet fingers:* “Sleep. A garden. Letters to people I never had time to write to. ...That’s only spring. Ask me about summer.”`,
    ],
    male: [`*He considers it seriously.* “A quiet year... I'd train. And fish. Mostly fish. Don't laugh.”`, `“I’d walk home,” *he says,* “all the way, slowly, and see who still remembers me. Then I’d walk back here. Faster.”`],
  },
  treat: {
    lead: [
      `*A sigh at the cold of the chilled cup against her lips.* “Heaven couldn't do better, he says. For once, he's right.”`,
      `*She plucks a slice of peach from the floating tray before anyone else can.* “Finder's rights.”`,
      `*She wraps both hands around the tea and breathes in the steam.* “You brew it too strong. I wouldn't change a thing.”`,
      `*A rice cake still warm from the kitchen, bitten, and pointed at with enormous meaning by someone whose mouth is full.*`,
    ],
    echo: [
      `*She steers the tray toward {other} with one finger.* “Share, or I'll sink it.”`,
      `*Cup lifted to you through the steam:* “Hot water, cold wine, warm company. In the Gorge they call that the three mercies. Up here I suppose it's just you.”`,
      `“Ridge plums, chilled in the spring overflow.” *Held up like a jewel.* “The cook says it was her grandmother’s trick. I say the cook is a genius.”`,
    ],
  },
  tease: {
    lead: [
      `*She clings to the cool edge, indignant.* “It's not hiding, it's strategy. The middle is too hot.”`,
      `*A prim little splash.* “Say that again and I'll show you how cool the edge can be.”`,
      `*Only her eyes show above the water now, glaring.*`,
      `“The edge is cooler for thinking,” *she says with great dignity, and does not move one inch toward the middle.*`,
    ],
    echo: [
      `*She laughs at the both of you.* “She's been on that edge since we arrived. I counted.”`,
      `*She swims over to drag {other} into the warm water by the wrist.* “Come on. He's right, for once.”`,
      `*From the hottest corner of the pool, pink and victorious:* “Weaklings, all of you.”`,
    ],
  },
  scars: {
    lead: [
      `*She traces an old line on her collarbone.* “A Son of Destiny gave me this one. He's dead. The scar's still very pretty.”`,
      `*A lazy smile through the steam.* “Calm? I'm only calm because I'm next to you. Ask anyone I've ever met.”`,
      `*She points to a pale mark on her wrist.* “Mine's from a cooking accident. I'm counting it anyway.”`,
      `*Up comes her left hand: the smallest finger sits slightly crooked.* “Broke it in a door when I was nine, running from my tutor. It’s the only scar I’m proud of.”`,
    ],
    echo: [
      `*She lifts her shoulder out of the water to show a long, faded scar.* “Beat that, Sovereign.”`,
      `*She snorts.* “Trophies. Every one of you is ridiculous. ...Fine, mine's on my back. No, you can't look.”`,
      `“Everyone at Cloudpeak has one from the ruins.” *She turns an ankle in the water to show a thin white line.* “Old roof tile. The sect bites back.”`,
    ],
    male: [`*He bares a forearm ridged with old cuts.* “Count them. I stopped at forty.”`, `*He taps a puckered mark below his ribs.* “Arrow. I kept the head on a string for luck. It hasn’t been very lucky.”`],
  },
  hear: {
    lead: [
      `*The brush goes down, and she speaks first, crisply.* “I disagree with you, so I'll start. Your plan leaves the east road open.”`,
      `*She takes the role of your opponent with obvious delight.* “Your plan is reckless, vain and probably right. Let me tear it apart anyway.”`,
      `*She looks surprised to be asked, then answers carefully, and well.*`,
      `“Then hear this first: we never lose a war on the map. We lose it in the kitchens and on the roads.” *A finger on the supply route.* “Start there.”`,
    ],
    echo: [
      `*She nods slowly at the point just made.* “She's right about the east road. I'd send scouts before blades.”`,
      `*Neat strokes on the map add her plan to the rest.* “Two voices against yours. Still want us all heard?”`,
      `*She waits until everyone else has spoken, then says only:* “What does the enemy think we’ll do? Do the other thing.”`,
    ],
    male: [`*He thumps the map.* “Hear mine, then: hit them where it hurts, before dawn, from the river side.”`, `*He scratches his beard.* “Mine’s short. Don’t split us up. Every time the heroes win in the stories, it’s because the villains split up.”`],
  },
  ruthless: {
    lead: [
      `*Her eyes gleam over the map.* “Let them think they won. A man who thinks he's won stops guarding his back.”`,
      `*She smiles slowly at the false timetable.* “They'll march straight into it, singing. I almost pity them.”`,
      `*Two markers slide across the map until they face each other.* “Let them do the killing. We'll do the inheriting.”`,
      `“The Script loves a hero who arrives just in time.” *She moves the enemy’s relief column a day down the road.* “Let’s see how he likes arriving just too late.”`,
    ],
    echo: [
      `*She frowns, but doesn't object.* “Ruthless. Clever. Just keep the villagers out of it.”`,
      `*Back in her chair, satisfied:* “And when the hero realises, I want to be there to see his face.”`,
      `*A thin, pleased smile.* “Leave me the letters. I can write in three elders’ hands, and two of them are dead.”`,
    ],
    male: [`*He laughs low.* “You scare me sometimes, Sect Master. Good. Tell me where to stand.”`, `“Cruel to their generals, kind to their soldiers.” *He nods.* “That I can carry out with a clear head.”`],
  },
  wager: {
    lead: [
      `*She slaps the table.* “Done. When my plan wins, the feast is at the Jade Metropolis, and you're paying.”`,
      `*She catches the weiqi stone you slide over and smiles.* “A challenge? Then I'll take the quiet job. Quiet jobs win wars.”`,
      `“An absurd feast?” *Her cup goes up.* “Then it had better be absurd. I'll write the menu tonight.”`,
      `“Loser carries the winner’s pack up the long stair. All nine hundred and ninety-nine steps.” *Her hand is out to shake.*`,
    ],
    echo: [
      `*To {other}, behind her hand:* “I'll take the glory. You take the quiet job. We'll split the feast.”`,
      `*She laughs, and the tension in the room breaks like ice in spring.*`,
      `*The wager is already written on a napkin, and she is making everyone sign it.*`,
    ],
    male: [`*He grins.* “I'll take the glory. Someone has to stand in front where the arrows are.”`, `*He slaps down a purse.* “Half a season’s pay says my lot are home before anyone’s.”`],
  },
  mercy: {
    lead: [
      `*Her knuckles, white round her cup, loosen.* “Thank you. I've seen the villages below a battlefield when no one says that. They plant the dead with the rice.”`,
      `*She tilts her head as if rereading a page she thought she knew.* “An honourable road out. Most rulers forget to leave one. You never do.”`,
      `*Her voice softens.* “Mercy from the villain of the Script. They won't know what to do with it.”`,
      `“I saw a town once, after a righteous sect had taken it. They called it cleansing.” *Her cup goes down.* “Thank you for not being righteous.”`,
    ],
    echo: [
      `*She nods firmly.* “Then it's settled. Homes stay standing. I'll see the orders written that way.”`,
      `*A glance at {other}, who looks ready to argue:* “Don't. He's right, and you know it.”`,
      `“Write it on the banners.” *She means it.* “Homes stay standing. Let every village on the road read it before we arrive.”`,
    ],
    male: [`*He nods once.* “No burning, no looting. I'll hang any man of mine who disobeys.”`, `“Good.” *His jaw unclenches.* “I burned a village once on orders. I can still smell it.”`],
  },
  ledgers: {
    lead: [
      `*The ledger is in her hands before you have finished the sentence.* “Finally, someone sensible. We're short on pills for a march this long.”`,
      `*She runs a finger down the columns.* “Rice for twelve days, arrows for nine. Your army can starve or win quickly. Choose.”`,
      `*She looks up from the numbers, approving.* “Every great general I ever met lost to a supply line. You won't.”`,
      `“Spirit stones for the toll bridges, salt for the horses, and a bribe for the ferrymen at the Qingyun crossing, because there is always a bribe for the ferrymen.” *It is written down before anyone else can count.*`,
    ],
    echo: [
      `*She adds a note in the margin.* “I'll have the kitchens bake hard rations tonight.”`,
      `*She groans.* “Numbers. At a war council. ...You're right, of course. I hate that.”`,
      `*A figure circled twice in red:* “Someone has been feeding the war-horses spirit grass meant for the infirmary. I’ll find out who.”`,
    ],
  },
  trust: {
    lead: [
      `*The lamp moves closer; she looks up from her notes, surprised, and smiles, tired and warm.* “I hadn't noticed it had gone so dark.”`,
      `*Across the war table her gaze holds yours, and steadies.* “Then I'll trust you too.”`,
      `*She lingers as the others leave, and only when the door closes does she let her shoulders drop.* “You saw I was tired.”`,
      `“Then I’ll tell you the part I left out of my report.” *She waits until the door is shut.* “I was afraid. Not of them. Of getting it wrong for you.”`,
    ],
    echo: [
      `*She notices the look between you and smiles to herself, gathering her papers a little slowly.*`,
      `*She pauses at the door.* “Don't keep her up all night, Sovereign. She'll do it to herself.”`,
      `*On her way out she leaves the lamp burning for you both, and takes the long way round the table so as not to pass between you.*`,
    ],
  },
  passion: {
    lead: [
      `*A sharp breath, and your collar is in her fist.* “No titles. Only us. ...Yes.”`,
      `*Her hair falls loose over your hands, and she laughs, low and shaky.* “Slowly. I want to remember this.”`,
      `*The red lantern gutters; she whispers your name like a secret she has kept too long.*`,
      `*Your sash comes undone under the unhurried care of someone opening a letter she has waited a year to read.*`,
    ],
    echo: [
      `*She reaches for the silk curtain behind her, and lets it fall.*`,
      `*Her fingers find yours in the dark, and hold on.*`,
      `*Somewhere in the dark she laughs, very softly, at nothing at all except that she is here.*`,
    ],
  },
  promise: {
    lead: [
      `*Cheek on your chest, she listens to every word.* “Say the last one again. Slower.”`,
      `*She smiles into the dark.* “Before the first bell? I'll hold you to that. I'll be awake to check.”`,
      `*She whispers your name back, once for every time you said hers.*`,
      `“Then I’ll promise one back.” *Very small, in the dark.* “I won’t let them write me out of your story. Whatever it costs.”`,
    ],
    echo: [
      `*She curls closer under the silk.* “Then I won't sleep. I don't want to miss any of it.”`,
      `*Fingers lace through yours.* “Everything you've never said? We have until dawn.”`,
      `*She makes you repeat it with your little finger hooked in hers, the way children swear on the Qingyun riverbank.*`,
    ],
  },
  rest: {
    lead: [
      `*She settles against you with a long sigh and is asleep almost at once, one hand fisted in your sleeve.*`,
      `*She watches you draw the curtains against the wind.* “The world can wait outside. It always does for you.”`,
      `*Her palm open under your fingertip, she laughs softly.* “Are you reading my fate? Don't tell me. I like not knowing.”`,
      `*Asleep before the last candle, she talks once in her sleep: your name, and then, very clearly, “No, the other dumplings.”*`,
    ],
    echo: [
      `*She murmurs sleepily.* “You'll keep watch. You always do.”`,
      `*She tucks her cold feet against you without apology.*`,
      `“Wake me if the Script knocks,” *mumbled into the pillow.* “I want to be the one who tells it to go away.”`,
    ],
  },
  playful: {
    lead: [
      `*She sits up, outraged and laughing.* “I locked it? You locked it! I heard you.”`,
      `*She snatches the pillow back and holds it hostage.* “A kiss for the pillow. That's the price.”`,
      `*Up on one elbow, eyes bright:* “Who falls asleep last? I've outlasted demons. You have no chance.”`,
      `“Truth or tribulation,” *she announces.* “Truth: who was the first girl you ever looked at twice? Tribulation: I tickle you until you tell me.”`,
    ],
    echo: [
      `*She laughs into the silk as the last lantern flickers.* “Then we'll both lose. Gladly.”`,
      `*While you are distracted, the pillow vanishes.* “Mine now.”`,
      `*A wall of pillows goes up down the middle of the bed with great ceremony, and then she climbs over it.*`,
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
    `*A hand reaches across and rests on {other}'s.* “...Yes.”`,
    `*She turns her cup a full circle on the table before she nods to {other}.* “I didn't know. Thank you for saying it.”`,
    `*The look she gives {other} now is not the one she gave an hour ago.*`,
    `*{other}'s cup is refilled without a word, gently.*`,
    `*Her voice is quieter than usual.* “{other} is right. Some things you only say once.”`,
    `“My teacher used to say grief is a debt you pay in small coins.” *She looks at {other}.* “You just paid one for all of us.”`,
    `*She moves the lamp so it lights {other}’s face instead of her own, and says nothing at all.*`,
    `*Her head comes to rest on {other}'s shoulder, briefly, and then stays.*`,
  ],
  likes: [
    `*A shoulder bumped against {other}'s:* “Listen to her. She's been rehearsing that all week.”`,
    `*She laughs and leans on {other}.* “That's the nicest thing she's said all year. Carve it over the gate, Sovereign, before she takes it back.”`,
    `*A sip stolen from {other}'s cup:* “She's right, and she knows it, which is unbearable.”`,
    `*She finishes {other}'s sentence for her, and they both laugh.* “...and then he pretended he'd planned it all along.”`,
    `*She squeezes {other}'s hand under the table.* “Say the rest. He should hear it.”`,
    `*She grins at {other}.* “I'll back you. Whatever you just said, I'll swear to it.”`,
    `*Without thinking, she tucks a loose strand behind {other}'s ear.* “You're blushing. It suits you.”`,
    `*She raises her cup to {other}.* “To the only one here with any sense. Present company included.”`,
  ],
  dislikes: [
    `*An eye-roll, aimed squarely at {other}:* “Of course you'd say that. You'd say anything to sit closer.”`,
    `*She smiles at {other} with perfect, poisonous sweetness.* “How brave. I'd never have the nerve to be so obvious.”`,
    `*Click goes her cup.* “{other} means well. That's the kindest thing I can say about it.”`,
    `*She doesn't look at {other} when she answers.* “Some of us don't need to make a speech of it.”`,
    `*She arches a brow.* “Was that a toast, {other}, or an audition?”`,
    `*An inch closer to you; an inch away from {other}.* “Go on, then. Top that.”`,
    `*She laughs, just a little too late.* “Oh, you were serious. How charming.”`,
    `“{other} is so brave,” *she says to you, warmly,* “to tell a story that badly in front of everyone.”`,
    `*She waits for {other} to reach for the last dumpling, and takes it first.* “Oh. Were you…? No?”`,
  ],
  neutral: [
    `*A considering glance at {other}:* “She isn't wrong. For once I'll agree out loud.”`,
    `*Head tilted at {other}:* “Is that true? You never told me that.”`,
    `*She laughs at {other}'s answer despite herself.* “All right, that was good. I'll give you that one.”`,
    `*The thread {other} left hanging, picked up:* “And the part she didn't say is the best part.”`,
    `*She looks from {other} to you.* “Well? You can't just let that sit there, Sovereign.”`,
    `*An elbow in {other}'s ribs:* “Ask him the same thing. I want to hear his answer.”`,
    `*She smiles at {other}, surprised to find she means it.* “I like you better tonight. Don't ruin it.”`,
    `*She leans toward {other}.* “Say it again, slower. I want to remember it.”`,
  ],
  male: [
    `*He raises his cup to {other}.* “Well said! Someone write that down before the wine takes it.”`,
    `*He laughs, loud enough to rattle the cups.* “{other} has the right of it. Sect Master, you've been outmanoeuvred.”`,
    `*He nods slowly at {other}.* “I'd follow that plan. Into a fire, even.”`,
    `*He grins at {other}.* “Spoken like someone who's never lost a bet to me. Yet.”`,
    `*He bows from the waist to {other}, very correctly, then ruins it with a wink.* “I yield. This time.”`,
    `*He thumps the table.* “{other}, I’d have you in my old company tomorrow. Tonight I’ll settle for drinking with you.”`,
  ],
};
