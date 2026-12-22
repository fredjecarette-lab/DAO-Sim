// Living Together content (see docs/LIVING_TOGETHER.md and LivingTogetherPack in src/types/companionStory.ts).
// Part F: Leng Shuang (Frostveil, domain sovereign) · Dugu Xue · Yan Ming · Tie Shan · Feng Ling
// (Ashen Blade Wastes, domain sovereign). Sovereigns' scenes happen at their court or on their visits.
import type { HangoutId, HangoutScene, LivingTogetherPack, SceneOption, Vignette } from "../../types/companionStory";

type Deltas = NonNullable<SceneOption["deltas"]>;

/** One reply: tone, label, prompt, reply, thought, deltas. */
function o(tone: SceneOption["tone"], label: string, prompt: string, reply: string, thought: string, deltas: Deltas): SceneOption {
  return { tone, label, prompt, reply, thought, deltas };
}

/** One hangout scene with exactly three replies. */
function h(
  activity: HangoutId,
  feeling: HangoutScene["feeling"],
  title: string,
  scene: string,
  ...options: [SceneOption, SceneOption, SceneOption]
): HangoutScene {
  return { activity, feeling, title, scene, options };
}

function v(title: string, text: string, thought: string): Vignette {
  return { title, text, thought };
}

function r(text: string, thought: string): { text: string; thought: string } {
  return { text, thought };
}

export const LIVING: LivingTogetherPack[] = [
  // =================================================================================================
  // QUEEN LENG SHUANG: formal, spare, glacial; royal "We", drops to "I" when something gets through;
  // "That is all."; never repeats a question. Domain sovereign: the Frozen Citadel, or her visits.
  // Loves tea and stargazing · dislikes the market.
  // =================================================================================================
  {
    companionId: "lengshuang",
    hangouts: [
      h(
        "tea",
        "loves",
        "Tea That Will Not Stay Hot",
        "*On one of her visits, the Queen takes tea with you on Cloudpeak's terrace, and every time she lifts her cup a thin skin of ice forms across it.* *She breaks it with one gauntleted fingertip, drinks, and does not mention it.* “We have not tasted hot tea in ten years.” *She sets the cup down and makes no move to leave.* “Pour again. Slowly. We are in no hurry.”",
        o("noble", "Hold the cup for her while she drinks", "Let me hold it. Drink while it's still warm.",
          "*She considers your hands around the cup for the length of a royal pause, then leans in and drinks from it while you hold it, like a girl at a winter fair.* “Hot.” *Very quietly, the 'I' slips through:* “I had forgotten it scalds.”",
          "Hot tea, from his hands. I burned my tongue and could have wept for the pleasure of it.", { affection: 3, trust: 2 }),
        o("charm", "Propose a decree: all her tea served boiling", "Decree it, Majesty. Henceforth all tea in your presence is served boiling.",
          "*“Boiling.” She weighs it as if it were a matter of state.* “Our ministers would scald themselves to obey.” *She holds herself straighter.* “So decreed. You will be the first to suffer it.”",
          "He made a decree out of a cup of tea, and I enacted it. I am becoming ridiculous. I find I do not mind.", { affection: 3 }),
        o("intimate", "Warm the cup in your palms, then her fingers", "Take the cup, warm it between your palms, then give it back with your fingers over hers.",
          "*She does not take her hand away.* “You are warming the wrong thing, Sovereign.” *She sets the cup aside and turns her gauntleted hand over, so that the starsteel lies in your palm where the cup was.* “There. Now it is correct. Pour with the other hand.”",
          "Tea goes cold in my hands. Steel goes warm in his. I left mine there until the pot was empty and the steel was the warmer of the two.", { affection: 3, trust: 1 })
      ),
      h(
        "spar",
        "likes",
        "Whoever Speaks First",
        "*On a visit to Cloudpeak she has the Celestial Martial Arena emptied, draws a sword of clear ice out of the air, and sets the terms.* “No talking. Whoever speaks first has yielded.” *Twenty exchanges later she has a cut sleeve and you have frost in your hair, and neither of you has said a word.* *She lowers her blade a fraction and waits, very nearly smiling.*",
        o("noble", "Say nothing; bow and leave the silence to her", "Say nothing. Lower your sword and bow, and leave the silence to her.",
          "*She regards your bow for the length of a first snowfall, then lets the ice blade melt out of her hand.* “...A draw.” *She has spoken first, and knows it.* “We will record it as a draw. That is all.”",
          "I spoke first. He let me keep my pride and took the win anyway. Insufferable. Again, next visit.", { affection: 2, awe: 1 }),
        o("charm", "Break the silence to praise her footwork", "Your footwork is the most beautiful thing in this arena. I yield.",
          "“You yielded to say that.” *She lowers the sword; the frost in your hair melts slowly.* “Flattery.” *A pause.* “...Accurate flattery. We accept your surrender.”",
          "He threw the bout to tell me I was beautiful. I should be insulted. I took the win and the compliment both.", { affection: 2 }),
        o("villain", "Feint a word, and disarm her while she waits", "Open your mouth as if to speak, and take her blade while she waits for the word.",
          "*Her ice sword spins out of her hand and shatters on the flagstones.* *She looks at the shards, then at you, glacially.* “You did not speak.” *A long silence.* “...A lie told without a word. We will be using it.”",
          "He fought with silence better than I do. My own art. I intend to steal it.", { affection: 1, awe: 2 })
      ),
      h(
        "herbwalk",
        "likes",
        "The One Cold Stone",
        "*On the ridge above Cloudpeak, during one of her visits, the Queen walks past every rare herb you point out without a glance.* *Then she stops before a tiny white snow-bell growing in the shade of a single rock, out of season, the only cold thing on the mountain.* “It should not grow here. It is too warm.” *She crouches, gauntlet hovering, not touching.* “It has found the one cold stone on your mountain and refused to leave.”",
        o("noble", "Leave it be, and have the path moved around it", "It chose this stone. We'll leave it, and I'll have the path moved around it.",
          "*She looks up at you, surprised into stillness.* “Moved. For a weed.” *She stands and brushes the snow from her knee.* “...See that it is done. We will inspect it every visit.”",
          "He would move a path for a stubborn cold flower. I know why. He knows I know.", { affection: 2, trust: 1 }),
        o("charm", "Ask whether it reminds her of anyone", "Small, white, out of place, and refusing to leave. Remind you of anyone?",
          "“We are not small.” *A pause.* “Nor do We refuse to leave. We leave on schedule.” *She does not get up for a long while.*",
          "He compared me to a weed. A defiant one. Poets have called me worse, and I liked them less.", { affection: 2 }),
        o("intimate", "Kneel and cup the flower with your hands around hers", "Kneel beside her and cup the flower in your hands, with her gauntleted hand inside them.",
          "*Her starsteel fingers twitch in yours, as cold as the petals.* “It will wilt from the warmth.” *It does not. Neither does she.* “...Evidently not,” *she murmurs, and stays kneeling.*",
          "Warmth was meant to kill it. It didn't. I am trying very hard not to think what that means about me.", { affection: 2, trust: 1 })
      ),
      h(
        "cooking",
        "likes",
        "Snow With Plum Syrup",
        "*In the Spirit Kitchen on one of her visits, the Queen has been banned from the stove: every pot she stands near stops boiling.* *She has been given dessert instead, and is shaving a block of ice into snow with the edge of her gauntlet, every flake identical, with the concentration of a judge.* “Mountain snow with plum syrup. Frostveil children eat it at the solstice. We were never permitted to.” *She does not look up.* “Taste. Tell Us honestly.”",
        o("noble", "Tell her honestly: perfect snow, too much syrup", "Honestly? Perfect snow. Too much syrup.",
          "*She takes the spoon from your hand and tastes it herself.* “...Too much.” *She looks at you a moment longer than necessary.* “You are the first person in ten years to correct Our cooking.” *She begins another bowl at once.*",
          "Honest about syrup. If he is honest about syrup, he will be honest about anything.", { affection: 2, trust: 2 }),
        o("charm", "Finish the bowl and ask for a second", "I'll need a second bowl to be certain.",
          "“A second bowl is not a judgement. It is greed.” *She is already shaving more ice, a little faster than before.* “We will allow greed. Today.”",
          "He asked for more. I made more. I would have made him a mountain of it.", { affection: 2 }),
        o("villain", "Order her terrified cooks to taste it too", "Your cooks are too frightened to try it, Majesty. Order them to.",
          "*She turns, slowly, to the line of cooks.* “Taste.” *Six spoons, six bowls, six terrified faces that turn by degrees to delight.* *She turns back, satisfied.* “Fear has its uses. So does syrup.”",
          "He knew they would love it if they were made to try. I am feared, and now I am also dessert.", { affection: 1, awe: 1 })
      ),
      h(
        "stargazing",
        "loves",
        "Every Star Over Frostveil",
        "*The highest tower of the Frozen Citadel, past midnight; the Frostveil sky is so clear the stars look close enough to cut yourself on, and every few breaths one breaks and falls in silver splinters.* *The Queen lies on a bearskin on the tower roof, crown set aside, and points without hesitation.* “The Broken Spear. The Widow's Lamp. The Sleeping Elk.” *The frost has gone out of her voice entirely.* “I have named every star over Frostveil. I have never told anyone their names.”",
        o("noble", "Ask her to name one more, slowly", "Name another. Slowly, so I'll remember it.",
          "*She names twelve. Then she names the dark spaces between them, which no one has ever named.* *When she stops, she turns her head on the bearskin to look at you.* “You will remember them.” *It is not a question.*",
          "I gave him my sky, star by star. He repeated every name back without a single error.", { affection: 3, trust: 2 }),
        o("charm", "Point at a falling star and claim it", "That one's falling. I claim it. What will you call it?",
          "*She watches it burn out.* “You cannot claim a star that has already fallen.” *Her breath hangs above you both, white, and does not drift.* “The Impertinent Guest.” *A pause, for the naming to be entered somewhere.* “A very small star. It will do.”",
          "I named a star after him. A small one, a falling one. He laughed, and I wanted to name a hundred more.", { affection: 3 }),
        o("intimate", "Lie close beside her on the bearskin", "Lie down beside her on the bearskin, shoulder to shoulder, and let her point.",
          "*She does not move away.* *After a while her gauntleted hand finds yours on the fur and lifts it, guiding your finger from star to star.* “There. And there.” *Very low:* “You are warm. Stay on that side. That is all.”",
          "I traced the sky with his hand. Ten years of cold nights on this tower, and this is the first I wished longer.", { affection: 3, trust: 1 })
      ),
      h(
        "market",
        "dislikes",
        "Eleven Combs",
        "*The valley market, on one of her visits: the Queen has asked to see how commoners buy things, and is learning that no merchant will let her.* *Every stall she approaches falls silent, every price drops to nothing, and a fishmonger has tried to give her his entire barrel and then bowed so low he fell into it.* *She stands in the middle of the lane, rigid with displeasure.* “Sovereign. We wished to purchase one comb. We have been gifted eleven. This is intolerable.”",
        o("noble", "Buy her a comb yourself, at full price", "Let me. I'll pay full price, and they'll take it from me.",
          "*She watches you pay a startled comb-seller exactly what was asked.* “...So that is how it is done.” *She turns the plain comb over in her gauntlet.* “We would like to return to the Citadel now. Where things cost what they cost.”",
          "He bought me a comb, a plain one, at its price. The only honest thing anyone sold me today.", { affection: 1, trust: 1 }),
        o("charm", "Suggest she frown a little less", "Perhaps if Your Majesty didn't look at them as if passing sentence?",
          "“We do not look at people as if passing sentence.” *A passing fruit-seller glances at her face and presses a melon into your arms.* *She closes her eyes.* “That is all. We are leaving.”",
          "Apparently I pass sentence with my face. A melon has been entered in evidence. I am never coming back here.", { affection: 1 }),
        o("villain", "Tell her to keep them all: tribute is tribute", "Keep them, Majesty. Tribute freely offered is still tribute.",
          "*She looks at the combs, then at you, glacially.* “Tribute is taken at court, from lords. Not from fishmongers.” *She sends a guard back down the lane with silver for every stall that gave her anything.*",
          "He would have kept them. I cannot. A queen who robs fishmongers is no better than my uncles were.", { awe: 1 })
      ),
    ],
    firstKiss: {
      title: "In Sight of the Sentries",
      scene:
        "*Noon on the Citadel's outer wall, bright and windless, with a sentry posted every thirty paces.* *The Queen walks it beside you in full regalia and stops at the midpoint, where every one of them can see.* “On the ice terrace We kissed you and walked away. Very fast.” *She turns to face you, very straight, the sun on her crown.* “Our sentries reported it as an unexplained retreat. Today We are not retreating. That is all.”",
      options: [
        o("noble", "Hold your ground and let her come to you", "Then I'll hold my ground, Majesty. Take your time.",
          "*She crosses the last step between you without hurrying, takes your face in both gauntleted hands, and kisses you in the full light of noon, as if setting her seal on a treaty.* *Thirty paces off, a sentry drops his spear.* *She does not look round, and she does not walk away; she stays exactly where she is, her forehead against yours.* “Let him report that.”",
          "I did not retreat. I stood on my own wall and let my city see. I would do it again at the gate.", { affection: 4, trust: 2 }),
        o("charm", "Ask if her sentries should look away", "Shall I order your sentries to look the other way?",
          "*Her eyes narrow to glacial slits.* “They will look exactly where they please. That is the point.” *She takes you by the collar and kisses you, cold and deliberate and in no hurry at all, while every helmet on the wall turns very carefully toward the horizon.* “...They looked away anyway,” *she says, faintly put out.* “We will have to do it again.”",
          "My sentries looked away out of respect. Inconvenient. I wanted witnesses.", { affection: 4, awe: 1 }),
        o("intimate", "Take her gauntleted hand in full view and wait", "Take her gauntleted hand in yours, where the whole wall can see, and wait for her.",
          "*She looks down at your joined hands, steel and skin, in the bright noon light.* *Then she draws you in and kisses you, slower than on the terrace, and when it ends she does not turn away; she lays her cheek against yours and breathes out, white in the cold.* “I am still here,” *she says, in the 'I', as if surprised.* “Note it.”",
          "No retreat. My hand in his on my own wall at noon. Frostveil may talk. Let it.", { affection: 4, trust: 1 }),
      ],
    },
    kisses: [
      v("Behind the Throne",
        "*Between two audiences, in the narrow passage behind the ice throne, the Queen catches your sleeve, kisses you once, briskly, and straightens her crown.* “Proceed,” *she says to no one at all.* *Then she sweeps back out to receive the next envoy with a face of perfect frost.*",
        "Twelve envoys today. I thought of the passage behind the throne through every one of them."),
      v("Snow on Her Eyelashes",
        "*On the ice terrace she lets you brush the snow from her eyelashes with your thumb, then tilts her face up to be kissed, eyes closed, as if it were something she does every day.* *Afterwards she says only,* “Again. We were not concentrating.”",
        "I was concentrating. I wanted a second one, and I am a queen, so I took it."),
      v("A Knuckle Across the Table",
        "*Across a crowded council table she cannot kiss you, so she brushes one steel-clad knuckle against the back of your hand, twice, where no minister can see.* *Later, alone, she presses that same steel knuckle to your lips and holds it there until it fogs.* “That one was owed.”",
        "I accrue debts at council and settle them in private. The best-kept ledger in Frostveil."),
    ],
    firstNight: {
      title: "The Door the Court Knows",
      scene:
        "*Not the hidden hearth this time, but the Queen's own bedchamber at the head of the great stair, whose door every minister in the Citadel knows.* *She dismisses the guard from it herself, in a voice that carries down the whole stair, and closes it behind you.* “The warm room is a secret. This door is not.” *She sets her crown on its stand and stands very straight before it.* “If you are here at dawn, the whole Citadel will know by noon. I am asking you to be here at dawn.”",
      options: [
        o("noble", "Promise to be there at dawn, and at noon", "I'll be here at dawn. And at noon, when they know.",
          "*She folds her gloved hands and waits, then unfastens the silver clasp at her throat with steady fingers.* “Then let them know.” *The mantle falls and the lamp is turned low.* *In the morning, when a maid comes in with the tea and nearly drops the tray, the Queen merely says,* “Two cups. That is all.”",
          "Two cups. By noon the whole Citadel had heard. I have never given an order with more satisfaction.", { affection: 4, trust: 3 }),
        o("charm", "Ask how fast gossip climbs her stair", "How fast does gossip climb your stair, Majesty?",
          "“Faster than snow falls.” *The corner of her mouth moves, very faintly.* “By the second bell they will be drafting protocols for you.” *She takes your hand and leads you away from the door.* “Let them draft. I have stopped reading protocols.”",
          "He asked about gossip. I answered as a queen, and then forgot to be one until morning.", { affection: 4, trust: 1 }),
        o("intimate", "Take her cold hands and warm them against you", "Take both her bare hands and press them flat against your chest, beneath your robe.",
          "*She gasps at the heat and does not pull away.* “You are a hearth,” *she murmurs, her forehead coming to rest against your shoulder.* “I would rather have one the court can see than one I must hide.” *The lamp sinks low, and she does not send you away before dawn, or after it.*",
          "His heart under my palm, steady as a drum. I let the morning find us there. It was not cold.", { affection: 4, trust: 2 }),
      ],
    },
    nights: [
      v("Frost on the Window",
        "*You wake before dawn to find the Queen propped on one elbow, watching frost-ferns creep across the chamber window.* “They stop at your side of the glass,” *she reports, as if to council.* *Then she lies back against you and pulls the furs over both your heads, which no queen of Frostveil has ever done.*",
        "The frost kept away from him. Sensible frost. I did not."),
      v("Cold Feet",
        "*Halfway through the night the Queen of Frostveil, still asleep, sets two ice-cold feet firmly against your shins.* *In the morning she denies it with perfect gravity.* “We do not have cold feet. In any sense.” *The next night she does it again, entirely awake.*",
        "He did not flinch. A man who does not flinch at my feet can be trusted with a realm."),
    ],
    reactions: {
      breakthrough: r(
        "*A letter arrives on Frostveil paper so cold it frosts your fingertips.* “Every icicle in Our throne room rang. Adequate, Sovereign.” *Beneath, in smaller and warmer ink:* “I am proud of you. That is all.”",
        "I wrote 'proud'. I sealed it quickly, before I could burn it."
      ),
      breakthroughFailed: r(
        "*A frost-courier arrives at dusk with a single sheet in the Queen's own hand, the brush pressed so hard it has torn the paper in one place.* “We do not repeat Ourselves, so read this twice for Us: I am not disappointed in you. Rest. Then rise. That is all.”",
        "I tore the paper on 'not'. Let him see it. Let him see how much I meant it."
      ),
      welcomeBack: r(
        "*A sleigh drawn by two white frost-elk pulls up at your gate unannounced, and the Queen steps down as if merely passing, three provinces out of her way.* “You were absent. We noticed. Do not make Us notice again.”",
        "Two days. I counted the hours and told my ministers I was counting petitions."
      ),
      guardianWon: r(
        "*Frostveil's envoy delivers a formal letter of congratulation, forty lines of flawless protocol, with a second slip folded inside it in the Queen's hand.* “The forty lines are for your elders. This is for you: well struck. Kneel… no. Stand. Stand exactly as you are.”",
        "I nearly wrote 'kneel'. I want him standing, so I can picture looking up."
      ),
    },
  },

  // =================================================================================================
  // DUGU XUE: short, hard sentences; laughs instead of flinching; sword words for everything;
  // never asks for comfort, sometimes for company; swears by "the Tomb". Calls him "Sovereign".
  // Loves sparring and stargazing · dislikes tea.
  // =================================================================================================
  {
    companionId: "duguxue",
    hangouts: [
      h(
        "tea",
        "dislikes",
        "A Very Small Cup",
        "*Tea on the terrace. Dugu Xue sits on the very edge of her cushion as if it might attack, holding the porcelain cup between two fingers like a live coal.* *She has been told to sip. She has been sipping for some time.* “How long does this go on?” *The cup creaks in her grip.* “By the Tomb. I'd rather be stabbed. At least stabbing ends.”",
        o("noble", "Let her drink it in one go, soldier-style", "Drink it in one go. Nobody's keeping score here.",
          "*She tips the whole cup back, scalds her tongue and laughs about it.* “Better.” *She sets the cup down very carefully, like a disarmed enemy.* “One more. Then we go and hit something.”",
          "He let me fight the tea my way. I still lost. I'll take the rematch, if there's a sword after.", { affection: 1, trust: 1 }),
        o("charm", "Bet her she can't sit still for one more cup", "A jar of sorghum says you can't sit still for one more cup.",
          "*Her eyes narrow.* “That's a duel.” *She sits perfectly, horribly still for an entire cup, glaring at you the whole time, and the instant it touches the tray she's on her feet.* “Pay up.”",
          "Longest fight of my life, and it was against a teacup. Still won.", { affection: 1 }),
        o("intimate", "Take the cup away and give her your hand", "Take the poor cup away from her and give her your hand to hold instead.",
          "*She eyes your hand like an opening she doesn't trust, then grips it, hard.* “...This I can hold without breaking.” *She doesn't let go until the pot is cold, and she never touches the tea again.*",
          "Tea's terrible. His hand's fine. Steady. Doesn't spill.", { affection: 1 })
      ),
      h(
        "spar",
        "loves",
        "Real Steel at Dawn",
        "*Dawn in the Celestial Martial Arena. Dugu Xue tosses you a real sword, not a practice blade, and she's grinning so hard her split lip has opened again.* “First blood ends it. Then we do it again.” *She bounces on the balls of her feet, alive in every line of her.* “Don't hold back. If you hold back I'll know, and I'll sulk for a week.”",
        o("noble", "Fight her at full strength, honestly", "No holding back, then. Guard yourself, Lady Dugu.",
          "*You don't hold back. It lasts nineteen exchanges and ends with a thin red line across her sleeve and her flat on her back in the sand, laughing until she coughs.* “There. THERE. That's what I wanted.” *She sticks up a hand to be hauled to her feet.* “Again.”",
          "He fought me like I was worth it. Nineteen exchanges. I'll remember every one.", { affection: 3, trust: 1 }),
        o("charm", "Call out her next move before she makes it", "You'll go high on the third. Then you'll be annoyed.",
          "*She goes high on the third. She is annoyed.* “Tomb take you!” *She's laughing too hard to attack properly.* “Don't tell me! Don't… you're doing it on purpose, aren't you?”",
          "He reads me like a scroll and narrates it out loud. I hate it. I'm grinning so wide my lip's bleeding again.", { affection: 3, awe: 1 }),
        o("villain", "Kick sand at her eyes and come in low", "Kick sand at her eyes and come in low while she blinks.",
          "*She blinks the grit away, catches your blade a hair from her ribs, and howls with delight.* “Dirty! Finally! Nobody fights me dirty, they're all too scared!” *She spits sand.* “Do it again. I'll be ready this time.”",
          "He fights dirty when dirty works. That's not dishonour, that's a real fight. Best morning this month.", { affection: 2, awe: 2 })
      ),
      h(
        "herbwalk",
        "likes",
        "Grass That Bites Back",
        "*On the ridge path, Dugu Xue has appointed herself rearguard and is grading every plant you point out.* “Useless. Useless. Poison? Good, keep that one.” *She stops at a clump of razor-edged sword-grass that has just drawn a bead of blood from her thumb, and looks at it with real respect.* “This one bites back. Pick this one. I like it.”",
        o("noble", "Show her how to cut it without bleeding", "There's a trick to it. From the root, along the grain. Like a draw-cut.",
          "*She tries it on six more clumps, very pleased with herself.* “Along the grain.” *A sidelong look.* “You teach like a swordsman, not an herbalist. Now I'll remember it.”",
          "He taught me a plant as if it were a sword. First plant I'll ever remember the name of.", { affection: 2, trust: 1 }),
        o("charm", "Suggest she has a lot in common with it", "Pretty to look at, cuts anyone who grabs it carelessly. Sound familiar?",
          "*She snorts.* “Pretty.” *She flicks a blade of grass at your nose.* “Grab carelessly and find out, Sovereign.” *She carries a whole bundle of it home and keeps it in a cup by her bed.*",
          "He called me pretty in the middle of a weed patch. I've kept the weeds.", { affection: 2 }),
        o("intimate", "Wrap her bleeding thumb and keep hold of it", "Take her bleeding thumb, bind it with a strip of your sleeve, and don't let go.",
          "“It's a scratch.” *She lets you bind it anyway, watching your hands, unusually quiet.* “...You're being careful again.” *She walks the rest of the ridge with her bandaged hand in yours and doesn't complain once.*",
          "Careful. I always say I hate careful. Lied, apparently. Only with him.", { affection: 2, trust: 1 })
      ),
      h(
        "cooking",
        "likes",
        "Nineteen Years for Carrots",
        "*The Spirit Kitchen. Dugu Xue has been given the vegetables, and the cooks have retreated to the far wall, because she is dicing them with her sword.* *Every cube is identical; every cut stops a hair above the board.* “Nineteen years of forms,” *she says without looking up,* “and it turns out they were for carrots.” *She sweeps the pile into the pot and frowns at it.* “Now what? I only know the cutting part.”",
        o("noble", "Teach her the rest, step by step", "The rest is patience. Low fire. I'll show you.",
          "*She watches the pot like an opponent who won't commit.* “Patience is a terrible technique.” *But she stirs exactly when you tell her, and when it's done she eats three bowls and claims credit for all of them.*",
          "Low fire and waiting. Like holding a guard nobody attacks. Didn't hate it.", { affection: 2, trust: 1 }),
        o("charm", "Ask her to carve you a carrot sword", "Can you cut one into a little sword? For morale.",
          "*She looks at you as if you've lost your mind, then takes a carrot, and three strokes later hands you a perfect tiny sword, guard and all.* “For morale.” *She makes one for herself and duels you with it across the chopping board.*",
          "Carrot duel. I won. I ate the loser's sword. Good day.", { affection: 2 }),
        o("villain", "Tell her to give the cooks a show", "The cooks are watching. Give them something they'll never forget.",
          "*She grins, tosses a turnip into the air, and it lands on the board in thirty-two pieces.* *Over by the wall, one cook quietly sits down on the floor.* “Too much?” *She sounds delighted.*",
          "Scared a whole kitchen with a turnip because he asked me to. Best partner in crime there is.", { affection: 1, awe: 1 })
      ),
      h(
        "stargazing",
        "loves",
        "More Swords Up There",
        "*On the roof of the Scripture Tower, Dugu Xue lies flat on the tiles with her sword beside her like a sleeping dog, staring straight up, oddly content.* “First thing I saw when they opened the Tomb was the night sky, clear as glass. I thought the stars were sword-points, more of them up there than down here.” *She grins sideways at you.* “Still the best thing I've ever seen. Lie down.”",
        o("noble", "Lie down and ask which ones were swords", "Show me which ones you thought were swords.",
          "*She points them out one by one, the whole sky, and not one of them by its proper name.* “That's a sabre. That's a long one. That's a broken one, see? That one's mine.” *She falls asleep halfway through, her shoulder against yours.*",
          "Showed him my swords in the sky. Fell asleep on a roof, next to someone. The Tomb would never believe it.", { affection: 3, trust: 2 }),
        o("charm", "Tell her the best one is down here", "Plenty of swords up there. The one I'd pick is lying on this roof.",
          "*She turns her head and squints at you down the length of her nose.* “That was terrible.” *She's smiling at the sky.* “Say something worse. I want to see how bad it gets.”",
          "He said the stupidest beautiful thing I've ever heard. I'll be laughing at it for years.", { affection: 3 }),
        o("intimate", "Draw her head onto your shoulder", "Lie close beside her and draw her head onto your shoulder.",
          "*Her whole body goes tight, the way it does before a parry.* *Then, slowly, it doesn't.* “...Fine. One night.” *She stays until the stars fade, and when you wake there's a sword-shaped constellation scratched into the tile beside your head.*",
          "One night, I said. I'll say it again tomorrow. Stars and his shoulder. Better than any blade.", { affection: 3, trust: 1 })
      ),
      h(
        "market",
        "likes",
        "Banned From the Bell",
        "*The valley market. Dugu Xue has found a stall where a copper buys one swing at a bronze bell on a post, and a clean ring wins a roast duck.* *She has won six ducks. The owner has hidden the mallet.* *She turns to you with a duck under each arm and grease on her chin, entirely happy.* “Sovereign. He says I'm banned. Tell him that's not how bells work.”",
        o("noble", "Pay him for the ducks and share them out", "Pay the man for his ducks. Then let's feed the children by the well.",
          "*She grumbles for exactly three steps, then hands a duck to every grubby child at the well like a general dividing plunder.* “Fine. But I won them.” *She keeps the last one and eats it walking.*",
          "Six ducks, six children, one duck for me. Felt better than winning them.", { affection: 2, trust: 1 }),
        o("charm", "Ask for one swing yourself", "One swing. For me. The mallet, if you'd be so kind.",
          "*The owner, faced with your courteous smile, produces the mallet.* *You ring the bell so cleanly the whole lane goes quiet.* *Dugu Xue stares at you, then throws back her head and laughs.* “Seven ducks! We're banned together!”",
          "He rang it cleaner than me. Banned together. Partners in ducks.", { affection: 2, awe: 1 }),
        o("villain", "Point out that the bell post is rigged", "The post's weighted to deaden it. He's been cheating everyone but you.",
          "*She wrenches the post up with one hand; there's a lump of lead in its base.* *The owner goes grey and she grins like a wolf.* “Every copper back. To everyone. Now.” *The whole lane cheers her.*",
          "He spotted the cheat, I broke it. That's how a team works.", { affection: 1, awe: 2 })
      ),
    ],
    firstKiss: {
      title: "Witnesses Welcome",
      scene:
        "*Noon in the Arena, and half the sect is on the benches to watch Dugu Xue spar with you, live steel, no quarter.* *She disarms you on the ninth pass, plants her sword in the sand, and stands there breathing hard while the crowd roars.* “Last time was midnight. Practice blades. Nobody watching.” *She jerks her chin at the benches.* “Stupid. A win's better with witnesses.”",
      options: [
        o("noble", "Hold her gaze and ignore the crowd", "Then don't look at them. Look at me.",
          "*She doesn't. She closes the distance like a lunge and kisses you in the middle of the sand, fierce and certain, in front of every disciple on the mountain.* *The benches go dead silent, then explode.* *She pulls back grinning, flushed to the ears.* “Point. Match. Mine.”",
          "Kissed him at noon with the whole sect watching. Braver than any duel. Doing it again.", { affection: 4, trust: 2 }),
        o("charm", "Bow to the benches and claim you let her win", "Bow to the benches. Tell them you let her win so she'd do this.",
          "*Her face goes thunderous.* “You did NOT.” *She grabs your collar and kisses you hard, as if to prove a point, while the benches howl.* “That's for lying in public.” *Her grin flickers.* “And for the bow. Good bow.”",
          "He lied to the whole sect so I'd kiss him in front of them. Sneaky. Worked.", { affection: 4, awe: 1 }),
        o("intimate", "Catch her sword belt and pull her in", "Catch her sword belt and pull her in, crowd or no crowd.",
          "*She lets herself be pulled, which she never does, and for a heartbeat she forgets the crowd entirely.* *The kiss is slower than the one at midnight, rough and sure, her scarred hand flat on your chest.* *When it ends she leans her forehead against yours and laughs under the noise.* “Let them talk. I'm done hiding the good parts.”",
          "Midnight was ours. This one's everybody's. Don't care. Both count.", { affection: 4, trust: 1 }),
      ],
    },
    kisses: [
      v("Graded",
        "*Dugu Xue catches you in a corridor, kisses you hard and fast, and pulls back to consider.* “Seven.” *She walks off, stops, and comes back.* “Eight. I was rushed.”",
        "Eight. Highest score I've ever given anyone. Not telling him that."),
      v("Two Points, One Strike",
        "*Mid-spar she slips your guard, taps your chest with the flat of her blade, and steals a kiss in the same motion.* “Point.” *She's back in stance before you can answer, grinning.*",
        "Two points in one strike. Should be a real technique. I'm calling it the Sovereign's Opening."),
      v("Not a Goodbye",
        "*Before she rides out on patrol she leans down from the saddle, grabs your collar and kisses you without a word.* *Then she's gone in a cloud of dust, shouting back,* “That's a promise to come back, not a goodbye! Don't mix them up!”",
        "Never said goodbye to anyone. Not planning to start with him."),
    ],
    firstNight: {
      title: "Her Own Four Walls",
      scene:
        "*Dugu Xue's quarters by the Arena are bare as a barracks: a cot, a whetstone, her brother's broken blade on its peg, and nothing soft anywhere.* *Tonight there is a second pillow on the cot, badly stuffed, and she is glaring at it as if it had insulted her.* “I always come to yours. After a fight. After blood.” *She doesn't look at you.* “No fight today. Nothing to celebrate. Stay here anyway. All night. In mine.”",
      options: [
        o("noble", "Tell her you're not going anywhere", "I'm not going anywhere. Not tonight, not at first light.",
          "*Her shoulders come down an inch.* *She unbuckles her sword and hangs it on the peg beside the broken one, both out of reach, and sits on the cot beside you.* “Good. Cot's narrow. Your problem.” *She blows out the lamp herself, and at dawn she is still there, scowling at the sunlight for daring to come in.*",
          "Nobody's slept in here but me and the sword. Now there's him. Room feels bigger. Makes no sense. Don't care.", { affection: 4, trust: 3 }),
        o("charm", "Grade the pillow", "Sloppy stuffing. Six.",
          "*She stares at you, then bursts out laughing so hard the cot creaks.* “That's MY line.” *She throws the pillow at your head and pins you down with it.* “Six! I stuffed it myself!” *Somewhere in the scuffle the lamp goes out, and nobody relights it.*",
          "He graded my pillow. Six. It was a four. I'm keeping him.", { affection: 4, trust: 1 }),
        o("intimate", "Kiss the scarred hand that stuffed it", "Take her scarred hand, still feathery from the stuffing, and kiss the knuckles.",
          "*Her sword hand twitches toward a hilt that isn't there.* “...Stuffed it badly on purpose. So you'd laugh.” *She turns into your arms, fierce and shaking and sure, and blows out the lamp herself.* *At first light she's still holding on, and she lets the dawn drills start without her.*",
          "Skipped dawn drills for him. Never skipped drills for anything. Worth it.", { affection: 4, trust: 2 }),
      ],
    },
    nights: [
      v("Guard's Up",
        "*Dugu Xue sleeps sprawled diagonally across the whole bed like a captured battlefield, one arm flung over your chest, her sword within reach beneath the frame.* *When you stir in the night she mutters* “Guard's up,” *without waking, and tightens her arm instead of reaching for the hilt.*",
        "Woke up holding him instead of the hilt. Third night running. Getting soft. Good soft."),
      v("Order of Business",
        "*At first light she prods you awake with the pommel of her sword.* “Up. Breakfast. Then rematch.” *She considers you in the grey light for a moment, then lies back down.* “Rematch first.”",
        "Breakfast can wait. Rematches can't. That's the proper order of things."),
    ],
    reactions: {
      breakthrough: r(
        "*A practice sword comes sailing through your window and clatters across the floor with a note tied to the hilt.* “Felt that from the Arena. Good. Now it's worth more when I beat you. Dawn.”",
        "He's stronger. That means the fight's better. That means I get stronger too. Best news all year."
      ),
      breakthroughFailed: r(
        "*Dugu Xue drops onto the step beside you, sets down a clay jar, and holds up her left hand: two fingers crooked from a bad setting.* “Broke these losing my first real duel. Swung wrong for a year.” *She shoves the jar at you.* “So you lost one. Drink. Then get up.”",
        "Never showed anyone those fingers. He needed to see I've lost too. Losing's just where the next fight starts."
      ),
      welcomeBack: r(
        "*There's a sword propped against your chair and sorghum rings all over your desk.* *Dugu Xue appears in the doorway, scowls, and lobs a practice blade at you.* “Two days. Nobody to fight. I've been sparring with your furniture. Arena. Now.”",
        "Missed him. Won't say it. Will hit him until he understands."
      ),
      guardianWon: r(
        "*Dugu Xue kicks your door open, grins with every tooth she has, and tosses you a jar.* “You beat it and didn't save me a piece. Tell me every exchange. Slowly. Don't skip the good parts.”",
        "Jealous. Proud. Mostly jealous. The next guardian's mine."
      ),
    },
  },

  // =================================================================================================
  // YAN MING: big, warm, earthy laugh; forge words for feelings (quench, temper, fold, flaw);
  // teases first and asks later. Calls him "Sovereign" (drops it when she's scared).
  // Loves cooking and the market · dislikes stargazing.
  // =================================================================================================
  {
    companionId: "yanming",
    hangouts: [
      h(
        "tea",
        "likes",
        "Forge-Style Tea",
        "*Tea on the terrace was Yan Ming's idea, which should have been the first warning.* *She pours from the pot with tremendous ceremony, and what comes out is foaming, amber and smells of spice.* “Tea,” *she says firmly, and clinks her cup against yours.* *She props her boots on the railing and sighs at the view, perfectly pleased with herself.*",
        o("noble", "Drink up, and pour the next round yourself", "Then I'll pour the next round, forge-style.",
          "*She watches you pour with a critical eye and hums approval at the head of foam.* “Not bad. Steady wrist.” *She stretches like a cat in the sun.* “See? This is a fine way to take tea.”",
          "He poured me ale from a teapot without blinking. A man who rolls with that will roll with anything.", { affection: 2, trust: 1 }),
        o("charm", "Insist on the full tea ceremony, with ale", "If we're doing this, we do it properly. Bow, turn the cup three times, sip.",
          "*She bursts out laughing so loudly a crane takes off from the roof.* *Then she performs the entire ceremony, very gravely, with ale, and so do you, and by the third cup she's crying with laughter.*",
          "Full tea ceremony with spiced ale. Best afternoon I've ever had on a terrace.", { affection: 2 }),
        o("intimate", "Wipe the foam from her lip with your thumb", "Lean over and wipe the foam from her upper lip with your thumb.",
          "*She goes still, and her eyes turn dark and amused.* “Sovereign.” *She catches your wrist and takes the foam off your thumb with her lips, unhurried.* “Waste not.”",
          "He started it. I finished it. That's how I like my afternoons.", { affection: 2 })
      ),
      h(
        "spar",
        "likes",
        "How the Steel Sings",
        "*Yan Ming arrives at the Arena with her forge hammer over one shoulder and a new sword for you, still smelling of the quench.* “Spar me with it. I want to hear how it sings when it hits something that hits back.” *She hefts the hammer and grins.* “Don't fret. I'll only try to break the sword. Mostly.”",
        o("noble", "Fight properly, and listen to the steel with her", "Then we'll fight properly, and both of us listen.",
          "*Hammer meets blade with a sound like a temple bell, and she stops dead mid-swing to listen, eyes shut.* “There. Hear that? That's a clean fold.” *Then she clips you with the haft while you're listening, and laughs herself breathless.*",
          "He stopped to listen with me, and got hit for it. Fair trade. The sword's good.", { affection: 2, trust: 1 }),
        o("charm", "Concede, and say she swings like a landslide", "Concede gracefully and tell her she swings like a landslide.",
          "“A landslide!” *She plants the hammer and puts both fists on her hips, delighted.* “I'll take that. Carve it on my anvil.” *She snatches the sword back to check the edge, which was the real reason she came.*",
          "Landslide. He meant it kindly. I'll make sure it is.", { affection: 2 }),
        o("intimate", "Hook the hammer away and pull her in by the apron", "Hook the hammer out of her hands and pull her in by the apron strings.",
          "*She lets the hammer go with a thump and lands against your chest, laughing, smelling of coal smoke.* “That's not a sword technique, Sovereign.” *She doesn't move away.* “...Teach it to me anyway.”",
          "Disarmed by my own apron. No smith in the Wastes would believe it.", { affection: 2 })
      ),
      h(
        "herbwalk",
        "likes",
        "A Seam Under the Mountain",
        "*On the ridge walk, Yan Ming has not looked at a single herb.* *Her satchel is full of rocks, and she is on her knees with one in her hand, tasting it.* “Iron.” *She holds it up in triumph, tongue red with rust.* “Sovereign, there's a seam under your mountain and nobody ever noticed. What have your herb-pickers been doing all these years, looking at flowers?”",
        o("noble", "Promise her the first ingot from the seam", "Mark the spot. When it's mined, the first ingot is yours.",
          "*She throws both arms round your neck, rock and all, and nearly knocks you down the slope.* “The first ingot!” *She lets go, beaming.* “I'll make you something out of it. Don't ask what. I don't know yet.”",
          "My own seam, on his mountain. The first thing I make from it, he gets.", { affection: 2, trust: 1 }),
        o("charm", "Taste a rock yourself and call it copper", "Taste the nearest rock and announce gravely that it's copper.",
          "*She stares at you, then snatches the rock and tastes it.* “...That's tin.” *She falls over backwards in the grass, howling.* “Tin! He thinks it's copper! Oh, Sovereign, I have so much to teach you.”",
          "He licked a rock for me. That's love or madness. In a smith it's the same thing.", { affection: 2 }),
        o("villain", "Suggest keeping the seam secret from the elders", "Don't tell the elders. A secret seam is a smith's best friend.",
          "*Her grin turns sly.* “Oh, I like you.” *She kicks dirt back over the outcrop and scratches a tiny hammer into the nearest tree.* “Our seam. Nobody else's.”",
          "A secret with the Sect Master, buried under a tree. Better than gold.", { affection: 1, awe: 1 })
      ),
      h(
        "cooking",
        "loves",
        "Twelve Folds, Like Steel",
        "*The Spirit Kitchen has been seized by Yan Ming, who is pulling noodles the way she draws wire, folding and stretching the dough until it slaps the table like a hammer on an anvil.* *Flour to the elbows, bellowing a Furnace Town work song badly and joyfully, she has never looked happier.* “Fold it twelve times, like good steel!” *She drops a rope of dough into your hands.* “Your turn, Sovereign. If it snaps, you're on dishes.”",
        o("noble", "Fold it twelve times, the way she showed you", "Twelve folds. Like steel. I'll count.",
          "*She counts with you, out loud, and on the twelfth fold the noodle stretches long and fine and doesn't snap.* “HA!” *She plants a floury kiss on top of your head.* “Look at that. A craftsman.”",
          "Twelve folds and it held. He listens to dough the way he listens to metal. I could marry that.", { affection: 3, trust: 1 }),
        o("charm", "Snap it dramatically and reach for a dish towel", "Snap the noodle with great drama and reach for the dish towel.",
          "*She laughs so hard she has to lean on the table, flour everywhere.* “You did that on purpose!” *She flings a handful of flour at you, then another, and the cooks flee as the kitchen becomes a battlefield.*",
          "Flour war in the Spirit Kitchen. The cook's going to kill us both. Worth it.", { affection: 3 }),
        o("intimate", "Step behind her and pull the dough together", "Step behind her, hands over hers on the dough, and pull together.",
          "*She leans back into you without missing a beat.* “Mm. Good grip.” *The noodle stretches long between your joined hands, and she stops singing, and doesn't seem to notice she has.*",
          "Forgot the song. Forgot the noodles. Remembered his hands. Kitchen's warmer than the forge today.", { affection: 3 })
      ),
      h(
        "stargazing",
        "dislikes",
        "A Brazier on the Roof",
        "*For stargazing on the roof Yan Ming has brought a blanket, a jar of ale and, unasked, a full brazier of glowing coals, which is now drowning half the sky in smoke and orange light.* “It's freezing up here.” *She squints upward with deep suspicion.* “Stars. A lot of little sparks that never land and never warm anybody. Where's the fun in a fire you can't touch?”",
        o("noble", "Bank the coals low and share the blanket", "Bank the coals and share the blanket. You'll see more.",
          "*She grumbles, but tucks herself against your side under the blanket.* *After a while she points at a red star low on the horizon.* “...That one's the colour of a good weld. Fine. One. I like one.”",
          "Cold roof, cold sky, warm Sovereign. One out of three. I'd come up again if he's the one.", { affection: 1, trust: 1 }),
        o("charm", "Agree, and suggest staring at her forge instead", "You're right. Let's go and stare at your forge instead. Better sparks.",
          "*She's on her feet before you finish.* “Finally, a man of sense!” *She hauls you down the ladder by the wrist, brazier and all, and spends the rest of the night happily naming every colour in her coals.*",
          "He traded his stars for my coals. That's the trade I'd make every time.", { affection: 1 }),
        o("intimate", "Tell her she's warmer than any star", "Tell her she's warmer than any star up there, and kiss the soot off her cheek.",
          "“Smooth.” *She snorts, but her cheek goes warm under your lips.* “Still cold, though.” *She drags the blanket over both your heads, blotting out the sky completely.* “There. Much better view.”",
          "Covered the stars with a blanket. Best stargazing I've ever done.", { affection: 1 })
      ),
      h(
        "market",
        "loves",
        "Feel This Charcoal",
        "*The valley market, and Yan Ming is in her element: three smiths' stalls, a charcoal-burner, an ore-trader and a dumpling cart, all within shouting distance.* *She has already haggled the ore-trader to the edge of tears, been bowed to by two smiths who know her name, and bought a dumpling for every child trailing after her.* “Sovereign! Come and feel this charcoal. Feel it! Tell me that's not beautiful!”",
        o("noble", "Carry everything home so she can keep haggling", "I'll carry. You keep haggling.",
          "*By evening you're carrying two sacks of charcoal, a crate of ore and a small child who got tired.* *She walks backwards ahead of you up the road, beaming.* “Best market day of my life. Don't put the kid in the crate.”",
          "He carried my charcoal and somebody else's kid all the way home. I'm going to forge him something ridiculous.", { affection: 3, trust: 1 }),
        o("charm", "Outbid her at the ore stall, for fun", "Offer the ore-trader one copper more than her, just to see her face.",
          "*Her head whips round.* “Traitor!” *She raises; you raise; the ore-trader looks on in rapture as the price climbs.* *She wins, overpays, and hugs you round the neck in the middle of the lane, roaring with laughter.*",
          "A bidding war against my own Sovereign. Paid double. Best money I ever lost.", { affection: 3 }),
        o("villain", "Spot that the ore-trader's scale is short", "His scale's short by a tenth. Ask him to weigh your hammer.",
          "*She sets her hammer on the scale; it reads light by a tenth. The ore-trader goes grey.* “Well, well.” *She leans on the stall, all teeth.* “Let's start again, friend, and this time I'll do the weighing.”",
          "He caught a crooked scale from three stalls away. I'm never shopping without him again.", { affection: 2, awe: 2 })
      ),
    ],
    firstKiss: {
      title: "Clean Air",
      scene:
        "*Midday in the main courtyard, crowded with disciples on their way to the dining hall.* *Yan Ming comes up from the forge, stops in front of you with her hammer slung over one shoulder, and looks you over with frank appreciation.* “Every kiss we've had tasted of smoke, Sovereign. Thought I'd try one in clean air.” *A dozen disciples slow down to listen.* *She grins at them, then at you.* “And in daylight. With witnesses. Hold still.”",
      options: [
        o("noble", "Hold still, as ordered", "Hold still, and let her.",
          "*She hooks a thumb in your collar and kisses you right there in the courtyard, slow and warm and unhurried, while the disciples forget where they were going.* *When she lets go she turns to them and bows like a smith at a guild fair.* “Show's over. Back to your rice.”",
          "Kissed him in the open where the whole sect could see. Felt like ringing a bell. Should've done it sooner.", { affection: 4, trust: 2 }),
        o("charm", "Point out she still smells of the forge", "You still smell of the forge, you know.",
          "*She laughs, big and warm, loud enough to turn heads across the courtyard.* “Course I do. The clean air's your half.” *She kisses you anyway, hard and grinning, and keeps one hand on your chest afterwards as if testing a temper.* “Hm. Still tastes of smoke. Must be you.”",
          "Said I smell of smoke. I do. Kissed him till he did too. Fair's fair.", { affection: 4, awe: 1 }),
        o("intimate", "Kiss her sooty knuckles in front of them all", "Take the hand that holds the hammer and kiss the sooty knuckles, in front of everyone.",
          "*She makes a sound like a bellows sighing.* “Oh, that's not fair. Not out here.” *Her rough hands find your face and she kisses you back hard enough to make the nearest disciple drop his bowl.* “Don't you dare let go,” *she breathes.* “Let them stare.”",
          "Kissed my hands in front of the whole yard. The ugly part, the working part. Proudest I've ever been of them.", { affection: 4, trust: 1 }),
      ],
    },
    kisses: [
      v("Two Sooty Handprints",
        "*Yan Ming kisses you in the forge doorway in full view of three apprentices, leaves two black handprints on your robe, and goes back to work humming.* *She is still humming an hour later.*",
        "Those handprints are a signature. He'll have them washed out. I'll put them back tomorrow."),
      v("On the Beat",
        "*She keeps the rhythm going, strike, strike, then leans across the anvil and kisses you on the beat.* “Don't lose the count,” *she says, and doesn't lose it either.*",
        "Strike, strike, kiss. Best rhythm I've ever worked to."),
      v("Taste Test",
        "*She feeds you a spoonful of stew off her own spoon, watches your face, then kisses you to check the seasoning.* “Needs salt,” *she decides, and does it again to be sure.*",
        "Needed salt. Needed a second opinion. Got both."),
    ],
    firstNight: {
      title: "Clean Hands",
      scene:
        "*You find Yan Ming in her own room behind the forge, not at the workbench this time, with the lamp lit and not a smudge of soot on her: scrubbed pink, hair loose and damp, in a clean shift.* *She is sitting on the edge of the bed holding her own hands as if they belonged to someone else.* “No fire tonight. No near-miss. No excuse.” *Her laugh cracks.* “Just me, asking you to stay till morning in a proper bed. Took me an hour to get clean for it, and now I don't know what to do with my hands.”",
      options: [
        o("noble", "Give her your hands to hold", "Then hold mine. They're yours.",
          "*She takes them and turns them over the way she always does, thumbing every callus, and her breathing steadies as if she has found her anvil again.* “There you are.” *She draws you down beside her, laughing low and warm, and reaches past you to pinch out the lamp.* *At dawn she is still curled against you, warm as a banked forge, refusing to get up.*",
          "His hands. Something I know. After that I knew everything else, too.", { affection: 4, trust: 3 }),
        o("charm", "Offer to fetch some soot", "I could fetch some soot, if that would help.",
          "*She laughs so hard she falls back across the bed.* “You would, too!” *She hooks a hand in your sash and pulls.* “Don't bother, Sovereign. I'll make my own mess.” *Somewhere in the laughter the lamp goes over, and nobody rights it.*",
          "Scrubbed for an hour and he offered me soot. That's the man. I'm keeping him.", { affection: 4, trust: 1 }),
        o("intimate", "Kneel and kiss each clean palm, slowly", "Kneel, take her hands, and kiss each clean palm slowly.",
          "*She shivers, which you have never once seen the forge-mistress do.* “...They're not used to that.” *She pulls you up into her arms, her voice a whisper by your ear as the lamp burns down.* “Get them used to it. We've got till morning.”",
          "Clean hands, and he kissed them like they'd done something worth kissing. They had. They will again.", { affection: 4, trust: 2 }),
      ],
    },
    nights: [
      v("Blanket Thief",
        "*Yan Ming sleeps as hot as a furnace and sprawls like a bellows, and sometime in the night she kicks every blanket off you both.* *At dawn she wakes, sees you shivering, roars with laughter and hauls you back against her.* “Sorry, Sovereign. Here. I'll heat you up.”",
        "Stole his blankets, gave him me. He got the better deal."),
      v("Who Snores Louder",
        "*You wake to find Yan Ming propped on an elbow, grinning down at you.* “You snore.” *You inform her that she snores louder.* *She considers this, nods, and says,* “Course I do. I do everything louder,” *before burrowing back under your arm.*",
        "Lying abed arguing about snoring. When did I get a life this soft? Don't answer that."),
    ],
    reactions: {
      breakthrough: r(
        "*A brand-new sword arrives at your door wrapped in a leather apron, with a note scrawled in soot.* “Felt you go up a temper from the forge; the coals jumped. Made you something to match. Don't break it showing off.”",
        "Forged it in one night. Didn't sleep. Don't care. He went up a whole temper."
      ),
      breakthroughFailed: r(
        "*Yan Ming presses a cracked shard of bronze into your palm, warm from her pocket, and bumps your shoulder hard with hers.* “I've cracked more bells than I've ever rung. A crack's just the metal telling you where to look next. Come pump the bellows; sweat's good for a bad day.”",
        "He's cracked, not broken. I know the difference better than anyone alive."
      ),
      welcomeBack: r(
        "*Yan Ming bursts out of the forge smoke and hugs you so hard your ribs creak.* “Two days! The coals went sulky without you.” *She holds you at arm's length and sniffs.* “You smell like the road. Bath, then ale.”",
        "Missed him like a missing hammer. Kept reaching for him and finding air."
      ),
      guardianWon: r(
        "*Yan Ming is waiting at the gate with a jar of spiced ale under each arm and the whole forge crew behind her, banging on pots.* “That's my Sovereign! Now tell me which blade did it, and if it's one of mine, you're buying.”",
        "Every bit of steel he carries, I've touched. A bit of me was in that fight."
      ),
    },
  },

  // =================================================================================================
  // TIE SHAN: few words, plain words; deadpan soldier's humour; food is love; knocks twice.
  // "Sect Master" until sworn, then "little brother". Male: brotherhood only.
  // Loves cooking and sparring · dislikes the herb walk.
  // =================================================================================================
  {
    companionId: "tieshan",
    hangouts: [
      h(
        "tea",
        "likes",
        "A Cup the Size of an Egg",
        "*Tea on the terrace. Tie Shan holds the porcelain cup in his huge scarred hand like a sparrow's egg, very carefully, and knocks twice on the table beside it, gently, testing.* “Sect Master. Cups this size.” *He considers it.* “At Grey Ford we'd have killed for a cup this size. Now I'm scared to break it.” *He drinks it in one sip and holds it out for more, entirely content.*",
        o("noble", "Refill it, and ask what they drank at Grey Ford", "What did you drink at Grey Ford?",
          "*He thinks.* “Boiled bark. Snow, when it snowed.” *He sips the new cup slowly this time.* “This is better. Tell the cook. He'll cry.”",
          "Ninety days of bark tea, twenty years ago. Now the Sect Master pours me the real thing. Strange life. Good life.", { affection: 2, trust: 1 }),
        o("charm", "Fetch him a soup bowl full of tea instead", "Fetch a soup bowl and fill it with tea for him.",
          "*He looks at the bowl. He looks at you.* *Then he lifts it in both hands and drinks, slow and satisfied, like a man at the end of a long march.* “Now that's a cup.”",
          "Sect Master gave me a bowl. Knows his men.", { affection: 2 }),
        o("villain", "Note the elders kept the good leaves for themselves", "The elders kept the good leaves for themselves. Shall I have them redistributed?",
          "*His mouth twitches.* “Supplies that stop short of the wall.” *He sets his cup down.* “Seen that before. Didn't like it then.” *He nods once.* “Redistribute.”",
          "Sect Master checks where the rations go. Little thing. Not a little thing.", { affection: 1, trust: 2 })
      ),
      h(
        "spar",
        "loves",
        "Back to Back",
        "*Tie Shan has set up the Arena exactly the way he wants it: you and him, back to back, against thirty outer disciples with practice poles.* “Like the gate, Sect Master. Left's mine. Right's yours.” *He is smiling, which is rare enough that the disciples look nervous.* “Nobody gets between us. That's the whole lesson.”",
        o("noble", "Hold your side, and cover his when he's swarmed", "Hold the right, and step across when they swarm his left.",
          "*Thirty poles break on one shield and one sleeve.* *When it's over he looks at the heap of groaning disciples, then at you, and his shoulders shake with silent laughter.* “Good wall.” *He knocks twice on your back.*",
          "Covered my side without being asked. Ten years since anybody did. Doing this again tomorrow.", { affection: 3, trust: 1 }),
        o("charm", "Bet him a pot of stew on who drops more", "A pot of stew says I drop more of them than you do.",
          "“Done.” *He drops fifteen. You drop fifteen, and one pole by accident.* *He weighs this gravely.* “Sixteen. You cook.” *He looks forward to it visibly for the rest of the day.*",
          "Lost the bet. Means the Sect Master cooks. Means I eat. Can't lose.", { affection: 3 }),
        o("villain", "Open a gap on his side, to test the disciples", "Step aside and let three through on his left, to see who follows up.",
          "*Three disciples pour through the gap and stop dead to find Tie Shan already turned to meet them.* *He raps each on the head with his knuckles, twice.* “Sect Master opened a door. You walked through it. That's how you die.” *He looks at you, approving.* “Good lesson.”",
          "Sect Master taught them a lesson with me as the teacher. Didn't ask. Didn't need to.", { affection: 2, awe: 2 })
      ),
      h(
        "herbwalk",
        "dislikes",
        "Hill",
        "*Halfway up the ridge path, Tie Shan stops, knocks twice on a pine, and glares at the slope ahead as if it owes him money.* “Sect Master. Hill.” *He holds up a sprig of something green.* “Herb or weed? Goats eat both. Goats look fine.” *He has been carrying the herb basket all morning and has not yet put anything into it on purpose.*",
        o("noble", "Let him guard the basket while you pick", "You hold the line, I'll pick. Shout if a goat attacks.",
          "“Goats don't attack. Goats negotiate.” *He follows you uphill with the basket held like a shield, and by the top he has named one plant correctly, by smell, and is quietly proud of it.*",
          "One herb. Smells like Redcinder soup. Hill's still too steep.", { affection: 1, trust: 1 }),
        o("charm", "Tell him to pick whatever would go in a stew", "Pick whatever would go well in a stew. We'll sort it out later.",
          "*His face clears like the sky after rain.* *Within the hour the basket is full of wild garlic, mountain onion and something he insists is a turnip.* “Good walk.”",
          "Turns out hills have stew in them. Changed my mind. Partly.", { affection: 1 }),
        o("villain", "Suggest bringing the goat to test for poison", "Fetch the goat. If it eats something and lives, it's not poison.",
          "*He looks at you for a long, flat moment.* “Sect Master. That goat ate a spirit ginseng worth a village.” *He knocks twice on his own forehead.* “Not bringing the goat.” *He is very nearly smiling.*",
          "Sect Master wants the goat on the herb walk. Bad idea. Funny idea.", { affection: 1 })
      ),
      h(
        "cooking",
        "loves",
        "Eighteen Pleats",
        "*The Spirit Kitchen on festival eve. Tie Shan is folding dumplings for every child in Redcinder, and his huge scarred fingers are making pleats so small and neat they look embroidered.* *He is talking more than you have ever heard him talk: about fillings, about the right amount of ginger, about an old legion cook who could feed a hundred men on one goose.* *He slides a stack of wrappers across to you.* “Sect Master. Eighteen pleats. Not seventeen.”",
        o("noble", "Fold eighteen pleats, slowly and properly", "Eighteen pleats. Slowly. Show me again.",
          "*He shows you again, and again, never once hurrying you.* *Your fortieth dumpling has eighteen neat pleats; he holds it up to the lamp and nods.* “Feeds a child.” *In his language there is no higher praise.*",
          "Sect Master folds dumplings like a man laying bricks. Careful. Good.", { affection: 3, trust: 1 }),
        o("charm", "Make one dumpling the size of a fist, for him", "Fold one dumpling the size of a fist. For the cook.",
          "*He stares at it.* *Then he laughs, one short bark, and puts it in the steamer himself.* “That one's mine. Nobody touches it.” *He eats it later in four bites and calls it the best of the batch.*",
          "A dumpling made for me. Cooks don't get cooked for. Sect Master did.", { affection: 3 }),
        o("villain", "Hide a coin in one and mark it for the smallest child", "Hide a silver coin in one, and mark the pleat so the smallest child gets it.",
          "*He watches you tuck an extra fold into one pleat and nods, solemn as a conspirator.* *Next day the littlest Redcinder girl bites the coin and shrieks with joy, and across the hall Tie Shan knocks twice on the table.*",
          "Rigged it for a kid. Sect Master cheats like a good quartermaster.", { affection: 2, awe: 1 })
      ),
      h(
        "stargazing",
        "likes",
        "Watch-Stars",
        "*On the roof of the main hall, Tie Shan lies on his back with his shield for a pillow and points at the sky with a stewing spoon.* “Watch-stars. That one rises, third watch. That one, change of guard. That one sets, dawn's coming.” *He is quiet a while.* “Only ever looked at them to tell the time. Pretty, though. Didn't notice before.”",
        o("noble", "Ask him to teach you the watch-stars", "Teach me. In case I'm ever on the wall without you.",
          "*He teaches you six, slowly, making you say each one back twice.* “Good. Now you'll know when to wake the next man.” *A pause.* “Don't be on the wall without me, Sect Master.”",
          "Taught him the watch-stars. Hope he never needs them alone.", { affection: 2, trust: 1 }),
        o("charm", "Name the brightest one after his stewpot", "That bright one needs a name. The Stewpot.",
          "*He looks at the star. He looks at you.* “...The Stewpot.” *He nods slowly.* “Rises when supper's ready.” *For the rest of the night he calls it by no other name.*",
          "Named a star after stew. Little thing. Feels big.", { affection: 2 }),
        o("villain", "Point out an enemy could read the stars too", "If our sentries tell the time by those, so can anyone planning a night raid.",
          "*He sits up and stares at the sky as if it had betrayed him personally.* “...Change the watch at odd hours.” *He knocks twice on the roof tile.* “Tomorrow. Good catch, Sect Master.”",
          "Stars as a weak spot. Never thought of it. Sect Master thinks of everything. Glad he's ours.", { affection: 1, trust: 1, awe: 2 })
      ),
      h(
        "market",
        "likes",
        "Knocking on Turnips",
        "*The valley market. Tie Shan walks through it like a quartermaster through a supply depot, list in hand, and the vendors fall silent one by one as his shadow crosses their stalls.* *He stops at a turnip cart, picks one up, knocks twice on it, and listens.* “Hollow.” *The turnip-seller starts to sweat, and Tie Shan, quite happy, glances back at you.* “Sect Master. Watch. This part's the fun part.”",
        o("noble", "Let him haggle, but pay a fair price at the end", "Haggle all you like. We pay a fair price at the end.",
          "*He haggles in total silence, simply knocking on turnips, until the seller halves the price out of nerves.* *Then he pays the full amount anyway and takes the hollow ones off the man's hands as well.* “Goats'll eat them.”",
          "Fair price. Sect Master's rule. Was mine too, before he said it.", { affection: 2, trust: 1 }),
        o("charm", "Buy him a little carved wooden goat", "Buy a small carved goat from the toy stall and hand it to him.",
          "*He turns the toy over in his enormous palm.* “For the Redcinder kids?” *You tell him no, it's for him.* *He says nothing for a while, then tucks it carefully into his breast pocket and pats it twice.*",
          "A goat. For me. I'm fifty. Keeping it.", { affection: 2 }),
        o("villain", "Have him loom silently behind you as you shop", "Stand behind me and look at their prices. Don't say anything.",
          "*He stands behind you and looks at prices.* *Every price in the lane drops by a third within the hour.* *Afterwards, carrying a pear someone gave him for free, he says, deadpan,* “Didn't say a thing.”",
          "Played the big quiet threat. Easiest job I ever had. Got a pear out of it.", { affection: 1, awe: 1 })
      ),
    ],
    firstOath: {
      title: "Shield Off His Back",
      scene:
        "*Late, by the barracks fire, Tie Shan unslings his great shield, which you have never once seen off his back, and leans it against the wall behind him, out of reach.* *He sets a jar of plain Redcinder wine and two chipped bowls between you.* “Legion rule. Shield stays on unless you're drinking with a man you'd let watch your back.” *He pours, deadpan.* “Ten years I drank with it on, Sect Master.”",
      options: [
        o("noble", "Drink, and keep an eye on the door for him", "Drink. I'll watch the door.",
          "*He looks at you, then at the door, then laughs once, a short bark.* “Nobody's coming through that door but the cook.” *He drinks anyway, slow, his shoulders easing a fraction at a time, and refills your bowl before it's empty.* “Good watch, Sect Master.”",
          "Ten years with my back to a wall. Tonight my back was to a friend. Strange. Good.", { affection: 4, trust: 3 }),
        o("charm", "Ask what the legion used to drink to", "What did the legion drink to?",
          "“Stew. Not dying. Mostly the cook.” *He lifts his bowl.* “To the cook, then.” *You drink to the cook, and he looks more content than you have ever seen him.*",
          "Drank to the cook. Old toast. Felt new.", { affection: 4, trust: 2 }),
        o("villain", "Ask who he'd never take the shield off for", "And who would you never take it off for?",
          "*He considers it seriously, the way he considers everything.* “Warlords, elders, men who stand behind the wall and give orders.” *He knocks twice on the rim of your bowl.* “You stood on it. That's the difference. Drink, Sect Master.”",
          "He asked who I don't trust. Means he knows trust's earned. He earned it on the wall.", { affection: 3, trust: 2, awe: 1 }),
      ],
    },
    drinks: [
      v("One Jar, Two Bowls",
        "*Tie Shan pours, drinks, and refills your bowl before you've noticed it's empty, and says nothing at all for an hour.* *Then:* “Good jar.” *It is the longest speech he makes all night, and the best.*",
        "Sect Master doesn't need talk. Neither do I. Good jar."),
      v("Forty Blows",
        "*Tie Shan plants his shield in the Arena sand and tells you to hit it until you're tired.* *Forty blows later you're tired; he hasn't given a step.* “Good arm, Sect Master.” *He knocks twice on the dented rim.* “Now eat. You've earned stew.”",
        "He hits harder every month. Shield can take it. So can I."),
      v("Two at the Parapet",
        "*Midnight on the Grand Mountain Gate. Tie Shan hands you half his flatbread without looking and goes back to watching the dark.* *Nothing comes, and neither of you says a word.* *At the change of watch he knocks twice on your shoulder and turns in.*",
        "Watch with the Sect Master's the only watch I don't count the hours on."),
    ],
    reactions: {
      breakthrough: r(
        "*A pot of stew is waiting outside your seclusion door, still hot, with a note in blocky soldier's characters.* “Heard the mountain shake. Good. Eat before you do anything else.”",
        "Mountain shook. He's stronger. Made extra stew in case."
      ),
      breakthroughFailed: r(
        "*Tie Shan sits down beside you without asking, puts a bowl in your hands, and knocks twice on your shoulder.* “Grey Ford, we lost the first wall. Held the second. Eat. Then we build the second wall.”",
        "Lost one. Doesn't matter. What matters is the next one, and that he eats first."
      ),
      welcomeBack: r(
        "*Tie Shan knocks twice on the gatepost as you come up the road, the way he always does.* “Gone two days. Kept your wall.” *He jerks his chin toward the kitchen.* “Bowl's on your desk. Been warm since yesterday.”",
        "Kept a bowl warm for two days. Cook thinks I'm mad. Cook's right."
      ),
      guardianWon: r(
        "*Tie Shan looks you over for wounds the way he'd check a wall, knocks twice on your chest, and hands you a ladle.* “Solid. Whole sect's eating tonight. You serve first.”",
        "Guardian down. He's standing. Feed everyone. That's a good day."
      ),
    },
  },

  // =================================================================================================
  // WAR-QUEEN FENG LING: barked commands, camp jokes, battlefield bluntness; imperial "we" when
  // angry or grand; belly laugh; courts like a siege. Calls him "villain" / "pretty one".
  // Domain sovereign: her war camp in the Ashen Blade Wastes, or her visits to Cloudpeak.
  // Loves sparring and the market · dislikes cooking.
  // =================================================================================================
  {
    companionId: "fengling",
    hangouts: [
      h(
        "tea",
        "likes",
        "Teacups as Army Markers",
        "*Tea on Cloudpeak's terrace, on one of her visits.* *Feng Ling has drunk two cups, declared them too small for a soldier and too good to complain about, and is now using the empty ones as army markers on the tray.* “Here's your gate. Here's me, coming over the ridge.” *She slides a cup forward with one finger, grinning.* “Defend, villain. Loser washes the cups.”",
        o("noble", "Defend the pass with the teapot", "I move the teapot to block the pass. It's heavier than it looks.",
          "*She studies the tray like a field map, then barks a laugh.* “The pot! Holding the pass!” *She tips her cup over in surrender and pours you another.* “Fine. Your pot beats my cup. We'll wash.”",
          "He defended with the teapot. I'll be chewing on that move in my sleep.", { affection: 2, trust: 1 }),
        o("charm", "Surrender instantly and pour for her", "I surrender. Here, the victor's cup.",
          "*Her eyes narrow.* “Too easy. You're plotting.” *She drinks anyway, suspicious and delighted.* “We'll find out what. Pour another.”",
          "He surrendered and I'm still not sure I won. That's the dangerous kind.", { affection: 2 }),
        o("villain", "Sweeten her cup with three lumps while she plans", "Slip three lumps of sugar into her cup while she's busy planning.",
          "*She drinks, chokes, and stares at you with streaming eyes.* “Poison!” *Then she's laughing from the belly, slapping the tray so the cups jump.* “A sweet assassination, on the terrace! We respect it.”",
          "Sugar in the tea mid-campaign. A properly dirty trick. I'm half in love with it. Don't tell him which half.", { affection: 1, awe: 1 })
      ),
      h(
        "spar",
        "loves",
        "A Ring of Shields",
        "*Her war camp at dusk: the whole of one banner has formed a ring of shields on the black glass and is banging them in rhythm.* *Feng Ling steps into the ring with her sabre on her shoulder and tosses you another.* “Our soldiers want to see what you're made of, pretty one. So do We.” *She's grinning from ear to ear.* “No arts. Steel and dirty feet. First one on the glass loses.”",
        o("noble", "Fight her straight, in front of her soldiers", "Straight steel, then. Let your banners see what their queen can do.",
          "*Their queen can do a great deal. It ends with you both hitting the glass at the same instant, tangled and bleeding a little, while the ring roars.* *She rolls over, laughing too hard to get up.* “Draw! We'll call it a draw, and you'll buy the camp's wine!”",
          "He fought me fair in front of my banners and lost nothing by it. Neither did I. Best bout this season.", { affection: 3, trust: 1 }),
        o("charm", "Let her cheat, then cheat right back", "When she hooks your ankle, hook hers back.",
          "*She hooks your ankle; you hook hers; you both go down in a heap in the middle of the ring.* *A banner of hardened mercenaries cheers like children.* “He cheats!” *she bellows to them, sitting on your chest in triumph.* “Finally, a man who cheats!”",
          "He cheated back before I'd finished cheating. My soldiers love him. Traitors. So do I.", { affection: 3 }),
        o("villain", "Disarm her in three moves, coldly", "Disarm her in three moves and let the whole ring fall silent.",
          "*Her sabre spins away into the ash on the third move. The shields stop banging.* *Feng Ling stares at her empty hand, then at you, and her slow grin is pure hunger.* “Again. And this time We won't be polite.”",
          "Three moves, in front of my own banner. I want to marry it or kill it, and I know which way I'm leaning.", { affection: 2, awe: 2 })
      ),
      h(
        "herbwalk",
        "likes",
        "Reconnaissance, With Herbs",
        "*On the ridge above Cloudpeak, during one of her visits, Feng Ling has turned the herb walk into a reconnaissance.* *She crouches behind a rock and points out three ambush spots, a fine place for a catapult and a cliff she'd send a banner up by night, and only then glances at the basket.* “Oh. Herbs. Right.” *She pulls up something purple and sniffs it.* “Can you eat it, kill with it, or sell it? Those are the only kinds of plant.”",
        o("noble", "Show her one that closes wounds faster", "This one closes a cut in half the time. Your field surgeons would want it.",
          "*She stops being bored at once.* “Half the time?” *She fills the basket herself, then her helmet, then yours.* “Show me what it looks like dried. We'll plant fields of it.”",
          "One weed, and I could keep a dozen of my soldiers off the ledger every season. He knew exactly which one to show me.", { affection: 2, trust: 1 }),
        o("charm", "Tell her the purple one goes in love potions", "That one? Village matchmakers swear by it for love potions.",
          "*She looks at the flower, then at you, and slowly tucks it behind her ear.* “Does it work?” *She steps in close, chin up.* “We'll run a field test, villain.”",
          "Wore a weed in my hair for him. Twelve banners would die laughing. Let them.", { affection: 2 }),
        o("villain", "Plan the night climb up the cliff with her", "That cliff, a banner at night. Your way up is the goat track on the left.",
          "*Her eyes light like braziers.* “You've thought about taking your own mountain.” *She sits down in the herbs and starts sketching it in the dirt with a stick.* “Show me. Every path.”",
          "He knows how to take his own sect. Of course he does. Most attractive thing about him, and that's saying something.", { affection: 1, awe: 2 })
      ),
      h(
        "cooking",
        "dislikes",
        "Stop Sticking, That's an Order",
        "*In her camp kitchen, at your suggestion, the War-Queen of the Twelve Banners has been handed a ladle and is holding it like a captured enemy standard.* “We grew up stirring pots for other people's soldiers.” *She glares into the stew.* “Swore at seventeen we'd never stir another.” *She stirs, viciously.* “It's sticking. Why is it sticking? Stop sticking, that's an order.”",
        o("noble", "Take the ladle and let her command the meal", "Give me the ladle. You give the orders. I'll stir.",
          "*She surrenders it at once, sits on an upturned crate, and commands the whole meal like a siege: more salt, more fire, faster, slower.* *It comes out excellent.* “See? Leadership.”",
          "He took a ladle off me without being told to. Twelve banners never dared. I'll remember that.", { affection: 1, trust: 1 }),
        o("charm", "Tell her the stew is too frightened to burn", "Keep glaring. The stew's too frightened to burn.",
          "*She snorts so hard she nearly drops the ladle.* “Coward stew.” *She keeps glaring at it, and somehow it doesn't burn, and she's laughing when she ladles it out.* “Still never doing this again.”",
          "Glared a stew into submission. Still hate pots. Hated it less with him laughing.", { affection: 1 }),
        o("villain", "Suggest her worst captains take kitchen duty", "Your three worst captains could use kitchen duty, Majesty.",
          "*She grins like a wolf.* “Punishment detail.” *Within the hour three scarred mercenary captains are peeling turnips under her eye, and she's eating dried meat with her boots up.* “Best idea you've had all week.”",
          "Never touching a pot again. I've got officers for that. Villain had the idea. Good villain.", { affection: 1, awe: 1 })
      ),
      h(
        "stargazing",
        "likes",
        "The Star That Means Run",
        "*Night in the Ashen Wastes, flat on your backs on the warm black glass outside her camp, under a sky so full it looks spilled.* *Feng Ling points with her wine cup.* “Baggage-train brats steer by those. That one's north. That one's water. That one means run.” *She's quiet a moment.* “Learned to count on them before I learned my letters. Never told anyone that.”",
        o("noble", "Ask her to teach you the one that means run", "Show me the one that means run. I'd like to know it.",
          "*She takes your hand and lines your finger up with a faint red star low in the east.* “There. When it's that colour, the raiders are moving.” *She doesn't let go of your hand afterwards.* “You'll never need it. But now you know.”",
          "Taught the villain baggage-train stars. Never taught anyone. Held his hand the whole time, too. That doesn't count.", { affection: 2, trust: 1 }),
        o("charm", "Count with her, and lose count on purpose", "Count with me. One, two... how many was that?",
          "*She laughs from the belly, the sound rolling away across the glass.* “Lost count at three! A sovereign!” *She starts again, slower, then gives up and simply lies there grinning at the sky.* “Doesn't matter. Plenty to go round.”",
          "He lost count on purpose so I'd laugh. I did. Plenty to go round. I mean it now.", { affection: 2 }),
        o("intimate", "Say the brightest one should be named for her", "The brightest one up there ought to be named after a war-queen.",
          "*She snorts.* “Flatterer.” *Then she rolls onto her side and props herself on your chest, blotting out half the sky.* “Fine. Name it. But first you'll pay tribute for it.” *She takes it from the back of your hand, a hard soldier's kiss on the knuckles, and settles against your shoulder as if she has won a province.*",
          "He wants to name a star after me. I took the tribute up front. His hand. I'll collect the rest later.", { affection: 2 })
      ),
      h(
        "market",
        "loves",
        "Haggling Before She Could Walk",
        "*Feng Ling, visiting, has discovered the valley market, and the valley market has discovered Feng Ling.* *She is haggling with four stalls at once, bellowing, pointing, laughing, while her escort staggers under bolts of cloth, a cask of pickles and a live goose.* “Baggage-train brat, villain!” *she shouts over her shoulder, blissfully happy.* “I was haggling before I could walk! Watch and learn!”",
        o("noble", "Relieve her poor guard of the goose", "Let me take the goose. Your guard looks ready to weep.",
          "*You take the goose. The goose bites you. Feng Ling has to sit down on the pickle cask, she's laughing so hard.* “Bravest thing I've ever seen you do, pretty one.” *She buys you a stick of candied hawthorn, for courage.*",
          "The villain who reads Heaven, bitten by a goose. Never forgetting it. Bought him sweets.", { affection: 3, trust: 1 }),
        o("charm", "Outbid her for the same bolt of red silk", "Outbid her for the red silk, loudly, and watch her face.",
          "“Treason!” *She rounds on you with real joy, and the two of you bid the silk up and down the lane until the merchant is weeping with happiness.* *She wins. Then she drapes the silk around your shoulders.* “Spoils. Wear them.”",
          "A bidding war with the villain over silk. Best fight all month. Then I gave him the silk.", { affection: 3 }),
        o("villain", "Point out the pickle casks have false bottoms", "The pickle-seller's casks have false bottoms. Lift one.",
          "*She lifts one; it's half the weight it should be.* *The pickle-seller tries to slip away and she catches his collar without looking.* “Shorting a War-Queen.” *She's grinning.* “We like your nerve. Five casks, at the honest price.”",
          "He spotted a false bottom from across the lane. Never going to market without my villain again.", { affection: 2, awe: 2 })
      ),
    ],
    firstKiss: {
      title: "No Drums, No Tribute",
      scene:
        "*Feng Ling visits Cloudpeak with no herald, no drums and only two riders, and finds you alone on the terrace in the morning sun.* *She stands there a while with her helm under her arm, which is not like her at all.* “Every kiss I've ever taken off you was tribute, villain. Or a victory. Or a show for the legions.” *She sets the helm down on the balustrade.* “No banners here. Nobody cheering. I want to see what one's like without all that.”",
      options: [
        o("noble", "Stand still and let her take her time", "Then take your time. Nobody's watching.",
          "*She steps in slowly, as if crossing ground she hasn't scouted, and kisses you quietly, with no conquest in it at all.* *When she pulls back she looks almost shy, which you would not have believed possible.* “Huh.” *Silence.* “That one stays off the ledger.”",
          "No drums. No cheering. Just him, and it was better. Don't tell my officers.", { affection: 4, trust: 2 }),
        o("charm", "Offer to send for a drummer", "Shall I send for a drummer? It feels wrong without one.",
          "*She laughs from the belly, loud enough to scare the birds off the eaves.* “Don't you dare!” *Then she grabs your collar and kisses you, laughing into it, until the laughing stops and something gentler takes its place.* “...Fine,” *she mutters.* “Better than drums.”",
          "He offered me a drummer. I'd have court-martialled anyone else. Kissed him instead. Better use of him.", { affection: 4, awe: 1 }),
        o("intimate", "Take her gauntleted hand and draw her in slowly", "Take her gauntleted hand and draw her in, slowly.",
          "*She lets you, which she has never let anyone do on any field.* *The kiss she gives you is unhurried and almost careful, as though she's afraid of breaking something, and when it ends she rests her forehead on your shoulder and stays there, breathing.* “Quiet,” *she says, very low.* “Who knew.”",
          "No army. No tribute. Just a quiet terrace and him. Eighteen years of war, and this is what I'd fight for.", { affection: 4, trust: 1 }),
      ],
    },
    kisses: [
      v("Between Two Reports",
        "*Feng Ling kisses you in the middle of a war council, between a supply report and a casualty list, and goes straight back to the map.* *Nobody at the table looks up.* *Her ears, you notice, have gone bright red.*",
        "Kissed him at council. Officers didn't blink. Trained them well. I'm the one who blinked."),
      v("Debts Are Debts",
        "*She loses a hand of dice to you on purpose and leans across the table to pay up, slow and smug.* “Debts are debts, villain.” *Then she wins the next hand and collects, with interest.*",
        "Lose one, win one, kiss either way. Best gambling I've ever done."),
      v("Through the Visor",
        "*At dawn, armoured for the march, she flips up her helm's visor, kisses you once through the gap, and snaps it shut again.* “For luck,” *comes the muffled verdict.* “Not that we need any.”",
        "Kissed him in full armour. Clanked. Worth the clank."),
    ],
    firstNight: {
      title: "Away From the Banners",
      scene:
        "*In eighteen years the War-Queen has never slept anywhere but her own camp; tonight she has sent her escort back down the mountain and stands in your quarters at Cloudpeak with nothing of her army but the sabre on her hip.* *She unbuckles it and hangs it on your door peg, then looks at it hanging there as if it were a flag of surrender.* “Never slept a night without my banners round me, villain.” *She turns, chin up.* “So you're keeping watch for twelve legions. Till morning. That's an order.”",
      options: [
        o("noble", "Promise she'll wake to you, not to drums", "I'll keep the watch. You'll wake to me, not to drums.",
          "*She stops with one bracer half off, and for a heartbeat the War-Queen looks very young.* “...No drums.” *She tosses the bracer aside and pulls you down by the sash.* *In the morning she sleeps clean through the hour of muster, which she has not done since she was a girl, and wakes furious and laughing.*",
          "Slept through muster. Woke to him, not drums. My captains will never believe it. Good.", { affection: 4, trust: 3 }),
        o("charm", "Offer to drum on the bedpost to help her settle", "I could drum on the bedpost, if it'd help you settle.",
          "*She bursts out laughing so hard she has to sit down on the bed.* “Don't you dare!” *She yanks you down after her by the sash, still laughing, and whatever else the night turns into, it is not quiet.*",
          "Left every drum I own behind and the villain offered to drum. Couldn't stop laughing. Didn't need to.", { affection: 4, trust: 1 }),
        o("intimate", "Step close and finish her buckles yourself", "Step close and finish her buckles for her, one by one.",
          "*She stops moving and lets you, the only man she has ever let touch her armour without an order.* *Each plate rings softly on your floor; at the last she catches your hands, holds them against her, and whispers,* “Now you're my garrison, villain.” *The lamp goes out, and for one night no sentry stands between the War-Queen and the dark but you.*",
          "I've unbuckled myself since I was seventeen. He did it like it mattered. It did.", { affection: 4, trust: 2 }),
      ],
    },
    nights: [
      v("Muster Cancelled",
        "*Feng Ling wakes at the first drum like the soldier she is, already reaching for her sabre.* *Then she sees you, groans, drops back onto the tiger pelt and drags the furs over both your heads.* “Muster's cancelled!” *she bellows at the tent flap.* “Enemy's surrendered. In here.”",
        "Cancelled a muster. Captains can drill themselves. They'd better get used to it."),
      v("One More Name",
        "*Late, after, she lies with her head on your chest and her ledger propped on your ribs, copying one last name, letter by slow letter, by the end of the lamp.* “Hold still. You breathe crooked.” *When the name is done she sets the brush down and falls asleep mid-word.*",
        "Wrote a name on him, nearly. He held still. He always holds still for my dead."),
    ],
    reactions: {
      breakthrough: r(
        "*A rider from the Ashen Wastes gallops in with a barrel of spirit wine and a note in big, crooked characters.* “HEARD YOU WENT UP A REALM. Drink this, then come and let us knock you back down.” *The last line is much smaller:* “Proud of you, villain.”",
        "Wrote 'proud' and spelled it right. On the third try. He doesn't need to know about the first two."
      ),
      breakthroughFailed: r(
        "*By morning Feng Ling's war tent is pitched outside your gate, uninvited, and she hauls you into it by the collar and sloshes wine into two cups.* “Lost my first fight at sixteen. Took my first banner at seventeen. You lost a battle, villain, not the war. Drink. Then we plan the next attack.”",
        "He stumbled. Stumbling's where real soldiers are made. I'll be there when he gets up."
      ),
      welcomeBack: r(
        "*A war drum starts below your window at dawn and doesn't stop until you open the shutters to find Feng Ling at the gate on her warhorse, grinning.* “Two days, villain. We sent scouts. Scouts report you're home, and tribute's overdue.”",
        "Didn't miss him. Sent scouts out of strategic concern. Purely strategic."
      ),
      guardianWon: r(
        "*War drums roll across the valley at dusk, and a rider arrives with a message in Feng Ling's crooked hand.* “Heard about the guardian. Our whole camp's drunk in your honour. Come and be drunk in ours.”",
        "He beat it without me. Rude. Proudest I've been of anyone who isn't in my ledger."
      ),
    },
  },
];
