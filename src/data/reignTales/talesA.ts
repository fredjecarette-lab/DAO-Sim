// Tales of the Reign, part A (see ./types.ts): small stories of the court, two or three of its people at a time, turned by
// your answers. Real history kept from the companions' own files: the marching songs and the greens (Han Feng), “Did you
// ask any?” (Xie Wuyou), the lamp in the window and the unsigned tea (Su Qingxue), stolen hums (Ming Yue), the brush and
// the buttons (Bai Zhan), the burnt supper dreamed of for years (Yun Xi). Before chapter 10 nobody says how old you are.
import type { ReignTale } from "./types";

export const REIGN_TALES_A: ReignTale[] = [
  /* ---------------------------------------------------------------- Lin Yue, Han Feng, Su Tang: greens and bones */
  {
    id: "rt_broth",
    title: "The Broth Mutiny",
    place: { art: "halls/spirit_kitchen_3", name: "The Spirit Kitchen" },
    cast: ["linyue", "hanfeng", "sutang"],
    hook: "Han Feng is on greens, and the kitchen is at war",
    parts: [
      {
        title: "A Line of Flour",
        pages: [
          `You can hear the shouting from two courtyards away. A line of flour has been poured down the middle of the kitchen floor. On the stove side stand six cooks and a sign that says BONES. On the pantry side stand four cooks, a wall of cabbages and Lin Yue, holding a wooden spoon as if somebody had handed her a sword and left.\n\n“It’s only forty days, Senior Brother! No meat, no wine, nothing fried. I pressed his liver and it pressed back.” Between the armies, on an upturned bucket, sits the patient. Han Feng has a bowl of spinach on his knee and the face of a man attending his own funeral. “Morning, kid. I’ve surrendered. It’s this lot who won’t.”`,
          `The flour is Su Tang’s work, and so is the sign. She stands on the stove side with her sleeves rolled up, not looking at her best friend, which you have never seen before. “You can’t put a man like that on cabbage, Sect Master! He’ll go out like a lamp! The cooks made him marrow broth, eight hours on the bone, and she threw it away!”\n\n“I gave it to the dogs,” says Lin Yue, scarlet. “The dogs cried,” says Su Tang. Nobody in the kitchen has ever heard either of them raise her voice to the other, and a cook puts down his ladle very softly.`,
          `Things have got out of hand since then. A rib was found inside a hollow radish. A flask came in under a hat. Lin Yue has begun searching the laundry.\n\nAnd every night, however well she locks up, the marrow pot on the back stove is emptied to the bottom, and every morning Han Feng is yawning. “Wasn’t me,” he tells the spinach. He says it badly. You have seen this man bluff generals, and that is not how he does it.`,
        ],
        ask: "Lin Yue and Su Tang turn to you, for the first time that day in perfect step. “Tell her!”",
        answers: [
          {
            label: "“I’ll guard the pot myself tonight.”",
            tone: "neutral",
            reply:
              "By supper there are odds. Su Tang is taking bets on whether the Sovereign will be found asleep with a chicken leg in his fist, and Lin Yue has brought you a blanket, a cushion and a list headed ‘Signs of Temptation’.\n\nHan Feng ought to find this funny. Instead he asks, looking at his boots, which door you mean to sit by.\n\nBoth, you tell him. He nods several times and finishes his spinach without a word, down to the stalks.",
          },
          {
            label: "“The healer’s word stands. Truce, now.”",
            tone: "righteous",
            warms: "linyue",
            reply:
              "You rub out the flour with your boot and give them each an end of the broom. Su Tang sweeps her half. “Forty days, then. As the lady says.” And she bows, properly, from the waist, the way a maid bows in a great house.\n\nLin Yue has won, and looks as if she had been slapped. “Don’t do that, Tang.” “Do what, Miss Lin?” Behind them the six cooks take down their sign with great dignity, and put it somewhere they can find it again.",
          },
          {
            label: "Take every lock off the larder",
            tone: "demon",
            warms: "sutang",
            reply:
              "You unhook the padlocks one after another and drop them in the dishwater. If a man means to break his word under your roof, you tell them, he can do it standing up, through the front door, with the lamps lit.\n\nThe Bones cheer, until it dawns on them that this was not a victory. “May I leave a note on the pot, at least?” asks Lin Yue. The note says: ‘Please don’t. I would like you to be old.’ Han Feng reads it twice, and scratches his jaw.",
          },
        ],
      },
      {
        title: "The Second Bell",
        pages: [
          {
            by: 0,
            say: [
              "You sit in the dark between two doors with the blanket on your knees. At the second bell neither of them opens. The larder window does. It was built for cats, and Han Feng gets through it as far as the belt.\n\n“Evening, kid,” he says, upside down, after thinking about it. “Give us a pull, would you?” From behind the flour bins come two separate gasps. Lin Yue and Su Tang, it turns out, have each been hiding there for an hour, and neither had noticed the other.",
              "The truce lasts until the second bell. That is when you come down to the dark kitchen and find Lin Yue and Su Tang sitting on the same sack of rice, back to back, arms folded. Each came to catch the thief before the other could. “She started it,” whispers Su Tang. “I did not,” whispers Lin Yue.\n\nThen the latch lifts, and an enormous man comes in on tiptoe with his boots in his hand.",
              "There being no locks left to pick, the thief walks in by the door at the second bell. You are in the corner with your lamp turned low, and Lin Yue and Su Tang are under the same table, not speaking.\n\nHan Feng lights a candle. He reads the note on the pot again, moving his lips, then folds it small and puts it away inside his coat. Then he picks up the pot.",
            ],
          },
          `He doesn’t drink it. He carries it straight out across the yard, and the three of you follow, treading on one another’s heels, to the junior dormitory, where eleven bowls of boiled greens stand covered for the morning. Han Feng ladles broth into every one of them.\n\nThen, with fingers like tent pegs, he picks out each scrap of meat that shows. “They swore an oath,” he says without turning round. “The night I went on the greens. All eleven, hand on heart. ‘We’ll eat what you eat, Senior, till you’re well.’ And they’re growing, and they’re running laps on cabbage, and the little one went down like a sack on Tuesday. I told ’em to stop. They said soldiers don’t.”`,
          `Lin Yue looks into a bowl, and then up at him. “And you haven’t had any? Not one mouthful?” “It smells wonderful, lass. Hell of a thing to do to a man.” “But you’re so tired. I thought it was the broth. If it isn’t the broth, then you’re not sleeping.”\n\nHe wipes the ladle for a good deal longer than it needs. “Twenty years I’ve had a cup to send me off. It’s not the thirst. It’s just that the nights are a fair bit longer than I remembered.” Su Tang, who has an answer for everything, takes off her apron, looks at it, and puts it on again.`,
        ],
        ask: "“So that’s me caught,” says Han Feng. “What’ll it be, kid? Only the pups can’t know. They’d be that ashamed.”",
        answers: [
          {
            label: "“I’m on greens too, from tomorrow.”",
            tone: "demon",
            warms: "hanfeng",
            reply:
              "An oath good enough for eleven juniors, you tell him, is good enough for the man whose roof they sleep under. And if the Sovereign’s own bowl should happen to need a proper stock in it, no one will ask why all the greens on the mountain have begun to taste of something.\n\nHan Feng opens his mouth, shuts it, and holds out the ladle to you, handle first, as an officer hands over a sword. “You’ll hate it, kid.” “Oh, he will,” says Su Tang, delighted.",
          },
          {
            label: "“Keep stirring. We’ll carry the bowls.”",
            tone: "righteous",
            warms: "linyue",
            reply:
              "Nobody makes a speech. Lin Yue takes four bowls, Su Tang takes four, and you take the last three and discover that it is harder than it looks.\n\nHalfway across the dormitory, in the dark, between the rows of snoring juniors, Lin Yue whispers that she is sorry about the drain.\n\nSu Tang whispers that it was the dogs, not the drain. “I shouted at you.” “You were rotten at it, Little Mushroom. I’ll teach you.” Han Feng, behind them, breathes out through his nose like a horse in a warm stable.",
          },
          {
            label: "“You’re a terrible thief. Hire a good one.”",
            tone: "neutral",
            warms: "sutang",
            reply:
              "All of you look at Su Tang, who lays a hand on her heart. “Me? Sect Master! ...I’ll need a map of the drains, two buckets with false bottoms and somebody nobody would ever suspect.” Her eye travels slowly round the room and comes to rest upon the gentlest face in it.\n\n“No,” says Lin Yue. “Oh, no. I go red!” “You go red at everything. It’s perfect. They’ll never know which time’s the real one.” They have been speaking for a full minute before either of them notices.",
          },
        ],
      },
      {
        title: "The Fortieth Day",
        pages: [
          {
            by: 1,
            say: [
              "A Sovereign on boiled greens does alarming things to a mountain. The elders follow your example, weeping quietly. The Bones, in disgrace and out of pure despair, invent new ways of cooking cabbage, and the seventh is so good that people begin to steal it.\n\nAnd at the second bell, every night, you and Han Feng stand over the back stove together, stirring a stock which officially does not exist, and he tells you about winters on the north wall.",
              "For thirty nights the four of you do the round. You learn to walk with three bowls and no light. Su Tang learns which floorboard is a sneak, and Lin Yue learns to stir with her left hand while taking Han Feng’s pulse with her right.\n\nRound about the twelfth night you notice that he has stopped coming for the pot and started coming for the company. He brings a stool. By the twentieth he has brought four.",
              "Su Tang’s smuggling ring runs like the imperial post. The broth travels in a bell, in a hollow broom and once, at great risk, in an elder’s hat. Its best liar, to her own horror, is Lin Yue, who has only to blush and say that it’s medicine.\n\nAt the second bell the four of you meet behind the woodpile to go over the night’s takings. Han Feng brings peanuts. He has not yawned in a fortnight.",
            ],
          },
          `On the fortieth day, before the entire kitchen, Lin Yue presses her fingers under Han Feng’s ribs, and her face comes up shining. “It’s soft! It’s a liver!” The Bones and the Greens fall on one another’s necks. A pot of marrow broth is carried in like a bride, and the eleven juniors, released from their oath, lift their spoons.\n\nThe smallest tastes hers. She frowns. She tastes it again. “It’s the same as the greens,” she says, and the kitchen goes dreadfully quiet. She looks at the bowl, and at Han Feng, and at the bowl. She is nine, and nobody’s fool. “They were very good greens,” she informs the others, sternly, and goes on eating.`,
          `Han Feng gets something in his eye, and it takes him a while to find it. His own broth sits in front of him with the marrow winking in it.\n\n“Funny thing, kid,” he says, low, so that it goes no further than the four of you. “Forty days I’ve thought of nothing but this bowl. And I sat down just now, and do you know what I thought? I thought, that’s it, then. Tonight there’ll be nothing to get up for.” Lin Yue’s hand is on Su Tang’s sleeve. Su Tang has not said anything for nearly a minute.`,
        ],
        ask: "Three faces turn to you over the steam. The second bell is nine hours off.",
        answers: [
          {
            label: "“That pot stays on. For anyone awake.”",
            tone: "righteous",
            reply:
              "You tell the cooks that the back stove is not to go out again. There will be a pot on it at the second bell, and a lamp, and stools, and nobody who comes in is to be asked why.\n\nThe first night it is only the four of you. The second night there’s a guard with a letter he can’t answer. By the end of the week there are nine, and Han Feng is ladling, and hardly anyone says a word.\n\nHe goes up to bed at the third bell. He sleeps, Lin Yue reports, like a felled ox.",
            warms: "hanfeng",
          },
          {
            label: "“Pour the flour again. Best cook wins.”",
            tone: "neutral",
            warms: "sutang",
            reply:
              "It takes them a moment. Then Su Tang shrieks and runs for the flour.\n\nFrom that night on there is a war in your kitchen once a week, at the second bell: Bones on one side of the line, Greens on the other, and Han Feng on his bucket between them, blindfolded with a tea towel, passing judgement. Su Tang and Lin Yue captain opposite armies and shout insults they have plainly rehearsed together.\n\nThe judge is up half the night. The next day he is asleep by sundown, with a noodle in his beard.",
          },
          {
            label: "“Then I need a man on the wall.”",
            tone: "demon",
            warms: "linyue",
            reply:
              "You give him a watch. The wall above the kitchen, from the second bell to the third, every night, to be walked by Han Feng and by any soul on this mountain who happens to be lying awake. “What am I guarding, kid?” “Them,” you say.\n\nHe turns that over. The first night he has a homesick recruit keeping step beside him, and the next night two, and a widow from the laundry. You can hear them going round, left, right, and somebody trying not to laugh at a song about a sergeant.",
          },
        ],
      },
    ],
    ends: [
      "The marrow pot that had split the kitchen in two was left on the back stove for good, with a lamp beside it, and the Sovereign ordered that no one who came to it at the second bell be asked why.",
      "The Broth Mutiny was never settled. By the Sovereign’s ruling it was made weekly instead, Bones against Greens across a line of flour, with Han Feng on a bucket as judge.",
      "Han Feng was given the second watch on the kitchen wall by the Sovereign, to be walked with anybody on the mountain who could not sleep. He was seldom alone, and he slept well after it.",
    ],
    later: [
      {
        who: "linyue",
        talk: {
          id: "linyue_rt_broth",
          line: "I pressed Han Feng’s liver again this morning, Senior Brother. Still soft! He asked me not to say it so loudly. I’d told the whole breakfast table. And I’m sorry about those dogs. No, I’m not. They’ve forgiven me.",
          replies: [
            { say: "You shouted at Su Tang", back: "I know! I went and lay down afterwards. She says that it was the worst shouting she’s ever heard. She’s giving me lessons. I’ve got as far as ‘Oi’." },
            { say: "You make a fine tyrant", back: "Do I? *She sits up a little.* Only in the medical way. It’s easy to be fierce when you can hear somebody’s liver. I can’t do it over radishes." },
          ],
        },
      },
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_rt_broth",
          line: "Little one from the east dormitory came up to me today, kid. The one with the good tongue. She says, ‘Senior, if you’re ever ill again, could it be something with dumplings?’ Never said another word about it. That one’ll make general.",
          replies: [
            { say: "She knew all along, didn’t she?", back: "From the first bowl, I reckon. Ate forty days of greens with a straight face so as not to shame me. And there’s me, thinking I was the sneaky one. Heh." },
            { say: "And how do you sleep, old man?", back: "Like a sack of wet sand. I still wake at the second bell. Difference is, I know where everybody is now. Makes a short night of it." },
          ],
        },
      },
      {
        who: "sutang",
        talk: {
          id: "sutang_rt_broth",
          line: "Two whole days I didn’t speak to Little Mushroom, over soup. Two days, Sect Master! I counted. I’d so much to tell her that I had to tell the mop. And the mop doesn’t gasp in the right places.",
          replies: [
            { say: "Who said sorry first?", back: "She did. I did. We did it at the same time, in the dark, holding eight bowls of cabbage. It’s the only secret I’ve got that I’d give away free." },
            { say: "What did the mop think?", back: "That I was being a goose. It’s a very wise mop. It’s also what I threw at the Bones’ sign, so perhaps it wasn’t neutral." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Ye Wan'er and Xie Wuyou: an honest man */
  {
    id: "rt_two_traps",
    title: "Two Traps, One Tax Collector",
    place: { art: "halls/shadow_hall_3", name: "The Shadow Hall" },
    cast: ["waner", "xiewuyou"],
    hook: "Two perfect traps, and the tax man shared his lunch",
    parts: [
      {
        title: "The Pearls and the Ledger",
        pages: [
          `Two people ask to see you alone on the same evening, and they meet on your threshold.\n\nXie Wuyou has a ledger under his arm. On its ninth page there is a mistake of four hundred taels, tucked away where only a thief would find it.\n\nWan’er has a widow’s veil, a tear already in place, and a string of pearls worth a village. “My lord,” he says, “I was not aware that the matter had been staffed.”\n\n“You’ve written the poor man a sum, darling,” says Wan’er, patting the ledger. “I’ve written him a tragedy~” Neither will step aside for the other. In the end they come in sideways, together.`,
          `The poor man is called Kuai. He is the new assessor for the prefecture, and tomorrow he begins on the three villages below Cloudpeak. Each of them has had a letter about him, unsigned, from a well-wisher. He takes a third for himself, it says. He has already ruined two valleys.\n\nYour villages are next. “So he finds four hundred taels that nobody will miss,” says Xie Wuyou, “and puts them in his sleeve.” Wan’er drapes the pearls over your inkstone. “Or he finds a widow whom nobody will believe.” On one point only do they agree: by the end of the week they will have him.`,
          `Two days later they are both back, and neither of them is smiling.\n\nAssessor Kuai found the four hundred taels within the hour. He corrected the sum against himself and sent Xie Wuyou a receipt, with a courteous note on how to write a clearer seven.\n\nThe pearls he entered as lost property. Then he sat the weeping widow down on his own stool, shared his lunch with her, and gave her the address of a cousin who takes on weavers. “He gave me his egg,” says Wan’er.\n\nThe fan hangs open in her hand, quite forgotten. “I’ve been offered palaces, my saint. What is one supposed to do with an egg?”`,
        ],
        ask: "“Either he is the finest rogue I have ever met, my lord,” says Xie Wuyou, “or we have been made fools of. I should very much like to know which.”",
        answers: [
          {
            label: "“Bring him. I’ll ask him to his face.”",
            tone: "demon",
            reply:
              "He comes with his own stool. You ask him, across a bare table, whether he is a thief. “No,” says Assessor Kuai, after giving it some thought. “I took a brush home once. I brought it back.” Then he asks you something: how many hearths there are in the lower village.\n\nSixty-one, you tell him. He writes it down, and for the first time there is some warmth in that long, plain face. “The last lord I asked said ‘plenty’,” he says. Behind the screen, somebody’s fan clicks shut.",
            warms: "xiewuyou",
          },
          {
            label: "“Carry his bags for a day. Then judge.”",
            tone: "righteous",
            warms: "xiewuyou",
            reply:
              "Xie Wuyou, who has not carried his own umbrella since the southern capital, takes the ledger box. Wan’er takes the stool.\n\nThey come home at dusk, muddy to the knee, without one clever remark between them. “He asks them,” says Xie Wuyou. “At every door. What did the flood take, how is the well, is the boy’s leg mended. My lord, he asks them.” He goes off to his study and leaves his fan on your table.\n\nWan’er looks at it. “Somebody set him a question about farmers once,” she says. “I don’t think he’s ever put it down.”",
          },
          {
            label: "“Set both traps again. Much bigger.”",
            tone: "neutral",
            warms: "waner",
            reply:
              "Xie Wuyou loses a chest of silver on the road. Wan’er loses an entire orphanage: nine hired beggars, a leaking roof and a goat.\n\nKuai returns the chest, with a bill for two coppers’ porterage. Then he inspects the orphanage, finds fault with its guttering, takes off his coat and climbs up to mend it.\n\nWan’er holds the ladder. You see her there from the road, veil pushed back, passing him nails. “I’m losing the scene, my saint,” she calls to you. “I’ve started worrying about the goat.”",
          },
        ],
      },
      {
        title: "Sevens Like Bent Nails",
        place: { art: "cities/qingyun_market", name: "The Tax Table, Qingyun Market" },
        pages: [
          {
            by: 0,
            say: [
              "Having once been asked a straight question, Assessor Kuai seems to have decided that you are where straight answers should be brought. He sends word at dawn: would the Sovereign be so good as to come down to his table in the market, and bring the lady with the pearls and the gentleman with the sevens?\n\nHe has known who they were since the first day. He had not liked to embarrass anybody.",
              "On the second day of carrying the box, Xie Wuyou happens to read what is in it. He stops so suddenly that a cart runs into him. He makes the assessor sit down on his own stool, in the middle of Qingyun Market, and sends a boy running up the mountain for you.\n\nWhen you arrive, Wan’er is keeping off the crowd with a parasol, and for once nobody is looking at her. “Tell him,” says Xie Wuyou. “Tell him just as it is written.”",
              "It is the goat that settles it. Assessor Kuai walks it nine li to return it, since the orphanage turns out to have no lease and no orphans, and he finds the three of you at a table in the market.\n\nHe looks at Wan’er. He looks at Xie Wuyou. He says, without any heat, that those were extremely good traps, and that as he is owed two coppers anyway, he would like to know who had paid for them.",
            ],
          },
          `Then he turns his ledger round so that you can read it. Every autumn your villages pay a levy for the Marsh Dyke. The dyke was finished eleven years ago. The levy was not. “It goes to the Vice-Prefect’s office,” says Kuai. “Master Gong. I reported it to Master Gong this spring, in the proper form. I was thanked, and posted here.”\n\nHe turns his cap round by the brim. “I was given to understand that Cloudpeak is a place from which assessors do not come back.” He says this without reproach. He has brought, you notice, only one change of shirt.`,
          `Xie Wuyou takes the well-wisher’s letter out of his sleeve. Wan’er takes out hers. They lay them on the tax table, side by side: different paper, different ink, two hands disguised with some skill. In both of them the sevens are bent in the middle, like nails that have met a stone.\n\nThe Vice-Prefect’s signature on the levy has a seven in the date. “He wrote me a part,” says Wan’er, and there’s no purr in it anywhere. “And I put on the pearls and walked on.” “He whistled, Lady Ye,” says Xie Wuyou, quite gently. “And we both came.” His fan closes one rib at a time.`,
        ],
        ask: "Kuai clears his throat. “I ought to mention that I shall have to report the traps as well,” he says. “Both of them. It is only fair.”",
        answers: [
          {
            label: "“Report us as a success. You’re ruined.”",
            tone: "neutral",
            warms: "waner",
            reply:
              "It has to be explained to him twice. You want him seen in a gutter by Friday, with an empty bottle, so that word goes up the road and Master Gong comes down it to enjoy himself. “But I should be telling a falsehood,” says Kuai. “Not if you don’t speak, darling. Leave the talking to the bottle.”\n\nWan’er has him by the chin already, turning that honest face to the light like a sculptor who has been brought a turnip. “Think of something sad.” He thinks. “Guttering,” he says, and she claps her hands.",
          },
          {
            label: "“Then report everything. We’ll all sign.”",
            tone: "righteous",
            warms: "xiewuyou",
            reply:
              "Kuai looks at you for some time. Then he moves over on his stool, which is as near as he comes to an embrace.\n\nIt takes three nights. Xie Wuyou drafts, and Kuai strikes out the adjectives. The traps go in as items nine and ten. “‘The lady’s grief was convincing’,” Wan’er reads over his shoulder. “You’ve put that in an official record?” “It was,” says Kuai.\n\nShe signs with her real name. You have seen her do that perhaps twice.",
          },
          {
            label: "“First we go and see Master Gong.”",
            tone: "demon",
            reply:
              "You are already standing. The market goes quiet in a widening ring. “Now?” says Kuai. “He does not receive before noon.” He will, you tell him.\n\nXie Wuyou sends for four horses, and a fifth for the ledger. Wan’er unclasps the widow’s veil and lets it fall upon the tax table, over the two letters, as one covers a mirror in a house of mourning.\n\n“What am I wearing for this one, my saint?” she asks. “Your own face,” you tell her. She looks quite startled, and then she looks pleased.",
          },
        ],
      },
      {
        title: "The Marsh Dyke",
        place: { art: "zones/lotus_marshes", name: "The Marsh Dyke" },
        pages: [
          {
            by: 1,
            say: [
              "For six days Assessor Kuai is ruined, superbly, in the gutter outside the wine shop. He does nothing at all. He sits with a bottle and thinks of guttering, and strong men cross the road.\n\nOn the seventh day Vice-Prefect Gong arrives in a sedan chair to pay his respects to Cloudpeak’s villain, and to see the wreck. You are charmed. You propose a stroll, and a view. He is halfway along the dyke before he notices that the wreck is walking behind him, sober, carrying a stool.",
              "The report runs to forty-one pages. It bears the marks of three village heads, an enchantress, a disgraced minister and you, and nobody at the prefecture has the faintest idea what to do with a true document.\n\nVice-Prefect Gong comes in person to have it withdrawn, with twenty riders and a warm smile. You will discuss it gladly, you tell him, on the spot. He asks what spot. You have saddled him a horse.",
              "Vice-Prefect Gong is halfway through a duck when the four of you are shown in, chiefly because no one could be found to stop you. You don’t raise your voice. You say that you would like to see the dyke.\n\nIt’s a long way, says Master Gong. You have brought him a horse, you say.\n\nHe has twenty guards in the courtyard. As he crosses it between you, all twenty of them become deeply interested in a gutter.",
            ],
          },
          `There is not much to see. The dyke is a long green bank with buttercups on it, and a cow. It has needed nothing for eleven years.\n\nAll sixty-one hearths have come up from the lower village and are standing on the slope. Assessor Kuai unfolds his stool, opens his ledger on his knees and reads: a name, a sum, a year. After each he adds what the money would have been.\n\nHe asked them, you see. “Hu. Nine coppers. One piglet.” “Lan, widow. Lamp oil, the whole winter.” “Old Mu. He says he would only have drunk it.” It takes all afternoon. Somewhere about the thirtieth hearth, the Vice-Prefect takes his hat off.`,
          `When it is over he looks smaller, and rather ill. He had always thought of it, he says, as rounding. Nobody answers. The cow moves up a little.\n\nXie Wuyou is watching the plain man on the stool as one might look at a lit window in the house where one was born.\n\nBeside him, Wan’er is crying furiously, and has no veil to do it behind. “It’s the lamp smoke,” she says. “It is three in the afternoon, Lady Ye.” “Then it’s the cow.” She wipes her nose on his sleeve, and he allows it.`,
        ],
        ask: "“Eleven years, my saint,” says Wan’er. “What do we do with him?”",
        answers: [
          {
            label: "“He pays it back himself, door by door.”",
            tone: "righteous",
            warms: "xiewuyou",
            reply:
              "Not by clerk, you add, and not by cart. On foot, with the purse in his own hand, and the assessor beside him to see the sums are right. And if he is asked in, he goes in.\n\nHe is asked in. That is what nearly finishes him. It takes until midwinter, because at each of a hundred and forty doors somebody gives Master Gong a cup of tea.\n\nXie Wuyou goes along for the last week of it. No one had invited him. He carries the stool.",
          },
          {
            label: "“Every copper, here, before the lamps.”",
            tone: "demon",
            warms: "waner",
            reply:
              "You send for his strongbox, his good carpets and the rest of the duck. By nightfall it has all been turned into coin on a trestle on top of the dyke, and Kuai is counting it into hands by lantern light, eleven years to a hearth, while the Sovereign of Cloudpeak holds the lamp for him.\n\nMaster Gong goes home on foot, with a letter to his Prefect. It says that from now on these valleys will be assessed by Kuai, or by nobody.\n\nSomebody has brought a fiddle. Wan’er dances with everyone and, briefly, the cow.",
          },
          {
            label: "“It’s his dyke. Let him keep it.”",
            tone: "neutral",
            warms: "waner",
            reply:
              "For eleven years, you point out, there has been an Office of the Marsh Dyke, fully paid for. All that it has ever lacked is somebody in it.\n\nXie Wuyou draws up the appointment on the spot, in an exquisite hand, with every seven bent. The post is resident. The salary is nine coppers. There’s a hut.\n\nMaster Gong is found there in the spring by an inspector who came expecting to feel sorry for him. He has a list of the moles, by name, and firm views on buttercups. The levy he took is coming back at so much a month, with receipts.",
          },
        ],
      },
    ],
    ends: [
      "Eleven years of a false levy were paid back to Cloudpeak’s villages by the very hand that took them. The Sovereign had ruled that Master Gong must go on foot, and accept every cup of tea.",
      "In one evening on the Marsh Dyke the Sovereign had eleven years of stolen levy counted back into the hands of those who had paid it. He held the lamp himself.",
      "The Office of the Marsh Dyke, which for eleven years had existed only on paper, was given its first keeper at the Sovereign’s suggestion: the man who had invented it.",
    ],
    later: [
      {
        who: "waner",
        talk: {
          id: "waner_rt_egg",
          line: "Assessor Kuai has sent me a New Year gift, my saint. An egg. Boiled. In a little box, with a receipt~ I’ve had rubies from kings, and I didn’t sit looking at any of them until the candle went out.",
          replies: [
            { say: "Did you eat it?", back: "With salt! He’d enclosed the salt. *She flicks her fan up over most of her face.* You mustn’t tell anyone. I’ve a reputation, and it won’t survive an egg." },
            { say: "You liked playing the widow", back: "I liked the ladder. Did you see me with the nails, darling, that week? No, you’d have teased me. Nobody’s ever needed me to hold the bottom of something before~" },
          ],
        },
      },
      {
        who: "xiewuyou",
        talk: {
          id: "xiewuyou_rt_sevens",
          line: "I have altered my sevens, my lord. After twenty years. A straight bar, one stroke, no flourish. Assessor Kuai writes that they are ‘much improved’, and I am ashamed to say that I read the sentence twice.",
          replies: [
            { say: "You admire the man", back: "I sat an examination once in what the state owes a farmer. He has been answering it for thirty years, my lord, on a folding stool. Admire is a small word. I correspond with him." },
            { say: "You walked into that letter", back: "Like a goose into an oven. It was a well-made letter, and it flattered me by supposing that I should know what to do. I have it framed above my desk, at eye level." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Su Qingxue, Lu Chen, Bai Ruoxi: the ferryman */
  {
    id: "rt_three_masters",
    title: "Three Masters of One Pupil",
    place: { art: "halls/martial_arena_3", name: "The Celestial Martial Arena" },
    cast: ["qingxue", "luchen", "ruoxi"],
    hook: "A ferryman must learn the sword in twelve days",
    parts: [
      {
        title: "The Man With the Oar",
        pages: [
          `The man in the middle of the arena is fifty-two, with grey in his beard and forearms like bridge timbers. He has walked four days from Willow Ferry with an oar on his shoulder, because he did not like to leave it.\n\nHe bows to Lu Chen, taking him for the Sovereign. Lu Chen bows back, lower. It goes on for a while. “Teng, sir. I work the crossing. I’d like to be taught the sword, if it’s no trouble.” “Sixteen years,” says Su Qingxue from the rail. “If one begins at six.” “Until you die,” says Bai Ruoxi.\n\nTeng counts on his fingers. “I’ve got until the first of the month,” he says. It is twelve days.`,
          `Su Qingxue shows him the first form of Azure Peak, slowly, twice. He says that it’s lovely.\n\nBai Ruoxi asks him to stand, and knocks him down. He gets up, brushes his knees and thanks her. She knocks him down again, with more interest.\n\nLu Chen gives him his own second-best sword, a cushion and half a bun. “He’s got wonderful shoulders!” “He has no wrists,” says Su Qingxue. “He got up,” says Bai Ruoxi. All three of them have moved a step closer to him, and each of them, you observe, has only just noticed the other two.`,
          `“He will require structure,” says Su Qingxue. “He needs hitting,” says Bai Ruoxi. “He needs lunch!” says Lu Chen.\n\nTeng stands in the middle with the sword held out in front of him in both fists, the way one holds a fish that may not be dead. The oar lies on the sand behind him. From time to time he looks round to see that nobody has trodden on it.\n\nNobody has asked him what it’s for. The sword, that is. They have twelve days, and an argument to win.`,
        ],
        ask: "“Point one: he can have only one teacher,” Su Qingxue tells you. “Point two: it is not for me to say who.” She waits for you to say who.",
        answers: [
          {
            label: "“All three of you. A morning each.”",
            tone: "righteous",
            warms: "luchen",
            reply:
              "Lu Chen punches the air. The other two look at each other like cats who have been told to share a windowsill. “He will be confused,” says Su Qingxue. “He will be bruised,” says Bai Ruoxi. It sounds like a promise.\n\nTeng asks, humbly, whether he should write it down. He can’t write, so Lu Chen does it for him: first day, grace; second day, hitting; third day, hope.",
          },
          {
            label: "“Teng, who do you mean to fight?”",
            tone: "demon",
            warms: "ruoxi",
            reply:
              "The arena goes quiet. Teng’s ears turn slowly red. “Nobody, sir. Not if I can help it.” You wait. He looks at the sand. “There’s two of them,” he says at last. “Both better than me. Please don’t ask me any more, I’d be ashamed.” You let it lie.\n\nBut Bai Ruoxi has gone very still, and Su Qingxue takes out a sheet of paper and rules a line across it. Two opponents. Twelve days. One man with no wrists. Nobody is arguing over him now; they have begun, all three, to worry.",
          },
          {
            label: "“He’s the pupil. Let him choose you.”",
            tone: "neutral",
            warms: "qingxue",
            reply:
              "“You wish us to audition,” says Su Qingxue, in a voice that could keep fish.\n\nShe performs nine forms without disturbing the dust. Bai Ruoxi takes one step and the training post is in two halves. Lu Chen attempts the Rising Swallow, meets a moth halfway up, and finishes in the water trough.\n\nTeng has clapped hard for each of them. “Could I have a bit of all of it?” he asks. “And might I sit down while the lady’s explaining?” It is not a choice. He does look very hopeful.",
          },
        ],
      },
      {
        title: "What the Oar Knows",
        pages: [
          {
            by: 0,
            say: [
              "By the ninth day Teng has been taught to stand in three contradictory ways, and he does them all at once. Su Qingxue’s mornings leave him dizzy. Bai Ruoxi’s leave him flat. On Lu Chen’s they mostly fall over together.\n\nHe never complains. In the evenings you see him by the water butts, rubbing liniment into his knees with one hand and, with the other, oiling the oar.",
              "Two men, both of them better: that is what they are getting him ready for. Su Qingxue has drawn up a plan with fourteen headings. Bai Ruoxi has stopped being polite to him, which is a form of tenderness. Lu Chen has not made a joke in nine days, and has given Teng his lucky pinecone to hold.\n\nIt isn’t enough. All of them know it. In the evenings Teng sits by the water butts, alone, oiling his oar.",
              "He has a bit of all of it, as he asked. He bows like Azure Peak, he glares like Frostveil, and he shouts encouragement to himself in the voice of Lu Chen. As for the sword, he might be stirring porridge.\n\nNine days are gone. In the evenings, when he thinks that nobody is about, he sits by the water butts, puts the blade down with a sigh and takes the oar across his knees instead.",
            ],
          },
          `Whatever they show him, it comes out the same: low, flat, across, and then a push. “That is not a cut,” says Bai Ruoxi. “That is shoving.” On the tenth day she and Lu Chen are arguing over whose fault it is, and arguing with blades, and at full speed.\n\nTeng is going by with two buckets. He puts them down, picks up his oar and steps in.\n\nIt’s a single movement. Low, flat, across. Both swords stop dead against the wood, and both of the finest young fighters on your mountain are standing three paces further back, quite unhurt, with no notion how they got there.\n\nSu Qingxue, who has never dropped anything in her life, drops her list.`,
          `“Sorry,” says Teng, mortified. “Only you were going to bump. It’s what you do when two boats are going to bump.” Then the rest comes out. There’s a sandbar in midstream at Willow Ferry. The sword house on the east bank and the sword house on the west settle their quarrel on it, on the first of the month, because it belongs to neither.\n\nHe rows them over. In the spring it was two lads of nineteen. He sat in the boat until it went quiet. He rowed one of them home, and went back for the other. “I don’t want to win, miss,” he tells Bai Ruoxi. “I only want to know where to put it.”`,
        ],
        ask: "“Every school I know teaches how to begin,” says Bai Ruoxi. Her voice is rough. “None teaches that. There are two days left. What do we do with him?”",
        answers: [
          {
            label: "“Attack him. In pairs. All night.”",
            tone: "demon",
            warms: "ruoxi",
            reply:
              "Bai Ruoxi’s teeth show. “Finally.” They go at him by torchlight, two at a time, every pair the three of them can make, and then you take off your outer robe and make a fourth.\n\nHe says sorry every time. Low, flat, across. Towards dawn Su Qingxue sends in her ninth form, which has beaten Elders, and finds herself standing politely by the weapon rack. “Again,” she says, and there is a strand of hair stuck to her cheek, and she has not looked so happy in weeks.",
          },
          {
            label: "“Whose sandbar is it, in law?”",
            tone: "neutral",
            warms: "qingxue",
            reply:
              "Nobody has thought of that. Su Qingxue is gone before you finish the sentence, and she comes back from the archive at midnight with dust to the elbow and a scroll of river statutes as long as Lu Chen.\n\n“Point one: a sandbar is water that is resting. Point two: on water, all passengers are under the word of the boatman. Point three.” She has to stop and compose herself. “There is a fine.” Teng has her read him point two again. He moves his lips along with it.",
          },
          {
            label: "“We put the swords down. He teaches.”",
            tone: "righteous",
            warms: "luchen",
            reply:
              "Teng looks behind him, in case you meant somebody else.\n\nHe gives his first lesson with his eyes on his feet. You don’t watch the blades, he tells them. Nobody steers by looking at the prow. You watch the water in between.\n\nLu Chen gets it first. He is so astonished that he forgets to shout. Bai Ruoxi takes until midnight, swearing steadily in the Frostveil dialect; and when at last she sends two juniors gently apart with the flat of a broom, she stands and looks at the broom for some time.",
          },
        ],
      },
      {
        title: "The First of the Month",
        place: { art: "cities/willow_ferry", name: "Willow Ferry" },
        pages: [
          {
            by: 1,
            say: [
              "Mist on the river, and the first of the month. You have walked down with him, all four of you, black and blue. Teng has a split lip from Bai Ruoxi and is not nearly so frightened as he was of her.\n\nYou wait in the reeds. He is to do it alone. Those are your orders, and Lu Chen is obeying them with both hands clamped over his own mouth.",
              "Mist on the river, and the first of the month. Teng has the statute folded in his cap, with point two underlined. He knows it by heart, and says it over under his breath as he bails the boat.\n\nYou wait in the reeds, all four of you, up to the shins. Su Qingxue holds the scroll to her chest like a drawn sword. She has corrected the spelling of the river god’s name, in case he should be watching.",
              "Mist on the river, and the first of the month. Your three stand in the reeds with their swords left at home, at their own suggestion, and don’t know what to do with their hands.\n\nTeng checks the rowlocks. He looks a different man in a boat. He looks round for the three of them once, before he pushes off, the way a teacher does, to see if they are paying attention.",
            ],
          },
          `He rows them out, two boys who will not look at each other. Both banks are lined with old men with folded arms. On the sand the swords come out, and Teng gets out of his boat, walks up between them and stands there.\n\nThey tell him to move. “No,” he says. “Sorry.” They try to go round him, and he’s there. Low, flat, across. They come from both sides at once and are set back on their heels like boats nudged off a mooring. Seven times, eight, nine.\n\nHe’s shaking so hard that the oar hums. The boy from the west is crying. “My brother died here!” “I know, son. I rowed him home. He’d about your weight.” Teng wipes his face on his shoulder. “I’m not doing it again.”`,
          `Neither blade goes down. Neither goes up. There’s only the river, and forty old men waiting for somebody to tell them how it ends.\n\nBai Ruoxi’s hand has closed on a sword that isn’t drawn. Su Qingxue’s lips are moving; one, two, three, one, two, three. Lu Chen has hold of a sleeve of each of them, and nobody can say whether he’s holding them back or being held up.`,
        ],
        ask: "On the sandbar, Teng looks round and finds your face in the reeds. One word from you would carry to both banks.",
        answers: [
          {
            label: "Wade out and bow to him",
            tone: "righteous",
            warms: "luchen",
            reply:
              "The water is cold, and comes to your thighs. You cross it, with your three behind you, stop below the ferryman on the wet sand, and bow as one bows to the head of a school.\n\nLu Chen bows so low that his hair goes in the river. Along both banks a murmur runs, as forty old men work out who you are, and then who that must make him.\n\nIt’s the boy from the east who lays his sword down first. He asks, not very steadily, how you do that with the oar. Teng says that it’s all in the knees.",
          },
          {
            label: "“The next pair will be you, elders.”",
            tone: "demon",
            warms: "ruoxi",
            reply:
              "You haven’t raised your voice. It crosses the water anyhow. From this day, you tell the banks, whoever has a quarrel in Willow Ferry will come out on that sand and settle it in person. The heads of both houses may begin. You’ll hold their coats.\n\nThere is a tremendous silence. The two heads are seventy-four and seventy-nine, and each of them can be seen considering the mud.\n\nIt is remembered, quite suddenly, on both sides, that the whole thing began over a net. Bai Ruoxi laughs out loud, one bark, like a door kicked open.",
          },
          {
            label: "“Boatman, your boat’s adrift.”",
            tone: "neutral",
            warms: "qingxue",
            reply:
              "So it is. It’s twenty yards downstream and in no hurry; somebody in the reeds must have untied it.\n\nThe boys stare. The river comes up on that sand at noon. Teng looks at you, and slowly, all over his face, he understands. “Well,” he says, and sits down upon his oar. “I’m the only one here who can swim. Who’s going to tell me what it’s all about, then? From the start.” It takes them two hours.\n\nBy then the water’s at their ankles, all three are hoarse, and someone has admitted something about a net.",
          },
        ],
      },
    ],
    ends: [
      "The Sovereign waded out to a sandbar at Willow Ferry and bowed to a ferryman as to the master of a school. The Middle Water style now has two pupils from the east bank, and three from the west.",
      "The sword houses of Willow Ferry were invited by the Sovereign to send their elders to the sandbar in place of their sons. No duel has been fought there since, and the net has been returned.",
      "Two young swordsmen were stranded at noon on a sandbar with Teng the ferryman and their quarrel, a boat having come untied near the Sovereign. By the time it was brought back they had finished with the quarrel.",
    ],
    later: [
      {
        who: "qingxue",
        talk: {
          id: "qingxue_rt_ferryman",
          line: "One: I have practised the ferryman’s stroke four hundred times. Two: it is not in any manual. Three: this morning I separated two juniors with it, and they apologised to each other. I had been about to give them a lecture. I had notes.",
          replies: [
            { say: "Keep the notes", back: "I have filed them under ‘Unnecessary’. It is a new heading. I expect that it will grow, Sect Master, if you continue to bring me people like that." },
            { say: "Will you add it to your forms?", back: "As the tenth. *She straightens her cup, which was straight.* Azure Peak has had nine for six hundred years. Elder Pei would send for a physician. I have called it ‘Sorry’." },
          ],
        },
      },
      {
        who: "luchen",
        talk: {
          id: "luchen_rt_ferryman",
          line: "Master Teng wrote to me, Big Brother! Well, he had the ferry clerk write it! He says the crossing’s quiet, his knees are better, and I dropped a bun in his boat and he’s kept it for me! It’s been six weeks!",
          replies: [
            { say: "Do not eat that bun", back: "I wasn’t going to! *His eyebrows confess at once.* It’s a memento! He was so scared, Big Brother, and he stood there anyway, and he said sorry to everybody. I want to be brave like that!" },
            { say: "What did he teach you?", back: "To look at the bit in between! I always looked at the other fellow’s sword! There’s a whole lot of room in the middle, and nobody’s ever standing in it! I’ve been practising on geese!" },
          ],
        },
      },
      {
        who: "ruoxi",
        talk: {
          id: "ruoxi_rt_ferryman",
          line: "I knocked that ferryman down sixty-one times. I counted. He thanked me sixty-one times. Then he moved me three paces with a piece of wood. I did not feel it. I am still annoyed. Do that again, I said. He said, ‘Do what?’",
          replies: [
            { say: "You liked him", back: "He got up. *She thinks this over, frowning.* Everyone I taught before wanted to be better than somebody. He wanted two boys to go home for supper. I do not know how to hit a man like that. I tried." },
            { say: "Would you fight him again?", back: "Every spring. It is arranged. I go down, I attack, I end up in the river. Then there is fish soup. It is a good school. You should come. Bring dry stockings." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Ming Yue and Xiu Yin: a tune with a hole in it */
  {
    id: "rt_old_song",
    title: "The Song Nobody Wrote",
    place: { art: "cities/qingyun_market", name: "Qingyun Border Market" },
    cast: ["mingyue", "xiuyin"],
    hook: "Everybody hums it, and nobody knows how it ends",
    parts: [
      {
        title: "Everyone Stops There",
        pages: [
          `Ming Yue is up before noon, which ought to have warned you. She draws you through Qingyun Market by the sleeve, and Xiu Yin comes after, counting the awnings under her breath. “There, darling. The dumpling woman. Listen.” The woman is rocking a basket with her foot, with a baby in it, and humming. The tune goes up a little way, comes down by steps, turns a corner and stops.\n\nShe starts again. It stops in the same place. “Everyone stops there. The carter does, and the old man who grinds knives. They had it from their mothers, and their mothers stopped there too. I’ve been following it for nine days.” She sounds really troubled. “A tune that old will steal an ending if it has to. This one’s just gone without.”`,
          `“It isn’t the tune I noticed,” says Xiu Yin. “It’s… mm. It’s the gaps.” She finds some spilled flour on the edge of the stall and draws in it with one finger. “Five beats. Five. Three. Eight. Nobody breathes like that. That’s spacing. Somebody was measuring something.” “It’s a love song, sweet, it’s got a sigh in it.”\n\n“It’s got a corner in it.” They bend over the flour, one dark head and one bright, arguing in whispers so as not to wake the baby, who wakes. It screws up its face. The dumpling woman starts the tune over, rather desperately. It goes up, and comes down, and turns the corner.`,
          `You are looking at the buns and thinking of nothing at all, and you hum the rest of it.\n\nIt is only a few notes. It goes on round the corner, down two steps, waits for one beat, and is home. The baby sighs and goes to sleep as if somebody had closed a door.\n\nIt’s a while before you notice how quiet it has become. Ming Yue has lifted her hand from your sleeve with great care, as you would with a sleepwalker. Xiu Yin has counted something on her fingers and then folded the fingers away.`,
        ],
        ask: "“Darling,” says Ming Yue, as lightly as if she were stepping on to ice, “there are women of ninety in this market who don’t know how that ends. Who taught it to you?”",
        answers: [
          {
            label: "“I made it up. It wanted an ending.”",
            tone: "neutral",
            reply:
              "On Ming Yue’s back, the strings of her pipa give one small, unhappy buzz. She has never been able to help hearing it, when somebody lies.\n\nShe looks at you, and you look at the buns. “Did you, now?” she says, after a moment. “How clever.” And she lets it go past, courteously, the way one steps aside for a stranger on a stair.\n\nXiu Yin has bought a bun. She puts it in your hand without a word, and it’s warm.",
            warms: "xiuyin",
          },
          {
            label: "“Not here. Ask me on the mountain.”",
            tone: "demon",
            warms: "mingyue",
            reply:
              "It comes out harder than you meant it to, and a man with a tray of eels decides to go round the other way.\n\nNeither of the two women flinches. Ming Yue merely changes sides, so that she’s walking between you and the crowd, and strikes up a silly tune about a goose, loudly, so that people look at her instead. “The mountain, then,” says Xiu Yin on your other side.\n\nShe is a little out of breath from keeping up. “I’ll bring the flour. I mean, chalk. I’ll bring chalk.”",
          },
          {
            label: "“I don’t remember being taught it.”",
            tone: "righteous",
            warms: "mingyue",
            reply:
              "That is true, as far as it goes. Ming Yue listens to it as she would to a glass that has been tapped, and finds no crack. “No,” she says slowly. “You didn’t sing it like something you’d learned. You sang it like someone going down his own stairs in the dark.”\n\nThe dumpling woman has been trying the last notes over to herself. She shakes her head. “That’s nearly it,” she says. “My gran used to say there was more. She said I’d know it when I had one of my own.”",
          },
        ],
      },
      {
        title: "Five, Five, Three, Eight",
        place: { art: "spots/pine_grove", name: "The Path Behind the East Court" },
        pages: [
          {
            by: 0,
            say: [
              "Nobody says any more about it. But two nights later there’s a note under your door, in a very small, tidy hand. ‘I am not asking anything. I have found something that is the same length as the song. You needn’t come.’ Beneath it, in violet ink and all loops: ‘Come, darling. Bring a coat.’",
              "They do not ask you on the mountain either. They wait two days, and then Xiu Yin comes to stand beside your desk with chalk on her sleeves. “You don’t have to tell us,” she says, all in a rush. “I’ve practised this. You don’t have to tell us anything. But I’d like to show you where it goes.”",
              "For two days Ming Yue plays the thing over and over, looking for the join. Then, very late, there’s a knock, and it’s Xiu Yin, in her slippers, wide awake. “I was walking back from the Tower,” she says. “I was humming it. And my feet… mm. It fitted. My feet knew where to turn.”",
            ],
          },
          `Behind the east court there is a path that no one uses. It has gone back to pine needles and bramble. Xiu Yin walks ahead with a lantern, counting aloud. “Five paces, and there’s a stone. Five, a stone. Three, because it bends here. There must have been a root, and it’s rotted away. Then eight.” She kneels and rolls the moss back like a cuff.\n\nIn the top of each stone there’s a hollow about the size of a palm, and it’s black at the bottom. “Lamp oil,” she says. “They were lamps. I haven’t dated the moss. I could. I decided that I wouldn’t.” She doesn’t look at you when she says it. She pats the moss back into place.`,
          `Ming Yue comes behind, playing as she walks, one phrase to a stone. The last stone is a doorstep. Beyond it, in the nettles, lies the floor of a long, low room, and along each side you can make out where the beds stood. They were short beds.\n\nShe takes her hand from the strings. “It’s not a love song,” she says. “Oh, I am a fool. It’s to get them up to bed. Somebody went in front with a taper, and they came along after, singing, so they’d not mind the dark bit by the root.”\n\nShe starts to count the places where the beds were, and leaves off. You are standing just inside the door, a little to the left. It’s where you would stand, if you had the taper.`,
        ],
        ask: "“There’s one beat before the last note,” says Xiu Yin, very quietly. “It isn’t a rest. I’ve checked. Something goes there, and it’s missing.”",
        answers: [
          {
            label: "“A name. Whoever’s bedtime it is.”",
            tone: "righteous",
            warms: "xiuyin",
            reply:
              "You say it to the nettles. It’s different every night, you tell them. You go down the row.\n\nXiu Yin’s mouth opens. You can see the sum come out, all at once, behind her eyes; and you can see her decide not to say what else it adds up to.\n\n“So it can’t be written down,” she whispers. “There’s nothing wrong with it. It’s only waiting for somebody.” Ming Yue has turned her back to you both. She is having some trouble with a tuning peg.",
          },
          {
            label: "“Bring oil. I’ll light them.”",
            tone: "demon",
            warms: "mingyue",
            reply:
              "It isn’t an answer, and neither of them says so. Ming Yue goes for the oil herself, in her thin shoes, at a run; you hadn’t known that she could.\n\nYou do the first stone, and the second. Your hand remembers how high to hold the taper, for people who come up to your belt. At the bend you slow down, and say, without thinking, “Mind the root.” Behind you nobody laughs. Two grown women step, one after the other, carefully over nothing.",
          },
          {
            label: "Hum it again, and leave the gap",
            tone: "neutral",
            reply:
              "You give them the whole tune once more, and at the corner you stop for that one beat, and raise your eyebrows at Ming Yue, as a man might who is asking a riddle.\n\nShe has it before the last note. “Oh,” she says. “Oh, darling. It’s wherever you put them. Little So-and-so. It’s got a hole in it the shape of a child.” Xiu Yin is already writing it down.\n\nShe leaves the space blank and draws a small box round it, very neatly, and then she thinks better of the box and rubs it out.",
            warms: "mingyue",
          },
        ],
      },
      {
        title: "The Smallest Ward",
        place: { art: "spots/pine_grove", name: "The Path Behind the East Court" },
        pages: [
          {
            by: 1,
            say: [
              "So that is why the market stops there. “They all had it whole, once,” Ming Yue says. “Each mother put her own in. And when the last one had grown too big to be sung to, she’d get as far as the corner, and there was nobody to say. After a while they forgot that there’d ever been anybody.” She has asked you nothing.\n\nShe has brought a jug of oil, and Xiu Yin has brought a taper.",
              "By the time the sixteenth stone is alight Ming Yue has worked it out. You had said it under your breath, at the threshold, where the song goes quiet.\n\nYou’d said somebody’s name. “It’s a child,” she tells Xiu Yin, afterwards. “In the gap. That’s why the market stops there. They got as far as the corner, and one day there was nobody left to say.” The next night they come again, with a bigger jug.",
              "The dumpling woman, they find, has been leaving a gap all along.\n\nShe’d thought it was a mistake. “They sang it whole, once,” says Ming Yue. “And then the last baby grew up, and they’d come to the corner, and there wasn’t anyone to say. So it stopped there.” She holds out a taper to you, by the wrong end. “Xiu Yin has scrubbed the stones. She wants to see something. So do I.”",
            ],
          },
          `You light them one after another, up through the pines. As the last one catches, a faint line of light runs from stone to stone, crooked as a child’s drawing, and the wind drops. That is all. The needles are still moving, further off.\n\nXiu Yin lies down flat on her stomach to look. “It’s a ward. It’s the smallest one I’ve ever seen. It keeps off… mm. Draughts. And bad dreams, I think.” She’s trying not to smile. “Whoever it was, he couldn’t draw. This line’s all over the place. He must have had to do it again every single night.” You did.\n\nYou remember somebody of about six explaining to you where you had gone wrong. You say that it looks all right to you.`,
          `The three of you sit on the old doorstep with the light going up and down on the pines. Nobody seems to want to go. Xiu Yin has taken her shoes off and set them side by side, just inside, where there would have been a row of them.\n\nMing Yue leans her shoulder against yours. She’s warm, and she smells of violets and lamp oil. “The dumpling woman has asked me whether I’ve found it,” she says.`,
        ],
        ask: "“She’ll ask again tomorrow, darling. It’s your tune, I think. I shan’t say why I think so. What do I tell her?”",
        answers: [
          {
            label: "“Make her a silly one. Keep this safe.”",
            tone: "neutral",
            warms: "mingyue",
            reply:
              "“A silly one,” Ming Yue repeats, and you watch the idea go down her like brandy.\n\nShe gives the market an ending with a goose in it. The goose honks on the missing beat. The first time she plays it, the knife-grinder snorts soup up his nose, and Ming Yue comes running to find you with her hair falling down.\n\n“He laughed! Out loud! With a snort!” The other ending is known to three people. Now and then, very late, one of them will hum it as far as the corner, and wait, and another will finish it.",
          },
          {
            label: "“Tell her it ends with her daughter’s name.”",
            tone: "righteous",
            warms: "xiuyin",
            reply:
              "The dumpling woman tries it, a bit shyly, over the basket. Then she sits down among the flour sacks and has a good cry, because she remembers now: it used to be her.\n\nWithin the month it’s all over the market. You can’t buy a turnip without hearing it. Hua, sings the carter. Little Bean, sings the knife-grinder, who has a grandson of forty. Xiu Yin keeps a list, and has got to a hundred and six. “It’s the only song I know,” she tells you, “that’s longer every time I count it.”",
          },
          {
            label: "“That it’s wanted here first. Tonight.”",
            tone: "demon",
            warms: "mingyue",
            reply:
              "You stand up and say them. You don’t explain, and you don’t hurry; you go down one side of the room and back up the other, a name at each place, with the last note after every one. Neither of the women makes a sound.\n\nFrom then on the lamps are lit at dusk, by your order. The new juniors come up that way to bed, all in a row, shoving, and whoever’s in front has the taper. No one has told them why they must step over the bend. They do it anyhow. They’ve made up a snake.",
          },
        ],
      },
    ],
    ends: [
      "The old tune of Qingyun Market was given a new ending by Ming Yue, with a goose in it, and the whole market laughed. If there was ever another ending, the Sovereign did not say so.",
      "It was found that the market’s oldest tune had always ended in a child’s name. The Sovereign sent it back to the people who had lost it, and by the next month there were a hundred endings.",
      "A buried path behind Cloudpeak’s east court was cleared, and its lamps were lit again on the Sovereign’s order. The youngest disciples have gone up to bed that way ever since, singing.",
    ],
    later: [
      {
        who: "mingyue",
        talk: {
          id: "mingyue_rt_corner",
          line: "I still catch you at it, darling. Over letters. You hum as far as the corner, then you stop and look out of the window. I’ve written down all eleven of your other hums. I’ve left that one off the list.",
          replies: [
            { say: "Thank you for not asking", back: "I’ve a very good ear, darling. It hears when a string’s been tuned as tight as it will go. One doesn’t pluck those. One keeps the room warm." },
            { say: "You could finish it for me", back: "Could I? *She does, very low, with one soft beat left open and nothing put in it.* There. I didn’t like to guess at who." },
          ],
        },
      },
      {
        who: "xiuyin",
        talk: {
          id: "xiuyin_rt_lamps",
          line: "I corrected a line in that little ward on the path. The crooked one. Then I lay awake. So I went back in my slippers and… mm. I made it crooked again. It’s better at bad dreams that way. I can’t prove it.",
          replies: [
            { say: "Not everything needs straightening", back: "I know. I’m learning it as a rule, so that I can follow it. *Her ears go pink.* Whoever drew it wasn’t careless. He was in a hurry to get them out of the cold." },
            { say: "Did you ever date the moss?", back: "No. I’ve wrapped up the scraping, and labelled it ‘moss’. Some numbers change how you look at a person. I like how I look at you." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Zhao Linyu, Gu Qingcheng, Su Tang: the bowl */
  {
    id: "rt_lot_31",
    title: "Lot Thirty-One",
    place: { art: "cities/jade_harbor", name: "The Zhao Auction House, Jade Harbour" },
    cast: ["zhaolinyu", "qingcheng", "sutang"],
    hook: "A forged relic of your sect, and horribly good",
    parts: [
      {
        title: "Somebody There",
        pages: [
          `It’s the night before the autumn sale, and Zhao Linyu has locked the viewing room from the inside. On black velvet, under four lamps, sits a tea bowl: grey-green, plain, a chip out of the lip. The card reads ‘Bowl of the Founder of Cloudpeak.\n\nAge beyond reckoning.’ The reserve is ninety thousand. “Let’s be clear,” she says. “It’s a fake.” Click. “I know that it’s a fake. The papers are too good. But when I hold it and shut my eyes there’s somebody there, Sect Master. With a fake there’s never anybody there.” She puts it down as if it were hot. “I’ve gone off my food.”`,
          `Gu Qingcheng has the papers fanned out before her like a winning hand: nine documents, eight owners, three dynasties. “Exquisite. This clerk really lived. He was left-handed, and so is his signature. I’d hire the author tonight.” She holds a sheet to the lamp. “But it was made in the spring, my lord. One can always smell a spring.”\n\nSu Tang has come to carry the box and pour the tea, and isn’t officially present. She has picked up the bowl. “It’s kitchen,” she says. Everybody looks at her. “Sorry. But it is! It’s one of ours! They always chip there. It’s where you catch it on the tap, when you’ve forty to rinse and you’re thinking about something else.”`,
          `You take it from her and turn it over. On the foot, under the glaze, someone has scratched three short strokes and a dot.\n\nYou know that mark. You knew the person who first made it, and what it was meant to be, and the quarrel there was about it. It ought not to be on a bowl that was fired this spring. It ought not to be on anything.\n\nYou set the bowl down with care. You are in a locked room with the three most observant women in the Nine Provinces, and not one of them says a word. Su Tang moves the lamp a little, so that it’s not in your eyes.`,
        ],
        ask: "“Doors open at noon,” says Linyu. “Every fool with a purse has come to bid for your founder. Do I pull it?”",
        answers: [
          {
            label: "“No. Let it run. I want the seller.”",
            tone: "demon",
            warms: "qingcheng",
            reply:
              "By a quarter past noon Lot Thirty-One stands at a hundred and forty thousand, and a stout man in the third row is mopping his neck. Master Pi has never been so rich in his life. You let him enjoy it for as long as it takes to stand up.\n\nYou ask, pleasantly, if you might first meet the maker.\n\nThe hammer stops in the air. So does Master Pi; and then he is a hat, going out by the side door. “East gate,” murmurs Qingcheng to no one in particular, and somebody in grey puts down a tray.",
          },
          {
            label: "“Say that the bowl has been taken ill.”",
            tone: "neutral",
            warms: "sutang",
            reply:
              "Qingcheng drafts the bulletin with a perfectly straight face. ‘Lot Thirty-One passed a restless night. There is some crazing. It may receive no visitors.’ Su Tang has it all round the harbour by breakfast, and by noon there are flowers on the steps, two physicians, and a lady in black who claims to have known it well.\n\nLinyu watches the crowd from behind a curtain with her sleeve stuffed in her mouth. “It’s gone up,” she gasps. “Sect Master, it’s gone up thirty thousand! It’s only got a chill!”",
          },
          {
            label: "“Pull it. I’ll tell them why myself.”",
            tone: "righteous",
            warms: "zhaolinyu",
            reply:
              "At noon you stand on the rostrum, and tell four hundred bidders that the papers are false and the house will not sell a lie with Cloudpeak’s name on it.\n\nThere’s an uproar. In the third row a stout man named Master Pi clutches his heart, is helped out for air, and proves to be a remarkably good runner.\n\nLinyu has gone white. “That cost me four per cent of the year,” she says. Click. She looks at what she has just worked out, and sweeps the beads back to nothing. “I’d have done it for five.”",
          },
        ],
      },
      {
        title: "The Chicken",
        place: { art: "cities/qingyun_market", name: "Kiln Lane, below Cloudpeak" },
        pages: [
          {
            by: 0,
            say: [
              "Master Pi, when found, was up a tree. He has been most forthcoming. “He buys them by the crate, my lord,” says Qingcheng. “He knows nothing about the maker, except that she gives him soup.” Su Tang could have told you that. She has been leading the way for the last half mile. She knows where the kitchen gets its bowls.",
              "The bowl travels in a sling, with a hot-water bottle, because Su Tang says that one ought to do a thing properly.\n\nShe has been leading the way since the crossroads. “Everyone wants to know where it came from,” she tells the others over her shoulder. “Nobody asked me where we buy them. They’re three coppers. You get thirteen for a dozen if you say something nice about the cat.”",
              "Having told the truth from a rostrum, you now have to find out what it is. It’s Su Tang who knows the way. “It’s where the kitchen gets them,” she says, trotting ahead. “I did try to say.”\n\nLinyu, who has never in her life walked to a supplier’s, is looking at her boots. “Three coppers,” she keeps repeating. “Three coppers. I had it on velvet.”",
            ],
          },
          `Granny Duan has one good eye, a cat, and four hundred Lot Thirty-Ones drying on planks in the sun. “Founder of what, dear?” she says.\n\nShe sells the sound ones to the sect’s kitchens. The cracked ones go to that nice Master Pi, who gives her two coppers each, out of pity, and never minds what state they’re in.\n\nLinyu’s fingers go to her abacus. Two coppers on one side, ninety thousand on the other. She doesn’t click it. She lays her palm flat across the beads, and holds them still. “He soaks them in tea,” she says, very evenly, to Qingcheng. “For a month,” says Qingcheng. “My dear, I shall soak him.”`,
          `You ask her why she makes them that shape. “That’s just how they go, dear. It’s how my mother’s went, and hers.” There was somebody up the hill, long ago, who wanted them so: low, for a small hand to get round, and heavy in the foot, so that they wouldn’t tip.\n\nAnd the mark? “Oh, that’s not a mark. That’s the chicken. You have to do the chicken or it isn’t finished.” It was supposed to be a phoenix. There had been tears about it, once.\n\nYou find that you are holding a wet bowl in both hands. Linyu has taken the other side of it, and shut her eyes. “It’s not a fake,” she says slowly. “It’s just new.”`,
        ],
        ask: "“The harbour still expects a Lot Thirty-One, my lord,” says Qingcheng, buttoning her gloves. “The next sale is on the fifteenth. Do tell us what we’re putting on the stand.”",
        answers: [
          {
            label: "“Granny Duan. And all four hundred.”",
            tone: "righteous",
            warms: "sutang",
            reply:
              "It takes nine carts, a great deal of straw, and the cat. Granny Duan has never seen the harbour. “Will there be a sit-down?” she asks. There will be a chair, Su Tang promises, a proper one, with a cushion, and if anyone keeps her waiting she’s to complain.\n\nThen it strikes Su Tang that this means she’ll be there too, in the front, in the daylight, with nothing to carry. She walks the next mile without a word, which has never happened before.",
          },
          {
            label: "“The same bowl. With a truthful card.”",
            tone: "neutral",
            warms: "zhaolinyu",
            reply:
              "“At the same reserve?” says Linyu. At exactly the same reserve, you tell her.\n\nShe looks at you as other women might look at a balcony by moonlight. “That’s never been done,” she says.\n\nClick. “Nobody’s ever simply said it.” Click, click. “They’ll laugh. They’ll laugh for about as long as it takes to boil an egg, and then somebody will think, what does she know?” She writes the card herself, in the cart, and crosses out one word after another until there are hardly any left.",
          },
          {
            label: "“Fetch Master Pi. He’s going to bid.”",
            tone: "demon",
            warms: "qingcheng",
            reply:
              "“On his own forgery?” Qingcheng stops with one glove on. “Up to the reserve and past it? With what money, my lord?” With what he made on the others, you say. There must have been others.\n\nThere were nine. She has the list in her sleeve; she had been waiting to see if you would ask. “I’ve a vacancy for a cruel man,” she says pensively, drawing on the second glove, “and I keep having to fill it with a fair one. It’s far more expensive for them.”",
          },
        ],
      },
      {
        title: "Going Once",
        pages: [
          {
            by: 1,
            say: [
              "Granny Duan sits beside the rostrum in borrowed silk, with the cat. Behind her the bowls go up to the rafters, all four hundred, and the smell of clean clay has got the better of the incense.\n\nIn the front row, on a gilt chair, sits Su Tang. She’s holding on to it with both hands. She has been told by three separate people that she needn’t pour.",
              "The new card is in Linyu’s own writing. ‘Lot 31. A bowl. Made this spring by Duan, of Kiln Lane. Reserve: ninety thousand.’ The room reads it and roars. Linyu, up on the rostrum, waits. She doesn’t smile. Little by little the laughter goes ragged, and people begin glancing at each other.\n\nSu Tang is in the front row. Someone took her for a lady, and she hasn’t liked to correct him.",
              "Master Pi is shown to the best seat in the house by two softly spoken people in grey, one of whom puts a paddle in his hand and closes his fingers round it. He has already bid sixty thousand. He doesn’t seem to know how it happened.\n\nSu Tang, in the front row to point him out, has been given a cushion, and keeps patting it.",
            ],
          },
          `“It’s a kitchen bowl!” somebody shouts from the back. And others take it up. A kitchen bowl! “It is!” Su Tang is on her feet.\n\nShe hadn’t meant to be. “It is a kitchen bowl! I’ve poured ten thousand cups into that bowl, and it’s never tipped! When you’ve been standing since dawn, and your hands are like raw fish, it’s low enough to hold. I thought that was luck. It isn’t luck! Somebody sat down and thought about who’d be holding it, and nobody ever told us!” Four hundred of the richest people in the Nine Provinces are staring at her. She notices. “...Hm,” says Su Tang, very coldly, and sits down.`,
          `“I’ve trained agents for nine years, my lord,” Qingcheng breathes at your shoulder, “and I never saw one take a room by telling it the truth. I shall have to revise the syllabus.” Her eyes are extremely bright.\n\nLinyu has the hammer in the air. She has forgotten that she’s holding it. Granny Duan’s good eye has travelled along the front row and come to rest upon you, and she’s looking at your hands: at how, without noticing, you have picked up the nearest bowl, low down, with your thumb in the place that was made for a thumb.`,
        ],
        ask: "“Sect Master,” says Linyu, “it has your sect’s name on it, right or wrong. So you tell the room. What is it?”",
        answers: [
          {
            label: "“In my opinion? It’s from Cloudpeak.”",
            tone: "neutral",
            warms: "qingcheng",
            reply:
              "Every word of that is true, and it goes through the hall like a torch through a hayloft. You decline to say more. You look, if anything, a trifle bored.\n\nIt is knocked down at two hundred and six thousand, to a collector who weeps. Granny Duan has a new roof out of it, and a stove, and, in the end, the lane.\n\n“You said nothing false,” Qingcheng observes in the carriage. “I checked it twice.” She turns her head to the window. “You didn’t say how you knew, either. I shan’t put it on the file.”",
          },
          {
            label: "“It’s a bowl. Would someone pour?”",
            tone: "righteous",
            warms: "zhaolinyu",
            reply:
              "Su Tang gets there first; and for the look of the thing she makes it the good oolong. You drink. You pass it down the row. By the time it has reached the back, somebody has asked if he could buy one, just to use. “Three coppers,” calls Granny Duan. “But you must say why you want it,” says Linyu.\n\nShe hadn’t planned to. She comes down from the rostrum and sits behind a plank with four hundred bowls, no abacus and her sleeves pushed up, and she’s still there when they light the lamps, arguing with a duke about his mother’s soup.",
          },
          {
            label: "“Mine. Ninety thousand. Next lot.”",
            tone: "demon",
            warms: "sutang",
            reply:
              "Nobody bids against you. One or two people seem to consider it, and you look at them.\n\nThe ninety thousand goes to Granny Duan, in a wheelbarrow. The bowl goes home in Su Tang’s apron and up on to the kitchen shelf with the other forty.\n\nCollectors still write. They ask in what vault you keep it, in what light, at what degree of damp. You have no idea which one it is. Su Tang does. It turns up beside your elbow, on bad evenings, with something hot in it, and she’ll never say.",
          },
        ],
      },
    ],
    ends: [
      "Asked before the whole Jade Harbour sale what Lot Thirty-One was, the Sovereign gave a truthful opinion and no explanation. It fetched two hundred and six thousand, and the potter bought the lane.",
      "Lot Thirty-One was withdrawn when the Sovereign drank from it. Four hundred like it were then sold across a plank by the mistress of the house, at three coppers each, to anyone who could say why.",
      "The Sovereign paid ninety thousand for a three-copper bowl from Kiln Lane, and had it put back on the kitchen shelf. It is in daily use, and nobody will say which it is.",
    ],
    later: [
      {
        who: "zhaolinyu",
        talk: {
          id: "zhaolinyu_rt_bowl",
          line: "I’ve bought one of Granny Duan’s bowls for my desk. Three coppers. I haggled, and she put it up to four. *Click.* I shut my eyes and held it, Sect Master. There’s still somebody there. It’s most irregular.",
          replies: [
            { say: "Who do you find there?", back: "Someone who worried about small hands. *She turns the bead back, very quietly.* I looked for a price on that. I looked for a whole evening. I’ve marked it down as ‘not for sale’, and it isn’t even mine." },
            { say: "She out-haggled you?", back: "She said nothing at all! She looked at the bowl, and she was sorry to see it go! It was devastating. I’ve tried it on two dukes since." },
          ],
        },
      },
      {
        who: "qingcheng",
        talk: {
          id: "qingcheng_rt_bowl",
          line: "Master Pi writes provenances for me now, my lord. Backstories, for agents. They’re superb. His last included a grandmother so convincing that I caught myself wondering whether she was well.",
          replies: [
            { say: "You hired the forger?", back: "I’d have been a fool not to. He’s paid in full, monthly, and a third of it goes to Kiln Lane. He believes that’s a tax. Everyone believes in a tax, if it has a stamp on it." },
            { say: "You saw me turn it over", back: "I saw a man look at the underside of a bowl. *She smooths her glove along each finger.* I see a great many things, and I sell most of them. That one I’ve mislaid." },
          ],
        },
      },
      {
        who: "sutang",
        talk: {
          id: "sutang_rt_bowl",
          line: "I’ve got to tell you, Sect Master, I look at the bowls now. Every one. Ten thousand times I rinsed that chicken and I never knew it was a chicken! I thought somebody’d had a hiccup.",
          replies: [
            { say: "You were magnificent up there", back: "I was sick in a vase! Afterwards! A really good vase. Lady Zhao says it’s added history. *She’s bright pink, though, and she’s stopped pretending to wipe the table.*" },
            { say: "It might be a phoenix", back: "With those legs? *She turns the bowl over, squints at it, and then she looks at you for a second longer than the joke is worth.* ...All right. It’s a phoenix. A very fierce one." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Hua Qian and Yao Ling: nine nights */
  {
    id: "rt_seedling",
    title: "The Seedling Under Guard",
    place: { art: "halls/herb_terrace_3", name: "The Mystic Herb Terrace" },
    cast: ["huaqian", "yaoling"],
    hook: "An assassin is hired to protect a sprout",
    parts: [
      {
        title: "Something to Say",
        pages: [
          `It’s about the size of a fingernail: two leaves, on a stem as dark as wine. Yao Ling has put it in the best pot on the terrace, and is lying on her front in the wet to look at it. “It’s very shy, Sunlight. It came up by itself under the east eave. It has to have somebody by it for nine nights, all night, or it’ll give up. And I can’t! I go to sleep when the dew does!”\n\nShe props her chin on her fists. “Who do we know who never sleeps?” Both of you look up. On the ridge of the roof, against the stars, there has for some time been a shape that isn’t a chimney. “No,” says Hua Qian.`,
          `She comes down all the same. “Who do I kill?” “Nobody! Slugs.” “Slugs.” “And you’ll have to talk to it. It doesn’t hear me; I’m too much like a plant. It thinks I’m weather.” Hua Qian crouches.\n\nThe sprout, very slightly, leans towards her. “What is it?” “I don’t know,” says Yao Ling, who is three hundred years old and a dreadful liar. Beside her ear a small white daisy opens, looking guilty.\n\nHua Qian’s eyes go to the daisy, and up to the east eave, where the tiles are worn smooth in one place about the width of a person sitting. “My eave,” she says.`,
          `She does it by the book. Five knives in a ring round the pot. Her back to the wall, her breathing slowed to nothing. You stay to watch, since nobody has told you to go.\n\nAn hour passes. The sprout begins to droop. After another half hour it’s lying on the soil like a dropped thread, and Hua Qian looks round at you with something you have never seen before on that face.\n\nIt’s panic. “It’s dying. I’m only sitting.” “You’ve got to say something!” hisses Yao Ling, from behind a water butt, where she’s supposed to be asleep.`,
        ],
        ask: "“Guild taught me eleven ways to be quiet,” says Hua Qian. She’s asking you, and it costs her. “What do people say? To a leaf?”",
        answers: [
          {
            label: "“Give it a report. What do you see?”",
            tone: "neutral",
            reply:
              "Her shoulders come down. That she can do. “Two guards. North wall,” she tells the sprout, out of the side of her mouth. “One’s got a cold. Lamp in the kitchen. Someone’s stealing pie. Cat on the wash-house. Fat one.” A leaf lifts off the soil.\n\nShe stares at it. “...Second cat,” she adds cautiously. The other leaf comes up as well.\n\nFrom behind the water butt there is a squeak, hastily muffled.",
            warms: "yaoling",
          },
          {
            label: "Sit down in the wet and go first",
            tone: "demon",
            warms: "huaqian",
            reply:
              "You lower yourself on to the cold flags in your good robe, and tell the sprout about your day. You leave nothing out: the elder who fell asleep in the middle of his own complaint, the soup, the letter that you haven’t answered.\n\nHua Qian watches your mouth, narrow-eyed, as she’d watch an unfamiliar sword form. “That’s it? You just go on?” You just go on, you tell her. The sprout is standing straight up. “No point to it,” she says. But she shuffles her stool in closer, so as to hear about the elder.",
          },
          {
            label: "“Something true that nobody’s asked you.”",
            tone: "righteous",
            warms: "huaqian",
            reply:
              "She takes so long about it that you think she has refused. “I like buns,” says Hua Qian.\n\nThe sprout sits up. You would swear to it. “Red bean.” It puts out the beginning of a third leaf, there and then, a tiny red spike. She pulls back her hand as if it had gone off. “It’s... did I do that?”\n\n“Mm-hm!” says the water butt. “With buns?” “It isn’t fussy!” Hua Qian looks down at the thing between her boots. “Paid for them, too,” she tells it, lower. “The last ones.”",
          },
        ],
      },
      {
        title: "The Sixth Night",
        pages: [
          {
            by: 0,
            say: [
              "For five nights the sprout is kept fully informed. It knows the watches, the cats, and whose window is lit too late. By the third night the reports have started to contain opinions. By the fifth she’s doing the voices.\n\nIt’s up to her knee, with a leaf, Yao Ling says, for every single person on the north wall. And on the sixth night Yao Ling comes running for you barefoot, because the terrace has gone quiet.",
              "She does it just as you did. “Got up. Ate. Frightened a merchant. Not on purpose,” you hear her telling it, as you go by with your lamp.\n\nBy the fifth night there is more of it. What the merchant had said; what she’d have liked to say. The plant is up to her knee, and has stopped drooping even when she stops for breath.\n\nAnd on the sixth night Yao Ling comes running for you, barefoot, because the terrace has gone quiet.",
              "The buns led on to a goose. The goose led to a wedding, where she once had to sing. By the fifth night she’s telling it things in a voice you can hardly hear from the path, and you do the decent thing and don’t try to.\n\nIt’s up to her knee now, all leaf, and leans on her shin like a dog. And on the sixth night Yao Ling comes running for you, barefoot, because the terrace has gone quiet.",
            ],
          },
          `There is a bud. It’s long and dark, shut like a fist, and a sweetness is coming off it that catches at the back of the throat.\n\nHua Qian is standing over it with a knife. “I know what it is.” She turns back her own collar and shows you the seam.\n\nThe stitches are worn through, and there’s nothing in it. “Blood lotus. Pavilion sews one into each of us. You go down, it comes up. Feeds on what’s there. Shows them where. So they can keep count.” Her voice is quite flat. “It dropped out. My eave. It’s mine, Ling. You’ve had me watering my grave.”`,
          `Yao Ling doesn’t move away from the knife. All along the terrace, flowers have shut. “I knew the smell,” she says. “I knew on the first day.” “You knew.” “I asked it what it was for, and it said it didn’t know yet. Nobody ever talks to them! They come up in the middle of the worst thing that’s ever happened, and no one says a word to them, so that’s all they ever learn.”\n\nShe’s crying, in the way that she does, without appearing to notice it. “This one’s had five nights of you. It knows about the cats. I only wanted to see what it would be, if somebody told it something else first.”`,
        ],
        ask: "The knife hasn’t moved. Neither have Hua Qian’s eyes. “Cut or keep,” she says to you. “Quick. This hand’s no good at waiting.”",
        answers: [
          {
            label: "“Three more nights. I’ll sit them too.”",
            tone: "righteous",
            warms: "yaoling",
            reply:
              "You put your hand round hers, knife and all. It’s icy. She lets you, for about a breath and a half; for her that’s a long time. “Three,” she says. “Then I decide.” You fetch the other stool. Yao Ling fetches a blanket, and falls asleep on both your feet, with her hair putting out leaves.\n\nTowards dawn Hua Qian clears her throat. “This is him,” she tells the bud, stiffly, tipping her head at you. “The one I didn’t.”",
          },
          {
            label: "“Your grave, your blade. I won’t say.”",
            tone: "demon",
            warms: "huaqian",
            reply:
              "You take the lamp, and Yao Ling by the wrist, and you go. It’s the hardest thing that you have done all week.\n\nFrom the arch you look back. She’s where you left her, a cut-out in the starlight, with her arm raised. She stands so for one whole watch.\n\nThen the arm comes down, very fast, and there’s a small wet noise. In the morning there are two halves of a slug on the flagstones, and a knife stuck upright in the soil beside the stem, like a stake put in to help it grow.",
          },
          {
            label: "“And who’ll hear the end of the story?”",
            tone: "neutral",
            reply:
              "The knife stays up. “What story?” Whatever you were in the middle of, you tell her. It has its leaf cocked.\n\nIt has, too. Hua Qian looks at it for quite a time. “...Man on a roof,” she says at last, grudgingly. “I’d got to where he sneezes.” “And what happened?” whispers Yao Ling, who can’t help it.\n\nThere’s a silence, and then a click as the blade goes home. “Sit down,” says the finest killer in the Nine Provinces, crossly. “Both of you. I’m not telling it twice.”",
            warms: "yaoling",
          },
        ],
      },
      {
        title: "The Ninth Night",
        pages: [
          {
            by: 1,
            say: [
              "You sit the seventh with her, and the eighth. She takes the hours to dawn, and you take the ones when nothing happens, and you learn that she shares a blanket as others share a border.\n\nOn the ninth there’s a frost coming. Hua Qian puts her own coat round the pot, then her scarf. By midnight she’s sitting there in her shirtsleeves, with both hands cupped about the bud, breathing on it.",
              "No one says anything to her about it. On the seventh night she’s back on her stool, and on the eighth. She has moved the ring of knives outwards, to take in Yao Ling’s end of the terrace as well.\n\nOn the ninth there’s a frost coming. When you go up at midnight she’s in her shirtsleeves; her coat is round the pot, and she’s got both hands cupped about the bud and is breathing on it. “Don’t look,” she says.",
              "The man on the roof takes two more nights to tell. He turns out to have been a very bad thief with a very good cat. Yao Ling cries at the end. The bud has swollen to the size of a pear.\n\nOn the ninth there’s a frost coming. By midnight Hua Qian has put her coat round the pot, and her scarf, and she’s in her shirtsleeves with both hands cupped about the thing, breathing on it.",
            ],
          },
          `That’s why, when it comes, she hasn’t got a hand free.\n\nIt comes over the wall at the fourth watch: a goat, a large one, loose from the lower village, and it has smelt something green. You are too far off. Yao Ling is asleep.\n\nThe goat puts out its neck, and the most silent woman in the Nine Provinces throws herself between, with nothing in either hand, and bellows. “SHOO!” Every bird on the mountain goes up. Lamps come on as far down as the gate.\n\nYao Ling sits up with grass in her hair, sees who it is, and goes and looks that goat in the eye, from very close, for longer than is comfortable. It leaves by the way it came.`,
          `In the first light, it opens. Nobody breathes. It isn’t red. It isn’t white, either. It’s the colour that a wet roof goes just before sunrise, and down the edge of every petal there runs one thin crimson line, as if someone had begun to write a thing and thought better of it.\n\nHua Qian bends down, slowly, braced as for a blow. You know what she’s expecting. The Pavilion used to burn lilies.\n\nShe sniffs. She sniffs again. She looks up at you, entirely at a loss. “Red bean,” she says.`,
        ],
        ask: "“It’ll seed by noon!” says Yao Ling. “A whole handful. There’s never been any like them. What shall we do with them?” Hua Qian is looking at you.",
        answers: [
          {
            label: "“One goes back in your collar.”",
            tone: "neutral",
            warms: "huaqian",
            reply:
              "She thinks about it. Then she sits down on the flags, bites off a thread and does it herself, in stitches a surgeon would weep at. “If I go down,” she says round the needle, “it knows about the cats.”\n\nShe tugs the seam to test it. “Wouldn’t be a bad thing to come up. Somewhere. Someone’d walk by. Smell buns.” The rest go to Yao Ling, who plants them on the back terrace, among all the people she doesn’t want to forget. She says it’s only for the drainage.",
          },
          {
            label: "“Plant them by people’s doors.”",
            tone: "righteous",
            warms: "yaoling",
            reply:
              "“Whose doors?” says Hua Qian. Anyone’s, you tell her. She’ll have to ask.\n\nIt takes her a fortnight. You hear about it from all sides: the two small knocks, and the long wait, and on the step the Blood-Lotus assassin, at attention, with a trowel. “Hua Qian,” she says to each of them. “Brought a plant.” She’s been made to stay to supper four times.\n\nOf an evening now the lane below the gate smells faintly of a bakery, and on the kitchen sill there’s one that leans, whenever a certain person is on the roof.",
          },
          {
            label: "“Send them to everyone the guild sewed.”",
            tone: "demon",
            reply:
              "She knows where they are. She knows where every one of them sleeps. She writes the notes herself, and they are all alike. ‘Not a threat. Water it. Talk to it.’ They go out by night, one seed to a window.\n\nFor a month there’s nothing. Then one morning a knife is found on the sill of the gatehouse, an old one with a red cord, wiped clean and laid down very straight. Beside it there’s a scrap of paper. ‘Mine likes the sea,’ it says.\n\nHua Qian carries that about for days. She has to ask Yao Ling what one writes back.",
            warms: "huaqian",
          },
        ],
      },
    ],
    ends: [
      "The blood lotus that Hua Qian had guarded for nine nights opened without a drop of blood in it. At the Sovereign’s word she sewed one of its seeds back into her own collar, where the old one had been.",
      "The seeds of a blood lotus that had never tasted blood were planted by the doors below Cloudpeak’s gate. The Sovereign had required that Hua Qian knock at each of them, and ask.",
      "Seeds of the gentle blood lotus were sent, at the Sovereign’s bidding, to all those who had been marked with the other kind. One knife has been handed in so far, and some letters.",
    ],
    later: [
      {
        who: "huaqian",
        talk: {
          id: "huaqian_rt_sprout",
          line: "It’s still up there. Terrace. Third pot. Went past last night. Wasn’t going to stop. Stopped. Told it there’s a new guard and he whistles. It put out a leaf. For a whistler.",
          replies: [
            { say: "You talk to it still?", back: "Report to it. Different thing. *She turns a knife over, and back.* ...It leans, when I come. Nothing’s ever leaned. People lean the other way." },
            { say: "You talk more yourself, too", back: "Do I? Hm. Nineteen words, just now. Used to be a week’s worth. That’s nine nights of practice. Blame the leaf." },
          ],
        },
      },
      {
        who: "yaoling",
        talk: {
          id: "yaoling_rt_sprout",
          line: "I told Hua Qian a fib, Sunlight, and she forgave me, and I’ve been trying to grow her a thank-you ever since. It keeps coming up as a radish. I think that’s just what she’s like, underneath.",
          replies: [
            { say: "Why didn’t you tell her?", back: "She’d have been so kind to it. She’d have cut it straight away, to keep us safe. *A leaf uncurls at her temple.* I’m three hundred. Now and then I know what I’m doing. It’s about one time in five." },
            { say: "She’d love a radish", back: "She did! She put it in a vase! She stood in front of it for ever so long, and then asked me, ‘Was it you?’ I’ve no idea what she meant. I said yes. It seemed to be the right one." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Liu Qing and Bai Zhan: a letter */
  {
    id: "rt_forty_miles",
    title: "Forty Miles Late",
    place: { art: "cities/jade_harbor", name: "The Caravan Yard, Jade Harbour" },
    cast: ["liuqing", "baizhan"],
    hook: "A sealed letter turns up, twenty years late",
    parts: [
      {
        title: "The Floor Under the Floor",
        pages: [
          `Bai Zhan puts an old strongbox on your table. “Came with a wagon. Second-hand. Box had a floor, Captain. Floor had a floor.” In between there were four coppers, a dead moth and a letter, sealed. He turns it round for you and sets one thick finger under the front of it.\n\n“Been learning to read. Got this far.” He takes his time. “‘To. Kang. Mei. At the. Three. Geese.’ That’s an inn. Fourth Pass road. Forty miles.” He taps the date in the corner. It’s twenty years old. “Somebody gave that to somebody to carry,” says Bai Zhan. “That’s not a letter, Captain. That’s a debt.”`,
          `Liu Qing has been passing, as she calls it. She takes the thing by its edges and tilts it to the window, and doesn’t so much as test the seal. “It’s good paper, and he was poor; he’ll have bought the one sheet. He’s sealed it with his thumb. He wrote her name three times as slowly as the rest. And there’s something flat inside. Ribbon, shall we say?”\n\nShe puts it down again on the far side of the table from herself. “Burn it, Captain.” “No.” “She’s had twenty years to get over whatever didn’t come. I used to sell letters, my dear man. I know what they weigh, when they’re dropped through somebody’s roof.”`,
          `It’s as near to a quarrel as two very courteous people can get. He has folded his arms. She has folded a napkin, into a shape that you suspect means something rude. “Been paid for,” says Bai Zhan. “It gets there.” “And if she’s happy?” “Then she’s happy, and she’s got a letter.”\n\n“How simple it must be, to be made of wood.” She smiles at him, quite kindly. “It’s nothing to me, of course, one way or the other.” And after it come two small hummed notes, falling. You have known her long enough to have learned what it means, when Liu Qing hums at the end of a sentence.`,
        ],
        ask: "The letter lies between them, no bigger than a playing card. “Captain?” says he. “Patron?” says she.",
        answers: [
          {
            label: "“Saddle up. We’re leaving tonight.”",
            tone: "demon",
            warms: "baizhan",
            reply:
              "Bai Zhan is out of the door before you have finished standing up. It’s been late for twenty years, you tell Liu Qing. It’s not going to be late by one more night on account of anybody in this room. “How forceful,” she says. She looks at the letter, and she looks at the rain. “I’m not coming, naturally.” Hm, hm.\n\nShe’s in the wagon when you get there, on the driver’s side, in a hooded cloak, with a hamper. She had packed for three.",
          },
          {
            label: "“It’s hers. It isn’t ours to burn.”",
            tone: "righteous",
            warms: "baizhan",
            reply:
              "Bai Zhan nods, once, as at a wheel that has been put on straight.\n\nLiu Qing lets out her breath through her nose. “No,” she says. “I suppose that it isn’t.” She unfolds the rude napkin and folds it up again into something plainer, and wraps the letter in it, so that the corners won’t rub.\n\n“Then I’d better come. The pair of you would hand it to her as if it were a sack of rice.” “Wouldn’t throw it,” says Bai Zhan, stung. “My dear, you’d ask her to sign.”",
          },
          {
            label: "“Find out first who lost it, and why.”",
            tone: "neutral",
            warms: "liuqing",
            reply:
              "That interests her, in spite of herself. She has the box’s whole history by supper: a hauling firm on the pass road that went under, sold up, was sold on. “The wagon had one driver, patron, for all its working life. Would you care to guess where he’s employed now?”\n\nShe turns to Bai Zhan, and for once she takes no pleasure in knowing something first. “He drives your third wagon, Captain. He’s been sitting twenty feet away from that box since the spring.” Bai Zhan says nothing. He gets his hat.",
          },
        ],
      },
      {
        title: "Horse. Rain. Late.",
        place: { art: "zones/ironback_ravine", name: "A Camp on the Fourth Pass Road" },
        pages: [
          {
            by: 0,
            say: [
              "You make twenty miles by midnight and camp under a wet cliff with the third wagon, which was going that way already. Liu Qing’s hamper has a cloth in it, and real cups. Bai Zhan brings the strongbox over to the fire to keep it dry.\n\nOld Nian, who drives the third wagon, looks up from his bowl and sees it. He gets to his feet and walks off into the dark.",
              "You go up with the next caravan, at a walk, because Bai Zhan won’t overwork a horse even for a debt. At night they make a fire under the cliff. The drovers sing their inventories. Bai Zhan brings out the strongbox and sets it down in the light, and thinks no harm of it.\n\nOld Nian, who drives the third wagon, looks up from his bowl and sees it. He gets to his feet and walks off into the dark.",
              "Bai Zhan won’t send for the man. You go up with the caravan yourselves, and he waits until there’s a fire, and supper has gone round. Then he puts the box down in the light, in front of everyone, and says nothing at all.\n\nOld Nian of the third wagon looks at it over his bowl. He gets to his feet and walks off into the dark.",
            ],
          },
          `Bai Zhan goes after him. He doesn’t hurry; his leg’s bad in the wet. It’s a quarter of an hour before they come back, and he has put his coat round the old man’s shoulders.\n\n“It was a lad called Huo Sen,” says Nian to the fire. “From the salt yard. He ran along beside the wheel to give it me. ‘You can’t miss her,’ he says, ‘it’s written on the front.’” “I’d told the firm I could read. You didn’t get the road else. I had that up and down the pass all winter. And I never asked anybody. I thought, if I ask, they’ll see me asking.”`,
          `The fire spits. Bai Zhan feels in his shirt, takes out a copybook, wrapped up in oilcloth, and puts it on the old man’s knee. The first page says HORSE, and RAIN, and LATE, with LATE crossed out and done again. “Started last year,” he says. “Thirty-three.”\n\nLiu Qing has left off humming. “When I was first on the boat,” she remarks to the kettle, quite lightly, “I used to sit where I could see the bank, since that’s where the post came. I’d decided that my father had written, you see. It was only slow. I was eleven before I stopped looking.” She warms her fingers on the cup. “I think I should have thrown the man in the river, if he’d come. And then I’d have gone in after the letter.”`,
        ],
        ask: "“She’s still there,” says Nian. “Kang Mei. Keeps the Three Geese now. I’ve had soup off her every month for twenty years, and never once looked at her straight.”",
        answers: [
          {
            label: "“And the lad from the salt yard?”",
            tone: "neutral",
            warms: "liuqing",
            reply:
              "Everybody looks at Liu Qing. She turns her cup round. “I may have asked,” she says. “In passing. He’s chief clerk there now. He never married, he has a cough in the winter, and he’s respected by his mule. Every spring he goes to the stationer’s and buys one sheet of good paper. Just the one.”\n\nNobody says anything. “The stationer thinks he must be a poet,” says Liu Qing, and finds that she has to go and see to something in the wagon.",
          },
          {
            label: "“Then you’ll give it to her yourself.”",
            tone: "demon",
            warms: "baizhan",
            reply:
              "The old man goes the colour of the ash. You don’t soften it. Nor do you look away from him, and after a while he sees that this isn’t a sentence you’re passing. It’s the only door out of the thing, and you are holding it.\n\n“She’ll never give me soup again,” he says. “Might not,” says Bai Zhan. “You’ll have looked at her, though.” He puts another log on. He moves over so that his shoulder’s against the old man’s, on the windward side, and there he stays until it’s light.",
          },
          {
            label: "“We’ve all night. Teach him the front.”",
            tone: "righteous",
            reply:
              "So that’s how you spend it. Bai Zhan holds the lantern. Liu Qing, who writes nine kinds of love letter for nine kinds of fool, kneels in the mud in a cloak worth a horse, with her hand over an old drover’s hand, drawing it in the ashes with a stick. “Down. Across. Now, that’s her roof.” ‘Kang’ takes him until the second watch, and ‘Mei’ until the fourth.\n\nWhen he’s got it, he says it over to himself, astonished, looking at the mark. He has been carrying it for twenty years, and he’s never known what it said.",
            warms: "liuqing",
          },
        ],
      },
      {
        title: "The Three Geese",
        place: { art: "cities/ashfall_waystation", name: "The Three Geese, Fourth Pass" },
        pages: [
          {
            by: 1,
            say: [
              "Bai Zhan carries it in. He’s combed his hair with water. The inn is warm, and smells of onions, and the woman behind the counter is forty-three, broad in the shoulder, with flour to the elbows.\n\nHe gets as far as her name. Then Old Nian, who was going to wait outside, pushes past him in his wet boots and says the rest of it for him, all in one breath, with his hat crushed against his chest.",
              "Old Nian goes in first. The inn is warm, and smells of onions, and the woman behind the counter is forty-three, broad in the shoulder, with flour to the elbows. “Soup, Nian?” she says, without turning. “No,” says Nian. “Look at me a minute, would you, Mei?” She turns round.\n\nHe looks at her straight; it takes all he’s got. Then he holds it out to her and tells her how long he’s had it.",
              "The inn is warm, and smells of onions, and the woman behind the counter is forty-three, broad in the shoulder, with flour to the elbows. Old Nian stops in front of her.\n\nHe lays the letter on the counter, sets a finger under it, and reads, like a man crossing a river upon stones. “‘To. Kang. Mei.’” He looks up. The tears are running into his beard. “I couldn’t before,” he says.",
            ],
          },
          `She reads it standing up. There’s a blue ribbon in it, gone white along the fold. “‘I’ve the promise of a room,’” she reads aloud, slowly, “‘and a share in a mule. If you’d have me, put a lamp in the end window, and I will come up on the first dry day. If there’s no lamp I’ll know, and not trouble you.’” She turns it over, but that’s all there is. “Well, I’d have said no,” says Kang Mei. “I was twenty-three. I wanted to see the sea.”\n\n“Did you?” asks Liu Qing, in an odd voice. “I did. It’s very big.” She laughs, and wipes her eyes with her wrist, and gets flour in them. “But I’d like to have been asked. All this time I’d thought nobody had.”`,
          `Nian gets his soup. She puts it down in front of him rather hard, and then she puts her hand on top of his head for a moment, as if to see whether it would hold.\n\nBai Zhan has gone out for an armful of wood that nobody wanted.\n\nLiu Qing is on the bench under the end window, looking down the valley to where, on a dry night, you would be able to see the lights of the salt yard. “He’s there still, you know,” she says, to no one. “I do find things out. It’s a filthy habit.”`,
        ],
        ask: "Kang Mei folds the letter up along its old lines. “Twenty years,” she says to you. “Now what’s a person supposed to do with that?”",
        answers: [
          {
            label: "“Put a lamp in that window.”",
            tone: "righteous",
            warms: "liuqing",
            reply:
              "“After twenty years? He’ll not be looking.” She does it, though. Bai Zhan trims the wick for her.\n\nIt rains the next day, and the next. Liu Qing discovers a number of reasons why she can’t leave yet.\n\nThe third day is dry. A little before dusk there’s a mule on the road, coming up slowly, and a stooped man beside it who has stopped at the bend to do something to his collar. “Shall we say,” says Liu Qing. She tries again. “Shall we say.” And she gives it up, and holds on to your sleeve.",
          },
          {
            label: "“I’ve a fast wagon. Get in.”",
            tone: "demon",
            warms: "baizhan",
            reply:
              "She doesn’t even take off her apron. It’s forty miles in the dark, with Bai Zhan driving, and she stands up behind him the entire way, whooping at the corners. The sea, she shouts to you, was nothing to it.\n\nAt sunrise she walks into the salt yard, with flour in her hair, up to a grey clerk with a cough. “It’s no,” she tells him. “It was no then, and I thought you should know. Now, have you had any breakfast?” He had not.",
          },
          {
            label: "“Answer it. Say the post’s been bad.”",
            tone: "neutral",
            reply:
              "Liu Qing has paper, of course. ‘Yours of twenty years ago to hand,’ writes Kang Mei. ‘The post has been bad. What was the mule called?’ The answer is back within four days. The mule was called Duchess. It is two pages long, and it’s chiefly about the mule.\n\nThey write every month now. It goes up and down with the third wagon, and Nian reads out the front of each one, to the whole inn, before he’ll let go of it.",
            warms: "baizhan",
          },
        ],
      },
    ],
    ends: [
      "A letter twenty years late was carried up the Fourth Pass road by the Sovereign’s people. A lamp was put in the end window of the Three Geese, and on the first dry day a man with a mule came up to see it.",
      "The mistress of the Three Geese was driven forty miles through the night in the Sovereign’s wagon to say no to a proposal twenty years old. She stayed to breakfast.",
      "A letter lost for twenty years was delivered at the Three Geese and, on the Sovereign’s advice, answered by return. The two of them have been writing ever since, mostly about a mule.",
    ],
    later: [
      {
        who: "liuqing",
        talk: {
          id: "liuqing_rt_letter",
          line: "I had a letter today, patron. It was from Old Nian. ‘To. Liu. Qing.’ That was all, there was nothing inside. He’d only wanted to show me that he could do mine. I’ve been quite useless ever since.",
          replies: [
            { say: "So the post came after all", back: "So it did. *She turns her face towards the window, and doesn’t hum.* Only twenty-two years, by the bank road. I sat where I could see it come, my dear. I hadn’t noticed that I still do that." },
            { say: "You wanted to burn that letter", back: "I did. I’d have been terribly graceful about it. Shall we say I’m glad there was a plank in the room? Don’t tell him I said plank." },
          ],
        },
      },
      {
        who: "baizhan",
        talk: {
          id: "baizhan_rt_letter",
          line: "Nian’s on page nine of the copybook, Captain. I’m on fourteen. He’s catching up. Sat across the fire last night, the two of us, doing ‘delivered’. *Nod.* It’s a swine, that word. Worth having.",
          replies: [
            { say: "You didn’t dismiss him", back: "For what? Man carried a thing for twenty years and never threw it away. Could’ve. Any ditch. That’s who I want on the third wagon." },
            { say: "Any more floors under floors?", back: "Checked every box in the yard. Forty of them. Found a sock. *A pause, level as a road.* Asking round about the sock." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Yun Xi, Shen Lian, Lin Yue: a good night's rest */
  {
    id: "rt_overslept",
    title: "The Village That Overslept",
    place: { art: "realmplaces/azure_mist_valley_mouth", name: "Heron Flats, below Azure Mist" },
    cast: ["yunxi", "shenlian", "linyue"],
    hook: "Sixty people won’t wake up, and all are smiling",
    parts: [
      {
        title: "Five More Minutes",
        pages: [
          `Nobody has got up in Heron Flats for four days. The baker is asleep on his dough. There’s an ox asleep on its feet, with a heron asleep on the ox. All sixty of them, from the headman to the smallest baby, are smiling.\n\nYun Xi stands in the middle of the lane, very white and very upright, with the mist lying close about her hem. “It is one of mine, Sect Master. I know who snores here.” She listens. “None of them is snoring.”\n\nFrom door to door goes Lin Yue with an armful of blankets, tucking in the entire village and feeding its hens. “They’re warm,” she calls, trying to sound glad about it. “They’re all ever so warm.”`,
          `Shen Lian straightens up from the miller, wiping her hands. “Nothing. No poison, no curse, and the pulse of a cat on a stove. I’ve been trying to make people sleep like this for a century, child. I’m insulted.” She uncorks something that would fetch a dead elder out of his coffin, and holds it under his nose.\n\nHe pushes it away. “Five more minutes,” says the miller distinctly. Then he sniffs, and his whole face crinkles up. “Is that burning?” He’s asleep again. “They all say that,” says Lin Yue. She has it written down. Twenty-three sleepers so far, and every one has asked the same question, in the same fond voice.\n\nYun Xi says nothing whatever.`,
          `The mist has crept in under the edge of her robe, you notice, like a dog that has eaten something it shouldn’t have. “Now for the part that isn’t funny,” says Shen Lian, and there’s no silk in her voice at all. “They haven’t had a drop to drink since it began. In two days they’ll wake up ill. In four, some of them won’t.” She got the headman half upright, an hour ago.\n\nHe wept, and begged her to let him go back. He hadn’t finished his supper, he said, and everyone was there.`,
        ],
        ask: "“I can haul them up by the hair, little Sovereign,” says Shen Lian. “It’s ugly, and it works. Or else we find out what’s got hold of them. Which?”",
        answers: [
          {
            label: "“No hauling. Water first, all sixty.”",
            tone: "righteous",
            warms: "linyue",
            reply:
              "Lin Yue has the honey out before you have finished. “A spoonful at a time,” she says, “and stroke the throat, like this, as you’d do for a kitten.”\n\nSo that is how the evening goes: the Sovereign of Cloudpeak, the most dangerous alchemist in the Nine Provinces and the Guardian of Azure Mist, on their knees in other people’s kitchens, with spoons.\n\nYun Xi knows what each of them is called. She says it every time, before she lifts the head. She sounds as though she were asking their pardon.",
          },
          {
            label: "“Then one of us must go to sleep.”",
            tone: "neutral",
            warms: "shenlian",
            reply:
              "“And come back and tell us? Oh, I like that. That’s horribly unsound.” Shen Lian has your wrist already.\n\nThere’s a dispute about who. Lin Yue offers; Yun Xi says no, too quickly. Shen Lian points out that at her age she might not bother to come back.\n\nIt has to be you, therefore. You’re given the miller’s hayloft, and Lin Yue’s own cushion. “If you’re not up by the second bell,” Shen Lian says, settling her fingers on your pulse, “I shall use the song about the monk.”",
          },
          {
            label: "“They have until dawn. Then we haul.”",
            tone: "demon",
            warms: "yunxi",
            reply:
              "Somebody has to say it, so you do. If it makes them weep, then they’ll be alive to do it, and they can hate you for it at breakfast.\n\nYun Xi turns her head and looks at you. You have the feeling that a hundred years have gone by since anybody took a thing like that off her hands.\n\n“Until dawn,” she says. “Thank you. I shall help you to pull.” She walks away quickly down the lane, looking in at the windows, and the mist runs after her, keeping low.",
          },
        ],
      },
      {
        title: "The House With the Bad Roof",
        pages: [
          {
            by: 0,
            say: [
              "It’s in the very last house, long after dark. You have your arm beneath an old man’s neck and a spoon in your hand, and you smell burning.\n\nNot badly; only as if someone had turned away from a pan. You had better go and see to it, you think, quite calmly. You put the spoon down where you’ll be able to find it.",
              "The hay is warm, and Shen Lian’s fingers are cool on your wrist. You’re just about to tell her that it isn’t working, that you never do sleep easily, when you smell burning. Not badly; only as if somebody had turned away from a pan. You had better go and see to it, you think.",
              "Past midnight you find Lin Yue on a doorstep. She’s been awake for two days, and she had sat down just to tie her shoe. She’s smiling. You take her by the hand to pull her up; and you smell burning.\n\nNot badly; only as if somebody had turned away from a pan. You had better go and see to it, you think, quite calmly, and you sit down beside her.",
            ],
          },
          `It’s a small house in flat country, and the roof lets in the rain in two places, into two pans. Round the table sit sixty people, which it doesn’t hold, and does. They shove up for you.\n\nIn the next room somebody is cooking, and making a dreadful job of it. “Is that burning?” they all call out, and a voice calls back, guilty and out of breath and laughing, “No!” And the whole table roars and bangs its spoons.\n\nYou know that voice. You’ve never heard it with the hush gone out of it. You get up and go to the door. She has her back to you, her sleeves tied up and her hair coming down in the smoke, and in a moment she’s going to turn round.`,
          `Shen Lian slaps you. She enjoys it, she tells you later, less than she’d expected.\n\nYou’re lying in the lane, with Lin Yue holding your sleeve in both hands, and Yun Xi has seen your face. “It’s mine,” she says. “The dream. I have had it for years. I did not think it did any harm.” At the harvest blessing she had stood at the valley mouth and wished them all a good night’s rest.\n\nHer mist takes her at her word, and it hadn’t got one to give. So it gave them hers. “And when did you last have it yourself?” asks Shen Lian. “I rest.” “I didn’t ask you that, child.” It’s Lin Yue who speaks, in the end, very small. “You said that you were sleeping. You put it in every letter.”`,
        ],
        ask: "“I cannot simply lie down, Sect Master,” says Yun Xi, straight as a lantern pole. “There are a hundred and eight terraces. Who would hear them?”",
        answers: [
          {
            label: "“I’m closing the valley. Appeal to me.”",
            tone: "demon",
            warms: "shenlian",
            reply:
              "You say it in the tone that has emptied throne rooms. Yun Xi’s eyebrows go up. “On what grounds?” On the grounds that you are the villain of Cloudpeak, you tell her, and may shut whatever you like.\n\nShe can lodge a complaint in the morning. “I shall,” she says faintly. “In writing.” Shen Lian has already taken one elbow. “Oh, I have wanted for years to see somebody do that to her,” she tells you across the top of that immaculate head. “Do it to me some time. I’ll put up much more of a fight.”",
          },
          {
            label: "“We will. Lin Yue, find the quilts.”",
            tone: "righteous",
            warms: "linyue",
            reply:
              "“Us?” says Lin Yue. And then, all at once, as though somebody had set her on her feet: “Yes. Us. I’ll do the lower terraces, I know them all. Senior Brother can do the boundary quarrels, he’s got the face for it. Shen Lian can...” “Frighten them,” says Shen Lian contentedly.\n\nYun Xi looks from one to another of you. She has the expression of a woman who has been carrying a full basin for a very long way, and has just been asked, by a child she taught to walk on wet stones, to hand it over.",
          },
          {
            label: "“First, might you hear one petition?”",
            tone: "neutral",
            warms: "yunxi",
            reply:
              "She can’t refuse a petition. She never has. You take one from the headman’s desk, and Shen Lian reads the title over your arm and has to turn a laugh into a cough. It’s in the matter of the eel ponds.\n\nIt’s in fourteen parts, with annexes. “You had better hear it sitting down,” you say to Yun Xi. “With your feet up,” adds Shen Lian. “It’s very long.” Yun Xi looks at you both. She was not born yesterday; it was a hundred and twenty years ago. “Is there,” she says slowly, “an index?”",
          },
        ],
      },
      {
        title: "Give Me the List",
        place: { art: "realmplaces/azure_mist_valley_terraces", name: "The Guardian’s Pavilion" },
        pages: [
          {
            by: 1,
            say: [
              "You have hung your cloak across the foot of the great stair, and no one has cared to step over it. Up in the pavilion the shutters are closed, for the first time that anyone remembers.\n\nYun Xi lies on her back in the exact middle of the bed, her hands folded, like something carved on a tomb. “I have lodged my complaint,” she tells the ceiling. “I am now resting. You may go.”",
              "From the window you can see Lin Yue’s lantern going to and fro along the lower terraces until late, and hear a great many people being told that they’ll feel better in the morning. She comes up at last, hoarse and glowing.\n\nYun Xi lies on her back in the exact middle of the bed, her hands folded, like something carved on a tomb. “Did the Wen boy take his drops?” she says to the ceiling.",
              "You have got to part nine, annex four, the matter of the second sluice. You’ve read it all in one voice, like rain on a barn. Shen Lian has been asleep since part six, and denies it.\n\nYun Xi lies on her back in the exact middle of the bed, her hands folded, like something carved on a tomb. “He has the sluice on the wrong side,” she says to the ceiling, wide awake. “Do go on.”",
            ],
          },
          `Lin Yue takes off her shoes, climbs up behind her and begins to undo her hair. “Hold still,” she says. “You always fidget at the third twist.” There’s a silence. That was somebody else’s line, for eleven years. “When I was nine and I couldn’t sleep, you used to say, ‘Give me the list, Little Yue, and I’ll hold it for you until morning.’ So give me the list.” It takes a while to start.\n\nThen it comes, in the dark, in a voice that gets lower and lower. The miller’s roof. A widow who has stopped singing. The goat. Whether the frost will come early. Eel ponds. And Lin Yue says it all back to her, one after another: “I’ve got it. I’ve got that one. I’ve got him.”`,
          `She goes in the middle of a word. It’s something about a gate.\n\nThe mist slides out under the shutters like a long breath let go, and away down over the hundred and eight terraces. For a while nothing happens.\n\nThen, very far below, a cock crows, at quite the wrong time; a door bangs; and faintly, all across the flats, you can hear sixty people begin to cough and complain. “Is that burning?” murmurs Shen Lian, lifting her head. It is. She had put some milk on to warm.\n\nYun Xi doesn’t open her eyes. “No,” she says, with the utmost guilt, and smiles.`,
        ],
        ask: "“She’ll be up at dawn, child, apologising to chimneys,” Shen Lian whispers. “That’s tonight cured. What do we do about all the others?”",
        answers: [
          {
            label: "“Let her give it them once a year.”",
            tone: "neutral",
            warms: "yunxi",
            reply:
              "On purpose, you say, and with supper first, and plenty of water by the bed.\n\nThat’s how the valley got a new festival. On Burnt Supper Night every hearth in Azure Mist lets something catch, just a little, and goes to bed early, and they all meet at that table where the rain comes in. It’s the best night of the year, people say. Nobody ever can say why.\n\nThey have asked her to do the cooking. She’s mortified. She’s been practising. “It has to be burnt properly,” she tells you. “There is a knack.”",
          },
          {
            label: "“There’s a house like that. We’ll find it.”",
            tone: "righteous",
            warms: "linyue",
            reply:
              "Lin Yue finds it. It has one room and a half, and the roof’s a disgrace. The headman gives Yun Xi the key. No, he says, they can’t mend the roof. They’ve been told not to.\n\nShe goes on the first day of each month, in an old skirt, down all those stairs and along the level road. There’s smoke before noon.\n\nYou were asked to come on the first one, and sit in the other room. You know your line. You wait until you can smell it, and call out. The answer comes at once, guilty, and laughing.",
          },
          {
            label: "“One day in ten the stair is shut.”",
            tone: "demon",
            warms: "shenlian",
            reply:
              "Your seal goes on the gate. On the tenth day no one climbs to the Guardian of Azure Mist for anything short of blood; whoever has a grievance may take it to the Sovereign, who’ll be sitting on the bottom step.\n\nThey do bring them, too. You’ve ruled upon a hedge, a haunted bucket and a set of wind chimes. On the whole, they say, he’s fair, but he will look at you.\n\nShen Lian comes by with plum wine, to watch. “She was asleep until noon,” she reports. “With her mouth open. It was the loveliest thing that I ever saw.”",
          },
        ],
      },
    ],
    ends: [
      "Azure Mist now keeps Burnt Supper Night each autumn, by the Sovereign’s suggestion, when the whole valley sleeps early and dreams the one dream. The Guardian does the cooking.",
      "A house with one room and a bad roof was found on Heron Flats, and the Sovereign was witness when the key was given to the Guardian of Azure Mist. The roof is not to be mended.",
      "The Sovereign had the great stair of Azure Mist shut one day in every ten, so that its Guardian might sleep. On those days he hears the valley’s grievances himself, on the bottom step.",
    ],
    later: [
      {
        who: "yunxi",
        talk: {
          id: "yunxi_rt_dream",
          line: "The baker of Heron Flats asked me yesterday, very shyly, whether I had been in his dream. I said that I could not imagine what he meant. He said, ‘You were laughing, Fairy.’ I had to look at the river for some time.",
          replies: [
            { say: "I was at that table too", back: "I know. I heard you get up. *She turns her cup by its handle, a little pink.* Another moment and I should have turned round. I do wish that Shen Lian had been slower." },
            { say: "Are you sleeping?", back: "Yes. *She meets your eye, and then sighs.* Mostly. Little Yue now asks for it in writing, with a witness. I taught her to be thorough. I have only myself to blame." },
          ],
        },
      },
      {
        who: "shenlian",
        talk: {
          id: "shenlian_rt_dream",
          line: "I’ve been trying to bottle that sleep, child. Honest work, grateful customers. Thirty-one attempts. All I’ve managed is a syrup that makes one smell toast. The students drink it for the company.",
          replies: [
            { say: "What was in it, do you think?", back: "Sixty people pleased to see you come in. *She corks something rather hard.* I’ve looked in every herbal I own, and it doesn’t grow anywhere. I’ll just have to go on inviting myself to supper." },
            { say: "You did enjoy slapping me", back: "Oh, for a moment. Then you opened your eyes, and you looked so sorry to be back. I was gentle with you all the rest of that day. Didn’t you notice? I was exhausted." },
          ],
        },
      },
      {
        who: "linyue",
        talk: {
          id: "linyue_rt_list",
          line: "Fairy Yun Xi sends me her list now, Senior Brother. Every new moon, at the bottom of the letter. ‘Hold these, please.’ There were seventeen on it this time. One of them just said, ‘the heron’.",
          replies: [
            { say: "Is it heavy, holding them?", back: "No! That’s the odd part. They’re only heavy if they’re yours. *She pats the letter in her sleeve.* I’ve sent her mine too. She wrote back, ‘I have the radishes.’" },
            { say: "And who holds yours?", back: "She does. Well, everybody does, a bit. *She looks up at you, then down again quickly.* I did put you on it. But that’s not a worry. I only like seeing it written down." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Chi Lian, Ye Wan'er, Lu Chen: with thunder */
  {
    id: "rt_act_three",
    title: "The Villain of Act Three",
    place: { art: "realmplaces/crimson_lotus_gorge_pavilion", name: "The Pavilion Stage, Crimson Lotus Gorge" },
    cast: ["chilian", "waner", "luchen"],
    chapter: 4,
    hook: "The actor playing you is far too nice",
    parts: [
      {
        title: "Tremble, If It’s No Trouble",
        pages: [
          `‘Come and watch yourself die, boy,’ says the note from the Gorge. ‘Bring nuts.’ Chi Lian has taken the whole pavilion. The banner over the stage reads THE FALL OF THE VILLAIN OF CLOUDPEAK, IN THREE ACTS, WITH THUNDER.\n\nShe has saved you the cushion next to hers. Wan’er is on the other side with her melon seeds, and in the row in front is Lu Chen, already on his feet.\n\nA drum rolls. The Villain enters, in a cloak made for a taller man, and falls over it. “Tremble, mortals,” he says, getting up. He’s about fifty, and stout, with a round, kind face on which somebody has drawn the most tremendous eyebrows. “If it’s... if it’s no trouble.”`,
          `In the second act he has to kick a beggar. He steps round him. He says sorry. He looks quickly over his shoulder at the wings, and gives him a coin.\n\nChi Lian has slid right off her cushions. “He tucked in the orphan!” she wails, clutching your knee. “Boy, he tucked it in!” “It’s a slander!” Lu Chen is shouting at the stage. “Big Brother’s never had eyebrows like that!” Only Wan’er isn’t laughing.\n\nShe has leaned forward, and there’s a seed forgotten between her fingers. “I’ve sat through ten thousand bad performances, my saint,” she says. “That isn’t one. He knows every line. He’s getting them wrong on purpose.”`,
          `You go round behind at the interval. The Villain is on an upturned bucket, with his eyebrows running down his cheeks. His name is Deng Fu. The mistress of the company is standing over him, wringing her hands, because it isn’t their own play, sir, it’s been ordered: Magistrate Tu of the next county pays forty silver for every night that the Villain is hateful and dies in Act Three.\n\nAnd tomorrow the Magistrate’s coming to see it for himself. There are nineteen of them in the company, and two babies. “I can do it,” says Deng Fu. “I’ve been practising. I was horrible to a turnip.”`,
        ],
        ask: "“Well, boy?” Chi Lian is wiping her eyes on your sleeve. “It’s your funeral. What do we do with him?”",
        answers: [
          {
            label: "“Help him. I’ve notes on my character.”",
            tone: "neutral",
            warms: "waner",
            reply:
              "Wan’er claps her hands. “A rehearsal! Darling, stand there. Be dreadful at him.” You show Deng Fu how to stand still, which is most of it. You show him how to look at a man as though you’d already read his letters.\n\nLu Chen, watching, takes two steps back without noticing. Deng Fu takes three, and says that it’s very good, sir, it’s ever so frightening, and would you like to sit down? “He’s offered the abyss a stool,” says Chi Lian weakly, from the floor.",
          },
          {
            label: "“Tell Tu I’ll be in the front row.”",
            tone: "demon",
            warms: "chilian",
            reply:
              "“Oh, you beauty,” says Chi Lian, and she writes the invitation herself, with her best seal and in her worst temper. ‘The Demoness of the Gorge will be attending.\n\nSo will he.’ It’s in the next county by sundown. By moonrise it’s back, with an answer: the Magistrate will be delighted. The brushwork is shaking so badly that Wan’er pins it up as a landscape.\n\nIt has another result that no one had thought of. The young man who plays the Hero reads it as well, and leaves by a window.",
          },
          {
            label: "“Ask him why he can’t hate me.”",
            tone: "righteous",
            warms: "luchen",
            reply:
              "You don’t say who you are. You pull up a second bucket.\n\nDeng Fu turns his cap round and round. “I couldn’t say, sir. It’s only that I’m not sure about him.” He glances up at you, and down; then he looks up again, slowly, at the height of you, and the cloak. His mouth comes open.\n\nHe shuts it and goes a dark, painful red beneath the paint. “I might tell it better standing up,” he whispers. “I’m better with it if I’m somebody else.” Lu Chen gives him a clean handkerchief, and then needs it back.",
          },
        ],
      },
      {
        title: "Good Night, Deng Fu",
        pages: [
          {
            by: 0,
            say: [
              "After three hours of your notes Deng Fu can sneer for as long as it takes to say ‘Kneel’, and then he asks if anyone’s cold.\n\nThe young man who plays the Hero has watched all this with growing unease. At some point he looks properly at the gentleman giving the lesson. He leaves by a window. He has left his sword.",
              "With the Hero gone out of the window, there’s nobody to kill you. Lu Chen has been very quiet, for him.\n\nThen he puts his hand up. “I know all the lines,” he says. “I’ve been shouting at them.” They find him a silver helmet. It’s too big. He keeps turning his head to look at things, and the helmet stays where it is.",
              "The young man who plays the Hero has overheard who’s sitting on the second bucket, and he has left by a window. So Lu Chen reads the part instead.\n\nDeng Fu asks if they could do the last scene first. “Then I’ll tell you, sir,” he says. “When I’m him.” He puts on the long cloak and does up the clasp, and his fingers aren’t steady.",
            ],
          },
          `They try it by lantern light. Lu Chen, as the Radiant Sword, has only to strike the Villain down and cry ‘Thus perish all the cruel!’ He lifts the wooden blade. Deng Fu bows his head and waits for it. “I can’t!” says Lu Chen. “He hasn’t done anything!” “You go on, son,” Deng Fu tells him, encouragingly. “It doesn’t hurt.”\n\n“I’m really sorry!” “No, no, it’s my fault!” They pat each other’s arms. Chi Lian has got a cushion over her face. “Stop,” says Wan’er. She isn’t loud, but all of them do. She goes and crouches down in front of the painted throne, in the dust, in silk. “Fu, darling. Who is it that you’re being so careful of?”`,
          `Two winters ago, he says, on the Cinnabar road; snow up to the sills, the inn full, and the players on the floor by the door. A man in a dark cloak had the place by the fire. He got up and said that he was too warm. “He asked me my name. And then he used it. He said, ‘Good night, Deng Fu.’ People don’t, sir, not to players.”\n\nIn the morning the innkeeper was white as milk, and told them who it had been. “I never saw his face right. But I put this cloak on, every night, and I think, what if it was? And here’s me telling lies about the one who moved.” You remember the snow. You remember a man asleep with paint behind his ears.`,
        ],
        ask: "Chi Lian has taken the cushion off her face. “Somebody goes on as the Villain tomorrow, boy,” she says, “or these people don’t eat. Who’s it to be?”",
        answers: [
          {
            label: "“Deng Fu. Just as he’s been doing it.”",
            tone: "righteous",
            warms: "waner",
            reply:
              "“But he pays for hateful, sir,” says Deng Fu.\n\nHe pays for the Villain of Cloudpeak, you tell him, and you’re in a position to know. There was nothing wrong with the coin. There was nothing wrong with the orphan. Only the eyebrows.\n\nWan’er has already got a wet cloth. When she’s finished washing his face there he is: a tired, decent man of fifty in a cloak that’s too long. “There,” she says, a bit thickly. “That’s the most frightening thing I ever saw on a stage, darling. Don’t touch it.”",
          },
          {
            label: "“Me. I know the part.”",
            tone: "demon",
            warms: "chilian",
            reply:
              "For once Chi Lian has nothing to say. It lasts for about four heartbeats. “I’m having the front row reupholstered,” she announces.\n\nLu Chen has gone pale inside his helmet. “Then I’ve got to kill you, Big Brother! In front of everybody!” With a wooden sword, you point out. “I’ll practise on the turnip!”\n\nDeng Fu takes off the cloak, shakes the dust out of it, and holds it for you while you put it on, the way a valet would. He does up the clasp. “It pulls a bit to the left, sir,” he says. “You’ll have noticed.”",
          },
          {
            label: "“Lu Chen. Nobody will be ready for it.”",
            tone: "neutral",
            warms: "luchen",
            reply:
              "“Me? As you?” The silver helmet turns to the left while his face goes to the right. “Big Brother! I’d never! I’d be honoured! I can’t do it! What do I do with my hands?” And who’s to be the Hero, then?\n\nThere is a snap of silk. Wan’er has her fan over the lower part of her face; and when she lowers it she has, from heaven knows where, a small, dashing black moustache. “Unhand her, witch,” she says to Chi Lian, in a voice like warm gravel. Chi Lian fans herself. “I’ll need a minute,” she says.",
          },
        ],
      },
      {
        title: "With Thunder",
        pages: [
          {
            by: 1,
            say: [
              "The Villain enters, and trips, and says sorry to the step. A few people giggle. He comes to the beggar. He gets out his coin; only this time he doesn’t look into the wings to see who’s watching.\n\nHe crouches down, with some trouble in the knees, and puts it in the man’s hand and closes his fingers on it. There are six hundred people under the lanterns. High up at the back a woman says, “Ahh.”",
              "Wan’er drew on your eyebrows herself, taking her time, with her breath on your cheek. Nobody out there has been told.\n\nYou come on. You don’t trip. You stand quite still until the nuts stop cracking, and then you say the first line, not at all loudly. “Tremble, mortals.” Magistrate Tu drops his fan. In the front row a delighted voice says, very distinctly, “Oh, that’s not fair.” When you come to the beggar, you do it Deng Fu’s way.",
              "The Villain enters. He’s twenty-two. He has been told to sneer, and looks as if he needs to sneeze. “I am evil!” cries Lu Chen, at the top of his lungs. “Sorry!” After him comes the Radiant Sword, in a moustache, and three ladies in the gallery have to be helped to a seat.\n\nBut when Lu Chen gets to the beggar, he forgets about the audience altogether. He gives him the coin, and his sash, and then goes back and gives him his shoes.",
            ],
          },
          `By the third act the play has got away from everybody. The crowd ought to be hissing the Villain. They’re hissing the Hero. When he creeps up behind with his sword, six hundred people yell, “Look out!” The thunder rolls.\n\nThe Villain goes down on his knees; it’s in the script. The wooden blade goes up. This is where he dies and they all cheer.\n\nNobody cheers. An old woman in the front gets to her feet with her basket on her arm. “You leave him be!” she says. “He never did anything!” Magistrate Tu has jumped up too, purple to the ears. “That’s not how it goes! He’s got to die! I’ve paid for him to die!”`,
          `Everything hangs there. The thunder boy has got his hammer up and doesn’t know what to do with it. The Hero’s arm has started to shake. Somebody’s baby says one loud, clear, meaningless word.\n\nChi Lian has come to the very edge of her seat with her lips parted, three hundred years old, and as rapt as anybody in the gallery. She turns on you a pair of enormous eyes. She has altogether forgotten that it’s funny. “Well?” she whispers, and it carries to the back wall. “How does it end?”`,
        ],
        ask: "The entire house is waiting for its ending. It does seem to be yours.",
        answers: [
          {
            label: "“He goes home. There’s soup.”",
            tone: "righteous",
            warms: "luchen",
            reply:
              "For a moment there is no sound at all. Then from somewhere among the players there’s a gulp, and it’s Lu Chen. “That’s my one!” he says. “That’s how mine ends!” The Hero lowers the sword and holds out a hand, and the Villain is pulled up off his knees.\n\nThey walk off together to the left, slowly, with the cloak dragging. The thunder boy, left to himself, does a bit of rain.\n\nThe roof comes off. The Magistrate is still shouting when the old woman gives him an apple.",
          },
          {
            label: "“Magistrate, you’ve paid. Come and do it.”",
            tone: "demon",
            warms: "chilian",
            reply:
              "He really does come up, all puffed out, and takes the wooden sword. Then he’s standing in the light, and in front of him there’s a man on his knees, looking up, waiting quite patiently to be killed.\n\nHe lifts it. He holds it there. You can hear the lanterns hiss. “I don’t...” says Magistrate Tu. “What did he do, exactly?” Nobody can tell him.\n\nHe puts the sword down, very carefully, steps back, and falls over the cloak. It’s the first honest laugh he ever got; and he lies there on his back and begins, uncertainly, to like it.",
          },
          {
            label: "“He dies. Twelve times. It’s in the contract.”",
            tone: "neutral",
            warms: "waner",
            reply:
              "Forty silver, you remind the Magistrate, for each time the Villain dies in Act Three. It doesn’t say how many.\n\nHe dies by the sword. He gets up, to cheers, and dies by poison. He dies of a broken heart, and of thunder, and of a surprising goose. By the ninth the crowd is counting aloud, and so, in a different voice, is the Magistrate.\n\nThen they all come down to the front, the slayer and the slain, hand in hand, with paint on their noses. You look round at Wan’er. She has her fan up. “Lamp smoke,” she says. Her shoulders are shaking.",
          },
        ],
      },
    ],
    ends: [
      "The Painted Cart Company changed the ending of its third act at the Sovereign’s suggestion. The Villain now goes home, and there is soup, and there has not been an empty seat since.",
      "Magistrate Tu was invited by the Sovereign to kill the Villain of Cloudpeak in person, before six hundred people. He could not remember why he should, and has since joined the company, in small parts.",
      "The Villain of Cloudpeak died twelve times in one evening at Crimson Lotus Gorge, on the Sovereign’s reading of the contract, at forty silver a death. The players eat well.",
    ],
    later: [
      {
        who: "chilian",
        talk: {
          id: "chilian_rt_play",
          line: "I cried at that play. If anybody says so, boy, I had a nut go down the wrong way. Three acts of it. It was a very large nut, and Captain Hong will swear to the nut.",
          replies: [
            { say: "It was the soup scene, wasn’t it?", back: "It was the coin! Who asked you? *She shies a peanut at your head.* He crouched down to do it. With those knees. I’ve had kings kneel to me, and there wasn’t one of them who did it as well as that." },
            { say: "Did you keep the eyebrows?", back: "I had them framed. They’re on greased paper, over my dressing table. When some fool’s boring me, I look up, and there you are, astonished." },
          ],
        },
      },
      {
        who: "waner",
        talk: {
          id: "waner_rt_play",
          line: "Deng Fu writes to me, darling. He wants to know what he should do with his hands in the second scene. I’ve sent him six pages. I’ve never in my life told anybody how to be sincere. It’s all crossings-out~",
          replies: [
            { say: "What did you tell him, in the end?", back: "‘Whatever you did with the coin.’ That was the entire letter. I put the six pages on the fire. *She looks at her own hands, and tucks them into her sleeves.* I kept the crossings-out." },
            { say: "I moved my chair, you know", back: "I know that you did, my saint. You had it all over your face. You played ‘never saw him before’ so badly that I had to go and look at a lantern~" },
          ],
        },
      },
      {
        who: "luchen",
        talk: {
          id: "luchen_rt_play",
          line: "People stop me in the market now, Big Brother! They say, ‘Aren’t you the one who was in that play?’ And I say yes! And they say, ‘You were terrible!’ And then they give me a pie!",
          replies: [
            { say: "You were very good", back: "Really? *Both eyebrows go up like birds.* I wasn’t pretending, that’s the trouble! I looked at him down there and I thought, I don’t want to! So I didn’t! Is that acting?" },
            { say: "What sort of pie?", back: "All sorts! Leek! I tell every one of them that it’s not true about you, the first two acts! I tell them about the greens and the kitchen and everything! Some of them have to sit down!" },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Xuan Ji, Feng Zhi, Gu Wen: sixty years */
  {
    id: "rt_widows_bamboo",
    title: "The Widow’s Bamboo",
    place: { art: "realmplaces/emerald_bamboo_sanctuary_groves", name: "Widow’s Ridge, Emerald Bamboo Sanctuary" },
    cast: ["xuanji", "fengzhi", "guwen"],
    hook: "Two families, two deeds, one immovable old woman",
    parts: [
      {
        title: "Nearly",
        pages: [
          `To the west of the hut stand forty men of the Zong family, with billhooks. To the east stand forty of the Kuang family, with the same billhooks from the same smith. In the middle, on her own doorstep, sits Widow Niu, aged seventy-nine, eating peanuts.\n\nAll round them the ridge is grey with bamboo, and the bamboo’s talking. It has been rustling for nine days, though there’s no wind. It flowers once in sixty years, and it’s about to.\n\nXuan Ji is pouring tea for both armies. She has been at it for three hours. “There you are, young man. I’ve said no to nine cousins since breakfast.” She pushes back a wisp of hair. “Mm. I’m quite light-headed.”`,
          `When it has flowered it’ll drop its seed, which is worth silver, and then the whole grove will die, and somebody can plough the ridge. The question is who. Princess Feng Zhi has come from the Metropolis to settle it, both families being customers of her harbour.\n\nShe has brought a folding throne. “We have here two deeds,” she says. “Both of them are sealed, both are witnessed, and they grant the same ridge, on the same day, to two different men. One is a forgery.” She holds it off at arm’s length, and then the other. “It is a superb forgery. We should like to give the person a post. Unfortunately, We cannot tell which it is.”`,
          `Gu Wen backs out of the hut, folding up his folio. He’s been asked to certify that the widow can be moved. “Hm. She can be moved. She can’t be shifted. She has a chest like an old bellows, Patient, and I’ve told her that the damp up here will be the death of her. She asked me when. I said ten years. She said that would do.” He looks at the bamboo rather hungrily himself.\n\nThe seed breaks marsh fever, a handful to a bed, and he has thirty beds.\n\nWidow Niu holds out the bag to him. “It’ll be the night after tomorrow,” she says. “Have a peanut, dear. You look peaky.”`,
        ],
        ask: "“Two nights,” says Feng Zhi, eyeing eighty billhooks. “If one stalk is cut, there will be blood. Somebody’s word has to hold this ridge, Sovereign. Whose?”",
        answers: [
          {
            label: "“The widow’s. It’s her doorstep.”",
            tone: "righteous",
            warms: "xuanji",
            reply:
              "Eighty men look at one old woman. She goes on chewing for a bit. “Well, sit down, then,” she says. “You’re blocking the light.” They sit. It’s remarkable.\n\nThe Kuangs and the Zongs are lowered on to the leaf mould in two long rows, billhooks across their knees, like boys kept in after school. “Mm,” says Xuan Ji to you, behind her cup. “I’ve been trying to get them to do that since the day before yesterday. I went about it all wrong. I was being gracious.”",
          },
          {
            label: "“Both deeds. Each guards it from the other.”",
            tone: "neutral",
            warms: "fengzhi",
            reply:
              "Feng Zhi taps her jade seal against her lips, once, twice. “So that every Zong is a watchman against the Kuangs, and every Kuang against the Zongs. And We need not pay for one of them.” She writes it out on the spot.\n\nBy dusk there are eighty sentries on the ridge, glaring at each other through the stalks, and you couldn’t cut a toothpick up there without witnesses. “We are putting that in the harbour regulations,” she remarks. “You are wasted on villainy, Sovereign.”",
          },
          {
            label: "“Mine. Nobody cuts while I’m here.”",
            tone: "demon",
            warms: "guwen",
            reply:
              "You do no more than walk between the two lines, once, up and back, with your hands behind you. When you’ve got to the end there are eighty billhooks lying on the ground, and some of the younger men have taken their hats off.\n\n“Hm,” says Gu Wen, looking on. “That’s forty split heads I shan’t have to sew.” He wets his brush and makes an entry in the folio. “I’m putting it down under preventive medicine. I don’t approve of the bedside manner. I’m only writing down that it works.”",
          },
        ],
      },
      {
        title: "Kitchen Ink",
        pages: [
          {
            by: 0,
            say: [
              "By the second evening the widow has the pair of them weeding. A Zong has mended her step. A Kuang has seen to her stove, so as not to be outdone.\n\nAnd Feng Zhi, who hasn’t slept, comes to find you with a lens in one hand and a deed in the other. There’s ink on her nose. She has either not noticed or has decreed it isn’t there. “We have found it,” she says, “and We do not like it.”",
              "By the second evening the eighty sentries have watched each other so hard that they’ve begun to notice things. The Kuang with the bad cough. The Zong who sings under his breath. Somebody has lent somebody a blanket, under protest.\n\nAnd Feng Zhi, who hasn’t slept, comes to find you with a lens in one hand and a deed in the other, and ink on her nose. “We have found it,” she says, “and We do not like it.”",
              "For two days nobody has touched so much as a leaf. The billhooks lie in a heap by the widow’s door, where she’s using one to crack nuts.\n\nAnd Feng Zhi, who hasn’t slept, comes to find you with a lens in one hand and a deed in the other. There’s ink on her nose. She has either not noticed or has decreed it isn’t there. “We have found it,” she says, “and We do not like it.”",
            ],
          },
          `She lays both deeds down on Xuan Ji’s tea tray. “We were looking for the forged one. We ought to have asked how many.” It’s the same hand in both. It’s the same ink, too, lampblack and plum gum, such as one might make up in a saucer.\n\n“It’s kitchen ink,” says Xuan Ji slowly. “The seals were cut from a radish,” says Feng Zhi, with loathing and deep respect. “This ridge never belonged to anybody at all.” Gu Wen clears his throat. “Hm. There’s a callus. Third finger, right hand. I put it down to needlework.” All four of you turn and look at the hut. The peanuts stop.`,
          `She isn’t the least bit sorry. “I was nineteen,” says Widow Niu. “We’d been wed a month, and my Sheng brought me up here to see it flower. Silver, it was. He says to me, ‘Next one’s in sixty years. We’ll come and see it. We’ll be ever so old.’” She picks a husk off her skirt. “Well, he was gone by the spring. And then they came up to clear it for millet, both lots. And I thought, if one of them owns it, he’ll cut it. But if they both do, then neither can. I could write. I used to do the New Year papers.”\n\n“I never thought that it’d take so well.” That’s sixty years, three lawsuits and a broken nose. Xuan Ji has put down the teapot. She’s a widow herself.`,
        ],
        ask: "“It is fraud,” says Feng Zhi. “Twice. We are obliged to say so, in front of all of them, at dawn.” She doesn’t decree it. She waits, and looks at you. “Are We not?”",
        answers: [
          {
            label: "“Then say it. I’ll stand by her.”",
            tone: "demon",
            warms: "fengzhi",
            reply:
              "“You would let Us?” You’d never ask her to tell a lie with that seal in her hand, you say. But anyone who’s got something to say to the old woman about it can come and say it to you.\n\nFeng Zhi’s chin goes up. She looks, for a moment, about nineteen herself. “No one has ever put it to me that way round,” she says, and forgets the plural.\n\nWidow Niu offers you a peanut. “Will they be cross, dear?” Probably, you tell her. “Oh, good,” says the widow. “I’ve been wondering for sixty years.”",
          },
          {
            label: "“After it’s flowered. She has waited.”",
            tone: "righteous",
            warms: "xuanji",
            reply:
              "“The law,” says Feng Zhi, “has no provision for...” She stops. She looks at the doorstep. There are two stools on it, side by side, and one of them has never had anybody on it. “The law is a day late,” she says. “It has been held up on the road.”\n\nXuan Ji gets up and goes in to the old woman without being asked, and takes the teapot. The two of them can be heard talking for most of the night. From time to time they laugh so hard that the bamboo stops to listen.",
          },
          {
            label: "“What fraud? I see two excellent deeds.”",
            tone: "neutral",
            warms: "guwen",
            reply:
              "Feng Zhi opens her mouth. Gu Wen takes the lens gently out of her fingers, breathes on it, wipes it, and holds a deed up to the light.\n\n“Hm. I’m a truthful man,” he says, “and what I see is a clear hand, good ink and an old lady’s pulse. I wouldn’t care to disturb any of it.” Xuan Ji is pouring. “It would be very hard to prove a radish, at this distance,” she says peacefully.\n\nFeng Zhi looks at the three of you. “We are surrounded by criminals,” she says. She doesn’t sound as though she minds.",
          },
        ],
      },
      {
        title: "Ever So Old",
        pages: [
          {
            by: 1,
            say: [
              "Feng Zhi reads it out at dawn in a voice like a bell, both deeds, and the radish. You stand with your hand under Widow Niu’s elbow. There’s a roar; there’s a surge; it gets as far as you, and stops.\n\nThen old Zong, the one with the nose, gives a kind of wheeze. “You did my New Year papers!” he says. “When I was six! You did us a tiger!” He has to be thumped on the back by a Kuang.",
              "Nobody has been told anything. The families only know that the Princess is looking stern, and that the Matron and the old woman have been up all night and seem to have got the giggles.\n\nAt dusk, though no one has given them leave to, all eighty men put on their clean shirts. They’ve been hearing about this from their grandfathers. They don’t bring the billhooks.",
              "Feng Zhi announces to both families that she finds the documents to be of equal authority. She tells you afterwards that this was the exact truth. She’s been saying it to herself all day.\n\nBy dusk the eighty of them are packed on the slope among the stalks, still guarding it against each other, shoulder to shoulder. It’s got rather warm in the middle.",
            ],
          },
          `It comes a little after moonrise. There’s a hush, as if the entire hill had breathed in; then the ridge goes silver from the bottom to the top, all at once.\n\nNobody shouts. Eighty hats come off. Gu Wen has his brush out and hasn’t written a word. Feng Zhi says, “We... I...” and leaves it at that. Under the fringe of a green shawl, Xuan Ji’s hand has found yours.\n\n“Heng would have been trying to count them,” she says, very low. “Mm. I’d have told him to look up.” Widow Niu has carried out both the stools. She sits down on one, and sets the bag of peanuts on the other. “There,” she tells it. “What did I say? Ever so old.”`,
          `By noon it’s raining seed. It patters down on hats and in teacups, and there’s a basket full to the brim by Gu Wen’s knee. Overhead the leaves have started to go grey. It’ll be dead by the new moon, all of it, down to the root.\n\nThe Zongs and the Kuangs stand about in it. They have been quarrelling over this ridge since before most of them were born; and here it is, free to anybody with a plough, and nobody seems to want to be the first to say so.\n\nSomeone’s boy has lain down on his stomach. “It’s green,” he calls out. “Under the grey bit. It’s all coming up green.”`,
        ],
        ask: "“Somebody will have to say whose it is, young man,” murmurs Xuan Ji. “They’re all looking at you. And I’ve used up all my noes for the week.”",
        answers: [
          {
            label: "“Both deeds stand. Sixty more years.”",
            tone: "neutral",
            warms: "fengzhi",
            reply:
              "There’s a thoughtful silence. Old Zong turns to old Kuang. “If you so much as touch it,” he says. “I’ll have the law on you,” old Kuang agrees at once. They’re both beaming.\n\nFeng Zhi takes out the jade seal, the real one, and stamps the two forgeries, one after the other.\n\nThey are now perfectly genuine. “It is the most dishonest thing We have ever done,” she says, “and it is watertight.” In the evening she sends Widow Niu a contract for the harbour chancery. It comes back with a shopping list written on it.",
          },
          {
            label: "“Nobody’s. And the first basket’s for the sick.”",
            tone: "righteous",
            warms: "guwen",
            reply:
              "Gu Wen doesn’t trust himself to speak. He counts it out on the doorstep by the handful, thirty beds, in thirty twists of paper, and a Zong and a Kuang carry it down between them because it wants four hands.\n\nFeng Zhi draws up a new deed, and there’s only one of it. The ridge belongs to whoever happens to be sitting there.\n\nAll thirty walked home. They come up to the hut now, one at a time, when it’s fine, and sit for a bit on the second stool. Widow Niu says that she’s never known such a place for company.",
          },
          {
            label: "“Mine. The rent is one seed. Kneel.”",
            tone: "demon",
            warms: "xuanji",
            reply:
              "They kneel. Eighty grown men get down in the grey leaves, and wait to hear what they’ve lost.\n\nPush it in with your thumb, you tell them. As far as the first joint. That’s the rent, and it’s paid for sixty years; and whoever comes up here with a billhook will be explaining it to you.\n\nIt takes a moment to go round. Then there’s a lot of shoving to get at the good places.\n\nXuan Ji kneels down next to you and does one too. She pats the earth flat. “I’ve every intention of seeing it, you know,” she says. “Mm. We’ll be ever so old.”",
          },
        ],
      },
    ],
    ends: [
      "Two forged deeds to Widow’s Ridge were made genuine at the Sovereign’s word, so that neither family can cut the young bamboo until it has flowered again. Both are delighted, and are already quarrelling.",
      "Widow’s Ridge was given to nobody. The first of its seed went to thirty beds of marsh fever at the Sovereign’s order, and all thirty have since come up the hill to say thank you.",
      "The Sovereign took Widow’s Ridge for his own, and let it to eighty men for the rent of one seed each, pushed in with the thumb. It is due to flower again in sixty years, and he is expected.",
    ],
    later: [
      {
        who: "xuanji",
        talk: {
          id: "xuanji_rt_bamboo",
          line: "I went up to the ridge yesterday. It’s as high as my ankle, and it’s begun to gossip already. Widow Niu says she’s stopping on until it reaches her knee. Mm. Then it’ll be until her waist. I know that game. I play it myself.",
          replies: [
            { say: "What did you two laugh about?", back: "Husbands. *She pours, with great serenity.* Hers couldn’t sing either. I haven’t laughed like that about Heng since he went, young man. I’d been so careful of him. I’d forgotten that he was funny." },
            { say: "We have an appointment there", back: "So we have. In sixty years, less a season. I’ve written it down in the book, between the drains and the pill conference. Mm. I’ve done it in ink." },
          ],
        },
      },
      {
        who: "fengzhi",
        talk: {
          id: "fengzhi_rt_bamboo",
          line: "We have carved a seal out of a radish. It took Us four evenings and a sack of radishes. We then stamped a perfectly dull customs form with it, and the clerk passed it. Sovereign, We have not slept since.",
          replies: [
            { say: "You’ve found your calling", back: "Do not joke. I felt wonderful. *She looks over her shoulder.* She was nineteen, with a saucer and a vegetable, and she held off two families for sixty years. I think about it a good deal." },
            { say: "Arrest the radish", back: "It has been eaten. Ling said that it was evidence, and I said that it was lunch. We were both, I think, very much ourselves." },
          ],
        },
      },
      {
        who: "guwen",
        talk: {
          id: "guwen_rt_bamboo",
          line: "I climbed up to listen to Widow Niu’s chest. I told her that it was no better. She said, neither was my face. Then she made me sit on the second stool for an hour, Patient, and look at grass. I’ve prescribed it to two people since.",
          replies: [
            { say: "Did it do you good?", back: "Hm. My pulse came down by nine. I put it down to the altitude. *He turns a page of the folio, and turns it back.* I’ve written ‘altitude’. I didn’t altogether believe it." },
            { say: "You told no lies that night", back: "I said that it was a clear hand, and good ink. Every word of it would stand up in court. *He coughs.* I’ve known since the first day. It was a very distinctive callus." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Bai Ruoxi and Hua Qian: midnight, the sand */
  {
    id: "rt_moon_duel",
    title: "A Challenge Without a Name",
    place: { art: "halls/martial_arena_3", name: "The Celestial Martial Arena" },
    cast: ["ruoxi", "huaqian"],
    hook: "Someone keeps challenging Bai Ruoxi, and never turns up",
    parts: [
      {
        title: "No Seconds, No Mercy",
        pages: [
          `Bai Ruoxi puts a sheet of paper down on your desk so hard that the ink jumps. ‘To whoever stands here. I will be on the sand at midnight. Come alone. No seconds, no mercy.’ There’s no name on it. It was pinned to the arena door, at the full moon, and it is the third.\n\n“I went,” she says. “First moon. Second moon. I stood until dawn. Nobody.” She’s magnificent with rage, and has a cold. “I have been cut, frozen and thrown off a bridge. I have never been stood up. I want to know who he is. I want to break his nose. I have been looking forward to it for two months.”`,
          `So you send for the best tracker on the mountain, who’s on the window ledge already.\n\nHua Qian goes over the arena door with her fingertips. She smells the pin. She squats at the edge of the raked sand and looks at it for so long that Bai Ruoxi starts cracking her knuckles. “No prints,” she says. “None?” “None.” “Then he is better than you.”\n\n“Might be.” Just for an instant, Hua Qian’s eyes have gone to the far wall, where there’s a rack of practice swords, a fire bucket and the door of the broom cupboard. They come straight back. “Couldn’t say,” she adds. That’s two words more than she needed. You notice it, and she notices you noticing.`,
          `It’s the full moon tonight. Bai Ruoxi has sharpened everything. “He comes, or I burn the door.” Hua Qian has hitched herself up on the rail and is looking at her boots. “Maybe he’s scared.” “Of what?” “You.”\n\n“Then he should not write letters.” “Everyone’s scared of you,” Hua Qian says. “I’m scared of you. Bit.” Bai Ruoxi looks very much gratified. Then, by slow degrees, she looks less so, and wipes her nose upon her gauntlet.`,
        ],
        ask: "“It says come alone,” Bai Ruoxi tells you. “I have come alone twice. I am sick of it. Where will you be?”",
        answers: [
          {
            label: "“On the sand. I’ll stand there for you.”",
            tone: "demon",
            warms: "ruoxi",
            reply:
              "“It is my duel.” It’s addressed to whoever stands there, you point out. Tonight that’s you. If somebody wants to waste a cold night of hers, he can explain himself to the owner of the sand.\n\nShe thinks this over with her jaw stuck out. “If he hits you, I get him second,” she says at last. From her, it’s practically a sonnet.\n\nOn the rail, Hua Qian has taken out a knife, and is cleaning her nails very thoroughly. She’s stopped looking at anyone.",
          },
          {
            label: "“In the rafters, with Hua Qian.”",
            tone: "neutral",
            warms: "huaqian",
            reply:
              "“Hiding,” says Bai Ruoxi, disgusted. “Observing,” says Hua Qian. She looks you up and down. “Not in that robe. Take the boots off. Don’t breathe through your nose, it whistles.” You were not aware of it. Both of them were, evidently.\n\nAt a quarter to midnight she goes up a bare wall like a rumour, and lets down a rope for you. As you reach the beam her hand closes on your arm. “Whatever you hear,” she breathes, “don’t shout.”",
          },
          {
            label: "“Outside. Go alone, once more. Wait longer.”",
            tone: "righteous",
            reply:
              "“Longer than dawn?” It may be harder for him to come out than for her to stand there, you suggest. She regards you as if you’d begun speaking in fish. “I do not find things hard,” she says. You say nothing.\n\nShe scowls at the sand. “...I will give him until breakfast. If I sneeze it is not a sound of weakness.” Hua Qian slides down from the rail. As she goes by you, her shoulder knocks against yours, not by accident. She doesn’t have accidents.",
            warms: "huaqian",
          },
        ],
      },
      {
        title: "Four Breaths",
        pages: [
          {
            by: 0,
            say: [
              "Midnight. The moon stands straight overhead, and you stand under it, in the middle of the raked white sand, for a quarter of an hour. Nobody comes.\n\nBut the arena is very quiet, and you’ve an old habit of listening. Behind your left shoulder somebody has been holding his breath; and now he can’t any longer, and lets it go. On the rail, Hua Qian shuts her eyes.",
              "Midnight. Down on the white sand Bai Ruoxi stands like a post. Beside you on the beam Hua Qian isn’t watching her at all. “Count,” she says in your ear. “Breathing.” You listen. There’s yours, which whistles. There’s hers, just. There’s the one down there, with a cold. “Three,” you whisper.\n\nShe shakes her head. She sounds, for her, unhappy. “Four,” she says. “Four last month, too.”",
              "Midnight, and after it the first bell, and the second. You sit on the horse trough in the yard, and Hua Qian sits by you. “You lied to her about the prints,” you say. “Yes.”\n\nA bat goes over. “I was on the roof. First moon. I count breathing. It’s how I get to sleep. Her in the middle.” She holds up one finger, and then, reluctantly, another. “And there was one more.”",
            ],
          },
          `Bai Ruoxi has very good ears as well, once she’s been told what she’s listening for. The door of the broom cupboard comes off in her hands.\n\nAmong the brooms stands Keeper Wan, who’s seventy-one, and has raked that sand every evening since you had the roof put on. He’s got his apron off.\n\nUnder it he’s wearing a fighting coat, forty years out of the fashion, darned at the elbows and beautifully pressed. He has a sword in his hand, and he’s holding it correctly. All of him is shaking. “I was just coming out,” he says. “I’m always just coming out.”`,
          `He’d been the second blade of the Southern Circuit, at twenty-nine. A challenge was pinned to his door: those words, just as they stand. “I got my coat on. I got as far as the door. And I stood there behind it till it was light.” He never fought again. That’s forty-two years. “I thought, if I put it up myself, I’d see what sort of a person comes. And you came, miss. Every time.” Bai Ruoxi has gone white.\n\nIt’s Hua Qian she turns on. “You knew.” “First night.” “You let me stand there like a fool!” “He was there before you. Both times. An hour early, all dressed.” Hua Qian looks at the broken door. “Doors are hard,” she says. “I go in by windows. You think that’s style?”`,
        ],
        ask: "Bai Ruoxi’s jaw works. “He pinned a challenge to my door, and I accepted it,” she says to you. “So. What is owed here?”",
        answers: [
          {
            label: "“The fight. Next moon, and a proper one.”",
            tone: "righteous",
            warms: "ruoxi",
            reply:
              "Keeper Wan makes a small noise. Bai Ruoxi picks up the cupboard door and looks at it, and at the hinges in her other hand. “I would not have told anyone,” she says to him, stiffly. “If I had found you. I would have thought it. I would not have said.”\n\nShe props the door back against its frame, as if it could still be shut. “Next moon. I will wear the good armour. Do not be polite to me.” She gets nearly to the gate before she turns about. “It is a very fine coat,” she shouts.",
          },
          {
            label: "“A month’s practice. For both of you.”",
            tone: "neutral",
            warms: "huaqian",
            reply:
              "“I do not need practice!” says Bai Ruoxi, holding a door. At not doing that, you tell her. She looks at what’s in her hands.\n\nKeeper Wan, for his part, has only got to learn to walk nine paces from a cupboard to the sand. And there’s someone here who knows a lot about thresholds, you add, and has never yet been asked.\n\nHua Qian goes rigid. “I can’t teach that,” she says. “I can’t do it.” “Well, then,” says the old man, wiping his eyes with his cuff, “there’d be the two of us, miss.”",
          },
          {
            label: "“Who wrote the first one? Is he alive?”",
            tone: "demon",
            warms: "ruoxi",
            reply:
              "“Luo Jian,” says Keeper Wan. “Of Moonwell. Grandmaster Luo, he is now. He’ll have told everybody. I’ve always thought of him telling them.” You sit down there and then on an upturned bucket, and write to Grandmaster Luo of Moonwell, and you don’t trouble with the courtesies.\n\nThe old man watches the brush as if it were a snake. “Good,” says Bai Ruoxi, with her teeth showing. “Let him come here and say it. I will hold his coat. Then I will hold him.” “Post’s slow,” says Hua Qian. She plucks it from your hand, and there’s only a curtain moving.",
          },
        ],
      },
      {
        title: "Nine Paces",
        pages: [
          {
            by: 1,
            say: [
              "It’s a long month. Every evening Keeper Wan rakes the sand and doesn’t look at her. Every dawn Bai Ruoxi drills by herself, frowning, against someone who isn’t there: a man of seventy-one, by the height of her blade, with a good left side.\n\n“I am not going to be kind to him,” she informs you, unasked. “He wrote ‘no mercy’. I can read.” She has mended the cupboard. She’s hung the door herself, rather crooked, and oiled the hinges.",
              "Each night, at midnight, there’s a knock on the inside of a broom cupboard, and then one on the outside, and a good deal of silence. The first night he manages one pace. The second night, one. Hua Qian walks it next to him. She has started going round by the front when she visits people, for the exercise.\n\nBai Ruoxi spends the month learning to turn a handle. She has got through four.",
              "The answer from Moonwell was one line long. ‘I thought you’d never ask.’ And here he is, in the front row: Grandmaster Luo, seventy-four, on two sticks, extremely cross about the stairs.\n\n“Told them?” he’d said, when it was put to him. “Of course I told them. I told them he beat me. The man had been taken ill or something. It was only manners.” Keeper Wan, in his cupboard, has been informed of this through the keyhole. There hasn’t been a sound from him since.",
            ],
          },
          `Full moon. The sand’s as smooth as a sheet. Bai Ruoxi stands on it in her war plate, with her hair braided for battle, and bows to a shut door.\n\nNothing happens. It goes on happening for some time. You can hear him in there, breathing.\n\nThen Hua Qian gets down from the rail and goes over to it, in plain sight, over the sand, leaving footprints. She raises her hand, holds it there a moment, and knocks.\n\nTwo small knocks. “Keeper Wan,” she says. “It’s Hua Qian. It’s midnight.” She leans her forehead on the wood. “It’s only a door. I was sick, after my first. You go through, and there’s just some people.” It’s the longest speech that anyone’s ever heard her make. The latch lifts.`,
          `He comes out blinking, in his pressed coat. At the edge of the sand he stops, from forty years’ habit, because he’ll mark it. And then he walks on. “You are late,” says Bai Ruoxi. She sounds hoarse. “Forty-two years, miss,” says Keeper Wan. “I got held up.” He lifts the sword.\n\nThe point shivers in the moonlight like a leaf in a stream; it slows, and is still. It’s a lovely guard, low and open. Nobody has used it since before she was born. You see her eyebrows go up, and her weight come forward on to her toes, and a slow, incredulous smile begin.`,
        ],
        ask: "She doesn’t take her eyes off him. “Call it,” she says to you. She has never asked anybody that before. “How do we fight?”",
        answers: [
          {
            label: "“First touch. And then supper.”",
            tone: "righteous",
            warms: "huaqian",
            reply:
              "It lasts for eleven breaths. Hua Qian counts them. On the eleventh there’s a sound like a page being torn, and they stop, and Bai Ruoxi looks down at her sleeve.\n\nThere’s a slit in it, a hand long, as neat as a buttonhole. “I did not let him,” she says loudly, to everyone. “I was not being kind! Did you see? I went left, and he was there!” She’s beside herself with joy.\n\nShe cuts the sleeve off, there and then, and nails it to the arena door, at the height where the challenges used to be. There’s soup. Keeper Wan has three bowls and can’t feel his hands.",
          },
          {
            label: "“As it’s written. No mercy.”",
            tone: "demon",
            warms: "ruoxi",
            reply:
              "She gives him everything. In twenty breaths he does two things that she’s never seen before; and then he’s flat on his back in his own raked sand, with his sword in the rafters and her point against his collar.\n\nNobody moves. Keeper Wan stares up at the moon. “I’ve lost,” he says. He begins to laugh, wheezing, with the tears running back into his ears. “I came out, and I lost! Oh, that’s all it is!” She hauls him up, and dusts his coat with great care. He tells everybody. He has told the coal man three times.",
          },
          {
            label: "“Put out the lamps. Nobody saw a thing.”",
            tone: "neutral",
            warms: "ruoxi",
            reply:
              "Hua Qian does it from the rail, with four small knives. A cloud’s good enough to help.\n\nThere’s steel, and feet; somebody grunts; somebody laughs, deep down and surprised. When the moon comes out again, they’re leaning on each other in the middle, blowing like horses, and neither of them will ever tell who won.\n\nEvery full moon since then, the arena’s left unlocked and dark. Anybody may come. You don’t give a name, and you don’t ask for one. People say they’ve met there the bravest fighter on the mountain. Oddly enough, it’s a different one every time.",
          },
        ],
      },
    ],
    ends: [
      "The challenger of the full moon came out at last, forty-two years late, and the Sovereign called first touch. Bai Ruoxi’s sleeve has been nailed to the arena door ever since, on her own orders.",
      "Keeper Wan was thrown flat on his back in his own sand by Bai Ruoxi, the Sovereign having called no mercy. He has described it, in detail and with delight, to the entire mountain.",
      "By the Sovereign’s order the arena is left dark and unlocked at every full moon, for anyone who cares to come. Who won the first of the nameless bouts was never told.",
    ],
    later: [
      {
        who: "ruoxi",
        talk: {
          id: "ruoxi_rt_door",
          line: "Keeper Wan corrected my left side this morning. Without looking up from his rake. ‘You’re leaving the gate open, miss.’ He is right. I have been leaving it open for nine years. My whole clan did not see it.",
          replies: [
            { say: "He could teach the juniors", back: "He does. In the mornings. They think that he is telling them stories. *She scowls with satisfaction.* I sit at the back. I have a cold. That is why I sit at the back." },
            { say: "You took his door off", back: "Yes. *Her ears go red.* I have since then opened many doors. By the handle. It is slower. I have twice found people on the other side who did not run. There may be something in it." },
          ],
        },
      },
      {
        who: "huaqian",
        talk: {
          id: "huaqian_rt_door",
          line: "Wan and I practise. Thursdays. Different doors. Did the kitchen. Did the laundry. He knocks, I say the name. Next week we swap. There’s soup after. Didn’t know about the soup. Nobody tells you, when you use windows.",
          replies: [
            { say: "You lied to Ruoxi for him", back: "Two words. ‘No prints.’ There were prints. Old boots, turned-in left foot. Nine paces and back. Nine and back. *She looks at her own boots.* Knew what that was. Wasn’t going to say it out loud." },
            { say: "Come by the front any time", back: "Did. Tonight. *She waits.* I knocked. You said ‘come in’. You didn’t even look up. *It takes her a moment to find the word.* It was good." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Xiu Yin and Su Qingxue: somebody who is late */
  {
    id: "rt_quiet_door",
    title: "The Door That Would Not Close",
    place: { art: "halls/scripture_tower_3", name: "The Oldest Wing, Scripture Tower" },
    cast: ["xiuyin", "qingxue"],
    hook: "A broom cupboard has begun to open on snow",
    parts: [
      {
        title: "Three Lines Left Open",
        pages: [
          `“There’s a door,” says Xiu Yin. It’s past midnight, and she is in your doorway in her slippers with chalk all down her front. “It’s… mm. It’s open.”\n\nShe takes you up through the oldest wing, past shelves that no one has ever catalogued, to a small, plain door that has had a broom cupboard behind it for as long as anybody knows.\n\nTonight it’s got a mountainside. It’s nowhere near Cloudpeak. The snow is driving sideways over a bare white slope, and the cold comes creeping along the floorboards and puts the lamp out.\n\n“I’ve closed it four times,” she says. “Properly. It had three lines that somebody hadn’t finished, so I finished them. I felt so much better. And then it opened again.”`,
          `Su Qingxue arrives with her sword drawn and her hair down. She had felt the draught from two courtyards off. “Point one: that is no illusion. It has a smell. Point two.” She’s reached the sill, and there she stops. “That is Azure Peak,” she says. “It is the north face. The pilgrim stair comes up behind that rock. Nobody goes there in the snow.” It’s blowing in over her bare feet.\n\nShe doesn’t seem to feel it. She spent sixteen years on that mountain, and you’ve never heard her say that she misses it. She isn’t saying so now.`,
          `Xiu Yin has knelt down with her nose almost on the wood. “I thought somebody’d been careless. He wasn’t. He left them open on purpose. It isn’t a ward for keeping things out.” She sits back on her heels. “I think it’s for people who are late.” You hung that door.\n\nThere’d been a boy who was never once back by lamp-lighting, and stood out in the yard in wet boots, sooner than knock. You remark that it looks old.\n\nSu Qingxue holds up a hand. “There are tracks,” she says. They go by at the very edge of the light, half filled in already: two feet, one of them dragging, and the small round holes of a stick. They don’t turn towards the door. They go straight on past it, into the dark.`,
        ],
        ask: "Su Qingxue is tying back her hair. “Somebody is out there, Sect Master {surname}. One of us goes. Which?”",
        answers: [
          {
            label: "“Neither, yet. Let’s make some noise.”",
            tone: "neutral",
            warms: "xiuyin",
            reply:
              "He can’t have seen it, you say; and he won’t be found, by one person in all that, in the dark. Let him do the finding.\n\nYou strip the oldest wing of every lamp it has, and Su Qingxue sets them out along the sill in order of height. Xiu Yin looks at the great roaring white hole where the brooms used to be.\n\nShe doesn’t like to be listened to by more than one person at a time. She takes out her flute, turns her back upon the pair of you, and plays to the snow.",
          },
          {
            label: "“I will. You two hold the door.”",
            tone: "demon",
            warms: "qingxue",
            reply:
              "You’ve got Xiu Yin’s sash round your waist before either of them can put it to a vote. She has knotted it with something that she says will hold a bridge. “One: that is reckless,” says Su Qingxue. “Two: you do not know the ground.” You know it a little, you tell her.\n\nYou walked there once. She opens her mouth to ask you when, and the wind takes the lamp, and by the time it’s been lit again you’re over the sill, up to the thigh, with the light shrinking behind you to a small yellow square.",
          },
          {
            label: "“Qingxue, on a cord. We’ll hold it.”",
            tone: "righteous",
            warms: "qingxue",
            reply:
              "She nods, once. She has wanted you to say it and would never have asked.\n\nXiu Yin takes off her sash and ties it to Su Qingxue’s, then your belt to that, and the bell rope from the landing.\n\nHer knots are works of art. “Three pulls means that you’ve found him,” she says. “Two means… mm. Please don’t let it be two.” Su Qingxue steps over the sill on to the mountain where she grew up, and doesn’t look back. The cord goes on running out through your hands for a long time.",
          },
        ],
      },
      {
        title: "The North Face",
        place: { art: "zones/frostveil_steppe", name: "The Pilgrim Stair, Azure Peak" },
        pages: [
          {
            by: 0,
            say: [
              "Four bars, over and over, thin and clear, with a yellow light behind them. Nothing. Four bars. “It has turned,” says Su Qingxue suddenly.\n\nShe has eyes like a hawk’s in snow. “It is a man. He has heard. He is coming back.” Far down the slope a dark speck gets a little bigger. It stops. It sits down, quite slowly, and doesn’t get up again; and she’s gone over the sill before you can speak, with you behind her.",
              "Su Qingxue, who has been told to hold the door, manages it until you’re some twenty paces out. “Point three,” says a voice at your elbow, out of the white, “I know where he will have stopped.” She’s in her night robe with her sword on over it.\n\nShe takes the lead. The cord hums, back there, where Xiu Yin has it round a bookcase and both her arms round the bookcase.",
              "The cord stops. You look at Xiu Yin, and she looks at you. She’s counting, white to the lips. Then it jerks: once, twice. There’s a horrible pause. Three.\n\nYou leave her with the end of it wound round a bookcase, and go down hand over hand into the wind, until you all but fall over Su Qingxue. She’s on her knees in the lee of a great black rock.",
            ],
          },
          `He’s sitting against the pilgrims’ rock, with the snow up to his lap and a broom across his knees, much as an old man would sit out on his own step on a fine evening. He’s perfectly cheerful.\n\nIt frightens you more than if he’d been groaning. “Evening,” he says. “I only stopped for a minute. I’m looking for a lamp.” Su Qingxue hasn’t got a point one. She puts out her hand, and wipes the snow off his eyebrows with her thumb.\n\nHe considers her for some time. “You’ll be the one with the bun,” says the gate sweeper of Azure Peak. “You were sitting on my stair. You’d run away as far as the bottom. My word, haven’t you got tall?”`,
          `There’s a new steward up there, he explains, who has worked out that a man of eighty-one eats more rice than he sweeps. Nobody was unkind. He could stop on until the first snow. “And I’d nowhere particular. But I’d had tea, you see. Every winter, a packet of tea, and never a name on it. Very good tea. Tied up by somebody who does a knot as if she was cross with it.”\n\nHe had asked the carrier, in the end, where it came from. “So I thought that I’d walk over and say thank you. I thought, there’ll be a lamp in a window. I used to tell the little ones that.” “There is,” says Su Qingxue. “One: there is.” She can’t get to two.`,
        ],
        ask: "Far above you the yellow square has begun to narrow. “It’s going!” Xiu Yin is calling, thin as a gull. The old man pats Su Qingxue’s hand. “You run on, small one. I’ll be along.”",
        answers: [
          {
            label: "“Xiu Yin! Forget neat! Hold it open!”",
            tone: "demon",
            warms: "xiuyin",
            reply:
              "You’ve a voice that carried once from one end of a mountain to the other, and you use it.\n\nThere’s no answer. Then from up there comes a noise which none of you has ever heard before. It’s Xiu Yin, shouting back. “ALL RIGHT!” And there’s a crash, and a series of crashes. The yellow square shudders, bulges, and springs wide, and stays there, with its corners out of true.\n\nShe’s kicked down the door frame. She’s jammed the gap with nine volumes of commentary and a stepladder, and she is standing on the lot.",
          },
          {
            label: "“I’ll carry him. You take the broom.”",
            tone: "righteous",
            warms: "qingxue",
            reply:
              "He weighs next to nothing; it’s like lifting a coat. You go up with him on your back and his chin on your shoulder, and he tells you, in your ear, which steps are bad.\n\nSu Qingxue goes ahead of you to break the drift. She has the broom held upright in front of her in both hands, as she would carry the banner on a feast day.\n\nShe’s crying, and it’s freezing on her face, and she’s sweeping: at each step, left and right, two quick strokes, so that you’ll have somewhere to put your feet.",
          },
          {
            label: "“Can’t. Our step’s a disgrace. Come and see.”",
            tone: "neutral",
            reply:
              "He turns his head. It’s the first thing that has interested him in quite a while. “What’s wrong with it?” Leaves, you tell him. Moss.\n\nThe Saintess does it, and she only does the middle. “I do not only do the middle,” says Su Qingxue, shaking with cold and outrage. “She’s all speed, that one,” says the old man severely, “and no corners.” He’s getting his feet under him. “I’d better have a look.” He argues every yard of the way up. By the top he’s got quite pink.",
            warms: "qingxue",
          },
        ],
      },
      {
        title: "Someone Will Want It Later",
        pages: [
          {
            by: 1,
            say: [
              "The oldest wing has a hole in it, and nine volumes of commentary will never be the same. Xiu Yin has been told several times that it’s the best thing she ever did. She’s sitting on the floor with a splinter in her heel, amazed at herself. “I didn’t even count,” she keeps saying.\n\nBy the stove, in your second-best robe, the old man’s asleep, with both of his hands round a cup.",
              "The two of you got him over the sill in the nick of time; there’s a corner off the end of the broom. Xiu Yin wouldn’t shut the door till she had looked at all three of you and counted your fingers.\n\nNow he’s asleep by the stove in your second-best robe, with both hands round a cup. Su Qingxue has put the broom in the sword rack, on the top row, and defies anybody to comment.",
              "He wouldn’t have a bed until he’d seen the step. He stood out there in your second-best robe, with a lantern, and he sucked his teeth. Su Qingxue stood by him at attention. You’ve known her to face the Alliance with less anxiety.\n\nHe’s asleep now, by the stove, both hands round a cup. “He says the corners show promise,” she tells you under her breath.",
            ],
          },
          `When he wakes, she shows him the window. There’s a lamp in it, and in front of the lamp a slip of paper. “You told me to leave it blank,” she says. “You said that someone would want it later.” “And is it blank still?” “No.” She’s scarlet to the collar.\n\nThe old man turns round and looks at you from under his eyebrows; it’s a long look, and thorough, and takes in your boots. “He wants feeding,” he remarks. “One,” says Su Qingxue in a rush. “I sent you tea for years. Two: I never knew your name, and I was ashamed to ask. Three.” “It’s Ding, small one,” he says. “I did know who it was from. I only wanted to come and be told.”`,
          `The next night the door opens on brooms. It does so the night after as well. There’s nothing there but a bucket and a smell of polish.\n\nYou find Xiu Yin sitting in front of it with her chin on her knees. The three lines are open again, just as he had left them, whoever he was.\n\nShe’s got the chalk in her hand. “My fingers itch,” she says. “It’s like a word that somebody’s stopped in the middle of. I could close it, and it’d be safe. If I leave it, then something could come in. That’s what open means.” She turns the chalk over. “I always know which one’s right. I don’t like this.”`,
        ],
        ask: "She holds the chalk out to you. “You do it,” says Xiu Yin. “Or don’t. I think you know who he left it for.”",
        answers: [
          {
            label: "“Put Uncle Ding’s chair beside it.”",
            tone: "righteous",
            warms: "qingxue",
            reply:
              "And a lamp, and a kettle. If a door’s to be left open, you say, somebody ought to be sitting there.\n\nHe’s only stopping until the spring, he tells everyone. He’s got the bucket and the brooms in order of size. In the evenings Su Qingxue comes up with a stool and is told what’s wrong with her corners, and Xiu Yin brings her drawing board, because he never asks her to say anything.\n\nThe door has opened twice since. Once it was a lost pedlar. Once there was only snow, and he put his head out and called, in case.",
          },
          {
            label: "“Leave it. I’ll answer for what comes in.”",
            tone: "demon",
            warms: "xiuyin",
            reply:
              "You close your hand round hers and the chalk together, and put them both in her pocket.\n\nWhat came in that winter was as follows. A pedlar. Two novices who had run away from somewhere, and would not say where, and ate for an hour. A fox. A man with a knife, who saw the lamp, the kettle and the Saintess of Azure Peak, and put it away again and asked if he could get warm.\n\nXiu Yin has a list of them pinned up inside the door. At the top she’s written ‘Late’.",
          },
          {
            label: "“Draw it a bell. Then they can knock.”",
            tone: "neutral",
            reply:
              "Her whole face lights up. She’s been trying to choose between two answers, and you’ve handed her a third.\n\nIt takes her four nights, and it’s the most beautiful piece of work in the Tower: a fourth line, fine as a hair, that doesn’t close anything. If someone’s out there with cold feet and too much pride to call, it rings. Only once, and softly, over the bed of whoever’s awake.\n\nIt has rung for all three of you by now. Old Ding claims he slept through it. His boots were wet.",
            warms: "xiuyin",
          },
        ],
      },
    ],
    ends: [
      "The door in the oldest wing was left on the latch, and at the Sovereign’s word a chair was put beside it for Old Ding, once gate sweeper of Azure Peak. He says that he is only staying until spring.",
      "The Sovereign had the snow door left open all winter, and answered for whatever came in by it. Seven people did, and a fox. Not one of them was turned away.",
      "Xiu Yin drew a fourth line on the oldest door in the Tower, at the Sovereign’s suggestion, so that anyone lost in the snow beyond it could ring. It has been answered every time.",
    ],
    later: [
      {
        who: "xiuyin",
        talk: {
          id: "xiuyin_rt_door",
          line: "I looked up the draughtsman of that door. There’s no name. There’s a note in the margin, in a child’s writing. It says, ‘I was NOT late, the lamps were early.’ I’ve… mm. I’ve framed it. I hope that’s all right.",
          replies: [
            { say: "He was always late", back: "Was he? *She keeps extremely still, as she would for a bird on the sill.* Mm. I thought he might have been. I won’t ask. I’ll just leave three lines open. There." },
            { say: "You shouted, they tell me", back: "I raised my voice. It came out in capitals. Everybody’s been so nice about it. I’ve practised it since then, in the pantry. ‘All right!’ The jars rang. B flat." },
          ],
        },
      },
      {
        who: "qingxue",
        talk: {
          id: "qingxue_rt_ding",
          line: "Uncle Ding has inspected my corners. One: adequate. Two: he said so in front of the juniors. Three: I went behind the stables afterwards and stayed there until I had my face in order. It took some time, Sect Master {surname}.",
          replies: [
            { say: "He knew the tea was yours", back: "From the first packet. He said the knots were furious. *She examines her own fingers.* I had believed that I was being anonymous. I have since tied one more kindly. It fell open." },
            { say: "Do you miss Azure Peak?", back: "No. *The answer comes too fast, and she knows it.* I missed one stair. The bottom one. It seems that I did not have to go back for it. It has walked here, with a stick." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Yun Xi, Ming Yue, Liu Qing: the river gives it back */
  {
    id: "rt_low_water",
    title: "Lanterns on the Low Water",
    place: { art: "cities/willow_ferry", name: "The Low Water, Willow Ferry" },
    cast: ["yunxi", "mingyue", "liuqing"],
    chapter: 5,
    // Ming Yue and Liu Qing are not reunited before her bond story (docs/STORY_BIBLE.md).
    flag: "bond_mingyue_complete",
    hook: "The river has given back a hundred years of secrets",
    parts: [
      {
        title: "Keep This for Me",
        pages: [
          `No one living has seen the river so low. On either side, in the shining mud, lies everything that’s been dropped in it for a hundred years: rings, bottles with letters in, a cradle, and lantern frames by the hundred, like the ribs of little boats.\n\nThe banks are black with people. Not one of them is going down.\n\nAt the edge stands Yun Xi, holding up her hem, with her feet bare. “It comes down to them from Azure Mist, Sect Master. There is a custom. One puts in what one cannot carry, and says, ‘Keep this for me, Fairy.’ I have been keeping it.” She looks at the mud. “I had not expected to be asked for it back.”`,
          `Liu Qing has pinned her silks up to the knee and is reading the riverbed as she’d read a ballroom. “That ring was thrown, patron. It’s a good yard further out than one that’s been dropped. That knife was wiped clean first. And there’s a magistrate’s seal, and he’s sworn for thirty years that it was stolen.” On an upturned punt sits Ming Yue, her pipa in her lap, with her eyes closed.\n\nWhenever the breeze crosses the bottles they give out a low, unhappy hum. “Listen to them,” she says. “They’re all of them holding the same breath.” And now down the bank road come six empty carts, and in front of them a man with a notice and a hammer to nail it up with.`,
          `He’s Bailiff Hu, and the notice says that goods found on a riverbed belong to the county. He’ll be collecting them tomorrow at noon.\n\nThere’s a groan along the banks, but nobody moves. An old man comes a few steps down, sees something, turns as grey as the mud and goes back up again.\n\n“They’ll let him have it,” says Liu Qing quietly. “All of it. They’d sooner see it carted off than have the neighbours watch them pick it up.” She unpins one side of her skirt and lets it fall. “I know how that sum’s done.”`,
        ],
        ask: "“Each of these was given into my hands,” says Yun Xi. “What does one do, Sect Master, with a hundred years of other people’s secrets, by noon?”",
        answers: [
          {
            label: "“Douse the torches. Let them come by dark.”",
            tone: "righteous",
            warms: "yunxi",
            reply:
              "Yun Xi’s shoulders come down an inch. “Yes,” she says. “Oh, yes. They would not mind so much if they could not see each other’s faces.” She raises one hand, and off the last of the water the mist gets up like an old dog that has been called, and lies down along both banks.\n\nThe torches go out in it one by one. You can’t see your own sleeve. “Somebody ought to make a bit of noise,” says Ming Yue out of the white, “so that nobody can hear who’s crying.” And she starts to play.",
          },
          {
            label: "“That man looks lonely. Entertain him.”",
            tone: "neutral",
            warms: "liuqing",
            reply:
              "“Patron,” says Liu Qing, letting down the other side of her skirt. “I’d thought that you would never ask.” She intercepts Bailiff Hu halfway through his second nail. He’s delighted. He’d expected stones.\n\nHe’s given the best room at the ferry inn and a seat by the fire. Liu Qing pours. Ming Yue will sing for him.\n\nYun Xi, as guardian, would very much value his opinion on a few points of river law; she has brought twelve scrolls. “I had no idea that the work was so appreciated,” says the bailiff, with shining eyes.",
          },
          {
            label: "“It’s my riverbed until the rain comes.”",
            tone: "demon",
            warms: "mingyue",
            reply:
              "You walk out to the middle of the mud and stay there. “By what right?” calls Bailiff Hu.\n\nBy right of standing on it, you tell him. He’s welcome to come out and stand on it too.\n\nHe considers the mud, his shoes and you. He’ll have to write to somebody, he says. He goes up to the inn to do it, and the carts wait on the road with their shafts down. “Such a beautiful low note,” says Ming Yue, opening one eye. “You only used the bottom string, darling. He’ll be hearing that in bed.”",
          },
        ],
      },
      {
        title: "Off the Stern",
        pages: [
          {
            by: 0,
            say: [
              "They come. You can’t see them. You hear the mud suck at a foot, and then another; you hear someone stop, and stoop, and say a name under their breath. Nobody says good evening.\n\nMing Yue plays on in the mist, something slow, with plenty of room in it. Every now and again a dim shape goes past you up the bank, holding something against its chest.",
              "Around midnight Bailiff Hu falls asleep with his cheek on the sixth scroll, and a smile. Ming Yue had got to verse twenty-nine of an ode about a roof.\n\nThe four of you go down to the river by yourselves with one lantern between you. Up on the banks there’s a great silence, which is several hundred people being careful not to cough.",
              "The light goes. Nobody has come down. But nobody has gone home, either, and all along the banks you can see the red ends of pipes. You’re still standing where you were.\n\nAfter an hour or so the three of them get tired of looking at you, and come and stand there as well. Ming Yue brings the lantern, and Liu Qing brings a flask.",
            ],
          },
          `It’s Liu Qing who treads on it. She bends to free her heel, and up comes a lantern frame, the clumsiest you’ve ever seen, with a bit of blue glass in one side and something scratched on the bottom. She stands there looking at it. The music stops in the middle of a bar. “That’s ours,” says Ming Yue.\n\nThe Crimson river runs into this one, forty li up. They’d sent it off from the stern of the boat, the first summer, when one of them was nine and the other one thirteen. “You wouldn’t tell me what you had wished.”\n\n“It’s bad luck to tell.” “It’s eighteen years, Qing.” “Then shall we say that I’ve forgotten?” Hm, hm. And on Ming Yue’s back every string of the pipa buzzes.`,
          `Yun Xi has walked out to where there’s still some water. She comes back with a small green jar, held in both hands. The stopper is sealed with wax, and there’s a thumbprint in it, and her own thumb fits. “I was twenty-one,” she says. “I had been the guardian for nine days. I had written a letter, and I had nobody to send it to. The person to whom one sent such letters was myself.”\n\nShe sits down on the punt. “I remember what it says. It says, ‘Please, could it be somebody else?’” So there they are in a row, the lantern, the jar and an armful of silent pipa, and none of the three will look at the other two.`,
        ],
        ask: "It’s Yun Xi who turns to you. “You have an air of knowing what to do with old things, Sect Master,” she says. “Ought one to open them?”",
        answers: [
          {
            label: "“I’ll trade you. One of mine first.”",
            tone: "neutral",
            warms: "liuqing",
            reply:
              "You tell them that you dropped something in a river too, once. It was a whistle. Its owner had asked you to mind it for an hour, and you were careless; and you told him that you had put it somewhere safe.\n\nYou don’t say how long ago it was. You looked for it all the same, this afternoon, while the others were busy with the bailiff and the rings. “That was true,” says Ming Yue, after a time. “Every bit of it.” Liu Qing breathes on the blue glass, and rubs it with her thumb.",
          },
          {
            label: "“You needn’t. I’ll sit here while you don’t.”",
            tone: "righteous",
            warms: "yunxi",
            reply:
              "And you sit down on the end of the punt, which sinks a bit.\n\nIt’s very peaceful. The flask goes along the row, and comes back. Nobody’s asked for anything. Yun Xi’s feet are next to yours in the mud, pale and long-toed; she sees you looking, begins to tuck them under her, and then lets them be.\n\n“Nobody has ever sat with me while I did not do something,” she says presently. “I had always supposed that one had to be getting on with it.” Her shoulder’s cold. She lets it rest there.",
          },
          {
            label: "“Yes. Now, and out loud.”",
            tone: "demon",
            warms: "mingyue",
            reply:
              "They all look at you. It’s been in the mud for long enough, you tell them, and so have they. “Brute,” says Liu Qing, but there’s no weight behind it. “He’s right,” says Ming Yue. “I’m sorry, Qing. He’s in tune.” Yun Xi takes hold of the stopper.\n\nIt doesn’t shift. She tries it with her sleeve. Then the Guardian of Azure Mist sets the jar between her knees, puts out the tip of her tongue, and heaves like a girl with a pickle jar, and it comes out with a noise that makes a heron get up.",
          },
        ],
      },
      {
        title: "High Water",
        pages: [
          {
            by: 1,
            say: [
              "“It’s a fair price, a whistle,” says Liu Qing. “I wished that you’d get off that boat.” She says it to the lantern. “You. ‘Let her get off.’ I was thirteen, and I’d forgotten to put myself in.” There’s no hum. The strings are perfectly quiet.\n\nMing Yue reaches out and takes hold of her sleeve, as somebody might who was nine. “Mine says ‘somebody else’,” Yun Xi remarks to the jar. “Nobody came. I have been meaning for a hundred years to be sorry about it. I find that I am not.”",
              "It’s getting light when Liu Qing speaks, as though it were about the weather. “I wished that you’d get off that boat. ‘Let her get off.’ I was thirteen. I’d forgotten to put myself in.” There’s no hum. The strings are perfectly quiet. Ming Yue puts her head down on her shoulder and says nothing at all.\n\nYun Xi hasn’t opened the jar. “I know what I should write now,” she says. “It would be shorter. It would say, ‘Never mind.’”",
              "Yun Xi reads hers in a clear voice, right down to the spelling mistake. When she has finished she starts to laugh. “I had underlined ‘please’,” she says. “Twice! And nobody came, and I have had such a time.” They look at Liu Qing.\n\nShe turns the lantern over. “‘Let her get off this boat,’” she says. “Her. I was thirteen. I’d forgotten to put myself in.” There’s no hum. The strings are perfectly quiet, and Ming Yue has both arms round her neck.",
            ],
          },
          `Sunrise, and the whole valley has come down as far as the edge of the grass. The old man who turned grey yesterday has got the furthest. He’s standing beside the cradle with his hat in his hands. He’d made it, you gather. It hadn’t been wanted, after all.\n\nHe can’t seem to pick it up, or to leave. Then the woman from the net shed, who hasn’t spoken to him since some business with a fence, walks out in front of everybody in her good shoes and takes hold of the other end.\n\nYun Xi lifts her face, like somebody who’s heard a step on the stair. “It has rained on the high terraces,” she says. “The river will be back by noon.” And up on the road six carts begin to creak.`,
        ],
        ask: "“So it will be the river’s again, or the bailiff’s, or theirs,” says Yun Xi. “There are three hours. Which, Sect Master?”",
        answers: [
          {
            label: "“The river’s. I’ll hold the road.”",
            tone: "demon",
            warms: "yunxi",
            reply:
              "What they have let go, you tell the bank, stays let go. Anybody who’s changed his mind has got until the water comes. Then you go up and stand in front of the carts.\n\nThe bailiff reads you his notice twice. Behind you there’s a sound like a crowd drawing in its skirts, and when you turn round it’s all gone under: bottles, rings and mud, from bank to bank, brown and quick and shining.\n\nYun Xi’s standing in it up to the knees. “I shall keep it,” she tells them. “I had only put it down for a moment.”",
          },
          {
            label: "“Everybody goes home with someone else’s.”",
            tone: "neutral",
            warms: "liuqing",
            reply:
              "Liu Qing begins to laugh. “Oh, that’s wicked. Nobody has to own to anything!” She wades out, picks up a wedding ring and gives it to a perfect stranger. “Look after that for somebody, will you?” In a quarter of an hour the whole valley’s at it.\n\nThe magistrate is carrying a doll. The old man’s got the knife, and the woman from the net shed has gone off with the cradle on her hip. She keeps apples in it.\n\nThere’s nothing for the bailiff but one boot. He looks so downcast that Ming Yue gives him her second-best plectrum, and tells him it’s a secret.",
          },
          {
            label: "“Theirs. Everyone turn round. No looking.”",
            tone: "righteous",
            warms: "mingyue",
            reply:
              "So they do. Four hundred people turn their backs on the river, and stand and look very hard at a hillside. Ming Yue gives them something to sing, with a loud chorus.\n\nYou feel somebody go past behind you, and then somebody else. The bailiff has been turned round too, by the shoulders, and is singing the bass.\n\nBy the time the water comes there’s hardly anything there for it to cover. Folk go home with odd-shaped bundles, remarking on how fine it’s turned out; and here and there one of them has stopped, on somebody’s doorstep, with a hand up to knock.",
          },
        ],
      },
    ],
    ends: [
      "When the river fell and gave back a hundred years of what was dropped in it, the Sovereign held the road against the county’s carts until it rose again. The Fairy of Azure Mist still has it in her keeping.",
      "Nobody at Willow Ferry had to say what was theirs. On the Sovereign’s advice each took home something belonging to somebody else, and has been looking after it ever since.",
      "Four hundred people turned their backs on the low river, by the Sovereign’s request, so that each might go down unseen and fetch what was theirs. The bailiff sang bass.",
    ],
    later: [
      {
        who: "yunxi",
        talk: {
          id: "yunxi_rt_jar",
          line: "I have the green jar on my windowsill, Sect Master. It holds pencils very badly and plum stones rather well. Elder Sister Qing has asked me where it came from. I told her that it was returned by the river, unanswered.",
          replies: [
            { say: "Would you send that letter now?", back: "To whom? *She sets a plum stone down on the rim, and it falls in with a small clear sound.* If they had sent somebody else, she would be sitting here, and you would be asking her. I should mind that very much." },
            { say: "You frightened a heron", back: "He was not frightened, he was offended. I know him. I have apologised. It was a very stiff cork, and I was not expecting an audience for my tongue." },
          ],
        },
      },
      {
        who: "mingyue",
        talk: {
          id: "mingyue_rt_lantern",
          line: "It’s the ugliest lantern on any river, darling, and I’ve wanted to write it a song for weeks. I can’t. Every time I get to what she’d wished, my hands go off and play something else. Something with a boat in it, and nobody on the boat.",
          replies: [
            { say: "What did you wish for, that night?", back: "A cat. *It gets away from her, and then she’s laughing, helplessly, into her sleeve.* I was nine! She wished for my whole life, and I’d asked for a cat. I’ve told her. She went out and bought one." },
            { say: "Leave the boat empty, then", back: "Mm. Yes. *Her hand lies flat upon the strings.* That’s the tune, isn’t it? I kept looking for who ought to be on it. Oh, you’ve a good ear, for a man who whistles through his nose." },
          ],
        },
      },
      {
        who: "liuqing",
        talk: {
          id: "liuqing_rt_wish",
          line: "I’ve been asked to make a wish this year, patron, for the river festival. I’ve sat over the paper for an hour. I’m told that one may put oneself in. Shall we say I’m out of practice?",
          replies: [
            { say: "Put yourself in first", back: "First? How greedy. *She writes something, quite short, folds it over, and slips it inside your collar rather than her own sleeve.* There. You’re the river. Don’t you dare read it until it’s come true." },
            { say: "At thirteen you forgot to", back: "I did, didn’t I? I’ve been rather hard on that girl. I thought that she’d nothing in her head except sums. *She turns her cup round.* I’d like to buy her a hot dinner." },
          ],
        },
      },
    ],
  },
];
