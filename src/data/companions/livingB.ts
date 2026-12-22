// Living Together content (see docs/LIVING_TOGETHER.md and LivingTogetherPack in src/types/companionStory.ts).
// Gu Qingcheng, Su Tang, Lu Chen, Han Feng, Fairy Yun Xi.
import type {
  CloseScene,
  HangoutId,
  HangoutScene,
  LivingTogetherPack,
  ReactionEvent,
  SceneOption,
  Vignette,
} from "../../types/companionStory";

const o = (
  tone: SceneOption["tone"],
  label: string,
  prompt: string,
  reply: string,
  thought: string,
  deltas: SceneOption["deltas"]
): SceneOption => ({ tone, label, prompt, reply, thought, deltas });

const h = (
  activity: HangoutId,
  feeling: HangoutScene["feeling"],
  title: string,
  scene: string,
  options: SceneOption[]
): HangoutScene => ({ activity, feeling, title, scene, options });

const c = (title: string, scene: string, options: SceneOption[]): CloseScene => ({ title, scene, options });

const v = (title: string, text: string, thought: string): Vignette => ({ title, text, thought });

type Reaction = LivingTogetherPack["reactions"][ReactionEvent];

const r = (text: string, thought: string): Reaction => ({ text, thought });

/* ------------------------------------------------------------------ Gu Qingcheng */

const QINGCHENG: LivingTogetherPack = {
  companionId: "qingcheng",
  hangouts: [
    h(
      "tea",
      "loves",
      "The Language of Cups",
      "*On the terrace Qingcheng has set out tea, not wine, and turns her cup a quarter-circle on its saucer before she drinks.* “Wine is for negotiations, Sect Master. Tea is for confidences.” *She turns it again, a half-circle this time.* “In the Upper Court the ladies-in-waiting could not speak freely, so we spoke with our cups. That one meant 'I am listening'. This one meant 'he is lying'. Shall I teach you the rest?”",
      [
        o(
          "noble",
          "Ask which turn they used most often",
          "Which turn did you use most, in those years?",
          "*She turns the cup three-quarters and leaves it there.* ““I am still here.” We said it to each other every evening, across the hall, so that no one would vanish without being noticed.” *Her voice is perfectly level.* “Some of us still did.”",
          "He asked the one question that wasn't about tactics. I answered it before I'd priced it.",
          { affection: 3, trust: 2 }
        ),
        o(
          "charm",
          "Turn your own cup and ask her to translate",
          "*You turn your cup a careful quarter, then a half, then back.* Well? What did I say?",
          "*She studies it, and her mouth twitches.* “You said, ‘I am listening, he is lying, I am listening.’” *She sips.* “Which is the most accurate thing anyone has ever said about you in that language. Again. Slower.”",
          "First lesson, and he's already lying fluently in a dead court's sign language. Delightful.",
          { affection: 2, awe: 1 }
        ),
        o(
          "intimate",
          "Cover her hand on the cup and leave it there",
          "*You lay your hand over hers, stopping the cup mid-turn.* And this?",
          "*She looks at your hand for the length of a hard bargain and does not move hers.* “There was no turn for that. Nobody in that hall would have dared.” *Her thumb shifts against your palm, very slightly.* “I suppose we'll have to invent one.”",
          "A whole silent language, nine years of it, and he found the one sentence it didn't have.",
          { affection: 3, trust: 1 }
        ),
      ]
    ),
    h(
      "spar",
      "likes",
      "She Never Strikes First",
      "*Qingcheng arrives at the Celestial Martial Arena in court silk with a closed iron fan, and takes her position without removing a single hairpin.* “I'm told you expect me to attack, Sect Master.” *She doesn't move.* “I have never struck first in my life. The first move tells the other party everything.” *She is, very obviously, prepared to wait all afternoon.*",
      [
        o(
          "noble",
          "Lower your guard and wait with her",
          "*You sheathe your sword and stand as still as she does.* Then we'll both wait.",
          "*A quarter of an hour passes. A disciple yawns on the fence. At last her fan flicks open.* “Stalemate. The rarest outcome, and the most honest.” *She inclines her head.* “You'd make a frightening diplomat, Sect Master. Nobody would ever close a deal.”",
          "He gave up the advantage just to match me. Nobody does that. Nobody can afford to.",
          { affection: 1, trust: 2 }
        ),
        o(
          "charm",
          "Make an obvious feint and let her read it",
          "*You shift your weight forward, broad as a signpost.* There. You've read me. Your move.",
          "*Her fan snaps out and stops a hair from your throat; your fingers rest just as lightly at her wrist.* “You let me read exactly what you wanted read.” *She doesn't withdraw the fan.* “That isn't sparring, Sect Master. That's flirting with a weapon. Do it again.”",
          "He fed me a false ledger and I bought it at full price. I'll be thinking about that tonight.",
          { affection: 2, awe: 1 }
        ),
        o(
          "villain",
          "Tell her you already know her first move",
          "You won't strike first. You'll go for the left wrist, because you think I favour it.",
          "*Silence. Then her fan closes with a click.* “That's not fair.” *She tucks it into her sleeve.* “That was going to be my second move, and I hadn't told anyone, including myself.” *The faintest colour on her cheekbones.* “I concede. Buy me wine.”",
          "He read a move I hadn't made yet. I've spent my life being the one who knows. This is far more interesting.",
          { affection: 2, awe: 2 }
        ),
      ]
    ),
    h(
      "herbwalk",
      "dislikes",
      "No Walls on the Ridge",
      "*Halfway up the ridge Qingcheng stops, lifts her silk hem an inch out of the mud, and regards the open hillside as though it has submitted a fraudulent invoice.* “Sect Master. There are no walls here.” *A gnat lands on her sleeve; she removes it with two fingers.* “No walls, no doors, no one to overhear, and nothing anyone would pay for. I'm not sure what one does in a place like this.”",
      [
        o(
          "noble",
          "Tell her she doesn't have to do anything here",
          "Nothing. That's the point of it. No one is listening, and nothing is for sale.",
          "*She considers that like a clause in a foreign language.* “Nine years in a room without a window, and then a house where every wall has ears I pay for.” *She lets the hem drop into the mud.* “...I'll try it for a quarter of an hour. Don't watch me.”",
          "Nothing to buy, nothing to sell. I had no idea how naked that would feel.",
          { affection: 1, trust: 2 }
        ),
        o(
          "charm",
          "Point out a herb worth forty stones an ounce",
          "That little grey one by your foot sells for forty stones an ounce in the Metropolis.",
          "*Instantly she is crouched, silk be damned, appraising it.* “Forty? It's worth sixty to the right buyer.” *She looks up at the hillside again with completely different eyes.* “Oh. Oh, this whole slope is a warehouse.”",
          "He fixed my afternoon with one number. I'm a little ashamed of how well that worked.",
          { affection: 1, awe: 1 }
        ),
        o(
          "villain",
          "Name what's really wrong: she feels exposed",
          "You're not bored. You're exposed out here, and you hate it.",
          "*Her smile is perfect, and for a moment it does not reach her eyes.* “Correct, and rude.” *She walks on, briskly.* “A spymaster on an open hillside is a coin on a table, Sect Master. Anyone may pick it up.” *A pause.* “Walk on my left. The wind is from that side.”",
          "He named it before I'd admitted it. I'll forgive him eventually, at interest.",
          { affection: 0, trust: 2 }
        ),
      ]
    ),
    h(
      "cooking",
      "likes",
      "A Recipe From Before",
      "*Qingcheng has commandeered a corner of the Spirit Kitchen, sleeves tied back with a red cord, and is weighing scallions on her little brass scale.* “Before the Court took me, my mother made scallion pancakes every winter. Afterwards I was never allowed near a stove: ladies-in-waiting must not smell of oil.” *She frowns at the dough, which is winning.* “I've reconstructed the recipe from memory. The memory appears to have been embezzled.”",
      [
        o(
          "noble",
          "Knead beside her and let her set the pace",
          "*You flour your hands and take the other half of the dough.* Tell me how she folded it.",
          "*She shows you, haltingly, then less haltingly: roll, oil, scallion, coil it like a snail shell.* *The first pancake is lopsided and smells exactly right.* “...That's it.” *She doesn't eat it straight away. She just holds the plate.* “That's the smell.”",
          "Twenty years and a stove. All it took was someone standing beside me while I failed.",
          { affection: 2, trust: 2 }
        ),
        o(
          "charm",
          "Tell her she has flour on one cheekbone",
          "You have flour on your cheekbone. It's the most expensive-looking flour I've ever seen.",
          "*She touches the wrong cheek, then the right one, and leaves a worse streak.* “I'll have you know this is the first flour on this face in twenty years.” *She flips the pancake, badly.* “Leave it. I'm told it's charming.”",
          "He likes me oily, floured and losing to bread. I'm recording that as an asset.",
          { affection: 2 }
        ),
        o(
          "intimate",
          "Fold your hands over hers on the rolling pin",
          "*You step behind her and fold your hands over hers on the rolling pin.* Like this. Slower.",
          "*She goes still, then lets you guide the pin, her back settling against your chest.* “You realise every cook in this kitchen is pretending not to watch.” *She doesn't step away.* “Let them. Let them write it down.”",
          "My mother's recipe, his hands, my corner of the kitchen. I've never wanted to own a moment so badly.",
          { affection: 2, trust: 1 }
        ),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "An Account Left Unfinished",
      "*On the roof of the Crimson-Jade Inner Pavilion Qingcheng lies back on a silk cloak spread with great precision, and for a while says nothing at all.* “The copying room had no window, Sect Master. Nine years of lamplight.” *Her finger moves across the sky, ticking off stars like entries in a column.* “The night I walked out, I stood in the courtyard and tried to count them. I gave up at four thousand. It's the only account I have ever left unfinished.”",
      [
        o(
          "noble",
          "Offer to finish the count with her, a night at a time",
          "Then we'll finish it. A few hundred a night. I'll keep the tally.",
          "*She turns her head to look at you instead of the sky.* “A few hundred a night is several years, Sect Master.” *A slow smile.* “That's a very long contract to offer so casually. Accepted.”",
          "He offered me years as if they were nothing. To him, perhaps they are. To me they're everything.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Claim the brightest star for her and ask its price",
          "That one, low in the east. I'm buying it for you. Name the price.",
          "*She squints at it with professional scrutiny.* “Overvalued. Far too bright. Every buyer in the Nine Provinces wants that one.” *She points to a faint star beside it.* “That one. Nobody has noticed it yet. Those are always worth more later.”",
          "He tried to buy me the obvious star. I chose the one nobody watches. He'll understand why, in time.",
          { affection: 2 }
        ),
        o(
          "intimate",
          "Draw her head onto your shoulder",
          "*You lift her head gently from the cloak and settle it on your shoulder.* Better view.",
          "*She allows it, and then, after a long and very deliberate pause, tucks one cold hand inside your collar.* “Purely for warmth.” *Her breath is even against your neck.* “Don't count that. Some things don't go in the ledger.”",
          "There is one entry I will never write down. He's lying under it.",
          { affection: 2, trust: 1 }
        ),
      ]
    ),
    h(
      "market",
      "loves",
      "Outbid by a Thread-Seller",
      "*In the Qingyun Border Market Qingcheng has stopped dead before a stall of silk thread kept by a tiny, ancient woman who has refused her last three offers without blinking.* *Qingcheng is radiant.* “Don't interrupt, Sect Master. She's taken me from thirty coppers down to twenty-eight and then up to thirty-four, and I genuinely don't know how.” *The old woman spits a melon seed with great dignity.*",
      [
        o(
          "noble",
          "Pay the old woman's price without a word",
          "*You lay thirty-four coppers on the stall.* She's earned it.",
          "*Qingcheng watches the coins vanish with an expression of physical pain, then laughs.* “You paid full price to the woman who beat me. That's either very righteous or very good business.” *She takes the thread.* “I'm coming back next month. With a plan.”",
          "He respects a winner even when she's beaten me. Especially then. I'll remember it if he ever beats me.",
          { affection: 2, trust: 2 }
        ),
        o(
          "charm",
          "Whisper a better tactic in her ear",
          "*You lean in.* Stop haggling for the thread. Ask what she'd take to teach you.",
          "*Her eyes widen, then sharpen. She turns back to the stall with a bow.* “Grandmother. Forget the thread. What would you take to teach me how you did that?” *The old woman grins with three teeth and names a price; Qingcheng pays it instantly.* “Best purchase of the year, Sect Master.”",
          "He saw the real asset on that stall before I did. Unbearable. Irresistible.",
          { affection: 3, awe: 1 }
        ),
        o(
          "villain",
          "Buy the whole stall and hire the old woman",
          "Grandmother, what for the whole stall, and a post as the sect's buyer?",
          "*The old woman names an outrageous figure. You pay it. Qingcheng stares.* “You just hired my opponent.” *Slowly, she begins to smile.* “Now she'll be haggling on our side of the table.” *She tucks her hand through your arm.* “Remind me never to bid against you.”",
          "When he can't win the round, he buys the board. I may be in love with a market.",
          { affection: 3, awe: 2 }
        ),
      ]
    ),
  ],
  firstKiss: c(
    "No Terms, in Open Council",
    "*Morning council in the Shadow Hall, every steward and informant on the mountain present, and Qingcheng in the middle of a report on grain prices.* *She stops mid-figure, sets down her ledger, and walks the length of the hall to your seat.* “The night we discussed terms, my lord, I set a price and you overpaid on purpose.” *She lifts your chin with two fingers before the whole council.* “This one is free. No terms, no price, no receipt. Let them enter it in the minutes.”",
    [
      o(
        "noble",
        "Tell her some things should never carry a price",
        "Free suits you. Some things should never carry a price, and you know that better than anyone.",
        "*Her smile is slow and dangerous.* “The last man who told me that was selling me. You're the one who meant it.” *She kisses you slowly and certainly, in front of every steward in the hall, and only at the very end not certain at all.* *Then she turns back to the council.* “Grain prices. Where was I.”",
        "I gave something away for nothing in front of witnesses. Every ledger I ever kept would call it madness. It was the best trade I've ever made.",
        { affection: 4, trust: 3 }
      ),
      o(
        "charm",
        "Ask how the clerk should minute it",
        "And how shall the clerk minute it? Gift, or debt?",
        "*She laughs, low and delighted, while the whole hall holds its breath.* “Neither. Write 'settled'.” *She pulls you up by your collar and kisses you over the council table, scattering the grain reports.* “...Settled,” *she repeats, for the clerk's benefit.* *The clerk writes it down with shaking hands.*",
        "Settled. One word in the minutes, and every steward on the mountain knows exactly whose I am. And whose he is.",
        { affection: 4, awe: 2 }
      ),
      o(
        "intimate",
        "Rise and meet her halfway down the hall",
        "*You rise from your seat and meet her halfway down the hall.*",
        "*For one heartbeat she is entirely still, a woman auditing a sensation in public.* *Then her hand slides to the back of your neck and she kisses you as if collecting years of interest, in full view of the council.* “...You came to meet me,” *she breathes.* “Unpaid. Write that in the minutes too.”",
        "No terms, no price, no countersignature, and forty witnesses. I'll be calculating that kiss for the rest of my life.",
        { affection: 4, trust: 2 }
      ),
    ]
  ),
  kisses: [
    v(
      "Sealed in Wax",
      "*Qingcheng holds out a letter for your seal, and when you press it into the hot red wax she tips up your chin and seals your mouth as well.* “Both documents are now binding, my lord.” *She blows on the wax, then lightly on your lips, entirely unrepentant.*",
      "I keep inventing reasons to need his seal. The Shadow Hall has never been so well documented."
    ),
    v(
      "Principal and Interest",
      "*On the gallery she catches your sleeve, checks that no one is watching, and kisses you once, briskly, like a clerk stamping a form.* *Then she kisses you again, not briskly at all.* “The first was the principal,” *she murmurs.* “The second was interest. You owe me a third tonight.”",
      "I've never once let a debt sit. I'm letting this one compound on purpose."
    ),
    v(
      "Between Two Lines of Cipher",
      "*She doesn't look up from her desk when you come in; she simply holds out one hand.* *When you take it she draws you down, kisses you without setting aside her brush, and returns to the cipher.* “Carry on, my lord. I work better with that settled.”",
      "Two lines of cipher, one kiss, three more lines. The best rate of work I have ever kept."
    ),
  ],
  firstNight: c(
    "A Rider at Midnight",
    "*Near midnight Qingcheng sets a single fresh page on your pillow, sealed in red wax, and stands back with her arms folded while you read.* *‘Rider: the party of the second part does not leave before morning. The council may wonder. The council may wait.’* “That night, my lord, I sent you off to your council at dawn so they'd wonder why you were late.” *Her voice is lighter than her eyes.* “I've revised. I'd like to wake and find you still here. Sign, or counter.”",
    [
      o(
        "noble",
        "Sign it without changing a word",
        "*You take her brush and sign beneath the rider without changing a word.*",
        "*She reads your signature twice, as if checking for forgery, and her shoulders come down by the width of a brushstroke: the largest concession she has ever made at a table.* “No counter. No amendment.” *She draws you down by the sash and pinches out the lamp herself.* *At dawn the council bell rings, and rings again, and she only pulls the quilt higher.*",
        "He signed without reading the fine print twice. He's the only man alive I'd let do that.",
        { affection: 4, trust: 3 }
      ),
      o(
        "charm",
        "Counter: breakfast to be served in bed",
        "*You add a line beneath hers, 'breakfast to be served in bed', and sign.*",
        "*She laughs, low and surprised.* “Amendments, at this hour. Shameless.” *She initials it with a flourish.* “Accepted. You'll pour.” *She unclasps her collar and crooks one finger, and the red silk curtains fall closed behind you.*",
        "He negotiated breakfast. I've signed treaties with less charm. I've never signed one I wanted so badly to keep.",
        { affection: 4, awe: 1 }
      ),
      o(
        "intimate",
        "Set the page aside unsigned and kiss her",
        "*You set the page aside unsigned, draw her down beside you, and kiss her.*",
        "*For once Gu Qingcheng has no counter-offer.* *Her arms go around your neck; her lips find your jaw and stay there.* “Unsigned,” *she whispers.* “I'll take that as a yes in person, and hold you to every hour until morning.” *The lamp, very conveniently, gutters out.*",
        "No signature, and I've never been surer of a contract. He'll be here at dawn. I know it the way I know a ledger balances.",
        { affection: 4, trust: 2 }
      ),
    ]
  ),
  nights: [
    v(
      "Nine Hairpins",
      "*She draws out her hairpins one at a time and lays them in a neat row along the edge of her desk, counting each aloud.* “Nine, my lord. One for every year I slept alone in a locked room.” *The last pin clicks down, her hair falls, and she pinches out the lamp herself.*",
      "I used to count them to stay calm. Now I count them so that he can watch."
    ),
    v(
      "A Signature on Skin",
      "*Deep in the night she lights a single candle, takes your hand, and signs her name across your palm with a dry brush, slow as a caress.* “There. If anyone asks whose you are, show them.” *She blows out the candle before you can sign hers.* “Tomorrow. Never rush a countersignature.”",
      "A signature on skin can't be filed, forged or burned. I've finally found a contract no one can steal."
    ),
  ],
  reactions: {
    breakthrough: r(
      "*A slip of red-edged paper arrives under your door, in her finest calligraphy.* “Asset revalued upward, effective this morning. I've adjusted your price in every ledger I keep, Sect Master.” *Below, smaller:* “Wear the dark robe to dinner. I want the court to notice the difference.”",
      "Everyone who sold him short last month has just lost a fortune. I'm one of very few who bought early."
    ),
    breakthroughFailed: r(
      "*Qingcheng finds you alone and sets a cup of amber wine at your elbow, beside you rather than across the table.* “A loss isn't a loss until you sell, my lord. You haven't sold.” *She takes your hand and writes on your palm with one fingertip.* “Entered under 'not yet matured'. I never invest in anything that matures quickly.”",
      "I've watched great men come apart over smaller losses. He'll stand up. I've already bought the position."
    ),
    welcomeBack: r(
      "*Her note is waiting on your desk, stamped and dated.* “Several days unaccounted for, Sect Master. I've opened an inquiry.” *Underneath, in a less steady hand:* “Come to the lantern wing tonight and testify in person. Bring wine. The inquiry may take some time.”",
      "I didn't sleep well while he was gone. I shall charge him for every hour of it."
    ),
    guardianWon: r(
      "*Qingcheng is waiting at the arena gate with a ledger open in the crook of her arm, already writing.* “The guardian has been liquidated. Its holdings revert to us.” *She snaps the book shut and looks you over for injuries with brisk, possessive thoroughness.* “Good. I detest unforeseen expenses.”",
      "Not a scratch on him. I checked twice. The second time was not for accounting."
    ),
  },
};

/* ------------------------------------------------------------------ Su Tang */

const SUTANG: LivingTogetherPack = {
  companionId: "sutang",
  hangouts: [
    h(
      "tea",
      "likes",
      "Five Teahouses, One Tray",
      "*On the terrace Su Tang has lined up five cups, each a different tea, and a blindfold she has clearly made out of one of her own ribbons.* “Between you and me, Sect Master, I've been collecting. Five teahouses, five teas, five stories. You guess where each one's from, and I tell you the scandal that goes with it.” *She dangles the blindfold.* “One cup per wrong guess. You'll be in debt by sundown.”",
      [
        o(
          "noble",
          "Taste each one properly and guess honestly",
          "*You taste each cup with real care.* The second is from a mountain house. The rest... I'm guessing.",
          "*She whoops.* “Four wrong! Four cups! You got the mountain one, which, fine, that's the easy one, the owner drinks his own stock…” *She scribbles a note, grinning.* “You actually tried, though. Most people just say 'it's nice'. 'It's nice' is an insult in my trade.”",
          "He tasted them properly, even the ones he couldn't place. Maids notice who tastes and who swallows.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Pay the five cups up front and ask for the scandals",
          "Forget the guessing. I'll pay the five cups now. Tell me the scandals.",
          "*Her eyes light like lanterns.* “Oh, you're a customer. A real one.” *She whips off the ribbon and leans in.* “Cup one: the owner's wife waters the leaves with rice wine and he thinks it's the soil, and cup two, well, you didn't hear it from me…” *She doesn't stop for an hour.*",
          "Five scandals and one listener who laughed in all the right places. Best afternoon of the month.",
          { affection: 2 }
        ),
        o(
          "intimate",
          "Let her blindfold you, then guess her instead",
          "Tie it on. *Blindfolded, you catch her wrist as she sets down the third cup.* This one's from the girl with the ribbons.",
          "*She squeaks, and the cup rattles in its saucer.* “That's… that's not a teahouse, that's cheating, that's…” *She doesn't pull her wrist away.* “...What does it taste of, then? Hypothetically. For my notes.”",
          "He guessed me blindfolded. I wrote nothing down. I'll remember every word anyway.",
          { affection: 2 }
        ),
      ]
    ),
    h(
      "spar",
      "dislikes",
      "The Ladle School of Swordplay",
      "*Su Tang arrives at the Celestial Martial Arena holding a wooden ladle and a tea tray for a shield, in a stance she has obviously copied from someone much taller.* “Right. Ready. Go easy. No, don't go easy, people will talk. Go medium.” *You take one step forward and she is behind the weapon rack.* “That was tactical! Maids don't win fights, Sect Master. Maids are somewhere else when fights happen!”",
      [
        o(
          "noble",
          "Teach her one move: how to slip a grip and run",
          "Come out. Forget winning. I'll show you one thing: how to slip a grip and run.",
          "*She edges out, suspicious, and lets you take her wrist.* *Three tries later she twists free and bolts halfway across the arena on pure instinct.* “I did it! I ran away! Properly!” *Then, getting her breath back:* “That one's useful. Thank you.”",
          "He didn't try to make me a fighter. He taught me the thing I'd actually do.",
          { affection: 1, trust: 2 }
        ),
        o(
          "charm",
          "Let the ladle 'slay' you, very dramatically",
          "*You let the ladle tap your shoulder and collapse into the sand with a groan.* Slain. By kitchenware.",
          "*She stands over you with the tray raised in triumph.* “Witnesses! Everyone saw! The Sect Master, felled by the Ladle School!” *She lowers it.* “You fell very badly on purpose. I'll still be telling it for a year. Can we go and get cake now? Please?”",
          "Worst morning of my life, best story of my life. That's how it always goes with him.",
          { affection: 1 }
        ),
        o(
          "villain",
          "Steal her tray and her ribbon in one move",
          "*You pluck the tray from her hands and the ribbon from her hair in a single movement.* Lesson one: never trust the other side.",
          "*She stares at her empty hands, then at her ribbon in yours.* “You robbed me. In a spar. That's…” *Her mouth twitches.* “That's the only fighting style I've ever actually respected. Give it back. No, teach me first, then give it back.”",
          "I'm hopeless at hitting people. Taking things off them, though... that I could learn.",
          { affection: 1, awe: 1 }
        ),
      ]
    ),
    h(
      "herbwalk",
      "likes",
      "Gossip Among the Ferns",
      "*On the ridge path Su Tang walks ahead, talking to the plants rather than to you.* “That fern's been leaning on that birch all summer and everyone knows it. Those two mushrooms aren't speaking.” *She points at a scrubby bush.* “And between you and me, Sect Master, that's wild tea. Nobody's picked it in years. Do you know what it'd fetch at a teahouse if I said it came from a hermit's cave?”",
      [
        o(
          "noble",
          "Help her pick it, and let her keep the profit",
          "Pick it. It's yours, profit included. Just don't call it a hermit's.",
          "*She fills her apron in a flurry.* “Fine. A Sect Master's cave. That's better anyway, people will pay double for that.” *She pauses with a leaf between her fingers.* “You always let me keep it. You know that's strange, right? Nice strange.”",
          "He gives me things like it's nothing. In the teahouse every gift was an advance on a favour. I keep waiting for the bill.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Ask what the birch thinks about the fern",
          "And what does the birch have to say about all this?",
          "*She gasps, delighted.* “Oh, the birch is in denial. Completely. Thinks it's being supportive.” *She hooks her arm through yours and steers you on.* “Come on. The oak by the stream has been carrying on with the ivy for a decade.”",
          "He plays along with my nonsense as if it's real news. Maybe on this mountain it is.",
          { affection: 2 }
        ),
        o(
          "intimate",
          "Tuck a sprig of wild tea into her hair",
          "*You pick a sprig of the wild tea and tuck it behind her ear, beside the ribbon.*",
          "*She forgets the birch, the fern and the price of wild tea.* *She touches the sprig, then your fingers, then drops her hand.* “That's worth about forty cups,” *she says, very small.* “I'm not selling it.” *Then, far too loudly:* “Right! Mushrooms! Onwards!”",
          "Forty cups. I lied. I can't price it. I keep touching my hair to check it's still there.",
          { affection: 2, trust: 1 }
        ),
      ]
    ),
    h(
      "cooking",
      "loves",
      "Fish-Shaped Cakes",
      "*In the Spirit Kitchen Su Tang has flour to the elbows, honey on one cheek and a tray of little osmanthus cakes folded into the shape of fat fish.* “The old teahouse way, Sect Master. Granny Wu taught me when I was six. She said fish sell better, because people feel guilty eating something cute and buy another to keep it company.” *She shoves a ball of dough at you.* “Fold. I'll talk. That's how a kitchen works.”",
      [
        o(
          "noble",
          "Fold carefully and ask about Granny Wu",
          "*You fold, slowly and badly, while she talks.* Go on. What happened to Granny Wu?",
          "*She talks for an hour: the teahouse, the drunk disciples, the old woman who left her the fish mould when she died.* *Your fish are lopsided. She keeps every one.* “People ask about the fish. You asked about Granny Wu.” *Then, quieter than anything she's said all hour:* “She'd have liked you.”",
          "I told him about the only grown-up who ever fed me for free. He folded fish and listened. That's all I wanted.",
          { affection: 3, trust: 2 }
        ),
        o(
          "charm",
          "Steal a hot cake off the tray",
          "*You steal a cake straight off the tray while her back is turned.*",
          "*She spins around with the rolling pin.* “I SAW that! That's the cake thief method! You're the cake thief! Were you always the cake thief?” *You weren't. She doesn't care.* “Confess and you can have two more. Hot ones. Extra honey.”",
          "He stole one of my fish and looked so pleased with himself. I'd let him steal the whole tray. Don't tell him.",
          { affection: 3 }
        ),
        o(
          "intimate",
          "Wipe the honey from her cheek with your thumb",
          "*You brush the honey from her cheek with your thumb.* You missed some.",
          "*She goes very red and very still.* “...That's unhygienic. In a kitchen.” *She doesn't step back. Then, quick as a sparrow, she licks a fleck of honey off your thumb and flees to the oven.* “Fish are burning! Fish emergency! Don't look at me!”",
          "I did that. I actually did that. I'm going to be thinking about it in my sleep.",
          { affection: 3 }
        ),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "The Stars, Unofficially",
      "*On the Scripture Tower roof Su Tang lies flat on her back with her ribbons fanned out around her head.* “Confession, Sect Master. I don't know a single constellation. Nobody teaches maids stars.” *She points.* “So I made my own. That's the Fat Elder, that's the Elder's Second Wife, and those three are the cousins nobody invites. Between you and me, there's a scandal brewing up there.”",
      [
        o(
          "noble",
          "Teach her the true name of one star",
          "That one there is the Weaver. She has crossed the river of stars once a year since before any sect was founded.",
          "*She's quiet for a moment.* “Once a year. For somebody.” *She turns the story over like a coin.* “That's a better story than mine. I'm keeping the Fat Elder, though. He's been through a lot.”",
          "One star with a real name. I'll find it every night now. I'll pretend it's because of the story.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Add one: the Sect Master, spying on them all",
          "You missed one. That faint star by the Fat Elder. That's the Sect Master, spying on all of them.",
          "*She shrieks with laughter and claps a hand over her mouth.* “Of course he is! He knows everything! Nobody can prove it!” *She leans her head against your shoulder, giggling.* “That's going in the official records. My records.”",
          "He made himself a star in my silly sky. Now I have to look at him every night, even when he's away.",
          { affection: 2 }
        ),
        o(
          "intimate",
          "Lie closer and ask her to tell the scandal slowly",
          "*You shift close enough that your shoulders touch.* Tell me the scandal. Slowly.",
          "*She starts the story, loses the thread twice, and finally stops talking altogether.* *Her little finger hooks around yours on the roof tiles.* “...I forgot what I was saying.” *Very quietly:* “That's never happened before. Not once.”",
          "First time in my life I ran out of words. I don't want them back.",
          { affection: 2, trust: 1 }
        ),
      ]
    ),
    h(
      "market",
      "loves",
      "Paid in Whispers",
      "*At the Qingyun Border Market Su Tang is haggling over a basket of tea bricks without spending a single copper.* “Knock off ten, Auntie, and I'll tell you who's been watering the milk at the stall across the way.” *The aunt counters with a rumour of her own, and Su Tang's eyes go perfectly round.* “Sect Master, she says the gentle young master of Cloudpeak never haggles. That's you. Is that true? That's a terrible rumour about you.”",
      [
        o(
          "noble",
          "Admit it, and pay the aunt in full",
          "It's true. *You pay the aunt in full.* And the whisper about the milk is free, Auntie.",
          "*The aunt beams. Su Tang looks scandalised and then, slowly, approving.* “You've made her a customer for life. That's a much longer con than mine.” *She hefts the basket.* “Fine. Noble. But next time I'm doing the talking.”",
          "He paid full price and still came out ahead. I'll be studying that for weeks.",
          { affection: 2, trust: 2 }
        ),
        o(
          "charm",
          "Trade the aunt a juicier rumour about yourself",
          "Auntie, I'll trade you a better one: the Sect Master can't sing to save his life.",
          "*The aunt cackles and knocks off twenty. Su Tang grabs your arm, hissing with joy.* “You sold yourself! You sold a rumour about yourself for a discount! That's…” *she presses a hand to her heart* “…that's the most beautiful thing I've ever seen anyone do.”",
          "He's a natural. A natural! I'm going to make him my apprentice. Don't tell him.",
          { affection: 3, awe: 1 }
        ),
        o(
          "intimate",
          "Buy her the loudest ribbon on the next stall",
          "*You stop at the next stall and buy the loudest ribbon on it: orange, green and gold.* For your collection.",
          "*She holds it up to the sun, appalled and enchanted.* “That's hideous. That's the most hideous one I've ever seen.” *She ties it on at once, then, while the aunt is busy, stretches up and kisses your cheek, quick as a pickpocket.* “Paid. Don't tell anyone. They'll put my prices up.”",
          "He bought me something without haggling and without a reason. I don't know what to charge for that.",
          { affection: 3 }
        ),
      ]
    ),
  ],
  firstKiss: c(
    "Given Away for Nothing",
    "*Midmorning at the tea station, and half the outer court is crowded round her counter for the day's gossip.* *Su Tang pours the last cup, sets down the pot and climbs onto her stool.* “Big news, everyone. Biggest of the year. I've got a secret I swore I'd never sell.” *She hops down, marches round the counter and grabs your collar in front of all of them.* “I'm still not selling it. I'm giving it away. Free, to everyone, just this once.”",
    [
      o(
        "noble",
        "Stand still and let her make her announcement",
        "*You stand perfectly still in the middle of the crowd and let her.*",
        "*She climbs onto the flour crate to reach and kisses you, in broad daylight, in front of every gossip on the mountain.* *The outer court erupts.* *She turns round, flaming to the ears, hands on her hips.* “There. Now it's everyone's. Nobody can sell it, because everybody's got it.”",
        "Best trick I ever played. You can't sell a secret the whole mountain saw. It's mine forever now.",
        { affection: 4, trust: 3 }
      ),
      o(
        "charm",
        "Ask what she would have charged for it",
        "Out of interest, what would you have charged for it?",
        "*She thinks about it, honestly thinks, with the crowd hanging on every word.* “Everything,” *she says.* “Every copper on the mountain.” *Then she kisses you, hard enough to knock a cup off the counter.* “Lucky for you, it's a free day.”",
        "All my life keeping accounts, and I just gave away the most valuable thing I own in front of everybody. Worth it.",
        { affection: 4, awe: 1 }
      ),
      o(
        "intimate",
        "Lift her onto the counter so she can reach",
        "*You lift her onto the counter so she doesn't need the crate.*",
        "*Su Tang makes a small, astonished squeak, then takes your face in both hands and kisses you from up there, in front of everyone, slowly, like she's got all day.* *When she finally pulls back she's laughing, breathless.* “Well? Somebody write it down! Get the date right!”",
        "I told the whole court myself. For once I'm the gossip and the story at the same time.",
        { affection: 4, trust: 2 }
      ),
    ]
  ),
  kisses: [
    v(
      "Item Two",
      "*Su Tang tops up your cup though it's already full, leans down to murmur the day's gossip, and steals a kiss halfway through a rumour about the cook.* “Item two,” *she says, perfectly composed, and carries on.*",
      "He never knows which item it's going to be. Neither do I. That's the fun."
    ),
    v(
      "Between the Rice Sacks",
      "*She drags you into the pantry by the sleeve, between the rice sacks and the pickle jars, and kisses you breathless while the cook shouts for her outside.* “Coming!” *she calls, and doesn't.*",
      "The cook thinks I'm counting jars. I am. I've lost count three times."
    ),
    v(
      "Prepaid",
      "*Five coppers appear on your desk without a word, and when you look up she is already in your lap, kissing you like a woman collecting on a debt.* “Prepaid,” *she announces, and flounces out before you can argue.*",
      "I'm in credit with him for once. It'll last till dinner."
    ),
  ],
  firstNight: c(
    "Not Here to Pour",
    "*Late, Su Tang knocks at your door with a tray: tea, two cups, a single osmanthus cake. She sets it down. She doesn't pour.* “I'm not here to pour.” *Short. Flat. She looks at the tray instead of at you.* “Last time, come dawn, I was back behind the counter serving the whole outer court. Tomorrow I'd like to sleep late like a lady and let somebody else light the stove.” *Her fingers find the ribbon at her collar and stay there.* “Can I stay, Sect Master? Till it's properly light?”",
    [
      o(
        "noble",
        "Pour her tea yourself, and ask her to stay",
        "*You pour a cup and set it in her hands.* Then stay. Drink it here. Stay till it's light, and after.",
        "*She holds the cup in both hands and laughs, a little wet.* “Somebody pouring for me. At night. In the Sect Master's own room.” *She drinks it all, sets the cup down very precisely, and pulls the ribbon loose.* “Right. I'm staying.” *She blows out the lamp herself, and for once Su Tang doesn't say another word until long after sunrise.*",
        "I pour for everyone after dark. He poured for me. And then the sun came up and I just... stayed. Like a lady.",
        { affection: 4, trust: 3 }
      ),
      o(
        "charm",
        "Set the tray outside the door for good",
        "*You lift the tray, set it outside the door and close it.* That tray never comes in here again. You do.",
        "*She stares at the closed door, then at you, and her face does something complicated.* “That's a very good tray. It's a perfectly nice tray.” *Her voice cracks into a giggle.* “...Fine. The tray's dismissed till morning.” *She tugs you down by the collar, and the rest of her chatter drowns, slow and sweet, in the dark.*",
        "He put the maid outside the door and kept the girl. I'll never forget that he knew the difference.",
        { affection: 4, awe: 1 }
      ),
      o(
        "intimate",
        "Untie the ribbon at her collar for her",
        "*You cover her hand with yours and gently draw the ribbon free.*",
        "*Her breath catches, and the chatter she never runs out of is simply gone.* *She takes your hand and presses it flat over her racing heart.* “Hear that? That's the only secret I've got left.” *The lamp gutters, and at dawn the cake on the tray is still there, untouched, and so is she.*",
        "I didn't say a single clever thing all night, and I didn't get up at dawn. I didn't need to.",
        { affection: 4, trust: 2 }
      ),
    ]
  ),
  nights: [
    v(
      "Gossip in the Dark",
      "*Afterwards, curled against your side, Su Tang starts telling you the day's gossip in a sleepy whisper and falls asleep halfway through a rumour about the gate guard.* *In the morning she wakes, blinks, and finishes the sentence.*",
      "I've never fallen asleep mid-rumour in my life. He's ruining my professional standards."
    ),
    v(
      "A Tally in Ribbons",
      "*She arrives with her hair full of ribbons and leaves one tied around your bedpost every night, a different colour each time.* “It's a tally,” *she says, pulling you down.* “Don't count them in front of me.”",
      "Five ribbons. Six by morning. I'm going to run out of bedpost."
    ),
  ],
  reactions: {
    breakthrough: r(
      "*Su Tang bursts into the hall with a tray, slops half the tea and doesn't care.* “The whole mountain felt it! The cook dropped a pot, the gate guard fell off his stool, and three outer disciples are already telling it wrong. I need the real version, Sect Master, before the bad one sells!”",
      "I'll get the true story first. I always get the true story first. His most of all."
    ),
    breakthroughFailed: r(
      "*Su Tang comes in without a tray and without a single word of gossip. She sets one cup by your hand, hot and full to the brim.* “Drink it. All of it.” *She sits down beside you, not across.* “I'm not going anywhere. Talk or don't. I'll just be here.”",
      "No chatter today. He doesn't need the news. He needs someone who isn't leaving."
    ),
    welcomeBack: r(
      "*Su Tang meets you halfway up the stair, out of breath, waving a notebook.* “Do you know how much happened while you were gone? The cook's feud, the leaking roof, the ink merchant, I've got forty items, Sect Master, forty!” *She stops.* “...Also I missed you. That's item one. Don't skip it.”",
      "I wrote everything down so he wouldn't miss a thing. Mostly so I'd have a reason to talk to him for an hour."
    ),
    guardianWon: r(
      "*Su Tang is already at the arena gate with a full pot and a scandalised grin.* “Ten cups. Ten! That's what the outer disciples bet against you, and I took every single bet.” *She pours, triumphant.* “Drink, Sect Master. Tonight you're the gossip, and it's good gossip.”",
      "I've never made so much in one afternoon. All of it on him. Best investment on the mountain."
    ),
  },
};

/* ------------------------------------------------------------------ Lu Chen */

const LUCHEN: LivingTogetherPack = {
  companionId: "luchen",
  hangouts: [
    h(
      "tea",
      "dislikes",
      "Very Small Cups",
      "*The elders have presented Lu Chen with a fine tea set for his new seniority, and he is kneeling on the terrace trying to use it, tongue between his teeth, pouring from a great height the way he once saw someone do.* “Big Brother! Sit! I'm doing the ceremony properly!” *About half the tea lands in the cup. He has been kneeling for an hour and his legs have clearly died.* “Master always said a hero should be at ease anywhere. Master never met cups this small.”",
      [
        o(
          "noble",
          "Kneel across from him and drink without complaint",
          "*You kneel across from him and drink the half-cup as if it were perfect.* It's good, brother.",
          "*He beams so hard he forgets his legs, tries to stand, and topples sideways into the azaleas.* “I'm fine! I'm fine! That was a planned roll!” *From the bushes, muffled:* “Big Brother... can we spar instead next time?”",
          "He drank my terrible tea like it was a feast. I'm still never doing this again.",
          { affection: 1, trust: 1 }
        ),
        o(
          "charm",
          "Pour the whole pot into two rice bowls",
          "Forget the ceremony. *You pour the whole pot into two rice bowls.* Road-style.",
          "*He gasps as if you'd drawn a sword in a temple, then grins enormously.* “Master drank from bowls! Out of a helmet once!” *He drains his in one go and burns his tongue.* “Ow! Hot! Worth it!”",
          "Big Brother fixed tea. You can't fix tea. He fixed it.",
          { affection: 1 }
        ),
        o(
          "villain",
          "Tell him the set is a trap to keep him sitting still",
          "You know why the elders gave you a tea set, don't you? They want you sitting still once a day.",
          "*He stares at the set, betrayed.* “That's... that's a trap.” *He narrows his eyes at the teapot.* “A very fine, very polite trap.” *He stands, wobbles, salutes the teapot stiffly and marches off toward the arena.* “Then I respectfully decline, honoured teapot!”",
          "Big Brother sees traps in teacups. I'll never look at an elder's present the same way.",
          { affection: 1, awe: 1 }
        ),
      ]
    ),
    h(
      "spar",
      "loves",
      "The Tenth Form",
      "*In the Celestial Martial Arena Lu Chen is waiting with his master's sword and a nervous, blazing grin.* “Big Brother! Master taught me nine forms, but he always said there was a tenth he never finished. I've worked on it every dawn for a month!” *He takes a breath.* “It's probably terrible. I want you to be the first to see it. Please don't hold back!” *He launches into a flurry that is clumsy, overcommitted and, for one heartbeat at the end, genuinely brilliant.*",
      [
        o(
          "noble",
          "Show him the one heartbeat that worked",
          "*You stop his blade at the very end of the form.* There. That last turn of the wrist. That's your master's tenth form. Build from that.",
          "*He stares at his own wrist as if he's never seen it before.* “That was... that was the bit I thought was a mistake.” *His eyes fill, and he scrubs them with his sleeve, loudly.* “Again! Big Brother, again, I need to feel it again!”",
          "The tenth form was hiding inside my mistake. Master, did you know? Big Brother knew.",
          { affection: 3, trust: 2 }
        ),
        o(
          "charm",
          "Give the form a ridiculously grand name",
          "That needs a name. The Errant's Last Laugh Shatters Nine Heavens.",
          "*He gasps.* “That's PERFECT!” *He makes you say it again so he can carve it into the practice post, misspells 'Heavens', and refuses to fix it.* “It's part of the history now, Big Brother!”",
          "My form has a name. A terrible, wonderful name. Master would have laughed for a week.",
          { affection: 3 }
        ),
        o(
          "villain",
          "Break the form in one move, then show him where",
          "*You step into the clumsy middle of the form and tap the sword out of his hand.* Again. Now you know where it breaks.",
          "*He sits down hard in the sand, then laughs, then bounces up.* “You found the hole on the first try! Of course you did!” *He snatches up his sword.* “Master always said a form isn't finished until someone's broken it. Break it again, Big Brother! Break it all day!”",
          "He broke it so I could mend it stronger. That's what Master did. That's exactly what Master did.",
          { affection: 2, awe: 2 }
        ),
      ]
    ),
    h(
      "herbwalk",
      "likes",
      "A Very Numb Tongue",
      "*On the ridge Lu Chen has been confidently naming herbs for an hour, mostly wrongly.* “And this one is wound-mend, Big Brother! Master used it on the road all the time!” *He chews a leaf to prove it. His face goes slowly, profoundly still.* “Big Brodder. My tongue ith gone.”",
      [
        o(
          "noble",
          "Show him the real wound-mend beside it",
          "That's numbing-root. *You pick the right plant and hold the two side by side.* See the leaf edge? Wound-mend is serrated.",
          "*He studies them with fierce attention, tongue still lolling.* “Therrated. Got it.” *He writes it on his sleeve in charcoal.* “Thank you, Big Brodder. I've been uthing the wrong one on the juniorth for weekth.”",
          "I've been numbing the juniors instead of healing them. They never complained. They're very loyal.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Make him recite his master's sayings until it wears off",
          "Recite your master's sayings until your tongue comes back. All of them.",
          "*He does, earnestly, every one.* “A hero needth no audienth. A blade thould be honetht.” *Halfway through you are both laughing too hard to stand.* “Thtop it! Thith ith a thacred tradition!”",
          "Big Brother made me lisp Master's sayings, and somehow it was the happiest I've ever said them.",
          { affection: 2 }
        ),
        o(
          "villain",
          "Pocket a handful of numbing-root for later",
          "*You gather a handful of the numbing-root and tuck it into your sleeve.* Useful. For interrogations. Or loud brothers.",
          "*He gasps, scandalised.* “Big Brodder! That'th not heroic!” *A pause.* “...Can you thow me how much to uthe? For interrogationth. Only on villainth.”",
          "Big Brother turns everything into a weapon, even my mistakes. I should learn. For heroic reasons.",
          { affection: 1, awe: 1 }
        ),
      ]
    ),
    h(
      "cooking",
      "likes",
      "The Errant's Pot",
      "*In the Spirit Kitchen Lu Chen has commandeered the biggest cauldron and is throwing in everything within reach: millet, turnips, dried fish, a whole cabbage.* “Big Brother! Errant's Pot! Master made it on the road for anyone who was hungry! You put in whatever you have and nobody's turned away!” *The cook watches from the doorway with a hand over his heart.* “The secret is salt. Master always said lots of salt.”",
      [
        o(
          "noble",
          "Carry the pot down to feed the gate porters",
          "Then let's do it properly. *You take one handle of the cauldron.* We'll feed the porters at the gate.",
          "*He grabs the other handle, glowing.* “Yes! Like Master did!” *By sunset half the gate porters are eating salty Errant's Pot and swapping road stories, and Lu Chen is in the middle of them, happier than you have ever seen him.*",
          "Nobody turned away. Just like on the road. Master, the pot's still going.",
          { affection: 2, trust: 2 }
        ),
        o(
          "charm",
          "Taste it and pretend to swoon from the salt",
          "*You taste it and clutch the table.* Brother, I can feel the sea in my bones.",
          "*He tastes it himself and his eyes water.* “Oh no. Oh no. Master always said a lot of salt, but maybe he meant... a lot for a spoon?” *He tips in a bucket of water with heroic determination.* “Errant's Soup! It's soup now! Soup is also heroic!”",
          "I've been making it wrong for four years and everybody ate it anyway. I love this sect.",
          { affection: 2 }
        ),
        o(
          "villain",
          "Fix the seasoning quietly while he isn't looking",
          "*While he fetches more turnips, you rebalance the pot without a word.*",
          "*He tastes it and freezes.* “It's... it's exactly like Master's.” *He looks at you, at the pot, at you again.* “Big Brother. Did you do something?” *You shrug. He narrows his eyes, then laughs.* “Fine! Keep your secrets! But teach me next time!”",
          "He fixed it so quietly I almost believed I'd done it. I'll find out how. Someday.",
          { affection: 2, awe: 1 }
        ),
      ]
    ),
    h(
      "stargazing",
      "loves",
      "The Old Errant in the Sky",
      "*On the roof of the Grand Mountain Gate Lu Chen lies flat with his arms behind his head, pointing at a crooked line of stars.* “That's the Old Errant, Big Brother! Master named it. See, there's his sword, and his hat, and that one's the dog he always fed.” *He's quiet for a moment, which is rare.* “Every night on the road he told me one story about it. I don't know any new ones. I've told myself the old ones about a hundred times.”",
      [
        o(
          "noble",
          "Tell him a new story about the Old Errant",
          "Then here's a new one. The night the Old Errant met a young swordsman kneeling at a gate...",
          "*He listens without moving. When you finish, he wipes his face with the back of his wrist, very fast.* “That's... that's a good one, Big Brother. That's the best one.” *Thickly:* “Master would've told it louder, though.”",
          "The Old Errant has a new story. It's about me. I'm going to tell it to the juniors someday.",
          { affection: 3, trust: 2 }
        ),
        o(
          "charm",
          "Name five stars beside it the Loud Brother",
          "Those five, there, by the Errant's sword. The Loud Brother. Always right next to him.",
          "*He sits bolt upright.* “I have STARS?” *He squints until he finds them, then lies back, grinning at the sky.* “The Loud Brother. Next to the Old Errant. Big Brother, that's... that's exactly where I'd want to be.”",
          "I have stars now, next to Master's. I'm going to check they're still there every single night.",
          { affection: 3 }
        ),
        o(
          "villain",
          "Show him the bright star that leads sailors astray",
          "See the bright red one? Sailors steer by it, and it drifts. People who follow it end up on the rocks.",
          "*He frowns at it for a long time.* “So the brightest one isn't the one to trust.” *He finds the Old Errant again, crooked and dim.* “Master's isn't bright at all. I always thought that was sad.” *A slow grin.* “It isn't sad. It's the one that stays put.”",
          "Big Brother always knows which lights are lying. I'll steer by the dim one.",
          { affection: 2, awe: 2 }
        ),
      ]
    ),
    h(
      "market",
      "likes",
      "Haggling in Reverse",
      "*At the Qingyun Border Market Lu Chen is haggling with an old straw-sandal seller, and losing badly in the wrong direction.* “No, Grandpa, ten coppers is too little! These are excellent sandals! Fifteen!” *The baffled old man tries to say eight.* “Twenty! I won't hear another word!” *Lu Chen turns to you, beaming.* “Big Brother, I think I'm getting the hang of this!”",
      [
        o(
          "noble",
          "Say nothing and let him overpay",
          "*You say nothing, and let him pay twenty.*",
          "*He hands over the coins with a bow; the old man looks as if he might cry.* *Walking away, Lu Chen says quietly:* “His sandals were patched three times. Master always said, if you pay more to someone who has less, that's not losing.” *He swings the sandals.* “Also they're very good sandals!”",
          "Big Brother didn't stop me. He knew. He always knows when to let me be stupid in a good way.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Explain that the price is supposed to go down",
          "Brother. The idea is that the price goes down.",
          "*He stares at you in genuine horror.* “Down? But then he gets less!” *He looks at the old man, at the sandals, at you.* “That's a terrible system. Who invented that? Was it a villain?” *You assure him it was. He nods grimly.* “I knew it.”",
          "Haggling is villain business. I'll leave it to Big Brother. He's very good at villain business.",
          { affection: 2 }
        ),
        o(
          "villain",
          "Buy the old man's entire stock for the juniors",
          "*You buy every pair at twenty coppers and hand the pile to Lu Chen.* For the juniors. Their sandals are a disgrace.",
          "*The old man is weeping openly now. Lu Chen is speechless for nearly three breaths.* “Big Brother. You haggled him up and then bought everything.” *He clutches the sandals to his chest.* “That's the most heroic villainy I've ever seen!”",
          "The juniors will march in good sandals and Grandpa will eat well all winter. How does Big Brother always do that?",
          { affection: 2, awe: 1 }
        ),
      ]
    ),
  ],
  firstOath: c(
    "A Jar from His Own Stipend",
    "*Lu Chen turns up at your door at dusk hugging a small clay jar to his chest, red to the ears.* “Big Brother! I bought it with my own stipend. Cheapest wine in the valley; the seller said so himself.” *He sets it down between you very carefully.* “Master always said you share a jar with a man before you trust him with your back. I already trust you with my back. So I'm doing it backwards.” *He opens his mouth, closes it.* “Will you drink with me anyway? Not Sect Master and junior. Just two friends and a jar.”",
    [
      o(
        "noble",
        "Drink, and tell him he can set down more than his back",
        "*You drink and pass him the jar.* Your back, and anything else you need to set down. I'm listening.",
        "*He drinks so fast he chokes, then sits holding the jar in both hands.* “...There is one thing.” *And he tells you, haltingly, about the nights he wakes sure he's too slow, too loud, too foolish to deserve a place at your side.* *When he's done he looks lighter.* “I never told Master that. Huh. Master was right about the jar.”",
        "I said the scared thing out loud and Big Brother just poured me more. I think that's what trust tastes like. Cheap. Perfect.",
        { affection: 4, trust: 3 }
      ),
      o(
        "charm",
        "Pronounce it the worst wine you've ever had",
        "*You take a sip and consider it seriously.* This is genuinely the worst wine I've ever tasted.",
        "*He freezes, then roars with laughter and nearly falls off the step.* “It's terrible! It's so terrible! I tasted it in the shop and bought it anyway!” *He takes a swig, grimaces heroically, and passes it back.* “Next stipend I'll buy a good one. We'll do this properly, Big Brother. Lots of times.”",
        "Big Brother drank my terrible wine to the bottom. Next time it'll be good wine. There's going to be a next time!",
        { affection: 4, awe: 1 }
      ),
      o(
        "villain",
        "Ask him to come to you first if anyone tries to turn him",
        "Before we drink. If anyone ever gives you a reason to draw your sword on me, come and tell me first. Any reason. Anyone.",
        "*He goes still and formal, the way he does when something hurts.* “Nobody could give me a reason.” *Then, seeing your face, more quietly:* “...But if anybody tries, I'll come straight to you, before anything. You don't need it in writing. You can just know it.” *He drinks, and hands you the jar.*",
        "Big Brother thinks someone will try to turn me. Let them try. I'll be at his door before they finish asking.",
        { affection: 3, trust: 4 }
      ),
    ]
  ),
  drinks: [
    v(
      "Half a Jar Each",
      "*Lu Chen pours two bowls of clear wine, toasts the Old Errant in the sky, toasts you, toasts the gate lions, and is asleep against your shoulder before the jar is half done.* *In his sleep he mumbles something about the tenth form and salutes, lying down.*",
      "Big Brother let me sleep on his shoulder again. I'll pretend I don't remember. I'll remember."
    ),
    v(
      "Before the Juniors Wake",
      "*Before the juniors are up, Lu Chen is in the arena with two practice swords and a hopeful face.* *You spar until the sun clears the peaks, and every time he lands nowhere near you he laughs louder.* “Tomorrow, Big Brother! Same time! I'm going to touch your sleeve before winter!”",
      "Not even a sleeve yet. But closer. I can feel it getting closer."
    ),
    v(
      "Two Lanterns on the Wall",
      "*You take the night watch with him on the eastern wall. For once he doesn't talk; he just walks beside you, matching your step, lantern held high.* *At the turn of the watch he says, very quietly:* “It's easier to be brave with someone on the wall.”",
      "Big Brother doesn't need a watch partner. He came anyway. I'll remember that the next time I'm scared."
    ),
  ],
  reactions: {
    breakthrough: r(
      "*Lu Chen comes sprinting across the courtyard, sword still in hand, and nearly salutes himself off the stair.* “Big Brother! The whole sky shook! I fell out of a tree! I was in the tree for training reasons!” *He bounces on his toes.* “Master always said real heroes don't need luck, and you just proved it again!”",
      "I'll never catch up. I'll never stop trying. Both of those make me happy."
    ),
    breakthroughFailed: r(
      "*Lu Chen sits down beside you on the step without a word, which is how you know how serious he thinks it is, and puts a warm bun in your hand.* “Master failed his third gate eleven times, Big Brother. He said the twelfth time the gate was so tired of him it just let him through.” *He nudges your shoulder with his.* “I'll stand guard while you rest. As long as it takes.”",
      "Big Brother fell. I don't know how to fix it. I know how to sit next to him, though."
    ),
    welcomeBack: r(
      "*Lu Chen spots you from the arena and comes at a dead run, skidding to a halt in a cloud of dust and a crisp salute.* “Big Brother! You're back! I held the mountain! Nothing happened! Well, one bandit happened, but I held!” *He grins.* “Don't go so long next time. The juniors kept asking. I kept asking.”",
      "I checked the gate every morning he was gone. I'll pretend I didn't."
    ),
    guardianWon: r(
      "*Lu Chen is on his feet before the dust has settled, roaring “Big Brother!” loud enough for the whole valley.* “Did you see it fall? No, of course you saw, you did it!” *He thumps his own chest twice.* “I'm writing it down! Every move! The juniors need to know what a real hero looks like!”",
      "One day I'll stand beside him in a fight like that. Not behind. Beside."
    ),
  },
};

/* ------------------------------------------------------------------ Han Feng */

const HANFENG: LivingTogetherPack = {
  companionId: "hanfeng",
  hangouts: [
    h(
      "tea",
      "likes",
      "Tea in the Gourd",
      "*On the terrace Han Feng is pouring tea, of all things, into his wine gourd through a little bamboo funnel, glancing over his shoulder like a smuggler.* “Kid. Sit. Keep your voice down.” *He corks it and takes a long, satisfied pull.* “Old guard can't be seen drinking tea, it'd ruin me. But between the two of us, the stuff on this mountain beats half the wine I've ever bled for. Heh.”",
      [
        o(
          "noble",
          "Promise to keep his secret, and hold out your cup",
          "Your secret dies with me, old man. *You hold out your cup.* Pour me one through the funnel.",
          "*He grins and fills your cup with great ceremony.* “Smuggler's pour. Learned it on the border.” *He clinks his gourd against it.* “Now we're both guilty. That's how you trust a man, kid. Get him guilty of something small together.”",
          "The kid didn't laugh. Just held out his cup. Knew he would.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Tell him half the sect already knows",
          "You know half the sect already knows, right? The cook stocks extra for you.",
          "*He lowers the gourd slowly.* “The cook knows.” *Pure horror.* “Who else knows?” *You start counting on your fingers. He groans and takes another long pull of tea.* “Twenty years building a reputation, ruined by leaves. Heh. Well. Pass the pot, then.”",
          "Everybody knows. Nobody said a word. Good people on this mountain. Nosy, but good.",
          { affection: 2 }
        ),
        o(
          "villain",
          "Ask what your silence is worth to him",
          "Interesting. What's my silence worth to you, old guard?",
          "*He squints at you, then barks a laugh.* “Blackmail! Over tea!” *He salutes with the gourd, mock-grave.* “Fine. One morning's drills, you take the juniors, I sleep in.” *He holds out a hand like a hammer.* “And if it gets out, I'm telling everyone you can't handle spice.”",
          "Kid blackmailed me with my own tea. Commander material. Always said it.",
          { affection: 1, awe: 1 }
        ),
      ]
    ),
    h(
      "spar",
      "loves",
      "Don't Spill a Drop",
      "*In the Celestial Martial Arena Han Feng balances a full cup of sorghum on top of his head and sets another on yours.* “Guard drill, kid. In palace corridors you fight quiet and tidy. First one to spill buys the next jar.” *He drops into a stance, cup perfectly level.* “No qi. Legs, fists and manners. Heh.”",
      [
        o(
          "noble",
          "Fight him clean until a single drop slips",
          "*You fight him clean, no tricks, until one drop runs down your temple.* My jar, old man.",
          "*He roars with laughter, cup still steady.* “One drop! Thirty years I've run this drill and nobody's held it that long.” *He lifts the cup down at last and drinks it.* “Fair fight, Commander. Best kind. I'll pick an expensive jar.”",
          "He could've cheated. He didn't. One drop. Kid's got a guard's spine.",
          { affection: 3, trust: 2 }
        ),
        o(
          "charm",
          "Praise his footwork until he laughs and spills",
          "Your footwork's improved, old man. Very nearly graceful. Like a dancing ox.",
          "*He snorts, the cup tips, and sorghum runs down his nose.* “Dirty! That's dirty fighting!” *He licks his lip.* “...Effective, though. I'll buy. Heh. You're buying the one after.”",
          "Made me laugh mid-fight. Oldest trick in the barracks. Fell for it like a recruit.",
          { affection: 3 }
        ),
        o(
          "villain",
          "Flick his cup off and catch it without a drop lost",
          "*You flick the cup off his head and catch it in your free hand, full to the brim.* Your cup moved. Mine didn't.",
          "*He stares at the cup in your hand, then at you.* “That's... that's not in the drill.” *A slow, delighted grin spreads over his face.* “That's not in the drill! Heh! Do it again, I want the juniors to see!”",
          "Never seen hands that fast. Never want to be on the other side of them.",
          { affection: 2, awe: 2 }
        ),
      ]
    ),
    h(
      "herbwalk",
      "dislikes",
      "Every Leaf a Tonic",
      "*On the ridge path Han Feng stomps along behind you, scowling at the undergrowth as if it owes him money.* “That one. Healer made me drink it for a month after the border. Tasted like a boot.” *He points at a pretty white flower.* “That one too. And that one. Kid, this whole hill is a list of things people have poured down my throat for my own good.” *He takes a defensive swig from the gourd.*",
      [
        o(
          "noble",
          "Find him a plant nobody ever made him drink",
          "*You crouch and pick a sprig of wild mint.* This one's never been anybody's medicine. Chew it.",
          "*He sniffs it suspiciously, then chews.* “...Huh. Tastes like nothing's wrong with me.” *He tucks the rest into his collar.* “All right. One good leaf. Hill's still guilty, though.”",
          "Kid found me the only leaf on the hill that doesn't remember my liver.",
          { affection: 1, trust: 1 }
        ),
        o(
          "charm",
          "Call the walk his liver's whole biography",
          "That's not a walk, old man. That's your liver's complete biography.",
          "*He wheezes with laughter and has to sit on a rock.* “Biography! Heh! Volume one, the border. Volume two, the prison cell. Volume three, a very angry healer with a funnel.” *He pats his side.* “Poor old thing. Still here, though. Like me.”",
          "Laughed so hard my side hurt. Don't tell the healers. They'll make me drink something.",
          { affection: 1 }
        ),
        o(
          "villain",
          "Pick a bundle 'for his next hangover'",
          "*You gather a fistful of the boot-tasting herb and tuck it into your sleeve.* For your next hangover.",
          "*He stops dead.* “You wouldn't.” *You smile. He hangs his gourd on his belt, very grave.* “Commander. I have followed you through a great deal. I will not follow you through that.” *He marches back down the ridge.* “I'm going home! I'm hiding my cups!”",
          "Kid's got a cruel streak and he saves it for me. I'm honoured. I'm hiding my cups.",
          { affection: 0, awe: 1 }
        ),
      ]
    ),
    h(
      "cooking",
      "loves",
      "Dumplings the Size of Fists",
      "*In the Spirit Kitchen Han Feng has rolled his sleeves to the shoulder and is folding dumplings the size of a man's fist, each one pinched shut with a thumb like a hammer.* “Legion dumplings, kid. Cook says they're 'unrefined'. Cook's never marched forty li on one.” *He tosses one into the pot with a splash.* “Belly first, courage after. Grab a wrapper. Pleats don't matter. Heart does. Heh.”",
      [
        o(
          "noble",
          "Fold them his way, just as big",
          "*You fold one exactly his size, thumb-pinched and lopsided.* Legion standard.",
          "*He inspects it like a drill sergeant, then nods once.* “That'd see a man through a night watch.” *He's quiet a moment, folding.* “Used to make these with thirty boys round one pot. Never thought I'd make 'em with anybody again.” *He drops yours in after his.* “Good. Good, Commander.”",
          "Thirty-one pairs of hands round that old pot. Now there's one more. Feels right.",
          { affection: 3, trust: 2 }
        ),
        o(
          "charm",
          "Present him one tiny, perfect dumpling",
          "*You fold a dumpling no bigger than a thumbnail, with nine perfect pleats.* For your refined palate.",
          "*He holds it up to the light, appalled.* “That's not a dumpling, that's a rumour about a dumpling.” *He eats it raw, chews twice and swallows.* “Heh. Tasty rumour. Now make me a real one.”",
          "Kid folds like an empress's cook and fights like a mountain. What isn't he good at? Singing, I bet.",
          { affection: 2 }
        ),
        o(
          "villain",
          "Hide a whole fire-chilli in one of his dumplings",
          "*When he isn't looking, you tuck a whole fire-chilli into one of the dumplings and say nothing.*",
          "*Twenty dumplings later he bites into it, goes crimson, and drains half the gourd in one swallow.* “WHO.” *You eat your dumpling calmly.* *He points a shaking finger at you, eyes streaming, grinning.* “Commander. That's war. That's legion war.”",
          "Just like the barracks. Somebody always spikes one. Didn't think I'd ever laugh at it again.",
          { affection: 2, awe: 1 }
        ),
      ]
    ),
    h(
      "stargazing",
      "likes",
      "The Captain's Nose",
      "*On the watchtower roof Han Feng lies back with the gourd on his chest and points a thick finger at a lumpy cluster of stars.* “Legion boys called that one the Captain's Nose. On account of mine.” *His finger moves.* “That bright one's the March Star. Keep it on your left shoulder going north and you'll never lose the road.” *He's quiet for a while.* “Haven't looked up much since. A guard watches the road, not the sky.”",
      [
        o(
          "noble",
          "Take the road watch so he can watch the sky",
          "Tonight I'll watch the road. You watch the sky.",
          "*He lets the quiet sit like a man sitting a long watch, then lets his head fall back on the tiles.* “...All right.” *He watches the stars for the length of a sentry’s turn. Once, you think, he names one under his breath. Then:* “Not bad up here, Commander. Not bad at all.”",
          "First time in twenty years I let somebody else take the watch. Didn't feel like failing.",
          { affection: 2, trust: 2 }
        ),
        o(
          "charm",
          "Agree the Nose is a remarkable likeness",
          "*You squint at the cluster, then at his profile, then back.* Remarkable likeness. They got the bump.",
          "*He laughs so hard the gourd rolls off his chest and you have to catch it.* “The bump! Little Bao said that! Exactly that!” *He wipes his eyes.* “Heh. Haven't heard that joke in twenty years. Still good.”",
          "Same joke, different man. A commander making a captain's joke. Funny how that goes.",
          { affection: 2 }
        ),
        o(
          "villain",
          "Ask him to teach you to march an army by them",
          "Teach me to march by them. All of them. If we ever take an army north, I want to know the road.",
          "*He sits up, and the gourd rolls off his chest onto the tiles.* “Now you're talking like a commander.” *He spends an hour drawing the sky with his finger: north roads, border roads, the one star that lies in winter.* “You'll never lose a column at night. Not with me in it.”",
          "He asked for the soldier's sky, not the poet's. Kid's already thinking about the march. Good.",
          { affection: 1, awe: 2 }
        ),
      ]
    ),
    h(
      "market",
      "likes",
      "Tasting Every Jar",
      "*At the Qingyun Border Market Han Feng is working his way down a row of sorghum jars with a tin cup while the wine-seller watches in mounting despair.* “Too young. Too sweet. That one's been watered, friend, don't argue, I can taste the well.” *He licks his lips.* “Kid. Your turn. A commander should know what his men are drinking. Heh.”",
      [
        o(
          "noble",
          "Buy the one jar he calls honest, at full price",
          "Which one's honest, old man? *You pay for the jar he points to, full price.*",
          "*He nods, approving.* “Honest jar, honest price. You'll do.” *He leans toward the seller and lowers his voice.* “And you, friend: stop watering the cheap ones. People who can only afford cheap deserve it straight.” *The seller, chastened, nods.*",
          "Kid bought the honest one at the honest price. Don't see that much in nobles. Don't see it much anywhere.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Taste them all and pick 'the villain'",
          "*You taste each one, very grave.* Too heroic. Too destined. That one's a villain. I'll take the villain.",
          "*Han Feng nearly chokes on his cup.* “A villain! Heh! Kid knows his wine!” *He claps you on the back hard enough to rattle the stall.* “Two of the villain, friend. And pour yourself one, you look like you need it.”",
          "Kid makes jokes like an old soldier. Somewhere along the line he learned them the hard way.",
          { affection: 2 }
        ),
        o(
          "villain",
          "Name the watered jars where the queue can hear",
          "*You raise your voice, pleasant and clear.* Jars two, five and seven are watered. Everyone should know.",
          "*The queue mutters. The seller blanches. Han Feng grins slowly.* “Oh, that's cruel. That's very, very fair.” *Ten minutes later you walk away with two honest jars for the price of one.* “Heh. Remind me never to water anything near you.”",
          "Didn't even raise his voice. Just said the truth where people could hear it. That's how you break a cheat.",
          { affection: 2, awe: 1 }
        ),
      ]
    ),
  ],
  firstOath: c(
    "No Contest Tonight",
    "*After the night bell Han Feng sits down beside you on the gate steps with two cups and a squat jar of sorghum, and taps his gourd twice out of habit, though there's nobody around to go quiet.* “Last time we drank, kid, I was trying to put you under the table in front of the whole outer court. Lost, too. Heh.” *He pours, slow, one cup each.* “No contest tonight. No crowd. Just a jar.” *He drinks, looks out at the dark road below the gate, and says, more quietly:* “Twenty years I've kept my kit packed by the door. Unpacked it this morning. Thought you should hear it from me.”",
    [
      o(
        "noble",
        "Drink, and tell him the room is his as long as he likes",
        "*You drink, and refill his cup.* Then leave it unpacked. That room is yours as long as you want it.",
        "*He takes the cup, weighs it in his palm as if it has grown heavier, and drinks.* “As long as I want it.” *Gruffly:* “Dangerous thing to say to an old guard. Might take you up on it for good.” *He taps the jar twice.* “...Good sorghum, this. Better with company. Heh.”",
        "Kit on the shelf. Boots by the hearth. Haven't felt like a man with a place since the legion.",
        { affection: 4, trust: 3 }
      ),
      o(
        "charm",
        "Offer him a rematch anyway",
        "*You knock your cup against the jar.* No contest? Pity. I was looking forward to winning again.",
        "*He roars, slapping his knee.* “Thirteen jars weren't enough for you? Heh! You're worse than a quartermaster!” *He fills your cup to the brim and then, deliberately, his own only halfway.* “No. Tonight I drink slow and remember it. You can win next feast day.”",
        "Twenty years I drank to forget. Tonight I drank slow so I'd remember. Funny what changes.",
        { affection: 4, awe: 1 }
      ),
      o(
        "villain",
        "Ask what if you lead him somewhere dark",
        "Before you unpack for good. What if I lead you somewhere no honest guard should go?",
        "*Two taps on the jar, not the gourd.* “Then I go first and check it for traps.” *He holds your eye.* “I followed a prince who was lucky and rotten. I'll take a commander who's dark and true any day, and twice on feast days.” *He pushes your cup an inch closer.* “Drink, Commander. Question's answered. Kit stays unpacked.”",
        "He asked me the hard question before I'd settled in. The prince never asked me anything. That's how I knew.",
        { affection: 3, trust: 4 }
      ),
    ]
  ),
  drinks: [
    v(
      "The Last Three Drops",
      "*Han Feng pours from the gourd into two chipped cups and you drink on the gate steps without saying much of anything.* *When the gourd is empty he shakes it, frowns, and tips the last three drops into your cup, not his.* “Captain's share. Heh.”",
      "Used to pour the last drops for the boys. Feels good to have somebody to pour 'em for again."
    ),
    v(
      "One Clean Hit",
      "*He's waiting in the arena at dawn with his sleeves rolled and his knuckles taped.* *You trade blows until the sun clears the wall; he lands one on your shoulder and crows about it all through breakfast.* “One! One clean one! Somebody write it down!”",
      "One hit in a hundred. I'll take it. Heh. I'll be telling it till I'm dead."
    ),
    v(
      "Two on the Road",
      "*You take the last watch of the night with him on the gate tower. He doesn't talk; he just stands at your shoulder, watching the road the way old soldiers do.* *When the sky greys he stretches until his back cracks.* “Road's clear, Commander. Always is, with two on it.”",
      "Watched a thousand roads alone. This one's easier. Don't know why. Do know why."
    ),
  ],
  reactions: {
    breakthrough: r(
      "*Han Feng plants himself in the doorway and taps his gourd twice, and every disciple in the hall goes quiet.* “Heard the mountain crack, Commander. Thought it was an avalanche.” *He grins.* “Turns out it was just you getting bigger. Drinks tonight. My gourd. Heh.”",
      "Seen a lot of men climb. Never seen one make it look like walking up stairs."
    ),
    breakthroughFailed: r(
      "*Han Feng sits down next to you, sets the gourd between your boots, and says nothing for the time it takes ribs to char.* “Lost a pass once. Thirty-one good men. Got up the next morning anyway, 'cause somebody had to.” *He rubs the white scar across his knuckles.* “You lost a step, Commander. That's all it is. Get up tomorrow. I'll be right here when you do.”",
      "Kid hates losing more than he lets on. Good. That's the kind that comes back stronger."
    ),
    welcomeBack: r(
      "*Han Feng's at the gate when you come up the stair, leaning on a pillar as if he just happened to be there for days.* “Kid. Took your time.” *He tosses you the gourd.* “Kept it full. Didn't touch your half. Well. Most of it. Heh.”",
      "Kept a watch on the road. Old habit. Told everyone it was for bandits."
    ),
    guardianWon: r(
      "*Han Feng bangs his fist on the arena fence until it cracks.* “THAT's a fight! No fancy talk, just put it down!” *He tosses you the gourd, cork already out.* “Drink, Commander. You earned the whole thing. I'll grudge you later. Heh.”",
      "Thirty years soldiering and I still whooped like a recruit. Don't care. Worth it."
    ),
  },
};

/* ------------------------------------------------------------------ Fairy Yun Xi (domain sovereign: her court, or her visits) */

const YUNXI: LivingTogetherPack = {
  companionId: "yunxi",
  hangouts: [
    h(
      "tea",
      "likes",
      "Water From Three Terraces",
      "*In the Lotus Pavilion Yun Xi sets out three identical cups of plain hot water, without a single leaf, and folds her hands.* “Each from a different terrace, Sect Master. The valley families can tell their own spring by taste alone, and they find it charming that their guardian cannot.” *A faint, ironic pause.* “I have been practising for eighty years. Tell me which comes from the highest terrace, and I shall tell you whether you are as clever as you look.”",
      [
        o(
          "noble",
          "Taste carefully, and admit you can't tell",
          "*You taste each slowly, twice.* I can't tell them apart. I won't pretend to.",
          "*She smiles, very slightly.* “Nor can I. Nor, I suspect, can anyone under three hundred.” *She lifts the second cup.* “It was this one. I know only because I filled it myself.” *Her eyes are warm.* “Thank you for not guessing. Everyone guesses.”",
          "He would rather be ignorant than flattering. I find that more restful than any tea.",
          { affection: 2, trust: 2 }
        ),
        o(
          "charm",
          "Choose the cup her eyes went to first",
          "*You choose the cup her glance touched first.* This one. You looked at it as though you'd miss it.",
          "*The mist at her shoulders stirs.* “That is not tasting, Sect Master. That is reading the guardian.” *She does not deny it.* “Correct, and entirely unfair. I shall have to learn to look at all three cups alike. It may take another eighty years.”",
          "He read me over a cup of water. I let him. I am letting him rather often lately.",
          { affection: 2, awe: 1 }
        ),
        o(
          "intimate",
          "Drink from her cup instead of the three",
          "*You reach past the three cups, take hers, and drink from where her lips touched.* This one. It tastes of the highest terrace.",
          "*For a moment the air around the pavilion goes quiet, and then very warm.* “...That was not one of the three.” *She takes the cup back and turns it in her fingers, looking at the rim.* “But I find I cannot fault your answer.”",
          "A hundred and twenty years of flawless tea. He has spoiled me for every one of them.",
          { affection: 2 }
        ),
      ]
    ),
    h(
      "spar",
      "likes",
      "Whoever Gets Wet Loses",
      "*On the lotus pool below the pavilion Yun Xi stands on a single floating leaf as if it were marble, her hem perfectly dry.* “A game the valley children play, Sect Master. Step from leaf to leaf. Whoever gets their feet wet first, loses.” *Her mist curls lazily across the water between you.* “I have not got my feet wet in a hundred years. I mention it purely for your information.”",
      [
        o(
          "noble",
          "Play fair, and lose gracefully with one wet boot",
          "*You chase her across the leaves until, at the far end, one boot goes into the water.* Your century stands.",
          "*She regards your wet boot with grave sympathy and does not quite hide her pleasure.* “It was a near thing. Nearer than anyone has come.” *She steps lightly to the bank and offers you her hand.* “Come. I shall dry it with mist, and pretend I did not enjoy that.”",
          "He nearly had me. I liked being nearly had. I shall be thinking about the third leaf for a week.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Accuse her of cheating: the leaves lean to her",
          "You're cheating. The leaves are leaning toward you.",
          "*She glances down. The leaves are, in fact, tilting toward her feet like flowers to the sun.* “...They are not supposed to do that.” *A faint colour.* “They have been in my care for a century. Perhaps they have grown fond.” *She steps off with great dignity.* “I declare the match void.”",
          "Even the lotus leaves take my side. He noticed. He notices everything.",
          { affection: 2 }
        ),
        o(
          "intimate",
          "Leap onto her leaf so you both go under",
          "*You leap onto her leaf. It holds for one heartbeat, then sinks beneath you both.*",
          "*The guardian of Azure Mist surfaces waist-deep in her own lotus pool with waterweed in her hair and an expression of perfect astonishment.* *Then she laughs, startled and clear.* “A hundred years.” *She does not let go of your sleeve.* “You will pay for this, Sect Master. I am not yet sure how. Slowly, I think.”",
          "Wet to the waist and laughing in front of the whole terrace. I ought to mind. I cannot find it in me to mind.",
          { affection: 2, trust: 1 }
        ),
      ]
    ),
    h(
      "herbwalk",
      "loves",
      "The Fifth Blooming",
      "*On the ridge above the valley Yun Xi leads you through the mist to a crack in the rock where a grey, unremarkable stem is just beginning to open.* “Cloud-bell, Sect Master. It flowers once in thirty years, for a single morning.” *She kneels beside it with great care.* “I have seen it four times. Always alone. Each time I thought, someone ought to see this with me, and each time there was no one left who would remember the last.”",
      [
        o(
          "noble",
          "Kneel beside her and watch in silence",
          "*You kneel beside her and say nothing at all while the bell-shaped petals unfold.*",
          "*The flower opens, pale blue, chiming faintly in the wind like a struck cup.* *She does not look at it. She looks at you, watching it.* “Thirty years from now,” *she says softly,* “I would like you still to remember this. That is all. That is a great deal.”",
          "Five bloomings. The first I have shared. It was the loveliest of them, and I barely saw it.",
          { affection: 3, trust: 2 }
        ),
        o(
          "charm",
          "Promise to come back in thirty years for the sixth",
          "Then it's settled. I'll be here for the sixth. Keep a place for me.",
          "*She turns, and for a moment the mist around her is almost gold.* “You say that very lightly, for a promise of thirty years.” *She considers you.* “But you do not say things lightly, do you? Very well. I shall hold you to it. I am excellent at waiting.”",
          "A man who makes promises across decades and seems to mean them. I keep forgetting he is young. Perhaps he is not.",
          { affection: 3, awe: 1 }
        ),
        o(
          "intimate",
          "Take her hand as the first petal opens",
          "*You take her cold hand in yours as the first petal opens.*",
          "*Her fingers stiffen, and then, slowly, lace through yours.* *The cloud-bell chimes. She watches it with your hand in her lap, and her mist settles over you both like a shawl.* “So this is what it is like,” *she murmurs.* “Not to be the only one who remembers.”",
          "Four bloomings alone. This one I shall remember by the weight of his hand.",
          { affection: 3, trust: 1 }
        ),
      ]
    ),
    h(
      "cooking",
      "dislikes",
      "Steam and Mist Disagree",
      "*In the Lotus Pavilion's small kitchen Yun Xi stands before a pot of lotus-seed congee with the serene posture of a saintess at prayer, while the steam from the pot and her own mist quarrel visibly above it.* “The villagers have fed me for a century, Sect Master. I thought I ought to learn to return the courtesy.” *Something underneath begins to smell of scorching.* *Her expression does not change at all; only the temperature of the room drops by several degrees.*",
      [
        o(
          "noble",
          "Rescue the pot and start again beside her",
          "*You lift the pot off the fire, scrape out the burned layer and hand her the spoon.* Again. Lower heat. I'll stay.",
          "*She stirs the second pot with tremendous concentration, as if facing a duel.* *It comes out thin, slightly lumpy and entirely edible.* “Adequate,” *she pronounces, and eats two bowls.* “I shall never do that again. But I am glad I did it once.”",
          "A hundred and twenty years, and I have finally been bad at something in front of someone. It was dreadful. I survived.",
          { affection: 1, trust: 2 }
        ),
        o(
          "charm",
          "Suggest her mist is jealous of the steam",
          "I think your mist is jealous of the steam.",
          "*She regards the cloud above the pot, where two vapours are very plainly shoving at each other.* “...It has always been territorial.” *She waves a sleeve; the mist sulks out of the window.* “There. Now I have no one to blame but myself, which I like a great deal less.”",
          "Blaming the mist was a perfectly good arrangement. He has ruined it with understanding.",
          { affection: 1 }
        ),
        o(
          "villain",
          "Remind her a ruler can simply order a cook",
          "You rule a valley. Order a cook. Nobody needs to see the guardian of Azure Mist scorch rice.",
          "*The air grows colder still.* “Nobody,” *she says pleasantly,* “was going to see it.” *She looks at you, then at the ruined pot, and sighs.* “You are quite right, and I dislike it. I shall order a cook. And you will tell no one about the pot, or the next frost will be very localised.”",
          "He offered me the easy way out, like a ruler. I took it. Some lessons are for other centuries.",
          { affection: 0, awe: 1 }
        ),
      ]
    ),
    h(
      "stargazing",
      "loves",
      "A Guardian Looks Down",
      "*At midnight Yun Xi climbs onto the roof of the Lotus Pavilion behind you with careful, uncertain grace, as though she has never done it before.* *She hasn't.* “A guardian looks down, Sect Master. At the terraces, at the springs, at whoever is coming up the stair.” *She sits on the cold tiles and, slowly, tips her head back.* “...Oh. I had forgotten there was this much of it.”",
      [
        o(
          "noble",
          "Watch the terraces so she can look up",
          "I'll watch the terraces tonight. You look up for as long as you like.",
          "*She hesitates, a century of duty in it, then lies back on the tiles with her hands folded.* *For a long time she simply looks.* “Someone else watching the valley,” *she says at last, wonderingly.* “I did not know a person could rest so deeply without sleeping.”",
          "For one night the valley had another guardian. I looked at the sky like a girl. I did not know I still could.",
          { affection: 3, trust: 2 }
        ),
        o(
          "charm",
          "Point out she's the youngest thing on the roof",
          "Every one of those is older than you. For once you're the youngest thing here.",
          "*She laughs softly, and the mist around the roof shimmers.* “How very restful. I have not been the youngest thing anywhere for a hundred years.” *She shifts a little nearer.* “Say more things like that. I find I like being young beside you.”",
          "The youngest thing on the roof. He meant it as a jest. I shall keep it as a gift.",
          { affection: 3 }
        ),
        o(
          "intimate",
          "Lie back and let her mist draw you close",
          "*You lie back beside her, and when her mist drifts across you, you don't move away.*",
          "*She notices, of course.* *The mist thickens gently into a warm silver blanket around you both, and her head comes to rest on your shoulder as if by accident.* “I did not tell it to do that,” *she says serenely.* “I am also not telling it to stop.”",
          "A hundred years of looking down. One night of looking up, with his heartbeat under my ear. I shall want this again.",
          { affection: 3, trust: 1 }
        ),
      ]
    ),
    h(
      "market",
      "likes",
      "Nobody Knows Her Here",
      "*On a visit to Cloudpeak, Yun Xi asks to see the Qingyun Border Market, and walks through it in a plain grey cloak with an expression of quiet wonder.* “No one is bowing, Sect Master. No one is leaving rice on my step.” *A stallholder shouts a price at her for a basket of pears, rudely, as though she were anyone at all.* *She turns to you, delighted.* “He is cheating me. I believe I am supposed to argue.”",
      [
        o(
          "noble",
          "Step back and let her haggle alone",
          "Then argue. I'll wait right here. *You step back.*",
          "*She approaches the stall with the gravity of a sovereign receiving envoys, offers him more than his own price, and is accepted with alarming speed.* *She returns with the pears, radiant.* “I believe I lost. It was wonderful.”",
          "My first bargain in a century, and I lost it entirely. I have never been so pleased to be cheated.",
          { affection: 2, trust: 1 }
        ),
        o(
          "charm",
          "Haggle for her, as your 'companion from the provinces'",
          "*You bow to the stallholder.* My companion is from the provinces. Treat her kindly, or she'll curse your pears.",
          "*The man laughs and halves his price. Yun Xi looks at you sidelong.* “From the provinces.” *She accepts the basket with immense dignity.* “I am the provinces, Sect Master. A good many of them, and older than his grandfather.” *Her mouth curves.* “But do go on. I like being your companion from the provinces.”",
          "Nobody here knows who I am. He introduced me as nobody in particular. It felt like being unwrapped.",
          { affection: 2 }
        ),
        o(
          "intimate",
          "Share one pear with her on the bridge rail",
          "*You buy a single pear, split it in two, and lead her to sit on the bridge rail.*",
          "*She has not sat on a bridge rail in a hundred years and does so with tremendous caution.* *She eats her half slowly, watching the market go by, her shoulder against yours.* “No one is looking at me,” *she says softly.* “Except you. I find that is exactly the right number.”",
          "Half a pear, a bridge, and a crowd that did not know my name. The finest court I have ever held.",
          { affection: 2, trust: 1 }
        ),
      ]
    ),
  ],
  firstKiss: c(
    "No Mist at Noon",
    "*Noon on the lowest tea terrace, where every family in the valley is out among the bushes with their baskets.* *Yun Xi has walked the rows beside you all morning, and the mist that always gathers at her shoulders has been thinning, deliberately, until the sun falls on her plainly.* “Until now I have kept us inside my mist, Sect Master. A guardian's habit. Nobody sees the guardian.” *She stops in the middle of the row, in full view of the terraces above.* “I find I would rather the valley saw.”",
    [
      o(
        "noble",
        "Tell her you've nothing to hide, and neither has she",
        "Then let them see. I've nothing to hide, and neither have you.",
        "*She regards you with grave, unhurried certainty, then takes your collar in one hand, the way she steadies a junior on the mist-step, and kisses you in the full noon sun.* *Along every terrace, baskets are lowered.* “There,” *she says.* “A hundred and twenty years of being seen only as the guardian. Now they have seen this.”",
        "No mist. No curtain. The whole valley watched their guardian kiss a man, and the tea still got picked.",
        { affection: 4, trust: 3 }
      ),
      o(
        "charm",
        "Ask whether the valley needs a proclamation",
        "Will the valley need a proclamation, or will this do?",
        "*A faint, ironic smile.* “This will do. These terraces have gossiped about nothing for a century; let them have something.” *And she kisses you, slow and deliberate, while a basket of leaves spills down the slope behind her.*",
        "He asked if it needed a proclamation. It did not. It needed one noon and no mist.",
        { affection: 4, awe: 1 }
      ),
      o(
        "intimate",
        "Draw her the last step out of the shade",
        "*You take her hand and draw her the last step out of the shade, into the full sun.*",
        "*Her breath catches. For one moment her mist rises out of old habit, and then, visibly, she lets it fall.* *She kisses you in plain sunlight, her fingers laced through yours where every terrace can see them.* “Every family on every terrace will know by evening,” *she murmurs.* *She does not let go.* “I find I do not mind in the least.”",
        "My mist rose to hide us and I told it no. A century of reflex, set down in one breath.",
        { affection: 4, trust: 2 }
      ),
    ]
  ),
  kisses: [
    v(
      "A Petition Can Wait",
      "*In the middle of a terrace family's quarrel, Yun Xi asks them to wait a moment, lets her mist draw the curtains, and kisses you once, unhurried, before drawing them open again.* “Continue,” *she tells the bewildered petitioners serenely.* “I was listening.”",
      "A century of flawless courts. Now I have one imperfect habit. I intend to keep it."
    ),
    v(
      "On the Line of the Mist",
      "*At the valley mouth, where her mist ends, she stops you with a hand on your chest and kisses you exactly on the line, half inside her cloud and half out.* “So that you take some of it with you,” *she says, and lets go.*",
      "The mist clings to him all the way down the road. I watch it go like a girl at a window."
    ),
    v(
      "One Does Not Skim",
      "*She kisses you slowly, the way she reads old scrolls, pausing as if to consider a passage, then returning to it.* “I am being thorough,” *she murmurs, when you laugh against her mouth.* “At my age one does not skim.”",
      "Thoroughness was always my virtue. I had no idea what it was for."
    ),
  ],
  firstNight: c(
    "The Guardian's Hairpin",
    "*Late in the Lotus Pavilion, Yun Xi stands before her mirror and draws out the long white-jade hairpin every guardian of Azure Mist has worn for a thousand years.* *She lays it in a cedar box and closes the lid.* “The spring pavilion was a secret, Sect Master, and the valley never knew. This is the room where its guardian sleeps, and rises before every dawn to walk the terraces.” *Her hair falls loose to her waist; her mist, quietly, draws every curtain in the pavilion.* “Tomorrow I would like the valley to wake without me. Stay until morning. Let the sun find us here.”",
    [
      o(
        "noble",
        "Ask her, once, whether the valley can spare her",
        "*You take her hands.* Only if you're certain. You've not missed a dawn on the terraces in a century.",
        "*She smiles, and it is the least serene expression you have ever seen on her.* “Not one. I have been very patient with the valley.” *She draws your hands to the ties of her robe.* “It can be patient with me, for one morning. Be certain with me, Sect Master.” *The last lamp goes out, and the mist folds over the bed like a closing hand.*",
        "He asked whether I was sure. A century of dawns, and I chose to miss one with him. Of course I was sure.",
        { affection: 4, trust: 3 }
      ),
      o(
        "charm",
        "Assure her the valley will survive one morning",
        "The valley managed for a thousand years before you. It can manage one morning.",
        "*A low, surprised laugh.* “How very reassuring. How very impertinent.” *She steps close and unties your sash with unhurried, certain fingers.* “Then let us see whether its guardian can manage to sleep late.” *The mist dims the lamps one by one, and the pavilion is lost in silver dark.*",
        "He made me laugh about my own dawn rounds. I have not slept past sunrise since I was a girl. I intend to.",
        { affection: 4, awe: 1 }
      ),
      o(
        "intimate",
        "Gather her loose hair in your hands and kiss her",
        "*You gather her loose hair in both hands, tip her face up, and kiss her.*",
        "*A hundred years of cool composure melts against your mouth.* *Her hands find your collar, her mist warms until it is like breath on the skin, and she draws you back toward the bed without once breaking the kiss.* “Slowly,” *she whispers.* “We have until morning, and I mean to use all of it.” *The curtains settle, and the pavilion goes quiet as snowfall.*",
        "Sunlight on the pillow, and him still in it. A century of dawns on the terraces, and this is the one I wanted to stay for.",
        { affection: 4, trust: 2 }
      ),
    ]
  ),
  nights: [
    v(
      "The Date, Written Down",
      "*Afterwards she lies with her cheek on your chest, tracing idle characters there with one cool fingertip.* *When you ask what she is writing, she says:* “The date. I intend to remember it.”",
      "A hundred and twenty years of days that blurred together. This one I am writing down."
    ),
    v(
      "A Custom Invented Tonight",
      "*Her hair spills across both pillows like a silver river. She lifts one strand and lays it across your wrist.* “There. You are bound to the valley until morning. The custom is very old.” *It is not a custom at all.*",
      "A century of keeping traditions, and the first one I make up is for him."
    ),
  ],
  reactions: {
    breakthrough: r(
      "*A coil of mist arrives at your window from very far away and settles into the shape of a single opening lotus before it dissolves.* *Inside it, in her calm hand:* “All of Azure Mist trembled this morning, Sect Master. The terrace families think it was an omen. I told them it was simply you, growing.”",
      "Every time he climbs, I feel it from my valley. I have stopped pretending I do not wait for it."
    ),
    breakthroughFailed: r(
      "*Her mist reaches you before her letter does, cool and close, settling around your shoulders like a hand.* “I failed my own threshold three times, Sect Master. It took me eleven years. No one living knows that.” *A pause in the ink.* “Now you do. Come to the valley and rest. I will not ask you anything.”",
      "I have never told anyone. I told him at once. I would tell him far worse, if it helped."
    ),
    welcomeBack: r(
      "*A thread of mist finds you on the stair the moment you return and winds once around your wrist, gently, like a hand that has been waiting.* *Folded inside it is a note in her calm hand:* “You were away. I counted the days. Do not ask me how many; it is an undignified number.”",
      "The mist sulked the whole time he was gone. I did not stop it. I was sulking too."
    ),
    guardianWon: r(
      "*A letter arrives on a breath of mist, folded into a crane.* “The valley heard. The terrace children are already playing at it, and the guardian always loses.” *Beneath, more slowly:* “I am glad you are unhurt. More glad than a saintess ought to be. Visit, so that I may see for myself.”",
      "He fights things that would once have made me tremble. I worry for him like an old woman. For him, I do not mind being one."
    ),
  },
};

export const LIVING: LivingTogetherPack[] = [QINGCHENG, SUTANG, LUCHEN, HANFENG, YUNXI];
