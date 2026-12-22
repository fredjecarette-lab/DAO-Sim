// Samsara echoes: what companions and the Script remember of your past lives.
//
// After a rebirth the soul keeps a PastLife record (src/types/game.ts). If you were close to a
// companion last life, her arrival scene is replaced by a déjà-vu version (ECHO_ARRIVALS) and two
// echo talks play before her normal ones (see nextAuthoredTalk in src/data/guidedDialogue.ts):
//   ${id}_echo1 · pastLife "bonded" (affection 60+ last life): a half-remembered dream of you.
//   ${id}_echo2 · pastLife "elevated" (all five bond scenes or wed), after echo1, affection 40+:
//                 how it ended last time, or a promise she half-remembers.
// A few companions also have a variant echo (${id}_echo_*) gated on a last-life story flag
// (unlock.pastFlag), played between the two. Domain sovereigns hear both echoes at their court
// (recruited: false). Men get brotherhood echoes. Speech inside replies uses “curly quotes”;
// *asterisks* mark actions. Written to docs/STORY_BIBLE.md and the packs in ./packA–C.ts.
import type { CompanionTalk, TalkStage } from "../../types/companionStory";
import type { DialogueOption, DialogueTone } from "../../types/game";

type Line = Omit<DialogueOption, "id">;
type Deltas = NonNullable<DialogueOption["deltas"]>;
type Extra = Pick<DialogueOption, "req" | "setFlag" | "isFadeToBlack">;
type StageDraft = { narrative: string; options: Line[] };

/** Domain sovereigns: their echoes play at court, before they ever come to Cloudpeak. */
const SOVEREIGNS = new Set(["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"]);

/** One option: tone, short label, what you say, her/his answer, private thought, approval changes. */
function o(
  tone: DialogueTone,
  label: string,
  prompt: string,
  localReply: string,
  localThought: string,
  deltas: Deltas,
  extra: Extra = {}
): Line {
  return { tone, label, prompt, localReply, localThought, deltas, ...extra };
}

/** One stage: narration, then 2–4 options. */
function st(narrative: string, ...options: Line[]): StageDraft {
  return { narrative, options };
}

function talk(id: string, title: string, unlock: CompanionTalk["unlock"], conclusion: string, s: StageDraft[]): CompanionTalk {
  const stages = s.map(
    (d, i): TalkStage => ({
      narrative: d.narrative,
      options: d.options.map((op, j) => ({ id: `${id}_${i + 1}${"abcdefgh"[j]}`, ...op })),
    })
  ) as [TalkStage, TalkStage, TalkStage];
  return { id, title, kind: "echo", unlock, conclusion, stages };
}

/** First echo: a half-remembered dream or memory (you were close last life). */
function e1(cid: string, title: string, conclusion: string, s1: StageDraft, s2: StageDraft, s3: StageDraft): CompanionTalk {
  return talk(`${cid}_echo1`, title, { pastLife: "bonded", recruited: false }, conclusion, [s1, s2, s3]);
}

/** Second echo: how it ended last time, or a promise (you finished her bond or wed her). */
function e2(cid: string, title: string, conclusion: string, s1: StageDraft, s2: StageDraft, s3: StageDraft): CompanionTalk {
  const unlock: CompanionTalk["unlock"] = { pastLife: "elevated", afterTalk: `${cid}_echo1`, minAffection: 40 };
  if (SOVEREIGNS.has(cid)) unlock.recruited = false;
  return talk(`${cid}_echo2`, title, unlock, conclusion, [s1, s2, s3]);
}

/** Variant echo: only if a particular choice was made in the last life (unlock.pastFlag). */
function ev(cid: string, suffix: string, pastFlag: string, title: string, conclusion: string, s1: StageDraft, s2: StageDraft, s3: StageDraft): CompanionTalk {
  const unlock: CompanionTalk["unlock"] = { pastLife: "bonded", pastFlag, afterTalk: `${cid}_echo1` };
  if (SOVEREIGNS.has(cid)) unlock.recruited = false;
  return talk(`${cid}_echo_${suffix}`, title, unlock, conclusion, [s1, s2, s3]);
}

// =====================================================================================
// Batch A: Cloudpeak, Azure Mist, Crimson Gorge, Jade Metropolis
// =====================================================================================
const TALKS_A: Record<string, CompanionTalk[]> = {
  // ----------------------------------------------------------------- LIN YUE
  linyue: [
    e1(
      "linyue",
      "A Pulse Counted Before",
      "Lin Yue has started a little notebook of things she should not know about you. The first entry is your pulse. The second is your name, written very small.",
      st(
        "*Lin Yue's fingers settle on your wrist, and she does not count. She simply says it.* “Seventy-one.” *Then she goes white.* “I... I didn't count, Senior Brother. I knew. The way you know your own front step in the dark.” *She doesn't let go.* “Have I done this before?”",
        o("noble", "Tell her yes: many times, in another life", "You have. Many times. In a life that Heaven folded away.", "*She stares at your wrist as if it might confirm it.* “Another life.” *Her voice is tiny.* “That should sound mad. It sounds like... remembering where I left something.”", "He didn't laugh at me. He said it like a diagnosis. Another life. My hands believe him already.", { affection: 2, trust: 3 }),
        o("villain", "Tell her she's tired and dreaming", "You're exhausted, Lin Yue. Sleep, and the numbers will stop arriving on their own.", "*She nods too quickly.* “Yes. Tired. Of course.” *But her thumb stays exactly on the spot where your pulse is strongest, as if it has always lived there.*", "He's lying, gently. The way I lie to patients who aren't ready. What am I not ready for?", { trust: -1, awe: 2 }),
        o("charm", "Tease: perhaps she's just been thinking of my wrist", "Or perhaps you've been thinking about my wrist rather a lot.", "*She drops your hand like a hot kettle.* “I have not!” *She picks it up again.* “...Seventy-four now. That's your fault, it went up when you smiled.”", "He teases like someone who has teased me a hundred times. And I blush like I've lost a hundred times.", { affection: 3, awe: 1 })
      ),
      st(
        "*She tucks her hands into her sleeves.* “I keep dreaming of a lantern under a lotus canopy. You're there. You're older, somehow, though you look the same. And my thread...” *She touches her left wrist.* “In the dream there's no knot in it. It's white, like a bandage. Someone cut the black knot out of it.”",
        o("noble", "Promise her it will be white again", "It was white. I cut it myself. I'll do it again.", "*Her eyes fill and she blinks hard.* “Again.” *She laughs, wet.* “You make it sound like mending a roof. Like something you just... do, for people.”", "He's done it before. He'll do it again. I've never been someone's again.", { affection: 3, trust: 2, righteous: 1 }),
        o("intimate", "Ask what else happened under the canopy", "And what else happened under that canopy, in your dream?", "*Scarlet to the ears.* “Nothing! Tea. There was tea.” *A pause.* “And you said my name. Not 'the sister'. Just 'Yue'.” *Very small:* “...Like that.”", "I told him. Why did I tell him? Because my mouth already knew he'd be gentle with it.", { affection: 3, awe: 1 }),
        o("villain", "Tell her dreams are where the Script hides lies", "Heaven writes in dreams too. Be careful which ones you believe.", "*She shivers.* “Then how do I know you're not one of its lies?” *Her fingers find your pulse again, checking.* “...No. A lie wouldn't look so tired of being right.”", "He warned me off the one good dream I've had. That's either cruelty or protection. With him I think it's both.", { trust: 1, awe: 2, corruption: 1 })
      ),
      st(
        "*Lin Yue's voice steadies, the way it does at a sickbed.* “One question, then I'll stop being strange. In the other life... did I live? Not survive. Live. Did I get old enough to be annoying?”",
        o("noble", "You lived. You scolded the whole sect", "You lived. You scolded every disciple in Cloudpeak about their posture, and me most of all.", "*She laughs out loud, startled.* “Good. Good! I'll start now, then, so I don't fall behind.” *She pokes your shoulder.* “Sit up straight, Senior Brother.”", "I lived. Long enough to be a nuisance. That's the most beautiful thing anyone has ever told me.", { affection: 3, trust: 2 }),
        o("charm", "Long enough to call me {name} without blushing", "Long enough to call me {name} without blushing. Mostly.", "*She opens her mouth, gets half of it out, and turns crimson before the rest.* “No. Not yet. I'll get there.” *Firmly:* “I got there once. I can get there twice.”", "{name}. It sits on my tongue like a word I learned before I could read.", { affection: 4 }),
        o("villain", "Say it doesn't matter; this life she'll live", "That life is finished. In this one you'll live because I've decided it.", "*She looks at you, then nods once, small and serious.* “All right. Then I'll stop asking about her.” *She smooths her sleeve.* “...She was lucky, I think. The other me.”", "He won't give me the old life. Only this one. Maybe that's what keeping someone means.", { trust: 2, awe: 2 })
      )
    ),
    ev(
      "linyue",
      "brother",
      "spared_lin_feng",
      "A Brother Who Grew Old",
      "Lin Yue now leaves a second cup of tea out on rainy nights. She says it's for nobody. It is for a brother she remembers growing old.",
      st(
        "*Lin Yue arrives with red eyes and a pressed flower she cannot explain.* “I dreamed of Feng-ge. Not the ring, not the anger. Grey at the temples, Senior Brother. Teaching some loud boy to hold a sword.” *She turns the flower over.* “He was alive. In the dream you'd beaten him and given his sword back. Hilt-first.”",
        o("noble", "Tell her it was true: you spared him", "It was true. I beat him cleanly and gave him back his pride, and he lived.", "*She presses the flower to her lips, shaking.* “He lived.” *She breathes.* “Then it can happen. It isn't only in dreams. It happened.”", "Feng-ge with grey hair. I want it so badly I can taste it like medicine.", { affection: 3, trust: 3, righteous: 1 }),
        o("charm", "Say he was insufferable as an old man", "He was. Insufferable, too. He lectured my disciples about humility.", "*She laughs so hard she has to sit down.* “Feng-ge? Humility?” *She wipes her eyes.* “Oh, that's how I know it's real. Heaven would never write that.”", "Only the truth would be that funny. Heaven has no sense of humour.", { affection: 4 })
      ),
      st(
        "*Her laughter fades.* “But this time the ring is still whispering to him. This time nothing's decided.” *She grips your sleeve.* “Will you do it again? Will you give him back?”",
        o("noble", "Promise to try, if he lets you", "If he gives me the chance, I'll hand his sword back again. I promise.", "*She bows so deeply her forehead touches your sleeve.* “Then I'll make sure he gives you the chance. I'll talk to him. I'll scold him. I'm good at that now.”", "He promised. Not for the Script. For me.", { affection: 3, trust: 3, righteous: 1 }, { setFlag: "linyue_echo_promise_brother" }),
        o("villain", "Say this life may need something else", "This life may need something different. I won't promise what I can't see yet.", "*She lets go slowly.* “That's honest.” *Her voice cracks once.* “I hate it. But it's honest. Promise me only that you'll remember the grey hair.”", "He won't lie to me even to comfort me. That's the cruellest kindness I know.", { trust: 2, awe: 2 })
      ),
      st(
        "*She leaves the second cup by the window and sits with you a while, listening to the rain.* “Do you think he remembers too? Somewhere under all that gold?”",
        o("noble", "Perhaps. The ring can't reach everything", "Perhaps. Old Elder Mo can whisper a great deal, but not over a brother's heart.", "*She smiles at the rain.* “Then I'll leave the cup out. In case.”", "In case. That's what hope is, really. A cup left out in case.", { affection: 2, trust: 1 }),
        o("intimate", "Say you only need one Lin to remember", "I only need one Lin to remember me. She's sitting right here.", "*She ducks her head, smiling into her own sleeve.* “That's... a terrible thing to say on a sad night.” *She leans against your shoulder anyway.*", "One Lin. Me. I'll remember for both of us.", { affection: 3 })
      )
    ),
    e2(
      "linyue",
      "The Count That Stopped",
      "Lin Yue has decided she will not count to the end again. She has also decided you are going to let her take your pulse every single morning, and you do.",
      st(
        "*Late, in the sickroom. Lin Yue sits with her hands in her lap, very still, which is how you know something is wrong.* “I remembered the end tonight. You lay down by the great wheel. I held your wrist and I counted.” *Her voice is steady and very quiet.* “I counted until there was nothing to count. Then I kept counting anyway.”",
        o("noble", "Tell her you're sorry you left her counting", "I'm sorry. I left you counting in an empty room.", "*She shakes her head fiercely.* “Don't. You didn't leave. You... went on ahead. Healers know the difference.” *Her chin trembles.* “Mostly.”", "He apologised. Last time he couldn't, he'd already gone. This is better. This is so much better.", { affection: 3, trust: 3 }),
        o("intimate", "Give her your wrist now and let her count", "*You lay your wrist in her palm.* Count now. It's still here.", "*She counts aloud, all the way to sixty, and then once more to be sure.* “Seventy-two.” *She laughs, wet and fierce.* “Strong. Stubborn. Yours.”", "I counted and it kept going. I'll never get tired of that number.", { affection: 4, trust: 1 }),
        o("villain", "Say death is only a door you know well", "It was a door, Lin Yue. I know that door very well. I came back through it.", "*She stares at you.* “You say it like you hold the key.” *A shaky breath.* “...Don't ever make me count at it again without telling me first.”", "He talks about death like a room in his house. I'll have to learn that house.", { trust: 2, awe: 3, corruption: 1 })
      ),
      st(
        "*She draws a breath.* “Before you lay down, you said something. ‘Find me before the torches.’ I didn't understand.” *She looks at you, and suddenly she does.* “The rain. The gate. The three boys laughing. You meant this. You meant me.”",
        o("noble", "[Sheltered her again] I came sooner this time", "I found you before the torches reached you. I kept my word.", "*She covers her mouth with both hands.* “You did. You were already at the gate. You were waiting.” *She is crying and smiling at once.* “Of course you were.”", "He came early. For me. Across a whole death.", { affection: 4, trust: 3 }, { req: { flag: "lin_yue_sheltered" } }),
        o("charm", "Say you'd find her through any rain", "I'd find you through any rain in the Nine Provinces. You're terrible at hiding.", "*She laughs through her tears.* “I'm an excellent hider. I just... wanted to be found. Twice.”", "He'd find me. He did. I'll stop hiding so he doesn't have to look so hard.", { affection: 3 }),
        o("villain", "Say you made sure of it, whatever it cost", "I made sure of it. Whatever it cost the Script.", "*She goes quiet, then nods.* “Then I'm in your debt in two lives.” *A tiny, fierce smile.* “Healers always collect.”", "Whatever it cost. I won't ask what. Not tonight.", { trust: 2, awe: 2 })
      ),
      st(
        "*Lin Yue reaches out and, for the first time, holds your hand rather than your wrist.* “Then make me a new promise, {name}. Not 'find me'. Something for after.”",
        o("noble", "Promise she'll never count alone again", "You will never count alone again. Whatever happens, I'll say goodbye first.", "*She squeezes your hand hard enough to hurt.* “That's the right promise. That's the one I needed.” *She doesn't let go.*", "Not alone. Not again. I believe him the way I believe in a clean wound healing.", { affection: 4, trust: 3 }),
        o("intimate", "Promise to grow old enough to annoy her", "I promise to grow old enough that you'll complain about me.", "*She laughs, leaning her forehead against your shoulder.* “You don't grow old. In the dream you never did. Old eyes, twenty-year-old face, the whole way through.” *Muffled:* “...I'll complain anyway. Promise accepted.”", "He'll stay. Long enough to be a nuisance. I'll hold him to every year.", { affection: 4 })
      )
    ),
  ],

  // ----------------------------------------------------------------- SU TANG
  sutang: [
    e1(
      "sutang",
      "Gossip From Nowhere",
      "Su Tang has stopped telling people where she heard things about you. She has started pouring your tea before you ask, exactly how you like it.",
      st(
        "*Su Tang sets down your tea, and then freezes.* “One leaf of osmanthus, steeped twice, the first pour thrown out because you think it's bitter.” *She stares at the cup.* “You didn't tell me that. Nobody told me that. I know everything everybody tells me, and nobody told me that.”",
        o("noble", "Tell her she learned it in another life", "You learned it in another life, Su Tang. You poured for me for years.", "*She sits down on the tea chest, hard.* “Years.” *Very short and flat:* “All right. All right. I'm not mad. I'm a maid with a past life. That's worth at least four cups of tea in gossip.”", "Another life. And I was still pouring for him. Of course I was. I'd never leave a good customer.", { affection: 2, trust: 3 }),
        o("charm", "Ask what else she knows that nobody told her", "What else do you know about me that nobody told you?", "*Her eyes go wide and bright.* “Oh, everything. You hum when you scheme, you hate the third step on the north stair, and you sleep on the left.” *She claps a hand over her mouth.* “I did not say that last one. You didn't hear it from me.”", "How do I know which side he sleeps on? I'm going to die of curiosity before I die of anything else.", { affection: 3, awe: 1 }),
        o("villain", "Tell her someone has been spying for her", "Someone in this sect has been talking out of turn, then.", "*She narrows her eyes.* “Nobody talks about you. I've checked. I checked twice.” *She taps the cup.* “This isn't gossip, Sect Master. This is something else, and I don't like not knowing the price.”", "He's trying to make it ordinary. It isn't. I can smell an unpaid bill.", { trust: -1, awe: 2 })
      ),
      st(
        "*She lowers her voice to the tone she uses for the very best rumours.* “Between you and me, I've been dreaming of a court. Little tables, little cups, everybody whispering and me in the middle. And you at the head of it, laughing at something I said.” *Her ribbon stops twirling.* “I never make you laugh. I've tried.”",
        o("noble", "You made me laugh every day, there", "You made me laugh every day in that court. You were the only one who could.", "*She blinks rapidly.* “Every day.” *Fast, bright, breaking:* “Well, I'll have to work on my material, won't I, if I've got a reputation to live up to.”", "Every day. I was the one who made him laugh. I'm going to cry into the kettle.", { affection: 3, trust: 2 }),
        o("charm", "Try a joke now and see if it still works", "Tell me one now. Let's see if the old magic holds.", "*She thinks, then leans in.* “Azure Peak's elders bought a spirit horse that only walks backwards. They call it 'progress'.” *You laugh before you mean to, and she looks as if you've handed her a crown.*", "He laughed. He laughed! The dream was right!", { affection: 4 })
      ),
      st(
        "*She refills your cup though it's full.* “If I was there, and Little Mushroom was there... were we happy? Tell me straight. I'll know if you dress it up.”",
        o("noble", "Yes. You both were", "Yes. You and Lin Yue both. The happiest people on the mountain.", "*Short and flat, the serious voice:* “Good.” *Then the chatter comes back like a flood.* “Then I'll do it all again, only faster, because I already know the good parts.”", "Happy. He didn't dress it up. Su Tang doesn't sell that one. Ever.", { affection: 3, trust: 2 }),
        o("villain", "Say happiness was the price of loyalty", "You were happy because you were loyal. That part hasn't changed.", "*She studies you.* “That's a contract, not an answer.” *A slow grin.* “Fine. I'm loyal. I'll collect the happy later.”", "He bargains even with memories. I'll out-bargain him. I'm a tea girl, I was born haggling.", { trust: 1, awe: 2, corruption: 1 })
      )
    ),
    e2(
      "sutang",
      "The Cup Poured Every Morning",
      "Every morning a cup of tea now waits at your seat before you wake. Su Tang denies all knowledge, very loudly, to anyone who asks.",
      st(
        "*Su Tang does not chatter tonight. She sets two cups on the table and fills only one.* “I remembered the end. You went somewhere I couldn't follow, and I kept your court running. For a year I poured your cup every morning.” *Flat and quiet:* “Nobody drank it. I poured it anyway. It went cold every time.”",
        o("noble", "Thank her for keeping the court alive", "Thank you. You held everything together when I couldn't.", "*She nods once, sharp.* “Somebody had to. The others were all weeping and plotting.” *Her lip wobbles.* “I was weeping too. But I did it while pouring.”", "He thanked me. Last time there was nobody to thank me.", { affection: 3, trust: 3 }),
        o("intimate", "Drink the second cup now", "*You fill the empty cup and drink it.* There. That one's paid.", "*She stares, then laughs, and it cracks halfway.* “That's a year of cups, Sect Master. You owe me three hundred and sixty-four more.” *She sniffs.* “Interest compounds.”", "He drank it. He drank it warm. I'm keeping a tally, and I'm going to collect every one.", { affection: 4 }),
        o("villain", "Say she should have sold the court", "You should have sold every secret in that court and lived like an empress.", "*She glares.* “Some secrets aren't for sale. You taught me that. Rude of you to forget.”", "He tests me even now. Good. I passed last time. I'll pass again.", { trust: 2, awe: 1 })
      ),
      st(
        "*She turns her cup in her hands.* “Before you went, you told me something. You said: 'Pour me the first cup next time, and I'll know it's you.'” *She looks up.* “Did I? This time? At the gate, with the ladle?”",
        o("noble", "You did. I knew you at once", "You did. Ladle like a sword, threatening me for Lin Yue. I knew you at once.", "*She covers her face.* “I threatened you with a ladle. In both lives?” *Muffled:* “Of course I did. Consistency is a virtue.”", "He knew me. Through the ladle and everything.", { affection: 3, trust: 2 }),
        o("charm", "You threatened me before you poured anything", "You threatened me first and poured second. I'm still deciding if it counts.", "*She huffs.* “It counts. A threat is just tea that hasn't boiled yet.” *She pours your cup to the brim to make the point.*", "It counts. I'm deciding it counts.", { affection: 3 })
      ),
      st(
        "*She slides the full cup toward you.* “So. Next time. If there's a next time. What do I pour?”",
        o("noble", "Promise there won't need to be a next time", "I'd rather there wasn't a next time. I'd rather stay for this one.", "*The teapot stops mid-pour.* “Then stay.” *Short. Flat. Meant.* “I'll pour every morning. You drink. That's the deal.”", "That's the deal. I'll pour until my hands shake.", { affection: 4, trust: 2 }),
        o("intimate", "Tell her to pour herself a cup beside mine", "Pour two. One for me, one for you, at the same table.", "*Her ears go pink.* “A maid doesn't sit at the master's table.” *She pulls up a stool anyway.* “...Once. To see how it feels.”", "It feels like the court in the dream. Exactly like that.", { affection: 4 })
      )
    ),
  ],

  // ----------------------------------------------------------------- YE WAN'ER
  waner: [
    e1(
      "waner",
      "A Play Seen From the Wings",
      "Ye Wan'er has stopped guessing your schemes aloud. She mouths the lines along with you instead, half a breath ahead, purely to watch you smile.",
      st(
        "*Wan'er sits on your desk, swinging one bare foot, and finishes your sentence before you've begun it.* “‘...and Azure Peak will thank me for it.’ Yes, yes~” *Her smile slips a fraction.* “Darling saint, that's the strange part. I didn't guess that. I remembered it. I've seen this play before, and not from the audience.”",
        o("noble", "Tell her she watched every act last life", "You saw it from the wings, last life. Every act.", "*She is quiet for a moment, which is when she is dangerous.* “Every act.” *Then a delighted purr.* “And I came back for the revival. How very like me~”", "Another life and I still chose the front row. I have such consistent taste.", { affection: 2, trust: 3 }),
        o("charm", "Ask which scene she liked best", "And which scene did you like best?", "*She leans close, eyes glittering.* “The one where you slapped the hero's face with his own luck. Or was it the one behind the curtain?~” *Her fan taps your chin.* “I'm not telling. A critic never reveals her favourites.”", "Behind the curtain. I remember the curtain. I remember it very well.", { affection: 3, awe: 1 }),
        o("villain", "Warn her a rehearsed audience bores you", "A spectator who already knows the ending is a bore, Wan'er.", "*Her eyes narrow, pleased.* “Then rewrite it, my saint. Surprise me twice.” *Softer:* “I'll still applaud.”", "He dares me to stay interesting. He has no idea how interesting I'm going to be.", { awe: 3, corruption: 1 })
      ),
      st(
        "*She slides off the desk and circles you slowly.* “In my dream there's a balcony and a crimson curtain, and I'm watching you take a bow. Everyone else is crying.” *She tilts her head.* “I'm not. I'm the only one clapping. Why would I clap, {name}?”",
        o("noble", "Because you understood why I bowed", "Because you were the only one who understood why I was bowing.", "*Her fan stops.* “...Oh.” *Very quiet.* “That's worse than any answer you could have flattered me with.”", "He said my name back to me, without the mockery. The dream-me knew something I don't yet.", { affection: 3, trust: 2 }),
        o("charm", "Because the performance was magnificent", "Because it was a magnificent performance, and you have taste.", "*She laughs, low and genuine.* “Of course I do~ I'll have to see it again to be sure.” *She sits on your lap without asking.* “From closer.”", "Closer. Always closer. That's the only seat I want in this theatre.", { affection: 3, awe: 1 })
      ),
      st(
        "*Draped across your shoulder, she murmurs in your ear.* “So tell me, my saint. Was I only ever the audience? Or did you write me a part?”",
        o("intimate", "You were never the audience", "You were never the audience, Wan'er. You were the only one in the play I didn't script.", "*She goes very, very still against you.* “Careful~” *Barely a whisper.* “I might believe you.”", "Not scripted. The only one he didn't write. I want that more than any throne.", { affection: 4, trust: 1 }),
        o("villain", "Say she'll have to earn her part again", "This is a new production. You'll have to audition again.", "*She smiles slowly, a predator's smile.* “Oh, I'll audition, darling. I'll steal the whole play.”", "Audition. I'll burn the stage down and make him ask me to rebuild it.", { awe: 3, corruption: 1 })
      )
    ),
    e2(
      "waner",
      "Encore",
      "Ye Wan'er has stopped calling the end of anything a curtain call. She says ‘intermission’ now, firmly, and gives you a look that dares you to argue.",
      st(
        "*No ~ in her voice tonight.* “I remember the last act. You walked into that great turning wheel like a man going to an appointment. Everyone wept. I applauded, because it was perfect.” *She does not look at you.* “Then the theatre emptied, and I sat in it alone for a very long time.”",
        o("noble", "Apologise for leaving her in the empty house", "I'm sorry I left you in an empty theatre.", "*Her fan snaps shut.* “Don't apologise. It was a masterpiece.” *A long breath.* “...Apologise again, slower. I want to remember this one.”", "He apologised. The great villain apologised to his critic. Let me live in this.", { affection: 3, trust: 3 }),
        o("charm", "Say the applause was the only sound you heard", "Yours was the only applause I heard. It carried me through.", "*She laughs, and it trembles.* “Flatterer.” *She takes your hand and doesn't let go.* “Did it really?”", "He heard me. Across the dark. I'll clap louder next time.", { affection: 4 }),
        o("villain", "Say a good play needs a final bow", "Every good play needs a final bow. You knew that better than anyone.", "*Cold amusement, and something under it.* “I did. I hated knowing it.” *She looks at you at last.* “Don't write that ending again without my approval.”", "He'd do it again. Of course he would. Then I'll be in the wings with a knife for the curtain rope.", { trust: 1, awe: 2 })
      ),
      st(
        "*She turns your hand over in hers.* “Before you went, you whispered something. I've been trying to remember it all week.” *Her eyes narrow.* “‘Next time I'll write you onstage.’ Was that it? Because if it was, I'm still standing in the wings.”",
        o("noble", "[Framed Lin Feng] You were onstage for that one", "You were onstage for the talisman scene. You held the sleeve.", "*She bursts out laughing.* “I did! I did, and the hero never saw my hands.” *She kisses your knuckles.* “Promise kept, then. Barely.”", "He wrote me in. I didn't even notice I'd stepped onto the stage.", { affection: 3, awe: 2 }, { req: { flag: "framed_lin_feng" } }),
        o("intimate", "Then step out of the wings now", "Then step out of the wings. The stage is yours.", "*She rises, slow and deliberate, and sits in your chair instead of your lap.* “Mine.” *Delighted:* “Oh, I like the view from here.”", "He gave me his chair. That's a better line than any he's ever written.", { affection: 4, awe: 1 })
      ),
      st(
        "*She leans in until her forehead touches yours.* “No more final acts without me, {name}. Say it.”",
        o("intimate", "No more final acts without you", "No more final acts without you.", "*She closes her eyes.* “Good.” *The ~ comes back, soft:* “Then I'll let you have as many intermissions as you like~” *She brushes your lips with hers, barely, the way you'd mark a page to come back to, and leaves the lamp burning.* “Not tonight. In this life you haven't even seen my second act.”", "Intermission. Only ever intermission now. And this life gets its own first night. I won't spend it on a memory.", { affection: 4, trust: 2 }),
        o("villain", "Say she'll be written into the finale itself", "You won't be watching the finale. You'll be in it, beside me.", "*Her smile is very sharp and very happy.* “Beside you.” *She purrs.* “Then Heaven had better buy a bigger theatre.”", "In the finale. Beside him. Let Heaven weep in the cheap seats.", { affection: 3, awe: 2, corruption: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- SU QINGXUE
  qingxue: [
    e1(
      "qingxue",
      "The Angle Already Learned",
      "Su Qingxue has added a page to her inspection notebook titled ‘Irregularities: Personal’. It contains one entry. It is your name.",
      st(
        "*Frost on the arena flagstones. Su Qingxue finishes a form and stops, sword raised, with her wrist at a precise and unusual angle.* “Sect Master {surname}. Point one: no one at Azure Peak teaches this angle. Point two: I have never seen it. Point three:” *Her voice tightens.* “My sword went there on its own, and then it looked at you.”",
        o("noble", "Tell her you taught her that angle once", "I taught you that angle. In another life, on this arena, in the snow.", "*She lowers the sword very slowly.* “Another life.” *She lets the point of her sword rest on the flagstone, which Azure Peak forbids.* “That is not in any treatise I have read.” *Quieter:* “It is also the only explanation that fits.”", "He taught me. My hands believe it before I do. That is unacceptable. And it is warm.", { affection: 2, trust: 3 }),
        o("charm", "Correct it by touch, the way she remembers", "*You step in and adjust her wrist half a finger.* There. You always drifted.", "*Her ears go scarlet.* “I do not drift.” *She holds the stance.* “...Do that again. I must memorise the angle.”", "He knew exactly where to touch. I did not tell him. I must find out how.", { affection: 3, awe: 1 }),
        o("villain", "Suggest Azure Peak's training is lacking", "Perhaps Azure Peak simply teaches you badly and your sword knows better.", "*Frost cracks under her heel.* “{fullName}.” *Then, reluctantly:* “...Point four. That is possibly correct.”", "He insulted my sect and I agreed. Something is very wrong with me today.", { awe: 3, trust: -1 })
      ),
      st(
        "*She sheathes the sword with care.* “I have dreamed of snow. A blade at your throat. Mine. And you did not move.” *She meets your eyes.* “You smiled. And I lowered the sword. I do not lower my sword, Sect Master. Explain.”",
        o("noble", "You lowered it because you chose to trust me", "You chose to trust me. It was the bravest thing I ever saw you do.", "*She looks away.* “Bravery is not lowering a sword.” *Barely audible:* “...Sometimes it may be.”", "He called it brave. Not weak. My master would have called it weak.", { affection: 3, trust: 2 }),
        o("intimate", "Ask what happened after she lowered it", "And after you lowered it, in the snow? What did you dream then?", "*Silence. Then, clipped and crimson:* “That is not relevant to the inspection.” *A pause.* “It was relevant to me.”", "I will not tell him about the kiss. He already knows. I can see it in his face.", { affection: 3, awe: 1 })
      ),
      st(
        "*She draws herself up.* “Then tell me plainly. In that life, did I serve the Script? Did I go to him, to Lin Feng?”",
        o("noble", "No. You cut the red thread yourself", "No. You cut that red thread with your own sword.", "*Her breath catches.* “With my own sword.” *She grips the hilt.* “Good. Then I will not need anyone's permission to do it again.”", "My own sword. Not his. Not Heaven's. Mine.", { affection: 3, trust: 3, righteous: 1 }),
        o("villain", "Say she came to me instead", "You came to me instead. Heaven was very annoyed.", "*Frost blooms around her boots.* “Do not be smug.” *She sheathes her sword a little too fast.* “...How annoyed?”", "Heaven was annoyed. I find I want to annoy it again.", { affection: 2, awe: 2 })
      )
    ),
    e2(
      "qingxue",
      "Two Swords at the Wheel",
      "Su Qingxue has written a new rule in her notebook in very small characters: ‘Do not let him go first.’ She has underlined it three times.",
      st(
        "*She finds you on the wall at night. No writ, no formal stance.* “I remembered the end. We fought side by side at a great wheel of light. Then you stepped into it, and I was left holding two swords.” *Her voice is controlled; her hands are not.* “Yours was the second. It was still warm.”",
        o("noble", "Tell her you left her your sword to keep", "I left you my sword because I trusted no one else to carry it.", "*She closes her eyes.* “I carried it for years. I did not use it. It felt like... theft.”", "He trusted me with it. I carried it like a corpse. I will not carry it again.", { affection: 3, trust: 3 }),
        o("intimate", "Take her shaking hands in yours", "*You take both her hands.* They're cold, Qingxue.", "*She does not pull away.* “Frost cultivators are always cold.” *A long breath.* “...They are colder when I remember that night.”", "He held my hands. They stopped shaking. That is not a technique I know.", { affection: 4 })
      ),
      st(
        "*She looks at your joined hands.* “Before you went, I said something unforgivable. I called you a coward for leaving.” *Then:* “You laughed. You said, ‘Then come and drag me back.’ I have been angry about it for an entire lifetime.”",
        o("noble", "Admit she was right to call it cowardice", "You were right. Leaving was easier than staying. That was the coward's road.", "*She stares at you.* “You... concede the point.” *Something in her face eases.* “Then I concede that I would have done it too.”", "He conceded. {fullName} conceded. I will record the date.", { affection: 3, trust: 3 }),
        o("charm", "Say she did drag me back: here I am", "You did drag me back. Here I am.", "*Her mouth twitches.* “I did not do anything.” *Then, very softly:* “...I would have. I want you to know I would have.”", "He says I brought him back. Absurd. I want it to be true so badly.", { affection: 4 })
      ),
      st(
        "*She lets go and draws her sword, laying it flat across both palms, the way she first came to your door.* “Then I make you an inspection finding, {name}. Point one: you will not go first again.”",
        o("noble", "Accept the finding", "The finding is accepted. I won't go first again.", "*She sheathes the blade with a click.* “Good. Point two:” *She pauses, crimson.* “...Point two is classified. I will tell you later.”", "Point two is that I love him. I will tell him in my own time.", { affection: 4, trust: 3 }),
        o("intimate", "Ask for point two", "And point two?", "*She steps close, very close, quick as a sword-draw, and stops a breath away.* “Point two is: not yet.” *She turns on her heel and walks off, ears burning.*", "I nearly said it without words. Next time I will say it properly, in this life, numbered.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- LU CHEN
  luchen: [
    e1(
      "luchen",
      "A Salute Before Meeting",
      "Lu Chen salutes the gate lions, the cook and the goose as always. He salutes you differently now, with a pause after, as if waiting for an answer he once got.",
      st(
        "*Lu Chen bursts into the courtyard red-faced.* “Big Brother {surname}! I have to confess something shameful! When I knelt at the gate, I said ‘Big Brother’ before you told me your name!” *He stands rigid.* “I've never called anyone that! It just came out! Master always said a sword that moves on its own is a cursed sword!”",
        o("noble", "Tell him he called me that for years once", "You called me that for years, in another life. Your mouth just remembered first.", "*His jaw drops.* “Another... life?” *He thinks hard, frowning.* “Then I was your sworn brother then too?” *He beams.* “I knew it! I knew I'd picked right!”", "Another life and I still picked him. Master, did you see? I was right twice!", { affection: 3, trust: 3 }),
        o("charm", "Say it suits him, whatever the reason", "It suits you, Chen. Keep saying it.", "*He salutes so hard he staggers.* “Yes, Big Brother! I'll say it every day!” *He pauses.* “...I already do, don't I.”", "He called me Chen. Just Chen. Like he'd done it a thousand times.", { affection: 4 }),
        o("villain", "Warn him the Script plants words in mouths", "Be careful. The Script likes to put words in people's mouths.", "*He goes pale and formal.* “Then... then I will check every word against my heart, Senior.” *Stiffly:* “This one was true. I checked.”", "Big Brother warned me against myself. He must have a reason. He always has a reason.", { trust: 1, awe: 2 })
      ),
      st(
        "*He sits on the step, suddenly quiet for him.* “I keep dreaming of a duel. I'm fighting a man with your face, and the whole world is cheering for me to win.” *His knuckles whiten.* “But I drop my sword. On purpose. And then I'm kneeling beside you, and we're both laughing.”",
        o("noble", "Tell him he refused the role Heaven wrote", "Heaven wrote you to turn on me. You dropped your sword instead.", "*He stares at his own hands.* “I refused Heaven?” *Slowly, then fiercely:* “Good! Master always said a true oath outranks any decree!”", "I refused Heaven for Big Brother. I'd do it again. I'll do it again.", { affection: 3, trust: 3, righteous: 1 }),
        o("villain", "Say this time he may not get the choice", "This time the Script may push harder. Will you still drop it?", "*He stands and lays his sword flat before you, as at the gate.* “Then take it now, Big Brother. Then there's nothing to drop.”", "If my sword can betray him, he can hold it. That's simple. Simple is good.", { trust: 2, awe: 2 })
      ),
      st(
        "*He picks up his sword and grins.* “So. Are we still brothers? Or do I have to swear again?”",
        o("noble", "Swear again. I'd like to hear it twice", "Swear again. I'd like to hear it twice.", "*He kneels and booms the whole oath, every word, so loudly the outer disciples come running.* “...Not born on the same day, but we'll die on the same one!” *He looks up, beaming.* “Did I get it right?”", "I didn't even have to think. The words were waiting. They were mine already.", { affection: 4, trust: 2 }),
        o("charm", "Say once was loud enough for two lives", "Once was loud enough for two lifetimes, Chen.", "*He laughs, embarrassed and delighted.* “Master always said I had a voice for battlefields!”", "Big Brother remembers how loud I am. That's a kind of being remembered too.", { affection: 3 })
      )
    ),
    ev(
      "luchen",
      "talisman",
      "framed_lin_feng",
      "The Question He Already Asked",
      "Lu Chen has not asked about the talisman in this life. He has decided he already knows the answer, and that he can live with it.",
      st(
        "*Lu Chen is unusually quiet at the training post.* “Big Brother. I dreamed I asked you something hard. About a talisman in a genius's sleeve.” *He grips the hilt, then lets go.* “I asked if you put it there. And you told me. I remember your face. I don't remember the words.”",
        o("noble", "Tell him the truth: yes, you did", "I put it there. The Script meant it for my sleeve. I moved it to his.", "*A long silence.* “...That's what you said last time. I remember now.” *He nods slowly.* “And I said: then I'll make sure no one else ever needs to.”", "Same answer. Same Big Brother. Same me.", { trust: 4, affection: 1 }),
        o("villain", "Ask what he'd do if the answer were yes", "What would you do if the answer were yes?", "*He grips his sword.* “Last time? I think I was angry for a week. And then I stayed.” *He looks at you.* “I'd stay. I'd be angry. I'd stay.”", "He asks instead of answering. That means yes. I'm already staying.", { trust: 2, awe: 2 })
      ),
      st(
        "*He frowns at the post.* “Master always said a hero never lies. But Master also died in a duel he was too honest to refuse.” *He looks up.* “Maybe heroes need someone who lies for them.”",
        o("noble", "Say he should stay honest; I'll be the liar", "You stay honest, Chen. Leave the lying to me.", "*He grins, crooked.* “That's a bad deal for you.” *He salutes.* “I accept it.”", "He carries the dirt so I don't have to. That's what a big brother is.", { affection: 3, trust: 2, righteous: 1 }),
        o("villain", "Say he should learn a little deceit too", "Learn a little, Chen. Just enough to survive the honest people.", "*He scratches his head.* “I'm terrible at lying, Big Brother.” *He brightens.* “But I'm good at keeping my mouth shut! Is that the same?”", "Keeping my mouth shut for Big Brother. I can do that forever.", { trust: 2, awe: 1, corruption: 1 })
      ),
      st(
        "*He sheathes his sword.* “Whatever you do with this one, I'm not going to ask again. I asked once. That's enough for two lives.”",
        o("noble", "Thank him for his trust", "Thank you, brother.", "*He goes red and salutes the training post by accident.* “...That was for you too!”", "He thanked me. Like an equal. I'll remember that one forever.", { affection: 3, trust: 2 }),
        o("charm", "Tell him to ask whenever he likes", "Ask whenever you like. I'll always answer you.", "*He beams.* “Then I'll save it for something really important. Like who ate the last bun.”", "He'll always answer me. That's worth more than a hundred oaths.", { affection: 3 })
      )
    ),
    e2(
      "luchen",
      "The Gate He Held",
      "Lu Chen has started training the outer disciples in holding a gate against impossible odds. When they ask why, he says his big brother once needed it held, and might again.",
      st(
        "*Lu Chen arrives at dawn with his sword and a strange calm.* “Big Brother, I remember how it ended. You walked into the great wheel. Everyone else tried to stop you. I stood at the door and held it so they couldn't.” *His voice cracks.* “I held it until you were gone. Then I sat down and cried like a child.”",
        o("noble", "Thank him for holding the door", "You held the door. That was the hardest thing anyone did for me.", "*He wipes his face on his sleeve, furious.* “I didn't want to! But you asked. You never asked for anything, so I did it.”", "He never asked. Once. I gave it. I'd give it again and hate it again.", { affection: 3, trust: 3 }),
        o("intimate", "Clasp his forearm, warrior to warrior", "*You clasp his forearm.* You did your duty, brother. Better than any hero.", "*He grips back hard enough to bruise.* “Better than any hero.” *A watery laugh.* “Master would've been so proud he'd have hit me.”", "Better than any hero. Big Brother said it. It's true now.", { affection: 4, trust: 1 })
      ),
      st(
        "*He lets go.* “You said one more thing, at the door. You said: ‘Next time, don't kneel at my gate. Stand beside it.’” *He looks at the gate below.* “I knelt again. I'm sorry. I forgot.”",
        o("noble", "Tell him to stand now", "Then stand now. Beside me, not before me.", "*He straightens slowly, and for the first time doesn't salute.* “Beside you.” *He nods, very serious.* “It feels taller.”", "Beside him. Not behind, not on my knees. Beside.", { affection: 4, trust: 2 }),
        o("charm", "Say the kneeling was charming anyway", "You knelt beautifully. Twice. I'll allow it.", "*He laughs, mortified.* “I'm going to stand next time! I'm going to stand so hard!”", "Next time I'll stand. There won't be a next time if I can help it.", { affection: 3 })
      ),
      st(
        "*He draws his sword and offers it hilt-first.* “If you ever go into that wheel again, take me with you. Or at least tell me first. I don't want to hold that door alone again.”",
        o("noble", "Promise he'll walk in beside you", "If I go again, you'll walk in beside me. I promise.", "*He takes the sword back and grins through tears.* “Same day, Big Brother. Like the oath says.”", "Same day. It's not a figure of speech any more.", { affection: 4, trust: 3 }),
        o("villain", "Say some doors only one man can walk", "Some doors only one man can walk through, Chen.", "*His face falls, then sets.* “Then I'll hold it again. But I'll be angry about it the whole time.”", "He won't promise. Fine. I'll be there anyway. He can't stop a brother from standing at a door.", { trust: 2, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- HAN FENG
  hanfeng: [
    e1(
      "hanfeng",
      "Commander's Eyes",
      "Han Feng still calls you ‘kid’ in public. When it's just the two of you, he slips, and you both pretend not to notice.",
      st(
        "*Han Feng taps his gourd twice, and the whole courtyard goes quiet.* “Kid. Something's been bothering me since the chicken. When I sat on your steps, I nearly saluted. Proper imperial guard's salute.” *He scowls at the gourd.* “I haven't saluted anyone since they broke my badge. My arm knew you. Explain that. Heh.”",
        o("noble", "Tell him he served under me last life", "You served under me in another life, old man. You called me Commander.", "*His gourd stops halfway to his mouth. Then he drinks, long.* “Commander.” *He wipes his mouth.* “Damn. That fits like an old boot.”", "Commander. My arm knew before my head. An old soldier trusts his arm.", { affection: 3, trust: 3 }),
        o("charm", "Say his arm has better judgment than his liver", "Your arm has better judgment than your liver, at least.", "*He barks a laugh.* “Everything has better judgment than my liver, kid. Heh.” *Then, quieter:* “Still. It's the arm I'm listening to.”", "The kid jokes like someone who's sat by my fire before. I know the shape of it.", { affection: 3 }),
        o("villain", "Suggest he's just homesick for orders", "Perhaps you're simply homesick for someone to give you orders.", "*His eyes sharpen.* “Careful. I left orders behind with my badge.” *A grunt.* “...Yours I might take. That's what's bothering me.”", "He's testing whether I'll bite. I won't. I'll follow. That's worse.", { awe: 2, trust: 1 })
      ),
      st(
        "*He stares into the fire.* “I dream about a sorghum field, red to the horizon. Blood in it. You're standing in the middle, and I'm at your back, and I know, the way you know rain's coming, that I'll die there and I don't mind.”",
        o("noble", "Tell him he didn't die there", "You didn't die there. You were too stubborn. You walked out carrying two men.", "*He laughs, deep and rough.* “Sounds like me. Heh.” *He nods, once, slow.* “Then I'll not die there again, Commander. Out of habit.”", "Didn't die. Carried two out. Little Bao would've liked that version.", { affection: 3, trust: 2 }),
        o("villain", "Say he'd have died if I'd ordered it", "You'd have died there if I'd asked. That's what frightens you.", "*He turns the gourd's stopper round and round in his fingers.* “Yeah.” *Rough:* “And the thing that frightens me more is you didn't ask.”", "He could've spent me and didn't. That's the only kind of commander worth dying for.", { trust: 3, awe: 2 })
      ),
      st(
        "*He offers you the gourd.* “So. Do I call you Commander now? Or do we keep pretending you're some soft young master I'm babysitting?”",
        o("charm", "Keep pretending. It's more fun", "Keep calling me kid. It's more fun watching you slip.", "*He snorts.* “Fine, kid. Heh.” *He drinks.* “...Commander.” *He winces.* “Damn it.”", "Slipped already. The arm wins every time.", { affection: 4 }),
        o("noble", "Call me what feels true", "Call me whatever feels true when you say it.", "*He drinks, then hands it back.* “Commander, then. Only when it matters. The rest of the time you're a kid who can't hold his wine.”", "Only when it matters. Then I'll mean it every time.", { affection: 3, trust: 3 })
      )
    ),
    e2(
      "hanfeng",
      "The Last Drink at the Gate",
      "There is a second wine cup on Han Feng's windowsill now, always full. He says it's for whoever needs it. You both know who it's for.",
      st(
        "*Han Feng finds you on the wall with two cups and no jokes.* “Remembered the end, Commander. You came to the gate before you went into that wheel. Asked me to drink with you. One cup.” *He pours.* “I said ‘one's for funerals’. You said ‘then pour two’.”",
        o("noble", "Drink the second cup now", "Then pour two. This isn't a funeral.", "*He pours, and his hand isn't steady.* “Not a funeral.” *He drinks.* “...Good. I'm too old to bury another commander.”", "Two cups. Not a funeral. I'll take that trade every night.", { affection: 3, trust: 3 }),
        o("intimate", "Thank him for staying behind", "You stayed behind to hold everything together. Thank you, brother.", "*He looks at you sharply.* “Brother.” *Then he looks away, jaw working.* “...Heh. Took you two lives to say that.”", "Brother. Not kid. Not Commander. Brother.", { affection: 4, trust: 2 })
      ),
      st(
        "*His thumb finds the guard token at his belt.* “You told me: ‘Look after the young ones.’ I did. I taught that loud boy Lu Chen to hold a line, and I drank to you every night until I stopped counting.” *Rough:* “Did any of it reach you? Wherever you went?”",
        o("noble", "Every cup. I felt every one", "Every cup reached me, old man. Every single one.", "*He laughs, wet and short.* “Liar.” *He drinks.* “...Kind liar. I'll take it.”", "He says it reached him. I'll believe it. A soldier believes what keeps him upright.", { affection: 3 }),
        o("villain", "Say you came back for the wine alone", "I came back because nobody else pours like you.", "*He wheezes.* “That's the worst reason I've ever heard. Heh.” *He refills your cup.* “Best one too.”", "Came back for the wine. Ridiculous. I'll keep the wine flowing then.", { affection: 3, awe: 1 })
      ),
      st(
        "*He corks the gourd.* “Next time you go, Commander, and I know you will, you're the type... you tell me first. I'll be at the gate. Two cups.”",
        o("noble", "Promise: two cups, every time", "Two cups, every time. You have my word.", "*He salutes. Properly, imperial guard's salute, for the first time in twenty years.* “Then I'll keep the gourd full.”", "Saluted. Finally. The arm was right all along.", { affection: 4, trust: 3 }),
        o("charm", "Say next time he's coming with you", "Next time, bring the gourd. You're coming with me.", "*He laughs until he coughs.* “Into the wheel? With wine?” *He wipes his eyes.* “...Yeah. Yeah, all right.”", "Into the wheel with wine. That's the best death plan anyone's ever offered me.", { affection: 4 })
      )
    ),
  ],

  // ----------------------------------------------------------------- YUN XI (sovereign)
  yunxi: [
    e1(
      "yunxi",
      "Mist That Knows Your Shape",
      "Fairy Yun Xi's mist has stopped testing you. It simply settles around your shoulders whenever you visit, the way a cat settles in a favourite lap.",
      st(
        "*On the lotus terraces, Yun Xi's mist drifts toward you and stops, curling into the shape of your shoulders as though it has a habit there.* “How curious, Young Master.” *She does not look up from her broom.* “My mist is a hundred and twenty years old and has never once been familiar with anyone. It seems to have made an exception for you. It did so before I did.”",
        o("noble", "Tell her it remembers another life", "It remembers another life, Fairy. One where you let it rest on me often.", "*The temperature drops one degree, then rises two.* “Another life.” *She sets the broom aside.* “I have lived long enough to distrust that phrase. I find I do not distrust it from you.”", "My mist remembers him. My mist has better memory than I do, apparently, and worse manners.", { affection: 2, trust: 3 }),
        o("charm", "Say it simply has excellent taste", "Perhaps your mist simply has excellent taste.", "*A faint, ironic smile.* “Or poor judgement. It is very young.” *The mist settles closer, unrepentant.* “...It does not seem to care which.”", "He flirts with my mist. And my mist answers. Shameless thing.", { affection: 3 }),
        o("villain", "Read her aloud as she asked, and more", "You asked me to read you. You've been dreaming of me, Yun Xi.", "*The mist about her sleeves stops drifting.* “That is an impertinent reading.” *A pause.* “...It is also correct. I dislike that more.”", "He read the dream right off my face. A hundred and twenty years and I am a scroll to him.", { awe: 3, trust: 1 })
      ),
      st(
        "*She pours tea without being asked.* “Then I will tell you the dream, since you have read its cover. A bath pavilion full of mist. You, sitting at its edge, telling me about a world older than Azure Mist, as if you had walked in it. And me...” *She sets the cup down precisely.* “Listening. Unhurried. Content. I am not often content, Sect Master.”",
        o("noble", "Tell her she was content, and so was I", "You were content. So was I. It was the quietest year I've had in longer than you'd believe.", "*She looks at the teacup a long while.* “Longer than I would believe.” *Softly:* “And one quiet year. That is a terrible ratio. Someone should improve it.”", "He has had one quiet year in longer than I would believe, and it was with me. I find that I want to give him another.", { affection: 3, trust: 2 }),
        o("intimate", "Ask if she remembers how the dream ended", "And how does the dream end, Yun Xi?", "*Her mist goes pale pink at the edges.* “It ends with the mist too thick to see through.” *Calmly, devastatingly:* “I find that I do not need to see.”", "I told him. My mist told him first. Traitorous, lovely mist.", { affection: 4, awe: 1 })
      ),
      st(
        "*She sips.* “And Little Yue's brother? In this other life of yours. Did the red thread take me to the boy?”",
        o("noble", "No. You chose, and you chose freely", "No. You chose freely. No thread chose for you.", "*The mist warms around you.* “Then the dream is not Heaven's.” *She lets out a long breath.* “Good. I would hate to owe it something so lovely.”", "Mine. The dream is mine. Not the Script's. I may keep it.", { affection: 3, trust: 3, righteous: 1 }),
        o("charm", "Say you outbid the boy shamelessly", "I outbid the boy. Shamelessly. You were very amused.", "*A small laugh, like water over stone.* “I suspect I still am.” *She refills your cup.* “Drink it while it is hot, Young Master. Amusement keeps. Tea does not.”", "Outbid. As if I were for sale. ...I would have been amused. I am amused.", { affection: 3 })
      )
    ),
    e2(
      "yunxi",
      "The Guardian Who Waited",
      "Fairy Yun Xi has begun keeping a small calendar in her mist: one bead for each day you are away. She says it is a meditation aid. It is not.",
      st(
        "*Yun Xi meets you at the edge of the terraces, and for once she does not hide her face.* “I remembered the end. I stood on these terraces and watched a column of light rise over Cloudpeak. I knew it was you leaving.” *Her voice is perfectly even.* “I had sworn to guard you. I could not guard you from that.”",
        o("noble", "Tell her she guarded me to the very last", "You guarded me to the last. Your mist was around me when I went.", "*Her eyes close.* “Was it.” *A long silence.* “...Then it went with you, a little. That is why it knew you. It had been there.”", "Part of my mist went into the wheel with him. It came back. It came back to find him.", { affection: 4, trust: 2 }),
        o("intimate", "Step into her mist and hold her", "*You step into her mist and draw her close.* I'm here now.", "*She stiffens, then, very slowly, leans in.* “You are.” *Barely a whisper:* “Stay a moment. Do not speak.”", "A hundred and twenty years and I have never asked anyone to stay. I asked.", { affection: 4 })
      ),
      st(
        "*Her mist curls around both of you.* “You promised me something, before. You said I would not wait a hundred years again.” *Faint irony.* “I am very good at waiting a hundred years, {name}. I am bad at waiting less. Less is unbearable.”",
        o("noble", "Promise she will not wait at all", "Then you won't wait at all. I'll come to you first, every time.", "*She opens her eyes.* “That is an unreasonable promise.” *Softly:* “I accept it.”", "He called himself unreasonable for me. I will make him keep it.", { affection: 4, trust: 3 }),
        o("charm", "Say less is how you know it matters", "Less is how you know it matters, Fairy.", "*She lets the mist settle about her before she answers.* “That is a young man's wisdom.” *A faint smile.* “From a very old young man. I will allow it.”", "Less waiting is how I know it matters. He is right. I hate that he is right.", { affection: 3 })
      ),
      st(
        "*She lays one cool hand over your heart.* “Then hear my vow again, since the Wheel took it from you. The Guardian of Azure Mist guards one thing above her valley.”",
        o("noble", "Hear her vow in silence", "*You say nothing and let her finish.*", "*She finishes it, word for word, in the voice of the dream.* “...and that thing is you.” *Her mist glows.* “There. Now it has been said twice. Heaven may try to erase it a third time.”", "Twice. Let Heaven count.", { affection: 4, trust: 3 }),
        o("intimate", "Vow something back to her", "Then hear mine. Wherever I go, I come back to Azure Mist.", "*The mist around you goes warm and rose-gold.* “That is not a guardian's vow.” *She leans in until her brow rests against yours, slow and certain as water finding stone, and goes no further.* “It is a better one.” *Very low:* “The last time, I kissed you here. In this life no one has kissed me yet. I should like that to be decided in this life, too.”", "He vowed back. No one vows back to the guardian. I wanted the old kiss so badly. I want the new one more.", { affection: 4, trust: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- SHEN LIAN
  shenlian: [
    e1(
      "shenlian",
      "A Chart Already Drawn",
      "Shen Lian has started a medical chart for you labelled ‘Second Edition’. She refuses to say where the first edition is.",
      st(
        "*Shen Lian slides two warm fingers under your collar, then stops dead.* “Child. There's a scar here, on the left. A thin one, from a tribulation spark.” *She frowns.* “There is no scar here. I'm touching smooth skin. And yet my fingers went exactly where it should be, and they're very cross that it's missing.”",
        o("noble", "Tell her she treated that scar last life", "You treated that scar in another life. It hasn't happened yet in this one.", "*She leaves her fingers where they are, rather longer than medicine requires.* “Another life.” *Dryly:* “Well. That explains why I'm so attached to a patch of skin.”", "I've touched him before. My fingers are certain. My fingers are never wrong.", { affection: 3, trust: 2 }),
        o("charm", "Suggest she keep checking until she finds it", "Perhaps you should keep looking until you find it.", "*A slow, scandalous smile.* “Medically interesting.” *Her fingers move half a finger lower.* “A thorough examination it is, little Sovereign.”", "He invited it. He always invites it. I remember that too.", { affection: 4, awe: 1 }),
        o("villain", "Warn her: when the scar comes, she'll know why", "When that scar comes, you'll know exactly what caused it. Be ready.", "*She withdraws her hand slowly, serious now.* “You speak like a man reading a prognosis.” *Two fingers drum on her knee.* “I'll stock tribulation salve. Lots of it.”", "He knows what's coming to his own body. I'll be the one who mends it. Again, apparently.", { trust: 2, awe: 2 })
      ),
      st(
        "*She leans against the furnace.* “I dream of brewing at midnight. Twin cauldrons. Your hands on one, mine on the other, the heat rising between them.” *Deadpan:* “I wake up very warm. Professionally, that's concerning.”",
        o("intimate", "Say the dream was not purely professional", "That dream was not purely professional, Shen Lian.", "*She laughs, low and pleased.* “Good. Professional dreams are dreadful. Mostly ledgers.” *She tilts her head.* “Tell me the pill we made.”", "He's not ashamed of it. Of me. In the Sanctuary they looked at my notes and then at me, and it was the same look.", { affection: 4 }),
        o("noble", "Tell her the elixir you two perfected", "We perfected the Twin-Heart Elixir. The one the Sanctuary called shameful.", "*Her eyes go bright and sharp.* “We perfected it.” *Softer:* “...Then it wasn't shameful. It worked.”", "It worked. The thing they exiled me for, it worked, with him.", { affection: 3, trust: 3 })
      ),
      st(
        "*She crosses her arms.* “So, child. In that life, how old did you finally admit you were?”",
        o("charm", "Never. You laughed anyway", "I never did. You took my pulse, laughed for an hour and called me ‘child’ anyway.", "*She laughs now, delighted.* “Of course I did! A hundred and forty is a child to no one but you, apparently.”", "He never told me, and he still lets me call him child. I'm keeping that.", { affection: 4 }),
        o("noble", "Tell her: older than you look", "Older than I look, Shen Lian. That's as honest as I get.", "*She blinks, then snorts.* “My fingers knew. Your pulse is too patient for a boy.” *She pats your cheek.* “Still a child to me. A very old one.”", "Older than he looks. My patient is older than every pill in every book, I'd wager. How marvellous.", { affection: 3, trust: 2 })
      )
    ),
    e2(
      "shenlian",
      "The Pill for Remembering",
      "Shen Lian is brewing something in secret in the small cauldron. When you ask, she says it is for a patient who keeps forgetting his appointments, and she glares at you.",
      st(
        "*Shen Lian is cleaning a small, blackened cauldron with unusual care.* “I remembered the end, little Sovereign. You told me you were going into the Wheel. So I stayed up three nights and brewed you a pill.” *She sets the cauldron down.* “A Lingering Dream Pill. So you'd remember. Did it work?”",
        o("noble", "It worked. Your face was the first I knew", "It worked. When I woke, yours was the first face I knew.", "*She stares at you.* “Mine.” *Then, very dry:* “Well. I'm a genius. I always said so.” *Her hands are shaking.*", "My pill worked. He came back and knew me. Every elder who called me a fraud can choke.", { affection: 4, trust: 2 }),
        o("charm", "Say it worked on her instead", "I think it worked on you instead. You remember everything.", "*She laughs, rueful.* “Typical. I brewed it with my own hands and my own sweat. Of course it took the wrong patient.”", "On me. It took on me. So I'd find him. Maybe it took exactly the right patient.", { affection: 3, awe: 1 })
      ),
      st(
        "*She sets the cloth down.* “You took the pill from my fingers, and you said: ‘When I come back, brew me something that isn't for leaving.’” *She looks at you, uncharacteristically unsure.* “I've been trying for weeks. I don't know what that pill is.”",
        o("intimate", "Say it isn't a pill. It's the brewing together", "It isn't a pill. It's you and me at the twin cauldron, at midnight.", "*Her eyes go soft.* “That's not alchemy, child.” *A slow smile.* “That's a prescription. I'll fill it nightly.”", "Not a pill. Him. Me. Midnight. I can do that.", { affection: 4 }),
        o("noble", "Say she'll find it; she's the best there is", "You'll find it. You're the finest alchemist in the Nine Provinces.", "*She snorts.* “Flattery won't open my meridians.” *A pause.* “...It might help.”", "Finest in the Nine Provinces. He's said it twice in two lives. I'll start believing it.", { affection: 3, trust: 2 })
      ),
      st(
        "*She steps close, two warm fingers resting at your collar.* “No more pills for leaving, {name}. That's my condition.”",
        o("noble", "Agree: no more leaving pills", "Agreed. No more pills for leaving.", "*She nods sharply.* “Good. Doctor's orders.” *Her fingers stay where they are.* “Now hold still. I'm checking your heart rate.”", "Doctor's orders. He'll obey them. He always obeyed mine, the brat.", { affection: 4, trust: 2 }),
        o("intimate", "Ask what she'll brew instead", "What will you brew instead?", "*She leans in, lips near your ear.* “Something very warm.” *Then she straightens and pats your cheek.* “Not tonight, child. In this life I haven't even examined you properly, and I refuse to skip to the last stage of a formula.” *She leaves the inner door ajar, which is worse.*", "Twin cauldron. After midnight. Second edition. This time I'll brew it from the first step.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- BAI RUOXI
  ruoxi: [
    e1(
      "ruoxi",
      "Marks She Didn't Carve",
      "Bai Ruoxi has started a new tally wall. She carved the first forty-seven marks all at once, without explanation.",
      st(
        "*Bai Ruoxi plants her glaive.* “Third move. You feint left, then strike the wrist.” *She stares at you.* “I have never seen your third move. I knew it. I blocked it before you made it.” *She rolls her shoulder.* “Explain.”",
        o("noble", "We sparred a thousand times last life", "We sparred a thousand times in another life. Your body kept the count.", "*She considers this.* “A thousand.” *A nod.* “Then I have a thousand to recover.” *She lifts the glaive.* “Again.”", "A thousand bouts. Lost. My hands remember losing. I hate it. I want more.", { affection: 2, trust: 3 }),
        o("charm", "Tell her she blocked it beautifully", "You blocked it beautifully. That's what you said to me, once.", "*She stiffens.* “I do not give compliments.” *A pause.* “...I said that?” *Red to the collar.* “Must have been a long life.”", "I complimented him. In a past life. Unthinkable. Probably true.", { affection: 3, awe: 1 }),
        o("villain", "Show her a fourth move she won't know", "*You change your stance.* Then here's a move you haven't seen in any life.", "*She is flat on the sand three exchanges later, laughing for the first time.* “Again.” *Grinning up at you.* “That one I will learn.”", "New move. Lost. Laughed. I never laugh. He makes me.", { affection: 2, awe: 3 })
      ),
      st(
        "*She sits on the edge of the ring, breathing hard.* “There is a wall in my dream. Forty-seven marks. Every one is a loss to you.” *Pause.* “Then one mark, apart. Different colour.” *She frowns.* “I do not know what that one is.”",
        o("noble", "That was the day you won", "That was the day you won. One point. You were unbearable for a week.", "*Her mouth twitches.* “One point.” *She looks away.* “...Unbearable how?”", "I won once. Once. I will win again. Then I will be unbearable on purpose.", { affection: 3, trust: 2 }),
        o("intimate", "That was the day you let me wipe your throat", "That was the day you let me wipe the sweat from your throat without glaring.", "*Her hand goes to her own throat.* “...I would not allow that.” *Long silence.* “I would. Probably.”", "He touched my throat and I let him. I can feel it. I can feel it.", { affection: 4 })
      ),
      st(
        "*She stands.* “Last question. In that life. Was I strong enough?”",
        o("noble", "You held my right flank to the end", "You held my right flank to the very end. No one stronger.", "*She closes her eyes, once.* “Right flank.” *She grips her glaive.* “Good.”", "Strong enough. Right flank. I will stand there again.", { affection: 3, trust: 3 }),
        o("charm", "Strong enough to beat me once", "Strong enough to beat me. Once. Don't let it go to your head.", "*She almost smiles.* “Once is a start.” *She raises the glaive.* “Again.”", "Once is a start. That is all I ever need.", { affection: 3, awe: 1 })
      )
    ),
    e2(
      "ruoxi",
      "Right Flank, Empty",
      "Bai Ruoxi now always stands on your right. In council, at meals, on the wall. She does not explain. She does not need to.",
      st(
        "*She finds you after dark, without her glaive.* “Remembered the end.” *Short breaths.* “You went into the light. I was on your right. Then there was nothing on my left.” *Her jaw sets.* “I stood guard over an empty space for three days.”",
        o("noble", "Thank her for guarding it", "You guarded me even after I'd gone. Thank you, Ruoxi.", "*She looks at the ground.* “Habit.” *A long silence.* “...Not habit.”", "Not habit. I will never say the other word. He knows it.", { affection: 3, trust: 3 }),
        o("intimate", "Stand on her left now", "*You step to her left side.* There. Nothing empty.", "*She looks at you, then very slowly leans her shoulder against yours.* “Hold this stance.”", "His shoulder. My left. Full.", { affection: 4 })
      ),
      st(
        "*She grips your sleeve.* “Before you went. You said ‘next life, take the arena on day one.’” *Pause.* “I came in. Three exchanges. I meant to take it.”",
        o("noble", "You nearly did", "You nearly did. Closer than last time.", "*She nods, satisfied.* “Closer. Good. Next time I take it.”", "Closer. That means I am stronger than the last me. Good.", { affection: 3, trust: 2 }),
        o("charm", "You took something else instead", "You took something else on day one. My attention.", "*Silence.* *Then, gruffly:* “That is not a martial term.” *Her ears are red.* “...I accept the prize.”", "The prize for one point. Him. Again.", { affection: 4, awe: 1 })
      ),
      st(
        "*She lets go.* “No more empty flanks. If you go, I go. That is the order.”",
        o("noble", "Accept her order", "Accepted. If I go, you go.", "*She salutes with her fist to her chest.* “Right flank.” *Then, very quietly:* “...{name}.”", "His name. Said once. That was the compliment.", { affection: 4, trust: 3 }),
        o("villain", "Say she'll go only if she's strong enough", "You'll come if you're strong enough to keep up.", "*Her eyes blaze.* “Then I will be.” *She stalks off toward the arena at midnight.*", "Strong enough. He gave me a target. I will hit it.", { affection: 2, awe: 3 })
      )
    ),
  ],

  // ----------------------------------------------------------------- MING YUE
  mingyue: [
    e1(
      "mingyue",
      "A Song Never Learned",
      "Ming Yue has written the melody down at last. She refuses to name it. Su Tang says she hums it in her sleep.",
      st(
        "*Ming Yue's fingers wander across the pipa strings and find a melody that makes the lanterns sway.* *Then she stops.* “Darling. I don't know this song.” *She plucks the next note anyway.* “And you're humming the second line. Under your breath. Exactly in tune.”",
        o("noble", "You wrote it for me in another life", "You wrote it for me, in another life. I'd know it anywhere.", "*She lays the pipa across her lap, very still.* “For you.” *A slow, low laugh.* “I never write songs for anyone. I must have been badly in love, mm?”", "I wrote a song for him. A song with his whole heartbeat in it. I'd recognise that rhythm in the dark.", { affection: 3, trust: 2 }),
        o("charm", "Hum the third line too", "*You hum the third line.*", "*She closes her eyes and plays along, and the chord resolves perfectly.* “Oh, you're a low C, darling, I knew it.” *Breathless:* “Where did we learn this together?”", "We played it together. My hands remember his voice under them.", { affection: 4 }),
        o("villain", "Suggest she's hearing the Script hum", "Perhaps that's the Script, humming through you.", "*Her fingers stop on a sour note.* “No. The Script sounds like Chu Tianming. Badly tuned.” *She plucks the melody again, pure.* “This is ours.”", "Ours. I said ours. I don't say ours. Not even to Qing.", { trust: 1, awe: 2 })
      ),
      st(
        "*She leans her cheek on the pipa's neck.* “I dream of a pleasure boat on a black river, lanterns everywhere. I play and you lie with your head in my lap. Qing is there too, laughing.” *Her voice drops.* “It's the happiest I've ever sounded.”",
        o("noble", "Tell her it was real, and Qing was happy too", "It was real. Qing was there. You were both happy.", "*Her eyes shine.* “Qing too.” *Quietly, plain-spoken:* “Then I'll make sure of it again. That part matters most.”", "Qing was happy. In some other life I didn't fail her. Good.", { affection: 3, trust: 3 }),
        o("intimate", "Lay your head in her lap now", "*You lie back and rest your head in her lap.* Like this?", "*She laughs softly, plucking a chord beside your ear.* “Mm. Your heartbeat just skipped to F.” *She plays on, slow.*", "Just like the dream. Exactly like the dream. I think I'm in trouble.", { affection: 4 })
      ),
      st(
        "*She plays the last notes of the strange song.* “What's it called, darling? You must know. I'd have told you.”",
        o("charm", "‘Moon Over a Ruined Gate’", "You called it ‘Moon Over a Ruined Gate.’", "*She tastes the name.* “Mm. I'd have liked that. Ruins and moons. Very me.” *She plays it again, slower.*", "Moon Over a Ruined Gate. It suits. It suits him and it suits me.", { affection: 3 }),
        o("noble", "Say she never named it; she said names cage songs", "You never named it. You said a name would cage it.", "*She smiles slowly.* “That sounds like me.” *She plucks one note, free.* “Then let it fly.”", "Unnamed. Free. The only thing in my life I never priced.", { affection: 3, trust: 2 })
      )
    ),
    e2(
      "mingyue",
      "The Last Song on the Wall",
      "Ming Yue no longer ends a song on its final chord. She leaves the last note hanging, and looks at you, and waits for you to come back to her.",
      st(
        "*She plays alone on the wall at dusk, the strange song again, and stops before the end.* “I remembered how it ended, darling. You asked me to play while you walked into the light. I did. I played until my fingers bled.” *Plain and quiet:* “I never finished the last bar. I couldn't.”",
        o("noble", "Thank her for playing me out", "You played me out. It was the only thing that made it bearable.", "*She lays the pipa down.* “Bearable.” *A long breath.* “Then my fingers were worth it.”", "He bore it because of me. I'll bleed for that every time.", { affection: 3, trust: 3 }),
        o("intimate", "Take her hands and look at the fingertips", "*You take her hands and look at her unbroken fingertips.* Not this time.", "*She lets you hold them.* “No.” *Her voice wobbles.* “Not this time, darling.”", "He checked my fingers. Like they matter more than the music. They never did to anyone.", { affection: 4 })
      ),
      st(
        "*She picks the pipa back up.* “And Qing. After you went, she and I sat on that boat a whole night without speaking. She held me while I cried.” *Her lips curl, rueful.* “You'd asked her to. Before you went. Didn't you?”",
        o("noble", "Yes. I asked her to look after you", "Yes. I asked her to hold you. I knew you'd need it.", "*She laughs softly, wet.* “Of course. Arranging even that.” *Quietly:* “Thank you. It's the reason I didn't break.”", "He arranged for Qing to hold me. He knew what I'd need. He knew it was her.", { affection: 3, trust: 3 }),
        o("charm", "Say Qing didn't need to be asked", "Qing didn't need asking. I only told her the hour.", "*Her eyes soften.* “No. She never needs asking.” *A low chord.* “I'll tell her that, in a song.”", "Qing would have held me anyway. And he knew that too.", { affection: 3 })
      ),
      st(
        "*She sets her fingers on the final bar.* “Let me finish it, darling. For both lives. Will you listen?”",
        o("noble", "Listen to the end", "I'll listen to every note.", "*She plays the final bar for the first time, and the lanterns on the whole wall flare silver.* *She lets the last chord ring until it is gone.* “There. Finished.”", "Finished. Not an ending. A cadence. There's a difference, darling.", { affection: 4, trust: 2 }),
        o("intimate", "Ask her to leave it unfinished for now", "Leave it unfinished. We'll write another verse together.", "*She smiles, slow and radiant.* “A second verse.” *She leans toward you with the pipa still in her arms, close enough that the strings hum between you, and stops.* “Not the last verse's ending, darling. I'd like to hear how this one goes before I sing it.”", "Another verse with him. I know how the old one ended. I want to write this one.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- HUA QIAN
  huaqian: [
    e1(
      "huaqian",
      "Attempt Unknown",
      "Hua Qian's attempt count no longer starts at one. She says the first number that comes to her. It is always very high.",
      st(
        "*The candle goes out. A blade rests against your throat.* “Attempt...” *Long pause.* “Don't know the number.” *Her breath is at your ear.* “Feels high.”",
        o("noble", "Tell her it was over two hundred", "Two hundred and nine, last life.", "*The blade doesn't move.* “...Two hundred nine.” *Silence.* “Never finished.” *The blade drops.* “Still won't.”", "Two hundred nine. Never once finished. Pathetic. Perfect.", { affection: 3, trust: 2 }),
        o("charm", "Offer her tea, as always", "Would you like some tea first?", "*A long silence.* *Then, very quietly:* “...Yes.” *Another pause.* “Always yes. Why always.”", "Tea. Always yes. My mouth said it before I chose.", { affection: 4 }),
        o("villain", "Catch the blade and say she's slower now", "*You catch the blade between two fingers.* Slower than last time.", "*She goes rigid.* “Last time.” *Then one short breath through her nose that might be a laugh.* “Then I'll practise.”", "He knows my speed from another life. He'll know my heart. Trouble.", { awe: 3, trust: 1 })
      ),
      st(
        "*She sits on the desk, mask on.* “Dream. Twenty-three knives. On a table. All mine.” *Pause.* “You're counting them. Smiling.” *Her head tilts.* “Why.”",
        o("noble", "Because you gave them all up to me", "You laid every knife down for me. Twenty-three. I was counting your trust.", "*Her heel stops tapping the desk.* “All of them.” *She counts on her fingers, twice.* “Even the boot one?”", "Even the boot knife. I never give up the boot knife. I gave it to him.", { affection: 3, trust: 3 }),
        o("intimate", "Because you weren't wearing anything else", "Because they were the last things you were wearing.", "*Silence.* *The mask tilts.* “...Shameless.” *Pause.* “Accurate?”", "Accurate. My body knows it's accurate. I'm blushing under the mask. Unacceptable.", { affection: 4, awe: 1 })
      ),
      st(
        "*She slips off the desk.* “Last life. Did I. Kill you?”",
        o("noble", "Never. You guarded me", "Never. You guarded me to the end.", "*She nods, once.* “Good.” *Pause.* “Guarding now too.”", "Guarding. Better job than killing. Pays worse. Don't care.", { affection: 3, trust: 3 }),
        o("charm", "Only with kisses, several times", "Only with kisses. Several times nightly.", "*She makes a noise that might be a laugh.* “Attempts.” *She leans down, close enough that her mask brushes your cheek, and stops.* “Different weapon. Not yet.” *She straightens.* “New count. This life.”", "Attempts, with my mouth. Last life. This life I start the count again. Properly.", { affection: 4 })
      )
    ),
    ev(
      "huaqian",
      "contract",
      "hua_qian_spared",
      "The Contract Burned Twice",
      "Hua Qian has kept a single scrap of charred paper in her sleeve since the dream. She says it is for luck. Assassins don't believe in luck.",
      st(
        "*She drops a sealed contract on your desk.* “Blood-Lotus. Your name.” *Pause.* “Dreamed. You burned one. Last life. Let me walk.”",
        o("noble", "Burn it again", "*You hold the contract to the candle.* Walk free, Hua Qian.", "*She watches it curl.* “...Same.” *Very quiet.* “Exactly same. Same hands.”", "Same hands. Same flame. I walked last time. I came back. I'll come back.", { affection: 3, trust: 3, righteous: 1 }),
        o("villain", "Ask why she brought it to you this time", "Why bring it to me instead of using it?", "*Long silence.* “Wanted to see.” *Pause.* “If you'd burn it again.”", "Test. He knows it's a test. He'll pass. He always passes.", { trust: 2, awe: 2 })
      ),
      st(
        "*She watches the ash.* “Walked. Last life. Three days.” *Pause.* “Came back. Through the window.” *A breath.* “Why.”",
        o("noble", "Because you chose to", "Because you chose to. That was the point of burning it.", "*She nods slowly.* “Chose.” *A whisper.* “First choice.”", "First thing I ever chose. Him. Twice.", { affection: 4, trust: 2 }),
        o("charm", "Because you forgot your tea", "Because you forgot to finish your tea.", "*A real laugh, short.* “...Liar.” *Pause.* “True, though.”", "The tea was cold. I came back anyway. Not for tea.", { affection: 3 })
      ),
      st(
        "*She takes the last scrap of unburnt paper and tucks it in her sleeve.* “Keep this. Proof.” *Pause.* “Burn mine. Every life.”",
        o("noble", "Promise to burn every one", "Every contract with your name on it, in every life. I'll burn them all.", "*She bows. Deeply. First time.* “...Thank you.”", "Said thank you. Never say thank you. Said it.", { affection: 4, trust: 3 }),
        o("intimate", "Say she won't need contracts any more", "You won't need contracts any more. Just come through the window.", "*Pause.* “Window's locked.” *Another.* “...Leave it open.”", "Window. Open. Every night.", { affection: 4 })
      )
    ),
    e2(
      "huaqian",
      "The Blade That Waited",
      "Hua Qian sleeps in the rafters above your bed now. She says it's a tactical position. It is also the closest one.",
      st(
        "*No candle snuffed. She simply sits beside you.* “Remembered end.” *She turns the mask over in her hands.* “Guarded your body. Three days. While you were... in the wheel.” *Quieter.* “Nobody came near. Nobody.”",
        o("noble", "Thank her for keeping me safe", "You kept me safe when I couldn't. Thank you.", "*She looks at her hands.* “Job.” *Pause.* “Not job.”", "Not job. Never job. Just him.", { affection: 3, trust: 3 }),
        o("intimate", "Ask what she did on the third day", "And on the third day?", "*Silence.* “Lay down. Beside you.” *Into her knees.* “Cold.”", "I lay down with him while he was gone. I've never told anyone. I told him.", { affection: 4 })
      ),
      st(
        "*She pulls off her mask.* “You said. Before. ‘Attempt two hundred ten. Finish it next life.’” *Pause.* “Finish what.”",
        o("intimate", "Finish the kiss she started", "The kiss. You started it and I went before you finished.", "*She counts something on her fingers, silently.* “Unfinished contract.” *She leans in, close enough that her breath stirs on your mouth, and stops.* “...Not yet. This life. New terms.” *She sits back.* “Fixing. Later.”", "Two hundred ten. Nearly finished. Saving the last part for this life's count.", { affection: 4, awe: 1 }),
        o("noble", "Finish the count. Stay to the end of it", "The count. I wanted you to stay long enough to stop counting.", "*She frowns.* “Stop counting.” *A pause.* “...Trying.”", "Stop counting. Just stay. Hard. Doing it.", { affection: 3, trust: 3 })
      ),
      st(
        "*She sits back, mask in hand.* “Next time. Take me. Into the wheel.” *Pause.* “Or I follow. Uninvited.”",
        o("noble", "Promise to take her", "I'll take you. You won't need to follow.", "*She nods once.* “Contract.”", "Contract. Real one. Never burned.", { affection: 4, trust: 3 }),
        o("villain", "Say she'd follow regardless", "You'd follow regardless. I know you.", "*Almost a smile.* “Yes.” *Pause.* “Uninvited. Always.”", "He knows me. That's worse than any blade. Better.", { affection: 3, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- XIE WUYOU
  xiewuyou: [
    e1(
      "xiewuyou",
      "A Game Already Lost",
      "Xie Wuyou keeps a single weiqi position set up on a side table and will not let the servants clear it. It is the game he lost to you, in a life neither of you can prove.",
      st(
        "*Xie Wuyou sits before the weiqi board, but he is not playing. He is staring.* “My lord. Forgive me. I set out a game from memory this morning: a loss, and I have not lost a game in twenty years.” *He looks up, eyes too bright.* “I do not remember playing it. Yet here it is, every stone, and the black stones play exactly as you do.”",
        o("noble", "We played it, in another life", "We played that game, my friend. In another life.", "*He places one stone with great care.* “Another life.” *A soft, delighted laugh.* “The Annals of Ash say: ‘A strategist who remembers his defeats has lived twice.’ I just invented that. I find it true.”", "Twice. I have lived twice and lost to him both times. I have never been happier to lose.", { affection: 3, trust: 3 }),
        o("charm", "Offer to play it again, from move forty", "Shall we pick it up from move forty?", "*His fan snaps open.* “Oh, my lord.” *He reaches for the stones with trembling eagerness.* “Yes. Yes. I want to see if I can lose better.”", "Lose better. That is the most honest ambition I've had in a decade.", { affection: 4 }),
        o("villain", "Suggest the Script is trying to unnerve him", "Perhaps the Script left it for you, to unbalance you.", "*He smiles, thin and very pleased.* “Then it has failed, my lord. Unbalance requires surprise.” *He taps a stone.* “I was always going to lose to you.”", "He suspects a trap. Good. A lord who suspects is a lord who lives.", { awe: 3, trust: 1 })
      ),
      st(
        "*He closes the fan slowly.* “I have also found, in my own book of private notes, a page in my own hand that I have no memory of writing.” *He reads aloud:* “‘He is the only man who ever saw the board. Do not let him play alone.’” *He looks at you.* “My lord. Did I play alone?”",
        o("noble", "No. You were beside me every move", "Never. You were beside me every move.", "*He shuts the book softly.* “Good.” *A long silence.* “I have never been anyone's every move.”", "Every move. A man who has been alone for twelve years does not know what to do with that.", { affection: 3, trust: 3 }),
        o("villain", "At the end, I did. That's what the note means", "At the very end, I played alone. That's why you wrote it.", "*His smile vanishes, which is frightening.* “Then I failed.” *Very quiet:* “I will not fail twice, my lord.”", "I let him play the last move alone. Never again. Never.", { trust: 3, awe: 2 })
      ),
      st(
        "*He sets a black stone in your palm.* “Then let us swear it before it needs swearing, brother. Ink and stone this time. Blood later.”",
        o("noble", "Swear it with him", "Ink and stone, brother. Swear it.", "*He writes the oath in a single breath, perfect calligraphy, and signs it beneath your name.* “There.” *His fan snaps shut.* “The scheme is complete.”", "Brother. He said brother first this time.", { affection: 4, trust: 2 }),
        o("charm", "Say you'll swear after you beat him again", "I'll swear after I beat you again. Tradition.", "*He laughs, genuinely.* “Then let us play until dawn, my lord.”", "Until dawn. Losing. Laughing. This is what I waited twelve years for.", { affection: 3, awe: 1 })
      )
    ),
    e2(
      "xiewuyou",
      "The Last Move Played Alone",
      "Xie Wuyou now sits with his back to the door in your presence, and only in your presence. He says he trusts you to watch it. He means he trusts you to come back through it.",
      st(
        "*He has set the board with a single stone in the centre.* “My lord, I remember the end. You went into the Wheel, and I could not calculate it. Every line I read ended with you gone.” *He touches the stone.* “I sat at this board for a year. I played both sides. I lost every game.”",
        o("noble", "Tell him he should have stopped playing", "You should have stopped playing and lived, brother.", "*He shakes his head slowly.* “A strategist who stops playing is only a man with stones in his sleeves.” *Wryly:* “I am not suited to being only a man.”", "He wanted me to live. I didn't know how without him.", { affection: 3, trust: 3 }),
        o("intimate", "Take the other side of the board", "*You sit across from him.* Then let me play the other side.", "*His fan trembles.* “...Thank you, my lord.” *He places a stone, very carefully.* “Your move.”", "His move. At last. Someone on the other side.", { affection: 4, trust: 1 })
      ),
      st(
        "*He sets a stone.* “Before you went, you told me one thing. ‘The board is bigger than this life.’ I did not understand. I thought it was poetry.” *He looks up.* “It wasn't, was it? You meant you'd come back.”",
        o("noble", "I meant I'd come back for you", "I meant I'd come back, and I'd need you on my side again.", "*He bows his head so low his forehead touches the board's edge.* “Then I am on your side. From move one.”", "From move one. I'll start earlier. I'll play every line.", { affection: 4, trust: 3 }),
        o("villain", "I meant the Script would lose", "I meant Heaven's board is bigger than any one life, and I'll win it.", "*His eyes gleam.* “Then let us play the long game, my lord.” *He smiles at the worst possible moment.* “I adore a long game.”", "The long game. Lives as moves. I am the happiest madman in the Nine Provinces.", { trust: 2, awe: 3, corruption: 1 })
      ),
      st(
        "*He snaps the fan shut.* “One request, brother. If you play the last move again, play it where I can see.”",
        o("noble", "Promise he'll see every move", "You'll see every move. No more playing alone.", "*He exhales.* “Then I can sleep.” *Dryly:* “For the first time in two lives.”", "He promised. A promise from him is a stone placed. It does not move.", { affection: 4, trust: 3 }),
        o("charm", "Say he'll be holding the stone", "You'll be holding the stone. I'll just tell you where.", "*He laughs aloud.* “Then I'll argue about where.”", "Argue. With him. Over the last move in Heaven. I can't wait.", { affection: 3, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- CHI LIAN (sovereign)
  chilian: [
    e1(
      "chilian",
      "Who Looked Away First",
      "Chi Lian has made a new rule in the Gorge: no one may mention that the Demoness lost a staring contest. Everyone knows. No one mentions it.",
      st(
        "*Crimson steam. Chi Lian lounges on her lotus-stone throne and holds your eyes, as she always does, until someone looks away.* *She looks away.* *Then she sits up, scandalised.* “Boy. I have not looked away first in three hundred years. My eyes did it on their own.” *Narrow-eyed:* “They seem to think they've lost to you before. Many times.”",
        o("noble", "They did. In another life", "They did. In another life, you lost often and pretended you hadn't.", "*She laughs, low and furious and delighted.* “Pretended. I don't pretend, boy.” *Pause.* “...Often?”", "Often. I lost to him often. All that boredom, and I spent a whole life losing. How wonderful.", { affection: 3, trust: 2 }),
        o("charm", "Offer a rematch, loser pours", "Rematch. Loser pours.", "*She leans forward, steam curling.* “Done.” *Three breaths later she looks away again and swears in a language nobody speaks any more.* “Pour, boy. I mean… damn it.”", "Lost twice in one night. My body has betrayed me utterly. I want to keep losing.", { affection: 4, awe: 1 }),
        o("villain", "Tell her she knelt to me, too", "Your eyes aren't the only thing that remembers losing to me.", "*The steam goes still.* “Careful, boy.” *A slow smile.* “Very careful. I might want to find out what else.”", "Kneel, boy. Except I'm the one who knelt. In some other life. I need to know.", { awe: 3, corruption: 1 })
      ),
      st(
        "*She pours your wine herself, which she never does.* “I dream of crimson silk and rising steam, and someone saying my name the way my grandmother never did.” *She swirls the cup.* “Like I was worth staying for.”",
        o("noble", "You were. I stayed", "You were worth staying for. I stayed, Chi Lian.", "*Her hand stops.* “...Did you.” *Something old and hurt flickers in her eyes.* “Nobody in my line stays.”", "He stayed. In the dream, he stayed. I'm not going to cry in my own spring.", { affection: 3, trust: 3 }),
        o("intimate", "Say her name that way now", "*You say her name, slowly.* Chi Lian.", "*She closes her eyes.* “Again.” *You do.* “...Hm. You'll do, boy.”", "That voice. That exact voice. My spring is too hot tonight.", { affection: 4 })
      ),
      st(
        "*She hands you the cup.* “So the Script's pretty boy with peach blossoms? In that life, did I tame him?”",
        o("charm", "You sent him home crying", "You sent him home crying. Then you chose me.", "*She laughs, rich and pleased.* “Of course I did. I have taste.” *She tilts her cup at you.* “Questionable taste.”", "Chose him. In every life, apparently. Insufferable boy.", { affection: 3 }),
        o("villain", "I harvested him, and you watched", "I harvested his luck, and you watched with wine in hand.", "*Her smile goes wicked.* “I'd have enjoyed that.” *She drinks.* “I'll enjoy it again.”", "Watched him fall. With wine. Yes. That sounds right.", { awe: 2, corruption: 1, demon: 1 })
      )
    ),
    e2(
      "chilian",
      "Everyone in My Line Leaves",
      "Chi Lian has made you swear, on her spring, to come back to the Gorge at least once a season. She says it is a tax. It is a tax on her own heart.",
      st(
        "*No banter. Chi Lian is sitting at the edge of the spring with her feet in the water, like a girl.* “I remember how it ended, boy. You went into that wheel. And I thought: of course. Grandmother left. Mother left. And you.” *She doesn't look at you.* “Everyone in my line leaves. I'd hoped you weren't in my line.”",
        o("noble", "I came back. I'm not in that line", "I came back. That's the difference between me and them.", "*She turns her head slowly.* “Came back.” *Her voice cracks very slightly.* “...No one comes back.”", "He came back. Through death. Grandmother couldn't walk across a valley.", { affection: 4, trust: 3 }),
        o("intimate", "Sit beside her, feet in the water", "*You sit beside her and put your feet in the spring.*", "*Steam curls up between you, and she lets it.* *Then she leans her head on your shoulder.* “Don't tell anyone.”", "My head on his shoulder. Never anyone's. His.", { affection: 4 })
      ),
      st(
        "*She stares at the steam.* “You told me, before. ‘I'll come back through the front gate, and you'll make me kneel.’ ” *A short, wet laugh.* “And you did. And I didn't make you kneel. I looked away.”",
        o("charm", "Make me kneel now, then", "Make me kneel now, then. I owe you.", "*Her eyes glint.* “Kneel, boy.” *You do. She cups your face and leans down until her breath is on your mouth, and stops there.* “...Not yet,” *she whispers.* “Not with a dead life watching. Ask me again in this one.”", "He knelt. Of his own will. That's the only kind I want, and I want it in this life.", { affection: 4, awe: 1 }),
        o("noble", "Say looking away was the bravest thing", "Looking away was braver than any staring contest.", "*She snorts.* “Don't make a virtue of my losses.” *A pause.* “...It was, though.”", "Brave. Not weak. I'll take it, from him.", { affection: 3, trust: 2 })
      ),
      st(
        "*She sits up, imperious again.* “Swear it on my spring, boy. Whatever happens, you come back through my gate.”",
        o("noble", "Swear it", "I swear it on your spring. I'll always come back.", "*The spring flares crimson.* “Sworn.” *Softer than you've ever heard her:* “...Good.”", "Sworn on my spring. Even Grandmother never did that.", { affection: 4, trust: 3 }),
        o("villain", "Swear it, if she swears to come after me", "If you swear to come after me if I don't.", "*A slow, delighted smile.* “Oh, I'd drag you back by the hair.” *She clasps your hand.* “Sworn. Both ways.”", "Both ways. A demoness's oath. Heaven help the wheel.", { affection: 3, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- GU QINGCHENG
  qingcheng: [
    e1(
      "qingcheng",
      "An Entry in the Wrong Ledger",
      "Gu Qingcheng has moved one page from her ciphered ledger into a locked box she keeps on her person. The page is a contract she has no memory of negotiating.",
      st(
        "*Gu Qingcheng sets her red-bound ledger before you and opens it to a page near the back.* “Sect Master. This is my hand. My cipher. My seal.” *Her finger rests on a line.* “It is a contract between myself and you. Clause Three is underlined twice. I have never met you before this month.”",
        o("noble", "We signed it in another life", "We signed that, in another life. You drove a very hard bargain.", "*She closes the ledger slowly.* “Another life.” *Measured, but her fingers tighten on the cover.* “Then I want to know my terms. I suspect I undersold myself.”", "My hand, my cipher, a life I don't remember. Collateral I didn't know I'd posted.", { affection: 2, trust: 3 }),
        o("charm", "Ask what Clause Three says", "And what does Clause Three say?", "*She reads it, and colour rises in her face, which never happens.* “That is... not a clause I would draft.” *Pause.* “I drafted it.”", "I wrote that. About him. About what I'd do. The cipher is mine. The heat in it is mine.", { affection: 4, awe: 1 }),
        o("villain", "Say the Tribunal forged it to unsettle her", "Perhaps the Tribunal forged it, to unsettle their best spy.", "*Her eyes go cold and appraising.* “The Tribunal can't forge my seal.” *Her ring turns, once.* “Neither can you. So it's true.”", "He tested my nerve. Good. A man who tests is a man worth investing in.", { awe: 3, trust: 1 })
      ),
      st(
        "*She pours amber wine over her fingertips and holds them out, exactly as she does, and stops.* “I dreamed of this. You catching the drop. Over and over.” *Measured:* “And of a phrase I keep hearing in my own voice: ‘Not a concubine.’ I don't know what it's renouncing.”",
        o("intimate", "Catch the drop, as you always did", "*You catch the drop on your tongue without breaking her gaze.*", "*She exhales, slowly.* “Interest compounds,” she murmurs, and pours again.", "Again. He did it again. Without hesitation. I am in very serious debt.", { affection: 4 }),
        o("noble", "Tell her she renounced the Upper Court's claim", "You renounced the Upper Court's claim on you. You stood beside me as an equal.", "*She sets the wine down.* “An equal.” *Quietly:* “That's the one thing the Court never offered.”", "An equal. Not a concubine, not a spy, not an asset. A partner. I want that contract.", { affection: 3, trust: 3 })
      ),
      st(
        "*She closes the ledger.* “Then, Sect Master: do we renegotiate from the old terms, or start again?”",
        o("charm", "Start again. I like watching you negotiate", "Start again. I enjoy watching you negotiate.", "*A slow, devastating smile.* “Then sit, my lord. This will take all night.”", "My lord. Already. Old terms bleeding through new paper.", { affection: 4, awe: 1 }),
        o("noble", "Honour the old terms; they were fair", "Honour the old ones. They were fair. You made sure.", "*She inclines her head.* “Then I'll take Clause Three under advisement.” *Her ears are pink.*", "Fair terms. He honours them. Debts across lives. I've never been so solvent.", { affection: 3, trust: 3 })
      )
    ),
    e2(
      "qingcheng",
      "The Account Left Open",
      "Gu Qingcheng's ledger has a new column headed ‘Lives’. There are two entries. The second has no closing balance.",
      st(
        "*Late, in the Shadow Intelligence Hall, she closes the door herself.* “My lord. I remember how it ended. You went into the Wheel. I closed every account you had: debts, loyalties, secrets. All neatly.” *Her voice is precise and thin.* “Except one. I could not close mine. I kept it open for twenty years.”",
        o("noble", "Thank her for keeping it open", "You kept it open for me. Thank you.", "*She sits, carefully.* “It was not sentiment. It was accounting.” *She turns a cipher stone over once in her fingers.* “...It was sentiment.”", "Sentiment. I said it. I never say it in this room.", { affection: 3, trust: 3 }),
        o("intimate", "Tell her the account is due", "Then the account is due, Qingcheng. Collect.", "*She stands, slowly, and crosses to you.* “With interest,” she says, and lays one finger on your lips instead. “An account this large isn't settled on the first evening, my lord. I'll present the bill in instalments.”", "I remember the old account to the last copper. This one I'll collect properly. In instalments.", { affection: 4, awe: 1 })
      ),
      st(
        "*She opens the ledger to the last page.* “You wrote one line here, before you went. Your hand, not mine. ‘Clause Four: I come back.’ ” *She looks up.* “I thought you were mocking my clauses.”",
        o("noble", "I wasn't. It was the only clause I meant", "I wasn't mocking. It was the most binding clause I've ever signed.", "*She closes her eyes.* “Then it's honoured.” *She initials it, carefully, a second time.*", "Honoured. He honoured it. Across death. No Upper Court contract ever bound so hard.", { affection: 4, trust: 3 }),
        o("charm", "Say it was the only way to get the last word", "It was the only way to get the last word with you.", "*She laughs, which is rare.* “You didn't. I'm about to draft Clause Five.”", "Clause Five. He'll sign it. He signs everything I write, eventually.", { affection: 3, awe: 1 })
      ),
      st(
        "*She writes, then turns the ledger to you.* “Clause Five. ‘If he goes again, he takes his spymaster.’ Sign, my lord.”",
        o("noble", "Sign it", "*You sign.*", "*She blots it carefully, then closes the ledger and holds it to her chest.* “Executed.” *Very softly:* “Thank you.”", "Executed. Binding. My lord.", { affection: 4, trust: 3 }),
        o("villain", "Sign, and add a clause of your own", "*You sign, then add a line beneath.* ‘And she does not leave first.’", "*She reads it twice, the way she reads a clause she suspects.* “That is a non-compete clause.” *A slow smile.* “Accepted.”", "He bound me too. Good. I wanted to be bound.", { affection: 3, awe: 2 })
      )
    ),
  ],
};

// =====================================================================================
// Batch B: Jade Metropolis, Bamboo Sanctuary, Frostveil
// =====================================================================================
const TALKS_B: Record<string, CompanionTalk[]> = {
  // ----------------------------------------------------------------- ZHAO LINYU
  zhaolinyu: [
    e1(
      "zhaolinyu",
      "An Invoice Already Stamped",
      "Zhao Linyu has stopped invoicing you. She keeps a separate ledger now, unlabelled, with nothing in it yet but a very hopeful column heading.",
      st(
        "*Zhao Linyu slaps an invoice on your table, then stares at it.* *Across the bottom, in red ink, in her own hand, it says: PAID IN FULL.* “I didn't stamp this.” *Click of an abacus bead.* “I would never stamp this. I've never written ‘paid in full’ for anyone in my life. Noted: I'm alarmed.”",
        o("noble", "You stamped it in another life", "You stamped it in another life. You said I'd finally covered the balance.", "*She sits down very slowly.* “Another life.” *Click.* “...And I wrote off a debt? Me?” *Short, sincere:* “I must have been very sure of you.”", "I wrote off his debt. I have never written off anything. Not even my father's funeral.", { affection: 3, trust: 2 }),
        o("charm", "Ask how I paid it", "And how, exactly, did I pay it?", "*Her abacus bead stops against your jaw.* “That,” she says, colouring, “is in an appendix I'm not reading aloud.”", "Paid in kisses. I know it was kisses. I itemised every one, I'd bet my vault.", { affection: 4, awe: 1 }),
        o("villain", "Suggest she's simply undervalued me", "Perhaps you've simply always known I'm worth more than I cost.", "*She snorts.* “Let's call it a hypothesis.” *Click.* “...Supported by evidence I can't explain.”", "He's so smug. And the ledger agrees with him. I hate it when the ledger agrees with him.", { awe: 2, trust: 1 })
      ),
      st(
        "*She turns the invoice over.* “I dream about a vault. Mine. A run on it: everyone pulling their silver, the house collapsing.” *Short now:* “And you, walking in, putting one coin on the counter. And it stopped.”",
        o("noble", "I believed in your house. So did they, after", "I believed in your house. Once I did, everyone else did too.", "*Her eyes are bright.* “One coin.” *Quiet:* “Nobody ever bet on me before. Only on my father's name.”", "He bet on me. Not the name. Me.", { affection: 3, trust: 3 }),
        o("charm", "It was a very lucky coin", "It was a very lucky coin. I won it from a boy Heaven had been spoiling.", "*She laughs, startled.* “Of course you did.” *Click.* “Noted: the Sovereign pays in other people's luck.”", "Other people's luck. My kind of currency.", { affection: 3, awe: 1 })
      ),
      st(
        "*She folds the invoice and tucks it into her sleeve.* “So. Are we starting a new account? Or carrying the old balance forward?”",
        o("charm", "Carry it forward, with interest", "Carry it forward. With interest.", "*She leans in.* “Let's call that a deposit,” she says, and kisses you, briskly, and writes it down.", "One. Itemised. First of the new ledger.", { affection: 4 }),
        o("noble", "Start fresh; earn it again", "Start fresh. I'd rather earn it again.", "*She stops counting.* “...Fine.” *Short:* “You'll earn it fast. I'm warning you.”", "He wants to earn it again. Nobody ever wanted to earn me.", { affection: 3, trust: 3 })
      )
    ),
    e2(
      "zhaolinyu",
      "The One Loan Never Called",
      "Zhao Linyu has framed the old invoice and hung it in the vault. It is the only unprofitable document in the Golden Vault, and it is guarded by four spearmen.",
      st(
        "*She doesn't click the abacus tonight.* “I remember how it ended. You went into the wheel, and you left a debt on my books. A big one. Everyone told me to call it in from the sect.” *Short:* “I never did. Twenty years. The one loan I never called.”",
        o("noble", "Thank her for keeping faith", "You kept faith with me when there was nothing to collect. Thank you.", "*She looks away.* “Bad business.” *Quietly:* “Best I ever did.”", "Bad business. Best business. Same thing, with him.", { affection: 3, trust: 3 }),
        o("intimate", "Tell her she can call it in now", "Call it in now. I'm here to pay.", "*She steps close, close enough to collect, and stops with one abacus bead resting against your lips.* “Principal,” *she murmurs.* “Twenty years' interest.” *She doesn't step back.* “...This is going to take a while. I don't accept payment on the first day of a new account.”", "Twenty years, compounding. I made him wait. He'll have to earn every instalment again.", { affection: 4, awe: 1 })
      ),
      st(
        "*She sets the abacus aside.* “You told me something before you went. ‘Don't sell the house to pay for me.’ ” *She looks at you.* “I didn't. But I almost did. Twice.”",
        o("noble", "Say I'm glad she didn't", "I'm glad you didn't. The house was yours. Not mine to cost.", "*The abacus beads stop.* “It's still mine. Because of you.”", "Mine. He made sure. Even then.", { affection: 3, trust: 2 }),
        o("charm", "Ask what she'd have got for it", "And what would the Golden Vault have fetched, for me?", "*A laugh, startled.* “Not enough. Noted.”", "Not enough. Nothing is enough. That's the problem.", { affection: 3 })
      ),
      st(
        "*She picks up the abacus again, and sets one bead apart.* “That's you. One bead. Not for sale. Not for loan. Agreed?”",
        o("noble", "Agreed", "Agreed. Not for sale.", "*She nods.* “Good.” *Short:* “Then don't go anywhere I can't send a caravan.”", "One bead. Mine.", { affection: 4, trust: 3 }),
        o("villain", "Say she's the one not for sale", "Agreed, if the same is true of you.", "*She stares, then laughs.* “Fine.” *She moves a second bead beside the first.* “Two. A pair.”", "A pair. Not an investment. A pair.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- LIU QING
  liuqing: [
    e1(
      "liuqing",
      "A Note Already Written",
      "Liu Qing has stopped signing her notes. She says you'll know whose they are. She is right, and she is very pleased about it.",
      st(
        "*At a banquet, Liu Qing slips a folded note into your sleeve. Later, alone, she watches you open it.* “Shall we say I wrote that tonight? I'd like to.” *Soft hum.* “But I found it in my writing box this morning, patron. Already folded. Already in my hand. I don't remember writing it.”",
        o("noble", "You wrote it in another life", "You wrote it in another life. The night you gave me your real name.", "*Her smile holds, but her eyes stop smiling with it.* “My real name?” *A long breath.* “Oh, my dear. Then I trusted you more than I trust myself.”", "My real name. I've never told it to anyone. Not even Yue.", { affection: 3, trust: 3 }),
        o("charm", "Read it aloud, by mistake", "*You read it aloud.* Oh. That's not intelligence.", "*She laughs, low and delighted.* “No. That's the other half.” *Hum.* “Shall we say... it's still accurate?”", "Accurate. Every word. I'd write it again, and apparently I did.", { affection: 4, awe: 1 }),
        o("villain", "Suggest she's selling me forged memories", "Or you're selling me a forged memory, for a price.", "*She tilts her head.* “I might. Usually.” *Softer:* “Not this one. This one I can't price.”", "Can't price it. Me. That's never happened.", { trust: 1, awe: 2 })
      ),
      st(
        "*She sips, watching you over the cup.* “I dream of a pavilion burning. Smoke, silk, everyone running.” *Hum.* “And you walking in. Not out. In. To find me. Shall we say that's unlike most patrons?”",
        o("noble", "I'd walk into any fire for you", "I walked in because you were in it. I'd do it again.", "*She sets the cup down very carefully.* “That's...” *No question this time.* “That's not a thing people say to courtesans.”", "He walked in. Nobody ever walks in.", { affection: 4, trust: 2 }),
        o("charm", "Say the fire was the second-hottest thing there", "The fire was only the second-hottest thing in that pavilion.", "*She laughs, warm.* “Flatterer.” *A note slips into your sleeve.* “Read that later.”", "He jokes about it. Good. Then I don't have to cry.", { affection: 3 })
      ),
      st(
        "*She runs a finger along your sleeve.* “And Yue? My Ming Yue? Was she... with us? In that life?”",
        o("noble", "She was. The two of you were happy", "She was. The two of you were the happiest people in the Inner Court.", "*Her face softens completely.* “Good.” *Plain, for once:* “That's all I wanted to know.”", "Yue was happy. That's my whole price, paid.", { affection: 3, trust: 3 }),
        o("intimate", "She was. Often in the same room as us", "She was. Often in the same room as us.", "*Her eyebrows rise slowly.* “Was she, patron.” *Hum.* “Shall we say I'm not surprised?”", "Often. Same room. Yes. Me, him, Yue. That's what the second note was about.", { affection: 4, awe: 1 })
      )
    ),
    e2(
      "liuqing",
      "Her Own Name, Twice",
      "Liu Qing has told you her real name again. She made you swear never to use it in public, and then used yours in private, often.",
      st(
        "*She meets you without lantern or note.* “My dear. I remember how it ended. You went into that wheel, and I sold every secret you'd left me to keep Cloudpeak standing.” *No hum.* “Every one. Except my name. I kept that for you.”",
        o("noble", "Thank her for holding the sect", "You kept Cloudpeak alive. Thank you, Qing.", "*She blinks.* “I sold you, my dear. For the sect.” *Softly:* “That's what you'd have wanted. I hated it.”", "He thanked me for selling him. Of course. He'd planned it.", { affection: 3, trust: 3 }),
        o("intimate", "Ask for her name again", "Tell me your name. I want to hear it in this life.", "*She leans in and whispers it, very low.* *Then, plain:* “There. Now you have it twice.”", "Twice. Not sold. Given.", { affection: 4, trust: 2 })
      ),
      st(
        "*She plays with the sash of her robe.* “You told me something before you went. ‘Buy back your own name in every life.’ I bought my freedom. Did I buy it back?”",
        o("noble", "You did. You're free", "You bought it back. You're free, and your name is yours.", "*She smiles, slow and real.* “Then I'll spend it on something I want.” *She means you.*", "Free. My name. My choice. Him.", { affection: 4, trust: 2 }),
        o("charm", "You did, then spent it all on me", "You bought it, then spent it all on me.", "*She laughs.* “Bad investment.” *A pause.* “Shall we say... the best one?”", "Best one. Spent and spent. Still rich.", { affection: 3 })
      ),
      st(
        "*She rests her head on your shoulder.* “If you go again, my dear, take one note with you. I'll write it tonight.”",
        o("noble", "Promise to keep it always", "I'll carry it into every life.", "*She writes, folds, slips it into your sleeve.* “Don't read it until you need it.”", "He'll carry it. My hand, in his sleeve, forever.", { affection: 4, trust: 3 }),
        o("intimate", "Ask her to show you what it says instead", "Show me what it says, instead of writing it.", "*She laughs, low, and draws you down onto the silk cushions beside her, close enough that her loosened sash lies across your hand.* “Shall we say... a long note?” *Then she stops, one finger on your lips.* “I remember how that one read, my dear. Every line.” *A hum, not quite steady.* “In this life I haven't chosen the night yet. When I do, I'll hang the lantern myself.”", "I remember the note. I won't rewrite it from memory. This time I choose the night, and he'll know it was chosen.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- BAI ZHAN
  baizhan: [
    e1(
      "baizhan",
      "Road's Long, and Familiar",
      "Bai Zhan has carved a small notch on his spear shaft, apart from the others. He tells one story per night, but this notch he won't tell. He says it's yours.",
      st(
        "*Bai Zhan stands at the broken gate, reading the stones like a map.* *He nods first, then speaks.* “I said I'd rather know why, first.” *He plants the spear butt and leans on it.* “I know why. Don't know how I know. That's new.”",
        o("noble", "We swore brotherhood in another life", "We swore an oath, Bai Zhan. In another life.", "*He nods slowly.* “Thought so.” *Pause.* “Road's long. Longer than I knew.”", "Brother. In another life. Fits the hand like an old spear.", { affection: 3, trust: 3 }),
        o("charm", "Say his spear arm knows mine", "Your spear arm knows me. Trust it.", "*He looks at his hand.* “...It does.” *A rare grin.* “Better than my head.”", "The arm knows. I trust the arm.", { affection: 3 }),
        o("villain", "Ask if he knows the pass where he dies", "Do you know the name Tiger-Throat Pass?", "*His grip on the spear shifts.* “Dreamed it.” *Pause.* “Didn't die there.” *Looks at you.* “You were there.”", "He knows the pass. I knew he would.", { trust: 2, awe: 2 })
      ),
      st(
        "*He unwraps his spear.* “Dream. Tiger-Throat. The young lord's luck coming down like a rockslide. I'm meant to break my spear on it.” *Pause.* “You stood in front of me. Took it yourself.”",
        o("noble", "I did. A brother doesn't let you break", "I did. A brother doesn't let you break on another man's fortune.", "*He nods.* “Then I'll stand in front next time.” *Pause.* “Your turn to stand behind.”", "My turn. He'll hate it. Good.", { affection: 3, trust: 3 }),
        o("villain", "I harvested that luck. You were bait", "I harvested that rockslide of luck. You were the bait.", "*He considers it.* “Good bait?”", "He used me. I came out alive. That's fair trade on the road.", { trust: 1, awe: 2 })
      ),
      st(
        "*He wraps the spear again.* “So. Captain? Or Brother?”",
        o("noble", "Brother. We've done Captain already", "Brother. We've done Captain once already.", "*He nods first.* “Brother.” *Then the words.* “Road's long. Walk it with me.”", "Brother. Said it. Never boast. Didn't need to.", { affection: 4, trust: 2 }),
        o("charm", "Captain, until you swear it properly", "Captain, until you swear it at the gate like last time.", "*A short laugh.* “Fair.” *Pause.* “Soon.”", "Soon. Road's long. Not that long.", { affection: 3 })
      )
    ),
    e2(
      "baizhan",
      "An Oath to a Living Man",
      "Bai Zhan has started teaching Zhao Linyu's caravan guards to stand in front of their captain. He does not explain why. They do it anyway.",
      st(
        "*He finds you by the gate at dusk.* “Remembered the end.” *Nods first.* “You went. Asked me to guard her. Linyu. Not you.” *He looks at the gate stones, not at you.* “I did. Twenty years. Never broke the spear.”",
        o("noble", "Thank him for keeping his word", "You kept the oath. Thank you, brother.", "*He shrugs.* “Oath to a living man.” *Pause.* “You weren't living. Kept it anyway.”", "Kept it. Him gone. Kept it.", { affection: 3, trust: 3 }),
        o("intimate", "Clasp his forearm", "*You clasp his forearm, hard.*", "*He grips back.* “Road's long.” *His voice is rough.* “Good to see you on it.”", "On the road. Again. Good.", { affection: 4 })
      ),
      st(
        "*He polishes the spearhead.* “You said, ‘Next time, I'll swear first.’ ” *Looks up.* “Did you?”",
        o("noble", "Swear first now", "I swear it now. Not born on the same day. Brothers on the same road.", "*He sets the spear down and bows.* “Brother.” *Nothing else. He doesn't need more.*", "He swore first. Never boast. Proud anyway.", { affection: 4, trust: 3 }),
        o("charm", "Say he'll have to beat me to it", "You'll have to beat me to it.", "*A slow grin.* “Already did. Just now. In my head.”", "Swore in my head first. That counts. Road rules.", { affection: 3 })
      ),
      st(
        "*He stands.* “Next time you go. Tell me first. I'll walk to the edge.”",
        o("noble", "Promise to tell him", "I'll tell you first. Walk me to the edge.", "*He nods.* “Then back.” *Pause.* “I'll walk you back too.”", "To the edge. And back. Long road. Worth it.", { affection: 4, trust: 3 }),
        o("villain", "Say the edge is no place for a guard", "The edge is no place for a guard, brother.", "*He weighs the spear in his hand.* “Not a guard.” *Pause.* “Brother.”", "Not a guard. He'll learn.", { trust: 2, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- FENG ZHI (sovereign)
  fengzhi: [
    e1(
      "fengzhi",
      "A Board Set From Memory",
      "Princess Feng Zhi keeps a second weiqi board in her spire now, set with a game she says she has never played. She plays it alone each night and always loses the same way.",
      st(
        "*Feng Zhi does not look up when you enter. The stones are already laid.* “We set this board this morning from memory.” *She taps her jade seal against her lips.* “We have never played this game. Yet every black stone falls where you would place it.” *She looks up.* “I would like to know where I learned you.”",
        o("noble", "You learned me in another life", "You learned me in another life, Princess. Over many games.", "*She sets down the seal.* “Many.” *Then, the first ‘I’:* “...I lost all of them, didn't I?”", "I. Not We. He made me say I in the first breath.", { affection: 3, trust: 2 }),
        o("charm", "Play the next move together", "*You place the next black stone.* Like that?", "*She stares at the board.* “Exactly like that.” *A small breath.* “It is decreed that you stay until we finish.”", "It is decreed. A joke. Not a joke.", { affection: 3, awe: 1 }),
        o("villain", "Suggest she's been studying my battles", "Perhaps you've simply studied my battles very closely.", "*Cool:* “We study everyone's battles.” *Pause.* “Not this closely. Never this closely.”", "He wants it to be espionage. It is not. It is memory. I despise mysteries I can't own.", { awe: 2, trust: 1 })
      ),
      st(
        "*She lifts a stone.* “We dream of two thrones in one city. Ours, and one beside it. We have never shared anything.” *Quieter:* “In the dream I didn't mind.”",
        o("noble", "You shared the city with me as an equal", "We ruled it together. You never yielded an inch, and you never had to.", "*She closes her hand around the stone.* “Never had to.” *Very soft:* “That is a better dream than any I have bought.”", "Not yielded. Shared. I didn't know there was a difference until now.", { affection: 3, trust: 3 }),
        o("intimate", "Ask about the hairpin in the dream", "And in the dream, who put back your hairpin?", "*Her hand goes to the golden pin.* *A long silence.* “...You did.” *She lets it slide a little loose.*", "He knows about the hairpin. The game I play with no one. He knows.", { affection: 4, awe: 1 })
      ),
      st(
        "*She places the stone.* “Then answer one question as a man, not a sovereign. In that life, did the fool Fang Yi save me at the Lantern Festival?”",
        o("noble", "No. You saved yourself; I only watched", "No. You hired the assassins and saved yourself. I only watched you do it.", "*A slow, royal smile.* “Good.” *Then:* “It is decreed that this answer pleases Us.”", "Saved myself. Of course I did. And he watched. That's the right audience.", { affection: 3, trust: 2 }),
        o("villain", "No. I used him as your shield and a toy", "No. I made him your shield, then broke him for his luck.", "*She laughs, very quietly.* “Efficient.” *Pause.* “We approve.”", "Used. Broken. Harvested. My kind of man.", { awe: 3, corruption: 1 })
      )
    ),
    e2(
      "fengzhi",
      "It Is Decreed You Return",
      "A new edict hangs in Princess Feng Zhi's observatory, sealed in jade: ‘It is decreed that the Sovereign returns.’ It has no date. It has no expiry.",
      st(
        "*She dismisses every attendant with a flick of the seal. Then she sits, and does not play.* “I remember how it ended. You went into the wheel. I issued an edict that you were to come back.” *Flat:* “For the first time in my life, a decree of mine was not obeyed.”",
        o("noble", "It was obeyed. Late, but obeyed", "It was obeyed. It simply took a lifetime to arrive.", "*She looks at you.* “Late.” *Then a short, startled laugh.* “We will fine you.”", "Late. He came late. A princess forgives lateness once.", { affection: 4, trust: 2 }),
        o("intimate", "Kneel and kiss the seal hand", "*You take her seal hand and press your lips to it.*", "*She does not pull away.* “That's not protocol.” *Barely:* “...Again.”", "Not protocol. Mine.", { affection: 4, awe: 1 })
      ),
      st(
        "*She turns the jade seal.* “You told me before you went: ‘Rule well. I'll want to see what you built.’ I built a fortress.” *Quietly:* “I built it so you'd have somewhere to come back to.”",
        o("noble", "Tell her it's magnificent", "It's magnificent. And I came back.", "*She sets the seal down.* “Then the fortress has done its job.” *Then the I:* “And so have I.”", "It has done its job. I have done mine. Now I may want something.", { affection: 3, trust: 3 }),
        o("charm", "Ask if there's a room in it for me", "Is there a room in it for me?", "*She smiles, cool and slow.* “There is a throne.” *Her seal taps her lips.* “Beside Ours.”", "A throne. Beside mine. Decreed long ago.", { affection: 4 })
      ),
      st(
        "*She draws up a new edict, and seals it in front of you.* “It is decreed that the Sovereign does not leave again without royal permission.”",
        o("noble", "Accept the edict", "I accept the decree, Your Highness.", "*She rolls it up and tucks it in your sleeve.* “Good. We will not grant permission.”", "No permission. Ever. Royal prerogative.", { affection: 4, trust: 3 }),
        o("villain", "Counter-sign: she doesn't either", "*You add a line and seal it with your own ring.* Neither does the Princess.", "*She reads it.* “...A treaty.” *She lets her hairpin slide loose.* “Ratified.”", "A treaty. Bound both ways. I've never wanted a treaty this much.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- YAO LING
  yaoling: [
    e1(
      "yaoling",
      "Old Roots, Warm Soil",
      "Yao Ling has planted a single lingzhi beside your door. She says it's a cousin. She talks to it every morning, and it seems to like you.",
      st(
        "*Yao Ling sniffs you in the corridor, then stops dead.* “Mm-hm, old roots, much older than you look...” *She frowns.* “And something else. Like the soil under the herb terrace after rain. Like home.” *She stares up at you.* “Sunlight, why do you smell like the place I want to sleep?”",
        o("noble", "Because you slept beside me in another life", "Because in another life, you put down roots right beside me.", "*Her eyes go round.* “Roots? Beside you?” *She counts on her fingers.* “That's... that's a lot of leaves. That's a whole season of leaves.”", "I put down roots by him. I never root anywhere. I'm a wanderer. I rooted.", { affection: 3, trust: 2 }),
        o("charm", "Say she called me Sunlight before I gave a name", "You called me Sunlight before I told you my name.", "*She claps her hands over her mouth.* “I did! I did, didn't I?” *Muffled:* “It just fit. Like a leaf fits a stem.”", "Sunlight. My mouth knew him. My mouth is three hundred years old and sometimes wiser than me.", { affection: 4 }),
        o("villain", "Warn her the cauldron hums for the same reason", "Mu Qingyang's cauldron hums because it remembers you too.", "*She shivers, leaves rustling in her hair.* “Don't. Don't say that.” *She grips your sleeve.* “Then stay where I can smell you.”", "The cauldron remembers. So does he. I know which one I'm choosing.", { trust: 2, awe: 2 })
      ),
      st(
        "*She hums to a potted fern, then to you.* “I dream of heartwood. Deep inside me, the oldest ring. And your name is written in it, Sunlight. Not carved. Grown.” *Quietly, very old:* “Things don't grow in heartwood unless they've been there a long time.”",
        o("noble", "Then I've been there a long time", "Then I've been there a long time. Longer than this life.", "*She presses her palm to her chest.* “A long time.” *A beaming smile.* “Good. I like long things. Long summers. Long naps.”", "Grown into my heartwood. I'll never be rid of him. I don't want to be.", { affection: 3, trust: 2 }),
        o("intimate", "Ask if she'd let me see where", "Would you let me see where?", "*She goes pink from the ears down.* “That's... very intimate for a lingzhi.” *Tiny voice:* “...Mm-hm. Later. Maybe.”", "Later. Maybe. Yes. Mm-hm.", { affection: 4, awe: 1 })
      ),
      st(
        "*She sits on the floor, legs crossed.* “In that life. Did I bloom where I chose? Or did I end up in a cauldron?”",
        o("noble", "You bloomed exactly where you chose", "You bloomed exactly where you chose. Not in anyone's cauldron.", "*She flops backward, laughing at the ceiling.* “Good! Good, good!” *Then softer:* “...Where did I choose?”", "Where did I choose? I think I know. I think it's right here.", { affection: 3, trust: 3 }),
        o("charm", "On the herb terrace, bossing my gardeners", "On the herb terrace, bossing every gardener in Cloudpeak.", "*She sits up, delighted.* “That sounds right! Those gardeners overwater everything!”", "Bossing gardeners. Beside him. Perfect life.", { affection: 3 })
      )
    ),
    e2(
      "yaoling",
      "A Seed Kept Warm",
      "Yao Ling now carries a single seed in a silk pouch at her throat. She says it is a promise. If you ask what kind, she says ‘the growing kind.’",
      st(
        "*Yao Ling is very quiet, for her.* “I remember how it ended, Sunlight. You went into the light. And I didn't know what to do. So I did what lingzhi do.” *She looks at her hands.* “I went back to being a mushroom. Under the herb terrace. I slept. I waited.”",
        o("noble", "Tell her she shouldn't have had to wait", "You shouldn't have had to wait in the dark, Yao Ling.", "*She shakes her head.* “It wasn't dark. It was warm. Your terrace.” *She smiles, small.* “I knew you'd come back to water it.”", "I knew. Lingzhi know seasons. He's a season. He comes back.", { affection: 3, trust: 3 }),
        o("intimate", "Hold her close; she's not a mushroom now", "*You draw her into your arms.* You're not a mushroom now.", "*She giggles into your chest.* “No.” *Muffled:* “I'm a girl. A very old girl. And very happy.”", "Warm. Warmer than the terrace. Warmer than anything.", { affection: 4 })
      ),
      st(
        "*She pulls the silk pouch from her collar.* “Before you went, you gave me this. A seed. You said, ‘Plant it when I'm back.’ ” *She holds it out.* “It's still a seed. I didn't know if you were back. Are you?”",
        o("noble", "I'm back. Let's plant it together", "I'm back. Let's plant it together.", "*She squeals, then grabs your hand and drags you toward the terrace.* “Right now! Mm-hm! Before the soil changes its mind!”", "Planting it. With him. The waiting is over.", { affection: 4, trust: 2 }),
        o("charm", "Ask what it'll grow into", "What will it grow into?", "*She grins.* “Don't know! That's the fun part.” *Softer:* “Something that's ours.”", "Ours. A tree that's ours. In three hundred years it'll still be here.", { affection: 3 })
      ),
      st(
        "*Kneeling in the soil, she pats down the earth.* “Promise me, Sunlight. Next time you go, take a seed of me with you.”",
        o("noble", "Promise to carry it", "I'll carry you with me. Always.", "*She pulls a second seed from her hair and presses it into your palm.* “There. Now you can't forget.”", "A piece of me. With him. Wherever he goes.", { affection: 4, trust: 3 }),
        o("intimate", "Say I'd rather carry all of her", "I'd rather carry all of you.", "*She goes scarlet.* “That's... a lot of lingzhi.” *She leans into you anyway.* “...Mm-hm. All right.”", "All of me. He wants all of me. Leaves and roots and all.", { affection: 4 })
      )
    ),
  ],

  // ----------------------------------------------------------------- XIU YIN
  xiuyin: [
    e1(
      "xiuyin",
      "The Blank Line Has Ink",
      "Xiu Yin's array diagrams still show your thread as blank. But now there is a faint second line beside it, in a hand she swears is hers, and she has stopped trying to erase it.",
      st(
        "*Xiu Yin lays a diagram before you, very precisely.* “Your thread. Blank, as before.” *Her finger moves.* “But this... I didn't draw this. A second line, parallel to yours. In my hand. My ink.” *Her voice drops.* “It's... mm. It's my thread. Running next to yours.”",
        o("noble", "You drew it there in another life", "You drew it there yourself, in another life. You never erased it.", "*She folds her hands over her flute and says nothing.* “...I wouldn't erase it.” *Quietly:* “Lovely. Efficient, I mean. Efficient design.”", "My thread beside his. In my own hand. I've never drawn anything that close to anything.", { affection: 3, trust: 2 }),
        o("charm", "Compliment the line, near her ear", "*You lean in and murmur.* It's a beautiful line.", "*She misses a breath, the way she misses a note.* *Her hand finds your sleeve without her noticing.* “...Mm.”", "He said it near my ear. I forgot what a line is.", { affection: 4 }),
        o("villain", "Suggest the Script is copying her hand", "The Script might be forging your hand to bind you to me.", "*She frowns, exact and thoughtful.* “Heaven's ink is gold. This is mine. Black, slightly too much water.” *Softly:* “It's mine.”", "Mine. Even my mistakes in the ink are mine.", { trust: 1, awe: 2 })
      ),
      st(
        "*She plays one soft flute note.* “I dream of a quiet room with a window. You're reading. I'm drawing arrays. No one speaks for hours.” *She looks away.* “It's the nicest thing I've ever dreamed. I didn't think I was allowed to want it.”",
        o("noble", "You had it. Every evening", "You had that room. Every evening. I read; you drew.", "*Her eyes shine.* “Every evening.” *A whisper:* “Then I'd like it again. Please.”", "I said please. To him. And meant it.", { affection: 3, trust: 3 }),
        o("intimate", "Say sometimes we didn't read", "Not every evening was spent reading.", "*Total silence. She turns crimson to the collar.* *Then, very small:* “...Mm.”", "Mm. Mm. Mm.", { affection: 4, awe: 1 })
      ),
      st(
        "*She rolls up the diagram.* “In that life... did I leave the pavilion? Or did I stay inside forever?”",
        o("noble", "You left it to clear your teacher's name", "You left it to clear your teacher's name. You did it.", "*She clutches the scroll.* “I did?” *Exact:* “Then I'll do it again. Earlier.”", "My teacher's name. Cleared. In some life I was brave enough.", { affection: 3, trust: 3, righteous: 1 }),
        o("charm", "You left it for me. Eventually", "You left it for me. Eventually. After I knocked for a month.", "*A tiny laugh.* “A month is fast. For me.”", "A month. He knocked a month. I'd open sooner this time.", { affection: 3 })
      )
    ),
    e2(
      "xiuyin",
      "The Array That Opened the Wheel",
      "Xiu Yin has burnt one of her diagrams: the only one she ever drew perfectly. She keeps the ash in a small jar on her desk and won't explain it to anyone else.",
      st(
        "*Her flute is in her lap, unplayed.* “I remember how it ended. You asked me to draw an array. A great wheel. I drew it perfectly.” *Her voice is very exact and very thin.* “It was the array you walked into. I drew the door that took you away.”",
        o("noble", "Tell her it was a gift, not a crime", "You drew me a door I needed. That's a gift, not a crime.", "*She stares at her hands.* “It felt like a crime.” *Then, very quietly:* “...It was the best work I ever did. I hated it.”", "Best work. Hated it. Both true. He's the only one who could make both true.", { affection: 3, trust: 3 }),
        o("intimate", "Take her hands; they drew me back too", "*You take her hands.* These drew me back too. The second line.", "*She looks at you, startled.* “The line beside yours.” *Breathless:* “Oh. Oh, it was a path back.”", "Not a door away. A path back. I drew both. I didn't know.", { affection: 4, trust: 2 })
      ),
      st(
        "*She looks at the ash-jar on her desk.* “You told me before you went: ‘Draw me a way back, if you can.’ ” *Mm.* “I tried for years. Every array failed. I thought I had failed you.”",
        o("noble", "You didn't fail. I'm here", "You didn't fail. I'm here.", "*She closes her eyes.* “You're here.” *A long breath.* “Then the arrays only needed... time. Efficient. Lovely. Both.”", "Both. Lovely and efficient. I'll stop correcting myself.", { affection: 4, trust: 2 }),
        o("charm", "Say she succeeded; she just didn't see it", "You did it. You just weren't there to watch it work.", "*She laughs, small and wet.* “That's... a formation scholar's worst nightmare.” *Mm.* “And best.”", "Never saw it work. It worked anyway. That's... like faith. I don't do faith.", { affection: 3 })
      ),
      st(
        "*She picks up her flute.* “If you go again... let me draw the array. But let me draw myself into it too.”",
        o("noble", "Promise she'll be in it", "You'll be in it. Your line beside mine.", "*She plays a single note, clear and certain.* “Then I'll start now. It'll take years. Mm. Good.”", "Years. With him. Drawing our way through death. Yes.", { affection: 4, trust: 3 }),
        o("villain", "Say no array will ever need to take me", "No array will ever take me from you again.", "*She studies you.* “That's not a promise you can keep.” *A small smile.* “I'll draw a backup anyway.”", "He promises the impossible. I'll make it possible. That's what I'm for.", { affection: 3, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- GU WEN
  guwen: [
    e1(
      "guwen",
      "A Pulse Taken Before",
      "Gu Wen has started a second folio. It is titled ‘Patient: Reincarnated (Twice)’. The notes are surprisingly detailed for someone you've just met.",
      st(
        "*Gu Wen takes your wrist before you can stop him. Then he keeps holding it.* “Hm. Pulse of a man three times your age.” *Pause.* “I said that before. To you. Not here.” *He lets go, frowning.* “My folio says I've never seen you. My hands disagree.”",
        o("noble", "Tell him he treated me last life", "You treated me in another life, Gu Wen. For years.", "*He considers it the way he considers a symptom.* “Hm.” *Deadpan:* “Then your liver owes me an apology. It's no better.”", "Treated him for years. My hands knew. My hands are better doctors than I am.", { affection: 3, trust: 3 }),
        o("charm", "Ask what his hands diagnose now", "And what do your hands diagnose now?", "*He takes your wrist again.* “Reborn. More than once.” *Dry:* “Prognosis: insufferable.”", "Insufferable. Accurate. I've missed him. I've never met him. Both true.", { affection: 3, awe: 1 }),
        o("villain", "Suggest he's been bribed with my records", "Or someone has sold you my medical records.", "*He snorts.* “Nobody keeps records of you, Sect Master. I checked.”", "He suspects me of being bought. Good instincts. I'm not. I'm his.", { trust: 1, awe: 2 })
      ),
      st(
        "*He opens his chest of medicines.* “I dream of a field clinic at a gate. And Mu Qingyang on a stretcher. And you, holding the boy down while I cut the cauldron's root out of him.” *He looks up.* “The Script wrote that I'd betray him. In the dream, I saved him.”",
        o("noble", "You did. Because I held him for you", "You did. I held him and you cut. Neither of us could have done it alone.", "*He exhales, long.* “Hm.” *Very quietly:* “Then I'm not that man. Good.”", "Not the traitor. The doctor. That's the one I want to be.", { affection: 3, trust: 3, righteous: 1 }),
        o("villain", "Say I let you save him, then used him", "You saved him. Then I kept him on a short leash, for his luck.", "*He wipes his hands on a cloth, slowly, as after surgery.* “Hm.” *He takes your pulse without asking.* “Alive on a leash beats dead free. Medically.”", "Alive. That's the first rule. He kept the boy alive. I'll forgive the leash.", { trust: 1, awe: 2 })
      ),
      st(
        "*He closes the chest.* “So. Do I call you Patient? Or something else?”",
        o("noble", "Brother. You called me brother", "Brother. That's what you called me.", "*He nods, once.* “Brother.” *Dry:* “Then sit still, brother. Your pulse is dreadful.”", "Brother. And a dreadful pulse. Some things carry over.", { affection: 4, trust: 2 }),
        o("charm", "Patient, for now; it's funnier", "Patient, for now. It's funnier.", "*The corner of his mouth moves a quarter of an inch.* “Hm. Agreed.”", "Patient. I'll keep him that. He needs it.", { affection: 3 })
      )
    ),
    e2(
      "guwen",
      "Cause of Death: Voluntary",
      "Gu Wen has torn one page out of his folio and burnt it. When asked, he says it was a misdiagnosis. He has never misdiagnosed anything.",
      st(
        "*Gu Wen sits across from you with his folio closed.* “Remembered the end, brother. You went into the wheel. I was there. I took your pulse until it stopped.” *Hm.* “Then I had to write the certificate. Cause of death.” *He looks at his hands.* “I wrote ‘voluntary’. It's the only time I've ever lied in a folio.”",
        o("noble", "It wasn't a lie. I chose it", "It wasn't a lie. I chose to go.", "*He shakes his head slowly.* “A man who chooses that isn't well.” *Quietly:* “Or he's braver than any of my patients. I couldn't tell which.”", "He chose. I couldn't stop him. I can't diagnose courage. It's not in the folio.", { affection: 3, trust: 3 }),
        o("intimate", "Give him your wrist; it's beating", "*You give him your wrist.* Check again.", "*He takes it, two fingers on the pulse, and counts a full minute by the water clock.* “Hm.” *His voice is rough.* “Regular. Stubborn. Good.”", "It's beating. I'll check it every day. He can't stop me.", { affection: 4 })
      ),
      st(
        "*He opens the folio to a blank page.* “You asked me to look after the boy. Mu Qingyang. I did. He's an old man now, somewhere in that other life. He named his son after you.” *Hm.* “Very embarrassing for the son.”",
        o("charm", "Laugh at the poor child's name", "Poor child. Did he at least grow into it?", "*Gu Wen's mouth twitches.* “He became a pastry chef. Very gentle. Nothing like you.”", "He laughed. Last time, nobody laughed after he went.", { affection: 3 }),
        o("noble", "Thank him for keeping the boy alive", "Thank you for keeping him alive, brother. That mattered most.", "*He nods.* “It did.” *Hm.* “Second most.”", "Second most. The first was him. He knows.", { affection: 3, trust: 3 })
      ),
      st(
        "*He writes a line, then turns the folio toward you.* “New prescription. ‘Patient is not to die voluntarily without consulting his physician.’ Sign it.”",
        o("noble", "Sign it", "*You sign.*", "*He blots it carefully.* “Good. Compliance noted.” *He doesn't let go of the page for a moment.*", "Signed. Binding. As binding as anything medicine can make.", { affection: 4, trust: 3 }),
        o("villain", "Sign, with a counter-clause for him", "*You sign, then add:* ‘Nor his physician.’", "*He reads it and laughs, short.* “Hm. Fair.”", "Both of us, then. Neither dies alone. Good medicine.", { affection: 3, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- XUAN JI (sovereign)
  xuanji: [
    e1(
      "xuanji",
      "You'll Tell Me Your Age",
      "Matron Xuan Ji has stopped asking your age. She sets out a cup for you that is far older than the others, from the deepest of the Sanctuary's vaults, and smiles.",
      st(
        "*Matron Xuan Ji pours, then pauses with the pot in the air.* “I was going to ask your age, young man. That's what I do. And then the answer came to me before the question.” *She sets the pot down slowly.* “Older than this Sanctuary. Isn't it.” *Mm.* “I have never guessed a man's age in my life. I'm always told, over my tea.”",
        o("noble", "Tell her she asked, in another life", "You asked, in another life, over this very tea. I didn't answer then either.", "*She lifts her cup.* “Mm. We'll see.” *A sip.* “...No. We won't see. I already know.”", "Another life, and he still wouldn't tell me his age over my tea. I'm consistent. So is he.", { affection: 3, trust: 2 }),
        o("charm", "Say she guessed a few years too young", "You're a few years short. I'm flattered.", "*She laughs, warm and slow.* “Young man, I'm always generous with men I like.”", "A few years short, he says. Of what, he doesn't say. I'll get it out of him.", { affection: 3, awe: 1 }),
        o("villain", "Ask what else the tea told her", "And what else has the tea been telling you?", "*She looks at you over the rim.* “That you'll stay for a second cup.” *Mm.* “And a third. It's always right.”", "Third cup. Then I feed him peaches. The tea knows. I know.", { affection: 2, awe: 2 })
      ),
      st(
        "*She feeds you a slice of spirit peach from her fingertips, lingering.* “I dream of a letter. Written in my hand, with my springwater ink. Addressed to you.” *Unhurried:* “I can never read it in the dream. I wake just before.”",
        o("noble", "Tell her you never read it either", "I never read it either. I'd gone before it arrived.", "*Her fingers stop at your lips.* “Gone.” *A slow breath.* “Then I'll have to write it again. Better.”", "He never read it. Two lives, one letter, unread. I'll write it again.", { affection: 3, trust: 3 }),
        o("intimate", "Ask her to tell you what it said", "Tell me what it said. In person.", "*She smiles, slow.* “Some things are better in ink.” *Mm.* “And some are better in person. We'll see which.”", "In person. Over tea. Over more than tea.", { affection: 4 })
      ),
      st(
        "*She refills your cup.* “In that life, young man. Did I bury you too? Like everyone else?”",
        o("noble", "No. I wasn't buried. I went on ahead", "No. There was no burial. I went on ahead.", "*She sets the pot down.* “On ahead.” *Mm.* “That's a better way to say it. I'll use it.”", "Not buried. On ahead. I won't bury him. I've buried enough.", { affection: 3, trust: 3 }),
        o("charm", "You outlived me in looks, at least", "You outlived me in looks, at least.", "*She laughs, a real laugh.* “Young man, I outlive everyone in looks.” *Mm.* “It's my tea.”", "He makes me laugh about death. I've buried a husband. Nobody made me laugh about it.", { affection: 3 })
      )
    ),
    e2(
      "xuanji",
      "The Letter, Finished",
      "A sealed letter now waits under Matron Xuan Ji's teapot. It is addressed to you. She says you may read it when you're old enough. She is not joking, and she is.",
      st(
        "*No tea poured. That's how you know.* “I remember how it ended, young man. You came to my spring before the wheel. You drank one cup. You didn't stay for the second.” *Mm.* “I sat with the second cup until the steam stopped rising. Then I wrote the letter.”",
        o("noble", "Drink the second cup now", "Pour the second cup. I'll stay for it.", "*She pours, slowly.* *Her hand is not quite steady, for the first time in two hundred years.* “Drink it hot. That's the rule.”", "Hot. He's drinking it hot. The steam is still rising.", { affection: 4, trust: 2 }),
        o("intimate", "Take her hand across the table", "*You take her hand across the table.*", "*She lets you.* “Mm.” *A long silence.* “...We'll see,” she says, and doesn't let go.", "We'll see. I always say it. I've seen.", { affection: 4 })
      ),
      st(
        "*She takes a sealed letter from under the pot.* “I rewrote it. Same words, I think. ‘Come back, and I'll tell you my age too.’ ” *She smiles, faintly.* “Two hundred and thirty, plus a life. That's my secret. I'm older than I say.”",
        o("charm", "Say she doesn't look a day over a life", "You don't look a day over two hundred and thirty.", "*She laughs aloud.* “Flatterer.” *Mm.* “However old you are, you still flirt like a scholar.”", "He flirts. Two lives. Same flirting. Same me, blushing.", { affection: 4 }),
        o("noble", "Thank her for telling me", "Thank you for telling me. I know what that costs you.", "*She nods slowly.* “It costs a cup of tea.” *Quietly:* “And a husband's ghost. I'm ready to pay it.”", "Ready. After two hundred years. Ready.", { affection: 3, trust: 3 })
      ),
      st(
        "*She lays the letter in your hands.* “Don't open it, young man. Keep it. And when you think of leaving, come drink with me first.”",
        o("noble", "Promise to always come for tea first", "I'll always come for tea first.", "*She pours another cup.* “Then you'll never leave. My tea's that good.”", "He'll come first. He'll stay. My tea's that good.", { affection: 4, trust: 3 }),
        o("intimate", "Open it now, in front of her", "*You break the seal.*", "*She doesn't stop you.* *You read; she watches; neither speaks.* *Then she takes the letter back, folds it, and tucks it into your sleeve herself.* “Mm. Last time you read it on our wedding night.” *She pats your hand, eyes bright.* “This time, young man, you'll have to court a widow properly first. I'm told it's very good for the character.”", "He read it. All of it. And he's still here. I'll make him earn the rest. Slowly, the way I like my tea.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- QIN SHUANG
  qinshuang: [
    e1(
      "qinshuang",
      "Forty-Two, Again",
      "Qin Shuang's tally wall has a single mark at the top in a different colour, labelled ‘42: doesn't count, other life’. She insists it counts.",
      st(
        "*Qin Shuang lands in front of you, sabre crackling.* “That's forty-one! I've lost forty-one to my cousin!” *She stops.* “And forty-two... I won. I remember winning. With you behind me.” *She glares.* “That doesn't count! I never fought forty-two!”",
        o("noble", "You did. In another life", "You fought it in another life. You won.", "*She stares.* “...I won.” *Then, very loud:* “Then it counts!”", "Forty-two. Won. Counts. Doesn't count. COUNTS.", { affection: 3, trust: 2 }),
        o("charm", "Tell her she's welcome to win it again", "Win it again, then. I'll stand behind you.", "*Scarlet.* “I don't need anyone behind me!” *Pause.* “...Where exactly would you stand?”", "Behind me. Like the dream. I'm not blushing. It's the lightning.", { affection: 4 }),
        o("villain", "Say she lost because Haoran stole her luck", "You lost forty-one because Haoran stole your luck. I gave it back once.", "*Her sabre goes still.* “He stole it.” *Teeth bared:* “I knew it. I KNEW it.”", "Stolen. Every loss. And he gave it back. Of course he did.", { awe: 3, trust: 1 })
      ),
      st(
        "*She drops onto the gate arch, legs swinging.* “I dream about a shield. Me. I'm the shield. The Script wrote me as my cousin's shield, to die in front of him.” *Short:* “In the dream I'm in front of you instead. And I don't die.”",
        o("noble", "You didn't. You were too stubborn", "You didn't die. You were too stubborn and too fast.", "*She grins, fierce.* “Of course I was!” *Quieter:* “...Good.”", "Too stubborn to die. That's me. That's definitely me.", { affection: 3, trust: 3 }),
        o("villain", "Say I didn't need a shield. I needed you", "I didn't need a shield. I needed a rival.", "*She sits up straight.* “A rival.” *She points her sabre at you.* “Then fight me!”", "A rival. Not a shield. A rival. That's better than anything.", { affection: 3, awe: 2 })
      ),
      st(
        "*She hops down.* “So in that life. Was I still your rival? Or... something else?”",
        o("intimate", "Both", "Both.", "*She turns completely red, opens her mouth, closes it, and raises her sabre.* “AGAIN!”", "Both. BOTH. I'm going to hit something.", { affection: 4, awe: 1 }),
        o("charm", "Rival, mostly. You kept score", "Rival, mostly. You kept score of everything.", "*She brightens.* “Everything? Even...” *She stops.* “Never mind! Again!”", "Everything. I kept score of everything. I wonder what else I counted.", { affection: 3 })
      )
    ),
    e2(
      "qinshuang",
      "A Rematch With the Wheel",
      "Qin Shuang has added a new opponent to her tally wall: ‘The Wheel. 0–1.’ She glares at it every morning.",
      st(
        "*She isn't loud tonight.* “I remember how it ended. You went into that wheel. And I drew my sabre and I charged it.” *Very short:* “It threw me across the courtyard. Broke three ribs.” *She glares at the floor.* “I lost. That doesn't count.”",
        o("noble", "Thank her for charging it", "You charged Heaven's own wheel for me. Thank you.", "*She sniffs hard.* “Didn't work.” *A pause.* “...Would again.”", "Would again. Will again. Three ribs. Thirty ribs.", { affection: 3, trust: 3 }),
        o("charm", "Say that's the bravest loss ever recorded", "That's the bravest loss in the history of your tally.", "*She turns red.* “It's still a loss.” *Short:* “...Bravest?”", "Bravest. He said bravest. I'll carve that.", { affection: 4 })
      ),
      st(
        "*She looks at you.* “You said something before you went. ‘Keep the score. I'm not done losing to you.’ ” *She grips her sabre.* “Are you? Done?”",
        o("charm", "Never. Spar me now", "Never. Spar with me now.", "*She's on her feet in a heartbeat.* “AGAIN!” *She loses. She laughs. She's crying a little and doesn't care.*", "Again. Again. He's back. Again.", { affection: 4, awe: 1 }),
        o("noble", "Say I'll lose to her on purpose someday", "Someday I'll lose to you. Honestly. I promise.", "*She points her sabre.* “Not on purpose! Honestly!”", "Honest loss. He promised. I'll earn it.", { affection: 3, trust: 2 })
      ),
      st(
        "*She sheathes her sabre.* “Next time you go to the wheel, I'm coming. Not charging it. Beside you.” *Short:* “That's a challenge.”",
        o("noble", "Accept the challenge", "Challenge accepted.", "*She grins, fierce and wet.* “That's forty-three, then.”", "Forty-three. The one that matters.", { affection: 4, trust: 3 }),
        o("intimate", "Lean in mid-sentence", "*You lean in before she can finish shouting, and stop a breath from her mouth.*", "*Total silence. Lightning fizzles harmlessly off her sabre.* “...You did that last life,” she whispers. “I remember. You didn't stop.” *She plants a fist on your chest, scarlet, and doesn't push.* “This life you have to earn it. Pin me first. Then it counts.”", "Almost. He almost. This life I'm winning that one too.", { affection: 4 })
      )
    ),
  ],

  // ----------------------------------------------------------------- YING XUE
  yingxue: [
    e1(
      "yingxue",
      "Old Spoor",
      "Ying Xue now brings you a kill every morning, as usual. Today there were two. She says the second was for ‘the other you’.",
      st(
        "*Ying Xue crouches on the gatepost, sniffing the wind.* “Tracked you from the river.” *She frowns.* “Wrong. Followed you from the river. Old trail. Mine beside it.” *She drops down.* “Never walked that trail. My feet have. Explain, Big Cat.”",
        o("noble", "We walked it together last life", "We walked it together, in another life. Many times.", "*She sniffs again.* “Hm. Smells true.” *Deadpan:* “Wind's turned. Toward you.”", "Old trail. Mine beside his. The wind always knew.", { affection: 3, trust: 2 }),
        o("charm", "Say she called me Big Cat before we met", "You called me Big Cat before I said a word.", "*Shrug.* “Fits.” *She settles against your side.* “Warm, too. Same as before.”", "Same as before. I've never been before. Warm.", { affection: 4 }),
        o("villain", "Say a good tracker knows her prey", "Or you simply know a predator's trail when you see it.", "*Amber eyes, steady.* “Not prey.” *Dry:* “Never prey. You're the other thing.”", "Not prey. Pack. I know pack.", { awe: 2, trust: 1 })
      ),
      st(
        "*She shrugs off her wolf-fur cloak.* “Dream. Star-tomb. Sealed door. I'm on the other side. Dying.” *Flat:* “You open it. Carry me home.” *Pause.* “I don't get carried.”",
        o("noble", "You let me, that once", "You let me carry you, that once. You complained the whole way.", "*Her mouth twitches.* “Sounds right.” *Pause.* “Thanks. For that one.”", "Thanks. I never say thanks. Said it.", { affection: 3, trust: 3 }),
        o("charm", "You were lighter than you look", "You were lighter than you look. Mostly fur.", "*She snorts.* “Mostly teeth.” *She leans harder against you.*", "Mostly teeth. And now mostly leaning on him.", { affection: 3 })
      ),
      st(
        "*She sniffs once more.* “Last life. Did I stay? Or go back to the snow?”",
        o("noble", "You stayed. You hated the summers", "You stayed. You complained about every summer.", "*She nods slowly.* “Summers are bad.” *Pause.* “Stayed anyway. Good.”", "Stayed. Summers and all. That's how I know it was real.", { affection: 3, trust: 2 }),
        o("intimate", "You stayed; mostly by my fire", "You stayed. Mostly by my fire, wearing very little.", "*Completely deadpan:* “Practical.” *Pause.* “...Still practical.”", "Practical. Very practical. Warmest thing in the room.", { affection: 4, awe: 1 })
      )
    ),
    e2(
      "yingxue",
      "Carried Home",
      "Ying Xue has stopped leaving Cloudpeak at the first snow. She says the wind told her to stay. The wind has never told her anything she didn't want to hear.",
      st(
        "*She brings no kill tonight.* “Remembered the end.” *Sniffs.* “You went into the wheel. Left your robe. I carried it home. To the snow.” *Flat:* “Buried my face in it a month. Smelled you. Then it stopped smelling like you.”",
        o("noble", "Tell her she kept me alive, in a way", "You kept me alive, in a way. As long as it smelled of me.", "*She nods.* “A month.” *Very quiet:* “Short month.”", "Short. Every month is short when it's the last one.", { affection: 3, trust: 3 }),
        o("intimate", "Offer her my robe now", "*You shrug off your outer robe and drape it on her shoulders.*", "*She buries her nose in the collar, eyes closed.* “...Wind's turned.” *She doesn't take it off.*", "Fresh. Warm. Not fading. Mine to keep.", { affection: 4 })
      ),
      st(
        "*She looks at the snow beyond the window.* “You said, before. ‘Track me down.’ ” *Dry:* “I tried. No trail. First time I couldn't track something.”",
        o("noble", "You did, in the end. You found me first", "You found me. First of anyone. At the river.", "*She sniffs.* “...Did.” *A rare smile.* “Best hunt I ever had.”", "Found him. Best hunt. Never letting this trail go cold.", { affection: 4, trust: 2 }),
        o("charm", "Say I left the worst trail on purpose", "I left the worst trail in the Nine Provinces. To see if you'd manage.", "*Cold stare.* “Rude.” *Pause.* “Managed.”", "Managed. Of course I managed. I'm the best.", { affection: 3, awe: 1 })
      ),
      st(
        "*She curls against your side, wrapped in your robe.* “Next time. Leave a trail.”",
        o("noble", "Promise a trail she can follow", "I'll leave you a trail, wherever I go.", "*She nods.* “Good.” *Practical:* “I'll follow it.”", "Trail. Promised. I'll follow it into the sky if I have to.", { affection: 4, trust: 3 }),
        o("villain", "Say she'd follow without one", "You'd follow me without a trail.", "*Sniffs.* “Yes.” *Deadpan:* “Just slower.”", "He knows I would. That's pack.", { affection: 3, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- YAN FEIYAN
  yanfeiyan: [
    e1(
      "yanfeiyan",
      "How Many?",
      "Yan Feiyan has started a ration list headed ‘Second Campaign’. His men don't know what the first one was. He does, now.",
      st(
        "*Yan Feiyan stands before you with the ration list.* “How many?” *It's what he always asks.* *Before you can answer, he does.* “Eight hundred. And none hungry.” *He stands at ease and says nothing, a marshal waiting for the last runner.* “That's your line, My Lord. Not mine. I've never heard you say it.”",
        o("noble", "I said it to you last life, often", "I said it to you every morning, in another life.", "*His hoarse voice cracks.* “None hungry.” *He salutes, rigid.* “Noted. Carry on.” *His eyes are wet.*", "None hungry. Every morning. In some life I heard that every morning.", { affection: 3, trust: 3 }),
        o("charm", "Ask if he's eaten yet today", "And have you eaten today, Marshal?", "*He blinks.* “...That's my question.” *A raw laugh.* “No. Not yet. Men first.”", "He asks me. Nobody asks me. Except him. In both lives.", { affection: 3 }),
        o("villain", "Say a good officer remembers his orders", "A good officer remembers his orders. Even from another life.", "*He snaps to attention.* “Yes, My Lord.” *He rubs the rope-burn on his wrist.* “...Brother. I nearly said brother.”", "Nearly said brother. Discipline. Slipping.", { trust: 2, awe: 2 })
      ),
      st(
        "*He pockets a dried bun.* “I dream of the rebel the Script needs. Me. Leading my men against the Son of Destiny, to be cut down.” *Short:* “In the dream my men eat instead. And I don't rebel. I don't need to.”",
        o("noble", "You never needed to. I fed them", "You never needed to rebel. I fed your men.", "*His jaw works.* “That's all it took.” *Quietly:* “Heaven could have done it. Never did.”", "All it took. A full granary. Heaven never thought of it.", { affection: 3, trust: 3, righteous: 1 }),
        o("villain", "You rebelled. Against Heaven, with me", "You rebelled. Just not against the hero. Against Heaven, with me.", "*A grim smile.* “Better target.”", "Better target. Better general. Better war.", { trust: 2, awe: 2 })
      ),
      st(
        "*He sets down the list.* “My Lord or Brother, then. Which?”",
        o("noble", "Brother. You swore it once", "Brother. You swore it once already.", "*He kneels, then stands, then laughs, hoarse.* “Noted, Brother. Carry on.”", "Brother. The oath carried over. Good.", { affection: 4, trust: 2 }),
        o("charm", "My Lord, until the granary's full", "My Lord, until the granary's full. Then Brother.", "*He nods sharply.* “Then I'll fill it by winter.”", "By winter. I'll fill it with my own hands.", { affection: 3 })
      )
    ),
    e2(
      "yanfeiyan",
      "Parade Rest at the Wheel",
      "The Northern Iron Legion has added a new drill: standing at parade rest in silence for the length of one breath, every dawn. Yan Feiyan says it's for someone who went on ahead.",
      st(
        "*He brings no ration list.* “Remembered the end, Brother.” *Hoarse.* “You went into the wheel. I stood the whole legion at parade rest in the courtyard. Twenty-two hundred men. Full bellies.” *Short:* “Nobody moved till dawn.”",
        o("noble", "Thank him for the honour", "You honoured me better than any emperor's funeral.", "*He shakes his head.* “Not a funeral. A watch.” *Very short:* “We were waiting.”", "A watch. Not a funeral. Men on watch wait for someone to come back.", { affection: 3, trust: 3 }),
        o("intimate", "Ask him if he'd eaten that night", "Had you eaten, that night?", "*He looks down at his empty bowl.* “No.” *Rough:* “First time in years I forgot.”", "Forgot to eat. Him gone. Forgot.", { affection: 4, trust: 1 })
      ),
      st(
        "*He pulls a dried bun from his pocket and breaks it in two.* “You said before you went: ‘Feed them for me.’ I did. Twenty years. Granaries never emptied.” *He hands you half.* “Eat. That's an order, Brother.”",
        o("noble", "Eat it with him", "*You eat it with him.*", "*He watches you eat, then eats his own.* “Good.” *Hoarse:* “Now everyone's eaten.”", "Everyone's eaten. Including him. Including me.", { affection: 4, trust: 2 }),
        o("charm", "Say it's stale", "It's stale, Marshal.", "*A cracked laugh.* “Twenty years in my pocket. Of course it's stale.”", "He jokes. I laugh. My men will hear it.", { affection: 3 })
      ),
      st(
        "*He stands to attention.* “Next time. You give the order. The legion goes with you.”",
        o("noble", "Promise not to leave them behind", "I won't leave the legion behind again.", "*He salutes, slow and perfect.* “Noted. Carry on, Brother.”", "Not behind. Never again. Noted.", { affection: 4, trust: 3 }),
        o("villain", "Say some campaigns are for one man only", "Some campaigns are for one man, Marshal.", "*His jaw sets.* “Then I'll hold the gate.” *Pause.* “Full bellies. Waiting.”", "Then I wait. With rations. He'll come back hungry.", { trust: 2, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- LENG SHUANG (sovereign)
  lengshuang: [
    e1(
      "lengshuang",
      "The Gauntlet Removed",
      "Queen Leng Shuang has begun removing one gauntlet before you enter her throne room. She tells her guards it is a new court custom. They do not believe her.",
      st(
        "*The Frozen Citadel. Leng Shuang begins, as always:* “Kneel…” *and stops.* *Then, without a word, she removes one white gauntlet and holds out her bare hand.* *She stares at it as though it belonged to someone else.* “...We did not intend that.” *Long silence.* “That is a near-proposal in Frostveil. Explain why Our hand did it.”",
        o("noble", "Your hand remembers another life", "Your hand remembers. In another life, I warmed it often.", "*Silence, long enough to freeze breath.* “Often.” *Very quietly, the I:* “...I believe it. I don't know why I believe it.”", "I. I said I. Twice in one breath. That has not happened in ten years.", { affection: 3, trust: 2 }),
        o("intimate", "Take her hand and warm it", "*You take her bare hand between yours and warm it.*", "*She does not move. Her eyes close for one breath.* “That is all,” she says, and does not take it back.", "That is all. It is not all. It is everything.", { affection: 4, awe: 1 }),
        o("villain", "Say even queens remember who conquered them", "Even a queen remembers who conquered her.", "*Frost spreads across the throne room.* “No one conquered Us.” *A pause.* “...You did not conquer. You were invited. That is worse.”", "Invited. Not conquered. My hand invited him. Traitor hand.", { awe: 3, trust: 1 })
      ),
      st(
        "*She lets you hold her hand.* “We dream of warm hands. Ours, cold. Yours, warm. A prophecy said We would yield to a wandering swordsman.” *A long silence.* “We yielded to no swordsman. In the dream, We yielded to warmth.”",
        o("noble", "You never yielded. You chose", "You never yielded. You chose. There's a difference.", "*Her fingers tighten on yours.* “...There is.” *Then:* “That is all.” *She does not let go.*", "Chose. Not yielded. I can live with chose.", { affection: 3, trust: 3 }),
        o("charm", "Say the swordsman was very disappointed", "Qin Haoran was very disappointed.", "*The faintest crack of a smile.* “Good.” *Frost on the window thickens.* “Very good.”", "Disappointed. The destined swordsman. Delightful.", { affection: 3, awe: 1 })
      ),
      st(
        "*She draws her hand back at last, slowly.* “Then one question, and We will not repeat it. In that life, were We happy?”",
        o("noble", "Yes. You laughed, once a year, at me", "Yes. You laughed once a year. Always at me.", "*Silence.* *Then, very softly, she laughs.* “...That is all.”", "Once a year. Twice this year. I am already ahead.", { affection: 4, trust: 2 }),
        o("intimate", "Yes. Warm hands, every night", "Yes. Warm hands. Every night.", "*She looks away. Her ears are faintly pink, which is impossible in Frostveil.* “That is all.” *A breath.* “...It is not all.”", "Every night. He said it in my throne room. Before my guards. I will not freeze him for it.", { affection: 4, awe: 1 })
      )
    ),
    e2(
      "lengshuang",
      "Cold Hands at the Wheel",
      "Queen Leng Shuang now keeps one gauntlet off at all times in your presence. When the court asks why, she says, ‘Because We were cold once, for twenty years.’",
      st(
        "*She dismisses the court. Then, for the first time, she steps down from the throne.* “I remember how it ended. You went into the wheel. I held your hand to the last. When it was gone, mine was cold.” *Flat.* “It stayed cold twenty years. Frostveil's healers could not warm it.”",
        o("noble", "Warm it now", "*You take both her hands and hold them until they're warm.*", "*She stands perfectly still.* “...Warm.” *Barely:* “Twenty years and one breath.”", "Warm. One breath. It is enough. It is not enough. Again.", { affection: 4, trust: 2 }),
        o("intimate", "Draw her into your arms", "*You draw her into your arms, crown and all.*", "*She stiffens, then lets her forehead rest against your shoulder.* “That is not protocol.” *A breath.* “Do not stop.”", "Not protocol. A Snow Queen in someone's arms. Let the court freeze.", { affection: 4 })
      ),
      st(
        "*She speaks into your shoulder.* “You said, before you went: ‘Don't let your hands freeze. I'll want to hold them.’ We failed. They froze.”",
        o("noble", "They were waiting, not frozen", "They weren't frozen. They were waiting.", "*She lifts her head.* “...Waiting.” *She almost smiles.* “That is a kinder word. We will adopt it.”", "Waiting. Not frozen. A queen can wait. A queen cannot freeze.", { affection: 3, trust: 3 }),
        o("villain", "Say only I may warm them", "Then only I will warm them. No one else.", "*Her eyes glint.* “No one else has ever tried.” *Then:* “We will have it decreed.”", "Decreed. He would claim me. I would let him. Both true.", { affection: 3, awe: 2 })
      ),
      st(
        "*She pulls off the second gauntlet too, and holds out both bare hands.* “In Frostveil this is a marriage vow. We are asking you to take it. Or refuse it. We will not ask twice.”",
        o("noble", "Take both hands", "*You take both her hands.*", "*She closes her eyes.* “Sworn.” *And then, at last, plainly:* “I am not cold.”", "Sworn. Twice. Two lives. Warm.", { affection: 4, trust: 3 }),
        o("intimate", "Take them, and kiss each palm", "*You take them, and kiss each palm in turn.*", "*Her breath catches.* “That is...” *She does not finish. She leans in until her brow rests against yours, and the ice on the throne room windows begins to weep.* “Last time, I kissed you here,” she says, very low. “I remember the taste of it.” *She does not close the distance.* “This time I will choose the hour. That is all.”", "The windows are melting. Let them. The rest, when I command it.", { affection: 4, awe: 1 })
      )
    ),
  ],
};

// =====================================================================================
// Batch C: Ashen Wastes, Velvet Abyss, Upper Citadel, Starfall, Eclipse
// =====================================================================================
const TALKS_C: Record<string, CompanionTalk[]> = {
  // ----------------------------------------------------------------- DUGU XUE
  duguxue: [
    e1(
      "duguxue",
      "Graded Before It Happened",
      "Dugu Xue has started grading everything you do aloud, kisses and sword-forms alike. Half her grades refer to bouts you haven't fought yet. She refuses to stop.",
      st(
        "*Dugu Xue blocks your first cut in the Arena, then your second, then laughs, and it isn't her usual laugh.* “By the Tomb. I know your guard. I know where it opens.” *She lowers her blade.* “Sloppy on the left. Always was.” *Her grin falters.* “Always was? I met you this month.”",
        o("noble", "You learned it in another life", "You learned that opening in another life. You hit it often.", "*She stares at her sword.* “Another life.” *Then the grin is back, wilder.* “Good. Then I've a head start on killing you.”", "Another life and I still knew his guard. The Tomb keeps its blades sharp across deaths.", { affection: 3, trust: 2 }),
        o("charm", "Ask what else she grades about me", "What else do you grade me on, I wonder?", "*She looks you up and down, slowly.* “Kissing.” *She blinks.* “...I haven't kissed you. Why do I know it's a six?”", "A six. Sloppy guard. Again. My mouth knows a rematch is owed.", { affection: 4, awe: 1 }),
        o("villain", "Close the opening and cut her instead", "*You close the left guard and nick her sleeve.* Not any more.", "*She roars with delight.* “Changed it! You changed it for me!” *She lunges again.* “Again!”", "He fixed the flaw because I knew it. A man who learns from a corpse's memory. Perfect.", { affection: 2, awe: 3 })
      ),
      st(
        "*Later, she sits on the Arena wall with her broken sword across her knees.* “I dream of a boy humming in the Tomb. The one I couldn't save. And you're there, humming the same tune.” *She doesn't laugh.* “Nobody knows that tune. Nobody living.”",
        o("noble", "You taught it to me, once, at night", "You hummed it to me once, at night. You said it was the only soft thing you owned.", "*Her hand closes on the broken blade.* “...Did I.” *Rough:* “Then I trusted you more than my sword.”", "I gave him the boy's tune. I don't give that to anyone. I gave it.", { affection: 3, trust: 3 }),
        o("intimate", "Hum it for her now", "*You hum the tune, quietly.*", "*She closes her eyes and doesn't move until you finish.* “...Company.” *Gruff:* “Stay a bit. That's all. Company.”", "Company. I asked. I never ask. The Tomb can mock me.", { affection: 4 })
      ),
      st(
        "*She sheathes the whole sword.* “In that life. Did I cut Heaven's page? Or marry the war-god like a good little sword-wife?”",
        o("noble", "You cut it clean in half", "You cut it clean in half. Duan Lie never got near you.", "*She barks a laugh.* “Of course.” *She slaps your shoulder.* “I'll do it neater this time.”", "Cut in half. Neater this time. Good.", { affection: 3, trust: 2 }),
        o("villain", "You cut him, and I held his luck", "You cut the war-god down and I took his luck. We were a fine pair.", "*Her eyes glitter.* “A fine pair.” *Pause.* “...Pair. I like that word on you.”", "Pair. Blade and hand. I'll have that again.", { affection: 3, awe: 2, demon: 1 })
      )
    ),
    e2(
      "duguxue",
      "Sworn to the Edge",
      "Dugu Xue has started wearing the broken sword on her hip instead of her back, closer to her hand. She says the edge is nearer now. She means you.",
      st(
        "*She comes to you without a blade, which has never happened.* “Remembered the end. You walked to that wheel. I swore I'd follow you to the edge of anything.” *Short, hard:* “So I tried to cut the wheel. My sword shattered. Second broken sword of my life.”",
        o("noble", "Thank her for trying", "You tried to cut Heaven's wheel for me. No one else would have dared.", "*She laughs, ragged.* “Dared. Failed.” *Pause.* “...Would again.”", "Would again. Every time. Third sword, fourth, tenth.", { affection: 3, trust: 3 }),
        o("intimate", "Take her empty sword hand", "*You take her empty sword hand.*", "*She looks at your fingers around hers.* “Bad guard,” she mutters, and doesn't pull away.", "Bad guard. Good hand. Staying.", { affection: 4 })
      ),
      st(
        "*She turns her hand over.* “You said, before. ‘Next time, cross swords with me on the first day. Don't wait.’ ” *Her grin flickers.* “I came through your gate swinging. Did I get it right?”",
        o("noble", "[Tempered her] You did. And I didn't kill you", "You did. And I showed you a sword that protects.", "*She nods slowly.* “That's what you did last time too.” *Rough:* “Same lesson. Better student.”", "Same lesson. I listened faster. Good.", { affection: 3, trust: 3 }, { req: { flag: "dugu_xue_tempered" } }),
        o("charm", "You got it right. Loudly", "You got it right. Loudly. My gate guards are still hiding.", "*She laughs, a real one.* “Good. Weak guards.”", "Loudly. That's me. That's always me.", { affection: 3 }),
        o("villain", "You did, and I bled you for it", "You did. And I made you bleed for the privilege.", "*Her eyes light.* “You did.” *She touches the scar on her collarbone.* “Best wound I own.”", "Best wound. From him. I'll keep it forever.", { affection: 3, awe: 2 })
      ),
      st(
        "*She draws the broken sword and lays it across your knees.* “Sworn to the edge. Say it back.”",
        o("noble", "Swear it back", "Sworn to the edge. Yours and mine.", "*She grins, fierce and wet-eyed.* “Good.” *She slams the sword back into its sheath.* “Now spar with me before I do something soft.”", "Said it back. Sworn. Now hit something.", { affection: 4, trust: 3 }),
        o("intimate", "Pin her to the wall instead", "*You stand, take her by the waist and pin her to the Arena wall.*", "*She laughs, an inch from your mouth, and stops you there with one hand flat on your chest.* “Better guard,” she breathes. “Eight.” *She doesn't push you away. She doesn't let you closer either.* “I remember where this went last time. All night. The morning after.” *Her grin goes crooked.* “This life I haven't won it yet. I don't take what I haven't won.”", "Remembered the night. Didn't take it. I'll win it in this life, fair, and then it's mine twice.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- YAN MING
  yanming: [
    e1(
      "yanming",
      "A Hilt Without Measurements",
      "Yan Ming has hung a sword-hilt on the forge wall that fits your hand exactly. She forged it before she ever measured you. She calls it her ‘ghost commission’.",
      st(
        "*Yan Ming slaps a sword-hilt into your palm, laughing.* “Try that, Sovereign!” *It fits perfectly.* *Her laugh dies.* “...I didn't measure you. I made that last night, half asleep. My hands just knew the width of your grip.” *She stares at the hilt.* “I'm scared, a bit. That's new.”",
        o("noble", "Your hands made it before, in another life", "Your hands made it before. In another life you forged me a whole blade.", "*She wipes soot across her cheek.* “Another life.” *A big, shaky laugh.* “Then the me back there had excellent work ethic.”", "I forged for him before. My hands remember his grip like a song.", { affection: 3, trust: 2 }),
        o("charm", "Say her hands know a lot about me", "Your hands seem to know a great deal about me.", "*She grins, bold again.* “Do they?” *She thumbs a callus on your palm.* “Mm. Yes. They do.”", "They do. Every callus. Like I've traced them before. I have.", { affection: 4, awe: 1 }),
        o("villain", "Ask if she's forged anything else in her sleep", "Have you forged anything else in your sleep?", "*Her smile vanishes.* “The halberd. Every night. The one I must never make.” *Quietly:* “But last night it was your hilt instead.”", "His hilt replaced the halberd. Maybe the dream is changing. Maybe he changed it.", { trust: 2, awe: 2 })
      ),
      st(
        "*She stokes the furnace.* “I dream of a twelfth crack. In a blade I love. And you, sitting with me all night while I fix it.” *Her voice drops.* “I never let anyone watch me fix a flaw. Shameful, for a smith.”",
        o("noble", "It wasn't shameful. It was trust", "It wasn't shameful. You trusted me to see the flaw.", "*She turns the hammer in her hand, haft to head.* “Trust.” *A small laugh.* “Quench that word in cold water and it's the same as love, you know.”", "Trust. Love. Same steel, different temper.", { affection: 3, trust: 3 }),
        o("intimate", "Say I'll sit with her again tonight", "I'll sit with you again tonight, if you want.", "*She leans her bare forearms on your chest.* “Want? Sovereign, I'll hold you to it.”", "Tonight. Him by the forge. Me. Again.", { affection: 4 })
      ),
      st(
        "*She hangs the hilt on the wall.* “So in that life, did the war-god get his halberd? Did I make it?”",
        o("noble", "Never. You refused", "Never. You refused, and the Script had to make do.", "*She whoops.* “Ha! Good!” *She slaps her hammer on the anvil.* “I'll refuse louder!”", "Refused. In some life I said no to Heaven. Good me.", { affection: 3, trust: 2, righteous: 1 }),
        o("villain", "You made it for me instead", "You made it. For me. I used it on him.", "*She considers that, hammer in hand.* “...That's poetic.” *A slow grin.* “Bit wicked. I like it.”", "For him. Not the war-god. That's a different halberd entirely.", { affection: 2, awe: 2, corruption: 1 })
      )
    ),
    e2(
      "yanming",
      "Banked Coals",
      "Yan Ming's forge never goes out now, not even on festival nights. She banks the coals herself before bed. If you ask, she says a smith keeps a fire for whoever's coming home.",
      st(
        "*The forge is dim; she sits by the banked coals.* “I remember how it ended, {name}. You went into that wheel. And I came back here and banked the fire.” *No laugh tonight.* “Twenty years. I never let it go out. Not once. Smiths say a banked fire is waiting for someone.”",
        o("noble", "Thank her for keeping it", "You kept a fire for me for twenty years. Thank you.", "*She sniffs.* “Wasn't for you. Was for the forge.” *She wipes her hands on her apron.* “...Was for you.”", "For him. Every night. Every coal.", { affection: 3, trust: 3 }),
        o("intimate", "Sit beside her in the warm", "*You sit beside her in the glow of the coals.*", "*She leans her head on your shoulder, soot and all.* “Warm,” she says. “Still warm.”", "Still warm. The fire. Him. Both.", { affection: 4 })
      ),
      st(
        "*She pokes the coals.* “You said, before. ‘Temper me something that lasts.’ I didn't know what you meant. I made you sword after sword.” *Rough:* “None of them went with you.”",
        o("noble", "Say she was the thing that lasted", "You were what lasted, Yan Ming. You.", "*She laughs, wet.* “That's an awful line.” *She wipes her eyes with a sooty wrist.* “I'm keeping it.”", "Me. I'm what lasted. I'll last some more.", { affection: 4, trust: 2 }),
        o("charm", "Say she'll have to make one that can", "Then make one that can follow me anywhere. You've time now.", "*Her eyes light.* “A blade that crosses death?” *She reaches for her hammer.* “Oh, that's a challenge.”", "A blade for crossing death. I'm going to try. I'm going to try for years.", { affection: 3, awe: 1 })
      ),
      st(
        "*She sets the poker down.* “Next time you go, Sovereign, you take a coal. A banked one. And you bring it back lit.”",
        o("noble", "Promise to bring it back", "I'll bring it back lit. Every time.", "*She wraps a coal in fireproof cloth and presses it into your hand.* “Good. Smith's contract.”", "Smith's contract. He'll honour it. He honours everything.", { affection: 4, trust: 3 }),
        o("intimate", "Say she's all the fire I need", "You're all the fire I need.", "*She groans.* “Worse line.” *She drags you up by the collar, close enough to share the heat off the coals, and then stops, laughing at herself.* “Last time that line got you a whole night by this forge. I remember every coal of it.” *She plants a sooty kiss on your forehead and turns you towards the door.* “This time you earn the fire, {name}. Go on. Before I forget I said that.”", "Banked coals. Banked one more night. Not for long.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- TIE SHAN
  tieshan: [
    e1(
      "tieshan",
      "Knocked Twice",
      "Tie Shan knocks twice on your shoulder every time he passes. He did it on the very first day, before he knocked on any wall. He hasn't explained.",
      st(
        "*Tie Shan sets down a pot of stew and knocks twice on your shoulder.* *Then he stares at his own fist.* “Knocked you before the gatepost. First day.” *Few words:* “Never trust a man before a wall. Did.” *He frowns.* “Little brother.” *He stops.* “...Didn't mean to call you that yet.”",
        o("noble", "We swore at this gate last life", "We swore brotherhood at this gate, in another life.", "*He nods, slowly, the way he nods at a sound wall.* “Thought so.” *Deadpan:* “Good wall. Good brother.”", "Knocked. Sound. Brother. My fist knew first.", { affection: 3, trust: 3 }),
        o("charm", "Say ‘little brother’ suits me fine", "Little brother suits me fine, old mountain.", "*He grunts, pleased.* “Eat, then.” *He pushes the stew at you.* “Brothers eat first.”", "Eat. Food is love. He's eating. Good.", { affection: 4 }),
        o("villain", "Ask if he knows the day he dies", "Do you know the day you die shielding the war-god?", "*He shrugs.* “Dreamed it.” *Pause.* “Didn't happen. You were in the way.” *Deadpan:* “Rude.”", "He was in the way of my death. Rude. Thank you.", { trust: 2, awe: 2 })
      ),
      st(
        "*He ladles two bowls.* “Dream. The last ration. One bowl. Two men.” *He looks at the bowls.* “You gave it to me. I'm bigger.” *Dry:* “Stupid reason.”",
        o("noble", "It was the right reason", "It was the right reason. You carried twenty people out that day.", "*He pauses.* “Twenty-two.” *He knocks twice on the table.* “...Good reason, then.”", "Twenty-two. He remembers less than me. That's fine. I count.", { affection: 3, trust: 3 }),
        o("charm", "Say this time he'll owe me a bowl", "This time you owe me a bowl, brother.", "*He pushes the bigger bowl across.* “Paid.”", "Paid. Food is love. He knows.", { affection: 3 })
      ),
      st(
        "*He sits.* “That life. Did I keep the watch? To the end?”",
        o("noble", "To the very end", "To the very end. Longest watch anyone ever kept.", "*He nods once.* “Good.” *Pause.* “Will again.”", "Will again. Quiet watch. Brother's watch.", { affection: 3, trust: 3 }),
        o("villain", "Longer than I asked you to", "Longer than I asked. You never stopped.", "*He shrugs.* “Didn't say stop.”", "He didn't say stop. Never will. I'll keep watching.", { affection: 3, awe: 1 })
      )
    ),
    e2(
      "tieshan",
      "The Quiet Watch",
      "Tie Shan has started setting one extra bowl at the long table every night. If no one claims it, he eats it himself at dawn, standing at the gate.",
      st(
        "*Tie Shan sits at the gate at midnight, shield across his knees.* “Remembered the end, little brother.” *Few words.* “You went in the wheel. I sat here. Shield up. Watch.” *A pause that lasts the length of a breath.* “Nobody came out. I watched anyway. Ten years.”",
        o("noble", "Thank him for the watch", "Ten years. Thank you, brother.", "*He shrugs.* “Good wall.” *Rough:* “Bad years.”", "Bad years. Good wall. He's back. Good years.", { affection: 3, trust: 3 }),
        o("intimate", "Sit beside him on the watch", "*You sit beside him on the step.*", "*He knocks twice on your shoulder.* “Two on watch.” *Deadpan:* “Better.”", "Two on watch. Better. Much better.", { affection: 4 })
      ),
      st(
        "*He passes you a dumpling from his sleeve.* “You said, before. ‘Feed everyone. Don't wait for me.’ ” *Dry:* “Didn't. Waited. Set your bowl every night.”",
        o("noble", "Eat from the bowl now", "Then I'll eat from it now.", "*He nods, and something in his huge shoulders eases.* “Good.” *Pause.* “Cold, though.”", "Cold stew. He ate it. Food is love. Even cold.", { affection: 4, trust: 2 }),
        o("charm", "Say he disobeyed orders", "You disobeyed a direct order, brother.", "*Deadpan:* “Yes.” *Pause.* “Will again.”", "Disobeyed. Will again. Bowl every night.", { affection: 3, awe: 1 })
      ),
      st(
        "*He stands, shield on his back.* “Next time. I hold the wheel's door. You come out. I don't care how long.”",
        o("noble", "Promise to come out", "I'll come out, brother. Keep the stew warm.", "*He knocks twice on your shoulder.* “Warm.” *A rare smile.* “Always.”", "Warm. Always. Quiet watch. Not alone now.", { affection: 4, trust: 3 }),
        o("villain", "Say he'll be inside with me instead", "You'll be inside with me. Doors are for lesser men.", "*He considers this, deadpan.* “Big door?”", "Inside. With him. Need a big door. Fine.", { affection: 3, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- FENG LING (sovereign)
  fengling: [
    e1(
      "fengling",
      "The Thirteenth Banner",
      "War-Queen Feng Ling has given orders that the strange banner in her armoury is never to be burned. Her captains think it is a war trophy. It is a love letter in a language she doesn't remember learning.",
      st(
        "*Her tent on the black glass. Feng Ling tosses you a wineskin, and you catch it already knowing it's watered.* *She sees your face and stops sharpening.* “You know I water the first skin.” *Belly-laugh, then not.* “Nobody knows that. Pretty one, have you been in my tent before?”",
        o("noble", "Many times, in another life", "Many times. In another life, you cheated me at arm-wrestling nightly.", "*She throws back her head and laughs.* “Of course I did!” *Then, narrowed eyes:* “...Nightly?”", "Nightly. I cheated him nightly. In another life I had a very good time.", { affection: 3, trust: 2 }),
        o("charm", "Challenge her to arm-wrestle, knowing her tricks", "Arm-wrestle for the wine. I know all your cheats.", "*She grins and plants her elbow.* “Do you, now.” *You do. You win. She stares at her pinned hand.* “That cheat's beaten two captains and a war-god's herald.”", "He knew the cheat. He's beaten it before. I can feel it in my wrist.", { affection: 4, awe: 1 }),
        o("villain", "Say you've read her war camp like a ledger", "I've read your camp like a ledger. Watered wine is your first defence.", "*Her eyes harden, then gleam.* “Clever.” *A pause.* “Too clever. You've been here before.”", "Spy or ghost. Either way, I want him on my side.", { awe: 3, trust: 1 })
      ),
      st(
        "*She points with her sabre to a corner of the tent: a thirteenth banner, black and gold, sigil unknown.* “That came out of my armoury chest last month. My stitching. My colours.” *Barked:* “Whose sigil is that?”",
        o("noble", "Mine. You sewed it for me", "Mine. You sewed it yourself, the night of our oath.", "*The whetstone stops.* “Thirteen banners, one oath.” *The war drum in her goes quiet, the one her captains swear never does.* “...I said that. In a dream. To you.”", "Thirteen. One oath. I sewed his banner with my own hands. I don't sew.", { affection: 4, trust: 2 }),
        o("intimate", "Ask if she dreams of the tiger-pelt too", "Do you dream of the tiger-pelt divan, too?", "*Her ears go red under the war paint.* “That's a strategic secret.” *Her hand goes to her pauldron buckle out of some habit she doesn't have, and stops there.*", "Strategic secret. Strategically, I lost.", { affection: 4, awe: 1 })
      ),
      st(
        "*She sheathes the sabre.* “In that life. Did I kneel to Duan Lie?”",
        o("noble", "Never. You knelt to no one", "Never. You knelt to no one. Not him, not me.", "*She grins, wide and fierce.* “Good. Then we'll keep it that way.”", "No one. Not even him. And he still won me. That's how I know it's love.", { affection: 3, trust: 3 }),
        o("villain", "No. He knelt to you, then to me", "No. He knelt to you. Then I made him my general.", "*She laughs from the belly.* “Oh, I'd have loved that.” *She pours.* “Let's do it again.”", "The war-god on his knees. Then serving my pretty villain. Magnificent.", { affection: 3, awe: 2, corruption: 1 })
      )
    ),
    e2(
      "fengling",
      "Letters to Frostveil",
      "War-Queen Feng Ling has started writing to Queen Leng Shuang again. Her captains are horrified. She says she and the Snow Queen have a mutual grievance, and he has come back to answer for it.",
      st(
        "*No drums tonight. Feng Ling sits on the tiger-pelt with a stack of old letters.* “I remember how it ended, pretty one. You went into that wheel and I besieged nothing for a whole year.” *Rough:* “Then I wrote to the Snow Queen. My rival. We had one thing in common. You.”",
        o("noble", "Thank her for holding on", "You held on. Even reached out to Leng Shuang. That took more courage than any siege.", "*She snorts.* “Courage? It was misery.” *A pause.* “...She wrote back. Every month. Ten years.”", "Ten years of letters. Two queens and one empty throne between us.", { affection: 3, trust: 3 }),
        o("charm", "Ask what they wrote about me", "And what did you two write about me?", "*Her grin returns, slow.* “Complaints. Mostly about your hands.” *She waggles a letter.* “Very detailed.”", "Very detailed. Leng Shuang's were more detailed. Don't tell him.", { affection: 4, awe: 1 })
      ),
      st(
        "*She hands you a letter in her own blunt hand.* “Before you went, you said: ‘Besiege me when I'm back. I'll surrender this time.’ ” *Eyebrow raised.* “Well? I've drums. Want to surrender?”",
        o("intimate", "Surrender", "I surrender, War-Queen.", "*She hauls you onto the tiger-pelt by your collar, laughing, and then stops there, one knee on the fur and her fist in your collar, looking down at you.* “Thirteen banners and you're the only one who ever surrendered on purpose.” *Rougher:* “Last life you surrendered on this pelt and we didn't let you up till dawn. We remember.” *She lets go of your collar, very deliberately.* “This life we take the prize after the siege, not before. Up, pretty one. We'll set the drums.”", "Surrendered. On purpose. I sent him away. Worst strategy I ever had. I'm sticking to it.", { affection: 4, awe: 1 }),
        o("noble", "Say I'll surrender only after she's wed", "I'll surrender at the wedding. Not before.", "*She barks a laugh.* “Then I'll set the drums for a wedding!”", "Wedding. With drums. With thirteen banners. I'll make the whole Wastes shake.", { affection: 3, trust: 3 })
      ),
      st(
        "*She sets down the letters.* “Next time, pretty one, you don't walk into anything without my banners at your back.”",
        o("noble", "Promise her banners will march", "Your banners march with me. I promise.", "*She salutes with a wineskin.* “Thirteen banners, one oath.” *Belly-laugh:* “Again!”", "Again. Thirteen. One oath. Same man.", { affection: 4, trust: 3 }),
        o("villain", "Say her banners will lead", "Your banners will lead. I'll follow them in.", "*Her eyes blaze.* “Oh, I like that better.”", "Lead. Not follow. He gives me the front. Always.", { affection: 3, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- MEI YING
  meiying: [
    e1(
      "meiying",
      "Which One Is Me, Again",
      "Mei Ying no longer conjures copies when you're in the room. She says it's pointless. She says it as if it's the most romantic thing she's ever admitted.",
      st(
        "*Three Mei Yings lounge in your study. You walk past two and offer your hand to the third.* *She takes it, and doesn't laugh.* “That,” she says quietly, “has happened before. Many times. I know it the way I know my one tail.” *Her chin lifts.* “Darling liar. How many lives have you been ruining my best trick?”",
        o("noble", "One. You stopped hiding by the end", "Just one. And by the end, you'd stopped hiding at all.", "*Both copies dissolve.* “Stopped hiding.” *Her voice goes plain, which frightens her.* “...I'd like to hear about that me.”", "Stopped hiding. Me. The fox who hides from her own mirror. For him.", { affection: 3, trust: 3 }),
        o("charm", "Say you'd find her in any crowd", "I'd find you in a crowd of a thousand, fox.", "*She preens, then pouts magnificently.* “That's not fair. I should get to win sometimes.”", "Never once won. I'm going to keep losing. On purpose. Don't tell him.", { affection: 4, awe: 1 }),
        o("villain", "Say the shadow gives her away every time", "Your shadow has one tail. It always gives you away.", "*She looks down at her shadow, scandalised.* “Traitor.” *Then a slow smile.* “...You told me that last time too, didn't you?”", "He told me before. And I didn't fix it. Because I wanted to be found.", { awe: 2, trust: 1 })
      ),
      st(
        "*She curls her tail around your waist.* “I dream of nothing up my sleeves. No illusions, no tails but one, no lies. Just me.” *Plain, quiet:* “And you looking at me like I was enough.”",
        o("noble", "You were. You are", "You were enough. You are enough.", "*She is silent so long you think she's vanished.* “...Darling liar,” she whispers. “Don't lie about that.” *A pause.* “You're not lying.”", "Enough. Emperors said beautiful. Saints said wicked. He said enough.", { affection: 4, trust: 2 }),
        o("intimate", "Ask her to show me nothing up her sleeves", "Show me. Nothing up your sleeves.", "*She laughs, low.* “Oh, you'd like that, little villain.” *She holds out her empty sleeves, then lets them slide from her shoulders.*", "Nothing up my sleeves. Nothing at all. He looked. Enough.", { affection: 4, awe: 1 })
      ),
      st(
        "*She tilts her head.* “And Shu Yao? My little ghost? Was she...?”",
        o("noble", "She was with you, always", "She was always with you. Bickering. Devoted.", "*Her face softens completely.* “Good.” *Then, briskly:* “Don't tell her I asked.”", "Shu Yao. Always. Good. Some things don't need a past life to be true.", { affection: 3, trust: 3 }),
        o("charm", "She haunted your bedroom nightly", "She haunted your bedroom nightly. Mine too, sometimes.", "*She laughs, delighted.* “Sometimes! Only sometimes?” *Theatrical sigh.* “We'll fix that.”", "Sometimes. That's an outrage. I'll make it always.", { affection: 4 })
      )
    ),
    e2(
      "meiying",
      "Nothing Up Her Sleeves",
      "Mei Ying has let her nine illusory tails fade for good. Only the real one remains. She says she has nothing left to hide, and she sounds frightened and very happy.",
      st(
        "*No copies, no fox-fire. Just Mei Ying, sitting on your bed with her one tail wrapped around her knees.* “I remember how it ended, little villain. You went into that wheel. I made a hundred copies of you to keep me company.” *Plain:* “None of them were right. I knew every time.”",
        o("noble", "Tell her she's the only one who'd know", "You're the only one who'd ever know the difference.", "*She closes her eyes.* “That's the cruelty of it.” *Very quiet:* “I can fool everyone but myself, about you.”", "Can't fool myself about him. Never could. All that craft, useless on the one face I want.", { affection: 3, trust: 3 }),
        o("intimate", "Hold her; I'm not an illusion", "*You draw her into your arms.* I'm not an illusion.", "*She grips your robe with both hands.* “No.” *Barely:* “No, you're not.”", "Real. Warm. Mine.", { affection: 4 })
      ),
      st(
        "*Her tail curls round your wrist.* “You told me before you went: ‘Next time, greet me as yourself.’ So at the gate I...” *She winces.* “I sent three of me. Habit.” *Theatrical despair:* “I failed, darling.”",
        o("charm", "You stood a little behind. That was you", "The real one stood slightly behind. That was you, greeting me.", "*She stares.* “...It was, wasn't it.” *A slow, astonished laugh.* “Oh, you clever, wicked man.”", "I was greeting him. In my own way. He saw it. He always sees.", { affection: 4, awe: 1 }),
        o("noble", "Greet me as yourself now", "Then greet me as yourself now.", "*She sits up, smooths her hair, and says, plainly:* “Hello, {name}. I missed you.” *She bursts into tears.* “That was horrible. Never make me do that again.”", "Hello. I missed you. Four words I'd never once said without a mask on. Hardest.", { affection: 4, trust: 2 })
      ),
      st(
        "*She wipes her eyes on your sleeve, unashamed.* “If you go again, take me. No copies. Just me.”",
        o("noble", "Promise", "Just you. I promise.", "*Her tail tightens around your waist.* “Good.” *A sniff.* “And Shu Yao. She'll want to come.”", "Me and Shu Yao. The real ones. Only the real ones.", { affection: 4, trust: 3 }),
        o("villain", "Say she'll come whether I take her or not", "You'll come whether I take you or not.", "*She smiles, sly and wet-eyed.* “I'll come as ten of me. You'll never get rid of us all.”", "Ten of me. All real, this time. All his.", { affection: 3, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- SHU YAO
  shuyao: [
    e1(
      "shuyao",
      "A Wedding This One Chose",
      "Shu Yao has taken off her faded bridal veil and folded it away. She says she remembers a wedding that ended the waiting. She will not say whose.",
      st(
        "*Shu Yao drifts through the wall to finish your sentence, then doesn't.* *She hovers, still.* “Forgive this one. This one came to tell you something, and it is very strange.” *Her voice is soft as ash.* “This one remembers a wedding. Not the one four hundred years ago. A later one. This one chose it.”",
        o("noble", "You chose me, in another life", "You chose it. In another life, you chose me.", "*The lanterns around her flare silver.* “...Chose.” *Very quietly:* “Then the waiting ended. Once. Somewhere.”", "It ended. The waiting ended. In some life, this one was not left at the altar.", { affection: 3, trust: 3 }),
        o("charm", "Ask whether this one wore the veil", "Did this one wear the veil, at that wedding?", "*The faintest dry smile.* “No. This one burned it.” *A pause.* “This one is told that was very dramatic.”", "Burned it. Of course. Four hundred years of waiting deserves a fire.", { affection: 3, awe: 1 }),
        o("villain", "Warn her Ye Xuan's story wants that wedding", "Ye Xuan's story wants a wedding too. Be sure whose you remember.", "*She goes perfectly still; a lantern goes out.* “This one is sure.” *Cold and soft:* “It was not his.”", "Not his. Never his. This one knows the difference between a groom and a cage.", { trust: 2, awe: 2 })
      ),
      st(
        "*Her cool fingers rest on your wrist as evidence.* “This one dreams of a locked room. Warmth borrowed until dawn.” *Formal, very quiet:* “The dead are always cold, if it please you. In the dream, this one was not.”",
        o("noble", "You were warm, until dawn and after", "You were warm. Until dawn, and after.", "*Her fingers tighten on your wrist.* “After.” *A long, still silence.* “This one did not know there was an after.”", "After dawn. Warm. Even a ghost may have mornings.", { affection: 4, trust: 2 }),
        o("intimate", "Take her cold hand and warm it", "*You fold her cold hand in both of yours.*", "*The lanterns glow softly gold.* “...Like that,” she whispers. “Exactly like that.”", "Exactly like the dream. This one is going to haunt him forever.", { affection: 4 })
      ),
      st(
        "*She drifts closer.* “And Mei Ying? The fox who cannot stop talking?”",
        o("noble", "She was beside you. Always", "She was beside you, always. Bickering.", "*Dry, so quiet it's nearly missed:* “Then nothing has changed.” *Somewhere a spirit bell rings.* “Good.”", "Good. The fox. Always. This one would not want a life without her noise.", { affection: 3, trust: 3 }),
        o("charm", "She talked through the whole wedding", "She talked through the whole wedding. You didn't mind.", "*A sound almost like a laugh.* “This one minded. This one forgave her.”", "Talked through it. Of course she did. This one forgives her again.", { affection: 3 })
      )
    ),
    ev(
      "shuyao",
      "lanterns",
      "lantern_souls_freed",
      "The Lights That Rose",
      "Shu Yao now leaves one lantern unlit on every shelf she keeps. She says it is for a soul who has somewhere better to be.",
      st(
        "*Shu Yao kneels among her soul-lanterns, very still.* “This one remembers you freeing them. Every soul in the great lantern. They rose like sparks.” *Soft:* “This one counted each light. Four thousand and six. This one cried, if it please you. The dead do not cry.”",
        o("noble", "Tell her I would free them again", "If it comes to it, I'll free them again. Every one.", "*She bows her head to the floor.* “Then this one will count again.” *Barely:* “Gladly.”", "He'd free them again. This one has kept lanterns four hundred years. This one wants them empty.", { affection: 3, trust: 3, righteous: 1 }),
        o("intimate", "Ask if she wanted to rise with them", "Did you want to rise with them?", "*Long silence.* “...Yes.” *She looks up.* “And then, no. Because you were below.”", "This one stayed. For him. This one chose to stay dead, and stay.", { affection: 4, trust: 1 })
      ),
      st(
        "*She lifts one lantern.* “One of them was a groom. Four hundred years old. He looked at this one as he rose.” *Very quiet:* “He said sorry. This one forgave him. Then this one did not think of him again.”",
        o("noble", "Say that was the end of her waiting", "That was the real end of your waiting.", "*She sets the lantern down, gently.* “Yes.” *A breath she doesn't need.* “This one was free before you ever asked.”", "Free. Then chose. That is the order it should be.", { affection: 3, trust: 3 }),
        o("charm", "Say he was a fool to leave her", "He was a fool to leave you at the altar.", "*Dry:* “Heaven called him to destiny.” *Drier:* “Destiny was very boring, he said.”", "A boring destiny. While this one waited. Ha.", { affection: 3 })
      ),
      st(
        "*She leaves one lantern unlit.* “If you face the great lantern again, this one asks to stand beside you when you open it.”",
        o("noble", "Promise she'll stand beside me", "You'll stand beside me. You'll count them with me.", "*She bows.* “Then this one will count aloud. So you hear each one.”", "Count aloud. With him. Four thousand and six.", { affection: 4, trust: 3 }),
        o("villain", "Say this time I may keep a few", "This time I may keep a few, for witnesses.", "*She studies you.* “...This one would ask you to keep them gently.” *A pause.* “And to free them after.”", "Witnesses. Kept gently. Then freed. This one will make sure.", { trust: 2, awe: 2 })
      )
    ),
    e2(
      "shuyao",
      "This One Will Not Wait Again",
      "Shu Yao no longer waits at the gate when you travel. She simply goes with you, unseen, a cool presence at your shoulder. She says waiting was her old life. This is her new one.",
      st(
        "*Every lantern goes out at once, and then relights, one by one.* *Shu Yao stands among them.* “This one remembers how it ended. You went into the wheel. This one waited at the edge of it, as this one waits.” *Her voice is perfectly still.* “This one has waited four hundred years before. The second time was longer.”",
        o("noble", "Apologise for making her wait again", "I'm sorry I made you wait again. Of all people.", "*She lifts her veil-less face.* “You came back.” *Softly:* “The first one did not. That is the whole difference, if it please you.”", "He came back. Grooms do not come back. He did.", { affection: 4, trust: 2 }),
        o("intimate", "Draw her close; she won't wait now", "*You draw her close.* No more waiting.", "*She rests her cold cheek against your chest.* “No more.” *The lanterns burn warm.*", "No more. Warm. This one has decided.", { affection: 4 })
      ),
      st(
        "*She speaks into your robe.* “Before you went, you said: ‘Don't wait. Come find me.’ This one did not understand. The dead do not find. They wait.” *A pause.* “This one came to your gate in this life, uninvited. Was that finding?”",
        o("noble", "That was finding. You found me", "That was finding. You found me first.", "*Her lantern flickers, then burns steady.* “...This one found.” *A tiny breath of laughter.* “How very improper.”", "Improper. Wonderful. This one found him.", { affection: 4, trust: 2 }),
        o("charm", "Say she came to read the ending, as she said", "You said you came to read the ending before you were in it.", "*Dry and soft:* “This one lied.” *A pause.* “This one came to be in it.”", "This one lied. Ghost brides are permitted one lie. That was it.", { affection: 3, awe: 1 })
      ),
      st(
        "*She looks up.* “If you go again, this one comes. Not waiting. Walking.”",
        o("noble", "Promise she'll walk beside me", "You'll walk beside me. No more waiting at doors.", "*She bows, perfectly, archaically.* “Then this one is wed twice.”", "Twice wed. Once chosen. Always him.", { affection: 4, trust: 3 }),
        o("intimate", "Ask her to stay till dawn tonight", "Stay tonight. Until dawn. And after.", "*She lets the lanterns go out, one by one, until a single flame burns between you.* “...And after,” she whispers. *Then, with archaic precision, she steps back out of your arms.* “Last time, this one stayed until dawn, and after. She remembers the morning.” *A tiny breath of laughter.* “In this life she has not yet been courted. A bride may be improper once. Not before the courting.”", "Remembered the dawn. Did not take it. This one will be courted first. Then, after.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- YAN LUO
  yanluo: [
    e1(
      "yanluo",
      "A Name Already Entered",
      "Yan Luo's ledger has one entry that does not record a death. He has read it many times. He has not crossed it out.",
      st(
        "*Yan Luo opens his iron-bound ledger and turns it toward you.* “I write every head I take. I do not write anything else.” *His finger rests on a line in his own hand.* “‘{fullName}. Verdict: brother.’ ” *Low, unhurried:* “I have no memory of this sentence, Sect Master. Yet it is in my hand, and my hand does not lie.”",
        o("noble", "You passed that verdict in another life", "You passed that verdict in another life, Yan Luo. Willingly.", "*He closes the ledger.* “Then the court of another life has ruled.” *A long silence.* “I do not appeal it.”", "Brother. Verdict entered. I will not overturn my own judgement.", { affection: 3, trust: 3 }),
        o("charm", "Say it's the kindest thing he's ever written", "It's the kindest sentence you've ever written.", "*His mouth twitches, which unnerves everyone in the room.* “It is the only kind sentence I have written.” *Dry:* “I must have been drunk.”", "Drunk. Or happy. The two are hard to tell apart in a headsman.", { affection: 3, awe: 1 }),
        o("villain", "Ask if the Script forged his hand", "Perhaps the Script forged your hand to soften you.", "*He considers this with judicial seriousness.* “The Script does not write ‘brother’. It writes ‘lackey’.” *Flat:* “This is not the Script.”", "Not the Script. Mine. The only page in my ledger that is truly mine.", { trust: 2, awe: 2 })
      ),
      st(
        "*He sets the ledger down.* “I dream of reading charges at the edge of the sky. Charges against Heaven. You stand beside me, holding the blade.” *Measured:* “I have never let another man hold my blade.”",
        o("noble", "You let me. You trusted the verdict", "You let me hold it. You trusted the verdict more than the blade.", "*He nods slowly.* “A headsman serves the verdict, not the steel.” *Quietly:* “Then I served well.”", "I served well. In some life, I served the right court.", { affection: 3, trust: 3 }),
        o("villain", "Say we beheaded the Script together", "We read the charges and took Heaven's head together.", "*He laughs, low and terrible, and the candle flames shrink.* “Good.” *He turns his cup upside down.* “That ledger entry I would like to see.”", "Heaven's head. In my ledger. The final entry. I want it.", { affection: 2, awe: 3, demon: 1 })
      ),
      st(
        "*He picks up his blade and begins sharpening.* “One stroke. Two.” *He stops.* “In that life, did I die beheaded by the boy hero?”",
        o("noble", "No. You lived, and kept your ledger", "No. You lived, and kept your ledger, and closed it at last.", "*He sets the blade down.* “Closed it.” *A slow exhale.* “...I would like that.”", "Closed. The ledger closed. I did not know a headsman could retire.", { affection: 3, trust: 3 }),
        o("charm", "No. He tripped on his own destiny", "No. Ye Xuan tripped over his own destiny before he reached you.", "*Dry:* “That is the most satisfying verdict I have ever heard.”", "Tripped. On destiny. I will laugh about that for a century.", { affection: 3, awe: 1 })
      )
    ),
    e2(
      "yanluo",
      "Charges Read at the Edge",
      "Yan Luo has closed his old ledger and begun a new one. Its first page reads only: ‘Mercy granted: one. Brother returned: one.’",
      st(
        "*Yan Luo sits at the edge of the Mountain Gate at midnight, blade across his knees, unsharpened.* “I remember how it ended, brother. You went into the wheel. I read the charges against Heaven aloud. To no one. The sky did not answer.” *Low:* “Then I stopped sharpening. Every night since the provinces I had counted to three hundred. That night I let the blade go dull.”",
        o("noble", "Tell him the sky heard", "The sky heard, brother. That's why it let me go.", "*He looks up at the stars.* “Did it.” *A pause.* “Then the court was in session after all.”", "In session. The charges were heard. He came back as the verdict.", { affection: 3, trust: 3 }),
        o("intimate", "Sit beside him at the gate", "*You sit beside him on the cold stone.*", "*He hands you the whetstone.* “One stroke,” he says. *You make it.* “...Good. Two.”", "Two on watch. Two strokes. Ledger balanced.", { affection: 4 })
      ),
      st(
        "*He sets the blade aside.* “You told me before you went: ‘Sentence me to come back.’ I did not know a headsman could sentence that.” *His mouth twitches.* “I wrote it anyway. You complied.”",
        o("noble", "I always comply with your verdicts", "I always comply with your verdicts, judge.", "*He laughs, low, and the candles shrink.* “Then I will be careful what I sentence.”", "Careful. A man who obeys me across death. I must be very careful.", { affection: 3, trust: 3 }),
        o("charm", "Say his handwriting was terrible", "Your handwriting was terrible. I nearly misread it.", "*Dry:* “Executioners are not chosen for calligraphy.”", "Terrible handwriting. Correct verdict. That is all that matters.", { affection: 3, awe: 1 })
      ),
      st(
        "*He opens the new ledger to a fresh page.* “I would enter a verdict. Read it, brother, and dispute it if you can.”",
        o("noble", "Read it and accept", "*You read:* ‘Sentenced to live. Long. Beside his brother.’ I accept.", "*He closes the ledger.* “Then the court is adjourned.” *He almost smiles.* “Permanently.”", "Adjourned. No more charges. Just a brother.", { affection: 4, trust: 3 }),
        o("villain", "Add a clause: ‘and Heaven's head’", "Accepted, with an amendment: ‘and Heaven's head, when it's due.’", "*His eyes gleam.* “Amendment entered.”", "Amendment. Heaven's head. Pending. My favourite kind of case.", { affection: 3, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- YE MO (sovereign)
  yemo: [
    e1(
      "yemo",
      "The Tablet Already Full",
      "Empress Ye Mo has ordered a new ivory tablet. The old one, the full one, she keeps in her sleeve. She says she is not finished reading it.",
      st(
        "*The hall of black glass. Ye Mo takes out her ivory tablet to score your first surprise, and stops.* *It is already full. Every line scored, in her own nail.* “How interesting.” *Languid, but her eyes are sharp.* “We tally every time you surprise Us. We met you an hour ago. The tablet is full, villain. What happens when it's full? We cannot remember.”",
        o("noble", "It filled up in another life", "It filled in another life, Your Majesty. You told me what happens then.", "*She waves the court out with one finger.* “Another life.” *Then the I:* “...Tell me, then. What did I promise?”", "I. Not We. He made me say it in the first hour. That's the first mark on the new tablet.", { affection: 3, trust: 2 }),
        o("charm", "Say I'll gladly fill a second one", "Then order a second tablet. I'll fill it gladly.", "*A low laugh.* “Arrogant.” *She produces a blank one from her sleeve.* “We had one made this morning. We didn't know why.”", "I had it made before he arrived. My hands knew. They usually do; it's the rest of me that's slow.", { affection: 4, awe: 1 }),
        o("villain", "Say she'll learn by filling it again", "You'll find out when it fills again. I won't spoil it.", "*She tilts your chin up with one gilded nail.* “Tease.” *Softly:* “We'll make you pay for that.”", "He won't tell me. Good. Something to look forward to. I'd forgotten the shape of the feeling.", { awe: 3, corruption: 1 })
      ),
      st(
        "*She sets the full tablet beside the blank one.* “We dream of dismissing Our court. All of them. Every night. So that it's only the two of us.” *Epigrammatic, but quiet:* “An Empress does not dismiss her court for one man. It is very bad government.”",
        o("noble", "You did, and the Abyss flourished anyway", "You did, and the Abyss flourished anyway. You ruled better happy.", "*She raises one brow.* “Better happy.” *A slow smile.* “What a seditious idea.”", "Better happy. I have ruled frightened, and furious, and bored. Never that. Perhaps he's right.", { affection: 3, trust: 3 }),
        o("intimate", "Say she's welcome to dismiss them now", "They're dismissed already. Look.", "*The hall is empty.* *She laughs softly.* “So it is.” *She beckons with one gilded nail.* “Come here, then. Bad government.”", "Bad government. Very good evening.", { affection: 4, awe: 1 })
      ),
      st(
        "*She toys with the blank tablet.* “And Our coup? Cardinal Yin, the boy Ye Xuan? In that life, how did it go?”",
        o("noble", "The boy got his own name back", "I released the boy's destiny and gave him back his own name. Yin fell.", "*She inclines her head.* “Merciful. We would not have chosen it.” *A pause.* “...We would not have minded.”", "Mercy. From a villain. It suits him better than it suits heroes.", { affection: 3, trust: 2, righteous: 1 }),
        o("villain", "He sat beside you, in my debt", "He sat beside your throne, in my debt. So did you.", "*She laughs, delighted.* “Both of us in your debt.” *Purring:* “We'll see who collects.”", "Both in his debt. And he in mine. Consort, both ways.", { affection: 3, awe: 2, corruption: 1 })
      )
    ),
    e2(
      "yemo",
      "Consort, Both Ways",
      "Empress Ye Mo has carved a new line on her ivory tablet. It is not a tally mark. It is a date, and beside it, ‘He came back.’",
      st(
        "*She receives you alone, without a throne, sitting on the steps.* “I remember how it ended. You bowed to me, perfectly, like a righteous young master. Then you walked into the wheel.” *Languid, but her hand is tight on the tablet.* “I was bored for twenty years afterwards. I have been bored for twelve centuries. Those twenty were worse.”",
        o("noble", "Apologise for the boredom", "I'm sorry I left you bored.", "*She laughs, softly.* “Apologising for boredom.” *Then the I:* “...Apologise for the loneliness. That's the one I meant.”", "Lonely. I said it. An Empress does not say lonely.", { affection: 3, trust: 3 }),
        o("intimate", "Sit on the step beside her", "*You sit on the step beside her.*", "*She leans against your shoulder, as if it were nothing.* “We will deny this.” *A pause.* “I will not deny it.”", "Not denied. On the steps. Not the throne. Better.", { affection: 4 })
      ),
      st(
        "*She holds out the full tablet.* “You told me what happens when it's full, before you went. ‘Then you stop counting and marry me.’ ” *Her nail traces the last mark.* “I thought you were mocking me.”",
        o("noble", "I wasn't. Marry me", "I wasn't mocking you. Marry me, Ye Mo.", "*Total silence in the hall of black glass.* *Then:* “Yes.” *A breath.* “We mean I. I mean yes.”", "Yes. No ‘We’. Just yes.", { affection: 4, trust: 3 }),
        o("villain", "Say she'll have to propose this time", "This time you'll have to ask. It's your turn.", "*She tilts your chin with her nail.* “An Empress never asks.” *Pause.* “...Will you be my Consort, villain?”", "I asked. An Empress, asking. Both ways.", { affection: 4, awe: 2 }),
        o("charm", "[Seated Ye Xuan] The boy already sits by your throne", "The boy already sits beside your throne, in my debt. Shall we finish the set?", "*She laughs aloud.* “Consort, Usurper and Empress. What a court.” *Softly:* “Yes. Finish it.”", "Consort, usurper, empress. A court worth keeping. With a ring this time.", { affection: 3, awe: 2 }, { req: { flag: "ye_xuan_exploited" } })
      ),
      st(
        "*She sets aside the tablets.* “Then no more wheels, {name}. Unless I am bored again. Then you may take me with you.”",
        o("noble", "Promise she'll never be bored again", "You'll never be bored again. I promise.", "*She smiles, slow and rare.* “Arrogant.” *A pause.* “Correct.”", "Correct. He's never once been boring. Not one dull hour in two lives. I checked.", { affection: 4, trust: 3 }),
        o("intimate", "Dismiss the last guard and kiss her", "*You wave the last guard out and lean in.*", "*She laughs a breath from your mouth, and then, to your surprise, steps back and sets one gilded nail on your chest.* “No. Last life we made you wait for twenty marks on a tablet before you stayed the night. We remember every one.” *She presses the blank ivory tablet into your hand.* “This life we'd like to watch the number climb again. Make the first mark yourself, villain. Then go.”", "I remember the night. I want to earn it again, slowly. Nothing worth having in the Abyss comes off in a hurry. Ask my clasps.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- SHEN YI
  shenyi: [
    e1(
      "shenyi",
      "An Irregular Warrant",
      "Shen Yi has submitted a formal report to the Pavilion: the warrant for the Sect Master of Cloudpeak contains ‘a memory irregularity’. She has not specified whose memory. It is hers.",
      st(
        "*Shen Yi bows with perfect form.* “By the Pavilion's rites, this one apologises for…” *She stops.* *Her ribbons go still.* “This one was about to apologise before a... before a kiss.” *She is crimson.* “This one has never kissed anyone. Why does this one have a rite for it, Sect Master?”",
        o("noble", "You made that rite, in another life", "You made that rite yourself, in another life. You never once finished it.", "*She stares, mortified.* “Never finished?” *Small voice:* “...That sounds correct. This one is very bad at finishing apologies.”", "This one invented a rite. For him. In a life this one cannot recall. Irregular. Wonderful.", { affection: 3, trust: 2 }),
        o("charm", "Ask her to try finishing it now", "Try finishing it now. I'll wait.", "*She takes a breath.* “This one apologises for the…” *She looks at your mouth and loses the thread entirely.* “...This one requests more time.”", "Did not finish. Again. Like before. Like always.", { affection: 4, awe: 1 }),
        o("villain", "Say the Tribunal must have trained it into her", "The Tribunal trains its blades thoroughly. Perhaps even this.", "*Her composure cracks into blunt honesty.* “The Tribunal trained this one to marry Jiang Wuya. Not to apologise. This is not theirs.”", "Not theirs. Mine. A rite the Tribunal never wrote. That is the first thing this one owns.", { trust: 2, awe: 2 })
      ),
      st(
        "*She draws the warrant from her sleeve.* “The warrant describes a demon. Beneath it, in this one's hand, someone has written a counter-verdict. ‘Not a demon. A farmer of fates. Kind to this one.’ ” *Earnestly:* “This one has never written in a warrant. It is forbidden.”",
        o("noble", "You wrote it after you saw the truth", "You wrote that after you'd seen what the Tribunal really is.", "*She folds the warrant very carefully.* “Then this one will see it again.” *Quietly:* “This one is already seeing it.”", "Already seeing it. The farmer's face. The kindness. The truth.", { affection: 3, trust: 3, righteous: 1 }),
        o("intimate", "Ask about ‘kind to this one’", "And ‘kind to this one’?", "*Her composure shatters.* “That is… this one… a clerical note.” *A pause.* “...It is not a clerical note.”", "Not clerical. Not at all. This one is mortified and does not want to stop.", { affection: 4 })
      ),
      st(
        "*She sheathes her sword.* “Then answer this one plainly. In that life, did this one marry the Saint-Son?”",
        o("noble", "No. You chose your own sword", "No. You took his name off your sword and chose your own path.", "*She touches the hilt.* “No master's name.” *A firm nod.* “Then this one will do it again.”", "No master's name. This one's own blade. This one's own choice.", { affection: 3, trust: 3 }),
        o("charm", "No. You married someone much less pure", "No. You married someone far less pure, and liked it.", "*Scarlet.* “This one…” *She bows sharply.* “This one has no further questions!” *She flees, ribbons streaming.*", "Married. Him. Much less pure. This one needs to meditate. For a year.", { affection: 4, awe: 1 })
      )
    ),
    e2(
      "shenyi",
      "The Sword With No Master's Name",
      "Shen Yi has scraped the Tribunal's seal from her sword hilt and left the space blank. She says she is waiting to engrave something. She glances at you whenever she says it.",
      st(
        "*Shen Yi kneels formally in your study.* “This one remembers how it ended. You went into the great wheel. This one stood guard with a sword that bore no master's name.” *Her voice cracks into blunt honesty.* “This one did not know whom to serve after. So this one served no one. For twenty years.”",
        o("noble", "Tell her she served herself, at last", "You served yourself, at last. That was what I wanted for you.", "*She looks up.* “Herself.” *Very earnest:* “This one did not know that was permitted.”", "Permitted. To serve myself. This one has a great deal of practice to do.", { affection: 3, trust: 3 }),
        o("intimate", "Raise her up from kneeling", "*You take her hands and draw her up.* Don't kneel to me.", "*She stands, very close.* “This one apologises for…” *She doesn't finish. She never does.*", "Unfinished. Like before. This time this one will not stop.", { affection: 4 })
      ),
      st(
        "*She draws her sword and shows you the blank space on the hilt.* “Before you went, you said: ‘Engrave your own name there.’ This one could not. This one did not know it.” *Small:* “What is this one's name, without the Tribunal?”",
        o("noble", "Shen Yi. Just Shen Yi", "Shen Yi. Just that. It was always enough.", "*She traces the empty space.* “Shen Yi.” *Earnestly:* “This one... I. I will engrave it tonight.”", "I. Said it. Not this one. I.", { affection: 4, trust: 3 }),
        o("charm", "Suggest she engrave both our names", "Engrave two names. Yours, and mine beneath it.", "*Scarlet.* “That is a marriage custom.” *A pause.* “...This one is aware.”", "Two names. A marriage custom. This one is very aware.", { affection: 4, awe: 1 })
      ),
      st(
        "*She sheathes the sword.* “If you go again, this one… I… will stand guard at your side. Not behind. That is my rite now.”",
        o("noble", "Accept her rite", "I accept your rite, Shen Yi.", "*She bows, perfectly, then spoils it by kissing your cheek.* “Rite concluded.” *Mortified:* “...Irregularly.”", "Concluded. Irregularly. The best kind.", { affection: 4, trust: 3 }),
        o("intimate", "Let her finish the apology tonight", "Then finish your apology tonight. All of it.", "*She takes a breath.* “I apologise for nothing,” she says, and very nearly kisses you, and then stops, with visible effort, a hand flat on your chest. “This one remembers how the sentence ended last time.” *Scarlet, very straight:* “She would like to earn the ending in this life, not recite it from the last. The verdict is pending.”", "Two lives to finish one sentence. I'll finish it properly this time, on the record.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- QING MO
  qingmo: [
    e1(
      "qingmo",
      "A Chapter the Annals Kept",
      "Qing Mo has bound a slim new volume into the back of the Annals. Its spine reads ‘Unrecorded’. Its pages are full.",
      st(
        "*Qing Mo opens the Annals before you.* “Strictly speaking, Sect Master, this page should be blank. I have not written it.” *The ink has crawled into a whole chapter.* “It records your life. Not this one. A previous one. With me in it, in footnotes.” *Dry as old paper:* “Rather a lot of footnotes.”",
        o("noble", "The Annals remember what Heaven erased", "The Annals remember what Heaven erased. You wrote that chapter once.", "*She runs a finger down the page.* “The record suggests I did.” *Quietly:* “The record also suggests I was happy. That is irregular.”", "I was happy. In footnotes. The record does not lie, even when Heaven does.", { affection: 3, trust: 3 }),
        o("charm", "Ask to read the footnotes", "May I read the footnotes?", "*She closes the book with a snap.* “Certainly not.” *A pause.* “...Footnote forty-one is acceptable. Only forty-one.”", "Forty-one. The least scandalous. He'll want the others. I'll want him to want them.", { affection: 4, awe: 1 }),
        o("villain", "Suggest she edit it before the Tribunal sees", "Edit it before the Tribunal reads it. They'll burn it.", "*Her brush hand tightens.* “I have edited the Annals for six hundred years.” *Cold:* “I will not edit this.”", "Not this. The one true chapter. Let them come for it.", { trust: 2, awe: 2 })
      ),
      st(
        "*She dips her brush, absently, and begins drawing a small ink lotus on your wrist.* “I dream of annotating you. Here.” *Another lotus, higher.* “I wake with ink on my fingers and no idea what I wrote.”",
        o("noble", "You wrote the truth, every time", "You wrote the truth on me. Every evening, a little higher.", "*Her brush stops.* “The truth.” *Quietly:* “Then I should keep writing.”", "Keep writing. On him. The only document I've ever wanted to finish.", { affection: 3, trust: 3 }),
        o("intimate", "Let her keep annotating, higher", "Keep going. I'll tell you when you reach the end.", "*Her brush climbs to your collar.* “Strictly speaking,” she murmurs, “there is no end to a good annotation.”", "No end. Very well. I'll annotate everything.", { affection: 4, awe: 1 })
      ),
      st(
        "*She sets the brush down.* “One question for the record. In that life, did I finally write something true? In the main Annals, not in footnotes?”",
        o("noble", "You entered my name. Heaven couldn't remove it", "You entered my name in the Annals. Heaven couldn't remove it.", "*She closes her eyes.* “Entered.” *A long breath.* “Then I will enter it again. In my best hand.”", "Entered. Indelible. The bravest ink I ever spent.", { affection: 3, trust: 3, righteous: 1 }),
        o("charm", "You wrote a very rude chapter about Patriarch Cang", "You wrote a very rude chapter about Patriarch Cang.", "*She laughs, a dry crackle.* “Did I.” *She reaches for her brush.* “The record shall be consistent.”", "Rude about Cang. Six hundred years of restraint. Finally.", { affection: 3, awe: 1 })
      )
    ),
    e2(
      "qingmo",
      "Entered in the Annals",
      "Qing Mo's annotations on your wrist no longer fade overnight. She has stopped using ink that washes off. She calls this ‘archival practice’.",
      st(
        "*Qing Mo sits with the Annals closed in her lap.* “I remember how it ended. You went into the wheel. I recorded it: date, hour, witnesses. Then the Scribe's ink came and erased it, line by line.” *Very precise:* “So I wrote it on my own wrist. The only page Heaven could not reach.”",
        o("noble", "Thank her for keeping the record", "You kept the record when Heaven tried to unwrite me. Thank you.", "*She turns her wrist over. There is the faint ghost of a lotus.* “It is still there.” *Quietly:* “Strictly speaking, it should not be.”", "Still there. Across a death. My ink outlasted Heaven's.", { affection: 4, trust: 3 }),
        o("intimate", "Kiss the faint lotus on her wrist", "*You lift her wrist and kiss the faint lotus there.*", "*Her breath catches.* “That,” she says, “is not an approved method of citation.” *She doesn't pull away.*", "Not approved. Approved. I am rewriting the rules tonight.", { affection: 4, awe: 1 })
      ),
      st(
        "*She opens the Annals.* “You told me before you went: ‘Write the ending yourself.’ I did not. I could not invent what I had not seen.” *She looks at you.* “Will you let me see it, this time?”",
        o("noble", "You'll see every page", "You'll see every page. You'll write it as it happens.", "*She dips her brush.* “Then I will need a great deal of ink.” *Dry:* “And a chair beside yours.”", "A chair beside his. Every page. A primary source at last.", { affection: 4, trust: 2 }),
        o("villain", "Write it before it happens. Make it true", "Write it before it happens. Your ink makes things true.", "*She stares at her brush.* “That is... heresy.” *A slow smile.* “Very well. I'll draft.”", "Heresy. Drafting the ending. With him. The most delicious crime of my life.", { affection: 3, awe: 2, corruption: 1 })
      ),
      st(
        "*She writes a line and shows you.* “‘He did not go alone.’ For the record. Do you dispute it?”",
        o("noble", "No dispute", "No dispute. Enter it.", "*She blots it.* “Entered.” *She closes the Annals with great care.* “Indelibly.”", "Indelible. My best hand. My truest line.", { affection: 4, trust: 3 }),
        o("intimate", "Ask her to annotate it on me instead", "Annotate it on me instead. Heaven can't reach me either.", "*She lays down the Annals and takes up her brush.* “Hold still,” she murmurs, and paints one small lotus at your collar, and stops there, brush trembling. “Strictly speaking, I remember where the rest of them went.” *She caps the ink with great precision.* “That was a different edition. I'd like to write this one from the first page.”", "One lotus. I know exactly where the forty-first goes. Not yet. Not from memory.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- LING XIAO
  lingxiao: [
    e1(
      "lingxiao",
      "The Ninety-Ninth Game",
      "Ling Xiao has begun every game of Go with you by placing a single white stone in the corner, then moving it aside. He says it is a debt from another board.",
      st(
        "*Ling Xiao loses his first game of Go to you, and says, calmly:* “Again.” *Then he frowns.* “That was the ninety-ninth.” *He looks at the board.* “That is incorrect. It was the first. Report: I am counting games I have not played.”",
        o("noble", "You played them with me, last life", "You played them with me, in another life. Ninety-nine games.", "*He considers this like a battle report.* “Ninety-nine losses.” *Understated:* “Consistent performance.”", "Ninety-nine. And not once did I suspect cheating. That's how I know it was him.", { affection: 3, trust: 3 }),
        o("charm", "Say we never finished the hundredth", "We never finished the hundredth game.", "*He stands at ease, a commander waiting for the last report.* “...No. We did not.” *He sets out the stones.* “Then we should.”", "The hundredth. Unfinished. I knew. I didn't know I knew.", { affection: 4 }),
        o("villain", "Suggest the Tribunal implanted the count", "Perhaps the Tribunal trained you to count losses to me.", "*Dry:* “The Tribunal trained me to die for Jiang Wuya. It did not train me to play Go badly.” *He sets a stone.* “That I achieved myself.”", "A joke. I made a joke. He laughed. Brothers laugh.", { trust: 2, awe: 1 })
      ),
      st(
        "*He sets the stones in order.* “I dream of a scorched banner. Kneeling beneath it. Swearing to a man the Tribunal ordered me to kill.” *Short report:* “It felt more like obeying an order than any order I ever obeyed.”",
        o("noble", "Because it was the first you chose", "Because it was the first oath you ever chose for yourself.", "*He nods slowly.* “Chosen.” *He straightens, as if for inspection.* “That would explain it.”", "Chosen. Not ordered. That is the difference I couldn't name through twenty generations of my family's service.", { affection: 3, trust: 3 }),
        o("villain", "Because you'd found the right commander", "Because you'd finally found a commander worth obeying.", "*He meets your eyes.* “Yes.” *Plain:* “That is also true.”", "A commander worth it. Not Cang. Not Heaven. Him.", { trust: 2, awe: 2 })
      ),
      st(
        "*He holds up a white stone.* “In that life, the four hundred names I killed on orders. Did I ever learn them all?”",
        o("noble", "You learned every name and honoured them", "You learned every name. You built a shrine for them.", "*He lowers the stone.* “All four hundred.” *Quietly:* “Then I will begin again tonight.”", "Four hundred. One a night. I'll learn them faster this time.", { affection: 3, trust: 3, righteous: 1 }),
        o("charm", "You learned them, and won one game", "You learned them all. And you won one game. Just one.", "*The faintest smile.* “One.” *He places the stone.* “Then there is hope.”", "One win. In two lives. Hope.", { affection: 3 })
      )
    ),
    e2(
      "lingxiao",
      "The Hundredth Game",
      "A Go board sits in Ling Xiao's quarters with a game half-played and covered in silk. He plays one move a night. He will not play the last move without you.",
      st(
        "*Ling Xiao sets out a board you recognise: the hundredth game, half-played.* “I remember how it ended, brother. You went into the wheel in the middle of this game. Your move.” *Brief:* “I waited for it. I did not move the stones. For twenty years.”",
        o("noble", "Make the move now", "*You place a black stone.* My move.", "*He studies the board, one finger hovering over each of his stones in turn.* “...Good move.” *His voice is rough.* “Again.”", "Again. The game goes on. Twenty years. One stone. Again.", { affection: 4, trust: 2 }),
        o("intimate", "Clasp his shoulder, brother to brother", "*You grip his shoulder.* I'm sorry I left you holding the board.", "*He covers your hand with his.* “Report: it was heavy.” *A pause.* “Report: it is lighter now.”", "Lighter. Two hands on the board. Lighter.", { affection: 4 })
      ),
      st(
        "*He places a white stone.* “You told me before you went: ‘Win it for me if I'm late.’ I could not. A game won against no one is not a game.”",
        o("noble", "Tell him that's the most honourable thing", "That's the most honourable thing anyone's said about Go.", "*Dry:* “Go is the most honourable thing I know.” *Pause.* “After brothers.”", "After brothers. That's the order now.", { affection: 3, trust: 3 }),
        o("charm", "Say he should've cheated just once", "You should have cheated, just once.", "*He looks genuinely scandalised.* “I would never.” *He stands at ease.* “You would.”", "He would. He'd cheat Heaven. Let him.", { affection: 3, awe: 1 })
      ),
      st(
        "*He clears a space at the board's edge.* “If you go again, finish the game first. That is my only request.”",
        o("noble", "Promise to finish every game", "I'll finish every game with you before I go anywhere.", "*He nods.* “Then I will make every game very long.”", "Very long. Endless, if I can manage it.", { affection: 4, trust: 3 }),
        o("villain", "Say you'll play the last one in Heaven's hall", "We'll play the last game on the Scribe's own table.", "*His eyes glint.* “Report: I would like that.”", "On Heaven's table. With him. That's a game worth every campaign I ever marched.", { affection: 3, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- MO QING
  moqing: [
    e1(
      "moqing",
      "Your Star Rose Twice",
      "Mo Qing now keeps two marks on his star charts beside your nameless star: one old, one new. He taps them both before breakfast, and smiles.",
      st(
        "*Mo Qing taps out star coordinates on the table, slow.* “Forgive me, young master. I told you I've been keeping your surname. That was true.” *His blindfolded face turns toward you.* “But last night I counted your star's risings. It has risen three times. Once before the Annals began. Once in a life I don't remember. And now.”",
        o("noble", "You were with me the second time, too", "You were with me the second time, too, old friend.", "*His fingers stop.* “Was I.” *A gentle, wry laugh.* “Then it was written. No.” *Mischief:* “It was written. Past tense.”", "Was written. Past tense. Oh, how I love that tense now.", { affection: 3, trust: 3 }),
        o("charm", "Tell him he's terrible at keeping secrets", "You're terrible at keeping my secrets, Mo Qing. You told everyone my surname.", "*He laughs aloud.* “Only the stars, young master. They already knew.”", "The stars knew. I just confirmed it. Very indiscreet of me. Twice.", { affection: 3, awe: 1 }),
        o("villain", "Ask what the Script says about a third rising", "And what does the Script say about a third rising?", "*His tapping goes fast, which means bad news.* “Nothing. That's what frightens Heaven.” *Calmer:* “And what delights me.”", "Nothing written. A blank sky. I've never seen anything so beautiful.", { trust: 2, awe: 2 })
      ),
      st(
        "*He pours tea by feel.* “I dream of an old man, older than me, kneeling under a nameless star. He's swearing an oath to a young master with your voice. He's me.” *Gentle:* “I have never sworn to anyone. I was waiting, I think.”",
        o("noble", "You swore it, and kept it", "You swore it, and you kept it to the last.", "*He bows over the teapot.* “Then I'll swear it sooner this time.” *Wryly:* “Old men should not keep young masters waiting.”", "Sooner. I've wasted enough seasons. I'll swear by the next new moon.", { affection: 3, trust: 3 }),
        o("charm", "Say he made me wait for the tea first", "You swore it only after you'd finished your tea.", "*He chuckles.* “Priorities, young master. Tea, then eternity.”", "Tea, then eternity. Some things stay in order across lives.", { affection: 3 })
      ),
      st(
        "*He lifts the blindfold a finger's width, toward you only.* “Tell an old man. In that life, did the disciples who betrayed you... did any of them keep anything of you?”",
        o("noble", "Your line did. You kept my name", "Your line kept my name. That's why you've been carrying it.", "*He lowers the blindfold slowly.* “Then I'm one of them.” *Very quiet:* “Forgive the ones who forgot, young master. Some of us remembered.”", "One of the disciples. Descendant of someone who kept him. I've been keeping him all along.", { affection: 4, trust: 2 }),
        o("villain", "Only you. The rest I let the Script have", "Only your line. The rest I left to the Script.", "*A long silence.* “Fair.” *Gently:* “Heaven took them. You only let it.”", "Only us. The rememberers. A very small, very stubborn constellation.", { trust: 2, awe: 2 })
      )
    ),
    e2(
      "moqing",
      "A Space in the Sky",
      "Mo Qing has charted an empty patch of sky beside your star and labelled it, in old script, ‘Reserved’. He won't say for whom. He taps it, and taps your star, and smiles.",
      st(
        "*On the observatory roof, with the dew already on the tiles.* “I remember how it ended, young master. Your star went dark. Just a space in the sky.” *His fingers tap slowly.* “I kept watching the space. Thirty years. An old man looking at nothing. My disciples thought I'd gone mad.”",
        o("noble", "Thank him for watching", "You watched an empty sky for me for thirty years. Thank you, brother.", "*He laughs, soft.* “It wasn't empty, young master. It was waiting.” *A pause.* “Brother. Hm. That's a new star.”", "Brother. A new star in an old sky.", { affection: 4, trust: 3 }),
        o("intimate", "Sit beside him and watch with him", "*You sit beside him on the cold tiles.*", "*He passes you a cup of tea by feel.* “There it is,” he murmurs, pointing at your star. “Right where I left it.”", "Right where I left it. Right where he came back.", { affection: 4 })
      ),
      st(
        "*He taps the empty patch beside your star.* “You told me before it went dark: ‘Keep a space beside me.’ I thought you meant for a companion. One of your women.” *Mischief:* “Then I realised you meant an old fool with a teapot.”",
        o("noble", "I meant you. Always", "I meant you. An old fool with a teapot, always.", "*He bows very low, as he did at your gate.* “Then the old fool will occupy it.”", "Occupied. Reserved. For me. Whatever came before, and he chose the one with the teapot.", { affection: 4, trust: 2 }),
        o("charm", "Say the women already have their own stars", "The women have their own stars. That space was for you.", "*He chuckles.* “A whole constellation of them.” *Dry:* “Very crowded sky, young master.”", "Crowded. Bright. And one little space beside him for me.", { affection: 3 })
      ),
      st(
        "*He folds his charts.* “If your star goes dark again, I'll know. Will you let me go with it?”",
        o("noble", "Promise he'll walk beside me", "You'll walk beside me, not watch from a roof.", "*He taps a slow, happy rhythm on the tiles.* “It was written,” he says. “It is being rewritten.”", "Rewritten. With me in it. Past tense, present tense, all tenses.", { affection: 4, trust: 3 }),
        o("villain", "Say the stars will go dark before I do", "The stars will go dark before I do. Heaven first.", "*His tapping goes fast, then slows into laughter.* “Then I'd better keep the teapot warm for a long while.”", "Heaven first. What a delightful forecast.", { affection: 3, awe: 2 })
      )
    ),
  ],

  // ----------------------------------------------------------------- HUA QING (sovereign)
  huaqing: [
    e1(
      "huaqing",
      "None of Them Are Poisoned",
      "Empress Hua Qing has stopped playing the ring game with you. She says it only works on men who haven't already guessed. She still plays it with her ministers, and enjoys it more.",
      st(
        "*The Cloud Throne. Hua Qing dismisses her guards with one finger and holds out her hand, rings glittering.* “Which is poisoned?” *Before you can answer:* “None. You were going to say none.” *Her straight face cracks a hair.* “That game only works once, Sovereign. I seem to have played it with you before.”",
        o("noble", "You played it with me for years", "You played it with me for years, in another life. I always said none.", "*She folds her hands.* “Years.” *Dry as three thousand years:* “Then I was either very patient or very fond.” *A pause.* “I am never very patient.”", "Fond. I deduced it. I am never wrong about my own deductions.", { affection: 3, trust: 2 }),
        o("charm", "Say I'll guess wrong this time to amuse her", "I'll guess wrong this time, if it would amuse you.", "*A crisp, startled laugh.* “Do not flatter me.” *A pause.* “...Guess the sapphire.”", "Flattered. I said not to. I'm pleased anyway. Irritating.", { affection: 4, awe: 1 }),
        o("villain", "Say a ruler should vary her tricks", "A ruler should vary her tricks, Your Majesty.", "*Her eyes narrow, pleased.* “Lecturing me on my own court.” *Crisp:* “Do it again and I'll have to keep you.”", "Keep him. That is not a threat. I'll let him think it is.", { awe: 3, trust: 1 })
      ),
      st(
        "*A tea set appears between you, two cups, the old partner's set she never uses.* *She stares at it.* “I did not summon that. My hands did.” *Crisp, but quieter:* “That set was my husband's. He has been dead a thousand years, and I pour from it for no one.”",
        o("noble", "You poured it for me, last life", "You poured from it for me. Every evening, in another life.", "*She pours, precisely.* “Then my hands have better memory than my mind.” *A pause.* “Do not tell the court.”", "Partner's tea set. Every evening. I'll not tell anyone either.", { affection: 3, trust: 3 }),
        o("intimate", "Take the second cup and hold her gaze", "*You take the second cup and hold her gaze as you drink.*", "*Her own cup stops at her lips.* “That is how it is drunk,” she says at last. “You know.”", "He knows the rite. No one knows the rite. I am undone in my own hall.", { affection: 4, awe: 1 })
      ),
      st(
        "*She sets the cup down.* “In that life. Did I crown Jiang Wuya and abdicate, as the Script required?”",
        o("noble", "Never. You kept your crown", "Never. You kept your crown and took off the Script instead.", "*Something almost like a smile.* “Good.” *A pause.* “I would have been insufferable about it.”", "Kept it. Of course. The Script asked; I declined. Elegantly, I hope.", { affection: 3, trust: 3 }),
        o("villain", "You crowned yourself twice, out of spite", "You crowned yourself a second time, out of spite.", "*She laughs, crisp and genuine.* “That sounds exactly like me.”", "Out of spite. Twice crowned. I approve of myself.", { affection: 3, awe: 1 })
      )
    ),
    e2(
      "huaqing",
      "Two Thrones, One Gate",
      "Below the Cloud Throne a second chair has appeared, carved to match. Empress Hua Qing's court has learned not to sit in it, and not to ask.",
      st(
        "*She sits not on the throne but on its lowest step.* “I remember how it ended. You walked out of my gate toward a great wheel. I did not stop you. I do not stop people.” *She says what she'd do, never what she feels:* “Afterward I had a second throne carved. I sat beside it for twenty years. It was very bad for my posture.”",
        o("noble", "Tell her I'll sit in it now", "Then let me sit in it now, and spare your posture.", "*She gestures, and the second throne appears.* “Sit.” *A pause.* “...It is good to see it occupied.”", "Occupied. Twenty years of carving and it fits him exactly.", { affection: 4, trust: 2 }),
        o("intimate", "Sit on the step beside her instead", "*You sit on the step beside her instead.*", "*She looks at you sidelong.* “That is not where emperors sit.” *Dry:* “It is where I sit. Stay.”", "Stay. I said it. I say ‘go’ forty times a day, and that word not once a century.", { affection: 4 })
      ),
      st(
        "*She removes her crown and sets it between you.* “You told me before you went: ‘Rule well and leave the gate open.’ I left it open twenty years. My ministers called it a security risk.”",
        o("noble", "Thank her for leaving it open", "You left it open for me. That was the greatest risk an Empress ever took.", "*She inclines her head.* “It was. I would take it again.”", "Again. Every time. My gate. His return.", { affection: 3, trust: 3 }),
        o("charm", "Say her ministers were right", "Your ministers were right. A villain walked in.", "*A crisp laugh.* “I had them flogged for being right.”", "Flogged for being right. A very satisfying afternoon.", { affection: 3, awe: 1 })
      ),
      st(
        "*She sets her crown back on.* “If you go again, Sovereign, you will not walk out of my gate alone. That is not a request.”",
        o("noble", "Accept the decree", "Then I'll walk out with you, Your Majesty.", "*She nods once.* “Two thrones, one gate.” *Then, very nearly warm:* “Good.”", "Good. That is as close as I come to saying it. He knows.", { affection: 4, trust: 3 }),
        o("intimate", "Ask her to take the crown off again", "Take the crown off again. Just for tonight.", "*Her hand rises to the crown and stops there.* “Again,” she says. “So I did, once.” *She lowers her hand, crown still on, and looks at you with something close to envy.* “You remember the night. I remember only that I was right to wait for it.” *She dismisses the hall with one finger, but not you, and not yet.* “Ask me again when I know your name in this life as well as I knew it in the last.”", "Crown off. I can feel how it felt. I want to earn it again, not borrow it from a dream.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- XING LAN (sovereign)
  xinglan: [
    e1(
      "xinglan",
      "A Page From the Last Draft",
      "Saintess Xing Lan has torn a single page from Heaven's Script and keeps it pressed in a book of poetry. It is a crossed-out draft. You are in it. So is she.",
      st(
        "*Xing Lan reads the Script, then stops mid-line, for once not knowing the next word.* “There's a crossed-out page. An earlier draft.” *She holds it out.* “You. Me. A whole chapter. Heaven tried to delete it and left the ink.” *Crisp:* “I've read every page Heaven ever wrote. I've never read this one. Except I have. I know how it ends.”",
        o("noble", "You lived it with me, last life", "You lived it with me. Heaven couldn't quite erase it.", "*She looks at the page, then at you.* “Then I'm in a margin Heaven missed.” *Startled softness:* “Oh. I like the margins.”", "The margins. The only place the Script doesn't reach. That's where we were.", { affection: 3, trust: 3 }),
        o("charm", "Ask how it ends, since she knows", "How does it end, then? You always know.", "*She opens her mouth to recite it, and stops.* “...It ends with you kissing me.” *Cool, flustered:* “The one move I never see coming. I saw it coming. That's a problem.”", "I saw it. The unforeseen move, foreseen. Heaven help me, I want to be surprised anyway.", { affection: 4, awe: 1 }),
        o("villain", "Say a deleted draft is a weapon", "A deleted draft is a weapon. Heaven admits it made a mistake.", "*Her eyes sharpen, delighted.* “A correction that didn't take.” *She folds the page.* “I'll keep it. Evidence.”", "Evidence. Against the author. He thinks like I do. That's never happened.", { trust: 2, awe: 2 })
      ),
      st(
        "*She sits, page in hand.* “I dreamed in three names. Mine. Yours. And a third I didn't know. Something we chose together, not something Heaven wrote.” *She looks away.* “I don't dream. Daughters of Destiny don't need to. The Script dreams for us.”",
        o("noble", "The third name was ours to choose", "The third name was ours. A name for a story with two authors.", "*She goes very quiet.* “Two authors.” *Unplanned, surprised:* “...I want that again.”", "I said something unplanned. To him. Again. It's becoming a habit.", { affection: 4, trust: 2 }),
        o("intimate", "Say I'll whisper it if she can't see it coming", "I'll whisper it to you. If you can't predict it, it's still ours.", "*She closes her eyes.* “I can't.” *A breath.* “I can't predict it. Say it.”", "Unpredicted. His voice. My ear. Mine.", { affection: 4, awe: 1 })
      ),
      st(
        "*She folds the page into her sleeve.* “In that draft... was I free? Or did Heaven hand me to another hero?”",
        o("noble", "You were free. No one's heroine", "You were free. No one's heroine. Not even mine.", "*A slow, cool smile.* “Not even yours.” *Then, softly:* “And yet.”", "And yet. Free, and I chose him. That's the line I'll underline.", { affection: 3, trust: 3, righteous: 1 }),
        o("villain", "You were my co-author against Heaven", "You were my co-author. Heaven never forgave us.", "*Her eyes gleam.* “Good.” *She cuts you off mid-breath:* “Don't finish. I like that line exactly as it is.”", "Co-author. Unforgiven. The best review we'll ever get.", { affection: 3, awe: 2 })
      )
    ),
    ev(
      "xinglan",
      "coauthor",
      "xing_lan_allied",
      "Two Readers, One Script",
      "Xing Lan has started annotating the Script in two colours of ink: hers in silver, yours in black. She says one reader is a tragedy. Two is a conspiracy.",
      st(
        "*Xing Lan sets the Script down between you with two brushes.* “I remember the partnership. You proposed it on the last stair: two readers, one Script.” *Crisp:* “I said yes before you finished. You finished anyway. You always finish your lines, even when I've already read them.”",
        o("noble", "Propose it again", "Then I'll propose it again. Two readers, one Script.", "*She doesn't let you finish.* “Yes.” *Then she laughs, startled, at herself.* “Twice. I said it twice in two lives before you finished.”", "Twice. Interrupted him twice. He doesn't mind. He's never minded.", { affection: 3, trust: 3 }),
        o("villain", "Say this time I'll write and she'll edit", "This time I write, and you edit.", "*Her brow arches.* “I edit everyone.” *She hands you the black brush.* “Write badly. I enjoy correcting you.”", "Correcting him. The only author I'd ever want to correct.", { affection: 3, awe: 2 })
      ),
      st(
        "*She points to a passage.* “Last time we rewrote this chapter. The Upper Tribunal falls in four pages instead of forty.” *Dry:* “Heaven's prose is very padded. We cut it.”",
        o("charm", "Say it was the best edit of your life", "Best edit of my life. You were ruthless.", "*She almost smiles.* “I'm always ruthless with adjectives.”", "Ruthless. With adjectives. And with Heaven.", { affection: 3, awe: 1 }),
        o("noble", "Say this time we'll cut the suffering too", "This time, let's cut the suffering, not just the length.", "*She looks at you as though reading a page she has never been able to predict.* “That's not an edit. That's a rewrite.” *Softly:* “I accept.”", "A rewrite. Kinder. Two authors, one mercy.", { affection: 3, trust: 3, righteous: 1 })
      ),
      st(
        "*She dips her silver brush.* “Then sign the margins with me. Both colours.”",
        o("noble", "Sign it together", "*You sign beside her name.*", "*She blots it.* “There. A story with two authors.” *Unplanned:* “...I've missed you.”", "Missed him. Unplanned. True.", { affection: 4, trust: 3 }),
        o("intimate", "Sign it on her wrist instead", "*You sign your name on her wrist in black ink.*", "*She stares at it.* “That's not a margin.” *A pause.* “...It's my favourite margin.”", "My wrist. His name. The Script can't read skin.", { affection: 4, awe: 1 })
      )
    ),
    e2(
      "xinglan",
      "The Blank Last Page",
      "Saintess Xing Lan has stopped reading ahead. She says she wants to find out what happens to you at the same speed you do, for once. She is terrible at it, and trying very hard.",
      st(
        "*On the last stair of the Starfall Court.* “I remember how it ended. I read ahead, the way I always do. Your page ended at the wheel.” *Her voice is crisp and very thin.* “The next page was blank. For the first time in five hundred years, I didn't know what came next. I hated it. I waited anyway.”",
        o("noble", "Thank her for waiting on a blank page", "You waited on a blank page for me. That's the bravest thing you've ever read.", "*She looks away.* “Brave.” *Unplanned:* “...I was terrified, {name}.”", "Terrified. I said it. I've never said it. Not even to Heaven.", { affection: 4, trust: 3 }),
        o("intimate", "Kiss her, the move she can't foresee", "*You lean in before she can predict it.*", "*She makes a small, startled sound and catches your sleeve, a breath away.* “...Still can't see it coming,” she whispers. “Good. Then save it. I want to not see it coming in this life, too.”", "Still can't see it. Two lives. The only surprise left in the world, and I'm making him keep it.", { affection: 4, awe: 1 })
      ),
      st(
        "*She holds out a blank page.* “You wrote one line on it before you went: ‘Next page: I come back.’ The ink faded. I didn't know if you'd meant it.”",
        o("noble", "I meant it. Here's the page", "I meant it. Here is the next page.", "*She laughs, quietly, startled.* “You always finish your lines.” *She presses the page to her chest.*", "Finished. His line. Kept. Two lives. The page is full now.", { affection: 4, trust: 2 }),
        o("villain", "I wrote it in ink Heaven couldn't read", "I wrote it in ink Heaven couldn't read. That's why it faded for you.", "*Her eyes widen.* “A cipher. Against the Script.” *Delighted:* “You hid our ending from the author.”", "Hidden from the author. Our ending, unreadable. I love him. Unplanned. True.", { affection: 3, awe: 2 })
      ),
      st(
        "*She sets the page down.* “No more blank pages. If you go, we go. Two authors.”",
        o("noble", "Promise it", "Two authors. Always.", "*She cuts you off.* “I know.” *Then, softer, unpredicted:* “Say it again anyway.” *You do.*", "Said again. I knew it. I wanted it anyway. That's love, I think.", { affection: 4, trust: 3 }),
        o("intimate", "Ask her to stop reading ahead tonight", "Stop reading ahead tonight. Find out with me.", "*She closes the Script with a soft thump, and then, to your surprise, keeps her hand flat on its cover.* “Find out,” she murmurs. “Yes.” *A breath.* “But I already know how that night went, in the last life. I read it. I remember it.” *She looks up, cool and flustered at once.* “I'd like one thing in this life I haven't read yet. Ask me again when I can't guess the answer.”", "No next line. I want it, and I want to not know it first. Both. That's new.", { affection: 4, awe: 1 })
      )
    ),
  ],

  // ----------------------------------------------------------------- CHI YUE (sovereign)
  chiyue: [
    e1(
      "chiyue",
      "Burned Out Twice",
      "Matriarch Chi Yue has started telling her stories of the old sky in a new order. Some of them now feature you. She says they're the funniest ones.",
      st(
        "*On her scarlet throne over nothing, Chi Yue smiles the slow smile.* “{fullName}. Ten thousand years, and you still bow like a schoolboy.” *Then she laughs, crimson-eyed.* “Oh, but you're interesting now. Heaven burned your name out of the world twice, boy. Once ten thousand years ago. Once just now, when you turned the Wheel.” *She taps her temple.* “Missed me both times.”",
        o("noble", "Thank her for remembering me twice", "Then you're the only one who's kept me through both. Thank you.", "*She lifts an ancient brow.* “Gratitude. How novel.” *A pause.* “I was bored. You're the least boring thing in thirty thousand years. That's all.”", "That's all. It isn't all. He knows it isn't all.", { affection: 3, trust: 3 }),
        o("charm", "Ask what I was like last life", "And what was I like, last life? Better or worse?", "*She considers.* “Taller in the shoulders. Ruder at dinner.” *A slow, decadent smile.* “Better in my throne.”", "Better in my throne. True. I'll find out if it's still true.", { affection: 4, awe: 1 }),
        o("villain", "Say she's Heaven's oversight, and my weapon", "You're Heaven's oversight. Which makes you my weapon.", "*She laughs, delighted.* “Your weapon? Boy, I tore the sky.” *She pulls you onto the throne beside her.* “Let's argue about who's whose weapon.”", "Argue. On my throne. His favourite seat in two lives. Mine too.", { awe: 3, corruption: 1 })
      ),
      st(
        "*She drapes a hand over your shoulder.* “I dreamed, which I haven't done since the sky tore. A funeral. Mine, I thought. Then I saw it was yours. And I was weeping.” *Bone-dry:* “I don't weep. I find it very undignified, boy.”",
        o("noble", "You wept. And you came after me", "You wept. And then you tried to tear the Wheel open to follow me.", "*She stills.* “Tried.” *A long, ancient silence.* “...Of course I did. I tear things.”", "I tore at the Wheel. For him. Thirty thousand years and I still tear things for people.", { affection: 4, trust: 2 }),
        o("intimate", "Say she was beautiful, weeping", "You were beautiful, even weeping.", "*She snorts.* “Flatterer.” *She pulls you closer.* “...Do it again. Slower.”", "Flattery. From him. I'll allow it. I'll demand it.", { affection: 4, awe: 1 })
      ),
      st(
        "*Her voice goes dangerously quiet.* “And my granddaughter. Chi Lian. In that life. Did she ever forgive me?”",
        o("noble", "She did. Slowly. Because you came back to her", "She did. Slowly. Because you finally came back to her.", "*Her goblet stops halfway to nothing.* “I came back.” *Very quiet:* “Then I'll do it sooner, boy. Before the Eclipse. Before anything.”", "Sooner. Chi Lian. Before anything. I owe her a whole life of coming back.", { affection: 3, trust: 3 }),
        o("villain", "Not yet. You never asked", "Not yet. You never asked her to.", "*Her crimson eyes flare, then dim.* “...No. I never asked.” *Rough:* “Ancient pride is the stupidest kind.”", "Never asked. Thirty thousand years and I never asked. Stupid. Fixable.", { trust: 2, awe: 2 })
      )
    ),
    ev(
      "chiyue",
      "pen",
      "chiyue_pact_pen",
      "The Pen You Promised",
      "Matriarch Chi Yue has taken to calling you ‘liar’ fondly, in the same breath as ‘boy’. She says she's earned the right. She has.",
      st(
        "*Chi Yue holds an imaginary pen between two fingers.* “Last time, boy, you promised me the Scribe's pen. And I believed you. Me. Thirty thousand years and I believed a schoolboy's bow.” *Decadent and dry:* “Did you give it to me, in the end? I can't remember the end.”",
        o("noble", "I didn't. I broke it instead", "I didn't. I broke it, so no one would hold it. Not even you.", "*She laughs, long and ancient.* “Liar.” *Fondly:* “Better liar than I deserved.”", "Broke it. Rather than give it. That's either betrayal or love. With him, both.", { affection: 3, trust: 2 }),
        o("villain", "I kept it. You let me", "I kept it. And you let me keep it.", "*She swirls her goblet, studying you over the rim.* “I let you.” *A slow, dangerous smile.* “I must have liked you very much, boy.”", "Let him keep Heaven's pen. Thirty thousand years of ambition, handed to a boy. I'd do it again.", { affection: 3, awe: 2 })
      ),
      st(
        "*She lets the imaginary pen fall.* “This time I won't believe you so easily.” *She pulls you onto her throne.* “Make me believe you the hard way.”",
        o("noble", "Promise her only the truth this time", "This time I'll promise only what's true.", "*She considers it.* “Boring.” *A pause.* “...Refreshing.”", "True promises. From the Fated Villain. The rarest treasure in the Abyss.", { affection: 3, trust: 3 }),
        o("charm", "Say she likes being lied to by me", "You liked being lied to by me. Admit it.", "*She laughs, loud and scarlet.* “I adored it.” *She kisses your jaw.* “Lie to me again, boy. Beautifully.”", "Lie beautifully. He does. I'll let him. Two liars on one throne.", { affection: 4, awe: 1 })
      ),
      st(
        "*She lounges against you.* “So. What will you promise me this time?”",
        o("noble", "Promise her a sky that isn't torn", "A whole sky that no one writes. You'll get to watch it, beside me.", "*She goes quiet.* “A sky no one writes.” *Very soft:* “That's what I tore it for, you know.”", "That's what I tore it for. He knew. He's the only one who ever knew.", { affection: 4, trust: 3 }),
        o("villain", "Promise her the pen, honestly this time", "The pen. Honestly, this time. Half of it.", "*She laughs.* “Half a pen.” *Delighted:* “Done, liar.”", "Half a pen. Signed in the Abyss. I'll hold him to every word.", { affection: 3, awe: 2, corruption: 1 })
      )
    ),
    e2(
      "chiyue",
      "Partner at the Edge of Heaven",
      "Matriarch Chi Yue has had a second throne carved beside her own over the Abyss. It is slightly smaller. She says that is so you remember who tore the sky. She sits in yours, mostly.",
      st(
        "*At the edge of the broken sky, Chi Yue isn't lounging.* “I remember how the second life ended, boy. You walked into the Wheel, and I stood here at the edge and screamed at Heaven until the stars shook.” *Bone-dry:* “Thirty thousand years old and I screamed. Like a girl. Very undignified.”",
        o("noble", "Thank her for screaming for me", "You screamed at Heaven for me. Nobody else did.", "*She snorts.* “Someone had to.” *Quietly:* “I'd do it again. Louder.”", "Louder. I'll tear the whole sky next time. For him.", { affection: 4, trust: 2 }),
        o("intimate", "Take her hand at the edge", "*You take her hand at the edge of the broken sky.*", "*She looks at your fingers.* “Boy.” *Then she laces hers through them.* “...Don't let go.”", "Don't let go. I said it. Thirty thousand years. First time.", { affection: 4 })
      ),
      st(
        "*She looks out at nothing.* “Before you went, you said: ‘Wait for me at the edge, partner.’ Partner. Nobody's called me that. I've had worshippers, enemies, lovers. Never a partner.”",
        o("noble", "Partner. Still", "Partner. Still. Always.", "*She closes her crimson eyes.* “Always is a long time, boy. I'd know.” *A long nail traces the cup’s rim.* “Good.”", "Partner. Always. Thirty thousand years and I finally have a word I like.", { affection: 4, trust: 3 }),
        o("charm", "Say worshippers are boring anyway", "Worshippers are boring. Partners argue.", "*She laughs, scarlet and ancient.* “Then argue with me, boy. All night.”", "All night. Arguing. On my throne. Partner.", { affection: 4, awe: 1 })
      ),
      st(
        "*She pulls you down onto the scarlet throne.* “Next time Heaven tries to burn you out, boy, you come here first. I'll hold your name for you. I'm good at it.”",
        o("noble", "Promise to come to her first", "I'll come to you first. Always.", "*She smiles the slow smile.* “Then I'll keep the throne warm.” *She lets it pour, slowly.* “And Chi Lian. Bring her too.”", "Him. And Chi Lian. Both home. At the edge of Heaven.", { affection: 4, trust: 3 }),
        o("intimate", "Call her bluff, as always", "And if I don't, you'll come and drag me back?", "*Her eyes go crimson and delighted.* “By the collar, boy,” she purrs, and pulls you down onto the arm of her throne, close enough to taste the eclipse-wine, and stops there, her thumb on your lip. “No. I remember how that argument ended last time, and I won it.” *She lets you go, laughing.* “This life you'll have to lose to me properly, from the beginning. I've waited thirty thousand years. I can wait a season.”", "Called my bluff. Again. Third life running. I'll make him earn the throne room. It's more fun.", { affection: 4, awe: 1 })
      )
    ),
  ],
};

/** Déjà-vu conversations, unlocked with `unlock.pastLife`. */
export const ECHO_TALKS: Record<string, CompanionTalk[]> = { ...TALKS_A, ...TALKS_B, ...TALKS_C };

/** Arrival scene when she was close to you in a past life (replaces the pack's arrivalScene). */
export const ECHO_ARRIVALS: Record<string, string> = {
  linyue:
    "Rain hisses on the broken roof tiles of Cloudpeak's gate, and this time you are already standing on the steps when the girl in the mud-soaked healer's robe stumbles up them. Lin Yue stops dead, bruised wrist pressed to her chest, the torches still laughing somewhere below. “Senior Brother,” she breathes, before anyone has told her what to call you. Then she reaches for your wrist instead of her own, as if checking that you are still alive is the first thing she has always done.",
  sutang:
    "The morning after Lin Yue arrives, a girl appears at the gate with a bamboo tea chest on her back and a wooden ladle raised like a sword. “Where is she? If you've hurt Little Mushroom I'll…” She stops, lowers the ladle, and stares at you. “...Osmanthus. One leaf. First pour thrown out.” She goes pale. “I don't know why I said that. Do you need a maid? I'm very cheap, and I already know how you take your tea.”",
  waner:
    "On your first night as Sect Master, a woman in crimson silk sits on your half-collapsed gate wall, swinging one bare foot and eating your only peach. “Everyone says the new Sect Master is a kind, gentle young man,” Ye Wan'er begins, and then her voice falters on a line she seems to have delivered before. “...{name}.” She stares at the peach in her hand. “Oh, how strange. I came to see the liar for myself, and I already know how this act ends~”",
  qingxue:
    "Frost creeps across the flagstones of the Scripture Tower before you hear her footsteps. Su Qingxue stands at your door with a sealed writ of inspection and a frost sword laid across her palm, and then, without meaning to, she lowers the blade. “Sect Master {surname},” she says, and frowns at her own wrist. “Point one: I do not lower my sword. Point two: I have just done so.” The red thread to Lin Feng is there in your Fate Sight, bright as ever, but this time it trembles as if it already knows how it was cut.",
  luchen:
    "A young swordsman in a patched blue robe kneels at your gate, sword laid flat before him. “Big Brother {surname}!” bursts out of him, and he goes scarlet, because you have not given him your name. “I mean, Senior! I saw you shelter Miss Lin Yue!” His grey thread does not lean toward Lin Feng this time; it leans toward you, like a plant that remembers the window.",
  hanfeng:
    "A big man with a wine gourd and a broken imperial badge sits on your gate steps, eating your only chicken. He looks up, and his arm jerks halfway into a guard's salute before he stops it and stares at his own hand. “...Commander?” The drunkenness leaves his eyes entirely. “Huh. Never met you in my life, kid, and my arm says otherwise. Heh. Got a spare room for an old guard?”",
  yunxi:
    "You find Fairy Yun Xi on the broken lotus terraces of Azure Mist, sweeping away bandit boot-prints with a broom of pure mist. The mist reaches you before her words do, and curls around your shoulders as though it has a habit there. She looks up, and her very old eyes go still. “Little Yue wrote that a young master sheltered her,” she says slowly. “She did not write that my mist would know you, Sect Master. Read me, then. And tell me why it already does.”",
  shenlian:
    "The smell of a botched Qi-Gathering Pill draws a woman in emerald silk straight into your Alchemy Hall. She sniffs the cauldron, then you, then slides two warm fingers under your collar before she has said her name. “Your fire's too hot, child.” Her fingers search for a scar that isn't there, and her eyebrows climb. “...How odd. I've examined you before. I'd remember a pulse that patient.”",
  ruoxi:
    "A woman in sleeveless northern combat silks walks into your Martial Arena and plants a frost glaive in the flagstones hard enough to crack them. “Who is the master of this ring?” When you step forward she blocks a feint you haven't thrown yet, then stares at her own glaive. “...Three exchanges,” Bai Ruoxi says, slowly. “I have done this before. I lost. I will stay until I don't.”",
  mingyue:
    "A pipa melody drifts up the mountain path at dusk, and every disciple on the slope stops walking. But the song Ming Yue plays at your gate is not one she knows; she frowns at her own fingers halfway through, and you hum the next line before she reaches it. “Darling,” she says, very softly. “That's not a song anyone has heard. Where did we learn it?”",
  huaqian:
    "One night the candle by your desk goes out without a breath of wind, and a blade shaped like a crimson petal rests against your throat. “Contract,” a voice whispers. “Nothing personal.” Before you can offer, she says it herself: “...Yes. Tea.” A long, startled silence behind you. “Why did I say that?”",
  xiewuyou:
    "A thin scholar in faded ministerial black is waiting inside your locked study, playing both sides of a weiqi board. But the stones are not a new game; it is one you finished long ago, and the black stones play exactly as you do. “Forgive the intrusion, my lord,” Xie Wuyou says, and then pales at his own words. “My lord. I meant to say Sect Master. I have waited twelve years for someone to see the board. It appears I have seen you play it before.”",
  chilian:
    "Crimson steam parts like a curtain. On her lotus-stone throne Chi Lian lounges with a wine cup and a smile that has outlived empires, and meets your eyes as she meets everyone's. Then, for the first time in living memory, she looks away first. “...Boy,” she says, scandalised. “What did you do to me? And why do my eyes think they've lost to you before?”",
  qingcheng:
    "A lacquered sedan chair stops at your gate at sunset, carried by Upper Court guards in disguise. Gu Qingcheng steps out in phoenix-embroidered silk with her red-bound ledger, opens it to greet you with her terms, and stops. There is already a contract on the page in her own cipher: your name, hers, and a third clause underlined twice. “Sect Master,” she says, very carefully. “It seems I have already invested in you.”",
  zhaolinyu:
    "A golden palanquin sets down at the Mountain Gate with four spearmen and one ledger. Zhao Linyu steps out holding an invoice for the trouble you caused her auction, then looks down at it: across the bottom, in her own hand, it reads PAID IN FULL. Click of an abacus bead. “Noted,” she says faintly. “I don't remember writing that. I never write that.”",
  liuqing:
    "A silk lantern sways up the mountain path long after midnight, carried by a woman in plum gauze. Liu Qing bows as if the whole sect were her audience, and a folded note slips from her sleeve into yours before she has decided to put it there. “I sold your plans to Fang Yi, patron,” she says, and then, softly, puzzled: “...And I seem to have written you that note in another life. Shall we say that's flattering, instead of frightening?”",
  baizhan:
    "Bai Zhan arrives on foot, leading Zhao Linyu's lame packhorse, his gilded spear wrapped in oilcloth. He studies the broken gate stones like a map, then studies you, and nods before he speaks, the way he does with men he trusts. “Said I'd rather know why first,” he says. He leans on the spear. “...Already know. Road's longer than I thought, Br...” He stops, frowning at the word, and settles for: “Sect Master.”",
  fengzhi:
    "The summons comes on jade paper, and Princess Feng Zhi receives you alone in her emerald spire with the weiqi stones already laid. But she isn't playing a new game: every black stone sits where you would put it. “We arranged the Lantern Festival assassins ourselves,” she says, and then her jade seal stops against her lips. “...I set this board from memory, Sovereign. A game I have never played. Sit. We would very much like to know where I learned you.”",
  yaoling:
    "A barefoot girl in emerald gauze vaults the Mountain Gate's broken wall, a basket of wild ginseng on her hip. She sniffs the air, then you, and lights up like spring. “Sunlight!” Then she claps both hands over her mouth. “Oh. I haven't named you yet. Why did I name you? You smell like old roots and... like the soil under an herb terrace after rain. Like home.”",
  xiuyin:
    "Mist pours over the Mountain Gate, carrying a single flute note, and Xiu Yin steps out of it with a roll of array diagrams. “I drew your fate in nine formations,” she says. “Your line is blank.” She unrolls one, and stops: beside the blank line runs a second, faint, in her own ink. “...Mm. I didn't draw that. That's my thread. Next to yours.”",
  guwen:
    "A man in travel-stained green arrives with a medicine chest and a list of the gate guards' ailments. Gu Wen takes your wrist before you can stop him, and then holds it a moment too long. “Hm. Pulse of a man three times your age.” He frowns. “I've said that before. To you. My folio says I've never met you. My hands disagree, Brother.” He lets go, startled at the last word.",
  xuanji:
    "When Cloudpeak's banners reach the Emerald Bamboo Sanctuary, Matron Xuan Ji is already pouring two cups of tea, as if she knew the hour you'd arrive. She looks you over, slowly, and the usual question does not come. “Ten thousand,” she says instead, and sets the pot down very carefully. “Isn't it? You haven't told me yet. Sit, young man. I'd like to know why I already know.”",
  qinshuang:
    "Thunder cracks over the Mountain Gate on a cloudless day, and a young woman in storm-black leather lands on the broken arch, sabre humming with lightning. “You're the one who says my losses weren't my fault…” Qin Shuang stops, blade wavering. “Forty-two,” she mutters. “Why do I remember forty-two? That doesn't count! Fight me anyway!”",
  yingxue:
    "One moment the Mountain Gate is empty; the next, a woman in white wolf-fur is crouched on the gatepost, amber eyes fixed on you. Ying Xue sniffs the wind and frowns. “Tracked you from the river. Old trail.” A pause. “My own steps beside it. Never walked it.” She drops down, light as snowfall, and settles against your side as if she always has. “Big Cat. Warm, same as before.”",
  yanfeiyan:
    "Eight hundred men in rusted crimson stand at parade rest below the Mountain Gate, thin as fence-posts. Their marshal comes forward alone and kneels, and before he can give his name he hears himself ask: “How many?” Then, hoarse, he answers his own question with your words: “Eight hundred. And none hungry.” Yan Feiyan stares at you. “...That was your line, My Lord. Brother. Why do I know your line?”",
  lengshuang:
    "When Cloudpeak's banners reach the Frozen Citadel, Queen Leng Shuang sits her ice throne alone. “Kneel…” she begins, and stops. Then, without a word, she removes one white gauntlet and holds out her bare hand to you, the gesture that in Frostveil is very nearly a proposal. She stares at her own fingers in the long, freezing silence. “...We did not intend that. Speak carefully, Sovereign. Our hand appears to know you.”",
  duguxue:
    "A woman in torn crimson-black silks walks through the Grand Mountain Gate with a broken sword on her back and a whole one in her hand. She plants the blade in your flagstones and grins, and then the grin falters. “By the Tomb,” Dugu Xue says slowly. “Sloppy guard on the left. Always was.” She squints at you. “I came to see which of you is worth killing first. Why do I already know where you open?”",
  yanming:
    "A cart of anvils rolls up to the Mountain Gate, pulled by a woman with soot to the elbows. Yan Ming tosses you a sword-hilt without a word, and it fits your hand exactly. “Didn't measure you,” she says, and her big laugh comes out shaky. “Forged that last night in my sleep, Sovereign. I've come a thousand li to fix your forge. Apparently I've already fixed you.”",
  tieshan:
    "A towering man with a door-sized shield arrives leading a column of soot-faced smiths, children and goats. Before he knocks on your gatepost, Tie Shan knocks twice on your shoulder, listens, and nods. “Good wall,” he says. Then, frowning at his own fist: “...Little brother.” A pause. “Didn't mean to say that yet.”",
  fengling:
    "Her war tent stands in a field of black glass, ringed by twelve banners and one more, black and gold, that her captains cannot name. Feng Ling tosses you a wineskin, and you catch it already knowing it's watered. Her sabre stops on the whetstone. “Pretty one,” she says slowly, “you know my first trick. Nobody knows my first trick. Have you been in my tent before?”",
  meiying:
    "Three identical women in violet silk arrive at the Mountain Gate at once. You greet the one standing slightly behind, the one with a single tail in her shadow, and she doesn't laugh this time. She only looks at you while the other two dissolve. “That has happened before,” Mei Ying says quietly. “Many times. Darling liar, how many lives have you been ruining my best trick?”",
  shuyao:
    "Every lantern on the Mountain Gate goes out at once, then relights in soft silver, and a woman in a faded bridal veil stands among them. “Forgive this one's intrusion,” Shu Yao begins. Then she lifts the veil herself, which she has never done for anyone, and looks at you while her lanterns burn a finger's width lower. “...This one came to read the ending of a story. This one seems to remember a wedding at the end of it. Not his.”",
  yanluo:
    "A tall man in grey-black robes walks up to the Mountain Gate with a blood-red blade wrapped in cloth and an iron-bound ledger. He opens the ledger to make his mark, and finds one already written in his own hand: your name, and beside it, ‘Verdict: brother.’ Yan Luo reads it twice. “They say you see the threads, Sect Master,” he says, low. “It seems I have already judged you.”",
  yemo:
    "The Empress receives you in a hall of black glass where every courtier holds their breath. Ye Mo draws out her ivory tablet to mark the first time you surprise her, and finds it already full, every line scored by her own nail. She looks at it, then at you, and waves the whole court out. “Sit, villain,” she says, and drops the ‘we’. “I seem to have tallied you before. I would like to know what happens when it's full.”",
  shenyi:
    "A woman in white with ribbons floating as if underwater lands on your Mountain Gate on a flying sword. Shen Yi bows with perfect form. “By order of the Upper Tribunal, this one apologises for…” She stops, crimson to the ears. “This one meant to say: this one has come to judge you.” She unrolls the warrant, and under the Tribunal's charges there is a line in her own hand: ‘Not a demon. Kind to this one.’ “...That is irregular,” she whispers.",
  qingmo:
    "A carriage of black lacquer stops at the Mountain Gate, and a woman in scholar's robes steps out holding a brush still wet. Qing Mo opens her heavy book to show you how the ink crawls when she writes your victories, but the page is already full: a whole chapter, in her own hand, about a life you haven't lived yet. “Strictly speaking,” she says, very quietly, “I have not written this. I should like to know why I remember writing it.”",
  lingxiao:
    "Ling Xiao comes to the Mountain Gate alone, in full marshal's armour, and sets his starsteel halberd point-down on your threshold. He kneels, not to you but to the ground, as he means to. Then he looks up, and his calm cracks for one breath. “I was ordered to die for Jiang Wuya, killed by you,” he reports. “I have read the order. I have also, it seems, already lost ninety-nine games of Go to you. Report: I do not understand that.”",
  moqing:
    "A blindfolded man in star-embroidered robes arrives at the Mountain Gate at the hour of the rat, carrying an astrolabe and a teapot, and walks straight to you through the dark. “Forgive the hour, young master. Your star only rises at midnight, and it has risen more often than any young man's should.” He bows, deeper than any oracle bows. “My name is Mo Qing. I have been keeping a surname for someone. I begin to think it was yours.”",
  huaqing:
    "The Cloud Throne's hall is so vast that clouds drift between its pillars. Empress Hua Qing watches you cross the whole length of it, then holds out her ringed hand before you have reached the throne. “Which is poisoned?” A pause. “None. You were going to say none.” Her perfectly straight face cracks by a hair. “That game only works once, Sovereign. Sit. Do not flatter me. Apparently, I'd know.”",
  xinglan:
    "The Starfall Court's silver spires hum with falling light, and a girl in white stands at the top of the last stair. Saintess Xing Lan opens her mouth to recite your next line, and the words she has kept ready on that stair for five hundred years don't come. Instead she says, very softly, a line from a page Heaven deleted: “Oh. There you are. Again.”",
  chiyue:
    "At the edge of the Crimson Eclipse Abyss a throne of scarlet stone hangs over nothing, and Matriarch Chi Yue watches you climb toward her across the floating rubble of a broken sky. “{fullName},” she says, and her eyes go crimson and delighted. “Heaven burned your name out of the world. Twice now, boy, I can count.” She leans her cheek on one hand. “It forgot to burn it out of me both times.”",
};

/** "The Script remembers": shown under each main-story chapter (1–12) after a rebirth. */
export const CHAPTER_ECHOES: Record<number, string> = {
  1: "The Script remembers this chapter. It has written the ruin, the rain and the girl with the knot in her thread before, and it has seen this soul walk out of the ashes once already. This time it sends the torches up the mountain an hour earlier, and finds you waiting on the steps.",
  2: "The Script remembers the Azure Mist tournament, and the villain who did not lose it. It has rewritten the scene three times since: a sharper genius, a louder ring, an old soul in it who whispers your name before the first bout. The crowd will cheer for Lin Feng as written. Heaven is no longer sure what they will be cheering at.",
  3: "The Script remembers the hot springs, the peach-blossom wanderer and the assassin who never finished her contract. It has hired a better blade this time, and a prettier heir. In the margin, in ink that keeps smearing, someone has written: the last one fell in love with him too.",
  4: "The Script remembers the auction where the hero's treasure went to the wrong man. Lot Forty-One has been moved, the bidding paddles recounted, and the trash young master's heavenly eye polished until it gleams. Heaven has learned you will be in the room. It has not learned what to do about that.",
  5: "The Script remembers that its first great Correction failed at your Golden Core. The lightning has been rewritten heavier this time, the ink thicker, the cauldron hungrier. Somewhere above the Bamboo Sanctuary, the Scribe's brush hesitates, then presses down harder than it ever has.",
  6: "The Script remembers the frozen duel, the Snow Queen who did not yield, and the swordsman who fell through the ice instead of rising. It has written a thicker lake this time. It has also, quietly, stopped writing that she will yield to anyone at all.",
  7: "The Script remembers ten thousand battles' worth of war-god's fortune, and where it went. Duan Lie wakes this time already knowing the villain's face, and the Script gives him a dream of you to hate. The forges of the Ashen Wastes burn, and one forge-mistress dreams of a halberd that will not take shape.",
  8: "The Script remembers the coup in the Velvet Abyss, and the villain who sat in the middle of it, smiling at both sides. Cardinal Yin has been given a better plan, and Ye Xuan a purer bloodline. In the hall of black glass an Empress finds her ivory tablet already full, and Heaven does not know how to erase a tally it never wrote.",
  9: "The Script remembers the Upper Tribunal falling in a single chapter, and it does not intend to allow that twice. Patriarch Cang is granted another century, Jiang Wuya a brighter halo, and every page of the Annals is checked twice for ink that crawls. Qing Mo's pages crawl anyway.",
  10: "The Script remembers that its own Daughter of Destiny read ahead last time, and found you in the margins. It has hidden this chapter's pages from her. It has not managed to hide them from you. On the last stair of the Starfall Court, two readers meet again, and the Scribe feels the paper tremble.",
  11: "The Script remembers every Son of Destiny you broke, harvested or set free, and calls them all back as Echoes, as it did before. But this time the Echoes remember too. Some of them salute you before they draw their swords, and Heaven does not know whose correction that is.",
  12: "The Script remembers the Pen of Heaven, and the hand that closed around it. The Scribe has written this ending ten thousand ways since you turned the Wheel, and in every draft the last line is missing. It has begun, very quietly, to leave the final page blank, in case you mean to write it again.",
};

/**
 * The same openings for a soul that has turned the Wheel more than once: [second rebirth, third and every one after].
 * The first rebirth reads CHAPTER_ECHOES. Pick with `chapterEcho(n, pastLives.length)` once this is merged like
 * CHAPTER_ECHOES (index.ts) and read where the scroll opens a chapter (StoryScene).
 */
export const CHAPTER_ECHO_CYCLES: Record<number, [string, string]> = {
  1: [
    "The Script remembers this chapter twice over now. The torches come up the mountain before dusk this time, and the Lin clan's swordsmen have been told your face. They find a girl already drinking water on your steps, and a man beside her who looks as if he has been waiting for them since the last life.",
    "The Script no longer bothers to set the scene. The ruin, the rain, the torches and the girl are laid out like props from a box, a little worn at the corners. Lin Yue looks up at you from the stair as if she half remembers the next line, and the knot in her thread is already loose.",
  ],
  2: [
    "The Script has rewritten the Azure Mist tournament again, and this time Elder Mo wakes in the ring before the first bout and refuses, for one long breath, to speak. Then he whispers the cue he was given. His voice shakes on it, like a man reading a eulogy for someone standing in front of him.",
    "The tournament is staged once more, the banners hung, the crowd assembled. Some of the valley elders have begun to bet against the hero before the bell, and nobody can say why. In the ring, Elder Mo's smoke flinches toward the wall when you walk in.",
  ],
  3: [
    "The Script remembers the Gorge, the peach blossoms and the assassin, and this time it hires two. They arrive on the same night of the lantern festival, find each other at your window, and fall to arguing over whose contract has precedence. You have already poured three cups.",
    "The assassin's contract is drafted again, in a weary hand. Hua Qian reads it under the lantern, frowns at a clause she has never seen before, and sets it on your table as if returning something you dropped. The peach blossoms over the Gorge fall a little earlier every life.",
  ],
  4: [
    "The Script remembers Lot Forty-One, and this life it hides the hero's treasure in a lot with no number at all. The auctioneer cannot find it in his own catalogue. Liu Qing can; she sells you its location before dawn, and does not quite know why she is laughing.",
    "The Metropolis prepares its famous humiliation for the third time, or the fourth. The heiress arrives at the banquet with her answer written out in advance, and the trash young master's heavenly eye opens on schedule, sees you, and blinks.",
  ],
  5: [
    "The Script remembers its first Correction failing twice, and this time the handwriting over your Golden Core starts before your core does. The Scribe's brush is heavier, and slower, and there is a smear in the second line where the hand that holds it has paused.",
    "The sky over Cloudpeak darkens into characters as it always does. Your people look up at them, then at you, and go back to work. The Correction is written in full, and nobody it was written for is frightened of it any more.",
  ],
  6: [
    "The Script remembers the frozen duel twice now, and writes the lake a hand thicker each life. Under the glacier the Frost Emperor's shade is already kneeling when the tomb doors open, as if he never got up after the last time.",
    "The prophecy of Frostveil is read out again, by a herald who stumbles over the bride's name. Leng Shuang has stopped listening before the second line. In the tomb, the shade has swept the snow from the stair for you.",
  ],
  7: [
    "The Script gives Duan Lie his war-god's memories again, and this time the dreams come with a face in them that he cannot hate however hard he tries. He wakes shouting a gate's name. Yan Ming hums a song in her sleep about a fold no living smith has seen.",
    "The war-god marches again with twelve banners in perfect order, toward a battle the Script has fought so many times the plain is worn bare. Feng Ling's mercenaries pack for home before the horns, out of habit.",
  ],
  8: [
    "The Script remembers the eclipse, the coup and the smile, and gives Cardinal Yin a third plan in case the second fails. It does not help. Empress Ye Mo has laid two places for dinner a month before the eclipse, and Shu Yao's lantern burns steady the moment you come through the gate.",
    "The Velvet Abyss plays its coup through again like a well-worn opera. The ghost lanterns know their cues. Ye Xuan, as he draws his sword, looks for once at the man who raised him instead of the throne.",
  ],
  9: [
    "The Script remembers the Upper Tribunal falling twice, and Patriarch Cang has stopped his clocks before you reach the stair. The Annals' scraped page is thinner than ever, worn through by a hand that keeps touching it. Qing Mo's ink crawls toward your name of its own accord.",
    "The Verdict Stair is climbed again. At the top, the guard has already stood aside, and in his hall of stopped clocks an old man sits with a torch he has never lit, waiting to see whether this is the life he is forgiven in.",
  ],
  10: [
    "The Script has hidden this chapter's pages from its Daughter of Destiny twice now. She finds them anyway, in a drawer in her own observatory, with your name in the margin in her own hand. Grand Astrologer Heng's oldest chart has the same hole in it, and the star in the hole is burning.",
    "Xing Lan meets you on the last stair already smiling, with the greeting and the reply both ready. The Starfall Court's guardians bow the old way before you have climbed a single step, and the Scribe, somewhere above, stops writing to listen.",
  ],
  11: [
    "The Script calls its Echoes back once more, and they come more slowly than before. Some carry the swords of heroes you spared, some the fortunes of heroes you took, and one of them, before the first stroke, asks you quietly which life this is.",
    "The Echoes return as they must. They stand at the edge of the wound in perfect ranks and do not advance, and Chi Yue, on her throne, laughs until the sky shakes, because she has seen Heaven's heroes hesitate exactly once before, and it was you then too.",
  ],
  12: [
    "The Script remembers the Pen, and the hand, and the blank final page. This time the Scribe has left the desk tidy, the ink ground, the brush laid parallel to the edge, as a servant prepares a room for a master who keeps coming home.",
    "The library beyond the sky has a chair at the desk now that was not there before, and a cup of tea on the corner, still warm. Every draft of the ending lies in a neat stack, each with its last line missing, waiting for the same hand.",
  ],
};

/** The chapter's opening echo for a soul that has turned the Wheel `lives` times (1 = the first rebirth). */
export function chapterEcho(chapterNum: number, lives: number, first: Record<number, string> = CHAPTER_ECHOES): string | undefined {
  if (lives <= 1) return first[chapterNum];
  return CHAPTER_ECHO_CYCLES[chapterNum]?.[lives === 2 ? 0 : 1] ?? first[chapterNum];
}
