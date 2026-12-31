// Empress Hua Qing at the game table: an empress nobody has ever dared to beat. Canon: realmHalls/immortal_citadel.ts
// (Lü, the Long Gallery, House Hua’s silkworms), walkTidbits (the grooms’ dice, the Hermit of the Lower Terrace).
import type { TableWords } from "./types";

export const TABLE_HUAQING: TableWords = {
  id: "huaqing",
  love: ["shogi", "draughts"],
  poor: "pitch",
  pick: {
    tiles: "Very well. I sort leaves, ministers and wives of ministers by kind. I can sort these.",
    four: "Four in good order. It is more than I have ever had from the Ministry of Rites.",
    draughts: "The small ones walk until they are crowned. I know exactly how that feels. Mind your back row.",
    shogi: "The captured change sides and go back to work. I have run an empire on that clause, villain. Sit.",
    crane: "Paper, thread and a breath of wind. Do not speak to me until I have landed it.",
    pitch: "For three millennia, two pages moved the vase to meet my arrow. I found out recently. Do not laugh.",
  },
  greet: {
    first:
      "Sit, villain. No one has ever beaten me at any game, in any hall, and I have lately begun to suspect why. You will not be polite. You will try. That is an order, and also a request.",
    day: [
      "You are precisely on time. I had prepared a remark about lateness, and now I must save it.",
      "I have told Lü that this is a budget meeting. Look expensive, villain, and sit down.",
      "There is a plate of walnut cakes. One was here when I arrived and one is missing. We shall not investigate.",
      "Sit. I have been agreed with since breakfast, and I should like someone to spoil it.",
      "I moved your cushion a hand’s width closer. It was for the symmetry of the room.",
    ],
    night: [
      "The crown is off, the ministers are asleep, and I have locked the door myself. I had to look up how.",
      "Come in quietly, villain. I am not dressed for the Empress’s chair, so I propose to use yours.",
      "One lamp, one cup between us, and no protocol whatever. I intend to play slowly. In all things.",
    ],
    soon: [
      "Back already. I had only just stopped thinking about it. Sit, before I am obliged to say what ‘it’ was.",
      "You left your cup half full. I took it as a statement of intent, and told them not to clear it.",
      "Twice in one day. Lü will have to invent a second budget. Good. He needs a hobby.",
    ],
    missed: [
      "Four times I have had this table dusted. I do not say it as a reproach. I say it as a figure.",
      "There you are. I played both sides in your absence, villain. We were both insufferable.",
      "I did not ask where you were. I asked Lü to ask, and then I read his report twice. Sit down.",
    ],
    afterWin: [
      "You beat me last time, and I slept like a stone. Do it again. If you can.",
      "I have replayed our last game forty times. There were three places I should have had you. You will not find me there today.",
      "Before we begin: no apology, no modesty, and no letting me have this one. I shall know, villain.",
    ],
    afterLoss: [
      "I won, last time. I have been wondering ever since whether you meant me to. Look at me and say no.",
      "The loser takes the better cushion. It is a new law. I passed it this morning, for you.",
      "You lost beautifully last time. My ministers lose like men dropping soup. Sit, and make me earn it again.",
    ],
  },
  checkIn: {
    ask: [
      "Before we play. I ask four hundred people a day how they are, and they tell me about the harvest. How are you, villain?",
      "You are holding one shoulder higher than the other. Do not give me the version for ministers. How was your day?",
      "Put your hands on the table a moment. There. Now: how is it with you? I have the whole hour, and I cleared it for this.",
    ],
    moods: {
      good: {
        say: "Good. Honestly good.",
        back: "Then tell me the best part of it, slowly, with the names left in. I am brought nothing all day but what went wrong. Go on, villain. Do not summarise.",
        later: "You came in happy last time, and it stayed in the room for hours. Two ministers were pardoned. Did it last?",
      },
      tired: {
        say: "Tired, if I’m honest.",
        back: "Thank you for saying so. Eleven emperors told me I looked tired, and not one of them ever moved a cushion. Lean here. I shall play both our turns, and cheat for you.",
        later: "You were tired when last you sat there. I have had the chair changed for one that leans back. Did you sleep, villain?",
      },
      rough: {
        say: "It was a rough one.",
        back: "*She turns her chair until it is beside yours, not across.* I shall not advise. I have three thousand years of advice and it can wait outside. Begin wherever it hurts.",
        later: "The bad day you brought me last time. I have thought of it between audiences. Is it any lighter, or shall I move my chair again?",
      },
      missed: {
        say: "Better now. I missed you.",
        back: "*She straightens a cup that was straight.* I see. Well. That is noted. I had a reply prepared for flattery, but it does not fit. Say it again while I find another.",
        later: "You said that you had missed me. I have found my reply. It is ‘yes’. I had hoped to make it longer.",
      },
    },
  },
  quips: {
    yours: [
      "Oh, that was rude. Do continue.",
      "No minister of mine would have dared.",
      "I did not see that. I shall need a moment to enjoy it.",
      "You meant that. How very refreshing.",
      "Hm. I should have you taxed.",
      "That would be exile, in a lesser reign.",
    ],
    hers: [
      "There. I believe that is called consequences.",
      "I have ended wars more gently.",
      "You may take a moment, villain. I always gave the emperors one.",
      "Note the grammar of it.",
      "I shall try not to look pleased. How am I doing?",
      "Lü would object to that. Lü objects to beauty.",
    ],
    think: [
      "You touch your ear when you are about to do something foolish.",
      "*She eats your walnut cake without looking at it.*",
      "Take your time. I once waited nine years for an apology.",
      "Do not frown at it. It will only frown back.",
      "I am not humming. The Empress does not hum.",
      "You have a very obstinate mouth when you think. Carry on.",
    ],
    ahead: [
      "If you are letting me, villain, I shall have you audited.",
      "I am winning. It is a different feeling when it is true.",
      "Fight back. I did not clear my afternoon for a surrender.",
      "Keep your neck straight. All is not lost. Most of it is.",
    ],
    behind: [
      "I am losing. How extraordinary. Do not stop.",
      "Nobody call the guards.",
      "So this is what it is like. My pulse is quite undignified.",
      "I have been in worse positions. I cannot at present recall one.",
    ],
    night: [
      "Eyes on the game, villain. The clasp is not part of the game.",
      "You are looking at my collar as if it owed you money.",
      "I could lose on purpose. I should never forgive myself. It is tempting.",
      "Your knee is against mine. I have decided not to have noticed.",
      "One more, and then I shall issue a decree you will enjoy.",
      "Do hurry. I mean that in no way you could quote.",
    ],
  },
  lost: [
    "I lost. *She says it twice, tasting it.* Villain, I lost. Put that in writing, and spell my name correctly.",
    "Beaten, in my own chair, by a man with crumbs on his sleeve. It is the best thing to happen to me this week.",
    "You did not hesitate once. Do you know what that is worth to me? No. Good. The price would only go up.",
    "Very well. I concede, graciously. Under the table I am kicking the chair leg, which is also gracious.",
  ],
  won: [
    "Mine. And you fought for every inch, so I may actually be proud of it. Pour the tea, villain.",
    "I won. Honestly, I believe. I want to run down a corridor. I shall sit here instead, very straight.",
    "Do not look so stricken. I have beaten marshals, and none of them got a walnut cake afterwards.",
    "There. A victory nobody arranged for me. I shall be unbearable until supper. Ask Lü.",
  ],
  draw: [
    "Neither of us. In the Upper Heavens we would sign that and call it peace for a hundred years.",
    "Even. I find I do not mind a level table, villain. I had simply never sat at one.",
  ],
  talks: [
    {
      id: "huaqing_drainage",
      line: "My diary is copied by six clerks, so I cannot write your name in it. This hour is entered as ‘drainage’. If you object, you may choose the next entry yourself.",
      replies: [
        {
          say: "Drainage is perfect. Keep it.",
          back: "I am glad. Four ministers have asked to attend. They feel I have neglected the subject. I told them it is deep work, and best done by two.",
          later: "Welcome to drainage, villain. The Minister of Works has sent a diagram, and his compliments on our dedication.",
        },
        {
          say: "Write “villain”. Let them copy it.",
          back: "Six clerks, six fair hands: ‘The afternoon, villain.’ They would think it was a mood. It would not even be untrue. Hand me that brush.",
          later: "I wrote it. ‘Villain, one hour.’ Two clerks resigned, and one asked whether you had a brother.",
        },
        {
          say: "Write “the Empress is resting”.",
          back: "They would send for physicians. I have not been recorded as resting since the roof went on. No. But I did like the sound of it. Say it again, lower.",
        },
      ],
    },
    {
      id: "huaqing_radish",
      line: "A girl of seven has written to me from the lower provinces. She wishes to know whether an Empress must eat her radishes. I have drafted nine answers. Lü objects to all of them.",
      replies: [
        {
          say: "Tell her the truth.",
          back: "The truth is that I have hidden radish in a sleeve at forty-one state banquets. *She considers.* Very well. She shall have it under the great seal. Her mother will never forgive me.",
          later: "The radish girl wrote back. She asks how large the sleeves were. I have sent her a pair.",
        },
        {
          say: "Say yes. Think of her mother.",
          back: "Spoken like a man with disciples to feed. You are right, and it is a dull thing to be. I shall add that nobody ever checked behind the vase.",
        },
        {
          say: "Invite her to lunch instead.",
          back: "A child, in the Cloud Hall, telling me what she thinks of the soup. *Something lifts at the corner of her mouth.* I should have to be on my best behaviour. No radishes. I give my word.",
          later: "She came to lunch, villain. She found the throne ‘a bit much’. I have not enjoyed a petitioner so well in a century.",
        },
      ],
    },
    {
      id: "huaqing_queue",
      line: "I am told that people stand in lines, one behind another, for buns. For an hour, some of them. And that they talk. No one will explain it to me properly. How is it done?",
      replies: [
        {
          say: "You complain to a stranger.",
          back: "About what? Anything? The price, the weather, one’s knees? And the stranger agrees, and wants nothing for it? Villain, that is the whole of diplomacy, and they give you a bun at the end.",
          later: "I practised on the ministers waiting outside my door. I stood at the back and complained of my knees. Three fainted. One agreed warmly. I have promoted him.",
        },
        {
          say: "I’ll take you. Bring coppers.",
          back: "I own no coppers. I own the mint. *She thinks about that longer than it deserves.* I shall borrow two from the cook. You will not let anyone give me their place.",
        },
        {
          say: "Mostly you regret the shoes.",
          back: "Ah. Then I have been queueing for three thousand years without the bun. Move your foot, villain. These are coming off, and you saw nothing.",
        },
      ],
    },
    {
      id: "huaqing_yawn",
      line: "I can yawn with my mouth shut. It took me sixty years, and it comes out through the ears. I did it just now, twice, and you never saw. What do you hide, when you are being looked at?",
      replies: [
        {
          say: "That I’ve forgotten their name.",
          back: "‘My good friend.’ I have heard you do it, villain! I thought you were being warm. I have used ‘as you, of all people, know’ since before your sect had a gate.",
          later: "The man in grey at the last audience was called Peng. You called him ‘my good friend’ three times. He wept with pride.",
        },
        {
          say: "When something hurts.",
          back: "Yes. I thought so. You go very courteous. *She touches one finger to the back of your hand, and leaves it there.* I shall not announce it. I should merely like to be told second, after you.",
          later: "You have not gone courteous on me yet today, villain. I have been watching for it. I shall go on watching. You need not mind.",
        },
        {
          say: "From you? Nothing gets past.",
          back: "That is very nearly flattery, and I ought to have you removed. Yawn. Go on, properly, like a bear. I want to see it done by someone with no training.",
        },
      ],
    },
    {
      id: "huaqing_letme",
      line: "I had my old games master brought up from his garden, and asked him how many I won honestly. He is very deaf. He heard that perfectly. He said, ‘The one about the rabbit, Majesty.’ Have you ever let me win?",
      replies: [
        {
          say: "Never. Not once.",
          back: "*She looks at you for a long moment, reading it like a seal.* No. You have not. Do you know, I could kiss your entire bloodline. Play, before I become emotional about it.",
          later: "I told the games master that you have never let me win. ‘Keep that one, Majesty,’ he said. He is very deaf. They heard it on the Verdict Stair.",
        },
        {
          say: "Once. You looked so tired.",
          back: "Once. *Very quiet.* I should be furious. For anyone else it was fear. For you it was my tired face. Never do it again, villain. And tell me which one, so that I may keep it.",
          later: "I worked out which game it was. You coughed first. You are a dreadful liar, and I have been in a good temper for days.",
        },
        {
          say: "What was the one about the rabbit?",
          back: "I was twenty-two. A rabbit ran under his robe at the critical moment, and he could not think how to lose. I still send that rabbit’s descendants carrots. I had thought it was a coincidence.",
        },
      ],
    },
    {
      id: "huaqing_hum",
      line: "You heard that. I was humming. It is a song for silkworms; it has four lines, and one of them is ‘eat’. It gets out when I am content. I have been trying for some years not to be caught content.",
      replies: [
        {
          say: "Teach me the four lines.",
          back: "‘Eat, little ones, the leaf is new. Eat, little ones, there’s rain on the hill. Eat.’ That is three. The fourth is only ‘mm’. My mother forgot it, and it was the best part.",
          later: "You have been humming the worm song, villain. Your disciples told a stair-sweeper. By supper it had words, and they are not my mother’s.",
        },
        {
          say: "I heard nothing at all.",
          back: "Perfect. Discreet, prompt, entirely false. You would have made a very fine courtier. *She waits half a breath.* I am glad you did not. Hum with me, and we shall both deny it.",
        },
        {
          say: "Then be caught more often.",
          back: "By you, perhaps. In small amounts, with the doors shut. You say these things as if they were easy, villain. Then you look at me, and for the length of a cup of tea they are.",
        },
      ],
    },
    {
      id: "huaqing_soup",
      line: "I am to judge the lower kitchens’ soup contest. There are two soups left. One tastes of a wet glove. The other tastes of the hand that was in it. Both cooks are watching me from behind a pillar.",
      replies: [
        {
          say: "Give both of them first prize.",
          back: "Two first prizes for two crimes. It is cowardly, and it has the makings of an excellent treaty. I shall have it carved on a ladle. You will eat the second bowl beside me. That is your share.",
          later: "Both cooks took first prize. They have become friends, villain, and combined the recipe. I hold you responsible for what happened to the embassy.",
        },
        {
          say: "Give the glove an honest no.",
          back: "In front of his mother? She has come up eleven thousand steps with a banner. *She breathes out.* I shall tell him in private, with a better recipe in my sleeve. You see how one goes soft.",
        },
        {
          say: "Faint. It has worked before.",
          back: "You dare! That was the crown. *Then the laugh gets out, short and real, and she puts her sleeve to it.* Second pillar from the left, then. You will catch me. Practise.",
        },
      ],
    },
    {
      id: "huaqing_smell",
      line: "Someone burned lily incense in the corridor. I cannot bear it. Each of the great houses sent me a cartload when I was crowned, and I smelled like an expensive funeral for a year. What smell would you banish, villain, had you a throne?",
      replies: [
        {
          say: "Wet armour, after rain.",
          back: "Oh, yes. Marshals, in the spring. They steam. I put a bowl of orange peel by the door and called it an ancient rite. They bow to it. Take that for your own hall, with my blessing.",
          later: "I sent orange peel down to your armoury. If anyone asks, villain, it is an ancient rite, and they must bow.",
        },
        {
          say: "None. But I’d keep yours.",
          back: "Mine. And what, pray, do I smell of? *She waits, and does not breathe.* Ink and mulberry leaf. Ink. You might have said jasmine. You looked for the true one. Hm. Stay where you are.",
        },
        {
          say: "Burnt pills. Every furnace day.",
          back: "I have met the smell. It came up through the sky once, and Lü evacuated the archive. You were making something for a headache, I recall. We all needed it by evening.",
        },
      ],
    },
    {
      id: "huaqing_forfeit",
      night: true,
      line: "I propose a tariff. For every good move of yours, one clasp. There are thirty-one on this robe, villain, so I advise you to be brilliant. I wore the difficult one on purpose.",
      replies: [
        {
          say: "And for every good move of yours?",
          back: "Then you will sit perfectly still with your hands behind you, and watch me decide not to help. *She undoes the first herself.* That one was on credit.",
          later: "Thirty-one clasps, and you managed them all. I have ordered a robe with sixty. Do not look so pleased. It is a matter of trade balance.",
        },
        {
          say: "Thirty-one? I’ll start at the bottom.",
          back: "The tariff schedule begins at the collar. It has always begun at the collar. *Her breath is not quite even.* I could hear an amendment, if it were argued on your knees.",
        },
        {
          say: "Keep it on. Play me first.",
          back: "You would make me wait. Me. *She leans back, and her eyes are very dark and very amused.* No one has made me wait since the Grey Ford. Take your turn, you dreadful man. Slowly.",
        },
      ],
    },
    {
      id: "huaqing_feet",
      night: true,
      line: "Those are my feet. They are cold, they are imperial, and they are going under your robe. In the Upper Heavens it counts as a formal occupation, and you are not permitted to flinch.",
      replies: [
        {
          say: "Occupied. I surrender the territory.",
          back: "So quickly? I had brought siege plans. Higher, then. The border was always disputed there. Do go on playing, villain; I should like to see how long your hand stays steady.",
        },
        {
          say: "Cold! Give me the other one.",
          back: "*She goes quite still while you rub the warmth back.* Two husbands, and I told neither that my feet were cold. It seemed a poor thing to bring to a throne room. A little to the left. Yes.",
          later: "My feet are warm today. I mention it in case you had been worrying, or hoping.",
        },
        {
          say: "Is this how you win?",
          back: "It is how I annexed the western terraces. They never saw it coming either. If you lose now, villain, I shall count it fairly won, and dine on it for a week.",
        },
      ],
    },
    {
      id: "huaqing_late",
      night: true,
      line: "I have never been late for the dawn audience. Not once. It occurs to me that it begins when I sit down, so I cannot be late; they can only be early. Tell me if you see a flaw in that.",
      replies: [
        {
          say: "None. Come back to bed.",
          back: "We have not yet been to it, villain. *A pause, precise as a brushstroke.* I see. You were speaking of the morning. You were speaking of keeping me there. Then yes. I find the argument sound.",
          later: "I kept them waiting an hour that morning. I walked in with my hair in one pin, and forty ministers studied the ceiling. It was glorious.",
        },
        {
          say: "Lü will object.",
          back: "In writing, by noon. He will say that the Empress looked rested, and that it unsettled the markets. Let him. I should like to unsettle something. Start with the pin. It is the green one.",
        },
        {
          say: "They could come here instead.",
          back: "Forty ministers at the foot of my bed, reading tariffs, while you lie there like a cat who bought the house. *She is appalled to find herself laughing.* No. You are not a public work.",
        },
      ],
    },
    {
      id: "huaqing_nape",
      night: true,
      line: "Come round to this side a moment. My hair is caught in the clasp at the back, just there, on the nape. I could reach it myself, of course. I have been able to reach it for an hour.",
      replies: [
        {
          say: "Then why did you wait?",
          back: "Because it was pleasant, sitting here, knowing that I was going to ask. I am new to that, villain. One is always so busy giving orders. Leave your hand. The clasp is a pretext.",
        },
        {
          say: "Hold still. Bow your head.",
          back: "*She does. It is the smallest bow in the world, and the whole Upper Heavens would faint at it.* There. For no one else, and never past the second collar. You may use your mouth, if your hands are full.",
          later: "I bowed my head to you last time. I have been thinking up reasons to have my hair caught. Tonight it is the earring.",
        },
      ],
    },
  ],
  asks: [
    {
      id: "huaqing_oldpei",
      title: "Who last beat you",
      text: "Old Pei. He kept my father’s horses, he had four teeth, and he took everything I owned at dice when I was thirteen. My ribbons, my good shoes, a promise to wash his dog. I walked home barefoot, roaring. *She turns her empty cup.* The next evening he let me win back one shoe. One! He said a girl who has both shoes stops paying attention. When they crowned me he sent up the other. I have it still. It was the last thing anyone took from me fairly, villain, until you sat down there.",
    },
    {
      id: "huaqing_hermit",
      title: "Lü’s guilty secret",
      text: "You will take this to your grave. You know that I once wrote bad verse, as the Hermit of the Lower Terrace? Grand Chancellor Lü collects him. He owns eleven of the poems, on silk, and has written two monographs on the Hermit’s ‘lonely masculine vigour’. Every autumn he petitions me to fund a shrine. *She presses her lips together until it passes.* I refuse on grounds of literary merit, and he goes white with rage, and says that Her Majesty has no ear. It is the only argument he has ever won, and he will never know why I looked so happy.",
    },
    {
      id: "huaqing_moths",
      title: "A small thing you fear",
      text: "Moths. Do not smile. I love the worms; I would sit up all night with the worms. But we keep back a few cocoons, to breed from, and what comes out is white and soft and has wings, and it cannot fly. Not one of them. We bred it out of them for the silk. They stand on the tray and shiver, as if they were trying to remember something. The week I was crowned I asked for a candle and went to look at them, and I could not stay in the room. I still send someone else on that day. You are the first to be told why.",
    },
    {
      id: "huaqing_ballots",
      title: "How you were chosen",
      text: "Officially, Heaven’s radiance fell upon my brow. In fact there was a vote. Each great house wrote down the name of the girl it feared least, and dropped it in a jade urn, and I won by a landslide. I had the urn brought up in my second year, and I read them all. Four had misspelled me. One had written ‘the silkworm one’. One had only drawn a worm. *She smiles, thin as a leaf.* I had that one framed. When that house comes to court I seat them opposite. They have never asked what it is, and they always say how much they admire the brushwork.",
    },
    {
      id: "huaqing_socks",
      title: "What you do alone",
      text: "The floor of the Cloud Hall has been worn by three thousand years of kneeling, until it is as smooth as a pond. One night in my first winter I came through it in my socks, and I slipped, and I went on going. Eleven paces! I have never told a soul. *She looks at the door.* I am up to nineteen. One needs a run from behind the ninth pillar, and one must gather the train in both arms. Last month a sweeper came in. We looked at each other. Then he bowed, and held the far door open, so that I could go further.",
    },
    {
      id: "huaqing_peach",
      title: "Your worst banquet",
      text: "The wax peaches. Protocol says that when the Empress lifts a thing, the table may eat it. I picked up a peach because it was pretty. I wished to see how it had been made. And forty ministers, two princes and the envoy of the Southern Clouds each took a peach and bit. They chewed, villain. They looked me in the eye and praised the sweetness. *Her voice wavers, once.* I could not stop it without shaming them, so I sat there and watched forty grown men swallow candles. I have trusted no compliment since. I have also never, in my life, been so close to disgracing myself.",
    },
    {
      id: "huaqing_bored",
      title: "What you’d do with nothing",
      text: "Be bored. You laugh, but I have given it real thought. I should like to lie in long grass on my back until I ran out of things to think about. I should like to say, ‘What shall we do?’, and have someone say, ‘I don’t know, what do you want to do?’, and for neither of us to know. I had an afternoon like that at eleven. A cow came. That was all that happened. *She folds her hands.* I have presided over nine wars, villain, and if you asked me which day I would have again, I am afraid it is the cow.",
    },
    {
      id: "huaqing_footprint",
      title: "What you first thought of me",
      text: "That you had mud on your boots. Every soul who crosses that floor has been washed, perfumed and lectured for three days first. You had a crust of honest road on your left heel, and it left a print on the jade, a good clear one, two-thirds of the way up. When you had gone, the sweepers came running with their cloths, and I heard myself say, ‘Leave it until evening.’ *She turns a ring.* I went and stood beside it, after the lamps were lit. I put my own foot next to it. For the size. It was purely a matter of record.",
    },
    {
      id: "huaqing_bell",
      title: "A secret of the Upper Heavens",
      text: "There is a great bell in the west tower that is rung only when the sky is about to fall. The lower sects have a prayer about it. It is engraved, it is guarded, it has a hereditary Bell Marquis. *She leans in, and lowers her voice.* It has no clapper. Some ancestor sold it to pay for a wedding. Every Marquis discovers it on his first night of duty, and comes to me grey in the face, and I tell him what I told his grandfather: that if the sky does fall, my lord, people will very probably notice. Then we have a drink. It is my favourite ceremony.",
    },
    {
      id: "huaqing_council",
      night: true,
      title: "Your thoughts in council",
      text: "You ought not to ask that of a woman with her hair down. Very well. There is a clause in the grain tariff, the third, which takes the Minister of Revenue a full quarter of an hour to read. I know it by heart, so I do not listen. I think about your hands. I begin at the wrist and I am extremely thorough. *Her foot finds yours beneath the table.* Last week he stopped and asked whether the Empress was satisfied. I said, ‘Not since Tuesday.’ It is in the minutes, villain. Six copies. He has promised to look into it.",
    },
    {
      id: "huaqing_bruise",
      night: true,
      title: "Where you like to be kissed",
      text: "*She takes your hand and puts it there herself, high at the back of her neck, under the hair.* The old crown rested here. It left a bruise the whole of my first year, and I used to cover it with powder and tell no one. It has been well for three thousand years, and still I hold myself as if it might be knocked. No one has ever thought to be gentle with it, because I never said. I am saying. Start there. If you do it properly I shall lose the thread of my sentence, and you may have the rest of the evening without a treaty.",
    },
    {
      id: "huaqing_scandal",
      night: true,
      title: "A scandal you’d enjoy",
      text: "I should like to be found. I mean by the entire Embassy of the Southern Clouds, at noon, in your shirt, with my hair like a hayrick and my feet in your lap. I should like the chamberlain to drop the tray. And I should like not to get up. *She sounds as though she were dictating it.* ‘Yes?’, I should say. ‘We are at breakfast.’ Eleven emperors’ portraits would fall off the wall together. I have never in my life been a scandal, villain, only a precedent. You might see whether the door is locked. No. Leave it. I like to wonder.",
    },
  ],
  hers: [
    {
      id: "huaqing_badat",
      line: "I have won, so I may ask. What are you bad at, villain? Truly bad. Everyone tells me what they are good at. I have had it up to the crown.",
      replies: [
        {
          say: "Resting. I don’t know how.",
          back: "Nor do I. We are two people drowning who have agreed to teach each other to swim. A quarter of an hour, now, no talking. I shall time it. No, I shall not time it. You see the difficulty.",
          later: "You confessed that you cannot rest. I have been practising for both of us. I managed most of a cup of tea.",
        },
        {
          say: "Singing. Birds have left.",
          back: "Then you will sing at the New Year, straight after the seventh emperor’s poems. I have been looking for something to follow them. It cannot be you alone who suffers; I shall hum.",
          later: "I have been thinking about your singing. The west tower has very thick walls. I offer it with affection.",
        },
        {
          say: "Asking for help.",
          back: "*She nods slowly, as she nods at a true figure in a false ledger.* Yes. I would have put that first as well. So: practise on me. Ask for something small. The salt. I shall not make you ask twice.",
          later: "You have not asked me for the salt yet, villain. I am standing by. I have had it brought to the table.",
        },
      ],
    },
    {
      id: "huaqing_annoy",
      line: "My prize is one honest answer. Which of my habits annoys you? Do not say none. I had a husband who said none for four hundred years, and I should have liked to know about it.",
      replies: [
        {
          say: "You straighten everything I touch.",
          back: "*Her hand, on its way to your cup, stops in the air.* I do. It was a finger’s width off. I shall put the hand in my lap, and hold it down. Thank you. This is agony.",
          later: "I have left your cup crooked since last time. Lü tried to correct it. I nearly had him arrested.",
        },
        {
          say: "You never say when you’re hurt.",
          back: "That is not a habit, that is architecture. *A silence.* But you may knock on it. If I say ‘I am perfectly well’ in the voice I keep for ambassadors, then I am not. There. You have the key.",
          later: "I am perfectly well today. That was the ordinary voice. I thought you would like to hear the difference.",
        },
        {
          say: "The dawn audiences. Come back later.",
          back: "You object to dawn. The sun itself has never lodged a complaint. Hm. I could start them at the second bell. I could say it was for the ministers’ health. They would weep, and never know whom to thank.",
        },
      ],
    },
    {
      id: "huaqing_alone",
      line: "Here is what I want for winning. When everyone has stopped needing you, and the door is shut, what do you do first? The very first thing. I collect these.",
      replies: [
        {
          say: "Sit on the floor.",
          back: "On the floor! Before the chair. As if the chair were one more person wanting something. *She looks at the floor beside her with fresh interest.* The Marquis of the Bell eats pickles in the dark. I prefer yours.",
          later: "I tried your floor, villain. It is excellent. I was there for an hour. Lü came in, and I told him I was inspecting it.",
        },
        {
          say: "Wonder what you’re doing.",
          back: "I had braced myself for pickles. *She lowers her eyes, and it is a moment before they come back.* At that hour? Taking off my shoes, and wondering whether your door has shut yet. So now we both know.",
          later: "At the hour your door shuts, I looked up last night. I do not know why I tell you. The lamp was very bright.",
        },
        {
          say: "Eat whatever’s cold in the kitchen.",
          back: "Standing up? From the pot? I have heard of this. *Her voice drops, as at the mention of a forbidden art.* Next time, wake me. I should like to be shown which pot.",
        },
      ],
    },
    {
      id: "huaqing_proud",
      line: "I have won this one, and I want a boast. A proper one. You are always handing your victories to your disciples like boiled sweets. What did you do lately that you are proud of, you, yourself?",
      replies: [
        {
          say: "I kept my temper. Barely.",
          back: "With whom? No, do not tell me; I should have them audited. That is a far better boast than a battle, villain. Anyone can win a battle. I am proud too. There, it is said. We shall both survive.",
          later: "I kept my temper with an envoy this week, and I thought of you, barely keeping yours. It is a companionable feeling.",
        },
        {
          say: "Nothing much, really.",
          back: "Wrong. That was a minister’s answer. You came up a great many stairs to sit with a difficult woman, and you made her laugh with her mouth open. Begin there. I shall wait while you improve on it.",
        },
        {
          say: "I made you hum again.",
          back: "*She opens her mouth to deny it, and finds that she is still doing it.* That is not a boast, that is evidence. Very well. I grant it. Enter it under conquests, and say nothing of the tune.",
        },
      ],
    },
    {
      id: "huaqing_worry",
      line: "I claim my winnings. What woke you, the last time you could not sleep? I ask because I know every sound the Cloud Palace makes at the third watch, villain, and I should like to think of you hearing yours.",
      replies: [
        {
          say: "Someone I couldn’t protect.",
          back: "Yes. They do keep that hour. Mine come in order of precedence, and they never speak. *Her hand turns over on the table, and waits.* Next time, do not lie there being dignified. Light a lamp. Write to me.",
          later: "I left a lamp lit at the third watch. In case you were awake, and being dignified.",
        },
        {
          say: "Arithmetic. The sect’s accounts.",
          back: "Oh, my dear villain. *She sounds almost tender.* I once lost a month’s sleep to a missing nought. Bring the ledger next time. I shall not say one word about your columns. Perhaps one.",
          later: "Did you bring the ledger? I sharpened a brush. I have been looking forward to your columns all week, and I am not proud of it.",
        },
        {
          say: "The kitchen cat, on my face.",
          back: "On your face. And you let it stay, of course. I have sentenced men who took fewer liberties. *A silence.* Is it soft? I have never been slept on by anything. I only ask.",
        },
      ],
    },
    {
      id: "huaqing_oldage",
      line: "A victor’s question. One day this will all be somebody else’s work, yours and mine. What will you be like, villain, when you are old, and nobody is afraid of you? I have been trying to draw it.",
      replies: [
        {
          say: "Fat. Happy. Terrible at gardening.",
          back: "I can see him. He has a hat. His beans are upside down, and he is blaming a goose. *She is quiet a moment.* There is a second chair in my drawing. I did not put it there on purpose.",
          later: "I finished the drawing of you old. The goose came out very well. I kept both chairs in.",
        },
        {
          say: "Still losing to you, I expect.",
          back: "Every evening, on a porch, with a rug over both our knees. I shall still ask whether you let me win, and you will say, ‘What?’, being deaf as a post. I find I do not dread it.",
        },
        {
          say: "And you? What will you be?",
          back: "No one asks. Empresses are preserved, like ginger. *She considers.* I should like to be a rude old woman in a good shawl, whom children visit for sweets. I have the rudeness. I shall order the shawl.",
          later: "The shawl has come. It is brown, and hideous. I put it on and was extremely rude to Lü. I believe that I have a gift.",
        },
      ],
    },
  ],
  wishes: [
    {
      id: "huaqing_stove",
      title: "A supper that’s still hot",
      text: "Do you know that I have never had a hot supper in my own palace? Nine tasters, nine bows, one long corridor. By the time the soup reaches me it has a skin on it. I was asked once if I had complaints of the kitchen. I said, ‘None’. I should like a stove, villain. A small one, in my study. I should like to burn my own tongue.",
      gift: "Buy the stove",
      granted:
        "*It is a squat iron thing with three legs and a dented lid, and it looks in her study like a farmer at a coronation.* “It is ugly,” says Hua Qing, in the voice other women keep for pearls. *She will not let you light it. She does it herself, on her knees in court silk, and gets soot to the elbow.* *The soup is only broth and an egg. She lifts the spoon, and does not blow, though you tell her to, and then her eyes water, and she claps one hand over her mouth.* “Hot,” says the Empress of the Upper Heavens, indistinctly, radiant. “Villain, it is hot!” *She burns herself twice more, and sends the nine tasters home to their wives.*",
    },
    {
      id: "huaqing_cat",
      title: "A cat that won’t bow",
      text: "There is a cat in the lower kitchens. She is orange, she has one and a half ears, and when I passed she looked at me and went on washing. Everyone else was on the floor! I stood there quite a while. They tell me she belongs to the fishmonger, and that he drives a hard bargain. It is absurd. I have a stable of cloud-stags. *She straightens a cup.* She did not even stop.",
      gift: "Bring her the cat",
      granted:
        "*The fishmonger wants a sum that would buy a small bridge, and gets it.* *The cat arrives, furious, and steps out on to white jade before the Empress and eleven bowing servants. She looks at the Empress. She looks at the servants. She sits down and washes a leg.* “You see?” breathes Hua Qing. “Not a flicker.” *She names her Minister, so that there may be one who never agrees.* *For three days the cat ignores her entirely, and she reports it to you with shining eyes.* *On the fourth you find her at her desk with one arm held out stiffly to the side, writing left-handed. Minister is asleep on her sleeve.* “I have cancelled the afternoon,” she whispers. “I cannot possibly move. Pass me the ink.”",
    },
    {
      id: "huaqing_stall",
      title: "A stall for one morning",
      text: "When I was ten I meant to have a shop. I had it all planned: my mother’s silk, a bell on the door, and a sign that said ‘Hua and Daughter’. I practised being told that I was too dear. *She laughs a little, through her nose.* No one has ever told me I am too dear, villain. They would simply buy the stall. I should like one morning of it, in a market where nobody looks up.",
      gift: "Rent the stall",
      granted:
        "*A trestle, an awning, twelve bolts of plain silk, and a board on which you have painted ‘Hua and Daughter’ not very straight. She sees the slant, and leaves it.* *She wears brown wool and her mother’s jade pin. Then a woman with a goose under her arm fingers the blue, sniffs, and says, “How much? For that? You’re dreaming, love.”* *Hua Qing’s whole face lights.* “It is worth twice the price,” she says, trembling with joy, “and your goose has a squint.” *They go at it for an hour. She sells two lengths, is cheated on both, and rings the little bell herself.* *Walking home, she opens her hand to show you eleven coppers, quite warm.* “I earned these,” she says. *She does not put them away for a long time.*",
    },
  ],
  dress: [
    "The victor dictates terms. I have signed worse. Choose, villain, and I shall wear it as if it had been my idea.",
    "You wish to dress an Empress. My robe-mistress will need to lie down. Point. I shall take notes.",
    "Very well. But if it has fewer than ten clasps, I shall want the reasoning in writing.",
  ],
  peek: {
    offer: [
      "There is a press in my dressing-room that the wardrobe master believes to be locked for repairs. You won honestly, villain. Say what you would see me in. Choose honestly.",
      "Eleven emperors have asked to see me out of court dress. You did not ask, so I am offering. *She has already taken out the first pin.* What would you like?",
      "I intend to change my gown, for no reason of state whatever. My hand is not shaking. You may tell me into what, before I remember who I am.",
      "A victor is owed tribute, and I have run out of jade. I shall put something on for you. You may look for as long as you can keep a straight face.",
    ],
    after: [
      "Well? No, do not tell me. I can read it off your ears. That is a far better review than the court ever gave me.",
      "I had intended to say something gracious as I came in. You have put it entirely out of my head. You are doing even worse than I am, and I am delighted.",
      "There. Now it is a state secret, and you are a state. I have other secrets of the kind. I should like you to win again.",
      "Do not flatter me, villain. *She waits.* A little. You may flatter me a little.",
    ],
    hints: ["What the Long Gallery will never hang", "The one no emperor asked about", "Something without a single jewel", "What I put on to be nobody", "The one my ladies whisper about", "Whatever you would be hanged for seeing"],
  },
};
