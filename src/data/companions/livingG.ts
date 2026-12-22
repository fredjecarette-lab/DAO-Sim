// Living Together content (see docs/LIVING_TOGETHER.md and LivingTogetherPack in src/types/companionStory.ts).
// Pack G: the Velvet Abyss and the Upper Citadel — Mei Ying, Shu Yao, Yan Luo (sworn brother), Empress Ye Mo
// (domain sovereign: her scenes are at her court or on her visits to Cloudpeak) and Shen Yi.
import type { CloseScene, HangoutScene, LivingTogetherPack, SceneOption, Vignette } from "../../types/companionStory";

type Deltas = NonNullable<SceneOption["deltas"]>;

const o = (tone: SceneOption["tone"], label: string, prompt: string, reply: string, thought: string, deltas: Deltas): SceneOption => ({
  tone,
  label,
  prompt,
  reply,
  thought,
  deltas,
});

const h = (
  activity: HangoutScene["activity"],
  feeling: HangoutScene["feeling"],
  title: string,
  scene: string,
  ...options: SceneOption[]
): HangoutScene => ({ activity, feeling, title, scene, options });

const c = (title: string, scene: string, ...options: SceneOption[]): CloseScene => ({ title, scene, options });

const v = (title: string, text: string, thought: string): Vignette => ({ title, text, thought });

export const LIVING: LivingTogetherPack[] = [
  // ------------------------------------------------------------------ Mei Ying (fox, "darling liar")
  // Loves stargazing and the market; dislikes the herb walk (burrs, and woods that smell like a lost home).
  {
    companionId: "meiying",
    hangouts: [
      h(
        "tea",
        "likes",
        "Fortunes in the Leaves",
        `*On the terrace Mei Ying swirls the dregs of your cup and peers into it with tremendous solemnity.* “Oh dear. Oh, darling liar. The leaves say a beautiful fox will steal something of yours before the moon sets.” *She looks up through her lashes.* “The leaves are never wrong. I arranged them myself.”`,
        o("noble", "Read your own cup. Truthfully, this time.", `Read your own cup now. Truthfully, this time.`, `*She tips her cup with a flourish, then stops. The leaves have made no shape at all.* “It says I'm sitting on a terrace with a man who wants the truth from a fox.” *Quieter, plain:* “Dreadful fortune. I'll keep it.”`, `No shape in the leaves. Just him, across the table. I didn't arrange that.`, { affection: 1, trust: 2 }),
        o("charm", "Steal it now. Save the moon the trouble.", `Steal it now, then. Save the moon the trouble.`, `*The jade pin is gone from your hair before you finish the sentence; it reappears in hers.* “Done. The leaves are vindicated.” *She sips her tea, radiant.* “You'll want it back. You'll have to come and ask nicely.”`, `He handed me the theft. Where's the fun in a gift? ...There's some. Annoyingly.`, { affection: 2 }),
        o("intimate", "What would you steal, if you could choose?", `And if you could choose, little fox, what would you steal?`, `*She sets the cup down and considers you far too long.* “Your next cup of tea. Your quiet mornings.” *Her finger traces your sleeve to the shoulder.* “And this spot here, where I fit. I've already started on that one.”`, `I said it out loud. In daylight. On a terrace. What is he doing to me?`, { affection: 2, trust: 1 }),
      ),
      h(
        "spar",
        "likes",
        "A Fan Against a Sword",
        `*In the Celestial Martial Arena Mei Ying faces you with nothing but a folded silk fan, and immediately begins to cheat.* *A second you appears behind you, then a crowd chanting her name, then a very convincing limp.* “Ow. Oh no. Darling liar, my ankle. Come closer and check.”`,
        o("noble", "Kneel and check the ankle. Properly.", `Hold. Let me see the ankle. Properly.`, `*You kneel; the fan taps you smartly on the crown of the head.* “Point to the fox.” *But she's smiling down at you, oddly soft.* “You knew it was a lie and knelt anyway. In case it wasn't.”`, `He'd kneel for the one time in a hundred that I'm telling the truth. That's not fair.`, { affection: 2, trust: 1 }),
        o("charm", "Tap her fan aside without turning around.", `Tap the fan aside without turning around. The real you was never behind me.`, `*Her fan clatters onto the sand; the illusions sigh out of existence.* “You didn't even look.” *She's genuinely offended.* “Do you know how much work went into that limp? I studied a lame goose for a week.”`, `He didn't look. He never looks at the lies. He looks straight at me. Infuriating.`, { affection: 1, awe: 2 }),
        o("villain", "Lose on purpose, and make sure she sees it.", `Drop your guard on purpose, slowly, and let her see exactly how deliberate it is.`, `*She stops dead, fan raised, as you go down in the sand with theatrical grace.* “You LET me…” *She stands over you, furious and delighted.* “You lied to me, little villain. To my face. Beautifully. Do it again.”`, `He out-cheated a fox. I've never been so insulted, or so pleased.`, { affection: 2, awe: 1 }),
      ),
      h(
        "herbwalk",
        "dislikes",
        "Burrs in the Ninth Tail",
        `*Halfway along the ridge path Mei Ying stops, rigid, in a cloud of violet silk.* *Eight of her tails are immaculate; the ninth, the real one, has collected every burr on the mountain.* “Woods,” she says darkly. “Wet, green, crawling, full of things that cling. I spent my first century in places like this, darling liar, and I left on purpose.”`,
        o("noble", "Sit. I'll pick them out one by one.", `Sit on that rock. I'll pick them out, one burr at a time.`, `*She sits stiffly and doesn't breathe for the first three.* *By the tenth, her shoulders have come down.* “Gently,” she murmurs, very plain. “It's the only one that can hurt.”`, `He touched it like it was breakable. It is. He knew.`, { affection: 1, trust: 2 }),
        o("charm", "A fox in her native habitat. It suits you.", `A fox in her native habitat. It suits you, you know.`, `*She gives you a look that could curdle milk.* “My native habitat is a velvet cushion with someone peeling grapes for me.” *A burr pricks her and she yelps.* “Peeling. Grapes.”`, `Native habitat. The woods are where the hunters came for us. He doesn't know that. I won't tell him today.`, { affection: 0 }),
        o("intimate", "Carry her the rest of the way.", `Come here. I'll carry you the rest of the way.`, `*She is in your arms before you finish offering, tail curled smugly around your wrist.* “Finally. A civilised way to experience nature.” *She tucks her head under your chin.* “Walk slowly. I'm enjoying the scenery now.”`, `The woods are still dreadful. He isn't. I'll allow the woods one more chance.`, { affection: 1 }),
      ),
      h(
        "cooking",
        "likes",
        "A Phoenix Made of Egg",
        `*In the Spirit Kitchen Mei Ying unveils a platter with a flourish: a roast phoenix glazed in gold, steaming, flawless.* *Underneath the glamour, if you look at all, is one very burnt egg.* “Nine hundred years, darling, and I've never once had to cook. Eat with your eyes. That's what the illusion is for.”`,
        o("noble", "Eat the real egg. Every bite.", `I'll eat the real one. Every bite.`, `*She watches you eat the charred egg without a flinch, the gold phoenix fading in shame beside it.* “That was inedible.” *Very quietly:* “You ate it because it was the true one. Tomorrow I'll learn to make two.”`, `He chose my burnt egg over my perfect phoenix. I'm going to learn to cook. Gods help the kitchen.`, { affection: 2, trust: 1 }),
        o("charm", "Teach me the phoenix. I'll teach you the egg.", `A trade: you teach me the phoenix, I'll teach you the egg.`, `*She laughs, a real one, and hands you an apron with great ceremony.* “Deal. Though I suspect you'll be better at lying than I'll be at eggs.” *She cracks one; most of it reaches the pan.* “Look! Progress!”`, `A lesson for a lesson. Like equals. I could get used to the kitchen.`, { affection: 2 }),
        o("intimate", "Stand behind her and guide her hands on the pan.", `Stand behind her, put your hands over hers on the pan, and show her the turn of the wrist.`, `*She stops moving in your arms, then tips her head back against your shoulder.* “I can't concentrate like this, darling liar.” *The second egg burns too.* “Again. Exactly the same. I'm a slow learner.”`, `Two burnt eggs. I'd burn the whole kitchen down for another lesson like that.`, { affection: 2 }),
      ),
      h(
        "stargazing",
        "loves",
        "Constellations of Her Own",
        `*On the roof of the Inner Pavilion Mei Ying lies back, lifts one finger, and the stars over Cloudpeak begin to move.* *She is drawing with them: a fox, a stolen earring, a teacup, and then, more slowly, a man with his hands clasped behind his back.* “Heaven's were dull, darling liar. These are mine.” *She doesn't look at you.* “Tell me which one you'd keep.”`,
        o("noble", "Let them go home. I like the real sky.", `Let them go back where they were. I like the real sky, with you in it.`, `*She hesitates, then lowers her hand, and the stars drift home one by one.* “It's... nicer when it isn't mine,” she admits, in a small plain voice. *She shifts until her shoulder touches yours.* “Don't tell anyone a fox said that.”`, `The real sky, and him, and no illusion holding it up. It held up anyway.`, { affection: 2, trust: 2 }),
        o("charm", "The man looks lonely. Give him a fox.", `The man's on his own up there. Give him a fox at his side.`, `*She draws one beside him with a single flick, nine tails blazing.* *Then, after a moment, she rubs out eight of them.* “There. One tail. He'd know the difference anyway.” *She's grinning at the sky like a girl.*`, `One tail, beside him, written across Heaven. I'll leave it up all night.`, { affection: 3 }),
        o("intimate", "Keep the man. Lie closer and draw the rest.", `Keep the man. Now lie closer and draw the rest of the night.`, `*She settles against your chest with a satisfied hum, her real tail looping lazily over your knees.* “Bossy.” *Overhead, a fox curls up beside the man and goes to sleep.* “Fine. Just this once, the sky can say what I mean.”`, `He wants me close and the stars telling the truth. I've never let them do that before.`, { affection: 3 }),
      ),
      h(
        "market",
        "loves",
        "The Jeweller's Ruin",
        `*At the Qingyun Border Market Mei Ying has a jeweller in the palm of her hand: he has dropped his price four times and is now offering her his late wife's recipe for plum wine.* *She holds a silver hairpin up against your hair, not hers, and frowns.* “Hm. No. Too honest for you.” *She turns back to the poor man, purring.* “Show me something wicked, darling.”`,
        o("noble", "Pay him his first price. He's earned it.", `Pay him his first price, Mei Ying. He's earned it twice over.`, `*She pouts magnificently, then counts out the full sum.* *At the last moment she adds a coin to the pile.* “For the entertainment.” *She slides the pin into your hair herself.* “There. Honestly bought. How strange it feels.”`, `Honest coin for a wicked pin. He makes everything I do feel cleaner. I hate it. I'll do it again.`, { affection: 2, trust: 1 }),
        o("charm", "Pick one for yourself. My treat.", `Pick one for yourself. My treat. No haggling.`, `*The purr stops. She looks at you as if you've spoken another language.* “A gift. Bought. Not stolen.” *She chooses, after more deliberation than she has ever given a theft, the cheapest pin on the tray.* “I want to remember it was given. The price would only distract me.”`, `Nine hundred years of stolen earrings, and the thing I'll keep is the cheapest pin in the market.`, { affection: 3 }),
        o("villain", "Let me haggle. Watch and learn, fox.", `Step aside. Let me haggle. Watch and learn, fox.`, `*You say four quiet words; the jeweller goes pale and halves his price again.* *Mei Ying stares at you, then at him, then back.* “What did you say to him?” *Her eyes are shining.* “No, don't tell me. I want to work it out. It'll take me weeks. Perfect.”`, `He beat me at my own game in four words. I'm going to follow him around the market forever.`, { affection: 2, awe: 2 }),
      ),
    ],
    firstKiss: c(
      "Revenge, Served at Noon",
      `*Noon in the valley market, loud and crowded, and Mei Ying is wearing her own face: one tail, one scar, no glamour at all.* *She stops you in the middle of the street with a hand flat on your chest.* “You stole the last one before my petals could fall, darling liar. I've been plotting my revenge ever since.” *A beat, and the purr goes plain.* “No petals. No fox-fire. Just me, at noon, in front of half the valley. Hold still.”`,
      o("noble", "Hold still and let her have this one.", `Holding still, Mei Ying. It's your turn.`, `*She kisses you in the middle of the street, unpractised and a little crooked and entirely her own, while a fishmonger drops his scales.* *When she pulls back her ears are pink.* “There,” she says, very plain. “That one was mine. Nobody took it first.”`, `I started one. In daylight, in my own face. Nine hundred years, and that was the trick I was most afraid of.`, { affection: 3, trust: 2 }),
      o("charm", "No petals? Not even one?", `No petals? Not even one? I was looking forward to the petals.`, `*She laughs, helpless, and a single violet petal drifts down out of nowhere.* “Habit,” she says. “Ignore it.” *Then she kisses you, slow and very pleased with herself, while the whole market pretends to haggle.* “Revenge,” she purrs. “Served at noon.”`, `One petal slipped out. He saw it. He'll tease me for a century. Worth it.`, { affection: 3 }),
      o("intimate", "Let her start it. Don't let her be the one to stop.", `Let her start it. Then don't let her be the one to stop.`, `*She starts it, bold and certain, and means to finish with a flourish.* *You don't let her.* *By the time she's allowed to breathe, half the valley is staring and she has forgotten every one of her lines.* “Monster,” she whispers, delighted, and doesn't let go of your sleeve.`, `I started it and he finished it. In public. My reputation is ruined. I've never been happier with a ruin.`, { affection: 3, trust: 1 }),
    ),
    kisses: [
      v(
        "Interest on a Loan",
        `*Mei Ying kisses you in the corridor outside the Scripture Tower, long and leisurely, and strolls away twirling your jade pin.* *A moment later she strolls back, kisses you again, and returns it.* “The pin was a loan, darling liar. The second kiss was interest.”`,
        `I'll steal it again tomorrow. The interest is excellent.`,
      ),
      v(
        "A Tail Around the Waist",
        `*A visiting merchant's daughter bows to you a fraction too warmly.* *A violet tail curls around your waist, and Mei Ying kisses you in full view of the courtyard, slow and thorough.* “Just so everyone's clear,” she purrs, to no one in particular.`,
        `I don't share. Everyone should know that. Especially him.`,
      ),
      v(
        "Without a Flourish",
        `*She kisses you quickly at the door of the Inner Pavilion, no glamour, no purr, nothing theatrical at all.* *Then she stares at you in horror.* “That was sincere. I didn't mean it to be sincere. Forget you saw that, little villain.”`,
        `He won't forget. He'll keep it in that awful honest memory of his. Good.`,
      ),
    ],
    firstNight: c(
      "Dawn Incense",
      `*Mei Ying meets you at her pavilion door with a stick of dawn incense, the kind that burns exactly until sunrise.* “Last time you saw me asleep with my mouth open, darling liar. I very nearly had you killed.” *She sets it in its holder and lights it.* “I've reconsidered. Tonight I'm inviting you to see it. On purpose.” *The purr drops out of her voice.* “Stay until this burns down. Stay until I wake up with no face on at all.”`,
      o("noble", "Promise to be there when she wakes.", `I'll be here when you wake. Mouth open and all.`, `*She looks at you without a single illusion between you, and doesn't reach for one.* “Good,” she says, very plain. “I've never once woken beside someone without having to be somebody.” *She pinches out the lamp but leaves the incense burning, one red point in the dark.*`, `I asked for the morning. Out loud. A fox who asks for things. What has he done to me?`, { affection: 3, trust: 2 }),
      o("charm", "Offer to bring a brush and paper, for posterity.", `I'll bring a brush and paper. Posterity deserves a portrait.`, `“Monster!” *Her tail swats you squarely across the chest.* *Then she laughs, real and wicked, and drags you inside by the collar.* “Paint me asleep and I'll haunt you, little villain.” *The lamp goes out; the incense keeps burning.*`, `He threatened to paint me asleep. I'll make sure he's far too tired to lift a brush.`, { affection: 3 }),
      o("intimate", "Put out every light but the incense.", `Put out every lamp in the room but the incense.`, `*One by one the lamps go dark, until there is only the red point of the incense and her eyes catching it.* “Clever,” she breathes. “Now neither of us can see the time.” *Her one true tail winds around your wrist.* “Good. Don't you dare leave before it's out.”`, `One red light, burning down to morning. He won't go before it does. For once I don't need to check.`, { affection: 3, trust: 1 }),
    ),
    nights: [
      v(
        "A Light Under the Door",
        `*Late at night, a single violet fox-fire drifts under your door and hangs in the air, waiting.* *A moment later the door slides open and she follows it in, tail first, robe trailing.* “I lost my way, darling liar.” *The little light winks out.*`,
        `I never lose my way. He knows. He leaves the door unlatched anyway.`,
      ),
      v(
        "Eight Tails for a Blanket",
        `*Afterwards she drapes eight illusory tails over you like a warm silk quilt, and keeps the real one curled tightly around your wrist.* “The false ones are for comfort,” she murmurs, half asleep. “The true one is so you can't leave without me noticing.”`,
        `He hasn't tried to leave. Not once. I keep the tail there anyway.`,
      ),
    ],
    reactions: {
      breakthrough: {
        text: `*A violet fox-fire flares at your window, spells out something very rude in flames, then rearranges itself into a smug little fox.* “Another step up the sky, little villain. I'll be insufferable about it on your behalf.”`,
        thought: `He's getting stronger. Let them all look at him. He'll still only look back at me.`,
      },
      breakthroughFailed: {
        minTale: 4, text: `*She doesn't send a message. She comes, without a single glamour, and sits on the end of your bed in her own plain face.* “I lost eight tails in one night and I'm still the most dangerous woman you know, darling liar. One bad breakthrough is a scratch.” *She steals your blanket and stays.*`,
        thought: `He's hurting and pretending he isn't. I know that face. I invented that face.`,
      },
      welcomeBack: {
        text: `*Your door opens before you reach it, and a violet tail lashes once, hard, against the frame.* “Two days. Two whole days, little villain, and not a single letter.” *She pulls you inside by the sash.* “I've been sulking at the moon. It's exhausted.”`,
        thought: `He came back. Of course he came back. I'm still punishing him for it.`,
      },
      guardianWon: {
        text: `*She drapes herself over your shoulders before the dust has settled and peers down at the fallen guardian.* “Oh, that was beautiful, darling. Do it again, slower. I want to steal the footwork.”`,
        thought: `I could have fooled that thing for a week. He just broke it. I like his way better tonight.`,
      },
    },
  },

  // ------------------------------------------------------------------ Shu Yao (ghost bride, "this one", "Sovereign")
  // Loves tea and stargazing; dislikes sparring (every blade passes through her).
  {
    companionId: "shuyao",
    hangouts: [
      h(
        "tea",
        "loves",
        "Tea She Cannot Drink",
        `*On the terrace at dusk Shu Yao pours tea with a courtesy four centuries out of fashion: lid tilted, sleeve held back, two cups set just so.* *Hers steams in front of her, untouched; she has only ever been able to breathe it in.* “If it please you, Sovereign, describe it. This one's mother brewed this very leaf. She would like to know whether it has changed.”`,
        o("noble", "Describe it slowly and exactly.", `Smoke first. Then something like pear skin. Then it goes sweet at the back, and stays.`, `*She closes her eyes, and the steam from her cup bends toward her like a cat to a hand.* “Pear skin,” she whispers. “Yes. It has not changed at all.” *She opens her eyes, and they are bright.* “Thank you. That was four hundred years of tea.”`, `He tasted it for me. Slowly. As if my mother's tea mattered. It did.`, { affection: 3, trust: 1 }),
        o("charm", "It tastes like your company. Cool, but worth it.", `It tastes like your company. A little cool, but entirely worth it.`, `*She regards you over the rim with grave courtesy.* “Sovereign. That is the worst compliment this one has received in four hundred years.” *The faintest smile.* “Pay her another. She will grade them.”`, `A terrible compliment. I'll be turning it over all night like a warm stone.`, { affection: 2 }),
        o("intimate", "Hold the cup with me. Take the warmth.", `Put your hands around the cup with mine. Take what warmth you can.`, `*She lays her cool fingers over yours on the porcelain, and for a moment the heat runs through both.* “Oh,” she breathes. *She doesn't move her hands while the steam thins to nothing.* “The tea is going cold, Sovereign. This one does not care in the slightest.”`, `Warm cup, warm hands, his. I am greedy tonight, and I don't apologise.`, { affection: 3, trust: 1 }),
      ),
      h(
        "spar",
        "dislikes",
        "Nothing There to Strike",
        `*Shu Yao stands in the Celestial Martial Arena with a lantern pole held like a spear, so faint in the noon glare she is barely a shape.* *Your first strike passes clean through her, and so does the second; she apologises for both.* “This one regrets, Sovereign. She has been passed through a great many times. She had hoped a sword would feel different.”`,
        o("noble", "Then you strike. I'll stand still.", `Then you strike, and I'll stand still. Let something land.`, `*She hesitates, then taps the pole against your shoulder, very lightly.* *Something in her face changes.* “This one... struck something.” *She lowers the pole.* “It is not a sport she will ever enjoy, Sovereign. But that was not unpleasant.”`, `I touched him with a stick in the noon sun. It counts. I'm counting it.`, { affection: 1, trust: 1 }),
        o("charm", "Four hundred years undefeated. Impressive.", `Four hundred years undefeated. That's an impressive record.`, `*She considers this with a perfectly straight face.* “It is a hollow record, Sovereign. Quite literally.” *Her lantern pole droops.* “May we go inside now? The sun is being rude again.”`, `He made me joke about it. That's better than mourning it in the sun.`, { affection: 1 }),
        o("villain", "Move the bout to midnight. Let the sun lose.", `Then the sun forfeits. We'll move the bout to midnight.`, `*She blinks.* “Moved by decree, because the sun was impolite.” *Her lantern brightens by a single shade.* “This one would still lose, Sovereign. But she would lose in the dark, which is more dignified.”`, `He'd rearrange the day for me. I still won't enjoy swords. I'll enjoy midnight.`, { affection: 1, awe: 1 }),
      ),
      h(
        "herbwalk",
        "likes",
        "Visiting on the Ridge",
        `*On the ridge at dusk Shu Yao drifts ahead of you, stopping at each old cairn the first Cloudpeak left behind and laying a sprig of wild chrysanthemum on it.* *She knows which herbs grow from which forgotten graves, and greets each patch softly as she passes.* “This one is not gathering for the alchemists, Sovereign. Forgive her. She is visiting.”`,
        o("noble", "Show me which ones need tending.", `Show me which ones need tending. I'll carry the water.`, `*She stands among the cairns as if taking a register, then points, with quiet precision, to three cairns half sunk in bracken.* “Those. No one has come in a very long time.” *She watches you clear them, and her outline grows a little brighter.* “They will sleep better, Sovereign.”`, `He cleared the graves of people he'll never know. Heroes don't do that. He does.`, { affection: 2, trust: 1 }),
        o("charm", "Save one sprig for the living.", `Save one sprig for the living. I'll take it.`, `*She holds out the last chrysanthemum with formal care, as though presenting a sword.* “This one is out of practice giving flowers to anyone with a pulse.” *Dryly:* “Please do not die of it. It would ruin the gesture.”`, `A flower for the living. My hands remembered how, after four hundred years.`, { affection: 2 }),
        o("villain", "Which of these herbs would kill a man?", `Which of these would kill a man, if one ever needed killing?`, `*She brightens, very slightly, and points with her whole hand.* “That one, slowly. That one, quickly. That one only if he is rude about it.” *She resumes walking.* “This one has kept the dead for a long time, Sovereign. She knows how most of them arrived.”`, `He asked the useful question. I like him even more for it, which is probably a flaw.`, { affection: 1, awe: 1 }),
      ),
      h(
        "cooking",
        "likes",
        "Shape in the Steam",
        `*In the Spirit Kitchen the steam has made Shu Yao almost solid: it clings to her edges and gives her back a shape.* *She stirs a pot of rice porridge with grave attention, a sick disciple's name chalked on the lid.* “This one cannot taste, Sovereign, so she has stood here two hours smelling it. Either it is perfect or she has lost her mind.”`,
        o("noble", "Taste it, and give an honest verdict.", `Let me taste it. You'll get an honest answer.`, `*She waits with her hands folded while you taste, as if for sentence.* “Too much ginger,” you tell her. *Her shoulders sag with relief.* “Thank you. Everyone else says perfect, and this one cannot tell if they are being kind.”`, `Too much ginger. The truth, plainly. It's warmer than any compliment.`, { affection: 2 }),
        o("charm", "Stay in the steam. You look almost warm.", `Stay in the steam a while longer. You look almost warm in it.`, `*She glances down at her own clouded outline, startled.* “Almost warm,” she repeats. *She doesn't move from the stove.* “This one will simply supervise the porridge, then. Until it is very, very done.”`, `Almost warm. I'll stand over this pot until the porridge turns to stone.`, { affection: 2 }),
        o("intimate", "Feed me a spoonful yourself.", `Feed me a spoonful. Your hand, not mine.`, `*She lifts the spoon with great care, her cool fingers steady, and holds it to your lips.* *When you've swallowed, she doesn't take the spoon away at once.* “Is it... is that how it is done? This one has only seen it at weddings.”`, `Weddings. I said weddings. To him. Holding a spoon. The lanterns would have gone out if there were any.`, { affection: 2, trust: 0 }),
      ),
      h(
        "stargazing",
        "loves",
        "Lanterns Among the Stars",
        `*On the roof at the second watch Shu Yao releases soul-lanterns one by one, and they rise until you can no longer tell them from the stars.* “For the dead who have no one, Sovereign. This one sends them up where they can see the whole world.” *She sits beside you, near enough that the night grows a little colder.* “On clear nights she likes to pretend a few of the stars were sent for her.”`,
        o("noble", "Send one up together, for someone forgotten.", `Let's send one together. For someone the world forgot.`, `*She hands you the lantern and guides your fingers to the wick, her hand cool over yours.* *It rises, and she follows it with her eyes until it's lost among the rest.* “There. Now someone remembers them. Two someones, Sovereign.”`, `Two hands on one lantern. I haven't shared a lantern since I was alive.`, { affection: 3, trust: 1 }),
        o("charm", "Which star is the one sent for you?", `Show me which star was sent for you.`, `*She considers the sky with great seriousness, then points to a dim one, low over the ridge.* “That one. It is shy.” *A pause.* “This one may be projecting, Sovereign. Do not tell it.”`, `He wanted to know which star is mine. Nobody asks a ghost what's hers.`, { affection: 2 }),
        o("intimate", "Sit closer. I don't mind the cold.", `Sit closer. I don't mind the cold. I never have, with you.`, `*She hesitates, then settles against your side, light as mist.* *Your arm goes around her, and passes only a little way through.* “This one is told she is like sitting beside a well in winter,” she murmurs. “You are welcome to complain.” *You don't.*`, `He let me lean on him and didn't shiver. Or he shivered and hid it. Either way.`, { affection: 3 }),
      ),
      h(
        "market",
        "likes",
        "The Lantern-Maker's Seams",
        `*At the Qingyun Border Market Shu Yao has stopped before a lantern stall and is studying every frame with professional severity.* *The young lantern-maker, who cannot see her, is wondering why his stock keeps swaying.* “His paste is too thin, Sovereign, and his bamboo was cut in the wrong month. This one would like very much to tell him.” *Gravely:* “Kindly.”`,
        o("noble", "Tell him through me. I'll repeat every word.", `Tell him through me. I'll repeat every word, exactly.`, `*So you stand at the stall and pass on four centuries of lantern craft, one murmured instruction at a time.* *The young man writes it all down, awed.* “He holds the brush like this one's father did,” Shu Yao says softly. “He will be good. In ten years.”`, `My father's craft, in a stranger's hands, through his voice. The market is louder than I remember. I don't mind.`, { affection: 2, trust: 1 }),
        o("charm", "Buy his worst one. We'll mend it together.", `We'll buy his worst lantern and mend it together tonight.`, `*She points to it at once, a lopsided thing with a split seam.* “That one. It has suffered.” *As you pay, she adds:* “This one is pleased you chose a lantern instead of a hairpin, Sovereign. Hairpins go through her.”`, `A broken lantern and a long evening of mending it beside him. That's a gift.`, { affection: 2 }),
        o("villain", "Let him buy your advice, at your price.", `Make him pay for the advice. Name your price.`, `*She thinks about it with great care.* “One lantern lit at his door every festival night, with no name on it.” *Her voice is very quiet.* “He will not know who for. That is the price, Sovereign. This one has always wanted one.”`, `A lantern lit for me, every year, by a stranger. I asked for it. Out loud.`, { affection: 1, awe: 1 }),
      ),
    ],
    firstKiss: c(
      "Unasked, at Noon",
      `*Noon in the main courtyard, the sun at its hardest.* *Shu Yao, who keeps to the shade of the eaves on bright days, steps out of it and crosses the flagstones toward you while a dozen disciples stop sweeping to stare.* *In full sunlight her edges go thin as mist; she does not seem to mind.* “Sovereign. On the bridge, this one asked permission.” *She stops before you, very straight.* “She has decided that in daylight, she will not.”`,
      o("noble", "Stand in the sun and let her come to you.", `Stand still in the sunlight and let her come to you.`, `*She rises on her toes, which is to say she floats, and kisses you with grave, unhurried courtesy in front of every broom in the courtyard.* *There are no lanterns at noon to flare for her.* “There,” she says. “Nothing to speak for this one. She had to say it herself.”`, `No lanterns, no rain, no asking. Only the sun and the whole sect. I was not afraid. That is new.`, { affection: 3, trust: 2 }),
      o("charm", "Shouldn't the disciples ask permission to watch?", `Shouldn't the disciples have asked permission to watch?`, `*That quiet sound escapes her, the one that in a living woman would be a laugh.* “They did not ask. Neither did this one.” *She kisses you, cool as river water, and the nearest disciple drops his broom.* “Everyone is improper today, Sovereign. It is very freeing.”`, `Improper, at noon, before witnesses. Mother would have fainted on the flagstones. I regret none of it.`, { affection: 3 }),
      o("intimate", "Hold her cold hands until the sun stops thinning her.", `Take her cold hands and hold them until the sun stops thinning her.`, `*She kisses you, cool and certain, and you take her hands and don't let go.* *Slowly, in the hard noon light, her edges stop fading.* “...Oh,” she whispers, looking down at her own fingers in yours. “It is easier to stand in the sun, holding on to someone.”`, `I kissed him unasked in the full sun, and he held me there. I stayed visible the whole time.`, { affection: 3, trust: 1 }),
    ),
    kisses: [
      v(
        "The Lanterns Dim Politely",
        `*Whenever Shu Yao kisses you, every lantern within twenty paces dims itself, politely, and stays dim until she has finished.* *The disciples have begun to notice.* “This one does not instruct them, Sovereign,” she says, faintly pink. “They have simply learned manners.”`,
        `They have learned. So has the whole sect. I find I don't mind them knowing.`,
      ),
      v(
        "Through the Wall",
        `*You are halfway through a sentence in your study when she drifts in through the wall and finishes it for you, with her mouth on yours.* *Afterwards she folds her hands.* “This one was standing here all along, Sovereign. You simply failed to notice.”`,
        `I was not standing there. He knows. He let me say it anyway.`,
      ),
      v(
        "Frost on the Lip",
        `*Her kiss leaves a thin bloom of frost on your lower lip, and she stares at it in mortification.* *She breathes on it to melt it, which only makes it colder.* “This one will stop helping now,” she says gravely, and kisses it away instead.`,
        `Cold mouth, warm man. Four hundred years I wasn't any use for anything. I'm useful for this.`,
      ),
    ],
    firstNight: c(
      "A Morning Past Dawn",
      `*Tonight Shu Yao leads you not to your rooms but to her own: a narrow chamber over the lantern pond, bare but for one bed, one lantern, and four hundred years of quiet.* “The last time, Sovereign, this one borrowed your warmth until dawn.” *She sets her lantern on the sill.* “She would like, tonight, to keep it past dawn. Stay until the sun is up. She has not watched a morning come from a bed in four centuries.”`,
      o("noble", "Stay until the sun is high, and longer if she asks.", `I'll stay until the sun is high, and longer if you ask.`, `*She inclines her head, a bride's bow from another century.* “Then this one will ask.” *She pinches out the lantern on the sill herself.* “Not tonight. In the morning. She would like to be the one who asks you to stay a little longer.” *In the dark, a silver bell rings once, very softly.*`, `He will be here when the sun comes up. I will see a morning from beside him. I have not wanted a morning in centuries.`, { affection: 3, trust: 2 }),
      o("charm", "Ask what hour ghosts take breakfast.", `And breakfast? Do ghosts keep any particular hour?`, `*That strange quiet laugh.* “This one has not taken breakfast since the old dynasty, Sovereign.” *She draws you down beside her, cool hands warming already.* “She will take it tomorrow. Late. With you.” *The lantern on the sill dims itself, politely.*`, `Breakfast. Tomorrow. Words I had no use for in four hundred years. I'll learn them again.`, { affection: 3 }),
      o("intimate", "Keep her warm until the sky goes pale. Then keep going.", `I'll keep you warm until the sky goes pale. Then I'll keep going.`, `*She drifts to you and lays her cool hands on your face, learning it again by touch.* “If this one says stop, she means stop,” she whispers. “If she says morning...” *She doesn't finish.* *The lantern on the sill sinks to an ember and goes out, and the pond is quiet until dawn, and after.*`, `He promised past the pale sky. When the sun came through the shutters, he was still there, and so was I.`, { affection: 3, trust: 1 }),
    ),
    nights: [
      v(
        "A Lantern on the Pillow",
        `*At dusk you find a small folded paper lantern on your pillow, unlit.* *When you come to bed hours later it is glowing a soft silver, and so is the ghost in the dark beside it.* “This one left a note, Sovereign. You were slow to read it.”`,
        `He always reads it. I always pretend he was slow. It's our custom now.`,
      ),
      v(
        "Coolest Thing on the Mountain",
        `*In the worst heat of summer, the whole sect sweltering, Shu Yao is the coolest thing on the mountain, and she knows it.* *She settles against you in the dark with great dignity.* “This one has finally found a practical use,” she murmurs. “She intends to be indispensable until autumn.”`,
        `Indispensable. To the living. To him. I'll take the summer, and the autumn too.`,
      ),
    ],
    reactions: {
      breakthrough: {
        text: `*A silver soul-lantern drifts in at your window and hangs above your head, glowing a shade brighter than it ought to.* “This one lit it the moment the mountain shook, Sovereign. It is for the living. She does not make many of those.”`,
        thought: `He climbs higher, and the lantern still finds him. They know who I light them for.`,
      },
      breakthroughFailed: {
        text: `*She is there when you open your eyes, sitting by your bed in the dark with every lantern turned low.* “This one once waited at an altar through a whole eclipse, Sovereign. Waiting is the one thing she does better than anyone.” *Her cool hand rests beside yours, not quite touching.* “She will wait for this too. It will come.”`,
        thought: `I'll wait with him. Waiting with someone is nothing like waiting alone. I know that now.`,
      },
      welcomeBack: {
        text: `*Every lantern on the Mountain Gate is lit when you return, though no one on the gate remembers lighting them.* “Two days, Sovereign. This one counted the hours. It is an old habit.” *Softly:* “She had hoped to have lost it. She has not.”`,
        thought: `He came back up the steps. They always used to stop coming. He comes back.`,
      },
      guardianWon: {
        text: `*A single lantern bobs at your side all the way back from the field, lighting your feet over the broken ground.* “No one knew the guardian's name, Sovereign. This one will light a lantern for it as well.” *A pause.* “You won. It may as well be remembered.”`,
        thought: `He wins and I tend the fallen. We are a strange pair. We are a pair.`,
      },
    },
  },

  // ------------------------------------------------------------------ Yan Luo (headsman, "Sect Master") — brotherhood only
  // Loves sparring and the market; dislikes cooking (recipes refuse to commit to a measure).
  {
    companionId: "yanluo",
    hangouts: [
      h(
        "tea",
        "likes",
        "Forty Strokes to Steep",
        `*On the terrace Yan Luo pours tea with the same care he gives his blade, timing the steep under his breath by whetstone strokes he isn't making.* “Forty, Sect Master. Thirty-nine is weak, forty-one is bitter. Most men never reach the verdict.” *He sets your cup down, squared precisely to the edge of the table.* “Drink. Then tell me honestly.”`,
        o("noble", "Honestly? It's exactly right.", `Honestly? It's exactly right.`, `*He studies your face for perjury and finds none.* “Exactly right.” *He makes a small mark in his ledger.* “Two hundred years of forty strokes, Sect Master, and no one ever told me. I'll take it as testimony.”`, `He doesn't flatter. So it was right. Forty strokes, every pot since the provinces, and finally a witness.`, { affection: 1, trust: 2 }),
        o("charm", "Thirty-nine. I like it weak.", `Thirty-nine for me next time. I like it weak.`, `*He stares at you, then laughs, short and low, and a passing disciple drops a tray.* “Weak tea. From the Sect Master.” *He pours you another, counting aloud, and stops at thirty-nine with visible pain.* “For you. Only for you.”`, `He likes his tea wrong. I'll make it wrong for him. That's what friendship costs.`, { affection: 2 }),
        o("villain", "Forty-two. Your count is off by two.", `Forty-two, headsman. Your count is off by two.`, `*His eyes narrow.* *He brews a second pot, counting aloud with ferocious care, then a third, then tastes all three.* “Forty-two,” he concedes, grim. “I'll be revising two hundred years of records.” *He looks almost happy about it.*`, `Wrong since the provinces, and he caught it in one cup. I respect a man who audits.`, { affection: 1, awe: 2 }),
      ),
      h(
        "spar",
        "loves",
        "Entered Into the Record",
        `*In the Celestial Martial Arena Yan Luo fights the way he judges: no waste, no flourish, the wrapped red blade arriving exactly where you were a breath ago.* *After the ninth exchange he steps back and lowers it, breathing hard, eyes alight.* “Sect Master. I am enjoying this. I'd like that entered into the record before you knock me down.”`,
        o("noble", "Entered. Now again, harder.", `Entered into the record. Now again, harder.`, `*Something like a grin crosses his face, rare enough that it looks out of practice.* *He comes at you with everything this time, and when you finally put him on the sand he lies there laughing.* “Harder,” he agrees, and holds up a hand to be pulled to his feet.`, `I laughed on my back in the sand. I haven't laughed in a fight in three hundred years.`, { affection: 3, trust: 1 }),
        o("charm", "Objection. You haven't been knocked down yet.", `Objection. You haven't been knocked down yet. That's speculation.`, `*He considers this gravely, blade raised.* “Sustained.” *A heartbeat later he's on the sand, and he looks up at you with deep professional respect.* “Withdrawn. The record may now reflect it.”`, `He argued procedure mid-bout, then won it. A man after my own heart.`, { affection: 2, awe: 1 }),
        o("villain", "Unwrap the blade. Fight me properly.", `Unwrap the blade, headsman. Fight me with it properly.`, `*He weighs it as he would a verdict.* *Then he unwinds the cloth from the red blade, slowly, and it hums in the air between you.* “No one has asked for that in two hundred years, Sect Master. Not without a sentence attached.” *He salutes you with it.* “Come, then.”`, `He asked for the real blade, and the real man holding it. I didn't know I'd been waiting to be asked.`, { affection: 3, awe: 2 }),
      ),
      h(
        "herbwalk",
        "likes",
        "Evidence on the Ridge",
        `*On the ridge path Yan Luo walks a pace behind you, ledger under his arm, eyes on the ground rather than the herbs.* *Now and then he crouches over a broken stem or a print in the mud and makes a note.* “A deer, Sect Master, two days ago, lamed. And a man with a snare who wanted it lame.” *He straightens.* “I don't know the names of your herbs. I know the names of crimes.”`,
        o("noble", "Teach me the tracks. I'll teach you the herbs.", `A trade. You teach me to read tracks, I'll teach you the herbs.`, `*He nods once, as if a contract has been signed.* *For an hour you teach him spirit grass and he teaches you how a man limps when he's lying about it.* “Fair exchange,” he says at the end. “I'd like to do it again. The herbs are honest. That's restful.”`, `He taught me plants and asked to learn my trade in return. Not many men want my trade.`, { affection: 2, trust: 1 }),
        o("charm", "Charge the snare. I'll stand witness.", `Put the snare on trial. I'll stand as witness.`, `*He kneels before the snare with perfect seriousness and reads the charge aloud to it.* *Then he dismantles it, wire by wire, and lays the pieces in a neat row.* “Sentence carried out. The court thanks the witness for his gravity.”`, `He played along without smiling once. That's harder than it looks.`, { affection: 2 }),
        o("villain", "Find the poacher first. Then decide.", `Follow the tracks to the poacher. Then we'll decide what he deserves.`, `*He follows the tracks to a lean-to and a frightened mortal boy with a hungry family.* *He opens his ledger, writes something, and leaves a string of spirit stones on the stump.* “Verdict: hunger. Sentence: dinner.” *He glances at you.* “Better?”`, `He wanted to judge, and let me do it. And I chose mercy. He knew I would.`, { affection: 1, awe: 2 }),
      ),
      h(
        "cooking",
        "dislikes",
        "Salt to Taste Is Not a Measure",
        `*In the Spirit Kitchen Yan Luo stands over a cutting board holding the cook's recipe at arm's length, as if it were a forged confession.* “‘A pinch of salt,’ Sect Master. ‘Until fragrant.’ ‘Season to taste.’” *He lays it down with distaste.* “No magistrate would accept this. I cannot cook from a document that refuses to commit.”`,
        o("noble", "Then we'll measure it, grain by grain.", `Then we'll measure everything, grain by grain, and write it down properly.`, `*He brightens, for him.* *Two hours later the kitchen has a new recipe in his hand, every quantity exact, and a pot of soup that is perfectly, scientifically adequate.* “It's not good,” he admits. “But it's lawful.”`, `Lawful soup. I'll never like the kitchen. I liked the hour.`, { affection: 1, trust: 1 }),
        o("charm", "Then you are the taste. Deliver a verdict.", `Then you're the taste. Taste it and deliver a verdict.`, `*He tastes the broth slowly, as though hearing testimony.* “Insufficient.” *He tastes again.* “Insufficient, with mitigating circumstances.” *He sets the spoon down.* “I don't enjoy this, Sect Master. I'm doing it for the soup.”`, `He made me the judge of soup. It's beneath me. I'll do it again if he asks.`, { affection: 1 }),
        o("villain", "Sentence the cook to rewrite it properly.", `Summon the cook. Sentence him to rewrite every recipe with measures.`, `*The head cook arrives sweating and leaves with a writ.* *Yan Luo watches him go with the quiet satisfaction of a man who has corrected an injustice.* “Next week I'll try the dumplings,” he says. “Once they've been brought to justice.”`, `Reform before cooking. The kitchen is still a lawless place. Less so now.`, { affection: 0, awe: 1 }),
      ),
      h(
        "stargazing",
        "likes",
        "Poor Witnesses",
        `*On the roof of the Scripture Tower Yan Luo sits with his back to the chimney and his blade across his knees, keeping a watch nobody asked him to keep.* “Stars are poor witnesses, Sect Master. They see everything and never testify.” *He shifts to make room on the tiles.* “Still, I like their company. They never ask what I did for a living.”`,
        o("noble", "Sit the watch with him in silence.", `Sit down beside him, and keep the watch without a word.`, `*He doesn't speak either.* *Hours pass; the moon crosses the ridge; once, he points at a falling star and you nod.* *At dawn he stands and stretches.* “Good watch,” he says, and it sounds like the highest praise he has.`, `A whole night and he didn't make me talk. That's a rarer gift than wine.`, { affection: 2, trust: 1 }),
        o("charm", "That one's yours. The Headsman's Star.", `That one there. I'm naming it the Headsman's Star.`, `*He follows your finger and grunts.* “Too bright. Pick a dimmer one, Sect Master. I'd hate to be noticed.” *You pick a dimmer one.* *He studies it, and doesn't object.*`, `A star with my name on it. A small one. I'll keep an eye on it.`, { affection: 2 }),
        o("villain", "If they did testify, whom would they convict?", `If the stars did testify, headsman, whom would they convict first?`, `*He considers the sky as if it were a court docket.* “Heaven,” he says at last. “For witness tampering.” *He makes a mark in his ledger.* “Don't repeat that, Sect Master. I'd hate to be struck by lightning before my own verdict.”`, `He asked the dangerous question and smiled at the dangerous answer. Brothers have been made of less.`, { affection: 1, awe: 1 }),
      ),
      h(
        "market",
        "loves",
        "A Coin on a Crooked Scale",
        `*At the Qingyun Border Market Yan Luo has stopped at a rice seller's stall and is weighing a single copper coin on the man's scale, very slowly, as a crowd gathers.* “Sect Master. Here this coin weighs as much as a quail's egg. At the next stall it weighs as much as a coin.” *He regards the sweating merchant with polite interest.* “I'd like to hear the defence. Take your time. Few things please me like a market.”`,
        o("noble", "Repay everyone he cheated, out of his stock.", `He'll repay everyone he's cheated this season, out of his own stock.`, `*Yan Luo opens the ledger and begins taking names from the crowd, one by one, with the patience of a man who has never once been in a hurry.* *By dusk the stall is empty and the line of grateful mothers is long.* “A good day,” he says. “An excellent day.”`, `Justice by the sack of rice. The best markets are courts with better smells.`, { affection: 3, trust: 1 }),
        o("charm", "Buy a sack anyway. Watch him sweat.", `Buy a sack anyway, headsman. I'd like to watch him weigh it.`, `*The merchant weighs out a sack with trembling hands and a scale that has suddenly become scrupulously honest.* *Yan Luo watches every grain.* “There. The first true weight this stall has given in a year.” *He hands you the sack.* “Your rice, Sect Master. It tastes of fear.”`, `He enjoyed that as much as I did. Good. Small pleasures should be shared.`, { affection: 2 }),
        o("villain", "Let the whole market hear the verdict.", `Read the verdict aloud. Let the whole market hear it.`, `*He climbs onto the merchant's own counter and reads the charges in that low, carrying voice, and the whole market goes quiet to listen.* *Three other scales are quietly adjusted before he reaches the sentence.* “Ah,” he says, watching them. “Deterrence. My favourite.”`, `One verdict, and every crooked scale in the street straightened. He knew it would.`, { affection: 2, awe: 2 }),
      ),
    ],
    firstOath: c(
      "A Page Torn From the Ledger",
      `*Yan Luo sets a jar of dark Abyssal wine between you on the arena steps, and beside it, after a pause in which he squares the jar with the edge of the step, his iron-bound ledger.* *He opens it to a page with your name at the top and a long column of marks beneath: every favour, every debt, every mercy between you.* “I keep an account of everyone, Sect Master. It's the only way I know to be fair.” *He tears the page out, carefully, along the spine.* “I'd like there to be one man I don't. Pour, if you'll have it.”`,
      o("noble", "Burn it. Nothing between us needs counting.", `Burn it. Nothing between us needs counting.`, `*He holds the page over the lamp and watches it curl to ash without a flicker.* *Then he pours two cups and leaves the jar unstoppered, which he has never done.* “No account,” he says, testing the absence like a missing tooth. “Strange. It holds better than I expected, Sect Master.”`, `No ledger between us. I don't know how to be fair without one. I'll learn. He seems to think I can.`, { affection: 3, trust: 2 }),
      o("charm", "Keep one line: ‘Owes me a drink.’", `Keep one line, headsman. ‘Owes me a drink.’ The rest can burn.`, `*He laughs, that rare, unnerving laugh, and two disciples crossing the arena flee.* *He writes the one line on a fresh page, in his neatest hand, and burns the old one.* “Outstanding forever, then. I'll never settle it. Some debts are better kept.”`, `One line, never settled. The only debt I've ever wanted to keep.`, { affection: 3, trust: 1 }),
      o("villain", "Ask what he'll judge you by, without a ledger.", `And without a ledger, headsman? What will you judge me by?`, `*He considers it with complete seriousness.* “By what I see, Sect Master. Same as any court that's lost its records: slower, and more careful.” *He pours.* “If you ever give me cause, I'll open a new page. I'd rather not. I've grown fond of the blank.”`, `He asked how I'd judge him with no ledger. Fair question. The answer frightened me more than him.`, { affection: 2, trust: 2, awe: 1 }),
    ),
    drinks: [
      v(
        "The Second Cup",
        `*He breaks his rule of one cup for you, and pours a second without a word.* *After the third, he looks at the jar with mild suspicion.* “I'm not recording this. A man is entitled to one unwritten night.”`,
        `One cup was the rule. He's the exception. I don't mind being a hypocrite for him.`,
      ),
      v(
        "Sheathed Blades at Dawn",
        `*Before the disciples are awake you spar in the empty arena, his blade wrapped, yours sheathed, neither of you holding back.* *When he finally lands a hit on your shoulder he stops and nods, solemn.* “A matter of record. I'll be insufferable about it until breakfast.”`,
        `He let me have that one. He'll take the next three. That's the right ratio, between us.`,
      ),
      v(
        "Back to Back on the Wall",
        `*You keep the night watch on the outer wall together, his back against yours, his whetstone counting softly in the dark.* *At two hundred and something you ask if he's cold.* *He sighs.* “One.” *You both laugh until the gate disciples look up.*`,
        `He interrupted on purpose. Every time. I'll be counting to three hundred until I die. Worth it.`,
      ),
    ],
    reactions: {
      breakthrough: {
        text: `*Yan Luo is waiting outside your seclusion chamber with his ledger open and his brush already wet.* “Verdict, Sect Master: stronger than yesterday. I'll enter it before you can be modest about it.”`,
        thought: `Another step above Heaven's head. I'll keep the record. Someone should, honestly.`,
      },
      breakthroughFailed: {
        text: `*He sits down beside you on the step and says nothing while a moth circles the nearest lamp twice; then he unwraps the red blade and begins to sharpen it, counting aloud.* “I failed my first hundred cuts as an apprentice. My master made me start again from one every time.” *He doesn't look at you.* “One, Sect Master.”`,
        thought: `He'll get there. He'll start from one like any honest man. I'll count with him.`,
      },
      welcomeBack: {
        text: `*Yan Luo is at the Mountain Gate when you return, as though he were just passing, and he makes a single precise mark in his ledger.* “I counted the hours, Sect Master. I won't tell you how many. The sect behaved itself. I judged nobody. It was very dull.”`,
        thought: `I kept the gate. He came back through it. That's the whole of the report.`,
      },
      guardianWon: {
        text: `*He walks the field after the fight and studies the fallen guardian with professional respect.* “Clean. One stroke where it counted, and no cruelty in it.” *He closes the ledger.* “I couldn't have carried out the sentence better myself.”`,
        thought: `No wasted cut. He fights like a man who knows what killing costs. Good.`,
      },
    },
  },

  // ------------------------------------------------------------------ Empress Ye Mo (domain sovereign, "villain", "we"/"I")
  // Loves sparring and stargazing; dislikes cooking (an onion made her weep in public).
  {
    companionId: "yemo",
    hangouts: [
      h(
        "tea",
        "likes",
        "The Empress Pours",
        `*In a pavilion of black glass above the Velvet Abyss, Ye Mo dismisses her tea servants with a flick of one gilded nail and lifts the pot herself.* *Along the colonnade her courtiers look as though the sky has fallen; one of them quietly faints.* “Sit, villain. We are pouring.” *She does it beautifully.* “It is a rare honour, and we expect it to be discussed for a century.”`,
        o("noble", "Thank her simply, as you'd thank anyone.", `Thank you. It's very good tea.`, `*She pauses with the pot in mid-air.* “As you'd thank anyone.” *Something in her face shifts, unguarded for a breath.* “I find I like that more than the century of gossip. Drink. Don't make me say so twice.”`, `Thanked like a person, not a throne. Two courtiers on the floor, and I didn't even have to poison anyone.`, { affection: 2, trust: 1 }),
        o("charm", "Take the pot and pour hers in turn.", `Take the pot from her hand and pour her cup in turn.`, `*There is a second, louder thump from the colonnade as another courtier faints.* *Ye Mo watches you pour with open delight.* “Two fainted. We'll make it three by dusk, villain. Do you know any other scandals?”`, `He poured for me. In front of my own court. The gossip will outlive the dynasty.`, { affection: 2 }),
        o("villain", "Tell the fainted one his cup was poisoned.", `Tell the courtier, when he wakes, that his tea was poisoned.`, `*Her laugh rings off the black glass.* *When the poor man comes round, she tells him herself, with grave sympathy, and he faints again.* “Oh, you're wicked,” she murmurs, refilling your cup. “Stay for dinner. Ruin someone else.”`, `He plays with my court like a cat with a ball of silk. Ah, I've missed company.`, { affection: 1, awe: 2 }),
      ),
      h(
        "spar",
        "loves",
        "Nobody Hits an Empress",
        `*Ye Mo has cleared her throne hall, set her crown on the dais, and stands at its foot in fighting silks, a whip of black silk coiled in one hand.* “Twelve hundred years, villain, and nobody has dared to strike us properly. They miss on purpose and apologise afterwards.” *The whip uncoils with a crack.* “If you miss on purpose, I'll have you flayed. If you hit me, I'll have you to dinner.”`,
        o("noble", "Hit her cleanly, then help her up.", `Strike cleanly when the opening comes, then offer her your hand.`, `*She goes down hard on the obsidian, and for a moment there is total silence.* *Then she takes your hand and rises laughing, her hair half undone.* “Dinner,” she says, breathless. “And tomorrow, again. I'd forgotten what the floor looked like.”`, `He hit me. He didn't apologise. He helped me up. The perfect man, in three gestures.`, { affection: 3, awe: 1 }),
        o("charm", "Dinner first. Then I'll hit you.", `Can't we have dinner first? I'll hit you after dessert.`, `*The whip cracks an inch from your ear.* “Insolent.” *She is smiling.* “Fine. Dinner first. But if you eat slowly to delay me, villain, I'll know.” *She does not eat slowly.*`, `He bargained with an armed empress for dessert. Gods, I like him.`, { affection: 2 }),
        o("villain", "Fight dirty. She deserves an equal.", `No courtesy, then. Fight dirty. You deserve an equal.`, `*Her eyes light like the Abyss on fire.* *The bout that follows wrecks two pillars, a tapestry and a priceless throne cushion, and ends with her whip around your wrist and your hand at her throat.* “A draw,” she breathes, delighted. “I haven't had a draw in nine hundred years.”`, `Dirty, brilliant, unafraid. An equal. Finally, an equal.`, { affection: 3, awe: 2 }),
      ),
      h(
        "herbwalk",
        "likes",
        "What the Cave Taught Her",
        `*Ye Mo leads you through the glowing fungus caverns beneath her palace, holding her black lace hem clear of the moss with an air of tolerant disgust.* *Every luminous cap you pass, she names: which one cures, which one kills, which one she once served at a wedding.* “Tribute girls learn their poisons before their letters, villain.” *She stops at a pale cluster.* “That one only makes you honest for an hour. We've never found a use for it.”`,
        o("noble", "Teach me the cures, not only the poisons.", `Show me the ones that cure. Not only the poisons.`, `*She stops, and looks at you strangely.* “No one's asked for those in a thousand years.” *She shows you, slowly, a dozen of them, and her voice changes as she does.* “I learned these too. For the girls who didn't learn the others fast enough.”`, `He asked for the cures. I'd almost forgotten I knew them. I'd almost forgotten why.`, { affection: 2, trust: 1 }),
        o("charm", "Pick the honest one. We'll both eat it.", `Pick the honest one. We'll both eat it and see what happens.`, `*She gives you a long, slow look.* “Dangerous.” *She picks two caps, hands you one, and holds hers up like a toast.* *Then she puts it in her sleeve instead.* “Another day, villain. I'm not ready for you to know everything. Neither are you.”`, `I almost did it. With him, I almost did it. That's worse than any poison.`, { affection: 2, awe: 1 }),
        o("villain", "Serve the honest one at your next council.", `Serve the honest one at your next council, and watch.`, `*She stops dead in the cavern, a slow smile spreading.* “Oh. Oh, villain.” *She picks the whole cluster with her own hands.* “We've had that mushroom for a thousand years, and it took you to find a use for it.”`, `A council forced to tell the truth for an hour. I'll need a larger dungeon.`, { affection: 1, awe: 2 }),
      ),
      h(
        "cooking",
        "dislikes",
        "The Empress and the Onion",
        `*On a visit to Cloudpeak, the Empress of the Velvet Abyss has been talked into the Spirit Kitchen and handed a knife and an onion.* *She has dispatched the onion with frightening skill and is now weeping, openly, in front of three cooks.* “We have not shed a tear in four hundred years, villain,” she says, with immense dignity. “Find out who grew this. We will be speaking to his family.”`,
        o("noble", "Hand her a cloth. Turn the cooks around.", `Hand her a clean cloth, and send the cooks to the far end of the kitchen.`, `*She takes the cloth without a word and presses it to her eyes, back very straight.* “That,” she says at last, “was the most humiliating moment of the last four centuries.” *She lowers the cloth.* “Thank you for not looking. Never put us near a kitchen again.”`, `He turned his back for me. That's the only part of the kitchen I'll remember fondly.`, { affection: 1, trust: 1 }),
        o("charm", "Four hundred years? It's a very good onion.", `Four hundred years. It must be a very good onion.`, `*She glares at you through streaming eyes.* “It is a treacherous onion, and it will be made an example of.” *She throws it into the stockpot with ferocious satisfaction.* “There. Boiled alive. Let the other onions see.”`, `He laughed at an empress in tears. I should have him executed. I laughed too.`, { affection: 1 }),
        o("villain", "Let the cooks see. Weeping, with a knife.", `Let them look. An empress weeping, with a knife in her hand. They'll never forget it.`, `*She considers the three terrified cooks, tears still running, knife still raised.* “Hm. Yes. Weeping and armed.” *She points the knife at them, very slowly.* “Not a word of this, ever.” *They nod as one.* “Practical, villain. We still hate it here.”`, `He made my humiliation into theatre. Useful. I'll still never cook again.`, { affection: 0, awe: 1 }),
      ),
      h(
        "stargazing",
        "loves",
        "So Many of Them",
        `*On a visit to Cloudpeak, Ye Mo follows you up onto the roof of the Scripture Tower in a cloak of black fur, complaining about the ladder, the wind and the indignity of tiles.* *Then she looks up, and stops talking.* “There are so many,” she says at last, quite softly. “Below, we have a shaft and, once a century, some rain. I had forgotten the number.”`,
        o("noble", "Name them for her, one by one.", `Then let me name them for you, one by one, until you remember.`, `*She listens to every name with her chin on her knees, unmoving, like a girl being told a story.* *Somewhere past the fortieth star, her head comes to rest on your shoulder.* “Go on,” she murmurs. “I'm not asleep. I'm counting.”`, `Forty names and a shoulder. I'll come up from the Abyss for this until the stars run out.`, { affection: 3, trust: 1 }),
        o("charm", "They're yours whenever you visit.", `They're yours. Any night you visit, they'll be here.`, `*She glances at you sideways, half amused, half something else.* “You're giving an empress the sky, villain. Rather presumptuous.” *She looks up again, and doesn't look away.* “We accept. Have the ladder improved.”`, `He gave me the sky like a box of sweets. I accepted. I accepted too quickly.`, { affection: 2 }),
        o("intimate", "Share the cloak. It's cold up here.", `It's cold up here. Share the cloak with me.`, `*She lifts the edge of the black fur without a word, and you settle beneath it together.* *She is warm, and very still, and doesn't look away from the sky for a slow drift of black-orchid smoke.* “I could have had a thousand men up here,” she says. “I would have spent the night watching them.”`, `Not watching him. Watching the stars, with him. That's the difference. That's all of it.`, { affection: 3 }),
      ),
      h(
        "market",
        "likes",
        "No One Will Argue",
        `*In the Bone Bazaar beneath her palace, every merchant Ye Mo approaches drops to his knees and offers her his whole stall.* *In one bored hour she has collected eleven lamps, a caged songbird and a bolt of red brocade she did not want.* “It's impossible to shop, villain. Nobody will argue with us.” *She hands you her purse.* “Haggle for me. I want to know what something actually costs.”`,
        o("noble", "Return the gifts. Buy one thing honestly.", `We'll give all of this back, and buy one thing, honestly, at a fair price.`, `*You return the lamps, the bird and the brocade, and haggle over a small jade comb with a merchant who slowly realises you're serious.* *Ye Mo watches the whole exchange as if it were a play.* “Three coins,” she says, turning the comb in her fingers. “So that's what three coins feels like.”`, `My first honest purchase in twelve hundred years. A comb. I'll wear it to court.`, { affection: 2, trust: 1 }),
        o("charm", "Insult her taste loudly. In front of them.", `Loudly: madam, your taste in brocade is appalling, and I won't pay for it.`, `*The whole bazaar gasps.* *Ye Mo turns very slowly to look at you, and then, to universal horror, bursts out laughing.* “Appalling,” she agrees. “Finally, someone says so.” *She drags you to the next stall.* “Do it again. Say it about the lamps.”`, `He insulted me in public and the merchants stopped kneeling. I can shop now. I can shop.`, { affection: 2 }),
        o("villain", "Buy the whole bazaar, at a fair price.", `If they won't sell to you, buy all of it. At a fair price, every stall.`, `*It takes until midnight, and the full contents of her purse, and most of yours.* *At the end she stands among the stalls she now owns, laughing quietly.* “We've bought a market so it would treat us like a customer, villain. That is the most imperial thing anyone has ever done for us.”`, `He solved the problem by owning it. That's how I'd have done it, centuries ago. Before I got bored.`, { affection: 1, awe: 2 }),
      ),
    ],
    firstKiss: c(
      "Before the Whole Court",
      `*Full court in the Velvet Abyss: petitioners on their knees, ministers in their rows, the ivory tablet on the arm of the throne.* *Ye Mo listens to a tedious grain dispute, then rises in the middle of it and descends the dais toward you, every eye in the hall following.* “The last time, villain, we kissed you to stop a lie, and scored it on a tablet.” *She tilts your chin up with one gilded nail.* “Today I'd like a larger audience.”`,
      o("noble", "Stand still before her court and let her choose.", `Stand still before her whole court, and let her choose.`, `*She kisses you on the steps of her own throne, unhurried, while three hundred courtiers forget how to breathe.* *Then she turns to the hall.* “Note it in the records,” she says, in the singular. “I did that. On purpose.” *She returns to the throne and resumes the grain dispute.*`, `I chose, in front of everyone. I. Not we. The court will talk for a century. Let them.`, { affection: 3, trust: 2 }),
      o("charm", "Does this one go on the tablet too?", `Does this one go on the tablet too, Empress?`, `*Her laugh is low and delighted, and rings off the black glass.* *She kisses you, slow and thorough, then reaches back for the ivory tablet and scores a mark without looking.* “Witnessed,” she says. “That one counts double.” *The ministers bow very low, to hide their faces.*`, `Two marks for one kiss, in open court. The tablet is going to fill much faster than I planned.`, { affection: 3 }),
      o("villain", "Make her ask for it, in front of everyone.", `Ask me for it, Empress. In front of all of them.`, `*The hall goes so quiet you can hear the lamps burn.* *Her eyes glitter, dangerous and enchanted.* “Twelve hundred years on this throne, and you would make an empress ask in her own court.” *The gilded nail traces your jaw.* “Very well. I'm asking, villain.” *She doesn't wait for the answer.*`, `I asked. Before three hundred witnesses. He made me ask, and I'd ask again tomorrow.`, { affection: 3, awe: 2 }),
    ),
    kisses: [
      v(
        "Behind the Throne",
        `*In the middle of a dull petition, Ye Mo rises, draws you behind the black silk curtain of her throne, and kisses you without a word.* *She returns a moment later, perfectly composed, and pardons the petitioner.* *The whole court stares at you for the rest of the day.*`,
        `Mercy, at court, in public. They'll think he's softened me. He has. Only he gets to know.`,
      ),
      v(
        "The Taster's Duty",
        `*She hands you her wine cup and watches you drink from it.* *Then she takes it back, sips, and kisses you, slow and thorough.* “You're the only taster we trust, villain,” she murmurs. “We're simply being careful.”`,
        `Careful. Yes. That's my excuse, and I'll use it every evening.`,
      ),
      v(
        "In Plain Wool",
        `*On a visit to Cloudpeak, dressed in plain grey wool with her hair in a simple knot, she kisses you in the middle of the courtyard.* *No one recognises her, and three disciples look scandalised on your behalf.* “Delightful,” she says. “Nobody's afraid. Again.”`,
        `Kissed as no one in particular, in a crowd. I've never felt so much like myself.`,
      ),
    ],
    firstNight: c(
      "The Room Behind the Room",
      `*Past the obsidian bed and its black silk cushions, behind a door you had taken for a wardrobe, is the room Ye Mo actually sleeps in: plain stone, a plain bed, a single lamp.* “The other chamber is for the court to whisper about, villain.” *She sits on the edge of the bed, and her voice drops into the singular.* “This is where I sleep. Alone, for twelve centuries. Even the guards don't know the door.” *She holds out her hand.* “Stay until morning. Here. I'd like to wake in this room and find someone in it.”`,
      o("noble", "Ask why plain stone, in a palace of black glass.", `Why plain stone, in a palace of black glass?`, `*She runs her palm over the rough grey wall beside the bed before she answers.* “The cage had a stone floor,” she says at last. “I wanted one room that remembered the girl in it, and didn't apologise.” *She reaches past you and turns down the lamp.* “Now two people know. Stay, and it can stay that way.”`, `I told him why the room is plain. That's worse than the cage story. He held my hand through it.`, { affection: 3, trust: 2 }),
      o("charm", "Tell her the other bed was overdressed anyway.", `Good. The other bed was rather overdressed.`, `*Her laugh is soft and wicked.* “Insolent. It cost a province.” *She draws you down onto the plain blanket, which cost nothing at all.* “I wove this one myself, the first year I had a throne. Badly.” *Her other hand finds the lamp.*`, `He prefers the plain bed. Of course he does. I've been hiding the best room in the palace from everyone but him.`, { affection: 3 }),
      o("villain", "Ask what becomes of a man who knows the door.", `And the man who knows about the door, Empress? What becomes of him?`, `*Her eyes glitter in the lamplight.* “Ordinarily, villain, a quiet death.” *She draws you down beside her.* “For you, a much longer sentence. Every morning, in this room, for as long as I please.” *She pinches out the lamp herself.* “Begin serving it tonight.”`, `A life sentence, served in a stone room. He accepted without appeal. The best verdict I've ever passed.`, { affection: 3, awe: 2 }),
    ),
    nights: [
      v(
        "Not to Be Disturbed",
        `*She sends the guards away from her door with a lazy gesture.* “We are not to be disturbed until we are bored.” *She draws the black silk curtains around the bed and looks at you through the gap.* “We don't expect to be bored, villain.”`,
        `The guards will stand at the far end of the hall until morning. They've learned.`,
      ),
      v(
        "The Abyss Rules Itself",
        `*Long past midnight, the Empress of the Velvet Abyss arrives at your chamber at Cloudpeak, unannounced, crown left behind.* “The Abyss can rule itself for one night.” *She shrugs off her cloak.* “If it can't, I'll execute it in the morning.”`,
        `I came up through the whole sky for this. I'd come up through ten.`,
      ),
    ],
    reactions: {
      breakthrough: {
        text: `*A courier in black arrives within the hour with a sealed letter, and inside it a single line in gilded ink.* “Another step closer to Heaven, villain. We are pretending to be unimpressed.” *A second, smaller line beneath:* “I am not.”`,
        thought: `He keeps climbing. One day he'll be high enough to bore me. I'm beginning to doubt it.`,
      },
      breakthroughFailed: {
        text: `*The Empress comes up out of the Abyss herself, unannounced, and sits at your bedside with her crown in her lap.* “Twelve hundred years, villain, and I failed far more often than anyone knows. They only remember the throne.” *She lays her cool hand over yours.* “Get up when you're ready. Not before. That is an imperial order.”`,
        thought: `I've never told anyone how many times I fell. I told him. He'd better get up.`,
      },
      welcomeBack: {
        text: `*A black lacquer box waits on your desk; inside it lies the ivory tablet, with a fresh mark scored so hard it nearly split.* “Two days without a word, villain. We have marked it as a surprise.” *The note continues, smaller:* “Not a pleasant one. Come down and apologise.”`,
        thought: `I counted the days. Empresses don't count days. I counted every one.`,
      },
      guardianWon: {
        text: `*Ye Mo watches from the shade of a black lace parasol at the edge of the field and applauds with three slow claps.* “Beautifully done, villain. We'd have it stuffed for the throne room, but it's far too ugly.”`,
        thought: `He made it look easy. It wasn't. I saw the third strike. I'll ask him about it in bed.`,
      },
    },
  },

  // ------------------------------------------------------------------ Shen Yi (sword fairy, "this one", "Sect Master")
  // Loves sparring and the herb walk; dislikes the market (haggling is an entire street lying, cheerfully).
  {
    companionId: "shenyi",
    hangouts: [
      h(
        "tea",
        "likes",
        "Step Forty of the Tea Rite",
        `*On the terrace Shen Yi performs the Nine-Heavens tea rite in full: rinse, bow, pour, bow, turn the cup three times, bow again.* *Somewhere around the thirty-first step, the water has gone stone cold.* “Sect Master.” *She regards the pot in quiet anguish.* “This one has never once reached the drinking. At the Pavilion the elders always stopped her at step forty, for an error.”`,
        o("noble", "Keep going. I'll wait for every step.", `Keep going. I'll wait for every step, however long it takes.`, `*She hesitates, then continues, every movement exact.* *Step forty passes without a word from you; she falters and looks up, and you only nod.* *At the eighty-first step she hands you a cup of cold tea with shining eyes.* “This one finished. This one has never finished.”`, `He let me reach the end. Cold tea. The best tea I've ever poured.`, { affection: 2, trust: 1 }),
        o("charm", "Skip to the drinking. I'll absolve you.", `Skip to the drinking. As Sect Master, I absolve you of steps thirty-two to eighty.`, `*She looks scandalised, then tempted, then drinks her cold tea in one gulp like a soldier taking medicine.* *A laugh escapes her before she can catch it.* “That was dreadful. It was dreadful, Sect Master, and this one enjoyed it.”`, `Absolved of forty-nine steps. The Pavilion would faint. I didn't.`, { affection: 1 }),
        o("intimate", "Turn the cup with her, your hand over hers.", `Put your hand over hers and turn the cup together, three times.`, `*Her hand goes perfectly still under yours.* *The first turn is correct; the second is unsteady; at the third she forgets to count entirely.* “Sect Master,” she says faintly, “this one believes we have broken the rite.” *She does not move her hand.*`, `Broken at step thirty-one. I don't care. I don't care at all.`, { affection: 2 }),
      ),
      h(
        "spar",
        "loves",
        "No Line in the Sand",
        `*Shen Yi meets you in the Celestial Martial Arena, bows, draws, and then, very deliberately, unties the ribbon that marks the duelling line and lets it fall.* “Sect Master. Every bout this one has fought had a judge, a line and a bow at the end.” *She lifts her sword, eyes bright.* “Today, none. This one wishes to learn what she is when no one is keeping score.”`,
        o("noble", "Then fight until you forget to count.", `Then fight until you forget to count, Shen Yi.`, `*She fights like a stream let out of a channel, all nine forms tumbling into each other in ways the Pavilion never taught.* *When you finally pin her blade she's laughing, breathless, ribbons everywhere.* “This one lost count at the second exchange, Sect Master. This one has never been so happy to be wrong.”`, `No line, no judge, no score. Just a sword and him. That's what I am. I liked it.`, { affection: 3 }),
        o("charm", "No score. But I'll still bow at the end.", `No score. But I'll still bow at the end, if you will.`, `*An hour later, sweat-soaked and grinning, she sheathes and drops into the deepest bow the Pavilion teaches.* *You return it exactly.* “Some rites should stay,” she says, still breathless. “This one is learning which.”`, `He kept the one rite I'd have missed. He always knows which.`, { affection: 2, trust: 1 }),
        o("villain", "Then I'll fight like the demon your warrant described.", `No rules? Then I'll fight like the demon your warrant described.`, `*Her eyes go wide, and then fierce.* *What follows is dirty, brilliant and nothing like a duel, and she meets every trick with growing joy.* “Again,” she demands when it's over, sword still trembling. “The demon again. This one wishes to be very good at fighting him.”`, `A real demon would never have let me learn from him. That's how I know.`, { affection: 3, awe: 2 }),
      ),
      h(
        "herbwalk",
        "loves",
        "Grass No One Swept",
        `*On the high ridge at dawn Shen Yi stops at the edge of a meadow of wild gentian, looks down at her immaculate white boots, and then, with great ceremony, removes them.* “The Pavilion stood on cloud and marble, Sect Master. This one has never walked on grass that no one swept.” *She steps onto it, and her composure breaks into a startled, helpless laugh.* “It is wet. Nobody mentioned it would be wet.”`,
        o("noble", "Take off your own boots and walk with her.", `Pull off your own boots and walk the meadow beside her.`, `*She watches you set your boots beside hers, side by side, with deep approval.* *You cross the whole meadow barefoot, slowly, and she names nothing, gathers nothing, only walks.* “This one did not know she needed this,” she says at the far edge. “This one is grateful you knew.”`, `Barefoot, side by side, in grass no one swept. I'll remember it longer than any rite.`, { affection: 3, trust: 1 }),
        o("charm", "Which flower would you take home?", `Which of them would you take home for your window?`, `*She considers the whole meadow with the gravity of a judge, and finally kneels by a single crooked gentian growing out of a rock.* “That one. It chose a terrible place to grow, Sect Master.” *She doesn't pick it.* “This one will visit it instead.”`, `A flower that grew where it wasn't meant to. I know why I chose it. So does he.`, { affection: 2 }),
        o("intimate", "Offer her your hand across the dew.", `Hold out your hand. The stones are slippery under the dew.`, `*She takes it, formally, as if accepting a sword.* *She does not let go when the stones end, or when the meadow ends, or when you reach the path home.* “The path is also slippery, Sect Master,” she says, looking straight ahead. “Very slippery. All the way back.”`, `The path was perfectly dry. He didn't say so. I love that he didn't say so.`, { affection: 3 }),
      ),
      h(
        "cooking",
        "likes",
        "The Ninth Form on Radishes",
        `*In the Spirit Kitchen Shen Yi has been given one task, cut the radishes into fine strips, and has approached it as a sword form: stance, breath, a whispered count.* *The strips are perfect. They are also on the ceiling.* “Sect Master.” *She looks up at them, mortified.* “This one applied the ninth form. The ninth form was... excessive.”`,
        o("noble", "Fetch a ladder. We'll gather them together.", `Fetch the ladder. We'll gather them together before the cook comes back.`, `*She holds the ladder with absolute seriousness while you pick radish from the beams, passing each strip down like evidence.* *Every one of them is cut identically.* “They are very good strips, Sect Master,” she says quietly. “It is only their location that is wrong.”`, `He climbed a ladder for my radishes. The cook will never know. I'll never forget.`, { affection: 2 }),
        o("charm", "Best radishes in the sect. Most airborne, too.", `The best radishes in the sect. Also the most airborne.`, `*Her composure breaks; she laughs so hard she has to put the knife down.* *A strip of radish chooses that moment to drop from the ceiling into her hair.* “This one,” she says, with enormous dignity, “will now use the first form.”`, `He made me laugh in a kitchen covered in radish. The Pavilion never once made me laugh.`, { affection: 1 }),
        o("intimate", "Stand behind her and slow the blade.", `Stand behind her, hands over hers on the knife, and slow the cut.`, `*She goes rigid in your arms, then, by degrees, lets you guide the blade.* *The radish strips land on the board, thin and neat, in a steady rhythm.* “This one understands,” she says, and very obviously does not want to say so, in case you let go.`, `I understood at the second cut. I pretended for another forty. He knew.`, { affection: 2 }),
      ),
      h(
        "stargazing",
        "likes",
        "Smaller From Down Here",
        `*On the roof of the Scripture Tower Shen Yi sits with her knees drawn up and her ribbons stirring, studying a sky she seems to find disappointingly far away.* “Above the clouds the stars were close enough to see their colours, Sect Master. Here they are smaller.” *An earnest pause.* “This one is trying to decide whether she minds. She finds she does not. Here, no one assigns them meanings.”`,
        o("noble", "Then give one a meaning of your own.", `Then choose one, and give it a meaning of your own.`, `*She takes this very seriously, studying the whole sky before she points at a small, steady star low in the east.* “That one means a verdict this one reached herself.” *She lowers her hand.* “It is not a bright star. But nobody gave it to her.”`, `My own star, my own meaning. No elder approved it. It's still there.`, { affection: 2, trust: 1 }),
        o("charm", "Smaller stars. Better company, though.", `Smaller stars, granted. But the company's better down here.`, `*She turns to look at you, then back at the sky, then at you again, slowly going pink.* “This one cannot argue,” she says at last. “By the rites of honest testimony, she is obliged to agree.”`, `Obliged to agree. As if I'd have argued. As if anything could make me.`, { affection: 2 }),
        o("intimate", "Lie back. The tiles still hold the day's warmth.", `Lie back with me. The tiles are still warm from the day.`, `*She hesitates, then lies back stiffly, hands folded as if laid out for a ceremony.* *By degrees she softens, and at some point her head finds your shoulder.* “This one is only observing the stars,” she murmurs. “From a better angle.”`, `A better angle. I'll observe the stars from here every night he allows.`, { affection: 2 }),
      ),
      h(
        "market",
        "dislikes",
        "An Entire Street of Fibs",
        `*At the Qingyun Border Market a silk merchant names a price, Shen Yi pays it at once, and the whole street goes quiet with pity.* *When you explain the price was meant to be argued, she stares at the man in genuine horror.* “Sect Master. He named a number he did not mean, and was expecting to be corrected?” *She clutches her purse.* “It is a whole street of people telling falsehoods to each other, and everyone is smiling.”`,
        o("noble", "Pay honestly. I'll do the arguing.", `You pay honestly. I'll do the arguing, if any is needed.`, `*She stands beside you through three stalls, wincing visibly at every counter-offer.* *At the fourth she whispers:* “He is pretending to be wounded, Sect Master. He is not wounded.” *She buys a hairpin at the first price, and looks relieved to the bone.*`, `I'll never learn this. He doesn't ask me to. That's a kindness I can bear.`, { affection: 1, trust: 1 }),
        o("charm", "Think of it as a duel. There are rules.", `Think of it as a duel, Shen Yi. There are rules. You'd be good at it.`, `*She brightens and steps up to the next stall with perfect form.* “This one offers three coins,” she announces, “though she believes the true value is five, and would pay six.” *The merchant takes six.* *She returns, puzzled and pleased.* “He seemed very happy, Sect Master.”`, `I lost the duel. Everyone was happy. I still don't understand the rules.`, { affection: 1 }),
        o("villain", "Watch me make him return the difference.", `Wait here. I'll make him return the difference, and apologise.`, `*Three quiet sentences from you, and the merchant is pressing coins back into her hand and bowing.* *She looks at the coins, then at you, deeply troubled.* “Sect Master. That was effective. This one does not wish to know how.”`, `Effective, and a little frightening. I'll forgive the market. Not the market's prices.`, { affection: 0, awe: 2 }),
      ),
    ],
    firstKiss: c(
      "The Record, Corrected",
      `*Morning on the cloud-terrace, sun on the wet stone, a dozen disciples running their forms.* *Shen Yi walks straight through them to the balustrade where she once forgot her sword in the rain, and stops in front of you.* “Sect Master. This one has reviewed the incident on this terrace.” *Her hands are folded; her ears are already pink.* “She called it a lapse. That was inaccurate. She wishes to correct the record. Publicly. In good light.”`,
      o("noble", "Then correct it. I'll stand still.", `Then correct it. I'll stand still.`, `*She bows, perfectly, and then kisses you: not hard, not furious, not a lapse at all, but deliberate and unhurried, in full view of the terrace.* *Twelve disciples miss their next step.* “There,” she says, crimson and very composed. “Entered into the record. The earlier entry is withdrawn.”`, `Not a lapse. A decision. I made it in daylight, before witnesses, and my hands did not shake until afterwards.`, { affection: 3, trust: 2 }),
      o("charm", "Does a correction require witnesses?", `Does a correction to the record require witnesses?`, `“By the Pavilion's rites, three.” *She glances at the disciples, who have all stopped moving.* “This one counts twelve. Sufficient.” *She kisses you, earnest and precise, then turns to them with great dignity.* “Resume your forms.” *Nobody does.*`, `Twelve witnesses. The rite needed three. I may have overcorrected. I don't regret a single one.`, { affection: 3, awe: 1 }),
      o("intimate", "Kiss her back before she can call it anything.", `Kiss her back, slowly, before she can step away and call it anything.`, `*She means it to be brief and formal.* *You don't let it be, and after a startled moment she stops trying, one hand fisted in your sleeve.* “...This one withdraws nothing,” she says against your mouth, blunt and shaking. “Not today. Not this.”`, `Last time I fled and forgot my sword. This time I stayed. I chose to stay, in front of all of them.`, { affection: 3, trust: 1 }),
    ),
    kisses: [
      v(
        "Rite Suspended",
        `*Shen Yi bows before you in the corridor.* “Sect Master. By the Pavilion's rites, this one must first apologise for…” *She gives up halfway, straightens, and kisses you.* “Rite suspended,” she mutters, and walks off very fast.`,
        `I will finish the apology one day. Not today. Probably not ever.`,
      ),
      v(
        "A Training Aid",
        `*She kisses you at the arena gate before dawn practice, then runs all nine forms without a single flaw.* *Afterwards she bows, perfectly composed.* “That was a training aid, Sect Master. This one has observed that it improves her focus.”`,
        `It improves nothing. My hands shook on the fourth form. He saw. He kissed me again anyway.`,
      ),
      v(
        "Whether to Schedule Them",
        `*On the cloud-terrace she asks, with complete seriousness, whether kisses should be scheduled, for fairness.* *You kiss her mid-question.* *She considers this carefully.* “Unscheduled,” she concedes. “This one sees the merit.”`,
        `No schedule. No rite. No warning. I've never been so glad to be wrong.`,
      ),
    ],
    firstNight: c(
      "An Exception to the Dawn Bell",
      `*Shen Yi knocks at your door at the second watch in a plain sleeping robe, hair unbound, holding a folded sheet of paper as if it were a warrant.* “Sect Master. This one has prepared a formal statement.” *She unfolds it; her hands are almost steady.* “‘This one has risen at the dawn bell every day for twenty-five years without exception. She hereby requests one.’” *She looks at you over the paper.* “Stay tonight, and do not let her get up when it rings. There are eleven clauses. The rest concern breakfast.”`,
      o("noble", "Read me all eleven. I'm listening.", `Read me all eleven. I'm listening to every word.`, `*She reads the rest in a whisper, eyes on the page; clause seven concerns which side of the bed is hers; clause nine is crossed out.* *When she's done you take the paper and set it aside.* “Granted,” you tell her. “Every clause.” *Her laugh is small and astonished, and she reaches past you to put out the lamp.*`, `He granted every clause. Tomorrow the bell will ring, and I will let it ring without me.`, { affection: 3, trust: 2 }),
      o("charm", "Is the breakfast clause negotiable?", `Is the breakfast clause negotiable?`, `*She lifts her chin, crimson.* “It is not. Dumplings. Late. In bed, which the rites expressly forbid.” *She folds the statement very precisely and sets it on your table.* “This one has finished negotiating.” *She steps inside and closes the door, and the lamp is the next thing to go.*`, `Dumplings in bed. A breach of at least three rites. I have written it down. It is binding now.`, { affection: 3 }),
      o("intimate", "Set the paper down. Tell me in your own words.", `Set the paper down. Tell me in your own words.`, `*She looks at the paper, then lets it fall.* “When the bell rings,” she says, blunt and shaking, “I want to still be here. With you. That was the whole statement. The rest was clauses.” *She crosses the room before you can answer, and the lamp gutters as she reaches it.*`, `Twenty-five years of dawn bells. Tomorrow I'll hear it from his arms, and I won't move.`, { affection: 3, trust: 1 }),
    ),
    nights: [
      v(
        "Clause Two",
        `*A folded note slides under your door at dusk, in a hand of perfect calligraphy.* *It reads, in its entirety: “Clause two. Tonight.”* *She arrives at the second watch exactly, and bolts the door behind her with great precision.*`,
        `There are eleven clauses. I'm told this is not how clauses work. I don't care.`,
      ),
      v(
        "Two Swords by the Bed",
        `*Two swords lie side by side at the foot of the bed, a white ribbon knotted around both hilts.* *It is her private sign, and she has never once explained it.* *She only smiles, unties her hair, and lets you put out the lamp.*`,
        `My blade beside his, tied together. The Pavilion would call it a breach of the rites. I call it home.`,
      ),
    ],
    reactions: {
      breakthrough: {
        text: `*Shen Yi waits outside your seclusion chamber in full ceremonial white and sinks into the deepest bow the Pavilion teaches.* “Sect Master. This one offers formal congratulations.” *She straightens, and her composure gives way to a grin she cannot help.* “And informal ones. Many.”`,
        thought: `He grows stronger, and the world is a little safer for the people no one protects. That's the verdict.`,
      },
      breakthroughFailed: {
        text: `*She sits by your bed with her sword across her knees, keeping watch until you wake.* “This one once failed a sword trial in front of the entire Pavilion, Sect Master. It was the most honest teacher she ever had.” *She meets your eyes, earnest and unblinking.* “She will not let you forget that a trial is only a trial.”`,
        thought: `He fell. I'll stand guard until he rises. That's the only rite that matters.`,
      },
      welcomeBack: {
        text: `*Shen Yi is standing at the Mountain Gate when you return, at attention, as if she has been there the entire time, which the gate disciples confirm she has.* “Sect Master. Welcome back. This one was not worried.” *A pause.* “That was a lie. This one is very out of practice at those.”`,
        thought: `I lied to him at the gate and he laughed. I'll stop lying. I'll stop worrying. One of those.`,
      },
      guardianWon: {
        text: `*She walks out onto the field and salutes the fallen guardian by the Pavilion's rites before she turns to you.* “It fought honestly, Sect Master. So did you.” *Her ribbons settle.* “That is the best kind of victory.”`,
        thought: `No cruelty, no gloating. A clean verdict, delivered by a sword. He fights like a judge should.`,
      },
    },
  },
];
