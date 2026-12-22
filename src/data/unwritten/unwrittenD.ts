// Unwritten arcs (types.ts): Liu Qing, Bai Zhan, Princess Feng Zhi, Yao Ling, Xiu Yin.
import type { UnwrittenArc } from "./types";

export const UNWRITTEN_D: UnwrittenArc[] = [
  /* ============================================================ Liu Qing · the pipe for Fang Yi's luck */
  {
    companionId: "liuqing",
    start: "red",
    role: "the pipe that carried Fang Yi’s lucky tips",
    sight: "A red thread run through her like a pipe, every secret draining down it to Fang Yi",
    rumour: "“The upstart of Cloudpeak buys every secret twice: once with gold, then with the seller’s tongue.”",
    steps: [
      {
        title: "The Secret He Didn’t Buy",
        sight: "Red still, but slack, as if nothing has flowed down it for days",
        scene:
          "*The chamber pot is still the talk of the Border Market when Liu Qing climbs to your study with her real gift: a sheaf of folded notes, tied in plum ribbon.*\n\n" +
          "“Every sect master I ever served bought the same thing first,” *she says, laying it on your desk.* “Who in his own house is whispering. Who means to leave. Who has a debt he could be squeezed with. Shall we say a welcome present?”\n\n" +
          "*You untie the ribbon and read one note only: a kitchen girl, saving for the road, whose mother is coughing in a village three valleys east. You write a line to the Spirit Kitchen for a purse and a mule, and hand the rest back unread.*\n\n" +
          "“The others?” *she asks.*\n\n" +
          "“Keep them. People are allowed to whisper in my house.”\n\n" +
          "*Liu Qing looks at the sheaf, then at you, the way she looks at a ledger that will not balance.* “In the Metropolis they say you buy every secret twice: once with gold, once with the seller’s tongue.” *She hums, low.* “And you’ve just given away the only one you bought. That is either very stupid, patron, or very expensive.”\n\n" +
          "*She does not decide which. She tucks the sheaf into her sleeve and, on the way out, forgets to sway.*",
        options: [
          {
            tone: "noble",
            label: "Tell her a frightened house can’t hold",
            prompt: "“A house that fears its master falls the night he needs it. I’d rather be whispered about than obeyed.”",
            reply: "“Spoken like a man who has been sold out by a frightened house before.” She tilts her head. “Have you, patron?”",
            thought: "He flinched at that. Barely. I’ll find out why, and I won’t sell it.",
          },
          {
            tone: "charm",
            label: "Say you’d rather buy her hour than her notes",
            prompt: "“The notes are cheap. The hour after your last guest leaves is the thing I’d pay for.”",
            reply: "“Careful, patron. That hour has never been on the menu.” A slow smile. “Ask again when I’ve set a price.”",
            thought: "I’ve priced everything in the Pavilion. I could not price that.",
          },
          {
            tone: "villain",
            label: "Admit you knew every name in it already",
            prompt: "“I knew every name in that sheaf before you tied the ribbon. I wanted to see which one you’d put on top.”",
            reply: "“The kitchen girl. You knew I would.” She laughs softly, and it is not her working laugh. “You weren’t testing them. You were testing me.”",
            thought: "I put the kind one on top. I didn’t know I still did that.",
          },
        ],
      },
      {
        title: "Where the Water Ran",
        sight: "Red and fraying, the silk worn thin where her own fingers keep tugging it",
        scene:
          "*Her first lantern reports are pinned across the wall of the Silk-Lantern Wing, joined by red cord: every tip she ever sold in the Metropolis, and where it ended up.*\n\n" +
          "“I trade in patterns,” *she says, without turning.* “So I finally drew mine.”\n\n" +
          "*Every cord ends at the same name. Fang Yi’s miracle sword: a smith’s apprentice flogged for losing it. His chance ginseng: an old herbwife’s winter, dug up. The jade he appraised in a pawnshop: a carver’s widow who sold it for rice, and was told by the whole street she had been a fool.*\n\n" +
          "“I sold the tips. Heaven did the rest, and it always sent the bill to someone small.” *Her finger stops on the last cord: the night she sold your plans.* “Except here. Your traps cost one person. Him.” *She turns.* “You could have let a village pay for that lesson. It would have been cheaper.”\n\n" +
          "“It would have been his kind of story,” *you say.* “Not mine.”\n\n" +
          "*For once she has nothing ready to say, which is not like her.* “Something writes this,” *she says at last.* “I don’t know its name. But I’ve been its pipe since spring, and I would like to know whom I was pouring for.”",
        options: [
          {
            tone: "noble",
            label: "Promise her its name, freely, when she asks",
            prompt: "“You’ll have its name, all of it, the night you ask me plainly. Not as a trade.”",
            reply: "“Not as a trade.” She turns the words over like a foreign coin. “I don’t know how to ask for anything plainly, patron. I may need practice.”",
            thought: "A secret he’ll give and not sell. I’ll ask. Soon. When my hands stop shaking.",
          },
          {
            tone: "charm",
            label: "Offer to repay the carver’s widow together",
            prompt: "“Start with the carver’s widow. Find her, and send the bill for her rice to Cloudpeak.”",
            reply: "“You do know I can find anyone in the Metropolis by supper.” She is already reaching for her brush. “Shall we say supper, then? And the herbwife by morning.”",
            thought: "Repaying a debt I never signed for. It feels better than collecting one.",
          },
          {
            tone: "villain",
            label: "Say the pipe can run the other way now",
            prompt: "“A pipe carries whatever you pour in. Let’s pour him something bitter, and pour the rest back home.”",
            reply: "“Oh, my dear.” Her smile comes back, sharper. “You do say the loveliest things.”",
            thought: "Heaven’s pipe, flowing backwards. I want to watch its face.",
          },
        ],
      },
      {
        title: "Not for Sale",
        sight: "The red is torn half through, and the frayed end leans toward you",
        scene:
          "*The Lantern Exchange meets once a month in a teahouse over the harbour, and every broker in the Metropolis comes: fan-sellers, tea-girls, retired eunuchs, the boy who sweeps the magistrate’s floor. The rule is older than the city. A broker may name any price. A broker may never refuse a bid.*\n\n" +
          "*Cardinal Yin’s envoy rises in grey silk and sets down a purse that could buy the teahouse.* “The Sovereign of Cloudpeak. His roads, his hours, the women he visits. Lady Liu holds them all, I am told.”\n\n" +
          "*Every head turns. Soot from the Pavilion fire is still under her nails.*\n\n" +
          "“I do,” *says Liu Qing. She rises slowly, so they can all watch.* “And here is the only thing about him I will ever sell in this room, gratis. He ran into a burning house after a woman he had not bought.” *She pushes the purse back with one finger.* “Liu Qing refuses the bid.”\n\n" +
          "*The silence is total. Then the old eunuch laughs, and the sweeping boy, and someone bangs a cup on the table.*\n\n" +
          "*You are by the door, where she asked you to stand. She walks past the envoy without a glance and takes your arm.*\n\n" +
          "“There,” *she murmurs.* “Now I’m finished in the trade. Shall we say you owe me a living?”",
        options: [
          {
            tone: "noble",
            label: "Tell the room she broke the rule for them too",
            prompt: "“Every broker here was sold once. She just told you that you’re allowed to say no.”",
            reply: "“Don’t make me a saint in front of my colleagues, patron. I’ll never be poured another drink.” She squeezes your arm anyway.",
            thought: "Twelve brokers followed us down the stair. I didn’t ask them to. I may have started something.",
          },
          {
            tone: "charm",
            label: "Agree to pay her living, at a scandalous rate",
            prompt: "“Name the rate. I’ll pay it in lanterns, wine and every hour you want.”",
            reply: "“Every hour.” She hums. “Be careful, my dear. I keep very precise accounts.”",
            thought: "He paid without haggling. I’ll have to invent new hours.",
          },
          {
            tone: "villain",
            label: "Send the envoy home with word for the Cardinal",
            prompt: "“Take the purse back to Cardinal Yin. Tell him my price just went up, and his credit in this city ran out.”",
            reply: "“Oh, look at him go.” She watches the grey silk hurry down the stair. “The first time I’ve ever watched the Tribunal lose a bid. It’s better than wine.”",
            thought: "Heaven’s buyers, shown the door in front of the whole trade. I’ll dream about his face.",
          },
        ],
      },
      {
        title: "A Colour Not for Sale",
        sight: "Violet, fine as lantern silk, from her pulse to yours: a colour no one ever priced",
        scene:
          "*The night the charter is signed, the Silk-Lantern Wing roars with her informants’ feast, and Liu Qing slips out of it to find you on the balcony among the eighteen lanterns.*\n\n" +
          "“You never told me,” *she says.* “What you see when you look at me that way. Don’t deny it. You look at my wrist the way I look at a purse.”\n\n" +
          "*So you tell her. A red thread, the night she climbed the mountain, carrying every secret in the Metropolis down to a lucky boy. Slack, after the chamber pot. Torn, the night of the Exchange.*\n\n" +
          "“And now?”\n\n" +
          "*You look. Where the red ran there is a thread still, fine as lantern silk, and it is violet, the one colour the Script has no ink for. It runs to nothing it was told to. It runs to you, because it wants to.*\n\n" +
          "“Violet,” *you say.* “The same as mine. No one wrote it. No one can buy it.”\n\n" +
          "*Liu Qing holds her own wrist as if she could feel it there.* “Twenty-two years,” *she whispers,* “and the first thing I own outright is a colour.”\n\n" +
          "*Beside her door hangs a dark lantern, unlit. Her hand rises to it, rests on it, and stays.* “Not tonight,” *she says, smiling at you over it.* “When I hang this, I want to have chosen nothing else all day.”",
        options: [
          {
            tone: "intimate",
            label: "Kiss her wrist, where the thread begins",
            prompt: "“Then let me be the first to touch it without wanting anything back.”",
            reply: "“You do want something back, my dear. You’re simply willing to wait for it.” A soft hum. “That’s the dangerous part.”",
            thought: "He kissed my wrist like a vow. I’ll wear long sleeves for a week so no one sees me smiling at it.",
          },
          {
            tone: "noble",
            label: "Tell her nothing she chooses now can be taken",
            prompt: "“Whatever you choose from tonight is yours. No contract, no magistrate, no Heaven can unwrite it.”",
            reply: "“No contract.” She laughs, and the crack in the middle of it is gone. “You said that once, at the gate. I believe it now. That’s the expensive part.”",
            thought: "I believed him. Freely. I’ll never invoice him for it.",
          },
          {
            tone: "charm",
            label: "Ask what it would cost to see it hung tomorrow",
            prompt: "“And tomorrow? What would it cost me to see that lantern hung?”",
            reply: "“Shall we say one whole day, with nothing else chosen in it?” She taps your chest. “Clear your diary, patron. I’m about to become very expensive.”",
            thought: "Tomorrow. Or the day after. I’m allowed to take my time. Imagine that.",
          },
        ],
      },
    ],
  },

  /* ============================================================ Bai Zhan · the heiress's dog, marked for Correction */
  {
    companionId: "baizhan",
    start: "black",
    role: "the heiress’s dog, written to break on Fang Yi’s luck and die",
    sight: "A black thread wound round his spear-haft, cut short a chapter from now",
    rumour: "“Cloudpeak’s master sends men up the passes. Counts the wagons that come back. Not the men.”",
    steps: [
      {
        title: "Men Before Crates",
        sight: "Black still, but the knot at its end has slipped a finger’s width",
        scene:
          "*The convoy has been home three days, and Bai Zhan is still turning the manifest over in his hands. He brings it to you at the Grand Mountain Gate, unfolded, as if it might bite.*\n\n" +
          "“Clerk read it out at the last pass,” *he says.* “The top. Men went quiet.”\n\n" +
          "*You know what it says; you wrote it. Twelve guards, by name, and their horses, by name. Then the cargo: forty crates of spirit cloth, forty of salt. Then one line in your hand: if it comes to it, leave the crates.*\n\n" +
          "*He nods first. Words come second, as always.* “Old Zhao was a good man. His ledgers put us under ‘expenses’. Between lamp oil and fodder.” *He taps the paper.* “Every house I’ve ridden for does. Men are what you spend to get the salt there.”\n\n" +
          "“Salt’s cheap,” *you say.* “Spearmen who can read a pass in the dark aren’t.”\n\n" +
          "*He studies the broken gate stones, the way he reads a map.* “Down in the Harbour they say you count wagons, not men. Say your road’s paved with whoever you sent up it.” *He sets the spear butt down between two stones.* “You didn’t count wagons. You counted us.”\n\n" +
          "*He folds the manifest into his breastplate, beside a creased old letter he never takes out.*\n\n" +
          "“Road’s long,” *he says.* “Getting curious where yours goes.”",
        options: [
          {
            tone: "noble",
            label: "Tell him men are the only cargo worth guarding",
            prompt: "“Crates can be bought again. You can’t. That line stays on every manifest I write.”",
            reply: "“Hm.” He nods, slow. “Then I’ll see every one of them comes back to hear it read.”",
            thought: "Twelve names above the salt. I’ll bring every one of them home.",
          },
          {
            tone: "charm",
            label: "Joke that the salt has lodged a complaint",
            prompt: "“The salt has filed a grievance about being listed last. I told it to take it up with you.”",
            reply: "He barks a laugh, the one that startles horses. “Salt can walk, then. I’ll carry the men.”",
            thought: "Captain jokes like a soldier. Dry as a ration. Good.",
          },
          {
            tone: "villain",
            label: "Admit the rumour suits you well enough",
            prompt: "“Let the Harbour think I pave roads with men. Bandits who believe it surrender faster.”",
            reply: "“Hm. They did.” A slow, crooked look. “Strange villain, wants the bandits alive too.”",
            thought: "Wears a bad name like a cloak in winter. Useful. Doesn’t fit him.",
          },
        ],
      },
      {
        title: "The Storyteller’s Version",
        sight: "Black, and pulled taut, as if something far off is reeling it in",
        scene:
          "*The Harbour storytellers work the fish market at dusk, and one of them is still telling it the old way. Bai Zhan stops in the crowd, a bowl of caravan stew going cold in his hands.*\n\n" +
          "“…and the heiress’s dog, proud as his gilded spear, raised it against the young master, and the young master’s lucky blade struck the haft, and crack! went the spear, and crack! went the dog’s pride…”\n\n" +
          "*The crowd laughs. Bai Zhan does not.*\n\n" +
          "“…and one chapter later the dog died on a road no one remembers, guarding a convoy no one counted. And the heiress wept, and the young master held her, and that is how her heart was won.”\n\n" +
          "*The storyteller bows. His chapbook is dog-eared, its cover dated last winter, long before any of it was meant to happen.*\n\n" +
          "*Bai Zhan sets the bowl down very carefully.* “Last winter.” *His voice is flat as a frozen road.* “So I die, and she cries, and the crying’s the point. That’s what I’m for.”\n\n" +
          "“That’s what you were for,” *you say.* “On their page.”\n\n" +
          "*He looks at the haft across his back: cold iron, no new nicks.* “You paid for that iron before he swung. Your stones. Not my neck.” *A nod first. Then:* “Who writes a man just to spend him on a girl’s tears, Captain?”",
        options: [
          {
            tone: "noble",
            label: "Say you don’t pay its bills, and he won’t be one",
            prompt: "“Something with a great deal of ink and no shame. I don’t pay its bills, and you won’t be one of them.”",
            reply: "“Good.” He picks the bowl back up. “Linyu cries ugly. Wouldn’t want it to be over me.”",
            thought: "Somebody wrote my death to make her love a fool. Somebody else bought iron. I know which one I follow.",
          },
          {
            tone: "charm",
            label: "Ask how the dog’s story really ends",
            prompt: "“Let’s buy his chapbook. You can tell me how the dog really ends.”",
            reply: "“Dog doesn’t end.” A short bark of a laugh. “Dog eats his stew and goes home.”",
            thought: "Dog goes home. Liked saying it. Want it to be true.",
          },
          {
            tone: "villain",
            label: "Promise the Harbour a new tale by spring",
            prompt: "“Let him keep telling it. By spring the Harbour will tell it the other way round, and he’ll be out of a trade.”",
            reply: "“Hm. Don’t break his bowl, Captain. Man’s got to eat.” He almost smiles. “I’d like to hear the new one, though.”",
            thought: "Captain wants to beat a story. Never seen that. Want to be there when he does.",
          },
        ],
      },
      {
        title: "The Longest Speech",
        sight: "The black is splitting along its length, and something else shows beneath",
        scene:
          "*A month after Tiger-Throat Pass the same storyteller is in the fish market with a new chapbook, and a bigger crowd.*\n\n" +
          "“…for the villain of Cloudpeak led the convoy up the pass himself, and called the rocks down on it with a demon’s song, so that the spearman’s blood might feed his cultivation…”\n\n" +
          "*Bai Zhan’s arm is still bandaged. He hands you his bowl, walks through the crowd, and steps up onto the fish-crate stage beside the storyteller, who shrinks.*\n\n" +
          "*He has never made a speech in his life. You watch him decide to.*\n\n" +
          "“I was there.” *The market goes quiet.* “Rocks came for me. Knew my name. He rode in under them.” *He raises the bandaged arm.* “This is the only blood that pass got. Mine. He’s the reason it wasn’t the rest.”\n\n" +
          "*A fishwife calls out.* “Then why do they call him a villain?”\n\n" +
          "*Bai Zhan considers it the way he considers weather.* “Don’t know. Same people said I’d die up there. They were wrong once.” *He steps down, takes his bowl back from you, and adds, to no one in particular:* “I ride under his banner. Anyone wants my spear, ask him first.”\n\n" +
          "*Half the market is staring at you. You raise the bowl to them.*",
        options: [
          {
            tone: "noble",
            label: "Tell him that took more nerve than any charge",
            prompt: "“I’ve watched men charge walls with less nerve than that took. Thank you, Bai Zhan.”",
            reply: "He goes red to the ears. “Hm. Walls don’t stare back.”",
            thought: "Thirty words in front of a crowd. Never again. Would do it again.",
          },
          {
            tone: "charm",
            label: "Say he’s ruined the storyteller’s season",
            prompt: "“You’ve put an honest man out of work. He’ll have to write something true now.”",
            reply: "“Did him a favour. True’s easier to remember.” He nods at the storyteller. “Tell him to put the stone in the stew. That bit’s true too.”",
            thought: "Market’ll tell it my way by tomorrow. Strange, being a story worth telling right.",
          },
          {
            tone: "villain",
            label: "Let the market wonder what else you might do",
            prompt: "“Let them stare. A villain they’re unsure of is worth ten they’ve made their minds up about.”",
            reply: "“Hm. You like being the villain, Captain.” A sidelong look. “You’re bad at it.”",
            thought: "Keeps the bad name like a spare blade. Don’t understand it. Don’t need to.",
          },
        ],
      },
      {
        title: "A Letter He Wrote",
        sight: "Violet, wound round the spear-haft where the black was, and no end to it",
        scene:
          "*Bai Zhan finds you on the gate wall at dusk with a sheet of cheap paper held flat between two fingers, the way he holds a map in wind.*\n\n" +
          "“Wrote something.” *He does not hand it over yet.* “First thing. Not practice words. A whole thing.”\n\n" +
          "*He gives it to you at last. The characters are large and careful, each one carved more than written, the brush pressed so hard it tore the paper twice.*\n\n" +
          "‘Ke. The food comes on time now. I was meant to die on a road and I did not. A man bought iron instead. I ride for him. I have a brother again. Not instead of you. As well. Road is long. Your brother, Bai Zhan.’\n\n" +
          "*You read it aloud, once, slowly. He nods at every line, as if checking wagons off a list.*\n\n" +
          "*When you look up, your Fate Sight looks with you. The black thread that wound his spear-haft, cut short a chapter on, is gone. In its place runs a thread of violet, plain and strong as a lead rope, and you cannot find its end.*\n\n" +
          "“Is it right?” *he asks.* “The words.”\n\n" +
          "“Every one.”\n\n" +
          "*He folds the paper into his breastplate, beside his brother’s.* “Then I’ll send it the frontier way. Burn it at a crossroads, on the road north.” *A pause.* “Come with me, Captain.”",
        options: [
          {
            tone: "noble",
            label: "Promise to ride north with him",
            prompt: "“Every mile of it. Your brother should hear that letter from both of us.”",
            reply: "“Hm.” A nod, and then, after a long while: “He’d have liked you. Talked too much, Ke. You’d have let him.”",
            thought: "Something came off my back tonight. Can’t name it. Don’t need to.",
          },
          {
            tone: "charm",
            label: "Tell him his brushwork could split a mountain",
            prompt: "“Your brushwork could split a mountain. I’ve seen ministers write with less conviction.”",
            reply: "“Pressed too hard. Tore it twice.” He almost smiles. “Spear habit.”",
            thought: "Wrote a letter. Me. Ke would laugh till he fell off his horse.",
          },
          {
            tone: "villain",
            label: "Hope the page that wrote him short chokes on it",
            prompt: "“Somewhere a page just lost its spearman. I hope it reads your letter and chokes.”",
            reply: "“Hope so.” He settles his spear across his knees. “Let it choke. I’m busy living.”",
            thought: "Borrowed time, paid off. Mine now. I know who I’m spending it on.",
          },
        ],
      },
    ],
  },

  /* ============================================================ Princess Feng Zhi · Fang Yi's rescued princess */
  {
    companionId: "fengzhi",
    start: "red",
    role: "Fang Yi",
    sight: "A red thread knotted at her wrist like a bride’s cord, its far end in Fang Yi’s fist",
    rumour: "“The master of Cloudpeak takes cities the way other men take tea. He drinks them dry and leaves the cup.”",
    steps: [
      {
        title: "Wet Roofs in the Lower Ward",
        sight: "Red still, but the knot at her wrist has loosened a single turn",
        scene:
          "*The morning after the Metropolis falls to Cloudpeak’s banner, a woman in a plain grey cloak walks the Lower Ward before the harbour bell. She walks like a princess anyway. Eight years of exile have not taught her otherwise.*\n\n" +
          "*The roofs are wet. Every one: tile, thatch, the lantern-makers’ oiled paper. Buckets stand in rows on the canal steps, and the water-carriers sleep beside them, paid.*\n\n" +
          "*You are on the last roof, looking down at her.* “Princess.”\n\n" +
          "*Feng Zhi does not pretend not to be one.* “Every war for this city has ended in the Lower Ward,” *she says.* “It burns, and someone young and shining carries children out of the smoke, and the city loves him for it. We have read the chronicles. It is always the Lower Ward.” *She looks along the dripping eaves.* “You wet them before you came for the spire.”\n\n" +
          "“Fire spreads. I didn’t care for the ending.”\n\n" +
          "“Villains burn wards,” *she says.* “That is rather what they are for.” *Her jade seal taps her lips, once.* “Whatever terms your banner sets on Us, the Lower Ward woke up this morning. We find We cannot make that fit.”\n\n" +
          "*She turns for the stair, then stops.* “We receive no one twice, Sovereign. We are considering an exception.”",
        options: [
          {
            tone: "noble",
            label: "Say no child owes anyone a legend",
            prompt: "“No child in this ward owes anyone a legend. Not him, and not me.”",
            reply: "“A sentiment. We do not tax sentiments.” A pause. “We may begin collecting them.”",
            thought: "He said it as if it were obvious. In my father’s court it would have been treason.",
          },
          {
            tone: "charm",
            label: "Invite her up onto the roof",
            prompt: "“The view’s better up here, Highness. And the tiles are wet; you couldn’t start a fire if you tried.”",
            reply: "“We do not climb roofs.” She looks at the ladder for exactly one breath too long. “Not in front of witnesses.”",
            thought: "I nearly climbed it. I. In this cloak.",
          },
          {
            tone: "villain",
            label: "Say ashes make for poor tax revenue",
            prompt: "“Ashes pay no tariffs. I prefer a city that can afford me.”",
            reply: "“Ah. Greed.” The corner of her mouth lifts. “That, at least, We understand. We almost believe you.”",
            thought: "He handed me a reason I would accept so I need not hear the real one. Clever. Kind. Unbearable.",
          },
        ],
      },
      {
        title: "The Appraiser’s Ledger",
        sight: "Red and fraying where it crosses her wrist, a weiqi string pulled thin",
        scene:
          "*When Fang Yi’s faction broke, his followers left their lodgings in a hurry, and Stewardess Ling’s clerks carried everything up the ninety-nine stairs. Among the debts and pawn tickets lay a small book bound in green cloth: the young master’s appraisals, written in the gold ink of his heavenly eye.*\n\n" +
          "*Feng Zhi has read it twice before she sends for you. She does not hand it over. She reads aloud.*\n\n" +
          "“A smith’s sword in a Harbour well: one windfall. The Lower Ward: kindling, for a rescue. The Princess: one city, given freely, on the fifteenth night of the first month.” *Her voice does not change.* “Stewardess Ling: one cup of blood on the spire stair, so that the rescue weighs something.”\n\n" +
          "*She closes the book.* “Ling followed me into exile when my own maids would not. She has served me eight years.” *Her knuckles are white on the green cloth.* “His eye did not invent this. It read a price that was already written.”\n\n" +
          "“It did,” *you say.* “On the fifteenth I’ll be on your stair. Ling pours the tea. Nobody bleeds for that boy’s entrance.”\n\n" +
          "*She opens the book again, to the last page.* “Your entry has one word. ‘Unappraisable.’” *A breath.* “I am beginning to see why Heaven dislikes you.”",
        options: [
          {
            tone: "noble",
            label: "Promise Ling will see the sixteenth morning",
            prompt: "“Ling will see the sixteenth morning, and every one after, and grow old scolding your guild-masters.”",
            reply: "“See that she does.” A pause, and then, very quietly: “I would like her to.”",
            thought: "He did not promise me anything. He promised her. That is worse. That is better.",
          },
          {
            tone: "charm",
            label: "Suggest framing it beside her brothers’ letters",
            prompt: "“Frame it beside your brothers’ letters. A collection of men who thought they knew your price.”",
            reply: "“Oh, that is petty.” Her eyes gleam. “It is decreed. Ling will hang it by supper.”",
            thought: "Three fools on one wall. I shall look at it every morning and feel enormously better.",
          },
          {
            tone: "villain",
            label: "Offer to collect from the boy for that price",
            prompt: "“He read a cup of Ling’s blood as his due. Let me collect something from him in return.”",
            reply: "“No.” Cool, immediate. “He is a lens, not an author. Find the hand that wrote the price, Sovereign, and We will lend you Our seal.”",
            thought: "He offered me revenge and took my refusal without argument. I have met very few men who could.",
          },
        ],
      },
      {
        title: "Judged Before Noon",
        sight: "The red is pulled tight to breaking, and she is the one pulling",
        scene:
          "*Every dispute in the Metropolis is judged by noon. Today the First Harbour Court is packed to the rafters, because the claimant is Fang Yi.*\n\n" +
          "*He stands before the bench in his best green robe, holding whatever luck he has left, or whatever the Script has lent him for the morning, like a writ.* “I don’t claim the city,” *he says, earnest as a temple bell.* “I claim what Heaven showed me. My eye has never been wrong. The Princess and I are fated. Everyone in this room has heard the tale.”\n\n" +
          "*Three judges look at the Princess. The guild-masters look at you, seated among the petitioners with your hands in your sleeves.*\n\n" +
          "*Feng Zhi sits the bench herself.* “The court has heard. The claimant mistakes a prophecy for a contract. A contract requires two signatures.” *She lets the silence count to three.* “We were never asked.”\n\n" +
          "*Fang Yi’s eyes flare gold. He turns them on you, to appraise the man standing where his rescue should have been, and the gold gutters and finds nothing to price. Someone at the back laughs.*\n\n" +
          "“Judgment,” *says Feng Zhi, and for the whole court to hear, it is ‘I’.* “I am not fated. I choose, and I have chosen the other side of the board.” *Her seal comes down.* “Dismissed. It is not yet noon. Next petition.”",
        options: [
          {
            tone: "noble",
            label: "Tell Fang Yi there’s no shame in losing to her",
            prompt: "“No shame in it, young master. Every guild in this city has lost to her before lunch.”",
            reply: "“Do not console the claimant, Sovereign. It encourages appeals.” Her lips twitch. “Though it was graciously done.”",
            thought: "I took the boy’s pride; he handed back his dignity on the way out. We make a frightening court.",
          },
          {
            tone: "charm",
            label: "Ask whether you’re on the docket next",
            prompt: "“Am I on the docket, Highness? I’d hate to be judged after noon.”",
            reply: "“You are a standing case.” She does not look up from the next petition. “We intend to hear it in chambers. At length.”",
            thought: "I said that in open court. The scribes wrote it down. Let them.",
          },
          {
            tone: "villain",
            label: "Invite the boy to look at you a little longer",
            prompt: "“Look again, young master. Take your time. Tell the court what you see.”",
            reply: "“He sees nothing,” Feng Zhi says into the hush. “Nor does Heaven. We find We prefer the company of a man nobody can price.”",
            thought: "The whole court watched a lucky boy fail to read him. They will be telling it for a decade. Excellent.",
          },
        ],
      },
      {
        title: "A Colour No One Decreed",
        sight: "Violet at her wrist, bright as a seal-ribbon, knotted to no one’s hand",
        scene:
          "*The judges have gone and the harbour bell has stopped ringing. Feng Zhi has not lit the lamps. She sits at the weiqi board, alone with you and the star maps, turning her bare wrist in the starlight.*\n\n" +
          "“It fell,” *she says.* “I felt it go, like a hairpin coming loose.” *She does not look up.* “You told me what was there. Tell me what is there now. We would prefer it in writing, but We will accept it said.”\n\n" +
          "*You look. Where the red silk hung there is a thread still, finer than any Script spins, and it has taken a colour of its own: violet, the shade of the sky over the harbour a breath before the stars come out. The same as yours. It runs down no stair to anyone. It leans toward you, and nothing drew it there.*\n\n" +
          "“Violet,” *you say.* “No one decreed it. No one can revoke it.”\n\n" +
          "*She lets the silence lie like a stone placed on the board. Then she sets her jade seal in the centre of the empty board, neither black nor white.*\n\n" +
          "“My father exiled me. Heaven wrote me a rescue.” *Her voice drops, all the way to ‘I’.* “This is the first thing in my life that nobody else decided.”\n\n" +
          "*She rises and stops a breath from you, and this time no one knocks. Still she does not close the distance.* “Not tonight,” *she murmurs.* “Let me savour owning something no one can take.”",
        options: [
          {
            tone: "intimate",
            label: "Take her hand, and let her decide the rest",
            prompt: "“Then savour it. I’ll be here when you’ve finished deciding.”",
            reply: "“You always are.” She laces her fingers through yours and does not let go. “It is a terrible habit. Keep it.”",
            thought: "He waited. A man who could take a city waited on my word. I shall be insufferable about it.",
          },
          {
            tone: "noble",
            label: "Tell her the city chose her too",
            prompt: "“Your city rang that bell for you, not for me. They chose you back, Feng Zhi.”",
            reply: "“Bookkeeping.” Her voice catches on the word. “Very well. Sentiment. Do not tell Linyu.”",
            thought: "He used my name. Plain. No one has dared since I was nineteen.",
          },
          {
            tone: "charm",
            label: "Offer to play her for the first move",
            prompt: "“Shall we play for it, Highness? The loser decides when the first move is made.”",
            reply: "“You would lose on purpose.” Her eyes narrow. “We know you. We will play anyway.”",
            thought: "I want to lose. I want to win. For once I do not mind which.",
          },
        ],
      },
    ],
  },

  /* ============================================================ Yao Ling · the heart for Mu Qingyang's cauldron */
  {
    companionId: "yaoling",
    start: "red",
    role: "Mu Qingyang’s cauldron",
    sight: "A red thread from her heart into the mouth of Mu Qingyang’s cauldron, humming",
    rumour: "“The Sanctuary elders say Cloudpeak’s master boils herb spirits alive. Mm-hm. Saves the hearts for last.”",
    steps: [
      {
        title: "Cold Cauldrons",
        sight: "Red still, but the hum along it has faltered, like a bee out of season",
        scene:
          "*Yao Ling has waited three nights for the Nine-Tripod Alchemy Hall to stand empty. She slips in barefoot after midnight with a candle, because three hundred years have taught her one thing about humans: if a man owns cauldrons, sooner or later he looks at you over the rim of one.*\n\n" +
          "*She lays her palm on each tripod in turn. Bronze. Iron. A pot-bellied clay one somebody has painted with a smiling frog. Cold. Cold. Cold. Not one of them hums.*\n\n" +
          "*Then she finds the ingredients ledger and reads it by candlelight, her nose almost on the page. Spirit grass, terrace-grown. Ginseng, bought at the Border Market, receipts pinned. And at the top of the first page, in your hand, underlined twice: no spirit herbs. They’re people.*\n\n" +
          "*You find her there at dawn, asleep against the frog cauldron, the ledger open on her knees.*\n\n" +
          "“Sunlight.” *She blinks up at you, leaves rustling.* “The elders in the Sanctuary say you boil herb spirits alive and save the hearts for last.” *She taps the underlined words.* “You wrote this before I ever climbed your wall. Before you knew me.”\n\n" +
          "*Her voice goes very small and very old.* “Why?”",
        options: [
          {
            tone: "noble",
            label: "Say it was true before you met her",
            prompt: "“Because it was true before I met you. Meeting you only made me underline it.”",
            reply: "“Twice,” she says. “You underlined it twice. Mm-hm. I counted.”",
            thought: "He wrote me down as a person before he ever saw my face. I want to plant that sentence.",
          },
          {
            tone: "charm",
            label: "Confess that you painted the frog",
            prompt: "“Also, I painted the frog. It seemed fair to give the cauldrons a face, so nobody forgets they’re only pots.”",
            reply: "She laughs until she hiccups. “That’s terrible! I love it. The frog. I love the frog.”",
            thought: "Only pots. He calls them only pots. Oh, I could hug the whole hall.",
          },
          {
            tone: "villain",
            label: "Call a cauldron that eats people a waste",
            prompt: "“A cauldron that eats people makes one pill and a great many enemies. I prefer to keep my herbalists, and my friends.”",
            reply: "“That’s a very greedy reason.” Her eyes narrow, delighted. “I don’t believe it at all.”",
            thought: "He made himself sound wicked so I wouldn’t cry. It didn’t work. I cried a bit.",
          },
        ],
      },
      {
        title: "The Plaque Carved Early",
        sight: "Red and fraying, the hum along it gone ragged as wind through dry leaves",
        scene:
          "*After the contest, while the judges argue over the slag, Yao Ling wanders behind the hall at Cinnabar Pill Valley and finds the carvers’ shed. The winner’s plaque is already finished, lacquered and drying.*\n\n" +
          "*She reads it to you aloud, a finger under every character.*\n\n" +
          "“Mu Qingyang, Alchemy Sovereign of the Era, who refined the Nine-Leaf Pill from the heart of the fairy who loved him. She gave it gladly. It was the most beautiful sacrifice of the age.” *Her finger stops.* “The lacquer’s a week old, Sunlight. They carved me dead a week ago.”\n\n" +
          "*Her leaves have gone the brown of old tea. She sits down on a stack of blank plaques.*\n\n" +
          "“I know what the Nine-Leaf Pill does. I’ve watched three hundred years of alchemists dream about it.” *She looks up.* “It smooths a Golden Core. Makes it flawless. No Correction can crack it.” *A long, unsunny pause.* “You’re close to yours. I can smell it on you. You knew what my heart would do for you, and you never once asked.”\n\n" +
          "“I’d rather crack,” *you say.*\n\n" +
          "*She is quiet so long that a sprout pushes up between the floorboards at her feet.* “Then I think,” *she says carefully,* “the plaque is wrong about who loved whom.”",
        options: [
          {
            tone: "noble",
            label: "Promise her a garden gate, not a plaque",
            prompt: "“The only thing anyone carves about you will be on a garden gate, and it’ll say ‘Keep off the sprouts’.”",
            reply: "“Mm-hm! And ‘Shoes optional’.” She sniffles, then grins. “Gu Wen will hate it.”",
            thought: "A gate instead of a plaque. Alive instead of beautiful. Yes, please.",
          },
          {
            tone: "charm",
            label: "Borrow a chisel and correct the plaque",
            prompt: "“Lend me a chisel. ‘Yao Ling, who beat them all with a clay pot and giggled.’ There. Accurate.”",
            reply: "“Put the hiccups in. The hiccups are important.” She hands you the chisel in both hands, solemn as a rite.",
            thought: "He’d deface a whole valley’s honour roll for me. I want to watch.",
          },
          {
            tone: "intimate",
            label: "Brush the browned leaf from her hair",
            prompt: "“Hold still. You’ve gone brown at the tips.”",
            reply: "“It goes green again when someone’s gentle with it.” Her ears go pink. “It’s, um. It’s going green, Sunlight.”",
            thought: "His fingers in my hair, and every leaf on me turned toward them like he was the sun. Oh no.",
          },
        ],
      },
      {
        title: "A Proposal With a Pot",
        sight: "The red is torn, and the loose end curls toward you like a tendril seeking light",
        scene:
          "*Mu Qingyang comes to the Grand Mountain Gate at noon with four Bamboo Sanctuary elders, a crowd of curious disciples behind them, and his cauldron on his back, whatever hum it has left humming hopefully.*\n\n" +
          "“Miss Yao Ling.” *He bows, handsome and sincere, the way heroes are written.* “You wilted the moment Heaven struck this mountain. The elders agree: your root belongs in Sanctuary soil, beside me. Heaven made us for each other. Come home, and I will keep you safe.”\n\n" +
          "*The elders nod. The cauldron hums. Yao Ling, barefoot on the gate stones, a few leaves still brown at the tips, looks at it the way one looks at a dog that has bitten you once.*\n\n" +
          "*She walks up to it, lays her palm flat on the bronze, and says, kindly:* “No.”\n\n" +
          "*It goes silent. Every disciple on the wall hears it stop.*\n\n" +
          "“I’ve watched humans for three hundred years,” *she tells Mu Qingyang,* “and you’re the first who ever proposed with a cooking pot.” *She steps back to your side and takes your hand where everyone can see.* “He held my stem when Heaven pulled. You wanted to keep me safe in something with a lid.”\n\n" +
          "*Mu Qingyang looks at you. You offer him tea. He does not take it.*",
        options: [
          {
            tone: "noble",
            label: "Tell the elders the Sanctuary may always visit",
            prompt: "“She isn’t Sanctuary property, elders. But she’s your neighbour, and our gate is open to you.”",
            reply: "“See? Manners,” she tells the elders. “You could learn some. You’ve had longer than him. Well. Probably.”",
            thought: "He gave them a door instead of a fight. I love him. Oh. I said that inside my head. Mm-hm.",
          },
          {
            tone: "charm",
            label: "Ask whether the cauldron would like tea as well",
            prompt: "“Your cauldron looks thirsty, young master. Shall I have it filled?”",
            reply: "She claps both hands over her mouth and fails completely not to laugh. “Sunlight, don’t, it’ll cry.”",
            thought: "The whole Gate laughed and nobody got hurt. That’s his magic. Not the frightening kind.",
          },
          {
            tone: "intimate",
            label: "Keep hold of her hand after they’ve gone",
            prompt: "“They’ve gone. You can let go now, if you like.”",
            reply: "“I don’t like.” She laces her fingers tighter. “Roots don’t let go once they’ve decided, Sunlight. You should have read the warning on the seed packet.”",
            thought: "I chose. Out loud. In front of the elders. My leaves are still shaking.",
          },
        ],
      },
      {
        title: "A Colour Nobody Planted",
        sight: "Violet, running down into Cloudpeak’s soil and up again into your hand",
        scene:
          "*The grove is a week old. At dusk the young lingzhi glow faintly in a ring around the heartwood sapling, and Yao Ling sits cross-legged among them, mud to her elbows, listening to a flute drift down from the Scripture Tower.*\n\n" +
          "“Sunlight.” *She pats the moss beside her.* “Sometimes you look at me as if I’ve got something stuck to me. Shen Lian says it’s your eyes. Old roots. What do you see?”\n\n" +
          "*So you tell her. A red thread from her heart into the mouth of a hungry cauldron, humming. Faltering in the alchemy hall. Torn at the Gate.*\n\n" +
          "“And now?”\n\n" +
          "*You look. The red is gone, every last fibre. What runs from her heart now runs down into the soil of the grove, through the roots of the mountain, and up again, and it is violet, the colour of a flower no gardener planted. It is the colour of your own.*\n\n" +
          "“Violet,” *you say.* “Nobody wrote it. You grew it.”\n\n" +
          "*Yao Ling looks down at her own chest, then at the sapling, then at you, and her eyes fill.* “Three hundred years of being picked,” *she whispers,* “and I grew something nobody can pick.”\n\n" +
          "*She leans in, very close, smelling of rain, and the lingzhi around you begin to open. Then she stops and laughs, pink to the ears.* “Not yet. They’re too young to watch.”",
        options: [
          {
            tone: "intimate",
            label: "Tell her you’ll wait for the grove to grow up",
            prompt: "“Then I’ll wait until they’re old enough. I’m very patient, for a man with old roots.”",
            reply: "“Not that patient, I hope.” She grins. “Some lingzhi only bloom at night, you know. I’ve been reading.”",
            thought: "Violet. My own colour. I’m going to tell every sprout in the grove. Twice.",
          },
          {
            tone: "noble",
            label: "Promise the mountain will keep her",
            prompt: "“This mountain will keep you as long as it stands. And I’ll keep the mountain standing.”",
            reply: "“Mm-hm. I know.” She leans her head on your shoulder. “I chose it because of that. And because of you. Mostly you.”",
            thought: "No cauldron, no plaque, no lid. Just a mountain, and a man who held on.",
          },
          {
            tone: "charm",
            label: "Wonder aloud who the flute is playing for",
            prompt: "“That flute has played for this grove every night this week. Very devoted to the bamboo, isn’t she?”",
            reply: "“It’s very well-watered bamboo,” she says, too quickly, leaves rustling. “Why are you smiling? Stop smiling, Sunlight.”",
            thought: "The flute played a wrong note when I laughed. It always does that. I’ve never wondered why. I’m wondering now.",
          },
        ],
      },
    ],
  },

  /* ============================================================ Xiu Yin · the bride who holds Mu Qingyang's wall */
  {
    companionId: "xiuyin",
    start: "red",
    role: "Mu Qingyang",
    sight: "A red thread ruled like an array line, ending in a wall she is written to die in",
    rumour: "“The Alliance says Cloudpeak’s master rewrites minds with demonic arrays. They said that of Teacher, too.”",
    steps: [
      {
        title: "A Door in the Wall",
        sight: "Red still, but one stroke of it has blurred, as if the ink were damp",
        scene:
          "*Xiu Yin has spent four nights mapping Cloudpeak’s defences, because that is what one does in a demon’s house. She brings the survey to you rolled tight, and unrolls it across your desk without asking.*\n\n" +
          "“Your Grand Mountain Gate array.” *Her finger traces it.* “Eleven layers. Elegant. Wasteful in two places; I’ve marked them.” *Her finger stops.* “And here. The western path. There is a gap in every layer, the width of a cart. It isn’t a flaw. It’s drawn. Someone drew a hole in his own wall.”\n\n" +
          "“Mm,” *you say, borrowing her habit.*\n\n" +
          "*She ignores that, pink.* “Anyone can come through it. Bandits. Assassins. The Alliance.”\n\n" +
          "“Anyone on foot with nothing in their hands,” *you say.* “The array closes on a drawn blade. I’ve seen what happens to people left outside a shut gate. Once was enough.”\n\n" +
          "*Xiu Yin is silent a long moment. Below the window, families from the border villages are coming up the western path with their bundles, unchallenged.*\n\n" +
          "“The Alliance says you rewrite minds with demonic arrays,” *she says at last, very quietly.* “They said that of Teacher, too.” *She rolls up the survey.* “Demons build walls. You built a door. …Mm. I need to redraw several assumptions.”",
        options: [
          {
            tone: "noble",
            label: "Say a sect that can’t shelter the weak is a fortress",
            prompt: "“A sect that can’t take in the weak doesn’t need walls. It needs a shorter name: fortress.”",
            reply: "“A fortress.” She considers it, head tilted. “Yes. Mu Qingyang is building one. …I see the difference now.”",
            thought: "He drew mercy into a defence array, and it still holds. Teacher said that couldn’t be done.",
          },
          {
            tone: "charm",
            label: "Ask her to find the rest of your flaws",
            prompt: "“You found two wasteful places in four nights. Stay a month and I’ll have no flaws left.”",
            reply: "“You’ll have several,” she says. “I’ll… keep a list. For accuracy.”",
            thought: "A list of his flaws. I’ve started it already. It’s very short. It’s very long.",
          },
          {
            tone: "villain",
            label: "Admit the door is also an excellent trap",
            prompt: "“It’s also the only way in I can see from my window. Those who come through unarmed are guests. The others get an education.”",
            reply: "“…Mm. Both, then.” A very small, approving nod. “Mercy with a sharp edge. Efficient.”",
            thought: "Kind and cunning in the same line. It shouldn’t scan. It does.",
          },
        ],
      },
      {
        title: "The Verdict, Parsed",
        sight: "Red and fraying, the line bent crooked where her teacher’s death was written in",
        scene:
          "*It is past midnight in the Scripture Tower. Xiu Yin sent for you with a note that said only ‘Please’, which from her is a scream.*\n\n" +
          "*On her desk lie two papers: the tribunal’s verdict on Song Heng, copied in her hand three years ago, and her teacher’s grammar, his key to the sentences hidden in the oldest arrays. She has laid one over the other.*\n\n" +
          "“I never thought to read the verdict with his key,” *she says.* “It’s a court document, not an array.” *Her voice is perfectly level.* “It parses.”\n\n" +
          "*She reads it to you line by line, the way he taught her.*\n\n" +
          "“The old man dies, so the girl grieves. The girl grieves, so she shuts herself away. She shuts herself away, so the young master will find her, and she will build his wall, and die in it, and he will weep.” *She sets the papers down.* “He didn’t die for reading the Script. He died to make me useful.”\n\n" +
          "*Her hands begin to shake. She folds them.*\n\n" +
          "“And you,” *she says.* “Mu Qingyang wanted his wall. A peace with his sect would have been cheap, and you could have told me to build it whole. You let me leave a line out.” *A breath.* “No one has ever declined to spend me before.”",
        options: [
          {
            tone: "noble",
            label: "Tell her his death bought nothing it was meant to",
            prompt: "“Then his death bought nothing it was written to. You didn’t die in that wall. His sentence never closed.”",
            reply: "“…It never closed.” She touches the last line with a fingertip, almost tenderly. “He hated an unfinished sentence. I think he’d forgive this one.”",
            thought: "Teacher’s death has a typo in it now. Mine. I’ll guard it with my unwritten life.",
          },
          {
            tone: "charm",
            label: "Stay, and ask her to teach you the grammar",
            prompt: "“I’m not going anywhere. Explain the grammar again, slowly. I’m a terrible student.”",
            reply: "“You are,” she says, and her voice almost steadies. “Your seventh was appalling. …Sit closer. The diagram is small.”",
            thought: "He stayed until the candle died. I taught him nothing. He learned everything.",
          },
          {
            tone: "villain",
            label: "Ask for the names of those who signed it",
            prompt: "“Whoever wrote that verdict down for the Script has names. Give me them, and they’ll learn what an unwritten man does.”",
            reply: "“Later.” Her eyes are very bright and very cold. “First I want his name cleared, in the open. Then you may have the rest, Sovereign.”",
            thought: "I’ve never wanted anyone punished before. I’m learning. He is a terrible influence. Good.",
          },
        ],
      },
      {
        title: "The Missing Line, Lit",
        sight: "The red is torn through, and the frayed end bends toward your own line",
        scene:
          "*Mu Qingyang dedicates his new sect’s great array at dawn, before Alliance envoys, forty disciples and a dedication stone with two names carved on it: his, and hers.*\n\n" +
          "“The wall Miss Xiu Yin designed will stand ten thousand years,” *he tells the envoys, whatever luck he has left glowing faintly in his smile.* “Heaven paired our names in its lines. Today I ask her, before you all, to stand inside it with me, as my wife.”\n\n" +
          "*Every head turns to the slight woman in misty green at the edge of the crowd, standing beside you.*\n\n" +
          "*Xiu Yin raises her flute and plays one note.*\n\n" +
          "*Across the whole vast array a single line lights silver, plain as a crack in ice, and every envoy sees it: the one line that isn’t there. Then she lowers the flute, the light fades, and the wall stands exactly as strong as before.*\n\n" +
          "“It will hold against anything,” *she says, clearly, to all of them,* “except me. I’m leaving it standing. It’s a gift.” *She walks to the dedication stone and, with a chisel she brought for the purpose, scores one stroke through her own name.* “The bride doesn’t come with it.”\n\n" +
          "*Then she comes back to your side and falls silent, scarlet to the ears.*\n\n" +
          "*Mu Qingyang looks at the stone, then at you. You incline your head politely, as one does to a host.*",
        options: [
          {
            tone: "noble",
            label: "Thank Mu Qingyang for his hospitality",
            prompt: "“Thank you for the dedication, young master. It’s a fine wall. Look after it.”",
            reply: "Very quietly: “He will. He has to. …Mm. He’ll check that line every night now, too.”",
            thought: "Two of us checking one line every night. Only one of us is afraid of it.",
          },
          {
            tone: "charm",
            label: "Tease her about speaking in public",
            prompt: "“Four sentences in front of forty strangers. I’m almost jealous of them.”",
            reply: "“Five,” she whispers. “I counted. Please don’t make me say a sixth until tomorrow.”",
            thought: "I spoke in public. He listened as if it were music. I may never recover.",
          },
          {
            tone: "intimate",
            label: "Take the chisel from her shaking fingers",
            prompt: "“Give me that before you engrave an envoy. You were magnificent.”",
            reply: "She surrenders the chisel and keeps your fingers instead. “Magnificent… adequate. I mean. …No. I mean magnificent.”",
            thought: "I corrected myself the right way round for once. Because it was true.",
          },
        ],
      },
      {
        title: "Two Free Lines",
        sight: "Violet, a line no brush drew, running beside yours through every array",
        scene:
          "*Her teacher’s name is carved over the Scripture Tower door now, and Xiu Yin has at last done the thing she has avoided for three years: drawn her own fate.*\n\n" +
          "*She calls you up to see it. Nine formations lie across the floor, as they did for you on the day she came down from the Mist Pavilion. In every one, the line for Xiu Yin was laid in good cinnabar ink.*\n\n" +
          "*In every one, it has come out blank.*\n\n" +
          "“I checked the ink,” *she says.* “I checked the brush. I checked myself.” *She kneels among the diagrams, quite still.* “It used to run straight to his wall. Now it’s… like yours. Nothing on it at all.”\n\n" +
          "“Not nothing,” *you say.* “Look with me.”\n\n" +
          "*Your Fate Sight shows what her arrays cannot. The red is gone. In its place runs a thread of violet, the colour of a line no Script ever inked, and it lies beside your own through all nine formations, never crossing it, never quite apart.*\n\n" +
          "“In my sight it isn’t blank,” *you tell her.* “It’s violet. That is what a free line looks like.”\n\n" +
          "*Xiu Yin looks at the floor for a long, long time. Then she reaches for your sleeve without seeming to notice she has done it.*\n\n" +
          "“…Mm,” *she says.* “Then I’ll need a new grammar. Starting tonight.” *She does not let go, and neither of you looks at the door.*",
        options: [
          {
            tone: "intimate",
            label: "Stay while she begins the new grammar",
            prompt: "“Then begin it here. I’ll sit where you can see me, as I did at the hearing.”",
            reply: "“…Closer than that,” she says, not looking up. “The diagram is small. It is always small.”",
            thought: "Two free lines on one floor. The array is technically unbalanced. I don’t care. I’ve never not cared before.",
          },
          {
            tone: "noble",
            label: "Tell her Song Heng would be proud",
            prompt: "“He found the grammar. You found the exception. He’d have shouted it from the tower.”",
            reply: "“He would. He was very loud, for a scholar.” Her smile shakes, and holds. “I’ll shout it for him. Quietly. Mm.”",
            thought: "Teacher, I found where the book ends. It ends with me choosing.",
          },
          {
            tone: "charm",
            label: "Ask if the margin has room for a third line",
            prompt: "“Nine arrays and two free lines. Is there room in the margin for a third? A green one, perhaps?”",
            reply: "She goes scarlet to the collar. “That is… a balancing question. Very technical. …Yes. Possibly. Don’t tell her.”",
            thought: "He remembered the margin. He isn’t even jealous. I don’t understand him. I don’t need to.",
          },
        ],
      },
    ],
  },
];
